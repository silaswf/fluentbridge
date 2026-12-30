/**
 * @file src/data/curriculum/lexicalExpansion_ar.ts
 * @description Expansão lexical autêntica B1–C1 para o curso flagship de Árabe (CUR-NEW-07 / Ciclo 12).
 * @exports AR_LEXICAL_EXPANSION
 */
import type { LexicalExpansionEntry } from './lexicalExpansion_en';

export const AR_LEXICAL_EXPANSION: LexicalExpansionEntry[] = [
  // B1
  { level: 'B1', word: 'موثوق', ipa: '/mawθuːq/', translation: 'confiável', exampleTarget: 'نحتاج إلى مصدر موثوق للمعلومات.', examplePt: 'Precisamos de uma fonte confiável de informações.', category: 'adjective' },
  { level: 'B1', word: 'موعد نهائي', ipa: '/mawʕid nihaːʔiː/', translation: 'prazo final', exampleTarget: 'الجمعة هو موعد نهائي لتسليم المشروع.', examplePt: 'Sexta-feira é o prazo final para entrega do projeto.', category: 'work' },
  { level: 'B1', word: 'التنقل اليومي', ipa: '/at-tanaqqul al-jawmiː/', translation: 'trajeto diário', exampleTarget: 'يستغرق التنقل اليومي نصف ساعة بالقطار.', examplePt: 'O trajeto diário leva meia hora de trem.', category: 'daily' },
  { level: 'B1', word: 'ينجز', ipa: '/jundʒiz/', translation: 'realizar / concluir', exampleTarget: 'فريقنا ينجز المهام الأساسية بدقة.', examplePt: 'Nossa equipe realiza as tarefas essenciais com precisão.', category: 'verb' },
  { level: 'B1', word: 'مناسب السعر', ipa: '/munaːsib as-siʕr/', translation: 'com preço acessível', exampleTarget: 'هذا المطعم مناسب السعر ونظيف.', examplePt: 'Este restaurante tem preço acessível e é limpo.', category: 'adjective' },
  // B2
  { level: 'B2', word: 'المساءلة', ipa: '/al-musaːʔala/', translation: 'prestação de contas / accountability', exampleTarget: 'تعزز الشفافية مبدأ المساءلة في المؤسسات.', examplePt: 'A transparência fortalece o princípio de prestação de contas nas instituições.', category: 'business' },
  { level: 'B2', word: 'التخفيف من', ipa: '/at-taxfiːf min/', translation: 'mitigar / reduzir impacto', exampleTarget: 'نعمل على التخفيف من المخاطر التشغيلية.', examplePt: 'Trabalhamos para mitigar os riscos operacionais.', category: 'verb' },
  { level: 'B2', word: 'اتساق', ipa: '/ittisaːq/', translation: 'consistência / coerência', exampleTarget: 'أظهر التقرير مستوى عالياً من اتساق البيانات.', examplePt: 'O relatório mostrou alto nível de consistência dos dados.', category: 'business' },
  { level: 'B2', word: 'تبسيط الإجراءات', ipa: '/tabsiːtˤ al-ʔidʒraːʔaːt/', translation: 'simplificar processos', exampleTarget: 'ساعد التحول الرقمي على تبسيط الإجراءات الإدارية.', examplePt: 'A transformação digital ajudou a simplificar os processos administrativos.', category: 'business' },
  { level: 'B2', word: 'تباين', ipa: '/tabaːjun/', translation: 'discrepância / contraste', exampleTarget: 'لاحظ المدقق وجود تباين واضح في الأرقام الفصلية.', examplePt: 'O auditor notou uma discrepância clara nos números trimestrais.', category: 'finance' },
  // C1
  { level: 'C1', word: 'يؤيد', ipa: '/juʔajjid/', translation: 'corroborar / sustentar', exampleTarget: 'الدليل المستقل يؤيد هذا الاستنتاج البحثي.', examplePt: 'A evidência independente corrobora esta conclusão de pesquisa.', category: 'academic' },
  { level: 'C1', word: 'سابقة', ipa: '/saːbiqa/', translation: 'precedente', exampleTarget: 'شكل هذا القرار سابقة قانونية مهمة.', examplePt: 'Essa decisão constituiu um precedente jurídico importante.', category: 'legal' },
  { level: 'C1', word: 'التوفيق بين', ipa: '/at-tawfiːq bajna/', translation: 'conciliar / equilibrar', exampleTarget: 'يسعى البرنامج إلى التوفيق بين النمو والاستدامة.', examplePt: 'O programa busca conciliar crescimento e sustentabilidade.', category: 'academic' },
  { level: 'C1', word: 'تدقيق شامل', ipa: '/tadqiːq ʃaːmil/', translation: 'escrutínio rigoroso', exampleTarget: 'تخضع الأنظمة الحساسة إلى تدقيق شامل ومستمر.', examplePt: 'Sistemas sensíveis passam por escrutínio rigoroso e contínuo.', category: 'legal' },
  { level: 'C1', word: 'إطار مرجعي', ipa: '/ʔitˤaːr mardʒiʕiː/', translation: 'paradigma / quadro de referência', exampleTarget: 'اعتمدت اللجنة على إطار مرجعي واضح للتقييم.', examplePt: 'O comitê adotou um quadro de referência claro para avaliação.', category: 'academic' },
  // B2/C1 Wave 2 (v26.3.0)
  { level: 'B2', word: 'رقابة مستقلة', ipa: '/raqaːba mustaqilla/', translation: 'supervisão independente', exampleTarget: 'تعزز رقابة مستقلة الثقة في المشاريع العامة.', examplePt: 'A supervisão independente fortalece a confiança em projetos públicos.', category: 'business' },
  { level: 'B2', word: 'جدوى', ipa: '/dʒadwaː/', translation: 'viabilidade', exampleTarget: 'أعد المهندسون دراسة جدوى قبل التنفيذ.', examplePt: 'Os engenheiros prepararam um estudo de viabilidade antes da execução.', category: 'business' },
  { level: 'B2', word: 'قيد مالي', ipa: '/qajd maːliː/', translation: 'restrição financeira', exampleTarget: 'تأثر الفريق بسبب قيد مالي تطلب تحديد الأولويات.', examplePt: 'A equipe foi afetada por uma restrição financeira que exigiu priorização.', category: 'finance' },
  { level: 'B2', word: 'مرونة تشغيلية', ipa: '/muruːna taʃɣiːlijja/', translation: 'resiliência operacional', exampleTarget: 'تمنح سلاسل التوريد المتنوعة المؤسسة مرونة تشغيلية أكبر.', examplePt: 'Cadeias diversificadas dão à instituição maior resiliência operacional.', category: 'business' },
  { level: 'B2', word: 'توافق', ipa: '/tawaːfuq/', translation: 'consenso', exampleTarget: 'توصل المشاركون إلى توافق واسع بعد النقاش.', examplePt: 'Os participantes chegaram a um amplo consenso após o debate.', category: 'academic' },
  { level: 'B2', word: 'تجريبي', ipa: '/tadʒriːbiː/', translation: 'empírico', exampleTarget: 'تستند التوصية إلى دليل تجريبي موثق.', examplePt: 'A recomendação baseia-se em evidência empírica documentada.', category: 'academic' },
  { level: 'B2', word: 'يخصص', ipa: '/juxasˤsˤisˤ/', translation: 'alocar / destinar', exampleTarget: 'يخصص المعلم وقتاً إضافياً لمراجعة الأخطاء.', examplePt: 'O professor aloca tempo adicional para revisar erros.', category: 'verb' },
  { level: 'C1', word: 'يثبت بالدليل', ipa: '/juθbit bid-daliːl/', translation: 'comprovar / substanciar', exampleTarget: 'يجب أن يثبت بالدليل كل ادعاء علمي في البحث.', examplePt: 'Toda afirmação científica na pesquisa deve ser comprovada.', category: 'academic' },
  { level: 'C1', word: 'مقابلة فنية', ipa: '/muqaːbala fannijja/', translation: 'contraste / justaposição', exampleTarget: 'يبرز التقرير مقابلة فنية بين القديم والحديث.', examplePt: 'O relatório destaca o contraste entre o antigo e o moderno.', category: 'culture' },
  { level: 'C1', word: 'واهٍ', ipa: '/waːhin/', translation: 'tênue / frágil', exampleTarget: 'هذا الرابط بين العاملين واهٍ دون بيانات طويلة.', examplePt: 'Esse vínculo entre os fatores é tênue sem dados longos.', category: 'adjective' },
  { level: 'C1', word: 'غموض', ipa: '/ɣumuːdˤ/', translation: 'ambiguidade', exampleTarget: 'أزالت النسخة الجديدة أي غموض في الشروط.', examplePt: 'A nova versão removeu qualquer ambiguidade nos termos.', category: 'legal' },
  { level: 'C1', word: 'يصلح', ipa: '/jusˤliħ/', translation: 'corrigir / remediar', exampleTarget: 'تساعد المنح التعليمية على أن يصلح النظام الفجوات.', examplePt: 'Bolsas educacionais ajudam o sistema a corrigir lacunas.', category: 'verb' },
  { level: 'C1', word: 'ينص على', ipa: '/janusˤsˤu ʕalaː/', translation: 'estipular', exampleTarget: 'ينص العقد على حماية بيانات المستخدمين.', examplePt: 'O contrato estipula a proteção de dados dos usuários.', category: 'legal' },
  { level: 'C1', word: 'دافع جديد', ipa: '/daːfiʕ dʒadiːd/', translation: 'impulso renovado', exampleTarget: 'أسهم المشروع في خلق دافع جديد للابتكار المحلي.', examplePt: 'O projeto contribuiu para criar novo impulso à inovação local.', category: 'academic' },
  { level: 'C1', word: 'ينشر المعرفة', ipa: '/janʃuru al-maʕrifa/', translation: 'disseminar conhecimento', exampleTarget: 'يسعى المعهد العام إلى أن ينشر المعرفة الموثوقة.', examplePt: 'O instituto público busca disseminar conhecimento confiável.', category: 'verb' },
];
