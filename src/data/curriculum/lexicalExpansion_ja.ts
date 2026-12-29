/**
 * @file src/data/curriculum/lexicalExpansion_ja.ts
 * @description Expansão lexical autêntica B1–C1 para o curso flagship de Japonês (CUR-NEW-07 / Ciclo 12).
 * @exports JA_LEXICAL_EXPANSION
 */
import type { LexicalExpansionEntry } from './lexicalExpansion_en';

export const JA_LEXICAL_EXPANSION: LexicalExpansionEntry[] = [
  // B1
  { level: 'B1', word: '確認する', ipa: '/kakunin suru/', translation: 'confirmar / verificar', exampleTarget: '出発する前にスケジュールを確認する。', examplePt: 'Confirmo o cronograma antes de partir.', category: 'verb' },
  { level: 'B1', word: '締切', ipa: '/shimekiri/', translation: 'prazo final', exampleTarget: '今週の金曜日が提出の締切です。', examplePt: 'Esta sexta-feira é o prazo final de entrega.', category: 'work' },
  { level: 'B1', word: '信頼できる', ipa: '/shinrai dekiru/', translation: 'confiável', exampleTarget: '彼はとても信頼できる同僚です。', examplePt: 'Ele é um colega muito confiável.', category: 'adjective' },
  { level: 'B1', word: '通勤', ipa: '/tsuukin/', translation: 'deslocamento ao trabalho', exampleTarget: '毎日の通勤は電車で三十分かかります。', examplePt: 'O trajeto diário leva trinta minutos de trem.', category: 'daily' },
  { level: 'B1', word: '手頃', ipa: '/tegoro/', translation: 'acessível (preço)', exampleTarget: 'この店は手頃な価格で美味しい。', examplePt: 'Este restaurante tem preço acessível e é delicioso.', category: 'adjective' },
  // B2
  { level: 'B2', word: '検証する', ipa: '/kenshou suru/', translation: 'validar / verificar empiricamente', exampleTarget: '実験データを丁寧に検証する必要がある。', examplePt: 'É necessário validar os dados do experimento com cuidado.', category: 'academic' },
  { level: 'B2', word: '軽減する', ipa: '/keigen suru/', translation: 'atenuar / mitigar', exampleTarget: '新しい手順で作業の負担を軽減する。', examplePt: 'O novo procedimento mitiga a carga de trabalho.', category: 'verb' },
  { level: 'B2', word: '説明責任', ipa: '/setsumei sekinin/', translation: 'prestação de contas / accountability', exampleTarget: '企業には透明性と説明責任が求められる。', examplePt: 'Exige-se transparência e prestação de contas das empresas.', category: 'business' },
  { level: 'B2', word: '整合性', ipa: '/seigousei/', translation: 'consistência / coerência', exampleTarget: '資料全体の整合性をもう一度確認した。', examplePt: 'Revisei novamente a consistência de todo o material.', category: 'business' },
  { level: 'B2', word: '効率化する', ipa: '/kouritsuka suru/', translation: 'otimizar / agilizar', exampleTarget: '自動化によって業務を効率化する。', examplePt: 'Otimizamos a operação por meio da automação.', category: 'verb' },
  // C1
  { level: 'C1', word: '裏付ける', ipa: '/urazukeru/', translation: 'corroborar / fundamentar', exampleTarget: '複数の調査がこの仮説を裏付ける。', examplePt: 'Várias pesquisas corroboram essa hipótese.', category: 'academic' },
  { level: 'C1', word: '先例', ipa: '/senrei/', translation: 'precedente', exampleTarget: 'この判断は今後の重要な先例になる。', examplePt: 'Esta decisão se tornará um precedente importante.', category: 'legal' },
  { level: 'C1', word: '両立する', ipa: '/ryouritsu suru/', translation: 'conciliar / equilibrar ambos', exampleTarget: '成長と持続可能性を両立する政策が必要だ。', examplePt: 'É necessária uma política que concilie crescimento e sustentabilidade.', category: 'verb' },
  { level: 'C1', word: '精査', ipa: '/seisa/', translation: 'escrutínio detalhado', exampleTarget: '契約条項を専門家が厳密に精査した。', examplePt: 'Especialistas submeteram as cláusulas contratuais a escrutínio rigoroso.', category: 'legal' },
  { level: 'C1', word: '枠組み', ipa: '/wakugumi/', translation: 'estrutura / paradigma', exampleTarget: '新しい評価の枠組みを設計している。', examplePt: 'Estamos desenhando uma nova estrutura de avaliação.', category: 'academic' },
  // B2/C1 Wave 2 (v26.3.0)
  { level: 'B2', word: '妥当性', ipa: '/datousei/', translation: 'validade / razoabilidade', exampleTarget: '提案の妥当性を財務データで検証した。', examplePt: 'Validamos a razoabilidade da proposta com dados financeiros.', category: 'business' },
  { level: 'B2', word: '実現可能性', ipa: '/jitsugen kanousei/', translation: 'viabilidade', exampleTarget: '着手前に計画の実現可能性を調査する。', examplePt: 'Investigamos a viabilidade do plano antes de começar.', category: 'business' },
  { level: 'B2', word: '制約', ipa: '/seiyaku/', translation: 'restrição / limitação', exampleTarget: '予算の制約の中で優先順位を決める。', examplePt: 'Definimos prioridades dentro das restrições orçamentárias.', category: 'business' },
  { level: 'B2', word: '回復力', ipa: '/kaifukuryoku/', translation: 'resiliência', exampleTarget: '多様な供給網は企業の回復力を高める。', examplePt: 'Cadeias diversificadas aumentam a resiliência da empresa.', category: 'business' },
  { level: 'B2', word: '合意形成', ipa: '/goui keisei/', translation: 'formação de consenso', exampleTarget: '関係者との丁寧な合意形成が不可欠だ。', examplePt: 'A formação cuidadosa de consenso com as partes é indispensável.', category: 'academic' },
  { level: 'B2', word: '実証的', ipa: '/jisshouteki/', translation: 'empírico', exampleTarget: '実証的な根拠に基づいて結論を述べる。', examplePt: 'Apresentamos a conclusão com base em evidências empíricas.', category: 'academic' },
  { level: 'B2', word: '配分する', ipa: '/haibun suru/', translation: 'alocar / distribuir', exampleTarget: '学習時間を弱点の復習に配分する。', examplePt: 'Alocamos tempo de estudo para revisar pontos fracos.', category: 'verb' },
  { level: 'C1', word: '立証する', ipa: '/risshou suru/', translation: 'comprovar / substanciar', exampleTarget: '長期調査が仮説の正しさを立証する。', examplePt: 'Pesquisas de longo prazo comprovam a validade da hipótese.', category: 'academic' },
  { level: 'C1', word: '対比', ipa: '/taihi/', translation: 'contraste / justaposição', exampleTarget: '伝統建築と現代ビルの対比が印象的だ。', examplePt: 'O contraste entre arquitetura tradicional e prédios modernos é marcante.', category: 'culture' },
  { level: 'C1', word: '希薄', ipa: '/kihaku/', translation: 'tênue / escasso', exampleTarget: '二つの指標の関連性は極めて希薄だ。', examplePt: 'A relação entre os dois indicadores é extremamente tênue.', category: 'adjective' },
  { level: 'C1', word: '曖昧さ', ipa: '/aimaisa/', translation: 'ambiguidade', exampleTarget: '規約の表現から曖昧さを取り除いた。', examplePt: 'Removemos ambiguidades da redação do regulamento.', category: 'legal' },
  { level: 'C1', word: '是正する', ipa: '/zesei suru/', translation: 'corrigir / remediar', exampleTarget: '地域間の格差を段階的に是正する。', examplePt: 'Corrigimos gradualmente as disparidades regionais.', category: 'verb' },
  { level: 'C1', word: '規定する', ipa: '/kitei suru/', translation: 'estipular', exampleTarget: '契約はデータの保存期間を厳格に規定する。', examplePt: 'O contrato estipula rigorosamente o prazo de retenção de dados.', category: 'legal' },
  { level: 'C1', word: '推進力', ipa: '/suishinryoku/', translation: 'impulso / força motriz', exampleTarget: '市民の参加が改革の大きな推進力になった。', examplePt: 'A participação cidadã tornou-se grande força motriz da reforma.', category: 'academic' },
  { level: 'C1', word: '普及させる', ipa: '/fukyuu saseru/', translation: 'disseminar / difundir', exampleTarget: '信頼できる知識を広く普及させる。', examplePt: 'Difundimos amplamente conhecimento confiável.', category: 'verb' },
];
