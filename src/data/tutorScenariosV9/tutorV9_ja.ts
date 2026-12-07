/**
 * @file src/data/tutorScenariosV9/tutorV9_ja.ts
 * @description Expansão v9.0 de +10 cenários de conversação para o Tutor IA em Japonês.
 * @exports JA_TUTOR_SCENARIOS_V9
 */
import type { AITutorScenario } from '../../types/learning';

export const JA_TUTOR_SCENARIOS_V9: AITutorScenario[] = [
  // ==================== A1 (2) ====================
  {
    id: 'tut-ja-v9-1',
    languageCode: 'ja',
    titlePt: 'Provando Roupas e Tamanhos em Shibuya',
    titleEn: '渋谷の服屋で試着とサイズ確認',
    level: 'A1',
    personaName: 'あかり (Akari)',
    personaRole: 'Vendedora de loja de roupas em Shibuya',
    settingPt: 'Você quer experimentar uma jaqueta, perguntar se há tamanho M ou L e verificar outra cor.',
    goalsPt: [
      'Pedir para experimentar usando 「試着してもいいですか」',
      'Perguntar se há outro tamanho ou cor (Mサイズ / 黒)',
      'Dizer se ficou bom, apertado ou grande',
    ],
    openingEn: 'いらっしゃいませ！何かお探しのものはありますか。試着室は奥にございます。',
    openingPt: 'Bem-vindo(a)! Está procurando algo em especial? O provador fica lá no fundo.',
    initialSuggestions: [
      'このジャケットを試着してもいいですか。',
      'すみません、Mサイズはありますか。',
      'もう少し大きいサイズをお願いします。',
    ],
  },
  {
    id: 'tut-ja-v9-2',
    languageCode: 'ja',
    titlePt: 'Bilhetes e Atrasos na Estação de Trem',
    titleEn: '駅で切符と遅延について聞く',
    level: 'A1',
    personaName: '佐藤 (Satō)',
    personaRole: 'Funcionário da estação JR Shinjuku',
    settingPt: 'Seu trem para Yokohama está atrasado. Pergunte em qual plataforma embarcar e a que horas parte o próximo.',
    goalsPt: [
      'Perguntar qual plataforma (何番線) vai para o destino',
      'Perguntar por que o trem atrasou ou quanto tempo leva',
      'Confirmar se o bilhete atual serve para o trem expresso',
    ],
    openingEn: 'はい、何かお困りですか。ただいま中央線は少し遅れております。',
    openingPt: 'Sim, em que posso ajudar? No momento, a linha Chūō está com um pequeno atraso.',
    initialSuggestions: [
      '横浜行きの電車は何番線ですか。',
      '次の電車は何時に出ますか。',
      'この切符で急行に乗れますか。',
    ],
  },

  // ==================== A2 (2) ====================
  {
    id: 'tut-ja-v9-3',
    languageCode: 'ja',
    titlePt: 'Check-in e Troca de Quarto no Hotel',
    titleEn: 'ホテルのチェックインと部屋の変更',
    level: 'A2',
    personaName: '高橋 (Takahashi)',
    personaRole: 'Recepcionista de hotel em Quioto',
    settingPt: 'Você fez reserva para um quarto silencioso, mas o quarto fica de frente para a rua barulhenta e o ar-condicionado faz ruído.',
    goalsPt: [
      'Confirmar a reserva e pedir a chave do quarto',
      'Explicar o problema com educação usando 「〜ていただけませんか」',
      'Solicitar a troca para um quarto nos andares superiores',
    ],
    openingEn: 'いらっしゃいませ。ご予約のお名前をお伺いできますか。',
    openingPt: 'Bem-vindo(a)! Poderia me informar o nome da sua reserva?',
    initialSuggestions: [
      '予約したルカスです。チェックインをお願いします。',
      'すみません、部屋が少しうるさいので、静かな部屋に替えていただけませんか。',
      '上の階の部屋は空いていますか。',
    ],
  },
  {
    id: 'tut-ja-v9-4',
    languageCode: 'ja',
    titlePt: 'Enviando Encomenda nos Correios (郵便局)',
    titleEn: '郵便局で国際小包を送る',
    level: 'A2',
    personaName: '中村 (Nakamura)',
    personaRole: 'Atendente dos Correios do Japão',
    settingPt: 'Você quer enviar uma caixa com lembranças para o Brasil e precisa escolher entre envio aéreo (航空便) ou marítimo.',
    goalsPt: [
      'Informar o destino e o conteúdo da encomenda',
      'Perguntar o prazo de entrega e o valor do frete',
      'Escolher o tipo de envio e pedir número de rastreamento',
    ],
    openingEn: 'こんにちは。こちらの荷物をどちらまでお送りになりますか。',
    openingPt: 'Olá. Para onde gostaria de enviar esta encomenda?',
    initialSuggestions: [
      'ブラジルまで送りたいんですが、いくらかかりますか。',
      '航空便だと何日くらいで届きますか。',
      '追跡番号をもらえますか。',
    ],
  },

  // ==================== B1 (2) ====================
  {
    id: 'tut-ja-v9-5',
    languageCode: 'ja',
    titlePt: 'Entrevista de Emprego em Empresa de Tecnologia',
    titleEn: 'IT企業の中途採用面接',
    level: 'B1',
    personaName: '鈴木部長 (Diretor Suzuki)',
    personaRole: 'Gerente de Engenharia em Tóquio',
    settingPt: 'Você está em uma entrevista em japonês para uma vaga de desenvolvedor/analista. Destaque seus pontos fortes e um projeto anterior.',
    goalsPt: [
      'Apresentar sua experiência usando linguagem polida (丁寧語/謙譲語)',
      'Descrever um projeto desafiador e os resultados alcançados',
      'Fazer uma pergunta pertinente sobre a equipe ou cultura da empresa',
    ],
    openingEn: '本日はお忙しい中ありがとうございます。まず、これまでのご経験と強みについて教えていただけますか。',
    openingPt: 'Obrigado por vir hoje apesar da agenda cheia. Primeiro, poderia falar sobre sua experiência e pontos fortes?',
    initialSuggestions: [
      '前職では三年間、ウェブアプリの開発を担当しておりました。',
      '私の強みは、チームと協力して問題を解決できる点です。',
      '御社の開発チームの働き方について教えていただけますか。',
    ],
  },
  {
    id: 'tut-ja-v9-6',
    languageCode: 'ja',
    titlePt: 'Troca e Garantia de Produto com Defeito',
    titleEn: '不良品の返品・交換と保証対応',
    level: 'B1',
    personaName: '田中 (Tanaka)',
    personaRole: 'Atendente do SAC de loja de eletrônicos',
    settingPt: 'Um fone de ouvido comprado há duas semanas parou de carregar. Você tem a nota fiscal (レシート) e a garantia.',
    goalsPt: [
      'Explicar exatamente quando e como o defeito apareceu',
      'Apresentar o comprovante e invocar a garantia',
      'Negociar entre troca imediata ou reembolso',
    ],
    openingEn: 'お電話ありがとうございます。カスタマーサポートの田中です。本日はどのようなご用件でしょうか。',
    openingPt: 'Obrigado por ligar. Aqui é Tanaka do suporte ao cliente. Em que posso ajudar hoje?',
    initialSuggestions: [
      '二週間前に買ったイヤホンが充電できなくなってしまいました。',
      'レシートと保証書は手元にございます。',
      'できれば新しいものと交換していただけますか。',
    ],
  },

  // ==================== B2 (2) ====================
  {
    id: 'tut-ja-v9-7',
    languageCode: 'ja',
    titlePt: '昇給交渉と評価面談',
    titleEn: '昇給交渉と評価面談',
    level: 'B2',
    personaName: '山本 (Yamamoto)',
    personaRole: '外資系企業の人事部長',
    settingPt: '年次評価面談で、今期の目標を大きく上回る成果を示し、昇給とハイブリッド勤務の継続を交渉します。',
    goalsPt: [
      '謙虚さを保ちつつ具体的な成果データを提示する',
      '譲歩表現（〜とはいえ / 〜を踏まえて）を使う',
      '給与と福利厚生のバランスの取れた条件を提案する',
    ],
    openingEn: '今年度の評価面談を始めましょう。今期は大きなプロジェクトを成功させましたね。今後について希望はありますか。',
    openingPt: '今年度の評価面談を始めましょう。今期は大きなプロジェクトを成功させましたね。今後について希望はありますか。',
    initialSuggestions: [
      '今年度の目標をすべて達成した点を踏まえ、給与の見直しをご相談したいです。',
      '会社の予算状況も承知しておりますが、市場水準との差を考慮していただけると幸いです。',
      '週二日の在宅勤務を継続できれば、さらに生産性を高められると考えています。',
    ],
  },
  {
    id: 'tut-ja-v9-8',
    languageCode: 'ja',
    titlePt: 'システム障害に関する謝罪と再発防止策',
    titleEn: 'システム障害に関する謝罪と再発防止策',
    level: 'B2',
    personaName: '小林 (Kobayashi)',
    personaRole: '不満を抱える法人顧客',
    settingPt: 'サーバー障害により顧客のサービスが4時間停止しました。適切な敬語で責任を認め、再発防止策を説明してください。',
    goalsPt: [
      '「深くお詫び申し上げます」を用いて正式に謝罪する',
      '根本原因を客観的かつ透明性をもって説明する',
      '具体的な再発防止策を明確に示す',
    ],
    openingEn: '今回の障害で当社の業務が四時間も止まりました。一体何が起きたのか、納得できる説明をお願いします。',
    openingPt: '今回の障害で当社の業務が四時間も止まりました。一体何が起きたのか、納得できる説明をお願いします。',
    initialSuggestions: [
      'この度は多大なるご迷惑をおかけし、誠に申し訳ございません。深くお詫び申し上げます。',
      '原因はデータベース更新時の設定ミスによるもので、現在は完全に復旧しております。',
      '再発防止策として、二重チェック体制と自動監視を直ちに導入いたします。',
    ],
  },

  // ==================== C1 (2) ====================
  {
    id: 'tut-ja-v9-9',
    languageCode: 'ja',
    titlePt: '業務委託契約の条項交渉と損害賠償',
    titleEn: '業務委託契約の条項交渉と損害賠償',
    level: 'C1',
    personaName: '森弁護士 (Mori)',
    personaRole: '取引先企業の法務顧問',
    settingPt: 'B2B契約の交渉において、無制限の損害賠償責任と解除条件が自社に不利なため、代替案を提示して合意を目指します。',
    goalsPt: [
      '正確な法務語彙（免責・上限・解除）を用いて条項に異議を唱える',
      '外交的な緩和表現（〜という見解もございますが）を使う',
      '双方にとって均衡の取れた代替文言を提案する',
    ],
    openingEn: '契約書案をご確認いただきありがとうございます。特に第七条の損害賠償について、御社のご懸念をお聞かせください。',
    openingPt: '契約書案をご確認いただきありがとうございます。特に第七条の損害賠償について、御社のご懸念をお聞かせください。',
    initialSuggestions: [
      '第七条の無制限の賠償責任につきましては、契約金額を上限とさせていただきたいと存じます。',
      '不可抗力による遅延については免責条項を明記すべきではないでしょうか。',
      '双方のリスクを均衡させる観点から、代替案をご提示いたしました。',
    ],
  },
  {
    id: 'tut-ja-v9-10',
    languageCode: 'ja',
    titlePt: 'C1シンポジウム：医療AIと生命倫理の規制',
    titleEn: 'C1シンポジウム：医療AIと生命倫理の規制',
    level: 'C1',
    personaName: '藤田教授 (Fujita)',
    personaRole: '東京の学術カンファレンス司会者',
    settingPt: '病院における診断AIの導入に関するシンポジウムで登壇し、技術革新・インフォームドコンセント・医療責任の均衡を論じます。',
    goalsPt: [
      '学術的レジスターと明快な修辞で論点を構成する',
      'アルゴリズムの不透明性（ブラックボックス問題）への反論に答える',
      '倫理と臨床実践を統合した印象的な結論で締めくくる',
    ],
    openingEn: '診断AIの精度は人間の医師を上回る場面もありますが、誤診時の責任所在と患者の同意をどう担保すべきでしょうか。',
    openingPt: '診断AIの精度は人間の医師を上回る場面もありますが、誤診時の責任所在と患者の同意をどう担保すべきでしょうか。',
    initialSuggestions: [
      '技術的進歩がどれほど目覚ましくとも、最終的な判断責任は医師と医療機関が負うべきです。',
      'いわゆるブラックボックス問題に対しては、説明可能性の基準を法制化することが不可欠だと考えます。',
      '革新と倫理は対立するものではなく、透明性という土台の上で初めて両立し得るのです。',
    ],
  },
];
