/**
 * @file src/data/exams/examEnrichment.ts
 * @description Enriquecimento automático de questões, passagens e tarefas de Speaking/Writing nos simulados, com bancos exclusivos por exame/simulado, distribuição balanceada de alternativas e imersão B2/C1 no idioma-alvo.
 * @exports enrichMockExams
 */
import type {
  ExamQuestion,
  ExamSpeakingTask,
  MockExam,
} from '../../types/exams';
import type { LanguageCode } from '../../types/learning';

interface McqSeed {
  prompt: string;
  answer: string;
  distractors: [string, string, string];
  explanation: string;
}

interface SimEnrichmentSeed {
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

type ExamSeedMap = Record<string, [SimEnrichmentSeed, SimEnrichmentSeed, SimEnrichmentSeed, SimEnrichmentSeed]>;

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
        'Salt marshes along temperate coastlines absorb up to four times more carbon per hectare than terrestrial forests while buffering storm surges. Recent municipal trials in East Anglia replaced concrete sea walls with stepped tidal terraces, cutting maintenance costs by thirty percent over five years.',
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
        'Predictive triage models trained on historical hospital admissions frequently encode socioeconomic disparities as clinical risk. Unless audit protocols disaggregate false-negative rates across demographic strata, automated scheduling can inadvertently deprioritize underserved patients whose prior utilization was constrained by access barriers rather than lower morbidity.',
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
        'Light-pollution ordinances in rural Scotland have enabled several former mining towns to earn Dark Sky Reserve status. By shielding streetlamps downward and shifting to warm-amber LEDs, local councils cut electricity consumption while attracting off-season astrotourism that sustains family-run guesthouses through winter.',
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
        'Sociolinguistic surveys in rapidly urbanizing corridors indicate that dialect leveling rarely produces total homogenization. Instead, second-generation speakers frequently retain subtle prosodic markers from heritage varieties as covert-prestige signals, even while adopting standard vowel inventories in formal occupational domains.',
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
        'Underground fungal hyphae link the roots of neighboring spruce and birch trees, exchanging phosphorus and carbon compounds across species boundaries. Field tracing using stable carbon isotopes demonstrated that shaded saplings receive measurable carbohydrate subsidies from sunlit canopy trees during late summer.',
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
        'X-ray fluorescence analysis of obsidian blades excavated at high-altitude ceremonial centers reveals unexpected procurement patterns. Rather than relying solely on the nearest volcanic quarry, artisans maintained long-distance exchange corridors spanning over four hundred kilometers, suggesting that ritual prestige outweighed transport efficiency.',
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
        'Unlike conventional tidal barrages that impound entire estuaries behind concrete dams, free-stream underwater turbines capture kinetic energy from natural currents without blocking fish migration. Although individual turbines generate less peak wattage, modular arrays can be serviced by small vessels and scaled incrementally.',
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
        'Sixteenth-century European print shops did not merely reproduce manuscripts; economic pressures forced compositors to regularize spelling across regional dialects. Because a single print run needed buyers across multiple provinces, printers favored widely intelligible orthographies that gradually crystallized into national written standards.',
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
        'Every second Saturday, a community hall in Bristol fills with volunteers armed with soldering irons, sewing machines, and patience. Visitors bring cracked toasters and frayed coats not merely to save money, but to learn how everyday objects are assembled—turning passive consumers into confident troubleshooters.',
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
        'Curators increasingly recognize that wall plaques overloaded with dates can induce "museum fatigue" within twenty minutes. By pairing sparse, evocative prompts with optional audio layers, galleries invite unhurried observation rather than a brisk checklist march from room to room.',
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
        'Above a busy supermarket in Manchester, volunteers tend forty dwarf apple and pear trees in raised timber beds. Apart from supplying fresh fruit to neighborhood kitchens, the rooftop cools the building’s upper floor by up to four degrees on July afternoons.',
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
        'Open-plan offices were championed on the premise that serendipitous encounters spark innovation. Yet acoustic surveys reveal that unpredictable background chatter impairs working memory far more severely than steady ambient hum, prompting firms to reintroduce quiet library zones alongside collaborative hubs.',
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
        'Using the Miyawaki method, city planners plant dense clusters of native saplings in plots no larger than a tennis court. Because young trees compete for sunlight from day one, micro-forests grow up to ten times faster than conventional parks and shelter dozens of pollinator species within three years.',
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
        'Degraded coral reefs often fall silent, depriving drifting fish larvae of the snapping-shrimp and fish calls that guide them home. In Australian trials, underwater loudspeakers broadcasting healthy reef soundscapes doubled juvenile fish settlement compared with silent control sites.',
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
        'Turn-by-turn satellite navigation frees drivers from memorizing landmarks, yet neuroimaging studies show reduced hippocampal activation compared with map-assisted wayfinding. Researchers caution that habitual cognitive offloading may erode spatial mental-mapping skills needed when digital signals fail.',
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
        'Changing bin colors alone rarely transforms household sorting habits when contamination rules remain ambiguous. Municipalities that paired clear visual icons on bin lids with concise, neighborhood-level feedback reports saw contamination rates fall by nearly a third within two quarters.',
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

const ROMANCE_SEEDS: ExamSeedMap = {
  dele: [
    // DELE Sim 1 (B2)
    {
      readingTitle: 'DELE B2 — Bibliotecas Rurales Móviles en Castilla',
      readingText:
        'Desde hace dos décadas, los bibliobuses provinciales recorren aldeas de menos de trescientos habitantes llevando novelas, prensa diaria y tabletas con audiolibros. Para muchas personas mayores que viven solas, la visita quincenal del bibliotecario constituye tanto un acceso cultural como un punto de encuentro vecinal.',
      r1: {
        prompt: '¿Qué función social cumplen los bibliobuses además de prestar libros?',
        answer: 'Sirven como punto de encuentro vecinal para personas mayores',
        distractors: [
          'Venden equipamiento informático a los ayuntamientos',
          'Sustituyen las consultas médicas en los pueblos',
          'Organizan exámenes oficiales de conducción',
        ],
        explanation: 'El texto destaca que la visita quincenal actúa como punto de encuentro vecinal.',
      },
      r2: {
        prompt: '¿Con qué frecuencia visitan las aldeas estos vehículos?',
        answer: 'Cada quince días',
        distractors: ['Todos los días laborables', 'Una vez al año', 'Solo durante el verano'],
        explanation: 'Se menciona explícitamente «la visita quincenal».',
      },
      audioText:
        'Aviso del Museo del Prado: Debido a la restauración de la sala 12, las obras de Goya de gran formato se exhibirán temporalmente en el edificio Jerónimos hasta el treinta de noviembre. Las visitas guiadas de las cinco de la tarde mantienen su punto de encuentro en la taquilla norte.',
      l1: {
        prompt: '¿Dónde se exponen temporalmente las obras de Goya de gran formato?',
        answer: 'En el edificio Jerónimos',
        distractors: ['En la sala 12', 'En la taquilla norte', 'En el jardín botánico'],
        explanation: 'Se trasladaron temporalmente al edificio Jerónimos durante la restauración.',
      },
      l2: {
        prompt: '¿Qué ocurre con las visitas guiadas de las cinco de la tarde?',
        answer: 'Conservan su punto de encuentro en la taquilla norte',
        distractors: [
          'Quedan suspendidas hasta diciembre',
          'Se adelantan a las tres de la tarde',
          'Exigen reserva previa por correo postal',
        ],
        explanation: 'Las visitas mantienen su punto de encuentro en la taquilla norte.',
      },
      u1: {
        prompt: 'Elige el tiempo verbal correcto: "No creo que el informe _____ listo antes del viernes."',
        answer: 'esté',
        distractors: ['está', 'estará', 'estuvo'],
        explanation: 'Los verbos de opinión negados ("no creo que") rigen presente de subjuntivo.',
      },
      u2: {
        prompt: 'Selecciona el conector adecuado: "La inversión fue modesta; _____, el impacto en el empleo juvenil resultó notable."',
        answer: 'sin embargo',
        distractors: ['por consiguiente', 'es decir', 'en primer lugar'],
        explanation: '"Sin embargo" introduce un contraste entre inversión modesta e impacto notable.',
      },
    },
    // DELE Sim 2 (C1)
    {
      readingTitle: 'DELE C1 — La Toponimia como Archivo Histórico',
      readingText:
        'Lejos de ser etiquetas arbitrarias, los nombres de parajes y ríos conservan estratos lingüísticos de poblaciones que desaparecieron sin dejar crónicas escritas. El análisis etimológico comparado permite rastrear antiguas rutas de trashumancia y fronteras agrarias que ningún documento medieval llegó a cartografiar.',
      r1: {
        prompt: '¿Qué valor histórico atribuye el autor a los nombres de ríos y parajes?',
        answer: 'Preservan huellas de lenguas y rutas sin registro escrito',
        distractors: [
          'Fueron inventados en el siglo XIX por cartógrafos reales',
          'Impiden estudiar la evolución agraria de una región',
          'Solo reflejan cambios climáticos recientes',
        ],
        explanation: 'La toponimia conserva estratos lingüísticos y antiguas rutas no documentadas.',
      },
      r2: {
        prompt: '¿Qué disciplina facilita reconstruir antiguas fronteras agrarias según el texto?',
        answer: 'El análisis etimológico comparado',
        distractors: [
          'La fotografía aérea nocturna',
          'La demografía censal moderna',
          'La restauración de pergaminos romanos',
        ],
        explanation: 'El análisis etimológico comparado permite rastrear rutas y fronteras agrarias.',
      },
      audioText:
        'Tertulia Cultural — Dra. Serrano: Al digitalizar archivos sonoros de los años sesenta, descubrimos que el deterioro químico de las cintas magnéticas exige hornearlas a baja temperatura durante ocho horas antes de reproducirlas, o de lo contrario la emulsión se desprende del soporte.',
      l1: {
        prompt: '¿Por qué es necesario hornear a baja temperatura las cintas antiguas?',
        answer: 'Para evitar que la emulsión se desprenda al reproducirlas',
        distractors: [
          'Para eliminar el ruido de fondo de los micrófonos',
          'Para acelerar la velocidad de reproducción digital',
          'Para borrar etiquetas adhesivas del carrete',
        ],
        explanation: 'Sin ese tratamiento térmico previo, la emulsión se desprende del soporte.',
      },
      l2: {
        prompt: '¿Cuánto dura el proceso térmico previo a la reproducción?',
        answer: 'Ocho horas',
        distractors: ['Dos horas', 'Veinticuatro horas', 'Treinta minutos'],
        explanation: 'La Dra. Serrano indica que se hornean durante ocho horas.',
      },
      u1: {
        prompt: 'Completa con la forma culta C1: "_____ hubiese previsto la demora, habría enviado las actas por mensajería urgente."',
        answer: 'De haber sabido que',
        distractors: ['Si habría sabido que', 'Aunque sabiendo que', 'Para haber sabido que'],
        explanation: 'La estructura condicional "de + infinitivo compuesto" equivale a "si hubiera...".',
      },
      u2: {
        prompt: 'Elige la locución prepositiva que indica finalidad: "Se convocó una comisión _____ evaluar la transparencia fiscal."',
        answer: 'con miras a',
        distractors: ['a raíz de', 'en aras de menos', 'so pretexto de'],
        explanation: '"Con miras a" expresa propósito u objetivo formal en registro C1.',
      },
    },
    // DELE Sim 3 (B2)
    {
      readingTitle: 'DELE B2 — Cooperativas Energéticas Vecinales',
      readingText:
        'En varios barrios de Valencia, comunidades de propietarios han instalado placas fotovoltaicas compartidas en azoteas comunes. El excedente eléctrico diurno se compensa en la factura mensual de cada vivienda, lo que ha amortizado la inversión inicial en menos de seis años.',
      r1: {
        prompt: '¿Cómo se aprovecha la electricidad sobrante generada durante el día?',
        answer: 'Se descuenta en la factura mensual de cada vecino',
        distractors: [
          'Se almacena en baterías de uso exclusivo comercial',
          'Se vende a industrias fuera de la provincia',
          'Se destina únicamente a iluminar parques públicos',
        ],
        explanation: 'El excedente diurno se compensa en la factura mensual de cada vivienda.',
      },
      r2: {
        prompt: '¿En cuánto tiempo se ha recuperado la inversión inicial?',
        answer: 'En menos de seis años',
        distractors: ['En exactamente doce años', 'En seis meses', 'Todavía no se ha calculado'],
        explanation: 'La inversión inicial se ha amortizado en menos de seis años.',
      },
      audioText:
        'Información de Cercanías: Por mantenimiento en la catenaria entre Atocha y Chamartín, los trenes de la línea C-4 circularán cada quince minutos este domingo. Recomendamos a los viajeros con equipaje usar los ascensores del vestíbulo sur.',
      l1: {
        prompt: '¿Cuál es el motivo de la frecuencia reducida en la línea C-4?',
        answer: 'Trabajos de mantenimiento en la catenaria',
        distractors: [
          'Una huelga de maquinistas',
          'La inauguración de una nueva estación',
          'Condiciones meteorológicas adversas',
        ],
        explanation: 'Se debe al mantenimiento en la catenaria entre Atocha y Chamartín.',
      },
      l2: {
        prompt: '¿Qué se recomienda a quienes llevan equipaje?',
        answer: 'Utilizar los ascensores del vestíbulo sur',
        distractors: [
          'Facturar las maletas en la taquilla central',
          'Esperar al último tren de la noche',
          'Subir exclusivamente por el vagón delantero',
        ],
        explanation: 'Se recomienda usar los ascensores del vestíbulo sur.',
      },
      u1: {
        prompt: 'Completa con el pronombre relativo correcto: "La arquitecta _____ proyecto ganó el concurso vive en Bilbao."',
        answer: 'cuyo',
        distractors: ['que su', 'quien', 'el cual'],
        explanation: '"Cuyo" concuerda en género y número con el sustantivo poseído ("proyecto").',
      },
      u2: {
        prompt: 'Selecciona la opción correcta con perífrasis: "Llevamos tres horas _____ los datos del trimestre."',
        answer: 'revisando',
        distractors: ['revisar', 'a revisar', 'revisado'],
        explanation: '"Llevar + tiempo + gerundio" expresa duración de una acción en curso.',
      },
    },
    // DELE Sim 4 (C1)
    {
      readingTitle: 'DELE C1 — El Ensayo Breve en la Era Digital',
      readingText:
        'Contra quienes auguraban la extinción de la lectura pausada, las revistas culturales digitales han revitalizado el ensayo de largo aliento. Lejos de competir con la inmediatez del titular, estos textos apuestan por una prosa reflexiva que exige contexto histórico y matices argumentativos.',
      r1: {
        prompt: '¿Qué fenómeno contradice las predicciones sobre el fin de la lectura pausada?',
        answer: 'El auge del ensayo extenso en revistas culturales digitales',
        distractors: [
          'La prohibición de titulares breves en redes sociales',
          'El cierre masivo de editoriales universitarias',
          'La sustitución de ensayos por resúmenes automáticos',
        ],
        explanation: 'Las revistas culturales digitales han revitalizado el ensayo de largo aliento.',
      },
      r2: {
        prompt: '¿En qué se apoya este formato para diferenciarse del periodismo inmediato?',
        answer: 'En una prosa reflexiva con contexto histórico y matices',
        distractors: [
          'En gráficos animados sin texto',
          'En comentarios anónimos en tiempo real',
          'En listas de datos sin interpretación',
        ],
        explanation: 'Apuesta por prosa reflexiva, contexto histórico y matices argumentativos.',
      },
      audioText:
        'Conferencia de Urbanismo — Arq. Mendoza: Cuando peatonalizamos una calle comercial, el temor inicial de los tenderos suele ser la caída de ventas. Sin embargo, nuestras mediciones en cuatro ciudades muestran un aumento del dieciocho por ciento en el gasto local tras el primer año.',
      l1: {
        prompt: '¿Qué temen inicialmente los comerciantes ante una peatonalización?',
        answer: 'Que disminuyan sus ventas',
        distractors: [
          'Que aumente el ruido del tráfico nocturno',
          'Que se prohíban los escaparates iluminados',
          'Que suba el coste del transporte marítimo',
        ],
        explanation: 'El temor inicial de los tenderos suele ser la caída de ventas.',
      },
      l2: {
        prompt: '¿Qué mostraron las mediciones tras el primer año?',
        answer: 'Un incremento del 18 % en el gasto local',
        distractors: [
          'Un descenso del 10 % en los alquileres',
          'El cierre de la mitad de las cafeterías',
          'Un estancamiento total de las visitas',
        ],
        explanation: 'Se registró un aumento del dieciocho por ciento en el gasto local.',
      },
      u1: {
        prompt: 'Elige el verbo que completa la colocación formal C1: "El comité decidió _____ un dictamen vinculante sobre las emisiones."',
        answer: 'emitir',
        distractors: ['fabricar', 'ejercer', 'conducir'],
        explanation: 'La colocación jurídica/administrativa estándar es "emitir un dictamen".',
      },
      u2: {
        prompt: 'Selecciona la oración con uso preciso del subjuntivo en concesiva:',
        answer: 'Por mucho que insistan los inversores, no recortaremos la partida de investigación.',
        distractors: [
          'Por mucho que insisten los inversores, no recortaremos la partida de investigación.',
          'Por mucho que insistirán los inversores, no recortaremos la partida de investigación.',
          'Aunque insistan los inversores, pero no recortaremos la partida de investigación.',
        ],
        explanation: '"Por mucho que + subjuntivo" expresa concesión referida a un hecho eventual.',
      },
    },
  ],
  siele: [
    // SIELE Sim 1 (B1)
    {
      readingTitle: 'SIELE B1 — Mercados de Productores en Bogotá',
      readingText:
        'Cada domingo por la mañana, varios parques de Bogotá reciben a agricultores de municipios cercanos que venden frutas frescas, miel y café directamente sin intermediarios. Los compradores aprovechan para conversar sobre recetas tradicionales y apoyar la economía familiar del campo.',
      r1: {
        prompt: '¿Qué ventaja tiene comprar en estos mercados dominicales?',
        answer: 'Se adquieren productos frescos directamente del agricultor sin intermediarios',
        distractors: [
          'Los alimentos se entregan únicamente por correo aéreo',
          'Solo se venden artículos electrónicos importados',
          'Los parques permanecen cerrados al público general',
        ],
        explanation: 'Los agricultores venden directamente sin intermediarios.',
      },
      r2: {
        prompt: '¿Cuándo se celebran estos mercados?',
        answer: 'Los domingos por la mañana',
        distractors: ['Los lunes por la noche', 'Solo el último viernes del mes', 'Durante toda la semana'],
        explanation: 'El texto indica que se celebran cada domingo por la mañana.',
      },
      audioText:
        'Mensaje telefónico: Hola, te llamo de la clínica dental para confirmar tu cita de mañana martes a las diez y media. Si necesitas cambiar la hora, por favor avísanos antes de las cinco de la tarde de hoy.',
      l1: {
        prompt: '¿Para qué llama la clínica dental?',
        answer: 'Para confirmar una cita del martes por la mañana',
        distractors: [
          'Para cancelar todas las consultas de la semana',
          'Para pedir los resultados de un examen médico',
          'Para anunciar un cambio de dirección',
        ],
        explanation: 'Llama para confirmar la cita del martes a las 10:30.',
      },
      l2: {
        prompt: '¿Hasta qué hora se puede solicitar un cambio de horario?',
        answer: 'Hasta las cinco de la tarde de hoy',
        distractors: ['Hasta mañana al mediodía', 'Hasta las nueve de la noche', 'Solo diez minutos antes'],
        explanation: 'Debe avisar antes de las cinco de la tarde de hoy.',
      },
      u1: {
        prompt: 'Elige la opción correcta: "Ayer _____ con mi hermana por teléfono durante una hora."',
        answer: 'hablé',
        distractors: ['hablaba', 'hablo', 'he hablado mañana'],
        explanation: 'Una acción puntual concluida en un tiempo pasado cerrado ("ayer") usa pretérito indefinido.',
      },
      u2: {
        prompt: 'Completa con la preposición adecuada: "Voy _____ supermercado a comprar pan y leche."',
        answer: 'al',
        distractors: ['en el', 'por el', 'desde el'],
        explanation: 'El verbo de movimiento "ir" exige la preposición "a" (+ el = al).',
      },
    },
    // SIELE Sim 2 (B2)
    {
      readingTitle: 'SIELE B2 — Turismo Astronómico en el Desierto de Atacama',
      readingText:
        'Gracias a sus cielos despejados más de trescientas noches al año, el norte de Chile se ha convertido en referente mundial para la observación astronómica. Numerosas comunidades locales capacitan a guías certificados para ofrecer recorridos nocturnos que combinan ciencia moderna y cosmovisión andina.',
      r1: {
        prompt: '¿Qué factor natural favorece la observación astronómica en el norte de Chile?',
        answer: 'Más de trescientas noches despejadas al año',
        distractors: [
          'La presencia de bosques húmedos costeros',
          'Las lluvias intensas durante todo el verano',
          'La cercanía a grandes aeropuertos industriales',
        ],
        explanation: 'Tiene cielos despejados más de trescientas noches al año.',
      },
      r2: {
        prompt: '¿Qué enfoque integran los recorridos nocturnos locales?',
        answer: 'Ciencia moderna y cosmovisión andina',
        distractors: [
          'Gastronomía marina y navegación a vela',
          'Minería industrial y geología volcánica',
          'Arquitectura colonial y teatro clásico',
        ],
        explanation: 'Combinan ciencia moderna y cosmovisión andina.',
      },
      audioText:
        'Anuncio universitario: El plazo para solicitar las becas de intercambio en América Latina cierra el viernes veintidós. Recuerden adjuntar el certificado de notas y una carta de motivación de máximo una página en formato PDF.',
      l1: {
        prompt: '¿Qué documentos deben adjuntar los solicitantes?',
        answer: 'Certificado de notas y carta de motivación en PDF',
        distractors: [
          'Pasaporte original y contrato de alquiler',
          'Dos cartas bancarias y una fotografía impresa',
          'Solo el formulario de matrícula del primer año',
        ],
        explanation: 'Deben adjuntar el certificado de notas y una carta de motivación en PDF.',
      },
      l2: {
        prompt: '¿Cuál es la extensión máxima de la carta de motivación?',
        answer: 'Una página',
        distractors: ['Tres páginas', 'Cinco páginas', 'Media línea'],
        explanation: 'La carta debe tener un máximo de una página.',
      },
      u1: {
        prompt: 'Selecciona el modo correcto: "Buscamos un apartamento que _____ buena iluminación natural."',
        answer: 'tenga',
        distractors: ['tiene', 'tendrá', 'tuvo'],
        explanation: 'Las relativas con antecedente inespecífico ("un apartamento que...") llevan subjuntivo.',
      },
      u2: {
        prompt: 'Elige la opción correcta: "Te prestaré el diccionario _____ me lo devuelvas el jueves."',
        answer: 'siempre que',
        distractors: ['a pesar de que', 'por lo tanto', 'puesto que'],
        explanation: '"Siempre que" introduce una condición indispensable (+ subjuntivo).',
      },
    },
    // SIELE Sim 3 (B2)
    {
      readingTitle: 'SIELE B2 — Radios Comunitarias en Zonas Rurales',
      readingText:
        'En regiones montañosas donde la señal de internet móvil aún es intermitente, las emisoras comunitarias continúan siendo el canal más fiable para difundir alertas meteorológicas, precios agrícolas y campañas de vacunación. Los propios vecinos producen los programas en lenguas locales y español.',
      r1: {
        prompt: '¿Por qué siguen siendo esenciales las radios comunitarias en zonas montañosas?',
        answer: 'Porque la señal de internet móvil es intermitente y la radio llega de forma fiable',
        distractors: [
          'Porque transmiten exclusivamente música clásica internacional',
          'Porque sustituyen a las escuelas primarias rurales',
          'Porque requieren suscripciones mensuales de pago',
        ],
        explanation: 'Donde internet es intermitente, la radio difunde información esencial con fiabilidad.',
      },
      r2: {
        prompt: '¿Quiénes elaboran los contenidos de estas emisoras?',
        answer: 'Los propios vecinos en lenguas locales y español',
        distractors: [
          'Locutores contratados desde la capital',
          'Agencias publicitarias extranjeras',
          'Sistemas automáticos sin intervención humana',
        ],
        explanation: 'Los vecinos producen los programas en lenguas locales y español.',
      },
      audioText:
        'Radio Tráfico — Ciudad de México: Por obras de repavimentación en la avenida Insurgentes Sur, el carril exclusivo del Metrobús operará en doble sentido entre las estaciones Félix Cuevas y Parque Hundido hasta las diez de la noche.',
      l1: {
        prompt: '¿Qué medida se aplicará en el carril del Metrobús por las obras?',
        answer: 'Operará en doble sentido en un tramo específico',
        distractors: [
          'Cerrará completamente durante un mes',
          'Solo admitirá bicicletas y motocicletas',
          'Funcionará únicamente de madrugada',
        ],
        explanation: 'Operará en doble sentido entre Félix Cuevas y Parque Hundido.',
      },
      l2: {
        prompt: '¿Hasta qué hora durará esta modificación temporal?',
        answer: 'Hasta las diez de la noche',
        distractors: ['Hasta el mediodía', 'Hasta el próximo lunes', 'Hasta las seis de la mañana'],
        explanation: 'El aviso indica hasta las diez de la noche.',
      },
      u1: {
        prompt: 'Completa con "por" o "para": "Este informe debe entregarse _____ el miércoles sin falta."',
        answer: 'para',
        distractors: ['por', 'hacia', 'según'],
        explanation: 'Los plazos límite en español se expresan con "para".',
      },
      u2: {
        prompt: 'Elige la frase correcta con estilo indirecto: "Elena dijo: \'Mañana viajaré a Lima\'."',
        answer: 'Elena dijo que al día siguiente viajaría a Lima.',
        distractors: [
          'Elena dijo que mañana viajaré a Lima.',
          'Elena dijo que al día siguiente viajó a Lima.',
          'Elena dijo que ayer viajaría a Lima.',
        ],
        explanation: 'En pasado, el futuro simple cambia a condicional ("viajaría") y "mañana" a "al día siguiente".',
      },
    },
    // SIELE Sim 4 (C1)
    {
      readingTitle: 'SIELE C1 — Arquitectura Vernácula y Eficiencia Térmica',
      readingText:
        'Antes de la climatización mecánica, las viviendas tradicionales del altiplano y del Mediterráneo regulaban la temperatura mediante muros de gran inercia térmica, patios interiores sombreados y ventilación cruzada nocturna. Hoy, numerosos estudios de arquitectura recuperan estos principios pasivos para reducir la demanda energética urbana.',
      r1: {
        prompt: '¿Cómo regulaban la temperatura las construcciones tradicionales mencionadas?',
        answer: 'Mediante inercia térmica, patios sombreados y ventilación nocturna',
        distractors: [
          'Con paneles solares instalados en fachadas de vidrio',
          'A través de calderas subterráneas de carbón',
          'Eliminando todas las ventanas hacia el exterior',
        ],
        explanation: 'Se valían de muros de inercia térmica, patios sombreados y ventilación cruzada.',
      },
      r2: {
        prompt: '¿Por qué los arquitectos contemporáneos rescatan estos principios?',
        answer: 'Para disminuir la demanda energética en las ciudades',
        distractors: [
          'Para abaratar la importación de acero industrial',
          'Para prohibir los edificios de más de dos plantas',
          'Para prescindir de normativas municipales de seguridad',
        ],
        explanation: 'Los recuperan para reducir la demanda energética urbana.',
      },
      audioText:
        'Mesa Redonda sobre Lexicografía: La inclusión de americanismos en los diccionarios panhispánicos no responde a una moda pasajera, sino a criterios de frecuencia de uso documentada en corpus reales de prensa, literatura y habla cotidiana.',
      l1: {
        prompt: '¿En qué criterio se basa la inclusión de americanismos en los diccionarios?',
        answer: 'En la frecuencia de uso documentada en corpus reales',
        distractors: [
          'En encuestas informales realizadas en aeropuertos',
          'En decisiones individuales de editoriales escolares',
          'En la antigüedad superior a cinco siglos de cada voz',
        ],
        explanation: 'Responde a criterios de frecuencia documentada en corpus reales.',
      },
      l2: {
        prompt: '¿Qué fuentes integran esos corpus según el hablante?',
        answer: 'Prensa, literatura y habla cotidiana',
        distractors: [
          'Únicamente decretos judiciales antiguos',
          'Solo manuales técnicos de ingeniería',
          'Exclusivamente letras de canciones clásicas',
        ],
        explanation: 'Se documentan en prensa, literatura y habla cotidiana.',
      },
      u1: {
        prompt: 'Elige la opción C1 correcta: "Cabe _____ que los resultados preliminares aún requieren validación externa."',
        answer: 'señalar',
        distractors: ['señalando', 'señalado', 'a señalar'],
        explanation: 'La fórmula impersonal formal es "cabe + infinitivo" ("cabe señalar").',
      },
      u2: {
        prompt: 'Selecciona el uso preciso de "se" impersonal/pasivo:',
        answer: 'Se han implementado nuevas medidas para agilizar los trámites consulares.',
        distractors: [
          'Se ha implementado nuevas medidas para agilizar los trámites consulares.',
          'Se implementaron a las nuevas medidas para agilizar los trámites.',
          'Se han implementadas nuevas medidas para agilizar los trámites.',
        ],
        explanation: 'En pasiva refleja con sujeto plural ("nuevas medidas"), el verbo concuerda en plural ("se han implementado").',
      },
    },
  ],
  delf: [
    // DELF Sim 1 (B2)
    {
      readingTitle: 'DELF B2 — Les Cantines Scolaires Zéro Gaspillage',
      readingText:
        'Dans plusieurs collèges de Nantes, les élèves choisissent désormais entre une « petite faim » et une « grande faim » au moment du service. En adaptant les portions à l’appétit réel des jeunes et en compostant les épluchures sur place, les établissements ont réduit leurs déchets alimentaires de quarante pour cent.',
      r1: {
        prompt: 'Quelle mesure permet d’adapter les quantités servies aux élèves ?',
        answer: 'Le choix entre une portion « petite faim » et « grande faim »',
        distractors: [
          'La suppression complète des entrées chaudes',
          'Le paiement au poids à la sortie du réfectoire',
          'L’interdiction d’apporter des gourdes réutilisables',
        ],
        explanation: 'Les élèves choisissent entre une portion petite faim ou grande faim.',
      },
      r2: {
        prompt: 'Quel résultat chiffré a été observé dans ces collèges ?',
        answer: 'Une baisse de 40 % des déchets alimentaires',
        distractors: [
          'Une hausse de 20 % du prix du repas',
          'Le doublement du temps d’attente au self',
          'La fermeture des cuisines centrales',
        ],
        explanation: 'Les établissements ont réduit leurs déchets alimentaires de quarante pour cent.',
      },
      audioText:
        'Annonce de la médiathèque : En raison d’une formation du personnel, l’espace jeunesse ouvrira exceptionnellement à quatorze heures ce jeudi au lieu de dix heures. Les boîtes de retour extérieures restent accessibles vingt-quatre heures sur vingt-quatre.',
      l1: {
        prompt: 'À quelle heure ouvrira l’espace jeunesse ce jeudi ?',
        answer: 'À quatorze heures',
        distractors: ['À dix heures', 'À midi', 'À dix-sept heures'],
        explanation: 'Il ouvrira exceptionnellement à quatorze heures.',
      },
      l2: {
        prompt: 'Que peuvent faire les usagers souhaitant rendre des livres le matin ?',
        answer: 'Utiliser les boîtes de retour extérieures',
        distractors: [
          'Attendre l’ouverture de la mairie voisine',
          'Déposer les ouvrages chez le gardien du parc',
          'Conserver les livres une semaine supplémentaire sans frais',
        ],
        explanation: 'Les boîtes de retour extérieures restent accessibles 24h/24.',
      },
      u1: {
        prompt: 'Complétez avec le bon connecteur : "Le projet a reçu un avis favorable ; _____, le financement reste à confirmer."',
        answer: 'toutefois',
        distractors: ['ainsi', 'par conséquent', 'notamment'],
        explanation: '"Toutefois" marque une réserve ou une nuance restrictive.',
      },
      u2: {
        prompt: 'Choisissez la phrase correcte au subjonctif passé :',
        answer: 'Je suis ravi que vous ayez pu assister à la conférence.',
        distractors: [
          'Je suis ravi que vous avez pu assister à la conférence.',
          'Je suis ravi que vous aurez pu assister à la conférence.',
          'Je suis ravi que vous aviez pu assister à la conférence.',
        ],
        explanation: 'Un sentiment ("être ravi que") suivi d’une action antérieure exige le subjonctif passé.',
      },
    },
    // DELF Sim 2 (C1)
    {
      readingTitle: 'DELF C1 — L’Obsolescence Logicielle en Question',
      readingText:
        'Si l’usure matérielle explique le renouvellement d’une part des terminaux numériques, l’arrêt prématuré des mises à jour de sécurité contraint bien souvent les utilisateurs à remplacer des appareils encore fonctionnels. Plusieurs juristes plaident désormais pour un droit à la maintenance logicielle prolongée.',
      r1: {
        prompt: 'Quelle cause pousse souvent au remplacement d’appareils encore en état de marche ?',
        answer: 'L’arrêt prématuré des mises à jour de sécurité',
        distractors: [
          'La fragilité excessive des câbles de recharge',
          'L’interdiction légale d’utiliser des écrans anciens',
          'La disparition des ateliers de réparation locaux',
        ],
        explanation: 'L’arrêt prématuré des mises à jour contraint les usagers à changer d’appareil.',
      },
      r2: {
        prompt: 'Que réclament plusieurs juristes face à ce constat ?',
        answer: 'Un droit à une maintenance logicielle prolongée',
        distractors: [
          'Une taxe sur les logiciels libres',
          'La gratuité des téléphones neufs tous les deux ans',
          'La suppression des mises à jour automatiques',
        ],
        explanation: 'Ils plaident pour un droit à la maintenance logicielle prolongée.',
      },
      audioText:
        'Chronique Économique — Mme Laurent : Contrairement aux idées reçues, le télétravail à temps partiel n’a pas vidé les centres-villes de façon uniforme. Les quartiers dotés de commerces alimentaires de proximité ont même vu leur fréquentation en semaine progresser de douze pour cent.',
      l1: {
        prompt: 'Quels quartiers ont connu une hausse de fréquentation en semaine ?',
        answer: 'Ceux qui disposent de commerces alimentaires de proximité',
        distractors: [
          'Les zones industrielles périphériques',
          'Les quartiers exclusivement composés de bureaux',
          'Les centres commerciaux situés près des autoroutes',
        ],
        explanation: 'Les quartiers avec commerces alimentaires de proximité ont progressé de 12 %.',
      },
      l2: {
        prompt: 'Quelle idée reçue Mme Laurent nuance-t-elle ?',
        answer: 'L’idée que le télétravail aurait vidé tous les centres-villes uniformément',
        distractors: [
          'L’idée que les transports en commun coûtent trop cher',
          'L’idée que les salariés refusent les réunions vidéo',
          'L’idée que les loyers commerciaux ont baissé de moitié',
        ],
        explanation: 'Elle contredit l’idée d’une désertification uniforme des centres-villes.',
      },
      u1: {
        prompt: 'Choisissez l’expression C1 juste : "Cette étude met en _____ les limites des modèles purement quantitatifs."',
        answer: 'exergue',
        distractors: ['œuvre', 'vigueur', 'demeure'],
        explanation: '"Mettre en exergue" signifie souligner ou mettre particulièrement en évidence.',
      },
      u2: {
        prompt: 'Sélectionnez la phrase contenant une proposition participiale correcte :',
        answer: 'Les crédits ayant été débloqués à temps, le chantier a pu démarrer en mars.',
        distractors: [
          'Les crédits ayant débloqués à temps, le chantier a pu démarrer en mars.',
          'Ayant débloqué les crédits à temps, le chantier a pu démarrer en mars.',
          'Les crédits étant débloqués demain, le chantier a pu démarrer en mars.',
        ],
        explanation: 'La participiale passive antérieure exige "ayant été + participe passé".',
      },
    },
    // DELF Sim 3 (B2)
    {
      readingTitle: 'DELF B2 — Le Retour des Trains de Nuit Européens',
      readingText:
        'Reliées par de nouvelles rames silencieuses, plusieurs capitales européennes misent à nouveau sur les trains couchettes pour concurrencer les vols courts. Les voyageurs apprécient d’arriver au cœur des villes dès le matin tout en divisant leur empreinte carbone par dix.',
      r1: {
        prompt: 'Quel avantage pratique séduit les passagers des trains de nuit ?',
        answer: 'Arriver directement au centre-ville dès le matin',
        distractors: [
          'Bénéficier d’un enregistrement des bagages deux heures avant',
          'Voyager plus vite qu’en avion supersonique',
          'Éviter tout contrôle de billets à bord',
        ],
        explanation: 'Les voyageurs apprécient d’arriver au cœur des villes dès le matin.',
      },
      r2: {
        prompt: 'Quel bénéfice environnemental est mentionné dans l’article ?',
        answer: 'Une empreinte carbone divisée par dix par rapport à l’avion court-courrier',
        distractors: [
          'L’absence totale d’électricité sur les voies ferrées',
          'Le recyclage intégral des rails en bois',
          'La suppression de toutes les gares régionales',
        ],
        explanation: 'Ils divisent leur empreinte carbone par dix.',
      },
      audioText:
        'Bulletin Météo Montagne : Un refroidissement marqué touchera les Alpes du Nord à partir de seize heures. Les randonneurs prévoyant un passage au-dessus de deux mille mètres doivent emporter des vêtements chauds et vérifier l’ouverture des refuges.',
      l1: {
        prompt: 'À partir de quelle heure le refroidissement est-il annoncé ?',
        answer: 'À partir de seize heures',
        distractors: ['Dès huit heures du matin', 'À minuit pile', 'Uniquement demain matin'],
        explanation: 'Le refroidissement touchera les Alpes du Nord à partir de 16h.',
      },
      l2: {
        prompt: 'À qui s’adresse particulièrement la recommandation de vérifier les refuges ?',
        answer: 'Aux randonneurs montant au-dessus de 2 000 mètres',
        distractors: [
          'Aux automobilistes circulant en vallée',
          'Aux commerçants des stations thermales',
          'Aux cyclistes restant en plaine',
        ],
        explanation: 'Elle concerne les randonneurs prévoyant un passage au-dessus de 2 000 mètres.',
      },
      u1: {
        prompt: 'Complétez : "Plus on pratique la lecture à voix haute, _____ on gagne en aisance."',
        answer: 'plus',
        distractors: ['autant', 'davantage que', 'le plus'],
        explanation: 'La corrélation symétrique en français est "Plus..., plus...".',
      },
      u2: {
        prompt: 'Choisissez la forme correcte du pronom relatif : "C’est un sujet _____ nous avons longuement débattu."',
        answer: 'dont',
        distractors: ['que', 'où', 'lequel'],
        explanation: 'Le verbe "débattre de" se construit avec "de", d’où le relatif "dont".',
      },
    },
    // DELF Sim 4 (C1)
    {
      readingTitle: 'DELF C1 — L’Architecture Biosourcée dans les Écoles',
      readingText:
        'Terre crue, chanvre et bois local remplacent progressivement le béton dans la construction de groupes scolaires. Au-delà du bilan carbone favorable, les architectes soulignent les qualités hygrométriques et acoustiques de ces matériaux, propices à la concentration des élèves.',
      r1: {
        prompt: 'Outre le bilan carbone, quel atout des matériaux biosourcés est souligné ?',
        answer: 'Leurs qualités acoustiques et de régulation de l’humidité',
        distractors: [
          'Leur résistance absolue aux séismes de magnitude 9',
          'Leur coût nul lors de l’importation maritime',
          'L’absence totale d’entretien pendant cent ans',
        ],
        explanation: 'Le texte souligne leurs qualités hygrométriques et acoustiques.',
      },
      r2: {
        prompt: 'Quel effet positif cela a-t-il sur le quotidien scolaire ?',
        answer: 'Un environnement favorable à la concentration des élèves',
        distractors: [
          'La réduction de la durée des vacances d’été',
          'La suppression des cours d’éducation physique',
          'L’augmentation du nombre d’élèves par classe',
        ],
        explanation: 'Ces qualités sont propices à la concentration des élèves.',
      },
      audioText:
        'Entretien Littéraire — Julien Moreau : Dans mon dernier roman, j’ai volontairement alterné chapitres à la première personne et extraits d’archives fictives afin que le lecteur doute jusqu’au bout de la fiabilité du narrateur.',
      l1: {
        prompt: 'Pourquoi Julien Moreau mêle-t-il récit personnel et archives fictives ?',
        answer: 'Pour amener le lecteur à douter de la fiabilité du narrateur',
        distractors: [
          'Pour raccourcir le manuscrit de moitié',
          'Pour faciliter l’adaptation cinématographique',
          'Pour reproduire un manuel d’histoire authentique',
        ],
        explanation: 'Il veut que le lecteur doute jusqu’au bout de la fiabilité du narrateur.',
      },
      l2: {
        prompt: 'Quelle personne grammaticale utilise-t-il dans les chapitres principaux ?',
        answer: 'La première personne',
        distractors: ['La deuxième personne du pluriel', 'La troisième personne omnisciente', 'L’impératif'],
        explanation: 'Il alterne chapitres à la première personne et extraits d’archives.',
      },
      u1: {
        prompt: 'Complétez avec l’expression C1 juste : "Le rapport a été adopté à l’unanimité, _____ quelques réserves techniques en annexe."',
        answer: 'nonobstant',
        distractors: ['moyennant', 'dorénavant', 'auparavant'],
        explanation: '"Nonobstant" signifie "malgré" dans un registre soutenu juridique ou administratif.',
      },
      u2: {
        prompt: 'Choisissez l’inversion soutenue correcte :',
        answer: 'À peine eut-il terminé son exposé que les questions fusèrent.',
        distractors: [
          'À peine il eut terminé son exposé que les questions fusèrent.',
          'À peine eut-il terminé son exposé quand les questions fusèrent.',
          'À peine a-t-il terminé son exposé que les questions fusaient hier.',
        ],
        explanation: '"À peine + inversion du sujet + que..." est la construction soutenue attendue au C1.',
      },
    },
  ],
  tcf: [
    // TCF Sim 1 (B1)
    {
      readingTitle: 'TCF B1 — Les Jardins Partagés en Centre-Ville',
      readingText:
        'À Lyon, une ancienne cour d’école inutilisée a été transformée en jardin partagé géré par trente familles du quartier. Chacun cultive des herbes aromatiques et des légumes de saison tout en échangeant des conseils de jardinage le samedi matin.',
      r1: {
        prompt: 'Qu’est devenu l’ancien espace scolaire à Lyon ?',
        answer: 'Un jardin partagé entretenu par trente familles',
        distractors: [
          'Un parking souterrain réservé aux autobus',
          'Un supermarché biologique ouvert la nuit',
          'Un terrain de tennis municipal couvert',
        ],
        explanation: 'L’ancienne cour est devenue un jardin partagé géré par trente familles.',
      },
      r2: {
        prompt: 'Quand les habitants se retrouvent-ils pour échanger des conseils ?',
        answer: 'Le samedi matin',
        distractors: ['Le lundi soir', 'Le mercredi après-midi', 'Le dimanche à minuit'],
        explanation: 'Ils échangent des conseils le samedi matin.',
      },
      audioText:
        'Message d’accueil : Bonjour, vous êtes bien au secrétariat du cours de français. Nos bureaux sont ouverts du lundi au vendredi de neuf heures à dix-sept heures. Pour toute inscription, veuillez remplir le formulaire en ligne.',
      l1: {
        prompt: 'Comment faut-il procéder pour s’inscrire au cours de français ?',
        answer: 'Remplir le formulaire en ligne',
        distractors: [
          'Envoyer une lettre recommandée',
          'Se présenter le samedi matin',
          'Téléphoner après dix-neuf heures',
        ],
        explanation: 'Il faut remplir le formulaire en ligne.',
      },
      l2: {
        prompt: 'À quelle heure ferment les bureaux en semaine ?',
        answer: 'À dix-sept heures',
        distractors: ['À quinze heures', 'À dix-huit heures', 'À vingt heures'],
        explanation: 'Les bureaux sont ouverts de 9h à 17h.',
      },
      u1: {
        prompt: 'Complétez : "Nous habitons à Montréal _____ quatre ans."',
        answer: 'depuis',
        distractors: ['pendant', 'dans', 'il y a'],
        explanation: 'Une durée commencée dans le passé qui continue au présent utilise "depuis".',
      },
      u2: {
        prompt: 'Choisissez la bonne forme : "Hier soir, il _____ très tard pour finir son travail."',
        answer: 'est rentré',
        distractors: ['a rentré', 'rentrait toujours', 'va rentrer'],
        explanation: 'Le verbe "rentrer" (intransitif) se conjugue avec l’auxiliaire "être" au passé composé.',
      },
    },
    // TCF Sim 2 (B2)
    {
      readingTitle: 'TCF B2 — Le Réemploi des Matériaux de Chantier',
      readingText:
        'Avant de démolir un immeuble de bureaux à Bruxelles, des équipes spécialisées démontent fenêtres, dalles de faux plafond et radiateurs en bon état. Ces éléments sont ensuite catalogués sur une plateforme numérique pour être intégrés à de nouveaux projets architecturaux.',
      r1: {
        prompt: 'Que font les équipes avant la démolition d’un bâtiment à Bruxelles ?',
        answer: 'Elles récupèrent et démontent les éléments réutilisables en bon état',
        distractors: [
          'Elles broient immédiatement tous les matériaux sur place',
          'Elles repeignent la façade extérieure en blanc',
          'Elles revendent les plans originaux aux touristes',
        ],
        explanation: 'Elles démontent fenêtres, dalles et radiateurs en bon état avant la démolition.',
      },
      r2: {
        prompt: 'Comment les architectes trouvent-ils ces matériaux récupérés ?',
        answer: 'Sur une plateforme numérique où ils sont catalogués',
        distractors: [
          'Par des annonces imprimées dans les mairies',
          'Uniquement lors de ventes aux enchères annuelles',
          'En contactant directement les anciens locataires',
        ],
        explanation: 'Les éléments sont catalogués sur une plateforme numérique.',
      },
      audioText:
        'Journal Radio : La nouvelle ligne de tramway reliant la gare centrale au campus universitaire entrera en service lundi prochain. Pendant la première semaine, les trajets seront gratuits afin d’encourager les habitants à tester ce mode de transport.',
      l1: {
        prompt: 'Quels lieux relie la nouvelle ligne de tramway ?',
        answer: 'La gare centrale et le campus universitaire',
        distractors: [
          'L’aéroport et le port industriel',
          'La mairie et le stade olympique',
          'Le théâtre et la zone commerciale nord',
        ],
        explanation: 'Elle relie la gare centrale au campus universitaire.',
      },
      l2: {
        prompt: 'Quelle mesure accompagne la première semaine de mise en service ?',
        answer: 'La gratuité des trajets pour inciter à l’essai',
        distractors: [
          'Une réduction de 10 % pour les étudiants seulement',
          'Un service limité aux heures de nuit',
          'La distribution de vélos pliants en gare',
        ],
        explanation: 'Les trajets seront gratuits pendant la première semaine.',
      },
      u1: {
        prompt: 'Complétez : "Bien qu’il _____ beaucoup d’expérience, il a préparé l’entretien avec soin."',
        answer: 'ait',
        distractors: ['a', 'avait', 'aura'],
        explanation: '"Bien que" exige le subjonctif ("ait").',
      },
      u2: {
        prompt: 'Choisissez le pronom correct : "Tu as pensé à réserver les billets ? — Oui, j’_____ ai pensé ce matin."',
        answer: 'y',
        distractors: ['en', 'le', 'lui'],
        explanation: '"Penser à quelque chose" se remplace par le pronom "y".',
      },
    },
    // TCF Sim 3 (B2)
    {
      readingTitle: 'TCF B2 — Les Podcasts Scientifiques Francophones',
      readingText:
        'Depuis cinq ans, les chercheurs francophones investissent le format audio pour vulgariser l’astrophysique, la biologie marine ou l’histoire médiévale. Ce média nomade permet d’aborder des notions complexes avec rigueur tout en conservant le ton chaleureux d’une conversation.',
      r1: {
        prompt: 'Pourquoi de nombreux chercheurs choisissent-ils le format podcast ?',
        answer: 'Pour vulgariser des sujets complexes avec rigueur sur un ton accessible',
        distractors: [
          'Pour remplacer définitivement les revues scientifiques écrites',
          'Pour éviter de répondre aux questions des étudiants',
          'Pour réduire la durée de leurs cours à cinq minutes',
        ],
        explanation: 'Le format permet d’aborder des notions complexes avec rigueur et chaleur.',
      },
      r2: {
        prompt: 'Quel qualificatif décrit ce média dans le texte ?',
        answer: 'Nomade',
        distractors: ['Éphémère', 'Coûteux', 'Confidentiel'],
        explanation: 'Le texte le qualifie explicitement de « média nomade ».',
      },
      audioText:
        'Info Campus : Les inscriptions au tournoi interuniversitaire d’échecs sont ouvertes jusqu’à vendredi midi. Chaque équipe doit compter quatre joueurs, quel que soit leur niveau, et s’acquitter d’une participation symbolique de cinq euros.',
      l1: {
        prompt: 'Combien de joueurs composent une équipe pour le tournoi d’échecs ?',
        answer: 'Quatre joueurs',
        distractors: ['Deux joueurs', 'Six joueurs', 'Huit joueurs'],
        explanation: 'Chaque équipe doit compter quatre joueurs.',
      },
      l2: {
        prompt: 'Quelle condition de niveau est exigée pour participer ?',
        answer: 'Aucune, tous les niveaux sont acceptés',
        distractors: [
          'Un classement national minimum est requis',
          'Seuls les étudiants en mathématiques peuvent jouer',
          'Il faut avoir déjà remporté un tournoi régional',
        ],
        explanation: 'L’annonce précise « quel que soit leur niveau ».',
      },
      u1: {
        prompt: 'Complétez : "Si nous avions suivi l’itinéraire conseillé, nous _____ arrivés plus tôt."',
        answer: 'serions',
        distractors: ['sommes', 'étions', 'allons'],
        explanation: 'Hypothèse irréelle dans le passé : si + plus-que-parfait -> conditionnel passé.',
      },
      u2: {
        prompt: 'Choisissez la bonne préposition : "Ce logiciel est conforme _____ normes européennes de confidentialité."',
        answer: 'aux',
        distractors: ['des', 'avec les', 'sur les'],
        explanation: 'L’adjectif "conforme" se construit avec la préposition "à" (à + les = aux).',
      },
    },
    // TCF Sim 4 (C1)
    {
      readingTitle: 'TCF C1 — La Sobriété Numérique dans les Entreprises',
      readingText:
        'Longtemps occultée par la dématérialisation apparente des échanges, l’empreinte matérielle des centres de données fait désormais l’objet d’audits internes. Compression des flux vidéo, archivage sélectif et allongement de la durée de vie des serveurs s’imposent comme des leviers concrets de réduction énergétique.',
      r1: {
        prompt: 'Qu’est-ce qui a longtemps masqué l’impact écologique du numérique en entreprise ?',
        answer: 'L’impression de dématérialisation des échanges',
        distractors: [
          'L’absence d’ordinateurs dans les petites sociétés',
          'Le coût élevé des abonnements téléphoniques',
          'La gratuité de l’électricité pour les serveurs',
        ],
        explanation: 'L’empreinte matérielle était occultée par la dématérialisation apparente.',
      },
      r2: {
        prompt: 'Lequel de ces leviers est cité pour réduire la consommation énergétique ?',
        answer: 'L’allongement de la durée de vie des serveurs et l’archivage sélectif',
        distractors: [
          'L’augmentation automatique de la résolution vidéo',
          'Le remplacement annuel de tous les postes de travail',
          'La suppression de toutes les sauvegardes cloud',
        ],
        explanation: 'Compression vidéo, archivage sélectif et longévité des serveurs sont cités.',
      },
      audioText:
        'Débat Radiophonique — M. Girard : Lorsqu’une municipalité investit dans la rénovation thermique des logements anciens, l’économie ne se mesure pas seulement en kilowattheures ; elle se traduit aussi par une baisse mesurable des hospitalisations hivernales.',
      l1: {
        prompt: 'Quel effet indirect de la rénovation thermique M. Girard souligne-t-il ?',
        answer: 'Une diminution des hospitalisations pendant l’hiver',
        distractors: [
          'Une hausse immédiate des impôts fonciers',
          'Une réduction du nombre de pharmacies de quartier',
          'Un allongement des trajets en transports publics',
        ],
        explanation: 'Il mentionne une baisse mesurable des hospitalisations hivernales.',
      },
      l2: {
        prompt: 'À quoi ne se limite donc pas le bénéfice de ces rénovations ?',
        answer: 'Aux seules économies d’énergie en kilowattheures',
        distractors: [
          'À l’embellissement des façades historiques',
          'À la création d’emplois dans l’hôtellerie',
          'À la vente de panneaux vitrés',
        ],
        explanation: 'L’économie ne se mesure pas seulement en kilowattheures.',
      },
      u1: {
        prompt: 'Choisissez le terme C1 le plus précis : "Les deux études aboutissent à des conclusions _____."',
        answer: 'convergentes',
        distractors: ['superflues', 'aléatoires', 'lacunaires'],
        explanation: '"Conclusions convergentes" désigne des résultats qui vont dans le même sens.',
      },
      u2: {
        prompt: 'Sélectionnez la phrase correcte avec le gérondif / participe :',
        answer: 'Quoi qu’il en soit, nous maintiendrons le calendrier initial.',
        distractors: [
          'Quoiqu’il en soit, nous maintiendrons le calendrier initial.',
          'Quoi qu’il en est, nous maintiendrons le calendrier initial.',
          'Quelque soit la situation, nous maintiendrons le calendrier initial.',
        ],
        explanation: '"Quoi qu’il en soit" (en deux mots + subjonctif) est la locution correcte.',
      },
    },
  ],
  cils: [
    // CILS Sim 1 (B1)
    {
      readingTitle: 'CILS B1 — Le Botteghe Storiche di Bologna',
      readingText:
        'Nel centro di Bologna, molte librerie e pasticcerie aperte da oltre cinquant’anni espongono una targa comunale che ne riconosce il valore culturale. I residenti apprezzano l’atmosfera familiare e i consigli personalizzati dei commercianti.',
      r1: {
        prompt: 'Che cosa riconosce la targa comunale esposta da questi negozi?',
        answer: 'Il loro valore culturale e la lunga tradizione',
        distractors: [
          'L’obbligo di chiudere durante il fine settimana',
          'La trasformazione in uffici pubblici',
          'La vendita esclusiva di prodotti online',
        ],
        explanation: 'La targa riconosce il valore culturale delle botteghe aperte da oltre cinquant’anni.',
      },
      r2: {
        prompt: 'Che cosa apprezzano i residenti in queste attività?',
        answer: 'L’atmosfera familiare e i consigli personalizzati',
        distractors: [
          'I prezzi più alti rispetto ai centri commerciali',
          'Le casse automatiche senza personale',
          'L’orario di apertura solo notturno',
        ],
        explanation: 'Apprezzano l’atmosfera familiare e i consigli dei commercianti.',
      },
      audioText:
        'Avviso in biblioteca: Da lunedì prossimo la sala studio al secondo piano resterà aperta fino alle ventidue dal lunedì al venerdì. Per accedere dopo le diciannove è necessario mostrare la tessera universitaria all’ingresso.',
      l1: {
        prompt: 'Fino a che ora resterà aperta la sala studio dal lunedì al venerdì?',
        answer: 'Fino alle ventidue',
        distractors: ['Fino alle diciannove', 'Fino a mezzanotte', 'Fino alle diciotto'],
        explanation: 'Resterà aperta fino alle ventidue.',
      },
      l2: {
        prompt: 'Che cosa bisogna mostrare per entrare dopo le diciannove?',
        answer: 'La tessera universitaria',
        distractors: ['La patente di guida', 'Una ricevuta bancaria', 'Il biglietto del treno'],
        explanation: 'È necessario mostrare la tessera universitaria all’ingresso.',
      },
      u1: {
        prompt: 'Scegli il tempo corretto: "Mentre _____ la cena, è suonato il telefono."',
        answer: 'preparavo',
        distractors: ['ho preparato', 'preparerò', 'abbia preparato'],
        explanation: 'Un’azione continua interrotta da un evento puntuale richiede l’imperfetto ("preparavo").',
      },
      u2: {
        prompt: 'Completa con la preposizione articolata corretta: "Vado _____ medico per un controllo."',
        answer: 'dal',
        distractors: ['nel', 'sul', 'col'],
        explanation: 'Con persone/professionisti si usa la preposizione "da" (+ il = dal).',
      },
    },
    // CILS Sim 2 (B2)
    {
      readingTitle: 'CILS B2 — Il Recupero dei Sentieri Alpini',
      readingText:
        'Negli ultimi anni, diverse associazioni escursionistiche collaborano con i piccoli comuni montani per ripristinare antiche mulattiere in pietra. Oltre a tutelare il paesaggio dall’erosione idrogeologica, questi percorsi attirano un turismo lento attivo dalla primavera all’autunno.',
      r1: {
        prompt: 'Quale beneficio ambientale offre il ripristino delle mulattiere in pietra?',
        answer: 'Protegge il paesaggio dall’erosione idrogeologica',
        distractors: [
          'Aumenta il traffico automobilistico in quota',
          'Sostituisce tutti i boschi con piste da sci',
          'Riduce le precipitazioni estive nelle valli',
        ],
        explanation: 'Tutela il paesaggio dall’erosione idrogeologica.',
      },
      r2: {
        prompt: 'In quale periodo dell’anno è attivo il turismo lento su questi sentieri?',
        answer: 'Dalla primavera all’autunno',
        distractors: ['Solo a gennaio e febbraio', 'Unicamente ad agosto', 'Esclusivamente nei giorni feriali'],
        explanation: 'Il testo specifica «dalla primavera all’autunno».',
      },
      audioText:
        'Radio Cultura: La mostra dedicata al design italiano degli anni Settanta è stata prorogata fino al quindici marzo. Ogni sabato pomeriggio alle sedici è prevista una visita guidata compresa nel biglietto ordinario.',
      l1: {
        prompt: 'Fino a quando è stata prorogata la mostra sul design?',
        answer: 'Fino al quindici marzo',
        distractors: ['Fino al trenta gennaio', 'Fino al primo maggio', 'È già stata chiusa'],
        explanation: 'La mostra è prorogata fino al 15 marzo.',
      },
      l2: {
        prompt: 'Quanto costa la visita guidata del sabato pomeriggio?',
        answer: 'È compresa nel biglietto ordinario',
        distractors: ['Costa venti euro extra', 'È riservata ai giornalisti', 'Costa il doppio del biglietto'],
        explanation: 'La visita delle 16 è compresa nel biglietto ordinario.',
      },
      u1: {
        prompt: 'Completa con il congiuntivo corretto: "Benché il progetto _____ ambizioso, i tempi sono stati rispettati."',
        answer: 'fosse',
        distractors: ['era', 'sarà', 'è'],
        explanation: '"Benché" regge il congiuntivo; in contesto passato si usa il congiuntivo imperfetto ("fosse").',
      },
      u2: {
        prompt: 'Scegli il pronome combinato giusto: "Hai già mandato la relazione a Marco? — Sì, _____ ho mandata stamattina."',
        answer: 'gliela',
        distractors: ['lo la', 'gliene', 'ce la'],
        explanation: '"A lui" (gli) + "la relazione" (la) si combinano in "gliela".',
      },
    },
    // CILS Sim 3 (C1)
    {
      readingTitle: 'CILS C1 — La Lingua dei Giornali tra Sintesi e Complessità',
      readingText:
        'L’informazione digitale privilegia titoli immediati e periodi brevi, eppure i settimanali di approfondimento continuano a impiegare una sintassi articolata per restituire la complessità delle dinamiche economiche. Ne emerge una convivenza di registri che richiede al lettore una costante flessibilità interpretativa.',
      r1: {
        prompt: 'Che cosa caratterizza i settimanali di approfondimento rispetto alle notizie rapide online?',
        answer: 'Una sintassi articolata adatta a spiegare fenomeni complessi',
        distractors: [
          'L’uso esclusivo di frasi nominali prive di verbi',
          'L’abbandono di qualsiasi riferimento economico',
          'La pubblicazione di soli elenchi telegrafici',
        ],
        explanation: 'Impiegano una sintassi articolata per restituire la complessità economica.',
      },
      r2: {
        prompt: 'Che cosa richiede al lettore questa coesistenza di stili?',
        answer: 'Una costante flessibilità interpretativa',
        distractors: [
          'La conoscenza di almeno tre lingue classiche',
          'L’abbonamento a tutti i quotidiani nazionali',
          'La rinuncia alla lettura su carta',
        ],
        explanation: 'Richiede al lettore una costante flessibilità interpretativa.',
      },
      audioText:
        'Intervista al Prof. Conti: Quando analizziamo l’impatto delle zone a traffico limitato, non basta contare i veicoli in ingresso; occorre valutare anche il miglioramento della puntualità dei mezzi pubblici di superficie e la riduzione dell’inquinamento acustico.',
      l1: {
        prompt: 'Secondo il Prof. Conti, quali altri indicatori vanno valutati oltre al numero di auto?',
        answer: 'La puntualità dei mezzi pubblici e il calo del rumore urbano',
        distractors: [
          'Il prezzo medio dei biglietti aerei',
          'La lunghezza delle piste ciclabili extraurbane',
          'Il consumo elettrico dei semafori notturni',
        ],
        explanation: 'Cita la puntualità dei mezzi di superficie e la riduzione dell’inquinamento acustico.',
      },
      l2: {
        prompt: 'Qual è l’approccio criticato dal professore?',
        answer: 'Limitarsi a contare i veicoli che entrano nella zona',
        distractors: [
          'Installare telecamere ai varchi storici',
          'Potenziare le linee di tram elettrici',
          'Consultare i residenti prima della riforma',
        ],
        explanation: 'Sostiene che non basta contare i veicoli in ingresso.',
      },
      u1: {
        prompt: 'Scegli il connettivo C1 adeguato: "_____ le premesse fossero promettenti, l’accordo non fu ratificato."',
        answer: 'Sebbene',
        distractors: ['Poiché', 'Pertanto', 'Giacché'],
        explanation: '"Sebbene" introduce una concessiva al congiuntivo ("fossero").',
      },
      u2: {
        prompt: 'Completa la frase con il periodo ipotetico del 3° tipo:',
        answer: 'Qualora avessimo ricevuto i fondi in tempo, avremmo avviato gli scavi a maggio.',
        distractors: [
          'Qualora abbiamo ricevuto i fondi in tempo, avremmo avviato gli scavi a maggio.',
          'Qualora avremmo ricevuto i fondi in tempo, avviavamo gli scavi a maggio.',
          'Se avevamo ricevuto i fondi in tempo, avremmo avviato gli scavi a maggio.',
        ],
        explanation: '"Qualora + congiuntivo trapassato" nella protasi si combina con il condizionale passato nell’apodosi.',
      },
    },
    // CILS Sim 4 (B2)
    {
      readingTitle: 'CILS B2 — Le Biblioteche Condominiali',
      readingText:
        'In diverse grandi città italiane alcuni condomini hanno allestito piccoli scaffali condivisi nell’androne d’ingresso. Ogni abitante può lasciare un romanzo già letto e prenderne un altro gratuitamente, favorendo così la conoscenza tra vicini di generazioni diverse.',
      r1: {
        prompt: 'Dove vengono collocati di solito questi scaffali condivisi?',
        answer: 'Nell’androne d’ingresso del condominio',
        distractors: [
          'Sul tetto dell’edificio',
          'Nei parcheggi sotterranei privati',
          'Presso le edicole del quartiere',
        ],
        explanation: 'Sono allestiti nell’androne d’ingresso.',
      },
      r2: {
        prompt: 'Quale effetto sociale produce questa iniziativa?',
        answer: 'Avvicina vicini di generazioni diverse',
        distractors: [
          'Sostituisce le biblioteche universitarie',
          'Aumenta le spese condominiali annuali',
          'Impone l’acquisto obbligatorio di nuovi libri',
        ],
        explanation: 'Favorisce la conoscenza tra vicini di generazioni diverse.',
      },
      audioText:
        'Comunicazione ferroviaria: Il treno regionale veloce per Firenze partirà alle quattordici e venti dal binario otto. I passeggeri con biciclette al seguito sono pregati di accomodarsi nella carrozza numero uno.',
      l1: {
        prompt: 'Da quale binario parte il treno per Firenze?',
        answer: 'Dal binario otto',
        distractors: ['Dal binario due', 'Dal binario cinque', 'Dal binario dodici'],
        explanation: 'Partirà dal binario otto.',
      },
      l2: {
        prompt: 'Quale carrozza è riservata ai passeggeri con bicicletta?',
        answer: 'La carrozza numero uno',
        distractors: ['La carrozza numero quattro', 'L’ultima carrozza', 'Qualsiasi carrozza'],
        explanation: 'Devono accomodarsi nella carrozza numero uno.',
      },
      u1: {
        prompt: 'Completa correttamente: "Prima che _____ il concerto, abbiamo spento i cellulari."',
        answer: 'iniziasse',
        distractors: ['iniziava', 'inizierà', 'è iniziato'],
        explanation: '"Prima che" regge sempre il congiuntivo (imperfetto se la principale è al passato).',
      },
      u2: {
        prompt: 'Scegli l’opzione giusta con "ci" o "ne": "Quanti caffè hai bevuto oggi? — _____ ho bevuti due."',
        answer: 'Ne',
        distractors: ['Ci', 'Li', 'Gli'],
        explanation: 'Con una quantità specificata ("due"), si usa il pronome partitivo "ne".',
      },
    },
  ],
  celi: [
    // CELI Sim 1 (B1)
    {
      readingTitle: 'CELI B1 — Il Carsharing Elettrico nei Piccoli Centri',
      readingText:
        'Anche diversi comuni sotto i ventimila abitanti stanno sperimentando auto elettriche condivise vicino alle stazioni ferroviarie. Chi arriva in treno può noleggiare il veicolo per poche ore tramite un’applicazione e riportarlo nello stesso parcheggio.',
      r1: {
        prompt: 'Dove si trovano le auto elettriche condivise descritte nel testo?',
        answer: 'Vicino alle stazioni ferroviarie',
        distractors: [
          'All’interno dei centri commerciali',
          'Solo negli aeroporti internazionali',
          'Presso le autostrade a pedaggio',
        ],
        explanation: 'Le auto sono posizionate vicino alle stazioni ferroviarie.',
      },
      r2: {
        prompt: 'Come si prenota il veicolo?',
        answer: 'Tramite un’applicazione sullo smartphone',
        distractors: [
          'Compilando un modulo cartaceo in comune',
          'Chiamando un centralino ventiquattro ore prima',
          'Pagando esclusivamente in contanti al capostazione',
        ],
        explanation: 'Si noleggia tramite un’applicazione.',
      },
      audioText:
        'Segreteria corsi di lingua: Le iscrizioni al corso serale di italiano chiudono venerdì alle tredici. Ricordiamo ai nuovi studenti che il test di livello si svolgerà lunedì alle diciotto nell’aula B.',
      l1: {
        prompt: 'Quando si svolgerà il test di livello per i nuovi iscritti?',
        answer: 'Lunedì alle diciotto',
        distractors: ['Venerdì alle tredici', 'Martedì mattina', 'Giovedì alle quindici'],
        explanation: 'Il test si svolgerà lunedì alle diciotto nell’aula B.',
      },
      l2: {
        prompt: 'In quale aula avrà luogo la prova?',
        answer: 'Nell’aula B',
        distractors: ['Nell’aula magna', 'Nell’aula C', 'In segreteria'],
        explanation: 'L’avviso specifica l’aula B.',
      },
      u1: {
        prompt: 'Scegli il pronome relativo corretto: "La collega con _____ lavoro si chiama Giulia."',
        answer: 'cui',
        distractors: ['che', 'chi', 'quale'],
        explanation: 'Dopo una preposizione ("con") si usa "cui" (non "che").',
      },
      u2: {
        prompt: 'Completa: "Se domani _____ bel tempo, faremo una passeggiata al parco."',
        answer: 'farà',
        distractors: ['facesse', 'farebbe', 'ha fatto'],
        explanation: 'Periodo ipotetico della realtà (1° tipo): "se + indicativo presente/futuro, futuro".',
      },
    },
    // CELI Sim 2 (B2)
    {
      readingTitle: 'CELI B2 — L’Artigianato Digitale nelle Scuole Tecniche',
      readingText:
        'Stampanti 3D e tagliatrici laser affiancano oggi i torni tradizionali nei laboratori di molti istituti tecnici italiani. Gli studenti progettano prototipi funzionali per piccole imprese locali, collegando la formazione teorica alle esigenze concrete del territorio.',
      r1: {
        prompt: 'Come integrano i laboratori le nuove tecnologie con gli strumenti tradizionali?',
        answer: 'Affiancando stampanti 3D e laser ai torni tradizionali',
        distractors: [
          'Eliminando completamente il lavoro manuale',
          'Sostituendo le lezioni teoriche con videogiochi',
          'Spostando tutti i laboratori all’estero',
        ],
        explanation: 'Stampanti 3D e laser affiancano i torni tradizionali.',
      },
      r2: {
        prompt: 'Per chi realizzano i prototipi gli studenti?',
        answer: 'Per piccole imprese locali',
        distractors: [
          'Solo per concorsi fotografici',
          'Per catene alberghiere internazionali',
          'Per musei di arte antica',
        ],
        explanation: 'Progettano prototipi funzionali per piccole imprese locali.',
      },
      audioText:
        'Podcast Lavoro — Dott.ssa Rinaldi: Nei colloqui di selezione odierni le aziende non valutano soltanto le competenze tecniche del candidato, ma osservano soprattutto la capacità di spiegare un errore passato e ciò che si è imparato da quell’esperienza.',
      l1: {
        prompt: 'Che cosa osservano con particolare attenzione i selezionatori secondo la Dott.ssa Rinaldi?',
        answer: 'La capacità di raccontare un errore passato e l’insegnamento tratto',
        distractors: [
          'La rapidità nel memorizzare dati statistici',
          'Il numero di lingue classiche studiate al liceo',
          'La disponibilità a lavorare senza pause',
        ],
        explanation: 'Osservano la capacità di spiegare un errore passato e cosa si è imparato.',
      },
      l2: {
        prompt: 'Le aziende si limitano alle sole competenze tecniche?',
        answer: 'No, le valutano insieme alla riflessione critica sull’esperienza',
        distractors: [
          'Sì, ignorano completamente il percorso personale',
          'Sì, effettuano solo test matematici scritti',
          'No, assumono soltanto chi non ha mai lavorato',
        ],
        explanation: 'Non valutano soltanto le competenze tecniche.',
      },
      u1: {
        prompt: 'Completa con la forma corretta: "Nonostante _____ piovuto tutta la notte, il sentiero era asciutto."',
        answer: 'fosse',
        distractors: ['è', 'era', 'sarà'],
        explanation: '"Nonostante" seguito da verbo coniugato richiede il congiuntivo.',
      },
      u2: {
        prompt: 'Scegli il connettivo più adatto: "Il bilancio è in attivo; _____, possiamo confermare le nuove assunzioni."',
        answer: 'pertanto',
        distractors: ['tuttavia', 'altrimenti', 'eppure'],
        explanation: '"Pertanto" esprime una conseguenza logica diretta.',
      },
    },
    // CELI Sim 3 (C1)
    {
      readingTitle: 'CELI C1 — La Tutela del Paesaggio Sonoro Urbano',
      readingText:
        'Accanto alla pianificazione visiva, alcuni urbanisti propongono di cartografare il paesaggio sonoro delle città per preservare aree di quiete acustica. Fontane, cortili alberati e pavimentazioni fonoassorbenti non riducono soltanto i decibel, ma restituiscono ai cittadini spazi di rigenerazione cognitiva.',
      r1: {
        prompt: 'Qual è l’obiettivo della mappatura del paesaggio sonoro urbano?',
        answer: 'Individuare e proteggere aree di quiete acustica nelle città',
        distractors: [
          'Installare altoparlanti musicali in tutte le piazze',
          'Vietare la presenza di alberi vicino agli edifici',
          'Aumentare il limite di velocità nelle zone centrali',
        ],
        explanation: 'Serve a preservare aree di quiete acustica.',
      },
      r2: {
        prompt: 'Quale beneficio psicologico offrono questi spazi ai cittadini?',
        answer: 'Favoriscono la rigenerazione cognitiva',
        distractors: [
          'Accelerano la guida notturna',
          'Sostituiscono le palestre comunali',
          'Eliminano il bisogno di illuminazione stradale',
        ],
        explanation: 'Restituiscono ai cittadini spazi di rigenerazione cognitiva.',
      },
      audioText:
        'Convegno sull’Editoria — Lucia Ferri: Contrariamente alle previsioni di dieci anni fa, il libro cartaceo non è scomparso; al contrario, i lettori giovani comprano volumi stampati proprio per staccarsi dagli schermi nelle ore serali.',
      l1: {
        prompt: 'Perché molti lettori giovani scelgono oggi il libro stampato?',
        answer: 'Per staccarsi dagli schermi la sera',
        distractors: [
          'Perché i libri digitali sono stati vietati',
          'Perché i volumi stampati non hanno copertina',
          'Perché non possiedono connessioni domestiche',
        ],
        explanation: 'Comprano volumi stampati per staccarsi dagli schermi nelle ore serali.',
      },
      l2: {
        prompt: 'Che cosa è accaduto rispetto alle previsioni di dieci anni fa?',
        answer: 'Il libro cartaceo ha resistito invece di scomparire',
        distractors: [
          'Le librerie fisiche hanno chiuso tutte',
          'Nessuno legge più romanzi in formato cartaceo',
          'I giornali hanno sostituito i romanzi',
        ],
        explanation: 'Contrariamente alle previsioni, il libro cartaceo non è scomparso.',
      },
      u1: {
        prompt: 'Completa la struttura formale C1: "_____ sia la decisione del consiglio, l’archivio resterà accessibile al pubblico."',
        answer: 'Qualunque',
        distractors: ['Chiunque', 'Dovunque', 'Comunque'],
        explanation: '"Qualunque + congiuntivo" concorda concettualmente con il sostantivo ("decisione").',
      },
      u2: {
        prompt: 'Scegli la frase con uso impeccabile del trapassato remoto / anteriore:',
        answer: 'Non appena ebbe firmato il verbale, la seduta fu tolta.',
        distractors: [
          'Non appena aveva firmato il verbale, la seduta fu tolta.',
          'Non appena firmasse il verbale, la seduta fu tolta.',
          'Non appena avrà firmato il verbale, la seduta fu tolta.',
        ],
        explanation: 'Con il passato remoto nella principale, "non appena" regge il trapassato remoto ("ebbe firmato").',
      },
    },
    // CELI Sim 4 (B2)
    {
      readingTitle: 'CELI B2 — Le Comunità Energetiche nelle Isole Minori',
      readingText:
        'Diverse isole minori del Mediterraneo dipendevano un tempo da generatori diesel trasportati via nave. Oggi, grazie a microreti solari e sistemi di accumulo condivisi tra alberghi e famiglie, l’autonomia energetica estiva supera spesso l’ottanta per cento.',
      r1: {
        prompt: 'Come veniva prodotta l’elettricità su queste isole in passato?',
        answer: 'Con generatori diesel riforniti via nave',
        distractors: [
          'Con centrali idroelettriche di montagna',
          'Con cavi solari galleggianti in mare aperto',
          'Con turbine eoliche sotterranee',
        ],
        explanation: 'Dipendevano da generatori diesel trasportati via nave.',
      },
      r2: {
        prompt: 'Quale livello di autonomia raggiungono d’estate le nuove microreti?',
        answer: 'Oltre l’ottanta per cento',
        distractors: ['Meno del dieci per cento', 'Esattamente il trenta per cento', 'Solo il cinque per cento'],
        explanation: 'L’autonomia energetica estiva supera spesso l’ottanta per cento.',
      },
      audioText:
        'Avviso Museale: A causa di lavori di manutenzione all’impianto di climatizzazione, la pinacoteca chiuderà alle diciassette anziché alle diciannove per tutta la settimana corrente. I biglietti acquistati per la fascia serale restano validi per l’intero mese.',
      l1: {
        prompt: 'Perché la pinacoteca chiude due ore prima questa settimana?',
        answer: 'Per manutenzione all’impianto di climatizzazione',
        distractors: [
          'Per l’allestimento di una sfilata di moda',
          'Per mancanza di personale di biglietteria',
          'Per un guasto elettrico nel quartiere',
        ],
        explanation: 'La chiusura anticipata è dovuta a manutenzione dell’impianto di climatizzazione.',
      },
      l2: {
        prompt: 'Che cosa succede ai biglietti già comprati per la fascia serale?',
        answer: 'Restano validi per tutto il mese',
        distractors: [
          'Vengono annullati senza rimborso',
          'Sono validi solo la domenica mattina',
          'Vanno sostituiti pagando un supplemento',
        ],
        explanation: 'Restano validi per l’intero mese.',
      },
      u1: {
        prompt: 'Completa con il modo giusto: "È indispensabile che tutti i partecipanti _____ il regolamento."',
        answer: 'rispettino',
        distractors: ['rispettano', 'rispetteranno', 'rispettavano'],
        explanation: 'L’espressione impersonale "è indispensabile che" richiede il congiuntivo ("rispettino").',
      },
      u2: {
        prompt: 'Scegli la preposizione corretta: "Questo manuale è adatto _____ chi prepara l’esame di livello B2."',
        answer: 'a',
        distractors: ['di', 'su', 'tra'],
        explanation: 'L’aggettivo "adatto" si costruisce con la preposizione "a".',
      },
    },
  ],
  celpebras: [
    // CELPE-Bras Sim 1 (B1)
    {
      readingTitle: 'CELPE-Bras B1 — Feiras de Troca de Livros em Recife',
      readingText:
        'Todo último sábado do mês, praças do Recife recebem mesas comunitárias onde moradores deixam romances e livros infantis já lidos e escolhem outros gratuitamente. A iniciativa aproxima leitores de diferentes bairros e incentiva a leitura entre jovens.',
      r1: {
        prompt: 'Como funciona a feira de troca de livros descrita no texto?',
        answer: 'Os moradores deixam livros já lidos e escolhem outros sem pagar nada',
        distractors: [
          'As livrarias vendem apenas obras raras importadas',
          'Cada participante precisa pagar uma taxa mensal',
          'Os livros são emprestados somente para professores',
        ],
        explanation: 'Os participantes deixam livros lidos e escolhem outros gratuitamente.',
      },
      r2: {
        prompt: 'Com que frequência o encontro acontece?',
        answer: 'Uma vez por mês, no último sábado',
        distractors: ['Todas as segundas-feiras', 'Apenas uma vez por ano', 'Diariamente à noite'],
        explanation: 'Acontece todo último sábado do mês.',
      },
      audioText:
        'Aviso da biblioteca municipal: Informamos que o atendimento para emissão de carteirinhas volta ao horário normal nesta quarta-feira, das nove às dezessete horas. Para o cadastro, basta apresentar um documento com foto e comprovante de residência.',
      l1: {
        prompt: 'Quais documentos são exigidos para fazer a carteirinha?',
        answer: 'Documento com foto e comprovante de residência',
        distractors: [
          'Certidão de nascimento e carteira de trabalho',
          'Apenas o número de telefone celular',
          'Carta de recomendação da escola',
        ],
        explanation: 'É necessário apresentar documento com foto e comprovante de residência.',
      },
      l2: {
        prompt: 'Quando o atendimento volta ao horário normal?',
        answer: 'Nesta quarta-feira',
        distractors: ['Na próxima segunda-feira', 'No sábado à tarde', 'No início do mês que vem'],
        explanation: 'O aviso informa que volta nesta quarta-feira.',
      },
      u1: {
        prompt: 'Complete com a forma correta: "Se eu _____ tempo amanhã, passo na casa dos meus avós."',
        answer: 'tiver',
        distractors: ['tenho', 'terei', 'tinha'],
        explanation: 'Orações condicionais futuras introduzidas por "se" exigem Futuro do Subjuntivo ("tiver").',
      },
      u2: {
        prompt: 'Escolha a preposição adequada: "Gostei muito _____ exposição de fotografia no centro cultural."',
        answer: 'da',
        distractors: ['na', 'pela', 'com a'],
        explanation: 'O verbo "gostar" rege a preposição "de" (de + a = da).',
      },
    },
    // CELPE-Bras Sim 2 (B2)
    {
      readingTitle: 'CELPE-Bras B2 — Hortas Escolares e Alimentação Regional',
      readingText:
        'Em escolas públicas do interior de Minas Gerais, canteiros cultivados pelos próprios alunos fornecem temperos, hortaliças e frutas da estação para a merenda. Além de enriquecer o cardápio sem agrotóxicos, o projeto integra aulas de biologia, matemática e educação alimentar.',
      r1: {
        prompt: 'De que forma as hortas contribuem para o aprendizado além da merenda?',
        answer: 'Integram conteúdos práticos de biologia, matemática e educação alimentar',
        distractors: [
          'Substituem todas as avaliações escritas do semestre',
          'Preparam os alunos apenas para exportação agrícola',
          'Reduzem a carga horária obrigatória de ciências',
        ],
        explanation: 'O projeto integra aulas de biologia, matemática e educação alimentar.',
      },
      r2: {
        prompt: 'Quem cultiva os canteiros nas escolas mencionadas?',
        answer: 'Os próprios alunos',
        distractors: [
          'Empresas terceirizadas da capital',
          'Apenas os cozinheiros da prefeitura',
          'Fornecedores de supermercados locais',
        ],
        explanation: 'Os canteiros são cultivados pelos próprios alunos.',
      },
      audioText:
        'Boletim Cultural — Rádio Nacional: A Mostra de Cinema Lusófono começa na próxima quinta-feira com exibições gratuitas em quatro salas da cidade. Os ingressos são distribuídos uma hora antes de cada sessão diretamente na bilheteria.',
      l1: {
        prompt: 'Como o público deve obter os ingressos gratuitos da mostra?',
        answer: 'Retirando na bilheteria uma hora antes de cada sessão',
        distractors: [
          'Comprando um pacote semanal pela internet',
          'Enviando um e-mail com sete dias de antecedência',
          'Apresentando convite exclusivo de patrocinadores',
        ],
        explanation: 'São distribuídos uma hora antes de cada sessão na bilheteria.',
      },
      l2: {
        prompt: 'Em quantas salas ocorrerão as exibições?',
        answer: 'Em quatro salas da cidade',
        distractors: ['Em apenas uma sala', 'Em dez salas', 'Somente ao ar livre'],
        explanation: 'Haverá exibições em quatro salas da cidade.',
      },
      u1: {
        prompt: 'Escolha a frase com emprego correto da crase:',
        answer: 'O relatório foi encaminhado à coordenação pedagógica antes do prazo.',
        distractors: [
          'O relatório foi encaminhado a coordenação pedagógica antes do prazo.',
          'O relatório foi encaminhado à um comitê técnico antes do prazo.',
          'O relatório foi encaminhado à todos os setores antes do prazo.',
        ],
        explanation: '"Encaminhar a" + artigo definido feminino "a" ("a coordenação") produz crase ("à").',
      },
      u2: {
        prompt: 'Complete com o conector adequado: "O orçamento foi reduzido; _____, a equipe manteve a qualidade do evento."',
        answer: 'ainda assim',
        distractors: ['portanto', 'ou seja', 'por isso'],
        explanation: '"Ainda assim" expressa concessão/contraste diante de uma dificuldade.',
      },
    },
    // CELPE-Bras Sim 3 (B2)
    {
      readingTitle: 'CELPE-Bras B2 — Museus Comunitários e Memória Local',
      readingText:
        'Diferentemente dos grandes acervos nacionais, os museus comunitários nascem da mobilização de moradores que reúnem fotografias, ferramentas antigas e relatos orais de seu próprio território. Esse modelo participativo fortalece o pertencimento e transforma jovens locais em mediadores da história do bairro.',
      r1: {
        prompt: 'O que diferencia os museus comunitários dos grandes acervos nacionais?',
        answer: 'São construídos pelos próprios moradores com memórias e objetos locais',
        distractors: [
          'Cobram ingressos mais caros para financiar obras internacionais',
          'Exibem apenas esculturas clássicas europeias',
          'Proíbem a participação de jovens como mediadores',
        ],
        explanation: 'Nascem da mobilização de moradores reunindo acervos e relatos do território.',
      },
      r2: {
        prompt: 'Qual papel os jovens assumem nesse modelo?',
        answer: 'Atuam como mediadores da história do bairro',
        distractors: [
          'Trabalham apenas na segurança noturna',
          'Ficam restritos a visitas escolares anuais',
          'Substituem os arquivos físicos por jogos',
        ],
        explanation: 'O modelo transforma jovens locais em mediadores da história do bairro.',
      },
      audioText:
        'Entrevista — Profa. Helena: Ao analisarmos a mobilidade nas capitais brasileiras, percebemos que integrar a tarifa entre ônibus de bairro e metrô reduz em até vinte minutos o tempo médio de deslocamento, pois evita desvios desnecessários.',
      l1: {
        prompt: 'Qual é o impacto da integração tarifária apontado pela professora?',
        answer: 'Reduz em até vinte minutos o tempo médio de deslocamento',
        distractors: [
          'Aumenta em trinta por cento o valor da passagem',
          'Elimina a necessidade de linhas de metrô',
          'Obriga os passageiros a caminhar mais de três quilômetros',
        ],
        explanation: 'Reduz em até vinte minutos o tempo médio de viagem.',
      },
      l2: {
        prompt: 'Por que ocorre essa economia de tempo?',
        answer: 'Porque evita desvios desnecessários entre linhas',
        distractors: [
          'Porque os ônibus passam a circular em alta velocidade',
          'Porque as catracas são desligadas nos horários de pico',
          'Porque menos pessoas usam o transporte coletivo',
        ],
        explanation: 'Evita desvios desnecessários no trajeto.',
      },
      u1: {
        prompt: 'Complete com o pronome relativo correto: "A cidade _____ ruas foram arborizadas ganhou prêmio ambiental."',
        answer: 'cujas',
        distractors: ['que suas', 'onde as', 'as quais'],
        explanation: '"Cujas" indica posse e concorda com "ruas" (feminino plural).',
      },
      u2: {
        prompt: 'Escolha a opção com regência verbal padrão:',
        answer: 'Os candidatos assistiram à palestra de abertura com atenção.',
        distractors: [
          'Os candidatos assistiram a palestra de abertura com atenção.',
          'Os candidatos assistiram na palestra de abertura com atenção.',
          'Os candidatos assistiram pela palestra de abertura com atenção.',
        ],
        explanation: 'No sentido de "presenciar", "assistir" é transitivo indireto com preposição "a" (a + a = à).',
      },
    },
    // CELPE-Bras Sim 4 (C1)
    {
      readingTitle: 'CELPE-Bras C1 — A Oralidade na Literatura Brasileira Contemporânea',
      readingText:
        'Romancistas brasileiros contemporâneos têm incorporado cadências da fala urbana e expressões regionais não como mero ornamento folclórico, mas como recurso estrutural de ritmo e ponto de vista. Essa opção estética tensiona a fronteira entre norma culta e registro coloquial, ampliando a expressividade da prosa.',
      r1: {
        prompt: 'Com que finalidade os autores atuais incorporam marcas da oralidade?',
        answer: 'Como recurso estrutural de ritmo e construção do ponto de vista',
        distractors: [
          'Apenas como enfeite exótico sem função narrativa',
          'Para eliminar qualquer diálogo dos romances',
          'Para padronizar todos os personagens no mesmo registro',
        ],
        explanation: 'Incorporam a oralidade como recurso estrutural de ritmo e ponto de vista.',
      },
      r2: {
        prompt: 'Que efeito estético essa escolha produz na prosa?',
        answer: 'Tensiona o limite entre norma culta e fala coloquial, ampliando a expressividade',
        distractors: [
          'Impede a compreensão do texto fora da capital',
          'Substitui a literatura por transcrições jurídicas',
          'Restringe a leitura ao público infantil',
        ],
        explanation: 'Tensiona a fronteira entre norma culta e registro coloquial.',
      },
      audioText:
        'Debate sobre Políticas Públicas — Dr. Azevedo: Sem transparência nos critérios de avaliação, qualquer programa de transferência de renda fica vulnerável a disputas políticas. Indicadores auditáveis e dados abertos garantem continuidade institucional entre diferentes gestões.',
      l1: {
        prompt: 'O que protege um programa social contra disputas políticas, segundo Dr. Azevedo?',
        answer: 'Transparência nos critérios, indicadores auditáveis e dados abertos',
        distractors: [
          'Sigilo absoluto sobre o orçamento anual',
          'Troca completa da equipe técnica a cada trimestre',
          'Redução do alcance para apenas uma cidade-piloto',
        ],
        explanation: 'Critérios transparentes, indicadores auditáveis e dados abertos garantem continuidade.',
      },
      l2: {
        prompt: 'Qual risco existe na ausência de critérios transparentes?',
        answer: 'O programa torna-se vulnerável a disputas políticas',
        distractors: [
          'Os bancos encerram as contas municipais',
          'Os beneficiários perdem o direito ao voto',
          'A inflação cai automaticamente',
        ],
        explanation: 'Sem transparência, o programa fica vulnerável a disputas políticas.',
      },
      u1: {
        prompt: 'Escolha a construção formal C1 mais precisa: "_____ fossem os entraves burocráticos, o consórcio manteve o cronograma."',
        answer: 'Quaisquer que',
        distractors: ['Qualquer que', 'Embora que', 'Apesar que'],
        explanation: 'Concordando com "entraves" (plural), usa-se "Quaisquer que fossem".',
      },
      u2: {
        prompt: 'Selecione a frase com colocação pronominal adequada à norma culta escrita:',
        answer: 'Não se observou nenhuma divergência significativa entre os pareceres.',
        distractors: [
          'Não observou-se nenhuma divergência significativa entre os pareceres.',
          'Se não observou nenhuma divergência significativa entre os pareceres.',
          'Não observou nenhuma divergência-se significativa entre os pareceres.',
        ],
        explanation: 'A palavra negativa "não" atrai o pronome átono para próclise ("Não se observou").',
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
        'In mehreren Münchner Stadtteilen können Nachbarn Bohrmaschinen, Nähmaschinen oder Campingzelte gegen eine kleine Jahresgebühr ausleihen. So sparen Haushalte Geld und Platz, weil seltener genutzte Geräte gemeinschaftlich gepflegt werden.',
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
        'Viele Berufstätige nutzen heute abendliche Online-Kurse, um neue Softwarekenntnisse zu erwerben. Besonders geschätzt wird die Möglichkeit, kurze Videolektionen flexibel nach der Arbeit anzusehen und Fragen einmal pro Woche live zu klären.',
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
        'In dicht bebauten Innenstädten wirken Kletterpflanzen an Hauswänden wie natürliche Klimaanlagen. Durch Verdunstung senken begrünte Fassaden die Oberflächentemperatur der Mauern um bis zu zehn Grad und bieten zugleich Lebensraum für Insekten und Singvögel.',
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
        'Überall in Österreich und Deutschland treffen sich Freiwillige wöchentlich mit Neuzugewanderten zum gemeinsamen Kaffeetrinken oder Behördengang. Im Mittelpunkt steht nicht trockene Grammatik, sondern alltagsnahe Gesprächspraxis und Orientierung im neuen Lebensumfeld.',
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
        'Langzeitmessungen der Wasserqualität kleiner Fließgewässer scheitern häufig an knappen Forschungsetats. Durch standardisierte Testkits können geschulte Freiwillige Nitratwerte und Makrozoobenthos zuverlässig erfassen, sofern ihre Stichproben regelmäßig im Labor kalibriert werden.',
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
        'Seit einigen Jahren verpflichten führende Fachzeitschriften Autorinnen und Autoren zur Veröffentlichung anonymisierter Rohdaten und Analyseskripte. Diese Open-Data-Praxis erleichtert nicht nur Replikationsstudien, sondern deckt auch statistische Verzerrungen frühzeitig auf.',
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
        'Immer mehr Fachhochschulen integrieren ein verpflichtendes Praxissemester in Bachelorstudiengänge. Studierende wenden theoretische Berechnungsmethoden direkt in Entwicklungsabteilungen an und knüpfen frühzeitig Kontakte für ihre spätere Abschlussarbeit.',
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
        'Moderne Niedertemperatur-Wärmenetze verknüpfen industrielle Abwärme, Geothermie und große Wärmepumpen zu einem flexiblen Verbund. Durch geringere Vorlauftemperaturen sinken Leitungsverluste erheblich, sodass selbst energieeffiziente Neubauquartiere wirtschaftlich angeschlossen werden können.',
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
        'In veel Nederlandse steden zijn openbare bibliotheken niet langer alleen plekken om boeken te lenen. Bezoekers volgen er gratis taallessen, krijgen hulp bij digitale overheidsformulieren en drinken samen koffie in de leeszaal.',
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
        'Woningcorporaties in Utrecht testen modulaire gevelelementen die na dertig jaar schadevrij gedemonteerd en opnieuw gebruikt kunnen worden. Hoewel de aanschafprijs iets hoger ligt, daalt de totale afvalstroom op de bouwplaats met bijna de helft.',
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
        'Om extreme hoosbuien op te vangen, legt Rotterdam ondergrondse waterpleinen en poreuze parkeerplaatsen aan. Regenwater zakt tijdelijk weg in speciale bassins onder de bestrating en wordt tijdens droge zomers gebruikt om stadsparken te besproeien.',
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
        'Diverse Nederlandse thuiszorgorganisaties werken met kleine, zelfsturende wijkteams van acht tot twaalf verpleegkundigen. Doordat de teams zelf hun roosters en cliëntbezoeken plannen, blijft er meer tijd over voor persoonlijk contact en daalt het ziekteverzuim.',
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
        'In verskeie woonbuurte van Kaapstad omskep vrywilligers ongebruikte stukke grond in vrugbare groentetuine. Gesinne leer hoe om kompos te maak en water te bespaar terwyl hulle vars tamaties en spinasie vir hul eie kombuise kweek.',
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
        'Op plase in die Karoo vervang sonkragwaterpompe geleidelik ou dieselpompe. Hoewel die aanvanklike koste hoër is, het boere binne twee jaar minder onderhoudskoste en geen uitgawes aan brandstof nie.',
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
        'Die Kaapse Floraryk huisves duisende inheemse plantspesies wat nêrens anders op aarde voorkom nie. Natuurbewaarders werk saam met grondeienaars om indringerplante te verwyder, aangesien hierdie vreemde bome enorme hoeveelhede grondwater opneem en veldbrande vererger.',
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
        'Jong joernaliste gebruik bekostigbare opnametoerusting om podsendings oor wetenskap, literatuur en plaaslike geskiedenis in Afrikaans en ander Suid-Afrikaanse tale te vervaardig. Luisteraars waardeer veral dat ingewikkelde onderwerpe in alledaagse, toeganklike taal verduidelik word.',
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
        'På en fritidsbank kan vem som helst låna skidor, fotbollsskor och tält gratis i upp till två veckor. Utrustningen skänks av privatpersoner och föreningar, vilket gör att fler barn och vuxna kan prova nya sporter utan att köpa dyra saker.',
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
        'Uppsala har byggt breda cykelvägar med belysning och snöröjning tidigt på morgonen under vintern. Många studenter och anställda väljer därför cykeln året runt i stället för att fastna i bilköer.',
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
        'När myndigheter och företag flyttar till nya lokaler hamnade tidigare tusentals skrivbord och stolar på tippen. Numera inventeras möblerna digitalt i förväg så att skolor och andra förvaltningar kan beställa dem till en bråkdel av nypriset.',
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
        'Flera sjukhus och byggföretag utbildar nu erfarna kollegor till språkombud på arbetsplatsen. Genom att förklara facktermer direkt i det dagliga arbetet hjälper språkombuden nyanställda att snabbt komma in i både yrkesrollen och gemenskapen.',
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
        'Hver vår samles beboere i norske borettslag til felles dugnad. Sammen raker de løv, maler benker og planter blomster i bakgården før alle spiser vafler og drikker kaffe sammen.',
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
        'Over sytti norske bilferger drives nå helt eller delvis av batterier som lades raskt mens passasjerene kjører om bord og i land. Dette kutter både klimagassutslipp og motorstøy i trange fjorder.',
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
        'Flere fagforeninger og kommuner arrangerer nå språkkafeer rettet mot helsearbeidere og håndverkere med annet morsmål. Deltakerne øver på fagord og pasientsamtaler i realistiske rollespill, noe som gir større trygghet på jobb.',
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
        'Når statlige etater erstatter tunge juridisk-byråkratiske formuleringer med presist klarspråk, sparer både innbyggere og saksbehandlere tid. Færre misforståelser fører til færre klagesaker og styrker tilliten til offentlige institusjoner.',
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
        'Flere boligforeninger i Aarhus har fjernet gammel asfalt i baggårdene og anlagt regnbede og legepladser. Beboerne oplever mindre oversvømmelse efter kraftig regn og bruger nu gården langt mere om sommeren.',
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
        'På flere danske hospitaler tester afdelinger nu selvvalgte vagtplaner, hvor sygeplejersker selv bytter og koordinerer vagter via en digital platform. Erfaringerne viser større arbejdsglæde og færre ubesatte stillinger.',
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
        'Efterspørgslen på elektrikere og VVS-montører med speciale i varmepumper og solceller stiger hurtigt. Derfor tilbyder erhvervsskoler nu korte, praksisnære moduler, som kan tages sideløbende med et fuldtidsarbejde.',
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
        'Flere kommunale forvaltninger har reduceret mængden af detaljeret dokumentation i ældreplejen til fordel for tillidsbaseret ledelse. Når medarbejderne får større fagligt råderum, øges både kontinuiteten for borgerne og effektiviteten i hverdagen.',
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
        'Каждую первую субботу месяца в культурном центре Казани собираются участники открытого книжного клуба. Они обсуждают современные рассказы, обмениваются книгами и пьют чай в читальном зале.',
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
        'Весной студенты исторического факультета проводят бесплатные пешие прогулки по старым паркам города. Они рассказывают жителям о редких деревьях и архитектуре девятнадцатого века.',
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
        'Библиотеки Сибири и Урала завершают оцифровку местных газет начала двадцатого века. Благодаря оптическому распознаванию текста исследователи теперь находят упоминания о старых маршрутах и ремёслах за считаные секунды вместо недель работы в читальном зале.',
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
        'Исследования показывают, что высокий уровень гула в школьных столовых и коридорах усиливает утомляемость как учеников, так и преподавателей. Установка перфорированных деревянных панелей на потолках снижает время реверберации почти вдвое без сложной реконструкции здания.',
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
        '最近、日本の各地でボランティアが運営する「子ども食堂」が増えています。ここでは安い料金や無料で温かい食事が提供されるだけでなく、地域の大人と子どもが安心して交流できる居場所にもなっています。',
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
        '駅やマンションの入り口に設置される宅配ロッカーを利用する人が増えています。不在時でも24時間いつでも荷物を受け取れるため、再配達の回数が減り、配達員の負担軽減にもつながっています。',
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
        '近年、空き家となった古民家を改修し、カフェやシェアオフィスとして再生する取り組みが全国各地で広がっている。単なる観光資源にとどまらず、都市部からの移住者と地元住民が自然に交わる拠点として機能している点が注目される。',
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
        '形が不揃いだったり表面に傷がついたりしただけの規格外野菜は、味や栄養価に問題がなくても市場に出荷されないことが多かった。しかし最近は、加工食品や定期宅配の形で消費者に直接届ける仕組みが整い、農家の収入安定にも寄与している。',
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
        '现在很多小区门口都有二十四小时开放的共享书屋。居民用手机扫码就能借书，看完后再放回原处。这种方式既方便了喜欢阅读的邻居，也让家里闲置的旧书重新发挥作用。',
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
        '不少人觉得每天要做的事情太多，常常感到时间不够用。其实，只要每天晚上花十分钟写下第二天最重要的三件事，按顺序完成，工作效率就会明显提高。',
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
        '在用地紧张的大都市中心，规划师巧妙利用街角边角地和拆迁空地，建起面积虽小却功能齐全的“口袋公园”。它们不仅缓解了周边热岛效应，还为上班族和老人提供了触手可及的休憩空间。',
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
        '近年来，越来越多的中小学邀请剪纸、皮影戏和传统陶艺传承人走进校园开设选修课。学生们在亲手制作的过程中，不仅锻炼了专注力，也对本土文化产生了更加直观的认同感。',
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
        'تحافظ الأسواق القديمة في مدن عربية كثيرة على صناعة الفخار والنسيج اليدوي. يزورها السياح والسكان المحليون لشراء الهدايا التذكارية ودعم الحرفيين الذين ينقلون هذه المهارات إلى الأجيال الجديدة.',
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
        'انتشرت في السنوات الأخيرة مزارع صغيرة فوق أسطح المباني تستخدم تقنية الزراعة المائية دون تربة. وتستهلك هذه الطريقة كمية أقل من المياه بنسبة كبيرة وتنتج خضروات طازجة قريبة من المستهلكين.',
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
        'تواجه مجامع اللغة العربية والمؤسسات الأكاديمية تحدياً مستمراً في مواكبة المصطلحات التقنية الحديثة. ويرى خبراء اللسانيات أن توحيد المصطلح المترجم عبر معاجم رقمية مفتوحة يسرّع تداوله في الجامعات والإعلام المتخصص.',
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
        'لم تعد كفاءة الألواح الشمسية وحدها كافية لتأمين إمدادات مستقرة من الكهرباء، بل أصبح تطوير بطاريات التخزين عالية السعة هو العنصر الحاسم. فهذه البطاريات تتيح الاستفادة من فائض الإنتاج النهاري خلال ساعات الذروة المسائية.',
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
        'Birçok ilçede parkların içine kurulan küçük okuma evleri, öğrencilere sessiz ders çalışma ortamı sunuyor. Ücretsiz internet ve sıcak çay imkânı sayesinde gençler akşam saatlerinde de burayı tercih ediyor.',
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
        'Ege Bölgesi’ndeki bazı tarım kooperatifleri, sulama pompalarını çalıştırmak için güneş enerjisi panelleri kurmaya başladı. İlk yatırım maliyetine karşın elektrik giderlerinin %70 oranında azalması, çiftçilerin rekabet gücünü belirgin biçimde artırdı.',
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
        'Üniversitelerin tarih bölümleri, yaşlı zanaatkârlarla yapılan video görüşmelerini çevrimiçi arşivlerde topluyor. Böylece kaybolmaya yüz tutmuş dokuma ve ahşap oymacılığı teknikleri, hem araştırmacılar hem de genç tasarımcılar için kalıcı bir kaynağa dönüşüyor.',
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
        'Bilimsel makalelerde kesin yargılardan kaçınarak olasılık bildiren ifadeler kullanmak, yazarın alçakgönüllülüğünden değil, ampirik kanıtların sınırlarını gözetmesinden kaynaklanır. Ölçülü bir dil, gelecekteki karşıt bulgulara kapıyı açık bırakarak bilimsel tartışmayı besler.',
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
        'בשכונות רבות הוצבו ארונות עץ קטנים המשמשים ספריות רחוב פתוחות. כל תושב יכול לקחת ספר לקריאה בבית ולהחזיר ספר אחר במקומו, ללא תשלום וללא צורך בכרטיס מנוי.',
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
        'בערים צפופות מוקמות חממות הידרופוניות על גגות של מבני ציבור ובתי ספר. מלבד אספקת ירקות טריים לקהילה, השכבה הירוקה מבודדת את הגג ומפחיתה את עומס המיזוג בקומות העליונות בקיץ.',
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
        'כדי להפחית את העומס בכניסות לאזורי התעשייה, מפעלים סמוכים החלו להפעיל שאטלים חשמליים מתואמים לשעות הגעת הרכבות. העובדים חוסכים זמן בחיפוש חניה, והמעסיקים נהנים מהגעה סדירה יותר.',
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
        'המעבר לתיקים רפואיים ממוחשבים מאפשר לזהות מגמות אפידמיולוגיות בזמן אמת, אך מחייב מנגנוני אנונימיזציה קפדניים. חוקרים מדגישים כי שקיפות בנוגע לשימוש בנתונים היא תנאי הכרחי לשמירה על אמון המטופלים.',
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

interface SpeakingTemplate {
  title: (exam: MockExam) => string;
  instructionsPt: string;
  partLabels: [string, string, string];
  prompts: [string[], string[], string[]];
  bullets: [string[], string[], string[]];
  criteria: [string[], string[], string[]];
}

const SPEAKING_TEMPLATES: Partial<Record<LanguageCode, SpeakingTemplate>> = {
  en: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} Official Speaking Interview (Parts 1–3)`,
    instructionsPt:
      'Entrevista oral cronometrada no formato oficial: Part 1 (aquecimento), Part 2 (long turn / resposta estendida) e Part 3 (discussão abstrata). Grave suas respostas para avaliação automática por IA + envio opcional ao Professor.',
    partLabels: [
      'Part 1: Warm-up & Familiar Topics (60s)',
      'Part 2: Extended Long Turn (90s)',
      'Part 3: Abstract Discussion (90s)',
    ],
    prompts: [
      [
        'How has technology changed the way people commute or study in your city? Give a concrete example.',
        'Describe a neighborhood space you visit regularly and explain what makes it welcoming.',
        'What daily habit helps you stay focused when learning a complex skill?',
        'Tell me about a cultural event or exhibition you attended recently and what stood out.',
      ],
      [
        'Describe a community or workplace initiative that solved a practical problem. Explain the steps taken and the outcome.',
        'Talk about a book, podcast, or documentary that reshaped your view on an environmental or social issue.',
        'Describe a time when you had to adapt quickly to an unexpected change in plans.',
        'Explain how a public service in your region could be redesigned to serve both younger and older residents.',
      ],
      [
        'Looking ten years ahead, what trade-offs should cities weigh when balancing rapid innovation with community well-being?',
        'To what extent should governments regulate automated decision-making in healthcare and education?',
        'How can societies preserve local cultural identity while participating in globalized economies?',
        'Should public funding prioritize long-term preventive research over immediate visible infrastructure?',
      ],
    ],
    bullets: [
      ['Direct answer + personal example', 'Natural linking words'],
      ['Context & timeline', 'Cause and effect', 'Personal reflection'],
      ['Present two viewpoints', 'Justify your conclusion'],
    ],
    criteria: [
      ['Fluency & Coherence', 'Natural Intonation'],
      ['Lexical Resource', 'Grammatical Range', 'Narrative Flow'],
      ['Analytical Depth', 'Pronunciation & Prosody'],
    ],
  },
  es: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} Prueba Oral Oficial (3 Tareas)`,
    instructionsPt:
      'Entrevista oral cronometrada em espanhol com transcrição automática, rubrica de fluência e envio opcional ao professor.',
    partLabels: [
      'Tarea 1: Presentación y Experiencia (60s)',
      'Tarea 2: Monólogo Estructurado (90s)',
      'Tarea 3: Debate y Propuesta (90s)',
    ],
    prompts: [
      [
        'Explica qué costumbre cotidiana o cultural del mundo hispanohablante te llama más la atención y por qué.',
        'Describe un lugar de tu ciudad donde te guste leer, estudiar o conversar y explica sus ventajas.',
        'Cuenta brevemente cómo organizas tu semana para equilibrar estudio, trabajo y descanso.',
        'Comenta una noticia reciente sobre transporte o medioambiente en tu región.',
      ],
      [
        'Expón ventajas e inconvenientes de los servicios digitales frente a la atención presencial en oficinas públicas.',
        'Analiza un cambio importante en la forma de trabajar o estudiar durante los últimos cinco años.',
        'Describe una iniciativa vecinal o educativa que podría mejorar la vida en tu barrio.',
        'Compara la vida en una gran capital con la de una ciudad mediana en cuanto a calidad de vida.',
      ],
      [
        '¿Qué medidas concretas propondrías a un ayuntamiento para fomentar la movilidad sostenible sin perjudicar al comercio local?',
        '¿Deberían las universidades exigir prácticas en empresas antes de graduar a los estudiantes? Argumenta.',
        '¿Cómo pueden convivir el turismo internacional y la conservación de los barrios históricos?',
        '¿Qué papel deben desempeñar los medios públicos frente a la desinformación digital?',
      ],
    ],
    bullets: [
      ['Opinión clara', 'Ejemplo personal'],
      ['Dos argumentos a favor y uno en contra', 'Conectores formales'],
      ['Propuestas viables', 'Conclusión convincente'],
    ],
    criteria: [
      ['Fluidez', 'Coherencia'],
      ['Léxico', 'Subjuntivo / Gramática'],
      ['Pronunciación', 'Riqueza Argumentativa'],
    ],
  },
  fr: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} Production Orale (3 Parties)`,
    instructionsPt:
      'Entrevista oral no estilo DELF/TCF: apresentação, monólogo argumentativo e defesa de ponto de vista.',
    partLabels: [
      'Partie 1 : Entretien dirigé (60s)',
      'Partie 2 : Monologue suivi (90s)',
      'Partie 3 : Débat & Conviction (90s)',
    ],
    prompts: [
      [
        'Parlez de vos objectifs professionnels ou d’études en français et de ce qui vous motive au quotidien.',
        'Décrivez un lieu culturel de votre ville que vous recommanderiez à un visiteur francophone.',
        'Expliquez comment vous utilisez les médias numériques pour pratiquer une langue étrangère.',
        'Racontez une expérience de voyage ou d’apprentissage qui vous a particulièrement marqué.',
      ],
      [
        'Présentez un enjeu actuel lié à l’écologie urbaine : exposez le constat, deux causes et une piste d’action.',
        'Analysez les avantages et les limites du télétravail pour les jeunes actifs.',
        'Expliquez comment les bibliothèques ou tiers-lieux peuvent renforcer le lien social dans un quartier.',
        'Comparez les habitudes de consommation alimentaire d’aujourd’hui avec celles d’il y a vingt ans.',
      ],
      [
        'Pensez-vous que les centres historiques devraient être entièrement réservés aux piétons et aux transports publics ?',
        'Faut-il privilégier l’allongement de la durée de vie des appareils électroniques plutôt que le recyclage seul ?',
        'Dans quelle mesure l’école doit-elle intégrer l’éducation aux médias dès le plus jeune âge ?',
        'Comment concilier attractivité touristique et préservation du logement pour les habitants ?',
      ],
    ],
    bullets: [
      ['Parcours et objectifs', 'Nuances temporelles'],
      ['Problématique claire', 'Connecteurs logiques'],
      ['Arguments nuancés', 'Conclusion structurée'],
    ],
    criteria: [
      ['Fluidité', 'Prononciation'],
      ['Cohérence', 'Richesse Lexicale'],
      ['Grammaire (Subjonctif/Conditionnel)', 'Prosodie'],
    ],
  },
  it: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Produzione Orale (IT)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Parte 1 (60s)', 'Parte 2 (90s)', 'Parte 3 (90s)'],
    prompts: [
      [
        'Parla brevemente della tua città ideale e di un servizio pubblico che miglioreresti.',
        'Racconta perché hai scelto di studiare l’italiano e come lo usi nella vita quotidiana.',
        'Descrivi un’abitudine culturale o gastronomica del tuo Paese che apprezzi molto.',
        'Spiega qual è il tuo modo preferito per tenerti informato ogni giorno.',
      ],
      [
        'Confronta la vita in una grande metropoli con quella in un piccolo borgo.',
        'Esponi i vantaggi e le sfide del lavoro ibrido per le aziende moderne.',
        'Descrivi un’iniziativa locale che aiuta a ridurre gli sprechi alimentari.',
        'Spiega come i trasporti ferroviari possano rendere più sostenibile il turismo.',
      ],
      [
        'Secondo te, come dovrebbe evolversi il turismo sostenibile nei prossimi dieci anni?',
        'È giusto limitare il traffico privato nei centri storici? Motiva la tua posizione.',
        'Quale ruolo dovrebbero avere le biblioteche pubbliche nell’era digitale?',
        'Come si può incentivare la lettura tra i giovani senza vietare gli schermi?',
      ],
    ],
    bullets: [
      ['Risposta diretta ed esempio concreto'],
      ['Struttura logica e lessico appropriato'],
      ['Argomentazione equilibrata e conclusione'],
    ],
    criteria: [
      ['Scorrevolezza', 'Chiarezza'],
      ['Lessico', 'Grammatica'],
      ['Coerenza', 'Intonazione'],
    ],
  },
  de: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Mündliche Prüfung (DE)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Teil 1 (60s)', 'Teil 2 (90s)', 'Teil 3 (90s)'],
    prompts: [
      [
        'Stellen Sie sich kurz vor und erklären Sie, wofür Sie Deutsch im Alltag oder Beruf nutzen.',
        'Beschreiben Sie Ihren typischen Tagesablauf und wie Sie sich nach der Arbeit erholen.',
        'Welche Rolle spielen öffentliche Verkehrsmittel in Ihrem Wohnort?',
        'Berichten Sie kurz über eine Weiterbildung oder ein Projekt, das Ihnen Spaß gemacht hat.',
      ],
      [
        'Beschreiben Sie Vor- und Nachteile von Homeoffice im Arbeitsalltag.',
        'Vergleichen Sie digitales Lernen in Online-Kursen mit Präsenzunterricht.',
        'Erläutern Sie, wie Leihläden oder Tauschbörsen Ressourcen im Stadtteil sparen können.',
        'Stellen Sie dar, warum Praxissemester für Studierende nützlich sind.',
      ],
      [
        'Sollten Innenstädte weitgehend autofrei werden? Begründen Sie Ihre Meinung ausführlich.',
        'Wie lassen sich Klimaschutz und bezahlbares Wohnen in Großstädten vereinbaren?',
        'Welche Verantwortung tragen Medien und Schulen bei der Förderung von Medienkompetenz?',
        'Braucht lebenslanges Lernen mehr staatliche Unterstützung durch Betriebe?',
      ],
    ],
    bullets: [
      ['Klare Antwort und konkretes Beispiel'],
      ['Logischer Aufbau und Redemittel'],
      ['Differenzierte Argumentation und Fazit'],
    ],
    criteria: [
      ['Flüssigkeit', 'Verständlichkeit'],
      ['Wortschatz', 'Grammatik'],
      ['Kohärenz', 'Aussprache'],
    ],
  },
  pt: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Entrevista Oral (PT)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Parte 1 (60s)', 'Parte 2 (90s)', 'Parte 3 (90s)'],
    prompts: [
      [
        'Conte brevemente sobre sua rotina diária e por que você está aprimorando o português.',
        'Descreva um espaço cultural ou praça da sua cidade que você costuma frequentar.',
        'Fale sobre um livro, filme ou exposição em língua portuguesa que chamou sua atenção.',
        'Explique como você organiza seu tempo entre estudos, trabalho e lazer.',
      ],
      [
        'Discuta as vantagens e desvantagens do trabalho híbrido nas empresas atuais.',
        'Analise a importância de hortas comunitárias e feiras locais para a alimentação urbana.',
        'Explique como a integração entre ônibus e metrô impacta a qualidade de vida nas metrópoles.',
        'Compare a leitura em papel com a leitura em dispositivos digitais no cotidiano acadêmico.',
      ],
      [
        'Na sua opinião, como o transporte público gratuito ou integrado impactaria as grandes cidades? Justifique.',
        'De que maneira museus comunitários podem fortalecer a memória local sem perder alcance?',
        'Que políticas públicas garantem maior transparência e continuidade em programas sociais?',
        'Como equilibrar preservação ambiental e desenvolvimento econômico em regiões metropolitanas?',
      ],
    ],
    bullets: [
      ['Resposta direta e exemplo concreto'],
      ['Estrutura lógica e vocabulário adequado'],
      ['Argumentação consistente e conclusão'],
    ],
    criteria: [
      ['Fluência', 'Clareza'],
      ['Vocabulário', 'Gramática'],
      ['Coerência', 'Entonação'],
    ],
  },
  nl: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Spreekvaardigheid (NL)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Deel 1 (60s)', 'Deel 2 (90s)', 'Deel 3 (90s)'],
    prompts: [
      [
        'Vertel iets over je dagelijkse routine en waarom je Nederlands leert.',
        'Beschrijf je favoriete plek in de buurt om te studeren of te ontspannen.',
        'Hoe verplaats je je meestal naar werk of school en waarom?',
        'Vertel kort over een boek, film of cursus die je onlangs interessant vond.',
      ],
      [
        'Bespreek de voor- en nadelen van thuiswerken in een modern bedrijf.',
        'Leg uit hoe buurtbibliotheken mensen helpen bij digitale vaardigheden.',
        'Vergelijk bouwen met circulaire materialen met traditionele bouwmethoden.',
        'Beschrijf hoe zelfsturende teams de zorg in de wijk kunnen verbeteren.',
      ],
      [
        'Vind je dat stadscentra autovrij moeten worden? Licht je mening toe met voorbeelden.',
        'Moet de overheid energiezuinige apparaten extra subsidiëren voor huishoudens?',
        'Hoe kunnen steden zich het beste voorbereiden op extreem zomerweer en hevige regen?',
        'Wat is belangrijker voor werkplezier: kortere werkweken of flexibelere werktijden?',
      ],
    ],
    bullets: [
      ['Direct antwoord en concreet voorbeeld'],
      ['Logische opbouw en passend vocabulaire'],
      ['Onderbouwde mening en conclusie'],
    ],
    criteria: [
      ['Vloeiendheid', 'Duidelijkheid'],
      ['Woordenschat', 'Grammatica'],
      ['Samenhang', 'Uitspraak'],
    ],
  },
  af: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Mondelinge Vaardigheid (AF)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Deel 1 (60s)', 'Deel 2 (90s)', 'Deel 3 (90s)'],
    prompts: [
      [
        'Stel jouself kortliks voor en vertel waarom jy Afrikaans leer.',
        'Beskryf ’n gemeenskapsprojek of park in jou omgewing wat jy waardeer.',
        'Hoe spandeer jy gewoonlik jou naweke om te ontspan?',
        'Vertel van ’n interessante program of boek wat jy onlangs gevolg het.',
      ],
      [
        'Bespreek die voordele en uitdagings van afstandwerk vir jong mense.',
        'Verduidelik waarom sonkragpompe vir kleinboere ’n verskil maak.',
        'Vergelyk studie in jou moedertaal met studie in ’n tweede taal.',
        'Beskryf hoe plaaslike biblioteke studente met toegang tot tegnologie kan help.',
      ],
      [
        'Hoe kan dorpe en stede meer volhoubaar word oor die volgende tien jaar?',
        'Watter rol speel inheemse plantegroei en waterbewaring in stedelike beplanning?',
        'Behoort universiteite meer kursusmateriaal in meerdere landstale aan te bied?',
        'Hoe kan jong joernaliste plaaslike geskiedenis beter bewaar?',
      ],
    ],
    bullets: [
      ['Direkte antwoord en konkrete voorbeeld'],
      ['Logiese struktuur en gepaste woordeskat'],
      ['Goed beredeneerde slotsom'],
    ],
    criteria: [
      ['Vlotheid', 'Duidelikheid'],
      ['Woordeskat', 'Grammatika'],
      ['Samehang', 'Uitspraak'],
    ],
  },
  sv: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Muntlig Färdighet (SV)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Del 1 (60s)', 'Del 2 (90s)', 'Del 3 (90s)'],
    prompts: [
      [
        'Berätta kort om din vardag och varför du studerar svenska.',
        'Beskriv hur du brukar resa till arbete eller studier under olika årstider.',
        'Vilken fritidsaktivitet eller sport skulle du vilja prova och varför?',
        'Berätta om en plats i din stad där människor gärna möts.',
      ],
      [
        'Jämför fördelar och nackdelar med att arbeta hemifrån jämfört med på kontor.',
        'Förklara hur fritidsbanker och återbruk av möbler kan minska konsumtionen.',
        'Beskriv hur språkombud kan hjälpa nyanställda på en arbetsplats.',
        'Diskutera hur vinterväder påverkar kollektivtrafik och cykling.',
      ],
      [
        'Bör städer satsa mer på kollektivtrafik än på nya motorvägar? Motivera ditt svar.',
        'Kan kortare arbetstid i omsorgen leda till både lägre sjukfrånvaro och högre kvalitet?',
        'Vilket ansvar har kommuner för att göra idrott tillgänglig för alla barn?',
        'Hur skapar man en inkluderande arbetskultur för personer med olika modersmål?',
      ],
    ],
    bullets: [
      ['Tydligt svar och konkret exempel'],
      ['Logisk struktur och passande ordförråd'],
      ['Underbyggda argument och slutsats'],
    ],
    criteria: [
      ['Flyt', 'Tydlighet'],
      ['Ordförråd', 'Grammatik'],
      ['Sammanhang', 'Uttal'],
    ],
  },
  nb: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Muntlig Prøve (NB)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Del 1 (60s)', 'Del 2 (90s)', 'Del 3 (90s)'],
    prompts: [
      [
        'Fortell kort om hverdagen din og hvorfor du lærer norsk.',
        'Beskriv en tradisjon eller felles aktivitet i nabolaget ditt, som dugnad.',
        'Hvilke fordeler har det å bo nær naturen eller sjøen?',
        'Fortell om en jobb eller et studieprosjekt du har trivdes godt med.',
      ],
      [
        'Drøft fordeler og ulemper ved hjemmekontor i moderne bedrifter.',
        'Forklar hvordan elektriske ferger og sykkelveier endrer hverdagsreiser.',
        'Beskriv hvordan språkkafeer kan gjøre yrkesfag lettere for nye arbeidstakere.',
        'Sammenlign skriftlig og muntlig kommunikasjon på en arbeidsplass.',
      ],
      [
        'Bør byer satse mer på kollektivtrafikk enn på nye motorveier? Begrunn svaret ditt.',
        'Hvorfor er klarspråk viktig for tilliten mellom borgere og offentlige etater?',
        'Hva trenger industrien for å lykkes med grønn omstilling på lang sikt?',
        'Hvordan kan kommuner best kombinere arbeidsinkludering og språkopplæring?',
      ],
    ],
    bullets: [
      ['Direkte svar og konkret eksempel'],
      ['Logisk oppbygging og fagord'],
      ['Nyansert argumentasjon og konklusjon'],
    ],
    criteria: [
      ['Flyt', 'Tydelighet'],
      ['Ordforråd', 'Grammatikk'],
      ['Sammenheng', 'Uttale'],
    ],
  },
  da: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Mundtlig Prøve (DA)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Del 1 (60s)', 'Del 2 (90s)', 'Del 3 (90s)'],
    prompts: [
      [
        'Fortæl kort om din hverdag, og hvorfor du lærer dansk.',
        'Beskriv et grønt område eller en gårdhave i dit nabolag.',
        'Hvordan foretrækker du at transportere dig i hverdagen?',
        'Fortæl om en kulturoplevelse eller et kursus, der har inspireret dig.',
      ],
      [
        'Diskuter fordele og ulemper ved hjemmearbejde i moderne virksomheder.',
        'Forklar, hvordan fleksible vagtplaner kan øge arbejdsglæden på hospitaler.',
        'Beskriv, hvorfor efteruddannelse i grøn teknologi er vigtig for faglærte.',
        'Sammenlign livet i en storby med livet i en mindre provinsby.',
      ],
      [
        'Bør storbyer prioritere offentlig transport frem for nye motorveje? Begrund din holdning.',
        'Hvordan påvirker tillidsbaseret ledelse kvaliteten i ældreplejen?',
        'Kan samarbejde mellem mindre kulturinstitutioner styrke kulturlivet uden for hovedstaden?',
        'Hvilke tiltag får flere familier til at vælge cykel frem for bil nummer to?',
      ],
    ],
    bullets: [
      ['Direkte svar og konkret eksempel'],
      ['Logisk struktur og præcist ordforråd'],
      ['Nuanceret argumentation og konklusion'],
    ],
    criteria: [
      ['Flydende tale', 'Tydelighed'],
      ['Ordforråd', 'Grammatik'],
      ['Sammenhæng', 'Udtale'],
    ],
  },
  ru: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Устная часть (RU)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Часть 1 (60с)', 'Часть 2 (90с)', 'Часть 3 (90с)'],
    prompts: [
      [
        'Расскажите о своём обычном дне и планах на ближайший месяц.',
        'Опишите культурное место или парк в вашем городе, где вы любите бывать.',
        'Какие книги или фильмы помогают вам изучать русский язык?',
        'Расскажите о традиции общения или чтения, которая вам близка.',
      ],
      [
        'Сравните обучение онлайн и в аудитории: какие у каждого формата плюсы и минусы?',
        'Объясните, как цифровизация архивов и библиотек помогает современным исследователям.',
        'Расскажите о важности акустического комфорта и спокойной среды для учёбы.',
        'Как волонтёрские экскурсии помогают жителям лучше узнать свой город?',
      ],
      [
        'Какую роль, по вашему мнению, играют технологии в сохранении культурного наследия?',
        'Почему восстановление природных экосистем важно не только для животных, но и для климата?',
        'Как города могут сбалансировать историческую застройку и современные потребности жителей?',
        'Нужно ли поощрять бесплатные культурные клубы и лектории на уровне районов?',
      ],
    ],
    bullets: [
      ['Прямой ответ и личный пример'],
      ['Логичная структура и точная лексика'],
      ['Аргументация и взвешенный вывод'],
    ],
    criteria: [
      ['Беглость речи', 'Ясность'],
      ['Словарный запас', 'Грамматика'],
      ['Связность', 'Интонация'],
    ],
  },
  ja: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — 口頭表現 (JA)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['パート1 (60秒)', 'パート2 (90秒)', 'パート3 (90秒)'],
    prompts: [
      [
        '最近興味を持っていることや趣味について1分ほど話してください。',
        'あなたが住んでいる地域の便利な施設や好きな場所を紹介してください。',
        '日本語の勉強を続けるために工夫している習慣があれば教えてください。',
        '最近利用して便利だと思ったサービスについて体験を話してください。',
      ],
      [
        '日本や海外での働き方・学び方の違いについて自分の経験を話してください。',
        '子ども食堂や地域の交流イベントが地域社会に果たす役割について説明してください。',
        '古民家の再生や空き家の活用にはどのようなメリットと課題がありますか。',
        'テレワークが普及したことで、生活リズムや時間の使い方はどう変わりましたか。',
      ],
      [
        'これからの社会でAIと人間はどのように協力すべきだと思いますか。',
        '食品ロスを減らすために、消費者と企業はそれぞれ何ができるでしょうか。',
        '地方移住を増やすためには、どのような生活環境を整える必要があると思いますか。',
        '効率を重視する社会の中で、人との直接のつながりをどう守るべきでしょうか。',
      ],
    ],
    bullets: [
      ['結論と具体的な例'],
      ['論理的な構成と適切な語彙'],
      ['多角的な視点とまとめ'],
    ],
    criteria: [
      ['流暢さ', '明瞭さ'],
      ['語彙力', '文法・敬語'],
      ['一貫性', '発音・イントネーション'],
    ],
  },
  zh: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — 口语表达 (ZH)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['第一部分 (60秒)', '第二部分 (90秒)', '第三部分 (90秒)'],
    prompts: [
      [
        '请用中文介绍一下你的学习目标和日常生活习惯。',
        '说说你家附近的一个公园、书店或社区公共空间。',
        '你平时怎么安排时间来完成学习或工作任务？',
        '分享一次你参加体育活动或文化体验的经历。',
      ],
      [
        '谈谈你对线上工作或学习的看法，举出它的优点和挑战。',
        '结合“社区共享书屋”的例子，说说共享经济给生活带来的变化。',
        '分析城市中心建设“口袋公园”对居民生活和环境的作用。',
        '谈谈非物质文化遗产走进中小学课堂有什么重要意义。',
      ],
      [
        '你认为科技发展如何改变人们未来的沟通方式？请说明理由。',
        '在用地紧张的大城市里，应该如何平衡商业开发与公共绿地？',
        '评价一家现代企业时，为什么不能只看短期的经济利润？',
        '在数字阅读时代，如何鼓励年轻人保持深度阅读的习惯？',
      ],
    ],
    bullets: [
      ['直接回答并举例说明'],
      ['结构清晰、用词准确'],
      ['分析深入、结论明确'],
    ],
    criteria: [
      ['流利度', '清晰度'],
      ['词汇量', '语法'],
      ['连贯性', '声调与语调'],
    ],
  },
  ar: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — المحادثة الشفوية (AR)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['الجزء ١ (٦٠ ثانية)', 'الجزء ٢ (٩٠ ثانية)', 'الجزء ٣ (٩٠ ثانية)'],
    prompts: [
      [
        'تحدّث بإيجاز عن اهتماماتك اليومية وسبب تعلّمك للغة العربية.',
        'صف سوقاً تقليدياً أو مركزاً ثقافياً في مدينتك وما يميزه.',
        'كيف تنظّم وقتك بين العمل أو الدراسة والأنشطة الثقافية؟',
        'تحدّث عن تجربة قراءة أو زيارة معرض أثّرت فيك مؤخراً.',
      ],
      [
        'قارن بين الدراسة التقليدية والتعلّم عبر المنصات الرقمية.',
        'اشرح فوائد الزراعة المائية فوق أسطح المباني في المدن الكبيرة.',
        'كيف تسهم المعاجم الرقمية المفتوحة في توحيد المصطلح العلمي العربي؟',
        'ناقش دور مسارات المشاة والدراجات في تقليل الاعتماد على السيارات الخاصة.',
      ],
      [
        'ما أهم الخطوات التي تقترحها لتطوير المدن المستدامة مستقبلاً؟',
        'لماذا يُعد تطوير بطاريات التخزين حاسماً لنجاح مشاريع الطاقة الشمسية؟',
        'كيف يمكن دعم الحرفيين التقليديين في عصر التجارة الإلكترونية؟',
        'ما الدور الذي ينبغي أن تؤديه المكتبات العامة في تعزيز مهارات البحث لدى الشباب؟',
      ],
    ],
    bullets: [
      ['إجابة مباشرة مع مثال واقعي'],
      ['تنظيم منطقي ومفردات دقيقة'],
      ['حجج متوازنة وخاتمة واضحة'],
    ],
    criteria: [
      ['الطلاقة', 'الوضوح'],
      ['الثروة اللغوية', 'النحو والصرف'],
      ['الترابط', 'النطق السليم'],
    ],
  },
  tr: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — Sözlü Anlatım (TR)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['Bölüm 1 (60 sn)', 'Bölüm 2 (90 sn)', 'Bölüm 3 (90 sn)'],
    prompts: [
      [
        'Günlük rutininizden ve neden Türkçe öğrendiğinizden kısaca bahsedin.',
        'Yaşadığınız mahalledeki bir kütüphaneyi veya parkı ve orada yapılan etkinlikleri anlatın.',
        'Toplu taşıma kullanırken yaşadığınız olumlu veya ilginç bir deneyimi paylaşın.',
        'Türkçe öğrenirken size en çok yardımcı olan çalışma alışkanlığını açıklayın.',
      ],
      [
        'Modern şirketlerde uzaktan çalışmanın avantajlarını ve dezavantajlarını tartışın.',
        'Tarım kooperatiflerinde güneş enerjisi kullanımının çiftçilere sağladığı faydaları açıklayın.',
        'Sözlü tarih arşivlerinin geleneksel el sanatlarını korumadaki rolünü değerlendirin.',
        'Büyük şehirlerde gürültü kirliliğini azaltmak için uygulanabilecek pratik çözümleri karşılaştırın.',
      ],
      [
        'Sizce büyük şehirlerde toplu taşıma daha erişilebilir hâle getirilirse şehir yaşamı nasıl değişir?',
        'Yapay zekâ destekli çeviri araçları yaygınlaştıkça insan çevirmenlerin sorumluluğu nasıl evrilir?',
        'Akademik metinlerde nesnel ve ölçülü bir dil kullanmak bilimsel tartışmayı nasıl etkiler?',
        'Yerel yönetimler ile üniversiteler arasındaki iş birliği toplumsal sorunları nasıl çözebilir?',
      ],
    ],
    bullets: [
      ['Doğrudan yanıt ve somut örnek'],
      ['Mantıklı akış ve uygun söz varlığı'],
      ['Gerekçeli görüş ve sonuç'],
    ],
    criteria: [
      ['Akıcılık', 'Anlaşılırlık'],
      ['Söz Varlığı', 'Dil Bilgisi'],
      ['Tutarlılık', 'Tonlama'],
    ],
  },
  he: {
    title: (exam) => `${exam.examTypeId.toUpperCase()} — הבעה בעל פה (HE)`,
    instructionsPt:
      'Entrevista oral cronometrada em 3 etapas com transcrição automática, análise de fluência/prosódia e envio opcional ao professor.',
    partLabels: ['חלק 1 (60 שניות)', 'חלק 2 (90 שניות)', 'חלק 3 (90 שניות)'],
    prompts: [
      [
        'ספרו בקצרה על השגרה שלכם ומדוע אתם לומדים עברית.',
        'תארו מיזם שכונתי כמו ספריית רחוב או גינה קהילתית שראיתם בעירכם.',
        'איך אתם מעדיפים לנסוע ללימודים או לעבודה ובאילו יתרונות מדובר?',
        'שתפו בחוויית למידה או הרצאה מעניינת שהשתתפתם בה לאחרונה.',
      ],
      [
        'דונו ביתרונות ובחסרונות של עבודה מהבית בחברות מודרניות.',
        'הסבירו כיצד חקלאות עירונית על גגות תורמת גם לסביבה וגם לבניין עצמו.',
        'הציגו פתרונות תחבורה משותפת לאזורי תעשייה ועבודה צפופים.',
        'כיצד ניתן לשמר מבנים היסטוריים כמרכזים חיים עבור הקהילה?',
      ],
      [
        'האם לדעתכם תחבורה ציבורית צריכה להיות חינמית בערים גדולות? נמקו.',
        'אילו כללי שקיפות ואתיקה נדרשים בעת שימוש בנתונים רפואיים למחקר?',
        'מדוע חשוב להבחין בין מתאם סטטיסטי לסיבתיות ישירה במחקר אקדמי?',
        'איזה תפקיד יש לתכנון עירוני ירוק בהתמודדות עם עומסי חום בקיץ?',
      ],
    ],
    bullets: [
      ['תשובה ישירה ודוגמה מוחשית'],
      ['מבנה לוגי ואוצר מילים הולם'],
      ['נימוק מאוזן ומסקנה ברורה'],
    ],
    criteria: [
      ['שטף דיבור', 'בהירות'],
      ['אוצר מילים', 'דקדוק'],
      ['לכידות', 'הגייה ואינטונציה'],
    ],
  },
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
      durationMinutes: Math.max(45, exam.durationMinutes),
      questions,
      speakingTask,
    };
  });
}
