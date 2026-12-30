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
        'Salt marshes along temperate coastlines absorb up to four times more carbon per hectare than terrestrial forests while buffering storm surges. Recent municipal trials in East Anglia replaced concrete sea walls with stepped tidal terraces, cutting maintenance costs by thirty percent over five years.\n\nFor much of the twentieth century, coastal engineers relied on rigid concrete barriers designed to hold back rising tides through sheer structural mass. Yet waves striking vertical walls reflect downward with considerable force, scouring away the sandy seabed at their base and accelerating erosion along adjacent stretches of shore. Once saltwater seeps into hairline fractures and corrodes internal steel reinforcement, emergency repairs require heavy machinery, specialized marine contractors, and substantial public budgets. By contrast, restored salt-marsh vegetation slows incoming surges through dense networks of stems and deep roots, trapping suspended river silt so the mudflat gradually rises in step with moderate sea-level changes.\n\nIn the East Anglia pilot sites, local authorities intentionally breached sections of aging, high-maintenance embankments to let daily tides re-enter low-lying agricultural fields that had become increasingly salty and unprofitable to cultivate. Contractors sculpted gentle, stepped terraces along the inner perimeter to guide tidal drainage without endangering nearby roads, historic cottages, or freshwater pumping stations. Within three growing seasons, native cordgrass, sea aster, and marsh samphire colonized the newly wetted sediments, creating vital nursery habitats for juvenile bass and feeding grounds for migratory wading birds.\n\nAlthough managed realignment initially worried neighboring farmers and village residents who feared permanent inland flooding, five years of continuous water-level monitoring eased local skepticism. Automated tide gauges confirmed that the terraced marsh dissipated wave energy effectively during severe winter gales, lowering peak surge heights against the secondary inland dikes. Meanwhile, regional conservation boards documented steady carbon accumulation within the waterlogged peat layers beneath the new vegetation. Several neighboring coastal councils are now adapting the East Anglia blueprint for vulnerable estuaries, viewing living shorelines as a practical, lower-cost complement to conventional flood defenses.',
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
        'Predictive triage models trained on historical hospital admissions frequently encode socioeconomic disparities as clinical risk. Unless audit protocols disaggregate false-negative rates across demographic strata, automated scheduling can inadvertently deprioritize underserved patients whose prior utilization was constrained by access barriers rather than lower morbidity.\n\nThe mechanism behind this distortion is deceptively mundane and rarely stems from explicit demographic identifiers inside the software code. Even when engineers remove ethnicity, household income, or postal codes from training tables, machine-learning pipelines still require a quantifiable target label that approximates underlying illness across hundreds of thousands of longitudinal patient charts. Because true physiological severity is inconsistently documented in standardized administrative archives, developers routinely substitute cumulative healthcare expenditure, specialist referrals, or past emergency visits as an ostensibly objective proxy for medical urgency. In communities lacking reliable local clinics, affordable public transit, or paid sick leave, residents frequently postpone routine appointments until chronic conditions escalate into acute crises. Consequently, an algorithm calibrated on historical billing claims misinterprets sparse utilization trails as evidence of robust health, assigning deceptively low risk scores to marginalized patients who carry equal or greater disease burden than affluent peers.\n\nWhen hospital networks deploy these automated rankings without granular scrutiny, reassuringly high aggregate accuracy metrics routinely conceal localized harm. A triage tool may boast strong overall predictive calibration across an entire regional health system while systematically under-referring rural, uninsured, or linguistically isolated cohorts to preventive care-management programs. Conventional validation checks that report only single-number sensitivity or overall area-under-the-curve figures average out these subgroup disparities, leaving clinical governance committees unaware of the skew. Only by stratifying error distributions—specifically comparing false-negative rates across income brackets, neighborhood deprivation indices, and primary language groups—can oversight boards detect where algorithmic thresholds diverge from equitable standards of care. Equally consequential is examining how busy clinicians respond to automated scores under heavy shift workloads, since time-pressed intake staff frequently defer to default queue rankings.\n\nMeaningful remediation therefore requires structural safeguards long before predictive software reaches outpatient reception desks or emergency intake screens. Multidisciplinary engineering teams increasingly collaborate with epidemiologists, community health workers, and frontline nurses to replace expenditure-based proxies with direct physiological indicators. These alternatives include laboratory biomarkers, longitudinal vital signs, and standardized mobility assessments. Several public health regulators now mandate independent pre-deployment fairness audits alongside clear clinical override pathways that empower triage nurses to escalate vulnerable patients regardless of automated software scores. Transparent documentation of training-data blind spots also helps regional clinics recalibrate risk thresholds whenever transit routes expand or new community clinics open. Furthermore, post-deployment monitoring must track appointment completion and clinical recovery rates rather than software predictions alone, ensuring that flagged patients genuinely reach specialists and receive timely follow-up. Continuous recalibration with community advisory panels also prevents newly opened outreach clinics from distorting baseline risk comparisons over time. Rather than discarding predictive analytics altogether, advocates contend that rigorous subgroup auditing can transform opaque scheduling algorithms into diagnostic instruments that expose and narrow longstanding inequities in healthcare delivery across underserved urban and rural districts.',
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
        'Light-pollution ordinances in rural Scotland have enabled several former mining towns to earn Dark Sky Reserve status. By shielding streetlamps downward and shifting to warm-amber LEDs, local councils cut electricity consumption while attracting off-season astrotourism that sustains family-run guesthouses through winter.\n\nFor decades after local coal pits closed, many of these upland valley communities struggled with declining populations and quiet high streets once the brief summer hiking season ended. Bright, unshielded sodium lamps installed along main roads cast harsh orange glare upward into the atmosphere, washing out the stars while wasting public electricity on empty pavements and bedroom windows. When a coalition of amateur astronomers and parish councillors proposed strict outdoor lighting ordinances, some shopkeepers and older residents initially feared that dimmer streets would invite petty crime or make icy winter pavements harder to navigate. Carefully monitored trials along two residential avenues quickly eased those concerns, proving that focused downward fixtures actually improved contrast on footpaths and reduced glare for oncoming drivers.\n\nFollowing formal accreditation as a Dark Sky Reserve, visitor patterns shifted noticeably between October and March, when long nights and crisp polar air offer unobstructed views of distant nebulae and the Milky Way. Small family-run guesthouses adapted quickly to the new winter clientele by offering early-evening hot suppers, drying rooms for wet coats, and complimentary red-filtered torches alongside sturdy binoculars. Independent bakeries, village pubs, and craft workshops extended their weekend hours to serve visitors arriving for guided night walks, telescope workshops, and astrophotography retreats led by local enthusiasts.\n\nRather than relying on large outside hotel chains that extract seasonal profits elsewhere, dark-sky tourism has anchored steady off-peak income directly within existing village businesses. Local primary schools have also integrated nocturnal ecology and basic astronomy into winter science lessons, giving younger residents fresh pride in their quiet surroundings. At the same time, reduced upward glare has restored natural darkness for nocturnal bats, owls, and moths, demonstrating how practical municipal engineering can serve both rural livelihoods and local biodiversity.',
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
        'Sociolinguistic surveys in rapidly urbanizing corridors indicate that dialect leveling rarely produces total homogenization. Instead, second-generation speakers frequently retain subtle prosodic markers from heritage varieties as covert-prestige signals, even while adopting standard vowel inventories in formal occupational domains.\n\nEarly twentieth-century urban dialectology commonly assumed that mass rural-to-city migration, universal secondary schooling, and national broadcast media would steadily erode regional speech into a single metropolitan standard. Long-term acoustic tracking across sprawling transit belts in Europe, North America, and East Asia now challenges that linear assimilation forecast. While young adults raised in mixed urban neighborhoods indeed converge toward supraregional norms in conspicuous segmental features—such as the articulation of stressed vowels or the reduction of local consonant clusters—fine-grained pitch contours, syllable timing, and rising-falling intonation patterns prove remarkably resilient. Laboratory perception tests further confirm that listeners can reliably identify a speaker\'s neighborhood background from brief filtered recordings in which individual consonants and vowels have been acoustically masked, leaving only rhythm and melody intact. Because prosody operates largely below conscious lexical scrutiny and rarely triggers prescriptive correction in classrooms or workplaces, speakers can signal regional or familial heritage without attracting the social stigma still attached to broad rural accents.\n\nThis dual linguistic competence becomes clearest when researchers record the same individuals moving across contrasting communicative settings during ordinary workdays. In job interviews, university seminars, or client briefings, second-generation speakers reliably deploy standard vowel inventories and formal syntactic structures associated with institutional credibility and professional advancement. Yet within peer networks, neighborhood cafés, or amateur sports clubs, those same individuals effortlessly reactivate heritage rhythmic cadences as subtle markers of authenticity, warmth, and mutual trust. Sociolinguists characterize this dynamic as covert prestige: linguistic traits that carry minimal currency in official evaluations or white-collar hiring nonetheless confer substantial social capital within tight-knit urban communities where sounding overly standardized may be perceived as socially distant or pretentious. Speakers who fail to modulate their delivery across these settings risk either workplace marginalization or exclusion from local solidarity networks, underscoring how finely tuned bilingual or bidialectal repertoires operate in everyday urban life.\n\nCrucially, these preserved prosodic traits do not remain static cultural relics insulated from broader city life; they actively recombine across ethnic and regional boundaries to generate distinctive multiethnolects. Children of domestic migrants and international newcomers routinely borrow rhythmic patterns, sentence-final particles, and expressive pitch peaks from one another, weaving hybrid cadences into shared youth vernaculars that gradually filter into mainstream podcasts, comedy, and popular music. Longitudinal speech corpora show that such rhythmic innovations often outlast short-lived slang terms, maturing into enduring acoustic signatures of particular metropolitan districts as speakers enter adulthood. Furthermore, automated speech-recognition benchmarks increasingly fail on these hybrid varieties unless engineering teams incorporate natural prosodic switching alongside standardized pronunciation models. Recognizing this layered repertoire also helps classroom teachers distinguish authentic regional cadence from literacy errors during oral assessments. Far from flattening linguistic diversity into sterile uniformity, contemporary megacities redistribute variation onto subtler acoustic layers, allowing speakers to balance the pragmatic demands of occupational mobility with enduring expressions of local belonging.',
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
        'Underground fungal hyphae link the roots of neighboring spruce and birch trees, exchanging phosphorus and carbon compounds across species boundaries. Field tracing using stable carbon isotopes demonstrated that shaded saplings receive measurable carbohydrate subsidies from sunlit canopy trees during late summer.\n\nFor many years, forest ecologists viewed woodland trees primarily as solitary competitors racing upward for limited sunlight and outward for soil moisture. That competitive model began to shift when soil biologists closely examined the microscopic fungal threads, known as mycorrhizal networks, that sheath and interconnect root tips across boreal forest floors. In this mutually beneficial partnership, fungi extract mineral nutrients such as phosphorus and nitrogen from rocky soil particles far more efficiently than bare tree roots can manage alone. In return, mature trees deliver energy-rich sugars produced through photosynthesis in their sun-drenched upper crowns down into the fungal web, sustaining both partners through short northern growing seasons.\n\nTo test whether nutrients genuinely moved between separate trees in intact woodland rather than merely leaking inside laboratory pots, researchers conducted controlled field experiments using stable carbon isotopes. Scientists sealed high canopy branches of mature birch and spruce trees inside transparent chambers filled with air enriched with a harmless, slightly heavier form of carbon dioxide. Over the following weeks, sensitive mass spectrometry traced that labeled carbon as it traveled down the trunks, entered underground fungal hyphae, and appeared inside the roots and stems of young trees growing in deep shade nearby. The measurable flow of carbohydrate subsidies peaked during late summer, when fast-growing birch canopies remained fully active while understory spruce saplings struggled to capture enough light for self-sufficiency.\n\nForest researchers still caution against romanticizing underground fungal webs as purely altruistic systems, noting that fungi regulate resource movement partly to secure their own long-term carbon supply. Even so, the isotope findings have practical value for sustainable timber management across northern latitudes. Instead of clear-cutting entire stands and leaving young seedlings isolated in disturbed soil, several forestry agencies now preserve clusters of mature nurse trees during selective harvesting so intact fungal networks can help new saplings establish.',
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
        'X-ray fluorescence analysis of obsidian blades excavated at high-altitude ceremonial centers reveals unexpected procurement patterns. Rather than relying solely on the nearest volcanic quarry, artisans maintained long-distance exchange corridors spanning over four hundred kilometers, suggesting that ritual prestige outweighed transport efficiency.\n\nBecause every volcanic eruption produces natural glass with a distinctive trace-element fingerprint, portable X-ray fluorescence allows archaeologists to match excavated artifacts to exact Andean geological sources without damaging fragile museum specimens. Before non-destructive spectrometers became standard field tools, specialists often grouped obsidian blades solely by visual color or translucency, which frequently conflated chemically unrelated quarries across different mountain ranges. Early economic models of highland prehistory presumed that steep mountain passes, thin air, and reliance on llama caravans would compel stoneworkers to exploit the nearest workable outcrops whenever possible. Yet large compositional datasets compiled from sacred precincts around Lake Titicaca and monumental temples in central Peru tell a markedly different story. Even where serviceable grey volcanic glass lay within a two-day trek, ceremonial offerings buried beneath stone plazas consistently featured translucent black blades derived from distant southern highland quarries located more than four hundred kilometers away.\n\nEthnohistorical chronicles and careful contextual excavations help clarify why ancient communities shouldered such arduous, energy-intensive journeys across rugged watersheds. In Andean cosmology, towering snowcapped peaks and specific volcanic springs were venerated as powerful ancestral beings, imbuing obsidian extracted from those particular slopes with spiritual potency that ordinary local stone simply lacked. Controlling regular access to distant, mythically charged quarries likely enabled priestly elites and regional lords to display far-reaching alliances during seasonal pilgrimages, harvest festivals, and mortuary rites. Rather than functioning as everyday commodities traded solely for sharp cutting edges, finely pressure-flaked bifaces circulated as diplomatic tokens and sacred emblems whose geographic provenance openly signaled devotion, social rank, and political reach. Microscopic wear-pattern studies strongly reinforce this ritual interpretation, showing that most long-distance ceremonial blades exhibit virtually no edge dulling from domestic harvesting, woodworking, or hide scraping before their deliberate interment.\n\nEqually striking to researchers is the remarkable durability of these long-distance exchange corridors across successive political eras. Even as centralized highland states expanded, fragmented, and gave way to new regional confederations over several centuries, specialized caravan trails persisted along established ecological tiers linking coastal valleys, intermontane basins, and high plateaus. Meanwhile, domestic scrapers and expedient flakes recovered from ordinary household middens in the very same regions frequently came from closer quarries, underscoring a deliberate cultural boundary between utilitarian stone and prestige obsidian reserved for temple contexts. Geochemical sourcing of volcanic debitage at high-altitude waystation camps further confirms that raw nodules were partially trimmed near the quarry before pack trains crossed mountain passes, reducing dead weight without sacrificing ceremonial blade length. Carefully curated caches discovered along ancient shrine routes indicate that certain obsidian cores retained ritual significance for generations before final deposition. Together, these geochemical findings remind archaeologists that ancient trade networks cannot be decoded solely through caloric expenditure or least-cost geographic mapping; symbolic authority repeatedly redrew the map of pre-Columbian exchange across the Andes.',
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
        'Unlike conventional tidal barrages that impound entire estuaries behind concrete dams, free-stream underwater turbines capture kinetic energy from natural currents without blocking fish migration. Although individual turbines generate less peak wattage, modular arrays can be serviced by small vessels and scaled incrementally.\n\nEarly marine engineers largely favored tidal barrages because holding back millions of tons of seawater at high tide delivers predictable, high-volume electricity as the impounded basin drains through sluice gates. However, constructing a solid barrier across a river mouth permanently alters upstream salinity, traps riverborne sediment, and floods intertidal mudflats vital to wading birds and shellfish. Migratory fish such as salmon and eels passing through large barrage turbines also face severe pressure drops and lethal blade strikes. By contrast, free-stream devices sit directly on the seabed in fast-flowing channels, turning slowly like submerged wind turbines while leaving the surrounding waterway wide open for marine wildlife, tidal sediment transport, and local fishing vessels.\n\nThis open-water architecture also simplifies financing, permitting, and routine mechanical maintenance for coastal utilities. Building a massive estuary barrage requires years of environmental litigation and billions in upfront capital before a single kilowatt reaches the shore grid, creating formidable financial risk. Conversely, a free-stream project can begin modestly with two or three test turbines connected to an existing coastal substation, allowing operators to verify real-world output before committing funds to additional units. When an individual rotor requires bearing inspection, seal replacement, or barnacle removal, technicians can uncouple the upper nacelle and hoist it aboard a compact workboat during brief slack-tide windows rather than draining a dam.\n\nSeveral remote island communities in northern Europe and eastern Canada are already pairing modest tidal stream arrays with shore-based battery banks to curb expensive diesel fuel shipments. While strong storm swells and corrosive saltwater still demand rugged marine alloys and careful site selection, incremental deployment lowers engineering risk and lets coastal planners expand clean generation steadily in step with local electricity demand.',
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
        'Sixteenth-century European print shops did not merely reproduce manuscripts; economic pressures forced compositors to regularize spelling across regional dialects. Because a single print run needed buyers across multiple provinces, printers favored widely intelligible orthographies that gradually crystallized into national written standards.\n\nIn the late medieval manuscript tradition, professional scribes routinely adapted the spelling of a chronicle, legal treatise, or sermon to match the local pronunciation of their patron\'s monastery or municipality. Because each parchment codex was commissioned for a known reader or local chapter, regional variation rarely hindered comprehension or commercial viability. Mechanical movable type overturned that localized copying economy almost overnight. Casting durable metal type, purchasing large batches of rag paper, and paying skilled pressmen demanded substantial upfront capital that workshops could recover only through commercial editions numbering several hundred or even a thousand identical copies. A publishing house in Lyon, Wittenberg, or Antwerp could no longer remain solvent by serving a single provincial town; unsold bales of books sitting in damp warehouses meant rapid financial ruin. Consequently, master printers instructed their compositors to prune starkly idiosyncratic local spellings in favor of neutral written forms readily understood along major river corridors, university towns, and international book fairs.\n\nDaily workshop routines reinforced this linguistic convergence in tangible, material ways. Compositors working at high speed under candlelit deadlines found it far more efficient to memorize one consistent set of spellings than to reset shifting phonetic variants mid-page, and standardized orthography reduced the likelihood of exhausting specific letter compartments inside wooden type cases. Whenever an unfamiliar regional spelling forced a typesetter to justify lines unevenly or substitute improvised abbreviations, press output slowed and profit margins shrank. Early proofreaders and correctors—often university-trained humanists hired directly by major presses—compiled informal house style sheets to keep multi-volume religious tracts, translations, and civic statutes internally uniform across dozens of printed signatures. Over subsequent decades, dictionaries and vernacular grammars printed in leading publishing hubs largely codified the very compromises that print-shop economics had forged, lending commercial house conventions the enduring prestige of scholarly authority.\n\nThe broader cultural repercussions of this mechanical standardization extended well beyond tidy page margins and consistent typography. As affordable pamphlets, vernacular Bibles, and royal proclamations circulated across widening territories, readers from distant provinces grew accustomed to encountering a shared written idiom even while their everyday spoken dialects remained mutually distinct. Historians of modern nationalism emphasize that this print-mediated uniformity fostered imagined linguistic communities across vast regions long before centralized state schools enforced official national curricula. At the same time, peripheral regional varieties that lacked major commercial printing centers gradually lost literary prestige, surviving chiefly in oral storytelling, private correspondence, or localized ballad sheets. By contrast, merchants, clerics, and municipal clerks trained in standard print orthography gained faster entry into emerging administrative networks across early modern states. Far from originating purely as an abstract philological project directed by royal academies, the stabilization of European written vernaculars emerged largely from the pragmatic financial calculus of early modern bookmakers seeking broader, cross-regional markets.',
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
        'Every second Saturday, a community hall in Bristol fills with volunteers armed with soldering irons, sewing machines, and patience. Visitors bring cracked toasters and frayed coats not merely to save money, but to learn how everyday objects are assembled—turning passive consumers into confident troubleshooters.\n\nAt a long trestle table near the entrance, retired electrician Malcolm Patel walks a university student through the wiring of a silent electric kettle. Rather than taking the broken appliance away behind a workshop curtain, he hands over a small screwdriver and points out the scorched thermal fuse inside the base. Within twenty minutes, the two have tested the circuit carefully with a multimeter and identified a replacement component that costs less than a single bus ticket. Across the aisle, a textile specialist demonstrates how a reinforced internal patch can extend the life of worn denim knees without making the fabric stiff or uncomfortable.\n\nScenes like this reflect a quiet shift in how residents view household goods. Over the past two decades, glued plastic casings and proprietary screws have convinced many buyers that broken electronics belong straight in landfill. Repair cafés challenge that wasteful assumption by pairing hands-on troubleshooting with informal mentorship. Even when a complex device proves impossible to salvage safely, owners leave knowing why it failed, which moving parts wear out earliest, and what practical design features to check before purchasing a replacement.\n\nOrganizers emphasize that the welcoming social atmosphere matters just as much as the technical fix. Pots of hot tea and homemade cake circulate freely while neighbors trade practical tips on bicycle brakes, loose wooden chairs, and stubborn winter coat zippers. Local councils have also started taking notice, offering rent-free community rooms and modest tool grants after realizing that each repaired vacuum cleaner or bedside lamp keeps kilograms of mixed waste out of municipal sorting plants. What began as a handful of modest weekend gatherings has matured into a practical civic habit that saves scarce resources while rebuilding neighborhood confidence.',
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
        'Curators increasingly recognize that wall plaques overloaded with dates can induce "museum fatigue" within twenty minutes. By pairing sparse, evocative prompts with optional audio layers, galleries invite unhurried observation rather than a brisk checklist march from room to room.\n\nHistorically, major exhibitions treated wall text as an abridged academic textbook, crowding three-hundred-word biographies beside dimly lit canvases and glass display vitrines. Visitors dutifully pivoted from painting to label, reading dense paragraphs about patronage disputes, workshop apprenticeships, and dynastic marriages before glancing briefly at the brushwork and moving on to the next frame. Eye-tracking trials conducted across several European institutions revealed an unintended consequence of this textual density: once cognitive effort spiked, dwell times on individual artworks dropped sharply. Rather than lingering over composition, light, or surface texture, patrons began bypassing entire alcoves simply to preserve mental stamina. Exhaustive prose, though intended to democratize scholarship, frequently erected an invisible barrier between the viewer and the object.\n\nIn response, a growing cohort of exhibition designers now treats visitor attention as a finite architectural resource shaped by lighting, spatial pacing, and typography. Subtle lighting gradients, acoustic baffling panels, and deliberate seating clusters slow physical momentum before a visitor reads a single word. Wall labels are edited down to a single focal question or a concrete sensory clue—asking, for example, why a seventeenth-century cartographer left an entire coastline blank or how a ceremonial bronze vessel was cast in a single pour—so that curiosity originates in the artifact itself. Those seeking archival provenance, political context, or technical conservation histories can tap an optional audio track on a handheld guide or personal smartphone, selecting scholarly depth only when a particular work genuinely captures their interest and warrants deeper investigation. Even the acoustic design of spoken commentary is calibrated carefully: concise ninety-second tracks leave deliberate pauses so listeners can examine details in real time without feeling hurried toward the doorway.\n\nThis editorial restraint also transforms how curators sequence thematic galleries across an entire building. Instead of maintaining a uniform pitch of visual and informational intensity from entrance to exit, planners alternate dense salon hangs with spare "decompression" chambers containing just one or two works and a comfortable wooden bench. Early post-occupancy evaluations suggest that visitors exiting these paced itineraries recall specific visual details days later with far greater accuracy than control groups exposed to traditional didactic corridors. Crucially, the approach does not dilute intellectual rigor; it redistributes interpretive weight from walls to ears and eyes, allowing direct contemplation to precede historical commentary. Critics occasionally worry that leaner wall text risks leaving first-time museumgoers unmoored, particularly when encountering unfamiliar religious iconography or non-Western artistic conventions. Yet pilot programs demonstrate that well-crafted opening questions paired with accessible spoken commentary bridge that interpretive gap far more gracefully than crowded wall essays ever did. When captions stop competing with the objects they describe, museums recover their rarest civic asset: a calm environment where sustained looking feels natural, absorbing, and restorative rather than exhausting.',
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
        'Above a busy supermarket in Manchester, volunteers tend forty dwarf apple and pear trees in raised timber beds. Apart from supplying fresh fruit to neighborhood kitchens, the rooftop cools the building’s upper floor by up to four degrees on July afternoons.\n\nCreating a productive orchard three stories above street level required careful structural engineering long before the first sapling arrived on site. Structural surveyors mapped the load-bearing columns carefully so each deep planter sits directly above reinforced concrete beams. Instead of heavy garden topsoil, construction crews filled the timber beds with a lightweight blend of crushed brick, expanded volcanic clay, and rich organic compost. Drip irrigation lines connected to rooftop rainwater storage tanks keep soil moisture steady during dry spells while preventing excess storm runoff from overloading the city drains below.\n\nEvery Tuesday and Saturday morning, a rotating team of local residents climbs the service stairs to prune young shoots, inspect leaves for aphids, and drape fine protective netting over ripening branches to deter urban pigeons. Many volunteers arrive with no prior gardening background and pick up basic orchard skills alongside retired allotment holders from nearby streets. During the autumn harvest, heavy crates of crisp apples and juicy pears travel straight down in the freight lift and are delivered promptly to neighborhood kitchens that prepare free hot meals for elderly residents and young families.\n\nThe rooftop project has also converted a bare tar-and-gravel expanse into a welcome refuge for urban wildlife. Solitary mason bees and hoverflies now visit the spring blossoms regularly, attracted by clover, thyme, and flowering borage planted around the base of each fruit tree. Meanwhile, store managers report noticeably lower summer air-conditioning demand on the top floor, where staff offices and stockrooms once became stifling by midday. For a modest upfront investment, an overlooked concrete roof now delivers reliable shade, nutritious local produce, and regular community connection.',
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
        'Open-plan offices were championed on the premise that serendipitous encounters spark innovation. Yet acoustic surveys reveal that unpredictable background chatter impairs working memory far more severely than steady ambient hum, prompting firms to reintroduce quiet library zones alongside collaborative hubs.\n\nThe cognitive cost of intermittent speech stems from how the human auditory cortex evolved to prioritize meaningful language over mechanical background sound. Unlike the continuous, predictable drone of a ventilation fan or distant street traffic, which the brain filters out effortlessly within minutes, fragmented half-conversations at neighboring desks automatically trigger semantic decoding. Neuropsychologists refer to this disruption as the irrelevant-speech effect: even when employees consciously try to ignore a colleague\'s telephone call across the aisle, their phonological loop involuntarily tracks words, syntax, and emotional inflection. That involuntary background processing competes directly with the finite mental workspace required for reading dense legal briefs, debugging complex software, or constructing multi-year financial models. Furthermore, because conversational volume rises and falls erratically, the nervous system never fully habituates, forcing workers to expend extra effort merely to maintain concentration across an ordinary morning.\n\nFor decades, corporate facility planners underestimated this hidden productivity toll because open layouts delivered undeniable real-estate efficiencies. Removing interior partitions allowed organizations to fit far more desks per square meter while projecting an appealing aesthetic of egalitarian transparency across departments. However, longitudinal workplace audits tell a more complicated story. When staff must continuously deploy executive control to tune out nearby laughter, keyboard clatter, or overlapping video meetings, mental fatigue accumulates early in the afternoon and error rates creep upward. Many employees respond defensively by wearing noise-canceling headphones for hours at a stretch, inadvertently broadcasting social unavailability and erasing the very spontaneous exchanges that open floor plans were originally engineered to cultivate.\n\nForward-thinking organizations are therefore moving beyond the rigid binary between isolated cubicles and clamorous halls. Activity-based workplace design partitions large floorplates into distinct acoustic microclimates tailored to shifting daily tasks: lively project tables clustered near kitchens, sound-insulated booths for brief external calls, and strictly silent reading rooms where device notifications are muted and spoken conversations are prohibited. Crucially, the long-term success of these differentiated zones depends less on expensive glass partitions than on explicit social norms—shared workplace etiquette that makes stepping into a quiet room feel completely routine rather than antisocial. Managers model that culture directly by holding sensitive discussions behind closed doors and reserving open tables for genuinely collaborative work, rather than forcing analysts to defend their quiet focus. Early case studies from architectural, engineering, and legal practices indicate that balanced acoustic zoning yields measurable operational returns across teams. Sick-leave claims linked to sensory exhaustion decline steadily, complex analytical tasks finish with fewer costly revisions, and collaborative workshops become noticeably more focused once ambient noise no longer bleeds indiscriminately across the entire floor. Silence, once dismissed by commercial planners as wasted square footage, is increasingly recognized as indispensable infrastructure for complex thought and sustained professional judgment in modern knowledge work.',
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
        'Using the Miyawaki method, city planners plant dense clusters of native saplings in plots no larger than a tennis court. Because young trees compete for sunlight from day one, micro-forests grow up to ten times faster than conventional parks and shelter dozens of pollinator species within three years.\n\nDeveloped in the 1970s by Japanese botanist Akira Miyawaki, the planting approach turns traditional urban landscaping upside down. Instead of spacing identical ornamental trees several yards apart across mown lawns, community volunteers first loosen compacted urban soil and enrich it generously with organic compost and woodchip mulch. They then plant three to four native seedlings per square meter. Crucially, every small plot combines thirty or more regional plant varieties—from tall canopy oaks and silver birches to mid-level hazels and shade-tolerant woodland shrubs—so the miniature woodland mirrors the layered architecture of a mature natural forest.\n\nThat crowded start drives rapid vertical growth as young trunks stretch upward toward the light, while underground roots interlock beneath the surface to share scarce moisture and beneficial fungi. Within two summers, overlapping leafy branches cast deep shade across the forest floor, naturally suppressing invasive weeds and keeping soil temperatures noticeably cooler during severe summer heat waves. Because every selected species is already adapted to local rainfall patterns and seasonal frosts, the young woodland needs very little watering or pruning after its second year, freeing municipal crews from expensive ongoing maintenance.\n\nDense neighborhoods that once had room only for paved parking corners or narrow highway verges now gain resilient pocket ecosystems that absorb heavy storm runoff and soften relentless traffic noise. Local primary schools frequently adopt nearby plots as outdoor science classrooms, helping students track how quickly ground beetles, songbirds, and solitary bees return to formerly barren concrete sites. In crowded cities where purchasing large new parkland is financially out of reach, these compact woodlands prove that ecological recovery can thrive in almost any spare corner.',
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
        'Degraded coral reefs often fall silent, depriving drifting fish larvae of the snapping-shrimp and fish calls that guide them home. In Australian trials, underwater loudspeakers broadcasting healthy reef soundscapes doubled juvenile fish settlement compared with silent control sites.\n\nMarine biologists spent years puzzling over why bleached reefs struggled to recover even long after ocean temperatures cooled back to normal. Healthy coral reefs are surprisingly noisy environments, alive with the sharp crackle of snapping shrimp and the low grunts and chirps of resident reef fish. That vibrant biological chorus travels for kilometers beneath the waves, acting as an unmistakable acoustic beacon for tiny fish larvae hatching in the open sea. Because young fish urgently need sheltered coral crevices to hide from larger predators, losing a reef\'s natural soundtrack creates a damaging cycle: passing larvae fail to detect the degraded habitat and simply swim onward into empty water.\n\nTo test whether restoring sound could jump-start ecological recovery, researchers anchored solar-powered buoys fitted with weatherproof underwater speakers next to patches of dead coral along the northern Great Barrier Reef. For six consecutive weeks, continuous audio recordings captured from thriving reefs played across selected test sites, while identical dummy speakers sat completely silent on nearby control patches. Weekly diver surveys revealed a striking contrast between the two groups: twice as many juvenile damselfish and cardinalfish settled around the noisy sites, and overall fish species diversity increased by fifty percent.\n\nScientists emphasize that acoustic enrichment cannot replace urgent global action against ocean warming, coastal agricultural runoff, or destructive overfishing. Underwater speakers do not regrow calcium coral skeletons on their own, and young fish still depend on clean seawater and intact hiding places to survive safely into adulthood. Even so, attracting grazing herbivore fish back to damaged reefs helps clear fast-growing seaweed that would otherwise smother newly settled coral larvae. Combined with targeted coral gardening and marine protected areas, underwater sound playback buys fragile marine ecosystems valuable time to heal.',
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
        'Turn-by-turn satellite navigation frees drivers from memorizing landmarks, yet neuroimaging studies show reduced hippocampal activation compared with map-assisted wayfinding. Researchers caution that habitual cognitive offloading may erode spatial mental-mapping skills needed when digital signals fail.\n\nFor most of human history, navigating unfamiliar territory demanded continuous active synthesis: travelers linked visual beacons, estimated distances, and updated an internal directional compass as roads curved across changing terrain. Functional MRI experiments tracking volunteers through complex virtual cities confirm that this active orientation strongly engages the hippocampus and entorhinal cortex, neural structures responsible for constructing flexible allocentric maps. Unlike egocentric directions—which simply dictate a left turn at the next traffic light—allocentric models represent how streets, plazas, bridges, and rivers relate to one another independently of the viewer\'s immediate vantage point. By contrast, obeying step-by-step voice prompts delegates spatial synthesis entirely to an external algorithm, reducing travel to a passive sequence of isolated stimulus-response maneuvers. Because drivers merely react to immediate auditory cues rather than anticipating upcoming junctions, their brains rarely bind individual streets into a unified mental atlas.\n\nCognitive scientists categorize this reliance as cognitive offloading, an everyday strategy people also adopt with calculators, digital calendars, and search engines to conserve scarce working memory. In predictable circumstances, offloading offers tangible operational advantages by freeing mental bandwidth to monitor sudden braking traffic or spot cyclists at busy intersections. Yet spatial cognition responds very differently from routine arithmetic shortcuts: longitudinal observations of London taxi trainees and experienced backcountry hikers indicate that hippocampal gray-matter volume adapts dynamically in response to sustained navigational challenge. Just as unused muscles lose strength over months of inactivity, spatial networks weaken when navigation demands zero strategic planning. When daily commuters cease constructing internal representations of neighborhoods, they gradually lose what researchers term "survey knowledge"—the holistic spatial grasp that enables a driver to improvise a coherent detour whenever unexpected roadworks or collisions block an arterial street.\n\nThe practical vulnerabilities of this dependence surface sharply whenever automated guidance falters or encounters incomplete cartographic data. Search-and-rescue teams across mountainous regions report recurring incidents in which motorists blindly follow mapping applications onto unplowed forestry tracks or steep agricultural lanes after losing cellular reception, unable to read obvious environmental cues such as valley drainage or slope direction. Even inside dense metropolitan centers, habitual fixation on a narrow dashboard screen constricts peripheral awareness. Regular commuters often prove surprisingly unable to sketch basic street intersections, name adjacent neighborhoods, or estimate relative distances along corridors they have driven for years. Encouragingly, spatial flexibility remains trainable well into adulthood if travelers reintroduce modest deliberate effort into routine journeys. Wayfinding specialists suggest periodically muting turn-by-turn audio on familiar trips, studying a broad overview map prior to departure to grasp the wider street network, and consciously anchoring turns to enduring architectural or natural landmarks. Practicing mental route reconstruction before checking a screen also reinforces spatial recall over time. Digital navigation serves travelers best not when it supplants internal orientation altogether, but when it operates as an occasional safeguard alongside active human judgment and environmental awareness.',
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
        'Changing bin colors alone rarely transforms household sorting habits when contamination rules remain ambiguous. Municipalities that paired clear visual icons on bin lids with concise, neighborhood-level feedback reports saw contamination rates fall by nearly a third within two quarters.\n\nFor decades, local urban waste campaigns operated on the flawed assumption that low household recycling purity stemmed chiefly from public apathy, prompting costly outdoor billboard and evening television drives urging residents to protect the planet. Behavioral field audits across several European municipalities exposed a far more mundane obstacle: conscientious householders stood before rows of freshly painted bins and simply guessed wrong. Borderline items—greasy pizza boxes, plastic-lined paper coffee cups, soft film wrappers, or tinted glass jars—triggered immediate hesitation at the kitchen door. Confronted with dense fine print buried on municipal websites and disposal rules that varied abruptly across neighboring districts, citizens defaulted to "wish-cycling," tossing questionable packaging into recycling bins in the optimistic hope that automated sorting plants would rescue usable materials downstream.\n\nTo eliminate uncertainty at the exact moment of decision, behavioral design teams shifted focus from abstract environmental slogans to practical choice architecture. Instead of printing tiny bulleted lists inside annual paper brochures that few households kept, cities embossed bold, high-contrast silhouettes directly onto bin lids, illustrating both approved items and the three most frequent local contaminants. Placing clear visual guidance directly at eye level meant residents no longer had to recall obscure polymer codes while holding messy kitchen scraps. Simultaneously, collection crews logged route-level error rates during routine pickups and mailed concise quarterly scorecards comparing each residential street against nearby blocks. Rather than scolding individual households with punitive fines or accusatory notices, the reports framed sorting accuracy as a transparent civic benchmark that neighbors could improve collaboratively.\n\nControlled field trials confirmed that combining immediate point-of-disposal clarity with localized social feedback substantially outperformed either intervention used in isolation. Bold lid icons removed split-second guesswork in dim apartment hallways and backyard alleys, while neighborhood comparisons tapped into descriptive social norms—residents adjusted their sorting habits quickly once they observed adjacent streets achieving noticeably cleaner loads. Within two quarters, regional material recovery facilities reported fewer jammed optical sorting sensors, lower municipal landfill disposal surcharges, and significantly higher resale prices for clean baled paper, cardboard, and aluminum cans. Even households that had previously ignored environmental mailings responded once feedback arrived in plain language tied to their immediate block. Crucially, the scorecards avoided shaming individual addresses, emphasizing collective neighborhood momentum and practical next steps instead. Policy researchers caution, however, that behavioral nudges remain durable only when municipal infrastructure honors its half of the civic bargain. If residents witness collection trucks emptying carefully separated bins into a single compactor, or discover that accepted plastics change unpredictably with every municipal budget cycle, public trust evaporates rapidly. Clear visual icons and timely neighborhood feedback succeed precisely because they respect residents\' limited daily time while linking small household choices to visible, trustworthy operational outcomes across the wider community.',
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

