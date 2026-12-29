/**
 * @file src/data/curriculum/lexicalExpansion_en.ts
 * @description Expansão lexical autêntica B1–C1 para o curso flagship de Inglês (CUR-NEW-07 / Ciclo 12).
 * @exports LexicalExpansionEntry, EN_LEXICAL_EXPANSION
 */
import type { CEFRLevel } from '../../types/learning';

export interface LexicalExpansionEntry {
  level: Extract<CEFRLevel, 'B1' | 'B2' | 'C1'>;
  word: string;
  ipa: string;
  translation: string;
  exampleTarget: string;
  examplePt: string;
  category: string;
}

export const EN_LEXICAL_EXPANSION: LexicalExpansionEntry[] = [
  // B1 — Phrasal verbs & everyday autonomy
  { level: 'B1', word: 'carry out', ipa: '/ˈkæri aʊt/', translation: 'realizar / executar', exampleTarget: 'The team will carry out the survey next Monday.', examplePt: 'A equipe realizará a pesquisa na próxima segunda.', category: 'verb' },
  { level: 'B1', word: 'come across', ipa: '/kʌm əˈkrɒs/', translation: 'encontrar por acaso', exampleTarget: 'I came across an interesting article about renewable energy.', examplePt: 'Encontrei por acaso um artigo interessante sobre energia renovável.', category: 'verb' },
  { level: 'B1', word: 'settle down', ipa: '/ˈsɛtəl daʊn/', translation: 'estabelecer-se', exampleTarget: 'They decided to settle down near the coast.', examplePt: 'Eles decidiram se estabelecer perto do litoral.', category: 'verb' },
  { level: 'B1', word: 'take into account', ipa: '/teɪk ˈɪntu əˈkaʊnt/', translation: 'levar em consideração', exampleTarget: 'Please take into account the travel time before booking.', examplePt: 'Leve em consideração o tempo de viagem antes de reservar.', category: 'expression' },
  { level: 'B1', word: 'reliable', ipa: '/rɪˈlaɪəbəl/', translation: 'confiável', exampleTarget: 'We need a reliable supplier for our regional office.', examplePt: 'Precisamos de um fornecedor confiável para o escritório regional.', category: 'adjective' },
  { level: 'B1', word: 'deadline', ipa: '/ˈdɛdlaɪn/', translation: 'prazo final', exampleTarget: 'Everyone worked hard to meet the Friday deadline.', examplePt: 'Todos se esforçaram para cumprir o prazo de sexta-feira.', category: 'work' },
  { level: 'B1', word: 'feedback', ipa: '/ˈfiːdbæk/', translation: 'retorno / avaliação', exampleTarget: 'Your constructive feedback helped improve the presentation.', examplePt: 'Seu retorno construtivo ajudou a melhorar a apresentação.', category: 'work' },
  { level: 'B1', word: 'commute', ipa: '/kəˈmjuːt/', translation: 'trajeto diário', exampleTarget: 'Her morning commute takes forty minutes by train.', examplePt: 'O trajeto matinal dela leva quarenta minutos de trem.', category: 'daily' },
  { level: 'B1', word: 'affordable', ipa: '/əˈfɔːrdəbəl/', translation: 'acessível (preço)', exampleTarget: 'The city offers affordable public transportation for students.', examplePt: 'A cidade oferece transporte público acessível para estudantes.', category: 'adjective' },
  { level: 'B1', word: 'turn down', ipa: '/tɜːrn daʊn/', translation: 'recusar', exampleTarget: 'He had to turn down the invitation due to a schedule conflict.', examplePt: 'Ele precisou recusar o convite por conflito de agenda.', category: 'verb' },
  // B2 — Analytical, professional & argumentative
  { level: 'B2', word: 'benchmark', ipa: '/ˈbɛntʃmɑːrk/', translation: 'referência / parâmetro', exampleTarget: 'This report serves as a benchmark for industry transparency.', examplePt: 'Este relatório serve como parâmetro de transparência no setor.', category: 'business' },
  { level: 'B2', word: 'mitigate', ipa: '/ˈmɪtɪɡeɪt/', translation: 'mitigar / atenuar', exampleTarget: 'Strict protocols help mitigate operational risks early.', examplePt: 'Protocolos rígidos ajudam a mitigar riscos operacionais cedo.', category: 'verb' },
  { level: 'B2', word: 'accountability', ipa: '/əˌkaʊntəˈbɪləti/', translation: 'responsabilização / prestação de contas', exampleTarget: 'Clear ownership strengthens accountability across distributed teams.', examplePt: 'Responsabilidade clara fortalece a prestação de contas em equipes distribuídas.', category: 'business' },
  { level: 'B2', word: 'leverage', ipa: '/ˈlɛvərɪdʒ/', translation: 'alavancar / aproveitar', exampleTarget: 'Smaller firms can leverage automation to stay competitive.', examplePt: 'Empresas menores podem alavancar automação para seguir competitivas.', category: 'verb' },
  { level: 'B2', word: 'trade-off', ipa: '/ˈtreɪd ɒf/', translation: 'concessão / troca estratégica', exampleTarget: 'Every product decision involves a trade-off between speed and scope.', examplePt: 'Toda decisão de produto envolve uma troca estratégica entre velocidade e escopo.', category: 'business' },
  { level: 'B2', word: 'compelling', ipa: '/kəmˈpɛlɪŋ/', translation: 'convincente / marcante', exampleTarget: 'She presented a compelling argument backed by longitudinal data.', examplePt: 'Ela apresentou um argumento convincente apoiado por dados longitudinais.', category: 'adjective' },
  { level: 'B2', word: 'discrepancy', ipa: '/dɪˈskrɛpənsi/', translation: 'divergência / discrepância', exampleTarget: 'Auditors flagged a minor discrepancy in the quarterly ledger.', examplePt: 'Auditores apontaram uma pequena discrepância no balancete trimestral.', category: 'finance' },
  { level: 'B2', word: 'pivotal', ipa: '/ˈpɪvətəl/', translation: 'crucial / decisivo', exampleTarget: 'Community trust played a pivotal role in the policy rollout.', examplePt: 'A confiança comunitária teve papel decisivo na implantação da política.', category: 'adjective' },
  { level: 'B2', word: 'streamline', ipa: '/ˈstriːmlaɪn/', translation: 'racionalizar / simplificar', exampleTarget: 'Digitizing invoices helped streamline the approval workflow.', examplePt: 'Digitalizar faturas ajudou a simplificar o fluxo de aprovação.', category: 'verb' },
  { level: 'B2', word: 'undermine', ipa: '/ˌʌndərˈmaɪn/', translation: 'minar / enfraquecer', exampleTarget: 'Inconsistent messaging can quickly undermine customer confidence.', examplePt: 'Comunicação inconsistente pode rapidamente minar a confiança do cliente.', category: 'verb' },
  // C1 — Academic, executive & rhetorical nuance
  { level: 'C1', word: 'corroborate', ipa: '/kəˈrɒbəreɪt/', translation: 'corroborar / confirmar', exampleTarget: 'Independent studies corroborate the initial clinical observations.', examplePt: 'Estudos independentes corroboram as observações clínicas iniciais.', category: 'academic' },
  { level: 'C1', word: 'nuanced', ipa: '/ˈnjuːɑːnst/', translation: 'cheio de nuances / sutil', exampleTarget: 'The editorial offered a nuanced perspective on urban density.', examplePt: 'O editorial ofereceu uma perspectiva sutil sobre densidade urbana.', category: 'adjective' },
  { level: 'C1', word: 'precedent', ipa: '/ˈprɛsɪdənt/', translation: 'precedente', exampleTarget: 'That ruling established an enduring precedent in digital privacy.', examplePt: 'Aquela decisão estabeleceu um precedente duradouro em privacidade digital.', category: 'legal' },
  { level: 'C1', word: 'ubiquitous', ipa: '/juːˈbɪkwɪtəs/', translation: 'onipresente', exampleTarget: 'Cloud computing has become ubiquitous across modern institutions.', examplePt: 'A computação em nuvem tornou-se onipresente nas instituições modernas.', category: 'adjective' },
  { level: 'C1', word: 'reconcile', ipa: '/ˈrɛkənsaɪl/', translation: 'conciliar / harmonizar', exampleTarget: 'Policymakers struggle to reconcile rapid growth with sustainability.', examplePt: 'Formuladores de políticas lutam para conciliar crescimento rápido e sustentabilidade.', category: 'verb' },
  { level: 'C1', word: 'pragmatic', ipa: '/præɡˈmætɪk/', translation: 'pragmático', exampleTarget: 'The committee favored a pragmatic compromise over ideological purity.', examplePt: 'O comitê preferiu um compromisso pragmático ao rigor ideológico.', category: 'adjective' },
  { level: 'C1', word: 'scrutiny', ipa: '/ˈskruːtɪni/', translation: 'escrutínio rigoroso', exampleTarget: 'High-stakes algorithms face intense regulatory scrutiny worldwide.', examplePt: 'Algoritmos críticos enfrentam intenso escrutínio regulatório no mundo.', category: 'academic' },
  { level: 'C1', word: 'salient', ipa: '/ˈseɪliənt/', translation: 'proeminente / essencial', exampleTarget: 'She summarized the salient points before opening the floor.', examplePt: 'Ela resumiu os pontos essenciais antes de abrir o debate.', category: 'adjective' },
  { level: 'C1', word: 'alleviate', ipa: '/əˈliːvieɪt/', translation: 'aliviar / amenizar', exampleTarget: 'Targeted subsidies may alleviate short-term energy pressures.', examplePt: 'Subsídios direcionados podem aliviar pressões energéticas de curto prazo.', category: 'verb' },
  { level: 'C1', word: 'paradigm', ipa: '/ˈpærədaɪm/', translation: 'paradigma', exampleTarget: 'Open-source collaboration reshaped the entire software paradigm.', examplePt: 'A colaboração open-source redefiniu todo o paradigma de software.', category: 'academic' },
  // B2/C1 Wave 2 (v26.3.0) — Argumentation, policy, research & nuance
  { level: 'B2', word: 'oversight', ipa: '/ˈoʊvərsaɪt/', translation: 'supervisão / descuido', exampleTarget: 'Independent oversight improves confidence in public procurement.', examplePt: 'A supervisão independente aumenta a confiança nas compras públicas.', category: 'business' },
  { level: 'B2', word: 'feasibility', ipa: '/ˌfiːzəˈbɪləti/', translation: 'viabilidade', exampleTarget: 'Engineers drafted a feasibility study before ordering equipment.', examplePt: 'Os engenheiros redigiram um estudo de viabilidade antes de encomendar equipamentos.', category: 'business' },
  { level: 'B2', word: 'constraint', ipa: '/kənˈstreɪnt/', translation: 'restrição / limitação', exampleTarget: 'Budget constraints forced the team to prioritize core milestones.', examplePt: 'Restrições orçamentárias forçaram a equipe a priorizar marcos essenciais.', category: 'business' },
  { level: 'B2', word: 'resilience', ipa: '/rɪˈzɪliəns/', translation: 'resiliência', exampleTarget: 'Diversified supply chains increase operational resilience.', examplePt: 'Cadeias de suprimento diversificadas aumentam a resiliência operacional.', category: 'business' },
  { level: 'B2', word: 'consensus', ipa: '/kənˈsɛnsəs/', translation: 'consenso', exampleTarget: 'Stakeholders reached a broad consensus after three workshops.', examplePt: 'As partes interessadas chegaram a um amplo consenso após três oficinas.', category: 'academic' },
  { level: 'B2', word: 'empirical', ipa: '/ɪmˈpɪrɪkəl/', translation: 'empírico', exampleTarget: 'Their recommendation rests on solid empirical evidence.', examplePt: 'A recomendação deles baseia-se em evidência empírica sólida.', category: 'academic' },
  { level: 'B2', word: 'allocate', ipa: '/ˈæləkeɪt/', translation: 'alocar / destinar', exampleTarget: 'Leadership chose to allocate additional hours to mentoring.', examplePt: 'A liderança escolheu alocar horas adicionais para mentoria.', category: 'verb' },
  { level: 'C1', word: 'substantiate', ipa: '/səbˈstænʃieɪt/', translation: 'substanciar / comprovar', exampleTarget: 'Peer-reviewed data must substantiate every clinical claim.', examplePt: 'Dados revisados por pares devem comprovar cada alegação clínica.', category: 'academic' },
  { level: 'C1', word: 'juxtaposition', ipa: '/ˌdʒʌkstəpəˈzɪʃən/', translation: 'justaposição / contraste', exampleTarget: 'The juxtaposition of historic arches and glass towers defines the district.', examplePt: 'A justaposição de arcos históricos e torres de vidro define o bairro.', category: 'culture' },
  { level: 'C1', word: 'tenuous', ipa: '/ˈtɛnjuəs/', translation: 'tênue / frágil', exampleTarget: 'The link between those two indicators remains tenuous at best.', examplePt: 'O vínculo entre esses dois indicadores permanece tênue, na melhor hipótese.', category: 'adjective' },
  { level: 'C1', word: 'equivocal', ipa: '/ɪˈkwɪvəkəl/', translation: 'ambíguo / equívoco', exampleTarget: 'The spokesperson gave an equivocal answer regarding timelines.', examplePt: 'O porta-voz deu uma resposta ambígua sobre os prazos.', category: 'adjective' },
  { level: 'C1', word: 'ameliorate', ipa: '/əˈmiːliəreɪt/', translation: 'aprimorar / melhorar condição', exampleTarget: 'Early literacy grants ameliorate disparities across rural districts.', examplePt: 'Bolsas de alfabetização precoce amenizam disparidades em distritos rurais.', category: 'verb' },
  { level: 'C1', word: 'stipulate', ipa: '/ˈstɪpjuleɪt/', translation: 'estipular', exampleTarget: 'The agreement stipulates strict retention limits for personal records.', examplePt: 'O acordo estipula limites rígidos de retenção para registros pessoais.', category: 'legal' },
  { level: 'C1', word: 'impetus', ipa: '/ˈɪmpɪtəs/', translation: 'impulso / estímulo', exampleTarget: 'Rising rail ridership gave fresh impetus to urban cycling lanes.', examplePt: 'O aumento no uso de trens deu novo impulso às ciclovias urbanas.', category: 'academic' },
  { level: 'C1', word: 'disseminate', ipa: '/dɪˈsɛmɪneɪt/', translation: 'disseminar / difundir', exampleTarget: 'Public libraries disseminate reliable health guidance to seniors.', examplePt: 'Bibliotecas públicas difundem orientações confiáveis de saúde aos idosos.', category: 'verb' },
];
