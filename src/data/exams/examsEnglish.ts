/**
 * @file src/data/exams/examsEnglish.ts
 * @description Banco de simulados oficiais cronometrados (English).
 * @exports ENGLISH_MOCK_EXAMS
 */
import type { MockExam } from '../../types/exams';

export const ENGLISH_MOCK_EXAMS: MockExam[] = [
  // =========================================================================
  // IELTS ACADEMIC (Simulations 1-4)
  // =========================================================================
  {
    id: 'ielts-sim-1',
    examTypeId: 'ielts',
    languageCode: 'en',
    simulationNumber: 1,
    title: 'IELTS Academic — Simulado 1: Urban Ecology & Climate',
    targetCefr: 'B2',
    durationMinutes: 35,
    questions: [
      {
        id: 'ielts-sim-1-q1',
        section: 'reading',
        passageTitle: 'Vertical Forests and Urban Microclimates',
        passageText:
          'Over the past decade, architects in Milan, Singapore, and Toronto have integrated thousands of shrubs and medium-sized trees directly into the facades of high-rise residential towers. Far from serving purely aesthetic purposes, these "vertical forests" measurably alter local microclimates. Thermal imaging conducted during peak summer months indicates that vegetated facades can reduce exterior wall surface temperatures by up to 12°C compared with conventional glass-and-concrete towers, thereby lowering indoor air-conditioning demand. However, structural engineers caution that supporting saturated soil beds and wind-exposed canopies requires reinforced cantilevers and specialized irrigation networks, increasing initial construction outlays by roughly 5 to 8 percent.\n\nSince the original installations, facade irrigation has been refined, and hybrid green systems have been tested on twelve aging towers. Early reports indicate measurable cooling during heat waves, though structural teams note that maintenance costs scale with plant density.\n\nThese hybrid systems combine shallow root-bed irrigation with climate-responsive scheduling, delivering only the moisture each plant module requires. Cities such as Oslo and São Paulo have used vertical forest data to refine zoning rules, encouraging developers to retain green coverage rather than surrender rooftop access. Maintenance teams report that modular planting cartridges simplify replacement of individual sections without stripping the entire facade. Still, critics warn that initial procurement costs can discourage municipal retrofits in lower-income districts. Researchers at several universities are testing lightweight felt layers infused with moisture-retaining crystals, which reduce irrigation demand in dry weeks. They also study how façade greenery interacts with airflow around neighboring towers. If results hold across climate zones, vertical forests could become a standard retrofit option rather than a luxury feature, though benefits vary with local humidity, wind patterns, and existing insulation standards.\n\nComparative trials in several climate zones suggest that performance depends strongly on plant selection, substrate depth, and irrigation reliability. On exposed towers, wind protection and facade orientation matter as much as sunlight. Maintenance teams inspect drainage layers, replace failed modules, prune canopy, monitor pests, and adjust watering schedules with seasonal changes. Researchers note that shading windows reduces cooling loads, but shade timing varies with height, neighboring structures, and evergreen versus seasonal foliage.',
        prompt: 'According to the passage, what is one measurable effect of vegetated high-rise facades?',
        options: [
          'They eliminate the need for mechanical air-conditioning entirely.',
          'They significantly lower the surface temperature of exterior walls.',
          'They reduce initial building construction costs by 5 to 8 percent.',
          'They prevent strong winds from reaching upper residential floors.',
        ],
        correctIndex: 1,
        explanation:
          'The passage states that vegetated facades can reduce exterior wall surface temperatures by up to 12°C compared with conventional towers.',
      },
      {
        id: 'ielts-sim-1-q2',
        section: 'reading',
        passageTitle: 'Vertical Forests and Urban Microclimates',
        passageText:
          'Over the past decade, architects in Milan, Singapore, and Toronto have integrated thousands of shrubs and medium-sized trees directly into the facades of high-rise residential towers. Far from serving purely aesthetic purposes, these "vertical forests" measurably alter local microclimates. Thermal imaging conducted during peak summer months indicates that vegetated facades can reduce exterior wall surface temperatures by up to 12°C compared with conventional glass-and-concrete towers, thereby lowering indoor air-conditioning demand. However, structural engineers caution that supporting saturated soil beds and wind-exposed canopies requires reinforced cantilevers and specialized irrigation networks, increasing initial construction outlays by roughly 5 to 8 percent.\n\nSince the original installations, facade irrigation has been refined, and hybrid green systems have been tested on twelve aging towers. Early reports indicate measurable cooling during heat waves, though structural teams note that maintenance costs scale with plant density.\n\nThese hybrid systems combine shallow root-bed irrigation with climate-responsive scheduling, delivering only the moisture each plant module requires. Cities such as Oslo and São Paulo have used vertical forest data to refine zoning rules, encouraging developers to retain green coverage rather than surrender rooftop access. Maintenance teams report that modular planting cartridges simplify replacement of individual sections without stripping the entire facade. Still, critics warn that initial procurement costs can discourage municipal retrofits in lower-income districts. Researchers at several universities are testing lightweight felt layers infused with moisture-retaining crystals, which reduce irrigation demand in dry weeks. They also study how façade greenery interacts with airflow around neighboring towers. If results hold across climate zones, vertical forests could become a standard retrofit option rather than a luxury feature, though benefits vary with local humidity, wind patterns, and existing insulation standards.\n\nComparative trials in several climate zones suggest that performance depends strongly on plant selection, substrate depth, and irrigation reliability. On exposed towers, wind protection and facade orientation matter as much as sunlight. Maintenance teams inspect drainage layers, replace failed modules, prune canopy, monitor pests, and adjust watering schedules with seasonal changes. Researchers note that shading windows reduces cooling loads, but shade timing varies with height, neighboring structures, and evergreen versus seasonal foliage.',
        prompt: 'What reservation do structural engineers express about vertical forests?',
        options: [
          'Residents rarely maintain the plants on private balconies.',
          'Glass-and-concrete towers are more visually appealing in dense cities.',
          'Additional structural reinforcement and irrigation raise upfront costs.',
          'Thermal imaging is unreliable during peak summer months.',
        ],
        correctIndex: 2,
        explanation:
          'Engineers note that reinforced cantilevers and specialized irrigation networks increase initial construction outlays by 5 to 8 percent.',
      },
      {
        id: 'ielts-sim-1-q3',
        section: 'listening',
        audioText:
          'Welcome to the University Sustainability Office briefing. Before you submit your fieldwork proposals for the coastal marsh survey, please note two administrative updates. First, the boat transfer from Pier 4 will depart at 7:15 a.m. sharp rather than 8:00 a.m. due to the low tide schedule. Second, while waterproof boots are provided by the department, every participant must bring their own calibrated salinity meter; we ran out of spare units after last week’s undergraduate trip.',
        audioPlaysLimit: 2,
        prompt: 'Why has the boat departure time been moved to 7:15 a.m.?',
        options: [
          'To allow extra time for distributing waterproof boots.',
          'Because of the timing of the low tide.',
          'Because undergraduate students booked the pier at 8:00 a.m.',
          'To give researchers time to calibrate their salinity meters.',
        ],
        correctIndex: 1,
        explanation:
          'The speaker explicitly mentions that the boat will depart at 7:15 a.m. sharp "due to the low tide schedule."',
      },
      {
        id: 'ielts-sim-1-q4',
        section: 'listening',
        audioText:
          'Welcome to the University Sustainability Office briefing. Before you submit your fieldwork proposals for the coastal marsh survey, please note two administrative updates. First, the boat transfer from Pier 4 will depart at 7:15 a.m. sharp rather than 8:00 a.m. due to the low tide schedule. Second, while waterproof boots are provided by the department, every participant must bring their own calibrated salinity meter; we ran out of spare units after last week’s undergraduate trip.',
        audioPlaysLimit: 2,
        prompt: 'Which item must participants supply themselves?',
        options: [
          'Waterproof boots',
          'Fieldwork proposal forms',
          'Pier 4 boarding passes',
          'A calibrated salinity meter',
        ],
        correctIndex: 3,
        explanation:
          'Boots are provided by the department, but every participant must bring their own calibrated salinity meter.',
      },
      {
        id: 'ielts-sim-1-q5',
        section: 'language_use',
        prompt: 'Choose the most accurate academic collocation to complete the sentence: "The longitudinal study _____ compelling evidence that early wetland restoration mitigates seasonal flooding."',
        options: [
          'yielded',
          'manufactured',
          'performed',
          'insisted',
        ],
        correctIndex: 0,
        explanation:
          '"Yielded evidence" is a standard formal academic collocation meaning produced or provided evidence.',
      },
      {
        id: 'ielts-sim-1-q6',
        section: 'language_use',
        prompt: 'Select the grammatically correct sentence for an IELTS Task 2 essay:',
        options: [
          'Not only urban trees absorb carbon, but they also cool pavements.',
          'Not only do urban trees absorb carbon, but they also cool pavements.',
          'Not only urban trees do absorb carbon, they also cool pavements.',
          'Urban trees not only absorbing carbon, but also cooling pavements.',
        ],
        correctIndex: 1,
        explanation:
          'When "Not only" begins a clause, subject-auxiliary inversion ("do urban trees absorb") is required.',
      },
    ],
    writingTask: {
      prompt:
        'IELTS Writing Task 2: In many rapidly growing cities, green spaces are being replaced by commercial and residential developments. Do the advantages of urban expansion outweigh the disadvantages of losing public parks? Give reasons for your answer and include relevant examples.',
      minWords: 150,
      rubricCriteria: [
        'Clear thesis addressing whether advantages outweigh disadvantages',
        'Coherent paragraphing with topic sentences and linking devices',
        'Appropriate academic register and lexical variety',
        'Accurate complex sentence structures',
      ],
      expectedKeywords: ['urban', 'green spaces', 'development', 'public health', 'infrastructure', 'balance'],
      modelAnswer:
        'Rapid urbanization has placed unprecedented pressure on municipal land, often resulting in the conversion of public parks into housing and commercial complexes. While expanding urban infrastructure offers undeniable economic benefits, I believe the long-term disadvantages of losing green spaces far outweigh these short-term gains.\n\nOn the one hand, constructing new residential towers and business districts addresses acute housing shortages and stimulates local employment. Compact, high-density development can also shorten commuting distances when paired with reliable public transit. Nevertheless, these advantages are severely undermined if cities become inhospitable environments.\n\nPublic parks play an irreplaceable role in regulating urban temperatures, absorbing stormwater, and supporting residents’ mental well-being. Without accessible green corridors, cities suffer from intensified heat-island effects and rising healthcare costs linked to sedentary lifestyles. Therefore, municipal planners should prioritize brownfield redevelopment and vertical growth rather than sacrificing vital ecological spaces. Such losses, once irreversible, cannot be truly offset by short-term commercial gains alone.',
    },
  },
  {
    id: 'ielts-sim-2',
    examTypeId: 'ielts',
    languageCode: 'en',
    simulationNumber: 2,
    title: 'IELTS Academic — Simulado 2: Cognitive Science & Memory',
    targetCefr: 'C1',
    durationMinutes: 35,
    questions: [
      {
        id: 'ielts-sim-2-q1',
        section: 'reading',
        passageTitle: 'The Spacing Effect in Long-Term Retention',
        passageText:
          'Since Hermann Ebbinghaus first plotted forgetting curves in the late nineteenth century, cognitive psychologists have repeatedly demonstrated that distributing study sessions over time—known as the spacing effect—produces markedly superior recall compared with massed practice, or "cramming." Recent neuroimaging research clarifies why this occurs: when learners retrieve information after a partial delay, the hippocampus must reconstruct neural pathways under mild difficulty, strengthening synaptic consolidation. Conversely, immediate repetition relies heavily on short-term working memory, creating an illusion of mastery that dissipates rapidly once testing is postponed by several weeks.\n\nUnderstanding this striking divergence requires distinguishing carefully between retrieval strength—how effortlessly a fact or procedure comes to mind in the immediate moment—and storage strength, which reflects how deeply that memory trace is anchored within long-term cortical networks. During an intense overnight review session, vocabulary lists, anatomical terms, or historical dates feel reassuringly accessible simply because they remain freshly primed in working memory, much like an unfamiliar telephone number repeated silently until dialed. That temporary processing fluency seduces students into ending their preparation far too early. Once attention inevitably shifts to other coursework, however, unchallenged traces decay steeply. By contrast, allowing partial forgetting to occur between practice episodes compels the brain to search actively for contextual cues upon re-encountering the material—a productive cognitive struggle that signals neural circuits to stabilize and integrate the memory for durable long-term recall.\n\nEmpirical trials conducted across medical schools, intensive foreign-language institutes, and commercial aviation simulators consistently verify this robust advantage even when total cumulative study hours remain strictly identical. Learners who divide six hours of focused practice across twelve brief sessions spaced over an entire month routinely outperform peers who invest six unbroken hours immediately prior to a high-stakes examination. Crucially, the most effective intervals follow an expanding rhythm rather than a rigid timetable: progressive review schedules—revisiting material after one day, then four days, then two weeks, and finally one month—yield significantly greater retention than fixed daily drills, because each successful act of retrieval occurs just before the fading memory slips beyond reach. Neuroimaging scans further show that interleaved practice across related topics strengthens cross-network associations, allowing learners to apply concepts flexibly rather than merely reciting memorized definitions verbatim.\n\nDespite overwhelming experimental consensus spanning more than a century, massed practice remains deeply entrenched in formal education largely because of how examinations are scheduled and how effort feels subjectively to learners. Cramming delivers immediate emotional confidence and satisfies looming assignment deadlines, whereas spaced retrieval feels noticeably slower, more halting, and more frustrating in the moment precisely because reconstructing faint traces requires genuine mental exertion. Students routinely misinterpret that momentary friction as a sign of poor learning, even when objective delayed testing proves the exact opposite. Similarly, instructors often hesitate to introduce spaced cumulative reviews for fear of lower short-term satisfaction scores. When educators replace isolated high-stakes midterms with cumulative, low-stakes diagnostic quizzes distributed thoughtfully across an entire semester, they align classroom incentives directly with the biology of synaptic consolidation, transforming desirable difficulty from an unwelcome obstacle into a dependable lifelong learning habit.',
        prompt: 'Why does "cramming" create a false sense of competence according to the passage?',
        options: [
          'It overstimulates the hippocampus during sleep.',
          'It depends on working memory rather than deep synaptic consolidation.',
          'It completely eliminates forgetting curves within a few days.',
          'It prevents learners from using neuroimaging feedback.',
        ],
        correctIndex: 1,
        explanation:
          'Immediate repetition relies on short-term working memory, creating an illusion of mastery that fades when testing is delayed.',
      },
      {
        id: 'ielts-sim-2-q2',
        section: 'reading',
        passageTitle: 'The Spacing Effect in Long-Term Retention',
        passageText:
          'Since Hermann Ebbinghaus first plotted forgetting curves in the late nineteenth century, cognitive psychologists have repeatedly demonstrated that distributing study sessions over time—known as the spacing effect—produces markedly superior recall compared with massed practice, or "cramming." Recent neuroimaging research clarifies why this occurs: when learners retrieve information after a partial delay, the hippocampus must reconstruct neural pathways under mild difficulty, strengthening synaptic consolidation. Conversely, immediate repetition relies heavily on short-term working memory, creating an illusion of mastery that dissipates rapidly once testing is postponed by several weeks.\n\nUnderstanding this striking divergence requires distinguishing carefully between retrieval strength—how effortlessly a fact or procedure comes to mind in the immediate moment—and storage strength, which reflects how deeply that memory trace is anchored within long-term cortical networks. During an intense overnight review session, vocabulary lists, anatomical terms, or historical dates feel reassuringly accessible simply because they remain freshly primed in working memory, much like an unfamiliar telephone number repeated silently until dialed. That temporary processing fluency seduces students into ending their preparation far too early. Once attention inevitably shifts to other coursework, however, unchallenged traces decay steeply. By contrast, allowing partial forgetting to occur between practice episodes compels the brain to search actively for contextual cues upon re-encountering the material—a productive cognitive struggle that signals neural circuits to stabilize and integrate the memory for durable long-term recall.\n\nEmpirical trials conducted across medical schools, intensive foreign-language institutes, and commercial aviation simulators consistently verify this robust advantage even when total cumulative study hours remain strictly identical. Learners who divide six hours of focused practice across twelve brief sessions spaced over an entire month routinely outperform peers who invest six unbroken hours immediately prior to a high-stakes examination. Crucially, the most effective intervals follow an expanding rhythm rather than a rigid timetable: progressive review schedules—revisiting material after one day, then four days, then two weeks, and finally one month—yield significantly greater retention than fixed daily drills, because each successful act of retrieval occurs just before the fading memory slips beyond reach. Neuroimaging scans further show that interleaved practice across related topics strengthens cross-network associations, allowing learners to apply concepts flexibly rather than merely reciting memorized definitions verbatim.\n\nDespite overwhelming experimental consensus spanning more than a century, massed practice remains deeply entrenched in formal education largely because of how examinations are scheduled and how effort feels subjectively to learners. Cramming delivers immediate emotional confidence and satisfies looming assignment deadlines, whereas spaced retrieval feels noticeably slower, more halting, and more frustrating in the moment precisely because reconstructing faint traces requires genuine mental exertion. Students routinely misinterpret that momentary friction as a sign of poor learning, even when objective delayed testing proves the exact opposite. Similarly, instructors often hesitate to introduce spaced cumulative reviews for fear of lower short-term satisfaction scores. When educators replace isolated high-stakes midterms with cumulative, low-stakes diagnostic quizzes distributed thoughtfully across an entire semester, they align classroom incentives directly with the biology of synaptic consolidation, transforming desirable difficulty from an unwelcome obstacle into a dependable lifelong learning habit.',
        prompt: 'In the context of the passage, the word "dissipates" is closest in meaning to:',
        options: [
          'accelerates',
          'stabilizes',
          'fades away',
          'multiplies',
        ],
        correctIndex: 2,
        explanation:
          '"Dissipates rapidly" means disappears or fades away quickly.',
      },
      {
        id: 'ielts-sim-2-q3',
        section: 'listening',
        audioText:
          'Tutor: So Maya, how is your dissertation literature review progressing? Maya: Well, Dr. Patel, I initially planned to compare bilingualism effects in both children and older adults, but after reading forty papers, I realized the scope is far too broad for a ten-thousand-word thesis. Tutor: That’s a sensible realization. Narrowing it to executive function in older bilinguals will let you critique the methodology of the three landmark studies in real depth.',
        audioPlaysLimit: 2,
        prompt: 'Why did Maya decide to modify her dissertation plan?',
        options: [
          'She could not find enough published papers on older adults.',
          'Dr. Patel instructed her to shorten the word count.',
          'Her original comparison was too wide for the thesis length.',
          'The three landmark studies were retracted.',
        ],
        correctIndex: 2,
        explanation:
          'Maya realized the scope of comparing both age groups was "far too broad for a ten-thousand-word thesis."',
      },
      {
        id: 'ielts-sim-2-q4',
        section: 'listening',
        audioText:
          'Tutor: So Maya, how is your dissertation literature review progressing? Maya: Well, Dr. Patel, I initially planned to compare bilingualism effects in both children and older adults, but after reading forty papers, I realized the scope is far too broad for a ten-thousand-word thesis. Tutor: That’s a sensible realization. Narrowing it to executive function in older bilinguals will let you critique the methodology of the three landmark studies in real depth.',
        audioPlaysLimit: 2,
        prompt: 'What does Dr. Patel suggest Maya will now be able to do?',
        options: [
          'Examine the research methods of key studies more thoroughly.',
          'Finish her literature review without reading further papers.',
          'Conduct original neuroimaging experiments on children.',
          'Expand her thesis beyond ten thousand words.',
        ],
        correctIndex: 0,
        explanation:
          'Dr. Patel says narrowing the topic will let her "critique the methodology of the three landmark studies in real depth."',
      },
      {
        id: 'ielts-sim-2-q5',
        section: 'language_use',
        prompt: 'Complete the sentence with the most appropriate hedging expression: "The correlation between sleep deprivation and error rates _____ that shift schedules should be reconsidered."',
        options: [
          'proves beyond any doubt',
          'strongly suggests',
          'forces everyone to agree',
          'is totally obvious',
        ],
        correctIndex: 1,
        explanation:
          'Academic writing in IELTS favors cautious hedging such as "strongly suggests" over absolute claims.',
      },
      {
        id: 'ielts-sim-2-q6',
        section: 'language_use',
        prompt: 'Choose the correct preposition: "The researchers remained skeptical _____ the self-reported survey data."',
        options: [
          'of',
          'to',
          'for',
          'at',
        ],
        correctIndex: 0,
        explanation:
          'The adjective "skeptical" collocates with "of" (or "about"), not "to", "for", or "at".',
      },
    ],
    writingTask: {
      prompt:
        'IELTS Writing Task 1 (Academic Summary): Summarize a report comparing university library usage across three formats (print books, e-books, and quiet study rooms) between 2015 and 2025, noting that e-book downloads tripled while print borrowing declined by half and study room bookings rose steadily.',
      minWords: 150,
      rubricCriteria: [
        'Clear overview paragraph highlighting main trends',
        'Accurate reporting of proportions and comparisons without personal opinion',
        'Varied verbs and nouns of change (tripled, declined, surged)',
        'Cohesive sequencing',
      ],
      expectedKeywords: ['overview', 'e-books', 'print', 'study rooms', 'decline', 'contrast'],
      modelAnswer:
        'The data illustrates marked shifts in how university students utilized library resources between 2015 and 2025 across three primary categories: print books, e-books, and quiet study rooms.\n\nOverall, digital consumption and physical workspace demand expanded substantially, whereas traditional print borrowing experienced a pronounced downturn. E-book downloads recorded the sharpest growth, tripling over the ten-year period to become the dominant reading format by 2025.\n\nIn stark contrast, print book loans fell by approximately fifty percent over the same decade, reflecting a broader transition toward portable digital texts. Meanwhile, demand for quiet study rooms demonstrated consistent upward momentum, rising steadily each year despite the shift away from physical collections. This divergence indicates that modern academic libraries increasingly function as collaborative and quiet study hubs rather than solely as repositories for printed volumes. Taken together, the figures suggest that future library planning should expand digital collections while preserving dedicated, physically separate quiet study space.',
    },
  },
  {
    id: 'ielts-sim-3',
    examTypeId: 'ielts',
    languageCode: 'en',
    simulationNumber: 3,
    title: 'IELTS Academic — Simulado 3: Global Supply & Automation',
    targetCefr: 'B2',
    durationMinutes: 35,
    questions: [
      {
        id: 'ielts-sim-3-q1',
        section: 'reading',
        passageTitle: 'Port Automation and Maritime Logistics',
        passageText:
          'Modern container terminals increasingly rely on automated guided vehicles (AGVs) and remote-controlled gantry cranes to transfer cargo from vessels to rail yards. Proponents point out that automated terminals operate continuously with minimal lighting and predictable turnaround times, reducing vessel idling emissions. Yet labor economists observe that the transition is rarely frictionless: retrofitting legacy ports demands massive capital expenditure, and smaller ports often struggle to justify the investment when cargo volumes fluctuate seasonally.\n\nAt major international shipping hubs such as Rotterdam, Singapore, and Qingdao, driverless battery-powered carriers glide smoothly along embedded magnetic grids, following central software schedules updated in real time. Because towering quay cranes and yard vehicles coordinate speeds down to the second, shipping containers spend far less time stacked in temporary holding lanes waiting for pickup. That operational precision lowers auxiliary engine fuel burned by massive container ships waiting offshore and cuts diesel exhaust from road trucks queuing inside terminal gates. For coastal cities facing strict municipal air-quality targets, reduced idling is a compelling environmental advantage.\n\nNevertheless, maritime analysts warn against treating full terminal automation as a universal blueprint. Converting an older harbor requires reinforcing aging concrete quays, installing high-speed wireless networks, and retraining experienced crane operators to supervise multiple video feeds from climate-controlled control rooms. For regional ports whose traffic surges briefly around summer agricultural exports and drops sharply in winter, expensive robotic fleets risk sitting half-idle for months at a time. In such settings, targeted upgrades—such as digital truck-appointment systems and hybrid electric cranes—often deliver stronger financial returns without upending local employment overnight.\n\nDockworker unions also raise practical questions about safety oversight, equipment maintenance, and long-term career pathways. While remote cabins spare operators from climbing high above swaying vessels during fierce winter storms, shrinking ground crews gradually reshape hiring across surrounding maritime towns. The most resilient port strategies combine selective automation with transparent worker retraining programs and realistic multi-year cargo forecasts.',
        prompt: 'What environmental benefit of automated terminals is mentioned in the passage?',
        options: [
          'They eliminate the need for rail yards near ports.',
          'They reduce emissions caused by waiting ships.',
          'They recycle old gantry cranes into electric vehicles.',
          'They increase seasonal cargo volumes.',
        ],
        correctIndex: 1,
        explanation:
          'Predictable turnaround times reduce "vessel idling emissions."',
      },
      {
        id: 'ielts-sim-3-q2',
        section: 'reading',
        passageTitle: 'Port Automation and Maritime Logistics',
        passageText:
          'Modern container terminals increasingly rely on automated guided vehicles (AGVs) and remote-controlled gantry cranes to transfer cargo from vessels to rail yards. Proponents point out that automated terminals operate continuously with minimal lighting and predictable turnaround times, reducing vessel idling emissions. Yet labor economists observe that the transition is rarely frictionless: retrofitting legacy ports demands massive capital expenditure, and smaller ports often struggle to justify the investment when cargo volumes fluctuate seasonally.\n\nAt major international shipping hubs such as Rotterdam, Singapore, and Qingdao, driverless battery-powered carriers glide smoothly along embedded magnetic grids, following central software schedules updated in real time. Because towering quay cranes and yard vehicles coordinate speeds down to the second, shipping containers spend far less time stacked in temporary holding lanes waiting for pickup. That operational precision lowers auxiliary engine fuel burned by massive container ships waiting offshore and cuts diesel exhaust from road trucks queuing inside terminal gates. For coastal cities facing strict municipal air-quality targets, reduced idling is a compelling environmental advantage.\n\nNevertheless, maritime analysts warn against treating full terminal automation as a universal blueprint. Converting an older harbor requires reinforcing aging concrete quays, installing high-speed wireless networks, and retraining experienced crane operators to supervise multiple video feeds from climate-controlled control rooms. For regional ports whose traffic surges briefly around summer agricultural exports and drops sharply in winter, expensive robotic fleets risk sitting half-idle for months at a time. In such settings, targeted upgrades—such as digital truck-appointment systems and hybrid electric cranes—often deliver stronger financial returns without upending local employment overnight.\n\nDockworker unions also raise practical questions about safety oversight, equipment maintenance, and long-term career pathways. While remote cabins spare operators from climbing high above swaying vessels during fierce winter storms, shrinking ground crews gradually reshape hiring across surrounding maritime towns. The most resilient port strategies combine selective automation with transparent worker retraining programs and realistic multi-year cargo forecasts.',
        prompt: 'Why might smaller ports hesitate to adopt full automation?',
        options: [
          'Automated vehicles cannot operate without bright lighting.',
          'High upfront costs are hard to recover with variable cargo traffic.',
          'Rail yards refuse to accept automated cargo transfers.',
          'Labor economists prohibit retrofitting legacy ports.',
        ],
        correctIndex: 1,
        explanation:
          'Retrofitting requires massive capital expenditure, which is difficult to justify when cargo volumes fluctuate seasonally.',
      },
      {
        id: 'ielts-sim-3-q3',
        section: 'listening',
        audioText:
          'Good morning, everyone. Today’s industrial engineering seminar will examine warehouse ergonomics. Before we review the case study from Rotterdam, I want to clarify one point from Tuesday’s reading: wearable exoskeletons are not designed to let workers lift heavier loads than safety regulations permit. Rather, their primary purpose is to reduce cumulative lower-back strain during repetitive bending tasks.',
        audioPlaysLimit: 2,
        prompt: 'What is the main purpose of wearable exoskeletons according to the lecturer?',
        options: [
          'To allow workers to exceed legal weight limits.',
          'To replace automated guided vehicles in Rotterdam.',
          'To lessen repetitive strain on the lower back.',
          'To speed up Tuesday’s reading assignments.',
        ],
        correctIndex: 2,
        explanation:
          'The lecturer clarifies their primary purpose is "to reduce cumulative lower-back strain during repetitive bending tasks."',
      },
      {
        id: 'ielts-sim-3-q4',
        section: 'listening',
        audioText:
          'Good morning, everyone. Today’s industrial engineering seminar will examine warehouse ergonomics. Before we review the case study from Rotterdam, I want to clarify one point from Tuesday’s reading: wearable exoskeletons are not designed to let workers lift heavier loads than safety regulations permit. Rather, their primary purpose is to reduce cumulative lower-back strain during repetitive bending tasks.',
        audioPlaysLimit: 2,
        prompt: 'What does the lecturer imply about safety regulations?',
        options: [
          'They should be abolished once exoskeletons are introduced.',
          'Maximum permitted load limits still apply when wearing exoskeletons.',
          'Rotterdam warehouses have different weight laws.',
          'Exoskeletons are banned under current safety regulations.',
        ],
        correctIndex: 1,
        explanation:
          'Exoskeletons are not designed to let workers lift heavier loads than safety regulations permit.',
      },
      {
        id: 'ielts-sim-3-q5',
        section: 'language_use',
        prompt: 'Choose the best linker to show contrast: "_____ the high initial cost of automated cranes, long-term operating expenses fell by twenty percent."',
        options: [
          'Although',
          'Despite',
          'Whereas',
          'However',
        ],
        correctIndex: 1,
        explanation:
          '"Despite" is followed by a noun phrase ("the high initial cost..."), whereas "Although" and "Whereas" require a full clause.',
      },
      {
        id: 'ielts-sim-3-q6',
        section: 'language_use',
        prompt: 'Select the correct passive reporting structure: "Global shipping delays _____ to ease gradually over the next two quarters."',
        options: [
          'are expected',
          'expecting',
          'have expect',
          'are expect',
        ],
        correctIndex: 0,
        explanation:
          '"Are expected to ease" is the standard passive reporting structure.',
      },
    ],
    writingTask: {
      prompt:
        'IELTS Writing Task 2: Automation and artificial intelligence are transforming manufacturing and logistics. Some argue this will create widespread unemployment, while others believe it will generate higher-skilled jobs. Discuss both views and give your own opinion.',
      minWords: 150,
      rubricCriteria: [
        'Balanced discussion of both viewpoints',
        'Clear personal position stated and supported',
        'Cohesive transitions between contrasting ideas',
        'Precise vocabulary related to employment and technology',
      ],
      expectedKeywords: ['automation', 'employment', 'reskilling', 'productivity', 'workforce', 'transition'],
      modelAnswer:
        'The rapid integration of automation and artificial intelligence into manufacturing and logistics has sparked intense debate regarding the future of work. While some fear widespread job displacement, others contend that technological progress will cultivate higher-skilled roles.\n\nThose who anticipate rising unemployment point out that routine tasks—such as sorting parcels or assembling standardized components—are increasingly performed faster and more cheaply by machines. Without targeted intervention, workers in these sectors face prolonged economic insecurity.\n\nConversely, optimists emphasize that automation boosts industrial productivity, which in turn creates demand for technicians, data analysts, and maintenance specialists. Historically, technological revolutions have reshaped rather than eliminated labor markets. In my view, whether automation yields net benefits depends primarily on public and corporate investment in continuous reskilling programs, ensuring displaced workers can transition into emerging technical roles. Governments that fund accessible retraining early will therefore shape whether this far-reaching transition is truly remembered as liberation or dislocation.',
    },
  },
  {
    id: 'ielts-sim-4',
    examTypeId: 'ielts',
    languageCode: 'en',
    simulationNumber: 4,
    title: 'IELTS Academic — Simulado 4: Cultural Heritage & Museums',
    targetCefr: 'C1',
    durationMinutes: 35,
    questions: [
      {
        id: 'ielts-sim-4-q1',
        section: 'reading',
        passageTitle: 'Digitizing Fragile Manuscripts',
        passageText:
          'Multispectral imaging has revolutionized the study of medieval palimpsests—parchments whose original ink was scraped off so the sheets could be reused. By illuminating manuscripts with narrow bands of ultraviolet and infrared light, conservators can render faded undertext legible without subjecting the artifact to invasive chemical reagents. Equally important, open-access digital repositories enable scholars worldwide to examine high-resolution scans simultaneously, dramatically reducing the physical handling that accelerates parchment degradation.\n\nBefore non-destructive optical benches matured in the late twentieth century, nineteenth-century philologists frequently resorted to harsh chemical tinctures to coax erased script back into visibility. Because animal-skin parchment was costly and scarce throughout the medieval Mediterranean, scribes routinely washed or abraded older treatises to copy religious homilies or administrative ledgers onto the same valuable leaves. Attempting to reverse that erasure, early scholars painted concentrated oak-gall solutions or ammonium sulfide across damaged folios. While those reagents briefly darkened residual iron traces embedded deep inside the parchment, they often stained entire pages dark brown or corroded surrounding collagen fibers within just a few decades. Modern multispectral photography eliminates that irreversible historical trade-off. Precision cameras positioned beneath cool light-emitting diodes capture dozens of calibrated exposures across narrow spectral wavelengths invisible to the human eye, exploiting subtle physical differences in how residual iron-gall undertext and later soot-based inks absorb, reflect, or fluoresce under carefully controlled illumination.\n\nRaw optical captures, however, rarely reveal lost prose cleanly on their own; computational post-processing is equally decisive in recovering damaged texts. Imaging scientists apply multivariate statistical algorithms such as principal component analysis to isolate overlapping layers of writing, mathematically suppressing the bold upper medieval script so faint geometric diagrams, early musical notation, or classical philosophical fragments emerge in crisp false color. Even crease shadows, mold stains, and wormholes must be separated digitally from genuine pen strokes before philologists can establish reliable letterforms. Through this painstaking collaborative workflow, interdisciplinary teams examining the celebrated Archimedes Palimpsest recovered previously unknown treatises on hydrostatics, mechanics, and early combinatorics alongside ancient commentaries hidden for nearly a millennium beneath Byzantine liturgical prayers. Subsequent imaging campaigns at European and Middle Eastern monastic libraries have similarly uncovered lost medical recipes, Roman legal codes, and early Syriac translations of classical Greek philosophy that historians once feared were permanently erased.\n\nEqually transformative is what unfolds once digital image capture concludes inside the conservation laboratory. Historically, inspecting a fragile medieval codex demanded scarce travel grants, months of formal curatorial clearance, and direct exposure to fluctuating ambient humidity inside crowded library reading rooms, where even gently turning a stiff vellum leaf risked flaking gilded decoration or tearing brittle marginal edges. Standardizing open metadata protocols and interoperable image viewers now allows paleographers across continents to compare minute letterforms side by side, zoom effortlessly into microscopic scraper marks, and publish collaborative transcriptions without ever removing a delicate volume from climate-controlled archival storage. Long-term physical preservation and broad scholarly access, long regarded by librarians as competing imperatives, have finally become mutually reinforcing through disciplined optical stewardship.',
        prompt: 'How does multispectral imaging protect fragile manuscripts?',
        options: [
          'It coats parchment with protective chemical reagents.',
          'It reveals hidden text non-invasively and reduces physical handling.',
          'It restores the original medieval ink to the surface.',
          'It restricts access to a small group of conservators.',
        ],
        correctIndex: 1,
        explanation:
          'It avoids invasive chemical reagents and, combined with digital repositories, reduces physical handling.',
      },
      {
        id: 'ielts-sim-4-q2',
        section: 'reading',
        passageTitle: 'Digitizing Fragile Manuscripts',
        passageText:
          'Multispectral imaging has revolutionized the study of medieval palimpsests—parchments whose original ink was scraped off so the sheets could be reused. By illuminating manuscripts with narrow bands of ultraviolet and infrared light, conservators can render faded undertext legible without subjecting the artifact to invasive chemical reagents. Equally important, open-access digital repositories enable scholars worldwide to examine high-resolution scans simultaneously, dramatically reducing the physical handling that accelerates parchment degradation.\n\nBefore non-destructive optical benches matured in the late twentieth century, nineteenth-century philologists frequently resorted to harsh chemical tinctures to coax erased script back into visibility. Because animal-skin parchment was costly and scarce throughout the medieval Mediterranean, scribes routinely washed or abraded older treatises to copy religious homilies or administrative ledgers onto the same valuable leaves. Attempting to reverse that erasure, early scholars painted concentrated oak-gall solutions or ammonium sulfide across damaged folios. While those reagents briefly darkened residual iron traces embedded deep inside the parchment, they often stained entire pages dark brown or corroded surrounding collagen fibers within just a few decades. Modern multispectral photography eliminates that irreversible historical trade-off. Precision cameras positioned beneath cool light-emitting diodes capture dozens of calibrated exposures across narrow spectral wavelengths invisible to the human eye, exploiting subtle physical differences in how residual iron-gall undertext and later soot-based inks absorb, reflect, or fluoresce under carefully controlled illumination.\n\nRaw optical captures, however, rarely reveal lost prose cleanly on their own; computational post-processing is equally decisive in recovering damaged texts. Imaging scientists apply multivariate statistical algorithms such as principal component analysis to isolate overlapping layers of writing, mathematically suppressing the bold upper medieval script so faint geometric diagrams, early musical notation, or classical philosophical fragments emerge in crisp false color. Even crease shadows, mold stains, and wormholes must be separated digitally from genuine pen strokes before philologists can establish reliable letterforms. Through this painstaking collaborative workflow, interdisciplinary teams examining the celebrated Archimedes Palimpsest recovered previously unknown treatises on hydrostatics, mechanics, and early combinatorics alongside ancient commentaries hidden for nearly a millennium beneath Byzantine liturgical prayers. Subsequent imaging campaigns at European and Middle Eastern monastic libraries have similarly uncovered lost medical recipes, Roman legal codes, and early Syriac translations of classical Greek philosophy that historians once feared were permanently erased.\n\nEqually transformative is what unfolds once digital image capture concludes inside the conservation laboratory. Historically, inspecting a fragile medieval codex demanded scarce travel grants, months of formal curatorial clearance, and direct exposure to fluctuating ambient humidity inside crowded library reading rooms, where even gently turning a stiff vellum leaf risked flaking gilded decoration or tearing brittle marginal edges. Standardizing open metadata protocols and interoperable image viewers now allows paleographers across continents to compare minute letterforms side by side, zoom effortlessly into microscopic scraper marks, and publish collaborative transcriptions without ever removing a delicate volume from climate-controlled archival storage. Long-term physical preservation and broad scholarly access, long regarded by librarians as competing imperatives, have finally become mutually reinforcing through disciplined optical stewardship.',
        prompt: 'What is a "palimpsest" as defined in the passage?',
        options: [
          'A type of ultraviolet lamp used in archives.',
          'A digital repository for high-resolution scans.',
          'A reused parchment whose earlier writing was erased.',
          'A chemical reagent that preserves medieval ink.',
        ],
        correctIndex: 2,
        explanation:
          'The passage defines palimpsests as "parchments whose original ink was scraped off so the sheets could be reused."',
      },
      {
        id: 'ielts-sim-4-q3',
        section: 'listening',
        audioText:
          'Curator: Thanks for calling the National Archive Visitor Desk. Please remember that while general admission to the Silver Gallery is free, entry to the Map Room requires a timed pass booked online at least 24 hours in advance. Also, photography without flash is permitted in the sculpture hall, whereas no cameras of any kind are allowed inside the Map Room due to light-sensitivity rules.',
        audioPlaysLimit: 2,
        prompt: 'What is required to visit the Map Room?',
        options: [
          'A paid ticket purchased at the desk.',
          'An online timed pass reserved at least a day ahead.',
          'Special permission to use flash photography.',
          'Membership in the National Archive.',
        ],
        correctIndex: 1,
        explanation:
          'Entry to the Map Room requires "a timed pass booked online at least 24 hours in advance."',
      },
      {
        id: 'ielts-sim-4-q4',
        section: 'listening',
        audioText:
          'Curator: Thanks for calling the National Archive Visitor Desk. Please remember that while general admission to the Silver Gallery is free, entry to the Map Room requires a timed pass booked online at least 24 hours in advance. Also, photography without flash is permitted in the sculpture hall, whereas no cameras of any kind are allowed inside the Map Room due to light-sensitivity rules.',
        audioPlaysLimit: 2,
        prompt: 'Where is non-flash photography permitted?',
        options: [
          'Inside the Map Room',
          'In the sculpture hall',
          'Only at the Visitor Desk',
          'Nowhere in the building',
        ],
        correctIndex: 1,
        explanation:
          'Photography without flash is permitted in the sculpture hall.',
      },
      {
        id: 'ielts-sim-4-q5',
        section: 'language_use',
        prompt: 'Choose the most appropriate inverted conditional: "_____ earlier, the archival parchment might have suffered irreversible mold damage."',
        options: [
          'Had the climate controls not been repaired',
          'If the climate controls were not repaired',
          'Were the climate controls not repaired',
          'Did the climate controls not repair',
        ],
        correctIndex: 0,
        explanation:
          '"Had the climate controls not been repaired" is the formal third-conditional inversion matching "might have suffered."',
      },
      {
        id: 'ielts-sim-4-q6',
        section: 'language_use',
        prompt: 'Select the word that best fits: "The museum’s decision to _____ admission fees led to a 30% surge in weekend visitors."',
        options: [
          'waive',
          'wave',
          'forbid',
          'compel',
        ],
        correctIndex: 0,
        explanation:
          '"Waive" means to refrain from insisting on or charging a fee.',
      },
    ],
    writingTask: {
      prompt:
        'IELTS Writing Task 2: Some people believe that national museums should be free for all visitors, funded entirely by taxpayers, while others think charging an entrance fee is necessary to maintain collections. Discuss both sides and give your opinion.',
      minWords: 150,
      rubricCriteria: [
        'Clear exploration of taxpayer funding vs. user-fee arguments',
        'Well-reasoned personal stance',
        'Cohesive paragraph structure',
        'C1-level lexical precision and grammatical range',
      ],
      expectedKeywords: ['museums', 'taxpayers', 'accessibility', 'conservation', 'revenue', 'cultural heritage'],
      modelAnswer:
        'Whether national museums should offer universal free entry or charge admission remains a recurring policy question. Both funding models carry distinct merits for public access and heritage preservation.\n\nAdvocates of free admission argue that cultural artifacts belong to the public and should remain accessible regardless of household income. Removing financial barriers encourages repeat visits from families and students, fostering civic education and social cohesion. When funded through general taxation, museums can focus on scholarship rather than commercial ticketing targets.\n\nOn the other hand, maintaining climate-controlled galleries and funding conservation laboratories is extraordinarily expensive. Proponents of entrance fees contend that modest ticket charges—particularly for international tourists—provide a reliable revenue stream that insulates museums from sudden government budget cuts. In my opinion, a hybrid approach is ideal: national museums should remain free for residents and students while charging a modest fee for special exhibitions to sustain conservation standards. This balance protects both access and preservation over the long term.',
    },
  },

  // =========================================================================
  // TOEFL iBT (Simulations 1-4)
  // =========================================================================
  {
    id: 'toefl-sim-1',
    examTypeId: 'toefl',
    languageCode: 'en',
    simulationNumber: 1,
    title: 'TOEFL iBT — Simulado 1: Marine Biology & Ocean Currents',
    targetCefr: 'B2',
    durationMinutes: 35,
    questions: [
      {
        id: 'toefl-sim-1-q1',
        section: 'reading',
        passageTitle: 'Hydrothermal Vent Ecosystems',
        passageText:
          'Prior to 1977, biologists assumed that virtually all complex food webs on Earth depended directly or indirectly on sunlight and photosynthesis. That assumption was overturned when deep-sea submersibles discovered thriving colonies of giant tube worms and blind shrimp clustered around hydrothermal vents along the Galápagos Rift. In these sunless depths, specialized bacteria perform chemosynthesis, oxidizing hydrogen sulfide from superheated mineral plumes to convert carbon dioxide into organic nutrients. Consequently, entire abyssal communities flourish independently of solar energy.\n\nHydrothermal vents form along volcanic mid-ocean ridges where cold seawater seeps deep into fractured basalt rock, heats up near molten magma chambers, and erupts back into icy bottom water rich in dissolved metals. Where superheated mineral plumes collide with freezing pressure more than two thousand meters below the surface, dissolved sulfides precipitate rapidly into towering chimneys nicknamed "black smokers." Although the surrounding deep ocean floor resembles a dark, barren desert, the narrow warm zone around each active vent bursts with pale crabs, white clams, and dense clusters of crimson-plumed tube worms.\n\nPerhaps the most remarkable residents are giant tube worms known as Riftia pachyptila, which possess neither a mouth nor a digestive tract as adults. Instead, their bright red plumes absorb dissolved oxygen and toxic hydrogen sulfide from swirling vent currents. Their bloodstream delivers both chemicals directly to billions of symbiotic bacteria housed inside a specialized internal organ. In return, those microbes manufacture simple sugars and amino acids that nourish the worm continuously, forming a tightly linked biological partnership powered entirely by chemical reactions.\n\nBeyond reshaping marine biology, deep-sea vent ecosystems have transformed how astrobiologists search for life beyond Earth. If complex animal communities can thrive in total darkness under crushing oceanic pressure, scientists argue that ice-covered moons such as Europa and Enceladus—which harbor vast liquid subsurface oceans warmed by gravitational tidal forces—could likewise sustain chemosynthetic life far from sunlight, without needing any solar warmth at all.',
        prompt: 'What major scientific assumption did the 1977 Galápagos Rift discovery overturn?',
        options: [
          'That giant tube worms live only in shallow coastal waters.',
          'That all complex ecosystems ultimately rely on sunlight.',
          'That hydrogen sulfide is toxic to all marine bacteria.',
          'That deep-sea submersibles could not withstand abyssal pressure.',
        ],
        correctIndex: 1,
        explanation:
          'Biologists previously assumed virtually all complex food webs depended on sunlight and photosynthesis.',
      },
      {
        id: 'toefl-sim-1-q2',
        section: 'reading',
        passageTitle: 'Hydrothermal Vent Ecosystems',
        passageText:
          'Prior to 1977, biologists assumed that virtually all complex food webs on Earth depended directly or indirectly on sunlight and photosynthesis. That assumption was overturned when deep-sea submersibles discovered thriving colonies of giant tube worms and blind shrimp clustered around hydrothermal vents along the Galápagos Rift. In these sunless depths, specialized bacteria perform chemosynthesis, oxidizing hydrogen sulfide from superheated mineral plumes to convert carbon dioxide into organic nutrients. Consequently, entire abyssal communities flourish independently of solar energy.\n\nHydrothermal vents form along volcanic mid-ocean ridges where cold seawater seeps deep into fractured basalt rock, heats up near molten magma chambers, and erupts back into icy bottom water rich in dissolved metals. Where superheated mineral plumes collide with freezing pressure more than two thousand meters below the surface, dissolved sulfides precipitate rapidly into towering chimneys nicknamed "black smokers." Although the surrounding deep ocean floor resembles a dark, barren desert, the narrow warm zone around each active vent bursts with pale crabs, white clams, and dense clusters of crimson-plumed tube worms.\n\nPerhaps the most remarkable residents are giant tube worms known as Riftia pachyptila, which possess neither a mouth nor a digestive tract as adults. Instead, their bright red plumes absorb dissolved oxygen and toxic hydrogen sulfide from swirling vent currents. Their bloodstream delivers both chemicals directly to billions of symbiotic bacteria housed inside a specialized internal organ. In return, those microbes manufacture simple sugars and amino acids that nourish the worm continuously, forming a tightly linked biological partnership powered entirely by chemical reactions.\n\nBeyond reshaping marine biology, deep-sea vent ecosystems have transformed how astrobiologists search for life beyond Earth. If complex animal communities can thrive in total darkness under crushing oceanic pressure, scientists argue that ice-covered moons such as Europa and Enceladus—which harbor vast liquid subsurface oceans warmed by gravitational tidal forces—could likewise sustain chemosynthetic life far from sunlight, without needing any solar warmth at all.',
        prompt: 'How do bacteria near hydrothermal vents produce organic nutrients?',
        options: [
          'By absorbing faint sunlight filtered through mineral plumes.',
          'By consuming blind shrimp and tube worms.',
          'By oxidizing hydrogen sulfide through chemosynthesis.',
          'By storing oxygen from surface ocean currents.',
        ],
        correctIndex: 2,
        explanation:
          'Specialized bacteria oxidize hydrogen sulfide to convert carbon dioxide into organic nutrients via chemosynthesis.',
      },
      {
        id: 'toefl-sim-1-q3',
        section: 'listening',
        audioText:
          'Student: Excuse me, Professor Lin, I’m having trouble understanding why the lab manual asks us to measure salinity before temperature when analyzing water samples. Professor Lin: Good question, Jordan. Actually, the order doesn’t affect the chemistry, but our digital conductivity probes require a clean sensor tip. If you dip the probe into the sediment-heavy bottom sample first, it’ll skew the salinity reading—so we test salinity in the filtered flask first, then move to the thermal probe.',
        audioPlaysLimit: 2,
        prompt: 'Why does Professor Lin recommend measuring salinity before temperature?',
        options: [
          'Temperature changes the chemical composition of salt.',
          'To avoid contaminating the conductivity sensor with sediment.',
          'The thermal probe takes twenty minutes to warm up.',
          'The lab manual contains a printing error.',
        ],
        correctIndex: 1,
        explanation:
          'Professor Lin explains that dipping the probe into sediment-heavy samples first would skew the salinity reading.',
      },
      {
        id: 'toefl-sim-1-q4',
        section: 'listening',
        audioText:
          'Student: Excuse me, Professor Lin, I’m having trouble understanding why the lab manual asks us to measure salinity before temperature when analyzing water samples. Professor Lin: Good question, Jordan. Actually, the order doesn’t affect the chemistry, but our digital conductivity probes require a clean sensor tip. If you dip the probe into the sediment-heavy bottom sample first, it’ll skew the salinity reading—so we test salinity in the filtered flask first, then move to the thermal probe.',
        audioPlaysLimit: 2,
        prompt: 'What can be inferred about the order of measurements from a purely chemical standpoint?',
        options: [
          'Measuring temperature first ruins the filtered flask.',
          'The chemical properties of the sample do not depend on measurement order.',
          'Salinity can only be measured in boiling water.',
          'Digital conductivity probes also measure oxygen.',
        ],
        correctIndex: 1,
        explanation:
          'Professor Lin explicitly notes, "Actually, the order doesn’t affect the chemistry."',
      },
      {
        id: 'toefl-sim-1-q5',
        section: 'language_use',
        prompt: 'Choose the option that best completes the academic sentence: "Unlike shallow coral reefs, _____ rely on photosynthetic algae, hydrothermal vent communities depend on chemosynthetic bacteria."',
        options: [
          'which',
          'that',
          'what',
          'whom',
        ],
        correctIndex: 0,
        explanation:
          'A non-restrictive relative clause after a comma requires "which", not "that".',
      },
      {
        id: 'toefl-sim-1-q6',
        section: 'language_use',
        prompt: 'Identify the closest meaning to "overturned" in: "That long-standing hypothesis was overturned by new deep-sea data."',
        options: [
          'confirmed',
          'disproved',
          'postponed',
          'repeated',
        ],
        correctIndex: 1,
        explanation:
          'In scientific contexts, "overturned" means disproved or invalidated.',
      },
    ],
    writingTask: {
      prompt:
        'TOEFL Academic Discussion: Your biology professor asks: "Should governments prioritize funding deep-sea exploration or focus marine budgets primarily on protecting coastal ecosystems near human populations?" Write a concise, well-reasoned response contributing to the class discussion.',
      minWords: 120,
      rubricCriteria: [
        'Direct engagement with the prompt question',
        'Clear rationale with a concrete example',
        'Natural academic discussion tone',
        'Grammatical accuracy and varied sentence structures',
      ],
      expectedKeywords: ['coastal', 'deep-sea', 'ecosystems', 'funding', 'biodiversity', 'balance'],
      modelAnswer:
        'While deep-sea exploration yields remarkable discoveries about extreme life forms and climate regulation, I believe marine conservation budgets should prioritize coastal ecosystems first. Coastal habitats—such as mangroves, estuaries, and coral reefs—face immediate threats from runoff, warming waters, and overfishing. Protecting these zones directly safeguards both marine biodiversity and the livelihoods of millions of people who depend on coastal fisheries and storm barriers.\n\nThat said, deep-sea research should not be abandoned entirely. A balanced policy would allocate the majority of near-term funding to coastal restoration while preserving targeted grants for deep-ocean mapping, especially before commercial seabed mining expands. Coastal communities also depend on these ecosystems for tourism income and cultural identity, not only for fisheries. Prioritizing them now prevents far more expensive restoration later.',
    },
  },
  {
    id: 'toefl-sim-2',
    examTypeId: 'toefl',
    languageCode: 'en',
    simulationNumber: 2,
    title: 'TOEFL iBT — Simulado 2: Linguistics & Writing Systems',
    targetCefr: 'C1',
    durationMinutes: 35,
    questions: [
      {
        id: 'toefl-sim-2-q1',
        section: 'reading',
        passageTitle: 'The Origins of Linear B',
        passageText:
          'For half a century after Sir Arthur Evans unearthed clay tablets at Knossos in 1900, the script known as Linear B remained undeciphered. Scholars debated whether the underlying language was Minoan, an unknown Anatolian tongue, or an early form of Greek. In 1952, architect and amateur linguist Michael Ventris demonstrated through statistical grid analysis of sign frequencies and inflectional endings that Linear B recorded Mycenaean Greek—pushing the documented history of the Greek language back by nearly five centuries.\n\nEvans had originally cataloged thousands of baked tablets preserved accidentally when Bronze Age palaces burned, yet his insistence on a non-Greek Minoan origin discouraged alternative hypotheses for decades. Because Linear B combined roughly ninety syllabic signs with pictorial ideograms for commodities such as grain, bronze, and livestock, it appeared too complex to represent an alphabet yet too compact to be purely logographic. Early researchers lacked both a bilingual inscription like the Rosetta Stone and sufficient comparative data until American classicist Emmett L. Bennett Jr. established an authoritative signary and Alice Kober meticulously mapped recurring word stems across differing suffixes in the 1940s. Kober\'s celebrated triplets revealed an inflected grammar in which root signs stayed constant while final syllables shifted according to case, number, or grammatical gender, proving that the script concealed an intricate morphological system.\n\nBuilding directly on Kober\'s structural insights, Ventris constructed a two-dimensional phonetic grid aligning consonants along one axis and vowels along the other. Trained as an architect to spot spatial symmetry and familiar with wartime codebreaking principles, he approached the clay corpus systematically without assuming any specific language in advance. By tracking how frequently particular signs initiated words, stood in final positions, or alternated within noun declensions, he grouped symbols that likely shared either an initial consonant or a trailing vowel. When he finally tested Cretan place names—most famously Knossos, Amnisos, and Phaistos—against his grid, recognizable Greek phonetic patterns began to emerge across unrelated inventory records. Ventris initially hesitated to trust his own results, suspecting circular reasoning, so he collaborated with Cambridge philologist John Chadwick to test the decoded values against archaic Greek dialects reconstructed from Homeric epic.\n\nThe decisive confirmation arrived in 1953 when archaeologist Carl Blegen uncovered a previously unpublished tablet at Pylos depicting three-legged vessels alongside four-legged cauldrons and cups with varying numbers of handles. Applying Ventris\'s phonetic grid independently yielded the exact Mycenaean Greek terms for tripod and four-handled jar, matched one-for-one with the accompanying illustrations. This verification silenced remaining doubts and transformed Aegean archaeology from mute artifact study into historical philology. Rather than an isolated pre-Hellenic society, the Mycenaean palaces emerged as centralized bureaucratic states keeping meticulous tax, chariot, textile, bronze-ration, and land-tenure records in an unmistakable ancestral dialect of Greek. Ventris\'s breakthrough illuminated Bronze Age Mediterranean governance, trade networks, and scribal literacy roughly five hundred years before the earliest surviving alphabetic inscriptions—permanently reshaping how historians trace the linguistic and political continuity of ancient Greece across the eastern Mediterranean. Furthermore, deciphering palace archives shifted scholarly attention away from purely heroic poetry toward the daily administrative realities of taxation, agricultural redistribution, and coastal defense in prehistoric Aegean kingdoms.',
        prompt: 'What method enabled Michael Ventris to decipher Linear B?',
        options: [
          'Comparing Knossos tablets with Egyptian hieroglyphs.',
          'Statistical analysis of symbol frequencies and word endings.',
          'Translating bilingual inscriptions discovered in Anatolia.',
          'Excavating new libraries on the Greek mainland.',
        ],
        correctIndex: 1,
        explanation:
          'Ventris used "statistical grid analysis of sign frequencies and inflectional endings."',
      },
      {
        id: 'toefl-sim-2-q2',
        section: 'reading',
        passageTitle: 'The Origins of Linear B',
        passageText:
          'For half a century after Sir Arthur Evans unearthed clay tablets at Knossos in 1900, the script known as Linear B remained undeciphered. Scholars debated whether the underlying language was Minoan, an unknown Anatolian tongue, or an early form of Greek. In 1952, architect and amateur linguist Michael Ventris demonstrated through statistical grid analysis of sign frequencies and inflectional endings that Linear B recorded Mycenaean Greek—pushing the documented history of the Greek language back by nearly five centuries.\n\nEvans had originally cataloged thousands of baked tablets preserved accidentally when Bronze Age palaces burned, yet his insistence on a non-Greek Minoan origin discouraged alternative hypotheses for decades. Because Linear B combined roughly ninety syllabic signs with pictorial ideograms for commodities such as grain, bronze, and livestock, it appeared too complex to represent an alphabet yet too compact to be purely logographic. Early researchers lacked both a bilingual inscription like the Rosetta Stone and sufficient comparative data until American classicist Emmett L. Bennett Jr. established an authoritative signary and Alice Kober meticulously mapped recurring word stems across differing suffixes in the 1940s. Kober\'s celebrated triplets revealed an inflected grammar in which root signs stayed constant while final syllables shifted according to case, number, or grammatical gender, proving that the script concealed an intricate morphological system.\n\nBuilding directly on Kober\'s structural insights, Ventris constructed a two-dimensional phonetic grid aligning consonants along one axis and vowels along the other. Trained as an architect to spot spatial symmetry and familiar with wartime codebreaking principles, he approached the clay corpus systematically without assuming any specific language in advance. By tracking how frequently particular signs initiated words, stood in final positions, or alternated within noun declensions, he grouped symbols that likely shared either an initial consonant or a trailing vowel. When he finally tested Cretan place names—most famously Knossos, Amnisos, and Phaistos—against his grid, recognizable Greek phonetic patterns began to emerge across unrelated inventory records. Ventris initially hesitated to trust his own results, suspecting circular reasoning, so he collaborated with Cambridge philologist John Chadwick to test the decoded values against archaic Greek dialects reconstructed from Homeric epic.\n\nThe decisive confirmation arrived in 1953 when archaeologist Carl Blegen uncovered a previously unpublished tablet at Pylos depicting three-legged vessels alongside four-legged cauldrons and cups with varying numbers of handles. Applying Ventris\'s phonetic grid independently yielded the exact Mycenaean Greek terms for tripod and four-handled jar, matched one-for-one with the accompanying illustrations. This verification silenced remaining doubts and transformed Aegean archaeology from mute artifact study into historical philology. Rather than an isolated pre-Hellenic society, the Mycenaean palaces emerged as centralized bureaucratic states keeping meticulous tax, chariot, textile, bronze-ration, and land-tenure records in an unmistakable ancestral dialect of Greek. Ventris\'s breakthrough illuminated Bronze Age Mediterranean governance, trade networks, and scribal literacy roughly five hundred years before the earliest surviving alphabetic inscriptions—permanently reshaping how historians trace the linguistic and political continuity of ancient Greece across the eastern Mediterranean. Furthermore, deciphering palace archives shifted scholarly attention away from purely heroic poetry toward the daily administrative realities of taxation, agricultural redistribution, and coastal defense in prehistoric Aegean kingdoms.',
        prompt: 'What was the broader historical significance of Ventris’s breakthrough?',
        options: [
          'It proved that Sir Arthur Evans forged the Knossos tablets.',
          'It extended the written record of Greek by roughly 500 years.',
          'It showed that Mycenaean Greek was borrowed from Minoan.',
          'It ended all academic interest in Aegean archaeology.',
        ],
        correctIndex: 1,
        explanation:
          'The passage states it pushed "the documented history of the Greek language back by nearly five centuries."',
      },
      {
        id: 'toefl-sim-2-q3',
        section: 'listening',
        audioText:
          'Campus Librarian: Welcome to the Special Collections orientation. You’re welcome to request any nineteenth-century travelogue from our catalog, provided you submit the call slip before 3:30 p.m. Please keep in mind that pens are strictly prohibited at the reading tables—only pencils and laptops without cases are allowed. Also, if you need high-resolution scans, our staff handles all imaging; personal scanners cannot be used on bound volumes.',
        audioPlaysLimit: 2,
        prompt: 'Which item is a researcher permitted to bring to the reading tables?',
        options: [
          'A ballpoint pen',
          'A handheld scanner',
          'A pencil',
          'A padded laptop sleeve',
        ],
        correctIndex: 2,
        explanation:
          'Only pencils and laptops without cases are allowed at the reading tables.',
      },
      {
        id: 'toefl-sim-2-q4',
        section: 'listening',
        audioText:
          'Campus Librarian: Welcome to the Special Collections orientation. You’re welcome to request any nineteenth-century travelogue from our catalog, provided you submit the call slip before 3:30 p.m. Please keep in mind that pens are strictly prohibited at the reading tables—only pencils and laptops without cases are allowed. Also, if you need high-resolution scans, our staff handles all imaging; personal scanners cannot be used on bound volumes.',
        audioPlaysLimit: 2,
        prompt: 'What happens if a student wants a high-resolution scan of a bound volume?',
        options: [
          'They must wait until after 3:30 p.m. to scan it themselves.',
          'They must ask the library staff to perform the imaging.',
          'They may use a personal scanner with a supervisor.',
          'Bound volumes cannot be scanned under any circumstances.',
        ],
        correctIndex: 1,
        explanation:
          'The librarian states that "our staff handles all imaging; personal scanners cannot be used on bound volumes."',
      },
      {
        id: 'toefl-sim-2-q5',
        section: 'language_use',
        prompt: 'Choose the sentence that uses parallel structure correctly:',
        options: [
          'The archive preserves clay tablets, digitizing scrolls, and catalogs maps.',
          'The archive preserves clay tablets, digitizes scrolls, and catalogs maps.',
          'The archive is preserving clay tablets, digitize scrolls, and cataloging maps.',
          'The archive preserves clay tablets, to digitize scrolls, and catalogs maps.',
        ],
        correctIndex: 1,
        explanation:
          'All three verbs ("preserves", "digitizes", "catalogs") are in the third-person singular present simple.',
      },
      {
        id: 'toefl-sim-2-q6',
        section: 'language_use',
        prompt: 'Select the best transition: "Linear B was deciphered in 1952; _____, the older Linear A script remains largely unreadable today."',
        options: [
          'consequently',
          'similarly',
          'by contrast',
          'for instance',
        ],
        correctIndex: 2,
        explanation:
          '"By contrast" highlights the difference between deciphered Linear B and undeciphered Linear A.',
      },
    ],
    writingTask: {
      prompt:
        'TOEFL Academic Discussion: Your linguistics professor asks: "With instant machine translation becoming increasingly accurate, is it still worthwhile for university students to spend years learning a second language?" Write your response.',
      minWords: 120,
      rubricCriteria: [
        'Clear position on language learning vs. machine translation',
        'Supporting arguments addressing nuance, culture, or cognition',
        'Cohesive academic style',
        'Accurate grammar and vocabulary',
      ],
      expectedKeywords: ['translation', 'nuance', 'culture', 'communication', 'cognitive', 'fluency'],
      modelAnswer:
        'Even as neural machine translation improves, learning a second language remains deeply worthwhile for university students. Translation tools excel at conveying literal facts, yet they frequently miss pragmatic nuance, humor, and cultural subtext that build genuine trust in international collaboration.\n\nFurthermore, studying another language trains cognitive flexibility and sharpens awareness of how meaning is structured in one’s native tongue. In fields such as diplomacy, medicine, and literary research, relying solely on automated software creates distance between speakers. Mastering a language directly enables authentic human connection that algorithms cannot replicate. Moreover, employers increasingly value graduates today who can negotiate directly with international partners without intermediaries. Such firsthand competence also strengthens academic careers, where primary sources and fieldwork rarely arrive neatly translated for them.',
    },
  },
  {
    id: 'toefl-sim-3',
    examTypeId: 'toefl',
    languageCode: 'en',
    simulationNumber: 3,
    title: 'TOEFL iBT — Simulado 3: Renewable Grid Storage',
    targetCefr: 'B2',
    durationMinutes: 35,
    questions: [
      {
        id: 'toefl-sim-3-q1',
        section: 'reading',
        passageTitle: 'Pumped Hydro and Grid Stability',
        passageText:
          'As wind and solar generation expand, electrical grids face an intermittency challenge: peak sunlight rarely coincides with evening electricity demand. While lithium-ion batteries dominate short-duration storage, pumped-storage hydroelectricity still accounts for over ninety percent of utility-scale energy storage worldwide. During periods of surplus power, pumps move water from a lower reservoir to an upper basin; when demand surges, water flows back down through turbines. Though geographically constrained to hilly terrain, pumped hydro offers multi-decade lifespans with minimal capacity degradation.\n\nGrid operators value pumped hydro not merely for raw capacity but also for its rapid response time during sudden drops in wind output or unexpected spikes in industrial consumption. A modern reversible turbine can shift from standby to full generation in under two minutes, helping stabilize grid frequency without burning fossil fuels. Furthermore, unlike chemical batteries whose cells gradually lose storage volume after several thousand charge cycles, steel penstocks and concrete dams routinely remain reliable for fifty to eighty years with periodic mechanical maintenance. This durability lowers long-term replacement costs for regional utilities.\n\nDespite these advantages, expanding pumped-storage capacity presents steep financial and environmental hurdles in many regions. Suitable sites require significant elevation changes between two large water basins located reasonably close together, which rules out flat coastal plains and arid plateaus. Constructing new reservoirs can also disrupt river ecosystems, flood productive farmland, or trigger lengthy permitting disputes with local communities. As a result, engineers are increasingly exploring closed-loop systems built inside abandoned open-pit mines or subterranean caverns that remain disconnected from natural waterways and avoid disturbing migratory fish.\n\nIn practice, energy planners rarely view pumped hydro and lithium-ion batteries as direct competitors. Instead, battery banks absorb rapid second-to-second fluctuations on urban feeders while pumped-storage plants carry multi-hour evening loads across entire regions. Variable-speed pump-turbines now allow operators to adjust water intake smoothly even when solar output fluctuates behind passing clouds. Together, these complementary technologies bridge the daily gap between abundant midday renewable generation and the heavy electricity demand of late afternoon and night.',
        prompt: 'What problem do renewable grids face according to the passage?',
        options: [
          'Solar panels degrade faster in hilly terrain.',
          'Peak renewable supply often does not match peak demand.',
          'Lithium-ion batteries cannot store any electricity.',
          'Turbines only operate during daylight hours.',
        ],
        correctIndex: 1,
        explanation:
          'The passage notes that "peak sunlight rarely coincides with evening electricity demand."',
      },
      {
        id: 'toefl-sim-3-q2',
        section: 'reading',
        passageTitle: 'Pumped Hydro and Grid Stability',
        passageText:
          'As wind and solar generation expand, electrical grids face an intermittency challenge: peak sunlight rarely coincides with evening electricity demand. While lithium-ion batteries dominate short-duration storage, pumped-storage hydroelectricity still accounts for over ninety percent of utility-scale energy storage worldwide. During periods of surplus power, pumps move water from a lower reservoir to an upper basin; when demand surges, water flows back down through turbines. Though geographically constrained to hilly terrain, pumped hydro offers multi-decade lifespans with minimal capacity degradation.\n\nGrid operators value pumped hydro not merely for raw capacity but also for its rapid response time during sudden drops in wind output or unexpected spikes in industrial consumption. A modern reversible turbine can shift from standby to full generation in under two minutes, helping stabilize grid frequency without burning fossil fuels. Furthermore, unlike chemical batteries whose cells gradually lose storage volume after several thousand charge cycles, steel penstocks and concrete dams routinely remain reliable for fifty to eighty years with periodic mechanical maintenance. This durability lowers long-term replacement costs for regional utilities.\n\nDespite these advantages, expanding pumped-storage capacity presents steep financial and environmental hurdles in many regions. Suitable sites require significant elevation changes between two large water basins located reasonably close together, which rules out flat coastal plains and arid plateaus. Constructing new reservoirs can also disrupt river ecosystems, flood productive farmland, or trigger lengthy permitting disputes with local communities. As a result, engineers are increasingly exploring closed-loop systems built inside abandoned open-pit mines or subterranean caverns that remain disconnected from natural waterways and avoid disturbing migratory fish.\n\nIn practice, energy planners rarely view pumped hydro and lithium-ion batteries as direct competitors. Instead, battery banks absorb rapid second-to-second fluctuations on urban feeders while pumped-storage plants carry multi-hour evening loads across entire regions. Variable-speed pump-turbines now allow operators to adjust water intake smoothly even when solar output fluctuates behind passing clouds. Together, these complementary technologies bridge the daily gap between abundant midday renewable generation and the heavy electricity demand of late afternoon and night.',
        prompt: 'What limitation of pumped-storage hydroelectricity is mentioned?',
        options: [
          'It degrades rapidly after five years.',
          'It accounts for less than ten percent of global storage.',
          'It requires specific topography such as hilly terrain.',
          'It consumes more power than it ever returns.',
        ],
        correctIndex: 2,
        explanation:
          'The passage states pumped hydro is "geographically constrained to hilly terrain."',
      },
      {
        id: 'toefl-sim-3-q3',
        section: 'listening',
        audioText:
          'Advisor: Hi Sam, I reviewed your course registration for the fall semester. You signed up for Thermodynamics II, but the system flagged a missing prerequisite—you still need Differential Equations. Sam: Oh, I took Differential Equations at a community college last summer! I just haven’t sent the official transcript to the registrar yet. Advisor: That explains it. Bring the sealed transcript to Room 210 by Friday, and I’ll enter a manual override so you don’t lose your lab seat.',
        audioPlaysLimit: 2,
        prompt: 'Why was Sam’s registration for Thermodynamics II flagged?',
        options: [
          'The lab section was already full.',
          'The university system lacked record of a required math course.',
          'Sam failed Thermodynamics I last spring.',
          'Community college credits are never accepted.',
        ],
        correctIndex: 1,
        explanation:
          'Sam had not yet sent the official transcript for Differential Equations to the registrar.',
      },
      {
        id: 'toefl-sim-3-q4',
        section: 'listening',
        audioText:
          'Advisor: Hi Sam, I reviewed your course registration for the fall semester. You signed up for Thermodynamics II, but the system flagged a missing prerequisite—you still need Differential Equations. Sam: Oh, I took Differential Equations at a community college last summer! I just haven’t sent the official transcript to the registrar yet. Advisor: That explains it. Bring the sealed transcript to Room 210 by Friday, and I’ll enter a manual override so you don’t lose your lab seat.',
        audioPlaysLimit: 2,
        prompt: 'What will the advisor do once Sam submits the transcript?',
        options: [
          'Move Sam to a different major.',
          'Enter a manual override to keep Sam’s lab seat.',
          'Ask Sam to retake Differential Equations.',
          'Mail the transcript back to the community college.',
        ],
        correctIndex: 1,
        explanation:
          'The advisor says, "I’ll enter a manual override so you don’t lose your lab seat."',
      },
      {
        id: 'toefl-sim-3-q5',
        section: 'language_use',
        prompt: 'Choose the correct word form: "Grid operators must balance _____ supply with fluctuating consumer demand."',
        options: [
          'intermittent',
          'intermittently',
          'intermittence',
          'intermit',
        ],
        correctIndex: 0,
        explanation:
          'An adjective ("intermittent") is needed to modify the noun "supply".',
      },
      {
        id: 'toefl-sim-3-q6',
        section: 'language_use',
        prompt: 'Complete the sentence: "No sooner _____ the solar array been connected than cloud cover reduced output by forty percent."',
        options: [
          'has',
          'had',
          'was',
          'did',
        ],
        correctIndex: 1,
        explanation:
          '"No sooner had [subject] [past participle] than..." is the standard inverted past-perfect structure.',
      },
    ],
    writingTask: {
      prompt:
        'TOEFL Academic Discussion: Your environmental policy professor asks: "Should cities subsidize residential rooftop solar panels, or is it more cost-effective to invest public funds in utility-scale solar and wind farms?" State and support your view.',
      minWords: 120,
      rubricCriteria: [
        'Clear comparison of distributed vs. utility-scale renewables',
        'Logical economic and practical justification',
        'Concise, cohesive academic prose',
        'Correct grammar and varied syntax',
      ],
      expectedKeywords: ['utility-scale', 'rooftop', 'subsidies', 'cost-effective', 'grid', 'efficiency'],
      modelAnswer:
        'From an economic and engineering standpoint, investing public funds in utility-scale solar and wind farms is generally more cost-effective than subsidizing individual rooftop installations. Large-scale projects benefit from economies of scale, professional maintenance, and optimal siting, generating significantly more clean electricity per public dollar spent.\n\nAdditionally, rooftop subsidies often disproportionately benefit affluent homeowners, whereas utility-scale investments lower grid emissions for all residents, including renters. While rooftop solar can still be encouraged through streamlined permitting, public subsidies deliver greater decarbonization impact when directed toward large generation and grid storage. Rooftop panels still make sense on suitable buildings, but public money achieves more when it can finance storage and grid upgrades at scale. This scale advantage also accelerates the retirement of the dirtiest peaker plants.',
    },
  },
  {
    id: 'toefl-sim-4',
    examTypeId: 'toefl',
    languageCode: 'en',
    simulationNumber: 4,
    title: 'TOEFL iBT — Simulado 4: Behavioral Economics',
    targetCefr: 'C1',
    durationMinutes: 35,
    questions: [
      {
        id: 'toefl-sim-4-q1',
        section: 'reading',
        passageTitle: 'Default Options and Choice Architecture',
        passageText:
          'Classical economic models assume that individuals evaluate every option independently and select the one that maximizes utility. Behavioral economists, however, have shown that "choice architecture"—the way options are presented—profoundly shapes decisions. In retirement savings plans, for instance, switching from an opt-in system to automatic enrollment with an opt-out option routinely raises participation rates from under fifty percent to over eighty-five percent. Because people tend to procrastinate when faced with complex financial paperwork, the default setting acts as a powerful yet non-coercive nudge.\n\nTo understand why defaults wield such influence, researchers point to a combination of cognitive inertia, loss aversion, and implied endorsement. Employees confronted with unfamiliar fund prospectuses often interpret the employer\'s preselected option as expert financial advice rather than an arbitrary starting point. Changing a preselected path also demands active effort, whereas remaining enrolled requires none, allowing status-quo bias to operate in the saver\'s long-term interest. Crucially, proponents of libertarian paternalism emphasize that an opt-out framework preserves complete freedom of choice because anyone who prefers immediate take-home pay can leave the plan at any time through a simple administrative step, without facing legal penalties or formal barriers. Field studies confirm that even when withdrawal requires only a one-minute online click, most employees stay enrolled once they observe steady balances accumulating.\n\nDefaults prove equally consequential outside personal finance, notably in healthcare, energy policy, and digital privacy. Countries that presume consent for organ donation unless citizens register an objection consistently record far higher donor registration rates than nations requiring explicit sign-up, even when public attitudes toward donation are nearly identical across surveys. Similarly, utility companies that place residential customers on renewable electricity tariffs by default see substantially higher green-energy adoption than those relying on promotional mailers or rebate brochures. Even hospital prescribing software uses default dosages and generic drug selections to reduce medication errors while still permitting physicians to override the template whenever clinical judgment demands a tailored treatment. Across these disparate institutions, reducing the friction attached to the socially beneficial option reshapes population-level outcomes far more reliably than public awareness campaigns alone.\n\nNevertheless, default architecture is neither ethically neutral nor universally benign. Commercial platforms routinely deploy manipulative "dark patterns"—such as prechecked boxes for recurring subscriptions, bundled travel-insurance add-ons, or buried cancellation menus—to exploit the very same cognitive inertia for private profit. Even well-intentioned policy defaults can misfire when a uniform setting harms a vulnerable subgroup, such as automatically enrolling cash-strapped workers into rigid contribution tiers that force them onto high-interest credit cards to cover daily groceries. Furthermore, once citizens recognize that a default has been designed to steer their behavior, hidden or heavy-handed framing can erode institutional trust and provoke backlash. Effective choice architecture therefore demands transparent disclosure, effortless opt-out mechanisms, periodic auditing across diverse income groups, and rigorous empirical testing to ensure that convenience serves the decision-maker rather than the architect. When policymakers pair sensible defaults with plain-language summaries and clear withdrawal links, they respect individual autonomy while still preventing costly bureaucratic inertia from harming savers and patients alike.',
        prompt: 'What does automatic enrollment in retirement plans demonstrate?',
        options: [
          'Employees prefer lower salaries over retirement benefits.',
          'The framing of default choices strongly influences participation.',
          'Complex paperwork increases people’s enthusiasm for saving.',
          'Classical economic models accurately predict all financial behavior.',
        ],
        correctIndex: 1,
        explanation:
          'Switching to automatic enrollment raises participation from under 50% to over 85%, showing choice architecture shapes decisions.',
      },
      {
        id: 'toefl-sim-4-q2',
        section: 'reading',
        passageTitle: 'Default Options and Choice Architecture',
        passageText:
          'Classical economic models assume that individuals evaluate every option independently and select the one that maximizes utility. Behavioral economists, however, have shown that "choice architecture"—the way options are presented—profoundly shapes decisions. In retirement savings plans, for instance, switching from an opt-in system to automatic enrollment with an opt-out option routinely raises participation rates from under fifty percent to over eighty-five percent. Because people tend to procrastinate when faced with complex financial paperwork, the default setting acts as a powerful yet non-coercive nudge.\n\nTo understand why defaults wield such influence, researchers point to a combination of cognitive inertia, loss aversion, and implied endorsement. Employees confronted with unfamiliar fund prospectuses often interpret the employer\'s preselected option as expert financial advice rather than an arbitrary starting point. Changing a preselected path also demands active effort, whereas remaining enrolled requires none, allowing status-quo bias to operate in the saver\'s long-term interest. Crucially, proponents of libertarian paternalism emphasize that an opt-out framework preserves complete freedom of choice because anyone who prefers immediate take-home pay can leave the plan at any time through a simple administrative step, without facing legal penalties or formal barriers. Field studies confirm that even when withdrawal requires only a one-minute online click, most employees stay enrolled once they observe steady balances accumulating.\n\nDefaults prove equally consequential outside personal finance, notably in healthcare, energy policy, and digital privacy. Countries that presume consent for organ donation unless citizens register an objection consistently record far higher donor registration rates than nations requiring explicit sign-up, even when public attitudes toward donation are nearly identical across surveys. Similarly, utility companies that place residential customers on renewable electricity tariffs by default see substantially higher green-energy adoption than those relying on promotional mailers or rebate brochures. Even hospital prescribing software uses default dosages and generic drug selections to reduce medication errors while still permitting physicians to override the template whenever clinical judgment demands a tailored treatment. Across these disparate institutions, reducing the friction attached to the socially beneficial option reshapes population-level outcomes far more reliably than public awareness campaigns alone.\n\nNevertheless, default architecture is neither ethically neutral nor universally benign. Commercial platforms routinely deploy manipulative "dark patterns"—such as prechecked boxes for recurring subscriptions, bundled travel-insurance add-ons, or buried cancellation menus—to exploit the very same cognitive inertia for private profit. Even well-intentioned policy defaults can misfire when a uniform setting harms a vulnerable subgroup, such as automatically enrolling cash-strapped workers into rigid contribution tiers that force them onto high-interest credit cards to cover daily groceries. Furthermore, once citizens recognize that a default has been designed to steer their behavior, hidden or heavy-handed framing can erode institutional trust and provoke backlash. Effective choice architecture therefore demands transparent disclosure, effortless opt-out mechanisms, periodic auditing across diverse income groups, and rigorous empirical testing to ensure that convenience serves the decision-maker rather than the architect. When policymakers pair sensible defaults with plain-language summaries and clear withdrawal links, they respect individual autonomy while still preventing costly bureaucratic inertia from harming savers and patients alike.',
        prompt: 'Why is an opt-out system described as "non-coercive"?',
        options: [
          'Participants are legally fined if they withdraw.',
          'Individuals remain free to leave the program if they choose.',
          'Employers pay the entire contribution.',
          'Paperwork is completely banned.',
        ],
        correctIndex: 1,
        explanation:
          'An opt-out option allows individuals to decline or leave, making it a nudge rather than a mandate.',
      },
      {
        id: 'toefl-sim-4-q3',
        section: 'listening',
        audioText:
          'Professor: Before we wrap up today’s seminar on consumer psychology, let’s revisit the jam-tasting experiment we read about. When shoppers were shown twenty-four varieties of jam, more people stopped at the display, yet far fewer actually bought a jar compared with when only six varieties were offered. Remember, this isn’t because customers disliked the extra flavors—it’s because excessive options triggered decision paralysis.',
        audioPlaysLimit: 2,
        prompt: 'What happened when shoppers were presented with 24 jam varieties instead of 6?',
        options: [
          'Both display visits and purchases increased sharply.',
          'Fewer shoppers stopped at the display, but more bought jam.',
          'More shoppers stopped, but a smaller proportion made a purchase.',
          'Shoppers complained that the flavors were too similar.',
        ],
        correctIndex: 2,
        explanation:
          'More people stopped at the 24-variety display, "yet far fewer actually bought a jar."',
      },
      {
        id: 'toefl-sim-4-q4',
        section: 'listening',
        audioText:
          'Professor: Before we wrap up today’s seminar on consumer psychology, let’s revisit the jam-tasting experiment we read about. When shoppers were shown twenty-four varieties of jam, more people stopped at the display, yet far fewer actually bought a jar compared with when only six varieties were offered. Remember, this isn’t because customers disliked the extra flavors—it’s because excessive options triggered decision paralysis.',
        audioPlaysLimit: 2,
        prompt: 'How does the professor explain the lower purchase rate?',
        options: [
          'The 24-variety table was priced higher.',
          'Too many choices caused decision paralysis.',
          'Customers disliked the extra flavors.',
          'The store ran out of sample spoons.',
        ],
        correctIndex: 1,
        explanation:
          'The professor states that "excessive options triggered decision paralysis."',
      },
      {
        id: 'toefl-sim-4-q5',
        section: 'language_use',
        prompt: 'Choose the best sentence to integrate a concession:',
        options: [
          'Default nudges are effective; nevertheless, they cannot replace transparent financial education.',
          'Default nudges are effective, because they cannot replace transparent financial education.',
          'Despite default nudges are effective, they cannot replace transparent financial education.',
          'Default nudges are effective; therefore, they cannot replace transparent financial education.',
        ],
        correctIndex: 0,
        explanation:
          '"Nevertheless" correctly introduces a concession contrasting effectiveness with limitations.',
      },
      {
        id: 'toefl-sim-4-q6',
        section: 'language_use',
        prompt: 'Select the correct collocation: "Excessive menu options can _____ cognitive overload among consumers."',
        options: [
          'induce',
          'insist',
          'afford',
          'comply',
        ],
        correctIndex: 0,
        explanation:
          '"Induce cognitive overload" is the standard academic collocation meaning bring about or cause.',
      },
    ],
    writingTask: {
      prompt:
        'TOEFL Academic Discussion: Your economics professor asks: "Do default \'nudges\'—such as automatic organ-donor registration or automatic pension enrollment—respect individual freedom, or do they cross into paternalistic manipulation?" Share your perspective.',
      minWords: 120,
      rubricCriteria: [
        'Nuanced evaluation of autonomy vs. behavioral nudges',
        'Clear thesis and supporting example',
        'Formal academic register',
        'Strong lexical and grammatical control',
      ],
      expectedKeywords: ['autonomy', 'opt-out', 'choice architecture', 'transparency', 'welfare', 'consent'],
      modelAnswer:
        'Well-designed default nudges respect individual freedom so long as opting out remains effortless and transparent. Because no institution can present choices in a completely neutral vacuum, setting a socially beneficial default—such as automatic retirement enrollment—simply aligns inertia with long-term personal welfare rather than forcing compliance.\n\nHowever, nudges cross into manipulation when organizations obscure the opt-out mechanism or design confusing interfaces to trap users. Provided that the default is publicly disclosed and reversible with a single click or signature, choice architecture enhances public outcomes while preserving genuine autonomy. Institutions should also audit these systems periodically to ensure that defaults still serve users rather than organizational convenience. Transparent reporting about participation rates helps citizens judge whether a nudge remains genuinely democratic overall.',
    },
  },

  // =========================================================================
  // CAMBRIDGE B2 FIRST / C1 ADVANCED (Simulations 1-4)
  // =========================================================================
  {
    id: 'cambridge-sim-1',
    examTypeId: 'cambridge',
    languageCode: 'en',
    simulationNumber: 1,
    title: 'Cambridge B2/C1 — Simulado 1: Work & Remote Collaboration',
    targetCefr: 'B2',
    durationMinutes: 45,
    questions: [
      {
        id: 'cambridge-sim-1-q1',
        section: 'reading',
        passageTitle: 'The Myth of Constant Availability',
        passageText:
          'When hybrid work became widespread, many organizations assumed that instant messaging platforms would seamlessly replicate the spontaneity of shared offices. Instead, internal audits at several European software firms revealed a striking paradox: employees spent more hours online than ever, yet deep, uninterrupted project work declined. Responding to pings within minutes fragmented concentration, leaving staff exhausted at the end of the day without having completed their core tasks. Firms that subsequently introduced "core quiet hours"—two-hour morning blocks with notifications muted—reported both higher code quality and lower self-reported burnout.\n\nPart of the problem stemmed from unwritten cultural expectations rather than the software itself. Because green status icons made remote colleagues appear perpetually reachable, workers felt pressured to prove their diligence through rapid replies. Even brief exchanges carried a hidden cognitive tax, as psychologists estimate that returning to complex analytical work after an interruption often takes more than twenty minutes. Over an eight-hour shift, a dozen seemingly minor questions could consume half the day in mental reorientation alone, forcing engineers to rely on rushed shortcuts.\n\nTo break this cycle, managers had to replace ambient chatter with deliberate communication norms. Teams categorized inquiries by urgency, reserving instant chat for genuine system outages while shifting routine updates to structured daily threads. Meeting calendars were also audited so that collaborative reviews clustered in the afternoon, leaving mornings clear for architecture design and coding. Clear escalation rules—such as a dedicated phone line for critical client failures—reassured anxious team members that stepping away from chat during quiet blocks would not delay urgent fixes.\n\nSix months after adopting these boundaries, participating firms noticed benefits extending well beyond faster bug resolution and fewer production errors. Junior developers wrote clearer technical documentation because they could no longer rely on interrupting senior peers every few minutes for quick answers. Just as importantly, employees stopped logging back on late at night to finish tasks left undone during noisy afternoons, restoring a healthier boundary between work and personal time.',
        prompt: 'What paradox did the internal audits uncover?',
        options: [
          'Employees worked fewer hours but produced more software.',
          'Longer online presence coincided with less focused, deep work.',
          'Instant messaging completely replaced email in Europe.',
          'Burnout increased only among staff who muted notifications.',
        ],
        correctIndex: 1,
        explanation:
          'Employees spent more hours online than ever, yet deep, uninterrupted project work declined.',
      },
      {
        id: 'cambridge-sim-1-q2',
        section: 'reading',
        passageTitle: 'The Myth of Constant Availability',
        passageText:
          'When hybrid work became widespread, many organizations assumed that instant messaging platforms would seamlessly replicate the spontaneity of shared offices. Instead, internal audits at several European software firms revealed a striking paradox: employees spent more hours online than ever, yet deep, uninterrupted project work declined. Responding to pings within minutes fragmented concentration, leaving staff exhausted at the end of the day without having completed their core tasks. Firms that subsequently introduced "core quiet hours"—two-hour morning blocks with notifications muted—reported both higher code quality and lower self-reported burnout.\n\nPart of the problem stemmed from unwritten cultural expectations rather than the software itself. Because green status icons made remote colleagues appear perpetually reachable, workers felt pressured to prove their diligence through rapid replies. Even brief exchanges carried a hidden cognitive tax, as psychologists estimate that returning to complex analytical work after an interruption often takes more than twenty minutes. Over an eight-hour shift, a dozen seemingly minor questions could consume half the day in mental reorientation alone, forcing engineers to rely on rushed shortcuts.\n\nTo break this cycle, managers had to replace ambient chatter with deliberate communication norms. Teams categorized inquiries by urgency, reserving instant chat for genuine system outages while shifting routine updates to structured daily threads. Meeting calendars were also audited so that collaborative reviews clustered in the afternoon, leaving mornings clear for architecture design and coding. Clear escalation rules—such as a dedicated phone line for critical client failures—reassured anxious team members that stepping away from chat during quiet blocks would not delay urgent fixes.\n\nSix months after adopting these boundaries, participating firms noticed benefits extending well beyond faster bug resolution and fewer production errors. Junior developers wrote clearer technical documentation because they could no longer rely on interrupting senior peers every few minutes for quick answers. Just as importantly, employees stopped logging back on late at night to finish tasks left undone during noisy afternoons, restoring a healthier boundary between work and personal time.',
        prompt: 'What resulted from introducing "core quiet hours"?',
        options: [
          'Spontaneous office conversations disappeared permanently.',
          'Software quality improved and burnout levels dropped.',
          'Employees had to work two extra hours every evening.',
          'Clients complained about slower response times.',
        ],
        correctIndex: 1,
        explanation:
          'Firms reported "both higher code quality and lower self-reported burnout."',
      },
      {
        id: 'cambridge-sim-1-q3',
        section: 'listening',
        audioText:
          'Hannah: Did you get a chance to look at the draft schedule for next month’s design sprint? Liam: I did, yeah. Honestly, cramming three client workshops into Tuesday afternoon feels unrealistic. Even if we trim the presentations, people will be too drained to give useful feedback by five o’clock. Hannah: Fair point. Let’s shift the third workshop to Wednesday morning when everyone’s fresh.',
        audioPlaysLimit: 2,
        prompt: 'What is Liam’s main concern about Tuesday afternoon?',
        options: [
          'The presentations are too short to cover the project.',
          'Participants will be too tired for the final workshop to be productive.',
          'The client prefers meeting on Wednesday afternoon.',
          'Hannah forgot to invite the design team.',
        ],
        correctIndex: 1,
        explanation:
          'Liam says people will be "too drained to give useful feedback by five o’clock."',
      },
      {
        id: 'cambridge-sim-1-q4',
        section: 'listening',
        audioText:
          'Hannah: Did you get a chance to look at the draft schedule for next month’s design sprint? Liam: I did, yeah. Honestly, cramming three client workshops into Tuesday afternoon feels unrealistic. Even if we trim the presentations, people will be too drained to give useful feedback by five o’clock. Hannah: Fair point. Let’s shift the third workshop to Wednesday morning when everyone’s fresh.',
        audioPlaysLimit: 2,
        prompt: 'What do Hannah and Liam agree to do?',
        options: [
          'Cancel the third client workshop.',
          'Shorten all presentations by half.',
          'Move the third workshop to Wednesday morning.',
          'Hold all workshops online instead.',
        ],
        correctIndex: 2,
        explanation:
          'Hannah agrees: "Let’s shift the third workshop to Wednesday morning when everyone’s fresh."',
      },
      {
        id: 'cambridge-sim-1-q5',
        section: 'language_use',
        prompt: 'Cambridge Key Word Transformation: "It was a mistake for the team to ignore the early warning signs." Complete using SHOULD: "The team _____ the early warning signs."',
        options: [
          'should not ignore',
          'should not have ignored',
          'should have not ignored',
          'shouldn’t be ignoring',
        ],
        correctIndex: 1,
        explanation:
          '"Should not have ignored" expresses past regret or criticism of a completed mistake.',
      },
      {
        id: 'cambridge-sim-1-q6',
        section: 'language_use',
        prompt: 'Choose the phrasal verb that fits: "We had to _____ the product launch until the security audit was finished."',
        options: [
          'put off',
          'put up',
          'put out',
          'put across',
        ],
        correctIndex: 0,
        explanation:
          '"Put off" means to postpone or delay.',
      },
    ],
    writingTask: {
      prompt:
        'Cambridge B2/C1 Report: Your company is considering making Friday afternoons "meeting-free" to boost focus. Write a report for your manager evaluating the current meeting culture, the potential benefits of meeting-free Fridays, and one recommendation for implementation.',
      minWords: 140,
      rubricCriteria: [
        'Clear report format with section headings',
        'Objective, semi-formal tone',
        'Specific evaluation and actionable recommendation',
        'Accurate grammar and cohesive devices',
      ],
      expectedKeywords: ['introduction', 'findings', 'productivity', 'collaboration', 'recommendation'],
      modelAnswer:
        'Introduction\nThis report evaluates the current scheduling of internal meetings and assesses the proposal to introduce meeting-free Friday afternoons.\n\nCurrent Situation\nAt present, staff spend an average of twelve hours per week in video calls, many of which overlap with peak concentration periods. Consequently, complex analytical tasks are frequently pushed into overtime.\n\nBenefits of Meeting-Free Fridays\nProtecting Friday afternoons from recurring calls would give teams an uninterrupted block to finalize weekly deliverables and clear administrative backlogs. Pilot schemes in comparable firms indicate higher morale and fewer missed deadlines.\n\nRecommendation\nI recommend trialing meeting-free Friday afternoons for an eight-week period, with an exception solely for urgent client escalations, followed by a brief staff survey to measure impact. Furthermore, protecting this weekly focus time would demonstrate that the company values sustainable productivity over performative busyness. The trial results could then inform a permanent policy for all departments.',
    },
  },
  {
    id: 'cambridge-sim-2',
    examTypeId: 'cambridge',
    languageCode: 'en',
    simulationNumber: 2,
    title: 'Cambridge B2/C1 — Simulado 2: Architecture & Adaptive Reuse',
    targetCefr: 'C1',
    durationMinutes: 45,
    questions: [
      {
        id: 'cambridge-sim-2-q1',
        section: 'reading',
        passageTitle: 'Breathing New Life into Industrial Shells',
        passageText:
          'Across post-industrial cities, derelict power stations, textile mills, and railway depots are increasingly being transformed into public libraries, galleries, and start-up hubs. Beyond preserving architectural character, adaptive reuse retains the "embodied carbon" already locked inside massive brick and steel frames—emissions that would otherwise be wasted through demolition and new concrete pouring. Nevertheless, repurposing century-old structures poses formidable acoustic and thermal challenges, often obliging architects to insert freestanding timber pods inside the original masonry shell.\n\nThis structural tactic—sometimes called building a box within a box—allows engineers to meet modern comfort standards without defacing heritage facades or drilling into fragile load-bearing stone. Uninsulated Victorian brickwork leaks heat rapidly in winter, traps dampness near foundations, and transmits heavy street rumble into quiet reading rooms or recording studios. By erecting cross-laminated timber rooms on specialized acoustic isolation pads inside the cavernous nave of a former turbine hall, designers create tightly sealed microclimates that require far less energy to heat and cool. Meanwhile, the surrounding industrial volume becomes an atmospheric public atrium that buffers outdoor noise, hosts informal exhibitions, and showcases exposed cast-iron trusses. Because the timber insertions remain structurally independent, future generations can even dismantle or reconfigure interior offices without harming the historic envelope.\n\nFinancial realities frequently dictate how ambitious these conversions can be. Beneath worn floorboards, legacy industrial sites commonly conceal asbestos pipe lagging, lead paint, or soil contaminated by decades of coal ash, heavy metals, and machine lubricants. Environmental remediation and structural underpinning introduce unpredictable upfront costs that rarely trouble greenfield construction, making commercial lenders cautious unless municipal grants or heritage tax credits bridge the funding gap. Even seemingly straightforward upgrades—such as threading modern ventilation ducts, accessible elevators, and fire sprinklers through riveted steel beams—require bespoke engineering rather than off-the-shelf templates. Local building codes written primarily for new construction can also delay approvals when narrow historic staircases or oversized window bays defy standard fire-egress formulas. Yet successful conversions regularly anchor broader neighborhood renewal, drawing foot traffic and small independent businesses to overlooked waterfronts and rail corridors without erasing local working-class memory.\n\nAs climate targets tighten across urban planning departments, adaptive reuse is shifting from a boutique cultural gesture to a mainstream carbon-accounting priority. Because cement and primary steel manufacturing generate substantial global greenhouse gases, demolishing a sound structural frame simply to erect a glass tower increasingly fails environmental scrutiny. Several European municipalities now require developers to submit whole-life carbon assessments before receiving a demolition permit, effectively placing the burden of proof on tearing down rather than refurbishing. Major design competitions increasingly award bonus points to proposals that salvage existing foundations and reuse masonry on site. In this changing regulatory climate, the industrial shell is no longer viewed as obsolete clutter awaiting a wrecking ball, but as a structural bank whose long-term environmental dividends grow every year it remains standing. Architects trained in heritage conservation now collaborate early with structural engineers and acousticians so that historic masonry and contemporary timber craftsmanship reinforce one another seamlessly for another century of civic life.',
        prompt: 'What environmental advantage of adaptive reuse is highlighted?',
        options: [
          'Old brick walls generate renewable electricity.',
          'It avoids the carbon emissions of demolition and new construction.',
          'Timber pods absorb industrial pollutants from the soil.',
          'Railway depots require no heating in winter.',
        ],
        correctIndex: 1,
        explanation:
          'Adaptive reuse retains embodied carbon that would otherwise be wasted through demolition and new concrete pouring.',
      },
      {
        id: 'cambridge-sim-2-q2',
        section: 'reading',
        passageTitle: 'Breathing New Life into Industrial Shells',
        passageText:
          'Across post-industrial cities, derelict power stations, textile mills, and railway depots are increasingly being transformed into public libraries, galleries, and start-up hubs. Beyond preserving architectural character, adaptive reuse retains the "embodied carbon" already locked inside massive brick and steel frames—emissions that would otherwise be wasted through demolition and new concrete pouring. Nevertheless, repurposing century-old structures poses formidable acoustic and thermal challenges, often obliging architects to insert freestanding timber pods inside the original masonry shell.\n\nThis structural tactic—sometimes called building a box within a box—allows engineers to meet modern comfort standards without defacing heritage facades or drilling into fragile load-bearing stone. Uninsulated Victorian brickwork leaks heat rapidly in winter, traps dampness near foundations, and transmits heavy street rumble into quiet reading rooms or recording studios. By erecting cross-laminated timber rooms on specialized acoustic isolation pads inside the cavernous nave of a former turbine hall, designers create tightly sealed microclimates that require far less energy to heat and cool. Meanwhile, the surrounding industrial volume becomes an atmospheric public atrium that buffers outdoor noise, hosts informal exhibitions, and showcases exposed cast-iron trusses. Because the timber insertions remain structurally independent, future generations can even dismantle or reconfigure interior offices without harming the historic envelope.\n\nFinancial realities frequently dictate how ambitious these conversions can be. Beneath worn floorboards, legacy industrial sites commonly conceal asbestos pipe lagging, lead paint, or soil contaminated by decades of coal ash, heavy metals, and machine lubricants. Environmental remediation and structural underpinning introduce unpredictable upfront costs that rarely trouble greenfield construction, making commercial lenders cautious unless municipal grants or heritage tax credits bridge the funding gap. Even seemingly straightforward upgrades—such as threading modern ventilation ducts, accessible elevators, and fire sprinklers through riveted steel beams—require bespoke engineering rather than off-the-shelf templates. Local building codes written primarily for new construction can also delay approvals when narrow historic staircases or oversized window bays defy standard fire-egress formulas. Yet successful conversions regularly anchor broader neighborhood renewal, drawing foot traffic and small independent businesses to overlooked waterfronts and rail corridors without erasing local working-class memory.\n\nAs climate targets tighten across urban planning departments, adaptive reuse is shifting from a boutique cultural gesture to a mainstream carbon-accounting priority. Because cement and primary steel manufacturing generate substantial global greenhouse gases, demolishing a sound structural frame simply to erect a glass tower increasingly fails environmental scrutiny. Several European municipalities now require developers to submit whole-life carbon assessments before receiving a demolition permit, effectively placing the burden of proof on tearing down rather than refurbishing. Major design competitions increasingly award bonus points to proposals that salvage existing foundations and reuse masonry on site. In this changing regulatory climate, the industrial shell is no longer viewed as obsolete clutter awaiting a wrecking ball, but as a structural bank whose long-term environmental dividends grow every year it remains standing. Architects trained in heritage conservation now collaborate early with structural engineers and acousticians so that historic masonry and contemporary timber craftsmanship reinforce one another seamlessly for another century of civic life.',
        prompt: 'Why do architects sometimes build freestanding timber pods inside old buildings?',
        options: [
          'To conceal damaged brick exteriors from pedestrians.',
          'To overcome soundproofing and insulation difficulties.',
          'Because masonry shells cannot support any roof.',
          'To satisfy laws banning steel in public libraries.',
        ],
        correctIndex: 1,
        explanation:
          'They insert freestanding timber pods to address "formidable acoustic and thermal challenges."',
      },
      {
        id: 'cambridge-sim-2-q3',
        section: 'listening',
        audioText:
          'Interviewer: Welcome, Clara. Your studio just won the regional prize for converting the 1920s grain silo into a community theater. What was the trickiest moment during construction? Clara: Everyone assumes it was reinforcing the concrete cylinders, which actually went smoothly. What nearly derailed our budget was discovering asbestos insulation beneath the loading bay—we had to halt site work for six weeks while specialist contractors cleared it safely.',
        audioPlaysLimit: 2,
        prompt: 'What caused the unexpected six-week delay on Clara’s project?',
        options: [
          'Reinforcing the concrete grain cylinders.',
          'A dispute over the regional architecture prize.',
          'Removing hazardous insulation found under the loading bay.',
          'Waiting for community theater seating to arrive.',
        ],
        correctIndex: 2,
        explanation:
          'Clara says discovering asbestos insulation beneath the loading bay forced them to halt work for six weeks.',
      },
      {
        id: 'cambridge-sim-2-q4',
        section: 'listening',
        audioText:
          'Interviewer: Welcome, Clara. Your studio just won the regional prize for converting the 1920s grain silo into a community theater. What was the trickiest moment during construction? Clara: Everyone assumes it was reinforcing the concrete cylinders, which actually went smoothly. What nearly derailed our budget was discovering asbestos insulation beneath the loading bay—we had to halt site work for six weeks while specialist contractors cleared it safely.',
        audioPlaysLimit: 2,
        prompt: 'How did the reinforcement of the concrete cylinders go?',
        options: [
          'It nearly derailed the entire budget.',
          'It went without major problems.',
          'It had to be redone after six weeks.',
          'It was handled by the community volunteers.',
        ],
        correctIndex: 1,
        explanation:
          'Clara notes that reinforcing the concrete cylinders "actually went smoothly."',
      },
      {
        id: 'cambridge-sim-2-q5',
        section: 'language_use',
        prompt: 'Choose the correct word for this C1 cloze gap: "The renovation was completed on schedule, _____ minor setbacks with the electrical wiring."',
        options: [
          'notwithstanding',
          'provided',
          'whereas',
          'furthermore',
        ],
        correctIndex: 0,
        explanation:
          '"Notwithstanding" means in spite of / despite, fitting a noun phrase ("minor setbacks...").',
      },
      {
        id: 'cambridge-sim-2-q6',
        section: 'language_use',
        prompt: 'Complete the Key Word Transformation using ACCOUNT: "Architects must consider acoustic comfort when designing open halls." -> "Acoustic comfort must _____ when designing open halls."',
        options: [
          'be taken into account',
          'take on account',
          'be made account of',
          'have account for',
        ],
        correctIndex: 0,
        explanation:
          '"Be taken into account" is the passive form of "take into account" (consider).',
      },
    ],
    writingTask: {
      prompt:
        'Cambridge C1 Essay: Your town council is deciding whether to demolish a historic vacant factory to build a modern sports complex or renovate the factory into a cultural center. Write an essay discussing both options and recommending which should be prioritized.',
      minWords: 150,
      rubricCriteria: [
        'Sophisticated argument weighing heritage, cost, and community need',
        'Clear thesis and persuasive conclusion',
        'C1 vocabulary and complex structures (inversion, participle clauses)',
        'Cohesive flow',
      ],
      expectedKeywords: ['heritage', 'adaptive reuse', 'community', 'cost', 'sustainability', 'recommend'],
      modelAnswer:
        'Deciding the fate of a vacant historic factory requires balancing cultural preservation against practical community needs. Both demolishing the site for a modern sports complex and converting it into a cultural center offer tangible benefits, yet adaptive reuse presents the more sustainable long-term choice.\n\nConstructing a purpose-built sports facility would undoubtedly address immediate gaps in recreational infrastructure, offering energy-efficient courts and accessible changing rooms. However, demolishing a structurally sound landmark squanders its embodied carbon and erases a visible link to the town’s industrial past.\n\nRenovating the factory into a cultural center, by contrast, preserves architectural character while providing flexible spaces for exhibitions, youth workshops, and local enterprises. Although retrofitting older masonry demands careful budgeting, phased renovation can spread costs over several years. Therefore, the council should prioritize adaptive reuse, retaining the building’s historic shell for contemporary civic life. In short, the factory’s past need not be erased for the town to meet its future needs.',
    },
  },
  {
    id: 'cambridge-sim-3',
    examTypeId: 'cambridge',
    languageCode: 'en',
    simulationNumber: 3,
    title: 'Cambridge B2/C1 — Simulado 3: Media & Journalism',
    targetCefr: 'B2',
    durationMinutes: 45,
    questions: [
      {
        id: 'cambridge-sim-3-q1',
        section: 'reading',
        passageTitle: 'Slow Journalism in an Age of Breaking Alerts',
        passageText:
          'In an era dominated by real-time newsfeeds and algorithmic headlines, a growing number of independent publications are championing "slow journalism." Rather than racing to publish unverified updates within seconds of an event, these outlets invest months in investigative reporting, fact-checking, and narrative depth. Readers who subscribe to quarterly print journals or long-form newsletters often cite relief from notification fatigue as a primary reason for paying—demonstrating that patience and accuracy remain commercially viable.\n\nThe rise of slow journalism reflects growing frustration with the economics of click-driven media. When newsrooms depend heavily on programmatic advertising, traffic volume matters more than clarity, tempting editors to repackage press releases or amplify polarized rumors before basic facts are confirmed. By contrast, reader-supported publications rely on annual memberships rather than page views, freeing reporters to trace supply chains, interview overlooked witnesses, and revisit communities long after television cameras have moved on. Fewer articles are published each week, yet each piece undergoes rigorous legal and editorial review before reaching subscribers.\n\nProducing this kind of reporting requires distinct workflows and editorial patience. A single investigation into regional water contamination or labor practices might pair a staff writer with a data analyst, a field photographer, and an illustrator over half a year. Instead of chasing daily commentary, editors curate thematic issues that examine the structural roots behind recurring headlines. Readers appreciate receiving a finite edition on a predictable schedule, knowing they can finish it over a weekend without encountering endless sidebars, pop-up ads, or breaking-news banners.\n\nAdmittedly, slow journalism cannot replace rapid public-interest reporting during emergencies such as severe storms, national elections, or sudden financial collapses. Citizens still need timely, verified dispatches when events unfold hour by hour and public safety depends on immediate guidance. Even so, the enduring commercial appeal of slower outlets proves that audiences have not lost their appetite for thoughtful analysis—they were simply waiting for formats designed for deep comprehension rather than constant distraction.',
        prompt: 'What distinguishes "slow journalism" from conventional real-time news?',
        options: [
          'It relies on algorithms to write headlines faster.',
          'It prioritizes thorough investigation and verification over speed.',
          'It avoids publishing any print editions.',
          'It is funded exclusively by breaking-news alerts.',
        ],
        correctIndex: 1,
        explanation:
          'Slow journalism invests months in investigative reporting, fact-checking, and narrative depth rather than racing to publish first.',
      },
      {
        id: 'cambridge-sim-3-q2',
        section: 'reading',
        passageTitle: 'Slow Journalism in an Age of Breaking Alerts',
        passageText:
          'In an era dominated by real-time newsfeeds and algorithmic headlines, a growing number of independent publications are championing "slow journalism." Rather than racing to publish unverified updates within seconds of an event, these outlets invest months in investigative reporting, fact-checking, and narrative depth. Readers who subscribe to quarterly print journals or long-form newsletters often cite relief from notification fatigue as a primary reason for paying—demonstrating that patience and accuracy remain commercially viable.\n\nThe rise of slow journalism reflects growing frustration with the economics of click-driven media. When newsrooms depend heavily on programmatic advertising, traffic volume matters more than clarity, tempting editors to repackage press releases or amplify polarized rumors before basic facts are confirmed. By contrast, reader-supported publications rely on annual memberships rather than page views, freeing reporters to trace supply chains, interview overlooked witnesses, and revisit communities long after television cameras have moved on. Fewer articles are published each week, yet each piece undergoes rigorous legal and editorial review before reaching subscribers.\n\nProducing this kind of reporting requires distinct workflows and editorial patience. A single investigation into regional water contamination or labor practices might pair a staff writer with a data analyst, a field photographer, and an illustrator over half a year. Instead of chasing daily commentary, editors curate thematic issues that examine the structural roots behind recurring headlines. Readers appreciate receiving a finite edition on a predictable schedule, knowing they can finish it over a weekend without encountering endless sidebars, pop-up ads, or breaking-news banners.\n\nAdmittedly, slow journalism cannot replace rapid public-interest reporting during emergencies such as severe storms, national elections, or sudden financial collapses. Citizens still need timely, verified dispatches when events unfold hour by hour and public safety depends on immediate guidance. Even so, the enduring commercial appeal of slower outlets proves that audiences have not lost their appetite for thoughtful analysis—they were simply waiting for formats designed for deep comprehension rather than constant distraction.',
        prompt: 'Why do many subscribers say they are willing to pay for slow journalism?',
        options: [
          'They want to receive more frequent smartphone notifications.',
          'They appreciate escaping constant alerts and reading in-depth work.',
          'Quarterly print journals are cheaper than free websites.',
          'They prefer unverified updates over long-form articles.',
        ],
        correctIndex: 1,
        explanation:
          'Subscribers "cite relief from notification fatigue as a primary reason for paying."',
      },
      {
        id: 'cambridge-sim-3-q3',
        section: 'listening',
        audioText:
          'Editor: Marco, I really enjoyed your feature on local community radio stations, especially the interview with the volunteer sound engineer. One small tweak before we go to press: the opening anecdote runs a bit long, so readers don’t reach your main argument until page three. Could you tighten those first two paragraphs?',
        audioPlaysLimit: 2,
        prompt: 'What does the editor ask Marco to revise?',
        options: [
          'Remove the interview with the sound engineer.',
          'Shorten the opening paragraphs so the main point appears earlier.',
          'Add two more pages to the end of the feature.',
          'Change the topic from community radio to podcasts.',
        ],
        correctIndex: 1,
        explanation:
          'The editor asks Marco to "tighten those first two paragraphs" because readers don’t reach the main argument until page three.',
      },
      {
        id: 'cambridge-sim-3-q4',
        section: 'listening',
        audioText:
          'Editor: Marco, I really enjoyed your feature on local community radio stations, especially the interview with the volunteer sound engineer. One small tweak before we go to press: the opening anecdote runs a bit long, so readers don’t reach your main argument until page three. Could you tighten those first two paragraphs?',
        audioPlaysLimit: 2,
        prompt: 'What part of Marco’s article did the editor particularly praise?',
        options: [
          'The opening anecdote',
          'The page-three layout',
          'The interview with the volunteer sound engineer',
          'The headline choices',
        ],
        correctIndex: 2,
        explanation:
          'The editor says, "I really enjoyed your feature..., especially the interview with the volunteer sound engineer."',
      },
      {
        id: 'cambridge-sim-3-q5',
        section: 'language_use',
        prompt: 'Choose the correct word formation: "The editor praised the reporter’s _____ attention to detail." (METICULOUS)',
        options: [
          'meticulous',
          'meticulously',
          'meticulousness',
          'meticulosity',
        ],
        correctIndex: 0,
        explanation:
          'An adjective ("meticulous") modifies the noun phrase "attention to detail".',
      },
      {
        id: 'cambridge-sim-3-q6',
        section: 'language_use',
        prompt: 'Complete the sentence: "Scarcely had the article been published _____ dozens of readers wrote in with additional historical photos."',
        options: [
          'when',
          'than',
          'after',
          'since',
        ],
        correctIndex: 0,
        explanation:
          '"Scarcely ... when" (like "Hardly ... when") is the standard correlative pair, whereas "No sooner" pairs with "than".',
      },
    ],
    writingTask: {
      prompt:
        'Cambridge B2/C1 Review: Write a review of a documentary, podcast, or magazine you recently followed, explaining what makes it engaging, who would enjoy it most, and any aspect that could be improved.',
      minWords: 140,
      rubricCriteria: [
        'Engaging title and semi-formal review tone',
        'Descriptive language and balanced evaluation',
        'Clear recommendation for a target audience',
        'Accurate grammar and natural idiomatic expressions',
      ],
      expectedKeywords: ['engaging', 'episode', 'narration', 'audience', 'recommend', 'drawback'],
      modelAnswer:
        'The Sound of Cities: A Review\n\nIf you are tired of superficial news podcasts, "The Sound of Cities" offers a refreshing alternative. Each thirty-minute episode explores how urban acoustics—from tram bells in Lisbon to night markets in Taipei—shape the daily rhythm of neighborhoods.\n\nWhat makes the series stand out is its restrained narration. Rather than crowding every second with commentary, the producers let ambient recordings breathe, allowing listeners to immerse themselves in each location before historians explain the context.\n\nThe only minor drawback is the irregular release schedule, which can leave subscribers waiting weeks between episodes. Even so, anyone interested in urban culture, travel, or thoughtful audio storytelling will find this podcast thoroughly rewarding. Its calm pacing also makes complex topics feel accessible without oversimplifying them for casual listeners. For these reasons, I would happily recommend it to anyone curious about the hidden soundscapes of everyday cities.',
    },
  },
  {
    id: 'cambridge-sim-4',
    examTypeId: 'cambridge',
    languageCode: 'en',
    simulationNumber: 4,
    title: 'Cambridge B2/C1 — Simulado 4: Biodiversity & Rewilding',
    targetCefr: 'C1',
    durationMinutes: 45,
    questions: [
      {
        id: 'cambridge-sim-4-q1',
        section: 'reading',
        passageTitle: 'Trophic Cascades and Keystone Species',
        passageText:
          'Rewilding initiatives aim to restore self-regulating ecosystems by reintroducing missing "keystone species"—organisms whose ecological impact is disproportionately large relative to their population size. A classic illustration comes from riverine valleys where the return of beavers transformed straight, fast-flowing channels into terraced networks of ponds and wetlands. By slowing water velocity, beaver dams trap sediment, recharge aquifers, and create sheltered nurseries for juvenile trout and amphibians, demonstrating how a single species can reshape an entire landscape.\n\nThe concept itself was formalized by marine ecologist Robert Paine in the 1960s after he systematically removed predatory sea stars from rocky intertidal pools along Washington\'s Pacific coast. Without sea stars feeding on dominant mussels, mussel beds rapidly crowded out barnacles, limpets, and seaweeds, collapsing a diverse community of fifteen species into a near-monoculture within a few seasons. Paine\'s experiment proved that ecosystems are not merely passive pyramids regulated from the bottom up by sunlight and nutrients; top-down pressures exerted by relatively scarce consumers often preserve ecological space for weaker competitors. Remove that biological linchpin, and the architecture of biodiversity unravels in cascading stages.\n\nIn terrestrial conservation, comparable trophic cascades have been documented following the return of apex predators such as gray wolves to large mountain parks. Beyond directly curbing elk numbers, predator presence alters herbivore foraging behavior, discouraging herds from lingering along exposed riverbanks and gravel bars where escape routes are limited. Relieved of constant summer browsing, streamside willows, cottonwoods, and aspens rebound vigorously, stabilizing eroding banks with deep root mats and shading cool pools vital for spawning fish. Migratory songbirds return to the recovering canopy while scavengers—from ravens to carrion beetles—benefit from year-round carcasses left behind by hunting packs, illustrating how behavioral caution ripples across plant and animal guilds alike. Even less charismatic species act as indispensable engineers: prairie dogs aerate compacted grassland soils through extensive burrowing, creating shelter for burrowing owls and black-footed ferrets while attracting grazing bison to nutrient-rich shoots.\n\nDespite these encouraging recoveries, reintroducing keystone species rarely proceeds without social and economic friction. Restored wetlands can submerge low-lying farm tracks or clog agricultural drainage ditches, while apex carnivores occasionally threaten sheep and cattle along unfenced pasture boundaries. Critics also caution against expecting identical ecological outcomes in every landscape, since human infrastructure, invasive weeds, and fragmented habitats can dampen natural recovery. Successful rewilding projects therefore pair ecological science with practical coexistence tools, including flow-control pipes installed inside beaver dams to prevent road flooding, rapid compensation funds, and solar-powered electric fencing. Watershed trials in Scotland and southern England confirm that beaver-engineered ponds still retain winter storm runoff and sustain summer baseflows even in managed landscapes. Where local landowners share stewardship rather than bearing hidden costs alone, keystone species become durable allies in climate adaptation and watershed resilience. Long-term ecological monitoring across restored valleys confirms that modest investments in coexistence fencing and drainage bypasses cost far less than repairing downstream flood damage after intense storms, turning once-controversial wildlife programs into pragmatic community infrastructure.',
        prompt: 'What defines a "keystone species" according to the passage?',
        options: [
          'It is always the largest predator in a valley.',
          'Its influence on the ecosystem far exceeds what its numbers alone suggest.',
          'It can survive without water or wetlands.',
          'It prevents amphibians from breeding in ponds.',
        ],
        correctIndex: 1,
        explanation:
          'Keystone species have an ecological impact "disproportionately large relative to their population size."',
      },
      {
        id: 'cambridge-sim-4-q2',
        section: 'reading',
        passageTitle: 'Trophic Cascades and Keystone Species',
        passageText:
          'Rewilding initiatives aim to restore self-regulating ecosystems by reintroducing missing "keystone species"—organisms whose ecological impact is disproportionately large relative to their population size. A classic illustration comes from riverine valleys where the return of beavers transformed straight, fast-flowing channels into terraced networks of ponds and wetlands. By slowing water velocity, beaver dams trap sediment, recharge aquifers, and create sheltered nurseries for juvenile trout and amphibians, demonstrating how a single species can reshape an entire landscape.\n\nThe concept itself was formalized by marine ecologist Robert Paine in the 1960s after he systematically removed predatory sea stars from rocky intertidal pools along Washington\'s Pacific coast. Without sea stars feeding on dominant mussels, mussel beds rapidly crowded out barnacles, limpets, and seaweeds, collapsing a diverse community of fifteen species into a near-monoculture within a few seasons. Paine\'s experiment proved that ecosystems are not merely passive pyramids regulated from the bottom up by sunlight and nutrients; top-down pressures exerted by relatively scarce consumers often preserve ecological space for weaker competitors. Remove that biological linchpin, and the architecture of biodiversity unravels in cascading stages.\n\nIn terrestrial conservation, comparable trophic cascades have been documented following the return of apex predators such as gray wolves to large mountain parks. Beyond directly curbing elk numbers, predator presence alters herbivore foraging behavior, discouraging herds from lingering along exposed riverbanks and gravel bars where escape routes are limited. Relieved of constant summer browsing, streamside willows, cottonwoods, and aspens rebound vigorously, stabilizing eroding banks with deep root mats and shading cool pools vital for spawning fish. Migratory songbirds return to the recovering canopy while scavengers—from ravens to carrion beetles—benefit from year-round carcasses left behind by hunting packs, illustrating how behavioral caution ripples across plant and animal guilds alike. Even less charismatic species act as indispensable engineers: prairie dogs aerate compacted grassland soils through extensive burrowing, creating shelter for burrowing owls and black-footed ferrets while attracting grazing bison to nutrient-rich shoots.\n\nDespite these encouraging recoveries, reintroducing keystone species rarely proceeds without social and economic friction. Restored wetlands can submerge low-lying farm tracks or clog agricultural drainage ditches, while apex carnivores occasionally threaten sheep and cattle along unfenced pasture boundaries. Critics also caution against expecting identical ecological outcomes in every landscape, since human infrastructure, invasive weeds, and fragmented habitats can dampen natural recovery. Successful rewilding projects therefore pair ecological science with practical coexistence tools, including flow-control pipes installed inside beaver dams to prevent road flooding, rapid compensation funds, and solar-powered electric fencing. Watershed trials in Scotland and southern England confirm that beaver-engineered ponds still retain winter storm runoff and sustain summer baseflows even in managed landscapes. Where local landowners share stewardship rather than bearing hidden costs alone, keystone species become durable allies in climate adaptation and watershed resilience. Long-term ecological monitoring across restored valleys confirms that modest investments in coexistence fencing and drainage bypasses cost far less than repairing downstream flood damage after intense storms, turning once-controversial wildlife programs into pragmatic community infrastructure.',
        prompt: 'Which effect of beaver dams is NOT mentioned in the passage?',
        options: [
          'Reducing the speed of flowing water',
          'Replenishing underground water reserves',
          'Providing safe habitats for young fish',
          'Eliminating all seasonal rainfall',
        ],
        correctIndex: 3,
        explanation:
          'Slowing water, recharging aquifers, and sheltering juvenile trout are all mentioned; eliminating rainfall is not.',
      },
      {
        id: 'cambridge-sim-4-q3',
        section: 'listening',
        audioText:
          'Ranger: Welcome to the Highland Reserve volunteer briefing. Today we’re mapping wildflower meadows along the eastern ridge. Before we set off, please remember that livestock are grazing in the lower pasture, so keep every gate latched behind you. Also, if you spot any ground-nesting birds, note the GPS coordinates on your tablet and move at least fifty meters away so they aren’t disturbed.',
        audioPlaysLimit: 2,
        prompt: 'What should volunteers do if they encounter ground-nesting birds?',
        options: [
          'Chase them away from the livestock pasture.',
          'Record their location and keep a safe distance.',
          'Take close-up photos for the visitor center.',
          'Leave the meadow gates open.',
        ],
        correctIndex: 1,
        explanation:
          'Volunteers should "note the GPS coordinates on your tablet and move at least fifty meters away."',
      },
      {
        id: 'cambridge-sim-4-q4',
        section: 'listening',
        audioText:
          'Ranger: Welcome to the Highland Reserve volunteer briefing. Today we’re mapping wildflower meadows along the eastern ridge. Before we set off, please remember that livestock are grazing in the lower pasture, so keep every gate latched behind you. Also, if you spot any ground-nesting birds, note the GPS coordinates on your tablet and move at least fifty meters away so they aren’t disturbed.',
        audioPlaysLimit: 2,
        prompt: 'Why is it important to latch the gates?',
        options: [
          'To keep wildflower seeds from blowing away.',
          'Because farm animals are grazing in the lower pasture.',
          'To block tourists from reaching the eastern ridge.',
          'To protect the GPS tablets from wind.',
        ],
        correctIndex: 1,
        explanation:
          'Livestock are grazing in the lower pasture, so gates must stay latched.',
      },
      {
        id: 'cambridge-sim-4-q5',
        section: 'language_use',
        prompt: 'Choose the correct preposition to complete this C1 sentence: "The success of rural rewilding hinges _____ close cooperation with local farmers."',
        options: [
          'on',
          'in',
          'at',
          'by',
        ],
        correctIndex: 0,
        explanation:
          'The verb "hinge" collocates with "on" (or "upon"), meaning to depend entirely on.',
      },
      {
        id: 'cambridge-sim-4-q6',
        section: 'language_use',
        prompt: 'Select the sentence that uses a participle clause accurately:',
        options: [
          'Restored to its natural floodplains, the river began supporting diverse birdlife again.',
          'Restoring to its natural floodplains, diverse birdlife returned to the river.',
          'Having restore to its natural floodplains, the river supported birdlife.',
          'Being restoring to its floodplains, the river supported birdlife.',
        ],
        correctIndex: 0,
        explanation:
          '"Restored to its natural floodplains" correctly modifies the subject "the river" in passive participle form.',
      },
    ],
    writingTask: {
      prompt:
        'Cambridge C1 Proposal: Your local environmental committee has funds for one nature-restoration project. Write a proposal advocating for either urban pollinator corridors or wetland restoration, outlining the objectives, expected benefits, and practical steps.',
      minWords: 150,
      rubricCriteria: [
        'Clear proposal structure with headings',
        'Persuasive, formal register suitable for a committee',
        'Realistic objectives and implementation steps',
        'C1 lexical range and grammatical accuracy',
      ],
      expectedKeywords: ['proposal', 'objectives', 'biodiversity', 'wetland', 'implementation', 'long-term'],
      modelAnswer:
        'Proposal: Municipal Wetland Restoration Project\n\nObjective\nThis proposal recommends allocating the committee’s annual conservation grant to restoring the neglected marshland along the southern creek.\n\nRationale and Benefits\nRestoring native reeds and shallow retention pools will deliver dual benefits: absorbing heavy seasonal rainfall to protect nearby neighborhoods from flooding, and re-establishing breeding habitats for migratory birds and amphibians. Unlike ornamental parks, self-sustaining wetlands require minimal mowing or irrigation once established.\n\nImplementation Plan\nPhase one involves clearing invasive brush and re-contouring drainage channels in autumn. Phase two will engage local schools in planting native sedges in spring. Clear signage and a raised boardwalk will also allow residents to enjoy the site without disturbing sensitive wildlife. With modest recurring maintenance and volunteer monitoring, the restored wetland would remain a resilient asset for decades. I therefore respectfully ask the committee to approve this project at the next funding meeting. Its educational value for local schools would further strengthen the case for approval.',
    },
  },
];
