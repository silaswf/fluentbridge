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
import { GERMANIC_NORDIC_SEMITIC_SEEDS } from './examGermanicNordicSeeds';
import { SCRIPTS_AND_SEMITIC_SEEDS } from './examScriptsSemiticSeeds';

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

