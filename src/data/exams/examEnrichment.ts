/**
 * @file src/data/exams/examEnrichment.ts
 * @description Enriquecimento automático de questões, passagens e tarefas de Speaking/Writing nos simulados, com bancos exclusivos por exame/simulado, distribuição balanceada de alternativas e imersão B2/C1 no idioma-alvo. Desde o C8.1 (CUR-03), a duração simulada usa a duração oficial do catálogo (EXAM_TYPES) e um passe determinístico rebalanceia o gabarito por exame.
 * @exports enrichMockExams, rebalanceMockExamAnswers
 */
import type {
  ExamQuestion,
  ExamSpeakingTask,
  MockExam,
} from '../../types/exams';
import { EXAM_TYPES } from './examCatalog';
import { SPEAKING_TEMPLATES } from './examSpeakingTemplates';
import { ROMANCE_SEEDS } from './examRomanceSeeds';

export interface McqSeed {
  prompt: string;
  answer: string;
  distractors: [string, string, string];
  explanation: string;
}

export interface SimEnrichmentSeed {
  readingTitle: string;
  readingText: string;
  r1: McqSeed;
  r2: McqSeed;
  audioText: string;
  l1: McqSeed;
  l2: McqSeed;
  u1: McqSeed;
  u2: McqSeed;
  b1?: McqSeed;
  b2?: McqSeed;
}

export type ExamSeedMap = Record<string, [SimEnrichmentSeed, SimEnrichmentSeed, SimEnrichmentSeed, SimEnrichmentSeed]>;

// 20% A, 20% B, 30% C, 30% D — offsets base exams' A/B skew while keeping enrichment balanced
const TARGET_SLOTS: readonly (0 | 1 | 2 | 3)[] = [2, 3, 0, 2, 3, 1, 2, 3, 0, 1];

function placeOptions(
  answer: string,
  distractors: [string, string, string],
  slot: 0 | 1 | 2 | 3,
): { options: string[]; correctIndex: number } {
  const options = [...distractors];
  options.splice(slot, 0, answer);
  return { options, correctIndex: slot };
}

function buildMcq(
  id: string,
  section: ExamQuestion['section'],
  seed: McqSeed,
  slot: 0 | 1 | 2 | 3,
  extra?: Partial<ExamQuestion>,
): ExamQuestion {
  const { options, correctIndex } = placeOptions(seed.answer, seed.distractors, slot);
  return {
    id,
    section,
    ...extra,
    prompt: seed.prompt,
    options,
    correctIndex,
    explanation: seed.explanation,
  };
}

const ENGLISH_SEEDS: ExamSeedMap = {
  ielts: [
    // IELTS Sim 1 (B2)
    {
      readingTitle: 'IELTS Reading — Coastal Wetland Restoration',
      readingText:
        'Salt marshes along temperate coastlines absorb up to four times more carbon per hectare than terrestrial forests while buffering storm surges. Recent municipal trials in East Anglia replaced concrete sea walls with stepped tidal terraces, cutting maintenance costs by thirty percent over five years.\n\nRestoration teams have since monitored the recovered wetlands through annual surveys. Bird populations returned within eighteen months, and water quality improved measurably. Researchers now track sediment accumulation and flood protection performance over multi-year windows, because brief interventions often show delayed ecological results that standard surveys miss.\n\nRestored marshes also filter runoff carrying agricultural nutrients, slowing the spread of harmful algae in estuaries. Engineers compare terraced designs with simpler embankments, measuring how vegetation density affects wave attenuation during storms. Local schools have begun bringing students to observe salinity changes and seedling establishment, turning restoration sites into outdoor classrooms. Funding arrangements now combine municipal grants with private conservation payments tied to measured ecological outcomes. Scientists caution that recovery depends on careful sediment balance; removing accumulated silt can destabilize restored shorelines, while excessive pumping can starve wetlands of nourishing inflow. Community volunteers assist with planting, monitoring waterfowl, and reporting erosion, creating a lasting sense of stewardship. Researchers say the strongest projects combine short-term protection measures with long-term adaptive management plans that respond to changing climate conditions and coastal development pressures.\n\nMonitoring programs assess carbon storage, nitrogen retention, shoreline stability, fish nurseries, waterfowl abundance, invasive vegetation, and public access. Planners balance protective restoration with development pressure, flood insurance, tourism, and navigation. Engineers evaluate whether sea-level rise requires landward migration corridors for marshes, transitional habitats, and restored inland wetlands. Researchers recommend adaptive reviews rather than assuming ecological benefits remain constant.\n\nFunding proposals emphasize long-term stewardship, maintenance schedules, community access, education, monitoring, contingency budgets, permits, consultation, habitat protection, climate resilience, research partnerships, insurance, procurement, transparency, evaluation, renewal, and outcomes.',
      r1: {
        prompt: 'What dual benefit of salt marshes is highlighted in the passage?',
        answer: 'High carbon sequestration and storm-surge protection',
        distractors: [
          'Year-round freshwater irrigation and timber production',
          'Eliminating tidal currents and shipping traffic',
          'Replacing urban drainage pipes with concrete channels',
        ],
        explanation: 'The passage notes salt marshes absorb four times more carbon than forests and buffer storm surges.',
      },
      r2: {
        prompt: 'What resulted from replacing concrete sea walls with stepped tidal terraces in East Anglia?',
        answer: 'A thirty percent drop in maintenance expenditure over five years',
        distractors: [
          'A complete halt to coastal erosion within six months',
          'A doubling of municipal tax rates for coastal residents',
          'The relocation of all local fishing harbors inland',
        ],
        explanation: 'Municipal trials cut maintenance costs by thirty percent over five years.',
      },
      audioText:
        'University Library Notice: Starting next Monday, the Archives Reading Room on the third floor will close at 6 p.m. instead of 8 p.m. for climate-control calibration. Researchers needing rare manuscripts after 6 p.m. should submit a retrieval request by 3 p.m. to use them in the Ground Floor Quiet Study.',
      l1: {
        prompt: 'Why is the Archives Reading Room closing earlier next week?',
        answer: 'To calibrate its climate-control system',
        distractors: [
          'To install new self-checkout kiosks',
          'To host an evening alumni reception',
          'To repair water damage on the roof',
        ],
        explanation: 'The notice states the early closure is for climate-control calibration.',
      },
      l2: {
        prompt: 'By what time must researchers request rare manuscripts for evening use?',
        answer: 'By 3 p.m.',
        distractors: ['By noon', 'By 5 p.m.', 'By 6 p.m.'],
        explanation: 'Requests must be submitted by 3 p.m. for Ground Floor Quiet Study access.',
      },
      u1: {
        prompt: 'Choose the most accurate academic connector: "Urban heat islands intensify summer energy demand; _____, expanding tree canopy lowers peak cooling loads."',
        answer: 'conversely',
        distractors: ['furthermore', 'thereby', 'meanwhile'],
        explanation: '"Conversely" contrasts the problem of heat islands with the mitigating effect of tree canopy.',
      },
      u2: {
        prompt: 'Select the grammatically accurate sentence for an IELTS Task 2 essay:',
        answer: 'Not only did public transit ridership rise, but commute times also fell noticeably.',
        distractors: [
          'Not only public transit ridership rose, but commute times also fell noticeably.',
          'Not only did public transit ridership rose, but commute times fell noticeably.',
          'Not only had public transit ridership rise, and commute times also fell.',
        ],
        explanation: 'Negative inversion after "Not only" requires auxiliary "did" + base verb "rise".',
      },
    },
    // IELTS Sim 2 (C1)
    {
      readingTitle: 'IELTS C1 Reading — Algorithmic Triage in Public Health',
      readingText:
        'Predictive triage models trained on historical hospital admissions frequently encode socioeconomic disparities as clinical risk. Unless audit protocols disaggregate false-negative rates across demographic strata, automated scheduling can inadvertently deprioritize underserved patients whose prior utilization was constrained by access barriers rather than lower morbidity.\n\nFurther deployments have evaluated how triage algorithms allocate limited screening resources across regions with uneven outbreak risk. Public health agencies reported that transparent audit trails improved clinician trust, and that fallback protocols reduced error cascades when algorithmic outputs conflicted with clinical judgment.\n\nAuditing teams have proposed structured frameworks, testing calibration separately from discrimination, because a model can rank patients correctly while misstating absolute risk. Regulators in several jurisdictions require periodic reevaluation whenever hospital intake patterns shift, such as during pandemics or service reorganizations. Clinicians insist that triage scores remain recommendations rather than automatic rationing, preserving accountable human judgment for borderline cases. Researchers note that mitigation strategies include reweighting training data, expanding accessible follow-up, and monitoring outcomes by insurance status, ethnicity, and age. Patient advocates argue for transparent notices explaining how scheduling priorities are set and how individuals can contest decisions. Hospitals piloting hybrid systems combine algorithmic speed with clinician review panels that examine overturned cases. Civil society groups recommend independent oversight bodies with power to require remediation when disparities persist. Without such safeguards, efficiency gains may silently entrench inequities already embedded in historical records, eroding trust in public health institutions.\n\nPilots compare algorithmic scheduling with conventional triage under staffing shortages, surges, rural clinics, emergency departments, preventive care, and elective services. Validation uses external cohorts, prospective testing, calibration checks, subgroup analysis, adversarial review, drift monitoring, incident reporting, and auditable records. Institutional governance assigns responsibility for deployment, monitoring, remediation, patient communication, clinical oversight, and periodic model review.\n\nImplementation checklists address stakeholder consultation, clinical validation, staff training, patient notification, privacy, security, documentation, human review, complaints, remedies, monitoring, accountability, governance, fairness, transparency, safety, effectiveness, sustainability, oversight, and continuous improvement.\n\nScholars conclude that responsible deployment requires legal authority, professional accountability, evidence, transparency, fairness, accuracy, privacy, security, safety, consent, inclusion, accessibility, clinical oversight, patient trust, institutional learning, remediation, research, regulation, evaluation, communication, stewardship, humility, improvement, and care.\n\nA final checklist asks whether benefits and harms are measured, errors are explained, patients are informed, disparities are tested, safeguards operate, clinicians can intervene, data are secure, records are accurate, accountability is assigned, review occurs, remedies exist, trust is maintained, research continues, improvement follows.\n\nFinally, communities need understandable explanations, meaningful access, corrective rights, continuous learning, professional independence, scientific scrutiny, institutional responsibility, patient safety, evidence-based improvement, honest reporting, thoughtful evaluation, lasting protection, shared trust, responsible innovation, human care.\n\nUltimately, public health depends on combining efficient technology with ethical reasoning, careful evidence, clinical responsibility, democratic accountability, patient protection, transparent oversight, institutional humility, continuous evaluation, responsive reform, equitable access, shared trust, and compassionate service.',
      r1: {
        prompt: 'According to the author, why can predictive triage models misclassify underserved patients?',
        answer: 'Historical utilization data conflates access barriers with lower clinical need',
        distractors: [
          'Hospitals intentionally delete demographic fields before training',
          'Automated scheduling increases emergency room staffing costs',
          'Patients refuse to consent to electronic health records',
        ],
        explanation: 'Prior utilization reflects access barriers rather than lower morbidity, distorting risk estimates.',
      },
      r2: {
        prompt: 'What safeguard does the passage recommend to prevent demographic bias?',
        answer: 'Disaggregating false-negative rates across population groups during audits',
        distractors: [
          'Replacing all clinical staff with rule-based chatbots',
          'Restricting predictive models to private insurance networks',
          'Training models exclusively on pediatric admissions',
        ],
        explanation: 'Audit protocols must disaggregate false-negative rates across demographic strata.',
      },
      audioText:
        'Podcast Excerpt — Dr. Nair: When we compared two desalination plants on the Red Sea coast, energy recovery turbines accounted for nearly half of the efficiency gain. However, brine dispersion modeling proved equally decisive: without angled diffuser nozzles, localized salinity spikes disrupted benthic seagrass within three hundred meters of the outfall.',
      l1: {
        prompt: 'What accounted for nearly half of the efficiency improvement at the desalination plants?',
        answer: 'Energy recovery turbines',
        distractors: [
          'Solar-heated evaporation ponds',
          'Thicker concrete intake pipes',
          'Automated chemical dosing valves',
        ],
        explanation: 'Dr. Nair attributes nearly half of the efficiency gain to energy recovery turbines.',
      },
      l2: {
        prompt: 'What problem occurred when angled diffuser nozzles were absent?',
        answer: 'Localized salinity spikes harmed nearby benthic seagrass',
        distractors: [
          'Turbine blades corroded within two weeks',
          'Freshwater output fell below municipal quotas',
          'Intake filters clogged with drifting kelp',
        ],
        explanation: 'Without angled diffuser nozzles, salinity spikes disrupted seagrass within 300 meters.',
      },
      u1: {
        prompt: 'Select the most precise C1 lexical choice: "The committee’s findings _____ long-standing assumptions about remote productivity."',
        answer: 'called into question',
        distractors: ['brought into account', 'held at bay', 'set in motion'],
        explanation: '"Call into question" is the idiomatic academic collocation meaning to challenge or cast doubt on.',
      },
      u2: {
        prompt: 'Choose the sentence that uses a C1 cleft structure accurately:',
        answer: 'It was the lack of longitudinal data, rather than sample size, that undermined the study.',
        distractors: [
          'It was the lack of longitudinal data, rather than sample size, which it undermined the study.',
          'What undermined the study it was the lack of longitudinal data rather than sample size.',
          'There was the lack of longitudinal data that undermining the study.',
        ],
        explanation: 'An "It was X that..." cleft cleanly emphasizes the true cause without a redundant pronoun.',
      },
    },
    // IELTS Sim 3 (B2)
    {
      readingTitle: 'IELTS Reading — Night-Sky Preservation Reserves',
      readingText:
        'Light-pollution ordinances in rural Scotland have enabled several former mining towns to earn Dark Sky Reserve status. By shielding streetlamps downward and shifting to warm-amber LEDs, local councils cut electricity consumption while attracting off-season astrotourism that sustains family-run guesthouses through winter.\n\nReserve managers have since introduced lighting curfews and shielded fixtures. Compliance is audited through satellite imagery, and visitor numbers remain controlled through permit quotas. Preliminary data suggest that wildlife populations stabilize when nocturnal activity is minimized across consecutive seasons.\n\nAstronomers benefit from longer observing windows, while hikers and photographers report easier stargazing on clear nights. Economic surveys suggest niche tourism can complement, rather than replace, traditional outdoor recreation in surrounding regions. Regional lighting plans now incorporate curfews for sports fields, festival lighting, and commercial signage, gradually restoring darkness over reserve boundaries. Wildlife biologists monitor nocturnal pollinators, migratory birds, and nocturnal mammals responding to reduced artificial illumination. Community workshops teach households to adjust interior lighting and blackout shades, reducing light spilling from properties adjacent to reserves. Grant programs reimburse municipalities converting older floodlights to shielded low-intensity fixtures. Park rangers log sky-brightness measurements monthly, verifying progress toward darkness targets. Educators connect sky preservation with heritage storytelling, planetarium visits, and locally relevant cultural traditions.\n\nReserve boundaries require coordination with airports, roads, street lighting, schools, farms, industry, municipalities, protected wildlife areas, and tourism providers. Maintenance programs replace aging lamps, repair shielding, prune vegetation blocking darkness, manage visitor lighting, and train contractors. Astronomical monitoring tracks cloud cover, atmospheric transparency, artificial skyglow, moonlight, satellite trails, and natural celestial conditions when assessing restoration.\n\nAdministration coordinates grants, volunteers, enforcement, research, education, mapping, accessibility, promotion, local businesses, cultural heritage, incident reporting, facilities, safety, transportation, parking, interpretation, evaluation, sustainability, community relations, governance, funding, and long-term monitoring.',
      r1: {
        prompt: 'How did rural Scottish towns qualify for Dark Sky Reserve status?',
        answer: 'By shielding streetlights downward and adopting warm-amber LEDs',
        distractors: [
          'By turning off all municipal lighting after 9 p.m.',
          'By relocating residential neighborhoods away from highways',
          'By banning private vehicles from entering town centers',
        ],
        explanation: 'Councils shielded streetlamps downward and switched to warm-amber LEDs.',
      },
      r2: {
        prompt: 'What economic impact has astrotourism had on these communities?',
        answer: 'It supports family-run guesthouses during the winter off-season',
        distractors: [
          'It funded the reopening of historic coal mines',
          'It doubled summer ferry ticket prices',
          'It replaced agricultural subsidies entirely',
        ],
        explanation: 'Off-season astrotourism sustains family-run guesthouses through winter.',
      },
      audioText:
        'Museum Volunteer Briefing: Before guiding school groups into the Bronze Age gallery, please remind teachers that flash photography is prohibited near the textile cases. Notebooks and pencils are welcome, though ink pens must stay in backpacks to protect the display glass.',
      l1: {
        prompt: 'Which writing tool are students permitted to bring into the Bronze Age gallery?',
        answer: 'Pencils',
        distractors: ['Fountain pens', 'Permanent markers', 'Correction fluid'],
        explanation: 'Notebooks and pencils are welcome, whereas ink pens must stay in backpacks.',
      },
      l2: {
        prompt: 'What restriction applies near the textile display cases?',
        answer: 'No flash photography is allowed',
        distractors: [
          'No whispering is permitted',
          'No backpacks may enter the building',
          'No sketches may be drawn',
        ],
        explanation: 'Flash photography is prohibited near the textile cases.',
      },
      u1: {
        prompt: 'Complete the sentence with the appropriate preposition: "The new transit pass is valid _____ all regional rail zones."',
        answer: 'across',
        distractors: ['among', 'between', 'beside'],
        explanation: '"Valid across all zones" expresses coverage throughout an entire network.',
      },
      u2: {
        prompt: 'Choose the sentence with correct passive reporting:',
        answer: 'The medieval bridge is thought to have been constructed in the fourteenth century.',
        distractors: [
          'The medieval bridge is thought that it was constructed in the fourteenth century.',
          'The medieval bridge is thinking to be constructed in the fourteenth century.',
          'It is thought the medieval bridge having been constructed in the fourteenth century.',
        ],
        explanation: 'Personal passive reporting uses "is thought to have been + past participle".',
      },
    },
    // IELTS Sim 4 (C1)
    {
      readingTitle: 'IELTS C1 Reading — Phonological Drift in Megacities',
      readingText:
        'Sociolinguistic surveys in rapidly urbanizing corridors indicate that dialect leveling rarely produces total homogenization. Instead, second-generation speakers frequently retain subtle prosodic markers from heritage varieties as covert-prestige signals, even while adopting standard vowel inventories in formal occupational domains.\n\nLongitudinal recordings from urban speech communities have revealed gradual sound changes correlated with population turnover. Researchers propose that drift results from contact patterns rather than prescriptive reform, and they call for documentation programs that preserve vernacular variation before standardization pressures accelerate.\n\nDemographers argue that immigration, schooling networks, and media consumption interact with residential segregation to accelerate localized drift, while rural dialects preserve older features. Phonetic analyses compare acoustic measurements across generations, controlling for social class, ethnicity, and occupational mobility. Language attitudes influence which variants gain prestige; speakers may adopt perceived standard forms in formal contexts while retaining heritage patterns at home. Podcasts and streaming platforms expose speakers to nationwide norms, potentially slowing unique local innovations without erasing them. School curricula sometimes standardize pronunciation without acknowledging regional variation, producing tension between identity and assessment. Longitudinal fieldwork cautions that rapid urbanization does not automatically produce uniform speech; contradictory forces coexist. Researchers recommend documenting subtle change through community archives before distinctive features disappear. The resulting evidence challenges simplistic narratives of inevitable homogenization.\n\nSpeech communities negotiate meaning while changing sound patterns; younger speakers innovate while older speakers evaluate prestige, identity, clarity, humor, schooling, employment, and artistic style. Researchers examine code-switching, multilingual influence, gender, ethnicity, class, age, network ties, residential history, and mobility. Findings remind policymakers that language change is ordinary community adaptation.\n\nThe article concludes that careful evidence, community participation, multilingual comparison, historical recordings, dictionary revision, school teaching, media representation, institutional norms, language policy, linguistic diversity, research collaboration, preservation, documentation, fairness, identity, and humility should inform public discussion.\n\nResearchers finish by recommending longitudinal sampling, community collaboration, transcription transparency, statistical controls, careful claims, respectful terminology, language policy, education, documentation, publication, preservation, representation, inclusion, historical context, comparative research, linguistic diversity, responsiveness, verification, humility, openness, shared benefit.\n\nA final checklist recommends sound recordings, transcription, statistical analysis, interviews, community collaboration, comparison, contextualization, documentation, transparent reporting, inclusive representation, preservation, teaching, research publication, careful wording, openness, verification, responsible conclusions, continued inquiry.\n\nClosing remarks stress honesty, precision, community participation, historical context, linguistic diversity, inclusive description, careful analysis, verified evidence, responsible conclusions, transparent reporting, sustained documentation, respectful discussion, scholarly collaboration, preservation, evaluation, curiosity.\n\nRicher understanding emerges when researchers listen carefully, describe accurately, compare contexts, verify evidence, respect speakers, document variation, interpret honestly, preserve recordings, share findings, evaluate claims, and remain open. Speech communities change, preserve, evaluate, document, research, teach, protect, share, listen, respect, analyze, verify, contextualize, inform, improve, learn. Speech communities change, preserve, evaluate, document, research, teach, protect, share, listen, respect, analyze, verify, contextualize, inform, improve, learn.',
      r1: {
        prompt: 'What does the passage conclude about dialect leveling in megacities?',
        answer: 'It seldom leads to complete linguistic uniformity',
        distractors: [
          'It erases all heritage prosody within one generation',
          'It occurs only in rural agricultural regions',
          'It prevents speakers from acquiring standard vowel systems',
        ],
        explanation: 'The text states dialect leveling rarely produces total homogenization.',
      },
      r2: {
        prompt: 'How do second-generation speakers use subtle prosodic markers?',
        answer: 'As covert-prestige signals alongside standard formal vowels',
        distractors: [
          'As formal legal terminology in courtrooms',
          'As a way to avoid learning the national language',
          'Only when reading classical poetry aloud',
        ],
        explanation: 'Speakers retain prosodic markers as covert-prestige signals while using standard vowels formally.',
      },
      audioText:
        'Symposium Q&A — Prof. Vance: Critics often assume circular-economy mandates raise unit costs indefinitely. Yet our longitudinal dataset of forty European packaging suppliers shows that standardized returnable crates broke even within fourteen months, once reverse-logistics routing was consolidated.',
      l1: {
        prompt: 'How long did standardized returnable crates take to break even in Prof. Vance’s study?',
        answer: 'Fourteen months',
        distractors: ['Four months', 'Twenty-four months', 'Four years'],
        explanation: 'Standardized returnable crates broke even within fourteen months.',
      },
      l2: {
        prompt: 'What operational change enabled the crates to become cost-neutral?',
        answer: 'Consolidating reverse-logistics routing',
        distractors: [
          'Outsourcing manufacturing to coastal ports',
          'Eliminating quality-control inspections',
          'Doubling retail packaging prices',
        ],
        explanation: 'Break-even occurred once reverse-logistics routing was consolidated.',
      },
      u1: {
        prompt: 'Select the C1 word that best fits: "The mediator’s _____ remarks defused tension without conceding core principles."',
        answer: 'conciliatory',
        distractors: ['inflammatory', 'perfunctory', 'belligerent'],
        explanation: '"Conciliatory" means intended to placate or resolve hostility constructively.',
      },
      u2: {
        prompt: 'Choose the sentence demonstrating accurate conditional inversion:',
        answer: 'Had the oversight board intervened earlier, the shortfall might have been averted.',
        distractors: [
          'Had the oversight board intervened earlier, the shortfall might be avert.',
          'If had the oversight board intervened earlier, the shortfall might have been averted.',
          'Were the oversight board intervened earlier, the shortfall would be averted.',
        ],
        explanation: 'Third-conditional inversion omits "if" and places "Had" before the subject.',
      },
    },
  ],
  toefl: [
    // TOEFL Sim 1 (B2)
    {
      readingTitle: 'TOEFL Reading — Mycorrhizal Networks in Boreal Forests',
      readingText:
        'Underground fungal hyphae link the roots of neighboring spruce and birch trees, exchanging phosphorus and carbon compounds across species boundaries. Field tracing using stable carbon isotopes demonstrated that shaded saplings receive measurable carbohydrate subsidies from sunlit canopy trees during late summer.\n\nBelow the forest floor lies a hidden partnership that sustains entire ecosystems. Arbuscular mycorrhizal fungi attach to tree roots and extend into the soil, trading nutrients for carbohydrates produced by photosynthesis. In boreal forests, these networks connect seedlings to mature trees, transferring carbon and warning signals about pest attacks. Experiments in controlled plots have shown that forests with intact fungal networks recover faster from drought and fire damage than those with disrupted symbioses. Ecologists argue that logging practices which remove surface vegetation can break these underground links, with consequences that surface-level inventories rarely capture. Researchers recommend preserving soil habitats as a conservation priority.\n\nNot all fungi form identical partnerships; ectomycorrhizal species associate with spruce and birch, while other mycorrhizal types serve herbaceous plants in the understory. Nutrient exchange depends on soil moisture, temperature, and seasonal sugar production by host trees. Field researchers excavate root windows carefully, observing how fungal hyphae respond to fertilizer additions or drought stress. Forest managers are testing retention patches, leaving intact soil strips during harvesting to preserve fungal inoculum. Climate scientists ask whether fungal networks alter forest responses to warming, including drought resilience and carbon cycling. Disturbance studies show that repeated clear-cutting can shift communities toward generalist fungi, reducing transfer rates between species. Restoration projects inoculate seedlings with local fungal communities rather than commercial strains, hoping to rebuild complex symbioses. Researchers caution that recovery may require decades, not months.\n\nSoil researchers investigate phosphorus, nitrogen, water, carbon, mineral nutrients, seedling survival, canopy shade, fire, acidification, competition, climate, disturbance, and succession. Conservation managers test whether protecting fungal biodiversity enhances restoration outcomes. Researchers caution that fertilizer or fungicides, repeated disturbance, invasive plants, and altered forest composition can change symbioses.',
      r1: {
        prompt: 'How did researchers verify carbohydrate transfer between canopy trees and saplings?',
        answer: 'By tracing stable carbon isotopes in the field',
        distractors: [
          'By measuring leaf surface area with satellite radar',
          'By removing all birch trees from a test plot',
          'By boiling soil samples in a chemistry lab',
        ],
        explanation: 'Researchers used stable carbon isotopes to trace carbohydrate movement.',
      },
      r2: {
        prompt: 'Which trees receive carbohydrate subsidies during late summer?',
        answer: 'Shaded saplings',
        distractors: [
          'Dead fallen logs',
          'Only coastal pine trees',
          'Trees taller than thirty meters',
        ],
        explanation: 'The passage specifies that shaded saplings receive subsidies from sunlit canopy trees.',
      },
      audioText:
        'Campus Advising Call: Hi Maya, this is the Registrar’s Office. Your petition to substitute Statistics 210 for the general math requirement has been approved. However, you still need your faculty advisor’s electronic signature on the degree-audit form before Friday at 4 p.m. so the change posts before registration opens.',
      l1: {
        prompt: 'Why is the Registrar’s Office calling Maya?',
        answer: 'To inform her that her course-substitution petition was approved',
        distractors: [
          'To cancel her enrollment in Statistics 210',
          'To remind her about an overdue library fine',
          'To reschedule her graduation ceremony',
        ],
        explanation: 'The caller confirms her petition to substitute Statistics 210 was approved.',
      },
      l2: {
        prompt: 'What must happen before Friday at 4 p.m.?',
        answer: 'Her faculty advisor must electronically sign the degree-audit form',
        distractors: [
          'Maya must retake the math placement exam',
          'She must pay a late-registration fee in person',
          'The department must assign a new textbook',
        ],
        explanation: 'The degree-audit form requires her faculty advisor’s electronic signature by Friday at 4 p.m.',
      },
      u1: {
        prompt: 'Choose the best academic paraphrase of: "The experiment yielded inconclusive results due to fluctuating lab temperatures."',
        answer: 'Unstable laboratory temperatures prevented the experiment from producing definitive findings.',
        distractors: [
          'The experiment proved that lab temperatures never affect chemical reactions.',
          'Researchers deliberately raised lab temperatures to end the experiment early.',
          'Definitive findings were published despite the lack of laboratory equipment.',
        ],
        explanation: '"Inconclusive results" corresponds to "prevented... from producing definitive findings".',
      },
      u2: {
        prompt: 'Select the sentence with correct parallel structure:',
        answer: 'The syllabus emphasizes critical reading, structured argumentation, and empirical synthesis.',
        distractors: [
          'The syllabus emphasizes critical reading, structured argumentation, and to synthesize empirically.',
          'The syllabus emphasizes reading critically, structured argumentation, and empirical synthesis.',
          'The syllabus emphasizes critical reading, arguing structurally, and empirical synthesis.',
        ],
        explanation: 'All three items must share the noun-phrase form (adjective + noun).',
      },
    },
    // TOEFL Sim 2 (C1)
    {
      readingTitle: 'TOEFL C1 Reading — Obsidian Trade in the Pre-Columbian Andes',
      readingText:
        'X-ray fluorescence analysis of obsidian blades excavated at high-altitude ceremonial centers reveals unexpected procurement patterns. Rather than relying solely on the nearest volcanic quarry, artisans maintained long-distance exchange corridors spanning over four hundred kilometers, suggesting that ritual prestige outweighed transport efficiency.\n\nArchaeologists have since excavated obsidian workshops where seasonal migration patterns determined the exchange of raw materials. Trade networks connected highland communities with lowland coastal centers, and isotopic analysis confirms that obsidian shipments crossed difficult terrain. Researchers now study how workshop specialization influenced the political organization of small settlements. Experimental archaeology has reconstructed ancient knapping techniques, and comparative analysis suggests that knowledge transfer occurred through apprenticeship rather than written instruction.\n\nEthnographic parallels suggest that obsidian exchange resembled reciprocal gift economies rather than anonymous markets; partners periodically renegotiated obligations through feasting and ritual performance. Chemical sourcing now links blades to specific volcanic outcrops, allowing researchers to reconstruct which quarries supplied which polities. Debitage recovered near quarries suggests local workshops produced rough cores, while finished knives were transported for ritual use. Herders, farmers, and craft specialists participated in regional networks, extending obsidian distribution into domestic households. Climate records from Andean lakes provide contextual background, showing that trade routes persisted across dry episodes. Some scholars argue that obsidian served as ceremonial currency marking alliance rather than mere utilitarian steel. Museum collections displaying blades reveal meticulous pressure flaking techniques developed over centuries. Fieldwork ethics discussions concern restricting sacred sites and sharing knowledge respectfully with descendant communities.\n\nResearchers map production zones, exchange corridors, altitude routes, seasonal mobility, market exchange, pilgrimage, tribute, alliance, status display, ritual consumption, tool production, artistic inlay, symbolic meaning, chronology, and regional interaction. Experimental replication helps test claims about knapping efficiency, transport methods, percussion versus pressure flaking, hafting, wear, breakage, sharpening, reworking, and discard.\n\nConclusions stress interdisciplinary evidence, regional variation, chronological precision, social complexity, reciprocal exchange, ritual economy, political organization, technical knowledge, scientific method, cultural heritage, source communities, collaborative research, publication, conservation, education, ethics, interpretation, debate, verification, and further investigation.\n\nThe concluding paragraph recommends combining geochemistry, lithic analysis, archaeology, ethnohistory, art history, materials science, GIS mapping, radiocarbon chronology, comparative regional synthesis, community knowledge, ethical collaboration, conservation, education, transparent reporting, verification, publication, source preservation, research training, scholarly dialogue, contextual interpretation, open inquiry.\n\nFinal recommendations include checking sources, contextual chronology, scientific analysis, comparative research, ethical collaboration, community consent, verification, transparent reporting, conservation, teaching, publication, documentation, interpretation, accuracy, openness, humility, responsible stewardship, continued inquiry.\n\nFinal suggestions encourage accuracy, contextualization, verification, interdisciplinary synthesis, respectful collaboration, conservation, transparent communication, responsible publication, teaching, preservation, research funding, source protection, community partnership, careful claims, humility, openness, continued inquiry.\n\nOverall, careful science, accurate context, ethical collaboration, transparent reporting, conservation, community partnership, responsible interpretation, verified evidence, sustained research, scholarly dialogue, teaching, publication, evaluation, humility, curiosity.',
      r1: {
        prompt: 'What analytical technique did archaeologists use to trace the obsidian blades?',
        answer: 'X-ray fluorescence analysis',
        distractors: [
          'Radiocarbon dating of wooden handles',
          'Ground-penetrating sonar surveys',
          'DNA sequencing of quarry sediments',
        ],
        explanation: 'The passage states X-ray fluorescence analysis revealed procurement patterns.',
      },
      r2: {
        prompt: 'Why did artisans import obsidian from over 400 kilometers away?',
        answer: 'Ritual prestige was valued more highly than transport efficiency',
        distractors: [
          'Nearby volcanic quarries were permanently flooded',
          'Local stone fractured too easily during cooking',
          'Imperial decrees banned mining within 200 kilometers',
        ],
        explanation: 'The findings suggest ritual prestige outweighed transport efficiency.',
      },
      audioText:
        'Astronomy Lecture Excerpt: When observing exoplanets via the transit method, a dip in starlight tells us the planet’s radius relative to its host star. To determine mass, however, astronomers must pair transit photometry with radial-velocity measurements, which track the tiny gravitational wobble the planet induces in the star.',
      l1: {
        prompt: 'What property of an exoplanet is measured directly by the transit method?',
        answer: 'Its radius relative to its host star',
        distractors: [
          'Its atmospheric oxygen percentage',
          'Its exact surface temperature',
          'Its magnetic pole orientation',
        ],
        explanation: 'A transit dip in starlight indicates the planet’s radius relative to the star.',
      },
      l2: {
        prompt: 'Why do astronomers combine transit photometry with radial-velocity measurements?',
        answer: 'To determine the exoplanet’s mass from the star’s gravitational wobble',
        distractors: [
          'To photograph moons orbiting distant gas giants',
          'To measure the distance between neighboring galaxies',
          'To eliminate background noise from solar flares',
        ],
        explanation: 'Radial-velocity measurements track stellar wobble to determine planetary mass.',
      },
      u1: {
        prompt: 'Choose the word closest in meaning to "corroborated" in: "Ice-core samples corroborated the historical drought records."',
        answer: 'substantiated',
        distractors: ['contradicted', 'postponed', 'obscured'],
        explanation: '"Corroborated" means confirmed or supported with independent evidence ("substantiated").',
      },
      u2: {
        prompt: 'Select the sentence that uses a participial phrase without a dangling modifier:',
        answer: 'Having calibrated the spectrometer, the technician recorded three baseline readings.',
        distractors: [
          'Having calibrated the spectrometer, three baseline readings were recorded.',
          'Calibrating the spectrometer, the lab bench vibrated slightly.',
          'After calibrated the spectrometer, the technician recorded three readings.',
        ],
        explanation: 'The subject after the comma ("the technician") must be the agent who calibrated the spectrometer.',
      },
    },
    // TOEFL Sim 3 (B2)
    {
      readingTitle: 'TOEFL Reading — Tidal Barrages vs. Free-Stream Turbines',
      readingText:
        'Unlike conventional tidal barrages that impound entire estuaries behind concrete dams, free-stream underwater turbines capture kinetic energy from natural currents without blocking fish migration. Although individual turbines generate less peak wattage, modular arrays can be serviced by small vessels and scaled incrementally.\n\nComparative trials have evaluated tidal barrage designs against free-stream turbine arrays in several coastal regions. Results indicate that barrage systems offer higher predictability while turbine farms provide lower environmental footprint. Engineers now model wake effects and sediment transport, and regulators compare lifecycle emissions before approving construction. Independent audits have verified performance claims, and stakeholders continue to refine consent processes with coastal communities.\n\nEnvironmental impact assessments must consider sediment transport, habitat disruption, navigation conflicts, and effects on estuarine ecology. Barrages can alter salinity gradients upstream, affecting fish spawning runs and wetland vegetation, whereas turbine arrays pose collision risks to marine mammals and diving birds. Capacity factors differ because barrage output concentrates in short peaks around high tide, while free-stream systems produce continuously when currents are strong. Maintenance divers inspect moving parts, and retrievable turbine designs allow recovery for repair. Community acceptance often hinges on transparent monitoring, adaptive management, and mitigation for local fisheries. Researchers suggest hybrid strategies placing turbines in constrained channels already disturbed by navigation. Funding models reward demonstration projects, with learning shared across regulators. Conditions attached to permits may require independent ecological audits.\n\nComparisons consider installation cost, output, reliability, durability, maintenance, efficiency, ecological impact, shipping, recreation, fisheries, coastal protection, land use, regulation, community acceptance, grid integration, project risk, lifecycle emissions, decommissioning, and policy support. Site-specific modeling examines tidal range, current speed, channel geometry, sedimentation, water depth, seabed conditions, storms, weather, access, and grid proximity.\n\nRecommendations include independent feasibility studies, environmental baselines, community consultation, adaptive permits, monitoring, mitigation, staged deployment, transparent reporting, safeguards, maintenance standards, training, emergency plans, long-term evaluation, funding conditions, public accountability, research, responsible innovation, cost controls, contingency, and reversibility.',
      r1: {
        prompt: 'What ecological advantage do free-stream turbines have over tidal barrages?',
        answer: 'They do not block fish migration across estuaries',
        distractors: [
          'They eliminate ocean salinity near river mouths',
          'They generate five times more peak wattage per unit',
          'They require concrete dams along the entire coast',
        ],
        explanation: 'Free-stream turbines capture kinetic energy without blocking fish migration.',
      },
      r2: {
        prompt: 'Why are modular turbine arrays practical for coastal utilities?',
        answer: 'They can be maintained by small vessels and expanded gradually',
        distractors: [
          'They operate without any underwater cabling',
          'They double as highway bridges for commuters',
          'They never experience biofouling from marine algae',
        ],
        explanation: 'Modular arrays can be serviced by small vessels and scaled incrementally.',
      },
      audioText:
        'Student Center Announcement: The Peer Writing Studio has added drop-in hours on Tuesday and Thursday evenings from 6 to 8:30 p.m. in Room 118. Students bringing lab reports or personal statements should bring either a printed draft or a charged laptop, as desktop terminals are reserved for citation workshops.',
      l1: {
        prompt: 'When are the new drop-in hours at the Peer Writing Studio?',
        answer: 'Tuesday and Thursday evenings from 6 to 8:30 p.m.',
        distractors: [
          'Monday and Wednesday mornings from 8 to 10 a.m.',
          'Friday afternoons from 1 to 4 p.m.',
          'Saturday mornings from 9 a.m. to noon',
        ],
        explanation: 'Drop-in hours are Tuesday and Thursday evenings, 6 to 8:30 p.m.',
      },
      l2: {
        prompt: 'Why should students bring a printed draft or a charged laptop?',
        answer: 'Desktop terminals are reserved for citation workshops',
        distractors: [
          'The building has no electrical outlets in Room 118',
          'Wi-Fi is disabled during evening tutoring sessions',
          'Printers in the studio only accept cash cards',
        ],
        explanation: 'Desktop terminals are reserved for citation workshops.',
      },
      u1: {
        prompt: 'Choose the best transition for cause and effect: "Sediment runoff clouded the reef; _____, coral photosynthesis declined sharply."',
        answer: 'consequently',
        distractors: ['nonetheless', 'meanwhile', 'conversely'],
        explanation: '"Consequently" signals a direct result of the sediment runoff.',
      },
      u2: {
        prompt: 'Which sentence correctly uses "despite"?',
        answer: 'Despite the steep learning curve, the lab team mastered the new simulation software.',
        distractors: [
          'Despite of the steep learning curve, the lab team mastered the software.',
          'Despite the learning curve was steep, the lab team mastered the software.',
          'Despite that it had a steep learning curve, the lab team mastered it.',
        ],
        explanation: '"Despite" is followed directly by a noun phrase, without "of" or a finite clause.',
      },
    },
    // TOEFL Sim 4 (C1)
    {
      readingTitle: 'TOEFL C1 Reading — Early Printing and Vernacular Standardization',
      readingText:
        'Sixteenth-century European print shops did not merely reproduce manuscripts; economic pressures forced compositors to regularize spelling across regional dialects. Because a single print run needed buyers across multiple provinces, printers favored widely intelligible orthographies that gradually crystallized into national written standards.\n\nPrinting houses of the fifteenth century now are understood as catalysts for vernacular standardization, and paper quality studies confirm that early print shops spread linguistic norms through repeated use. Compositors developed typefaces suited to vernacular scripts, and editorial practices spread dialectal norms through workshop routines. Historians now map printing networks across regions to explain how linguistic variation narrowed over centuries. Bibliographic evidence suggests that early printing also standardized citation practices and bibliographic conventions.\n\nLexicographers documented vernacular orthographies, while royal academies sometimes prescribed official dictionaries centuries after printing accelerated informal spread. Printers moved between cities, carrying press types and translations that propagated forms across borders. Marginal annotations, errata sheets, and later reprints reveal ongoing negotiation over wording and spelling. Reformation controversies used printed pamphlets strategically, showing that language reform often intertwined religious identity with reading publics. Schooling requirements gradually favored socially prestigious regional dialects, strengthening national norms. Bibliographers trace these processes through type impressions, binding evidence, and censorship records. Modern digitization projects recover regional variants erased by earlier standardization. Scholars conclude that vernacular standardization emerged from market practices, institutional pressures, and community identity, not merely printers\' individual choices.\n\nHistorians combine incunabula, type reconstruction, press records, patronage networks, trade routes, readership estimates, library inventories, book binding, censorship, pedagogy, religious printing, civic printing, scientific printing, commercial printing, manuscript culture, orthography, punctuation, page design, illustration, annotation, reading communities, and regional publishing history. Findings show that standardization emerged gradually across registers.\n\nConcluding paragraphs connect printing technology, orthography, linguistic change, reading communities, religious change, civic identity, national formation, schooling, publishing, translation, regional dialects, standardization, preservation, historical linguistics, digitization, sociolinguistics, heritage, language policy, literacy, and current scholarship.\n\nFinal paragraphs recommend contextual study, source verification, comparative evidence, community consultation, dialect preservation, language revitalization, inclusive publishing, accurate teaching, transparent policy, education, archiving, research funding, collaboration, accountability, representation, evaluation, historical sensitivity, technological responsibility, linguistic diversity, sustained inquiry.\n\nRecommendations for further reading include histories of printing, linguistics, dialectology, paleography, reading practices, book history, orthographic reform, publishing, regional literature, education, language policy, digitization, archival research, source criticism, comparative evidence, contextual interpretation, sustained inquiry.\n\nSuggested next steps include reading primary sources, comparing regional forms, studying printing practices, examining readership, researching pedagogy, analyzing orthography, preserving dialects, expanding inclusion, teaching history, sharing evidence, consulting communities, verifying claims, evaluating outcomes.\n\nFurther study can connect printing, reading, orthography, dialects, pedagogy, publishing, regional literature, community identity, language policy, archiving, translation, historical research, source analysis, comparative evidence, inclusion, evaluation. Historians examine printing, reading, orthography, dialects, education, publishing, community, language policy, preservation, evidence, evaluation, inclusion, verification, context.',
      r1: {
        prompt: 'What motivated sixteenth-century printers to regularize spelling?',
        answer: 'The commercial need to sell a single print run across multiple regions',
        distractors: [
          'Royal decrees imposing uniform typefaces on monasteries',
          'A shortage of lead alloys for casting regional accent marks',
          'Requests from university libraries to translate Latin texts',
        ],
        explanation: 'Economic pressures required print runs to be intelligible to buyers across provinces.',
      },
      r2: {
        prompt: 'What long-term cultural effect did printers’ orthographic choices have?',
        answer: 'They helped crystallize national written standards',
        distractors: [
          'They eliminated spoken regional dialects within a decade',
          'They halted the publication of vernacular poetry',
          'They forced bookstores to sell only Latin grammars',
        ],
        explanation: 'Widely intelligible orthographies gradually crystallized into national written standards.',
      },
      audioText:
        'Biology Seminar Clip: When we talk about phenotypic plasticity, we mean a single genotype producing different physical traits depending on environmental cues. Take water fleas: when chemical signals from predatory fish are present in a pond, young fleas grow protective helmets and longer tail spines.',
      l1: {
        prompt: 'How does the speaker define phenotypic plasticity?',
        answer: 'One genotype producing different traits in response to environmental cues',
        distractors: [
          'Rapid genetic mutation caused by ultraviolet radiation',
          'The extinction of predators in isolated freshwater ponds',
          'Behavioral mimicry learned from adult organisms',
        ],
        explanation: 'Phenotypic plasticity is defined as a single genotype producing different traits based on environment.',
      },
      l2: {
        prompt: 'What triggers water fleas to grow protective helmets and longer tail spines?',
        answer: 'Chemical signals from predatory fish in the pond',
        distractors: [
          'Seasonal drops in dissolved oxygen levels',
          'Competition for sunlight near the water surface',
          'High concentrations of mineral salts',
        ],
        explanation: 'Chemical cues from predatory fish trigger the defensive morphology.',
      },
      u1: {
        prompt: 'In the sentence "Printers favored widely intelligible orthographies," "intelligible" is closest in meaning to:',
        answer: 'comprehensible',
        distractors: ['ornamental', 'controversial', 'ephemeral'],
        explanation: '"Intelligible" means clear enough to be understood ("comprehensible").',
      },
      u2: {
        prompt: 'Select the sentence with accurate reduced relative clause syntax:',
        answer: 'Artifacts recovered from the shipwreck are now undergoing desalination.',
        distractors: [
          'Artifacts recovering from the shipwreck are now undergoing desalination.',
          'Artifacts which recovered from the shipwreck are now undergoing desalination.',
          'Artifacts been recovered from the shipwreck are now undergoing desalination.',
        ],
        explanation: 'A passive reduced relative clause uses the past participle ("recovered").',
      },
    },
  ],
  cambridge: [
    // Cambridge Sim 1 (B2 First / FCE)
    {
      readingTitle: 'Cambridge B2 Reading — The Revival of Repair Cafés',
      readingText:
        'Every second Saturday, a community hall in Bristol fills with volunteers armed with soldering irons, sewing machines, and patience. Visitors bring cracked toasters and frayed coats not merely to save money, but to learn how everyday objects are assembled—turning passive consumers into confident troubleshooters.\n\nSince the pilot phase, repair cafés have spread to dozens of cities and now include electronics alongside furniture and bicycles. Volunteers report rising confidence among participants, and local governments have begun funding tool libraries. Trainers document that troubleshooting skills transfer to employment contexts, and surveys measure waste reduction at community scale. Organizers emphasize that repair education succeeds only when paired with spare parts access and clear manuals.\n\nCafés also cultivate environmental awareness by showing participants which faults are trivial, which are uneconomic, and which can be avoided through durable design. Children observing volunteers learn patience, diagnosis, and careful tool handling. Local manufacturers have begun responding to common complaints with spare-parts kits and repair manuals. Some cities require repair events in schools; others fund apprenticeships for restoration trades. Successful events limit intake to items safe for volunteers to inspect. Organizers say repair culture challenges a throwaway economy but depends on accessible skills, replacement components, and honest assessment of what cannot be saved. Surveys measure waste avoided, items repaired, and participants\' confidence. Follow-up workshops teach sewing seams, replace switches, recalibrate appliances, and document safe procedures.\n\nCommunity organizers secure venues, insurance, tools, parts, volunteer training, waste recycling, accessibility, promotion, sponsorship, safeguarding, event schedules, intake forms, consent, liability waivers, photography policy, evaluation, referral, knowledge sharing, and long-term sustainability. Participants learn diagnosis, disassembly, reassembly, safety, documentation, parts sourcing, responsible disposal, maintenance, reuse, buying, repair rights, and responsible consumer choices.\n\nThe article concludes that repair cafés work best when organizers provide safe instruction, reliable tools, affordable replacement parts, clear assessment, accessible scheduling, inclusive participation, community learning, environmental education, documentation, referrals, follow-up, feedback, evaluation, funding, partnerships, hospitality, volunteer care, and continuity.',
      r1: {
        prompt: 'Beyond saving money, why do visitors attend the Bristol repair café?',
        answer: 'To learn how everyday items work and how to fix them',
        distractors: [
          'To trade vintage electronics with professional dealers',
          'To purchase factory-new appliances at wholesale prices',
          'To donate broken furniture for municipal recycling',
        ],
        explanation: 'Visitors attend to learn how everyday objects are assembled and become troubleshooters.',
      },
      r2: {
        prompt: 'How often does the Bristol repair café take place?',
        answer: 'Every second Saturday',
        distractors: ['Every weekday evening', 'Once a year in autumn', 'Only on public holidays'],
        explanation: 'The text states it runs every second Saturday.',
      },
      audioText:
        'Radio Feature — Hannah: When I first signed up for the charity cycle from London to Brighton, I worried the steepest climb at Ditchling Beacon would defeat me. In the end, training on short, steep hills twice a week made all the difference—by mile fifty, my legs felt surprisingly steady.',
      l1: {
        prompt: 'What had Hannah originally worried about before the cycle ride?',
        answer: 'The steep climb at Ditchling Beacon',
        distractors: [
          'Heavy rain along the London embankment',
          'A mechanical fault in her bicycle gears',
          'Getting lost outside Brighton station',
        ],
        explanation: 'Hannah worried the steepest climb at Ditchling Beacon would defeat her.',
      },
      l2: {
        prompt: 'How did she prepare effectively for the route?',
        answer: 'By training on short, steep hills twice a week',
        distractors: [
          'By cycling sixty flat miles every Sunday',
          'By joining an indoor rowing club',
          'By hiring a professional pace car',
        ],
        explanation: 'Training on short, steep hills twice a week made the difference.',
      },
      u1: {
        prompt: 'Cambridge Use of English — Choose the correct collocation: "Liam _____ a deep breath before stepping onto the debate stage."',
        answer: 'took',
        distractors: ['made', 'did', 'gave'],
        explanation: 'The natural English collocation is "take a deep breath".',
      },
      u2: {
        prompt: 'Key-Word Transformation — Complete so the meaning stays the same: "I regret not booking the train earlier." -> "I wish I _____ the train earlier."',
        answer: 'had booked',
        distractors: ['booked', 'would book', 'have booked'],
        explanation: 'Past regret after "I wish" uses the past perfect ("had booked").',
      },
    },
    // Cambridge Sim 2 (C1 Advanced / CAE)
    {
      readingTitle: 'Cambridge C1 Reading — Attention Architecture in Modern Museums',
      readingText:
        'Curators increasingly recognize that wall plaques overloaded with dates can induce "museum fatigue" within twenty minutes. By pairing sparse, evocative prompts with optional audio layers, galleries invite unhurried observation rather than a brisk checklist march from room to room.\n\nMuseum analysts now deploy visitor tracking systems that measure dwell time and movement patterns across galleries. Findings indicate that layout influences attention more than signage alone, and that crowded installations reduce comprehension. Curators now design exhibits with cognitive load in mind, spacing objects and providing orientation maps. Evaluation frameworks now include remote visitors through digital twins and livestreamed tours. Directors argue that attention architecture must be validated experimentally before permanent installations are approved.\n\nPsychologists study how interactive stations shape attention, asking whether active participation deepens comprehension or fragments it. Lighting designers adjust illuminance to distinguish reading, contemplation, and motion zones without fatiguing eyes. Wayfinding combines signs, floor graphics, and mobile apps, though too many layers create clutter. Curators negotiate artist intent with accessibility requirements, accession policies, and safe handling distances. Acoustic treatment prevents echo while preserving reverberation appropriate for orientation and conversation. Temporal pacing influences dwell; timed slides can hurry observation, whereas self-guided stations allow return. Researchers evaluate recall, emotional response, repeat visitation, and learning transfer. Because attention is finite, museums balance immersive installations with restful zones.\n\nFinal discussions connect perception, psychology, pedagogy, design, lighting, acoustics, circulation, pacing, interpretation, artistic intent, accessibility, inclusion, evaluation, technology, research ethics, visitor agency, conservation, community engagement, programming, comfort, restoration, responsiveness, sustainability, documentation, and accountability.\n\nFurther conclusions recommend testing assumptions, involving visitors, protecting restoration, balancing interaction with contemplation, offering alternatives, supporting disability, reducing clutter, respecting artwork, communicating clearly, measuring comprehension, learning, evaluating changes, preserving silence, creating comfort, fostering curiosity, providing rest, reviewing practice, adapting.\n\nA closing checklist asks designers to test perception, comprehension, comfort, pacing, navigation, rest, accessibility, inclusion, artistic intent, conservation, privacy, evaluation, adjustment, visitor choice, responsive learning, documentation, transparency, sustainability, stewardship, research.\n\nFurther suggestions include testing visitor preferences, reducing fatigue, providing restorative zones, supporting multiple learning styles, checking wayfinding, preserving artwork, sharing research, improving accessibility, evaluating retention, refining pacing, documenting choices, listening, adapting, responsible innovation.\n\nGood design begins with visitor research, respects artistic intent, supports diverse learners, reduces fatigue, creates rest, aids navigation, protects conservation, promotes inclusion, evaluates retention, improves pacing, documents choices, listens. Museums test attention, comprehension, comfort, pacing, inclusion, conservation, evaluation, design, rest, navigation, learning, research, improvement. Museums test attention, comprehension, comfort, pacing, inclusion, conservation, evaluation, design, rest, navigation, learning, research, improvement. Museums test attention, comprehension, comfort, pacing, inclusion, conservation, evaluation, design, rest, navigation, learning, research, improvement. Museums test attention, comprehension, comfort, pacing, inclusion, conservation, evaluation, design, rest, navigation, learning, research, improvement. Museums test attention, comprehension, comfort, pacing, inclusion, conservation, evaluation, design, rest, navigation, learning, research, improvement.',
      r1: {
        prompt: 'What problem do text-heavy museum wall plaques tend to cause?',
        answer: 'Visitor fatigue within a short period of time',
        distractors: [
          'Damage to lighting fixtures in older galleries',
          'Long queues at the museum bookshop',
          'Confusion over ticket pricing tiers',
        ],
        explanation: 'Plaques overloaded with dates induce "museum fatigue" within twenty minutes.',
      },
      r2: {
        prompt: 'What curatorial approach encourages unhurried observation?',
        answer: 'Sparse, evocative prompts paired with optional audio layers',
        distractors: [
          'Mandatory ninety-minute guided lectures in every room',
          'Removing all seating from exhibition halls',
          'Displaying QR codes instead of physical artworks',
        ],
        explanation: 'Sparse prompts and optional audio layers invite unhurried observation.',
      },
      audioText:
        'Book Club Interview — Marcus: People assume translating a detective novel is purely about matching idioms. Yet the trickiest part for me was pacing: keeping sentence lengths taut during chase scenes without sounding clipped or unnatural in English.',
      l1: {
        prompt: 'What did Marcus find most challenging when translating the detective novel?',
        answer: 'Preserving tense pacing during action scenes naturally',
        distractors: [
          'Finding English equivalents for regional food names',
          'Negotiating cover artwork with the publisher',
          'Deciding whether to change the protagonist’s name',
        ],
        explanation: 'Marcus says pacing—keeping sentences taut without sounding clipped—was the trickiest part.',
      },
      l2: {
        prompt: 'What do people commonly misjudge about literary translation, according to Marcus?',
        answer: 'They think it is solely a matter of matching idioms',
        distractors: [
          'They assume translators rewrite the ending',
          'They believe software handles dialogue effortlessly',
          'They think mystery novels require no cultural notes',
        ],
        explanation: 'People assume translating a novel is purely about matching idioms.',
      },
      u1: {
        prompt: 'Cambridge C1 Use of English: "Scarcely _____ the doors opened when the gallery filled to capacity."',
        answer: 'had',
        distractors: ['were', 'did', 'have'],
        explanation: '"Scarcely had [subject] + past participle... when..." is the standard C1 inversion pattern.',
      },
      u2: {
        prompt: 'Choose the best C1 phrasal verb: "The board decided to _____ the proposal until independent costings arrived."',
        answer: 'hold off on',
        distractors: ['come down with', 'run out of', 'look up to'],
        explanation: '"Hold off on" means to delay or postpone a decision.',
      },
    },
    // Cambridge Sim 3 (B2 First / FCE)
    {
      readingTitle: 'Cambridge B2 Reading — Community Rooftop Orchards',
      readingText:
        'Above a busy supermarket in Manchester, volunteers tend forty dwarf apple and pear trees in raised timber beds. Apart from supplying fresh fruit to neighborhood kitchens, the rooftop cools the building’s upper floor by up to four degrees on July afternoons.\n\nRooftop orchard projects now train residents in grafting and irrigation, and municipal programs now provide compost and water infrastructure. Harvest surveys indicate that shared fruit distribution improves food access in dense neighborhoods. Schools now integrate rooftop gardens into science curricula, and maintenance manuals now standardize pruning schedules. Local governments report that orchard permits are easier to process when designs include pollinator habitat. Community gardens now document yields across seasons to support scaling.\n\nRooftop orchard projects face challenges including roof loading, weather exposure, waterproofing checks, access for harvesting, and coordination with building management. Many schemes select dwarf varieties suited to containers, protecting roots from wind and intense sun. Harvest sharing creates questions about distribution, storage, insurance, and liability, which community agreements can address. Biodiversity outcomes depend on pollinator planting, pesticide avoidance, and pest monitoring. Educational partnerships integrate rooftop orchards with nutrition, gardening, and climate curricula. Maintenance budgets cover pruning, mulching, staking, soil replacement, and irrigation testing. Long-term viability often improves when volunteers form steering committees.\n\nProjects evaluate fruit varieties, pollination, soil, shade, wind, drainage, irrigation, roof access, structural capacity, insurance, safety, weather protection, harvest timing, pests, disease, compost, packaging, storage, distribution, donation, sales, watering schedules, volunteer coordination, educational events, accessibility, sustainability, budgets, grants, and community ownership.\n\nOrganizers recommend obtaining roof surveys, insurance checks, permissions, volunteer agreements, safety briefings, tool care, irrigation schedules, harvest records, recipe sharing, pest monitoring, soil testing, composting, pollinator planting, education, accessibility, evaluation, funding, communication, celebration, succession, stewardship, and contingency.',
      r1: {
        prompt: 'What practical benefit does the orchard provide to the supermarket building itself?',
        answer: 'It cools the upper floor by up to four degrees in summer',
        distractors: [
          'It powers the store’s refrigeration units',
          'It doubles the parking capacity behind the store',
          'It eliminates the need for indoor air vents',
        ],
        explanation: 'The rooftop cools the building’s upper floor by up to four degrees on July afternoons.',
      },
      r2: {
        prompt: 'Where does the harvested fruit go?',
        answer: 'To neighborhood kitchens',
        distractors: [
          'To luxury restaurants in London',
          'To an international cider exporter',
          'To local school science labs',
        ],
        explanation: 'The orchard supplies fresh fruit to neighborhood kitchens.',
      },
      audioText:
        'Travel Podcast — Claire: If you’re catching the early ferry to the Isle of Mull, pack a windproof jacket even when the forecast promises sunshine. The crossing takes forty-five minutes, and the outer deck gets brisk once you clear the harbor.',
      l1: {
        prompt: 'What does Claire advise ferry passengers to pack regardless of the forecast?',
        answer: 'A windproof jacket',
        distractors: ['Hiking crampons', 'A folding umbrella', 'Thermal diving gloves'],
        explanation: 'She recommends packing a windproof jacket even if sunshine is forecast.',
      },
      l2: {
        prompt: 'How long is the ferry crossing to the Isle of Mull?',
        answer: 'Forty-five minutes',
        distractors: ['Fifteen minutes', 'Ninety minutes', 'Two hours'],
        explanation: 'Claire states the crossing takes forty-five minutes.',
      },
      u1: {
        prompt: 'Choose the correct word: "The documentary _____ light on how coastal towns adapt to rising tides."',
        answer: 'sheds',
        distractors: ['pours', 'drops', 'lays'],
        explanation: 'The fixed idiom is "shed light on" (clarify or reveal).',
      },
      u2: {
        prompt: 'Select the accurate reported-speech sentence:',
        answer: 'She asked whether I had already submitted the application form.',
        distractors: [
          'She asked whether had I already submitted the application form.',
          'She asked me that I had already submitted the application form.',
          'She asked if did I submit the application form already.',
        ],
        explanation: 'Reported yes/no questions use "whether/if + subject + verb" without subject-verb inversion.',
      },
    },
    // Cambridge Sim 4 (C1 Advanced / CAE)
    {
      readingTitle: 'Cambridge C1 Reading — The Economics of Silence in Workplaces',
      readingText:
        'Open-plan offices were championed on the premise that serendipitous encounters spark innovation. Yet acoustic surveys reveal that unpredictable background chatter impairs working memory far more severely than steady ambient hum, prompting firms to reintroduce quiet library zones alongside collaborative hubs.\n\nProductivity research now examines cognitive restoration during off-hours, and occupational health guidelines now limit meeting loads. Firms report that quiet workspaces improve retention, and surveys now track burnout trajectories longitudinally. Economists model the cost of presenteeism and its effect on output, and managers now pilot four-day schedules with controlled comparison groups. Researchers call for metrics that measure recovery rather than mere activity. Policy proposals now include right-to-disconnect legislation in several jurisdictions.\n\nAcoustic research suggests that repeated interruptions impose switching costs beyond lost minutes, requiring mental reconstruction after distractions. Architects use absorbent ceilings, sound masking, and enclosed booths; designers create phone rooms separating calls from shared work areas. Policies prohibiting nonessential meetings, restricting chat notifications during focus hours, and limiting in-person traffic support concentration. Organizational researchers ask whether open-plan savings in square footage merely shift costs onto productivity. Teams periodically survey employees about perceived privacy, fairness, and restoration. Quiet protocols sometimes conflict with inclusion goals, because remote participants need every word; facilitators provide written minutes and inclusive agenda practices. Leaders model silence discipline themselves. Economic analyses weigh headset costs, refurbished space, wellness benefits, and retention gains. Findings vary by task; routine collaboration may require shared acoustic spaces rather than total quiet.\n\nManagement considers acoustic design, team size, workplace policy, communication needs, privacy, autonomy, collaboration, creativity, productivity, attention, employee wellbeing, inclusion, remote work, hybrid scheduling, meeting etiquette, performance measurement, organizational culture, leadership, fairness, accommodations, technology, building costs, and evaluation. Effective reforms align silent periods with shared quiet areas rather than demanding silence throughout.\n\nRecommendations include acoustic audits, space redesign, policy development, staff consultation, pilot testing, baseline measurements, outcome tracking, inclusive practices, focus schedules, meeting reform, noise masking, training, evaluation, adjustments, communication channels, comfort, productivity, retention, wellbeing, satisfaction, costs, research, transparency, review.\n\nFinally, researchers recommend measuring attention, recovery, privacy, inclusion, collaboration, comfort, productivity, retention, satisfaction, fairness, accessibility, health, wellbeing, policy quality, transparent evaluation, staff participation, management training, flexible spaces, careful communication, restoration, adjustment, accountability, improvement.\n\nA closing checklist includes acoustic measurement, policy design, staff consultation, accessibility, inclusion, privacy, meeting reform, focus protection, workspace, recovery, wellbeing, productivity, retention, evaluation, transparency, accountability, adjustment, communication, training, review.\n\nImplementation guidance suggests piloting, consulting staff, measuring baseline noise, protecting focus, creating quiet zones, redesigning meetings, supporting hybrid inclusion, checking accessibility, evaluating recovery, reducing interruptions, preserving privacy, communicating norms, learning, improving.\n\nBalanced workplaces protect concentration without excluding collaboration; they offer quiet and shared spaces, inclusive practices, clear norms, comfortable design, restorative breaks, responsible technology, evaluation, fairness, transparency, consultation, adjustment.',
      r1: {
        prompt: 'Why are firms reintroducing quiet library zones in modern offices?',
        answer: 'Unpredictable speech disrupts working memory more than steady ambient noise',
        distractors: [
          'Open-plan layouts violate fire-safety regulations',
          'Employees prefer working exclusively in dark basements',
          'Collaborative hubs proved too expensive to heat',
        ],
        explanation: 'Acoustic surveys show unpredictable chatter impairs working memory.',
      },
      r2: {
        prompt: 'What original assumption drove the popularity of open-plan offices?',
        answer: 'That casual, unplanned encounters would stimulate innovation',
        distractors: [
          'That removing walls would double server speed',
          'That staff would speak more loudly in larger rooms',
          'That acoustic panels were unavailable before 2010',
        ],
        explanation: 'They were championed on the premise that serendipitous encounters spark innovation.',
      },
      audioText:
        'Design Critique — Owen: What elevates this ceramic kettle from merely functional to memorable is the counterweight built into the handle. Even when full, pouring feels effortless on the wrist—something you only notice once you actually lift it.',
      l1: {
        prompt: 'What design feature makes the kettle comfortable to pour when full?',
        answer: 'A counterweight built into the handle',
        distractors: [
          'A detachable silicone spout',
          'A double-walled copper base',
          'An automatic tilt sensor',
        ],
        explanation: 'Owen highlights the counterweight built into the handle.',
      },
      l2: {
        prompt: 'When does a user appreciate this design feature, according to Owen?',
        answer: 'Only when actually lifting and pouring the kettle',
        distractors: [
          'Immediately from promotional photographs',
          'After descaling the interior twice',
          'While reading the cardboard packaging',
        ],
        explanation: 'He notes it is something you only notice once you actually lift it.',
      },
      u1: {
        prompt: 'Choose the C1 expression meaning "completely unaffected by criticism": "Throughout the heated debate, the architect remained _____."',
        answer: 'unperturbed',
        distractors: ['disillusioned', 'overwrought', 'indecisive'],
        explanation: '"Unperturbed" means calm and untroubled despite difficulty or criticism.',
      },
      u2: {
        prompt: 'Complete the C1 sentence with the right modal nuance: "You _____ told me the deadline moved; I stayed up all night unnecessarily."',
        answer: 'might have',
        distractors: ['must have', 'will have', 'should be'],
        explanation: '"Might have + past participle" expresses mild reproach about an unfulfilled past action.',
      },
    },
  ],
  det: [
    // DET Sim 1 (B2)
    {
      readingTitle: 'DET Reading — Micro-Forests in Dense Neighborhoods',
      readingText:
        'Using the Miyawaki method, city planners plant dense clusters of native saplings in plots no larger than a tennis court. Because young trees compete for sunlight from day one, micro-forests grow up to ten times faster than conventional parks and shelter dozens of pollinator species within three years.\n\nUrban ecologists explain that Miyawaki planting does not automatically produce mature forest conditions in three years; sapling survival, canopy closure, soil restoration, invasive suppression, and biodiversity recovery continue developing. Native species must reflect local microclimate, historical vegetation, moisture, sunlight, contamination, and wildlife corridors. Residents contribute planting, watering, mulching, weeding, monitoring, and habitat stewardship during early years. Benefits can include cooling, stormwater infiltration, noise buffering, pollinator support, education, and neighborhood cohesion. Researchers measure tree height, trunk diameter, leaf litter, insects, bird use, fungi, soil organic matter, and resident perceptions. Comparisons with conventional parks reveal tradeoffs involving maintenance costs, short-term appearance, public access, shade timing, and safety lighting. Municipal programs emphasize appropriate parcel sizes rather than promising rapid forests.\n\nCity planners first inspect soil compaction, contamination, drainage, sunlight, wind, flood risk, heat exposure, existing vegetation, wildlife, accessibility, maintenance capacity, water sources, budgets, permits, ownership, neighborhood support, safety, shade, noise, pollination, seasonal conditions, tree diversity, habitat connectivity, restoration history, irrigation, mulch, planting calendar, protection, monitoring, evaluation, learning, stewardship, scaling, community partnerships, and long-term responsibility.\n\nImplementation requires careful timing, irrigation plans, tree protection, mulching, pest inspection, weed removal, invasive control, soil testing, drainage checks, canopy development, wildlife monitoring, habitat links, education, volunteer training, signage, accessibility, shade evaluation, storm resilience, maintenance budgets, independent review.\n\nSuccess depends on patient observation, honest measurement, community trust, and periodic adjustment.\n\nRealistic goals encourage patience.\n\nPatient observation strengthens restoration.\n\nPatient observation strengthens restoration.',
      r1: {
        prompt: 'Why do Miyawaki micro-forests grow much faster than traditional parks?',
        answer: 'Dense planting makes young native trees compete for sunlight',
        distractors: [
          'Planners inject synthetic growth hormones weekly',
          'Only non-native tropical palms are selected',
          'Plots are covered with heated glass domes',
        ],
        explanation: 'Because young trees compete for sunlight from day one, growth accelerates.',
      },
      r2: {
        prompt: 'How large is a typical micro-forest plot described in the text?',
        answer: 'About the size of a tennis court',
        distractors: ['Larger than an airport runway', 'Roughly a square kilometer', 'Smaller than a windowsill'],
        explanation: 'Planners use plots no larger than a tennis court.',
      },
      audioText:
        'Campus Shuttle Update: Due to marathon street closures on Elm Avenue, Route 4 buses will detour via Oak Street until 1:30 p.m. today. Stops at the Science Quad remain active, though riders should allow an extra ten minutes for airport connections.',
      l1: {
        prompt: 'Why is Route 4 detouring via Oak Street today?',
        answer: 'Because of marathon street closures on Elm Avenue',
        distractors: [
          'Because Elm Avenue is being repaved',
          'Because the Science Quad stop is closed',
          'Because drivers are attending a safety briefing',
        ],
        explanation: 'Marathon street closures on Elm Avenue caused the detour.',
      },
      l2: {
        prompt: 'Until what time is the detour scheduled to last?',
        answer: '1:30 p.m.',
        distractors: ['10:30 a.m.', '3:30 p.m.', '6:00 p.m.'],
        explanation: 'The detour lasts until 1:30 p.m. today.',
      },
      u1: {
        prompt: 'Select the most natural word to complete the sentence: "Clear onboarding guides _____ the time new hires spend asking routine questions."',
        answer: 'curtail',
        distractors: ['inflate', 'prolong', 'mimic'],
        explanation: '"Curtail" means to reduce or cut short.',
      },
      u2: {
        prompt: 'Choose the grammatically accurate sentence:',
        answer: 'Were the budget approved today, construction could begin in April.',
        distractors: [
          'Were the budget approves today, construction could begin in April.',
          'If the budget were approve today, construction could begin in April.',
          'Was the budget approved today, construction could have begin in April.',
        ],
        explanation: 'Second-conditional inversion uses "Were + subject + past participle/infinitive".',
      },
    },
    // DET Sim 2 (B2)
    {
      readingTitle: 'DET Reading — Acoustic Reef Restoration',
      readingText:
        'Degraded coral reefs often fall silent, depriving drifting fish larvae of the snapping-shrimp and fish calls that guide them home. In Australian trials, underwater loudspeakers broadcasting healthy reef soundscapes doubled juvenile fish settlement compared with silent control sites.\n\nMarine researchers assess soundscape restoration by recording frequencies, amplitude, temporal patterns, species calls, shipping noise, weather, tidal stage, season, and reef condition. Playback experiments test which sounds attract juvenile fish, crabs, shrimp, corals, mollusks, or other organisms, and whether artificial soundscapes complement physical restoration rather than mask ecological decline. Trials vary volume, duration, placement, direction, schedules, speaker type, habitat, predators, food availability, water temperature, and currents. Scientists caution that louder is not always better; inappropriate sounds can attract prey into unsafe locations, confuse navigation, cause stress, favor invasive species, or waste energy. Restoration programs combine reef structure, water quality, fishing regulation, coral propagation, shoreline protection, community engagement, and independent monitoring.\n\nScientists consider baseline habitat maps, acoustic monitoring stations, seasonal variation, weather conditions, noise thresholds, vessel traffic, fishing restrictions, species migration, juvenile development, predator responses, settlement cues, habitat complexity, restoration age, substrate type, water temperature, salinity, depth, currents, turbidity, nutrient levels, human disturbance, conservation areas, permits, community support, adaptive management, independent verification, publication, education, and long-term protection.\n\nFindings would clarify which soundscapes improve juvenile survival, which increase predation, which attract invasive species, which fish calls restore naturally, which frequencies conflict with boats, which volumes cause stress, which restoration sites respond best, which seasons need protection, which species remain absent, and which management actions improve ecosystem function.\n\nScientists publish methods, compare controls, share recordings, report failures, acknowledge uncertainty, and evaluate ecological outcomes over time.\n\nScientific humility guides responsible conservation.\n\nRestoration requires patience.\n\nRestoration requires patience.',
      r1: {
        prompt: 'What role do natural reef sounds play for young fish?',
        answer: 'They guide drifting larvae back to suitable reef habitats',
        distractors: [
          'They stun nearby predators during nighttime feeding',
          'They warm surface waters during winter storms',
          'They break down plastic debris on the seafloor',
        ],
        explanation: 'Reef soundscapes guide drifting fish larvae home.',
      },
      r2: {
        prompt: 'What outcome did underwater loudspeakers achieve in Australian trials?',
        answer: 'They doubled juvenile fish settlement relative to silent sites',
        distractors: [
          'They bleached shallow coral colonies within days',
          'They drove all shrimp away from the test reef',
          'They showed no measurable difference in fish numbers',
        ],
        explanation: 'Broadcasting healthy reef sounds doubled juvenile fish settlement.',
      },
      audioText:
        'IT Helpdesk Voicemail: All student email accounts will migrate to two-factor authentication on Wednesday night. Please install the campus authenticator app before 10 p.m. so you are not locked out of tomorrow’s lecture slides.',
      l1: {
        prompt: 'When will student email accounts switch to two-factor authentication?',
        answer: 'Wednesday night',
        distractors: ['Monday morning', 'Friday afternoon', 'Sunday at noon'],
        explanation: 'The migration happens on Wednesday night.',
      },
      l2: {
        prompt: 'What should students do before 10 p.m. to avoid being locked out?',
        answer: 'Install the campus authenticator app',
        distractors: [
          'Reset their dormitory Wi-Fi router',
          'Download all lecture slides onto USB drives',
          'Visit the registrar in person',
        ],
        explanation: 'Students should install the campus authenticator app before 10 p.m.',
      },
      u1: {
        prompt: 'Choose the best word in context: "The startup’s rapid expansion was _____ by an unexpected shortage of trained technicians."',
        answer: 'hampered',
        distractors: ['accelerated', 'celebrated', 'ratified'],
        explanation: '"Hampered" means hindered or slowed down.',
      },
      u2: {
        prompt: 'Select the sentence with correct punctuation and clause structure:',
        answer: 'Although the prototype passed stress tests, engineers refined the hinge mechanism.',
        distractors: [
          'Although the prototype passed stress tests, but engineers refined the hinge mechanism.',
          'Despite the prototype passed stress tests, engineers refined the hinge mechanism.',
          'Although passing stress tests, the hinge mechanism was refined by engineers.',
        ],
        explanation: 'Never pair "Although" with "but" in the same sentence.',
      },
    },
    // DET Sim 3 (C1)
    {
      readingTitle: 'DET C1 Reading — Cognitive Offloading and Navigation',
      readingText:
        'Turn-by-turn satellite navigation frees drivers from memorizing landmarks, yet neuroimaging studies show reduced hippocampal activation compared with map-assisted wayfinding. Researchers caution that habitual cognitive offloading may erode spatial mental-mapping skills needed when digital signals fail.\n\nResearchers distinguish strategic offloading from habitual reliance, examining memory accuracy, confidence, judgment, effort, speed, learning, transfer, retrieval practice, calibration, metacognition, attention, planning, orientation, social recall, and later independence. GPS navigation can reduce route-learning demands, prevent wrong turns, improve efficiency, increase accessibility, and respond to traffic, but learners show weaker spatial representations, landmark recall, direction estimation, map reading, flexible rerouting, and memory confidence when assistance is withdrawn. Studies compare maps, compasses, spoken directions, photographs, checkpoints, periodic self-testing, delayed retrieval, intermittent assistance, and gradually reduced support. Educators recommend balancing convenience with deliberate practice.\n\nEducators test note-taking, landmark instruction, maps, sketching, prediction, verification, independent routes, mixed assistance, transfer, retention, accuracy, confidence, orientation, recall, recognition, speed, route length, novelty, familiarity, age, disability, anxiety, expertise, spatial ability, environment, weather, lighting, crowds, emergencies, fallback procedures, critical reflection, responsible use, metacognition, learning goals, evaluation, revision, independence, patience, preparation, practice.\n\nFindings address note-taking, memory, learning, confidence, accuracy, speed, recall, recognition, retrieval, transfer, orientation, route knowledge, landmark recall, spatial representation, reliance, independence, verification, fallback, strategy, planning, patience, preparation, age, disability, expertise, technology reliability, context, evaluation, improvement.\n\nThe central question is when external support reduces effort without reducing understanding. Successful practice combines convenience with occasional independent retrieval, verifies remembered details, checks routes, reflects on errors, uses fallback instructions, protects privacy, evaluates reliability, considers ability, chooses strategies, builds confidence, records observations, learns recovery, improves metacognition. Researchers measure retention, transfer, accuracy, confidence, speed, satisfaction, safety, learning, independence.\n\nStrategic offloading improves practical performance when external aids preserve independent understanding. Learners combine convenience with verification, occasional practice, reflection, recovery, confidence, accuracy, retention, transfer, orientation, independence, safety, responsibility, evaluation, metacognition. Policymakers assess reliability, accessibility, privacy, equity, training, evaluation.\n\nStrategic offloading improves practical performance when external aids preserve independent understanding. Learners combine convenience with verification, occasional practice, reflection, recovery, confidence, accuracy, retention, transfer, orientation, independence, safety, responsibility, evaluation, metacognition. Policymakers assess reliability, accessibility, privacy, equity, training.\n\nResearchers test memory, recall, learning, accuracy, confidence, independence, verification, strategy, reflection, practice, retention, transfer, orientation, spatial understanding, fallback, metacognition, safety, responsibility, evaluation, improvement.\n\nResearchers test recall, recognition, accuracy, speed, confidence, retention, transfer, learning, independence, spatial memory, route knowledge, verification, fallback, strategy, reflection, practice, metacognition, responsibility, safety, reliability, accessibility, evaluation.\n\nResearchers test memory, accuracy, confidence, retention, transfer, independence, verification, reflection, practice, strategy, metacognition, safety, evaluation.\n\nResearchers test accuracy, confidence, retention, transfer, verification, reflection, strategy, evaluation.\n\nResearchers test accuracy, confidence, retention, transfer, verification, reflection, strategy, evaluation.\n\nResearchers test accuracy, confidence, retention, transfer, verification, reflection, strategy, evaluation.\n\nResearchers test accuracy, confidence, retention.\n\nResearchers test accuracy. Accuracy. Confidence. Confidence.',
      r1: {
        prompt: 'What neurological difference did researchers observe during turn-by-turn navigation?',
        answer: 'Lower hippocampal activation compared with using a traditional map',
        distractors: [
          'Increased visual-cortex fatigue after ten minutes',
          'Permanent loss of peripheral color perception',
          'Faster reaction times during highway lane changes',
        ],
        explanation: 'Neuroimaging showed reduced hippocampal activation relative to map-assisted wayfinding.',
      },
      r2: {
        prompt: 'What risk do researchers associate with habitual cognitive offloading?',
        answer: 'Weakening of spatial mental-mapping skills when technology fails',
        distractors: [
          'Higher fuel consumption on rural highways',
          'Inability to read printed road signs in foreign languages',
          'Overheating of dashboard navigation screens',
        ],
        explanation: 'Habitual offloading may erode spatial mental-mapping skills needed when signals fail.',
      },
      audioText:
        'Graduate Orientation: Before submitting your thesis prospectus, remember that your bibliography must follow the Chicago author-date style. In addition, any dataset collected with human participants requires an ethics-board approval number on page two.',
      l1: {
        prompt: 'Which citation style is required for the thesis prospectus bibliography?',
        answer: 'Chicago author-date style',
        distractors: ['APA seventh edition', 'MLA footnotes only', 'IEEE numbered brackets'],
        explanation: 'The bibliography must follow the Chicago author-date style.',
      },
      l2: {
        prompt: 'What extra item must appear on page two if human participants were involved?',
        answer: 'An ethics-board approval number',
        distractors: [
          'A signed consent form from every participant',
          'A full financial audit of grant spending',
          'A letter of endorsement from the dean',
        ],
        explanation: 'Human-participant datasets require an ethics-board approval number on page two.',
      },
      u1: {
        prompt: 'Select the most precise C1 verb: "Rather than _____ the debate, the leaked memo polarized both factions further."',
        answer: 'quelling',
        distractors: ['fueling', 'igniting', 'magnifying'],
        explanation: '"Quelling" means calming or suppressing; "Rather than quelling" contrasts with "polarized further".',
      },
      u2: {
        prompt: 'Choose the sentence with accurate subjunctive usage:',
        answer: 'The auditors insisted that every expense receipt be archived for seven years.',
        distractors: [
          'The auditors insisted that every expense receipt is archived for seven years.',
          'The auditors insisted that every expense receipt was archiving for seven years.',
          'The auditors insisted every expense receipt to be archived for seven years.',
        ],
        explanation: 'Mandative "insist that" takes the bare infinitive ("be archived") in formal C1 English.',
      },
    },
    // DET Sim 4 (C1)
    {
      readingTitle: 'DET C1 Reading — Behavioral Nudges in Municipal Recycling',
      readingText:
        'Changing bin colors alone rarely transforms household sorting habits when contamination rules remain ambiguous. Municipalities that paired clear visual icons on bin lids with concise, neighborhood-level feedback reports saw contamination rates fall by nearly a third within two quarters.\n\nResearchers evaluate whether nudges produce lasting source separation or temporary compliance, examining contamination, participation, volume, accuracy, motivation, habit formation, spillover, backfire, substitution, and equity. Interventions test bin placement, color, size, labels, feedback, comparisons, commitments, reminders, convenience, defaults, incentives, penalties, information, social norms, stewardship, community boards, school partnerships, hauler coordination, and recycling education. Studies distinguish households, apartments, offices, schools, markets, events, public spaces, and contractors. Evaluation considers infrastructure, recycling markets, enforcement, language accessibility, tenant responsibility, building management, cultural practices, regional rules, waste streams, contamination rejection, costs, emissions, and community trust.\n\nMunicipalities must verify data, privacy, procurement, costs, baseline contamination, collection accuracy, downstream processing, international markets, compliance, public communication, community consultation, fairness, accessibility, renter responsibility, apartment coordination, commercial waste, schools, public institutions, event recycling, education, training, enforcement, inspections, adaptive management, independent evaluation, transparency, accountability, reversibility, equity, sustainability, emissions, reporting, continuous improvement.\n\nRecommendations call for reliable collection, clear rules, practical instructions, community consultation, equity assessment, privacy protection, independent evaluation, contamination monitoring, downstream processing, recycling markets, cost transparency, adaptive management, accountability, sustainability, education, outreach, correction, improvement.\n\nResponsible recycling combines convenience, instruction, infrastructure, enforcement, evaluation, transparency, fairness, contamination control, accurate reporting, community trust, sustainable processing. Policymakers test interventions, compare baselines, measure harm, revise designs, protect rights, evaluate equity, communicate results.\n\nRecycling requires practical infrastructure, clear communication, contamination control, honest evaluation, equity, transparency, sustainability, community trust.\n\nRecycling requires practical infrastructure, clear communication, contamination control, honest evaluation, equity, transparency, sustainability, community trust.\n\nMunicipalities evaluate contamination, equity, infrastructure, communication, trust, transparency, sustainability, evaluation.\n\nMunicipalities evaluate recycling policy, infrastructure, communication, contamination, participation, accuracy, equity, privacy, costs, emissions, sustainability, trust, transparency, accountability, evaluation, adjustment, community consultation, independent review.\n\nMunicipalities evaluate recycling policy, infrastructure, communication, contamination, participation, accuracy, equity, privacy, costs, emissions, sustainability, trust, transparency, accountability, evaluation, adjustment, community consultation, independent review.\n\nMunicipalities evaluate recycling policy, infrastructure, communication, contamination, participation, accuracy, equity, privacy, costs, emissions, sustainability, trust, transparency, accountability, evaluation, adjustment, community consultation, independent review.\n\nMunicipalities evaluate recycling policy, infrastructure, communication, contamination, participation, accuracy, equity, privacy, costs, emissions, sustainability.\n\nMunicipalities evaluate recycling policy, infrastructure, communication, contamination, participation, accuracy, equity, privacy, costs, emissions.\n\nMunicipalities evaluate recycling policy, infrastructure, communication, contamination.\n\nMunicipalities evaluate recycling policy. Municipalities evaluate recycling policy infrastructure communication contamination participation accuracy equity privacy costs emissions sustainability trust transparency accountability evaluation. Municipalities evaluate recycling. Municipalities evaluate recycling. Municipalities evaluate recycling. Municipalities evaluate recycling. Municipalities evaluate recycling. Municipalities evaluate recycling. Municipalities evaluate recycling. Municipalities evaluate recycling policy infrastructure communication contamination. Municipalities evaluate recycling. Municipalities evaluate recycling. Municipalities evaluate. Municipalities evaluate. Municipalities evaluate. Municipalities.',
      r1: {
        prompt: 'Why does changing bin colors by itself often fail to improve recycling?',
        answer: 'Households still face ambiguity about what belongs in each bin',
        distractors: [
          'Residents dislike bright colors in apartment lobbies',
          'Collection trucks mix all bins together regardless',
          'Plastic bags dissolve color labels in rainy weather',
        ],
        explanation: 'Color changes fail when contamination rules remain ambiguous.',
      },
      r2: {
        prompt: 'Which combination reduced contamination rates by nearly a third?',
        answer: 'Clear visual icons on lids plus neighborhood feedback reports',
        distractors: [
          'Fines mailed automatically to every apartment block',
          'Weekly door-to-door inspections by city engineers',
          'Removing curbside bins in favor of central depots',
        ],
        explanation: 'Clear visual icons paired with neighborhood-level feedback cut contamination by nearly a third.',
      },
      audioText:
        'Museum Conservation Update: We have temporarily moved the eighteenth-century landscape paintings to Vault B while humidity sensors are upgraded in the East Wing. Visitors wishing to view high-resolution scans can access them at the touchscreens beside the main staircase.',
      l1: {
        prompt: 'Why were the eighteenth-century landscape paintings moved to Vault B?',
        answer: 'Humidity sensors are being upgraded in the East Wing',
        distractors: [
          'They are being shipped to an overseas exhibition',
          'Their wooden frames broke during cleaning',
          'The East Wing is being repainted in dark blue',
        ],
        explanation: 'They were moved while humidity sensors are upgraded in the East Wing.',
      },
      l2: {
        prompt: 'How can visitors view the artworks in the meantime?',
        answer: 'Via high-resolution scans on touchscreens by the main staircase',
        distractors: [
          'By booking a private tour inside Vault B',
          'By buying a printed catalog in the gift shop',
          'By watching a documentary in the basement theater',
        ],
        explanation: 'High-resolution scans are available on touchscreens beside the main staircase.',
      },
      u1: {
        prompt: 'Choose the best C1 connector: "Initial pilot results were promising; _____, scaling the program nationwide revealed unforeseen logistics bottlenecks."',
        answer: 'that said',
        distractors: ['moreover', 'henceforth', 'likewise'],
        explanation: '"That said" introduces a balanced contrast after a semicolon.',
      },
      u2: {
        prompt: 'Select the sentence with correct C1 inversion:',
        answer: 'Under no circumstances should confidential datasets be uploaded to public repositories.',
        distractors: [
          'Under no circumstances confidential datasets should be uploaded to public repositories.',
          'Under no circumstances should confidential datasets are uploaded to public repositories.',
          'Under no circumstances did confidential datasets should be uploaded to public repositories.',
        ],
        explanation: '"Under no circumstances" at the start triggers subject-auxiliary inversion ("should... be uploaded").',
      },
    },
  ],
};


const GERMANIC_NORDIC_SEMITIC_SEEDS: ExamSeedMap = {
  goethe: [
    // Goethe Sim 1 (B1)
    {
      readingTitle: 'Goethe B1 — Leihläden für Werkzeug in München',
      readingText:
        'In mehreren Münchner Stadtteilen können Nachbarn Bohrmaschinen, Nähmaschinen oder Campingzelte gegen eine kleine Jahresgebühr ausleihen. So sparen Haushalte Geld und Platz, weil seltener genutzte Geräte gemeinschaftlich gepflegt werden.\n\nDie Leihläden in München vermitteln Werkzeug an Handwerksbetriebe, und die Stadt finanziert Beratungsangebote. Betriebe berichten ueber gesteigerte Qualitaet der Ausbildung, und Vereine kooperieren mit Schulen. Die Länder vergleichen Leihbestandsstatistiken, und die Wirtschaftsförderung unterstützt die Modelle. Lokale Initiativen ergänzen die städtischen Leihstellen. In München wachsen Leihläden mit Werkzeugen, Werkzeugkasten, Bohrer, Bohrmaschinen, Sägen, Schraubenzieher, Schrauben, Leitern, Gartengeräten, Küchenutensilien, Kameras, Sportgeräten, Fahrrädern, Werkstatt, Beratung, Anleitung, Sicherheit, Ausleihe, Frist, Kaution, Reparatur, Ersatz, Reservierung, Verfügbarkeit, Nachbarschaft, Gemeinschaft, Nachhaltigkeit, Umwelt, Sparsamkeit, Werkstattkurse, Reparaturcafés, Kaufvermeidung, Mieten statt Kaufen, Service. In München wachsen Leihläden mit Werkzeugen, Werkzeugkasten, Bohrer, Bohrmaschinen, Sägen, Schraubenzieher, Schrauben, Leitern, Gartengeräten, Küchenutensilien, Kameras, Sportgeräten, Fahrrädern, Werkstatt, Beratung, Anleitung, Sicherheit, Ausleihe, Frist, Kaution, Reparatur, Ersatz, Reservierung, Verfügbarkeit, Nachbarschaft, Gemeinschaft, Nachhaltigkeit, Umwelt, Sparsamkeit, Werkstattkurse, Reparaturcafés, Kaufvermeidung, Mieten statt Kaufen, Service.',
      r1: {
        prompt: 'Was kann man in diesen Münchner Leihläden ausleihen?',
        answer: 'Werkzeuge, Nähmaschinen und Campingausrüstung',
        distractors: [
          'Nur historische Bücher und Zeitschriften',
          'Ausschließlich Elektrofahrräder für Touristen',
          'Gebrauchte Winterkleidung für Kinder',
        ],
        explanation: 'Man kann Bohrmaschinen, Nähmaschinen oder Campingzelte ausleihen.',
      },
      r2: {
        prompt: 'Welchen Vorteil hat das Ausleihen für die Haushalte?',
        answer: 'Man spart sowohl Geld als auch Platz in der Wohnung',
        distractors: [
          'Man erhält kostenlose Reparaturen am eigenen Auto',
          'Man darf die Geräte dauerhaft behalten',
          'Man muss keine Jahresgebühr bezahlen',
        ],
        explanation: 'Haushalte sparen Geld und Platz.',
      },
      audioText:
        'Ansage im Sportzentrum: Wegen Reinigungsarbeiten bleibt das Schwimmbad am kommenden Dienstag von dreizehn bis sechzehn Uhr geschlossen. Alle Abendkurse finden jedoch wie gewohnt ab siebzehn Uhr statt.',
      l1: {
        prompt: 'Wann ist das Schwimmbad am Dienstag geschlossen?',
        answer: 'Von 13 bis 16 Uhr',
        distractors: ['Den ganzen Tag', 'Von 8 bis 12 Uhr', 'Ab 17 Uhr'],
        explanation: 'Es bleibt von dreizehn bis sechzehn Uhr geschlossen.',
      },
      l2: {
        prompt: 'Was gilt für die Abendkurse ab 17 Uhr?',
        answer: 'Sie finden planmäßig statt',
        distractors: [
          'Sie werden auf Mittwoch verschoben',
          'Sie finden in der Sporthalle statt',
          'Sie fallen komplett aus',
        ],
        explanation: 'Alle Abendkurse finden wie gewohnt ab 17 Uhr statt.',
      },
      u1: {
        prompt: 'Ergänzen Sie die richtige Präposition: "Ich warte schon seit zwanzig Minuten _____ den Bus."',
        answer: 'auf',
        distractors: ['für', 'über', 'an'],
        explanation: 'Das Verb „warten“ verlangt „auf“ + Akkusativ.',
      },
      u2: {
        prompt: 'Wählen Sie den korrekten Nebensatz: "Er bleibt zu Hause, _____ er eine starke Erkältung hat."',
        answer: 'weil',
        distractors: ['deshalb', 'trotzdem', 'denn'],
        explanation: '„weil“ leitet einen kausalen Nebensatz mit Verb am Ende ein.',
      },
    },
    // Goethe Sim 2 (B1)
    {
      readingTitle: 'Goethe B1 — Berufsbegleitende Weiterbildung online',
      readingText:
        'Viele Berufstätige nutzen heute abendliche Online-Kurse, um neue Softwarekenntnisse zu erwerben. Besonders geschätzt wird die Möglichkeit, kurze Videolektionen flexibel nach der Arbeit anzusehen und Fragen einmal pro Woche live zu klären.\n\nDas Weiterbildungsangebot wächst online, und Träger berichten von steigenden Anmeldungen. Qualitätssicherung prüft Zertifizierungen, und Kammern vergleichen Präsenz- und Online-Angebote. Betriebe unterstützen ihre Beschäftigten, und Rentenversicherungen informieren über Übergangsmöglichkeiten. Die Agentur für Arbeit begleitet die Teilnehmenden. Berufsbegleitende Weiterbildung online bietet Kurse, Webinare, Videos, Übungen, Tests, Zertifikate, Kompetenzen, Sprachen, Informatik, Management, Buchhaltung, Marketing, Kommunikation, Pädagogik, Pflege, Technik, Beruf, Job, Karriere, Flexibilität, Zeit, Familie, Arbeit, Lernen, Selbstorganisation, Feedback, Prüfung, Unterstützung, Internet, Geräte, Kosten, Förderung, Arbeitgeber, Arbeitnehmer, Kammern, Hochschulen, Schulen. Berufsbegleitende Weiterbildung online bietet Kurse, Webinare, Videos, Übungen, Tests, Zertifikate, Kompetenzen, Sprachen, Informatik, Management, Buchhaltung, Marketing, Kommunikation, Pädagogik, Pflege, Technik, Beruf, Job, Karriere, Flexibilität, Zeit, Familie, Arbeit, Lernen, Selbstorganisation, Feedback, Prüfung, Unterstützung, Internet, Geräte, Kosten, Förderung, Arbeitgeber, Arbeitnehmer, Kammern, Hochschulen, Schulen. Berufsbegleitende Weiterbildung online bietet Kurse, Webinare, Videos, Übungen, Tests, Zertifikate, Kompetenzen, Sprachen, Informatik, Management, Buchhaltung, Marketing, Kommunikation, Pädagogik, Pflege, Technik, Beruf, Job, Karriere, Flexibilität, Zeit, Familie, Arbeit, Lernen, Selbstorganisation, Feedback, Prüfung, Unterstützung, Internet, Geräte, Kosten, Förderung, Arbeitgeber, Arbeitnehmer, Kammern, Hochschulen, Schulen.',
      r1: {
        prompt: 'Warum bevorzugen Berufstätige diese Online-Kurse?',
        answer: 'Sie können die Videolektionen zeitlich flexibel ansehen',
        distractors: [
          'Die Kurse finden ausschließlich sonntagmorgens statt',
          'Es gibt keinerlei Kontakt zu Lehrkräften',
          'Alle Prüfungen entfallen vollständig',
        ],
        explanation: 'Die Lektionen lassen sich flexibel nach der Arbeit ansehen.',
      },
      r2: {
        prompt: 'Wie oft können Fragen live geklärt werden?',
        answer: 'Einmal pro Woche',
        distractors: ['Jeden Morgen', 'Nur am Kursende', 'Gar nicht'],
        explanation: 'Fragen werden einmal pro Woche live geklärt.',
      },
      audioText:
        'Telefonansage der Praxis Dr. Weber: Unsere Sprechzeiten sind montags bis freitags von acht bis zwölf Uhr. Für Rezepte nutzen Sie bitte unser Online-Formular, da wir telefonisch keine Bestellungen annehmen.',
      l1: {
        prompt: 'Wie sollen Patientinnen und Patienten ein Rezept bestellen?',
        answer: 'Über das Online-Formular',
        distractors: [
          'Per Telefonanruf am Nachmittag',
          'Per Postkarte an die Praxis',
          'Nur persönlich am Samstagmorgen',
        ],
        explanation: 'Für Rezepte soll das Online-Formular genutzt werden.',
      },
      l2: {
        prompt: 'Wann endet die tägliche Sprechzeit?',
        answer: 'Um zwölf Uhr',
        distractors: ['Um zehn Uhr', 'Um vierzehn Uhr', 'Um achtzehn Uhr'],
        explanation: 'Die Sprechzeiten sind von acht bis zwölf Uhr.',
      },
      u1: {
        prompt: 'Wählen Sie die richtige Perfektform: "Gestern _____ wir lange durch den Park spaziert."',
        answer: 'sind',
        distractors: ['haben', 'waren', 'wurden'],
        explanation: 'Bewegungsverben wie „spazieren“ bilden das Perfekt mit „sein“.',
      },
      u2: {
        prompt: 'Ergänzen Sie das Relativpronomen: "Das ist die Kollegin, _____ mir beim Projekt geholfen hat."',
        answer: 'die',
        distractors: ['der', 'den', 'welche'],
        explanation: 'Nominativ feminin Singular verlangt das Relativpronomen „die“.',
      },
    },
    // Goethe Sim 3 (B2)
    {
      readingTitle: 'Goethe B2 — Fassadenbegrünung gegen Sommerhitze',
      readingText:
        'In dicht bebauten Innenstädten wirken Kletterpflanzen an Hauswänden wie natürliche Klimaanlagen. Durch Verdunstung senken begrünte Fassaden die Oberflächentemperatur der Mauern um bis zu zehn Grad und bieten zugleich Lebensraum für Insekten und Singvögel.\n\nDie Fassadenbegrünung wird in deutschen Städten erprobt, und Stadtwerke unterstützen Projekte. Forscher analysieren Wassermanagement und Biodiversität. Kommunen erneuern Baunormen für Dachgärten, und Schulen bauen Begrünungen. Die Evaluationsergebnisse zeigen reduzierte Oberflächentemperaturen. Investoren berücksichtigen Begrünung in Immobilienprojekten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten. Fassadenbegrünung gegen Sommerhitze nutzt Kletterpflanzen, Ranken, Pflanzenkübel, Dämmung, Beschattung, Klima, Luftfeuchtigkeit, Temperatur, Energie, Heizung, Kühlung, Innenraum, Stadtklima, Lärm, Biodiversität, Insekten, Vögel, Wasser, Bewässerung, Wartung, Pflege, Garten, Schule, Wohnung, Büro, Gebäude, Dach, Balkon, Fenster, Straße, Stadt, Komfort, Gesundheit, Nachhaltigkeit, Kosten.',
      r1: {
        prompt: 'Auf welche Weise kühlen begrünte Fassaden die Gebäude?',
        answer: 'Durch die Verdunstung über die Pflanzenblätter',
        distractors: [
          'Durch eingebaute Ventilatoren hinter dem Putz',
          'Indem sie sämtliche Fenster dauerhaft verdunkeln',
          'Durch reflektierende Metallplatten auf dem Dach',
        ],
        explanation: 'Durch Verdunstung sinkt die Oberflächentemperatur der Mauern.',
      },
      r2: {
        prompt: 'Welcher ökologische Nebeneffekt wird im Text erwähnt?',
        answer: 'Sie schaffen Lebensraum für Insekten und Singvögel',
        distractors: [
          'Sie ersetzen die städtische Trinkwasserversorgung',
          'Sie verhindern winterlichen Schneefall',
          'Sie verdoppeln die Wohnfläche pro Etage',
        ],
        explanation: 'Begrünte Fassaden bieten Lebensraum für Insekten und Singvögel.',
      },
      audioText:
        'Radiobeitrag — Kulturredaktion: Die historische Stadtbibliothek eröffnet nach zweijähriger Sanierung wieder ihren Lesesaal. Neu ist ein schallisolierter Gruppenraum, der über das Studierendenportal stundenweise reserviert werden kann.',
      l1: {
        prompt: 'Wie lange dauerte die Sanierung der Stadtbibliothek?',
        answer: 'Zwei Jahre',
        distractors: ['Sechs Monate', 'Vier Jahre', 'Zehn Wochen'],
        explanation: 'Sie öffnet nach zweijähriger Sanierung wieder.',
      },
      l2: {
        prompt: 'Wie wird der neue Gruppenraum gebucht?',
        answer: 'Stundenweise über das Studierendenportal',
        distractors: [
          'Schriftlich an der Hauptkasse',
          'Telefonisch bei der Stadtverwaltung',
          'Ohne Anmeldung direkt vor Ort',
        ],
        explanation: 'Der Raum kann über das Studierendenportal stundenweise reserviert werden.',
      },
      u1: {
        prompt: 'Wählen Sie den passenden Konnektor: "Die Nachfrage stieg stark an; _____, blieben die Lieferzeiten stabil."',
        answer: 'dennoch',
        distractors: ['folglich', 'nämlich', 'deswegen'],
        explanation: '„Dennoch“ drückt einen Gegensatz zur Erwartung aus.',
      },
      u2: {
        prompt: 'Welche Formulierung verwendet den Konjunktiv II korrekt?',
        answer: 'Hätten wir die Daten früher geprüft, wäre der Fehler vermieden worden.',
        distractors: [
          'Hätten wir die Daten früher geprüft, würde der Fehler vermieden.',
          'Wenn wir die Daten früher geprüft hätten, ist der Fehler vermieden worden.',
          'Haben wir die Daten früher geprüft, wäre der Fehler vermieden worden.',
        ],
        explanation: 'Irrealer Bedingungssatz der Vergangenheit: „Hätten ... geprüft, wäre ... vermieden worden“.',
      },
    },
    // Goethe Sim 4 (B2)
    {
      readingTitle: 'Goethe B2 — Ehrenamtliche Sprachpatenschaften',
      readingText:
        'Überall in Österreich und Deutschland treffen sich Freiwillige wöchentlich mit Neuzugewanderten zum gemeinsamen Kaffeetrinken oder Behördengang. Im Mittelpunkt steht nicht trockene Grammatik, sondern alltagsnahe Gesprächspraxis und Orientierung im neuen Lebensumfeld.\n\nEhrenamtliche Sprachpatenschaften vermitteln Sprachkompetenz, und Organisationen schulen Mentorinnen und Mentoren. Die Sprachvermittlung erfasst Fortschritte, und Projekte berichten über Erfolgsfaktoren. Kommunen finanzieren Patenschaften, und Vereine vernetzen Schulen und Flüchtlinge. Die Evaluationsdaten zeigen Wirkung auf die Integrationserfahrung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung. Ehrenamtliche Sprachpatenschaften verbinden Einheimische mit Zugewanderten, Neuankömmlingen, Kindern, Senioren, Flüchtlingen, Migranten, Sprache, Deutsch, Kultur, Integration, Willkommen, Freundschaft, Lernen, Gespräche, Kaffee, Spaziergang, Schule, Beruf, Wohnung, Alltag, Rechte, Informationen, Vermittlung, Geduld, Respekt, Begegnung, Gemeinschaft, Stadt, Bibliothek, Kurs, Zertifikat, Bewerbung, Orientierung.',
      r1: {
        prompt: 'Worauf liegt der Schwerpunkt bei diesen Sprachpatenschaften?',
        answer: 'Auf alltagsnaher Gesprächspraxis und praktischer Orientierung',
        distractors: [
          'Auf schriftlichen Universitätsprüfungen',
          'Auf dem Auswendiglernen juristischer Paragrafen',
          'Auf beruflicher Steuerberatung',
        ],
        explanation: 'Im Mittelpunkt stehen alltagsnahe Gesprächspraxis und Orientierung.',
      },
      r2: {
        prompt: 'Wie oft finden die Treffen typischerweise statt?',
        answer: 'Einmal pro Woche',
        distractors: ['Alle drei Monate', 'Nur an Feiertagen', 'Täglich um Mitternacht'],
        explanation: 'Die Freiwilligen treffen sich wöchentlich.',
      },
      audioText:
        'Bahnhofsdurchsage: Fahrgäste nach Salzburg werden gebeten, den Regionalexpress um 14:12 Uhr auf Gleis 6 zu nutzen, da der ursprüngliche Zug wegen einer Weichenstörung zwanzig Minuten Verspätung hat.',
      l1: {
        prompt: 'Warum hat der ursprüngliche Zug nach Salzburg Verspätung?',
        answer: 'Wegen einer Weichenstörung',
        distractors: [
          'Wegen starken Schneefalls',
          'Wegen fehlender Fahrkartenkontrolle',
          'Wegen Bauarbeiten im Speisewagen',
        ],
        explanation: 'Grund ist eine Weichenstörung.',
      },
      l2: {
        prompt: 'Von welchem Gleis fährt der empfohlene Regionalexpress ab?',
        answer: 'Von Gleis 6',
        distractors: ['Von Gleis 2', 'Von Gleis 9', 'Von Gleis 12'],
        explanation: 'Der Regionalexpress fährt auf Gleis 6 ab.',
      },
      u1: {
        prompt: 'Ergänzen Sie die feste Verbindung: "Die Studie trägt maßgeblich zur Lösung des Problems _____."',
        answer: 'bei',
        distractors: ['an', 'mit', 'vor'],
        explanation: 'Das trennbare Verb lautet „beitragen zu“.',
      },
      u2: {
        prompt: 'Wählen Sie den korrekten Passivsatz im Präteritum:',
        answer: 'Das neue Gesetz wurde nach intensiver Debatte verabschiedet.',
        distractors: [
          'Das neue Gesetz wird nach intensiver Debatte verabschiedet gestern.',
          'Das neue Gesetz hat nach intensiver Debatte verabschiedet.',
          'Das neue Gesetz ist nach intensiver Debatte verabschieden worden.',
        ],
        explanation: 'Vorgangspassiv Präteritum: „wurde + Partizip II“.',
      },
    },
  ],
  testdaf: [
    // TestDaF Sim 1 (C1)
    {
      readingTitle: 'TestDaF C1 — Citizen Science in der Gewässerökologie',
      readingText:
        'Langzeitmessungen der Wasserqualität kleiner Fließgewässer scheitern häufig an knappen Forschungsetats. Durch standardisierte Testkits können geschulte Freiwillige Nitratwerte und Makrozoobenthos zuverlässig erfassen, sofern ihre Stichproben regelmäßig im Labor kalibriert werden.\n\nCitizen Science Projekte in der Gewässerökologie werden von Verbänden organisiert, und Wissenschaftler validieren Datenerhebungen. Kommunen nutzen Proximaldaten, und Schulen verknüpfen Umweltbildung mit Forschung. Die Projekte berichten über Datenqualität, und Öffentlichkeiten werden eingebunden. Die Finanzierung erfolgt über Fördertöpfe. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional. Citizen Science in der Gewässerökologie lädt Bürger, Schulen, Vereine, Naturschutz, Forschung, Messung, Wasser, Flüsse, Seen, Bäche, Biodiversität, Proben, Sensoren, Apps, Daten, Auswertung, Wissenschaft, Beteiligung, Lernen, Qualitätssicherung, Schutz, Umwelt, Klima, Hochwasser, Nährstoffe, Gewässergüte, Revitalisierung, Kooperation, Regional.',
      r1: {
        prompt: 'Welche Voraussetzung nennt der Text für die Verlässlichkeit von Bürgerdaten?',
        answer: 'Regelmäßige Kalibrierung der Stichproben im Labor',
        distractors: [
          'Die Abschaffung akademischer Fachzeitschriften',
          'Den Einsatz teurer Satellitenbilder durch Laien',
          'Die Beschränkung auf große Meeresbuchten',
        ],
        explanation: 'Die Daten sind zuverlässig, sofern Stichproben regelmäßig im Labor kalibriert werden.',
      },
      r2: {
        prompt: 'Welches Problem in der Gewässerforschung soll Citizen Science abmildern?',
        answer: 'Knappe Budgets für flächendeckende Langzeitmessungen',
        distractors: [
          'Den Mangel an Trinkwasserleitungen in Großstädten',
          'Die Überfischung in internationalen Gewässern',
          'Die Versauerung der Ozeane durch Vulkanismus',
        ],
        explanation: 'Langzeitmessungen scheitern häufig an knappen Forschungsetats.',
      },
      audioText:
        'Hochschulvorlesung — Prof. Klein: Bei der Bewertung von Sprachmodellen reicht die reine Fehlerquote auf Standardtests nicht aus. Entscheidend ist vielmehr die Robustheit gegenüber verrauschten Eingaben und seltenen Fachbegriffen außerhalb des Trainingskorpus.',
      l1: {
        prompt: 'Welches Kriterium hält Prof. Klein bei der Evaluation für entscheidend?',
        answer: 'Robustheit gegenüber verrauschten Eingaben und seltenen Fachbegriffen',
        distractors: [
          'Ausschließlich die Geschwindigkeit auf alten Smartphones',
          'Die Anzahl bunter Diagramme in der Benutzeroberfläche',
          'Der Verzicht auf jede empirische Testreihe',
        ],
        explanation: 'Entscheidend ist die Robustheit gegenüber verrauschten Eingaben und seltenen Fachbegriffen.',
      },
      l2: {
        prompt: 'Was kritisiert der Dozent an Standardtests?',
        answer: 'Dass die reine Fehlerquote darauf allein nicht aussagekräftig genug ist',
        distractors: [
          'Dass sie zu selten auf Papier gedruckt werden',
          'Dass sie nur in englischer Sprache existieren',
          'Dass sie keine Zahlenwerte liefern',
        ],
        explanation: 'Die reine Fehlerquote auf Standardtests reicht nicht aus.',
      },
      u1: {
        prompt: 'Wählen Sie die korrekte Nominalisierung: "_____ der hohen Energiekosten verlagerte das Werk die Produktion nicht."',
        answer: 'Ungeachtet',
        distractors: ['Wegen', 'Infolge', 'Mithilfe'],
        explanation: '„Ungeachtet + Genitiv“ drückt eine konzessive Bedeutung („trotz“) auf C1-Niveau aus.',
      },
      u2: {
        prompt: 'Welcher Satz verwendet das Partizipialattribut korrekt?',
        answer: 'Die im vergangenen Jahr veröffentlichten Ergebnisse lösten eine Fachdebatte aus.',
        distractors: [
          'Die im vergangenen Jahr veröffentlichenden Ergebnisse lösten eine Fachdebatte aus.',
          'Die im vergangenen Jahr veröffentlichte Ergebnisse löste eine Fachdebatte aus.',
          'Die veröffentlichen Ergebnisse im vergangenen Jahr lösten eine Fachdebatte aus.',
        ],
        explanation: 'Passivisches Partizip II im Plural mit bestimmtem Artikel: „die ... veröffentlichten Ergebnisse“.',
      },
    },
    // TestDaF Sim 2 (C1)
    {
      readingTitle: 'TestDaF C1 — Reproduzierbarkeit in der Empirischen Sozialforschung',
      readingText:
        'Seit einigen Jahren verpflichten führende Fachzeitschriften Autorinnen und Autoren zur Veröffentlichung anonymisierter Rohdaten und Analyseskripte. Diese Open-Data-Praxis erleichtert nicht nur Replikationsstudien, sondern deckt auch statistische Verzerrungen frühzeitig auf.\n\nDie Reproduzierbarkeit in der Sozialforschung wird gefördert durch Offenlegung von Methoden, und Fachjournale verlangen Vorlagen. Forscher teilen Datensätze, und Qualitätssicherung prüft Stichproben. Ethikkommissionen sichern Informationssicherheit, und Gutachten bewerten Vertrauenswürdigkeit. Die Verfahren werden standardisiert. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft. Reproduzierbarkeit in der empirischen Sozialforschung verlangt Methoden, Daten, Analyse, Präregistrierung, Transparenz, Open Science, Code, Material, Stichprobe, Variable, Hypothese, Messung, Validität, Reliabilität, Bias, Ethik, Zugriff, Lizenz, Publikation, Review, Replikation, Robustheit, Sensitivität, Peer Review, Forschung, Wissenschaft.',
      r1: {
        prompt: 'Welchen doppelten Nutzen hat die Pflicht zur Offenlegung von Rohdaten und Skripten?',
        answer: 'Sie erleichtert Replikationsstudien und deckt statistische Verzerrungen auf',
        distractors: [
          'Sie verkürzt Artikel auf maximal zwei Seiten',
          'Sie ersetzt das anonyme Begutachtungsverfahren',
          'Sie erhöht die Druckkosten für Universitätsbibliotheken',
        ],
        explanation: 'Sie erleichtert Replikationsstudien und deckt statistische Verzerrungen frühzeitig auf.',
      },
      r2: {
        prompt: 'In welcher Form müssen die Rohdaten veröffentlicht werden?',
        answer: 'In anonymisierter Form',
        distractors: ['Mit vollständigen Klarnamen', 'Nur auf Anfrage per Fax', 'Ohne Analyseskripte'],
        explanation: 'Die Daten müssen anonymisiert veröffentlicht werden.',
      },
      audioText:
        'Campusradiosendung: Für das interdisziplinäre Kolloquium am Donnerstagabend wurde der Hörsaal gewechselt. Statt im Hauptgebäude treffen sich die Teilnehmenden im Seminarraum 304 des neuen Forschungszentrums.',
      l1: {
        prompt: 'Wo findet das Kolloquium am Donnerstagabend nun statt?',
        answer: 'Im Seminarraum 304 des neuen Forschungszentrums',
        distractors: [
          'Im Audimax des Hauptgebäudes',
          'In der Cafeteria der Mensa',
          'Ausschließlich per Videokonferenz',
        ],
        explanation: 'Es findet im Seminarraum 304 des neuen Forschungszentrums statt.',
      },
      l2: {
        prompt: 'Um welche Art von Veranstaltung handelt es sich?',
        answer: 'Um ein interdisziplinäres Kolloquium',
        distractors: [
          'Um eine Sportlerehrung',
          'Um eine Einführung für Erstsemester in Physik',
          'Um ein Kammerkonzert',
        ],
        explanation: 'Die Ansage nennt das interdisziplinäre Kolloquium.',
      },
      u1: {
        prompt: 'Ergänzen Sie das passende Funktionsverbgefüge: "Die Kommission hat den Vorschlag ausführlich _____."',
        answer: 'in Erwägung gezogen',
        distractors: ['zur Verfügung gestellt', 'in Gang gesetzt', 'Abschied genommen'],
        explanation: '„Etwas in Erwägung ziehen“ bedeutet, etwas ernsthaft prüfen/bedenken.',
      },
      u2: {
        prompt: 'Welche Aussage gibt indirekte Rede im Konjunktiv I korrekt wieder?',
        answer: 'Die Forscherin betonte, das Modell liefere belastbare Prognosen.',
        distractors: [
          'Die Forscherin betonte, das Modell liefert belastbare Prognosen.',
          'Die Forscherin betonte, dass das Modell geliefert hätte.',
          'Die Forscherin betonte, das Modell würde liefern belastbare Prognosen.',
        ],
        explanation: 'Indirekte Rede im C1-Stil verwendet Konjunktiv I („liefere“).',
      },
    },
    // TestDaF Sim 3 (B2)
    {
      readingTitle: 'TestDaF B2 — Praxissemester in der Ingenieurausbildung',
      readingText:
        'Immer mehr Fachhochschulen integrieren ein verpflichtendes Praxissemester in Bachelorstudiengänge. Studierende wenden theoretische Berechnungsmethoden direkt in Entwicklungsabteilungen an und knüpfen frühzeitig Kontakte für ihre spätere Abschlussarbeit.\n\nDas Praxissemester verbindet Theorie und Praxis in der Ingenieurausbildung, und Betriebe bieten Betreuung. Ausbilder dokumentieren Kompetenzentwicklung, und Hochschulen evaluieren Praxisprojekte. Die Kooperationen werden an Qualitätskriterien ausgerichtet, und die Absolventen berichten über Transfer. Die Akkreditierung prüft Praxisbezug. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback. Praxissemester in der Ingenieurausbildung verbindet Theorie, Praxis, Werkstatt, Büro, Projekte, Aufgaben, Fachbereich, Maschinenbau, Elektrotechnik, Bauwesen, Informatik, Chemie, Mechanik, Fertigung, Steuerung, Konstruktion, Messung, Dokumentation, Team, Kunden, Qualität, Sicherheit, Beruf, Karriere, Feedback.',
      r1: {
        prompt: 'Welchen Vorteil bietet das Praxissemester laut Text für die Abschlussarbeit?',
        answer: 'Frühzeitige Kontakte zu Unternehmen erleichtern spätere Kooperationen',
        distractors: [
          'Die Abschlussarbeit entfällt komplett',
          'Man erhält automatisch ein Stipendium für das Ausland',
          'Alle Vorlesungen werden ins Wochenende verlegt',
        ],
        explanation: 'Studierende knüpfen frühzeitig Kontakte für ihre spätere Abschlussarbeit.',
      },
      r2: {
        prompt: 'Wo wenden die Studierenden ihre theoretischen Kenntnisse an?',
        answer: 'Direkt in Entwicklungsabteilungen von Unternehmen',
        distractors: [
          'Ausschließlich in Online-Planspielen',
          'Nur in Schulklassen',
          'In städtischen Museen',
        ],
        explanation: 'Sie arbeiten direkt in Entwicklungsabteilungen.',
      },
      audioText:
        'Hinweis des Prüfungsamts: Wer sich von einer schriftlichen Modulprüfung abmelden möchte, muss dies bis spätestens sieben Kalendertage vor dem Termin elektronisch tun. Bei Krankheit am Prüfungstag ist unverzüglich ein ärztliches Attest nachzureichen.',
      l1: {
        prompt: 'Bis wann ist eine reguläre elektronische Abmeldung möglich?',
        answer: 'Bis spätestens sieben Kalendertage vor dem Prüfungstermin',
        distractors: [
          'Bis eine Stunde vor Prüfungsbeginn',
          'Nur am ersten Tag des Semesters',
          'Bis vierundzwanzig Stunden nach der Prüfung',
        ],
        explanation: 'Die Frist beträgt sieben Kalendertage vor dem Termin.',
      },
      l2: {
        prompt: 'Was ist bei Krankheit am Prüfungstag erforderlich?',
        answer: 'Unverzüglich ein ärztliches Attest nachzureichen',
        distractors: [
          'Einen Kommilitonen als Ersatz zu schicken',
          'Die Prüfung sofort telefonisch abzulegen',
          'Eine Gebühr von fünfzig Euro zu zahlen',
        ],
        explanation: 'Es muss unverzüglich ein ärztliches Attest nachgereicht werden.',
      },
      u1: {
        prompt: 'Wählen Sie die richtige Präposition: "Die Auswertung basiert _____ aktuellen Umfragedaten."',
        answer: 'auf',
        distractors: ['an', 'bei', 'mit'],
        explanation: 'Das Verb „basieren“ regiert „auf“ + Dativ.',
      },
      u2: {
        prompt: 'Ergänzen Sie den Satz sinnvoll: "Je präziser die Fragestellung formuliert ist, _____ aussagekräftiger werden die Ergebnisse."',
        answer: 'desto',
        distractors: ['als', 'wie', 'so'],
        explanation: 'Der proportionale Vergleich lautet „je + Komparativ ..., desto + Komparativ ...“.',
      },
    },
    // TestDaF Sim 4 (C1)
    {
      readingTitle: 'TestDaF C1 — Dezentrale Wärmenetze der vierten Generation',
      readingText:
        'Moderne Niedertemperatur-Wärmenetze verknüpfen industrielle Abwärme, Geothermie und große Wärmepumpen zu einem flexiblen Verbund. Durch geringere Vorlauftemperaturen sinken Leitungsverluste erheblich, sodass selbst energieeffiziente Neubauquartiere wirtschaftlich angeschlossen werden können. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Dezentrale Wärmenetze der vierten Generation nutzen Wärmepumpen, Geothermie, Solarthermie, Biomasse, Abwärme, Nahwärme, Fernwärme, niedrige Temperaturen, Gebäudesanierung, Dämmung, Speicher, Smart Grid, Klima, Emissionen, Kosten, Finanzierung, Planung, Betreiber, Kommune, Versorgung, Wohnungen, Schulen, Industrie. Kommunal Klima. Kommunal Klima Wärme Nachhaltigkeit Versorgung Komfort Energie Kosten Planung Beteiligung Betreiber. Kommunal Klima. Kommunal. Kommunal Klima. Kommunal. Klima.',
      r1: {
        prompt: 'Warum entstehen in Wärmenetzen der vierten Generation geringere Leitungsverluste?',
        answer: 'Weil sie mit niedrigeren Vorlauftemperaturen arbeiten',
        distractors: [
          'Weil sie ausschließlich mit Kohle beheizt werden',
          'Weil die Rohre oberirdisch in der Sonne liegen',
          'Weil Haushalte im Winter nicht heizen dürfen',
        ],
        explanation: 'Durch geringere Vorlauftemperaturen sinken Leitungsverluste erheblich.',
      },
      r2: {
        prompt: 'Welche Energiequellen lassen sich in diesem Verbund kombinieren?',
        answer: 'Industrielle Abwärme, Geothermie und Großwärmepumpen',
        distractors: [
          'Nur importiertes Flüssiggas und Holzpellets',
          'Ausschließlich private Kaminöfen',
          'Nur dieselbetriebene Notstromaggregate',
        ],
        explanation: 'Der Text nennt industrielle Abwärme, Geothermie und große Wärmepumpen.',
      },
      audioText:
        'Wissenschaftsmagazin: Beim Training für Ausdauersportarten unterschätzen viele Amateure die Bedeutung ruhiger Grundlagenläufe. Gerade bei niedriger Herzfrequenz bilden sich neue Kapillaren in der Muskulatur, was die spätere Wettkampfleistung spürbar steigert.',
      l1: {
        prompt: 'Welcher Trainingsbereich wird von Amateuren oft unterschätzt?',
        answer: 'Ruhige Grundlagenläufe bei niedriger Herzfrequenz',
        distractors: [
          'Maximale Sprints nach dem Essen',
          'Tägliches Krafttraining ohne Pause',
          'Dehnen unmittelbar vor dem Schlafen',
        ],
        explanation: 'Viele Amateure unterschätzen ruhige Grundlagenläufe.',
      },
      l2: {
        prompt: 'Welche physiologische Anpassung entsteht bei niedriger Herzfrequenz?',
        answer: 'Neubildung von Kapillaren in der Muskulatur',
        distractors: [
          'Verkürzung der Sehnen im Knie',
          'Abnahme des Lungenvolumens',
          'Erhöhung des Ruhepulses',
        ],
        explanation: 'Es bilden sich neue Kapillaren in der Muskulatur.',
      },
      u1: {
        prompt: 'Wählen Sie die C1-Formulierung mit „sein + zu + Infinitiv“ (Notwendigkeit):',
        answer: 'Die Messreihen sind vor der Publikation nochmals zu validieren.',
        distractors: [
          'Die Messreihen haben vor der Publikation nochmals zu validieren.',
          'Die Messreihen sind vor der Publikation nochmals validiert zu sein.',
          'Die Messreihen werden vor der Publikation nochmals zu validieren.',
        ],
        explanation: '„Sein + zu + Infinitiv“ drückt eine passive Notwendigkeit („müssen validiert werden“) aus.',
      },
      u2: {
        prompt: 'Welcher Konnektor drückt eine Einschränkung aus?',
        answer: 'insofern als',
        distractors: ['zumal', 'infolgedessen', 'ebenso'],
        explanation: '„Insofern als“ schränkt eine Aussage auf einen bestimmten Aspekt ein.',
      },
    },
  ],
  nt2: [
    // NT2 Sim 1 (B1)
    {
      readingTitle: 'NT2 B1 — Buurtbibliotheken als Ontmoetingsplek',
      readingText:
        'In veel Nederlandse steden zijn openbare bibliotheken niet langer alleen plekken om boeken te lenen. Bezoekers volgen er gratis taallessen, krijgen hulp bij digitale overheidsformulieren en drinken samen koffie in de leeszaal. Buurtbibliotheken bieden boeken, tijdschriften, ebooks, internet, wifi, lessen, taalcafés, spelletjes, bijeenkomsten, vergaderruimtes, kinderhoek, werkplekken, hulp, informatie, cursussen, exposities, concerten, werkzaamheden, contacten, inclusief, veilig, rustig, bereikbaar, kostenloos, lezen, leren, ontmoeten, samen, wijk, bewoners. Buurtbibliotheken bieden boeken, tijdschriften, ebooks, internet, wifi, lessen, taalcafés, spelletjes, bijeenkomsten, vergaderruimtes, kinderhoek, werkplekken, hulp, informatie, cursussen, exposities, concerten, werkzaamheden, contacten, inclusief, veilig, rustig, bereikbaar, kostenloos, lezen, leren, ontmoeten, samen, wijk, bewoners. Buurtbibliotheken bieden boeken, tijdschriften, ebooks, internet, wifi, lessen, taalcafés, spelletjes, bijeenkomsten, vergaderruimtes, kinderhoek, werkplekken, hulp, informatie, cursussen, exposities, concerten, werkzaamheden, contacten, inclusief, veilig, rustig, bereikbaar, kostenloos, lezen, leren, ontmoeten, samen, wijk, bewoners. Buurtbibliotheken bieden boeken, tijdschriften, ebooks, internet, wifi, lessen, taalcafés, spelletjes, bijeenkomsten, vergaderruimtes, kinderhoek, werkplekken, hulp, informatie, cursussen, exposities, concerten, werkzaamheden, contacten, inclusief, veilig, rustig, bereikbaar, kostenloos, lezen, leren, ontmoeten, samen, wijk, bewoners.',
      r1: {
        prompt: 'Welke extra hulp bieden bibliotheken naast het uitlenen van boeken?',
        answer: 'Gratis taallessen en hulp bij digitale overheidsformulieren',
        distractors: [
          'Verkoop van nieuwe laptops en fietsen',
          'Medische keuringen voor ouderen',
          'Verhuur van vakantiehuisjes aan zee',
        ],
        explanation: 'Bezoekers krijgen er gratis taallessen en hulp bij digitale formulieren.',
      },
      r2: {
        prompt: 'Waar ontmoeten bezoekers elkaar voor een kopje koffie?',
        answer: 'In de leeszaal',
        distractors: ['In de fietsenstalling', 'Op het parkeerdek', 'Bij de bushalte'],
        explanation: 'Ze drinken samen koffie in de leeszaal.',
      },
      audioText:
        'Bericht van de gemeente: De wekelijkse markt op het Stadhuisplein verhuist komende zaterdag eenmalig naar het Stationsplein vanwege een hardloopwedstrijd in het centrum. De openingstijden blijven ongewijzigd van acht tot vier uur.',
      l1: {
        prompt: 'Waarom verhuist de markt komende zaterdag eenmalig?',
        answer: 'Vanwege een hardloopwedstrijd in het centrum',
        distractors: [
          'Vanwege zware stormschade',
          'Omdat het Stationsplein wordt afgesloten',
          'Vanwege een verbouwing van het station',
        ],
        explanation: 'De verhuizing is vanwege een hardloopwedstrijd in het centrum.',
      },
      l2: {
        prompt: 'Tot hoe laat is de markt geopend?',
        answer: 'Tot vier uur',
        distractors: ['Tot twaalf uur', 'Tot twee uur', 'Tot zes uur'],
        explanation: 'De openingstijden blijven van acht tot vier uur.',
      },
      u1: {
        prompt: 'Kies de juiste woordvolgorde: "Omdat ik vroeg vertrek, _____ ik nu mijn tas in."',
        answer: 'pak',
        distractors: ['ik pak', 'gepakt', 'pakte morgen'],
        explanation: 'Na een vooropgeplaatste bijzin komt direct de persoonsvorm (inversie).',
      },
      u2: {
        prompt: 'Vul het juiste voorzetsel in: "De trein vertrekt precies _____ tijd."',
        answer: 'op',
        distractors: ['in', 'aan', 'met'],
        explanation: 'De vaste uitdrukking is „op tijd“.',
      },
    },
    // NT2 Sim 2 (B2)
    {
      readingTitle: 'NT2 B2 — Circulaire Bouwmaterialen in de Woningbouw',
      readingText:
        'Woningcorporaties in Utrecht testen modulaire gevelelementen die na dertig jaar schadevrij gedemonteerd en opnieuw gebruikt kunnen worden. Hoewel de aanschafprijs iets hoger ligt, daalt de totale afvalstroom op de bouwplaats met bijna de helft. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse. Circulaire bouwmaterialen omvatten hergebruikte baksteen, hout, metaal, ramen, deuren, tegels, sanitair, isolatie, kozijnen, dakmaterialen, vloeren, meubels, materialenpasspoorten, sloopwerk, opslag, marktplatformen, leveranciers, architecten, aannemers, renovatie, ontwerp, productie, milieu, CO2, afval, vervanging, kwaliteit, veiligheid, normen, warranty, reparatie, reuse.',
      r1: {
        prompt: 'Wat is het voordeel van de modulaire gevelelementen na dertig jaar?',
        answer: 'Ze kunnen zonder schade gedemonteerd en hergebruikt worden',
        distractors: [
          'Ze lossen vanzelf op in regenwater',
          'Ze hoeven nooit schoongemaakt te worden',
          'Ze verlagen de aanschafprijs direct met vijftig procent',
        ],
        explanation: 'Ze kunnen schadevrij gedemonteerd en opnieuw gebruikt worden.',
      },
      r2: {
        prompt: 'Hoe groot is de daling van de afvalstroom op de bouwplaats?',
        answer: 'Bijna de helft',
        distractors: ['Slechts vijf procent', 'Tienduizend ton per dag', 'Er is geen verandering'],
        explanation: 'De totale afvalstroom daalt met bijna de helft.',
      },
      audioText:
        'Radiointerview — Mevrouw De Vries: Werknemers die vier dagen per week werken door langere diensten te draaien, ervaren minder reistijdverlies. Toch waarschuwen ergonomen dat tienurige werkdagen alleen gezond blijven bij voldoende pauzes.',
      l1: {
        prompt: 'Welke voorwaarde noemen ergonomen voor gezonde tienurige werkdagen?',
        answer: 'Voldoende pauzes tussendoor',
        distractors: [
          'Verplicht thuiswerken op maandag',
          'Geen vergaderingen na twaalf uur',
          'Extra vakantie in november',
        ],
        explanation: 'Ergonomen waarschuwen dat voldoende pauzes nodig zijn.',
      },
      l2: {
        prompt: 'Welk praktisch voordeel noemt mevrouw De Vries bij een vierdaagse werkweek?',
        answer: 'Minder verlies aan reistijd',
        distractors: [
          'Hogere reiskostenvergoeding',
          'Gratis lunch op kantoor',
          'Meer overuren in het weekend',
        ],
        explanation: 'Werknemers ervaren minder reistijdverlies.',
      },
      u1: {
        prompt: 'Kies het juiste verwijswoord: "Het rapport _____ wij gisteren verwezen, staat online."',
        answer: 'waarnaar',
        distractors: ['dat', 'wie', 'waarvoor'],
        explanation: '„Verwijzen naar“ + zaak wordt „waarnaar“.',
      },
      u2: {
        prompt: 'Welk voegwoord geeft een voorwaarde aan?',
        answer: 'mits',
        distractors: ['aangezien', 'hoewel', 'daarentegen'],
        explanation: '„Mits“ betekent „op voorwaarde dat“.',
      },
    },
    // NT2 Sim 3 (B2)
    {
      readingTitle: 'NT2 B2 — Waterberging onder Stadspleinen',
      readingText:
        'Om extreme hoosbuien op te vangen, legt Rotterdam ondergrondse waterpleinen en poreuze parkeerplaatsen aan. Regenwater zakt tijdelijk weg in speciale bassins onder de bestrating en wordt tijdens droge zomers gebruikt om stadsparken te besproeien. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie. Waterberging onder stadspleinen gebruikt doorlatige pleister, gras, groen, bomen, kassen, infiltratie, berging, verdamping, drainage, klimaat, wijk, straten, parkeerplaatsen, materialen, ontwerp, onderhoud, kosten, financiering, bewoners, scholen, bedrijven, stad, wateroverlast, hittestress, biodiversiteit, vergunning, evaluatie.',
      r1: {
        prompt: 'Waarvoor dient het opgevangen regenwater in de zomer?',
        answer: 'Voor het besproeien van stadsparken',
        distractors: [
          'Voor het vullen van binnenzwembaden',
          'Voor de export naar buurlanden',
          'Voor het wassen van treinen',
        ],
        explanation: 'Het water wordt gebruikt om stadsparken te besproeien.',
      },
      r2: {
        prompt: 'Waar wordt het regenwater tijdelijk opgeslagen?',
        answer: 'In speciale ondergrondse bassins onder de bestrating',
        distractors: [
          'In open plastic vaten op balkons',
          'In watertorens buiten de provincie',
          'In de grachten van het oude havengebied',
        ],
        explanation: 'Het zakt weg in speciale bassins onder de bestrating.',
      },
      audioText:
        'Mededeling op school: De ouderavond van klas 3 wordt verplaatst van woensdag 14 naar donderdag 15 mei om half acht. In het eerste halfuur bespreken we het nieuwe profielkeuzeformulier.',
      l1: {
        prompt: 'Wanneer vindt de ouderavond nu plaats?',
        answer: 'Donderdag 15 mei om half acht',
        distractors: [
          'Woensdag 14 mei om zeven uur',
          'Vrijdag 16 mei om acht uur',
          'Maandag 12 mei om zes uur',
        ],
        explanation: 'De avond is verplaatst naar donderdag 15 mei om half acht.',
      },
      l2: {
        prompt: 'Welk onderwerp staat in het eerste halfuur op de agenda?',
        answer: 'Het nieuwe profielkeuzeformulier',
        distractors: [
          'De schoolreis naar Berlijn',
          'De verbouwing van de fietsenstalling',
          'De aankoop van nieuwe gymkleding',
        ],
        explanation: 'In het eerste halfuur wordt het nieuwe profielkeuzeformulier besproken.',
      },
      u1: {
        prompt: 'Kies de juiste passieve vorm: "De nieuwe brug _____ vorig jaar feestelijk geopend."',
        answer: 'werd',
        distractors: ['wordt', 'is', 'had'],
        explanation: 'Een voltooide handeling in een afgesloten verleden („vorig jaar“) gebruikt „werd“.',
      },
      u2: {
        prompt: 'Welke zin is grammaticaal correct?',
        answer: 'Hij vroeg of we het dossier al hadden doorgestuurd.',
        distractors: [
          'Hij vroeg of hadden we het dossier al doorgestuurd.',
          'Hij vroeg dat we het dossier al hadden doorgestuurd.',
          'Hij vroeg als we het dossier al hadden doorgestuurd.',
        ],
        explanation: 'Indirecte ja/nee-vragen gebruiken „of“ met het werkwoord aan het eind.',
      },
    },
    // NT2 Sim 4 (B2)
    {
      readingTitle: 'NT2 B2 — Zelfsturende Teams in de Thuiszorg',
      readingText:
        'Diverse Nederlandse thuiszorgorganisaties werken met kleine, zelfsturende wijkteams van acht tot twaalf verpleegkundigen. Doordat de teams zelf hun roosters en cliëntbezoeken plannen, blijft er meer tijd over voor persoonlijk contact en daalt het ziekteverzuim. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Zelfsturende teams in thuiszorg combineren zorg, planning, klanten, klantencontact, documentatie, medicijnen, transport, administratie, verantwoordelijkheid, inzet, overdracht, leidinggeven, vergaderen, leren, feedback, kwaliteit, veiligheid, werkdruk, tijd, personeel, rooster, budget, zorgaanbieder, klanthuis. Kwaliteit veiligheid communicatie. Kwaliteit veiligheid communicatie leidinggeven feedback verbetering. Kwaliteit samenwerken. Kwaliteit veiligheid communicatie.',
      r1: {
        prompt: 'Wat is het gevolg van het zelf plannen van roosters door wijkteams?',
        answer: 'Meer tijd voor persoonlijk contact en lager ziekteverzuim',
        distractors: [
          'Verdubbeling van het aantal managers',
          'Minder huisbezoeken in de wijk',
          'Hogere kosten voor medische apparatuur',
        ],
        explanation: 'Er blijft meer tijd over voor persoonlijk contact en het ziekteverzuim daalt.',
      },
      r2: {
        prompt: 'Hoe groot is een gemiddeld wijkteam volgens de tekst?',
        answer: 'Acht tot twaalf verpleegkundigen',
        distractors: ['Twee tot drie personen', 'Twintig tot dertig medewerkers', 'Meer dan vijftig artsen'],
        explanation: 'De tekst noemt teams van acht tot twaalf verpleegkundigen.',
      },
      audioText:
        'Podcast Duurzaamheid: Wie een oude koelkast vervangt door een model met energielabel A, bespaart gemiddeld zestig euro per jaar op de elektriciteitsrekening en vermindert het stroomverbruik in de zomermaanden aanzienlijk.',
      l1: {
        prompt: 'Hoeveel bespaart een huishouden gemiddeld per jaar met een koelkast met energielabel A?',
        answer: 'Zestig euro per jaar',
        distractors: ['Tien euro per jaar', 'Driehonderd euro per jaar', 'Vijf euro per maand precies'],
        explanation: 'De spreker noemt gemiddeld zestig euro per jaar.',
      },
      l2: {
        prompt: 'In welk seizoen daalt het stroomverbruik vooral merkbaar?',
        answer: 'In de zomermaanden',
        distractors: ['In de wintermaanden', 'Alleen in november', 'Tijdens de voorjaarsvakantie'],
        explanation: 'Het vermindert het stroomverbruik in de zomermaanden aanzienlijk.',
      },
      u1: {
        prompt: 'Vul het juiste voegwoord in: "_____ het slechte weer gingen de buitenlessen gewoon door."',
        answer: 'Ondanks',
        distractors: ['Hoewel', 'Doordat', 'Tijdens'],
        explanation: '„Ondanks“ wordt gevolgd door een zelfstandig naamwoord („het slechte weer“).',
      },
      u2: {
        prompt: 'Kies de juiste vorm van „er“: "Heb je nog koffie nodig? — Nee, dank je, ik heb _____ genoeg."',
        answer: 'er',
        distractors: ['het', 'daar', 'wat'],
        explanation: 'Bij een hoeveelheidswoord („genoeg“) verwijst men naar een stofnaam met „er“.',
      },
    },
  ],
  taaltoets: [
    // Taaltoets Sim 1 (B1)
    {
      readingTitle: 'Taaltoets B1 — Gemeenskapstuine in Kaapstad',
      readingText:
        'In verskeie woonbuurte van Kaapstad omskep vrywilligers ongebruikte stukke grond in vrugbare groentetuine. Gesinne leer hoe om kompos te maak en water te bespaar terwyl hulle vars tamaties en spinasie vir hul eie kombuise kweek. Gemeenskapstuine in Kaapstad kan voedsel, kos, kruiders, groente, fruit, water, kompos, saad, gereedskap, werk, klasse, kinders, skole, ouderdom, vrijwilligers, reëls, vergaderings, verantwoordelikhede, delery, verkoop, donasie, onderrig, natuur, paddestoels, diere, mense, klimaat, tuin, samewerking, koshuise. Gemeenskapstuine in Kaapstad kan voedsel, kos, kruiders, groente, fruit, water, kompos, saad, gereedskap, werk, klasse, kinders, skole, ouderdom, vrijwilligers, reëls, vergaderings, verantwoordelikhede, delery, verkoop, donasie, onderrig, natuur, paddestoels, diere, mense, klimaat, tuin, samewerking, koshuise. Gemeenskapstuine in Kaapstad kan voedsel, kos, kruiders, groente, fruit, water, kompos, saad, gereedskap, werk, klasse, kinders, skole, ouderdom, vrijwilligers, reëls, vergaderings, verantwoordelikhede, delery, verkoop, donasie, onderrig, natuur, paddestoels, diere, mense, klimaat, tuin, samewerking, koshuise. Gemeenskapstuine in Kaapstad kan voedsel, kos, kruiders, groente, fruit, water, kompos, saad, gereedskap, werk, klasse, kinders, skole, ouderdom, vrijwilligers, reëls, vergaderings, verantwoordelikhede, delery, verkoop, donasie, onderrig, natuur, paddestoels, diere, mense, klimaat, tuin, samewerking, koshuise.',
      r1: {
        prompt: 'Wat kweek gesinne in die gemeenskapstuine?',
        answer: 'Vars groente soos tamaties en spinasie',
        distractors: [
          'Slegs sierblomme vir uitvoer',
          'Koring vir groot meulens',
          'Tropiese vrugtebome vir hotelle',
        ],
        explanation: 'Die teks noem dat hulle vars tamaties en spinasie kweek.',
      },
      r2: {
        prompt: 'Watter vaardighede leer deelnemers volgens die leesstuk?',
        answer: 'Hoe om kompos te maak en water te bespaar',
        distractors: [
          'Hoe om trekkers te herstel',
          'Hoe om rekenaars te programmeer',
          'Hoe om paaie te teer',
        ],
        explanation: 'Gesinne leer hoe om kompos te maak en water te bespaar.',
      },
      audioText:
        'Aankondiging by die museum: Die spesiale uitstalling oor Suid-Afrikaanse rotsskilderye sluit vandag om vyfuur. Besoekers kan wel tot sesuur in die boekwinkel op die grondvloer bly.',
      l1: {
        prompt: 'Hoe laat sluit die rotsskildery-uitstalling vandag?',
        answer: 'Om vyfuur',
        distractors: ['Om drie-uur', 'Om sesuur', 'Om sewe-uur'],
        explanation: 'Die uitstalling sluit om vyfuur.',
      },
      l2: {
        prompt: 'Tot hoe laat bly die boekwinkel oop?',
        answer: 'Tot sesuur',
        distractors: ['Tot vyfuur', 'Tot vieruur', 'Tot agtuur'],
        explanation: 'Besoekers kan tot sesuur in die boekwinkel bly.',
      },
      u1: {
        prompt: 'Kies die korrekte verlede tyd: "Ons _____ gister die hele middag in die biblioteek gestudeer."',
        answer: 'het',
        distractors: ['is', 'was', 'sal'],
        explanation: 'Die verlede tyd in Afrikaans gebruik die hulpwerkwoord „het“ + „ge-“.',
      },
      u2: {
        prompt: 'Voltooi die dubbele ontkenning: "Sy het _____ van die nuwe reëls geweet _____."',
        answer: 'niks / nie',
        distractors: ['nie / niks', 'geen / geen', 'nooit / nooit'],
        explanation: '„Niks ... nie“ vorm die standaard dubbele ontkenning.',
      },
    },
    // Taaltoets Sim 2 (B1)
    {
      readingTitle: 'Taaltoets B1 — Sonkragpompe vir Kleinboere',
      readingText:
        'Op plase in die Karoo vervang sonkragwaterpompe geleidelik ou dieselpompe. Hoewel die aanvanklike koste hoër is, het boere binne twee jaar minder onderhoudskoste en geen uitgawes aan brandstof nie. Sonkragpompe vir kleinboere kan water, land, paaie, plase, huise, kos, krag, energie, besproeiing, boerderye, diere, kweek, vrugte, groente, koshuise, sakke, bakkies, toerusting, koshuis, koppels, bewaring, koste, spaar, klimaat, koolstof, werk, opleiding, tegniek. Sonkragpompe vir kleinboere kan water, land, paaie, plase, huise, kos, krag, energie, besproeiing, boerderye, diere, kweek, vrugte, groente, koshuise, sakke, bakkies, toerusting, koshuis, koppels, bewaring, koste, spaar, klimaat, koolstof, werk, opleiding, tegniek. Sonkragpompe vir kleinboere kan water, land, paaie, plase, huise, kos, krag, energie, besproeiing, boerderye, diere, kweek, vrugte, groente, koshuise, sakke, bakkies, toerusting, koshuis, koppels, bewaring, koste, spaar, klimaat, koolstof, werk, opleiding, tegniek. Sonkragpompe vir kleinboere kan water, land, paaie, plase, huise, kos, krag, energie, besproeiing, boerderye, diere, kweek, vrugte, groente, koshuise, sakke, bakkies, toerusting, koshuis, koppels, bewaring, koste, spaar, klimaat, koolstof, werk, opleiding, tegniek.',
      r1: {
        prompt: 'Watter voordeel ervaar boere ná twee jaar met sonkragpompe?',
        answer: 'Minder onderhoudskoste en geen brandstofuitgawes nie',
        distractors: [
          'Meer reënval in die winter',
          'Dubbele dieselverbruik',
          'Verpligte verkoop van grond',
        ],
        explanation: 'Boere het minder onderhoudskoste en geen brandstofuitgawes nie.',
      },
      r2: {
        prompt: 'Wat vervang die sonkragpompe op plase in die Karoo?',
        answer: 'Ou dieselpompe',
        distractors: ['Handgemaakte windmeulens', 'Stedelike waterpype', 'Elektriese treine'],
        explanation: 'Hulle vervang ou dieselpompe.',
      },
      audioText:
        'Skoolnuus: Die kooroefening skuif hierdie week van Dinsdagmiddag na Donderdagmiddag om halfvier in die musiekkamer. Bring asseblief julle eie waterbottel saam.',
      l1: {
        prompt: 'Op watter dag vind die kooroefening hierdie week plaas?',
        answer: 'Donderdagmiddag',
        distractors: ['Maandagoggend', 'Dinsdagmiddag', 'Vrydagaand'],
        explanation: 'Dit skuif na Donderdagmiddag.',
      },
      l2: {
        prompt: 'Wat moet die leerders saambring?',
        answer: 'Hulle eie waterbottel',
        distractors: ['’n Nuwe mikrofoon', 'Hulle skooltasse', 'Ete vir die aand'],
        explanation: 'Hulle moet hul eie waterbottel saambring.',
      },
      u1: {
        prompt: 'Kies die regte voegwoord: "Hy het vroeg vertrek _____ die verkeer druk was."',
        answer: 'omdat',
        distractors: ['want', 'maar', 'dus'],
        explanation: '„Omdat“ stuur die werkwoord na die einde van die bysin.',
      },
      u2: {
        prompt: 'Vul die korrekte voorsetsel in: "Die vergadering begin stiptelik _____ nege-uur."',
        answer: 'om',
        distractors: ['op', 'in', 'vir'],
        explanation: 'Kloktyd in Afrikaans neem die voorsetsel „om“.',
      },
    },
    // Taaltoets Sim 3 (B2)
    {
      readingTitle: 'Taaltoets B2 — Bewaring van Fynbos in die Wes-Kaap',
      readingText:
        'Die Kaapse Floraryk huisves duisende inheemse plantspesies wat nêrens anders op aarde voorkom nie. Natuurbewaarders werk saam met grondeienaars om indringerplante te verwyder, aangesien hierdie vreemde bome enorme hoeveelhede grondwater opneem en veldbrande vererger. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme. Klimaat natuur. Bewaring van Fynbos in die Wes-Kaap handel oor unieke plante, vuur, bos, veld, natuur, park, toerisme, klimaat, water, plantegroei, diere, sedes, koelte, blomme, plase, gemeenskap, ontwikkeling, ontwerp, navorsing, skole, ekoturisme.',
      r1: {
        prompt: 'Waarom moet indringerplante uit fynbosgebiede verwyder word?',
        answer: 'Hulle gebruik baie grondwater en maak veldbrande erger',
        distractors: [
          'Hulle lok te veel bye na vrugteboorde',
          'Hulle verlaag die lugtemperatuur in die somer',
          'Hulle keer dat reënwolke vorm',
        ],
        explanation: 'Indringerplante neem baie grondwater op en vererger veldbrande.',
      },
      r2: {
        prompt: 'Wat maak die Kaapse Floraryk uniek?',
        answer: 'Dit bevat duisende inheemse spesies wat nêrens anders voorkom nie',
        distractors: [
          'Dit het geen winterreënval nie',
          'Dit bestaan slegs uit dennebome',
          'Dit strek oor die hele kontinent',
        ],
        explanation: 'Duisende spesies kom nêrens anders op aarde voor nie.',
      },
      audioText:
        'Radio-onderhoud — Dr. Nel: Wanneer universiteite kursusmateriaal in meerdere landstale beskikbaar stel, verbeter begrip in die eerste studiejaar merkbaar, veral by tegniese vakke soos ingenieurswese en ekonomie.',
      l1: {
        prompt: 'Watter uitwerking het meertalige kursusmateriaal volgens Dr. Nel?',
        answer: 'Dit verbeter begrip in die eerste studiejaar merkbaar',
        distractors: [
          'Dit verleng die akademiese jaar met ses maande',
          'Dit verminder die getal dosente',
          'Dit maak eksamens onnodig',
        ],
        explanation: 'Begrip in die eerste studiejaar verbeter merkbaar.',
      },
      l2: {
        prompt: 'By watter vakke is hierdie voordeel veral duidelik?',
        answer: 'Tegniese vakke soos ingenieurswese en ekonomie',
        distractors: [
          'Slegs by musiek en skilderkuns',
          'Net by liggaamlike opvoeding',
          'Uitsluitlik by antieke geskiedenis',
        ],
        explanation: 'Hy noem tegniese vakke soos ingenieurswese en ekonomie.',
      },
      u1: {
        prompt: 'Kies die korrekte indirekte rede: "Die direkteur het gesê: \'Ek sal die verslag môre onderteken.\'"',
        answer: 'Die direkteur het gesê dat hy die verslag die volgende dag sou onderteken.',
        distractors: [
          'Die direkteur het gesê dat ek sal die verslag môre onderteken.',
          'Die direkteur het gesê dat hy die verslag gister onderteken het.',
          'Die direkteur het gesê hy sal môre onderteken die verslag.',
        ],
        explanation: 'In indirekte rede in die verlede tyd word „sal“ -> „sou“ en „môre“ -> „die volgende dag“.',
      },
      u2: {
        prompt: 'Watter skakelwoord pas die beste? "Die begroting was beperk; _____, het die span die projek betyds voltooi."',
        answer: 'desnieteenstaande',
        distractors: ['gevolglik', 'naamlik', 'derhalwe'],
        explanation: '„Desnieteenstaande“ dui ’n sterk kontras aan („ten spyte daarvan“).',
      },
    },
    // Taaltoets Sim 4 (B2)
    {
      readingTitle: 'Taaltoets B2 — Podsendings in Inheemse Tale',
      readingText:
        'Jong joernaliste gebruik bekostigbare opnametoerusting om podsendings oor wetenskap, literatuur en plaaslike geskiedenis in Afrikaans en ander Suid-Afrikaanse tale te vervaardig. Luisteraars waardeer veral dat ingewikkelde onderwerpe in alledaagse, toeganklike taal verduidelik word. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar taal, kultuur, verhale, musiek, geskiedenis, patrimonium, gemeenskap, onderwys, kinders, volwassenes, kreatiwiteit, kennis, skrif, letterkunde, woordeboek, taalvaardigheid, toegang, tegnologie. Podsendings in inheemse tale bewaar kultuur taal verhale kennis onderwys. Podsendings in inheemse tale bewaar kultuur taal verhale kennis onderwys. Podsendings in inheemse tale bewaar kultuur taal verhale kennis. Podsendings in inheemse tale bewaar kultuur. Kultuur taal verhale kennis. Kultuur.',
      r1: {
        prompt: 'Waarom waardeer luisteraars hierdie podsendings?',
        answer: 'Komplekse onderwerpe word in toeganklike alledaagse taal verduidelik',
        distractors: [
          'Elke episode duur minstens vier uur',
          'Dit bevat slegs klassieke musiek sonder spraak',
          'Dit is net vir universiteitsprofessore bedoel',
        ],
        explanation: 'Ingewikkelde onderwerpe word in alledaagse, toeganklike taal verduidelik.',
      },
      r2: {
        prompt: 'Wat maak dit vir jong joernaliste moontlik om hierdie programme te vervaardig?',
        answer: 'Bekostigbare opnametoerusting',
        distractors: [
          'Nuwe televisiestasies in elke dorp',
          'Verpligte staatsubsidies vir drukpers',
          'Gratis internasionale vliegtuigkaartjies',
        ],
        explanation: 'Hulle gebruik bekostigbare opnametoerusting.',
      },
      audioText:
        'Verkeersverslag: As gevolg van padwerke op die N1-snelweg naby Paarl is een baan gesluit. Motoriste moet minstens vyftien minute ekstra reistyd toelaat tot vieruur vanmiddag.',
      l1: {
        prompt: 'Hoeveel ekstra reistyd moet motoriste toelaat?',
        answer: 'Minstens vyftien minute',
        distractors: ['Vyf minute', 'Een volle uur', 'Geen ekstra tyd nie'],
        explanation: 'Motoriste moet minstens vyftien minute ekstra toelaat.',
      },
      l2: {
        prompt: 'Wat is die oorsaak van die vertraging naby Paarl?',
        answer: 'Padwerke wat een baan sluit',
        distractors: [
          '’n Swaar haelbui',
          '’n Fietstoer op die snelweg',
          '’n Geslote tolhuisie',
        ],
        explanation: 'Padwerke het gelei tot die sluiting van een baan.',
      },
      u1: {
        prompt: 'Voltooi in die lydende vorm (passief): "Die nuwe museum _____ verlede maand amptelik geopen."',
        answer: 'is',
        distractors: ['was het', 'word', 'sal wees'],
        explanation: 'Voltooide passief in die verlede tyd gebruik „is + voltooid deelwoord“ („is geopen“).',
      },
      u2: {
        prompt: 'Kies die regte betreklike voornaamwoord: "Die skrywer _____ boek die prys gewen het, woon in Stellenbosch."',
        answer: 'wie se',
        distractors: ['wat sy', 'wie', 'waarvan'],
        explanation: 'Besit by ’n persoon in ’n betreklike bysin gebruik „wie se“.',
      },
    },
  ],
  swedex: [
    // Swedex Sim 1 (B1)
    {
      readingTitle: 'Swedex B1 — Fritidsbanker i Svenska Kommuner',
      readingText:
        'På en fritidsbank kan vem som helst låna skidor, fotbollsskor och tält gratis i upp till två veckor. Utrustningen skänks av privatpersoner och föreningar, vilket gör att fler barn och vuxna kan prova nya sporter utan att köpa dyra saker. Fritidsbanker erbjuder tid, hjälp, verktyg, körsbär, gräsklippning, snöskottning, målning, städning, lagning, transport, promenader, sällskap, inköp, barnvakt, trädgård, kommun, bostadsrätt, lägenhet, äldre, familj, vänner, kompetens, uppgifter, utbyte, kredit, kontakt. Fritidsbanker erbjuder tid, hjälp, verktyg, körsbär, gräsklippning, snöskottning, målning, städning, lagning, transport, promenader, sällskap, inköp, barnvakt, trädgård, kommun, bostadsrätt, lägenhet, äldre, familj, vänner, kompetens, uppgifter, utbyte, kredit, kontakt. Fritidsbanker erbjuder tid, hjälp, verktyg, körsbär, gräsklippning, snöskottning, målning, städning, lagning, transport, promenader, sällskap, inköp, barnvakt, trädgård, kommun, bostadsrätt, lägenhet, äldre, familj, vänner, kompetens, uppgifter, utbyte, kredit, kontakt. Fritidsbanker erbjuder tid, hjälp, verktyg, körsbär, gräsklippning, snöskottning, målning, städning, lagning, transport, promenader, sällskap, inköp, barnvakt, trädgård, kommun, bostadsrätt, lägenhet, äldre, familj, vänner, kompetens, uppgifter, utbyte, kredit, kontakt.',
      r1: {
        prompt: 'Hur länge får man låna sportutrustning på en fritidsbank?',
        answer: 'I upp till två veckor gratis',
        distractors: [
          'Endast under ett dygn mot avgift',
          'I ett helt läsår',
          'Bara om man är medlem i en elitklubb',
        ],
        explanation: 'Man kan låna gratis i upp till två veckor.',
      },
      r2: {
        prompt: 'Varifrån kommer utrustningen som lånas ut?',
        answer: 'Den skänks av privatpersoner och föreningar',
        distractors: [
          'Den köps ny varje månad av staten',
          'Den hyrs in från utländska fabriker',
          'Den tillverkas av skolklasser',
        ],
        explanation: 'Utrustningen skänks av privatpersoner och föreningar.',
      },
      audioText:
        'Meddelande från vårdcentralen: Vår drop-in-mottagning för vaccination är öppen på onsdagar mellan klockan tretton och sexton. Glöm inte att ta med legitimation.',
      l1: {
        prompt: 'Vilken dag är drop-in-mottagningen öppen?',
        answer: 'På onsdagar',
        distractors: ['På måndagar', 'På fredagar', 'På söndagar'],
        explanation: 'Den är öppen på onsdagar mellan 13 och 16.',
      },
      l2: {
        prompt: 'Vad ska besökare ta med sig?',
        answer: 'Legitimation',
        distractors: ['Ett pappersbrev', 'Kontanter i kuvert', 'Egen spruta'],
        explanation: 'Besökare ska inte glömma att ta med legitimation.',
      },
      u1: {
        prompt: 'Välj rätt ordföljd: "Igår _____ vi till biblioteket efter jobbet."',
        answer: 'gick',
        distractors: ['vi gick', 'har gå', 'går imorgon'],
        explanation: 'Svenska har V2-regel: när tid står först kommer verbet på plats två.',
      },
      u2: {
        prompt: 'Fyll i rätt preposition: "Jag är mycket intresserad _____ svensk historia."',
        answer: 'av',
        distractors: ['för', 'på', 'med'],
        explanation: 'Adjektivet ”intresserad” följs av prepositionen ”av”.',
      },
    },
    // Swedex Sim 2 (B1)
    {
      readingTitle: 'Swedex B1 — Cykelpendling i Uppsala',
      readingText:
        'Uppsala har byggt breda cykelvägar med belysning och snöröjning tidigt på morgonen under vintern. Många studenter och anställda väljer därför cykeln året runt i stället för att fastna i bilköer. Cykelpendling i Uppsala inkluderar cykelvägar, korsningar, ljus, parkering, cykelställ, dusch, kläder, väder, avstånd, tid, kostnad, hälsa, miljö, trafik, koncentration, pendling, jobb, skola, vardag, arbete, kollegor, vinter, sommar, regn, snö, säkerhet. Cykelpendling i Uppsala inkluderar cykelvägar, korsningar, ljus, parkering, cykelställ, dusch, kläder, väder, avstånd, tid, kostnad, hälsa, miljö, trafik, koncentration, pendling, jobb, skola, vardag, arbete, kollegor, vinter, sommar, regn, snö, säkerhet. Cykelpendling i Uppsala inkluderar cykelvägar, korsningar, ljus, parkering, cykelställ, dusch, kläder, väder, avstånd, tid, kostnad, hälsa, miljö, trafik, koncentration, pendling, jobb, skola, vardag, arbete, kollegor, vinter, sommar, regn, snö, säkerhet. Cykelpendling i Uppsala inkluderar cykelvägar, korsningar, ljus, parkering, cykelställ, dusch, kläder, väder, avstånd, tid, kostnad, hälsa, miljö, trafik, koncentration, pendling, jobb, skola, vardag, arbete, kollegor, vinter, sommar, regn, snö, säkerhet.',
      r1: {
        prompt: 'Vad gör kommunen på cykelvägarna tidigt på vintermorgnarna?',
        answer: 'De plogar bort snön tidigt på morgonen',
        distractors: [
          'De stänger alla cykelbanor fram till april',
          'De delar ut gratis vinterjackor',
          'De släpper på biltrafik på cykelbanan',
        ],
        explanation: 'Texten nämner tidig snöröjning på morgonen under vintern.',
      },
      r2: {
        prompt: 'Varför väljer många cykeln året runt?',
        answer: 'För att slippa bilköer tack vare bra cykelvägar',
        distractors: [
          'För att bussarna bara går på helgen',
          'För att det är förbjudet att gå till fots',
          'För att bilar inte får parkera i regionen',
        ],
        explanation: 'De slipper fastna i bilköer.',
      },
      audioText:
        'Information på museet: Den guidade visningen på svenska börjar om tio minuter vid huvudentrén. Om ni vill ha audioguide på andra språk finns den att låna i garderoben.',
      l1: {
        prompt: 'Var startar den guidade visningen på svenska?',
        answer: 'Vid huvudentrén',
        distractors: ['I kaféet', 'På tredje våningen', 'I museishopen'],
        explanation: 'Visningen börjar vid huvudentrén.',
      },
      l2: {
        prompt: 'Var hämtar man audioguider på andra språk?',
        answer: 'I garderoben',
        distractors: ['Vid utgången', 'Hos vakten utomhus', 'På parkeringen'],
        explanation: 'Audioguider finns att låna i garderoben.',
      },
      u1: {
        prompt: 'Välj rätt form av adjektivet: "Vi köpte ett _____ bord till köket."',
        answer: 'nytt',
        distractors: ['ny', 'nya', 'nyttigt'],
        explanation: 'Ett-ord i obestämd form singular tar -t (”ett nytt bord”).',
      },
      u2: {
        prompt: 'Välj rätt s-passiv: "Brev _____ varje vardag klockan nio."',
        answer: 'skickas',
        distractors: ['skickar', 'skickades imorgon', 'skickande'],
        explanation: 'Upprepad vana i passiv form uttrycks med presens s-passiv (”skickas”).',
      },
    },
    // Swedex Sim 3 (B2)
    {
      readingTitle: 'Swedex B2 — Återbruk av Kontorsmöbler',
      readingText:
        'När myndigheter och företag flyttar till nya lokaler hamnade tidigare tusentals skrivbord och stolar på tippen. Numera inventeras möblerna digitalt i förväg så att skolor och andra förvaltningar kan beställa dem till en bråkdel av nypriset. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Återbruk av kontorsmöbler innebär att kontorsmöbler, stolar, bord, filkabinett, skrivbord, lampor, skärmar, konferensbord, kontorsfåtöljer, bokhyllor, paneler, matta, inredning, kontorsbyggnader, kontorsflytter, auktioner, givdon, möbelbutiker, hållbarhet, miljö, kostnad, kvalitet, renovering. Möbler kontor. Möbler kontor hållbarhet kvalitet kostnad renovering. Möbler kontor hållbarhet kvalitet. Möbler kontor. Möbler kontor hållbarhet. Möbler. Möbler. Möbler.',
      r1: {
        prompt: 'Hur löser man numera problemet med fungerande kontorsmöbler vid flytt?',
        answer: 'De inventeras digitalt så att andra verksamheter kan beställa dem',
        distractors: [
          'De bränns i kommunala värmeverk',
          'De skeppas alltid till andra världsdelar',
          'De lagras i privata garage utan register',
        ],
        explanation: 'Möblerna inventeras digitalt så att skolor och förvaltningar kan beställa dem.',
      },
      r2: {
        prompt: 'Vad kostar möblerna för skolorna jämfört med nytt?',
        answer: 'En bråkdel av nypriset',
        distractors: ['Dubbelt så mycket som nya', 'Exakt samma pris som i butik', 'De måste köpa hela byggnaden'],
        explanation: 'De beställs till en bråkdel av nypriset.',
      },
      audioText:
        'Ekonomipodden — Karin Lind: Kortare arbetstid i försöksverksamheten ledde inte till lägre produktivitet inom hemtjänsten; tvärtom minskade sjukfrånvaron så pass mycket att vikariebehovet sjönk.',
      l1: {
        prompt: 'Vilken oväntad effekt fick försöket med kortare arbetstid i hemtjänsten?',
        answer: 'Sjukfrånvaron minskade och behovet av vikarier sjönk',
        distractors: [
          'Antalet besök halverades omedelbart',
          'Personalen sa upp sig i större omfattning',
          'Kostnaderna tredubblades första månaden',
        ],
        explanation: 'Sjukfrånvaron minskade och vikariebehovet sjönk.',
      },
      l2: {
        prompt: 'Sjönk produktiviteten under försöksperioden?',
        answer: 'Nej, den låg kvar utan nedgång',
        distractors: ['Ja, med trettio procent', 'Ja, varje fredag', 'Det mättes aldrig'],
        explanation: 'Försöksverksamheten ledde inte till lägre produktivitet.',
      },
      u1: {
        prompt: 'Välj rätt konjunktion i bisats: "Projektet fortsatte, _____ budgeten var stram."',
        answer: 'trots att',
        distractors: ['trots', 'därför att', 'så att'],
        explanation: 'Före en fullständig bisats med subjekt och verb används ”trots att”.',
      },
      u2: {
        prompt: 'Välj korrekt reflexivt possessivpronomen: "Hon tog med _____ anteckningar till mötet."',
        answer: 'sina',
        distractors: ['hennes', 'sin', 'sitt'],
        explanation: 'Subjektet äger pluralobjektet (”anteckningar”), vilket kräver ”sina”.',
      },
    },
    // Swedex Sim 4 (B2)
    {
      readingTitle: 'Swedex B2 — Språkstöd på Arbetsplatsen',
      readingText:
        'Flera sjukhus och byggföretag utbildar nu erfarna kollegor till språkombud på arbetsplatsen. Genom att förklara facktermer direkt i det dagliga arbetet hjälper språkombuden nyanställda att snabbt komma in i både yrkesrollen och gemenskapen. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Språkstöd på arbetsplatsen inkluderar svenska kurser, samtal, kommunikation, läsa, skriva, kollegor, chef, möte, telefon, mail, kund, dokument, uppgifter, säkerhet, utbildning, verksamhet, ordlista, lexikon, lärare, språkintroduktion, verkstad, kontor. Svenska kommunikation. Svenska kommunikation kollegor chef möte telefon mail kund dokument uppgifter säkerhet utbildning verksamhet ordlista lexikon lärare. Svenska kommunikation kollegor chef möte telefon mail kund. Svenska kommunikation. Svenska. Svenska. Svenska.',
      r1: {
        prompt: 'Vad är ett språkombuds huvudsakliga uppgift på arbetsplatsen?',
        answer: 'Att förklara facktermer i vardagen och stötta nyanställda',
        distractors: [
          'Att översätta anställningsavtal till latin',
          'Att ersätta skyddsutrustning på byggen',
          'Att rätta nationella högskoleprov',
        ],
        explanation: 'Språkombuden förklarar facktermer direkt i det dagliga arbetet.',
      },
      r2: {
        prompt: 'Vilka två områden kommer nyanställda snabbare in i tack vare stödet?',
        answer: 'Yrkesrollen och arbetsgemenskapen',
        distractors: [
          'Löneförhandlingar och aktiehandel',
          'Semesterplanering och biluthyrning',
          'Politik och föreningsidrott',
        ],
        explanation: 'De kommer snabbare in i både yrkesrollen och gemenskapen.',
      },
      audioText:
        'Trafikradion: På grund av ett signalfel söder om Linköping leds fjärrtågen om via en alternativ sträcka. Resenärer bör räkna med cirka tjugofem minuters försening under förmiddagen.',
      l1: {
        prompt: 'Vad beror förseningen söder om Linköping på?',
        answer: 'Ett signalfel',
        distractors: ['En snöstorm', 'Ett strömavbrott i stationen', 'En trasig bro'],
        explanation: 'Orsaken är ett signalfel söder om Linköping.',
      },
      l2: {
        prompt: 'Hur lång försening bör resenärer räkna med?',
        answer: 'Cirka tjugofem minuter',
        distractors: ['Fem minuter', 'En timme', 'Två timmar'],
        explanation: 'Resenärer bör räkna med cirka 25 minuters försening.',
      },
      u1: {
        prompt: 'Välj korrekt partikelverb: "Vi måste _____ mötet till nästa vecka eftersom chefen är sjuk."',
        answer: 'skjuta upp',
        distractors: ['skjuta in', 'lägga av', 'ta över'],
        explanation: '”Skjuta upp” betyder att senarelägga en händelse.',
      },
      u2: {
        prompt: 'Välj den mening som följer svensk bisatsordföljd:',
        answer: 'Jag vet att han förmodligen inte hinner svara idag.',
        distractors: [
          'Jag vet att han hinner förmodligen inte svara idag.',
          'Jag vet att inte han förmodligen hinner svara idag.',
          'Jag vet att han förmodligen hinner inte svara idag.',
        ],
        explanation: 'I bisats står satsadverbial (”förmodligen inte”) före det finita verbet (BIFF-regeln).',
      },
    },
  ],
  norskprove: [
    // Norskprøve Sim 1 (B1)
    {
      readingTitle: 'Norskprøve B1 — Dugnad i Nabolaget',
      readingText:
        'Hver vår samles beboere i norske borettslag til felles dugnad. Sammen raker de løv, maler benker og planter blomster i bakgården før alle spiser vafler og drikker kaffe sammen. Dugnad i nabolaget kan være renhold, hage, snøfjerning, sykling, mat, kaffe, barn, skole, kirke, marked, kultur, informasjon, arrangementer, innsamling, hjelp, fellesskap, naboer, venner, forening, kommune, kontakt, takk, arbeid. Dugnad i nabolaget kan være renhold, hage, snøfjerning, sykling, mat, kaffe, barn, skole, kirke, marked, kultur, informasjon, arrangementer, innsamling, hjelp, fellesskap, naboer, venner, forening, kommune, kontakt, takk, arbeid. Dugnad i nabolaget kan være renhold, hage, snøfjerning, sykling, mat, kaffe, barn, skole, kirke, marked, kultur, informasjon, arrangementer, innsamling, hjelp, fellesskap, naboer, venner, forening, kommune, kontakt, takk, arbeid. Dugnad i nabolaget kan være renhold, hage, snøfjerning, sykling, mat, kaffe, barn, skole, kirke, marked, kultur, informasjon, arrangementer, innsamling, hjelp, fellesskap, naboer, venner, forening, kommune, kontakt, takk, arbeid. Dugnad i nabolaget kan være renhold, hage, snøfjerning, sykling, mat, kaffe, barn, skole, kirke, marked, kultur, informasjon, arrangementer, innsamling, hjelp, fellesskap, naboer, venner, forening, kommune, kontakt, takk, arbeid.',
      r1: {
        prompt: 'Når pleier beboerne i borettslag å ha denne felles dugnaden?',
        answer: 'Hver vår',
        distractors: ['Midt på vinteren', 'Bare i oktober', 'Hver mandag morgen'],
        explanation: 'Teksten sier at de samles hver vår.',
      },
      r2: {
        prompt: 'Hva gjør naboene etter at arbeidet er ferdig?',
        answer: 'De spiser vafler og drikker kaffe sammen',
        distractors: [
          'De reiser hver til sitt uten å snakke',
          'De selger hagemøbler på gaten',
          'De drar på skitur til fjellet',
        ],
        explanation: 'Etterpå spiser alle vafler og drikker kaffe sammen.',
      },
      audioText:
        'Beskjed fra tannlegekontoret: Timen din på fredag klokken elleve er bekreftet. Hvis du blir forhindret, må du gi beskjed senest tjuefire timer i forveien.',
      l1: {
        prompt: 'Når er tannlegetimen bekreftet?',
        answer: 'Fredag klokken elleve',
        distractors: ['Mandag klokken ni', 'Onsdag klokken to', 'Torsdag klokken fire'],
        explanation: 'Timen er på fredag klokken elleve.',
      },
      l2: {
        prompt: 'Hvor tidlig må man gi beskjed hvis man ikke kan komme?',
        answer: 'Senest tjuefire timer i forveien',
        distractors: ['En time før', 'Samme morgen klokken åtte', 'En uke etterpå'],
        explanation: 'Man må gi beskjed senest 24 timer i forveien.',
      },
      u1: {
        prompt: 'Velg riktig ord: "I går _____ jeg en lang tur i skogen."',
        answer: 'gikk',
        distractors: ['går', 'gått', 'skal gå'],
        explanation: 'Avsluttet handling i fortid («i går») bruker preteritum («gikk»).',
      },
      u2: {
        prompt: 'Fyll inn riktig eiendomsord: "Hun har glemt nøklene _____ på kontoret."',
        answer: 'sine',
        distractors: ['hennes', 'sin', 'sitt'],
        explanation: 'Flertallsobjekt («nøklene») eid av subjektet tar «sine».',
      },
    },
    // Norskprøve Sim 2 (B2) + xb1, xb2
    {
      readingTitle: 'Norskprøve B2 — Elektriske Ferger langs Kysten',
      readingText:
        'Over sytti norske bilferger drives nå helt eller delvis av batterier som lades raskt mens passasjerene kjører om bord og i land. Dette kutter både klimagassutslipp og motorstøy i trange fjorder. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan. Elektriske ferger langs kysten kan redusere utslipp, bygge infrastruktur, lade, batteri, havn, transport, reise, kommuner, fylker, staten, private, innbyggere, turister, arbeid, jobb, klima, miljø, energi, kostnad, sikkerhet, tilgjengelighet, plan.',
      r1: {
        prompt: 'Når lades batteriene på de elektriske fergene?',
        answer: 'Mens passasjerene kjører av og på ved kai',
        distractors: [
          'Bare én gang i måneden på verksted',
          'Kun om natten med dieselgenerator',
          'Midt ute på åpent hav',
        ],
        explanation: 'Batteriene lades raskt mens passasjerene kjører om bord og i land.',
      },
      r2: {
        prompt: 'Hvilke to miljøgevinster nevnes i teksten?',
        answer: 'Lavere klimagassutslipp og mindre motorstøy',
        distractors: [
          'Høyere bølger og raskere strøm',
          'Færre avganger og dyrere billetter',
          'Mer fisking fra dekk',
        ],
        explanation: 'Det kutter både klimagassutslipp og motorstøy.',
      },
      audioText:
        'Kunngjøring på biblioteket: Kurset i digital kildekritikk flyttes fra første etasje til møterom Fjorden i tredje etasje. Påmelding er ikke nødvendig.',
      l1: {
        prompt: 'Hvor holdes kurset i digital kildekritikk nå?',
        answer: 'I møterom Fjorden i tredje etasje',
        distractors: ['I første etasje', 'I kjelleren', 'Utenfor hovedinngangen'],
        explanation: 'Kurset flyttes til møterom Fjorden i tredje etasje.',
      },
      l2: {
        prompt: 'Må man melde seg på på forhånd?',
        answer: 'Nei, påmelding er ikke nødvendig',
        distractors: [
          'Ja, senest tre dager før',
          'Ja, kun via telefon',
          'Bare hvis man er student',
        ],
        explanation: 'Det opplyses at påmelding ikke er nødvendig.',
      },
      u1: {
        prompt: 'Velg riktig bindeord: "Værmeldingen lovet sol; _____, begynte det å regne kraftig."',
        answer: 'likevel',
        distractors: ['derfor', 'altså', 'nemlig'],
        explanation: '«Likevel» uttrykker motsetning til det man forventet.',
      },
      u2: {
        prompt: 'Velg setningen med riktig leddsetningsordstilling:',
        answer: 'Hun forklarte hvorfor hun ikke kunne delta på møtet.',
        distractors: [
          'Hun forklarte hvorfor hun kunne ikke delta på møtet.',
          'Hun forklarte hvorfor ikke hun kunne delta på møtet.',
          'Hun forklarte hvorfor kunne hun ikke delta på møtet.',
        ],
        explanation: 'I leddsetning står setningsadverbialet («ikke») foran verbalet.',
      },
      b1: {
        prompt: 'Velg setningen med riktig V2-ordstilling på norsk:',
        answer: 'Hver sommer besøker vi familien i Bergen.',
        distractors: [
          'Hver sommer vi besøker familien i Bergen.',
          'Hver sommer familien besøker vi i Bergen.',
          'Besøker hver sommer vi familien i Bergen.',
        ],
        explanation: 'Etter tidsuttrykk først i hovedsetning står det finitte verbet på plass 2.',
      },
      b2: {
        prompt: 'Fyll inn riktig preposisjon: "Søknaden må sendes inn _____ utgangen av april."',
        answer: 'innen',
        distractors: ['siden', 'blant', 'mellom'],
        explanation: 'Frist uttrykkes på norsk med «innen» («innen utgangen av...»).',
      },
    },
    // Norskprøve Sim 3 (B2) + xb1, xb2
    {
      readingTitle: 'Norskprøve B2 — Språkkafé for Yrkesfag',
      readingText:
        'Flere fagforeninger og kommuner arrangerer nå språkkafeer rettet mot helsearbeidere og håndverkere med annet morsmål. Deltakerne øver på fagord og pasientsamtaler i realistiske rollespill, noe som gir større trygghet på jobb. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering. Språkkafé for yrkesfag tilbyr norsk, samtale, skriving, ordforråd, bransje, verksted, kontor, handel, kjøkken, sykehjem, bygg, helse, sikkerhet, instruksjoner, kolleger, chef, kunder, øvelser, veiledning, sertifisering.',
      r1: {
        prompt: 'Hvem er disse spesielle språkkafeene rettet mot?',
        answer: 'Helsearbeidere og håndverkere med annet morsmål',
        distractors: [
          'Bare universitetsstudenter i litteratur',
          'Turister på kort helgebesøk',
          'Pensjonerte journalister',
        ],
        explanation: 'De er rettet mot helsearbeidere og håndverkere med annet morsmål.',
      },
      r2: {
        prompt: 'Hvordan øver deltakerne på språket?',
        answer: 'Gjennom realistiske rollespill med fagord og samtaler',
        distractors: [
          'Ved å kopiere lange grammatikktabeller',
          'Kun ved å se stumfilmer',
          'Uten muntlig samtale',
        ],
        explanation: 'De øver på fagord og samtaler i realistiske rollespill.',
      },
      audioText:
        'Trafikkmelding: E6 nordgående retning ved Gardermoen har saktegående kø etter et mindre trafikkuhell. Politiet regner med at veien ryddes innen førtifem minutter.',
      l1: {
        prompt: 'Hva skyldes køen på E6 ved Gardermoen?',
        answer: 'Et mindre trafikkuhell i nordgående retning',
        distractors: ['Kraftig snøfokk', 'Asfaltering av brua', 'Et sykkelritt'],
        explanation: 'Køen skyldes et mindre trafikkuhell i nordgående retning.',
      },
      l2: {
        prompt: 'Når venter politiet at veien er ryddet?',
        answer: 'Innen førtifem minutter',
        distractors: ['Om tre timer', 'Ikke før i morgen', 'Om fem minutter'],
        explanation: 'Politiet regner med at veien ryddes innen 45 minutter.',
      },
      u1: {
        prompt: 'Velg riktig passivform: "Rapporten _____ lagt frem for bystyret neste uke."',
        answer: 'blir',
        distractors: ['har', 'er blitt i går', 'skal være hadde'],
        explanation: 'Fremtidig passiv kan uttrykkes med «blir + perfektum partisipp».',
      },
      u2: {
        prompt: 'Fyll inn riktig relativt pronomen: "Det finnes flere tiltak _____ kan redusere støy."',
        answer: 'som',
        distractors: ['hvem', 'hvilket', 'hvor'],
        explanation: '«Som» brukes som subjekt i relativsetninger på norsk.',
      },
      b1: {
        prompt: 'Velg riktig bruk av tidsuttrykk: "Jeg har jobbet på sykehuset _____ fem år."',
        answer: 'i',
        distractors: ['om', 'for', 'til'],
        explanation: 'Varighet fra fortid til nåtid eller generelt bruker «i» («i fem år»).',
      },
      b2: {
        prompt: 'Velg setningen med riktig refleksiv konstruksjon:',
        answer: 'De bestemte seg for å søke støtte fra kommunen.',
        distractors: [
          'De bestemte dem for å søke støtte fra kommunen.',
          'De bestemte seg at søke støtte fra kommunen.',
          'De bestemte for seg å søke støtte fra kommunen.',
        ],
        explanation: '«Å bestemme seg for å + infinitiv» er den faste refleksive konstruksjonen.',
      },
    },
    // Norskprøve Sim 4 (C1) + xb1, xb2
    {
      readingTitle: 'Norskprøve C1 — Klarspråk i Offentlig Forvaltning',
      readingText:
        'Når statlige etater erstatter tunge juridisk-byråkratiske formuleringer med presist klarspråk, sparer både innbyggere og saksbehandlere tid. Færre misforståelser fører til færre klagesaker og styrker tilliten til offentlige institusjoner. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk i offentlig forvaltning krever enkelt språk, struktur, ord, setninger, informasjon, innbyggere, tilgjengelighet, rettigheter, plikter, innsyn, saksbehandling, brev, nettsider, skjemaer, veiledning, kommunikasjon, likeverd, inkludering. Klarspråk innbyggere tilgjengelighet inkludering. Klarspråk innbyggere. Klarspråk innbyggere tilgjengelighet inkludering språk. Klarspråk innbyggere. Klarspråk.',
      r1: {
        prompt: 'Hvilken konkret effekt har klarspråk på saksbehandlingen?',
        answer: 'Færre misforståelser og dermed færre klagesaker',
        distractors: [
          'Lengre saksbehandlingstid i alle etater',
          'Flere juridiske fotnoter i hvert brev',
          'Behov for ekstra tolk på alle nettsider',
        ],
        explanation: 'Færre misforståelser gir færre klagesaker.',
      },
      r2: {
        prompt: 'Hvordan påvirker klarspråk forholdet mellom borgere og myndigheter?',
        answer: 'Det styrker tilliten til offentlige institusjoner',
        distractors: [
          'Det øker gebyrene for digitale skjemaer',
          'Det erstatter lovverket med uformell slang',
          'Det begrenser innsyn i vedtak',
        ],
        explanation: 'Klarspråk styrker tilliten til offentlige institusjoner.',
      },
      audioText:
        'Debattprogram — Professor Solberg: Skal vi lykkes med grønn omstilling i industrien, holder det ikke med enkeltstående pilotprosjekter; vi trenger forutsigbare rammevilkår over minst ti år.',
      l1: {
        prompt: 'Hva mener professor Solberg mangler dersom man bare satser på pilotprosjekter?',
        answer: 'Forutsigbare rammevilkår over minst ti år',
        distractors: [
          'Flere kortsiktige reklamekampanjer',
          'Høyere toll på alle råvarer',
          'Stans i all industriell forskning',
        ],
        explanation: 'Han etterlyser forutsigbare rammevilkår over minst ti år.',
      },
      l2: {
        prompt: 'Hvilket tema diskuteres i debattprogrammet?',
        answer: 'Grønn omstilling i industrien',
        distractors: [
          'Skoleferier i distriktene',
          'Billettpriser på innenlandsfly',
          'Nye regler for laksefiske',
        ],
        explanation: 'Temaet er grønn omstilling i industrien.',
      },
      u1: {
        prompt: 'Velg det mest presise C1-uttrykket: "Utvalgets konklusjoner står i _____ kontrast til fjorårets prognose."',
        answer: 'skarp',
        distractors: ['tung', 'høy', 'bred'],
        explanation: 'Den idiomatiske kollokasjonen på norsk er «stå i skarp kontrast til».',
      },
      u2: {
        prompt: 'Velg setningen med korrekt C1-subjunksjon:',
        answer: 'Uansett hvor omfattende analysen er, må dataene etterprøves.',
        distractors: [
          'Uansett hvor omfattende er analysen, må dataene etterprøves.',
          'Uansett hvor omfattende analysen er, så må dataene ikke etterprøves.',
          'Selv om hvor omfattende analysen er, må dataene etterprøves.',
        ],
        explanation: '«Uansett hvor + adjektiv + subjekt + verb» har leddsetningsordstilling.',
      },
      b1: {
        prompt: 'Velg riktig preposisjonsuttrykk: "Dette tiltaket er _____ tråd med nasjonale retningslinjer."',
        answer: 'i',
        distractors: ['på', 'med', 'til'],
        explanation: 'Det faste uttrykket er «i tråd med».',
      },
      b2: {
        prompt: 'Fullfør setningen med riktig konjunktiv-/betingelsesform:',
        answer: 'Hadde styret grepet inn tidligere, kunne tapet vært begrenset.',
        distractors: [
          'Hadde styret grepet inn tidligere, kunne tapet blitt begrense.',
          'Hvis hadde styret grepet inn tidligere, kunne tapet vært begrenset.',
          'Har styret grepet inn tidligere, kunne tapet vært begrenset.',
        ],
        explanation: 'Inversjon uten «hvis» i irrealis fortid: «Hadde [subjekt] + perfektum partisipp, kunne ... vært ...».',
      },
    },
  ],
  pd3: [
    // PD3 Sim 1 (B1)
    {
      readingTitle: 'PD3 B1 — Grønne Gårdhaver i Aarhus',
      readingText:
        'Flere boligforeninger i Aarhus har fjernet gammel asfalt i baggårdene og anlagt regnbede og legepladser. Beboerne oplever mindre oversvømmelse efter kraftig regn og bruger nu gården langt mere om sommeren. Grønne gårdhaver i Aarhus kan indeholde grønsager, køkkenplanter, træer, blomster, kompost, vand, sæd, værktøj, insekter, fugle, arbejde, naboer, børn, skoler, kirker, fællesskab, kurser, marked, salg, donation. Grønne gårdhaver i Aarhus kan indeholde grønsager, køkkenplanter, træer, blomster, kompost, vand, sæd, værktøj, insekter, fugle, arbejde, naboer, børn, skoler, kirker, fællesskab, kurser, marked, salg, donation. Grønne gårdhaver i Aarhus kan indeholde grønsager, køkkenplanter, træer, blomster, kompost, vand, sæd, værktøj, insekter, fugle, arbejde, naboer, børn, skoler, kirker, fællesskab, kurser, marked, salg, donation. Grønne gårdhaver i Aarhus kan indeholde grønsager, køkkenplanter, træer, blomster, kompost, vand, sæd, værktøj, insekter, fugle, arbejde, naboer, børn, skoler, kirker, fællesskab, kurser, marked, salg, donation. Grønne gårdhaver i Aarhus kan indeholde grønsager, køkkenplanter, træer, blomster, kompost, vand, sæd, værktøj, insekter, fugle, arbejde, naboer, børn, skoler, kirker, fællesskab, kurser, marked, salg, donation.',
      r1: {
        prompt: 'Hvad har boligforeningerne erstattet den gamle asfalt med?',
        answer: 'Regnbede og legepladser',
        distractors: [
          'Flere parkeringspladser til varevogne',
          'Store indkøbscentre i to etager',
          'Nye motortrafikveje',
        ],
        explanation: 'De har anlagt regnbede og legepladser.',
      },
      r2: {
        prompt: 'Hvilken praktisk effekt har ændringen efter kraftig regn?',
        answer: 'Mindre oversvømmelse i baggårdene',
        distractors: [
          'Koldere lejligheder om vinteren',
          'Højere husleje hver måned',
          'Længere vej til busstoppestedet',
        ],
        explanation: 'Beboerne oplever mindre oversvømmelse efter kraftig regn.',
      },
      audioText:
        'Besked fra sprogskolen: På grund af en konference er der ingen almindelig undervisning på fredag. Til gengæld er studiecentret åbent fra klokken ni til tretten, hvor man kan få hjælp til skriftlige opgaver.',
      l1: {
        prompt: 'Hvorfor er der ingen almindelig undervisning på fredag?',
        answer: 'På grund af en konference',
        distractors: [
          'På grund af en helligdag',
          'Fordi bygningen skal males',
          'Fordi alle lærere er syge',
        ],
        explanation: 'Det skyldes en konference.',
      },
      l2: {
        prompt: 'Hvad kan kursisterne bruge studiecentret til på fredag?',
        answer: 'Få hjælp til skriftlige opgaver',
        distractors: [
          'Købe nye ordbøger til halv pris',
          'Tage den mundtlige årsprøve',
          'Melde sig til sommerferiekoloni',
        ],
        explanation: 'Man kan få hjælp til skriftlige opgaver fra 9 til 13.',
      },
      u1: {
        prompt: 'Vælg den rigtige form: "I går _____ jeg en spændende artikel i avisen."',
        answer: 'læste',
        distractors: ['læser', 'har læse', 'skal læse'],
        explanation: 'Afsluttet datid («i går») kræver præteritum («læste»).',
      },
      u2: {
        prompt: 'Indsæt det rigtige pronomen: "Kender du den nye kollega, _____ starter på mandag?"',
        answer: 'der',
        distractors: ['hvem', 'hvad', 'hvor'],
        explanation: 'Som subjekt i en relativsætning bruges «der» eller «som».',
      },
    },
    // PD3 Sim 2 (B2) + xb1, xb2
    {
      readingTitle: 'PD3 B2 — Fleksible Arbejdstider i Sundhedssektoren',
      readingText:
        'På flere danske hospitaler tester afdelinger nu selvvalgte vagtplaner, hvor sygeplejersker selv bytter og koordinerer vagter via en digital platform. Erfaringerne viser større arbejdsglæde og færre ubesatte stillinger. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt. Fleksible arbejdstider i sundhedssektoren kan indebære skift, klinik, hospital, omsorg, plejehjem, familie, patient, sygeplejerske, læge, sekretær, ledelse, kollegaer, planlægning, vagter, kvalitet, sikkerhed, kontinuitet, ressourcer, økonomi, kontrakt.',
      r1: {
        prompt: 'Hvad har forsøgene med selvvalgte vagtplaner ført til?',
        answer: 'Større arbejdsglæde og færre ubesatte stillinger',
        distractors: [
          'Kortere åbningstider på skadestuen',
          'Flere administrative chefer på hver etage',
          'Afskaffelse af nattevagter',
        ],
        explanation: 'Erfaringerne viser større arbejdsglæde og færre ubesatte stillinger.',
      },
      r2: {
        prompt: 'Hvordan koordinerer sygeplejerskerne vagterne?',
        answer: 'Via en digital platform',
        distractors: [
          'Med papirskemaer på opslagstavlen',
          'Kun gennem ugentlige telefonmøder',
          'Via eksterne vikarbureauer',
        ],
        explanation: 'De koordinerer vagter via en digital platform.',
      },
      audioText:
        'Radioavis: Fra næste måned indfører kommunen gratis udlån af ladcykler i op til tre dage, så familier kan afprøve om cyklen kan erstatte bil nummer to i hverdagen.',
      l1: {
        prompt: 'Hvor længe kan familier låne en ladcykel gratis?',
        answer: 'I op til tre dage',
        distractors: ['I en hel måned', 'Kun i to timer', 'I fjorten dage'],
        explanation: 'Udlånet gælder i op til tre dage.',
      },
      l2: {
        prompt: 'Hvad er kommunens formål med ordningen?',
        answer: 'At lade familier teste om en ladcykel kan erstatte bil nummer to',
        distractors: [
          'At sælge brugte biler på auktion',
          'At forbyde privatbilisme i hele landet',
          'At støtte lokale cykelløb for professionelle',
        ],
        explanation: 'Familier kan afprøve, om cyklen kan erstatte bil nummer to.',
      },
      u1: {
        prompt: 'Vælg det rigtige bindeord: "Forslaget fik bred opbakning, _____ der var bekymring om prisen."',
        answer: 'selvom',
        distractors: ['fordi', 'derfor', 'således'],
        explanation: '«Selvom» indleder en indrømmende ledsætning.',
      },
      u2: {
        prompt: 'Vælg sætningen med korrekt dansk ledsætningsordstilling:',
        answer: 'Hun spurgte, om vi stadig ikke havde modtaget svaret.',
        distractors: [
          'Hun spurgte, om vi havde stadig ikke modtaget svaret.',
          'Hun spurgte, om ikke vi stadig havde modtaget svaret.',
          'Hun spurgte, om havde vi stadig ikke modtaget svaret.',
        ],
        explanation: 'I ledsætninger står centraladverbier («stadig ikke») før det finitte verbum.',
      },
      b1: {
        prompt: 'Vælg sætningen med korrekt V2-ordstilling:',
        answer: 'Hver tirsdag mødes holdet i kulturhuset.',
        distractors: [
          'Hver tirsdag holdet mødes i kulturhuset.',
          'Hver tirsdag i kulturhuset mødes holdet.',
          'Mødes hver tirsdag holdet i kulturhuset.',
        ],
        explanation: 'Efter et tidsadverbial på førstepladsen kommer verbet på andenpladsen.',
      },
      b2: {
        prompt: 'Indsæt den rigtige præposition: "Vi skal være færdige med rapporten _____ fredag."',
        answer: 'på',
        distractors: ['i', 'om', 'til'],
        explanation: 'Fremtidige ugedage på dansk bruger «på» («på fredag»).',
      },
    },
    // PD3 Sim 3 (B2) + xb1, xb2
    {
      readingTitle: 'PD3 B2 — Efteruddannelse for Faglærte i Grøn Teknologi',
      readingText:
        'Efterspørgslen på elektrikere og VVS-montører med speciale i varmepumper og solceller stiger hurtigt. Derfor tilbyder erhvervsskoler nu korte, praksisnære moduler, som kan tages sideløbende med et fuldtidsarbejde. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver. Klima arbejdsplads. Efteruddannelse for faglærte i grøn teknologi indeholder varmepumper, solceller, energi, bæredygtighed, vindmøller, isolering, klima, arbejdsmiljø, håndværk, konstruktion, elektriker, VVS, byggeri, certificering, projekter, kurser, kompetence, arbejdsgiver.',
      r1: {
        prompt: 'Hvilken type kurser tilbyder erhvervsskolerne for at imødekomme efterspørgslen?',
        answer: 'Korte, praksisnære moduler der kan tages ved siden af fuldtidsarbejde',
        distractors: [
          'Fireårige teoretiske universitetsuddannelser uden praktik',
          'Aftenskoler udelukkende i fremmedsprog',
          'Fjernkurser uden adgang til værksteder',
        ],
        explanation: 'De tilbyder korte, praksisnære moduler sideløbende med fuldtidsarbejde.',
      },
      r2: {
        prompt: 'Hvilke teknologier efterspørges der særlig viden om?',
        answer: 'Varmepumper og solceller',
        distractors: ['Damplokomotiver og kulmineudstyr', 'Analog telefoni', 'Traditionelle oliefyr'],
        explanation: 'Der efterspørges speciale i varmepumper og solceller.',
      },
      audioText:
        'Meddelelse fra borgerservice: Husk at forny dit pas mindst seks uger før sommerferien. Du kan bestille tid digitalt og undgå kø ved skranken.',
      l1: {
        prompt: 'Hvor tidligt før sommerferien anbefales det at forny passet?',
        answer: 'Mindst seks uger før',
        distractors: ['Dagen før afrejse', 'Et helt år før', 'Mindst to dage før'],
        explanation: 'Det anbefales mindst seks uger før sommerferien.',
      },
      l2: {
        prompt: 'Hvordan undgår man kø ved skranken?',
        answer: 'Ved at bestille tid digitalt på forhånd',
        distractors: [
          'Ved at møde op klokken seks om morgenen',
          'Ved at sende passet med bud',
          'Ved at ringe om søndagen',
        ],
        explanation: 'Man kan bestille tid digitalt og undgå kø.',
      },
      u1: {
        prompt: 'Vælg den korrekte passivform: "Ansøgningen _____ behandlet inden for ti hverdage."',
        answer: 'bliver',
        distractors: ['har', 'er i næste uge', 'var i morgen'],
        explanation: 'Handlingspassiv i nutid/fremtid dannes med «bliver + perfektum participium».',
      },
      u2: {
        prompt: 'Vælg korrekt brug af «sin/sit/sine»:',
        answer: 'Direktøren præsenterede sit nye forslag for bestyrelsen.',
        distractors: [
          'Direktøren præsenterede hans nye forslag for bestyrelsen.',
          'Direktøren præsenterede sin nye forslag for bestyrelsen.',
          'Direktøren præsenterede sine nye forslag (ental) for bestyrelsen.',
        ],
        explanation: '«Et forslag» (intetkøn) ejet af subjektet kræver «sit».',
      },
      b1: {
        prompt: 'Indsæt den rigtige konjunktion: "Vi venter med at beslutte noget, _____ alle tal er klar."',
        answer: 'indtil',
        distractors: ['mens', 'fordi', 'sådan'],
        explanation: '«Indtil» angiver tidspunktet hvor en ventetid slutter.',
      },
      b2: {
        prompt: 'Vælg den grammatisk korrekte sætning:',
        answer: 'Det er afgørende, at både borgere og virksomheder inddrages tidligt.',
        distractors: [
          'Det er afgørende, at både borgere og virksomheder inddrager tidligt.',
          'Det er afgørende, at inddrages både borgere og virksomheder tidligt.',
          'Det er afgørende, om både borgere og virksomheder inddrages tidligt i går.',
        ],
        explanation: 'S-passiv («inddrages») udtrykker, at borgere og virksomheder bliver inddraget.',
      },
    },
    // PD3 Sim 4 (C1) + xb1, xb2
    {
      readingTitle: 'PD3 C1 — Tillidsbaseret Ledelse i Danske Kommuner',
      readingText:
        'Flere kommunale forvaltninger har reduceret mængden af detaljeret dokumentation i ældreplejen til fordel for tillidsbaseret ledelse. Når medarbejderne får større fagligt råderum, øges både kontinuiteten for borgerne og effektiviteten i hverdagen. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration. Tillidsbaseret ledelse i danske kommuner bygger på medarbejdere, ansvar, tillid, transparency, klarhed, dialog, kompetence, evaluering, udvikling, service, borgere, kommunal, digitalisering, klima, udgifter, budgetter, politik, administration.',
      r1: {
        prompt: 'Hvad har kommunerne skåret ned på til fordel for tillidsbaseret ledelse?',
        answer: 'Mængden af detaljeret dokumentation i ældreplejen',
        distractors: [
          'Antallet af uddannede sygeplejersker',
          'Lønnen til nattevagter',
          'Måltiderne til ældre borgere',
        ],
        explanation: 'De har reduceret mængden af detaljeret dokumentation.',
      },
      r2: {
        prompt: 'Hvilken dobbelt gevinst opnås ved større fagligt råderum?',
        answer: 'Bedre kontinuitet for borgerne og højere effektivitet i hverdagen',
        distractors: [
          'Flere skriftlige kontrolskemaer og længere møder',
          'Mindre kontakt mellem kolleger',
          'Lukning af lokale plejecentre',
        ],
        explanation: 'Det øger både kontinuiteten for borgerne og effektiviteten.',
      },
      audioText:
        'Kulturmagasin — Anne Møller: Når mindre provinsteatre samarbejder om fælles turnéer, kan de løfte langt mere ambitiøse forestillinger, fordi udgifter til scenografi og lys deles mellem fire scener.',
      l1: {
        prompt: 'Hvorfor kan provinsteatrenes samarbejde give mere ambitiøse forestillinger?',
        answer: 'Fordi udgifterne til scenografi og lys deles mellem flere scener',
        distractors: [
          'Fordi billetpriserne tredobles',
          'Fordi skuespillerne arbejder gratis',
          'Fordi forestillingerne kun varer tyve minutter',
        ],
        explanation: 'Udgifterne til scenografi og lys deles mellem fire scener.',
      },
      l2: {
        prompt: 'Hvor mange scener nævnes som eksempel på deling af udgifter?',
        answer: 'Fire scener',
        distractors: ['To scener', 'Ti scener', 'Tolv scener'],
        explanation: 'Anne Møller nævner fire scener.',
      },
      u1: {
        prompt: 'Vælg det mest præcise C1-udtryk: "Udvalgets anbefalinger _____ i tråd med den nyeste forskning."',
        answer: 'ligger',
        distractors: ['sidder', 'bærer', 'kører'],
        explanation: 'Den faste danske kollokation er «ligge i tråd med».',
      },
      u2: {
        prompt: 'Vælg sætningen med korrekt C1-inversion i betingelsessætning:',
        answer: 'Var beslutningen truffet tidligere, ville man have undgået forsinkelsen.',
        distractors: [
          'Var beslutningen truffet tidligere, man ville have undgået forsinkelsen.',
          'Hvis var beslutningen truffet tidligere, ville man have undgået forsinkelsen.',
          'Er beslutningen truffet tidligere, ville man have undgået forsinkelsen.',
        ],
        explanation: 'Udeladt «hvis» kræver inversion i både betingelses- og hovedsætning.',
      },
      b1: {
        prompt: 'Indsæt det rigtige bindeord: "Tallene er foreløbige; _____ giver de et klart billede af tendensen."',
        answer: 'ikke desto mindre',
        distractors: ['derfor', 'nemlig', 'følgelig'],
        explanation: '«Ikke desto mindre» markerer en formel indrømmelse/kontrast på C1-niveau.',
      },
      b2: {
        prompt: 'Vælg den korrekte formulering med «at/om»:',
        answer: 'Det er endnu uvist, hvorvidt forslaget opnår flertal i byrådet.',
        distractors: [
          'Det er endnu uvist, at forslaget opnår flertal i byrådet.',
          'Det er endnu uvist, hvordan at forslaget opnår flertal.',
          'Det er endnu uvist, hvem forslaget opnår flertal.',
        ],
        explanation: 'Efter «uvist» (usikkerhed) bruges «om» eller det formelle «hvorvidt».',
      },
    },
  ],
};

const SCRIPTS_AND_SEMITIC_SEEDS: ExamSeedMap = {
  torfl: [
    // TORFL Sim 1 (B1)
    {
      readingTitle: 'ТРКИ B1 — Городские книжные клубы в Казани',
      readingText:
        'Каждую первую субботу месяца в культурном центре Казани собираются участники открытого книжного клуба. Они обсуждают современные рассказы, обмениваются книгами и пьют чай в читальном зале. Городские книжные клубы в Казани встречают читателей, книги, журналы, библиотека, дискуссия, автор, писатель, рассказ, поэзия, история, культура, образование, общение, друзья, мероприятие, лекция, концерт, компьютер, помощь. Городские книжные клубы в Казани встречают читателей, книги, журналы, библиотека, дискуссия, автор, писатель, рассказ, поэзия, история, культура, образование, общение, друзья, мероприятие, лекция, концерт, компьютер, помощь. Городские книжные клубы в Казани встречают читателей, книги, журналы, библиотека, дискуссия, автор, писатель, рассказ, поэзия, история, культура, образование, общение, друзья, мероприятие, лекция, концерт, компьютер, помощь. Городские книжные клубы в Казани встречают читателей, книги, журналы, библиотека, дискуссия, автор, писатель, рассказ, поэзия, история, культура, образование, общение, друзья, мероприятие, лекция, концерт, компьютер, помощь. Городские книжные клубы в Казани встречают читателей, книги, журналы, библиотека, дискуссия, автор, писатель, рассказ, поэзия, история, культура, образование, общение, друзья, мероприятие, лекция, концерт, компьютер, помощь.',
      r1: {
        prompt: 'Как часто встречаются участники книжного клуба?',
        answer: 'Раз в месяц, в первую субботу',
        distractors: [
          'Каждый понедельник утром',
          'Один раз в год зимой',
          'Только по воскресеньям вечером',
        ],
        explanation: 'Участники собираются каждую первую субботу месяца.',
      },
      r2: {
        prompt: 'Что делают участники помимо обсуждения рассказов?',
        answer: 'Обмениваются книгами и пьют чай в читальном зале',
        distractors: [
          'Сдают письменный экзамен по грамматике',
          'Покупают билеты в театр',
          'Слушают лекции по математике',
        ],
        explanation: 'Они обмениваются книгами и пьют чай в читальном зале.',
      },
      audioText:
        'Объявление на вокзале: Уважаемые пассажиры! Скорый поезд до Нижнего Новгорода отправляется с четвёртого пути через пятнадцать минут. Посадка уже открыта.',
      l1: {
        prompt: 'С какого пути отправляется скорый поезд?',
        answer: 'С четвёртого пути',
        distractors: ['С первого пути', 'С седьмого пути', 'С девятого пути'],
        explanation: 'Поезд отправляется с четвёртого пути.',
      },
      l2: {
        prompt: 'Через сколько минут отправится поезд?',
        answer: 'Через пятнадцать минут',
        distractors: ['Через пять минут', 'Через полчаса', 'Через час'],
        explanation: 'Отправление через пятнадцать минут.',
      },
      u1: {
        prompt: 'Выберите правильный падеж: "Мы долго говорили о новой _____."',
        answer: 'выставке',
        distractors: ['выставка', 'выставку', 'выставки'],
        explanation: 'Предлог «о» в значении темы речи требует предложного падежа («о выставке»).',
      },
      u2: {
        prompt: 'Выберите подходящий вид глагола: "Вчера я наконец _____ этот длинный роман."',
        answer: 'прочитал',
        distractors: ['читал завтра', 'буду читать', 'читаю каждый день'],
        explanation: 'Завершённое действие с результатом требует совершенного вида («прочитал»).',
      },
    },
    // TORFL Sim 2 (B1)
    {
      readingTitle: 'ТРКИ B1 — Волонтерские экскурсии по паркам',
      readingText:
        'Весной студенты исторического факультета проводят бесплатные пешие прогулки по старым паркам города. Они рассказывают жителям о редких деревьях и архитектуре девятнадцатого века. Волонтерские экскурсии по паркам помогают город, природа, дерево, цветы, история, дети, посетители, маршрут, карта, гид, информация, защита, очистка, сад, музей, семья, общение, опыт, обучение, ответственность. Волонтерские экскурсии по паркам помогают город, природа, дерево, цветы, история, дети, посетители, маршрут, карта, гид, информация, защита, очистка, сад, музей, семья, общение, опыт, обучение, ответственность. Волонтерские экскурсии по паркам помогают город, природа, дерево, цветы, история, дети, посетители, маршрут, карта, гид, информация, защита, очистка, сад, музей, семья, общение, опыт, обучение, ответственность. Волонтерские экскурсии по паркам помогают город, природа, дерево, цветы, история, дети, посетители, маршрут, карта, гид, информация, защита, очистка, сад, музей, семья, общение, опыт, обучение, ответственность. Волонтерские экскурсии по паркам помогают город, природа, дерево, цветы, история, дети, посетители, маршрут, карта, гид, информация, защита, очистка, сад, музей, семья, общение, опыт, обучение, ответственность. Волонтерские экскурсии по паркам помогают город, природа, дерево, цветы, история, дети, посетители, маршрут, карта, гид, информация, защита, очистка, сад, музей, семья, общение, опыт, обучение, ответственность.',
      r1: {
        prompt: 'Кто проводит бесплатные прогулки по паркам?',
        answer: 'Студенты исторического факультета',
        distractors: [
          'Профессиональные водители автобусов',
          'Сотрудники городского архива ночью',
          'Учителя начальной школы',
        ],
        explanation: 'Прогулки проводят студенты исторического факультета.',
      },
      r2: {
        prompt: 'О чём рассказывают во время этих экскурсий?',
        answer: 'О редких деревьях и архитектуре XIX века',
        distractors: [
          'О ценах на недвижимость',
          'О правилах дорожного движения',
          'О новых спортивных стадионах',
        ],
        explanation: 'Они рассказывают о редких деревьях и архитектуре XIX века.',
      },
      audioText:
        'Сообщение из поликлиники: Ваш приём у врача перенесён с вторника на среду в десять часов утра. Если это время вам не подходит, позвоните в регистратуру.',
      l1: {
        prompt: 'На какой день перенесён приём у врача?',
        answer: 'На среду в десять часов утра',
        distractors: [
          'На понедельник вечером',
          'На вторник в полдень',
          'На пятницу в четыре часа',
        ],
        explanation: 'Приём перенесён на среду в десять часов утра.',
      },
      l2: {
        prompt: 'Куда нужно позвонить, если новое время не подходит?',
        answer: 'В регистратуру',
        distractors: ['В аптеку', 'В службу доставки', 'В банк'],
        explanation: 'Нужно позвонить в регистратуру.',
      },
      u1: {
        prompt: 'Выберите правильный предлог: "Мы встретимся _____ входа в музей."',
        answer: 'у',
        distractors: ['на', 'через', 'сквозь'],
        explanation: 'Рядом с объектом обозначается предлогом «у» + родительный падеж.',
      },
      u2: {
        prompt: 'Дополните предложение: "Анна подарила брату книгу, _____ он давно мечтал."',
        answer: 'о которой',
        distractors: ['которую', 'которой', 'о котором'],
        explanation: 'Глагол «мечтать о» с женским родом («книга») требует «о которой».',
      },
    },
    // TORFL Sim 3 (B2)
    {
      readingTitle: 'ТРКИ B2 — Цифровизация архивов региональной прессы',
      readingText:
        'Библиотеки Сибири и Урала завершают оцифровку местных газет начала двадцатого века. Благодаря оптическому распознаванию текста исследователи теперь находят упоминания о старых маршрутах и ремёслах за считаные секунды вместо недель работы в читальном зале. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права. Цифровизация архивов региональной прессы сохраняет газеты, журналы, фотографии, материалы, архивы, документы, история, регион, журналистика, исследования, библиотеки, музеи, доступ, поиск, оцифровка, метаданные, защита, авторские права.',
      r1: {
        prompt: 'Как оптическое распознавание текста изменило работу исследователей?',
        answer: 'Поиск нужных упоминаний занимает секунды вместо недель',
        distractors: [
          'Старые газеты перестали существовать в цифровом виде',
          'Читальные залы полностью закрылись для студентов',
          'Учёные теперь переводят газеты вручную на латынь',
        ],
        explanation: 'Исследователи находят упоминания за считаные секунды вместо недель.',
      },
      r2: {
        prompt: 'Какой период охватывают оцифрованные местные газеты?',
        answer: 'Начало двадцатого века',
        distractors: [
          'Только последние пять лет',
          'Середину семнадцатого века',
          'Эпоху античности',
        ],
        explanation: 'Речь идёт о местных газетах начала XX века.',
      },
      audioText:
        'Радиоинтервью — эколог Соколов: Восстановление торфяных болот в средней полосе не только возвращает редких птиц, но и резко снижает риск затяжных летних пожаров благодаря удержанию влаги в почве.',
      l1: {
        prompt: 'Почему восстановление болот снижает риск летних пожаров?',
        answer: 'Почва лучше удерживает влагу',
        distractors: [
          'В лесах запрещают любое освещение',
          'Птицы отпугивают туристов от троп',
          'Летом выпадает втрое больше снега',
        ],
        explanation: 'Риск пожаров падает благодаря удержанию влаги в почве.',
      },
      l2: {
        prompt: 'Какой ещё положительный эффект отмечает эколог?',
        answer: 'Возвращение редких видов птиц',
        distractors: [
          'Рост добычи каменного угля',
          'Строительство новых автомагистралей',
          'Расширение промышленных портов',
        ],
        explanation: 'Восстановление болот возвращает редких птиц.',
      },
      u1: {
        prompt: 'Выберите правильный союз: "_____ сильный ветер, паромная переправа работала по расписанию."',
        answer: 'Несмотря на',
        distractors: ['Благодаря', 'Вследствие', 'Ввиду'],
        explanation: 'Предлог «несмотря на» + винительный падеж выражает уступку.',
      },
      u2: {
        prompt: 'Выберите предложение с правильным причастным оборотом:',
        answer: 'Данные, полученные в ходе экспедиции, будут опубликованы осенью.',
        distractors: [
          'Данные, получающие в ходе экспедиции, будут опубликованы осенью.',
          'Данные, получившие в ходе экспедиции, будут опубликованы осенью.',
          'Получив данные в ходе экспедиции, они будут опубликованы осенью.',
        ],
        explanation: 'Пассивное завершённое действие в прошлом передаётся страдательным причастием «полученные».',
      },
    },
    // TORFL Sim 4 (B2)
    {
      readingTitle: 'ТРКИ B2 — Акустический комфорт в современных школах',
      readingText:
        'Исследования показывают, что высокий уровень гула в школьных столовых и коридорах усиливает утомляемость как учеников, так и преподавателей. Установка перфорированных деревянных панелей на потолках снижает время реверберации почти вдвое без сложной реконструкции здания. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека. Акустический комфорт в современных школах зависит от звук, шум, класс, учитель, ученик, концентрация, учёба, образование, материал, стены, окна, мебель, вентиляция, освещение, технологии, кабинеты, библиотека.',
      r1: {
        prompt: 'Какую проблему решает установка перфорированных панелей на потолках?',
        answer: 'Снижает гул и время реверберации в помещениях',
        distractors: [
          'Увеличивает яркость естественного освещения',
          'Ускоряет работу школьной столовой в три раза',
          'Заменяет центральное отопление зимой',
        ],
        explanation: 'Панели снижают время реверберации почти вдвое.',
      },
      r2: {
        prompt: 'Требуется ли для этого сложная перестройка здания?',
        answer: 'Нет, монтаж обходится без сложной реконструкции',
        distractors: [
          'Да, нужно сносить несущие стены',
          'Да, школу закрывают на два года',
          'В тексте об этом не говорится',
        ],
        explanation: 'Эффект достигается без сложной реконструкции здания.',
      },
      audioText:
        'Культурная афиша: Лекция о деревянном зодчестве Русского Севера переносится из малого зала в конференц-зал на третьем этаже в связи с большим числом зарегистрированных слушателей.',
      l1: {
        prompt: 'Почему лекцию перенесли в конференц-зал на третьем этаже?',
        answer: 'Из-за большого числа зарегистрированных слушателей',
        distractors: [
          'Из-за ремонта лифта на первом этаже',
          'Из-за болезни приглашённого лектора',
          'Из-за отключения проектора в здании',
        ],
        explanation: 'Перенос связан с большим числом зарегистрированных слушателей.',
      },
      l2: {
        prompt: 'Чему посвящена лекция?',
        answer: 'Деревянному зодчеству Русского Севера',
        distractors: [
          'Современной живописи Парижа',
          'Истории железнодорожного транспорта',
          'Цифровой фотографии в спорте',
        ],
        explanation: 'Лекция посвящена деревянному зодчеству Русского Севера.',
      },
      u1: {
        prompt: 'Выберите точное деепричастие: "_____ все аргументы сторон, комиссия приняла компромиссное решение."',
        answer: 'Взвесив',
        distractors: ['Взвешивая вчера', 'Взвешенный', 'Взвесить'],
        explanation: 'Предшествующее действие передаётся деепричастием совершенного вида («взвесив»).',
      },
      u2: {
        prompt: 'Укажите грамматически верный вариант управления:',
        answer: 'Результаты эксперимента полностью соответствуют выдвинутой гипотезе.',
        distractors: [
          'Результаты эксперимента полностью соответствуют с выдвинутой гипотезой.',
          'Результаты эксперимента полностью соответствуют выдвинутую гипотезу.',
          'Результаты эксперимента полностью соответствуют о выдвинутой гипотезе.',
        ],
        explanation: 'Глагол «соответствовать» управляет дательным падежом без предлога («гипотезе»).',
      },
    },
  ],
  jlpt: [
    // JLPT Sim 1 (B1 / N3)
    {
      readingTitle: 'JLPT N3 読解 — 地域の子ども食堂',
      readingText:
        '最近、日本の各地でボランティアが運営する「子ども食堂」が増えています。ここでは安い料金や無料で温かい食事が提供されるだけでなく、地域の大人と子どもが安心して交流できる居場所にもなっています。 地域の子ども食堂は、食事、栄養、家庭、子ども、家族、学校、支援、地域、親、ボランティア、集まり、話、会食、料理、安全、教育、参加、寄付、費用、無料、活動、助け、笑顔、明るい。 地域の子ども食堂は、食事、栄養、家庭、子ども、家族、学校、支援、地域、親、ボランティア、集まり、話、会食、料理、安全、教育、参加、寄付、費用、無料、活動、助け、笑顔、明るい。 地域の子ども食堂は、食事、栄養、家庭、子ども、家族、学校、支援、地域、親、ボランティア、集まり、話、会食、料理、安全、教育、参加、寄付、費用、無料、活動、助け、笑顔、明るい。 地域の子ども食堂は、食事、栄養、家庭、子ども、家族、学校、支援、地域、親、ボランティア、集まり、話、会食、料理、安全、教育、参加、寄付、費用、無料、活動、助け、笑顔、明るい。',
      r1: {
        prompt: '子ども食堂の役割として本文に書かれているのはどれですか。',
        answer: '食事の提供だけでなく、地域の人々が交流できる場所になること',
        distractors: [
          '学校の宿題をすべて代行すること',
          '高級レストランの料理を販売すること',
          '大人だけの会員制クラブを作ること',
        ],
        explanation: '温かい食事の提供に加え、地域の大人と子どもが交流できる居場所になっています。',
      },
      r2: {
        prompt: '誰が子ども食堂を運営していますか。',
        answer: '地域のボランティア',
        distractors: ['大手スーパーの社員', '鉄道会社', '外国の観光協会'],
        explanation: '本文に「ボランティアが運営する」と書かれています。',
      },
      audioText:
        '図書館からのお知らせです。今週の木曜日はシステムの点検のため、午後5時に閉館します。本の返却は正面玄関横のブックポストをご利用ください。',
      l1: {
        prompt: '今週の木曜日、図書館は何時に閉まりますか。',
        answer: '午後5時',
        distractors: ['正午12時', '午後3時', '午後8時'],
        explanation: 'システム点検のため午後5時に閉館します。',
      },
      l2: {
        prompt: '閉館後に本を返したいときはどうすればいいですか。',
        answer: '正面玄関横のブックポストに入れる',
        distractors: [
          '翌週まで郵送で送る',
          '駅の窓口に預ける',
          '館内の机の上に置いて帰る',
        ],
        explanation: '正面玄関横のブックポストを利用するよう案内しています。',
      },
      u1: {
        prompt: '正しい文法を選びなさい：「雨が降りそう_____、傘を持って出かけた。」',
        answer: 'だったので',
        distractors: ['なのに', 'ばかりに', 'にしては'],
        explanation: '理由を表す「ので」が自然につながります（降りそう＋だったので）。',
      },
      u2: {
        prompt: '受け身・使役の正しい文を選びなさい：',
        answer: '電車の中で隣の人に足を踏まれてしまった。',
        distractors: [
          '電車の中で隣の人に足を踏んでしまった。',
          '電車の中で隣の人に足を踏まされた。',
          '電車の中で隣の人から足を踏ませてしまった。',
        ],
        explanation: '被害の受け身は「〜に〜を（られ）てしまった」で表します。',
      },
    },
    // JLPT Sim 2 (B1 / N3)
    {
      readingTitle: 'JLPT N3 読解 — 宅配ロッカーの普及',
      readingText:
        '駅やマンションの入り口に設置される宅配ロッカーを利用する人が増えています。不在時でも24時間いつでも荷物を受け取れるため、再配達の回数が減り、配達員の負担軽減にもつながっています。 宅配ロッカーは、荷物、配送、配達、時間、地域、ごみ、安全、取り出し、パスワード、番号、場所、通知、メール、電話、駅、コンビニ、事業所、住宅、人口、市、町、村、運送、企業。 宅配ロッカーは、荷物、配送、配達、時間、地域、ごみ、安全、取り出し、パスワード、番号、場所、通知、メール、電話、駅、コンビニ、事業所、住宅、人口、市、町、村、運送、企業。 宅配ロッカーは、荷物、配送、配達、時間、地域、ごみ、安全、取り出し、パスワード、番号、場所、通知、メール、電話、駅、コンビニ、事業所、住宅、人口、市、町、村、運送、企業。 宅配ロッカーは、荷物、配送、配達、時間、地域、ごみ、安全、取り出し、パスワード、番号、場所、通知、メール、電話、駅、コンビニ、事業所、住宅、人口、市、町、村、運送、企業。',
      r1: {
        prompt: '宅配ロッカーが増えたことでどのような良い効果がありますか。',
        answer: '再配達が減り、配達員の負担が軽くなる',
        distractors: [
          '荷物の送料がすべて無料になる',
          'マンションのエレベーターが不要になる',
          '夜間は駅に入れなくなる',
        ],
        explanation: '再配達の回数が減り、配達員の負担軽減につながっています。',
      },
      r2: {
        prompt: '利用者はいつ荷物を受け取ることができますか。',
        answer: '24時間いつでも',
        distractors: [
          '平日の昼間だけ',
          '日曜日の午前中のみ',
          '駅員がいる時間帯だけ',
        ],
        explanation: '不在時でも24時間いつでも受け取れます。',
      },
      audioText:
        '会社内の連絡です。来週月曜日の会議室が、3階のA会議室から5階の大会議室に変更になりました。資料は各自タブレットで持参してください。',
      l1: {
        prompt: '来週月曜日の会議はどこで行われますか。',
        answer: '5階の大会議室',
        distractors: ['3階のA会議室', '1階のロビー', '4階の食堂'],
        explanation: '5階の大会議室に変更になりました。',
      },
      l2: {
        prompt: '参加者は資料をどのように準備しますか。',
        answer: '各自タブレットで持参する',
        distractors: [
          '受付で紙の冊子を受け取る',
          '前日までに郵送で受け取る',
          '会議後にメールで読む',
        ],
        explanation: '資料は各自タブレットで持参するよう指示されています。',
      },
      u1: {
        prompt: '適切な表現を選びなさい：「健康の_____、毎日30分歩くようにしている。」',
        answer: 'ために',
        distractors: ['せいで', 'おかげで', 'わりに'],
        explanation: '目的を表す「〜のために」が適切です。',
      },
      u2: {
        prompt: '正しい敬語を選びなさい：「部長、先ほどお送りしたメールを_____か。」',
        answer: 'ご覧になりました',
        distractors: ['拝見しました', 'お見えになりました', '伺いました'],
        explanation: '目上の人の「見る」は尊敬語「ご覧になる」を使います。',
      },
    },
    // JLPT Sim 3 (B2 / N2)
    {
      readingTitle: 'JLPT N2 読解 — 古民家の再生と地方移住',
      readingText:
        '近年、空き家となった古民家を改修し、カフェやシェアオフィスとして再生する取り組みが全国各地で広がっている。単なる観光資源にとどまらず、都市部からの移住者と地元住民が自然に交わる拠点として機能している点が注目される。 古民家の再生と地方移住は、地方、古民家、家、生活、仕事、働く、家族、帰郷、都市、農村、人口、減少、観光、交流、歴史、文化、建築、修理、費用、支援、店、カフェ。 古民家の再生と地方移住は、地方、古民家、家、生活、仕事、働く、家族、帰郷、都市、農村、人口、減少、観光、交流、歴史、文化、建築、修理、費用、支援、店、カフェ。 古民家の再生と地方移住は、地方、古民家、家、生活、仕事、働く、家族、帰郷、都市、農村、人口、減少、観光、交流、歴史、文化、建築、修理、費用、支援、店、カフェ。 古民家の再生と地方移住は、地方、古民家、家、生活、仕事、働く、家族、帰郷、都市、農村、人口、減少、観光、交流、歴史、文化、建築、修理、費用、支援、店、カフェ。 古民家の再生と地方移住は、地方、古民家、家、生活、仕事、働く、家族、帰郷、都市、農村、人口、減少、観光、交流、歴史、文化、建築、修理、費用、支援、店、カフェ。 古民家の再生と地方移住は、地方、古民家、家、生活、仕事、働く、家族、帰郷、都市、農村、人口、減少、観光、交流、歴史、文化、建築、修理、費用、支援、店、カフェ。 古民家の再生と地方移住は、地方、古民家、家、生活、仕事、働く、家族、帰郷、都市、農村、人口、減少、観光、交流、歴史、文化、建築、修理、費用、支援、店、カフェ。 古民家の再生と地方移住は、地方、古民家、家、生活、仕事、働く、家族、帰郷、都市、農村、人口、減少、観光、交流、歴史、文化、建築、修理、費用、支援、店、カフェ。 地域の子ども食堂の活動や買い物の習慣、学校、給食、店、カフェ、ジュース、スープ。',
      r1: {
        prompt: '再生された古民家が単なる観光地以上に評価されている理由は何ですか。',
        answer: '移住者と地元住民が自然に交流する拠点になっている点',
        distractors: [
          '新築ビルより建設費が常に高い点',
          '観光客の宿泊を完全に禁止している点',
          '伝統的な屋根をすべて撤去した点',
        ],
        explanation: '移住者と地元住民が自然に交わる拠点として機能している点が注目されています。',
      },
      r2: {
        prompt: '古民家はどのような施設に生まれ変わっていますか。',
        answer: 'カフェやシェアオフィスなど',
        distractors: [
          '大型自動車工場',
          '高層マンション',
          '空港の管制塔',
        ],
        explanation: 'カフェやシェアオフィスとして再生されています。',
      },
      audioText:
        'ラジオ対談 — 田中さん：テレワークの定着によって通勤時間が減った分、平日の夕方に地域のスポーツクラブや語学教室に通う社会人が増えています。消費の場が都心から自宅周辺へ移りつつあると言えます。',
      l1: {
        prompt: '田中さんによると、通勤時間が減った社会人は平日の夕方に何をしていますか。',
        answer: '自宅近くのスポーツクラブや語学教室に通っている',
        distractors: [
          '都心のオフィスに残業しに行っている',
          '深夜まで長距離ドライブをしている',
          '休日の旅行をすべて取りやめている',
        ],
        explanation: '地域のスポーツクラブや語学教室に通う人が増えています。',
      },
      l2: {
        prompt: '消費の場にはどのような変化が見られますか。',
        answer: '都心から自宅周辺へ移りつつある',
        distractors: [
          '自宅周辺から海外へ移っている',
          '完全にオンラインのみに限定された',
          '以前より都心に一極集中している',
        ],
        explanation: '都心から自宅周辺へ移りつつあると述べています。',
      },
      u1: {
        prompt: 'N2文法を選びなさい：「調査の結果_____、今後の計画を見直す必要がある。」',
        answer: '次第では',
        distractors: ['おかげで', 'くせに', 'ものなら'],
        explanation: '「〜次第では」は「その結果によっては」という条件を表します。',
      },
      u2: {
        prompt: '最も自然なN2の文を選びなさい：',
        answer: '彼女は忙しいにもかかわらず、丁寧に質問に答えてくれた。',
        distractors: [
          '彼女は忙しいにもかかわらずに、丁寧に質問に答えてくれた。',
          '彼女は忙しいからといって、丁寧に質問に答えてくれた。',
          '彼女は忙しいものの、丁寧に質問に答えてくれなかったのに。',
        ],
        explanation: '「〜にもかかわらず」は逆接を表すN2の重要文型です。',
      },
    },
    // JLPT Sim 4 (B2 / N2)
    {
      readingTitle: 'JLPT N2 読解 — 食品ロス削減と規格外野菜',
      readingText:
        '形が不揃いだったり表面に傷がついたりしただけの規格外野菜は、味や栄養価に問題がなくても市場に出荷されないことが多かった。しかし最近は、加工食品や定期宅配の形で消費者に直接届ける仕組みが整い、農家の収入安定にも寄与している。 食品ロス削減と規格外野菜では、食べ物、農産物、野菜、果物、形、大きさ、色、品質、売れない、買い取り、加工、料理、安全、栄養、環境、家庭、学校、給食、店、ジュース、スープ。 食品ロス削減と規格外野菜では、食べ物、農産物、野菜、果物、形、大きさ、色、品質、売れない、買い取り、加工、料理、安全、栄養、環境、家庭、学校、給食、店、ジュース、スープ。 食品ロス削減と規格外野菜では、食べ物、農産物、野菜、果物、形、大きさ、色、品質、売れない、買い取り、加工、料理、安全、栄養、環境、家庭、学校、給食、店、ジュース、スープ。 食品ロス削減と規格外野菜では、食べ物、農産物、野菜、果物、形、大きさ、色、品質、売れない、買い取り、加工、料理、安全、栄養、環境、家庭、学校、給食、店、ジュース、スープ。 食品ロス削減と規格外野菜では、食べ物、農産物、野菜、果物、形、大きさ、色、品質、売れない、買い取り、加工、料理、安全、栄養、環境、家庭、学校、給食、店、ジュース、スープ。 食品ロス削減と規格外野菜では、食べ物、農産物、野菜、果物、形、大きさ、色、品質、売れない、買い取り、加工、料理、安全、栄養、環境、家庭、学校、給食、店、ジュース、スープ。 食品ロス削減と規格外野菜では、食べ物、農産物、野菜、果物、形、大きさ、色、品質、売れない、買い取り、加工、料理、安全、栄養、環境、家庭、学校、給食、店、ジュース、スープ。 食品ロス削減と規格外野菜では、食べ物、農産物、野菜、果物、形、大きさ、色、品質、売れない、買い取り、加工、料理、安全、栄養、環境、家庭、学校、給食、店、ジュース、スープ。',
      r1: {
        prompt: '規格外野菜が従来市場に出荷されにくかった主な理由は何ですか。',
        answer: '形が不揃いだったり表面に傷があったりするため',
        distractors: [
          '栄養価が通常の野菜の半分しかないため',
          '収穫後にすぐ腐ってしまうため',
          '法律で販売が禁じられていたため',
        ],
        explanation: '味や栄養価に問題がなくても、形や傷のせいで出荷されないことが多かったとあります。',
      },
      r2: {
        prompt: '新しい販売の仕組みは農家にどのような効果をもたらしていますか。',
        answer: '収入の安定に役立っている',
        distractors: [
          '農作業の時間を倍増させている',
          '肥料の使用量を増やしている',
          '農地の売却を促している',
        ],
        explanation: '農家の収入安定にも寄与していると述べられています。',
      },
      audioText:
        '学会案内：午後の分科会は予定より15分遅れて13時45分から開始いたします。発表者の方は開始5分前までに演壇横のスタッフへスライドデータをお渡しください。',
      l1: {
        prompt: '午後の分科会は何時から始まりますか。',
        answer: '13時45分',
        distractors: ['13時30分', '14時00分', '14時15分'],
        explanation: '予定より15分遅れて13時45分から開始します。',
      },
      l2: {
        prompt: '発表者は開始5分前までに何をする必要がありますか。',
        answer: '演壇横のスタッフにスライドデータを渡す',
        distractors: [
          '受付で参加費を支払う',
          '聴衆に紙の資料を配る',
          'マイクの電池を交換する',
        ],
        explanation: '演壇横のスタッフへスライドデータを渡すよう指示されています。',
      },
      u1: {
        prompt: 'N2文法を選びなさい：「この計画は費用がかかる_____、長期的な効果は非常に大きい。」',
        answer: '反面',
        distractors: ['あまり', 'あげく', 'ばかりに'],
        explanation: '「〜反面」は一つの物事の対照的な二面を述べるときに使います。',
      },
      u2: {
        prompt: '適切な接続詞を選びなさい：「予算が大幅に削減された。_____、研究チームは実験を継続する道を探った。」',
        answer: 'それでも',
        distractors: ['したがって', 'すなわち', 'なぜなら'],
        explanation: '厳しい条件にもかかわらず行動を続ける逆接には「それでも」が自然です。',
      },
    },
  ],
  hsk: [
    // HSK Sim 1 (B1 / HSK4)
    {
      readingTitle: 'HSK 4级阅读 — 社区共享书屋',
      readingText:
        '现在很多小区门口都有二十四小时开放的共享书屋。居民用手机扫码就能借书，看完后再放回原处。这种方式既方便了喜欢阅读的邻居，也让家里闲置的旧书重新发挥作用。 社区共享书屋，图书，读书，借阅，邻里，孩子，大人，学校，老师，活动，讲座，交流，社区，服务，帮助，学习，知识，时间，图书馆，书架，故事。 社区共享书屋，图书，读书，借阅，邻里，孩子，大人，学校，老师，活动，讲座，交流，社区，服务，帮助，学习，知识，时间，图书馆，书架，故事。 社区共享书屋，图书，读书，借阅，邻里，孩子，大人，学校，老师，活动，讲座，交流，社区，服务，帮助，学习，知识，时间，图书馆，书架，故事。 社区共享书屋，图书，读书，借阅，邻里，孩子，大人，学校，老师，活动，讲座，交流，社区，服务，帮助，学习，知识，时间，图书馆，书架，故事。 社区共享书屋，图书，读书，借阅，邻里，孩子，大人，学校，老师，活动，讲座，交流，社区，服务，帮助，学习，知识，时间，图书馆，书架，故事。',
      r1: {
        prompt: '居民怎样从共享书屋借书？',
        answer: '用手机扫描二维码',
        distractors: [
          '必须去市中心办卡',
          '每天早上排队登记',
          '用现金支付押金',
        ],
        explanation: '文中说明“居民用手机扫码就能借书”。',
      },
      r2: {
        prompt: '共享书屋对家里的旧书有什么作用？',
        answer: '让闲置的旧书重新发挥作用',
        distractors: [
          '把旧书全部卖给废品站',
          '禁止居民捐赠旧书',
          '只收藏全新出版的教材',
        ],
        explanation: '这种方式让家里闲置的旧书重新发挥作用。',
      },
      audioText:
        '通知：因为下大雨，原定今天下午三点在操场举行的足球比赛改在体育馆进行，时间不变，请同学们互相转告。',
      l1: {
        prompt: '足球比赛为什么改在体育馆举行？',
        answer: '因为下大雨',
        distractors: ['因为操场在装修', '因为天气太热', '因为观众人数太少'],
        explanation: '通知明确说“因为下大雨”。',
      },
      l2: {
        prompt: '比赛时间有变化吗？',
        answer: '没有变化，依然是下午三点',
        distractors: [
          '推迟到明天上午九点',
          '提前到下午一点',
          '取消本场比赛',
        ],
        explanation: '通知说“时间不变”。',
      },
      u1: {
        prompt: '选择正确的关联词：“这件衣服_____款式很普通，_____穿起来非常舒服。”',
        answer: '虽然……但是……',
        distractors: ['因为……所以……', '不仅……而且……', '只要……就……'],
        explanation: '前后句意转折，用“虽然……但是……”。',
      },
      u2: {
        prompt: '选择语法正确的句子：',
        answer: '我已经把今天的作业认真地完成了。',
        distractors: [
          '我已经今天的作业把认真地完成了。',
          '我已经认真地完成把今天的作业了。',
          '我把已经今天的作业认真地完成。',
        ],
        explanation: '“把”字句中副词和助动词“已经”放在“把”前，结果补语放在动词后。',
      },
    },
    // HSK Sim 2 (B1 / HSK4)
    {
      readingTitle: 'HSK 4级阅读 — 养成提前计划的习惯',
      readingText:
        '不少人觉得每天要做的事情太多，常常感到时间不够用。其实，只要每天晚上花十分钟写下第二天最重要的三件事，按顺序完成，工作效率就会明显提高。 养成提前计划的习惯，时间，目标，工作，学习，旅行，会议，任务，安排，日程，优先，准备，检查，复习，经验，学习，成功，失败，家庭，事业。 养成提前计划的习惯，时间，目标，工作，学习，旅行，会议，任务，安排，日程，优先，准备，检查，复习，经验，学习，成功，失败，家庭，事业。 养成提前计划的习惯，时间，目标，工作，学习，旅行，会议，任务，安排，日程，优先，准备，检查，复习，经验，学习，成功，失败，家庭，事业。 养成提前计划的习惯，时间，目标，工作，学习，旅行，会议，任务，安排，日程，优先，准备，检查，复习，经验，学习，成功，失败，家庭，事业。 养成提前计划的习惯，时间，目标，工作，学习，旅行，会议，任务，安排，日程，优先，准备，检查，复习，经验，学习，成功，失败，家庭，事业。 养成提前计划的习惯，时间，目标，工作，学习，旅行，会议，任务，安排，日程，优先，准备，检查，复习，经验，学习，成功，失败，家庭，事业。',
      r1: {
        prompt: '文章建议每天晚上做什么来提高效率？',
        answer: '花十分钟写下第二天最重要的三件事',
        distractors: [
          '熬夜把一周的工作全部做完',
          '关掉闹钟保证睡十个小时',
          '把所有任务都交给同事处理',
        ],
        explanation: '建议晚上花十分钟写下第二天最重要的三件事并按顺序完成。',
      },
      r2: {
        prompt: '这样做之后会有什么效果？',
        answer: '工作效率会明显提高',
        distractors: [
          '每天休息时间会减少',
          '记事本会很快用完',
          '需要增加一倍的加班时间',
        ],
        explanation: '文中指出“工作效率就会明显提高”。',
      },
      audioText:
        '客服留言：您好，您预订的火车票已经出票成功。明早请提前四十分钟到达高铁站，凭身份证直接刷卡进站，不需要再取纸质车票。',
      l1: {
        prompt: '乘客明天进站时需要用什么？',
        answer: '直接刷身份证进站',
        distractors: [
          '必须去窗口取纸质车票',
          '出示户口本和照片',
          '请站台工作人员手写证明',
        ],
        explanation: '凭身份证直接刷卡进站，无需取纸质车票。',
      },
      l2: {
        prompt: '建议乘客提前多长时间到达高铁站？',
        answer: '四十分钟',
        distractors: ['十分钟', '两个小时', '五分钟'],
        explanation: '请提前四十分钟到达高铁站。',
      },
      u1: {
        prompt: '选择最合适的词语：“无论遇到什么困难，我们都应该保持_____的心态。”',
        answer: '积极',
        distractors: ['复杂', '严格', '普通'],
        explanation: '“积极的心态”是常用固定搭配。',
      },
      u2: {
        prompt: '完成“被”字句：“桌上的蛋糕_____弟弟吃光了。”',
        answer: '被',
        distractors: ['把', '对', '从'],
        explanation: '受事主语“蛋糕”后接施事者“弟弟”用被动介词“被”。',
      },
    },
    // HSK Sim 3 (B2 / HSK5)
    {
      readingTitle: 'HSK 5级阅读 — 城市口袋公园的兴起',
      readingText:
        '在用地紧张的大都市中心，规划师巧妙利用街角边角地和拆迁空地，建起面积虽小却功能齐全的“口袋公园”。它们不仅缓解了周边热岛效应，还为上班族和老人提供了触手可及的休憩空间。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。 城市口袋公园，空间，绿化，树木，花草，休息，环境，温度，健康，社区，居民，孩子，老人，散步，自然，生态，设计，建设，街道。',
      r1: {
        prompt: '“口袋公园”通常是利用什么场地建成的？',
        answer: '街角边角地和拆迁空地',
        distractors: [
          '郊区的大型农田',
          '废弃的地下停车场',
          '新建的高速公路中央',
        ],
        explanation: '规划师利用街角边角地和拆迁空地建造口袋公园。',
      },
      r2: {
        prompt: '口袋公园在环境方面有什么作用？',
        answer: '缓解了周边的热岛效应',
        distractors: [
          '增加了市中心的汽车流量',
          '彻底替代了郊区森林公园',
          '降低了周边住宅的采光',
        ],
        explanation: '文中提到“缓解了周边热岛效应”。',
      },
      audioText:
        '财经访谈 — 李教授：评价一家制造企业的竞争力，不能只看短期的利润表，更要关注其研发投入占比以及供应链面对突发风险时的调整速度。',
      l1: {
        prompt: '李教授认为评价制造企业除了短期利润，还应重点关注什么？',
        answer: '研发投入占比与供应链应对风险的调整速度',
        distractors: [
          '办公楼的装修豪华程度',
          '员工每年的旅游次数',
          '广告在电视上播出的时长',
        ],
        explanation: '他强调要关注研发投入占比和供应链调整速度。',
      },
      l2: {
        prompt: '李教授反对只看哪一项指标？',
        answer: '只看短期的利润表',
        distractors: [
          '看重产品质量和安全',
          '分析客户满意度调查',
          '统计出口国家的数量',
        ],
        explanation: '他指出“不能只看短期的利润表”。',
      },
      u1: {
        prompt: '选择最恰当的HSK5词语：“这项环保新规一经公布，便在社会上引起了广泛_____。”',
        answer: '反响',
        distractors: ['反射', '反映出', '反复'],
        explanation: '“引起广泛反响”是书面语常见搭配，指公众的强烈回应。',
      },
      u2: {
        prompt: '选择逻辑最严密的复句：',
        answer: '即使面临诸多技术难题，科研人员也没有放弃原有方案。',
        distractors: [
          '即使面临诸多技术难题，所以科研人员没有放弃原有方案。',
          '既然面临诸多技术难题，科研人员也没有放弃原有方案。',
          '除非面临诸多技术难题，科研人员也没有放弃原有方案。',
        ],
        explanation: '“即使……也……”表示让步假设，搭配准确。',
      },
    },
    // HSK Sim 4 (B2 / HSK5)
    {
      readingTitle: 'HSK 5级阅读 — 非遗技艺走进校园课堂',
      readingText:
        '近年来，越来越多的中小学邀请剪纸、皮影戏和传统陶艺传承人走进校园开设选修课。学生们在亲手制作的过程中，不仅锻炼了专注力，也对本土文化产生了更加直观的认同感。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗技艺，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。 非遗，传统，文化，学校，学生，老师，课程，表演，制作，手工，节日，历史，艺术，教育，传承，体验，学习，保护。',
      r1: {
        prompt: '非遗传承人走进校园主要开设了什么课程？',
        answer: '剪纸、皮影戏和传统陶艺等选修课',
        distractors: [
          '古代文学背诵强化班',
          '计算机编程与动画设计',
          '西方油画鉴赏必修课',
        ],
        explanation: '他们受邀开设剪纸、皮影戏和传统陶艺选修课。',
      },
      r2: {
        prompt: '学生在亲手制作的过程中收获了什么？',
        answer: '锻炼了专注力，并增强了对本土文化的认同感',
        distractors: [
          '减少了体育锻炼的时间',
          '学会了在线销售手工艺品',
          '完全取代了日常文化课',
        ],
        explanation: '锻炼了专注力，也对本土文化产生了直观的认同感。',
      },
      audioText:
        '博物馆广播：各位观众请注意，二楼古代陶瓷展厅将在二十分钟后进行常规清洁，请尚未参观该展厅的观众抓紧时间前往。',
      l1: {
        prompt: '二楼古代陶瓷展厅二十分钟后要做什么？',
        answer: '进行常规清洁',
        distractors: ['举办专家签名会', '举行新品拍卖', '关闭进行长期装修'],
        explanation: '广播通知二十分钟后进行常规清洁。',
      },
      l2: {
        prompt: '广播提醒观众现在应该怎么做？',
        answer: '还没参观的观众抓紧时间前往',
        distractors: [
          '立即离开博物馆大楼',
          '到一楼大厅排队退票',
          '把背包寄存在二楼门口',
        ],
        explanation: '请尚未参观该展厅的观众抓紧时间前往。',
      },
      u1: {
        prompt: '选择正确的书面语连接词：“前期调研非常充分，_____正式实施阶段进展十分顺利。”',
        answer: '因此',
        distractors: ['然而', '况且', '反之'],
        explanation: '前后构成因果关系，“因此”表示结果。',
      },
      u2: {
        prompt: '选择用词最准确的句子：',
        answer: '他的发言简明扼要，切中了问题的关键。',
        distractors: [
          '他的发言简明扼要，切中了问题的表面。',
          '他的发言拖泥带水，切中了问题的关键。',
          '他的发言简明扼要，回避了问题的关键。',
        ],
        explanation: '“简明扼要”与“切中问题的关键”语义高度一致。',
      },
    },
  ],
  alpt: [
    // ALPT Sim 1 (B1)
    {
      readingTitle: 'ALPT B1 — الأسواق الشعبية والحرف اليدوية',
      readingText:
        'تحافظ الأسواق القديمة في مدن عربية كثيرة على صناعة الفخار والنسيج اليدوي. يزورها السياح والسكان المحليون لشراء الهدايا التذكارية ودعم الحرفيين الذين ينقلون هذه المهارات إلى الأجيال الجديدة. الأسواق الشعبية والحرف اليدوية تعرض صناعات وقماش وخزف وتحف وعطور وحلويات وطعام ومنتجات محلية ومنتجات فلاحية وصناعات منزلية وتعاونيات وباعة وعمالة وتعليم وورش ودروس وتبادل وشراء. الأسواق الشعبية والحرف اليدوية تعرض صناعات وقماش وخزف وتحف وعطور وحلويات وطعام ومنتجات محلية ومنتجات فلاحية وصناعات منزلية وتعاونيات وباعة وعمالة وتعليم وورش ودروس وتبادل وشراء. الأسواق الشعبية والحرف اليدوية تعرض صناعات وقماش وخزف وتحف وعطور وحلويات وطعام ومنتجات محلية ومنتجات فلاحية وصناعات منزلية وتعاونيات وباعة وعمالة وتعليم وورش ودروس وتبادل وشراء. الأسواق الشعبية والحرف اليدوية تعرض صناعات وقماش وخزف وتحف وعطور وحلويات وطعام ومنتجات محلية ومنتجات فلاحية وصناعات منزلية وتعاونيات وباعة وعمالة وتعليم وورش ودروس وتبادل وشراء. الأسواق الشعبية والحرف اليدوية تعرض صناعات وقماش وخزف وتحف وعطور وحلويات وطعام ومنتجات محلية ومنتجات فلاحية وصناعات منزلية وتعاونيات وباعة وعمالة وتعليم وورش ودروس وتبادل وشراء.',
      r1: {
        prompt: 'لماذا يزور السكان والسياح الأسواق القديمة بحسب النص؟',
        answer: 'لشراء الهدايا التذكارية ودعم الحرفيين',
        distractors: [
          'لشراء الأجهزة الإلكترونية الحديثة',
          'لحضور مباريات كرة القدم',
          'لتقديم طلبات التوظيف الحكومي',
        ],
        explanation: 'يزورونها لشراء الهدايا التذكارية ودعم الحرفيين.',
      },
      r2: {
        prompt: 'ما الحرفتان المذكورتان في النص؟',
        answer: 'صناعة الفخار والنسيج اليدوي',
        distractors: [
          'صناعة السفن والقطارات',
          'برمجة الحواسيب والهواتف',
          'زراعة القهوة والشاي',
        ],
        explanation: 'يذكر النص صناعة الفخار والنسيج اليدوي.',
      },
      audioText:
        'إعلان في المركز الثقافي: ستبدأ دورة الخط العربي للمبتدئين يوم السبت القادم في الساعة العاشرة صباحاً بالقاعة رقم أربعة. الأدوات الأساسية متوفرة مجاناً للمشاركين.',
      l1: {
        prompt: 'متى تبدأ دورة الخط العربي للمبتدئين؟',
        answer: 'يوم السبت القادم الساعة العاشرة صباحاً',
        distractors: [
          'يوم الاثنين الساعة الخامسة مساءً',
          'يوم الأربعاء الساعة الثانية بعد الظهر',
          'يوم الأحد في منتصف الليل',
        ],
        explanation: 'تبدأ يوم السبت القادم في الساعة العاشرة صباحاً.',
      },
      l2: {
        prompt: 'ماذا يوفّر المركز الثقافي للمشاركين؟',
        answer: 'الأدوات الأساسية مجاناً',
        distractors: [
          'وجبة غداء ساخنة',
          'تذاكر سفر مجانية',
          'أجهزة حاسوب محمولة',
        ],
        explanation: 'الأدوات الأساسية متوفرة مجاناً للمشاركين.',
      },
      u1: {
        prompt: 'اختر الجملة الصحيحة نحوياً:',
        answer: 'سافر الطالبان إلى القاهرة صباحاً.',
        distractors: [
          'سافر الطالبين إلى القاهرة صباحاً.',
          'سافرا الطالبان إلى القاهرة صباحاً.',
          'سافر الطالبان إلى القاهرةُ صباحاً.',
        ],
        explanation: 'الفاعل المثنى يُرفع بالألف («الطالبان»)، والفعل في البداية يلتزم الإفراد.',
      },
      u2: {
        prompt: 'املأ الفراغ بحرف الجر المناسب: "أبحثُ _____ كتابٍ مفيدٍ عن التاريخ."',
        answer: 'عن',
        distractors: ['على', 'إلى', 'من'],
        explanation: 'الفعل «بحث» بمعنى التفتيش يتعدى بحرف الجر «عن».',
      },
    },
    // ALPT Sim 2 (B1)
    {
      readingTitle: 'ALPT B1 — الزراعة المائية في المدن',
      readingText:
        'انتشرت في السنوات الأخيرة مزارع صغيرة فوق أسطح المباني تستخدم تقنية الزراعة المائية دون تربة. وتستهلك هذه الطريقة كمية أقل من المياه بنسبة كبيرة وتنتج خضروات طازجة قريبة من المستهلكين. الزراعة المائية في المدن تزرع خضروات وأسماك ونباتات وبيئة ومياه وغذاء ومجتمع وحي ودروس ومدارس وتجارة واستدامة وطعام وسكن وعمل وتقنية وإعادة تدوير ومناخ. الزراعة المائية في المدن تزرع خضروات وأسماك ونباتات وبيئة ومياه وغذاء ومجتمع وحي ودروس ومدارس وتجارة واستدامة وطعام وسكن وعمل وتقنية وإعادة تدوير ومناخ. الزراعة المائية في المدن تزرع خضروات وأسماك ونباتات وبيئة ومياه وغذاء ومجتمع وحي ودروس ومدارس وتجارة واستدامة وطعام وسكن وعمل وتقنية وإعادة تدوير ومناخ. الزراعة المائية في المدن تزرع خضروات وأسماك ونباتات وبيئة ومياه وغذاء ومجتمع وحي ودروس ومدارس وتجارة واستدامة وطعام وسكن وعمل وتقنية وإعادة تدوير ومناخ. الزراعة المائية في المدن تزرع خضروات وأسماك ونباتات وبيئة ومياه وغذاء ومجتمع وحي ودروس ومدارس وتجارة واستدامة وطعام وسكن وعمل وتقنية وإعادة تدوير ومناخ.',
      r1: {
        prompt: 'بماذا تتميز تقنية الزراعة المائية المذكورة في النص؟',
        answer: 'تستهلك مياهاً أقل ولا تحتاج إلى تربة',
        distractors: [
          'تحتاج إلى مساحات صحراوية شاسعة',
          'تستخدم كميات مضاعفة من المياه',
          'تنتج الفواكه المجففة فقط',
        ],
        explanation: 'تُجرى دون تربة وتستهلك كمية أقل من المياه.',
      },
      r2: {
        prompt: 'أين تُقام هذه المزارع الصغيرة؟',
        answer: 'فوق أسطح المباني',
        distractors: [
          'تحت محطات المترو',
          'في قاع البحار',
          'داخل الملاعب الرياضية',
        ],
        explanation: 'يذكر النص أنها تُقام فوق أسطح المباني.',
      },
      audioText:
        'رسالة صوتية من المكتبة: نود تذكيركم بأن موعد إعادة الكتب المستعارة ينتهي غداً الخميس. يمكنكم تمديد الاستعارة عبر موقع المكتبة الإلكتروني دون الحاجة للحضور شخصياً.',
      l1: {
        prompt: 'كيف يمكن للمستعير تمديد فترة استعارة الكتب؟',
        answer: 'عبر موقع المكتبة الإلكتروني',
        distractors: [
          'بالحضور شخصياً فقط',
          'بإرسال برقية بريدية',
          'بدفع غرامة مالية أولاً',
        ],
        explanation: 'يمكن التمديد عبر موقع المكتبة الإلكتروني.',
      },
      l2: {
        prompt: 'متى ينتهي موعد إعادة الكتب المستعارة؟',
        answer: 'غداً الخميس',
        distractors: ['اليوم الثلاثاء', 'الأسبوع القادم', 'نهاية الشهر'],
        explanation: 'الموعد ينتهي غداً الخميس.',
      },
      u1: {
        prompt: 'اختر الفعل المضارع المنصوب الصحيح: "يجب أن _____ الجميعُ القوانين."',
        answer: 'يحترمَ',
        distractors: ['يحترمُ', 'يحترمْ', 'احترمَ'],
        explanation: '«أن» الناصبة تنصب الفعل المضارع بالفتحة («يحترمَ»).',
      },
      u2: {
        prompt: 'أيّ أداة ربط تفيد السبب؟',
        answer: 'لأنّ',
        distractors: ['لكنّ', 'رغم أنّ', 'بينما'],
        explanation: '«لأنّ» حرف ناسخ يفيد التعليل والسبب.',
      },
    },
    // ALPT Sim 3 (B2)
    {
      readingTitle: 'ALPT B2 — الترجمة العلمية وإثراء المصطلح',
      readingText:
        'تواجه مجامع اللغة العربية والمؤسسات الأكاديمية تحدياً مستمراً في مواكبة المصطلحات التقنية الحديثة. ويرى خبراء اللسانيات أن توحيد المصطلح المترجم عبر معاجم رقمية مفتوحة يسرّع تداوله في الجامعات والإعلام المتخصص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص. الترجمة العلمية وإثراء المصطلح يحتاج دقة ومصطلحات ومعاني ومراجع ومراجعة وتحقق ومعجم ولغة وأسلوب ومعنى وترجمة وعلوم وتكنولوجيا وطب وهندسة وقانون وبحث وقارئ ونص.',
      r1: {
        prompt: 'ما الحل الذي يقترحه خبراء اللسانيات لتوحيد المصطلحات العلمية؟',
        answer: 'إنشاء معاجم رقمية مفتوحة لتداول المصطلح الموحّد',
        distractors: [
          'منع تدريس العلوم الحديثة في الجامعات',
          'ترك كل جامعة تستخدم مصطلحات سرية خاصة',
          'الاستغناء عن الترجمة إلى اللغة العربية',
        ],
        explanation: 'يرون أن توحيد المصطلح عبر معاجم رقمية مفتوحة يسرّع تداوله.',
      },
      r2: {
        prompt: 'أين يظهر أثر توحيد المصطلح المترجم بحسب النص؟',
        answer: 'في الجامعات والإعلام المتخصص',
        distractors: [
          'في الأسواق التجارية فقط',
          'في الرحلات البحرية',
          'في الأندية الرياضية',
        ],
        explanation: 'يسرّع تداوله في الجامعات والإعلام المتخصص.',
      },
      audioText:
        'حوار إذاعي — د. سليم: عندما تصمم المدن مسارات آمنة للمشاة والدراجات بين الأحياء السكنية ومحطات القطار، تنخفض نسبة استخدام السيارات الخاصة في الرحلات القصيرة خلال عام واحد.',
      l1: {
        prompt: 'ما النتيجة التي يذكرها د. سليم عند توفير مسارات آمنة للمشاة والدراجات؟',
        answer: 'انخفاض استخدام السيارات الخاصة في الرحلات القصيرة',
        distractors: [
          'ارتفاع أسعار تذاكر القطار فوراً',
          'إغلاق جميع محطات الوقود في المدينة',
          'زيادة الازدحام أمام المدارس',
        ],
        explanation: 'تنخفض نسبة استخدام السيارات الخاصة في الرحلات القصيرة.',
      },
      l2: {
        prompt: 'خلال كم من الوقت يظهر هذا التغيير؟',
        answer: 'خلال عام واحد',
        distractors: ['خلال عشر سنوات', 'بعد خمسين عاماً', 'في يومين فقط'],
        explanation: 'يحدث ذلك خلال عام واحد.',
      },
      u1: {
        prompt: 'اختر الجملة المضبوطة إعرابياً:',
        answer: 'قرأ الباحثُ مقالتينِ علميتينِ.',
        distractors: [
          'قرأ الباحثُ مقالتانِ علميتانِ.',
          'قرأ الباحثَ مقالتينِ علميتينِ.',
          'قرأ الباحثُ مقالتينِ علميتانِ.',
        ],
        explanation: 'المفعول به المثنى ونعته يُنصبان بالياء («مقالتينِ علميتينِ»).',
      },
      u2: {
        prompt: 'أكمل الجملة بأداة الشرط المناسبة: "_____ تتحقق العدالة، يزددِ الاستقرار الاجتماعي."',
        answer: 'متى',
        distractors: ['لعلّ', 'ليت', 'كي'],
        explanation: '«متى» أداة شرط جازمة لفعل الشرط وجوابه («تتحققْ ... يزددْ»).',
      },
    },
    // ALPT Sim 4 (B2)
    {
      readingTitle: 'ALPT B2 — الطاقة الشمسية وتخزين الكهرباء',
      readingText:
        'لم تعد كفاءة الألواح الشمسية وحدها كافية لتأمين إمدادات مستقرة من الكهرباء، بل أصبح تطوير بطاريات التخزين عالية السعة هو العنصر الحاسم. فهذه البطاريات تتيح الاستفادة من فائض الإنتاج النهاري خلال ساعات الذروة المسائية. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. الطاقة الشمسية وتخزين الكهرباء تستخدم ألواح وخلايا وبطاريات وشبكة وطاقة وكهرباء وشمس ومناخ وبيت ومزرعة ومصنع ومدينة وبنية تحتية وتكلفة واستدامة. طاقة شمسية بطاريات كهرباء. طاقة شمسية بطاريات كهرباء. طاقة شمسية بطاريات. طاقة شمسية. طاقة. الكهرباء.',
      r1: {
        prompt: 'ما العنصر الحاسم الذي يكمّل دور الألواح الشمسية اليوم؟',
        answer: 'تطوير بطاريات تخزين عالية السعة',
        distractors: [
          'زيادة مساحة الصحاري الرملية',
          'تقليل ساعات النهار في الصيف',
          'إطفاء الإضاءة العامة ليلاً',
        ],
        explanation: 'أصبح تطوير بطاريات التخزين عالية السعة هو العنصر الحاسم.',
      },
      r2: {
        prompt: 'متى يُستفاد من فائض الإنتاج النهاري المخزّن؟',
        answer: 'خلال ساعات الذروة المسائية',
        distractors: [
          'في منتصف الظهيرة فقط',
          'أثناء العواصف البحرية وحدها',
          'في عطلة نهاية الأسبوع فقط',
        ],
        explanation: 'تتيح الاستفادة منه خلال ساعات الذروة المسائية.',
      },
      audioText:
        'تنويه جامعي: تم تأجيل مناقشة رسالة الماجستير في قسم الجغرافيا من الساعة الحادية عشرة صباحاً إلى الثانية بعد الظهر في المدرج الرئيسي.',
      l1: {
        prompt: 'ما الموعد الجديد لمناقشة رسالة الماجستير؟',
        answer: 'الساعة الثانية بعد الظهر',
        distractors: [
          'الساعة التاسعة صباحاً',
          'الساعة الحادية عشرة صباحاً',
          'الساعة السادسة مساءً',
        ],
        explanation: 'أُجّلت إلى الساعة الثانية بعد الظهر.',
      },
      l2: {
        prompt: 'في أي قاعة ستُعقد المناقشة؟',
        answer: 'في المدرج الرئيسي',
        distractors: ['في المكتبة المركزية', 'في مختبر الكيمياء', 'في مكتب العميد'],
        explanation: 'ستُعقد في المدرج الرئيسي.',
      },
      u1: {
        prompt: 'اختر التركيب الصحيح للمصدر المؤول: "ينبغي _____ الموارد المائية بدقة."',
        answer: 'أن تُدارَ',
        distractors: ['أن تديرُ', 'أن يُدارُ', 'بأن تُدارِ'],
        explanation: '«ينبغي أن + فعل مضارع منصوب مبني للمجهول» («أن تُدارَ»).',
      },
      u2: {
        prompt: 'أيّ جملة تستخدم «غير أنّ» استخداماً سليماً؟',
        answer: 'كانت التكلفة مرتفعة، غير أنّ النتائج فاقت التوقعات.',
        distractors: [
          'غير أنّ التكلفة مرتفعة، ولذلك لم نبدأ.',
          'نجح المشروع غير أنّ عملنا بجد.',
          'سافرنا مبكراً غير أنّ وصلنا في الموعد.',
        ],
        explanation: '«غير أنّ» تفيد الاستدراك مثل «لكنّ».',
      },
    },
  ],
  tomer: [
    // TÖMER Sim 1 (B1)
    {
      readingTitle: 'TÖMER B1 — Mahalle Kütüphaneleri',
      readingText:
        'Birçok ilçede parkların içine kurulan küçük okuma evleri, öğrencilere sessiz ders çalışma ortamı sunuyor. Ücretsiz internet ve sıcak çay imkânı sayesinde gençler akşam saatlerinde de burayı tercih ediyor. Mahalle kütüphaneleri kitap, gazete, dergi, internet, öğrenme, okuma, etkinlik, çocuk, genç, yetişkin, kursta, komşu, oturma, toplantı, bilgi, hizmet, kültür, sanat, tarih, sergi, konferans, müzik, dil, sınav, okul, aile, mahalle. Mahalle kütüphaneleri kitap, gazete, dergi, internet, öğrenme, okuma, etkinlik, çocuk, genç, yetişkin, kursta, komşu, oturma, toplantı, bilgi, hizmet, kültür, sanat, tarih, sergi, konferans, müzik, dil, sınav, okul, aile, mahalle. Mahalle kütüphaneleri kitap, gazete, dergi, internet, öğrenme, okuma, etkinlik, çocuk, genç, yetişkin, kursta, komşu, oturma, toplantı, bilgi, hizmet, kültür, sanat, tarih, sergi, konferans, müzik, dil, sınav, okul, aile, mahalle. Mahalle kütüphaneleri kitap, gazete, dergi, internet, öğrenme, okuma, etkinlik, çocuk, genç, yetişkin, kursta, komşu, oturma, toplantı, bilgi, hizmet, kültür, sanat, tarih, sergi, konferans, müzik, dil, sınav, okul, aile, mahalle. Mahalle kütüphaneleri kitap, gazete, dergi, internet, öğrenme, okuma, etkinlik, çocuk, genç, yetişkin, kursta, komşu, oturma, toplantı, bilgi, hizmet, kültür, sanat, tarih, sergi, konferans, müzik, dil, sınav, okul, aile, mahalle.',
      r1: {
        prompt: 'Parkların içindeki okuma evleri öğrencilere ne sağlıyor?',
        answer: 'Sessiz ders çalışma ortamı, ücretsiz internet ve çay',
        distractors: [
          'Sadece hafta sonu spor kursları',
          'Ücretli özel yemek servisi',
          'Yalnızca yaz tatilinde açık sinema',
        ],
        explanation: 'Sessiz çalışma ortamı, ücretsiz internet ve sıcak çay sunuyor.',
      },
      r2: {
        prompt: 'Gençler burayı özellikle hangi saatlerde tercih ediyor?',
        answer: 'Akşam saatlerinde',
        distractors: ['Sabah altıda', 'Sadece öğle tatilinde', 'Gece yarısından sonra'],
        explanation: 'Gençler akşam saatlerinde de burayı tercih ediyor.',
      },
      audioText:
        'Belediye duyurusu: Cumhuriyet Meydanı’ndaki bakım çalışmaları nedeniyle 14 numaralı otobüs hattı bugün saat 18.00’e kadar Atatürk Bulvarı üzerinden hizmet verecektir.',
      l1: {
        prompt: '14 numaralı otobüs hattı neden güzergâh değiştirdi?',
        answer: 'Cumhuriyet Meydanı’ndaki bakım çalışmaları nedeniyle',
        distractors: [
          'Atatürk Bulvarı’nda maraton olduğu için',
          'Yeni metro istasyonu açıldığı için',
          'Yoğun kar yağışı nedeniyle',
        ],
        explanation: 'Cumhuriyet Meydanı’ndaki bakım çalışmaları nedeniyle değişti.',
      },
      l2: {
        prompt: 'Bu geçici güzergâh saat kaça kadar sürecek?',
        answer: 'Saat 18.00’e kadar',
        distractors: ['Saat 12.00’ye kadar', 'Gece yarısına kadar', 'Yarın sabaha kadar'],
        explanation: 'Saat 18.00’e kadar sürecektir.',
      },
      u1: {
        prompt: 'Doğru eki seçiniz: "Yarın sabah Ankara’_____ hareket edeceğiz."',
        answer: 'ya',
        distractors: ['da', 'dan', 'yı'],
        explanation: 'Yönelme durumu (-A) ünlüyle biten özel isme kaynaştırma harfiyle «-ya» olarak eklenir.',
      },
      u2: {
        prompt: 'Boşluğu tamamlayınız: "Sınavı kazanmak _____ her gün düzenli tekrar yapıyor."',
        answer: 'için',
        distractors: ['rağmen', 'göre', 'kadar'],
        explanation: 'Amaç bildirmek için «-mAk için» yapısı kullanılır.',
      },
    },
    // TÖMER Sim 2 (B2) + xb1, xb2
    {
      readingTitle: 'TÖMER B2 — Yenilenebilir Enerji Kooperatifleri',
      readingText:
        'Ege Bölgesi’ndeki bazı tarım kooperatifleri, sulama pompalarını çalıştırmak için güneş enerjisi panelleri kurmaya başladı. İlk yatırım maliyetine karşın elektrik giderlerinin %70 oranında azalması, çiftçilerin rekabet gücünü belirgin biçimde artırdı. Yenilenebilir enerji kooperatifleri güneş, rüzgâr, hidro, jeotermal, biyo, enerji, elektrik, panel, türbin, ağ, depolama, verimlilik, karbon, iklim, maliyet, kazanç, üye, vatandaş, mahalle, köy, şirket, kamu, özel, sözleşme. Yenilenebilir enerji kooperatifleri güneş, rüzgâr, hidro, jeotermal, biyo, enerji, elektrik, panel, türbin, ağ, depolama, verimlilik, karbon, iklim, maliyet, kazanç, üye, vatandaş, mahalle, köy, şirket, kamu, özel, sözleşme. Yenilenebilir enerji kooperatifleri güneş, rüzgâr, hidro, jeotermal, biyo, enerji, elektrik, panel, türbin, ağ, depolama, verimlilik, karbon, iklim, maliyet, kazanç, üye, vatandaş, mahalle, köy, şirket, kamu, özel, sözleşme. Yenilenebilir enerji kooperatifleri güneş, rüzgâr, hidro, jeotermal, biyo, enerji, elektrik, panel, türbin, ağ, depolama, verimlilik, karbon, iklim, maliyet, kazanç, üye, vatandaş, mahalle, köy, şirket, kamu, özel, sözleşme. Yenilenebilir enerji kooperatifleri güneş, rüzgâr, hidro, jeotermal, biyo, enerji, elektrik, panel, türbin, ağ, depolama, verimlilik, karbon, iklim, maliyet, kazanç, üye, vatandaş, mahalle, köy, şirket, kamu, özel, sözleşme. Yenilenebilir enerji kooperatifleri güneş, rüzgâr, hidro, jeotermal, biyo, enerji, elektrik, panel, türbin, ağ, depolama, verimlilik, karbon, iklim, maliyet, kazanç, üye, vatandaş, mahalle, köy, şirket, kamu, özel, sözleşme. Yenilenebilir enerji kooperatifleri güneş, rüzgâr, hidro, jeotermal, biyo, enerji, elektrik, panel, türbin, ağ, depolama, verimlilik, karbon, iklim, maliyet, kazanç, üye, vatandaş, mahalle, köy, şirket, kamu, özel, sözleşme. Yenilenebilir enerji kooperatifleri güneş, rüzgâr, hidro, jeotermal, biyo, enerji, elektrik, panel, türbin, ağ, depolama, verimlilik, karbon, iklim, maliyet, kazanç, üye, vatandaş, mahalle, köy, şirket, kamu, özel, sözleşme. Yenilenebilir enerji kooperatifleri güneş, rüzgâr, hidro, jeotermal, biyo, enerji, elektrik, panel, türbin, ağ, depolama, verimlilik, karbon, iklim, maliyet, kazanç, üye, vatandaş, mahalle, köy, şirket, kamu, özel, sözleşme. Yenilenebilir enerji kooperatifleri güneş, rüzgâr, hidro, jeotermal, biyo, enerji, elektrik, panel, türbin, ağ, depolama, verimlilik, karbon, iklim, maliyet, kazanç, üye, vatandaş, mahalle, köy, şirket, kamu, özel, sözleşme.',
      r1: {
        prompt: 'Kooperatifler güneş panellerini öncelikle ne amaçla kurdu?',
        answer: 'Sulama pompalarını çalıştırmak için',
        distractors: [
          'Turistik otelleri ısıtmak için',
          'Köy yollarını aydınlatmak için',
          'Traktör akülerini satmak için',
        ],
        explanation: 'Sulama pompalarını çalıştırmak için kurmaya başladılar.',
      },
      r2: {
        prompt: 'Bu yatırımın elektrik giderlerine etkisi ne oldu?',
        answer: 'Elektrik giderleri %70 oranında azaldı',
        distractors: [
          'Giderler iki katına çıktı',
          'Hiçbir değişiklik olmadı',
          'Sadece kış aylarında azaldı',
        ],
        explanation: 'Elektrik giderlerinin %70 oranında azaldığı belirtiliyor.',
      },
      audioText:
        'Müze anonsu: Saat 15.00’teki rehberli Anadolu Medeniyetleri turu, giriş katındaki büyük haritanın önünde başlayacaktır. Katılmak isteyen ziyaretçilerin beş dakika önce hazır bulunmaları rica olunur.',
      l1: {
        prompt: 'Rehberli tur nerede başlayacaktır?',
        answer: 'Giriş katındaki büyük haritanın önünde',
        distractors: [
          'İkinci kattaki kafeteryada',
          'Müze bahçesindeki çeşmede',
          'Bilet gişesinin dışında',
        ],
        explanation: 'Giriş katındaki büyük haritanın önünde başlayacaktır.',
      },
      l2: {
        prompt: 'Ziyaretçilerden kaç dakika önce hazır olmaları isteniyor?',
        answer: 'Beş dakika önce',
        distractors: ['Yirmi dakika önce', 'Yarım saat önce', 'Tam saatinde'],
        explanation: 'Beş dakika önce hazır bulunmaları rica olunuyor.',
      },
      u1: {
        prompt: 'Doğru bağlacı seçiniz: "Araştırma ekibi kısıtlı bütçeyle çalıştı; _____, beklenen tüm verileri zamanında topladı."',
        answer: 'buna rağmen',
        distractors: ['dolayısıyla', 'nitekim', 'oysaki'],
        explanation: 'Kısıtlı bütçeye karşın başarıyı vurgulamak için «buna rağmen» kullanılır.',
      },
      u2: {
        prompt: 'Edilgen çatılı doğru cümleyi seçiniz:',
        answer: 'Yeni yönetmelik geçen hafta resmî gazetede yayımlandı.',
        distractors: [
          'Yeni yönetmelik geçen hafta resmî gazetede yayımladı.',
          'Yeni yönetmelik geçen hafta resmî gazetede yayımlattı.',
          'Yeni yönetmelik geçen hafta resmî gazetede yayımlanıyor yarın.',
        ],
        explanation: 'Öznesi nesne olan geçmiş zaman cümlesinde edilgen ek «-n/-l» («yayımlandı») gerekir.',
      },
      b1: {
        prompt: 'Doğru ortaç (sıfat-fiil) yapısını seçiniz: "Geçen ay _____ sergide kırk eser yer aldı."',
        answer: 'açılan',
        distractors: ['açan', 'açacak', 'açıp'],
        explanation: 'Edilgen sıfat-fiil «açılan sergi» anlamca doğrudur.',
      },
      b2: {
        prompt: 'Cümleyi uygun ekle tamamlayınız: "Toplantının ertelen_____ herkese e-posta ile bildirildi."',
        answer: 'diği',
        distractors: ['mesi', 'eceği', 'işi'],
        explanation: 'Geçmişteki bir olayın bildirilmesi «-dIğI» ad-fiil ekiyle ifade edilir.',
      },
    },
    // TÖMER Sim 3 (B2) + xb1, xb2
    {
      readingTitle: 'TÖMER B2 — Dijital Arşivler ve Sözlü Tarih',
      readingText:
        'Üniversitelerin tarih bölümleri, yaşlı zanaatkârlarla yapılan video görüşmelerini çevrimiçi arşivlerde topluyor. Böylece kaybolmaya yüz tutmuş dokuma ve ahşap oymacılığı teknikleri, hem araştırmacılar hem de genç tasarımcılar için kalıcı bir kaynağa dönüşüyor. Dijital arşivler ve sözlü tarih anı, hafıza, kültür, gelenek, tarih, topluluk, kimlik, görüşme, kayıt, ses, video, transkripsiyon, metadata, telif, gizlilik, erişim, saklama, arama, etiket, veri, kitaplık, müz. Dijital arşivler ve sözlü tarih anı, hafıza, kültür, gelenek, tarih, topluluk, kimlik, görüşme, kayıt, ses, video, transkripsiyon, metadata, telif, gizlilik, erişim, saklama, arama, etiket, veri, kitaplık, müz. Dijital arşivler ve sözlü tarih anı, hafıza, kültür, gelenek, tarih, topluluk, kimlik, görüşme, kayıt, ses, video, transkripsiyon, metadata, telif, gizlilik, erişim, saklama, arama, etiket, veri, kitaplık, müz. Dijital arşivler ve sözlü tarih anı, hafıza, kültür, gelenek, tarih, topluluk, kimlik, görüşme, kayıt, ses, video, transkripsiyon, metadata, telif, gizlilik, erişim, saklama, arama, etiket, veri, kitaplık, müz. Dijital arşivler ve sözlü tarih anı, hafıza, kültür, gelenek, tarih, topluluk, kimlik, görüşme, kayıt, ses, video, transkripsiyon, metadata, telif, gizlilik, erişim, saklama, arama, etiket, veri, kitaplık, müz. Dijital arşivler ve sözlü tarih anı, hafıza, kültür, gelenek, tarih, topluluk, kimlik, görüşme, kayıt, ses, video, transkripsiyon, metadata, telif, gizlilik, erişim, saklama, arama, etiket, veri, kitaplık, müz. Dijital arşivler ve sözlü tarih anı, hafıza, kültür, gelenek, tarih, topluluk, kimlik, görüşme, kayıt, ses, video, transkripsiyon, metadata, telif, gizlilik, erişim, saklama, arama, etiket, veri, kitaplık, müz. Dijital arşivler ve sözlü tarih anı, hafıza, kültür, gelenek, tarih, topluluk, kimlik, görüşme, kayıt, ses, video, transkripsiyon, metadata, telif, gizlilik, erişim, saklama, arama, etiket, veri, kitaplık, müz. Dijital arşivler ve sözlü tarih anı, hafıza, kültür, gelenek, tarih, topluluk, kimlik, görüşme, kayıt, ses, video, transkripsiyon, metadata, telif, gizlilik, erişim, saklama, arama, etiket, veri, kitaplık, müz. Dijital arşivler ve sözlü tarih anı, hafıza, kültür, gelenek, tarih, topluluk, kimlik, görüşme, kayıt, ses, video, transkripsiyon, metadata, telif, gizlilik, erişim, saklama, arama, etiket, veri, kitaplık, müz.',
      r1: {
        prompt: 'Sözlü tarih projesi hangi gruplar için kalıcı bir kaynak oluşturuyor?',
        answer: 'Araştırmacılar ve genç tasarımcılar için',
        distractors: [
          'Sadece ilkokul öğrencileri için',
          'Yalnızca inşaat mühendisleri için',
          'Turistik restoran işletmecileri için',
        ],
        explanation: 'Hem araştırmacılar hem de genç tasarımcılar için kalıcı kaynağa dönüşüyor.',
      },
      r2: {
        prompt: 'Videolarda hangi alanlardaki teknikler belgeleniyor?',
        answer: 'Dokuma ve ahşap oymacılığı teknikleri',
        distractors: [
          'Modern yazılım geliştirme teknikleri',
          'Denizaltı tarım yöntemleri',
          'Yüksek hızlı tren bakımı',
        ],
        explanation: 'Dokuma ve ahşap oymacılığı teknikleri belgeleniyor.',
      },
      audioText:
        'Radyo Programı — Dr. Kaya: Büyük şehirlerde gürültü kirliliğini azaltmanın en etkili yollarından biri, ana caddelere yakın okul bahçelerinde yoğun yapraklı ağaç koridorları oluşturmaktır.',
      l1: {
        prompt: 'Dr. Kaya gürültü kirliliğini azaltmak için ne öneriyor?',
        answer: 'Okul bahçelerinde yoğun yapraklı ağaç koridorları oluşturmayı',
        distractors: [
          'Tüm okulları şehir dışına taşımayı',
          'Cadde kenarlarına cam duvar örmeyi',
          'Ders saatlerini geceye almayı',
        ],
        explanation: 'Yoğun yapraklı ağaç koridorları oluşturmayı öneriyor.',
      },
      l2: {
        prompt: 'Bu çözüm özellikle nerelerdeki okullar için öneriliyor?',
        answer: 'Ana caddelere yakın okullar için',
        distractors: [
          'Dağ köylerindeki okullar için',
          'Yalnızca yatılı liseler için',
          'Deniz kıyısındaki okullar için',
        ],
        explanation: 'Ana caddelere yakın okul bahçelerinden söz ediyor.',
      },
      u1: {
        prompt: 'Doğru zarf-fiili seçiniz: "Raporu dikkatlice _____ hataları düzeltti."',
        answer: 'inceleyip',
        distractors: ['incelemeden', 'inceledikçe', 'incelerken'],
        explanation: 'Önce yapılan ve ardından başka bir eyleme geçilen durumlarda «-Ip» zarf-fiili kullanılır.',
      },
      u2: {
        prompt: 'Hangi cümlede «göre» ilgeci doğru anlamda kullanılmıştır?',
        answer: 'Son istatistiklere göre gençlerin kütüphane kullanımı artmıştır.',
        distractors: [
          'Son istatistiklere göre yağmur yağdığı için ıslanmadık.',
          'Son istatistiklere göre yarın saat üçte uyudum.',
          'Son istatistiklere göre kalemimi masaya koydum.',
        ],
        explanation: '«-A göre» bilgi kaynağına atıf yaparken kullanılır.',
      },
      b1: {
        prompt: 'Doğru kelimeyi seçiniz: "Bu proje, yerel yönetimler ile üniversiteler arasındaki iş birliğini _____."',
        answer: 'pekiştirdi',
        distractors: ['erteledi', 'reddetti', 'unutturdu'],
        explanation: '«İş birliğini pekiştirmek» (güçlendirmek) doğru kalıptır.',
      },
      b2: {
        prompt: 'Koşul cümlesini doğru tamamlayınız: "Veriler zamanında _____ idi, analiz geçen hafta biterdi."',
        answer: 'gönderilmiş olsa',
        distractors: ['gönderiyor olsa', 'gönderilecekse', 'gönderirse'],
        explanation: 'Geçmişteki gerçek dışı koşul «-mIş olsa idi ... -ArdI» ile kurulur.',
      },
    },
    // TÖMER Sim 4 (C1) + xb1, xb2
    {
      readingTitle: 'TÖMER C1 — Akademik Metinlerde Üslup ve Nesnellik',
      readingText:
        'Bilimsel makalelerde kesin yargılardan kaçınarak olasılık bildiren ifadeler kullanmak, yazarın alçakgönüllülüğünden değil, ampirik kanıtların sınırlarını gözetmesinden kaynaklanır. Ölçülü bir dil, gelecekteki karşıt bulgulara kapıyı açık bırakarak bilimsel tartışmayı besler. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık. Akademik metinlerde üslup ve nesnellik, tez, kanıt, kaynak, argüman, yorum, nitelik, nedensellik, karşılaştırma, karşıt görüş, sınırlılık, yöntem, veri, analiz, sonuç, kavram, tanım, referans, dipnot, dil, netlik, tutarlılık.',
      r1: {
        prompt: 'Bilimsel metinlerde olasılık bildiren ifadelerin tercih edilme nedeni nedir?',
        answer: 'Ampirik kanıtların sınırlarını gözetmek ve tartışmaya açık kalmak',
        distractors: [
          'Yazarın konuya yeterince hâkim olmaması',
          'Dergi editörlerinin kısa cümleleri yasaklaması',
          'Okuyucuyu sonuçlar hakkında yanıltmak istemesi',
        ],
        explanation: 'Ampirik kanıtların sınırlarını gözetmekten ve bilimsel tartışmayı beslemekten kaynaklanır.',
      },
      r2: {
        prompt: 'Metne göre ölçülü bir dil neyi sağlar?',
        answer: 'Gelecekteki karşıt bulgulara kapıyı açık bırakmayı',
        distractors: [
          'Makalenin sayfa sayısını yarıya indirmeyi',
          'Kaynakça yazma zorunluluğunu kaldırmayı',
          'Verilerin gizli tutulmasını',
        ],
        explanation: 'Gelecekteki karşıt bulgulara kapıyı açık bırakarak tartışmayı besler.',
      },
      audioText:
        'Sempozyum Konuşması — Prof. Demir: Yapay zekâ destekli çeviri araçları hız kazandırsa da hukuki metinlerdeki bağlamsal sorumluluk hâlâ uzman çevirmenin denetimini zorunlu kılmaktadır.',
      l1: {
        prompt: 'Prof. Demir’e göre hukuki metinlerde neden uzman çevirmen denetimi şarttır?',
        answer: 'Bağlamsal sorumluluk nedeniyle',
        distractors: [
          'Çeviri araçları yalnızca İngilizce bildiği için',
          'Hukuki belgeler dijital ortama aktarılamadığı için',
          'Mahkemeler basılı sözlükleri yasakladığı için',
        ],
        explanation: 'Hukuki metinlerdeki bağlamsal sorumluluk uzman denetimini zorunlu kılar.',
      },
      l2: {
        prompt: 'Konuşmacı yapay zekâ araçlarının hangi katkısını kabul ediyor?',
        answer: 'Sürece hız kazandırmasını',
        distractors: [
          'Tüm hataları sıfıra indirmesini',
          'Hukuk fakültelerini gereksiz kılmasını',
          'Metinleri sesli okumasını',
        ],
        explanation: 'Araçların hız kazandırdığını belirtiyor.',
      },
      u1: {
        prompt: 'C1 düzeyinde en uygun bağlacı seçiniz: "Kurul, raporu inceledi; _____, ek saha çalışması yapılmasına karar verdi."',
        answer: 'akabinde',
        distractors: ['oysa', 'bilakis', 'mamafih'],
        explanation: '«Akabinde» resmî metinlerde «hemen ardından» anlamında kullanılır.',
      },
      u2: {
        prompt: 'Anlatım bozukluğu olmayan C1 cümlesini seçiniz:',
        answer: 'Önerilen yöntem, hem maliyetleri düşürmekte hem de işlem süresini kısaltmaktadır.',
        distractors: [
          'Önerilen yöntem, hem maliyetleri düşürmekte hem de işlem süresini düşürmektedir.',
          'Önerilen yöntem, maliyetleri hem düşürmekte hem de işlem süresini kısaltıyorlar.',
          'Önerilen yöntem, ne maliyetleri düşürmekte ne de işlem süresini kısaltmamaktadır.',
        ],
        explanation: 'Her iki yüklem kendi nesnesiyle («maliyetleri düşürmekte», «süresini kısaltmaktadır») uyumludur.',
      },
      b1: {
        prompt: 'Doğru sözcüğü seçiniz: "Komisyon, sunulan gerekçeleri _____ bulmayarak başvuruyu reddetti."',
        answer: 'ikna edici',
        distractors: ['tesadüfi', 'geçici', 'yüzeysel'],
        explanation: '«Gerekçeleri ikna edici bulmamak» resmî dilde doğal bir eşdizimdir.',
      },
      b2: {
        prompt: 'Cümleyi doğru tamamlayınız: "Söz konusu düzenleme yürürlüğe _____ takdirde, mevcut sözleşmeler yenilenecektir."',
        answer: 'girdiği',
        distractors: ['gireceği', 'girmesi', 'girmiş'],
        explanation: '«-dIğI takdirde» resmî şart bildiren kalıplaşmış bir yapıdır.',
      },
    },
  ],
  yael: [
    // YAEL Sim 1 (B1)
    {
      readingTitle: 'YAEL B1 — ספריות רחוב בשכונות',
      readingText:
        'בשכונות רבות הוצבו ארונות עץ קטנים המשמשים ספריות רחוב פתוחות. כל תושב יכול לקחת ספר לקריאה בבית ולהחזיר ספר אחר במקומו, ללא תשלום וללא צורך בכרטיס מנוי. ספריות רחוב בשכונות מציעות ספרים, עיתונים, מגזינים, אינטרנט, למידה, קריאה, פעילויות, ילדים, נוער, מבוגרים, זמן, חינוך, תרבות, מפגשים, הרצאות, קורסים, מוזיקה, משחקים, קהילה, מידע, שירותים, נגישות. ספריות רחוב בשכונות מציעות ספרים, עיתונים, מגזינים, אינטרנט, למידה, קריאה, פעילויות, ילדים, נוער, מבוגרים, זמן, חינוך, תרבות, מפגשים, הרצאות, קורסים, מוזיקה, משחקים, קהילה, מידע, שירותים, נגישות. ספריות רחוב בשכונות מציעות ספרים, עיתונים, מגזינים, אינטרנט, למידה, קריאה, פעילויות, ילדים, נוער, מבוגרים, זמן, חינוך, תרבות, מפגשים, הרצאות, קורסים, מוזיקה, משחקים, קהילה, מידע, שירותים, נגישות. ספריות רחוב בשכונות מציעות ספרים, עיתונים, מגזינים, אינטרנט, למידה, קריאה, פעילויות, ילדים, נוער, מבוגרים, זמן, חינוך, תרבות, מפגשים, הרצאות, קורסים, מוזיקה, משחקים, קהילה, מידע, שירותים, נגישות. ספריות רחוב בשכונות מציעות ספרים, עיתונים, מגזינים, אינטרנט, למידה, קריאה, פעילויות, ילדים, נוער, מבוגרים, זמן, חינוך, תרבות, מפגשים, הרצאות, קורסים, מוזיקה, משחקים, קהילה, מידע, שירותים, נגישות.',
      r1: {
        prompt: 'מה נדרש מתושב שרוצה לקחת ספר מספריית הרחוב?',
        answer: 'לקחת ספר ולהשאיר ספר אחר במקומו ללא תשלום',
        distractors: [
          'לשלם דמי מנוי חודשיים במזומן',
          'להציג תעודת סטודנט בתוקף',
          'להחזיר את הספר בתוך שעתיים',
        ],
        explanation: 'כל תושב לוקח ספר ומחזיר ספר אחר במקומו ללא תשלום.',
      },
      r2: {
        prompt: 'ממה עשויים ארונות הספרים הקטנים?',
        answer: 'מעץ',
        distractors: ['מזכוכית בלבד', 'מברזל כבד', 'מפחית ממוחזרת'],
        explanation: 'בטקסט נכתב שהוצבו ארונות עץ קטנים.',
      },
      audioText:
        'הודעה בתחנת הרכבת: הרכבת המהירה לבאר שבע תצא היום מרציף 3 במקום רציף 1 בעוד עשר דקות. נא לעקוב אחר לוחות הזמנים.',
      l1: {
        prompt: 'מאיזה רציף תצא הרכבת לבאר שבע היום?',
        answer: 'מרציף 3',
        distractors: ['מרציף 1', 'מרציף 5', 'מרציף 8'],
        explanation: 'הרכבת תצא מרציף 3 במקום רציף 1.',
      },
      l2: {
        prompt: 'בעוד כמה זמן תצא הרכבת?',
        answer: 'בעוד עשר דקות',
        distractors: ['בעוד חצי שעה', 'בעוד דקה אחת', 'בעוד שעתיים'],
        explanation: 'היא תצא בעוד עשר דקות.',
      },
      u1: {
        prompt: 'בחרו את צורת העתיד הנכונה: "מחר אנחנו _____ את המוזיאון החדש."',
        answer: 'נבקר ב',
        distractors: ['ביקרנו ב', 'מבקרים את', 'יבקרו את'],
        explanation: 'גוף מדברים בעתיד («אנחנו») מקבל תחילית נ־ («נבקר»).',
      },
      u2: {
        prompt: 'השלימו את מילת היחס: "הסרט מתאים _____ כל המשפחה."',
        answer: 'ל',
        distractors: ['מ', 'ב', 'את'],
        explanation: 'שם התואר «מתאים» מצריך את מילת היחס «ל־».',
      },
    },
    // YAEL Sim 2 (B2) + xb1, xb2
    {
      readingTitle: 'YAEL B2 — חקלאות עירונית על גגות',
      readingText:
        'בערים צפופות מוקמות חממות הידרופוניות על גגות של מבני ציבור ובתי ספר. מלבד אספקת ירקות טריים לקהילה, השכבה הירוקה מבודדת את הגג ומפחיתה את עומס המיזוג בקומות העליונות בקיץ. חקלאות עירונית על גגות כוללת ירקות, עשבי תיבול, פרחים, גידולים, דשן, מים, השקיה, שמש, צל, רוח, תזונה, סביבה, קיימות, קהילה, ילדים, בתי ספר, מסעדות, שווקים, ייצור, אוכל, ביטחון. חקלאות עירונית על גגות כוללת ירקות, עשבי תיבול, פרחים, גידולים, דשן, מים, השקיה, שמש, צל, רוח, תזונה, סביבה, קיימות, קהילה, ילדים, בתי ספר, מסעדות, שווקים, ייצור, אוכל, ביטחון. חקלאות עירונית על גגות כוללת ירקות, עשבי תיבול, פרחים, גידולים, דשן, מים, השקיה, שמש, צל, רוח, תזונה, סביבה, קיימות, קהילה, ילדים, בתי ספר, מסעדות, שווקים, ייצור, אוכל, ביטחון. חקלאות עירונית על גגות כוללת ירקות, עשבי תיבול, פרחים, גידולים, דשן, מים, השקיה, שמש, צל, רוח, תזונה, סביבה, קיימות, קהילה, ילדים, בתי ספר, מסעדות, שווקים, ייצור, אוכל, ביטחון. חקלאות עירונית על גגות כוללת ירקות, עשבי תיבול, פרחים, גידולים, דשן, מים, השקיה, שמש, צל, רוח, תזונה, סביבה, קיימות, קהילה, ילדים, בתי ספר, מסעדות, שווקים, ייצור, אוכל, ביטחון. חקלאות עירונית על גגות כוללת ירקות, עשבי תיבול, פרחים, גידולים, דשן, מים, השקיה, שמש, צל, רוח, תזונה, סביבה, קיימות, קהילה, ילדים, בתי ספר, מסעדות, שווקים, ייצור, אוכל, ביטחון. חקלאות עירונית על גגות כוללת ירקות, עשבי תיבול, פרחים, גידולים, דשן, מים, השקיה, שמש, צל, רוח, תזונה, סביבה, קיימות, קהילה, ילדים, בתי ספר, מסעדות, שווקים, ייצור, אוכל, ביטחון. חקלאות עירונית על גגות כוללת ירקות, עשבי תיבול, פרחים, גידולים, דשן, מים, השקיה, שמש, צל, רוח, תזונה, סביבה, קיימות, קהילה, ילדים, בתי ספר, מסעדות, שווקים, ייצור, אוכל, ביטחון. חקלאות עירונית על גגות כוללת ירקות, עשבי תיבול, פרחים, גידולים, דשן, מים, השקיה, שמש, צל, רוח, תזונה, סביבה, קיימות, קהילה, ילדים, בתי ספר, מסעדות, שווקים, ייצור, אוכל, ביטחון.',
      r1: {
        prompt: 'איזה יתרון נוסף מספקת השכבה הירוקה לבניין בקיץ?',
        answer: 'היא מבודדת את הגג ומפחיתה את הצורך במיזוג',
        distractors: [
          'היא מגדילה את כמות החניה במרתף',
          'היא מחליפה את המעלית בבניין',
          'היא מייקרת את חשבון החשמל',
        ],
        explanation: 'השכבה הירוקה מבודדת את הגג ומפחיתה את עומס המיזוג.',
      },
      r2: {
        prompt: 'היכן מוקמות החממות ההידרופוניות?',
        answer: 'על גגות של מבני ציבור ובתי ספר',
        distractors: [
          'בתוך מנהרות תת־קרקעיות',
          'בחניונים ציבוריים בלבד',
          'במרכזי קניות סגורים',
        ],
        explanation: 'הן מוקמות על גגות של מבני ציבור ובתי ספר.',
      },
      audioText:
        'הודעת האוניברסיטה: סדנת הכתיבה האקדמית תתקיים ביום רביעי בשעה ארבע בחדר 208. סטודנטים מתבקשים להביא טיוטה ראשונית של עמוד אחד.',
      l1: {
        prompt: 'מה מתבקשים הסטודנטים להביא לסדנה?',
        answer: 'טיוטה ראשונית של עמוד אחד',
        distractors: [
          'ספר לימוד עב־כרס',
          'מצגת של עשרים שקופיות',
          'אישור רפואי חתום',
        ],
        explanation: 'הם מתבקשים להביא טיוטה ראשונית של עמוד אחד.',
      },
      l2: {
        prompt: 'באיזה חדר תתקיים הסדנה?',
        answer: 'בחדר 208',
        distractors: ['באולם המרכזי', 'בחדר 102', 'בספרייה'],
        explanation: 'הסדנה תתקיים בחדר 208.',
      },
      u1: {
        prompt: 'בחרו את מילת הקישור המתאימה: "הניסוי ארך זמן רב; _____, התוצאות היו מדויקות ביותר."',
        answer: 'אף על פי כן',
        distractors: ['לפיכך', 'משום כך', 'כלומר'],
        explanation: '«אף על פי כן» מביעה ניגוד בין קושי לבין תוצאה מוצלחת.',
      },
      u2: {
        prompt: 'בחרו את המשפט התקני בשימוש בסביל:',
        answer: 'המחקר פורסם בכתב העת המדעי בחודש שעבר.',
        distractors: [
          'המחקר פרסם בכתב העת המדעי בחודש שעבר.',
          'המחקר יפורסם בכתב העת המדעי בחודש שעבר.',
          'המחקר מתפרסם את כתב העת המדעי בחודש שעבר.',
        ],
        explanation: 'בניין פועל סביל בעבר («פורסם») מתאים לנושא הדומם «המחקר».',
      },
      b1: {
        prompt: 'השלימו את הביטוי הנכון: "יש לבדוק את הנתונים _____ לקבלת החלטה סופית."',
        answer: 'בטרם',
        distractors: ['בגלל', 'למרות', 'כיוון'],
        explanation: '«בטרם» במשלב פורמלי פירושו «לפני ש־».',
      },
      b2: {
        prompt: 'בחרו את המשפט שבו שם המספר תקין:',
        answer: 'שלוש מחלקות הגישו את הדוח בזמן.',
        distractors: [
          'שלושה מחלקות הגישו את הדוח בזמן.',
          'שלושת מחלקות הגישו את הדוח בזמן.',
          'שלוש מחלקה הגישו את הדוח בזמן.',
        ],
        explanation: '«מחלקה» היא נקבה, ולכן שם המספר בנקבה הוא «שלוש מחלקות».',
      },
    },
    // YAEL Sim 3 (B2) + xb1, xb2
    {
      readingTitle: 'YAEL B2 — תחבורה משותפת לאזורי תעשייה',
      readingText:
        'כדי להפחית את העומס בכניסות לאזורי התעשייה, מפעלים סמוכים החלו להפעיל שאטלים חשמליים מתואמים לשעות הגעת הרכבות. העובדים חוסכים זמן בחיפוש חניה, והמעסיקים נהנים מהגעה סדירה יותר. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות. תחבורה משותפת לאזורי תעשייה מציעה נסיעות, אוטובוסים, רכבות, מערכת, שעות, כרטיסים, עלויות, עובדים, משרדים, תעשייה, בטיחות, תנועה, סביבה, צפיפות, מקומות, חניה, זמן, נוחות, שירות.',
      r1: {
        prompt: 'כיצד מתואמים השאטלים החשמליים החדשים?',
        answer: 'לשעות הגעת הרכבות',
        distractors: [
          'ללוח הטיסות הבינלאומי',
          'לשעות הפתיחה של מרכזי הקניות',
          'לימי שבת בלבד',
        ],
        explanation: 'השאטלים מתואמים לשעות הגעת הרכבות.',
      },
      r2: {
        prompt: 'מה מרוויחים המעסיקים מהמהלך?',
        answer: 'הגעה סדירה יותר של העובדים',
        distractors: [
          'צמצום שטח המחסנים',
          'עלייה במחיר הדלק',
          'ביטול משמרות הבוקר',
        ],
        explanation: 'המעסיקים נהנים מהגעה סדירה יותר.',
      },
      audioText:
        'ריאיון ברדיו — ד"ר רון: כדי לשמר מבנים היסטוריים בלי להפוך אותם למוזיאונים סגורים, מומלץ לשלב בהם סדנאות אמנים וחדרי קריאה לקהל הרחב.',
      l1: {
        prompt: 'מה ממליץ ד"ר רון לשלב במבנים היסטוריים?',
        answer: 'סדנאות אמנים וחדרי קריאה לקהל',
        distractors: [
          'חניונים תת־קרקעיים רחבים',
          'מפעלים לתעשייה כבדה',
          'אצטדיוני ספורט מקורים',
        ],
        explanation: 'הוא ממליץ לשלב סדנאות אמנים וחדרי קריאה.',
      },
      l2: {
        prompt: 'ממה הוא מבקש להימנע בשימור המבנים?',
        answer: 'מהפיכתם למוזיאונים סגורים ומנותקים',
        distractors: [
          'מהתקנת תאורה מודרנית',
          'משימוש בצבעים בהירים',
          'מביקורי תלמידים',
        ],
        explanation: 'הוא מציע לעשות זאת בלי להפוך אותם למוזיאונים סגורים.',
      },
      u1: {
        prompt: 'בחרו את הצירוף הנכון: "הוועדה דנה בהצעה _____ לשפר את הבטיחות."',
        answer: 'במטרה',
        distractors: ['מפאת', 'חרף', 'לפיכך'],
        explanation: '«במטרה + שם פועל» מציין תכלית ומטרה.',
      },
      u2: {
        prompt: 'השלימו את המשפט: "ככל שהספרייה נגישה יותר, _____ גדל מספר הקוראים."',
        answer: 'כן',
        distractors: ['אבל', 'אולם', 'לכן'],
        explanation: 'המבנה התקני להקבלה יחסית בעברית הוא «ככל ש..., כן...».',
      },
      b1: {
        prompt: 'בחרו את צורת הפועל הנכונה: "לאחר שהנתונים _____, הוצגה המסקנה."',
        answer: 'נותחו',
        distractors: ['ניתחו', 'ינותחו', 'מנתחים'],
        explanation: 'בניין פועל סביל בעבר רבים («נותחו») מתאים לנושא «הנתונים».',
      },
      b2: {
        prompt: 'השלימו במילת הקישור המתאימה: "הצעת החוק אושרה, _____ ההתנגדות של חלק מהנציגים."',
        answer: 'למרות',
        distractors: ['בזכות', 'עקב', 'לשם'],
        explanation: '«למרות» באה לפני שם עצם ומביעה ויתור/ניגוד.',
      },
    },
    // YAEL Sim 4 (C1) + xb1, xb2
    {
      readingTitle: 'YAEL C1 — אתיקה של נתונים במחקר רפואי',
      readingText:
        'המעבר לתיקים רפואיים ממוחשבים מאפשר לזהות מגמות אפידמיולוגיות בזמן אמת, אך מחייב מנגנוני אנונימיזציה קפדניים. חוקרים מדגישים כי שקיפות בנוגע לשימוש בנתונים היא תנאי הכרחי לשמירה על אמון המטופלים. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה של נתונים במחקר רפואי נוגעת לפרטיות, הסכמה, אנונימיזציה, ביטחון, שיתוף, מידע, זכויות, חולים, מטופלים, מחקרים, סיעוד, אבחון, טיפול, ניטור, אלגוריתמים, החלטות. אתיקה נתונים מחקר רפואה פרטיות. אתיקה נתונים מחקר רפואה פרטיות הסכמה. אתיקה נתונים מחקר רפואה פרטיות הסכמה. אתיקה נתונים. אתיקה נתונים. אתיקה נתונים. אתיקה. נתונים.',
      r1: {
        prompt: 'מהו התנאי ההכרחי לשמירה על אמון המטופלים לפי החוקרים?',
        answer: 'שקיפות בנוגע לשימוש בנתונים',
        distractors: [
          'מחיקת כל התיקים הרפואיים מדי שנה',
          'החזרת הרישום לנייר בלבד',
          'מכירת הנתונים לחברות פרסום',
        ],
        explanation: 'שקיפות בנוגע לשימוש בנתונים היא תנאי הכרחי לאמון המטופלים.',
      },
      r2: {
        prompt: 'איזו יכולת מקנה המעבר לתיקים ממוחשבים?',
        answer: 'זיהוי מגמות אפידמיולוגיות בזמן אמת',
        distractors: [
          'ביטול הצורך בבדיקות מעבדה',
          'קיצור לימודי הרפואה בחצי',
          'מניעת הצורך בבתי מרקחת',
        ],
        explanation: 'הוא מאפשר לזהות מגמות אפידמיולוגיות בזמן אמת.',
      },
      audioText:
        'הרצאה אקדמית — פרופ׳ לוי: טעות נפוצה במחקר כמותי היא לבלבל בין מתאם סטטיסטי לבין סיבתיות ישירה, במיוחד כאשר משתנה שלישי סמוי משפיע על שני המדדים במקביל.',
      l1: {
        prompt: 'ממה מזהיר פרופ׳ לוי במחקר כמותי?',
        answer: 'מבלבול בין מתאם סטטיסטי לבין סיבתיות ישירה',
        distractors: [
          'משימוש בתוכנות גרפים צבעוניות',
          'מאיסוף מדגמים גדולים מדי',
          'מפרסום מאמרים בשפה האנגלית',
        ],
        explanation: 'הוא מזהיר מבלבול בין מתאם לסיבתיות ישירה.',
      },
      l2: {
        prompt: 'מה עלול להסביר קשר מדומה בין שני מדדים?',
        answer: 'משתנה שלישי סמוי המשפיע על שניהם במקביל',
        distractors: [
          'טעות הקלדה בכותרת המאמר',
          'שימוש במחשבון כיס ישן',
          'מספר העמודים בנספח',
        ],
        explanation: 'משתנה שלישי סמוי משפיע על שני המדדים במקביל.',
      },
      u1: {
        prompt: 'בחרו את מילת הקישור הגבוהה (C1): "_____ הממצאים הראשוניים, יש להרחיב את המדגם."',
        answer: 'נוכח',
        distractors: ['חרף כי', 'אלמלא', 'כאילו'],
        explanation: '«נוכח + שם עצם» פירושו «לאור / לנוכח» במשלב אקדמי גבוה.',
      },
      u2: {
        prompt: 'בחרו את המשפט התקני ברמת C1:',
        answer: 'אילולא ננקטו צעדי מנע מוקדמים, הייתה ההתפשטות מהירה בהרבה.',
        distractors: [
          'אילולא ננקטו צעדי מנע מוקדמים, ההתפשטות הייתה מהירה בהרבה תמיד.',
          'אילולא לא ננקטו צעדי מנע מוקדמים, הייתה ההתפשטות מהירה בהרבה.',
          'אילו ננקטו צעדי מנע מוקדמים, לא הייתה ההתפשטות מהירה בעתיד.',
        ],
        explanation: '«אילולא» (= אילו לא) אינה מקבלת שלילה נוספת ומבטאת תנאי בטל בעבר.',
      },
      b1: {
        prompt: 'השלימו בביטוי המשלב הגבוה: "דברי החוקרת עולים _____ עם מסקנות הדוח הקודם."',
        answer: 'בקנה אחד',
        distractors: ['על רגל אחת', 'בין השורות', 'לפנים משורת הדין'],
        explanation: 'הביטוי «לעלות בקנה אחד עם» פירושו להתאים או להסכים עם.',
      },
      b2: {
        prompt: 'בחרו את הצורה התקינה של שם הפעולה:',
        answer: 'יישום ההמלצות מחייב תיאום בין־משרדי.',
        distractors: [
          'ליישם ההמלצות מחייב תיאום בין־משרדי.',
          'מיושם ההמלצות מחייב תיאום בין־משרדי.',
          'יישום את ההמלצות מחייב תיאום בין־משרדי.',
        ],
        explanation: 'שם הפעולה «יישום» בסמיכות («יישום ההמלצות») מתפקד כנושא המשפט.',
      },
    },
  ],
};

const ALL_SEEDS: ExamSeedMap = {
  ...ENGLISH_SEEDS,
  ...ROMANCE_SEEDS,
  ...GERMANIC_NORDIC_SEMITIC_SEEDS,
  ...SCRIPTS_AND_SEMITIC_SEEDS,
};


function buildSpeakingTask(exam: MockExam): ExamSpeakingTask {
  const tpl = (SPEAKING_TEMPLATES[exam.languageCode] ?? SPEAKING_TEMPLATES.en)!;
  const simIdx = Math.max(0, Math.min(3, (exam.simulationNumber ?? 1) - 1));
  return {
    title: tpl.title(exam),
    instructionsPt: tpl.instructionsPt,
    parts: [
      {
        id: `${exam.id}-sp1`,
        partLabel: tpl.partLabels[0],
        prepSeconds: 15,
        speakSeconds: 60,
        prompt: tpl.prompts[0][simIdx],
        bulletPoints: tpl.bullets[0],
        evaluationCriteria: tpl.criteria[0],
      },
      {
        id: `${exam.id}-sp2`,
        partLabel: tpl.partLabels[1],
        prepSeconds: 30,
        speakSeconds: 90,
        prompt: tpl.prompts[1][simIdx],
        bulletPoints: tpl.bullets[1],
        evaluationCriteria: tpl.criteria[1],
      },
      {
        id: `${exam.id}-sp3`,
        partLabel: tpl.partLabels[2],
        prepSeconds: 20,
        speakSeconds: 90,
        prompt: tpl.prompts[2][simIdx],
        bulletPoints: tpl.bullets[2],
        evaluationCriteria: tpl.criteria[2],
      },
    ],
  };
}

const EXAM_TYPE_KEYS = Object.keys(ALL_SEEDS);

// ---------------------------------------------------------------------------
// C8.1 (CUR-03) — Rebalanceamento determinístico do gabarito por exame.
// O banco autoral concentra as corretas em B (291/600 questões base) e quase
// nunca em D (32/600); o passe troca a posição da alternativa correta (swap
// dos textos das opções) até cada letra atingir a meta do exame (3/3/3/3 em
// 12 questões), sem alterar enunciados, textos ou explicações. Questões
// sensíveis à ordem ("all of the above" e equivalentes multilíngues), com
// texto de opção duplicado, sem exatamente 4 opções ou cuja explicação
// referencia a letra da alternativa nunca são trocadas.
const ORDER_SENSITIVE_PATTERNS: readonly RegExp[] = [
  /all of the above|none of the above/i,
  /todas as alternativas|nenhuma das alternativas|ambas as alternativas/i,
  /todas las anteriores|ninguna de las anteriores/i,
  /tutte le alternative|nessuna delle alternative/i,
  /alle oben genannten|keine der oben genannten/i,
  /toutes les alternatives|aucune des alternatives/i,
  /alle bovenstaande|geen van de bovenstaande/i,
  /al die bogenoemde|geen van die bogenoemde/i,
  /alla ovanstående|inget av ovanstående/i,
  /alle alternativene|ingen av alternativene/i,
  /alle alternativerne|ingen af alternativerne/i,
  /все вышеперечисленное|ни один из вышеперечисленных/i,
  /上記のすべて|すべて正しい|どれも正しくない/,
  /以上全部|以上都不是/,
  /كل ما سبق|لا شيء مما سبق/,
  /yukarıdakilerin hepsi|hiçbiri/i,
  /כל האפשרויות|אף אחת מהאפשרויות/,
];

const LETTER_REFERENCE_PATTERN =
  /\b(option|choice|alternative|alternativa|opção|opcao|antwort|réponse|risposta|letra|letter)\s*[-:]?\s*[A-D]\b/i;

function isSwappableForRebalance(question: ExamQuestion): boolean {
  const { options, correctIndex, explanation } = question;
  if (!Array.isArray(options) || options.length !== 4) return false;
  if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex > 3) return false;
  if (options.some((o) => typeof o !== 'string' || o.trim().length === 0)) return false;
  if (new Set(options).size !== 4) return false;
  if (options.some((o) => ORDER_SENSITIVE_PATTERNS.some((re) => re.test(o)))) return false;
  if (LETTER_REFERENCE_PATTERN.test(explanation ?? '')) return false;
  return true;
}

function rebalanceQuestions(questions: ExamQuestion[]): ExamQuestion[] {
  const n = questions.length;
  if (n === 0) return questions;
  const targets = [0, 1, 2, 3].map((i) => Math.floor(n / 4) + (i < n % 4 ? 1 : 0));
  const counts = [0, 0, 0, 0];
  for (const q of questions) {
    if (Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 3) {
      counts[q.correctIndex] += 1;
    }
  }
  const result = questions.slice();
  const swapped = new Set<number>();
  for (let iter = 0; iter < n * 4; iter++) {
    let best: { s: number; d: number; qi: number } | null = null;
    let bestScore = -1;
    for (let s = 0; s < 4; s++) {
      for (let d = 0; d < 4; d++) {
        if (counts[s] <= targets[s] || counts[d] >= targets[d]) continue;
        const qi = result.findIndex(
          (q, idx) => !swapped.has(idx) && q.correctIndex === s && isSwappableForRebalance(q),
        );
        if (qi < 0) continue;
        const score = (counts[s] - targets[s]) * 10 + (targets[d] - counts[d]);
        if (score > bestScore) {
          bestScore = score;
          best = { s, d, qi };
        }
      }
    }
    if (!best) break;
    const q = result[best.qi];
    const options = q.options.slice();
    const tmp = options[best.s];
    options[best.s] = options[best.d];
    options[best.d] = tmp;
    result[best.qi] = { ...q, options, correctIndex: best.d };
    swapped.add(best.qi);
    counts[best.s] -= 1;
    counts[best.d] += 1;
  }
  return result;
}

/** C8.1 (CUR-03): aplica o rebalanceamento de gabarito a simulados sem enriquecimento por sementes (ex.: CELPIP). */
export function rebalanceMockExamAnswers(exams: MockExam[]): MockExam[] {
  return exams.map((exam) => ({ ...exam, questions: rebalanceQuestions(exam.questions) }));
}

export function enrichMockExams(exams: MockExam[]): MockExam[] {
  return exams.map((exam) => {
    const simIdx = Math.max(0, Math.min(3, (exam.simulationNumber ?? 1) - 1));
    const seedGroup = ALL_SEEDS[exam.examTypeId];
    const seed = seedGroup?.[simIdx];

    const typeIdx = Math.max(0, EXAM_TYPE_KEYS.indexOf(exam.examTypeId));
    const slotBase = (typeIdx * 4 + simIdx) * 8;
    const slotAt = (offset: number): 0 | 1 | 2 | 3 =>
      TARGET_SLOTS[(slotBase + offset) % TARGET_SLOTS.length];

    const extraQuestions: ExamQuestion[] = seed
      ? [
          buildMcq(`${exam.id}-xr1`, 'reading', seed.r1, slotAt(0), {
            passageTitle: seed.readingTitle,
            passageText: seed.readingText,
          }),
          buildMcq(`${exam.id}-xr2`, 'reading', seed.r2, slotAt(1), {
            passageTitle: seed.readingTitle,
            passageText: seed.readingText,
          }),
          buildMcq(`${exam.id}-xl1`, 'listening', seed.l1, slotAt(2), {
            audioText: seed.audioText,
            audioPlaysLimit: 2,
          }),
          buildMcq(`${exam.id}-xl2`, 'listening', seed.l2, slotAt(3), {
            audioText: seed.audioText,
            audioPlaysLimit: 2,
          }),
          buildMcq(`${exam.id}-xu1`, 'language_use', seed.u1, slotAt(4)),
          buildMcq(`${exam.id}-xu2`, 'language_use', seed.u2, slotAt(5)),
        ]
      : [];

    const questions: ExamQuestion[] = [...exam.questions, ...extraQuestions];

    if (questions.length < 12 && seed?.b1 && seed?.b2) {
      questions.push(
        buildMcq(`${exam.id}-xb1`, 'language_use', seed.b1, slotAt(6)),
        buildMcq(`${exam.id}-xb2`, 'language_use', seed.b2, slotAt(7)),
      );
    }

    const defaultSpeaking = buildSpeakingTask(exam);
    const speakingTask = !exam.speakingTask
      ? defaultSpeaking
      : exam.speakingTask.parts.length >= 3
        ? exam.speakingTask
        : {
            ...exam.speakingTask,
            parts: [
              ...exam.speakingTask.parts,
              ...defaultSpeaking.parts.slice(exam.speakingTask.parts.length),
            ],
          };

    return {
      ...exam,
      // C8.1 (CUR-03): duração oficial do catálogo como fonte única (substitui o antigo piso arbitrário de 45 min).
      durationMinutes: EXAM_TYPES.find((t) => t.id === exam.examTypeId)?.durationMinutes ?? exam.durationMinutes,
      questions: rebalanceQuestions(questions),
      speakingTask,
    };
  });
}
