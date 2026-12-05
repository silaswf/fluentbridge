/**
 * @file src/data/curriculum/extensiveReading/ext_zh.ts
 * @description F5 (Wave C) — Leitura extensiva autoral em chinês mandarim (B1/B2/C1): 1 passagem genuína por unidade com 3-5 parágrafos conectados, wordCount real por tokens separados por espaço (countWords da plataforma), glossário (8, tradução PT), targetWords verbatim e 4 questões (literal, inference, vocab_in_context, purpose) em mandarim respondíveis a partir do texto. Níveis B2/C1 100% no idioma-alvo (somente glossário/título PT fora do texto pedagógico). Criado pela FluentBridge (fonte 'FluentBridge autoral').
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
          "周六 早上 搬家 公司 的 车 快 到 小区 了 小雨 赶紧 把 客厅 里 的 书 都 装进 纸箱 明 则 把 冬天 的 衣服 整齐 地 叠好 再 放进 另一个 大 箱子 他们 还 把 厨房 里 的 碗 盘 用 纸 包住 因为 这些 东西 很容易 碰坏",
          "收拾 到 一半 时 明 发现 桌上 有 一杯 咖啡 不小心 被 他 碰洒 了 他 马上 拿 来 纸巾 把 桌面 擦 干净 又 把 窗户 关上 免得 雨水 飘 进来 小雨 把 重要 的 文件 和 护照 放进 自己 的 背包 这样 在 新家 还 没有 整理 好 之前 这些 贵重 物品 也 不会 弄丢 她 还 把 新家 的 地址 写 在 纸上 交给 搬家 师傅 免得 司机 走错 小区",
          "车 到 以后 师傅 把 箱子 一件 件 搬上 货车 又 把 书桌 和 椅子 拆好 装进 车里 小雨 负责 在 楼下 看着 行李 明 跟着 师傅 上楼 检查 有没有 落下 的 东西 他们 离开 旧家 前 把 空调 和 灯 都 关掉 把 门 锁好 到了 新家 以后 两人 先 安排 床 和 桌子 的 位置 然后 才 开始 慢慢 整理 厨房 易碎品 他们 提前 单独 装进 小箱子 免得 搬运 时 被 碰坏 到了 新家 以后 再 一件 件 拿走 出来 摆放 整齐"
      ],
      "wordCount": 207,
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
          "早上 出门 前 天气 还 很 晴朗 明 拿着 新伞 走在 去 地铁站 的 路上 没想到 走到 半路 突然 下起 大雨 他的 新鞋 很快 被 雨水 淋湿 裤脚 也 被 地面 的 积水 弄脏 了 他 只好 站在 站台 边等 雨 小一点 再 走",
          "就在 这时 地铁 因为 故障 被 临时 停运 广播 通知 大家 可以 到 出口 办理 退票 很多 上班族 被 堵 在 站里 心里 很 着急 明 收到 公司 消息 说 今天 可以 先 在 家 线上办公 他 赶忙 给 领导 发 消息 说明 情况 又 提醒 同事 不要 冒雨 出门",
          "中午 雨 停 以后 明 换上 干 的 袜子 把 湿 鞋 放 在 通风 的 地方 晾干 下午 他 虽然 没有 去 公司 却 把 负责 的 报告 认真 完成了 领导 看过 以后 表扬 他 处理 突发 情况 很 冷静 明 笑着 说 幸好 手机 没有 被 雨 淋坏 要不然 今天 的 工作 真的 会 被 耽误 了"
      ],
      "wordCount": 154,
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
          "小李 第一次 去 一家 新 公司 面试 出门 前 他 把 要 用 的 资料 都 放在 文件夹 里 还 在 手机 上 查好 路线 他 先 走到 公司 楼下 的 大厅 向 前台 说明 来意 前台 帮 他 登记 以后 他 才 乘 电梯 上去",
          "面试 时 经理 问了他 很多 问题 小李 一边 听 一边 把 好 的 表达 记下来 经理 还 让 他 把 以前 做过 的 项目 介绍 清楚 小李 没有 紧张 他 慢慢 地 说出 自己 的 想法 还 主动 把 遇到 的 困难 和 解决 办法 都 讲了 出来",
          "面试 结束 后 经理 陪 他 走出 会议室 又 把 他 送到 电梯口 小李 高兴 地 向 大家 道谢 然后 快步 走出 大楼 回家 等 通知 他 在 路上 想起 的 趋向 表达 不少 比如 进来 出去 上去 下来 他 决定 把 这些 词 再 读 熟 以后 真的 进了 公司 就 不会 弄错 方向 了"
      ],
      "wordCount": 150,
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
          "王先生 昨天 参加 了一家 跨国 公司 的 最终 面试 他提前 十分钟 到 了 办公室 先 向 助理 介绍了 自己 面试官 不仅 问了 他 的 工作 经验 还 问 他 对 团队 合作 的 看法 王先生 说 在 我 看来 解决问题 的 能力 比 什么 都 重要",
          "谈到 过去 的 项目 时 他 详细 说了 自己 如何 带领 小组 提高 效率 在 他 负责 的 那段时间 团队 不仅 按时 完成 了 任务 还 减少 了 很多 不必要 的 会议 面试官 点头 表示 认可 又 问 如果 队员 意见 不一样 他 会 怎么 处理",
          "王先生 回答 说 他 先 听 大家 的 理由 再 一起 找 对 双方 都 有利 的 办法 面试 结束 前 他 感谢 面试官 给 他 这个 机会 并 表示 他 很 想 加入 贵 团队 发挥 自己 的 专业 优势 回家 后 王先生 立刻 给 公司 写了 感谢 信 还 简单 回顾 了 今天 的 谈话 希望 能 留下 好 印象 朋友 还 建议 他 提前 准备 几个 具体 例子 因为 面试官 往往 更 相信 真实 的 故事 而不是 空泛 的 评价"
      ],
      "wordCount": 175,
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
          "这两年 城市 里 的 共享 单车 越来越 多 以前 上班族 走出 地铁站 还 要 走 很远 的 路 才能 到 公司 现在 一打开 手机 就能 找到 车 骑完 以后 停在 公司 门口 非常 方便 解决了 最后一公里 的 问题",
          "在 学习 方面 变化 也 很 大 越来越 多 年轻人 喜欢 用 手机 软件 学 外语 只要 一打开 软件 就能 随时随地 练习 听力 现在 学习 变得 高效 多了 以前 背 不下来 的 单词 每天 看得懂 几遍 慢慢 就 熟 了",
          "不过 方便 也有 代价 共享 单车 太 多 时 有些 路口 会 被 堵住 有些 车 还 买不起 新的 配件 维护 起来 很 麻烦 市政 部门 说 以后 会 划出 专门 的 停车 区 希望 每个人 都 能 把 车 停整齐 这样 城市 才能 越来越 干净 方便 这种 出行 方式 的 普及 不仅 节省 了 大家 的 时间 也 让 城市 空间 的 利用 更 合理 如果 大家 都 能 遵守 停车 规则 共享 单车 就 会 真正 成为 生活 的 帮手 而不是 路边 的 麻烦"
      ],
      "wordCount": 164,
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
          "周一 早上 小雨 打开 电脑 准备 参加 线上会议 时 发现 系统 提示 版本 过旧 附件 怎么 也 打不开 她 先 退出 账号 再 更新 客户端 然后 重新 登录 试了 一次 终于 能 看到 文件 了",
          "会议 开始 后 同事 在 屏幕 上 共享 了 新版 系统 的 操作 流程 小雨 一边 看 一边 在 聊天 区 写下 自己 的 问题 会后 她 又 下载 了 演示 文稿 把 重要 的 密码 设置 要求 记 在 笔记本 上 她 还 提醒 自己 以后 登录 任何 软件 都 要 注意 隐私 设置",
          "下午 领导 通知 大家 准时 参加 培训 说 每个 人 都 要 学会 用 云盘 传 文件 小雨 提前 把 资料 整理 好 上传 成功 后 她 给 同事 发 消息 说 附件 已经 发给 你了 如果 还有 问题 可以 再 联系 她 这次 经历 让 她 明白 遇到 技术 问题 时 先 更新 再 重试 往往 能 最快 解决"
      ],
      "wordCount": 151,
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
          "昨天 明 要 坐 飞机 去 出差 出门 前 他 先 把 行李箱 检查 了一遍 然后 拿着 护照 赶去 机场 没想到 路上 突然 堵车 司机 只能 慢慢 地 绕路 最后 他 提前 五分钟 才 登机 真是 惊险 极了",
          "其实 麻烦 还 不止 这 一桩 他 先是 忘带 护照 回家 拿完 以后 发现 电脑 包 也 没有 带 只好 又 跑回去 取 时间 就 这样 一点 点 被 耽误 了 好在 他 继续 保持 冷静 先 给 航空公司 打电话 确认 登机口 然后 一路 小跑 赶到 安检",
          "登机 以后 他 长长 地 出了 一口气 回想 这次 经历 他 说 以后 出门 前 一定 要 先 列 清单 再 一个 一 个 检查 然后 留出 足够 的 时间 去 机场 最后 还 要 把 护照 手机 充电器 都 放进 包里 免得 再 像 今天 这样 手忙脚乱 首先 他 会 在 出发 前 仔细 检查 背包 把 护照 手机 都 放进 最 外面 的 口袋 接着 再 看 一眼 行李 清单 确认 没有 落下 任何 重要 物品 最终 才 安心 地 出门"
      ],
      "wordCount": 168,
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
          "林女士 前天 在 网店 买了 一台 新 咖啡机 昨天 收到 包裹 后 打开 一试 发现 机器 根本 开不了 机 她 先 拍了 照片 然后 给 客服 发 消息 说明 情况 希望 能 安排 免费 退换货",
          "客服 很快 回复 说 非常 抱歉 给 您 带来 不便 请 她 别 担心 可以 先 填写 退货 单 把 机器 装回 原来的 箱子 再 等 快递 上门 取件 如果 检查 后 确认 是 质量 问题 店里 会 换 一台 新的 或者 全额 退款 给 她",
          "林女士 按 客服 说的 把 插头 电线 都 整理 好 放进 包裹 里 又 在 箱子 外面 写上 订单号 两天 后 快递 把 机器 取走 新 的 咖啡机 很快 送到 她 家 她 试过 以后 能 正常 工作 这才 放心 地 给 客服 好评 说 售后 处理 得 又 快 又 礼貌 她 还 特意 说明 如果 再次 遇到 破损 问题 会 先 保留 照片 再 联系 客服 而不是 直接 投诉 这样 沟通 起来 更 容易 找到 解决 办法"
      ],
      "wordCount": 160,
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
          "外国 朋友 第一次 来 中国 做客 时 最 关心 的 往 往 不是 送 什么 礼物 而是 送 礼物 的 讲究 小雨 告诉 他 送东西 不要 送 钟表 因为 送钟 和 送终 同音 听起来 不太吉利 数字 六 和 八 反而 最 受欢迎 代表 顺利 和 发财",
          "吃饭 时 也有 很多 习惯 请客 的 人 通常 先 给 客人 倒茶 敬酒 客人 不要 马上 把 杯子 喝干 可以 轻轻 抿一口 表示 尊重 买单 时 大家 常常 抢着 付钱 这 不是 为了 争 面子 而是 热情 的 表达 客人 若 一定 要 把 钱 还回去 主人 反而 会 觉得 不够 亲近",
          "小雨 说 到 别人 家 做客 最好 入乡随俗 提前 问清 是否 需要 带 水果 或者 小礼物 进门 后 先 向 长辈 问好 吃饭 时 不要 把 筷子 插在 米饭 上 也 不要 在 桌上 大声 说话 这样 既 礼貌 又 能 让 主人 感觉 被 尊重 朋友 听完 连连 点头 说 下次 一定 会 注意 这些 细节"
      ],
      "wordCount": 156,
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
          "社区 今年 举办 青少年 演讲 比赛 报名 通知 写得很 清楚 无论 是 专业 选手 还是 业余 爱好者 只要 年满 十八岁 就 可以 报名 但 只有 通过 初赛 的 人 才 能 进入 决赛 这样 的 条件 让 很多人 都 很 高兴",
          "小雨 是一名 大学生 她 从小 喜欢 读诗 演讲 听到 消息 后 立刻 准备 报名 虽然 她 没有 参加 过 大型 比赛 心里 有些 紧张 但 她 觉得 只要 自己 认真 准备 就 能 表现 好 哪怕 最后 没有 获奖 也 能 学到 很多 东西",
          "初赛 那天 她 的 题材 是 读书 的 意义 她 不仅 讲了 自己 的 故事 还 引用 了 一句 名言 尽管 声音 有一点 紧张 评委 还是 给了 她 很高 的 分数 后来 她 顺利 进入 决赛 决赛 时 观众 更多 她 更加 认真 地 准备 因为 只有 通过 初赛 才 能 站在这里 她 希望 用 自己 的 努力 证明 只要 敢开口 就会 有 进步 她 还 希望 能 把 自己 的 演讲 视频 发给 朋友 看 听听 大家 的 建议 再 慢慢 改进 不足 之处"
      ],
      "wordCount": 170,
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
          "赵先生 今天 早上 肩膀 疼得 厉害 家人 陪 他 到 医院 先 想 挂号 看 骨科 他们 凭 护照 和 医保卡 在 一楼 大厅 办理 挂号 手续 然后 去 分诊台 询问 应该 到 哪个 科室 候诊",
          "护士 告诉 他 今天下午 的 专家号 已经 约满 了 只剩 普通号 可以 先 做 一个 肩部 检查 赵先生 听完 点头 同意 拿着 号 到 骨科 候诊 区 等待 叫号 医生 问清 疼痛 的 部位 和 时间 后 开了 检查 单 让 他 先 去 拍片 再 回来 看 结果",
          "检查 结束后 医生 根据 片子 判断 是 肌肉 拉伤 开了 电子 处方 让 他 缴费 后 取药 还 叮嘱 这几天 不要 提 重物 可以 热敷 但 不能 用力 活动 赵先生 把 处方 和 发票 都收好 离开 医院 时 还 提醒 家人 以后 身体 不舒服 要 先 挂号 分诊 再 看医生 这样 才 不会 走错 科室 医生 还 说 如果 需要 化验 会 开 单子 让 他 先 去 检验 科 交 样本 等 结果 出来 以后 再 决定 接下来 的 治疗 办法"
      ],
      "wordCount": 167,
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
          "王先生 最近 参加 了 一家 公司 的 终面 几天 后 他 收到 录用 通知 书 上面 写 岗位 是 高级 运营 专员 月薪 一万八 税前 还有 十三薪 和 季度 绩效 奖金 试用期 三个月 入职 就 享 五险一金",
          "他 仔细 看完 通知 后 把 自己 的 期望 和 顾虑 写下来 准备 和 人力资源 部门 再 沟通 一次 他 想 确认 奖金 怎么 计算 也 想 问 培训 机会 多不多 前试用期 的 目标 是 什么 因为 这些 都 会 影响 他 以后 的 工作 安排",
          "沟通 时 对方 很 坦率 地 解释 说 薪资 会 根据 季度 结果 调整 福利待遇 也 写在 合同 里 王先生 感到 很 安心 当天 就 回复 同意 入职 还 感谢 面试官 给 他 这个 机会 他 说 自己 会 在 试用期 努力 做出 成果 证明 公司 的 选择 没有 错 他 回家 后 把 简历 重新 整理 了一遍 仔细 突出 自己 的 专业 优势 和 过去 取得 的 成果 准备 入职 后 第一次 工作 汇报 时 用 得到"
      ],
      "wordCount": 161,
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
          "周五 下午 小林 想 用 手机 付款 时 突然 发现 银行卡 被 冻结 了 页面 显示 非柜面 交易 已 暂停 他 试了 两次 都 无法 支付 心里 着急 起来 担心 是不是 遇到 盗刷 了",
          "他 马上 拨打 银行 客服 电话 对方 查询 后 告诉 他 卡 是因为 触发 安全 风控 才 暂停 的 最近 有 连续 输错 密码 的 异常交易 为了 保护 账户 安全 系统 先 冻结 了 卡 请 他 本人 带 有效 身份证件 到 任意 网点 核实 解冻",
          "小林 带上 护照 和 卡 到 附近 网点 柜台 说明 情况 工作人员 要 他 填 表 做 身份验证 还 重新 设置了 密码 全部 办完 后 卡 恢复 正常 小林 这时 才 放下 心 他记 住 这次 教训 以后 会把 密码 记在 安全 的 地方 再 也 不会 连续 输错 了 他 还 记 住 银行 挂失 以后 要 及时 办理 密码 重置 才能 恢复 使用 平时 最好 把 重要 电话 和 卡号 保存在 安全 的 地方 手机 里 也 存 好 银行 客服 电话 遇到 异常 交易 先 冻结 再 核实"
      ],
      "wordCount": 172,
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
          "陈小姐 上个月 去 外地 旅行 时 突然 得了 急性 肠胃炎 在 当地 医院 看了 急诊 回来 后 她 想 申请 旅行 保险 理赔 却 不知道 要 准备 哪些 材料 她 先 打开 保单 仔细 阅读 条款",
          "保险公司 客服 告诉 她 需要 提供 护照 首页 照片 医院 的 病历 和 发票 航班 如果 延误 还 要 航空公司 的 证明 以及 登机牌 和 行程单 陈小姐 把 所有 单据 拍照 保存 又 把 收款 银行 账户 信息 填 在 申请表 上",
          "提交 申请 后 第三天 客服 回电话 说 材料 齐全 已经 开始 审核 几天 后 她 收到 报销 款 心里 很 高兴 这次 经历 让 她 明白 出门 旅行 前 不仅 要 买 保险 旅途中 看病 或 遇到 航班 延误 都要 留好 发票 证明 下一次 申请 就 会 顺利 多了 她 把 这次 经验 写在 笔记 里 提醒 自己 每次 旅行 都要 带 齐 证明材料 无论 是 医疗 发票 还是 航班 延误 的 说明 都要 好好 保存 下来 这样 下一次 申请 时 就 不用 再 临时 到处 找 各种 单据 了"
      ],
      "wordCount": 168,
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
          "玛丽亚 上个月 刚 搬到 新 小区 租了 一套 小 公寓 按 规定 她 要 在 入住 后 办理 外国人 临时 住宿登记 她 先 准备好 护照 租房合同 和 房东 的 房产证 复印件 然后 到 派出所 填写 登记表",
          "窗口 工作人员 仔细 核对 了 原件 说 换发 新 护照 或者 变更 居住 地址 后 也 要 在 十天 内 到 出入境 管理 部门 办理 居留许可 信息 变更 玛丽亚 把 要求 记在 手机 里 还 问了 延期 手续 怎么 办 工作人员 热情 地 一一 解答",
          "登记 办完 后 她 松了 一口气 回家 把 合同 和 复印件 放在 文件夹 里 她 想 以后 如果 换 工作 或者 搬家 都要 记得 及时 更新 登记 信息 这样 签证 和 居留许可 才 不会 出问题 她 还 提醒 同样 在 中国 生活 的 朋友 遇到 地址 变化 一定 要 早点 去 办理 她 还 把 办理 登记 需要 的 材料 清单 拍下来 发给 刚 到 中国 的 同事 提醒 大家 不要 因为 工作 太 忙 就 忘记 更新 信息"
      ],
      "wordCount": 161,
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
          "周二 上午 市场部 的 林娜 发现 工作 邮箱 突然 收不到 外部 邮件 她 试着 给 客户 发 信 也 一直 报错 没办法 只好 拨打 技术 支持 电话 报修 希望 有人 能 尽快 处理",
          "技术人员 接到 工单 后 先 远程协助 她 检查 电脑 发现 是 垃圾 邮件 过滤 规则 太 严格 把 正常 邮件 拦住 了 他们 还 看了 存储空间 果然 已经 快 满 了 技术人员 让 她 清理 一些 旧邮件 再 重启 客户端 试试",
          "十分钟 后 外部 邮件 终于 能 正常 收发 了 林娜 松了 一口气 连声 道谢 技术人员 提醒 她 以后 如果 断网 或者 报错 先 记下 时间 和 提示 内容 再 提交 工单 这样 远程协助 时 能 更快 找到 问题 林娜 把 方法 写在 桌面 上 方便 下次 遇到 类似 情况 时 照着 做 她 还 向 技术 部门 申请 了 常用 软件 的 使用 权限 这样 以后 遇到 简单 的 报错 就 能 自己 先 处理 一部分 不用 等 太久 也 能 更快 恢复 工作"
      ],
      "wordCount": 159,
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
          "每周三 下午 社区 都会 组织 志愿者 去 陪伴 独居 老人 他们 或 聊天 或 教 老人 使用 智能手机 挂号 打车 有时 还 帮忙 买菜 打扫 房间 老人们 见到 年轻人 都 很 高兴",
          "这个 周六 上午 社区 还 要 举办 爱护 环境 垃圾 分类 的 公益活动 居委会 提前 在 公告栏 贴出 招募 令 欢迎 居民 踊跃 报名 大家 可以 到 前台 登记 社区 会 给 每位 志愿者 准备 手套 和 饮用水",
          "李华 第一次 报名 参加 时 有点 紧张 担心 自己 不会 教 老人 用手机 后来 工作人员 告诉 他 不用 怕 只要 有 热情 耐心 就 行 活动 那天 他 认真 演示 挂号 步骤 老人 学会后 连连 道谢 李华 也 决定 以后 每周 都 来 因为 帮助 别人 的 感觉 真的 很 好 他 还 计划 下次 教 老人 辨认 垃圾分类 的 图标 自己 先 把 常见 的 垃圾 分好 类 做示范 活动 结束 后 大家 一起 把 场地 收拾 干净 再 拍照 留念"
      ],
      "wordCount": 152,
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
          "林先生 的 租约 下个月 十五号 就 到期 了 房东 提前 告诉 他 因为 周边 房租 涨 了 下 次 续签 每月 要 多加 两百块 林先生 一直 按时 交租 保持 方法 很好 他 希望 能 只 加 一百块",
          "两人 约好 见面 谈 谈 房东 说 房子 保养 得 不错 愿意 续签 但 水电 费用 和 物业费 要 重新 计算 林先生 表示 理解 也 提出 押金 不变 租期 还 是一年 如果 提前 退租 他 会 提前 三十天 书面 通知",
          "最后 双方 商量 好 每月 加 一百块 租期 一年 合同 里 写清 优先 承租权 和 违约金 林先生 签字 前 又 把 条款 看了 一遍 确认 没有 问题 才 签名 他 放心 地 说 只要 双方 提前 沟通 续签 就 不会 像 想象中 那么 麻烦 他们 还 商量 如果 以后 房东 再 想 涨租 一定 要 提前 两个月 通知 中介 也 要 把 新 的 价格 写 清楚 避免 双方 产生 误会 林先生 说 这次 虽然 房租 还是 涨了 一点 但 提前 沟通 总比 突然 收到 通知 好"
      ],
      "wordCount": 164,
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
          "下周六 张小姐 要 从 朝阳区 搬到 海淀区 她 提前 给 搬家 公司 打电话 咨询 厢式 货车 的 套餐 价格 客服 说 基础 起步价 包含 十公里 两位 师傅 搬运 还 要 另外 收费",
          "张小姐 说 自己 大概 有 十五个 箱子 一张 书桌 还有 一些 易碎品 两个 小区 都有 电梯 不需要 楼层费 她 还 问 家具 拆装 怎么 算 客服 说 可以 到 现场 看过 以后再 报价 保证 不乱 收费",
          "定好 时间 后 张小姐 和 家人 开始 打包 她 把 书 放进 纸箱 把 衣服 装进 袋子 易碎品 用 泡沫 包好 并 写上 标记 物业 已经 确认 电梯 和 停车位 都 可以 用 搬家 那天 师傅 会 按 约定 时间 到 她 相信 提前 准备 好 就 能 顺利 搬完 她 还 和 搬运工 约好 到达 时间 和 停车 位置 提醒 师傅 小心 搬 书桌 的 抽屉 和 玻璃 门 晚上 她 会 把 第一 天 用 的 东西 放进 一个 专门 的 箱子 免得 新家 还 没 收拾 好 时 找不到 牙刷 和 充电器"
      ],
      "wordCount": 163,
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
          "上周末 李明 看完 一部 新 上映 的 纪录片 后 在 读书 群里 和 大家 讨论 他 说 摄影 画面 太 美了 配乐 也 很有 感染力 唯一 的 小遗憾 是 时长 稍微 有点 短",
          "另一位 群友 推荐 了 一本 小说 说 作者 的 文笔 细腻 克制 没有 刻意 煽情 却 在 平淡 的 日常 细节 里 传递 出 温暖 的 力量 情节 虽然 简单 演技 改编 也 不 算 华丽 但 人物 的 变化 很 真实 容易 引起 共鸣",
          "大家 一致 给 这本书 四星 推荐 说 很 适合 周末 静静 阅读 李明 也 把 电影 和 小说 一起 写进 笔记 说 以后 讨论 作品 时 不仅 要看 豆瓣评分 还 要 说清 自己 为什么 被 打动 是 因为 画面 还是 因为 人物 的 选择 这样的 讨论 让 他 对 文艺 评论 有了 更 深 的 理解 他 还 说 好 的 作品 不 一定 要 靠 巨大 的 反转 有时 平静 的 结尾 也 能 让 人 回味 很久 甚至 在 几天 以后 还 会 想起 其中 的 一句 台词"
      ],
      "wordCount": 168,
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
          "面试官 请 求职者 吴婷 介绍 自己 最 大 的 优势 她 回答 说 自己 执行力 强 遇到 突发 问题 时 能 迅速 协调 各方 资源 找到 解决方案 过去 一年 她 负责 优化 团队 的 工作 流程 使 每周 报告 处理 时间 缩短了 百分之三十",
          "她 还 分享 了 一个 具体 项目 当时 客户 临时 改变 需求 团队 都 很 着急 她 先 把 任务 重新 分工 再 和 对方 确认 优先级 每天 跟进 进度 最后 不仅 按时 交付 还 提高 了 质量 面试官 听完 追问 她 如何 保持 抗压能力 她 笑着 说 合理 安排 休息 和 列 清单 很 重要",
          "谈到 职业规划 时 吴婷 表示 希望 在 新 岗位 继续 学习 数据 分析 提升 自己 的 岗位 适配度 她 说 成果 不是 一句 空话 要 用 数字 和 过程 来 证明 面试官 对 这 种 回答 很 满意 最后 提醒 她 下周 等 通知 吴婷 离开 前 再次 感谢 大家 给 她 展示 机会 面试官 还 夸 她 团队协作 意识 很 强 做事 效率 高 相信 她 能 很快 融入 新 岗位 和 团队"
      ],
      "wordCount": 173,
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
          "周一 晨会 上 产品 经理 通报 了 新版 系统 的 上线 时间 确定 为 下月 十五号 技术部 负责 性能测试 市场部 下周 提交 宣传预算 每个 部门 都 要 把 自己的 任务 写进 会议纪要",
          "讨论 方案 时 小李 提出 要 提高 产品 质量 得到了 大家 赞同 但 他 也 委婉 补充 说 同时 要 注意 别 让 交付周期 拖 得 太长 另一位 同事 对 广告 方案 有 分歧 建议 先 做 小范围 试点 再看 可行性 大家 听完 都 点头 觉得 这个 办法 比较 稳妥",
          "经理 最后 总结 说 方向 已经 确定 下一步 要 协调 设计 测试 和 市场 三个 团队 的 时间 安排 会后 每个 负责人 都 提交 了 补充 说明 还 约定 下周 再 检查 进度 这 种 先 赞同 再 补充 的 沟通方式 让 会议 既 有 效率 又 不 会 伤 感情 会后 小李 还 把 试点 的 时间 和 预算 补充 写进 纪要 发给 大家 确认 经理 回复 说 这样 执行 起来 更 清楚 也 更 容易 协调 各方"
      ],
      "wordCount": 161,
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
          "刘小姐 上个月 买了 一台 空气净化器 用了 两周 后 滤芯 附近 出现 异味 她 先 查看 说明书 发现 产品 支持 七天 无理由 退货 和 一年 免费 质保 就 联系 售后服务 询问 处理 办法",
          "客服 请 她 提供 订单号 和 购买 发票 照片 还 问 她 是否 按照 要求 定期 清洁 刘小姐 把 使用 情况 拍成 视频 发过去 客服 看完 确认 不是 人为 损坏 属于 质量 问题 可以 选择 换货 或者 全额 退款",
          "刘小姐 最后 选择 换 一台 新的 旧机 免费 寄回 时 她 在 箱子 里 附上 保修卡 和 问题 说明 这次 经历 让 她 明白 理性消费 不等于 一味 便宜 买 东西 前 要 看 保修期 和 售后服务 以后 遇到 环保 二手 商品 她 也会 先 问清 维权 方式 不再 冲动 下单 她 现在 买 家电 前 都 会 先问 清 退换货 条件 和 保修 范围 把 发票 订单号 都 保存 在 手机 里 遇到 问题 时 就 能 马上 联系 售后 沟通"
      ],
      "wordCount": 152,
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
          "本市 本月起 试行 垃圾分类 新规 小区 门口 新添 了 不同 颜色 的 垃圾桶 每天 早上 工作人员 会 在 旁边 指导 居民 投放 有人 支持 说 这样 能 提高 回收率 也有人 担心 初期 操作 较为 繁琐",
          "本地 新闻 报道 说 市中心 图书馆 还 延长了 周末 开放 时间 不少 市民 表示 欢迎 周末 能 有 更多 时间 读书 学习 记者 采访 时 提醒 大家 要 把 事实 和 观点 分开 先 看 具体 数据 再 听 别人 的 看法",
          "社区 为了 方便 大家 还 制作了 简单 的 图示 贴在 垃圾桶 上面 说明 厨余 可回收 有害 三类 垃圾 怎么 分 刚开始 有些 人 投错 了 工作人员 不 批评 他们 只是 耐心 地 说明原因 一个月 后 投放 准确率 明显 提高 居民 也 慢慢 养成 了 新 习惯 社区 还 在 公告栏 贴了 新的 通知 用 简单 的 语言 说明 客观 数据 和 主观 感受 的 区别 提醒 大家 看 新闻 时 先 核对 来源 再 发表 自己 的 评论"
      ],
      "wordCount": 155,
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
          "健康 生活 不是 一天 就能 养成 的 医生 建议 大家 先 从 睡眠 和 饮食 开始 晚上 尽量 不要 熬夜 早上 按时 起床 中午 吃饭 时 多吃 新鲜 蔬果 和 粗粮 少吃 高糖 高油 的 食物",
          "上班族 久坐 时间 长 很容易 疲劳 每 工作 一小时 就 应该 起来 活动 五分钟 做做 拉伸 喝点 水 如果 压力 大 可以 深呼吸 或者 到 公园 走走 让 身心 放松 一点 预防 总比 生病 后 再 治疗 容易 多了",
          "李阿姨 听了 建议 后 慢慢 调整 作息 她 每天 散步 半小时 做饭 时 少放 油盐 睡前 不再 看 手机 一个月 后 她 觉得 精力 稳定 了 睡眠 也 好了 她 常 对 邻居 说 均衡 营养 和 规律 生活 就是 最 简单 的 保健 办法 不用 花 很多 钱 也 能 收到 好 效果 散步 和 拉伸 都 能 缓解 久坐 带来 的 疲劳 让 身心健康 保持 在 一个 舒服 的 状态 这样 工作 和 生活 都 会 更 有 活力"
      ],
      "wordCount": 156,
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
          "周末 陈先生 和 朋友 看了 一部 现实 题材 的 电影 剧情 前半部分 铺垫 细腻 后半段 转折 略显 生硬 但 演员 的 演技 很 自然 尤其是 老爷爷 的 眼神 让人 印象 深刻",
          "朋友 对 配乐 评价 很 高 说 音乐 没有 抢 戏 只是 在 安静 的 地方 轻轻 进入 把 人物 内心 的 变化 表现 出来 导演 擅长 用 日常 对话 讲 故事 节奏 流畅 看完 后 大家 还 讨论 了 结局 有人 觉得 圆满 有人 觉得 留 有 遗憾",
          "陈先生 说 整体 而言 这 是 一部 值得 推荐 的 佳作 不是 因为 场面 多 大 而是 因为 它 没有 居高临下 地 说教 而是 温柔 地 呈现 普通人 的 生活 他 准备 把 这部 电影 推荐 给 家人 还 想 再 看 一次 画面 和 细节 慢慢 品味 他 还 准备 在 影评 里 写一段 对 剧本 的 分析 说 前面 的 伏笔 在 结尾 都 有 回应 这样 的 结构 让 故事 更 完整 也 更 动人"
      ],
      "wordCount": 158,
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
          "孙先生 最近 搬进 新租 的 房子 签 约 前 他 把 租房合同 仔细 看了 两遍 确认 月租 押金 和 付款 方式 都 清楚 还 和 房东 约好 租期 一年 押一付三 提前 退租 要 提前 三十天 书面 通知",
          "入住 那天 他 先 核对 了 水电 煤气表 的 读数 又 拍 照 保存 家具 清单 厨房 有一点 漏水 他 马上 告诉 房东 房东 安排 维修 师傅 第二天 就 来 处理 孙先生 还 认识了 客厅 隔壁 的 邻居 大家 互相 留了 电话",
          "住了 一周 后 孙先生 发现 物业费 比 合同 写 的 多 一点 他 拿着 条款 去 问 物业 对方 解释 说 这是 垃圾 处理 费 单独 计算 房东 出面 协商 后 决定 由 房东 承担 这部分 费用 孙先生 觉得 邻里 之间 有 问题 就 说清 楚 只要 提前 沟通 就 能 友好 解决 他 还 把 合同 复印件 和 水电 表 照片 存 在 手机 里 提醒 自己 每 个月 按时 交 物业费 遇到 维修 问题 先 拍照 再 联系 房东"
      ],
      "wordCount": 160,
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
          "小区 需要 决定 是否 在 园区 增设 共享 单车 停放点 物业 先 写了 一份 提案 把 优点 和 缺点 都 列 出来 优点 是 能 解决 最后一公里 难题 居民 出门 更 方便 缺点 是 会 占用 部分 绿化带",
          "有 居民 提出 可以 利用 闲置 空地 规划 停车 区 这样 既 不 破坏 绿化 也 能 兼顾 大家 的 需求 也有人 担心 车辆 太 多 会 堵住 小路 建议 部门 每天 派人 整理 提案 最后 提出 实施 前 要 先 试运行 一个月 再看 效果",
          "讨论 时 大家 都 觉得 这个 办法 利大于弊 虽然 需要 成本 可是 长远 看 能 提高 居民 出行 效率 如果 试运行 成功 再 正式 实施 如果 效果 不好 可以 及时 调整 位置 居民 代表 说 权衡 利弊 以后 支持 这个 举措 因为 它 灵活 又 不 会 给 小区 增加 太大 负担 如果 试运行 后 发现 停车 数量 超过 预期 大家 还 可以 再 增加 停放 区 或者 调整 价格 用 实际 数据 来 决定 下一步 的 安排"
      ],
      "wordCount": 161,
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
          "小王 去年 去 成都 工作 一开始 语言 和 饮食 都 不 习惯 他 记 住 一句 话 入乡随俗 到了 新 地方 就 先 尊重 当地 习惯 慢慢 地 他 学会 吃 辣 也 认识 了 很多 热情 的 朋友",
          "学习 中文 的 路上 他 也 吃过 苦 有时 背 单词 背到 半夜 第二天 还是 忘 他 没有 半途而废 而是 每天 早上 大声 朗读 二十分钟 后来 进步 越来越 明显 他 说 坚持 比 聪明 更 重要 一举两得 的 办法 就是 把 学习 和 生活 结合 起来",
          "他 还 学会 了 雪中送炭 和 画蛇添足 的 意思 朋友 生病 时 他 送去 热汤 这是 雪中送炭 自己 写 作文 时 本来 简单 的 句子 已经 很 好 他 又 加了 很多 难 的 成语 反而 显得 马马虎虎 画蛇添足 以后 他 写 东西 先 求 清楚 再 求 华丽 他 还 常 把 这些 成语 写在 日记 本 里 每 周 复习 一次 遇到 合适 的 情景 就 试着 用 出来 慢慢 就 不会 只 记得 意思 却 不 会 用 了"
      ],
      "wordCount": 167,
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
          "大学 毕业 后 小赵 和 几个 朋友 想 开 一家 小小 的 咖啡店 大家 找 合作 团队 时 最 看重 的 是 对方 做事 靠谱 如果 一开始 就 频繁 改 主意 以后 很难 合作",
          "开业 前 他们 去 网红 咖啡店 打卡 学习 人家 的 装修 和 菜单 还 在 社交 平台 种草 自己的 产品 有人 鼓励 他们 别 躺平 要 主动 找 客户 也有人 笑说 现在 做 生意 很 内卷 价格 低 了 就 没 利润",
          "店 开 了 一个月 生意 慢慢 好 起来 小赵 觉得 流行 语 虽然 有趣 但 真正 决定 成败 的 还是 品质 和 服务 他 常 提醒 大家 牛 的 团队 不是 光 会 说话 而是 能 把 承诺 的 事 一件 件 做 好 周末 店里 打卡 的 客人 越来越 多 他们 也 越来越 有 信心 小赵 说 以后 他 还 想 用 更 靠谱 的 服务 代替 只 靠 流行 语 宣传 把 每一位 客人 的 体验 都 放在 心里 这样 店 才能 走 得 更 远"
      ],
      "wordCount": 164,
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
          "林经理 收到 客户 关于 付款 方式 调整 的 最新 函件 后 没有 立刻 回复 而是 先 在 内部 把 过去 两年 的 合作 记录 全部 调出来 核对 财务 部门 认为 账期 延长 到 四十五天 会 增加 现金 压力 但 管理层 也 看到 对方 订单 稳定 回款 及时 是一个 值得 信任 的 合作 伙伴",
          "我司 经过 充分 评估 后 决定 原则上 同意 这次 调整 不过 在 回函 里 我们 明确 提出 三个 条件 第一 账期 从 交货 日 起 算 第二 超过 期限 的 部分 要 按 合同 条款 支付 合理 利息 第三 年度 采购 量 如果 达不到 约定 数量 双方 要 重新 商量 价格 这些 条件 既 保护 了 我方 底线 也 显示 出 合作 的 诚意",
          "客户 对 我方 的 回复 表示 欣赏 认为 我们 不是 简单 地 让步 而是 真正 想 把 合作 做 长久 双方 约定 本 周 内 完成 签章 并 把 新 条款 写进 补充 协议 避免 以后 再 为 同一 问题 反复 讨论 谈判 过程中 我们 也 提到 海运 成本 上涨 的 压力 希望 对方 能 理解 交货 期 的 安排",
          "最后 双方 在 会议 上 共同 确认 这 次 调整 是 双赢 的 安排 客户 获得 更 灵活 的 付款 安排 我方 则 获得 更 稳定 的 订单 和 长期 合作 机会 林经理 在 总结 时 说 谈判 不是 比 谁 更 强硬 而是 在 坚持 原则 的 基础上 找到 对 双方 都 有利 的 办法 只要 彼此 有 诚意 让步 也 能 成为 合作 的 新 起点",
          "补充 协议 签订 以后 财务 部门 每月 都 要 和 客户 对账 一次 把 到期 金额 和 预计 回款 日期 提前 标 出来 避免 临近 期限 才 发现 资金 安排 不上 他们 还 建立 了 一个 共同 的 联系人 小组 无论 是 订单 变化 还是 交货 延期 都 在 群里 留下 文字 记录 半年 后 双方 的 合作 量 比 上一年 增加 了 三成 但 逾期 付款 的 次数 却 降到 了 零 次 林经理 由 此 认为 好的 谈判 结果 不是 写在 纸上 就 结束 而是 要 在 日常 执行 中 不断 用 信任 和 记录 来 维护"
      ],
      "wordCount": 344,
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
          "本季度 跨境 电商 交易额 同比 增长 百分之十八 其中 拉美 市场 表现 尤为 亮眼 仓储 网络 覆盖 的 城市 从 上半年 的 十几个 增加到 三十多个 配送 时间 普遍 缩短 第三方 调查 显示 消费者 对 本地 退货 服务 的 满意度 明显 提高",
          "分析 人士 认为 本地化 物流 网络 的 完善 是 推动 增长 的 关键 因素 海外仓 提前 把 热销 商品 放在 当地 仓库 既 降低 空运 成本 也 让 买家 更快 收到 货物 随着 移动 支付 的 普及 许多 过去 不敢 在线 下单 的 用户 现在 也 开始 尝试 小额 购买",
          "不过 报道 也 提醒 风险 正在 同步 上升 汇率 波动 会 影响 利润 关税 政策 一旦 调整 部分 类别 的 订单 就会 立刻 下滑 专家 因此 建议 企业 不要 只 看 增长 数字 还要 同时 跟踪 库存 周转 和 退货率 用 更 全面 的 数据 判断 趋势 是否 健康",
          "从 长期 看 这 一轮 增长 不是 单一 平台 的 偶然 好运 而是 物流 支付 和 内容 营销 共同 驱动 的 结果 企业 如果 能 把 本地 服务 做 深 把 产品 质量 做 稳 即使 市场 竞争 越来越 激烈 也 仍然 能 找到 持续 增长 的 空间 新闻 阅读 的 价值 就在 于 不 只 看 头条 的 好 消息",
          "与此同时 传统 零售 企业 也 在 加快 转型 过去 只靠 门店 销售 的 商家 现在 纷纷 开设 线上 频道 把 直播 内容 和 本地 配送 结合 起来 海外 仓 里 的 智能 客服 工具 日益 普遍 能 用 当地 语言 回答 常见 问题 也 能 在 退货 高峰 时 自动 生成 工单 分给 人工 处理 分析师 指出 谁 能 先 把 数据 系统 和 服务 网络 打通 谁 就 更 有 机会 在 增长 放缓 时 保持 稳定 这 也 说明 新闻 里 的 每 一个 百分比 背后 都 站着 具体 的 企业 选择 而不是 抽象 的 潮流"
      ],
      "wordCount": 298,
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
          "小雨 问 明 那个 老客户 到底 是 怎么 挽回 的 明 笑着 说 我们 不是 靠 降价 留住 他 的 而是 通过 定制 化 服务 解决 痛点 才 赢回 信任 的 这 话 里 的 是……的 正是 为了 强调 真正 起 作用 的 方法",
          "客户 原来 对 价格 非常 敏感 每次 报价 都 要 反复 比较 明 没有 一味 降价 而是 亲自 去 客户 公司 看了 一次 发现 他们 真正 烦恼 的 不是 单价 而是 售后 响应 太慢 每次 出 问题 都 要 等 很久 这次 我们 给 他 配了 专属 客服 还 把 常见 问题 做成 清单 发给他",
          "明 出差 回来 时 已经 累得 连 最 爱 喝 的 冰美式 都 没 动 几口 小雨 打趣 说 他 这是 连 咖啡 都 顾不上 了 明 笑着 说 出差 是 昨天 晚上 坐 红眼 航班 回来 的 到 家 已经 凌晨两点 今天 还要 把 方案 交给 客户 所以 更 不能 在 服务 上 马虎",
          "客户 收到 新的 服务 方案 后 很 受 触动 他说 过去 换 供应商 是 因为 对方 态度 冷淡 这次 明 不是 用 嘴 说 好 而是 用 实际 行动 解决 了 问题 所以 才 愿意 继续 合作 小雨 和 明 总结 说 挽回 客户 靠 的 从来 不是 一句 便宜 二字 而是 让 对方 真正 感到 被 重视 和 被 理解",
          "第二天 客户 居然 主动 给 明 打来 电话 说 新的 响应 流程 比 以前 快 了 一倍 很多 问题 在 群里 问 一句 就 解决 了 明 听完 很 高兴 但 也 有些 疲惫 他 把 这 次 经验 写进 复盘 笔记 提醒 自己 以后 拜访 客户 时 少 说 套话 多 问 对方 到底 卡在 哪里 小雨 看完 笔记 说 这 才 是 是……的 真正 用法 把 结论 放 在前面 把 过程 说 清楚 别人 一听 就 知道 你 到底 靠 什么 赢得 了 信任 而不是 只靠 一句 好 运气"
      ],
      "wordCount": 306,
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
          "现在 很多人 工作 生活 都 离不开 算法 推荐 打开 手机 看 新闻 购物 听 音乐 平台 会 根据 以前 的 兴趣 推来 相似 内容 有学者 认为 这样 能 节省 信息 筛选 时间 让 用户 更快 找到 自己 需要 的 东西",
          "但 也有 声音 提醒 过度 依赖 算法 容易 让 人 陷入 信息茧房 以为 自己 看到 的 就是 全部 世界 长期 只 接触 同一 类 观点 独立 思考 能力 就 会 慢慢 变弱 一方面 效率 提高 了 另一方面 视野 可能 变窄 这 正是 科技 伦理 需要 权衡 的 代价",
          "在 绿色 消费 方面 变化 也 很 明显 许多 品牌 开始 采用 可降解 包装 虽然 短期 内 生产 成本 有所 上升 但 从 长远 来看 这 不仅 赢得 了 年轻 消费者 的 认可 也 降低 了 环境 负担 监管 部门 因 此 强调 企业 不能 只 算 眼前 的 账 还要 把 隐私 保护 和 碳排放 一起 纳入 决策",
          "理想 的 做法 不是 拒绝 技术 也 不是 完全 依赖 技术 而是 让 技术 服务 于 人的 判断 平台 应 公开 基本 规则 用户 也 应 主动 跳出 熟悉 的 信息 圈 多 看 不同 来源 的 报道 企业 在 追求 方便 的 同时 更要 守住 可持续 的 原则 这样 效率 与 公平 隐私 与 创新 才 能 找到 一个 可以 长期 共存 的 平衡点",
          "在 个人 生活 里 低碳 的 选择 也 正在 变 多 很多人 出门 优先 坐 地铁 买菜 带 环保 袋 点 餐 时 选 少包装 的 餐厅 这些 看似 小 的 动作 如果 有 足够 多 的 人 坚持 就能 形成 真正 的 市场 压力 促使 企业 改 包装 改 配送 也 改 宣传 方式 专家 提醒说 技术 本身 没有 好坏 关键 在于 使用 它 的 规则 是否 公开 是否 保护 每个 人 的 选择 权 当 平台 愿意 解释 推荐 逻辑 当 用户 愿意 主动 寻找 不同 声音 时 创新 才 不会 以 牺牲 自由 为 代价"
      ],
      "wordCount": 310,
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
          "这次 产品 改版 让 团队 都 很 满意 新版 保留了 原有 简洁 的 交互 逻辑 同时 优化 了 加载 速度 打开 页面 几乎 不用 等 用户 普遍 觉得 用 起来 更 流畅 可以说 是 锦上添花",
          "反观 上一版 加入 的 繁琐 弹窗 就 显得 有些 画蛇添足 用户 每 点 一步 都 要 关 一次 提示 很多 人 直接 放弃 操作 新版 把 这些 多余 的 提醒 删掉 后 数据 立刻 好转 经理 说 以后 做功能 要 先 问 是不是 真的 需要 不能 为 了 显示 工作 量 而 堆 东西",
          "新 员工 小李 刚 入职 时 对 业务 还 不 熟悉 但 他 没有 急于求成 而是 踏踏实实 循序渐进 地 向 老 同事 请教 遇到 不懂 的 地方 先 自己 查资料 再 带着 问题 去 问 半年 后 他 已经 能 独当一面 独自 负责 一个 小项目 了",
          "团队 复盘 时 大家 总结 说 工作 里 既 要 精益求精 也 要 当机立断 该 快 的 地方 快 该 细 的 地方 细 成语 用 好 了 能 让 表达 更 精炼 但 前提 是 先 把 事情 做 对 再 把 话 说 美 如果 只 会 背 成语 却 不 落实 到 行动 里 再 好 的 词 也 会显得 空泛",
          "复盘 会 上 经理 还 举 了 另一个 例子 说 过去 有 同事 写 报告 时 什么 都 想 往 里 放 结果 文章 又 长 又 乱 后来 他 学会 先 列 提纲 再 有条不紊 地 填 内容 每次 只 解决 一个 问题 效率 明显 提高 这 正是 事半功倍 的 做法 先 想 清楚 再 动手 表面 看 慢 一点 实际 却 少走 很多 弯路 团队 现在 把 这 条 经验 写在 墙上 提醒 大家 成语 是 用来 帮 表达 的 不是 用来 掩盖 思考 的 谁 能 把 话 说 得 短 而 准 谁 的 工作 就 更 容易 被 别人 听懂 和 执行"
      ],
      "wordCount": 306,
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
          "季度 汇报 开始 时 运营 负责人 先 报告 海外 市场 表现 稳健 客单价 同比 提升 百分之十二 日活跃 用户数 环比 增长 百分之十五 移动端 流量 占比 已经 超过 八成 说明 移动端 改版 初见 成效",
          "接着 他 指出 当前 的 瓶颈 在于 获客 成本 的 攀升 广告 投放 虽然 带来 了 流量 但 转化率 并 没有 同步 提高 部分 渠道 的 点击 很高 下单 却 很少 如果 不 调整 结构 下个季度 的 利润 就会 被 广告费 吃掉",
          "团队 讨论 后 决定 一边 优化 广告 投放 结构 把 预算 往 高转化 渠道 倾斜 一边 提升 自然 流量 的 占比 做法 包括 改善 搜索 页面 做好 老 用户 复购 提醒 并 把 热销 商品 的 说明 写 清楚 得益于 这些 措施 上个月 的 波动 已经 慢慢 收窄",
          "最后 负责人 总结 说 数据 不是 用来 炫耀 好 数字 的 而是 用来 发现 问题 的 同比 看 年与年 的 变化 环比 看 近期 的 变化 比重 看 哪一部分 最 重要 只有 把 三者 结合 起来 汇报 才 不会 变成 单纯 报 喜 同事们 也 表示 以后 每周 都要 用 这样 的 框架 检查 一次 业务 状态",
          "下个 季度 的 计划 已经 排出来 自然流量 团队 要 每周 更新 内容 并 测试 标题 和 图片 的 组合 广告 团队 则 把 预算 分成 三 档 高转化 的 渠道 多 投一点 正在 观察 的 渠道 少 投一点 完全 没有 订单 的 立刻 停掉 负责人 强调 每次 调整 都 要 留下 记录 写清 为什么 调 调完 后 一周 看 哪 个 数字 变 了 如果 只看 当天 的 点击 就 匆忙 改 方向 数据 反而 会 被 短期 波动 带着 走 只有 把 同比 环比 和 比重 放在 同一张 表里 才能 真正 判断 增长 是 健康 的 还是 靠 钱 砸 出来 的"
      ],
      "wordCount": 282,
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
          "很多人 总觉得 只有 去 远方 才 算 旅行 难道 自己 生活 了 十年 的 城市里 就 没有 值得 重新 发现 的 风景 吗 慢下来 走走 老街 菜市场 和 河边 小路 往往 就 能 找到 以前 没 注意 到 的 美",
          "小王 这次 提交 的 方案 被 退回来 修改 他 一个人 在 工位上 闷闷不乐 觉得 自己 的 努力 都 被 否定 了 同事 劝 他 说 这次 退回 并不 是 针对 你 个人 何必 这么 灰心 呢 难道 一次 修改 就 能 否定 你 之前 的 全部 努力 吗",
          "这样的 反问 句 听起来 是 问题 实际上 是 在 提醒 对方 换 个 角度 想 想 说 的 人 也 没有 发火 只是 把 遗憾 和 鼓励 一起 放 进 话里 何必 和 难道 用 在 一起 语气 会 更 强烈 但 也 更 需要 看 场合 太 多 时 容易 让 对方 觉得 被 质问",
          "周末 小王 跟着 同事 在 城里 走了一圈 重新 拍了 许多 照片 他 发现 自己 家附近 的 老 树 和 小店 都 有 故事 回到 公司 后 他 把 方案 里 的 表达 改得 更 温和 客户 很快 就 通过 了 他 感慨 说 反问 不是 为了 争 输赢 而是 为了 让 人 真正 停下来 想一想",
          "后来 小王 在 团队 分享 时 说 以前 总觉得 反问 是 在 跟 人 抬杠 现在 才 明白 究竟 身边 有 没有 美 何尝 不是 先 观察 再 评价 这些 话 语气 不 重 却 能 把 人 从 抱怨 里 拉 出来 同事 也 补充 说 语气 越 正式 的 场合 越 要 少 用 未免 这 类 听起来 像 指责 的 词 例如 未免 太 急 了 虽然 是 好意 对方 却 可能 听成 不 信任 真正 有效 的 劝解 往往 是 先 承认 对方 的 感受 再 用 一个 问题 帮 他 看见 另一 面 这样 的 表达 不 会 让 人 下 不来 台 也 更 容易 带来 真正 的 行动 改变"
      ],
      "wordCount": 315,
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
          "本公司 今天 特此 澄清 近期 市场上 流传 的 内部 折扣 链接 均 非 官方 渠道 发布 请 广大 消费者 切勿 轻信 以免 造成 财产 损失 公司 表示 已经 向 平台 提交 证据 并 将 配合 有关部门 调查",
          "据 行业 媒体 透露 两家 头部 物流 企业 正在 洽谈 战略合作 不过 截至 目前 双方 官方 均 未 对 这 一 消息 作出 正面 回应 记者 强调 目前 只能 说 正在 接触 不能 写成 已经 签约 否则 就 会 把 推测 当成 事实 传出去",
          "另外 有 消费者 在 社交 平台 上 说 收到 了 假 客服 的 电话 对方 要求 提供 验证码 公司 呼吁 大家 有 问题 直接 通过 官方 应用 或 客服 热线 核实 不要 点 来历 不明 的 链接 更 不要 把 密码 告诉 任何 人 安全 部门 还 会 每天 公布 最新 的 防骗 提醒",
          "负责 转述 的 编辑 说 用语 要 精准 表示 是 态度 强调 是 重点 透露 是 消息 来源 否认 是 明确 不承认 澄清 是 把 误会 说 清楚 如果 每 个 词 都 用 得 准确 读者 就 能 分清 哪些 是 已确认 的 事实 哪些 只是 一方 的 说法",
          "当天 晚上 编辑部 又 收到 一封 读者 来信 说 网上 有 人 把 旧 新闻 换 了 标题 重新 发出来 造成 很多人 误传 编辑 立刻 安排 记者 追溯 原文 发布时间 并请 公司 证实 那 条 折扣 链接 的 真伪 公司 回复 说 已经 锁定 了 几个 假 账号 正在 取证 通过 这件事 大家 再次 意识到 转述 不是 简单 的 复制 粘贴 而是 要 给 每 一句话 找到 出处 如果 一 条 消息 只有 一个 来源 又 没有 官方 回应 就 只能 写 成 正在 核实 不能 为了 点击 而 把 猜测 写成 定论 编辑 还 提醒 大家 如果 一 条 消息 涉及 钱 和 安全 更 要 先 等 官方 回应 再 转发 因为 错误 的 信息 传得 越 快 纠正 起来 就 越 难 也 越 容易 给 别人 带来 真正 的 损失"
      ],
      "wordCount": 319,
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
          "创业 初期 的 日子 极其 艰难 哪怕 连续 几个月 没有 盈利 创始 团队 也 没有 轻言 放弃 而是 不断 打磨 产品 最终 赢得 了 第一批 忠实 用户 这 种 无论 环境 多 苦 都 要 坚持 方向 的 态度 后来 被 很多 同行 引用",
          "创始人 说 他们 始终 相信 即使 短期 内 看不到 立竿见影 的 回报 只要 方向 正确 长期 积累 的 价值 终会 在 未来 显现 当时 投资人 几次 劝 他们 先 做 能 快速 赚钱 的 小项目 他们 固然 也 动心 过 但 退一步 讲 如果 一开始 就 偏离 核心 产品 以后 只会 更 被动",
          "团队 最难 时 现金 只够 发 两个月 工资 有人 提议 裁掉 一半 员工 创始人 拒绝 了 他 说 哪怕 大家 一起 降薪 也 要 保住 核心 团队 因为 产品 的 每个 细节 都 在 这些 人 手里 无论 外部 怎么 唱衰 他们 每周 都 开 一次 公开 复盘 把 问题 摆在 桌上 解决",
          "一年 以后 口碑 真的 起来 了 用户 数量 翻了 几倍 早期 的 忠实 用户 还 介绍 了 朋友 创始人 总结 说 让步 句 用 好 了 不仅 是 语法 练习 更 是 态度 的 表达 它 告诉 别人 条件 可以 变化 原则 不能 改变 只要 信用 还在 机会 总会 再 来",
          "现在 公司 已经 走出 最难 的 阶段 但 创始人 每 周 复盘 还是 会 提醒 大家 无论 产品 更新 多 快 都 不能 丢掉 当初 的 信用 他们 把 客服 响应 时间 写进 内部 考核 把 用户 投诉 当成 产品 改进 的 清单 而不是 删除 差评 的 任务 有 新人 加入 时 老 成员 会 讲 这 段 哪怕 没有 盈利 也 不 放弃 的 经历 让 大家 明白 坚持 不是 固执 而是 在 方向 已经 验证 的 时候 愿意 为 长期 价值 多 撑 一 段 时间"
      ],
      "wordCount": 289,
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
          "今天 服务器 短暂 宕机 事件 让 好几个 部门 都 很 紧张 技术团队 在 十五分钟 内 完成 切换 恢复 没有 造成 数据 丢失 负责人 第一 时间 向 大家 通报 进度和 下一步 安排 避免 各种 猜测 继续 传开",
          "原 来 这次 故障 的 根源 是 一个 自动 监控 没有 及时 报警 导致 切换 时间 被 拉长 明天 上午 十点 我们 将 召开 复盘会 重点 完善 自动 监控 预警 机制 并 把 每个 环节 的 负责人 写 清楚 这样 下次 出现 问题 时 就 不会 互相 推诿",
          "会议 上 产品 部 同事 提到 最近 需求 变更 让 设计 和 测试 都 加班 很 多 负责人 先 共情 大家 的 压力 再 对事不对人 地 提出 方案 设计组 今天 先 出 核心 页面 测试组 明天 一早 跟进 大家 共同 分担 当务之急 的 部分",
          "会后 大家 都 表示 这种 先 理解 情绪 再 解决 问题 的 沟通 方式 很有 用 妥协 不是 谁 输 谁 赢 而是 把 客户 的 合规 截止 期限 和 团队 的 精力 都 算 进去 共同 找 一个 可以 执行 的 办法 一次 冲突 处理 好 反而 能 让 之后 的 合作 更 顺畅",
          "第二天 复盘 会 上 技术 负责人 先 请 大家 换位思考 如果 自己 是 半夜 被 叫起来 的 值班 同事 会 希望 收到 什么样 的 信息 大家 讨论 后 决定 以后 报警 消息 必须 写清 时间 影响 范围 和 已采取 的 措施 不能 只 发 一句 出 问题 了 产品 部 也 表示 以后 需求 变更 会 提前 两天 通知 并 附上 客户 的 合规 依据 这样 设计 和 测试 就 能 提前 安排 人手 这 次 轻微 的 冲突 反而 让 团队 学会 了 更 成熟 的 协作 方式 大家 还 把 这 次 的 做法 写进 团队 手册 提醒 以后 新 加入 的 同事 先 看 记录 再 开会 先 共情 再 讨论 这样 每次 出现 分歧 都 能 更 快 找到 出路"
      ],
      "wordCount": 307,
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
          "这周 的 联调 会 开到 晚上 十点 还 没有 结束 设计组 认为 产品组 临时 变更 需求 太 频繁 产品组 则 抱怨 排期 太 慢 每次 讨论 都 变成 情绪 对抗 项目 经理 看 在 眼里 决定 先 把 双方 的 职责 边界 重新 梳理 清楚",
          "项目组 重新 整理 后 明确 自 本周 起 所有 需求 变更 都 要 提前 四十八 小时 提交 书面 说明 写清 变更 原因 影响 范围 和 期望 时间 再 由 双方 负责人 共同 确认 后 才能 执行 口头 说 的 不 算 数 临时 插进来 的 需求 一律 进入 下周 的 评估 池",
          "经理 还 建议 先 冻结 本周 的 版本 范围 把 已经 确认 的 功能 做 稳 临时 想法 放到 下周 再 评估 这样 设计组 不用 反复 改图 测试组 也 能 按 计划 工作 大家 各退 一步 先 保证 本周 交付 再 谈 优化 细节 这种 折中 办法 虽然 不 完美 却 能 避免 团队 持续 内耗",
          "有人 担心 流程 变 严 了 以后 效率 会 下降 经理 解释说 恰恰 相反 过去 很多 时间 都 浪费 在 反复 确认 和 返工 上 现在 每 个 变更 都有 记录 责任 也 更 清楚 疏导 情绪 的 关键 不是 让 大家 少 说话 而是 把 讨论 放到 有 依据 的 书面 材料 上",
          "一周 后 版本 顺利 上线 联调 时 的 争吵 明显 少 了 产品组 提前 提交 的 说明 让 设计组 能 提前 准备 测试组 也 不再 突然 加班 项目 经理 在 复盘 中 说 达成共识 不是 靠 一次 会议 的 口号 而是 靠 每 个 小 规则 累积 出来 的 信任 以后 如果 再 有 分歧 大家 先 看 记录 再 谈 方案 项目 经理 最后 说 协调 冲突 靠 的 不是 嗓门 大 而是 把 规则 提前 写 清楚 把 责任 分到 每 个人 头上 大家 只要 按 同 一个 标准 做事 争吵 自然 就 少 了"
      ],
      "wordCount": 304,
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
          "今天 早上 一条 网传 消息 说 某市 下月 起 全面 取消 地铁 优惠卡 还 配上 看起来 很 正式 的 红头 文件 截图 很多 人 转发 后 交通部门 赶紧 发布 辟谣 声明 说 这 是 不实 消息 现有 优惠 政策 保持 不变",
          "经 向 市交通委 核实 那 张 截图 是 别人 拼接 的 文件 头 没有 编号 也 没有 公章 发布 渠道 不是 官方 账号 只是 一个 几乎 没有 粉丝 的 小 号 市交通委 呼吁 市民 不要 相信 非官方 渠道 的 截图 有 问题 可以 通过 官方 应用 查询 余额 和 政策",
          "调查 显示 超过 七成 受访者 曾 被 情绪化 的 夸张 标题 误导 一位 专家 指出 培养 媒体 素养 的 第一步 就是 养成 对 单一 信源 保持 合理 怀疑 的 习惯 看到 标题 先 点进 原文 看 时间 出处 和 完整 语境 不要 只 看 一句话 就 转发",
          "编辑部 这次 还 做了一个 案例 分析 把 最初 的 谣言 如何 从 群聊 传到 短视频 再 被 大号 转载 的 路径 画 出来 通过 交叉核验 记者 找到 了 三个 独立 信源 都 证明 优惠卡 没有 取消 断章取义 的 标题党 手法 一旦 被 拆穿 就 很难 继续 传播 读者 小李 说 这 次 他 特意 把 原文 链 接 保存 下来 以后 再 看到 类似 的 红头 文件 截图 会 先 查 编号 和 发布 时间 再 决定 要不要 转发 给 家人 他 还 把 判断 过程 写成 短 短 的 笔记 发到 群里 提醒 大家 不要 只看 标题 就 下 结论",
          "结尾 编辑 提醒说 客观 不是 不表达 立场 而是 先 把 事实 查清 再 表达 判断 面对 信息茧房 里 不断 重复 的 说法 越 要 主动 寻找 不同 来源 进行 甄别 只有 这样 我们 才 不会 被 一张 假 截图 和 一个 夸张 标题 带着 走"
      ],
      "wordCount": 285,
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
          "自 明年 第一季度 起 本集团 所有 一级 供应商 都 要 定期 披露 生产 能耗 和 废水 处理 数据 报告 要 由 第三方 机构 抽查 数据 不 实 的 会 被 暂停 新 订单 集团 采购 部 说 这 不是 一句 口号 而是 写进 框架 协议 的 硬 要求",
          "优先 采用 再生铝 的 合作伙伴 以及 使用 认证 纸材 的 供应商 将 获得 更 长期 的 框架 订单 采购 部 解释说 过去 大家 只比 价格 现在 还 要 看 碳排放 和 循环利用 能力 谁 能 提供 可 追溯 的 记录 谁 就 更 容易 进入 长期 供应链",
          "过去 团队 觉得 环保 包装 太贵 引入 可循环 周转箱 后 虽然 前期 投入 高 了 些 然而 一年 内 纸箱 采购 成本 反而 下降 百分之二十五 仓储 部 测算 说 周转箱 平均 能 用 十几次 破损 后 也 可以 修理 再 用 比 一次性 纸箱 更 符合 合规 要求",
          "不过 转型 也有 难点 一些 小 供应商 资金 紧张 改造 废水 处理 设备 需要 几个月 集团 因此 设立 了 过渡 期 并 提供 技术 支持 但 倒逼 的 方向 不会 变 不能 如期 提交 数据 的 企业 要 承担 订单 减少 的 后果 供应链 的 绿色 标准 越来越 像 一张 入场券",
          "分析 人士 认为 绿色 供应链 不是 额外 的 公益 项目 而是 未来 竞争 的 基础 客户 越来越 要求 看 碳 足迹 银行 和 保险公司 也 会 参考 这 些 数据 谁 早一点 建立 溯源 系统 谁 就 能 在 招标 中 多 一份 底气 采购 部 还 计划 明年 春天 组织 一次 供应商 培训 请 第三方 机构 讲 数据 填报 的 方法 也 请 已经 完成 改造 的 企业 分享 经验 有 企业 负责人 表示 这些 标准 看起来 很 严 但 一旦 进入 长期 名单 订单 就 更 稳定 值得 提前 投入"
      ],
      "wordCount": 287,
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
          "最近 很多 消费者 反映 遇到 自动续费 和 虚假宣传 的 问题 小周 上个月 开通 了 某 视频 网站 首月 一元 试用 结果 次月 在 没有 任何 短信 提醒 的 情况下 被 自动 扣款 三十元 她 气得 立刻 联系 平台 客服",
          "消费 维权 可以 分 三步 第一步 留存 证据 包括 付款 凭证 商品 瑕疵 照片 和 与客服 的 沟通 记录 第二步 先 与 平台 官方 客服 协商 说明 诉求 第三步 协商 无果 时 通过 全国 平台 提交 书面 投诉 并 附上 全部 材料",
          "客服 听完 小周 的 情况 后 表示 可以 在 应用 商店 的 订阅 管理 里 先 取消 自动续费 再 申请 退还 当月 未使用 的 费用 小周 按 步骤 保存 了 截图 和 扣款 记录 第二天 钱 就 退回 了 她 说 以前 总觉得 维权 麻烦 没想到 留 好 凭证 后 举证 并不 难",
          "法务 人员 提醒说 还 要 警惕 霸王条款 有的 商家 用 很小 的 字 写 着 默认 同意 续费 或者 概不 退货 遇到 这种 情况 不要 轻信 口头 承诺 要 对照 相关 规定 理性 沟通 如果 商家 故意 拖延 可以 把 时间线 和 证据 一 起 提交 给 有关部门",
          "这次 经历 让 小周 养成 了 一个 习惯 开通 任何 试用 前 都 先 关闭 自动续费 并 设置 提醒 她 把 方法 分享 给 朋友 说 保护 权益 不是 为了 占 便宜 而是 为了 让 商家 知道 规则 对 每 个人 都 公平 她 还 把 这 次 的 沟通 时间线 整理 成 一 页 纸 发给 朋友 参考 朋友 看完 后 说 原来 只要 把 订单 号 扣款 时间 和 客服 回复 都 留好 维权 就 不 需要 吵架 也 能 把 问题 解决 得 又 快 又 清楚 朋友 也 学着 她 的 方法 把 每次 扣款 的 短信 都 截图 保存 一个 月 后 发现 有 一笔 误扣 立刻 就 申请 成功 了 这 让 大家 更 相信 留证据 比 吵架 更 有用"
      ],
      "wordCount": 308,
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
          "公司 推行 远程 办公 以后 有人 担心 沟通 变慢 效率 下降 负责人 却 说 问题 不在 地点 而在 方法 如果 大家 还 用 开不完 的 会议 和 连环 消息 催促 回复 无论 在 家还是 在 办公室 都会 疲惫",
          "因此 团队 制定 了 异步 沟通 准则 非紧急 事务 优先 使用 文档 评论 写清 背景 和 期望 时间 不 连续 催促 即时 回复 需要 讨论 的 问题 再 约 一个 短 会 每天 十点 到 十六点 是 核心 协同 窗口 这段时间 大家 尽量 在线 处理 重要 事项",
          "晚上 八点 以后 除非 是 线上 故障 严禁 发送 工作 消息 负责人 说 自律 不 是 一个 人 的 事 而是 团队 共同 维护 边界 如果 总在 深夜 发 消息 看似 负责 其实 会 让 别人 长期 焦虑 倦怠 增加 员工 的 流失率 反而 影响 交付",
          "调查 显示 只要 减少 一半 冗余 例会 并 明确 每周 交付 清单 多数 员工 的 专注度 反而 提高 了 同步 的 会议 应该 用来 做 决策 而不是 汇报 进度 进度 写在 文档 里 同事 随时 能 看 需要 补充 再 评论 这样 既 节省 时间 也 减少 误解",
          "几个月 后 团队 显然 更 稳定 地 工作 了 负责人 总结 说 远程 效率 的 瓶颈 不是 网络 而是 习惯 把 重要 的 事 写下来 把 不急 的 事 放慢 把 休息 的 时间 留出来 团队 的 信任 才会 越来越 强 负责人 还 提醒 新人 如果 远程 工作 时 出现 焦虑 可以 先 把 当天 的 任务 写成 清单 每 完成 一项 就 划掉 一项 晚上 不 再 看 工作 群 用 运动 和 阅读 代替 反复 刷新 消息 这样 的 小 习惯 看似 简单 却 能 长期 保护 专注度 团队 还 定期 回顾 哪些 会议 是 真正 需要 的 哪些 可以 用 文档 代替 每次 删掉 一个 冗余 例会 大家 的 日历 就 空出 一 块 时间 可以 用来 做 深 工作 或 休息 这样 的 调整 不 需要 大 的 改革 却 能 让 每天 的 节奏 慢慢 变 得 更 舒服"
      ],
      "wordCount": 323,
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
          "今年 本市 计划 完成 两百 个 老旧 小区 的 综合 改造 重点 包括 外墙 保温 雨污 分流 管网 更新 增设 新能源 充电 车位 以及 无障碍 适老化 通道 建设 这些 工程 看似 分散 却 直接 影响 居民 的 日常 生活",
          "过去 老小区 最 麻烦 的 是 夏天 漏雨 冬天 管道 冻 住 楼道 灯 也 时常 坏 改造 后 墙体 保温 能 让 室内 温度 稳定 下水 管网 分开 后 河道 水质 也 会 变好 施工 队 还 要 提前 公示 时间 避免 在 老人 休息 时 大声 施工",
          "近年来 许多 特大 城市 大力 推进 租购并举 政策 在 产业 园区 周边 配建 了 大量 人才 公寓 租金 低于 市场价 三成 还 可以 按 政策 落户 和 就近 入学 年轻 员工 不用 每天 通勤 两小时 职住平衡 才 真正 实现 园区 的 招商 也 更 容易",
          "不过 专家 提醒说 保障房 的 供给 不能 只算 数量 还要 看 配套 学校 医院 和 地铁 站 是否 同步 建成 如果 房子 建 在 交通 不便 的 地方 租金 再 低 也 会 空置 城市 治理 需要 把 土地 财政 就业 和 通勤 一起 规划",
          "今年 的 改造 清单 已经 公布 到 社区 居民 代表 可以 参加 听证 提出 哪些 楼栋 先 改 哪些 公共 活动室 要 保留 市政府 说 每个 小区 还要 有 后续 维护 资金 不能 改完 就 撒手 无论 是 老旧小区 还是 人才 公寓 从 长远 看 都要 让 人 住得 安全 也 住得 方便 居民 代表 还 建议 改造 小区 要 预留 老人 活动 和 儿童 玩耍 的 空间 不能 只 修 外墙 和 管道 就 算 完成 市政府 表示 会 把 后续 维护 费用 纳入 年度 预算 每 年 检查 一次 充电 车位 和 无障碍 通道 的 使用 情况 及时 修复 损坏 的 设施"
      ],
      "wordCount": 282,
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
          "小王 拿到 年终奖 后 没有 立刻 花掉 而是 先 把 钱 分成 三份 三成 存进 货币 基金 做 备用金 五成 定投 宽基 指数 剩下 两成 用来 进修 专业 课程 他 说 理财 第一步 不是 找 最高 收益 而是 先 保证 流动性",
          "理财顾问 提醒他 投资 有 风险 入市 需 谨慎 过往 业绩 不 代表 未来 表现 任何 声称 保本 高收益 的 产品 都要 仔细 核查 小王 把 每月 固定 支出 列 出来 先 留够 三到六个月 的 生活费 再 决定 投多少 这样 市场 波动 时 也 不用 急着 卖 基金",
          "资产配置 的 核心 是 分散风险 不要 把 所有 钱 放进 一个 行业 或 一只 股票 年轻 时 可以 多 承受 一点 波动 年纪 大 了 就 要 更 稳健 一些 小王 因此 定期 复盘 自己 的 组合 看 收益率 也 看 最大 回撤 是否 还 在 承受 范围 内",
          "他 还 记账 控制 冲动 消费 每次 想 买 贵重 东西 都 先 等 三天 如果 三天 后 还 觉得 需要 再 购买 半年 后 他 发现 支出 减少 了 应急 基金 也 建 了 起来 通货膨胀 虽然 会 让 现金 慢慢 贬值 但 有 计划 的 长期 定投 往往 比 频繁 猜 涨跌 更 稳妥",
          "年底 复盘 时 小王 说 理财 不是 一夜 暴富 的 游戏 而是 生活 安排 的 一部分 先 有 备用金 再 谈 收益 先 控制 风险 再 谈 增长 把 学习 和 健康 也 算 进 长期 投资 里 他 的 钱 才能 真正 服务 于 生活 而不是 让 自己 每天 为 涨跌 焦虑 他 还 给 自己 定 了 一个 原则 每 年 只 调整 一次 大 的 资产配置 平时 只 做 记录 不 因 短期 新闻 随意 追涨杀跌 这样 不仅 减少 手续费 也 能 让 心态 更 稳定 朋友 问 他 收益 最后 他 笑 着 说 先 能 睡 好 觉 才 是 真正 的 稳健"
      ],
      "wordCount": 301,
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
          "今年 上半年 全国 可再生能源 新增 装机 容量 占 总 新增 装机 的 八成 以上 风电 和 光伏 的 建设 速度 明显 加快 专家 表示 下一步 的 核心 在于 提升 电网 对 波动性 绿电 的 消纳 能力 否则 好 天气 发 的 电 也 可能 被 浪费",
          "储能 因此 成了 关键 环节 早上 光伏 发电 多 电池 先 存 起来 晚上 用电 高峰 再 放 出来 风电 存 起来 也有 同样 作用 抽水 蓄能 和 新型 电池 都 在 加快 建设 政府 还 在 推行 电价 改革 让 用 电 大户 更愿意 在 电 多 时 安排 生产",
          "十年前 大家 买 电动车 最 担心 里程 焦虑 如今 高速公路 服务区 几乎 都 配备 了 超充桩 充电 十五分钟 就能 增加 三百 公里 续航 用户 体验 已经 质变 电池 成本 也 因 为 规模 扩大 慢慢 下降",
          "不过 转型 并非 没有 挑战 矿产 资源 供应 集中 退役 电池 回收 不健全 都 可能 成为 新 的 瓶颈 专家 建议 在 发展 速度 的 同时 要 建好 回收 和 检测 体系 让 替代 不是 简单 的 换 设备 而是 整个 产业链 的 迭代 升级",
          "从 长期 看 新能源 转型 不仅 是 发电 方式 的 变化 更是 城市 交通 工厂 和 家庭 生活 的 同步 改变 家里 的 光伏 屋顶 工厂 的 储能 电池 巴士 的 电动 马达 都 会 慢慢 连成 一个 更 灵活 的 系统 谁 能 先 把消纳 和 安全 做好 谁 就 会 在 这 个 过程 里 获得 更 稳定 的 收益 电网 公司 也 表示 会 提前 公布 每 个 季节 的 新能源 出力 预测 帮助 工厂 安排 生产 时间 家庭 用户 可以 在 电价 低 时 给 电动车 充电 或 启动 洗衣机 这样 的 需求 响应 不仅 节省 费用 也 能 减少 拉闸 限电 的 风险"
      ],
      "wordCount": 286,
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
          "中国 传统 饮食 素有 南米北面 南甜北咸 之说 北方 人 爱 吃 面食 和 咸口 南方 人 更 爱 米饭 和 甜味 不过 随着 高铁 通达 和 人口 流动 加速 如今 成都 火锅 开遍 东北 西北 面馆 也 深受 江南 食客 喜爱",
          "我以前 总以为 南北 差异 只是 网上 的 段子 直到 去 广州 出差 才 发现 那里 的 菜市场 摊主 真的 可以 只 卖给 你 两根 小葱 还会 顺手 帮 把 鱼 清理 得 干干净净 南方 的 市场 讲 细致 北方 的 市场 讲 豪爽 两种 风格 都 很 有 亲切感",
          "气候 也 影响 生活 习惯 北方 冬天 有 集中 供暖 南方 冬天 湿冷 室内 反而 要 靠 小 太阳 取暖 一条 秦岭 淮河 分界线 看似 简单 却 分开 了 饮食 口味 种植 方式 和 很多 日常 选择 也 塑造 了 不同 的 地方 性格",
          "现在 南北 互相 借鉴 越来越 明显 北方 年轻人 爱 喝 奶茶 吃 寿司 南方 的 食客 也 学会 在 冬天 吃 烧烤 配 热汤 购物 方式 更 是 快速 融合 线上 下单 和 社区 团购 让 南北 城市 都 用 同一个 应用 分界线 仍然 存在 却 不再 是 隔阂 而是 可以 互相 欣赏 的 差异",
          "朋友 常 开玩笑 说 到 一个 新 城市 先 看 菜市场 和 早餐 就 能 猜到 当地 的 节奏 南方 的 早餐 精致 缓慢 北方 的 早餐 热闹 豪爽 入乡随俗 的 关键 不是 分 谁 对 谁 错 而是 欣赏 不同 生活 方式 背后 的 自然 条件 和 历史 习惯 交融 后 的 文化 反而 更 有 味道 他 还 说 现在 的 年轻人 到 别 的 城市 旅行 时 最 喜欢 先 去 菜市场 尝 小吃 再 看 老街 这种 旅行 方式 不 追 大 的 景点 却 能 更 快 理解 一个 地方 的 生活 节奏 也 更 容易 交到 本地 朋友"
      ],
      "wordCount": 293,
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
          "跨文化 团队 管理 最 难 的 不是 语言 而是 沟通 习惯 有的 成员 喜欢 在 会议 上 畅所欲言 有的 成员 习惯 会 后 深思 熟虑 再 提 建议 如果 负责人 只按 一 种 方式 开会 很多人 就会 慢慢 不再 说话",
          "一位 在 巴西 和 中国 团队 之间 做 桥梁 的 负责人 发现 巴西 同事 喜欢 在 会上 直接 表达 中国 同事 往往 更 倾向于 会后 补充 于是 他 设计 了 会前 书面 预读 加 会后 匿名 补充 的 机制 让 不同 风格 的 人 都 有 机会 被 听见",
          "他 还 给 团队 定了 三个 原则 给予 负面 反馈 时 采用 公开 赞扬 私下 复盘 的 方式 保护 成员 尊严 关键 决策 用 书面 双语 确认 避免 语义 偏差 定期 轮换 会议 主持 增强 归属感 这 些 做法 看似 简单 却 能 明显 提高 心理安全感",
          "共情 在 这里 不是 讨好 每个人 而是 理解 背后 的 文化 逻辑 高语境 沟通 里 一句 没关系 可能 其实 是 有 意见 低语境 沟通 里 直接 说 不 可能 更 不是 冒犯 负责人 要 学会 翻译 语气 而不 只是 翻译 单词 包容性 的 决策 机制 也 要 写清 异议 怎么 提出 如何 记录",
          "半年 后 团队 的 会议 质量 明显 更好 以前 不 说话 的 成员 开始 提前 写 预读 意见 直接 表达 的 成员 也 学会 等 别人 补充 大家 对 共识 的 理解 不再 是 谁 声音 大 谁 就 赢 而是 每 个 维度 都 被 考虑 过 跨文化 领导力 的 核心 就是 让 不同 背景 的 人 都 能 安心 地 贡献 自己 的 想法 负责人 最后 把 这些 经验 写成 一 页 的 团队 指南 发给 每 位 新 成员 指南 里 没有 复杂 的 理论 只有 具体 的 做法 会前 写 预读 会中 轮流 发言 会后 留 补充 时间 关键 决定 用 双语 确认 大家 只要 照着 做 就 能 慢慢 建立 起 互相 信任 的 工作 氛围"
      ],
      "wordCount": 309,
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
          "人力资源部 发出 通知 说 年度 绩效 面谈 将于 下周 启动 调薪 幅度 会 综合 个人 目标 达成率 和 部门 整体 贡献 来 核定 每位 员工 都 要 先 提交 一页 总结 把 过去 四个季度 的 成果 和 下一年 的 计划 写 清楚",
          "客户 部 的 周经理 提前 准备 了 详细 的 数据 他 带领 的 团队 在 过去 四个季度 把 客户 留存率 提升 了 十五个 百分点 投诉 数量 也 下降 了 四成 每次 续约 前 他 都 会 亲自 和 客户 确认 服务 问题 避免 到 最后 一刻 才 发现 风险",
          "面谈 时 他 提出 希望 申请 百分之十二 的 调薪 理由 不是 个 人 感觉 而是 市场 薪酬 调查 和 实际 成果 他 说 如果 只看 资历 不看 结果 团队 就 会 失去 动力 薪酬 应该 能 反映 贡献 也 要 给 优秀 的 人 留出 成长 空间",
          "人力资源 同事 听完 后 没有 立刻 答应 而是 把 公司 的 薪酬 带宽 和 福利 补贴 一起 解释 清楚 她 说 调薪 还要 看 部门 预算 和 全年 绩效 如果 下个季度 继续 保持 留存率 公司 会 在 年中 再 评估 一次",
          "会后 周经理 把 谈话 要点 写下来 发给 领导 确认 他 表示 理解 公司 的 流程 也 会 继续 把 重点 放在 客户 服务 上 他 认为 谈 薪资 不是 谈 运气 而是 把 价值 讲 清楚 把 目标 定 明确 这样 无论 结果 如何 双方 都 能 在 透明 的 基础上 继续 合作 面谈 后 一周 人力资源 部 发来 书面 回复 说 会 把 他 的 诉求 提交 给 部门 领导 并 在 下 个月 预算 会 上 一起 讨论 周经理 看完 后 没有 失望 反而 把 下 季度 的 目标 又 提前 列 了 出来 他 说 能 被 认真 记录 本身 就 是一种 尊重 剩下 的 就 看 自己 能不能 继续 用 结果 来 证明"
      ],
      "wordCount": 296,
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
          "公司 最近 更新 了 数据 安全 准则 第一 条 就 写 禁止 把 未加密 的 客户 资料 上传 到 外部 公共 模型 员工 如果 需要 用 人工智能 工具 处理 文件 必须 先 完成 匿名化 处理 并 记录 每一次 访问 日志",
          "安全 负责人 说 这样 做 是为了 防止 数据泄露 过去 有 企业 把 完整 的 客户 名单 发给 在线 工具 结果 被 第三方 保存 了 很久 后来 很难 追回 现在 每 个 部门 都 要 先 申请 权限 通过 审计 后 才能 使用 指定 的 内部 系统",
          "专家 强调 算法 透明度 和 数据 最小化 原则 是 保障 数字 时代 公民 隐私 的 两大 支柱 也就是 说 系统 收集 信息 时 只收 必需 的 部分 做 决定 时 要 能 解释 依据 不能 让 用户 连 自己 的 数据 被 用到哪里 都 不 知道",
          "在 产品 设计 上 团队 也 开始 注意 偏见 问题 如果 训练 数据 只 来自 一个 地区 算法 就 可能 对 其他 群体 作出 不公平 判断 因此 上线 前 要 做 多轮 测试 并 把 网络安全 检查 和 合规 审查 一起 完成 才 能 发布",
          "员工 培训 时 安全 部 反复 提醒 不要 在 公共 模型 里 输入 密码 身份证号 和 商业 秘密 遇到 不确定 的 情况 先 问 安全 负责人 宁可 多 问 一句 也 不要 让 一次 方便 变成 长期 风险 伦理 不是 写在 墙上 的 口号 而是 每 天 操作 时 的 具体 习惯 安全 部 还 安排 每 个 月 一次 的 小 培训 用 真实 案例 讲 清楚 哪些 信息 绝对 不能 外传 哪些 可以 在 内部 系统 里 处理 新 员工 入职 时 就 要 通过 这 个 测试 才 能 申请 客户 数据 的 访问 权限 负责人 说 规则 如果 只 写 在 文件 里 没人 认真 看 就 等于 没有 只有 让 每 个人 在 工作中 反复 练习 才能 真正 形成 习惯"
      ],
      "wordCount": 302,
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
          "能源 白皮书 显示 去年 风电 和 光伏 装机 容量 再创新高 工业 部门 通过 节能改造 显著 降低 了 单位 产值 的 碳排放 这 说明 可持续发展 不 再是 宣传 页 上 的 词 而是 已经 落到 工厂 和 城市 建设 的 每 一天",
          "城市 规划者 用 增加 口袋公园 和 自行车 专用道 的 办法 有效 降低 了 市中心 的 热岛效应 以前 夏天 柏油 路 面 温度 很高 现在 树阴 和 水面 让 居民 愿意 在 傍晚 出门 散步 绿色 出行 的 人 也 越来越 多",
          "基础设施 的 改变 同时 带 来新的 要求 新能源 汽车 需要 更多 充电 位 老楼 加装 电梯 要 协调 住户 意见 雨水 管网 更新 还要 和 地铁 施工 配合 如果 只建 项目 不 建 管理 队伍 好 设施 也 会 慢慢 变 差",
          "专家 因此 把 碳中和 目标 分成 三步 先 提高 能源 利用 效率 再 扩大 可再生能源 占比 最后 处理 难以 减排 的 行业 每 一 步 都 要 有 数字 和 时间表 不能 只靠 一次 大会 表态 就 希望 马上 转型 成功",
          "居民 在 社区 讨论 时 也 表示 愿意 支持 绿色 改造 但 希望 部门 提前 公布 施工 时间 和 补贴 政策 让 大家 能 安排 生活 城市 治理 真正 的 难 处 不是 缺 想法 而是 让 想法 在 预算 时间 和 公众 生活 之间 找到 平衡 讨论 结束 后 社区 把 居民 的 意见 汇总 成 一份 清单 交给 规划 部门 部门 承诺 每 个 季度 都 公布 一次 改造 进度 并 回答 大家 最 关心 的 费用 和 时间 问题 有 居民 说 这样 的 做法 虽然 慢 一点 却 让 人 心里 更 踏实 也 更 愿意 配合 后续 的 施工 安排 部门 还 表示 会 把 这 份 清单 同步 发给 施工 单位 要求 他们 在 进场 前 再 和 社区 确认 一次 噪音 与 停车 的 细节"
      ],
      "wordCount": 297,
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
          "演讲 者 一 开场 就 把 大家 最 熟悉 的 想法 摆 出来 人们 往往 把 失败 归咎于 资源 匮乏 似乎 只要 钱 多 项目 就 一定 成功 然而 他 接着 说 恰恰相反 许多 杰出 创意 正是 诞生于 条件 受限 被迫 另辟蹊径 的 时候",
          "他 举 了 一个 小 团队 的 例子 团队 没有 钱 做 大 广告 就 把 产品 放到 社区 门口 让 用户 免费 试用 没想到 口碑 比 广告 更 有用 固然 短期 收益 很 诱人 但 唯有 坚持 长期主义 的 企业 才 能 在 行业 洗牌 中 站稳脚跟",
          "不可否认 资源 对 创业 很 重要 缺少 资金 时 连 基本 工资 都 发 不出 可是 把 资源 当成 唯一 解释 就会 忽视 创造力 反而 让 团队 养成 等 靠 要 的 习惯 真正 的 突破 往往 来自 限制 本身 限制 逼着 人们 把 每 一分 钱 花 在 最 关键 的 地方",
          "听众 有人 提问 说 这些 话 是不是 太 励志 了 演讲 者 笑着 回答 说 励志 本身 不是 问题 问题 是 有没有 落地 的 动作 他 建议 把 大 目标 拆成 小 步骤 每 周 完成 一件 可见 的 事 动摇 时 就 回看 原来 的 初衷",
          "最后 他 用 一句 话 收尾 条件 不足 不是 不可 或缺 的 借口 而是 重新 思考 的 契机 全场 响起 掌声 大家 觉得 这 场 演讲 最 动人 的 不是 金句 而是 它 先 承认 现实 再 用 事实 反转 判断 这种 说服力 来自 逻辑 而不是 嗓门 散场 后 有 年轻 听众 留下来 问 演讲 者 如果 条件 真的 太 差 连 第一步 都 迈 不 出去 怎么办 演讲 者 说 可以 先 把 目标 缩小 到 一周 能 完成 的 小事 先 做出 一个 样品 先 听 十个 用户 的 真话 资源 少 不是 停在 原地 的 理由 而是 把 每 一步 都 做 得 更 准 的 提醒"
      ],
      "wordCount": 303,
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
          "昨晚 部分 订单 延迟 送达 引发 了 很多 咨询 公司 随即 发布 致歉声明 说 这次 是 仓储 系统 升级 时 出现 异常 配置 导致 出库 顺序 混乱 并非 员工 故意 拖延 对此 我们 深表歉意 并 会 全额 退还 受影响 订单 的 运费",
          "声明 还 公布 了 补救 办法 公司 已 增派 车辆 和 临时 工人 优先 把 延误 最久 的 订单 补发 出去 每 位 客户 都 会 收到 短信 说明 新的 到达 时间 如果 客户 不 愿意 等 可以 直接 取消 并 获得 退款 不需要 填写 复杂 表格",
          "事件 发生 后 管理层 第一 时间 成立 专项 工作组 二十四 小时 内 向 公众 通报 了 调查 进展 技术 团队 彻夜 检查 日志 找到 根源 是 更新 脚本 没有 先 在 测试 环境 验证 仓库 主管 也 承认 培训 不够 没有 及时 发现 异常 订单",
          "公司 随后 公布 整改 措施 包括 所有 系统 更新 必须 先 灰度 测试 再 全量 上线 值班 人员 每 两 小时 检查 订单 状态 客户 投诉 必须 当天 回复 并 记录 漏洞 以便 防止 类似 问题 再次发生 管理层 表示 承担责任 不是 发 一 封 道歉 信 就 结束 而是 要 把 每个 环节 补好",
          "三天 后 延误 订单 全部 送达 有 客户 在 评价 里 说 虽然 这次 等 得 久 但 公司 没有 推诿 退款 也 很快 危机公关 的 关键 不是 把 话 说 得 好听 而是 在 最 短 时间 内 给出 事实 补救 和 防止 再犯 的 办法 披露 越 透明 信任 回来 得 越 快 公司 还 把 这 次 事件 写进 新 员工 培训 案例 要求 产品 技术 和 客服 都 要 学习 每 个人 都 要 说清 自己 的 环节 最 容易 出 什么 问题 出 问题 后 第一 句话 应该 和 谁 说 管理层 表示 以后 每 个 大 版本 上线 前 都 要 做 一次 桌面 推演 把 可能 的 故障 先 在 会议室 里 演 一遍"
      ],
      "wordCount": 309,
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
          "心理学 研究 发现 人 对 亏损 的 感受 往往 比 对 同等 收益 更 强烈 这 种 损失厌恶 让 投资者 在 市场 波动 时 常常 过早 卖出 优质 资产 明明 长期 表现 不错 却 因为 短期 下跌 就 急着 离场",
          "还有 一个 常见 的 认知偏差 是 确认 偏差 人们 更愿意 相信 和 自己 原来 想法 一致 的 信息 对 不利 消息 则 挑 毛病 甚至 直接 忽略 直觉 在 这 时 看似 帮忙 实际 会 把 人 引 到 一个 越来越 窄 的 圈子里",
          "沉没成本 也会 影响 决策 一家 店 已经 投了 很多 钱 装修 如果 生意 一直 不 好 老板 常常 说 都 投 了 这么 多 再 坚持 一下 却 不 算一算 从现在 开始 继续 投 是否 还 值得 理性 判断 应该 只看 未来 的 收入 和 成本 而不是 被 过去 的 花费 绑住",
          "从众心理 在 年轻 人 中 也 很 明显 看到 别人 都 买 同一款 手机 或 报考 同一个 热门 专业 自己 也 跟着 报名 潜意识 里 觉得 跟 大家 一样 就 不 会 错 可是 选择 过多 时 人 又会 焦虑 甚至 放弃 购买 研究 表明 当选项 太多 时 大脑 反而 很难 作出 决定",
          "心理学家 建议 做 重要 选择 前 先 写下 三个 标准 并 给出 权重 再 找 相反 证据 检查 一遍 如果 已经 投入 很多 也 要 定期 问 自己 现在 重新 开始 还会 选 吗 能 这样 思考 才 更 接近 独立思考 而不是 被 情绪 和 习惯 推着 走 在 投资 上 这 个 原则 尤其 重要 市场 大跌 时 人 很容易 因为 害怕 就 急着 止损 却 不 看 自己 的 应急 基金 还 能不能 支撑 生活 心理学家 建议 先 确认 现金 是否 安全 再 判断 产品 本身 有没有 变 差 如果 只是 短期 波动 就 不 必 因 为 一 天 的 跌幅 改变 长期 计划 如果 基本 面 真的 变 了 再 按 规则 调整 也 不 迟"
      ],
      "wordCount": 309,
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
          "理财 的 第一步 不是 买 产品 而是 记账 和 控制 固定 支出 年轻人 小周 每月 把 房租 水电 交通 和 订阅 都 列 出来 她 发现 不知不觉 中 三个 视频 会员 和 两 个 健身 房 扣费 一年 就 花掉 近 万",
          "控制 支出 后 她 建立 了 应急基金 目标 是 六个月 生活费 这 笔 钱 放在 随时 能 取 的 账户 里 不 追求 高收益 只 求 流动 和 安全 她 说 有了 这 笔 垫 子 遇到 裁员 或 生病 时 才 不会 慌张 也 不用 低价 出售 投资",
          "第三 步 才是 长期 定投 根据 自己 的 风险承受能力 她 把 一部分 收入 定投 宽基 指数 另一部分 放 进 稳健 产品 并 每 年 复盘 一次 配置 通货膨胀 会 让 现金 购买力 慢慢 下降 如果 钱 只躺在 账户 里 十年 后 的 实际 价值 就 会 缩水",
          "复利 被 誉为 长期 理财 的 核心 引擎 意思 是 本金 生 出 的 收益 以后 还会 继续 生 收益 时间 越长 效果 越 明显 但 前提 是 费率 低 持有 久 不 因 短期 波动 频繁 换 产品 坚持 早 起步 低费率 和 长期持有 往往 比 频繁 择时 更 有效",
          "小周 还 提醒 朋友 不要 把 所有 希望 放 在 一只 产品 上 资产配置 要 分散 利率 和 物价 变化 都会 影响 结果 定期 检查 支出 调整 比例 学习 基本 知识 这些 看似 慢 的 动作 才 是 真正 保护 购买力 的 办法 她 还 把 每 年 的 开支 涨幅 和 收入 涨幅 放在 一起 比较 如果 物价 跑在 前面 就 适当 提高 定投 比例 并 选择 更 分散风险 的 组合 她 说 理财 不是 猜 明天 涨 还是 跌 而是 把 家庭 的 现金流 和 长期 目标 一直 对齐 这样 心里 才 不会 因 为 一 时 的 消息 就 乱了 阵脚"
      ],
      "wordCount": 293,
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
          "老茶馆 拆迁 前 的 最后 一天 老板 照常 烧水 泡茶 擦 桌子 对 来了 很多 年 的 老顾客 也 只 说了 一句 明天 水 就 不 热 了 没有 告别 仪式 没有 合影 全街 的 人 却 都 红了 眼眶",
          "这句 话 表面 是 说 茶馆 要 关门 深层 却藏着 言外之意 水 热 的 时候 人 就 在 茶馆 就 在 生活 就 还 有 可以 坐下来 慢慢 说话 的 地方 水 不 热 了 不是 机器 坏 了 而是 一 个 时代 的 习惯 正在 结束",
          "优秀 的 散文 往往 懂得 留白 不把 话 说 尽 而是 让 读者 自己 在 余韵 中 体味 生活 的 况味 作者 没有 直接 写 不舍 没有 写 城市 变化 的 好坏 只是 让 老板 擦完 桌子 把 门 慢慢 关上 反讽 和 含蓄 反而 比 大声 感叹 更 有 力量",
          "读者 在 讨论 时 说 最 打动 人 的 是 克制 全文 没有 一句 我 很 难过 可是 每个 细节 都 在 说 难过 茶杯 排 得 整整齐齐 墙上 的 旧 照片 被 取下 来 擦 干净 装进 袋子 这些 动作 比 任何 形容词 都 更 耐人寻味",
          "文学 评论 因此 常 说 好 的 随笔 要 有 隐喻 也 要 有 象征 生活 里 的 水 茶 桌子 并不是 看起来 那么 普通 它们 承载着 邻里 关系 和 共同 记忆 当 作者 不 急着 给 答案 时 读者 才 会 在 字 里 行间 找到 自己 的 共鸣 编辑 还 提醒 读者 读 这 类 文章 时 不要 只 找 名句 画线 而要 看 作者 没 说 什么 那些 被 略去 的 部分 往往 正是 最 想 让 人 自己 补完 的 地方 当 我们 能 在 一个 茶杯 一张 照片 里 看到 时间 的 变化 就 会 明白 文学 的 力量 不 在 大声 而 在 把 普通 生活 写 得 让 人 久久 不忘"
      ],
      "wordCount": 303,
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
          "跨学科 论坛 的 圆桌 讨论 一开始 议题 就 很 明确 面对 气候 转型 和 人工智能 普及 的 双重 挑战 政企学 三方 需要 建立 常态化 对话 机制 兼顾 创新 效率 与 风险 可控 不能 只 让 一方 在 台上 表态",
          "企业 代表 先 强调 落地 速度 认为 政策 如果 总在 研究 就 会 错过 市场 窗口 学者 则 提醒说 监管 不能 缺席 尤其 是 数据 安全 和 劳动者 权益 方面 要 有 清晰 的 维度 和 检查 办法 政府 代表 表示 愿意 听 但 预算 和 时间表 都 要 公开",
          "主持人 引导 大家 先 找 共识 再谈 分歧 很快 形成 一个 判断 当务之急 不是 争 谁 的 方案 完美 而是 建立 一个 可以 持续 磋商 的 框架 有 人 提出 缓冲期 和 配套 资金 的 建议 也 有 人 担心 企业 会 把 风险 推给 公众",
          "一位 金融 界 面板 成员 说 归根结底 任何 零和博弈 的 思路 都 不 适合 气候 和 技术 问题 因为 成本 最终 会 落到 全 社会 头上 他 建议 用 分阶段 目标 和 公开 数据 让 各方 都能 看到 进展 行稳致远 不是 口号 而是 让 小步 快走 也 有人 负责",
          "论坛 最后 达成 共识 与会者 同意 联合 发布 倡议 并 在 三个月 内 召开 第二 次 会议 检查 落地 情况 主持人 总结 说 结构化 辩论 的 价值 在于 把立场 理由 和 证据 分 开 谈 这样 即使 意见 不一样 也 能 找到 可以 共同 行动 的 部分 有 与会者 还 提出 可以 建立 一个 开放 的 数据 平台 让 企业 学者 和 公众 都 能 看到 每 个 阶段 的 指标 如果 某个 目标 没有 完成 就 公开 说明 原因 并 调整 时间 而不是 等 到 年底 才 一起 算账 主持人 表示 这样 的 透明 机制 正是 让 论坛 从 一 次 热闹 讨论 变成 长期 合作 的 关键"
      ],
      "wordCount": 293,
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
          "虽然 网络 上 常见 我靠 表示 惊讶 但 在 公司 或 长辈 面前 天哪 才是 得体 的 选择 这 一 类 语气 词 看似 小 却 能 直接 决定 别人 对 你 的 第一 印象 正式 场合 多 一句 粗话 就 可能 让 合作 变 得 尴尬",
          "比如 手机 突然 没电 又 正要 出门 办事 时 年轻人 可能 会 说 糟糕 见鬼 了 在 朋友 之间 这 只是 情绪 表达 听起来 不算 严重 可是 如果 对 客户 或 老师 也 这样 说 对方 会 觉得 你 不 稳重 甚至 不 尊重",
          "我靠 这 个 词 还有 一个 问题 就是 它 的 语气 很 重 本来 只 想 表示 吃惊 对方 却 可能 听成 在 骂人 所以 学习 口语 不 只是 学 怎么 说 更要 学 什么 时候 不能 说 笨蛋 这类 称呼 也 一样 对 朋友 可以 开玩笑 对 上司 绝对 不能 乱用",
          "比较 得体 的 替代 说法 其实 很多 惊讶 时 可以 说 天哪 真的 吗 太 意外 了 着急 时 可以 说 糟糕 我 得 赶快 处理 一下 不满 时 先 说 我 有点 意外 我们 再 确认 一下 这样 既 表达 了 情绪 又 保住 了 礼貌",
          "语言 老师 常 提醒 说 网络 流行 语 可以 懂 但 不是 都 要 用 在 日常 生活 里 能 分清 轻重 才能 在 朋友 面前 轻松 在 正式 场合 可靠 同一个 人 说话 方式 可以 灵活 但 语气 的 分寸 不能 乱 如果 实在 控制 不住 情绪 先 停 一下 深呼吸 再 开口 往往 比 直接 骂 出来 更 显得 有 教养 如果 在 正式 场合 已经 说 错 了 话 也 不要 慌张 可以 立刻 补 一句 不好意思 我 刚才 语气 太 重 了 这样 的 纠正 不仅 不 失礼 反而 会 让 对方 觉得 你 有 分寸 愿意 沟通 语言 的 习惯 就 是 这样 一点 点 改 出来 的 说 得 合适 比 说 得 热闹 更 重要"
      ],
      "wordCount": 312,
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
          "宏观 政策 的 支持 固然 为 新兴 产业 注入 了 强劲 动力 但是 市场 出清 的 规律 同样 残酷 倘若 企业 缺乏 核心 壁垒 终究 难以 在 浪潮 退去 以后 立足 更 难以 在 价格 战 和 成本 战 中 活 下来",
          "鉴于 近年来 全球 供应链 重构 加速 企业 倘若 仍 固守 单一 生产 基地 一旦 遭遇 突发 状况 便 极易 陷入 被动 因此 多元化 布局 固然 会 增加 前期 管理 成本 然而 却是 分散 风险 的 必由 之路 这 一 点 已经 在 许多 行业 得到 验证",
          "我们 可以 看到 一些 企业 过去 只 靠 一 个 工厂 就 能 维持 全部 订单 表面 效率 很高 利润 也 很 稳定 可是 一场 停电 一 次 物流 中断 就 让 所有 客户 都 停在 门口 等 货 反之 提前 在 三 个 地区 布局 的 公司 虽然 平时 要 多 花 管理 精力 关键 时刻 却 能 互相 补位",
          "当然 多元化 不是 简单 地 多 建 几个 厂房 就 算 完成 它 需要 统一 的 质量 标准 需要 能 随时 调剂 的 库存 系统 更 需要 财务 部门 提前 算清 现金 流 的 压力 如果 没有 这些 配套 所谓 分散 最后 只会 变成 三 处 都 管 不 好 的 局面",
          "由此可见 高阶 连接词 的 价值 不 只是 让 文章 看起来 正式 而是 强迫 写 作者 把 逻辑 关系 一 步 步 摆 清楚 固然 和 然而 之间 是 让步 与 转折 鉴于 后面 跟 的 是 理由 倘若 引出 的 是 没有 准备 的 后果 把 这些 关系 写 准确 观点 才 会 站 得 稳 从 合规 角度 看 这种 逻辑 训练 还 能 帮助 企业 在 对外 披露 时 把 风险 边界 写得 更 清楚 过去 有些 公司 只 写 增长 很好 从 不 写 限制 条件 后来 一旦 市场 变化 投资者 就会 觉得 自己 被 误导 信任 也 会 快速 流失 以至于 有些 企业 在 危机 后 不得不 花 更多 时间 重新 解释 当初 已经 说 过 的 话 其实 如果 最开始 就 用 鉴于 和 倘若 把 前提 和 后果 交代 完整 读者 完全 可以 自己 判断 这个 结论 是否 成立 作者 也 不必 在 事后 反复 补充 在 课堂教学 里 老师 还可以 让 学生 把 同一 段 话 分别 用 口语 和 书面 两种 方式 写 一遍 再 对照 哪里 是 让步 哪里 是 转折 哪里 是 因果 学生 写 完 以后 往往 会 发现 自己 以前 用 的 不过 是 倒 句子 而不是 真正 的 逻辑 这 种 练习 对 职场 写作 尤其 重要 汇报 时 领导 最 关心 的 不是 你 用 了 多少 高级 词 而是 你 能不能 在 三 分钟 内 把 事实 判断 和 建议 分清 如果 一 段 话 里 只有 固然 然而 却 没有 具体 数据 听 的 人 仍然 不 知道 下 一步 该 做 什么 因此 连接词 学 到 最后 学 的 是 责任 把 让步 写 出来 是 承认 现实 把 转折 写 出来 是 给出 判断 把 假设 写 出来 是 提醒 风险 把 因果 写 完整 是 方便 别人 核查 当 这些 关系 都 能 被 读者 一眼 看懂 文章 才 真正 有 力量"
      ],
      "wordCount": 512,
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
          "二季度 制造业 采购经理 指数 重回 荣枯线 上方 表明 前期 稳增长 政策 正在 逐步 显效 订单 数量 连续 三 个月 回升 企业 对 未来 六 个月 的 预期 也 明显 改善 这 是 经济 韧性 逐步 恢复 的 一个 信号",
          "然而 中小企业 融资 成本 偏高 的 痛点 仍需 进一步 疏通 大 企业 能 用 低 利率 发债 小 企业 却 要 付 高 得 多 的 利息 还要 提供 足够 的 抵押 如果 这 个 问题 不 解决 政策 的 好处 就 很难 传导 到 最 需要 资金 的 环节",
          "回顾 过去 一年 全球 经济 在 通胀 压力 与 货币 紧缩 的 夹缝 中 艰难 前行 不少 国家 一边 加息 压 通胀 一边 又 担心 增长 太慢 不过 令人 欣慰 的 是 新能源 与 数字 基建 投资 依然 保持 稳健 增长 成为 拉动 就业 的 重要 引擎",
          "资本 市场 对 这些 变化 的 反应 也 很 直接 当 流动性 充裕 时 成长 股 容易 受到 追捧 当 供需失衡 导致 滞胀 风险 上升 时 投资者 又会 转向 现金 和 防御 资产 汇率 波动 更会 放大 跨境 资本 的 进出 节奏 让 市场 情绪 忽 冷 忽 热",
          "展望 下半年 关键 不 在 于 有 没有 刺激 而 在 于 结构 是否 健康 如果 宽松政策 只 推高 资产 价格 却 没有 改善 中小企业 的 融资 环境 韧性 就 只是 表 面 数字 真正 的 稳定 来自 需求 改善 成本 下降 和 预期 转强 三者 同时 出现 投资者 在 这 种 环境 里 更 需要 学会 对冲 工具 的 使用 比如 用 期货 锁定 原材料 价格 用 跨境 结算 分散 汇率 风险 这些 工具 本身 没有 好坏 关键 是 企业 要 先 量清 自己 的 敞口 有 多大 再 决定 对冲 的 比例 比例 太高 会 失去 市场 变化 带来 的 机会 太低 又 可能 让 一 次 波动 吞掉 一 年 的 利润 好的 财务 团队 会 每 天 都 做 情景 测试 把 油价 上涨 百分之十 利率 上升 一个 百分点 这 类 假设 都 算 一遍 让 管理层 心里 有 底 也 能 在 会议 上 提出 提振 市场 信心 的 具体 办法 而不是 只 说 未来 会 好 信心 不是 喊 出来 的 它 来自 订单 现金流 和 成本 三 个 方面 同时 改善 任何 一 个 方面 长期 恶化 都会 让 前面 两 个 方面 的 好转 变成 短暂 的 表象 这 正是 宏观 分析 最 容易 被 忽略 的 深度 所在 从 微观 层面 看 企业 的 库存 和 应收账款 变化 往往 比 大盘 指数 更 早 暴露 问题 当 订单 还没 下滑 时 仓库 里 的 积压 已经 开始 增加 财务 部 如果 能 每 周 把 这 两 个 数字 和 银行 贷款 到期 表 放在 同 一 页 就 能 提前 安排 授信 或 调整 采购 节奏 避免 到 季末 才 发现 现金 紧张 这种 把 宏观 政策 翻译 成 企业 日常 管理 动作 的 能力 才是 分析 的 真正 价值 政策 本身 不 会 自动 变成 利润 它 需要 通过 成本 订单 和 预期 一 条 条 传导 箭头 如果 传导 中间 有 一 环 断 了 前面 再 好 的 数字 也 救 不了 后面 的 现金流"
      ],
      "wordCount": 514,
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
          "原句 因为 大家 都 很 忙 所以 我们 决定 把 会议 改到 下周 再说 这 句话 在 日常 沟通 里 完全 没有 问题 谁 都 能 听懂 也 不会 觉得 突兀 可是 如果 把 这 句话 原样 放 进 正式 通知 就 会 显得 过于 口语 甚至 有些 随意",
          "润色 以后 可以 写成 鉴于 诸位 近期 日程 紧凑 经 商议 兹 定于 下周 另行 召开 会议 必须 改成 须 日程 紧凑 改成 更 正式 的 表达 决定 改成 商议 后 定于 这 不 是 为了 故意 难懂 而 是 为了 让 通知 在 语体 上 与 场景 相配",
          "在 正式 演讲 或 公文 写作 中 恰当 运用 诸多 颇为 予以 等 书面 词汇 能 显著 提升 表达 的 庄重感 但 在 日常 茶余饭后 的 闲聊 中 若 满口 文绉绉 的 词 反而 会 让 人 觉得 生分 距离 感 太 强 聊天 就 变成了 念 稿",
          "语体 的 精准 切换 本质 上 是 对 读者 的 尊重 正式 文件 需要 明确 妥善 严谨 每 个 词 都 要 经得起 查阅 日常 对话 需要 自然 亲切 句子 太 长 书面 词 太 多 听的人 就 会 跟 不 上 莅临 悉数 亟待 这 类 词 用 错 地方 反而 会 让 表达 显得 做作",
          "初学者 常常 误以 为 书面 语 一定 比 口语 高 级 便 不管 场合 都 用 大词 结果 文章 看似 热闹 实际 却 没有 人 愿意 看 真正 的 水平 是 能 在 两个 世界 里 自由 切换 公文 里 稳重 聊天 里 轻松 这 才 是 语体 色彩 的 真正 含义 举例 来说 缘于 这 个 词 常常 被 新 手 用错 地方 他们 会 写 成 缘于 天气 太 热 所以 会议 取消 听起来 像 把 公文 里 的 词 硬 塞进 聊天 里 而 正式 报告 里 如果 写 因为 大家 都 很 忙 所以 延期 又 会 显得 没有 交代 清楚 责任 和 依据 正确的 方式 是 先 判断 场景 再 选择 词汇 通知 里 用 鉴于 和 兹定于 显得 郑重而 明确 会议 里 用 我们 下周 再 碰一下 显得 直接又 不 失 礼 同样 的 信息 换 一 种 语体 就 会 给 读者 完全 不同 的 感受 这 种 能力 需要 通过 大量 改写 练习 才能 稳定 获得 课堂 上 老师 还会 让 学生 做 同 义 改写 练习 把 同一 件事 分别 写成 聊天 消息 会议 通知 和 正式 报告 三 种 版本 写完 后 大家 对照 检查 每 个 版本 里 的 主语 谓语 语气 是否 合适 有些 学生 第一次 发现 自己 在 聊天 时 太 正式 在 报告 里 又 太 随意 这 种 自觉 来自 反复 对照 而不是 背 词汇 表 语体 能力 强 的 人 能 在 两 分钟 内 把 一 条 随口 的 话 改成 一 封 得体 的 邮件 也 能 把 一 段 庄重 的 公文 讲成 大家 都 能 听懂 的 说明 这 种 双向 切换 才是 真正 的 语言 功力"
      ],
      "wordCount": 480,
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
          "王总 惠鉴 承蒙 贵司 盛情 相邀 深感 荣幸 惟因 本人 下月 已有 既定 海外 行程 时间 上 实在 难以 错开 此次 论坛 恐难 亲临 谨 致歉忱 望 日后 另觅 良机 再叙 这 封 回信 虽然 没有 直接 说 不 却 已经 把 拒绝 说得 清楚 而 体面",
          "在 跨文化 商务 交往 中 直接 说出 这 不可能 往往 会 让 对方 下不来台 成熟 的 沟通者 通常 会 先 肯定 对方 的 方向 再 委婉 指出 落地 执行 上 客观 限制 最后 提出 不妨 再 探讨 其他 替代 路径 给 双方 都 留出 回旋 空间",
          "这种 委婉 不是 含糊 其辞 而是 有 层次 的 商榷 先 表达 感谢 和 理解 再 说明 自己 的 困难 然后 把 问题 放到 方案 本身 而不是 对 方 的 人 语气 诚恳 潜台词 却 很 明确 时间 确实 冲突 这 次 确实 无法 参加 但是 合作 的 门 没有 关上",
          "留白 在 这里 也 是 一种 礼貌 没 有 把 所有 可能 的 拒绝 理由 都 堆 上去 也 没有 过度 解释 行程 细节 只 说 既定 海外 行程 难以 错开 对方 就 能 听懂 也 不必 追问 底细 缓兵之计 用 得 好 反而 能 保存 关系 为 下 一次 合作 留出 余地",
          "当然 委婉 不能 变 成 永远 不 表 态 真正 的 艺术 是 拒绝 事情 但 不 拒绝 人 情 在 关键 问题 上 要 给出 时间 或 替代 方案 让 对方 知道 你 是 认真 考虑 过 的 而不是 随口 敷衍 面子 保住了 事情 也 说 清 了 这 才 是 中式 高情商 沟通 的 核心 如果 拒绝 时 还能 给出 一个 具体 的 下一步 对方 就 更 容易 接受 比如 可以 说 本月 的 行程 确实 排满 不过 下 个月 贵司 如果 有 小范围 交流 我 可以 优先 安排 时间 过来 或者 先 通过 视频 连线 参与 讨论 这样 的 回应 既 没有 囿于 眼前 的 冲突 也 没有 把 门 关死 对方 会 感到 你 认真 考虑 过 合作 的 可能 而 不是 简单 地 找 借口 拒绝 另外 在 拒绝 的 时候 语气 要 稳定 感谢 要 真诚 道歉 要 简短 不要 反复 强调 自己 有 多 忙 因为 过度 解释 反而 会 让 对方 觉得 你 在 找 理由 真正 的 体面 来自 恰到好处 的 细节 该 说 的 说清 不 该 说 的 留白 别人 听完 心里 明白 也 能 给 你 留 面子 在 谈判 桌上 这 种 留白 更 需要 分寸 有些 条件 可以 先 不 写 在 回信 里 而 是 留到 见面 时 再 慢慢 谈 因为 纸面 上 的 每 个 字 都 会 被 对方 法务 逐字 审 模糊 的 好意 有 时 反而 会 带来 更多 误解 真正 成熟 的 做法 是 把 不能 答应 的 事 坚定 而 礼貌 地 说清 把 可以 继续 谈 的 事 留出 空间 并 给出 下 一步 的 时间 对方 听到 后 心里 有 底 就 不会 把 拒绝 理解 成 轻视 关系 也 就 能 在 一 次 不 成功 的 邀请 之后 继续 保留 下去"
      ],
      "wordCount": 494,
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
          "谈及 早年 创业 失败 的 经历 他 笑着 称 塞翁失马 焉知非福 正是 那次 跌倒 让 他 看清 了 行业 里 的 伪需求 从而 在 第二次 创业 时 找准 了 真正 的 赛道 也 学会 先 小 步 验证 再 放大 投入",
          "古人 常说 未雨绸缪 意思 是 趁着 天 还 没 下雨 先 把 门窗 修补 好 放在 现代 企业 管理 中 就是 要 在 顺境 时 居安思危 提前 储备 现金流 与 核心 人才 这样 一旦 环境 突然 变化 企业 不会 立刻 断粮 也 不会 因 为 慌张 而 乱了 阵脚",
          "求同存异 则 是 处理 分歧 时 的 智慧 先 找到 大家 都 同意 的 目标 再 保留 不同 做法 的 空间 水到渠成 讲 的 是 条件 成熟 以后 事情 自然 会 通 不能 提前 把 每 一 步 都 硬 推 数据 不 够 时 急着 扩张 往往 会适得其反",
          "这些 谚语 并不 是 让 人 消极 等待 而是 提醒 人 看懂 时机 塞翁失马 是 从 失败 里 看 机会 未雨绸缪 是 在 成功 时 留 后路 求同存异 是 在 冲突 中 先 找 共同 点 物极必反 又 提醒 大家 任何 事情 过头 了 都 会 向 相反 方向 转",
          "真正 会 用 成语 的 人 不 会 把 它 当 装饰 贴 在 文章 开头 而是 会 让 成语 成为 论证 的 一部分 先 有 事例 再 用 谚语 收束 听的人 就 会 觉得 既 有 文化 厚度 又 有 现实 依据 这 正是 典故 的 力量 所在 团队 讨论 方案 时 兼听则明 这 个 原则 尤其 重要 过去 有些 负责人 只 听 支持 自己 的 一方 结果 方案 上线 后 才 发现 基层 早就 提醒 过 风险 现在 他们 开会 前 会 先 收集 三 种 意见 支持 反对 和 暂时 不确定 并 要求 每 种 意见 都 拿出 数据 这样 的 过程 虽然 慢 一点 却 能 避免 因 为 只 听 一面 之词 而 作出 错误 判断 求同存异 的 智慧 也 在 这里 得到 体现 先 承认 大家 的 目标 可以 一致 再 允许 做法 上 有 差异 最后 用 可行 的 试验 来 验证 谁 的 办法 更 有效 谚语 不是 摆在 墙上 的 装饰 而是 在 关键 时刻 能 帮 人 稳住 判断 的 工具 当 大家 都 能 把 成语 背后 的 经历 讲 出来 而 不是 只 背 意思 时 文化 才 真的 活 在 日常 工作 里 新 人 入职 时 老 同事 常常 会 用 谚语 来 提醒 新 人 先 做人 再 做事 比如 做 客户 项目 时 不 能 只 图 眼前 出货 而要 想 后续 维护 的 成本 这 就是 未雨绸缪 在 具体 工作 里 的 样子 也有 人 用 求同存异 来 处理 部门 之间 的 预算 争议 先 确定 今年 必须 完成 的 共同 目标 再 把 可以 灵活 安排 的 部分 分开 谈 这样 谈判 就 不会 一 开始 就 变成 谁 输 谁 赢 的 争吵 谚语 的 力量 在于 它 把 过去 无数 人 的 教训 压缩 成 一 句 话 当 你 能 在 现实 里 对上 号 时 一 句 话 就 能 帮 你 少走 几个 月 的 弯路"
      ],
      "wordCount": 508,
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
          "无论 本 合作 项目 最终 是否 达成 接收方 均 应对 在 洽谈 过程中 获知 的 商业机密 承担 严格 保密 义务 不得 向 任何 第三方 披露 这 一 条 看似 简单 却 决定 了 双方 是否 愿意 把 核心 数据 和 报价 提前 拿 出来 讨论",
          "法务 提醒说 在 签署 跨境 合作 协议 前 务必 明确 争议解决 机制 与 适用 法律 同时 对 知识产权 归属 及 保密 义务 作出 清晰 界定 如果 条款 写得 含糊 日后 出现 纠纷 就 可能 陷入 漫长 的 跨国 诉讼 成本 会 远远 超过 合同 本身 的 利润",
          "知识产权 条款 通常 要 分清 三 类 背景 知识 产权 是 各自 原来 就 有 的 依然 归 原 所有方 项目 知识 产权 是 合作 中 新 产生 的 要 约定 共有 或 独占 的 范围 还有 一类 是 改进 成果 谁 能 继续 使用 也 要 写 清楚 不能 只 写 一句 双方 共有 就 结束",
          "违约责任 的 约定 也 很 重要 要 写清 什么 情况 算 违约 损失 怎么 算 是否 有 上限 什么 情况 可以 免责 比如 不可抗力 导致 的 延误 就 不 能 简单 算 作 违约 可是 如果 只是 内部 资金 紧张 就 不 应 成为 不 履约 的 理由",
          "成熟 的 合同 不是 写得 越 长 越 好 而是 每 一条 都 能 在 真正 发生 问题 时 被 使用 保密协议 签署 以前 还要 确认 接收 范围 是否 包括 口头 交流 的 数据 电子邮件 和 样品 约束力 来自 清晰 而 不是 来自 吓人 的 大词 双方 把 底线 提前 写 明 合作 才 更 稳定 在 履行 合同 的 过程中 还要 建立 定期 复核 机制 比如 每 个 季度 都 对照 条款 检查 一次 交付 质量 和 付款 进度 如果 发现 对方 连续 两 次 延迟 就 要 按 合同 发出 催告 并 记录 沟通 时间 仲裁 条款 也 要 提前 写清 选择 哪 里 仲裁 是 本地 仲裁 还是 国际 仲裁 仲裁 费用 由 谁 承担 败诉 后 怎样 执行 这些 问题 如果 等到 纠纷 发生 后 再 讨论 往往 已经 太 迟 因为 双方 的 立场 都 会 强硬 起来 提前 把 丑话 说 在前面 反而 能 减少 后来 的 误会 也 能 让 业务 团队 在 谈判 时 更 有 底线 意识 还有 一个 常被 忽略 的 细节 是 条款 的 语言 版本 如果 中英 双语 合同 没有 写清 哪 个 版本 优先 日后 翻译 上 有 细微 差别 时 双方 就 会 各执 一词 因此 成熟 的 法务 会 在 签署 前 请 双语 法务 逐 条 对照 把 数字 定义 和 时间 表述 都 核对 一遍 这种 慢 功夫 在 谈判 时 看 起来 不 出彩 却 能 在 真正 发生 争议 时 节省 大量 时间 和 金钱 合同 的 终极 目的 不是 赢 官司 而是 让 官司 根本 不 需要 发生"
      ],
      "wordCount": 455,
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
          "作者 以 详实 的 田野调查 为 支撑 有力地 挑战 了 传统 经济学 中 的 完全理性人 假设 他 在 三 个 城市 跟踪 了 一百 多 户 家庭 的 消费 日记 发现 人们 做 决定 时 常常 不是 算 最 优 解 而是 先 避免 后悔 再 考虑 风险",
          "尽管 部分 章节 的 推演 略显 仓促 但 整体 立意 高远 不失为 一部 发人深省 的 佳作 审稿人 指出 如果 作者 能 把 样本 的 局限性 写得 更 透明 并 补充 不同 年龄 层 的 对照 这 篇 文章 的 说服力 还会 更强 也 更 容易 经得起 复核",
          "不可否认 数字化 转型 的 研究 常常 过度 聚焦 于 硬件 投入 却 忽视 了 组织文化 的 适配度 归根结底 工具 的 革新 无非 提供 了 可能性 真正 决定 转型 成败 的 依然 是 人 的 思维方式 和 管理 习惯 这 是 本文 反复 强调 的 立论 核心",
          "值得 商榷 的 是 作者 用 无非 一 词 时 稍显 绝对 因为 技术 本身 确实 会 改变 成本 结构 也 会 创造 新 的 使用 场景 学术 写作 需要 严密 但 也 不能 把 复杂 问题 简化 成 一句 口号 范式 的 转换 本来 就 需要 多 种 证据 互相 支撑",
          "一篇 好 的 论文 不是 把 结论 写得 最 响 而是 把 证据 边界 和 反例 都 交代 清楚 读者 能 看到 作者 哪里 有 把握 哪里 还 需要 研究 后续 工作 就 会 更 有 方向 田野调查 提供 的 是 现实 质感 理论 推演 提供 的 是 框架 两者 结合 才是 完整 的 批判性论证 毋庸置疑 的 是 田野 材料 的 价值 在于 它 能 把 抽象 概念 拉回 真实 生活 以前 很多 模型 假设 人会 完美 计算 可是 到了 现实 里 人们 会 犹豫 会 参考 邻居 会 因 为 孩子 暂时 不 买 大 件 这样 的 细节 恰恰 是 理论 最 需要 修正 的 地方 作者 在 结尾 也 坦率 地 说 自己 的 结论 仍 有待商榷 尤其 是 在 不同 收入 层 次 的 家庭 里 表现 会 有 多大 差异 还需要 后续 样本 来 验证 这 种 坦率 非但 不 会 削弱 文章 反而 会 让 读者 更 信服 因为 学术 诚信 的 核心 就是 能 区分 已经 证明 的 部分 和 还 只是 推测 的 部分 当 推测 被 明确 标出 时 后来 的 研究者 就 能 沿着 这 条 线 继续 深入 而 不是 在 同一 个 问题 上 反复 争吵 田野调查 的 访谈 技巧 本身 也 值得 研究 受访者 往往 不会 在 第一次 见面 时 就 说 出 真话 他们 会 先 讲 官方 答案 再 慢慢 透露 日常 里 的 无奈 作者 在 手记 里 写 自己 前 三 次 访问 都 只 拿到 礼貌 的 回应 直到 第四 次 帮 一 户 家人 修 好 水管 之后 对方 才 开始 说 真心 话 这 个 细节 提醒 我们 数据 不是 捡 来 的 是 通过 信任 一 点 点 换 来 的 论文 里 如果 能 把 这 种 过程 写 出来 方法 部分 就 会 更 可信 也 更 值得 后来 者 模仿 和 超越"
      ],
      "wordCount": 499,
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
          "战略 落地 从来 不是 一个人 的 独角戏 领导者 最 核心 的 职责 在于 把 宏大 愿景 拆解 为 可 衡量 的 阶段 目标 并 在 关键 时刻 敢于 为 团队 的 创新 试错 兜底 如果 只会 在 会议 上 喊 口号 愿景 很快 就 会 变成 墙上 的 装饰",
          "在 快速 变化 的 市场 中 自上而下 的 指令式 管理 往往 反应 过慢 等 文件 发 到 一线 时 客户 的 需求 已经 变 了 越来越 多 领先 企业 开始 推行 扁平化 沟通 鼓励 一线 员工 直接 反馈 客户 声音 并 赋予 他们 现场 决策 的 权限",
          "赋能 不是 把 责任 推给 员工 而是 给 训练 给 信息 给 明确 的 边界 一个 客服 代表 如果 知道 自己 可以 直接 退还 小额 费用 就 不用 每次 都 等 主管 批准 效率 会 提高 客户 也 会 觉得 被 尊重 容错机制 则 保证 大家 敢于 提出 新 办法 而不 怕 一次 失败 就 被 否定",
          "凝聚力 不是 靠 聚餐 和 口号 自动 产生 的 它 来自 每 一次 说到做到 来自 领导 在 困难 时 不 推诿 来自 团队 知道 自己 的 工作 为什么 重要 当 人们 相信 目标 真实 可信 也 相信 同事 会 补位 时 敏捷 组织 才 会 出现 而不是 只在 汇报 里 出现",
          "当然 扁平 不等于 没有 标准 自上而下 的 战略 方向 仍然 需要 清晰 只是 执行 方式 可以 更 灵活 好的 领导者 会 把 方向 讲透 把 权力 放下 把 结果 收回来 这样 的 组织文化 才能 让 愿景 不 停留在 演示 文稿 里 而是 落到 每 天 的 产品 和 服务 中 在 执行 层面 领导者 还需要 建立 快速 反馈 的 机制 一线 员工 每天 把 客户 的 原话 记录 下来 周会 上 只 讨论 最 常见 的 三 个 问题 并 当场 决定 是否 调整 流程 如果 某个 办法 试用 一周 后 没有 效果 就 坦率 地 停掉 并 说明 原因 这 种 敏捷 的 方式 能 让 大家 感到 自己 的 反馈 真的 被 听见 也 会 更 愿意 继续 提 建议 容错机制 的 文档 里 还要 写清 哪些 错误 是 可以 试的 哪些 红线 绝对 不能 碰 比如 客户 隐私 和 财务 数据 就 不能 用 试错 来 冒险 把 边界 写清 以后 大家 才 会 既 敢 做 又 不 乱做 文化 就 是 在 这 一 次 次 小 的 执行 里 慢慢 长 出来 的 从 评估 的 角度 看 组织文化 是否 真的 改变 不能 只看 口号 改 了 没有 而要 看 半年 后 的 具体 记录 员工 提 的 建议 有 没有 被 回复 试错 的 案例 有 没有 被 公开 讨论 领导 突然 缺席 时 团队 能不能 自己 做出 合理 决定 如果 这 些 证据 都 在 文化 就 已经 落地 如果 只有 新 的 海报 和 新 的 口号 而 行为 完全 没 变 那 就 只是 换 了 一 层 皮 管理 的 难 处 就 在 这里 真正 的 改变 总是 看起来 慢 却 在 日复一 日 的 小 事 里 累积 出来 最后 形成 别人 很难 模仿 的 竞争力"
      ],
      "wordCount": 493,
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
          "记者 问 如何 看待 竞争对手 近期 推出 的 同类 产品 受访者 没有 立刻 评价 对方 而是 先 回答 良性 竞争 永远 是 推动 行业 进步 的 催化剂 比起 紧盯 对手 的 一举一动 我们 更 关心 是否 真正 解决了 用户 的 核心 痛点",
          "记者 追问 有 评论 认为 你们 在 拉美 市场 的 定价 策略 过于 激进 高管 回答 说 感谢 您 的 提问 外界 对 价格 的 关注 可以 理解 但 我们 的 定价 并非 盲目 补贴 而是 建立 在 本地化 供应链 降本增效 的 基础 之上",
          "这 种 回答 的 好处 是 先 接住 问题 再 给 事实 最后 拉回 自己 的 逻辑 如果 一上来 就 否认 激进 二字 记者 只会 继续 追问 数据 如果 只谈 情怀 不谈 成本 读者 也 不会 相信 张弛有度 就 是 在 尖锐 和 温和 之间 找到 节奏",
          "不卑不亢 并不 意味着 每 个 问题 都 要 强硬 回应 有些 问题 可以 承认 过去 的 不足 有些 数据 还 不能 公开 时 可以 说明 原因 逻辑自洽 比 语气 强硬 更 重要 言简意赅 的 回答 往往 会 被 媒体 原样 引用 也 更 容易 让 公众 记住",
          "专访 训练 中 老师 常 提醒 说 面对 镜头 先 想 三 秒 听清 问题 再 组织 答案 不要 被 挑衅 的 语气 带 走 也 不要 把 竞争对手 说 得 一无是处 真正 的 从容 来自 对 产品 数据 和 用户 的 熟悉 面对 尖锐 提问 时 逻辑 稳 人 就 稳 这 种 准备 功夫 在 镜头 前 很难 伪装 记者 一 个 追问 就 能 听出 受访者 到底 是 真 懂 产品 还是 只 背 了 几个 漂亮 词 深入浅出 的 能力 也 正是 在 这 时 体现 出来 能 把 复杂 的 供应链 成本 讲成 一句 老百姓 能 听懂 的 话 能 把 定价 逻辑 讲清 却 不 长 篇 大论 这种 平衡 需要 平时 反复 练习 把 专业 术语 先 翻译 成 生活 语言 再 选择 合适 的 部分 说 出来 最后 提醒 自己 公开 表达 不是 比赛 谁 声音 大 而是 让 公众 准确 理解 你 的 立场 和 事实 不卑不亢 的 姿态 背后 是 对 自己 数据 的 熟悉 也是 对 观众 智力 的 尊重 演练 时 老师 还会 故意 提出 一些 带 有 攻击 性 的 问题 比如 你们 公司 是不是 只 会 靠 低价 抢 市场 这 时 受访者 不能 急着 辩解 而要 先 承认 价格 确实 是 客户 关心 的 因素 再 把 话题 引到 成本 和 服务 上 承认 一部分 事实 并 不 丢 面子 反而 会 让 后面 的 解释 更 可信 如果 遇到 完全 错误 的 信息 也 不要 当场 指责 记者 而 是 温和 地 更正 并 给出 可以 核查 的 来源 这 样 的 处理 既 保护 了 自己 的 品牌 也 让 观众 看到 一个 专业 而 稳定 的 形象"
      ],
      "wordCount": 455,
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
          "学海无涯 唯有 持续 精进 从 最初 的 四声 声调 到 如今 自如 地 进行 商务 谈判 与 思想 交锋 你 已 跨越 了 最 艰难 的 门槛 语言 学习 的 前半程 是 发音 和 词汇 后半程 则是 判断 语气 理解 规则 并 在 压力 下 保持 清晰",
          "作为 一名 精通 葡语 和 中文 的 跨文化 沟通者 你 所 扮演 的 角色 远 不止 于 语言 翻译 在 未来 的 中巴 经贸 与 科技 合作 中 真正 稀缺 的 是 既懂 本地 商业 规则 又 深谙 中国 社会 文化 的 复合型 桥梁 人才 这样 的 人 才 能 把 合同 条款 和 人情 世故 同时 讲 清楚",
          "互利共赢 不是 一句 空洞 的 祝福 它 要求 双方 都要 算清 成本 风险 和 时间 也 要求 在 分歧 出现 时 先 找 共同 利益 再 谈 具体 让步 牵线搭桥 的 工作 看似 简单 却 需要 对 两边 的 决策 方式 都 很 熟悉 否则 一句 好意 也 可能 被 误解 为 干涉",
          "互通有无 则 提醒 我们 知识 和 资源 是 流动 的 中国 的 数字 支付 和 供应链 经验 可以 和 巴西 的 农业 科技 与 文化 创意 互相 补充 连接 不是 把 一边 的 模式 硬 搬 给 另一边 而是 找到 两者 都 能 接受 的 接口 让 合作 真正 落地",
          "愿 你 带着 这 份 自信 在 更 广阔 的 世界 舞台 上 行稳致远 语言 的 终点 不是 证书 而是 能 在 关键 时刻 成为 别人 和 世界 之间 的 桥 当 你 能 用 对方 熟悉 的 方式 讲清 自己 的 想法 也 能 用 自己 的 文化 解释 对方 的 关切 时 学习 才 真正 完成 在 经贸合作 的 具体 项目 里 这 种 桥梁 作用 会 更加 明显 一边 要 解释 对方 的 合同 习惯 和 审批 节奏 一边 要 让 自己 的 团队 明白 对方 的 文化 里 什么 是 可以 直接 确认 的 什么 是 需要 多 次 沟通 后 才 能 落地 的 如果 只 做 字面 翻译 很多 关键 信息 都会 在 中间 丢失 深谙 两边 规则 的 人 会 主动 提前 把 可能 的 误解 点 列 出来 比如 交货 时间 到底 算 本地 时间 还是 对方 时间 付款 条件 里 的 天数 从 哪 天 开始 这 些 细节 看似 琐碎 却 决定 了 合作 能不能 顺利 进行 桥梁 的 价值 就 在 把 这些 琐碎 提前 讲透 让 大家 在 签字 以前 就 能 发现 问题 而不是 等 出了 事故 再 互相 指责 长远 看 这样 的 桥 梁 人才 还需要 不断 更新 自己 的 知识 结构 行业 在 变 政策 在 变 语言 里 的 新 词 也 在 变 如果 只 靠 几年 前 学 的 谈判 套路 很 快 就 会 跟 不上 节奏 持续 精进 的 意思 正是 要 每 年 都 回到 一线 去 看 真实 的 项目 真实 的 工厂 和 真实 的 家庭 生活 把 新 的 案例 补进 自己 的 表达 库 里 当 桥 能 不断 适应 两边 的 水位 时 它 才 是 一 座 活 的 桥 而 不 只 是 一 张 证书 上 的 头衔"
      ],
      "wordCount": 507,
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
          "致歉声明 经 全面 排查 本次 数据 同步 延迟 系 底层 架构 升级 配置 失误 所致 未 涉及 任何 用户 隐私 泄露 我司 对 给 各位 用户 带来 的 困扰 深表歉意 现已 完善 双活 容灾 机制 并 将 于 三 日内 公布 详细 复盘 报告 让 大家 清楚 看到 问题 出 在 哪里 影响 有 多大 后续 怎样 防止 再犯 三 天 以后 报告 如期 发布 里面 不仅 写 了 时间线 还 把 每一 项 整改 的 负责人 和 完成 日期 都 列 了 出来",
          "各位 媒体 朋友 针对 昨日 线上 系统 故障 导致 部分 订单 异常 一事 我司 已 于 第一 时间 成立 专项 应急 小组 目前 服务 已 全面 恢复 所有 受损 用户 均 将 获得 双倍 积分 及 现金 券 补偿 补偿 名单 由 系统 自动 生成 按 受影响 的 程度 分档 发放 不需要 用户 再 提交 复杂 申请 客服 人员 也 提前 准备 了 统一 说法 遇到 追问 就 先 说明 已采取 的 措施 再 说明 补偿 安排 最后 告知 复盘 报告 的 发布时间 避免 前后 说法 不一致 引起 更多 猜测",
          "窗口期 的 处理 尤其 关键 故障 后 的 头 三 个 小时 信息 真空 最 容易 被 谣言 填满 公司 因此 在 第 一 小时 就 发 了 短 公告 只 写 已知 事实 已采取 行动 和 下 一 次 通报 时间 第二 小时 更新 进展 第三 小时 公布 初步 原因 每 一 次 更新 都 不 夸大 进度 也不 隐瞒 影响 范围 公信力 就是 在 这 些 小 小 的 准时 里 一 点 点 累积 起来 的 管理层 还 特别 要求 不能 用 避重就轻 的 写法 回避 核心 问题 不能 把 责任 推给 第三方 系统 或 网络 运营商 如果 确实 有 外部 因素 也 要 拿出 证据 并 说明 自己 在 选择 供应商 时 的 审核 是否 到位",
          "舆论 质疑 最 集中 的 是 数据 安全 有 用户 担心 同步 延迟 是否 意味着 个人 信息 被 泄露 或 被 监听 公司 为此 请 第三方 安全 机构 做 了 独立 检查 并 公布 了 结论 检查 范围 包括 数据库 访问 日志 加密 配置 和 最近 一 个月 的 异常 登录 记录 技术 负责人 在 发布会 上 逐项 回答 每个 问题 都 给出 可以 核查 的 编号 和 时间 财务 部门 也 同步 说明 补偿 发放 的 总 金额 和 预计 完成 时间 让 媒体 不必 再 猜测 公司 是不是 只 想 尽快 平息 事件 而 没有 真正 承担 成本",
          "从 内部 管理 看 这 次 危机 也 暴露 出 升级 流程 的 短板 测试 环境 和 生产 环境 差别 太大 灰度 比例 设置 过高 回滚 演练 也 已 经 很久 没有 做 公司 决定 以后 所有 底层 变更 都 要 分 阶段 灰度 并 在 变更 前 准备 一 键 回滚 包 值班 人员 每 周 还要 做 一 次 故障 推演 把 最 坏 情况 先 在 会议室 里 演 一遍 深表歉意 的 声明 只是 第一步 真正 能 挽回 信任 的 是 后续 每 一 个 整改 项 都 按 时 完成 并 公开 验证 结果"
      ],
      "wordCount": 494,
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
          "研报 指出 二季度 服务业 消费 持续 回暖 然而 部分 大宗商品 价格 高位 震荡 对 中下游 企业 利润 形成 挤压 总体 而言 结构性 改革 与 财政 精准 发力 仍将 是 稳增长 的 关键 抓手 企业 要 根据 订单 变化 提前 安排 采购 和 库存 不能 等到 成本 已经 推高 以后 才 被动 调价 服务业 的 增长 主要 来自 餐饮 文旅 和 线上 服务 三 个 方向 其中 文旅 的 恢复 最 明显 但 也 最 容易 受 天气 和 假期 影响",
          "各位 董事 简报 当前 宏观 环境 第一 全球 利率 仍 处 高位 融资 成本 短期 难于 下降 第二 区域化 供应链 重构 加速 近岸 外包 趋势 明显 第三 消费 分层 继续 加深 高端 服务 有 韧性 大众 市场 更 看重 价格 因此 建议 明年 资本 开支 保持 审慎 稳健 优先 投向 能 快速 回收 成本 的 改造 项目 而不是 大规模 新建 厂房 管理层 还要 每 个 季度 都 复核 一 次 汇率 和 大宗商品 对 利润 的 敏感性 把 可能 的 损失 提前 算清",
          "由此可见 今年 的 经营 环境 不是 单纯 的 好 或 坏 而 是 结构 分化 的 一年 有些 行业 订单 排到 明年 有些 行业 却 在 为 房租 发愁 政策 的 精准 发力 就 是 要 把 有限 的 资金 用到 最 需要 的 环节 比如 支持 中小企业 数字化 改造 或 帮助 出口 企业 对冲 汇率 风险 总而言之 稳增长 不能 只靠 一 个 大 礼包 而要 靠 一 系列 小 而 准 的 组合 拳 董事们 听完 后 要求 财务 部 把 这 三 条 主线 做成 一页 表 每 月 更新 一次 数字 让 大家 能 看到 变化 的 方向 而 不是 到 年底 才 发现 问题 已经 累积 太久",
          "从 风险 管理 的 角度 看 未雨绸缪 这 个 词 在 今年 显得 尤其 实在 原材料 价格 一天 一个 样子 运费 也 时 高 时 低 如果 企业 没有 提前 锁定 一部分 采购 或 建立 替代 供应商 名单 利润 就 完全 看 天气 说话 明智 的 做法 是 把 供应链 分成 核心 和 备用 两 层 核心 保 质量 备用 保 连续 公司 还可以 用 期货 或 长期 协议 平滑 一部分 成本 波动 虽然 不能 完全 消除 风险 但 至少 能 让 管理层 在 谈判 时 不 再 被 单一 报价 牵着 走 也 能 在 客户 要求 降价 时 拿出 更 有 底气 的 方案",
          "最后 提醒 一 句 宏观 简报 的 价值 不 在 于 预测 明天 的 涨跌 而 在 于 帮 决策者 看清 结构 谁 在 受益 谁 在 承压 下一步 的 钱 应该 流向 哪里 如果 所有 人 都 只看 总量 增长 就 会 误以为 全盘 都 好 落到 具体 部门 却 可能 完全 不是 一 回 事 把 服务业 制造业 和 出口 三 条 线 分开 看 把 高端 和 大众 两个 市场 分开 看 再 把 短期 波动 和 长期 趋势 分开 看 简报 才 真正 有 用 也 才 值得 董事 们 每 个 月 花 时间 仔细 阅读 和 讨论 从 操作 层面 看 宏观经济 简报 还要 把 货币政策 的 变化 翻译 成 企业 能 执行 的 动作 比如 利率 下调 时 哪些 贷款 可以 提前 偿还 或 重新 定价 流动性 收紧 时 哪些 订单 要 缩短 账期 这些 问题 如果 只停留在 判断 层面 就 很难 指导 下 一 步 的 采购 和 投资 安排"
      ],
      "wordCount": 538,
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
          "第 8.2 条 知识产权 双方 各自 在 合作 前 独立 拥有 的 背景 知识产权 仍 归 原 所有权方 基于 本 项目 联合 研发 所 产生 的 衍生 专利 由 双方 按 出资 及 技术 贡献 比例 共有 如果 贡献 很难 量化 就 要 在 附件 里 提前 约定 评估 方法 和 专家 认定 流程 不能 等到 产品 上市 以后 才 再 争论 谁 的 贡献 更 大",
          "关于 第十一 条 的 违约 赔偿 上限 我方 建议 修改 为 不超过 本合同 已 实际 支付 金额 的 百分之 一百 并 明确 间接 损失 与 预期 利润 损失 不 列入 赔偿 范围 这 个 上限 不是 为了 少赔 而是 为了 让 双方 在 签字 前 就 把 最大 风险 算清 银行 授信 和 保险 安排 都 需要 依据 这 个 数字 来 做 如果 上限 写成 全部 损失 无限 赔偿 很多 企业 的 财务 根本 不敢 签字",
          "不可抗力 条款 还要 写清 通知 义务 和 减损 义务 发生 地震 洪水 或 政府 禁令 时 受影响 的 一方 要 在 合理 时间 内 通知 对方 并 拿出 证明 同时 要 采取 一切 合理 措施 减少 损失 不能 因为 有了 不可抗力 就 完全 停摆 另外 哪些 事件 算 不可抗力 也 要 列 举 或 给出 判断 标准 市场 价格 上涨 汇率 波动 这 类 商业 风险 通常 不 算 不可抗力 否则 合同 就 失去了 约束力",
          "履约 保证 的 方式 也 很 多样 可以 是 银行 保函 也可以 是 阶段 付款 或 保留 一定 比例 的 尾款 在 验收 通过 后 再 支付 管辖权 条款 则 决定 纠纷 去 哪里 解决 是 选择 仲裁 还是 诉讼 选择 哪个 城市 哪个 机构 这些 选择 会 直接 影响 时间 和 成本 因此 谈判 时 不能 只 盯着 价格 也 要 把 附件 的 验收 标准 违约 计算 公式 和 争议 解决 机制 一起 谈清 否则 低价 合同 最后 可能 变成 高成本 的 麻烦",
          "成熟 的 谈判 团队 会 把 条款 按 风险 分级 处理 高风险 条款 如 知识产权 归属 赔偿 上限和 管辖权 要 请 法务 和 财务 共同 审核 低风险 条款 如 会议 安排 和 文件 格式 可以 交给 业务 人员 先 行 起草 无异于 把 时间 花 在 最 需要 的 地方 这 种 分工 不仅 提高 效率 也 能 让 双方 在 签字 时 心里 有 底 知道 出现 问题 以后 用 什么 规则 什么 证据 和 什么 机构 来 处理 谈判 中 还要 特别 注意 予以 这 个 书面 词 的 使用 它 通常 出现在 给予 批准 或 处理 的 正规 表述 里 比如 甲方 予以 批准 乙方 予以 配合 如果 把 它 用在 日常 聊天 里 就 会 显得 过于 正式 另外 终止 条款 也 要 写清 哪 些 情况 可以 提前 终止 且 不 必 承担 违约 金 哪 些 终止 必须 提前 书面 通知 并 结清 已发生 的 费用 把 这 两 点 提前 说清 双方 在 合作 中 就 能 少 很多 猜测 也 能 在 真正 需要 退出 时 保持 体面"
      ],
      "wordCount": 480,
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
          "审稿 结论 小修 作者 对 第一轮 评审 意见 回应 较为 充分 补充 的 安慰剂 检验 有效 排除 了 混杂因素 干扰 建议 统一 全文 图表 计量 单位 并 精简 引言 部分 的 重复 文献 罗列 让 读者 能 更快 抓住 本文 的 问题 意识 和 方法 创新 而不 被 前面 几 页 的 背景 介绍 拖住 脚步",
          "总体 而言 这 是 一 篇 结构 清晰 文献 综述 扎实 的 论文 不过 实验 二 中 对照组 样本量 偏小 且 未 说明 极端 异常值 的 剔除 标准 如果 这 些 问题 不 交代 清楚 读者 就 无法 判断 结论 的 稳健性 是否 真的 成立 也 无法 在 后续 研究 中 复制 这 个 结果 因此 建议 作 大修 后 重新 送审 而不是 直接 接收",
          "稳健性 检验 的 补充 是 这 篇 文章 最 受 好评 的 部分 作者 不仅 换 了 模型 还 换 了 变量 定义 并 把 每 一 次 修改 后 的 系数 变化 都 列 在 附录 里 这种 透明 让 审稿人 能 看到 结论 不是 靠 选择 性 报告 得来 的 同行评审 的 意义 正是 在 这里 它 不是 给 文章 挑 刺 而 是 帮 作者 把 证据 链 补完整 让 正式 出版 后 的 版本 更 值得 信任 也 更 容易 被 其他 学者 引用 和 检验",
          "当然 审稿 意见 也 有 需要 商榷 的 地方 有 一 位 审稿人 建议 增加 新 的 数据 集 但 作者 已经 说明 原 数据 的 采集 成本 和 伦理 审批 都 不允许 随意 扩大 样本 这 种 情况下 按要求 补充 局限性 说明 和 敏感性 分析 比 强行 增加 样本 更 现实 有待商榷 的 结论 可以 在 回复 信 里 逐 条 说明 理由 并 给出 文献 支撑 而不是 简单 写 已按 意见 修改 四 个 字 结束",
          "从 写作 规范 看 统一 计量 单位 精简 重复 文献 修正 图表 标题 都 是 小 事 但 这 些 小 事 恰恰 决定 一 篇 论文 是否 像 一 件 经得起 检查 的 产品 佐证 材料 要 齐全 数据 代码 要 可 追溯 引用 要 准确 到 页码 补充 检验 要 说明 排除 标准 只有 把 这 些 细节 做 稳 发表 后 的 讨论 才 会 聚焦 在 真正 的 学术 问题 上 而不是 停留在 格式 和 数字 对不 上 的 低级 争论 里 回复 审稿 意见 时 作者 还要 逐 条 驳斥 的 是 那些 与 数据 不符 的 猜测 而不是 和 审稿人 本人 争 感情 比如 有 意见 说 结论 一定 是 因 为 样本 选择 偏差 造成的 作者 就 要 用 附录 里 的 分层 结果 和 替代 模型 来 回答 并 说明 在 什么 条件 下 结论 才 成立 这 种 有 证据 的 回应 比 简单 写 已修改 更 能 赢得 编辑 的 信任 同行评审 的 终极 目的 不是 让 文章 完美 无缺 而是 让 它 的 证据 边界 清晰 可核查 可讨论"
      ],
      "wordCount": 469,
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
          "听证会 共识 针对 高龄 老人 居家养老 难题 单纯 发放 现金 补贴 虽具 灵活性 但 社区 专业 护理 服务 供给 严重 短缺 与会 代表 建议 采取 服务券 加 社区 嵌入式 护理站 的 组合 模式 让 老人 能就 近 获得 助餐 洗澡 和 康复 训练 而 家属 也 能 在 工作 与 照顾 之间 找到 平衡",
          "这 个 主题 一 开始 就 有 分歧 有人 认为 现金 最 直接 老人 可以 自己 请 护工 或 买 器材 也有人 指出 如果 社区 没有 服务 队伍 现金 发 出去 也 找不到 人 用 正方 说 治标不治本 的 补贴 只 能 缓解 一 时 反方 则 提醒 任何 新 服务 都 需要 培训 考核 和 夜间 值班 不是 发 一 张 券 就 能 自动 运转",
          "讨论 拥堵费 时 分歧 同样 尖锐 正方 认为 大 城市 全面 实行 工作日 拥堵费 能 立竿见影 地 缓解 交通 堵塞 因为 收费 会 让 一部分 非 刚需 出行 改 坐 地铁 或 错峰 出发 反方 则 指出 若 不同步 大幅 加密 郊区 公共交通 班次 拥堵费 只会 成为 变相 增加 普通 通勤者 负担 的 惩罚性 收费 公平 问题 必须 先 回答 再 谈 效率",
          "主持人 最后 总结 说 公共政策 辩论 最 怕 的 是 只 谈 初衷 不 谈 代价 也 怕 只 谈 代价 就 否定 改革 任何 方案 都 要 回答 三 个 问题 谁 受益 谁 承担 有没有 替代 路径 试问 如果 初衷 再 好 却 让 最 弱势 的 人 先 付出 代价 这 个 政策 还 站得 住脚 吗 长效机制 的 建立 需要 试点 数据 和 公开 制 度 而 不是 靠 一 次 表态 就 完成",
          "会后 代表们 同意 先 在 两个 社区 试点 护理站 并 同步 公布 服务 价格 和 满意度 交通 部门 也 承诺 在 郊区 增加 班次 后 再 评估 拥堵费 的 时间表 兼顾 的 意思 不是 各让 一步 就 算 完成 而是 把 养老 和 通行 这 两件 看似 无关 的 事 都 放到 同一个 框架 里 用 数据 和 时间表 慢慢 验证 这 种 辩论 方式 虽然 慢 却 能 让 政策 从 口号 变 成 可以 检查 可以 调整 也可以 退出的 具体 安排 试点 的 评估 指标 也要 提前 公开 比如 护理站 的 服务 次数 等待 时间 和 家属 满意度 只有 数据 公开 了 大家 才 能 判断 这 项 服务 是否 真的 有 效 而 不是 只 听 汇报 时 的 好 消息 如果 试点 只是 做 给 上面 看 而 没有 真正 服务 老人 它 很快 就 会 流于形式 也 会 消耗 公众 对 改革 的 信任 岂非 财政 的 钱 花 出去 却 没有 换来 生活 的 改善 这 是 任何 政策 都 不 能 承受 的 代价 评估 时 还要 留意 试点 社区 之间 的 差异 同样 的 护理站 在 老楼 密集 的 社区 和 新建 小区 里 效果 会 完全 不同 不能 用 一 个 平均 数字 就 决定 全市 推广"
      ],
      "wordCount": 468,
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
          "根据 最新 数据安全管理办法 所有 涉及 个人 生物识别 信息 及 跨境 传输 的 业务 系统 须 每 半年 开展 一次 独立 安全 评估 并 对 核心 数据库 实施 动态 脱敏 处理 评估 不再 是 自己 写 一 份 自查 表 就 算 完成 而是 要 请 有 资质 的 第三方 进场 检查 权限 日志 和 备份",
          "安全 团队 在 例行 渗透测试 中 发现 某 外包 接口 存在 未授权 访问 漏洞 我们 已 在 两 小时 内 完成 热修复 并 强制 轮换 全部 密钥 同时 对 涉事 日志 进行 了 全量 审计 这 个 处置 速度 说明 应急 流程 已经 比较 成熟 但 也 暴露 出 外包 接口 的 审核 还 不够 细",
          "零信任 架构 的 核心 是 默认 不 信任 每 一次 访问 都 要 验证 身份 设备 和 行为 以前 只要 进了 内网 就 能 访问 很多 系统 现在 就 算 员工 在 公司 里 也 要 重新 登录 每一 个 核心 应用 数据主权 则 要求 重要 数据 在 国内 存储 跨境 传输 必须 经过 审批 并 留下 可 追溯 的 记录",
          "防微杜渐 在 安全 治理 里 不是 空话 小 的 漏洞 如果 不 及时 修 就会 被 自动化 工具 批量 扫描 一 个 未授权 接口 可能 在 几 小时 内 被 利用 因此 团队 建立 了 漏洞 分级 制度 高危 漏洞 两 小时 内 修复 中危 一 周 内 完成 低危 纳入 月度 计划 每 一 项 都 要 有 负责人 和 验证 截图 不能 只 写 已处理 三 个 字 就 结束",
          "合规 报告 因此 越来越 像 一 份 可以 核查 的 清单 而 不是 一 份 宣传 材料 哪 个 系统 通过 评估 哪 个 系统 还 在 整改 哪 些 数据 已经 脱敏 哪 些 还 在 等 审批 都 要 写清 时间和 责任人 管理层 每 个 季度 都 要 看 一次 未 关闭 的 高危 项 如果 长期 没有 进展 就 要 暂停 相关 业务 从 而 倒逼 团队 把 安全 做到 结果 而 不 只是 做 流程 在 具体 操作 中 轮换密钥 这 项 动作 尤其 不能 拖延 一旦 发现 某个 密钥 被 外包 人员 接触 过 就 要 立刻 生成 新 密钥 并 让 所有 调用 方 在 一 小时 内 切换 完成 切换 后 再 用 旧 密钥 做 一 次 反向 测试 确认 已经 无法 通过 这 种 严谨 的 闭环 才能 真正 把 风险 关在 门外 安全 治理 的 成熟 度 就 体现在 这 些 细节 里 而不 是 只 看 有 没有 出 大 事 每 年 的 第三方 评估 还要 随机 抽查 一 批 已关闭 的 漏洞 看 看 是否 真的 修复 完整 而 不是 换 了 个 位置 又 出现 同样 的 问题 这种 复查 机制 能 让 团队 保持 警惕 也 能 让 管理层 看到 整改 不是 一 次 性 的 表演"
      ],
      "wordCount": 456,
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
          "排比 与 对偶 是 汉语 修辞 的 瑰宝 例如 制度 建设 如 筑 堤坝 技术 防护 似 设 关卡 公众 教育 若 培沃土 三 句 结构 匀称 比喻 贴切 既 增强 了 语势 又 条理 分明 地 阐释 了 系统 治理 的 三重 维度 联系 三 个 平行 短语 时 读者 很快 就 能 记住 哪 三 件 事 最 重要",
          "很多 学习者 喜欢 用 成语 但 常 忽略 感情 色彩 比如 弹冠相庆 看似 高兴 实则 多 用于 坏人 准备 上台 而 集思广益 才是 真正 赞扬 团队 汇集 众人 智慧 两 个 成语 看起来 都 带 喜庆 色彩 如果 用 错 地方 文章 就会 显得 不 合时宜 甚至 引起 误解 因此 用 成语 前 要 先 查 它 的 出处 和 褒贬色彩 不能 只 看 字面",
          "恰如其分 的 比喻 也 需要 对 场景 有 判断 制度 像 堤坝 是 因为 它 能 挡住 风险 技术 像 关卡 是 因为 它 能 筛选 进出 公众 教育 像 沃土 是 因为 它 能 慢慢 滋养 习惯 比喻 如果 贴切 三 句 之间 就 会 互相 支撑 如果 只 追求 句式 整齐 却 把 意思 混 在 一起 排比 就会 变成 空洞 的 口号 听众 记不住 任何 一 点",
          "画龙点睛 的 技法 还 提醒 写 作者 在 长文 里 要 留 一 句 最 有 力量 的 话 放 在 关键 位置 前面 可以 铺垫 可以 排比 可以 用 数据 就 在 情感 和 逻辑 都 到位 以后 用 一 句 简短 的 判断 收束 全文 这 句 话 如果 过早 出现 就 会 显得 突兀 如果 到 最后 才 出现 又 可能 太 迟 因此 位置 的 选择 本身 也 是 修辞 的 一部分 需要 根据 读者 的 阅读 节奏 慢慢 打磨",
          "学习 修辞 最 好 的 办法 不是 背 例子 而是 改 自己 的 文章 把 一 段 平淡 的 说明 改成 带 排比 的 版本 再 把 一 个 用 错 色彩 的 成语 换 成 恰当 的 说法 每 改 一 次 就 对照 原文 看 哪 里 变 得 更 清晰 哪 里 又 变 得 更 造作 长期 这样 练习 就会 慢慢 形成 恰如其分 的 语感 也 就 能 在 正式 写作 和 日常 表达 中 都 用 对 词 用 好 词 还要 格外 小心 望文生义 的 陷阱 有些 成语 字面 看似 简单 实际 含义 却 已经 变化 比如 空穴来风 现在 常 被 误用 为 有 依据 的 消息 原意 却 是 凭空 捏造 如果 不 查 字典 就 直接 写 进 文章 对方 就会 误解 你 的 意思 恰如其分 的 用法 来自 每次 使用 前 多 问 一句 这 个 词 的 感情 色彩 和 适用 场景 是否 与 我 要 表达 的 一致 需要 时 就 查 出处 举例 对照 这 种 慢 功夫 正是 让 修辞 从 装饰 变成 力量 的 关键"
      ],
      "wordCount": 459,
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
          "外交 文本 中 坦诚 深入 地 交换 了 意见 通常 暗示 双方 存在 一定 分歧 但 保持 了 建设性 沟通 而 达成 广泛 共识 则 表明 双方 立场 高度 契合 一字之差 背后 往往 经过 数轮 逐字 斟酌 每 个 词 都 是 谈判 桌上 算 过 的 结果",
          "尊敬 的 团长 阁下 我方 充分 理解 贵国 在 产业 保护 方面 的 关切 不过 倘若 关税 壁垒 长期 维持 高位 双方 消费者 与 供应链 企业 都 将 蒙受 损失 我方 建议 分 五年 逐步 下调 税率 并 在 每 一年 都 公布 调整 清单 让 双方 企业 能 提前 安排 订单 和 投资",
          "不卑不亢 在 磋商 中 体现 为 语气 稳定 立场 清晰 先 承认 对方 关切 的 合理 性 再 陈述 自己 的 数据 和 损失 最后 提出 可以 执行 的 路径 如果 一 开始 就 抬 高 声音 只会 让 对方 更 防御 相向而行 的 意思 也 是 在 这里 先 把 方向 对齐 再 谈 速度 方向 对了 细节 才 有 谈 的 价值",
          "回旋余地 来自 措辞 的 精确 和 步骤 的 分阶段 比如 不说 立刻 取消 而说 分 五年 逐步 下调 不说 必须 接受 而说 建议 共同 评估 搁置争议 的 做法 有时 也 很 有效 先 把 敏感 问题 放到 后面 先 完成 容易 的 部分 建立 信任 以后 再 回头 谈 难点 成功率 往往 更高",
          "一次 成功 的 磋商 不 一定 是 谁 说服 了 谁 而是 双方 都 能 带着 可以 向 内 交代 的 文本 离开 立场 写清 步骤 写清 时间 共识 的 范围 也 写清 保留 意见 的 部分 这种 妥善 处理 能 让 下 一 轮 谈判 不必 从 零 开始 也 能 让 企业 在 不确定 中 提前 做 准备 这 正是 外交 辞令 的 价值 既 要 推动 进展 也 要 保护 未来 继续 谈下去 的 空间 在 具体 谈判 记录 里 这 种 精确 还 体现 在 对 时间 和 数量 的 表述 上 比如 不 写 尽快 下调 而 写 在 未来 五 年 内 每 年 下调 相应 比例 不 写 双方 满意 而 写 双方 确认 清单 中 的 第 三 项 已经 达成 一致 这 样 的 写法 看起来 不 热闹 却 能 让 执行 人员 直接 照着 做 而 不必 再 猜测 领导 的 原意 另外 磋商 前 还要 准备 好 内部 的 底线 清单 哪 些 条件 是 绝 对 不能 让 的 哪 些 可以 交换 都要 提前 与 财务 和 法务 对齐 这样 在 桌上 才 不会 因 为 一时 情绪 而 做出 超出 授权 的 承诺 谈判 结束后 还要 把 共识 写成 便于 执行 的 清单 每 项 任务 都 标注 负责人 时间 和 验收 方式 并 在 下 一 次 磋商 时 先 核对 上 一 次 的 承诺 是否 落地"
      ],
      "wordCount": 452,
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
          "伦理 准则 核心 坚持 以人为本 智能 向善 凡 由 人工智能 生成 的 音视频 及 新闻 文本 均 须 添加 显著 且 不可 篡改 的 数字水印 标识 保障 公民 知情权 与 社会 信任 基石 这 一 条 要求 看似 技术 细节 实际 决定 了 普通人 能不能 分辨 真实 信息 和 合成 内容",
          "随着 生成式 人工智能 能够 以假乱真 地 合成 人声 与 影像 如何 防范 深度 伪造 技术 被 用于 金融 诈骗 已成为 全球 监管 机构 亟需 联合 破解 的 难题 银行 因此 要求 大额 转账 进行 人脸 和 声纹 双重 验证 并 对 异常 交易 实时 拦截",
          "算法偏见 是 另一个 长期 问题 如果 训练 数据 长期 偏向 某一 群体 系统 就 会 在 招聘 贷款 和 推荐 中 给出 不公平 结果 技术向善 不是 一句 口号 它 要求 产品 上线 前 做 公平 测试 上线 后 公布 主要 指标 并 允许 外部 研究者 复核 当 问题 被 发现 时 企业 要 能 快速 修正 而不是 只 发 声明 说 正在 优化",
          "版权归属 的 争议 也 越来越 多 人工智能 用了 大量 公开 文本 和 图片 训练 到底 算 合理 使用 还是 侵权 原作者 应该 如何 获得 补偿 这些 问题 没有 一 个 简单 答案 各国 法院 和 立法 机构 都 在 摸索 边界 可追溯 的 标识 和 使用 记录 能 帮 双方 在 争议 时 拿出 证据 而 不是 只 靠 猜测",
          "因噎废食 同样 不可取 因为 担心 风险 就 全面 禁止 新 技术 只会 把 标准 和 机会 让给 别人 行稳致远 的 做法 是 一边 允许 创新 一边 把 透明 问责 和 救济 渠道 建好 用户 知道 内容 从 哪里 来 违法 后 找 谁 申诉 企业 知道 红线 在 哪里 技术 才 能 真正 服务 社会 而不是 成为 逃避 责任 的 借口 从 监管 的 角度 看 透明度 的 要求 还要 落到 具体 的 披露 清单 上 比如 企业 要 公布 训练 数据 的 来源 类别 是否 包含 个人 信息 是否 经过 脱敏 处理 以及 模型 的 主要 评测 指标 如果 这些 信息 长期 缺失 外部 就 很难 判断 系统 是否 真的 公平 安全 另外 申诉 渠道 也 不能 只 是 一 个 邮箱 地址 而要 有 明确 的 回复 时间 和 复核 人员 让 受 影响 的 用户 能 真正 推动 问题 被 重看 在 组织 内部 伦理 委员会 也 要 有 叫停 高风险 项目 的 权力 而 不 只是 提 建议 这 样 的 制衡 才能 让 技术向善 从 口号 变 成 日常 决策 的 一 部分 也 能 让 创新 者 在 明确 边界 内 更 大胆 地 试验 同时 监管 机构 也 在 研究 针对 生成 内容 的 快速 下架 和 纠错 机制 一旦 发现 深度 伪造 被 用于 诈骗 应 能 在 小时 级别 冻结 相关 账号 并 通知 银行 拦截 资金 流动 并 同步 通知 相关 的 银行 和 平台 方"
      ],
      "wordCount": 456,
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
          "书评 全书 以 一 位 九十岁 老妪 的 口吻 娓娓道来 将 驯鹿 森林 风雪 等 自然 意象 与 部族 百年 兴衰 融为一体 文字 清冽 如 山泉 既无 刻意 雕琢 之 痕 却 处处 蕴含 着 对 生命 与 自然 的 深沉 敬畏 让 读者 在 寒冷 的 叙述 里 感受到 温暖 的 尊严",
          "余华 王安忆 迟子建 等 当代 作家 的 作品 风格 各异 却 有 一个 共同 的 动人之处 他们 从不 居高临下 地 俯视 苦难 而是 以 温柔 而 坚定 的 目光 注视着 普通人 的 尊严 这种 悲悯 不是 施舍 而是 站到 人物 身边 和 他们 一起 承担 时间 的 重量",
          "叙事张力 来自 意象 之间 的 对照 驯鹿 的 迁徙 对应 部族 的 迁徙 风雪 的 封路 对应 族人 心里 的 冰封 与 解冻 留白 则 让 最 沉重 的 部分 不 直接 写 出来 而 是 留给 读者 自己 在 合上 书 以后 慢慢 回想 当 历史 没有 被 大声 宣告 时 它 反而 更 容易 进入 人心",
          "见微知著 的 写法 在 这 部 小说 里 随处可见 一 个 老人 把 最后一 块 面包 分给 孩子 一 匹 老马 在 风雪 前 先 低头 闻 路 一 件 旧 外套 被 洗 了 又 洗 都 不是 大 事 却 能 让 人 看到 一个 部族 如何 在 艰难 里 保住 体面 隐喻 就是 这 样 从 日常 小物 里 长出来 的",
          "当代 文学 的 价值 常常 不 在 于 回答 宏大 问题 而 在 于 帮 我们 重新 看见 普通 生活 当 自然 意象 和 个人 记忆 融合 在 一起 当 苦难 被 写成 尊严 而不是 奇观 时 读者 会 愿意 把 书 合上 后 再 翻 开 一次 这 种 阅读 的 余韵 正是 留白 和 悲悯 共同 完成 的 结果 阅读 这 类 作品 时 还可以 留意 作者 对 季节 和 天气 的 写法 风雪 并不 只是 背景 它 实际上 推动 了 情节 也 改变 了 人物 的 选择 冬天 路 被 封 住 族人 就 不得不 互相 依靠 夏天 草场 解冻 族人 就 又 能 出门 交换 食物 和 消息 自然 的 节奏 直接 决定 了 人 的 聚散 这 种 写 法 比 直接 说 部族 团结 更 有 说服力 读者 在 品读 时 如果 能 把 每个 意象 都 对应 到 人物 的 处境 就 会 发现 所谓 历史 不 是 写 在 年表 上 的 大事 而 是 一 个 个 冬天 怎样 熬过来 的 记录 这 种 延时 的 美感 需要 慢读 才能 体会 快读 只 会 看到 情节 慢读 才 能 看到 时代 在 人们 身上 留下 的 痕迹 也 正是 这 些 痕迹 让 小说 超越 了 单个 故事 成为了 一 代 人 共同 的 记忆 读者 讨论 时 常常 会 发现 自己 的 家乡 也有 类似 的 老 人 老 马 和 旧 外套 只是 名字 不同 这 种 跨 地域 的 共鸣 正是 小说 能 穿越 出版 年份 继续 被 阅读 的 原因"
      ],
      "wordCount": 476,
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
          "第十五条 因 本合同 引起 的 或 与 本合同 有关 的 任何 争议 双方 应 友好 协商 解决 协商 不成 的 提交 上海 国际 仲裁 中心 按 其 规则 仲裁 这 一 条 看似 常规 却 决定 了 纠纷 发生 后 的 时间 成本 和 证据 规则 因此 谈判 时 必 须 把 仲裁 地点 语言 和 费用 承担 都 写 得 具体 而 不能 只 写 一句 提交 仲裁 了事 保密 条款 在 本 协议 终止 或 解除 后 三 年内 依然 具有 法律 约束力 这 说明 保密 不是 签字 时 的 姿态 而 是 合作 结束 后 仍 要 遵守 的 义务 尤其是 商业秘密 客户 名单 和 未 公开 的 定价 公式 都 在 这 个 范围 内",
          "违约 条款 的 谈判 通常 要 先 分清 三 种 情形 第一 是 轻微 延迟 可以 按 天数 计算 违约金 并 给出 补救 期 第二 是 根本 违约 比如 长期 不 交付 或 交付 的 产品 完全 不 符合 标准 这 时 对方 有 权 解除 合同 并 索赔 第三 是 重大过失 造成 的 损失 这 时 赔偿 上限 和 免责 范围 就 要 特别 谨慎 地 写清 每 一 种 情形 都 要 配上 对应 的 证据 要求 和 通知 方式 否则 条款 再 严厉 也 很难 在 真正 发生 问题 时 使用",
          "不可抗力 的 约定 也 要 防止 被 滥用 合同 通常 会 列举 自然灾害 政府 禁令 和 战争 等 事件 并 要求 受影响 的 一方 在 合理 时间 内 发出 催告 通知 同时 拿出 证明 并 积极 减少 损失 如果 只 是 市场 价格 上涨 或 自己 资金 周转 不灵 就 不能 把 它 算作 不可抗力 更不能 以此 为由 随意 终止 合作 成熟 的 条款 还会 写清 终止 后 的 结算 方式 比如 已完成 工作 按 进度 付款 未交付 的 预付款 如何 退还 知识产权 的 使用 权 是否 立即 收回 这 些 细节 决定 了 退出 时 能不能 好聚好散",
          "从 商业 角度 看 仲裁 相比 诉讼 的 优势 在于 灵活 和 保密 双方 可以 选择 熟悉 行业 的 仲裁员 也可以 约定 不 公开 开庭 但 这 不 意味着 仲裁 条款 可以 随便 写 如果 没有 写清 仲裁 机构 的 全名 或 仲裁 地 争议 发生 后 还 可能 先 打 一 场 关于 管辖 的 官司 反而 浪费 时间 因此 法务 在 审核 时 会 逐字 核对 条款 编号 机构 名称 和 规则 版本 并 把 修改 意见 直接 标在 合同 稿 上 而不是 只 在 会议 上 口头 提醒",
          "最后 提醒 一 句 合同 的 终极 目的 不是 在 法庭 上 赢 而是 让 业务 能 稳稳 的 履行 一 份 好 的 合同 应该 让 每一 方 在 签字 前 就 算清 最大 风险 在 履行 中 知道 如何 催告 和 补救 在 出现 分歧 时 能用 协商 或 仲裁 的 低成本 路径 解决 约束力 来自 清晰 责任 来自 具体 当 违约 上限 免责 条件 和 保密 期限 都 写得 明明白白 合作 的 信任 反而 会 更 强 因为 大家 都 知道 底线 在 哪里 也 都 知道 越过 底线 的 后果 是 什么"
      ],
      "wordCount": 498,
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
          "本文 以 双语 学习者 为 对象 探讨 沉浸式 语境 对 词汇 提取 速度 的 影响 结果 显示 高频 复现 显著 缩短 了 反应时 且 在 控制 年龄 变量 后 依然 稳健 作者 在 答辩 时 先 用 一 张 图 展示 实验 设计 再 用 两 张 表 说明 主要 结果 和 敏感性 分析 最后 坦诚 交代 样本 来自 两 所 高校 因而 外推 到 其他 年龄 层 时 要 谨慎",
          "相关 关系 并不 等同 于 因果关系 这 是 本 文 反复 强调 的 局限性 即使 模型 拟合度 很高 也 不能 直接 说 沉浸式 训练 导致 了 词汇 速度 提升 因为 学习者 自身 的 动机 睡眠 和 课外 输入 都 可能 同时 影响 结果 后续 研究 将 引入 随机 对照 实验 并 提前 注册 假设 和 分析 计划 以便 区分 真正 的 训练 效果 和 其他 因素 的 作用",
          "文献 综述 部分 作者 没有 只 罗列 前人 做过 什么 而是 按 方法 和 结论 把 研究 分成 三 组 一 组 看 重复 频率 一 组 看 语境 真实性 一 组 看 测量 工具 是否 一致 通过 这 样 的 整理 他 指出 以往 研究 常常 把 词汇 熟悉度 和 提取 速度 混 为 一 谈 忽略 了 反应时 分布 里 的 长尾 现象 本文 的 实证 贡献 正 是 在 控制 这些 变量 后 重新 估计 沉浸式 语境 的 独立 作用",
          "答辩 委员 追问 样本 中 年龄 分布 是否 影响 显著性 作者 回答 说 已 按 年龄 分层 做 了 子组 分析 结果 在 年轻 组 和 成熟 组 里 方向 一致 只 是 置信区间 宽 窄 不同 他 还 主动 说明 研究 中 有 十三 名 受试者 中途 退出 退出 原因 与 课程 安排 有关 因此 结论 更 适合 解释 规律 性 趋势 而不是 给 每 个 学习者 开 处方 这 种 坦诚 让 委员 们 认为 文章 的 边界 交代 得 很 清楚",
          "从 写作 规范 看 一 篇 合格 的 论文 摘要 要 在 两百 词 内 交代 问题 方法 结果 和 局限 正文 要 让 每个 关键 结论 都 能 回到 数据 表格 或 文献 出处 旨在 探讨 的 问题 不能 在 结论 里 被 写成 已经 证明 的 定论 因果 关系 的 表述 也 要 与 研究 设计 相符 如果 只是 观察 性 数据 就 应 用 显著 相关 而 不是 导致 一 最后 提醒 研究生 写作 不是 把 句子 写得 越 长 越 学术 而是 把 假设 样本 变量 和 局限 写得 越 清楚 越 可信 答辩 后 作者 又 对 数据 做 了 一 次 独立 复核 请 同门 用 同 一 套 代码 重新 跑 一 遍 结果 并 对照 原稿 检查 每 个 数字 的 出处 这 种 复核 虽然 花费 时间 却 能 让 正式 发表 后 的 版本 更 经得住 质疑"
      ],
      "wordCount": 454,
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
          "敬启者 贵方 来函 悉 对于 所提 时间表 我方 原则上 持 开放 态度 然 鉴于 内部 审批 流程 尚需 时日 恐难 于 本月底 前 完成 签署 谨 建议 顺延 两周 这 封 信 没有 直接 说 不 行 而是 先 表示 开放 再 说明 客观 限制 最后 给出 具体 的 新 时间 让 对方 能 安排 后续 工作",
          "恕我直言 如果 把 所有 条款 捆绑 推进 反而 可能 延缓 双方 本可 率先 落地 的 合作 领域 世界上 很多 谈判 失败 不是 因为 条件 太 差 而 是 因为 一方 想 一次 谈完 所有 问题 结果 连 最 容易 的 部分 也 被 拖住 求同存异 的 智慧 就 在 这里 先 把 共识 的 部分 落地 再 把 分歧 放到 后面 慢慢 磨合",
          "面子 在 跨文化 谈判 里 不是 虚荣 而 是 一种 沟通 成本 如果 一方 在 公开 场合 被 当众 否定 后面 即使 条件 再 好 也 很难 继续 合作 因此 成熟 的 谈判者 会 把 异议 放在 建设性 的 框架 里 例如 我们 可以 考虑 这个 方向 不过 在 时间 上 还要 再 核对 一下 这 句话 保住 了 对方 的 体面 也 留 给 自己 重新 评估 的 空间 底线 没有 变 只是 表达 方式 更 缓冲",
          "一刀切 的 做法 在 多 方 合作 里 尤其 危险 不同 部门 的 审批 节奏 不同 不同 国家 的 法规 要求 也 不同 如果 把 所有 条款 绑 在 一起 任何 一 个 环节 卡住 整个 项目 就 停在 原地 把 项目 拆成 可以 独立 交付 的 模块 先 做 试点 再 扩大 范围 尚难 的 问题 就 能 在 小步 里 被 看清 而 不必 等 到 最后 才 发现 全盘 都 要 推倒 重来",
          "最后 促进 谈判 的 关键 不是 谁 更 会 说话 而是 谁 能 把 余地 留 得 合理 该 坚持 的 底线 要 提前 与 内部 对齐 该 缓冲 的 时间 要 给出 明确 的 截止 日期 该 表达 的 善意 要 落到 具体 的 行动 上 当 对方 感到 被 尊重 又 看到 进展 时 磋商 就 会 从 互相 防守 变成 共同 解决问题 这 正是 外交 辞令 里 最 难 也 最 有 价值 的 部分 在 实际 操作 中 还可以 把 谈判 分 为 三 个 阶段 第一 阶段 只 谈 原则 和 时间 第二 阶段 谈 具体 条款 和 交付 标准 第三 阶段 谈 风险 和 退出 安排 每 个 阶段 都 以 书面 纪要 结束 确认 已 共识 的 内容和 仍 有 分歧 的 部分 这 样 对方 即使 对 后面 的 条款 不 同意 也 不会 推翻 前面 已经 确认 的 方向 信任 就 在 这 种 小 步 里 一 点 点 建立 起来 每 一 次 阶段 纪要 都 要 写清 下 一 次 见面 的 时间 和 要 决定 的 问题 让 双方 的 团队 都 能 提前 准备 材料 而 不是 到 会场 才 第 一 次 看到 对方 的 数据"
      ],
      "wordCount": 475,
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
          "为了 养成 早睡 习惯 我 买 了一本 高质量 睡眠 指南 结果 昨晚 看得 太 入迷 一直 读到 凌晨 两点 半 第二天 同事 问 我 这 本书 有没有 用 我 笑着 说 它 成功 地 让我 认识 到 好 的 建议 也 需要 在 正确 的 时间 阅读 这 种 自我 调侃 既 没有 抱怨 太晚 也 把 无奈 讲 得 很 生动",
          "老板 说 把 公司 当成 家 结果 我 刚 在 工位 上 打了 个盹 就 被 叫去 加班 这 句 玩笑 在 朋友 之间 听起来 是 调侃 在 正式 汇报 里 却 可能 显得 不 满 幽默 的 分寸 就 在 这里 内容 可以 尖锐 但 语气 要 让 人 听得出 是 在 开玩笑 而不是 在 指责 领导 如果 对方 的 脸色 已经 变 了 就 要 立刻 收住 转回 正题",
          "双关 的 妙 处 在 于 一 句 话 有 两 层 意思 比如 一 位 老师 在 毕业 典礼 上 说 希望 大家 以后 钱 途 无量 表面 是 祝福 实际 又 暗指 前途 和 金钱 都 重要 听众 笑过 以后 会 记住 这 句话 而 不是 觉得 被 冒犯 高级 幽默 往往 是 双关 加 自嘲 先 把 自己 放 低 再 轻轻 点 一下 现实 的 问题 机智 和 讽刺 的 边界 就 在 于 有没有 恶意 有没有 给 对方 留 台阶",
          "成语 用 在 幽默 里 也 常 有 出其不意 的 效果 一 个 同事 做 汇报 时 说 自己 的 方案 虎头蛇尾 前面 讲 得 慷慨 激昂 后面 却 没有 具体 数字 大家 笑过 以后 也 真的 记住 了 要 补 上 数据 这 是 名副其实 的 提醒 而 不是 画蛇添足 地 再 加 一 堆 笑话 如果 每 个 段落 都 要 抖 一 个 包袱 听众 反而 会 疲惫 幽默 也 就 失去了 原来 的 力道",
          "最后 一笑置之 也 是 一种 能力 遇到 尴尬 的 场面 不要 长久 沉默 也 不要 急着 解释 一 大 堆 可以 用 一 句 自嘲 把 气氛 拉 回 来 讨论 就 会 继续 进行 这 种 轻松 不是 不 认真 而是 知道 认真 的 话题 更 需要 轻松 的 入口 文化 典故 用 得 好 能 让 陌生 人 迅速 拉近 距离 用 得 错 就 会 显得 卖弄 因此 在 正式 场合 多 用 温和 的 自嘲 少 用 尖锐 的 讽刺 往往 是 更 稳妥 的 选择 如果 在 重要 会议 上 想 用 一 句 文化 典故 开场 最 好 先 判断 听众 是否 熟悉 这 个 出处 不 熟悉 时 可以 先 用 一 句 话 解释 背景 再 抖 包袱 这样 幽默 就 是 帮助 理解 的 桥 而 不是 只 给 熟悉 的 人 看 的 门票 自嘲 用 得 准 还能 降低 防御 让 后面 的 严肃 内容 更 容易 被 听进去"
      ],
      "wordCount": 456,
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
          "各位 来宾 在 正式 展示 数据 之前 我 想 先 分享 一个 普通 用户 的 真实 清晨 因为 一切 宏大 战略 最终 都 落脚 在 具体 的 生活 里 这 位 用户 每天 五点 起床 给 母亲 准备 早餐 再 坐 一 小时 地铁 去 上班 他 的 手机 里 装着 我们 的 产品 却 从来 没有 看过 说明书",
          "这个 故事 没有 任何 戏剧性 却 让 在场 的 人 都 安静 下来 主持人 接着 用 排比 把 三 年 来 的 变化 一 个 个 摆 出来 我们 从 修 一个 功能 开始 到 帮助 一万 个 家庭 再 到 让 城市 的 老人 也 能 独立 使用 每 一 句 都 短 每 一 句 都 有 具体 的 人 和 数字 听众 很快 就 记住了 节奏",
          "好的 演讲 不是 把 数据 念 一 遍 而是 先 让 人 看见 痛点 再 让 人 相信 办法 当 讲 人 的 故事 时 听众 会 自动 把 自己 放 到 那个 清晨 里 当 你 再 展示 增长 曲线 时 他们 就 不 再 只看 数字 而是 想起 背后 的 人 这 种 叙事 的 力量 比 任何 形容词 都 强 也 比 单纯 的 愿景 更 容易 被 记住 和 转述",
          "节奏 的 控制 还 需要 留 白 讲 到 关键 处 可以 停 顿 两 秒 让 听众 自己 消化 也 可以 用 一个 反问 把 大家 从 数据 里 拉 回 现实 我们 到底 是 在 做 表格 还是 在 改变 一个 普通人 的 清晨 这 个 问题 不 需要 立刻 回答 它 会 在 后面 的 产品 演示 里 得到 具体 答案 凝聚 听众 注意力 的 往往 不是 声 量 而 是 这 种 张弛",
          "收尾 时 演讲 者 没有 重复 全部 数据 而是 回到 开头 的 清晨 十年 前 我们 曾 被 认为 不可能 做到 今天 我们 站 在 新 的 起点 上 接下来 让 我们 共同 书写 下 一个 篇章 使 命感 就 藏 在 这 种 前后 呼应 里 落脚 也 变得 很 自然 听众 离席 时 记住 的 不是 一 张 表格 而是 一个 人 一 个 清晨 和 一个 值得 继续 努力 的 理由 这 种 收尾 之所以 有 力 是 因为 它 不言而喻 地 把 数据 故事 和 使命 连 在 一起 听众 不必 再 被 提醒 这 场 演讲 的 意义 他 们 自己 已 经 从 那个 清晨 里 得出 了 答案 优秀 的 结尾 就 是 让 答案 在 人 心里 自己 长 出来 而不是 由 讲 者 贴 上 标签 随后 全场 的 掌声 响起 许多 人 留 下 来 跟 演讲 者 交流 那 个 清晨 里 的 用户 现 在 是否 还 在 用 这 个 产品 这 种 追问 正是 故事 成功 的 证明"
      ],
      "wordCount": 451,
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
          "委员 会 重申 所有 涉及 人体 受试者 的 研究 必须 通过 独立 伦理 审批 确保 风险 可控 数据 透明 且 尊重 受试者 随时 退出 的 权利 这 一 条 不是 流程 形式 而是 底线 任何 研究 哪怕 预期 收益 再 大 也 不能 绕过 受试者 的 知情同意 更 不能 在 对方 不 知情 的 情况 下 收集 生物 样本 和 健康 数据",
          "基因编辑 技术 为 遗传病 治疗 带来 了 曙光 但 对其 边界 的 监管 必须 走在 商业化 应用 之前 科学家 提醒说 修改 体细胞 和 修改 生殖细胞 是 完全 不同 的 伦理 问题 前者 只 影响 本人 后者 可能 影响 后代 而且 改变 会 被 传递 下去 因此 国际 社会 对 生殖 系 编辑 保持 极为 谨慎 的 态度",
          "临床试验 的 设计 也 要 体现 审慎 原则 试验 对象 的 纳入 标准 风险 披露 的 语言 和 不良 事件 的 处理 都 要 提前 写清 受试者 要 知道 自己 可能 获益 也 可能 白白 参加 随时 可以 退出 而 不 影响 后续 治疗 尊严 在 这里 不 是 抽象 词 而 是 体现在 每 一 份 文件 的 字体 大小 解释 时间 和 签字 流程 里 如果 文件 写得 太 专业 太 难懂 知情 同意 就 会 变成 形式",
          "人工智能 辅助 诊断 的 监管 也 在 加快 医院 要求 系统 给出 依据 而 不是 只给 一个 结论 医生 要 能 复核 模型 的 判断 病人 要 能 知道 数据 被 用到哪里 当 系统 对 不同 性别 年龄 的 人 给出 明显 不同 的 准确率 时 机构 必须 暂停 使用 并 重新 培训 滥用 技术 的 风险 就 藏在 这 些 细节 里 监管 走 在前面 才能 防止 好技术 变 成 伤害 工具",
          "展望 未来 生命伦理 的 核心 不 是 拒绝 新 技术 而是 给技术 定 界限 哪些 研究 可以 做 哪些 必须 等 哪些 永远 不能 碰 都 要 在 商业 利益 之外 回答 问责 机制 也 要 跟 上 谁 批准 谁 执行 谁 负责 公开 记录 谁 承担 后果 都要 清晰 当 创新 和 尊严 同时 被 保护 时 医学 的 进步 才 真正 值得 社会 信任 在 具体 审查 中 伦理 委员会 还要 定期 公开 汇总 数据 比如 多少 项 研究 被 退回 修改 多少 项 因 风险 太高 被 暂停 以及 受试者 退出 的 比例 这 些 数字 能 让 社会 看到 监管 不是 一 句 空话 而是 真的 在 改变 研究 的 做法 当 机构 愿意 公开 不 完美 的 结果 时 公众 的 信任 才 会 慢慢 回来 公开 数据 还 要 接受 外部 抽查 任何 人 都 可以 对 样本 和 结论 提问 机构 必须 在 规定 时间 内 回应 并 说明 是否 需要 调整 原来 的 结论 并 把 复核 的 结果 同步 公布 给 所有 参与 的 医院 和 研究 团队"
      ],
      "wordCount": 450,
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
          "公平 并 不 意味着 机械地 平均 分配 而是 承认 个体 起点 的 差异 并 通过 制度 设计 保障 每 个人 拥有 体面 发展 的 机会 一个 贫困 家庭 的 孩子 和 资源 丰富 的 孩子 站在 同 一 条 起跑线 上 表面 公平 实际 却 可能 让 前者 从 第 一 天 就 输 在 路上 制度 的 作用 正 是 在 这里 把 差距 缩小 到 可以 靠 努力 追赶 的 范围",
          "电车难题 之所以 令人 深思 正 因为 它 迫使 我们 在 减少 总体 伤害 与 不 主动 伤害 无辜者 之间 做出 抉择 功利主义 会 问 哪 个 结果 让 总 伤害 最小 义务论 则 会 问 哪 个 动作 是 否 侵犯 了 别人 的 权利 两 种 理论 都 有 道理 也 都 有 盲区 现实 决策 往往 需要 在 两者 之间 找 一个 可以 解释 的 边界",
          "这 种 两难 还 出现 在 医疗 资源 分配 里 一 台 呼吸机 只能 救 一 个 人 医生 要 根据 生存 概率 和 紧急 程度 做 选择 如果 只算 功利 会 优先 救 年轻 的 如果 只讲 义务 又 会 觉得 每 个 人 都 不能 放弃 制度 设计 能 做 的 是 提前 公开 标准 让 选择 不 靠 个人 偏好 也 让 家属 知道 规则 从 哪里 来 正当性 来自 透明 而 不是 来自 结果 一定 让 每 个人 满意",
          "手段 和 目的 的 关系 也 是 实践 哲学 里 最 难 的 问题 为了 救 五 个人 而 主动 推 一个 无辜者 可能 在 数字 上 更 有 效 却 在 道义 上 站不住脚 普通 人 会 本能 地 觉得 不能 把 人 当 工具 可是 在 灾难 现场 的 指挥员 又 必须 做 快速 的 取舍 抽象 思辨 的 价值 就 在 于 提前 把 这 些 直觉 写 清 楚 让 我们 知道 自己 坚守 的 底线 到底 是 什么",
          "最后 没有 一 个 理论 能 独自 回答 所有 普遍 问题 好的 决策 框架 应该 允许 我们 先 承认 两难 的 存在 再 用 数据 规则 和 底线 一步步 缩小 选择 范围 当 我们 能 说清 为什么 选 这 条 路 也 能 说清 哪 些 路 绝 对 不 选 时 抽象 的 哲学 就 落到了 具体 的 正当性 上 这 正是 实践 哲学 对 日常 决策 最 具体 的 帮助 在 课堂 讨论 中 老师 常常 会 让 学生 先 写 出 自己 的 第一 直觉 再 用 功利 和 义务 两 把 尺 子 分别 量 一 遍 最后 写 出 选择 的 理由 和 代价 这 个 过程 虽然 缓慢 却 能 让 学生 发现 自己 原来 的 判断 里 藏着 哪些 默认 前提 理解 了 前提 争论 才 不会 只 停留 在 谁 更 有 爱心 这 类 无法 比较 的 层面"
      ],
      "wordCount": 454,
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
          "现代 汉语 书面语 之所以 富有 张力 正 源于 白话 的 流畅 与 文言 的 精炼 相互 交融 诸如 言简意赅 任重道远 等 成语 皆 是 古今 对话 的 结晶 它们 在 日常 写作 里 不 显得 古旧 反而 能 把 长 句 压 缩 成 四 个 字 让 读者 一眼 看到 重点 这 正是 文言 词汇 至今 仍 有 生命力 的 原因",
          "语言学家 指出 方言 不仅 是 交流 工具 更 是 承载 地方 戏曲 民俗 与 集体 记忆 的 活化石 一个 地方 的 乡音 里 藏着 菜名 药名 和 老 故事 如果 年轻人 都 只 说 普通话 很 快 就 会 听不懂 祖父母 讲 的 笑话 也 很难 进入 本地 的 戏曲 和 歌谣 因此 方言 保护 不是 怀旧 而是 保存 一 种 理解 世界 的 方式",
          "语码转换 在 日常 生活 中 非常 常见 一个 人 在 家里 说 方言 在 学校 说 普通话 在 工作 汇报 时 又 切到 更 正式 的 书面 表达 这 不是 不 稳定 而是 语言 能力 的 体现 不同 的 场景 需要 不同 的 凝练 程度 老人 听 方言 会 更 亲切 客户 听 普通话 会 更 清楚 正式 文件 用 文言 词 会 更 庄重 把 三 种 方式 都 练 熟 才能 真正 自由",
          "传承 的 难 处 在 于 环境 变 了 以前 孩子 在 街头 自然 就 会 学会 方言 现在 学校 和 媒体 都 用 普通话 孩子 即使 听得懂 也 不敢 开口 语码转换 就 需要 有意识 的 练习 比如 在 家里 固定 用 方言 聊天 一 段时间 出门旅行 时 主动 问 本地人 的 说法 把 乡音 记录 下来 做 成 小小 的 词表 这 些 动作 看似 慢 却 能 让 语言 在 一 代 人 身上 继续 活下去",
          "当然 普通话 的 推广 和 方言 的 保护 并不 必然 冲突 前者 保证 全国 交流 的 效率 后者 保存 地方 文化 的 厚度 任重道远 的 任务 在于 让 两种 语言 都 在 合适 的 场合 发挥 作用 当 一个 人 能 用 普通话 清晰 做事 又能 用 乡音 温暖 地 跟 家人 说话 时 语言 就 不 再 是 考试 科目 而 成了 连接 过去 和 现在 的 桥 学校 教育 也 可以 在 这 方面 做 得 更 细 不 必 只 考 普通话 的 标准 答案 还可以 让 学生 录制 一 段 家乡 话 的 讲述 并 写下 其中 的 老 词 和 故事 这 样 的 作业 既 练 习 了 表达 也 保存 了 正在 消失 的 词汇 当 孩子 愿意 主动 跟 祖父母 学 一句 老 话 时 传承 就 已经 开始 了 这 种 记录 还可以 做成 小小的 音频 档案 放到 社区 图书馆 里 供 孩子们 随时 收听 让 方言 在 新 的 媒介 里 找到 继续 被 使用 的 机会 也 能 让 外地 的 孩子 在 旅行 时 更 快 融入 当地 生活"
      ],
      "wordCount": 461,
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
          "事实 核查 三 步 法 一 查 原始 出处 与 发布 时间 防 旧闻新炒 二 核 数据 口径 与 图表 坐标轴 看 数字 是否 被 放大 或 截断 三 看 是否 存在 多方 独立 信源 印证 如果 一 条 消息 只 有 一个 来源 又 没有 原图 原文 就 只能 写成 正在 核实 不能 先 当成 定论 转发 给 别人",
          "研究 发现 带有 强烈 愤怒 情绪 的 虚假信息 在 社交 网络 上 的 传播 速度 远 高于 事实 澄清 因为 愤怒 会 让 人 想 立刻 站队 而 澄清 往往 需要 时间 和 数据 标题党 正是 利用 这 种 心理 把 一 句 话 截取 出来 配上 夸张 的 图 再 让 读者 在 没有 看 全文 时 就 完成 转发",
          "断章取义 是 最 常见 的 手法 把 一 段 完整 论述 里 的 让步 部分 删掉 只 留 结论 就会 让 作者 看起来 比 原来 激进 得 多 偷换概念 则 是 把 一个 词 在 前面 说 的 意思 在 后面 悄悄 换掉 比如 先 说 补贴 是 支持 后面 又 把 补贴 说成 浪费 听的人 很容易 跟着 逻辑 走偏 而 没有 发现 关键词 已经 变了",
          "以偏概全 也 很 危险 只 调查 三 个人 就 说 全市 人 都 不 满意 只 看 一 张 图 就 说 整个 行业 都 在 下滑 一手信源 的 重要性 就 在 这里 真相 往往 不 在 最 响 的 声音 里 而 在 最 接 近 数据 和 现场 的 来源 里 交叉核验 不是 多此一举 而是 给 自己 的 判断 留 一 道 安全 门 让 错误 信息 在 进入 大脑 以前 就 被 拦住 一 次",
          "逻辑 谬误 的 辨析 本质 上 是 训练 慢 思考 的 习惯 遇到 煽动 性 标题 时 先 停 三 秒 问 自己 这 是 事实 还是 观点 数据 从 哪里 来 有没有 相反 证据 当 我们 能 把 扭曲 的 叙述 慢慢 拆开 舆论 就 很难 再 推着 我们 走 媒介 素养 的 终极 目标 不是 不 相信 任何 人 而是 知道 该 相信 到 什么 程度 也 知道 在 什么 证据 面前 应该 修正 自己 原来 的 判断 编辑部 还 建议 读者 订阅 至少 两 个 立场 不同 的 信源 并 每 周 选 一 条 自己 最容易 相信 的 消息 做 一 次 完整 核查 把 出处 数据 和 相反 证据 都 写 下来 坚持 三 个 月 以后 几乎 所有 人 都会 发现 错误 信息 的 传播 路径 并没有 想象 中 那么 难 追踪 核查 的 过程 还要 养成 保存 截图 和 链接 的 习惯 因为 原文 可能 随时 被 删除 或 修改 只有 把 证据 留 下来 才能 在 几天 后 向 朋友 解释 自己 的 判断 不是 猜测 而 是 有 出处 有 日期 有 数据 的 认真 核对"
      ],
      "wordCount": 450,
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
          "联合 宣言 与会 各方 重申 前沿 技术 治理 须 以 透明度 可 问责性 与 公平 可及 为 基石 反对 一切 形式 的 算法 歧视 与 信息 操纵 推动 构建 开放 包容 的 国际 规则 体系 这 份 宣言 并 没有 写 具体 的 技术 方案 而是 先 把 共同 原则 定 下来 为 后续 的 标准 制定 和 项目 合作 给出 方向",
          "各位 代表 尽管 各国 发展 阶段 不同 但 在 守护 人类 尊严 与 推动 可持续 发展 这一 根本 目标 上 我们 的 利益 高度 一致 发言 者 先 承认 差异 再 给出 共识 避免 一 开始 就 进入 指责 和 防守 跨学科 的 意义 正 在 这里 法律 伦理 经济 和 技术 四 个 维度 必须 同场 讨论 任何 一 个 维度 缺席 都会 让 规则 在 执行 时 出现 空白",
          "框架 的 设计 需要 有 阶段 和 检查 点 比如 第 一 年 先 公布 各国 的 治理 现状 第二 年 试点 透明度 报告 第三 年 再 评估 是否 需要 统一 标准 基石 如果 太 虚 就会 变 成 口号 如果 太 硬 又 会 让 发展 中 国家 无法 加入 包容性 的 关键 是 给 不同 阶段 的 国家 留 出 过渡 安排 同时 又 不能 让 过渡 变 成 无限期 的 豁免",
          "因噎废食 的 风险 同样 存在 如果 因为 担心 算法 风险 就 全面 禁止 数据 流动 和 模型 合作 只会 让 创新 转到 监管 更 弱 的 地方 重申 原则 并 不 等于 停止 技术 演进 而是 要 让 演进 有 方向 有 记录 有 救济 当 技术 造福 普通人 的 路径 被 写清 规则 才 能 经得起 时间 检验 方能 在 多 方 参与 下 真正 落地",
          "峰会 最后 的 联合 公报 写 道 我们 致力于 构建 开放 包容 的 国际 规则 体系 并 定期 公布 进展 约束力 来自 每 个 成员 都 能 看到 自己 的 承诺 被 如何 执行 各位 代表 在 离席 时 握手 说 话 虽然 意见 并 没有 完全 一致 但 至少 建立 了 一个 可以 继续 对话 的 框架 这 正是 跨学科 峰会 的 价值 不是 一 次 解决 所有 问题 而是 让 复杂 问题 有 一个 可以 被 多方 共同 管理 的 起点 与会 的 青年 代表 还 提出 可以 建立 一个 开放 的 案例 库 把 各国 在 数据 治理 和 算法 问责 上 的 成功 与 失败 都 公开 记录下来 供 后来 者 参考 这 种 共享 机制 能 让 规则 不是 写 在 纸上 的 条文 而 是 一 条 条 可以 检查 可以 学习 也可以 修正 的 实践 路径 下 一 届 峰会 还 将 公布 本 届 承诺 的 完成 情况 对 没有 落地 的 项目 逐 项 说明 原因 并 重新 约定 时间 让 宣言 真正 变 成 可以 检查 的 行动"
      ],
      "wordCount": 452,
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
  },
};
