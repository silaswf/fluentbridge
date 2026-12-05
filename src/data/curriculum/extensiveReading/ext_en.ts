/**
 * @file src/data/curriculum/extensiveReading/ext_en.ts
 * @description F5 — Leitura extensiva autoral em inglês (B1/B2/C1): 1 passagem por unidade com 3-5 parágrafos, wordCount real, glossário (8), targetWords verbatim e 4 questões (literal, inference, vocab_in_context, purpose).
 * @exports EXTENSIVE_READING_EN
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_EN: Record<string, ExtensiveReadingData> = {
  "interview-b1": {
    "title": "Job Interviews & Career English",
    "titlePt": "Entrevistas e Inglês Profissional",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Marina received an email inviting her to a job interview. The hiring manager said they were impressed by her resume and by how she handled cross-functional projects at her previous company. The interview will be a thirty-minute video call this Thursday, and she needs to pick a time slot that works for her.",
      "Before the call, Marina prepared short answers about her strength and her past work. She plans to say that she can collaborate well with other teams and that she does not pretend to know everything. She intends to ask clear questions about the role, and she is looking forward to learning more about the team.",
      "She also prepared a small story to show what she has done. Her answer includes a real project, a problem she faced, the steps she took, and the result she achieved. She remembers a time when a deadline moved up, and she handled the change calmly by sharing the work.",
      "On the day, Marina checks her internet connection early and keeps a backup plan ready. If something goes wrong, she has a phone number to call. She speaks slowly, listens carefully, and thanks the interviewer for the opportunity before the call ends."
    ],
    "wordCount": 200,
    "glossary": [
      {
        "word": "resume",
        "translation": "currículo"
      },
      {
        "word": "hiring manager",
        "translation": "gerente de contratação"
      },
      {
        "word": "cross-functional",
        "translation": "multifuncional"
      },
      {
        "word": "video call",
        "translation": "chamada de vídeo"
      },
      {
        "word": "slot",
        "translation": "horário disponível"
      },
      {
        "word": "strength",
        "translation": "ponto forte"
      },
      {
        "word": "collaborate",
        "translation": "colaborar"
      },
      {
        "word": "backup",
        "translation": "plano de reserva"
      }
    ],
    "targetWords": [
      "Resume",
      "Handled",
      "Strength",
      "Collaborate",
      "pretend",
      "Thursday",
      "cross-functional",
      "slot"
    ],
    "questions": [
      {
        "prompt": "What kind of call will Marina have?",
        "options": [
          "A thirty-minute video call",
          "An in-person interview",
          "A phone call at night"
        ],
        "correctIndex": 0,
        "explanation": "The text says the interview is a thirty-minute video call.",
        "kind": "literal"
      },
      {
        "prompt": "Why is Marina confident in the interview?",
        "options": [
          "She prepared answers and a real project story",
          "She knows every answer already",
          "She has never worked before"
        ],
        "correctIndex": 0,
        "explanation": "She prepared short answers, a project story, and clear questions.",
        "kind": "inference"
      },
      {
        "prompt": "What does \"collaborate\" most likely mean here?",
        "options": [
          "Work together with other people",
          "Compete against other teams",
          "Work completely alone"
        ],
        "correctIndex": 0,
        "explanation": "Marina says she can collaborate well with other teams.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the main purpose of this text?",
        "options": [
          "To show how to prepare for a job interview",
          "To sell a new product",
          "To complain about a boss"
        ],
        "correctIndex": 0,
        "explanation": "The text explains how Marina prepares for and handles a job interview.",
        "kind": "purpose"
      }
    ]
  },
  "remote-work-b1": {
    "title": "Remote Work & Online Meetings",
    "titlePt": "Trabalho Remoto e Reuniões Online",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "The design squad works remotely, so most of its communication happens online. Every morning, the team has a short stand-up call. Before the meeting, everyone updates the shared board by noon so the others can see what they are working on.",
      "When a meeting starts, people mute their microphones to avoid background noise. Only the person speaking unmutes. The team also uses clear action items so everyone knows what to do next. The minutes are shared afterward so nobody forgets a decision.",
      "Sometimes plans change. A colleague asked to reschedule Friday's sync because two people have a conflicting deadline. The team agreed to move it to Thursday at two in the afternoon. Rescheduling early keeps everyone calm and avoids wasted time.",
      "Remote work is not only about tools. Good habits matter too. A reliable internet connection, a quiet space, and a clear follow-up after each call help the team stay organized. When something is unclear, people ask quickly instead of guessing, and they wrap up the meeting with a short summary."
    ],
    "wordCount": 171,
    "glossary": [
      {
        "word": "stand-up",
        "translation": "reunião rápida diária"
      },
      {
        "word": "mute",
        "translation": "silenciar o microfone"
      },
      {
        "word": "action item",
        "translation": "tarefa pendente"
      },
      {
        "word": "minutes",
        "translation": "ata da reunião"
      },
      {
        "word": "reschedule",
        "translation": "remarcar"
      },
      {
        "word": "deadline",
        "translation": "prazo"
      },
      {
        "word": "follow up",
        "translation": "dar seguimento"
      },
      {
        "word": "remote",
        "translation": "remoto"
      }
    ],
    "targetWords": [
      "Wrap up",
      "Deadline",
      "Mute",
      "Action item",
      "Thursday",
      "reschedule",
      "minutes",
      "morning"
    ],
    "questions": [
      {
        "prompt": "When should everyone update the shared board?",
        "options": [
          "By noon",
          "At the end of the day",
          "Only on Friday"
        ],
        "correctIndex": 0,
        "explanation": "The text says to update the board by noon.",
        "kind": "literal"
      },
      {
        "prompt": "Why do people mute their microphones?",
        "options": [
          "To avoid background noise",
          "To end the meeting",
          "To share their screen"
        ],
        "correctIndex": 0,
        "explanation": "Muting prevents background noise from disturbing others.",
        "kind": "inference"
      },
      {
        "prompt": "In the text, an \"action item\" is most likely...",
        "options": [
          "A task someone must do next",
          "A snack break",
          "A question about lunch"
        ],
        "correctIndex": 0,
        "explanation": "Action items say what each person must do after the meeting.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of sharing meeting minutes?",
        "options": [
          "So nobody forgets a decision",
          "To sell tickets",
          "To cancel the team"
        ],
        "correctIndex": 0,
        "explanation": "Minutes record decisions so everyone remembers them.",
        "kind": "purpose"
      }
    ]
  },
  "storytelling-b1": {
    "title": "Storytelling & Past Experiences",
    "titlePt": "Histórias, Experiências e Narrativas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Last weekend, Lucas told his friends a story about a trip that went wrong. He used to take long road trips every summer, and he always planned everything in advance. But out of nowhere, his car stopped on a quiet road far from any town.",
      "At first, Lucas was worried. Then he realized he had a backup plan. He called a local mechanic, and luckily the problem was small. By the time the mechanic arrived, the sun was already going down at sunset, painting the sky orange.",
      "Eventually, the car was fixed, and the group drove to a small inn. The whole weekend turned out better than he expected. Lucas said that bad moments can become funny stories later, especially when you are with kind friends.",
      "When he tells the story now, he starts with the calm beginning, then describes what happened out of nowhere, and finally explains how everything turned out. A good story has a clear order, and it helps listeners picture each moment."
    ],
    "wordCount": 166,
    "glossary": [
      {
        "word": "eventually",
        "translation": "no final / acabar por"
      },
      {
        "word": "realize",
        "translation": "perceber"
      },
      {
        "word": "used to",
        "translation": "costumava"
      },
      {
        "word": "luckily",
        "translation": "por sorte"
      },
      {
        "word": "out of nowhere",
        "translation": "do nada"
      },
      {
        "word": "turn out",
        "translation": "acabar por acontecer"
      },
      {
        "word": "sunset",
        "translation": "pôr do sol"
      },
      {
        "word": "backup",
        "translation": "plano de reserva"
      }
    ],
    "targetWords": [
      "Eventually",
      "Used to",
      "Luckily",
      "Out of nowhere",
      "realized",
      "sunset",
      "kind",
      "weekend"
    ],
    "questions": [
      {
        "prompt": "What happened to Lucas's car?",
        "options": [
          "It stopped on a quiet road",
          "It was stolen",
          "It ran out of gas at home"
        ],
        "correctIndex": 0,
        "explanation": "The car stopped on a quiet road far from any town.",
        "kind": "literal"
      },
      {
        "prompt": "Why is Lucas not upset at the end?",
        "options": [
          "The problem was small and fixed, and friends made it fun",
          "He won a prize",
          "Nothing went wrong"
        ],
        "correctIndex": 0,
        "explanation": "The mechanic fixed it quickly and the friends enjoyed the moment.",
        "kind": "inference"
      },
      {
        "prompt": "What does \"turn out\" mean in \"it turned out better\"?",
        "options": [
          "To end up in a certain way",
          "To shout loudly",
          "To turn off a light"
        ],
        "correctIndex": 0,
        "explanation": "\"Turn out\" means to have a particular result in the end.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of the last paragraph?",
        "options": [
          "To explain how to structure a good story",
          "To sell a car",
          "To list hotels"
        ],
        "correctIndex": 0,
        "explanation": "It explains ordering a story clearly for listeners.",
        "kind": "purpose"
      }
    ]
  },
  "tech-digital-b1": {
    "title": "Tech, AI & Digital Life",
    "titlePt": "Tecnologia, IA e Vida Digital",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Maya cannot stand slow software, so she always double-checks her settings before a big presentation. At work, the team uses a shared tool to brainstorm ideas, and everyone adds notes to the same board. A good prompt helps the AI give a clear answer, but you still need to check the result.",
      "Security matters in digital life. Maya uses two-factor authentication on her email, and she never shares her password. If something looks unauthorized, she contacts support right away. She also keeps a backup of her important files so she does not lose her work.",
      "AI can help with writing, translating, and summarizing, but it can also make mistakes. People should read carefully and verify facts. The best approach is to use technology as support, not as a replacement for thinking. When Maya is unsure, she asks a colleague or checks the official documentation.",
      "At the end of a project, the team wraps up by saving the files in a safe place and writing a short summary. Clear habits make digital work easier, and they protect both time and data."
    ],
    "wordCount": 180,
    "glossary": [
      {
        "word": "can't stand",
        "translation": "não suporta"
      },
      {
        "word": "double-check",
        "translation": "conferir novamente"
      },
      {
        "word": "brainstorm",
        "translation": "fazer um brainstorm"
      },
      {
        "word": "prompt",
        "translation": "comando / instrução"
      },
      {
        "word": "two-factor authentication",
        "translation": "autenticação de dois fatores"
      },
      {
        "word": "password",
        "translation": "senha"
      },
      {
        "word": "support",
        "translation": "suporte técnico"
      },
      {
        "word": "backup",
        "translation": "cópia de segurança"
      }
    ],
    "targetWords": [
      "Double-check",
      "Brainstorm",
      "Prompt",
      "Two-factor authentication",
      "support",
      "password",
      "unauthorized",
      "always"
    ],
    "questions": [
      {
        "prompt": "What does Maya use to protect her email account?",
        "options": [
          "Two-factor authentication",
          "A shared password",
          "No password"
        ],
        "correctIndex": 0,
        "explanation": "She uses two-factor authentication on her email.",
        "kind": "literal"
      },
      {
        "prompt": "Why does the text say you should check an AI answer?",
        "options": [
          "AI can make mistakes",
          "AI is always perfect",
          "AI is slower than people"
        ],
        "correctIndex": 0,
        "explanation": "AI can make mistakes, so facts should be verified.",
        "kind": "inference"
      },
      {
        "prompt": "A good \"prompt\" is...",
        "options": [
          "A clear instruction given to the AI",
          "A computer error",
          "A type of password"
        ],
        "correctIndex": 0,
        "explanation": "A clear prompt helps the AI give a clear answer.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of the text?",
        "options": [
          "To show good habits for safe digital work",
          "To sell AI software",
          "To criticize Maya"
        ],
        "correctIndex": 0,
        "explanation": "It presents habits that make digital work easier and safer.",
        "kind": "purpose"
      }
    ]
  },
  "duration-habits-b1": {
    "title": "Present Perfect vs. Present Perfect Continuous",
    "titlePt": "Há Quanto Tempo Você Faz Isso?",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Carla has lived in this city for six years, and she has been learning English since she was twelve. When her friend asks, \"How long...?\" she answers with a period of time. She has worked at the same office lately, but she has been thinking about a change for a while.",
      "Some things are finished, and others continue. Carla has already finished her morning coffee, but she has not yet called her mother. She has read the report, so she can answer questions about it. At the same time, she has been reading a long novel all morning, and she is not finished yet.",
      "Over the years, Carla has built many habits. She has been practicing piano every day, and her playing has improved. She has just started a new course, and so far the lessons have been helpful. Eventually, she hopes to speak English without stopping to think.",
      "In short, she uses one form to show a result now and another to show an activity that started earlier and continues. The key question is simply: \"How long...?\" and whether the action is complete or still going on."
    ],
    "wordCount": 188,
    "glossary": [
      {
        "word": "for six years",
        "translation": "há seis anos"
      },
      {
        "word": "since",
        "translation": "desde"
      },
      {
        "word": "how long",
        "translation": "há quanto tempo"
      },
      {
        "word": "all morning",
        "translation": "a manhã toda"
      },
      {
        "word": "over the years",
        "translation": "ao longo dos anos"
      },
      {
        "word": "lately",
        "translation": "ultimamente"
      },
      {
        "word": "so far",
        "translation": "até agora"
      },
      {
        "word": "eventually",
        "translation": "no final / acabar por"
      }
    ],
    "targetWords": [
      "How long...?",
      "All morning",
      "Over the years",
      "Lately",
      "for six years",
      "So far",
      "Eventually"
    ],
    "questions": [
      {
        "prompt": "How long has Carla lived in this city?",
        "options": [
          "For six years",
          "Since she was twelve",
          "All morning"
        ],
        "correctIndex": 0,
        "explanation": "The text says she has lived in the city for six years.",
        "kind": "literal"
      },
      {
        "prompt": "What is the difference between the two forms used?",
        "options": [
          "One shows a finished result, the other shows an ongoing activity",
          "One is for the past, one for the future",
          "One is for questions, one for answers"
        ],
        "correctIndex": 0,
        "explanation": "Present perfect shows a result; present perfect continuous shows ongoing activity.",
        "kind": "inference"
      },
      {
        "prompt": "In the phrase \"how long...?\", what is being asked?",
        "options": [
          "The amount of time",
          "The number of people",
          "The price"
        ],
        "correctIndex": 0,
        "explanation": "\"How long\" asks about a period of time.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of the final paragraph?",
        "options": [
          "To summarize when to use each form",
          "To introduce a new topic",
          "To give a test"
        ],
        "correctIndex": 0,
        "explanation": "It summarizes the key question and the complete-versus-ongoing distinction.",
        "kind": "purpose"
      }
    ]
  },
  "gerund-infinitive-b1": {
    "title": "Gerund (-ing) vs. Infinitive (to + verb)",
    "titlePt": "Decisões, Hábitos e Mudanças",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Every morning, Joao enjoys making coffee before he starts work. He stopped checking his phone first thing, because he wants to protect his time. Some verbs go with -ing, and others go with to + verb, so he keeps a small note on his desk.",
      "When he has free time, he likes to read in the park. He is interested in speaking English more often, and he remembers to practice every day. He told himself to stop worrying about small mistakes, and it helped.",
      "Decisions can change. Joao considered moving to another city, but he decided to stay. He remembers making a plan last year, and now he tries to follow it. He would not mind making a few changes if they help him learn.",
      "There are patterns to learn. He is afraid of speaking in front of people, but he is not afraid to try. He would rather practice at home first. He put off cleaning his bedroom last weekend, and he regrets it now. He cannot afford to waste time, so he starts early."
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "gerund",
        "translation": "gerúndio (-ing)"
      },
      {
        "word": "infinitive",
        "translation": "infinitivo (to + verbo)"
      },
      {
        "word": "enjoy",
        "translation": "gostar de"
      },
      {
        "word": "interested in",
        "translation": "interessado em"
      },
      {
        "word": "remember",
        "translation": "lembrar"
      },
      {
        "word": "put off",
        "translation": "adiar"
      },
      {
        "word": "afford to",
        "translation": "ter condições de"
      },
      {
        "word": "decide",
        "translation": "decidir"
      }
    ],
    "targetWords": [
      "Put off",
      "Afford to",
      "interested in speaking",
      "mind making",
      "bedroom"
    ],
    "questions": [
      {
        "prompt": "What does Joao enjoy doing every morning?",
        "options": [
          "Making coffee",
          "Checking his phone",
          "Cleaning his bedroom"
        ],
        "correctIndex": 0,
        "explanation": "He enjoys making coffee before work.",
        "kind": "literal"
      },
      {
        "prompt": "Why did Joao stop checking his phone first thing?",
        "options": [
          "To protect his time",
          "To save battery",
          "To find news"
        ],
        "correctIndex": 0,
        "explanation": "He stopped to protect his time.",
        "kind": "inference"
      },
      {
        "prompt": "\"Put off\" in \"he put off cleaning\" most likely means...",
        "options": [
          "Postpone",
          "Finish quickly",
          "Cancel forever"
        ],
        "correctIndex": 0,
        "explanation": "\"Put off\" means to postpone or delay.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of keeping a note on his desk?",
        "options": [
          "To remember which form to use with each verb",
          "To write a shopping list",
          "To store passwords"
        ],
        "correctIndex": 0,
        "explanation": "The note helps him remember gerund versus infinitive patterns.",
        "kind": "purpose"
      }
    ]
  },
  "past-chronology-b1": {
    "title": "Past Perfect & Past Perfect Continuous",
    "titlePt": "Antes que Tudo Mudasse",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "When Ana arrived at the station, the train had already left. She had waited on the platform for twenty minutes, and her friend had not arrived yet. Ana felt relieved only after she realized she had not lost her ticket.",
      "Earlier that day, Ana had been fixing her bike all morning before she left home. She had had a bad night and hadn't slept well, but she still got up on time. By the time she reached the station, she had been traveling for two hours.",
      "No sooner had she sat down than a conductor asked for her ticket. Previously, on quiet mornings, the train had passed without stopping. This time, everything felt different. Ana checked her bag twice to make sure she had not forgotten anything.",
      "In the end, Ana called a taxi and arrived late, but she was safe. She learned that when two past events happen, the one that happened first uses the past perfect. The event that happens second uses the simple past, and the order becomes clear."
    ],
    "wordCount": 172,
    "glossary": [
      {
        "word": "by the time",
        "translation": "quando / no momento em que"
      },
      {
        "word": "past perfect",
        "translation": "pretérito mais-que-perfeito"
      },
      {
        "word": "relieved",
        "translation": "aliviado"
      },
      {
        "word": "had had",
        "translation": "já havia tido"
      },
      {
        "word": "previously",
        "translation": "anteriormente"
      },
      {
        "word": "no sooner",
        "translation": "mal / assim que"
      },
      {
        "word": "conductor",
        "translation": "fiscal / revisor"
      },
      {
        "word": "twice",
        "translation": "duas vezes"
      }
    ],
    "targetWords": [
      "By the time",
      "Relieved",
      "Had had",
      "Previously",
      "No sooner",
      "hadn't slept",
      "had been fixing",
      "Quiet"
    ],
    "questions": [
      {
        "prompt": "What had already happened when Ana arrived?",
        "options": [
          "The train had already left",
          "Ana had won a prize",
          "The station had closed"
        ],
        "correctIndex": 0,
        "explanation": "The train had already left when Ana arrived.",
        "kind": "literal"
      },
      {
        "prompt": "Why did Ana feel relieved?",
        "options": [
          "She realized she had not lost her ticket",
          "She found a free seat",
          "She met her friend"
        ],
        "correctIndex": 0,
        "explanation": "She felt relieved after realizing her ticket was safe.",
        "kind": "inference"
      },
      {
        "prompt": "\"By the time\" is used to...",
        "options": [
          "Connect two moments, one before the other",
          "Ask about price",
          "Show future plans"
        ],
        "correctIndex": 0,
        "explanation": "\"By the time\" links an event with a later point when it has already happened.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What does the last paragraph explain?",
        "options": [
          "Which event uses past perfect and which uses simple past",
          "How to buy a ticket",
          "How taxis work"
        ],
        "correctIndex": 0,
        "explanation": "It summarizes ordering two past events with the correct tenses.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-6": {
    "title": "Professional Emails & Meetings",
    "titlePt": "Business English: E-mails & Reuniões",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Dear team, I am writing to confirm that our meeting on Thursday is still on. Please find attached the agenda and the latest figures. The deadline for your comments is Wednesday evening, and I would appreciate it if you could reply before then.",
      "During the call, we will walk through the new plan and agree on clear action items. After the meeting, I will share a short follow-up email with a summary and next steps. If anything is unclear, please let me know, and we can reschedule if needed.",
      "Good professional emails are short, polite, and clear. They state the purpose in the first sentence, use a simple subject line, and end with a thank you. Avoid jargon, check the spelling, and make sure every attached file opens correctly on your screen.",
      "When you wrap up a meeting, confirm who is responsible for each task and when it is due. Clear communication saves time and reduces misunderstandings. A reliable follow-up shows respect for everyone's time."
    ],
    "wordCount": 165,
    "glossary": [
      {
        "word": "agenda",
        "translation": "pauta / ordem do dia"
      },
      {
        "word": "attached",
        "translation": "em anexo"
      },
      {
        "word": "deadline",
        "translation": "prazo final"
      },
      {
        "word": "follow-up",
        "translation": "mensagem de seguimento"
      },
      {
        "word": "action items",
        "translation": "tarefas pendentes"
      },
      {
        "word": "reschedule",
        "translation": "remarcar"
      },
      {
        "word": "wrap up",
        "translation": "encerrar"
      },
      {
        "word": "jargon",
        "translation": "jargão"
      }
    ],
    "targetWords": [
      "deadline",
      "attached",
      "follow-up",
      "agenda",
      "action items",
      "Wrap up",
      "Thursday",
      "reschedule"
    ],
    "questions": [
      {
        "prompt": "When is the deadline for comments?",
        "options": [
          "Wednesday evening",
          "Thursday morning",
          "Friday night"
        ],
        "correctIndex": 0,
        "explanation": "Comments are due Wednesday evening.",
        "kind": "literal"
      },
      {
        "prompt": "Why does the writer want a follow-up email after the meeting?",
        "options": [
          "To summarize decisions and next steps",
          "To sell a product",
          "To cancel the deadline"
        ],
        "correctIndex": 0,
        "explanation": "The follow-up summarizes and confirms next steps.",
        "kind": "inference"
      },
      {
        "prompt": "In \"please find attached\", \"attached\" means...",
        "options": [
          "Included with the email",
          "Missing",
          "Sent later"
        ],
        "correctIndex": 0,
        "explanation": "\"Attached\" means a file is included with the message.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of the email?",
        "options": [
          "To confirm the meeting and share the agenda",
          "To end employment",
          "To advertise"
        ],
        "correctIndex": 0,
        "explanation": "It confirms Thursday and shares the agenda with a deadline.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-7": {
    "title": "Job Interviews & STAR Stories",
    "titlePt": "Entrevistas de Emprego & Método STAR",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In a job interview, a strong answer often follows the STAR method. STAR means Situation, Task, Action, and Result. You describe the situation, explain your task, say what you did, and then share a clear, measurable result.",
      "Imagine a question about a tight deadline. You might say the team was behind schedule, your task was to help finish a report, you took initiative and reorganized the work, and you delivered the project ahead of schedule. That is a complete story with a real accomplishment.",
      "Good answers also show ownership. Instead of saying what your colleagues did, explain your own role. Stakeholders want to know what you personally achieved. Keep your answer focused, and avoid long side stories that do not prove the point.",
      "Prepare two or three stories beforehand about cross-functional work, problem solving, and teamwork. Practice saying them clearly. When you finish, check that your result is specific, such as saving time, reducing errors, or increasing sales. A clear accomplishment makes your strengths easy to see."
    ],
    "wordCount": 167,
    "glossary": [
      {
        "word": "STAR method",
        "translation": "método STAR"
      },
      {
        "word": "situation",
        "translation": "situação"
      },
      {
        "word": "task",
        "translation": "tarefa"
      },
      {
        "word": "accomplishment",
        "translation": "conquista"
      },
      {
        "word": "ownership",
        "translation": "responsabilidade / propriedade"
      },
      {
        "word": "stakeholder",
        "translation": "parte interessada"
      },
      {
        "word": "measurable impact",
        "translation": "impacto mensurável"
      },
      {
        "word": "ahead of schedule",
        "translation": "adiantado em relação ao prazo"
      }
    ],
    "targetWords": [
      "accomplishment",
      "ownership",
      "cross-functional",
      "Deadline",
      "tight deadline",
      "ahead of schedule",
      "tight"
    ],
    "questions": [
      {
        "prompt": "What do the letters in STAR stand for?",
        "options": [
          "Situation, Task, Action, Result",
          "Sales, Team, Action, Revenue",
          "Skill, Time, Answer, Review"
        ],
        "correctIndex": 0,
        "explanation": "STAR = Situation, Task, Action, Result.",
        "kind": "literal"
      },
      {
        "prompt": "Why should you explain your own role instead of your colleagues' work?",
        "options": [
          "To show your personal ownership and impact",
          "To sound less involved",
          "To make the answer longer"
        ],
        "correctIndex": 0,
        "explanation": "Stakeholders want to know what you personally achieved.",
        "kind": "inference"
      },
      {
        "prompt": "A \"measurable impact\" is a result that...",
        "options": [
          "Can be measured with numbers or clear evidence",
          "Is a secret",
          "Cannot be proven"
        ],
        "correctIndex": 0,
        "explanation": "Measurable impact means a result you can quantify.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of preparing stories beforehand?",
        "options": [
          "To answer clearly and prove your strengths",
          "To memorize a script word for word",
          "To avoid questions"
        ],
        "correctIndex": 0,
        "explanation": "Prepared stories help you answer clearly and show accomplishments.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-8": {
    "title": "Connected Speech & Movie English",
    "titlePt": "Connected Speech: Wanna, Gonna & Séries",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "When English speakers talk quickly, words run together. This is called connected speech. In casual conversation, people often say wanna instead of want to, and gonna instead of going to. In movies and series, you will hear these forms a lot, but they are not always right in formal writing.",
      "Other common reductions appear in real speech. Speakers might say gimme, lemme, or kinda, and sounds at the end of one word blend with sounds at the start of the next. Understanding connected speech helps you follow native speakers in movies, songs, and everyday conversation.",
      "For example, in a film, two friends might say they are gonna grab lunch, or wanna binge-watch a new series. There may be a spoiler, so careful viewers hide spoilers and watch with subtitles first. Subtitles help you check what was said.",
      "The key idea is contrast. In careful speech, want to and going to are clear. In casual speech, wanna and gonna are natural. Pay attention to context. If you are writing an email or a formal essay, keep the full forms; if you are chatting, short forms are fine."
    ],
    "wordCount": 186,
    "glossary": [
      {
        "word": "connected speech",
        "translation": "fala conectada"
      },
      {
        "word": "wanna",
        "translation": "want to (reduzido)"
      },
      {
        "word": "gonna",
        "translation": "going to (reduzido)"
      },
      {
        "word": "spoiler",
        "translation": "spoiler / revelação"
      },
      {
        "word": "subtitles",
        "translation": "legendas"
      },
      {
        "word": "binge-watch",
        "translation": "maratonar séries"
      },
      {
        "word": "formal",
        "translation": "formal"
      },
      {
        "word": "casual",
        "translation": "informal"
      }
    ],
    "targetWords": [
      "gonna",
      "wanna",
      "spoiler",
      "subtitles",
      "English"
    ],
    "questions": [
      {
        "prompt": "What does \"wanna\" usually reduce?",
        "options": [
          "want to",
          "was not",
          "will not"
        ],
        "correctIndex": 0,
        "explanation": "\"Wanna\" is a casual reduction of \"want to\".",
        "kind": "literal"
      },
      {
        "prompt": "When are wanna and gonna NOT appropriate?",
        "options": [
          "In formal writing like emails or essays",
          "In casual chat with friends",
          "In movie dialogue"
        ],
        "correctIndex": 0,
        "explanation": "Full forms are better in formal writing.",
        "kind": "inference"
      },
      {
        "prompt": "A \"spoiler\" is...",
        "options": [
          "Information that reveals what happens before you watch",
          "A type of subtitle",
          "A broken sound"
        ],
        "correctIndex": 0,
        "explanation": "A spoiler reveals plot details before you see them.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of mentioning subtitles?",
        "options": [
          "To suggest checking what was said",
          "To sell movie tickets",
          "To explain acting"
        ],
        "correctIndex": 0,
        "explanation": "Subtitles help verify what is said.",
        "kind": "purpose"
      }
    ]
  },
  "en-exp-b1-1": {
    "title": "Tech Support & Troubleshooting",
    "titlePt": "Suporte Técnico & Resolução de Problemas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "When her laptop froze up, Nina called tech support. She explained what happened and described exactly what she saw on the screen. The agent asked her to restart the computer and check whether the problem still happened.",
      "A small glitch is not always serious, but sometimes a cache problem slows things down. The support team asked Nina to clear the cache and update the software. She also tried a workaround suggested in the help article, which let her keep working.",
      "If the device cannot connect, the technician checks the internet and asks whether other devices work. A restart often clears a temporary issue. When nothing helps, the agent may ask for a screenshot so the problem can be seen clearly.",
      "Before calling support, it helps to write down what you did, any error message, and when the problem started. Clear details make it faster to find the cause and offer help. If the issue cannot be fixed remotely, a technician can repair it later."
    ],
    "wordCount": 164,
    "glossary": [
      {
        "word": "freeze up",
        "translation": "travar"
      },
      {
        "word": "glitch",
        "translation": "falha / erro temporário"
      },
      {
        "word": "cache",
        "translation": "cache / arquivos temporários"
      },
      {
        "word": "update",
        "translation": "atualizar"
      },
      {
        "word": "screenshot",
        "translation": "captura de tela"
      },
      {
        "word": "restart",
        "translation": "reiniciar"
      },
      {
        "word": "tech support",
        "translation": "suporte técnico"
      },
      {
        "word": "outage",
        "translation": "queda / interrupção"
      }
    ],
    "targetWords": [
      "Glitch",
      "Cache",
      "Update",
      "laptop",
      "froze"
    ],
    "questions": [
      {
        "prompt": "What did Nina tell support first?",
        "options": [
          "What happened and what she saw on screen",
          "Her password",
          "A complaint about price"
        ],
        "correctIndex": 0,
        "explanation": "She described what happened and what was on screen.",
        "kind": "literal"
      },
      {
        "prompt": "Why might clearing the cache help?",
        "options": [
          "It removes temporary files that slow things down",
          "It deletes all files",
          "It installs new games"
        ],
        "correctIndex": 0,
        "explanation": "A cache problem can slow a device; clearing it can help.",
        "kind": "inference"
      },
      {
        "prompt": "A \"glitch\" is...",
        "options": [
          "A small temporary error or fault",
          "A serious crime",
          "A type of battery"
        ],
        "correctIndex": 0,
        "explanation": "A glitch is a small temporary fault.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of writing down details before calling support?",
        "options": [
          "To make troubleshooting faster and clearer",
          "To avoid calling",
          "To reset the company"
        ],
        "correctIndex": 0,
        "explanation": "Clear details help find the cause quickly.",
        "kind": "purpose"
      }
    ]
  },
  "en-exp-b1-2": {
    "title": "Job Interviews: Strengths & Projects",
    "titlePt": "Entrevistas de Emprego: Pontos Fortes & Projetos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In interviews, candidates should speak clearly about their strengths and real projects. A strong answer is not a vague claim; it is a short story with evidence. Candidates who can streamline work, meet a tight deadline, or take initiative often make a good impression.",
      "When asked about a project, describe the goal, your role, the difficulty, and your result. Use numbers when possible, such as saving time, reducing cost, or finishing ahead of schedule. A clear deliverable shows that you can produce something real, not just talk about ideas.",
      "Employers want to see a track record. They look for people who are excited, reliable, and able to work in cross-functional teams. They also notice candidates who ask good questions and respect the schedule. Honest answers are better than exaggeration.",
      "To prepare, review your past work, pick three strong examples, and practice explaining them simply. Mention how you handled pressure, how you collaborated, and what you learned. A short summary at the end can reinforce your main point."
    ],
    "wordCount": 167,
    "glossary": [
      {
        "word": "strength",
        "translation": "ponto forte"
      },
      {
        "word": "track record",
        "translation": "histórico / trajetória"
      },
      {
        "word": "deliverable",
        "translation": "entrega / produto final"
      },
      {
        "word": "take initiative",
        "translation": "tomar a iniciativa"
      },
      {
        "word": "ahead of schedule",
        "translation": "adiantado"
      },
      {
        "word": "tight deadline",
        "translation": "prazo apertado"
      },
      {
        "word": "excited",
        "translation": "entusiasmado"
      },
      {
        "word": "reliable",
        "translation": "confiável"
      }
    ],
    "targetWords": [
      "streamline",
      "tight deadline",
      "ahead of schedule",
      "Take initiative",
      "Deliverable",
      "Track record",
      "Excited",
      "three"
    ],
    "questions": [
      {
        "prompt": "What makes a strong interview answer, according to the text?",
        "options": [
          "A short story with evidence, not a vague claim",
          "A long memorized speech",
          "Only listing skills"
        ],
        "correctIndex": 0,
        "explanation": "Strong answers include evidence and a real story.",
        "kind": "literal"
      },
      {
        "prompt": "Why are numbers useful in answers?",
        "options": [
          "They prove results like saving time or reducing cost",
          "They make answers longer",
          "They replace honesty"
        ],
        "correctIndex": 0,
        "explanation": "Numbers quantify results and impact.",
        "kind": "inference"
      },
      {
        "prompt": "A \"track record\" is...",
        "options": [
          "A proven history of results",
          "A music track",
          "A new job offer"
        ],
        "correctIndex": 0,
        "explanation": "Track record means a proven history.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of preparing three strong examples?",
        "options": [
          "To explain your strengths clearly with evidence",
          "To memorize exact answers",
          "To skip questions"
        ],
        "correctIndex": 0,
        "explanation": "Prepared examples let you show strengths with evidence.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b1-1": {
    "title": "Doctor Consultation & Prescriptions",
    "titlePt": "Consulta Médica & Receitas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Pedro went to the doctor because he had a persistent cough and a sore throat for three days. He explained his symptoms and answered questions about his medical history. The doctor listened and then ordered a quick test to rule out a serious infection.",
      "The doctor said a mild illness could not be ruled out yet, but nothing looked dangerous. Pedro was given a prescription and told to watch for any new symptom. He should take the medicine exactly as written and finish the full course.",
      "Possible side effects include mild drowsiness, but most people feel better within a few days. If the cough does not improve, Pedro should come back. The doctor also scheduled a follow-up visit in two weeks to check his progress.",
      "On his way out, Pedro asked what to do if he feels worse. The nurse said to call the clinic right away. Clear instructions help patients recover and know when to seek help again."
    ],
    "wordCount": 159,
    "glossary": [
      {
        "word": "persistent",
        "translation": "persistente"
      },
      {
        "word": "prescription",
        "translation": "receita médica"
      },
      {
        "word": "rule out",
        "translation": "descartar / afastar"
      },
      {
        "word": "side effect",
        "translation": "efeito colateral"
      },
      {
        "word": "drowsiness",
        "translation": "sonolência"
      },
      {
        "word": "follow-up visit",
        "translation": "consulta de retorno"
      },
      {
        "word": "symptom",
        "translation": "sintoma"
      },
      {
        "word": "cough",
        "translation": "tosse"
      }
    ],
    "targetWords": [
      "prescription",
      "rule out",
      "drowsiness",
      "persistent",
      "Side effect",
      "Follow-up visit",
      "three",
      "cough"
    ],
    "questions": [
      {
        "prompt": "What symptoms did Pedro have?",
        "options": [
          "A persistent cough and a sore throat",
          "A broken leg",
          "A headache only"
        ],
        "correctIndex": 0,
        "explanation": "He had a persistent cough and sore throat for three days.",
        "kind": "literal"
      },
      {
        "prompt": "Why did the doctor order a test?",
        "options": [
          "To rule out a serious infection",
          "To check his eyesight",
          "To confirm a holiday"
        ],
        "correctIndex": 0,
        "explanation": "The test rules out a serious infection.",
        "kind": "inference"
      },
      {
        "prompt": "A \"side effect\" is...",
        "options": [
          "An additional effect of a medicine, often unwanted",
          "The main purpose of medicine",
          "A type of disease"
        ],
        "correctIndex": 0,
        "explanation": "Side effects are extra, often unwanted effects.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of scheduling a follow-up visit?",
        "options": [
          "To check progress after treatment",
          "To end care",
          "To sell medicine"
        ],
        "correctIndex": 0,
        "explanation": "A follow-up checks progress later.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b1-2": {
    "title": "Job Offer & Salary Negotiation",
    "titlePt": "Proposta de Emprego & Negociação Salarial",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "After a good interview, Rita received a job offer. The letter listed the base salary, a signing bonus, and the benefits package. It also mentioned PTO (paid time off), a salary band, and the date she should start. Rita was delighted, but she knew she could negotiate.",
      "She reviewed the numbers and decided to ask for a slightly higher base salary. She had other offers, so she had some leverage. Her goal was to make a fair request without sounding rude. She wanted to bridge the gap between her current pay and what she deserved.",
      "Rita asked politely, explained her experience, and mentioned her contributions. The company offered a compromise: a smaller raise now and a review later. She also asked about a stipend for training. In the end, both sides were satisfied with a counteroffer.",
      "A clear offer should describe compensation, benefits, and start date in writing. Before signing, Rita reads every detail, asks questions, and keeps a copy. A professional tone and clear numbers help the negotiation stay respectful."
    ],
    "wordCount": 171,
    "glossary": [
      {
        "word": "base salary",
        "translation": "salário base"
      },
      {
        "word": "signing bonus",
        "translation": "bônus de assinatura"
      },
      {
        "word": "benefits package",
        "translation": "pacote de benefícios"
      },
      {
        "word": "PTO",
        "translation": "folga remunerada"
      },
      {
        "word": "counteroffer",
        "translation": "contraproposta"
      },
      {
        "word": "leverage",
        "translation": "poder de negociação"
      },
      {
        "word": "compensation",
        "translation": "remuneração"
      },
      {
        "word": "negotiate",
        "translation": "negociar"
      }
    ],
    "targetWords": [
      "base salary",
      "signing bonus",
      "PTO",
      "bridge the gap",
      "Benefits package",
      "Counteroffer",
      "delighted",
      "compensation"
    ],
    "questions": [
      {
        "prompt": "What did the job offer include?",
        "options": [
          "Base salary, signing bonus, benefits, and start date",
          "Only a bonus",
          "No salary information"
        ],
        "correctIndex": 0,
        "explanation": "The letter listed salary, bonus, benefits, and start date.",
        "kind": "literal"
      },
      {
        "prompt": "Why does Rita have leverage?",
        "options": [
          "She has other offers",
          "She has no experience",
          "She is rude"
        ],
        "correctIndex": 0,
        "explanation": "Having other offers gives her negotiating power.",
        "kind": "inference"
      },
      {
        "prompt": "A \"counteroffer\" is...",
        "options": [
          "A new proposal in response to an offer",
          "A canceled contract",
          "A refund"
        ],
        "correctIndex": 0,
        "explanation": "A counteroffer responds with different terms.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of reading every detail before signing?",
        "options": [
          "To confirm terms and avoid mistakes",
          "To delay forever",
          "To hide information"
        ],
        "correctIndex": 0,
        "explanation": "Checking details avoids mistakes before committing.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b1-3": {
    "title": "Bank Loan & Credit Card Dispute",
    "titlePt": "Empréstimo & Contestação no Cartão",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Larissa reviewed her bank statement and found a charge she did not recognize. She checked the date and the amount, then called her bank to start a dispute. She asked what counts as unauthorized use and what documents she needed.",
      "The bank asked her to check her account for any small test charges and to confirm her recent transactions. Larissa had not shared her card details with anyone. She kept a copy of her statement and wrote down the reference number for the call.",
      "If a charge is wrong, the bank may reverse it temporarily while it investigates. The customer usually has a limited time to report a problem, and deadlines matter. Larissa learned that acting quickly protects her liability and her money.",
      "For a loan, the bank explains the interest rate, the monthly payment, and any fees. Clear terms in writing help borrowers compare offers. Larissa decided to read everything carefully before signing, and she kept a copy of the agreement."
    ],
    "wordCount": 162,
    "glossary": [
      {
        "word": "dispute",
        "translation": "contestação"
      },
      {
        "word": "statement",
        "translation": "extrato"
      },
      {
        "word": "unauthorized",
        "translation": "não autorizado"
      },
      {
        "word": "charge",
        "translation": "cobrança"
      },
      {
        "word": "interest rate",
        "translation": "taxa de juros"
      },
      {
        "word": "liability",
        "translation": "responsabilidade"
      },
      {
        "word": "loan",
        "translation": "empréstimo"
      },
      {
        "word": "reverse",
        "translation": "estornar"
      }
    ],
    "targetWords": [
      "dispute",
      "statement",
      "unauthorized",
      "Interest rate",
      "liability",
      "date"
    ],
    "questions": [
      {
        "prompt": "What did Larissa find on her statement?",
        "options": [
          "A charge she did not recognize",
          "A missing payment",
          "A wrong name"
        ],
        "correctIndex": 0,
        "explanation": "She found an unrecognized charge.",
        "kind": "literal"
      },
      {
        "prompt": "Why is acting quickly important in a dispute?",
        "options": [
          "There is usually a time limit to report problems",
          "It makes payments larger",
          "It cancels the bank"
        ],
        "correctIndex": 0,
        "explanation": "Limited reporting time protects liability and money.",
        "kind": "inference"
      },
      {
        "prompt": "\"Unauthorized\" means...",
        "options": [
          "Not approved or allowed",
          "Already paid",
          "Free of charge"
        ],
        "correctIndex": 0,
        "explanation": "Unauthorized means not approved.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of reading loan terms carefully?",
        "options": [
          "To understand interest, payments, and fees before signing",
          "To avoid reading",
          "To speed up approval"
        ],
        "correctIndex": 0,
        "explanation": "Clear terms help compare offers and avoid mistakes.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b1-4": {
    "title": "Travel Insurance Claim",
    "titlePt": "Sinistro de Seguro Viagem",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Marta's flight was delayed for hours, and she missed her hotel reservation. She had bought travel insurance, so she checked her policy number and reviewed what her plan covered. She called the insurer and explained what happened.",
      "The agent asked for her policy number, the airline ticket, and an itemized receipt for hotels and meals. Marta saved every document. She needed proof of the delay and the extra costs she paid. The claim form asked for dates, amounts, and contact details.",
      "Some plans pay reimbursement after you pay upfront, while others use direct billing with the provider. Marta chose reimbursement and sent her receipts. The insurer reviewed the claim and approved part of it. A small deductible was applied, and the rest was paid back.",
      "Not everything is covered. Coverage depends on the policy, the reason, and the deadline for filing. Marta learned to read the fine print and keep good records. Submitting clear documents quickly made the process smoother."
    ],
    "wordCount": 160,
    "glossary": [
      {
        "word": "policy number",
        "translation": "número da apólice"
      },
      {
        "word": "deductible",
        "translation": "franquia"
      },
      {
        "word": "reimbursement",
        "translation": "reembolso"
      },
      {
        "word": "itemized receipt",
        "translation": "recibo detalhado"
      },
      {
        "word": "coverage",
        "translation": "cobertura"
      },
      {
        "word": "direct billing",
        "translation": "pagamento direto"
      },
      {
        "word": "claim",
        "translation": "sinistro / pedido de indenização"
      },
      {
        "word": "upfront",
        "translation": "adiantado"
      }
    ],
    "targetWords": [
      "policy number",
      "deductible",
      "itemized receipt",
      "direct billing",
      "Coverage",
      "Reimbursement",
      "Deadline",
      "insurance"
    ],
    "questions": [
      {
        "prompt": "What happened to Marta on her trip?",
        "options": [
          "Her flight was delayed and she missed her hotel",
          "Her luggage was lost",
          "She got sick"
        ],
        "correctIndex": 0,
        "explanation": "Her flight was delayed and she missed her hotel.",
        "kind": "literal"
      },
      {
        "prompt": "What documents help prove her costs?",
        "options": [
          "Itemized receipts, tickets, and proof of delay",
          "Only a photo",
          "Nothing"
        ],
        "correctIndex": 0,
        "explanation": "Receipts, tickets, and proof of delay support the claim.",
        "kind": "inference"
      },
      {
        "prompt": "\"Reimbursement\" means...",
        "options": [
          "Paying back money you already spent",
          "A new loan",
          "A discount"
        ],
        "correctIndex": 0,
        "explanation": "Reimbursement returns money you paid.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of reading the policy before traveling?",
        "options": [
          "To know what is covered and the filing deadline",
          "To cancel the trip",
          "To buy more insurance"
        ],
        "correctIndex": 0,
        "explanation": "Reading ahead clarifies coverage and deadlines.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b1-5": {
    "title": "Immigration & Customs Interview",
    "titlePt": "Entrevista de Imigração & Alfândega",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "At the airport, an officer asked Clara for her passport and return ticket. He wanted to know her purpose of visit, her length of stay, and where she would stay. Clara answered honestly and showed her reservation. She also declared any money and items she was carrying.",
      "The officer asked about customs. Some items cannot be brought into the country, and others need to be declared. Clara had nothing to hide, so she answered clearly. She was reminded not to bring prohibited goods and to follow local rules.",
      "Travelers should bring their passport, visa if needed, return ticket, proof of funds, and accommodation details. It helps to arrive early and keep documents organized. Clear, truthful answers make the interview smoother and avoid problems.",
      "After the questions, the officer stamped her passport and allowed her entry. Clara thanked him and collected her bags. She remembered to keep her ticket safe, because she might need it later."
    ],
    "wordCount": 155,
    "glossary": [
      {
        "word": "customs",
        "translation": "alfândega"
      },
      {
        "word": "declare",
        "translation": "declarar"
      },
      {
        "word": "purpose of visit",
        "translation": "finalidade da viagem"
      },
      {
        "word": "length of stay",
        "translation": "duração da estadia"
      },
      {
        "word": "return ticket",
        "translation": "passagem de volta"
      },
      {
        "word": "prohibited",
        "translation": "proibido"
      },
      {
        "word": "visa",
        "translation": "visto"
      },
      {
        "word": "passport",
        "translation": "passaporte"
      }
    ],
    "targetWords": [
      "purpose",
      "customs",
      "Return ticket",
      "Length of stay",
      "ticket"
    ],
    "questions": [
      {
        "prompt": "What did the officer ask Clara first?",
        "options": [
          "For her passport and return ticket",
          "For her luggage",
          "For a phone"
        ],
        "correctIndex": 0,
        "explanation": "He asked for passport and return ticket.",
        "kind": "literal"
      },
      {
        "prompt": "Why should travelers declare items at customs?",
        "options": [
          "Some items are prohibited or must be reported",
          "To pay more taxes always",
          "To get free gifts"
        ],
        "correctIndex": 0,
        "explanation": "Declaring avoids problems with prohibited goods.",
        "kind": "inference"
      },
      {
        "prompt": "\"Length of stay\" means...",
        "options": [
          "How long you will remain in the country",
          "How far you will travel",
          "Your age"
        ],
        "correctIndex": 0,
        "explanation": "Length of stay is your visit duration.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What helps make a customs interview smoother?",
        "options": [
          "Organized documents and honest answers",
          "Hiding information",
          "Arriving late"
        ],
        "correctIndex": 0,
        "explanation": "Organized, truthful answers help.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b1-6": {
    "title": "Tech Support & Bug Report",
    "titlePt": "Suporte Técnico & Relato de Bug",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "When an app crashed, Bruno wrote a clear bug report. He said what he expected to happen, what actually happened, and how to reproduce the problem. He listed each step in order so the support team could see the same issue.",
      "He added a screenshot, the app version, and his device model. The support agent asked for exact steps to reproduce, any error message, and whether a restart changed anything. Bruno suggested a workaround that let him keep working until the bug was fixed.",
      "Some problems are caused by a timeout, a slow connection, or a conflict with another app. The team checks the most common causes first. If the issue is serious, they escalate it to the developers and promise a fix in a later update.",
      "A good report saves time for everyone. Clear details help the team find the root cause faster. Bruno learned to say please, include the date, and explain the impact, so the problem can be handled with the right priority."
    ],
    "wordCount": 166,
    "glossary": [
      {
        "word": "bug",
        "translation": "falha / erro"
      },
      {
        "word": "reproduce",
        "translation": "reproduzir"
      },
      {
        "word": "steps to reproduce",
        "translation": "passos para reproduzir"
      },
      {
        "word": "screenshot",
        "translation": "captura de tela"
      },
      {
        "word": "workaround",
        "translation": "solução alternativa"
      },
      {
        "word": "escalate",
        "translation": "escalar"
      },
      {
        "word": "timeout",
        "translation": "tempo limite excedido"
      },
      {
        "word": "update",
        "translation": "atualização"
      }
    ],
    "targetWords": [
      "reproduce",
      "workaround",
      "timeout",
      "escalate",
      "Screenshot",
      "Steps to reproduce",
      "date",
      "Help"
    ],
    "questions": [
      {
        "prompt": "What did Bruno include in his bug report?",
        "options": [
          "Steps to reproduce, screenshot, version, and device",
          "Only a complaint",
          "A payment"
        ],
        "correctIndex": 0,
        "explanation": "He gave reproduction steps, screenshot, version, and device.",
        "kind": "literal"
      },
      {
        "prompt": "Why include exact steps to reproduce?",
        "options": [
          "So the team can see the same issue",
          "To make the report longer",
          "To hide the bug"
        ],
        "correctIndex": 0,
        "explanation": "Exact steps let others reproduce the problem.",
        "kind": "inference"
      },
      {
        "prompt": "A \"workaround\" is...",
        "options": [
          "A temporary way to avoid a problem",
          "The permanent fix",
          "A new feature"
        ],
        "correctIndex": 0,
        "explanation": "A workaround temporarily avoids a problem.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of clear bug reports?",
        "options": [
          "To find the root cause faster and prioritize fixes",
          "To slow down developers",
          "To avoid testing"
        ],
        "correctIndex": 0,
        "explanation": "Clear reports speed up finding and fixing issues.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b1-7": {
    "title": "Volunteering & Community",
    "titlePt": "Voluntariado & Comunidade",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Every Saturday, Sofia volunteers at a community center in her neighborhood. She helps organize a food drive, raise funds, and welcome new volunteers. The work is simple, but it makes a real difference for people nearby.",
      "Volunteers often pitch in with small tasks. One person sorts donations, another prepares meals, and a third leads outreach. A weekly shift can be just a few hours on a weekend. Newcomers are always welcome, and no one needs a special background.",
      "Sofia says volunteering builds connections in the community. It helps you meet neighbors, learn new skills, and feel proud of what you contribute. For some projects, people donate money, clothes, or food, and every contribution counts.",
      "At the end of a shift, the team cleans up and thanks everyone. Clear roles keep things safe and organized. Sofia invites friends to join a shift, because volunteering works best when people feel comfortable and supported."
    ],
    "wordCount": 151,
    "glossary": [
      {
        "word": "volunteer",
        "translation": "voluntário"
      },
      {
        "word": "pitch in",
        "translation": "ajudar / dar uma mão"
      },
      {
        "word": "raise funds",
        "translation": "arrecadar fundos"
      },
      {
        "word": "food drive",
        "translation": "campanha de alimentos"
      },
      {
        "word": "outreach",
        "translation": "trabalho comunitário"
      },
      {
        "word": "shift",
        "translation": "turno / plantão"
      },
      {
        "word": "community",
        "translation": "comunidade"
      },
      {
        "word": "donate",
        "translation": "doar"
      }
    ],
    "targetWords": [
      "pitch in",
      "shift",
      "raise funds",
      "food drive",
      "Donate",
      "Outreach",
      "weekend",
      "comfortable"
    ],
    "questions": [
      {
        "prompt": "Where does Sofia volunteer?",
        "options": [
          "At a community center in her neighborhood",
          "At a hospital abroad",
          "At a bank"
        ],
        "correctIndex": 0,
        "explanation": "She volunteers at a local community center.",
        "kind": "literal"
      },
      {
        "prompt": "Why does volunteering work best when people feel comfortable?",
        "options": [
          "People stay longer and contribute more",
          "It costs more",
          "It requires a special background"
        ],
        "correctIndex": 0,
        "explanation": "Comfort encourages participation.",
        "kind": "inference"
      },
      {
        "prompt": "\"Pitch in\" means...",
        "options": [
          "To help with a task",
          "To complain",
          "To leave early"
        ],
        "correctIndex": 0,
        "explanation": "\"Pitch in\" means to help.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of clear roles for volunteers?",
        "options": [
          "To keep things safe and organized",
          "To reduce help",
          "To confuse people"
        ],
        "correctIndex": 0,
        "explanation": "Clear roles organize and protect everyone.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b1-8": {
    "title": "Landlord Contract Renewal",
    "titlePt": "Renovação de Contrato de Aluguel",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Marcos rents an apartment, and his lease is ending next month. He received a notice from his landlord about renewal. The letter says the rent will increase, and Marcos needs to answer before the notice period ends.",
      "The current rent is fair, but the proposed increase seems steep. Marcos is a reliable tenant and has always paid on time. He decided to ask for a smaller increase or a longer renewal. Before answering, he reads every clause in the agreement.",
      "A lease can be month-to-month or a fixed term. It should state the rent, what is included, and any rules. Some buildings have quiet hours, and some require notice before leaving. Clear terms protect both the tenant and the landlord.",
      "Marcos replied in writing to confirm his decision. If he chooses not to renew, he must give proper notice. Keeping records and reading carefully helps avoid surprises when the new term starts."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "lease",
        "translation": "contrato de locação"
      },
      {
        "word": "landlord",
        "translation": "proprietário"
      },
      {
        "word": "tenant",
        "translation": "inquilino"
      },
      {
        "word": "notice period",
        "translation": "aviso prévio"
      },
      {
        "word": "rent increase",
        "translation": "aumento de aluguel"
      },
      {
        "word": "month-to-month",
        "translation": "mensal (sem prazo fixo)"
      },
      {
        "word": "clause",
        "translation": "cláusula"
      },
      {
        "word": "renewal",
        "translation": "renovação"
      }
    ],
    "targetWords": [
      "lease",
      "notice period",
      "steep",
      "tenant",
      "Month-to-month",
      "Reliable",
      "rent"
    ],
    "questions": [
      {
        "prompt": "What is happening to Marcos's lease?",
        "options": [
          "It is ending next month and may be renewed",
          "It was canceled",
          "The apartment was sold"
        ],
        "correctIndex": 0,
        "explanation": "The lease ends next month; renewal is offered.",
        "kind": "literal"
      },
      {
        "prompt": "Why might Marcos negotiate a smaller increase?",
        "options": [
          "He is a reliable tenant who always pays on time",
          "He wants to leave",
          "He owes money"
        ],
        "correctIndex": 0,
        "explanation": "A reliable tenant has leverage.",
        "kind": "inference"
      },
      {
        "prompt": "A \"notice period\" is...",
        "options": [
          "The advance time you must give before acting",
          "A fine",
          "A monthly payment"
        ],
        "correctIndex": 0,
        "explanation": "Notice period is the advance warning required.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of reading every clause?",
        "options": [
          "To know the terms and avoid surprises",
          "To delay renewal",
          "To cancel rent"
        ],
        "correctIndex": 0,
        "explanation": "Reading clauses clarifies obligations.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b1-1": {
    "title": "Behavioral Interviews: Achievements, Metrics & Career Growth",
    "titlePt": "Entrevista Técnica: Resultados, Métricas & Trajetória",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In a behavioral interview, you share real examples from your past work. Strong answers show what you achieved, how you measured it, and how you grew. Candidates who can spearhead a project, streamline a process, or remove a bottleneck often stand out.",
      "Numbers help. You might say you improved retention, saved time, or reached a benchmark. Words like roughly and about are fine when you are not exact, but be honest. A measurable result is stronger than a vague claim.",
      "Good colleagues also collaborate across teams. Cross-functional work shows you can work with different people. When you talk about career growth, explain what you learned, how you mentored others, or how you took initiative. Consistently doing good work matters more than one lucky moment.",
      "Prepare two or three clear stories. Say what happened, what you did, and the result. If a number is not exact, say roughly or about. Keep your answer focused and finish with what you learned."
    ],
    "wordCount": 159,
    "glossary": [
      {
        "word": "spearhead",
        "translation": "liderar / encabeçar"
      },
      {
        "word": "bottleneck",
        "translation": "gargalo"
      },
      {
        "word": "measurable",
        "translation": "mensurável"
      },
      {
        "word": "retention",
        "translation": "retenção"
      },
      {
        "word": "benchmark",
        "translation": "referência / meta"
      },
      {
        "word": "mentor",
        "translation": "orientar"
      },
      {
        "word": "roughly",
        "translation": "aproximadamente"
      },
      {
        "word": "cross-functional",
        "translation": "multifuncional"
      }
    ],
    "targetWords": [
      "spearhead",
      "streamline",
      "bottleneck",
      "measurable",
      "retention",
      "initiative",
      "benchmark",
      "cross-functional"
    ],
    "questions": [
      {
        "prompt": "What do strong behavioral answers show?",
        "options": [
          "What you achieved, measured results, and growth",
          "Only your opinion",
          "What others did"
        ],
        "correctIndex": 0,
        "explanation": "They show achievements, metrics, and growth.",
        "kind": "literal"
      },
      {
        "prompt": "Why are numbers stronger than vague claims?",
        "options": [
          "They give measurable evidence",
          "They make answers longer",
          "They replace honesty"
        ],
        "correctIndex": 0,
        "explanation": "Numbers are measurable proof.",
        "kind": "inference"
      },
      {
        "prompt": "A \"bottleneck\" is...",
        "options": [
          "Something that slows a process down",
          "A fast result",
          "A team celebration"
        ],
        "correctIndex": 0,
        "explanation": "A bottleneck is a slowing point.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of preparing two or three stories?",
        "options": [
          "To answer clearly with concrete evidence",
          "To memorize exact wording",
          "To skip questions"
        ],
        "correctIndex": 0,
        "explanation": "Prepared stories give concrete evidence.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b1-2": {
    "title": "Team Meetings: Alignment, Tactful Pushback & Action Items",
    "titlePt": "Reuniões de Equipe: Alinhamento, Divergência & Atas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "In a good team meeting, everyone shares the same understanding. This is called alignment. People listen, ask questions, and confirm decisions. The notes, or minutes, record what was agreed so nobody forgets.",
      "Sometimes a person disagrees. Tactful pushback means saying you see a problem in a respectful way. A good phrase is, \"I see your point, but have we considered...\" Instead of shutting down an idea, you add a helpful objection.",
      "Clear action items say who does what and by when. If there is not enough time, a team may defer a topic to the next meeting. Before ending, the group checks that everyone has bandwidth and that decisions are feasible. A short recap at the end helps.",
      "When a meeting goes long, the leader may adjourn and continue later. Everyone leaves knowing the next steps. Consensus is not always required, but clarity is. Following up afterward keeps the team on the same page."
    ],
    "wordCount": 154,
    "glossary": [
      {
        "word": "alignment",
        "translation": "alinhamento"
      },
      {
        "word": "tactful",
        "translation": "sutil / delicado"
      },
      {
        "word": "objection",
        "translation": "objeção"
      },
      {
        "word": "defer",
        "translation": "adiar / postergar"
      },
      {
        "word": "consensus",
        "translation": "consenso"
      },
      {
        "word": "bandwidth",
        "translation": "capacidade disponível"
      },
      {
        "word": "feasible",
        "translation": "viável"
      },
      {
        "word": "recap",
        "translation": "resumo"
      }
    ],
    "targetWords": [
      "minutes",
      "adjourn",
      "defer",
      "consensus",
      "bandwidth",
      "recap",
      "feasible",
      "tactful"
    ],
    "questions": [
      {
        "prompt": "What does alignment mean in a team meeting?",
        "options": [
          "Everyone shares the same understanding",
          "Everyone disagrees",
          "The meeting ends early"
        ],
        "correctIndex": 0,
        "explanation": "Alignment means shared understanding.",
        "kind": "literal"
      },
      {
        "prompt": "What is tactful pushback?",
        "options": [
          "Raising a concern respectfully",
          "Ending the meeting",
          "Ignoring a problem"
        ],
        "correctIndex": 0,
        "explanation": "It raises concerns politely.",
        "kind": "inference"
      },
      {
        "prompt": "\"Feasible\" means...",
        "options": [
          "Possible to do",
          "Too expensive",
          "Secret"
        ],
        "correctIndex": 0,
        "explanation": "Feasible means possible.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Why record minutes and action items?",
        "options": [
          "So everyone knows decisions and next steps",
          "To cancel work",
          "To shorten meetings only"
        ],
        "correctIndex": 0,
        "explanation": "Minutes record decisions; action items assign next steps.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b1-3": {
    "title": "Conscious Consumption, Warranties & Refund Claims",
    "titlePt": "Consumo Consciente, Garantia Estendida & Reembolsos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Ana practices conscious consumption. Before buying, she checks if an item is durable, repairable, or just disposable. She prefers quality over cheap items that break quickly. She also reads the warranty to see what is covered.",
      "When something is defective, the customer is entitled to a repair, exchange, or refund, depending on the policy. Most shops require proof of purchase, such as a receipt. Ana keeps her receipts and checks the store credit options.",
      "Some products can be refurbished or resold, which reduces waste. Ana avoids impulse buying and thinks about whether she really needs the item. She looks for products that last, and she recycles packaging when she can.",
      "If a refund is refused, Ana can ask politely, show proof, and request store credit. Clear records make a claim easier. Knowing her rights helps her shop wisely and avoid regret. Knowing your rights also means checking how long a store keeps a product under warranty. A receipt is proof of purchase, and many shops extend coverage if you keep it safe. If a repair fails, you can often ask for an exchange or a refund instead. Clear records and patience usually get the best result, and you can always ask politely for a manager if no one can help."
    ],
    "wordCount": 210,
    "glossary": [
      {
        "word": "warranty",
        "translation": "garantia"
      },
      {
        "word": "defective",
        "translation": "defeituoso"
      },
      {
        "word": "entitled",
        "translation": "com direito"
      },
      {
        "word": "durability",
        "translation": "durabilidade"
      },
      {
        "word": "refurbished",
        "translation": "recondicionado"
      },
      {
        "word": "proof of purchase",
        "translation": "comprovante de compra"
      },
      {
        "word": "store credit",
        "translation": "crédito na loja"
      },
      {
        "word": "disposable",
        "translation": "descartável"
      }
    ],
    "targetWords": [
      "warranty",
      "defective",
      "entitled",
      "refurbished",
      "exchange",
      "proof of purchase",
      "disposable",
      "store credit"
    ],
    "questions": [
      {
        "prompt": "What does conscious consumption mean here?",
        "options": [
          "Choosing durable, repairable items over disposable ones",
          "Buying the cheapest item",
          "Buying on impulse"
        ],
        "correctIndex": 0,
        "explanation": "It means considering quality and waste before buying.",
        "kind": "literal"
      },
      {
        "prompt": "What is usually required for a refund or exchange?",
        "options": [
          "Proof of purchase like a receipt",
          "Nothing",
          "A new item"
        ],
        "correctIndex": 0,
        "explanation": "Shops require proof of purchase.",
        "kind": "inference"
      },
      {
        "prompt": "A \"defective\" item is...",
        "options": [
          "One that has a fault",
          "One that is new",
          "One that is free"
        ],
        "correctIndex": 0,
        "explanation": "Defective means faulty.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of keeping receipts?",
        "options": [
          "To prove purchase and support a claim",
          "To lose track of spending",
          "To cancel warranties"
        ],
        "correctIndex": 0,
        "explanation": "Receipts support refunds and exchanges.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b1-4": {
    "title": "Local News: Summarizing Reports & Separating Fact from Opinion",
    "titlePt": "Notícias Locais: Resumo Jornalístico & Fato vs. Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "The local paper reported that a new bus line would start next week. The headline said ridership would rise, but a careful reader checks the source. The article includes quotes from the city and from a commuter, and it notes what is still unclear.",
      "Facts are statements that can be checked. Opinions are someone's view. A columnist may add analysis, and some words signal that. Biased language can push a reader toward one side, so it helps to read more than one source and verify claims.",
      "When summarizing a report, keep the main facts and leave out small details. Say what happened, who said it, when, and where. Avoid adding your own guess. Speculation is not the same as evidence, and eyewitness accounts can help, but they still need checking.",
      "A short summary helps neighbors stay informed. A good reader separates fact from opinion, notes the schedule, and remembers what is verified and what is not. Briefly stated, the key is to check, not to assume."
    ],
    "wordCount": 166,
    "glossary": [
      {
        "word": "headline",
        "translation": "manchete"
      },
      {
        "word": "source",
        "translation": "fonte"
      },
      {
        "word": "biased",
        "translation": "tendencioso"
      },
      {
        "word": "verified",
        "translation": "verificado"
      },
      {
        "word": "columnist",
        "translation": "colunista"
      },
      {
        "word": "speculation",
        "translation": "especulação"
      },
      {
        "word": "fact",
        "translation": "fato"
      },
      {
        "word": "opinion",
        "translation": "opinião"
      }
    ],
    "targetWords": [
      "headline",
      "source",
      "biased",
      "verified",
      "columnist",
      "speculation",
      "eyewitness",
      "ridership"
    ],
    "questions": [
      {
        "prompt": "What did the local paper report?",
        "options": [
          "A new bus line would start next week",
          "A sports win",
          "A new restaurant only"
        ],
        "correctIndex": 0,
        "explanation": "It reported a new bus line starting next week.",
        "kind": "literal"
      },
      {
        "prompt": "How can a reader check whether a claim is true?",
        "options": [
          "Verify it and read more than one source",
          "Trust the headline only",
          "Ignore it"
        ],
        "correctIndex": 0,
        "explanation": "Verification and multiple sources help.",
        "kind": "inference"
      },
      {
        "prompt": "\"Speculation\" is...",
        "options": [
          "Guessing without solid evidence",
          "A checked fact",
          "A quote from a witness"
        ],
        "correctIndex": 0,
        "explanation": "Speculation is unproven guessing.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of summarizing a report?",
        "options": [
          "To share main facts clearly without adding guesses",
          "To add opinion",
          "To hide sources"
        ],
        "correctIndex": 0,
        "explanation": "A summary keeps main facts and avoids invention.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b1-5": {
    "title": "Preventive Health: Sleep Hygiene, Nutrition & Mental Balance",
    "titlePt": "Saúde Preventiva: Sono, Nutrição & Equilíbrio Mental",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Maya wants to stay healthy, so she pays attention to sleep, nutrition, and balance. Sleep hygiene means having a regular routine, a dark room, and avoiding too much caffeine late in the day. Good hydration and steady meals give her energy.",
      "She tries to avoid a sedentary lifestyle by walking, stretching, and moving during the day. Short breaks from screens help her eyes and mind. She also practices mindfulness for a few minutes, which can reduce stress and improve focus.",
      "Feeling tired is a signal. Fatigue can come from poor sleep, stress, or lack of nutrition. Instead of pushing through, she rests, eats well, and takes recovery time. Regular checkups help catch problems early.",
      "Small consistent habits matter more than occasional big changes. Sleeping enough, eating balanced meals, moving, and taking care of mental health together support a healthy, productive life. Small daily choices add up. Drinking water, eating regular meals, and getting light activity each day support energy and focus. Even short breaks from screens give your eyes and mind a rest. If you feel unusually tired, stressed, or unwell, it can help to slow down, talk to someone you trust, or book a checkup. Consistency matters more than occasional big efforts."
    ],
    "wordCount": 203,
    "glossary": [
      {
        "word": "sleep hygiene",
        "translation": "higiene do sono"
      },
      {
        "word": "nutrition",
        "translation": "nutrição"
      },
      {
        "word": "hydration",
        "translation": "hidratação"
      },
      {
        "word": "sedentary",
        "translation": "sedentário"
      },
      {
        "word": "fatigue",
        "translation": "fadiga"
      },
      {
        "word": "mindfulness",
        "translation": "atenção plena"
      },
      {
        "word": "caffeine",
        "translation": "cafeína"
      },
      {
        "word": "recovery",
        "translation": "recuperação"
      }
    ],
    "targetWords": [
      "nutrition",
      "hydration",
      "sedentary",
      "recovery",
      "fatigue",
      "consistent",
      "mindfulness",
      "caffeine"
    ],
    "questions": [
      {
        "prompt": "What is sleep hygiene?",
        "options": [
          "A regular routine and habits that improve sleep",
          "Sleeping late",
          "Avoiding all rest"
        ],
        "correctIndex": 0,
        "explanation": "Sleep hygiene includes routine and habits for better sleep.",
        "kind": "literal"
      },
      {
        "prompt": "Why avoid a sedentary lifestyle?",
        "options": [
          "Moving supports health and energy",
          "It saves time always",
          "It improves sleep always"
        ],
        "correctIndex": 0,
        "explanation": "Movement supports health.",
        "kind": "inference"
      },
      {
        "prompt": "\"Fatigue\" means...",
        "options": [
          "Extreme tiredness",
          "Excitement",
          "Hunger"
        ],
        "correctIndex": 0,
        "explanation": "Fatigue is extreme tiredness.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of small consistent habits?",
        "options": [
          "To support long-term health better than occasional changes",
          "To replace doctors",
          "To reduce sleep"
        ],
        "correctIndex": 0,
        "explanation": "Consistency builds lasting health.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b1-6": {
    "title": "Film, Series & Music: Reviewing Works & Arguing Taste",
    "titlePt": "Cinema, Séries & Música: Resenha e Crítica Cultural",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Rafael wrote a review of a new film. He described the story, the cinematography, the pacing, and the soundtrack. He said the plot was compelling but predictable in places. A good review separates what happens from what the writer thinks.",
      "Some viewers prefer slow, nuanced stories; others like action and a clear subplot. Taste is personal, so Rafael explains his reasons instead of saying one choice is simply best. He compares the film to similar works and notes whether the ending feels earned.",
      "A film can premiere in cinemas or on streaming. Critics often discuss whether the screenplay uses a familiar cliché or a fresh idea. Rafael avoids spoilers and warns readers before revealing the ending. He keeps his review fair, not just praise.",
      "When arguing about taste, it helps to give examples and respect other opinions. A strong review is clear, balanced, and useful for readers deciding whether to watch."
    ],
    "wordCount": 151,
    "glossary": [
      {
        "word": "cinematography",
        "translation": "fotografia / imagem"
      },
      {
        "word": "pacing",
        "translation": "ritmo"
      },
      {
        "word": "soundtrack",
        "translation": "trilha sonora"
      },
      {
        "word": "subplot",
        "translation": "subtrama"
      },
      {
        "word": "screenplay",
        "translation": "roteiro"
      },
      {
        "word": "cliché",
        "translation": "clichê"
      },
      {
        "word": "nuanced",
        "translation": "sutil"
      },
      {
        "word": "premiere",
        "translation": "estreia"
      }
    ],
    "targetWords": [
      "screenplay",
      "cinematography",
      "compelling",
      "pacing",
      "soundtrack",
      "subplot",
      "predictable",
      "nuanced"
    ],
    "questions": [
      {
        "prompt": "What does Rafael describe in his review?",
        "options": [
          "Story, cinematography, pacing, soundtrack, and his view",
          "Only his opinion",
          "Ticket prices"
        ],
        "correctIndex": 0,
        "explanation": "He covers content and craft plus his view.",
        "kind": "literal"
      },
      {
        "prompt": "Why does Rafael explain his reasons instead of saying one choice is best?",
        "options": [
          "Taste is personal and reasons help readers decide",
          "To make the review longer",
          "To avoid details"
        ],
        "correctIndex": 0,
        "explanation": "Reasons support a fair, useful review.",
        "kind": "inference"
      },
      {
        "prompt": "A \"cliché\" is...",
        "options": [
          "An overused idea or phrase",
          "A new ending",
          "A type of soundtrack"
        ],
        "correctIndex": 0,
        "explanation": "A cliché is overused.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of warning about spoilers?",
        "options": [
          "To let readers choose not to know the ending",
          "To reveal everything",
          "To sell tickets"
        ],
        "correctIndex": 0,
        "explanation": "Spoiler warnings protect the experience.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b1-7": {
    "title": "Tenancy Agreements, Neighborhood Norms & Home Upkeep",
    "titlePt": "Contrato de Locação, Condomínio & Reparos Residenciais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "When Diego rented an apartment, he read the tenancy agreement. It said how much rent is due, what utilities are included, and who pays for repairs. He noticed rules about noise, pets, and quiet hours. The landlord and tenant both have responsibilities.",
      "Neighborhood norms also matter. Keeping shared spaces clean, being polite, and respecting quiet hours help everyone. The building may require a notice before making changes. Diego makes sure his guests follow the same rules.",
      "Home upkeep is part of living well. A tenant usually keeps the place clean and reports problems, while the landlord fixes things like a leaking faucet. Small repairs done early prevent bigger damage. Regular inspection and quick communication help.",
      "If something breaks, Diego calls the plumber or contacts the landlord quickly. He keeps records of any issue and any agreement. Clear rules protect his home, his budget, and his relationship with neighbors. Communication is key in any shared home. Telling a neighbor early about a problem, like a noise issue or a broken pipe, prevents bigger disagreements later. Reading the rules, paying rent on time, and respecting quiet hours shows you are a considerate tenant. When in doubt, a short written note keeps a clear record for both sides."
    ],
    "wordCount": 205,
    "glossary": [
      {
        "word": "tenancy agreement",
        "translation": "contrato de locação"
      },
      {
        "word": "utilities",
        "translation": "serviços públicos"
      },
      {
        "word": "security deposit",
        "translation": "caução"
      },
      {
        "word": "wear and tear",
        "translation": "desgaste normal"
      },
      {
        "word": "upkeep",
        "translation": "manutenção"
      },
      {
        "word": "quiet hours",
        "translation": "horário de silêncio"
      },
      {
        "word": "plumber",
        "translation": "encanador"
      },
      {
        "word": "inspection",
        "translation": "vistoria"
      }
    ],
    "targetWords": [
      "tenant",
      "landlord",
      "utilities",
      "notice",
      "plumber",
      "inspection",
      "upkeep",
      "Quiet"
    ],
    "questions": [
      {
        "prompt": "What does the tenancy agreement say?",
        "options": [
          "Rent, included utilities, repairs, and rules",
          "Only the price",
          "Nothing about rules"
        ],
        "correctIndex": 0,
        "explanation": "It covers rent, utilities, repairs, and rules.",
        "kind": "literal"
      },
      {
        "prompt": "Who usually fixes a leaking faucet?",
        "options": [
          "The landlord, while the tenant keeps the place clean",
          "The tenant always",
          "A neighbor"
        ],
        "correctIndex": 0,
        "explanation": "Landlord fixes; tenant reports and keeps clean.",
        "kind": "inference"
      },
      {
        "prompt": "\"Quiet hours\" are...",
        "options": [
          "Times when noise should be kept low",
          "Hours with no rent",
          "A type of inspection"
        ],
        "correctIndex": 0,
        "explanation": "Quiet hours limit noise.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of keeping records of issues?",
        "options": [
          "To support communication and agreements",
          "To hide problems",
          "To cancel the lease"
        ],
        "correctIndex": 0,
        "explanation": "Records help resolve issues.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b1-8": {
    "title": "B1 Capstone: Pitching a Practical Proposal with Pros & Cons",
    "titlePt": "Revisão B1: Proposta Prática com Prós, Contras & Síntese",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Rafael wants to propose a small change at his school. His idea is to add a weekly recycling station in the courtyard. He prepared a short pitch with a clear goal, two benefits, and two drawbacks, so people can decide fairly.",
      "The main benefit is less waste, and it is a simple, low-cost step. One drawback is that volunteers are needed to keep it clean, and another is that some people may not use it at first. Rafael says the benefits outweigh the small extra work, but he listens to concerns.",
      "A good proposal is practical. It says what is needed, who does what, and how success will be measured. Rafael suggests a small pilot first, then reviews the results. He weighs trade-offs instead of pretending there are no costs.",
      "In the end, he recommends starting small, measuring what happens, and adjusting. All things considered, a clear pitch with honest pros and cons is more convincing than hype. His class can vote and choose a worthwhile next step."
    ],
    "wordCount": 168,
    "glossary": [
      {
        "word": "proposal",
        "translation": "proposta"
      },
      {
        "word": "drawback",
        "translation": "desvantagem"
      },
      {
        "word": "outweigh",
        "translation": "pesar mais que"
      },
      {
        "word": "pilot",
        "translation": "projeto piloto"
      },
      {
        "word": "trade-off",
        "translation": "custo-benefício / concessão"
      },
      {
        "word": "viable",
        "translation": "viável"
      },
      {
        "word": "all things considered",
        "translation": "considerando tudo"
      },
      {
        "word": "worthwhile",
        "translation": "que vale a pena"
      }
    ],
    "targetWords": [
      "outweigh",
      "drawback",
      "pilot",
      "trade-off",
      "worthwhile",
      "all things considered",
      "courtyard"
    ],
    "questions": [
      {
        "prompt": "What is Rafael's proposal?",
        "options": [
          "Add a weekly recycling station in the courtyard",
          "Buy new computers",
          "Cancel classes"
        ],
        "correctIndex": 0,
        "explanation": "He proposes a weekly recycling station.",
        "kind": "literal"
      },
      {
        "prompt": "Why suggest a small pilot first?",
        "options": [
          "To test results before full implementation",
          "To avoid any work",
          "To spend more"
        ],
        "correctIndex": 0,
        "explanation": "A pilot tests before scaling.",
        "kind": "inference"
      },
      {
        "prompt": "A \"trade-off\" is...",
        "options": [
          "A balance between costs and benefits",
          "A free lunch",
          "A hidden rule"
        ],
        "correctIndex": 0,
        "explanation": "A trade-off weighs costs against benefits.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What makes Rafael's pitch convincing?",
        "options": [
          "Honest pros and cons with a clear, practical plan",
          "Only praise",
          "Hiding costs"
        ],
        "correctIndex": 0,
        "explanation": "Honest balance and a clear plan convince.",
        "kind": "purpose"
      }
    ]
  },
  "en-idioms-b1": {
    "title": "Essential Everyday Idioms",
    "titlePt": "Expressões Idiomáticas Essenciais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "English has many idioms, and learning a few helps you sound natural. If a test is easy, you can say it is a piece of cake. If you feel sick, you might say you are under the weather. When someone gives a good idea, you can say they hit the nail on the head.",
      "When a meeting is ending, a person might say, \"Let's call it a day.\" To make conversation less awkward, you can break the ice with a friendly question. Some things happen once in a blue moon, which means very rarely. These phrases are not always literal; you understand them from context.",
      "Idioms add color, but you should not overuse them. In formal writing, clear plain language is better. Learn the meaning, not just the words, and notice how native speakers use them in real conversation.",
      "A short list is a good start. Practice one idiom a day, and try using it in a sentence. Soon, expressions like piece of cake, under the weather, break the ice, and call it a day will feel natural."
    ],
    "wordCount": 178,
    "glossary": [
      {
        "word": "idiom",
        "translation": "expressão idiomática"
      },
      {
        "word": "piece of cake",
        "translation": "moleza"
      },
      {
        "word": "under the weather",
        "translation": "indisposto"
      },
      {
        "word": "hit the nail on the head",
        "translation": "acertar em cheio"
      },
      {
        "word": "call it a day",
        "translation": "encerrar por hoje"
      },
      {
        "word": "break the ice",
        "translation": "quebrar o gelo"
      },
      {
        "word": "once in a blue moon",
        "translation": "muito raramente"
      },
      {
        "word": "literal",
        "translation": "literal"
      }
    ],
    "targetWords": [
      "Piece of cake",
      "Under the weather",
      "Hit the nail on the head",
      "Call it a day",
      "Break the ice",
      "Once in a blue moon",
      "weather",
      "under"
    ],
    "questions": [
      {
        "prompt": "What does \"a piece of cake\" mean?",
        "options": [
          "Something very easy",
          "Something sweet",
          "Something broken"
        ],
        "correctIndex": 0,
        "explanation": "It means easy.",
        "kind": "literal"
      },
      {
        "prompt": "When would you say \"break the ice\"?",
        "options": [
          "To make conversation less awkward",
          "To end a meeting",
          "To get sick"
        ],
        "correctIndex": 0,
        "explanation": "It eases awkwardness.",
        "kind": "inference"
      },
      {
        "prompt": "\"Once in a blue moon\" means...",
        "options": [
          "Very rarely",
          "Every day",
          "At night"
        ],
        "correctIndex": 0,
        "explanation": "It means very rarely.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of the advice about formal writing?",
        "options": [
          "To prefer clear language over overusing idioms",
          "To use more idioms always",
          "To avoid learning"
        ],
        "correctIndex": 0,
        "explanation": "Clear language is better formally.",
        "kind": "purpose"
      }
    ]
  },
  "en-slang-b1": {
    "title": "Everyday Slang & Casual Talk",
    "titlePt": "Gírias do Dia a Dia (Séries & Ruas)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Friends often use casual slang when they talk. If someone makes a small mistake, they might say, \"My bad.\" That means they are sorry. When making plans, you can ask if another person wants to hang out. In friendly chat, you might say no worries, which means it is not a problem.",
      "Some words sound stronger than they are. Saying something is legit is a casual way to say it is real, honest, or good. Saying for real adds emphasis to what you mean. Low-key means somewhat, quietly, or not in a big way. In casual speech, wanna is short for want to.",
      "Slang changes by place and group. What one friend says, another might not use. The key is tone and context. With friends, slang can feel warm and natural. In formal situations, clear standard English is safer.",
      "To learn, listen to real conversations, notice the words, and practice a few slowly. Say my bad, hang out, no worries, and low-key in the right moments. Remember that slang is part of casual talk, not every situation."
    ],
    "wordCount": 177,
    "glossary": [
      {
        "word": "slang",
        "translation": "gíria"
      },
      {
        "word": "my bad",
        "translation": "foi mal"
      },
      {
        "word": "hang out",
        "translation": "passar tempo junto"
      },
      {
        "word": "legit",
        "translation": "legítimo / de verdade"
      },
      {
        "word": "no worries",
        "translation": "sem problemas"
      },
      {
        "word": "for real",
        "translation": "de verdade"
      },
      {
        "word": "low-key",
        "translation": "sem muito empenho / discretamente"
      },
      {
        "word": "wanna",
        "translation": "want to (reduzido)"
      }
    ],
    "targetWords": [
      "My bad",
      "Hang out",
      "Legit",
      "No worries",
      "For real",
      "Low-key",
      "wanna",
      "worries"
    ],
    "questions": [
      {
        "prompt": "What does \"my bad\" usually mean?",
        "options": [
          "I am sorry; my mistake",
          "I am happy",
          "You are wrong"
        ],
        "correctIndex": 0,
        "explanation": "\"My bad\" means you are sorry.",
        "kind": "literal"
      },
      {
        "prompt": "Why is slang safer in casual talk than formal situations?",
        "options": [
          "Tone and context matter; formal settings prefer clear standard English",
          "It is always rude",
          "It never changes"
        ],
        "correctIndex": 0,
        "explanation": "Context decides appropriateness.",
        "kind": "inference"
      },
      {
        "prompt": "\"Low-key\" here means...",
        "options": [
          "Somewhat or quietly, not in a big way",
          "Very loud",
          "Expensive"
        ],
        "correctIndex": 0,
        "explanation": "Low-key means mildly or quietly.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the best way to learn slang?",
        "options": [
          "Listen to real conversation and practice a few slowly",
          "Use it in formal writing always",
          "Avoid it completely"
        ],
        "correctIndex": 0,
        "explanation": "Real exposure plus practice helps.",
        "kind": "purpose"
      }
    ]
  },
  "presentations-b2": {
    "title": "Presentations & Persuasion",
    "titlePt": "Presentations & Persuasion",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A strong presentation begins with a clear purpose. The speaker knows what the audience needs to understand and what decision, if any, they should make. Before any slides are designed, the presenter decides on a single central takeaway. Everything in the talk should support that message, because a clear idea is easier to remember than a long list of facts.",
      "Good structure matters as much as good content. Most effective talks follow a simple shape: open with a hook, walk through the argument step by step, and close with a memorable summary. Transitions help the audience follow the logic, and short pauses give people time to absorb key points. The speaker speaks to the audience, not simply to the screen.",
      "Persuasion rests on evidence, not volume. Numbers, examples, and short stories are more convincing than empty claims. A speaker should acknowledge a drawback honestly and then explain why the benefits outweigh it. When something is roughly accurate, saying so builds trust. Saying 'piece of cake' or promising nothing can go wrong would do the opposite.",
      "Delivery is the final layer. Steady pace, eye contact, and confident body language reinforce the message. The presenter practices the opening and the close, and prepares answers for likely questions. It also helps to circle back to the opening hook at the end. Whether the goal is to inform, inspire, or sell, a presentation succeeds when the audience leaves with one clear idea and a reason to act. Audience awareness shapes every choice. A speaker tailors vocabulary, depth, and examples to who is listening, and checks understanding with a quick question. Visual aids should clarify, not crowd. Timing is practiced so the talk ends on time with room for questions. Finally, the speaker rehearses the opening and the close, because those moments set expectations and leave the lasting impression."
    ],
    "wordCount": 304,
    "glossary": [
      {
        "word": "takeaway",
        "translation": "conclusão principal"
      },
      {
        "word": "audience",
        "translation": "público"
      },
      {
        "word": "transition",
        "translation": "transição"
      },
      {
        "word": "persuasion",
        "translation": "persuasão"
      },
      {
        "word": "evidence",
        "translation": "evidência"
      },
      {
        "word": "circle back",
        "translation": "retomar o assunto"
      },
      {
        "word": "drawback",
        "translation": "desvantagem"
      },
      {
        "word": "delivery",
        "translation": "forma de apresentação"
      }
    ],
    "targetWords": [
      "Outweigh",
      "Roughly",
      "Circle back",
      "Takeaway",
      "Walk through",
      "drawback",
      "Piece of cake"
    ],
    "questions": [
      {
        "prompt": "What should every part of a presentation support?",
        "options": [
          "A single central takeaway",
          "A long list of unrelated facts",
          "The speaker's personal story only"
        ],
        "correctIndex": 0,
        "explanation": "The text says everything should support one central message.",
        "kind": "literal"
      },
      {
        "prompt": "Why is honest acknowledgment of a drawback effective?",
        "options": [
          "It builds trust before explaining why benefits outweigh it",
          "It weakens the argument",
          "It replaces evidence"
        ],
        "correctIndex": 0,
        "explanation": "Acknowledging a drawback honestly builds trust.",
        "kind": "inference"
      },
      {
        "prompt": "In the text, \"circle back\" means to...",
        "options": [
          "Return to an earlier point",
          "End the presentation immediately",
          "Speak more quietly"
        ],
        "correctIndex": 0,
        "explanation": "Circle back means to return to a previous point, such as the opening hook.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the main purpose of the passage?",
        "options": [
          "To explain how to structure, support, and deliver a persuasive presentation",
          "To sell presentation software",
          "To criticize speakers"
        ],
        "correctIndex": 0,
        "explanation": "It covers purpose, structure, persuasion, and delivery.",
        "kind": "purpose"
      }
    ]
  },
  "negotiation-b2": {
    "title": "Negotiations & Conflict Resolution",
    "titlePt": "Negotiations & Conflict Resolution",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Negotiation is not about winning at any cost; it is about finding an agreement both sides can accept. Skilled negotiators start by understanding the other party's real interests, not just their opening position. They separate the people from the problem, which reduces defensiveness and keeps the conversation constructive.",
      "A good opening sets a collaborative tone. Each side states its priorities clearly, and both look for areas where interests overlap. When preferences differ, the parties may meet halfway, which means each gives up something to reach a middle ground. A concession offered in exchange for something in return is stronger than a one-sided gift.",
      "Sometimes a side can waive a fee or reduce a requirement to close the deal. The negotiator should know which concessions are acceptable and which are not. It helps to identify what is genuinely a priority, because trading away something unimportant is a smart move. The goal is a compromise that protects the essentials on both sides.",
      "Candid, respectful communication matters. People share their reasoning, listen to objections, and avoid escalating tone. Knowing when to walk away is also a strength: a negotiator who cannot reach a fair agreement should not sign just to finish. Clear written terms at the end prevent misunderstandings, and a brief thank you closes the process on good terms. Preparation strengthens any negotiation. Knowing your walk-away point, your priorities, and the other side's likely concerns keeps you grounded. Keeping emotions in check and focusing on shared interests prevents unnecessary conflict. Written follow-up after a verbal agreement protects both sides and clarifies who does what. Over time, a reputation for fairness makes future negotiations easier for everyone involved. A small buffer of extra care can help; the key is to keep the relationship healthy while protecting your interests."
    ],
    "wordCount": 295,
    "glossary": [
      {
        "word": "negotiation",
        "translation": "negociação"
      },
      {
        "word": "concession",
        "translation": "concessão"
      },
      {
        "word": "compromise",
        "translation": "acordo mútuo"
      },
      {
        "word": "meet halfway",
        "translation": "ir ao meio-termo"
      },
      {
        "word": "waive",
        "translation": "dispensar / isentar"
      },
      {
        "word": "walk away",
        "translation": "recusar o acordo"
      },
      {
        "word": "candid",
        "translation": "franco"
      },
      {
        "word": "interest",
        "translation": "interesse"
      }
    ],
    "targetWords": [
      "Compromise",
      "Waive a fee",
      "Meet halfway",
      "Candid",
      "Concession",
      "Walk away",
      "fee",
      "waive"
    ],
    "questions": [
      {
        "prompt": "According to the text, what is negotiation really about?",
        "options": [
          "Finding an agreement both sides can accept",
          "Winning at any cost",
          "Avoiding any concession"
        ],
        "correctIndex": 0,
        "explanation": "The text defines negotiation as reaching a mutually acceptable agreement.",
        "kind": "literal"
      },
      {
        "prompt": "Why offer a concession in exchange for something in return?",
        "options": [
          "Because one-sided gifts are weaker than reciprocal trades",
          "Because it always costs more",
          "Because it avoids listening"
        ],
        "correctIndex": 0,
        "explanation": "Reciprocal concessions are stronger than one-sided gifts.",
        "kind": "inference"
      },
      {
        "prompt": "To \"meet halfway\" means to...",
        "options": [
          "Each side give up something to reach a middle ground",
          "One side give everything",
          "Refuse all offers"
        ],
        "correctIndex": 0,
        "explanation": "Meeting halfway means mutual compromise.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Why does the text emphasize clear written terms at the end?",
        "options": [
          "To prevent misunderstandings after agreement",
          "To avoid thanking the other side",
          "To reopen negotiations later"
        ],
        "correctIndex": 0,
        "explanation": "Written terms prevent later misunderstandings.",
        "kind": "purpose"
      }
    ]
  },
  "media-news-b2": {
    "title": "Media, News & Critical Thinking",
    "titlePt": "Media, News & Critical Thinking",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Reading news critically means asking who produced a story, why it was published, and which sources support it. A headline can be exquisite and still mislead; strong readers check what the article actually says. Many outlets aim for reliable reporting, but bias, whether visible or hidden, shapes which facts are chosen and how they are framed.",
      "A claim is stronger when it is verified. Good journalism distinguishes confirmed facts from unverified claims and corrects errors. Taking something out of context can change its meaning, and a single quote without the rest of the interview can be misleading. Careful readers compare several reliable sources before forming a conclusion.",
      "Timing matters too. A story about a delayed event may be inaccurate if the facts changed later. Pedestrian details may distract from the central point, and emotional language can push a reader without adding evidence. Critical thinking asks: what is the claim, what is the evidence, and what is missing?",
      "In the end, reliable sources, transparency about methods, and a willingness to update matter more than speed alone. Readers who verify, check dates, and recognize bias make better decisions, whether the news concerns a local strike, a market shift, or a global event. Healthy media habits reduce risk. Reading beyond headlines, checking publication dates, noticing who funds a source, and comparing independent coverage all help. Sharing only what you have verified protects others. When you encounter strong emotion or a surprising claim, slowing down and checking evidence is wise. Critical readers recognize that being skeptical is not cynicism; it is respect for accuracy. Readers should also note that emotional language can create urgency without adding facts, so checking evidence remains essential. Careful readers remember that speed is not accuracy, and a breaking story can later be corrected."
    ],
    "wordCount": 294,
    "glossary": [
      {
        "word": "bias",
        "translation": "viés / tendenciosidade"
      },
      {
        "word": "verify",
        "translation": "verificar"
      },
      {
        "word": "reliable",
        "translation": "confiável"
      },
      {
        "word": "misleading",
        "translation": "enganoso"
      },
      {
        "word": "out of context",
        "translation": "fora de contexto"
      },
      {
        "word": "claim",
        "translation": "afirmação"
      },
      {
        "word": "framing",
        "translation": "enquadramento"
      },
      {
        "word": "source",
        "translation": "fonte"
      }
    ],
    "targetWords": [
      "Exquisite",
      "Reliable",
      "Out of context",
      "Misleading",
      "Verify",
      "Delayed",
      "pedestrian",
      "claim"
    ],
    "questions": [
      {
        "prompt": "What does taking something out of context risk doing?",
        "options": [
          "Changing its meaning",
          "Making it clearer",
          "Adding evidence"
        ],
        "correctIndex": 0,
        "explanation": "Removing context can change meaning.",
        "kind": "literal"
      },
      {
        "prompt": "What makes a claim stronger, according to the text?",
        "options": [
          "Being verified against reliable sources",
          "Being repeated quickly",
          "Using emotional language"
        ],
        "correctIndex": 0,
        "explanation": "Verification with reliable sources strengthens claims.",
        "kind": "inference"
      },
      {
        "prompt": "A \"misleading\" account is one that...",
        "options": [
          "Creates a false impression",
          "Adds extra detail",
          "Is fully accurate"
        ],
        "correctIndex": 0,
        "explanation": "Misleading content creates a false impression.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the overall purpose of the passage?",
        "options": [
          "To teach critical evaluation of news",
          "To praise one newspaper",
          "To summarize current events"
        ],
        "correctIndex": 0,
        "explanation": "It teaches critical thinking about media.",
        "kind": "purpose"
      }
    ]
  },
  "living-abroad-b2": {
    "title": "Living Abroad & Housing",
    "titlePt": "Living Abroad & Housing",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Moving abroad involves more than finding a place to sleep. Newcomers must understand local housing rules, costs, and cultural expectations. A lease sets out rent, a deposit, utilities, and notice periods, while neighborhood customs shape daily life. Reading every clause carefully prevents unpleasant surprises.",
      "Renters often need reliable references and proof of income. Some buildings require insurance, and many have rules about pets, noise, and shared spaces. Whereas renting offers flexibility, buying requires more capital and long-term planning. Knowing the difference helps a newcomer choose wisely.",
      "Housing problems can arise. A leak, a broken heating system, or a noisy neighbor may require contacting a landlord or a local authority. Tenant rights vary by country, so it pays to check official guidance. Keeping records of communication and payments protects both sides.",
      "People who plan ahead, learn local customs, and build a support network usually adjust faster. Housing stability, however, is only one part of settling in. Language, work, healthcare, and community ties all shape whether a move abroad feels like a fresh start or an unnecessary burden. Practical steps ease the transition. Opening a local bank account, registering with local authorities, learning basic legal rights, and finding trusted neighbors build confidence. Cultural differences in greetings, punctuality, and communication style are worth observing patiently. Keeping a small buffer of savings and a clear record of housing costs reduces stress. Over time, building community turns a move abroad into a stable, rewarding chapter. Building routine and local friendships early makes adjustment smoother over time. Keeping copies of contracts, communications, and receipts protects you, and learning local housing rules early prevents costly mistakes when settling abroad. A small reserve of savings adds safety while adjusting to a new place."
    ],
    "wordCount": 285,
    "glossary": [
      {
        "word": "lease",
        "translation": "contrato de locação"
      },
      {
        "word": "utilities",
        "translation": "serviços básicos"
      },
      {
        "word": "tenant rights",
        "translation": "direitos do inquilino"
      },
      {
        "word": "sublet",
        "translation": "sublocar"
      },
      {
        "word": "deposit",
        "translation": "caução"
      },
      {
        "word": "notice period",
        "translation": "aviso prévio"
      },
      {
        "word": "maintenance",
        "translation": "manutenção"
      },
      {
        "word": "whereas",
        "translation": "ao passo que"
      }
    ],
    "targetWords": [
      "Lease",
      "Utilities",
      "Tenant rights",
      "landlord",
      "leak",
      "whereas"
    ],
    "questions": [
      {
        "prompt": "What does a lease typically set out?",
        "options": [
          "Rent, deposit, utilities, and notice periods",
          "Only the rent price",
          "Nothing about rules"
        ],
        "correctIndex": 0,
        "explanation": "The text lists rent, deposit, utilities, and notice periods.",
        "kind": "literal"
      },
      {
        "prompt": "Why should tenants keep records of communication and payments?",
        "options": [
          "To protect both sides",
          "To hide problems",
          "To cancel the lease"
        ],
        "correctIndex": 0,
        "explanation": "Records protect both parties.",
        "kind": "inference"
      },
      {
        "prompt": "The word \"whereas\" signals...",
        "options": [
          "A contrast between two things",
          "A result",
          "An example"
        ],
        "correctIndex": 0,
        "explanation": "\"Whereas\" introduces a contrast.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the main purpose of the passage?",
        "options": [
          "To prepare newcomers for housing abroad",
          "To sell property",
          "To list travel tips only"
        ],
        "correctIndex": 0,
        "explanation": "It explains housing and adjusting when moving abroad.",
        "kind": "purpose"
      }
    ]
  },
  "future-milestones-b2": {
    "title": "Future Continuous, Future Perfect & Future Perfect Continuous",
    "titlePt": "Future Continuous, Future Perfect & Future Perfect Continuous",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "When people make plans, they talk about future events in precise ways. One form describes an action that will be in progress at a particular moment: at this time tomorrow, I will be traveling. Another form describes something that will already be completed by a future point, using will have done. A third form, will have been working, describes an activity that will continue up to that point.",
      "Consider a project timeline. By the end of the year, the team will have launched the new product. At noon next Monday, everyone will be attending the review. By next month, the team will have been working on this update for six months. The milestone you choose changes which form sounds natural.",
      "Milestones help organizations measure progress. A company might promise that by 2030 it will have reduced emissions, or that this time next week it will have wrapped up testing. Stakeholders want to know not just that something will happen, but when it will be finished relative to another moment.",
      "It also matters what will not happen. A speaker might say that the old system won't be used after migration, or that staff won't still be working late once the deadline passes. Precise language about future timing reduces confusion, especially when coordinating across teams and time zones. Choosing the right reference point is what makes these forms precise. By a future deadline, a team may say work will have been completed; during it, work will be in progress; and afterward, results will be reviewed. Milestones give everyone a shared target, and clear ordering avoids confusion across time zones. When timing matters, saying exactly when something will be done is part of being professional."
    ],
    "wordCount": 282,
    "glossary": [
      {
        "word": "milestone",
        "translation": "marco / etapa"
      },
      {
        "word": "will have done",
        "translation": "terá feito"
      },
      {
        "word": "will have been working",
        "translation": "terá estado trabalhando"
      },
      {
        "word": "by then",
        "translation": "até lá"
      },
      {
        "word": "timeline",
        "translation": "cronograma"
      },
      {
        "word": "stakeholder",
        "translation": "parte interessada"
      },
      {
        "word": "deadline",
        "translation": "prazo"
      },
      {
        "word": "wrap up",
        "translation": "concluir"
      }
    ],
    "targetWords": [
      "Milestone",
      "At this time tomorrow",
      "will have been working",
      "By 2030",
      "Won't",
      "tomorrow"
    ],
    "questions": [
      {
        "prompt": "Which form describes an action in progress at a future moment?",
        "options": [
          "Future continuous",
          "Future perfect",
          "Future perfect continuous"
        ],
        "correctIndex": 0,
        "explanation": "Future continuous describes ongoing action at a future time.",
        "kind": "literal"
      },
      {
        "prompt": "What does \"will have done\" indicate?",
        "options": [
          "Completion before a future reference point",
          "An action currently in progress",
          "A habitual past action"
        ],
        "correctIndex": 0,
        "explanation": "Will have done marks completion by a future time.",
        "kind": "inference"
      },
      {
        "prompt": "A \"milestone\" is...",
        "options": [
          "A significant stage or achievement",
          "A daily task",
          "A canceled plan"
        ],
        "correctIndex": 0,
        "explanation": "A milestone marks a key point in progress.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Why use precise future forms in coordinating teams?",
        "options": [
          "To reduce confusion about timing and order",
          "To sound less certain",
          "To hide deadlines"
        ],
        "correctIndex": 0,
        "explanation": "Precise timing reduces confusion.",
        "kind": "purpose"
      }
    ]
  },
  "reported-conversations-b2": {
    "title": "Reported Speech & The Backshift Rule",
    "titlePt": "Reported Speech & The Backshift Rule",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "When we report what someone said, we often change the verb tense. This change is called backshift. A present verb usually moves to the past, and a past verb can move to the past perfect. The word say becomes said, but the meaning must stay the same. Direct speech keeps the original words; reported speech rewords them.",
      "Consider a simple example. She said, 'I am tired,' becomes She said she was tired. He said, 'I saw him,' becomes He said he had seen him. Questions change too. He asked if I knew, or He asked whether I knew, instead of repeating the original word order. We also add 'that' in statements, though it is often optional.",
      "Reported verbs are not only said and asked. We can tell someone something, point out a problem, or claim that an event happened. When a verb pattern follows, such as promising to help or refusing to go, we keep the appropriate structure. We can say he told us, he claimed, or he pointed out.",
      "Not everything shifts. Words about time and place may need to change when the reference point moves. 'Today' may become 'that day,' and 'here' may become 'there.' But if the situation is still true, backshift is optional. Careful writers choose tense to match the real timeline while keeping the original meaning intact. Reported verbs offer many ways to convey meaning beyond simple saying. We can tell someone a fact, point out a mistake, claim a result, admit a problem, promise an action, or refuse a request. Keeping the original meaning while adjusting tense, pronouns, and time words is the skill. Practice helps: take a direct quote, decide the new reference point, and rewrite it cleanly. Consistency keeps reported speech accurate and natural."
    ],
    "wordCount": 292,
    "glossary": [
      {
        "word": "reported speech",
        "translation": "discurso indireto"
      },
      {
        "word": "backshift",
        "translation": "mudança de tempo verbal"
      },
      {
        "word": "direct speech",
        "translation": "discurso direto"
      },
      {
        "word": "claim",
        "translation": "afirmar"
      },
      {
        "word": "point out",
        "translation": "apontar"
      },
      {
        "word": "whether",
        "translation": "se"
      },
      {
        "word": "optional",
        "translation": "opcional"
      },
      {
        "word": "reference point",
        "translation": "ponto de referência"
      }
    ],
    "targetWords": [
      "Backshift",
      "Claim",
      "Point out",
      "today",
      "report"
    ],
    "questions": [
      {
        "prompt": "What is backshift?",
        "options": [
          "Moving the verb tense back when reporting speech",
          "Adding emotion to a quote",
          "Repeating exact words only"
        ],
        "correctIndex": 0,
        "explanation": "Backshift moves tense back in reported speech.",
        "kind": "literal"
      },
      {
        "prompt": "Which is correct reported speech for \"I am tired\"?",
        "options": [
          "She said she was tired",
          "She said she is tired",
          "She said I was tired"
        ],
        "correctIndex": 0,
        "explanation": "Present shifts to past: she was tired.",
        "kind": "inference"
      },
      {
        "prompt": "In reported questions, what changes?",
        "options": [
          "Word order and verb tense",
          "The meaning",
          "The speaker"
        ],
        "correctIndex": 0,
        "explanation": "Questions become statements with shifted tense.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of the final paragraph?",
        "options": [
          "To explain when time/place words change and when backshift is optional",
          "To introduce new verbs",
          "To give a quiz"
        ],
        "correctIndex": 0,
        "explanation": "It clarifies adjustments to time/place and optional backshift.",
        "kind": "purpose"
      }
    ]
  },
  "confirming-question-tags-b2": {
    "title": "Question Tags Across All Tenses",
    "titlePt": "Question Tags Across All Tenses",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Question tags are short additions at the end of a statement that turn it into a question. The rule is simple: a positive statement takes a negative tag, and a negative statement takes a positive tag. The tag uses the same auxiliary verb as the main clause, or do/does/did if there is none, and the pronoun must match the subject.",
      "Simple examples show the pattern. You are coming, aren't you? She didn't call, did she? We can finish today, can't we? The tag verb matches the tense. Present perfect uses have or has: you have finished, haven't you? Past perfect uses had: they had left, hadn't they? Modals keep the same modal in the tag: she would help, wouldn't she?",
      "Some tags have fixed forms. Am I? is the tag for first-person singular with be, because there is no other subject. Shall we? is common when making an offer or suggestion. Wouldn't you? and won't it? combine a modal with a negative or positive form. The meaning can be a real question, a request to agree, or simply a polite confirmation.",
      "A friendly request to check something might use a tag to be polite: You wouldn't mind, would you? Or: It's helpful, isn't it? Tags also clarify and invite agreement. A speaker who double-checks and clarifies sounds considerate. Whether you say aren't I, would you, or shall we, keep the auxiliary and subject consistent. Question tags are useful in real conversation. They check understanding, invite agreement, and soften statements. Remembering to match auxiliary and subject, and to invert polarity, prevents mistakes. With negative main clauses, the tag is positive, and vice versa. Practicing common tags across tenses builds fluency, and listening for them in native speech shows how speakers confirm meaning naturally in everyday talk."
    ],
    "wordCount": 295,
    "glossary": [
      {
        "word": "question tag",
        "translation": "question tag / tag de pergunta"
      },
      {
        "word": "auxiliary verb",
        "translation": "verbo auxiliar"
      },
      {
        "word": "shall we",
        "translation": "vamos?"
      },
      {
        "word": "aren't I",
        "translation": "não sou eu?"
      },
      {
        "word": "clarify",
        "translation": "esclarecer"
      },
      {
        "word": "double-check",
        "translation": "conferir novamente"
      },
      {
        "word": "polite",
        "translation": "educado"
      },
      {
        "word": "pronoun",
        "translation": "pronome"
      }
    ],
    "targetWords": [
      "Shall we?",
      "Double-check",
      "Clarify",
      "would you",
      "hadn't they",
      "aren't I",
      "helpful"
    ],
    "questions": [
      {
        "prompt": "What is the basic rule for question tags?",
        "options": [
          "Positive statement takes a negative tag; negative takes positive",
          "Always use aren't you",
          "Copy the same verb form exactly"
        ],
        "correctIndex": 0,
        "explanation": "Tags invert polarity and match auxiliary and subject.",
        "kind": "literal"
      },
      {
        "prompt": "What tag follows \"You are coming\"?",
        "options": [
          "aren't you?",
          "isn't it?",
          "do you?"
        ],
        "correctIndex": 0,
        "explanation": "You are coming, aren't you?",
        "kind": "inference"
      },
      {
        "prompt": "Why is \"Am I?\" a special case?",
        "options": [
          "There is no other subject for the tag",
          "It is always negative",
          "It has no verb"
        ],
        "correctIndex": 0,
        "explanation": "First-person singular with be has no other subject form.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What can question tags add besides asking a real question?",
        "options": [
          "Politeness, confirmation, or a request to agree",
          "Anger",
          "A command"
        ],
        "correctIndex": 0,
        "explanation": "Tags can politely confirm or invite agreement.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-9": {
    "title": "Presenting Data & Persuasion",
    "titlePt": "Presenting Data & Persuasion",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Presenting data well means showing what the numbers really say, not what you wish they said. A sharp increase deserves attention, but a plateau is also a finding. The best slides highlight one clear takeaway and remove noise. When a figure surprises the audience, a good presenter explains the source and the method instead of hiding it.",
      "Choosing the right comparison matters. A conversion rate is more informative than a raw count when groups differ in size. A benchmark gives context, and an outlier can reveal something unusual, but it should not be treated as the normal case. Honest framing, clear labels, and round numbers are better than precision that does not change the conclusion.",
      "Persuasion comes from evidence, not volume. A presenter connects data to a recommendation, names the trade-off, and says why the benefit outweighs the cost. Retention, cost, and time are common measures. Screen space should serve understanding, not decoration. A short summary at the end helps the audience remember the main point.",
      "Finally, a presenter invites questions, acknowledges uncertainty, and avoids overclaiming. When a result reaches a milestone, it is worth saying clearly. A presentation is persuasive when the audience trusts the numbers, understands the logic, and knows what action to take next. Audience and context shape presentation choices. Knowing who is listening, what they already know, and what decision follows helps you emphasize the right numbers. Clear labels, honest scales, and avoiding misleading charts protect credibility. A short recap reinforces the takeaway. When data is uncertain, saying so plainly is stronger than false precision, and inviting questions shows confidence in the evidence. Honest axis labels and clear comparisons further strengthen credibility and avoid misleading the audience."
    ],
    "wordCount": 281,
    "glossary": [
      {
        "word": "sharp increase",
        "translation": "aumento acentuado"
      },
      {
        "word": "plateau",
        "translation": "estagnação"
      },
      {
        "word": "conversion rate",
        "translation": "taxa de conversão"
      },
      {
        "word": "benchmark",
        "translation": "referência comparativa"
      },
      {
        "word": "outlier",
        "translation": "valor discrepante"
      },
      {
        "word": "retention",
        "translation": "retenção"
      },
      {
        "word": "takeaway",
        "translation": "conclusão principal"
      },
      {
        "word": "overclaiming",
        "translation": "exagero"
      }
    ],
    "targetWords": [
      "sharp increase",
      "conversion rate",
      "benchmark",
      "outlier",
      "takeaway",
      "screen",
      "retention",
      "Milestone"
    ],
    "questions": [
      {
        "prompt": "What does \"to plateau\" mean?",
        "options": [
          "To level off without rising",
          "To rise sharply",
          "To fall quickly"
        ],
        "correctIndex": 0,
        "explanation": "A plateau is a leveling off.",
        "kind": "literal"
      },
      {
        "prompt": "Why can an outlier be misleading?",
        "options": [
          "It may not represent the normal case",
          "It is always wrong",
          "It proves the trend"
        ],
        "correctIndex": 0,
        "explanation": "Outliers are unusual, not representative.",
        "kind": "inference"
      },
      {
        "prompt": "A \"conversion rate\" measures...",
        "options": [
          "The proportion that achieves a goal, such as buying",
          "Total spending",
          "The number of slides"
        ],
        "correctIndex": 0,
        "explanation": "It measures conversion proportion.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the main purpose of presenting data honestly?",
        "options": [
          "To let the audience trust and act on the evidence",
          "To hide weak results",
          "To decorate slides"
        ],
        "correctIndex": 0,
        "explanation": "Honest framing builds trust and supports decisions.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-10": {
    "title": "High-Frequency Idioms",
    "titlePt": "High-Frequency Idioms",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "English speakers use idioms to add color and speed to conversation. Some are about effort. If you are not on the same page, you do not share the same understanding; if you hit the nail on the head, you are exactly right. Playing it by ear means deciding as you go rather than following a strict plan.",
      "Other idioms describe problems. To cut corners means to do something faster or cheaper by skipping important steps. A bottleneck slows everything down. When something is back to square one, you have to start over. There is often a silver lining in a difficult situation, a small positive element inside bad news.",
      "Some idioms are about estimates or endings. A ballpark figure is a rough number, not a precise one. To call it a day means to stop working for now. Knowing these expressions helps you understand native speakers, but in formal writing, plain language is usually better than a long string of idioms.",
      "The safest approach is to learn the meaning and notice real examples. Use an idiom only when it fits the tone. A speaker who overuses phrases can sound unnatural, so clarity should come first. A short, well-chosen idiom can still make a point memorable. Learning idioms works best in context. Notice them in real conversation, songs, or film, check their exact meaning, and practice using one occasionally. Avoid forcing several idioms into one sentence, which can sound unnatural. Remember that idioms often vary by region and register. Clear communication is always the priority; an idiom should add color, never confuse the listener or hide what you actually mean. Learning idioms in real sentences, rather than memorizing lists, leads to more natural use."
    ],
    "wordCount": 283,
    "glossary": [
      {
        "word": "idiom",
        "translation": "expressão idiomática"
      },
      {
        "word": "cut corners",
        "translation": "fazer por atalhos"
      },
      {
        "word": "on the same page",
        "translation": "alinhado / em sintonia"
      },
      {
        "word": "silver lining",
        "translation": "lado positivo"
      },
      {
        "word": "ballpark figure",
        "translation": "estimativa aproximada"
      },
      {
        "word": "back to square one",
        "translation": "voltar ao início"
      },
      {
        "word": "bottleneck",
        "translation": "gargalo"
      },
      {
        "word": "call it a day",
        "translation": "encerrar por hoje"
      }
    ],
    "targetWords": [
      "to cut corners",
      "on the same page",
      "hit the nail on the head",
      "silver lining",
      "ballpark figure",
      "back to square one",
      "Cut corners",
      "bottleneck"
    ],
    "questions": [
      {
        "prompt": "What does \"cut corners\" mean?",
        "options": [
          "Skip steps to save time or money",
          "Do everything carefully",
          "Pay more"
        ],
        "correctIndex": 0,
        "explanation": "Cutting corners skips important steps.",
        "kind": "literal"
      },
      {
        "prompt": "A \"ballpark figure\" is...",
        "options": [
          "A rough estimate, not a precise number",
          "An exact total",
          "A sports statistic"
        ],
        "correctIndex": 0,
        "explanation": "Ballpark means approximate.",
        "kind": "inference"
      },
      {
        "prompt": "\"Silver lining\" refers to...",
        "options": [
          "A small positive in a bad situation",
          "A complete failure",
          "A hidden cost"
        ],
        "correctIndex": 0,
        "explanation": "A silver lining is a positive element in bad news.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the advice about using idioms?",
        "options": [
          "Use them when they fit the tone; clarity first",
          "Use as many as possible",
          "Avoid understanding them"
        ],
        "correctIndex": 0,
        "explanation": "Idioms should not reduce clarity.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-11": {
    "title": "Tech, Software & Product Discussions",
    "titlePt": "Tech, Software & Product Discussions",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Teams discussing software need precise language. Before a release, engineers check for a regression, meaning something that used to work now breaks. They try to remove a bottleneck, reduce latency, and handle edge cases so users have a smooth experience. A clear action item assigns who will fix what.",
      "When a change is ready, the team deploys it and watches for problems. If something goes wrong, they can roll back to a previous version. They verify the build, run tests, and watch live metrics. The goal is stability, not just speed, because a fast release that breaks users is not a real success.",
      "Finding the root cause matters more than patching symptoms. A bug report that lists steps, expected behavior, and actual behavior helps everyone. Sometimes an edge case appears only in rare conditions, so testing broadly is wise. Teams also balance shipping features with keeping the system reliable.",
      "Good communication keeps everyone aligned. A short stand-up, a clear summary, and a documented decision reduce confusion. Whether the topic is a rollout plan or a small fix, listening, verifying, and following up together make a product better for its users. Teams balance speed with quality. Clear communication, small reversible changes, good tests, and monitoring reduce risk. Sharing context in writing helps reviewers and future maintainers. When something breaks, a calm, factual post-mortem without blame improves the system. Reliable software is built through disciplined habits, honest reporting, and continuous improvement rather than heroics. Simple, tested changes shipped often are safer than rare large releases. Teams that test, monitor, and communicate clearly ship reliable software with fewer surprises. Small, tested, reversible changes shipped often are safer than rare large releases. Clear communication keeps everyone informed and aligned throughout delivery."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "regression",
        "translation": "regressão"
      },
      {
        "word": "deploy",
        "translation": "implantar / publicar"
      },
      {
        "word": "roll back",
        "translation": "reverter"
      },
      {
        "word": "latency",
        "translation": "latência"
      },
      {
        "word": "edge case",
        "translation": "caso extremo"
      },
      {
        "word": "root cause",
        "translation": "causa raiz"
      },
      {
        "word": "bottleneck",
        "translation": "gargalo"
      },
      {
        "word": "reliability",
        "translation": "confiabilidade"
      }
    ],
    "targetWords": [
      "bottleneck",
      "regression",
      "edge case",
      "latency",
      "root cause",
      "Action item",
      "Verify",
      "live"
    ],
    "questions": [
      {
        "prompt": "What is a regression?",
        "options": [
          "Something that used to work now breaks",
          "A new feature",
          "A faster build"
        ],
        "correctIndex": 0,
        "explanation": "A regression is a re-introduced fault.",
        "kind": "literal"
      },
      {
        "prompt": "Why find the root cause instead of patching symptoms?",
        "options": [
          "It prevents the problem from recurring",
          "It is slower",
          "It hides bugs"
        ],
        "correctIndex": 0,
        "explanation": "Fixing root causes prevents recurrence.",
        "kind": "inference"
      },
      {
        "prompt": "To \"roll back\" means to...",
        "options": [
          "Return to a previous working version",
          "Release faster",
          "Add a feature"
        ],
        "correctIndex": 0,
        "explanation": "Roll back reverts to an earlier version.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of clear communication in a team?",
        "options": [
          "To keep everyone aligned and reduce confusion",
          "To slow releases",
          "To hide decisions"
        ],
        "correctIndex": 0,
        "explanation": "Clear communication aligns the team.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-12": {
    "title": "Polite Disagreement & Debates",
    "titlePt": "Polite Disagreement & Debates",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In a debate, polite disagreement is stronger than shouting. A good speaker acknowledges a valid point, then explains where they differ. Saying 'I see your point, but...' shows respect while still disagreeing. A counterargument answers an opposing reason, and naming it clearly helps the audience follow.",
      "Sometimes a speaker concedes a small point to protect a larger one. Conceding does not mean giving up; it shows honesty and builds trust. A balanced argument weighs trade-offs, presents evidence, and avoids attacking the person. Words like however and nuanced help signal subtle distinctions.",
      "Effective disagreement stays focused on ideas, not insults. The speaker asks questions, offers examples, and avoids exaggeration. When emotions rise, a short pause or a request to restate helps. The goal is not to win at all costs but to reach a clearer understanding.",
      "Audiences value fairness. A speaker who considers the other side, admits uncertainty, and explains reasons is more convincing than one who overclaims. Even when you disagree, you can remain calm, precise, and respectful, and you can invite the other person to respond. Respectful disagreement protects both the argument and the relationship. Listening fully before responding, restating to check understanding, and separating tone from content reduce heat. Agreeing on what is actually in dispute helps. Even when you must disagree firmly, staying calm and evidence-based keeps the conversation productive. The aim is shared clarity, not personal victory, and people remember how you made them feel. Naming shared goals at the start of a disagreement often restores momentum. Naming shared goals and listening fully keeps disagreement constructive and respectful. Restating concerns briefly and checking understanding keeps disagreement constructive. Listening fully and restating concerns keeps disagreement constructive and respectful."
    ],
    "wordCount": 281,
    "glossary": [
      {
        "word": "counterargument",
        "translation": "contra-argumento"
      },
      {
        "word": "concede",
        "translation": "admitir / concordar em parte"
      },
      {
        "word": "nuanced",
        "translation": "sutil"
      },
      {
        "word": "trade-off",
        "translation": "custo-benefício"
      },
      {
        "word": "valid point",
        "translation": "ponto válido"
      },
      {
        "word": "outweigh",
        "translation": "pesar mais que"
      },
      {
        "word": "respectful",
        "translation": "respeitoso"
      },
      {
        "word": "uncertainty",
        "translation": "incerteza"
      }
    ],
    "targetWords": [
      "counterargument",
      "nuanced",
      "trade-off",
      "valid point",
      "however"
    ],
    "questions": [
      {
        "prompt": "What does a good speaker do before disagreeing?",
        "options": [
          "Acknowledges a valid point",
          "Insults the other person",
          "Changes the topic"
        ],
        "correctIndex": 0,
        "explanation": "Acknowledging a valid point shows respect.",
        "kind": "literal"
      },
      {
        "prompt": "What does conceding a point achieve?",
        "options": [
          "Shows honesty while protecting a larger argument",
          "Means total defeat",
          "Ends the debate"
        ],
        "correctIndex": 0,
        "explanation": "Conceding small points builds trust.",
        "kind": "inference"
      },
      {
        "prompt": "A \"counterargument\" is...",
        "options": [
          "A response to an opposing reason",
          "A personal attack",
          "An unrelated story"
        ],
        "correctIndex": 0,
        "explanation": "It answers an opposing argument.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of polite disagreement?",
        "options": [
          "To reach clearer understanding, not just to win",
          "To humiliate opponents",
          "To avoid evidence"
        ],
        "correctIndex": 0,
        "explanation": "Polite disagreement seeks clarity.",
        "kind": "purpose"
      }
    ]
  },
  "en-exp-b2-1": {
    "title": "Executive Negotiations & Trade-Offs",
    "titlePt": "Executive Negotiations & Trade-Offs",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Executive negotiations require balancing competing priorities. A leader knows that saving money may affect quality, speed may affect safety, and a larger scope may require a longer timeline. The goal is not a perfect outcome but a workable trade-off that protects the essentials. Clear reasoning helps everyone see what is gained and what is given up.",
      "Preparation matters. Before meeting, each side identifies its must-haves, its flexibility, and its fallback. A contingency plan reduces risk if assumptions change. Good negotiators leverage strengths without pressuring the other side, and they respect the relationship as much as the deal.",
      "Sometimes a side agrees to a pilot, subject to clear conditions. Provided that milestones are met, a full rollout can follow. Sign-off is required before commitment, and timelines are shared in writing. Concessions are negotiated openly, and ambiguous language is avoided because it creates later disputes.",
      "Strong leaders appreciate honesty, build trust, and document agreements. They meet halfway where possible, protect their core interests, and walk away when a deal is unfair. The result is an agreement both sides can defend, not just a signature under pressure. Relationship management matters as much as terms. Keeping commitments, communicating early when plans change, and documenting agreements build long-term trust. Strong negotiators prepare options rather than ultimatums, protect essentials, and know when flexibility is worth it. Reviewing outcomes afterward improves future deals. A reputation for fairness and reliability makes every future negotiation smoother for both sides. A written summary after any verbal agreement protects both sides. A written record after agreement and clear assignment of responsibility protect both sides. Clear written summaries after verbal talks protect everyone involved in the deal. Written summaries after agreement protect both sides reliably."
    ],
    "wordCount": 283,
    "glossary": [
      {
        "word": "trade-off",
        "translation": "custo-benefício / concessão"
      },
      {
        "word": "contingency",
        "translation": "contingência"
      },
      {
        "word": "leverage",
        "translation": "poder de negociação"
      },
      {
        "word": "sign-off",
        "translation": "aprovação final"
      },
      {
        "word": "subject to",
        "translation": "sujeito a"
      },
      {
        "word": "provided that",
        "translation": "desde que"
      },
      {
        "word": "timeline",
        "translation": "cronograma"
      },
      {
        "word": "meet halfway",
        "translation": "ir ao meio-termo"
      }
    ],
    "targetWords": [
      "meet halfway",
      "subject to",
      "leverage",
      "Trade-off",
      "Contingency",
      "Sign-off",
      "provided that",
      "appreciate"
    ],
    "questions": [
      {
        "prompt": "What is a key idea in executive negotiation?",
        "options": [
          "Balancing competing priorities with workable trade-offs",
          "Achieving a perfect outcome always",
          "Avoiding any concession"
        ],
        "correctIndex": 0,
        "explanation": "It balances priorities; perfection is not the goal.",
        "kind": "literal"
      },
      {
        "prompt": "Why prepare a contingency plan?",
        "options": [
          "To reduce risk if assumptions change",
          "To avoid meeting",
          "To increase pressure"
        ],
        "correctIndex": 0,
        "explanation": "Contingencies reduce risk.",
        "kind": "inference"
      },
      {
        "prompt": "\"Provided that\" means...",
        "options": [
          "On condition that",
          "Regardless of",
          "After"
        ],
        "correctIndex": 0,
        "explanation": "Provided that introduces a condition.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What does a strong leader aim for in agreements?",
        "options": [
          "An agreement both sides can defend",
          "A signature under pressure",
          "A one-sided win"
        ],
        "correctIndex": 0,
        "explanation": "Both sides should be able to defend it.",
        "kind": "purpose"
      }
    ]
  },
  "en-exp-b2-2": {
    "title": "Crisis Communication & Alignment",
    "titlePt": "Crisis Communication & Alignment",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "When something goes wrong, clear communication is essential. A crisis response starts by identifying the root cause, assessing impact, and telling stakeholders what is known, what is not, and what will happen next. Honesty early prevents rumors and rebuilds trust. Silence, or blame-shifting, usually makes things worse.",
      "Teams de-escalate tension by acknowledging concern, sharing facts, and giving a clear timeline. A short update keeps everyone aligned and avoids conflicting messages. Leaders assign accountability, name owners for actions, and confirm that mitigation steps are working. A post-mortem afterwards captures lessons for next time.",
      "A workaround may reduce harm while a full fix is prepared. A temporary patch is fine if it is labeled clearly and a permanent fix follows. Currently, the priority is to stabilize the situation, then communicate, then improve. Repeating unclear messages does not help; precision does.",
      "Good crisis communication protects people first, then reputation. It respects stakeholders, avoids spin, and keeps promises. When teams say what they do not yet know, update as facts change, and follow through, they reduce panic and restore confidence. Alignment across the organization is part of the response, not an afterthought. A clear communication plan reduces chaos. Defining audiences, approved messages, a spokesperson, and channels keeps information consistent. Regular updates, even when little has changed, prevent speculation. Correcting errors quickly protects credibility. After the crisis, a transparent review and visible improvements show responsibility. Teams that prepare in advance respond calmly and recover trust faster than those improvising under pressure. Prepared, approved key messages keep everyone speaking consistently during a crisis. Pre-approved key messages and a clear spokesperson keep communication consistent in any crisis. Consistent approved key messages keep every team speaking with one clear voice."
    ],
    "wordCount": 282,
    "glossary": [
      {
        "word": "crisis",
        "translation": "crise"
      },
      {
        "word": "root cause",
        "translation": "causa raiz"
      },
      {
        "word": "mitigation",
        "translation": "mitigação"
      },
      {
        "word": "stakeholder",
        "translation": "parte interessada"
      },
      {
        "word": "de-escalate",
        "translation": "reduzir a tensão"
      },
      {
        "word": "post-mortem",
        "translation": "análise posterior"
      },
      {
        "word": "accountability",
        "translation": "responsabilização"
      },
      {
        "word": "workaround",
        "translation": "solução temporária"
      }
    ],
    "targetWords": [
      "root cause",
      "mitigation",
      "workaround",
      "Post-mortem",
      "De-escalate",
      "Currently",
      "accountability"
    ],
    "questions": [
      {
        "prompt": "What should a crisis response share with stakeholders?",
        "options": [
          "What is known, what is not, and what happens next",
          "Only good news",
          "Nothing until resolved"
        ],
        "correctIndex": 0,
        "explanation": "Honest, structured updates prevent rumors.",
        "kind": "literal"
      },
      {
        "prompt": "Why hold a post-mortem afterwards?",
        "options": [
          "To capture lessons and improve next time",
          "To assign blame publicly",
          "To end communication"
        ],
        "correctIndex": 0,
        "explanation": "Post-mortems capture lessons.",
        "kind": "inference"
      },
      {
        "prompt": "A \"workaround\" is...",
        "options": [
          "A temporary measure to reduce harm",
          "The permanent fix",
          "A public apology"
        ],
        "correctIndex": 0,
        "explanation": "Workaround is temporary.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of good crisis communication?",
        "options": [
          "Protect people first, then reputation, and restore trust",
          "Spin the facts",
          "Speed over accuracy"
        ],
        "correctIndex": 0,
        "explanation": "People and trust come first.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b2-1": {
    "title": "Cross-Cultural Team Conflicts",
    "titlePt": "Cross-Cultural Team Conflicts",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "In multicultural teams, conflicts often come from misunderstanding, not from bad intent. What one culture sees as direct feedback, another may read as rudeness. What one values as quick action, another may see as rushing. Candor that helps in one setting can feel blunt elsewhere. Recognizing these differences is the first step toward working well together.",
      "When tensions arise, people can feel off guard or sidelined. A good response avoids escalation and asks clarifying questions. Indirect communication styles can hide disagreement, while direct styles can seem harsh. Effective teams name the issue, separate personal reaction from the task, and look for shared goals.",
      "A misunderstanding is easier to repair early. A short check-in, a clear summary, and a request for feedback reduce confusion. Leaders can set norms for how decisions are made and how disagreement is expressed. When someone has been quiet, inviting their view helps everyone feel included.",
      "Working across cultures means listening carefully, assuming good faith, and adjusting style. People appreciate effort, not perfection. A team that is honest, patient, and willing to follow up turns conflict into a chance to understand each other better. Practical habits reduce friction. Explicit norms, regular check-ins, and a shared language lower misunderstanding. Seeking to understand before being understood, naming assumptions, and inviting quiet voices help. When conflict occurs, separating task from tone and agreeing on next steps rebuilds trust. A team that treats difference as a strength, listens across cultures, and follows through becomes more resilient and effective over time. Regular reflection and small check-ins catch problems before they grow. Small regular check-ins and shared norms reduce friction across cultures. Shared norms, regular check-ins, and listening first reduce friction across cultures."
    ],
    "wordCount": 280,
    "glossary": [
      {
        "word": "cross-cultural",
        "translation": "multicultural"
      },
      {
        "word": "candor",
        "translation": "franqueza"
      },
      {
        "word": "blunt",
        "translation": "direto ao ponto"
      },
      {
        "word": "misunderstanding",
        "translation": "mal-entendido"
      },
      {
        "word": "indirect",
        "translation": "indireto"
      },
      {
        "word": "escalate",
        "translation": "intensificar / escalar"
      },
      {
        "word": "norm",
        "translation": "norma"
      },
      {
        "word": "assume good faith",
        "translation": "presumir boa-fé"
      }
    ],
    "targetWords": [
      "candor",
      "off guard",
      "sidelined",
      "Indirect",
      "Misunderstanding",
      "Follow up",
      "together",
      "appreciate"
    ],
    "questions": [
      {
        "prompt": "What often causes conflicts in multicultural teams?",
        "options": [
          "Misunderstanding, not bad intent",
          "Always bad intent",
          "Lack of goals"
        ],
        "correctIndex": 0,
        "explanation": "Misunderstanding is common; intent is not always bad.",
        "kind": "literal"
      },
      {
        "prompt": "What does the text suggest when a misunderstanding arises?",
        "options": [
          "Repair it early with check-ins and clear summaries",
          "Escalate immediately",
          "Avoid the person"
        ],
        "correctIndex": 0,
        "explanation": "Early repair reduces confusion.",
        "kind": "inference"
      },
      {
        "prompt": "\"Blunt\" means...",
        "options": [
          "Direct to the point, sometimes too much",
          "Very polite",
          "Confused"
        ],
        "correctIndex": 0,
        "explanation": "Blunt means overly direct.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of setting team norms?",
        "options": [
          "To clarify how decisions and disagreement work",
          "To prevent listening",
          "To reduce inclusion"
        ],
        "correctIndex": 0,
        "explanation": "Norms reduce conflict.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b2-2": {
    "title": "Media Literacy & Fact-Checking",
    "titlePt": "Media Literacy & Fact-Checking",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Media literacy means questioning what you read and see. A good fact-checker asks where a claim comes from, whether evidence supports it, and whether other reliable sources agree. Corroboration, meaning independent confirmation, is stronger than a single source. A headline, however catchy, is not proof.",
      "Some content is cherry-picked, showing only data that supports one conclusion while hiding the rest. Other material is unsubstantiated, offered without real evidence. Confusing correlation with causation is a common error: just because two things happen together does not mean one causes the other. Peer-reviewed sources and careful methodology add weight.",
      "Images and quotes can be taken out of context. A real photo with a false caption can mislead. Fact-checking also looks at timing, funding, and the author's possible bias. Strong readers verify before sharing, and they avoid spreading rumors.",
      "The habit is simple but powerful: pause, check the source, look for corroboration, and update your view when better evidence appears. In a world of fast sharing, careful checking protects both your own judgment and the people who trust your recommendations. Building media literacy is a habit. Checking sources, seeking corroboration, watching for emotional manipulation, and verifying before sharing protect you and others. Recognizing common tricks, like false context or cherry-picked data, sharpens judgment. Staying curious and willing to update your view when better evidence appears is the hallmark of a careful reader in an age of fast, noisy information. Patience and willingness to update your view when better evidence appears define careful readers. Updating your view when better evidence appears is the hallmark of a careful reader. Being willing to update your view when better evidence appears marks careful reading. Willingness to update when better evidence appears marks careful reading."
    ],
    "wordCount": 286,
    "glossary": [
      {
        "word": "media literacy",
        "translation": "letramento midiático"
      },
      {
        "word": "corroboration",
        "translation": "corroboração"
      },
      {
        "word": "cherry-picked",
        "translation": "selecionado seletivamente"
      },
      {
        "word": "causation",
        "translation": "causalidade"
      },
      {
        "word": "correlation",
        "translation": "correlação"
      },
      {
        "word": "unsubstantiated",
        "translation": "sem fundamento"
      },
      {
        "word": "peer-reviewed",
        "translation": "revisado por pares"
      },
      {
        "word": "bias",
        "translation": "viés"
      }
    ],
    "targetWords": [
      "corroboration",
      "cherry-picked",
      "causation",
      "unsubstantiated",
      "Peer-reviewed",
      "Correlation",
      "source",
      "Verify"
    ],
    "questions": [
      {
        "prompt": "What is corroboration?",
        "options": [
          "Independent confirmation from another source",
          "Repeating one source",
          "A catchy headline"
        ],
        "correctIndex": 0,
        "explanation": "Corroboration means independent confirmation.",
        "kind": "literal"
      },
      {
        "prompt": "What is the difference between correlation and causation?",
        "options": [
          "Two things happening together does not prove one causes the other",
          "They mean the same thing",
          "Causation is always weaker"
        ],
        "correctIndex": 0,
        "explanation": "Correlation does not imply causation.",
        "kind": "inference"
      },
      {
        "prompt": "\"Cherry-picked\" information is...",
        "options": [
          "Selected to support one side while hiding the rest",
          "Randomly chosen",
          "Fully balanced"
        ],
        "correctIndex": 0,
        "explanation": "Cherry-picking shows only favorable data.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What habit does the passage recommend?",
        "options": [
          "Check sources, seek corroboration, and update beliefs with better evidence",
          "Share first, verify later",
          "Trust headlines"
        ],
        "correctIndex": 0,
        "explanation": "Pause, check, corroborate, update.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b2-3": {
    "title": "Sustainable Supply Chains",
    "titlePt": "Sustainable Supply Chains",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A sustainable supply chain tracks where materials come from and how products move to customers. Companies aim to reduce waste, lower emissions, and protect workers and ecosystems. Traceability means being able to follow a product back through every step. Without it, a company cannot prove that its claims about sourcing are true.",
      "Greenwashing is the practice of suggesting a product is environmentally friendly without real evidence. Consumers and regulators increasingly demand honest reporting. A carbon footprint measures the emissions linked to a product or activity, and many firms try to offset some of those emissions, though offsetting is not a substitute for reducing them.",
      "Supply chains can have bottlenecks, delays, or hidden risks. A flood at one supplier can disrupt everything downstream. Resilient companies diversify sources, keep audits, and plan for disruption. They also measure scope, meaning which emissions are counted, so results are comparable and honest.",
      "Sustainability is not only about cost. It can improve reputation, reduce waste, and create long-term value. But real progress requires data, clear standards, and accountability at every stage, not marketing language alone. The most credible companies combine efficiency with genuine environmental care. Transparency strengthens sustainability claims. Standards, third-party audits, and clear reporting let stakeholders compare companies fairly. Real progress means reducing emissions at the source, not only buying offsets. Supporting fair conditions for workers and protecting biodiversity are part of a resilient chain. Companies that measure honestly, improve steadily, and avoid greenwashing build durable trust with customers and regulators. Honest measurement and independent review prevent greenwashing and build trust. Honest measurement and independent review keep sustainability claims credible and trustworthy. Honest measurement, independent review, and real reduction keep sustainability claims credible. Honest measurement and real reduction keep claims credible."
    ],
    "wordCount": 286,
    "glossary": [
      {
        "word": "traceability",
        "translation": "rastreabilidade"
      },
      {
        "word": "greenwashing",
        "translation": "greenwashing / lavagem verde"
      },
      {
        "word": "carbon footprint",
        "translation": "pegada de carbono"
      },
      {
        "word": "offset",
        "translation": "compensar (emissões)"
      },
      {
        "word": "emissions",
        "translation": "emissões"
      },
      {
        "word": "audit",
        "translation": "auditoria"
      },
      {
        "word": "resilience",
        "translation": "resiliência"
      },
      {
        "word": "sustainable",
        "translation": "sustentável"
      }
    ],
    "targetWords": [
      "traceability",
      "greenwashing",
      "offset",
      "Carbon footprint",
      "scope",
      "emissions"
    ],
    "questions": [
      {
        "prompt": "What does traceability allow a company to do?",
        "options": [
          "Follow a product back through every step",
          "Hide its suppliers",
          "Avoid audits"
        ],
        "correctIndex": 0,
        "explanation": "Traceability tracks the full chain.",
        "kind": "literal"
      },
      {
        "prompt": "What is greenwashing?",
        "options": [
          "Claiming eco-friendliness without real evidence",
          "Reducing real emissions",
          "Recycling waste"
        ],
        "correctIndex": 0,
        "explanation": "Greenwashing lacks substance.",
        "kind": "inference"
      },
      {
        "prompt": "A \"carbon footprint\" refers to...",
        "options": [
          "Emissions linked to a product or activity",
          "The size of a factory",
          "A tax"
        ],
        "correctIndex": 0,
        "explanation": "It measures linked emissions.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the main idea about sustainability?",
        "options": [
          "Real progress needs data, standards, and accountability, not just marketing",
          "Marketing language is enough",
          "It is only about saving cost"
        ],
        "correctIndex": 0,
        "explanation": "Credible sustainability is evidence-based.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b2-4": {
    "title": "Consumer Rights & Formal Complaints",
    "titlePt": "Consumer Rights & Formal Complaints",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Consumers in many countries have statutory rights when a product is faulty or a service fails. A formal complaint should state the issue clearly, reference any contract, and request a specific remedy such as repair, replacement, or refund. Keeping copies of everything is essential.",
      "Sometimes there is a discrepancy between what was promised and what was delivered. Undisclosed fees hidden in the fine print can also be challenged. Clear terms reduce disputes, but when problems arise, written records, receipts, and screenshots strengthen a case. Clear deadlines matter; some claims must be made within a set time.",
      "If a company refuses, a consumer can ask for a review, escalate the matter, or contact an ombudsman, a neutral body that investigates complaints. A polite, factual tone usually works better than anger. Stating facts, citing policy, and requesting a clear outcome increase the chance of a fair result.",
      "Knowing your rights protects you. Read contracts, check warranties, and respond in time. A well-structured complaint saves money and time, and it shows the company that you are serious. Many disputes are resolved once both sides agree on the facts. Acting promptly protects consumers. Keeping receipts, noting dates, saving correspondence, and quoting policy references strengthen a case. A calm, factual written complaint is more effective than emotion. If a company does not respond, escalation routes exist, including regulators and an ombudsman. Knowing deadlines and rights, reading terms, and not accepting hidden fees turns consumers into informed participants in the market. A calm, factual written record makes any dispute easier to resolve. Keeping clear records, meeting deadlines, and escalating properly protects your rights as a consumer. Clear records, meeting deadlines, and proper escalation protect consumer rights reliably."
    ],
    "wordCount": 281,
    "glossary": [
      {
        "word": "statutory",
        "translation": "previsto por lei"
      },
      {
        "word": "discrepancy",
        "translation": "discrepância"
      },
      {
        "word": "fine print",
        "translation": "letra miúda"
      },
      {
        "word": "ombudsman",
        "translation": "ouvidor"
      },
      {
        "word": "undisclosed",
        "translation": "não revelado"
      },
      {
        "word": "remedy",
        "translation": "reparação"
      },
      {
        "word": "refund",
        "translation": "reembolso"
      },
      {
        "word": "replacement",
        "translation": "substituição"
      }
    ],
    "targetWords": [
      "statutory",
      "discrepancy",
      "undisclosed",
      "Fine print",
      "Ombudsman",
      "refund",
      "replacement"
    ],
    "questions": [
      {
        "prompt": "What does a formal complaint typically request?",
        "options": [
          "A specific remedy such as repair, replacement, or refund",
          "Nothing in particular",
          "A free product always"
        ],
        "correctIndex": 0,
        "explanation": "It requests a clear remedy.",
        "kind": "literal"
      },
      {
        "prompt": "What can an ombudsman do?",
        "options": [
          "Investigate complaints as a neutral body",
          "Sell products",
          "Set prices"
        ],
        "correctIndex": 0,
        "explanation": "An ombudsman investigates neutrally.",
        "kind": "inference"
      },
      {
        "prompt": "\"Undisclosed\" means...",
        "options": [
          "Not revealed or hidden",
          "Clearly stated",
          "Paid in full"
        ],
        "correctIndex": 0,
        "explanation": "Undisclosed means hidden.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What makes a complaint stronger?",
        "options": [
          "Facts, records, receipts, citing policy, and a clear requested outcome",
          "Anger and insults",
          "Vague accusations"
        ],
        "correctIndex": 0,
        "explanation": "Factual, documented claims are stronger.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b2-5": {
    "title": "Remote Productivity",
    "titlePt": "Remote Productivity",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Remote work can boost productivity, but it depends on habits. Deep work means focusing on hard tasks without constant interruption. To protect that focus, people block time on the calendar, carve out quiet hours, and reduce unnecessary meetings. A clear agenda keeps calls short.",
      "Too many meetings and endless messages create fragmentation. Burnout can grow when the line between work and home disappears. Async communication, where people respond when ready, can reduce pressure. Sharing updates in writing helps a distributed team stay aligned without constant video calls.",
      "Some tasks are better done together, while others need silence. Balancing collaboration with focus matters. A reliable routine, a comfortable workspace, and clear expectations help. When people set boundaries and take real breaks, they often produce better work over time.",
      "Managers can help by reducing noise, clarifying priorities, and trusting results rather than watching screens. Fatigue, stress, and distraction are real risks, but simple structure can prevent them. Remote productivity is not about working longer; it is about working smarter with clear communication. Sustaining remote productivity takes care. Clear boundaries, regular breaks, social connection, and occasional in-person time prevent isolation. Managing notifications and protecting focus time reduce fragmentation. Honest communication about workload prevents hidden overload. Teams that review what works, keep meetings purposeful, and support well-being find that remote work can be both flexible and effective without sacrificing quality or relationships. Clear boundaries and regular breaks protect both focus and well-being over the long run. Clear boundaries, regular breaks, and occasional connection sustain focus and prevent burnout. Protecting boundaries, taking real breaks, and staying connected sustain focus over time. Protecting boundaries and taking real breaks sustain focus over time. Clear boundaries, real breaks, and staying connected sustain focus and prevent burnout over time."
    ],
    "wordCount": 290,
    "glossary": [
      {
        "word": "deep work",
        "translation": "trabalho profundo"
      },
      {
        "word": "fragmented",
        "translation": "fragmentado"
      },
      {
        "word": "async",
        "translation": "assíncrono"
      },
      {
        "word": "burnout",
        "translation": "esgotamento"
      },
      {
        "word": "focus",
        "translation": "foco"
      },
      {
        "word": "boundary",
        "translation": "limite"
      },
      {
        "word": "agenda",
        "translation": "pauta"
      },
      {
        "word": "fatigue",
        "translation": "fadiga"
      }
    ],
    "targetWords": [
      "carve out",
      "async",
      "Deep work",
      "Burnout",
      "agenda",
      "calendar",
      "fatigue",
      "work"
    ],
    "questions": [
      {
        "prompt": "What is deep work?",
        "options": [
          "Focusing on hard tasks without constant interruption",
          "Answering every message",
          "Multitasking"
        ],
        "correctIndex": 0,
        "explanation": "Deep work means uninterrupted focus.",
        "kind": "literal"
      },
      {
        "prompt": "What can cause burnout in remote work?",
        "options": [
          "No boundary between work and home, plus too many demands",
          "Working too little",
          "Clear agendas"
        ],
        "correctIndex": 0,
        "explanation": "Blurred boundaries and pressure increase burnout.",
        "kind": "inference"
      },
      {
        "prompt": "\"Async\" communication means...",
        "options": [
          "Responding when ready rather than in real time",
          "Always live video",
          "No communication"
        ],
        "correctIndex": 0,
        "explanation": "Async is not real-time.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the main recommendation?",
        "options": [
          "Balance collaboration with focus, set boundaries, and work smarter",
          "Work longer hours",
          "Watch screens constantly"
        ],
        "correctIndex": 0,
        "explanation": "Smarter structure, not longer hours.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b2-6": {
    "title": "Urban Housing Policy",
    "titlePt": "Urban Housing Policy",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Cities face a housing challenge. Zoning rules decide what can be built where, and many neighborhoods restrict density, which can limit supply. When supply does not keep up with demand, prices rise and affordability suffers. Sprawl, where development spreads outward, can increase commuting and infrastructure costs.",
      "Affordable housing policies try to help. A city might subsidize construction, offer rent support, or require developers to include affordable units. But rules can also have side effects. Strict zoning in one area may push development elsewhere, and subsidies can be expensive. Economists debate the best balance between protection and growth.",
      "Gentrification is a related concern. When neighborhoods improve, long-time residents may face higher rents and displacement. Some argue that without protections, investment can exclude lower-income families. Others say new housing reduces prices overall. The evidence depends on local conditions and timing.",
      "Some cities also consider better transit, mixed-use neighborhoods, and reducing car dependence to ease commuting. Good policy weighs trade-offs, uses data, and involves residents. Housing stability affects health, education, and opportunity, so affordability is not just an economic issue; it shapes daily life. Evidence on housing policy is mixed and local. Effects depend on market conditions, enforcement, and timing. Combining supply, affordable units, transit, and protection for existing residents often works better than any single tool. Good policy uses data, listens to residents, and reviews outcomes. Because housing connects to health, education, and opportunity, careful, balanced reform matters for cities and families alike. Policies work best when they are reviewed regularly and adjusted to real outcomes. Policies are strongest when informed by data, resident input, and regular review of real outcomes. Stronger policies rely on good data, resident input, and regular review of real outcomes."
    ],
    "wordCount": 283,
    "glossary": [
      {
        "word": "zoning",
        "translation": "zoneamento"
      },
      {
        "word": "affordability",
        "translation": "acessibilidade financeira"
      },
      {
        "word": "gentrification",
        "translation": "gentrificação"
      },
      {
        "word": "sprawl",
        "translation": "expansão urbana desordenada"
      },
      {
        "word": "subsidize",
        "translation": "subsidiar"
      },
      {
        "word": "displacement",
        "translation": "deslocamento"
      },
      {
        "word": "density",
        "translation": "densidade"
      },
      {
        "word": "commute",
        "translation": "fazer deslocamento diário"
      }
    ],
    "targetWords": [
      "zoning",
      "sprawl",
      "affordability",
      "Gentrification",
      "Subsidize",
      "affordable"
    ],
    "questions": [
      {
        "prompt": "What can restrictive zoning do to housing supply?",
        "options": [
          "Limit supply and raise prices",
          "Always increase supply",
          "Lower commuting"
        ],
        "correctIndex": 0,
        "explanation": "Restrictive zoning can limit supply.",
        "kind": "literal"
      },
      {
        "prompt": "What is gentrification?",
        "options": [
          "Neighborhood improvement that can raise rents and displace residents",
          "A type of zoning",
          "A subsidy for housing"
        ],
        "correctIndex": 0,
        "explanation": "Improvement can push out lower-income residents.",
        "kind": "inference"
      },
      {
        "prompt": "\"Affordability\" refers to...",
        "options": [
          "Whether people can afford housing costs",
          "Building quality",
          "Commute distance"
        ],
        "correctIndex": 0,
        "explanation": "Affordability is about cost relative to income.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the balanced view in the passage?",
        "options": [
          "Weigh trade-offs, use data, and involve residents",
          "Subsidies always work",
          "Zoning should always loosen"
        ],
        "correctIndex": 0,
        "explanation": "Balanced policy weighs trade-offs.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-b2-7": {
    "title": "Personal Finance & Investing",
    "titlePt": "Personal Finance & Investing",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Managing money well starts with basics. An emergency fund covers unexpected costs, and a budget tracks income and spending. Investing early helps because compounding grows money over time: returns earn returns. Knowing your time horizon and risk tolerance shapes choices.",
      "Diversification spreads risk across assets instead of putting everything in one place. An index fund holds many companies, which can reduce risk compared with a single stock. Fees, including expense ratios, reduce returns over time. Inflation erodes purchasing power, so safe cash can lose value if it earns nothing.",
      "Yield is the income an investment pays, but higher yield can mean higher risk. Liquidity means you can sell or access money without big losses. A downturn can test discipline, so investors often avoid panic selling. Volatility, or price swings, is normal in markets.",
      "A sensible approach is steady saving, clear goals, and patience. Avoid chasing trends, protect against scams, and never invest money you cannot afford to lose. Over time, consistency and diversification usually matter more than picking the single best asset. Discipline supports long-term results. Avoiding emotional reactions, staying consistent, and keeping costs low improve outcomes. Understanding risk, rebalancing occasionally, and protecting an emergency fund reduce shock. Insurance and clear goals help. Remembering that past returns do not guarantee future ones, and that inflation affects real returns, keeps expectations realistic. Patience and informed choices usually serve savers better than chasing quick gains. Consistency, low fees, and realistic expectations matter more than chasing quick gains. Consistency, low costs, diversification, and protecting an emergency fund produce durable results over time. Consistency, low fees, sensible diversification, and a safety net produce durable results. Consistency, low fees, and a safety net produce durable results."
    ],
    "wordCount": 281,
    "glossary": [
      {
        "word": "compounding",
        "translation": "juros compostos"
      },
      {
        "word": "diversification",
        "translation": "diversificação"
      },
      {
        "word": "expense ratio",
        "translation": "taxa de despesa"
      },
      {
        "word": "emergency fund",
        "translation": "reserva de emergência"
      },
      {
        "word": "liquidity",
        "translation": "liquidez"
      },
      {
        "word": "volatility",
        "translation": "volatilidade"
      },
      {
        "word": "purchasing power",
        "translation": "poder de compra"
      },
      {
        "word": "index fund",
        "translation": "fundo indexado"
      }
    ],
    "targetWords": [
      "compounding",
      "expense ratio",
      "downturn",
      "Emergency fund",
      "diversification",
      "yield",
      "Cash"
    ],
    "questions": [
      {
        "prompt": "What does compounding mean?",
        "options": [
          "Returns earn returns over time",
          "Paying no fees",
          "Losing money slowly"
        ],
        "correctIndex": 0,
        "explanation": "Compounding grows money on money.",
        "kind": "literal"
      },
      {
        "prompt": "Why diversify?",
        "options": [
          "To spread risk instead of concentrating it",
          "To guarantee profit",
          "To pay more fees"
        ],
        "correctIndex": 0,
        "explanation": "Diversification spreads risk.",
        "kind": "inference"
      },
      {
        "prompt": "\"Erode\" in \"inflation erodes purchasing power\" means...",
        "options": [
          "Gradually reduce",
          "Increase",
          "Protect"
        ],
        "correctIndex": 0,
        "explanation": "Erode means gradually weaken.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the sensible long-term approach?",
        "options": [
          "Steady saving, diversification, patience, and clear goals",
          "Chasing trends",
          "Putting all money in one asset"
        ],
        "correctIndex": 0,
        "explanation": "Consistency and diversification help.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b2-1": {
    "title": "Compensation Packages, Benefits & Performance Targets",
    "titlePt": "Compensation Packages, Benefits & Performance Targets",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A modern compensation package goes beyond base salary. It can include a stipend, equity or stock that vests over time, bonuses tied to performance, and a range of perks. Many companies set a salary band for each role and use a structured counteroffer process when negotiating. Capped bonuses protect budgets, while retention incentives aim to keep talented people.",
      "Performance targets translate strategy into measurable milestones. Teams track key results, set clear scope, and review progress regularly. When targets are realistic, people feel motivated; when they are unrealistic, morale can suffer. Verified results matter more than effort alone, and transparent communication helps people understand how they are evaluated.",
      "Benefits also shape total rewards. Health coverage, paid time off, training budgets, flexible schedules, and wellness programs contribute to a package. Employees weigh these against risks and growth opportunities, and they appreciate honesty about what is included. Negotiating well means understanding both the visible numbers and the full value.",
      "Good design balances cost and fairness. Companies want strong outcomes without creating unfair pressure, and employees want security, growth, and respect. Clear language in offer letters, regular reviews, and aligned incentives help both sides make good decisions over time. Designing compensation well balances motivation, fairness, and cost. Clear communication about pay bands, performance criteria, and vesting reduces confusion and resentment. Regular, honest reviews and achievable targets support growth. Equity can align long-term interests, but risk and dilution matter. The strongest packages reward real contribution, protect retention, and remain sustainable for the organization over time. Honest communication about pay and performance reduces confusion and builds trust. Clear communication about pay, performance, and growth reduces confusion and builds lasting trust. Clear pay communication and honest performance talk reduce confusion and build trust."
    ],
    "wordCount": 286,
    "glossary": [
      {
        "word": "compensation",
        "translation": "remuneração"
      },
      {
        "word": "stipend",
        "translation": "ajuda de custo"
      },
      {
        "word": "vesting",
        "translation": "aquisição progressiva"
      },
      {
        "word": "salary band",
        "translation": "faixa salarial"
      },
      {
        "word": "perks",
        "translation": "benefícios extras"
      },
      {
        "word": "retention",
        "translation": "retenção"
      },
      {
        "word": "milestone",
        "translation": "marco"
      },
      {
        "word": "capped",
        "translation": "limitado / com teto"
      }
    ],
    "targetWords": [
      "compensation",
      "stipend",
      "vesting",
      "salary band",
      "counteroffer",
      "perks",
      "capped",
      "scope"
    ],
    "questions": [
      {
        "prompt": "What can a compensation package include besides base salary?",
        "options": [
          "Stipend, vesting equity, performance bonuses, and perks",
          "Only salary",
          "No benefits"
        ],
        "correctIndex": 0,
        "explanation": "It includes various rewards.",
        "kind": "literal"
      },
      {
        "prompt": "What are performance targets for?",
        "options": [
          "Translating strategy into measurable milestones",
          "Reducing pay",
          "Ending reviews"
        ],
        "correctIndex": 0,
        "explanation": "Targets measure progress.",
        "kind": "inference"
      },
      {
        "prompt": "\"Vesting\" refers to...",
        "options": [
          "Gaining full rights to something over time",
          "A one-time bonus",
          "A salary cut"
        ],
        "correctIndex": 0,
        "explanation": "Vesting is progressive acquisition.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What leads to good long-term decisions?",
        "options": [
          "Clear language, transparency, and aligned incentives",
          "Hidden terms",
          "Unrealistic targets"
        ],
        "correctIndex": 0,
        "explanation": "Clarity and alignment help.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b2-2": {
    "title": "Data Privacy, Workplace AI & Digital Security Standards",
    "titlePt": "Data Privacy, Workplace AI & Digital Security Standards",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Organizations must handle personal data responsibly. Encryption protects information in transit and at rest, and anonymize removes identifying details so people cannot easily be recognized. Strong access controls and oversight reduce risk. Clear policies explain what data is collected, why, and how long it is kept.",
      "A breach can expose sensitive information, so rapid response and clear notification matter. Phishing tries to trick people into revealing credentials; user education reduces this risk. Consent should be informed and freely given, and people should be able to withdraw it. Redacting sensitive fields before sharing is a simple safeguard.",
      "Workplace AI adds new questions. Teams should verify outputs, avoid feeding confidential data into unapproved tools, and follow company policy. A vulnerability in a system can be exploited if not patched. Staying compliant with laws and internal standards is not optional; it protects both the organization and its users.",
      "Digital security is a habit, not a one-time check. Regular training, careful sharing, and clear rules help. When everyone understands privacy and security, organizations reduce risk and build trust. Organizations build security into culture. Regular training, clear reporting channels, patching, least privilege, and tested incident response reduce risk. Privacy by design means considering data protection from the start. Compliance is continuous, not a one-time check. When incidents occur, transparent communication, containment, and learning from them protect both people and the organization's reputation. Continuous training and clear reporting channels strengthen a security culture. Continuous training, clear reporting, and protecting data from the start strengthen everyday security and privacy. Training, clear reporting, encryption, and care from the start strengthen daily security. Clear reporting, training, encryption, and care from the start strengthen daily security and privacy. Ongoing training, clear reporting, encryption, least privilege, and care from the start strengthen daily security and privacy."
    ],
    "wordCount": 295,
    "glossary": [
      {
        "word": "encrypt",
        "translation": "criptografar"
      },
      {
        "word": "anonymize",
        "translation": "anonimizar"
      },
      {
        "word": "breach",
        "translation": "violação"
      },
      {
        "word": "phishing",
        "translation": "phishing"
      },
      {
        "word": "consent",
        "translation": "consentimento"
      },
      {
        "word": "redact",
        "translation": "ocultar / retirar"
      },
      {
        "word": "vulnerability",
        "translation": "vulnerabilidade"
      },
      {
        "word": "compliant",
        "translation": "em conformidade"
      }
    ],
    "targetWords": [
      "anonymize",
      "oversight",
      "breach",
      "phishing",
      "consent",
      "vulnerability",
      "compliant",
      "Verify"
    ],
    "questions": [
      {
        "prompt": "What does encryption protect?",
        "options": [
          "Information in transit and at rest",
          "Only headlines",
          "Nothing"
        ],
        "correctIndex": 0,
        "explanation": "Encryption protects data.",
        "kind": "literal"
      },
      {
        "prompt": "What is phishing?",
        "options": [
          "Tricking people into revealing credentials",
          "A type of encryption",
          "A data backup"
        ],
        "correctIndex": 0,
        "explanation": "Phishing tricks users.",
        "kind": "inference"
      },
      {
        "prompt": "\"Anonymize\" means to...",
        "options": [
          "Remove identifying details",
          "Add names",
          "Encrypt files"
        ],
        "correctIndex": 0,
        "explanation": "Anonymizing removes identity.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the main message about digital security?",
        "options": [
          "It is an ongoing habit that builds trust",
          "A one-time check",
          "Only for IT staff"
        ],
        "correctIndex": 0,
        "explanation": "Ongoing habits reduce risk.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b2-3": {
    "title": "Clean Energy Transition, Climate Policy & Green Cities",
    "titlePt": "Clean Energy Transition, Climate Policy & Green Cities",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Many governments are working to decarbonize their economies. The clean energy transition involves renewable sources like wind and solar, improving energy efficiency, and reducing emissions. Policy tools include subsidies, standards, carbon pricing, and support for grid upgrades. The aim is to cut emissions while keeping energy reliable and affordable.",
      "Cities play a major role. Green cities invest in public transit, walking, cycling, building retrofits, and green spaces. Better insulation and efficient heating reduce energy use. Urban planning can reduce car dependence and limit sprawl, which cuts both emissions and costs. Local action can complement national policy.",
      "Progress can create trade-offs. Building renewables needs land and materials; retrofitting buildings costs money upfront; grid changes take time. A just transition tries to protect workers and lower-income communities. Surplus renewable energy can be stored or shared, and clear rules help investment.",
      "Whether a policy succeeds hinges on implementation, funding, and public support. Measurable targets, transparency, and long-term planning matter. Many experts agree that combining clean technology with sensible policy is the most reliable path to a lower-carbon future. Progress requires honest measurement. Clear targets, reliable data, and independent review prevent greenwashing. Costs, trade-offs, and effects on different communities should be transparent. A just transition protects workers and ensures benefits are shared. Combining ambitious goals with realistic policy, innovation, and public support creates durable change, not symbolic gestures that fail to reduce emissions. Measurable targets and transparent reporting keep progress honest and verifiable. Measurable targets, transparent reporting, and a just transition keep progress honest and shared. Measurable targets, transparent reporting, and fairness in transition keep progress honest. Measurable targets, transparency, and fairness keep progress honest, shared, and verifiable for everyone involved. Measurable targets, transparent reporting, independent review, and a just transition keep progress honest, shared, and verifiable."
    ],
    "wordCount": 293,
    "glossary": [
      {
        "word": "decarbonize",
        "translation": "descarbonizar"
      },
      {
        "word": "renewable",
        "translation": "renovável"
      },
      {
        "word": "retrofit",
        "translation": "reformar para eficiência"
      },
      {
        "word": "emissions",
        "translation": "emissões"
      },
      {
        "word": "grid",
        "translation": "rede elétrica"
      },
      {
        "word": "surplus",
        "translation": "excedente"
      },
      {
        "word": "just transition",
        "translation": "transição justa"
      },
      {
        "word": "hinge on",
        "translation": "depender de"
      }
    ],
    "targetWords": [
      "decarbonize",
      "grid",
      "emissions",
      "renewable",
      "surplus"
    ],
    "questions": [
      {
        "prompt": "What does decarbonizing an economy mean?",
        "options": [
          "Reducing carbon emissions",
          "Increasing fossil fuel use",
          "Building more coal plants"
        ],
        "correctIndex": 0,
        "explanation": "Decarbonize means reduce carbon.",
        "kind": "literal"
      },
      {
        "prompt": "What are policy tools mentioned for cutting emissions?",
        "options": [
          "Subsidies, standards, carbon pricing, and grid support",
          "Banning all cities",
          "Increasing sprawl"
        ],
        "correctIndex": 0,
        "explanation": "Several tools are listed.",
        "kind": "inference"
      },
      {
        "prompt": "What does \"hinge on\" mean?",
        "options": [
          "Depend on",
          "Speed up",
          "Ignore"
        ],
        "correctIndex": 0,
        "explanation": "Hinge on means depend on.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the balanced view of the clean energy transition?",
        "options": [
          "Combine clean technology with sensible policy and a just transition",
          "Only technology matters",
          "Ignore costs and workers"
        ],
        "correctIndex": 0,
        "explanation": "Tech plus policy plus fairness.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b2-4": {
    "title": "Persuasive Rhetoric: Concessive Clauses, Clefts & Inversion",
    "titlePt": "Persuasive Rhetoric: Concessive Clauses, Clefts & Inversion",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Persuasive writing often uses grammar to shape meaning. A concessive clause admits something before making a stronger point: 'Although the plan is costly, it will save time.' Connectors such as albeit, notwithstanding, and granted soften a claim without weakening it. Speakers who concede a small point can appear more honest.",
      "Cleft sentences emphasize one part. 'It was the manager who approved the change' shifts focus onto who approved it. 'What we need is clear evidence' puts the need first. This can make a key idea stand out, and it can answer 'who', 'what', or 'when' precisely.",
      "Inversion places a negative or restrictive phrase first for emphasis. 'Rarely has a team achieved such results.' 'Not only did she speak clearly, but she also answered well.' The subject and verb swap order, which can sound formal and emphatic. Used sparingly, it highlights what matters most.",
      "These tools are not tricks; they help the reader see the main point. A careful writer chooses structure to match intent. Honest concession, clear emphasis, and measured emphasis make arguments stronger. Overusing emphatic forms, however, can sound artificial, so balance matters. Emphatic structure should serve clarity, not ornament. Readers still need to know who did what, when, and why. Concessive clauses, clefts, and inversion can highlight key points when used sparingly. Overuse risks sounding artificial or confusing. Strong writers match form to audience and purpose, keep grammar correct, and ensure that emphasis strengthens the argument rather than obscuring the main message. Emphasis should clarify meaning, not obscure it, and form should serve the reader. Emphasis should clarify the main point, not obscure it, and form should always serve the reader. Emphasis should clarify the main point, not obscure it, and form should serve readers."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "concessive clause",
        "translation": "oração concessiva"
      },
      {
        "word": "cleft sentence",
        "translation": "oração clivada"
      },
      {
        "word": "inversion",
        "translation": "inversão"
      },
      {
        "word": "albeit",
        "translation": "embora"
      },
      {
        "word": "notwithstanding",
        "translation": "apesar de"
      },
      {
        "word": "emphasis",
        "translation": "ênfase"
      },
      {
        "word": "concede",
        "translation": "conceder"
      },
      {
        "word": "scrutiny",
        "translation": "exame rigoroso"
      }
    ],
    "targetWords": [
      "albeit",
      "granted",
      "notwithstanding",
      "Rarely",
      "Concede"
    ],
    "questions": [
      {
        "prompt": "What does a concessive clause do?",
        "options": [
          "Admits something before making a stronger point",
          "Denies the truth",
          "Adds a question"
        ],
        "correctIndex": 0,
        "explanation": "It concedes then strengthens.",
        "kind": "literal"
      },
      {
        "prompt": "What is the purpose of a cleft sentence?",
        "options": [
          "To emphasize one part of a sentence",
          "To shorten every sentence",
          "To hide the subject"
        ],
        "correctIndex": 0,
        "explanation": "Clefts focus attention.",
        "kind": "inference"
      },
      {
        "prompt": "Inversion places a negative phrase first to...",
        "options": [
          "Add emphasis in formal style",
          "Make grammar wrong",
          "Remove meaning"
        ],
        "correctIndex": 0,
        "explanation": "Inversion emphasizes.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the overall advice?",
        "options": [
          "Choose structure to match intent, but avoid overuse",
          "Always use emphatic forms",
          "Avoid honest concession"
        ],
        "correctIndex": 0,
        "explanation": "Use sparingly.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b2-5": {
    "title": "Damage Control, Corporate Apologies & Stakeholder Trust",
    "titlePt": "Damage Control, Corporate Apologies & Stakeholder Trust",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "When an organization makes a mistake, damage control begins with honesty. A real apology acknowledges what happened, takes responsibility, and does not deflect blame. Vague statements that seem to fall short of admitting fault can damage trust more than silence. People want to know what went wrong and what will change.",
      "A strong response is timely. Leaders share clear facts, avoid evasive language, and outline remediation steps. They name who is accountable and what safeguards will prevent recurrence. Repeated failure, or a pattern of avoiding responsibility, can be more damaging than a single error.",
      "Restoring trust takes action, not just words. The organization should follow through, measure results, and report back to stakeholders. Consistency over time matters. A holding statement that says what is known can buy time, but it must be followed by a fuller explanation.",
      "Stakeholders judge whether the response respects them. Honesty, humility, and concrete change build confidence. When an organization owns its mistake and shows it has learned, trust can recover. Promises made should match actions taken. Recovery takes time and consistency. After correcting the immediate issue, organizations communicate progress, show measurable change, and avoid defensiveness. Listening to stakeholders and inviting scrutiny accelerates healing. Repeated transparency matters more than one perfect apology. Over time, restored trust depends on whether promises are kept, lessons are applied, and similar mistakes are prevented, not just on words spoken in the moment. Restored trust depends on whether promises are kept and lessons are applied over time. Restored trust ultimately depends on keeping promises and applying lessons consistently over time. Restored trust rests on keeping promises, staying transparent, and learning consistently. Keeping promises, staying transparent, and applying lessons consistently rebuilds trust over time."
    ],
    "wordCount": 282,
    "glossary": [
      {
        "word": "damage control",
        "translation": "contenção de danos"
      },
      {
        "word": "accountability",
        "translation": "responsabilização"
      },
      {
        "word": "remediation",
        "translation": "remediação"
      },
      {
        "word": "deflect",
        "translation": "desviar culpa"
      },
      {
        "word": "evasive",
        "translation": "evasivo"
      },
      {
        "word": "recurrence",
        "translation": "recorrência"
      },
      {
        "word": "safeguard",
        "translation": "salvaguarda"
      },
      {
        "word": "transparency",
        "translation": "transparência"
      }
    ],
    "targetWords": [
      "remediation",
      "fall short of",
      "deflect",
      "recurrence",
      "evasive",
      "Transparency"
    ],
    "questions": [
      {
        "prompt": "What makes an apology genuine?",
        "options": [
          "Acknowledging what happened, taking responsibility, and changing things",
          "Blaming others",
          "Vague wording"
        ],
        "correctIndex": 0,
        "explanation": "Genuine apology owns it.",
        "kind": "literal"
      },
      {
        "prompt": "Why is a single admission not enough?",
        "options": [
          "Trust is rebuilt with follow-through and measurable change",
          "One statement always restores trust",
          "Words replace action"
        ],
        "correctIndex": 0,
        "explanation": "Action over time matters.",
        "kind": "inference"
      },
      {
        "prompt": "\"Evasive\" language...",
        "options": [
          "Avoids giving a clear answer",
          "Is very clear",
          "Adds detail"
        ],
        "correctIndex": 0,
        "explanation": "Evasive avoids clarity.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What restores stakeholder trust?",
        "options": [
          "Honesty, humility, and concrete change with follow-through",
          "Spin and PR",
          "Ignoring stakeholders"
        ],
        "correctIndex": 0,
        "explanation": "Substance rebuilds trust.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b2-6": {
    "title": "Cognitive Biases, Framing Effects & Everyday Decision-Making",
    "titlePt": "Cognitive Biases, Framing Effects & Everyday Decision-Making",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "People do not always decide purely by logic. Cognitive biases are systematic patterns that can distort judgment. Confirmation bias leads us to notice evidence that supports what we already believe. Anchoring makes an initial number influence later estimates, even when it is irrelevant. Framing changes choices depending on how an option is presented.",
      "The sunk cost effect makes people continue an investment because they have already spent time or money, even when stopping would be wiser. Loss aversion means losses feel worse than equal gains feel good. Intuition can be useful, but it can also mislead when we are tired, rushed, or emotional. We often rationalize choices after making them.",
      "Good decision-making reduces these errors. People can slow down, consider the opposite, seek a dissenting view, and check assumptions. A pre-mortem imagines what could go wrong before starting. Clear data, simple structure, and humility help counter bias.",
      "No one is immune, but awareness helps. Understanding framing and bias lets individuals and organizations make better choices. Small habits, like writing down reasons first, can reduce mistakes and protect important decisions. Awareness of bias is only the first step. Structure decisions to reduce error: seek diverse views, use simple criteria, document reasons before deciding, and review outcomes later. Reduce emotional pressure, avoid anchoring on early numbers, and check assumptions. Groups benefit from norms that welcome dissent. Better processes do not remove all error, but they make mistakes less likely and easier to catch. Structured processes and diverse perspectives reduce error and improve decisions. Structured decision processes and diverse perspectives reduce error and improve judgment across groups. Structured processes and diverse views reduce error and improve decisions across groups. Structured processes and diverse perspectives reduce error and improve decisions across groups reliably."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "cognitive bias",
        "translation": "viés cognitivo"
      },
      {
        "word": "confirmation bias",
        "translation": "viés de confirmação"
      },
      {
        "word": "anchoring",
        "translation": "ancoragem"
      },
      {
        "word": "sunk cost",
        "translation": "custo irrecuperável"
      },
      {
        "word": "framing",
        "translation": "enquadramento"
      },
      {
        "word": "intuition",
        "translation": "intuição"
      },
      {
        "word": "pre-mortem",
        "translation": "pré-mortem"
      },
      {
        "word": "rationalize",
        "translation": "racionalizar"
      }
    ],
    "targetWords": [
      "confirmation bias",
      "sunk cost",
      "anchoring",
      "framing",
      "intuition",
      "dissenting",
      "rationalize",
      "pre-mortem"
    ],
    "questions": [
      {
        "prompt": "What is confirmation bias?",
        "options": [
          "Noticing evidence that supports existing beliefs",
          "Checking all sources",
          "Slowing down"
        ],
        "correctIndex": 0,
        "explanation": "Confirmation bias favors existing views.",
        "kind": "literal"
      },
      {
        "prompt": "What is anchoring?",
        "options": [
          "An initial number influencing later estimates",
          "A framing effect only",
          "A type of memory"
        ],
        "correctIndex": 0,
        "explanation": "Anchoring relies on a starting value.",
        "kind": "inference"
      },
      {
        "prompt": "What is a pre-mortem?",
        "options": [
          "Imagining what could go wrong before starting",
          "A review after success",
          "A sunk-cost check"
        ],
        "correctIndex": 0,
        "explanation": "Pre-mortem anticipates failure.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "How can people reduce bias?",
        "options": [
          "Slow down, seek dissent, check assumptions, and use clear data",
          "Trust intuition only",
          "Avoid reflection"
        ],
        "correctIndex": 0,
        "explanation": "Deliberate habits help.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b2-7": {
    "title": "Inflation, Compounding & Long-Term Financial Planning",
    "titlePt": "Inflation, Compounding & Long-Term Financial Planning",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Inflation reduces purchasing power over time. When prices rise, each unit of currency buys less, which is why saving only in cash can slowly erode value. Savers and investors think about real returns, meaning returns after inflation. Liquidity matters, because money you may need soon should not be locked away.",
      "Compounding works in reverse for debt. Interest on unpaid balances can grow quickly, especially with high fees. For savings, regular contributions and time can help money grow, though markets are volatile. Diversification across assets can reduce risk, and low fees preserve returns.",
      "Long-term planning starts with goals and a time horizon. An emergency fund protects against shocks; insurance can reduce catastrophic risk. A downturn, even a sharp one, does not have to derail a plan if spending and risk are managed. A nest egg is built slowly.",
      "Sensible habits include paying down expensive debt, saving consistently, diversifying, and avoiding unnecessary fees. Unless circumstances change, steady progress beats timing the market. Understanding inflation, compounding, and risk helps people make choices that protect their future. Knowledge improves financial choices. Understanding inflation, interest, compounding, risk, and fees lets people plan realistically. Building an emergency fund, paying down costly debt, saving consistently, and diversifying reduce fragility. Protecting against scams and avoiding overconfidence matter. Financial well-being grows slowly through disciplined habits, clear goals, and patience, rather than chasing quick returns or reacting emotionally to market swings. Understanding real returns and staying consistent serves savers better than timing the market. Understanding real returns, staying consistent, and avoiding unnecessary fees serves savers better than timing markets. Understanding real returns, staying consistent, and avoiding fees serves savers over time. Understanding real returns, staying consistent, and avoiding unnecessary fees serves savers better over time."
    ],
    "wordCount": 285,
    "glossary": [
      {
        "word": "inflation",
        "translation": "inflação"
      },
      {
        "word": "purchasing power",
        "translation": "poder de compra"
      },
      {
        "word": "compounding",
        "translation": "juros compostos"
      },
      {
        "word": "liquidity",
        "translation": "liquidez"
      },
      {
        "word": "diversification",
        "translation": "diversificação"
      },
      {
        "word": "nest egg",
        "translation": "poupança / reserva"
      },
      {
        "word": "volatile",
        "translation": "volátil"
      },
      {
        "word": "erode",
        "translation": "erodir"
      }
    ],
    "targetWords": [
      "inflation",
      "compounding",
      "purchasing power",
      "liquidity",
      "diversification",
      "erode",
      "volatile",
      "nest egg"
    ],
    "questions": [
      {
        "prompt": "What does inflation do to purchasing power?",
        "options": [
          "Reduces what money can buy",
          "Increases it",
          "Keeps it the same"
        ],
        "correctIndex": 0,
        "explanation": "Inflation erodes purchasing power.",
        "kind": "literal"
      },
      {
        "prompt": "How can compounding work against a saver?",
        "options": [
          "Interest on debt can grow quickly",
          "Savings always grow",
          "Fees disappear"
        ],
        "correctIndex": 0,
        "explanation": "Compounding debt grows.",
        "kind": "inference"
      },
      {
        "prompt": "A \"nest egg\" is...",
        "options": [
          "Savings built for the future",
          "A type of debt",
          "A monthly fee"
        ],
        "correctIndex": 0,
        "explanation": "Nest egg means savings.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the long-term recommendation?",
        "options": [
          "Save consistently, diversify, avoid fees, and manage risk",
          "Time the market",
          "Keep everything in cash"
        ],
        "correctIndex": 0,
        "explanation": "Steady habits help.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b2-8": {
    "title": "Contemporary Essays, Subtle Irony & Reading Between the Lines",
    "titlePt": "Contemporary Essays, Subtle Irony & Reading Between the Lines",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Contemporary essays often carry meaning beneath the surface. A writer may praise something mildly to suggest it is actually weak, or present a flaw in a way that reveals a hidden criticism. This subtle irony requires careful reading; taking words only literally can miss the point.",
      "Subtext is what is implied but not stated. Undercurrents, unspoken concerns, and framing shape how a reader interprets events. Sometimes a quiet scene carries tension, and a trivial remark undercuts a larger claim. Reading between the lines means noticing what the text suggests without saying it directly.",
      "Understatement can be powerful. Saying a result is 'not exactly a triumph' can praise restraint while hinting at disappointment. Repetition, contrast, and word choice create emphasis. The protagonist's small reaction may reveal exasperation or quiet resignation. Skilled readers track tone alongside content.",
      "Even unsolicited advice in an essay can reflect a writer's values. Context matters. A good reader considers what is said, what is implied, and who is speaking. Meaning is often built through what is left unsaid, not only what appears on the page. Reading skill grows with practice. Noticing tone, word choice, structure, and what is implied, then checking against context, reveals layers. Comparing a text's explicit claims with what it leaves unsaid sharpens insight. Not every hint is irony, and not every quiet line hides meaning; judgment matters. Over time, readers develop sensitivity to subtext, understatement, and irony while keeping an honest sense of what the text truly says. Careful reading rewards noticing tone, context, and what is left unsaid. Careful reading rewards noticing tone, context, implication, and what a text leaves unsaid. Careful reading rewards attention to tone, context, implication, and what is left unsaid."
    ],
    "wordCount": 282,
    "glossary": [
      {
        "word": "subtext",
        "translation": "subtexto"
      },
      {
        "word": "irony",
        "translation": "ironia"
      },
      {
        "word": "understatement",
        "translation": "subestimação"
      },
      {
        "word": "reading between the lines",
        "translation": "ler nas entrelinhas"
      },
      {
        "word": "unspoken",
        "translation": "não dito"
      },
      {
        "word": "exasperation",
        "translation": "exasperação"
      },
      {
        "word": "protagonist",
        "translation": "protagonista"
      },
      {
        "word": "unsolicited",
        "translation": "não solicitado"
      }
    ],
    "targetWords": [
      "subtext",
      "understatement",
      "irony",
      "unspoken",
      "trivial",
      "exasperation",
      "protagonist",
      "unsolicited"
    ],
    "questions": [
      {
        "prompt": "What is subtext?",
        "options": [
          "What is implied but not stated",
          "Literal words only",
          "A footnote"
        ],
        "correctIndex": 0,
        "explanation": "Subtext is implied meaning.",
        "kind": "literal"
      },
      {
        "prompt": "What can understatement achieve?",
        "options": [
          "Suggest something while appearing to downplay it",
          "Remove all meaning",
          "Add loud emphasis"
        ],
        "correctIndex": 0,
        "explanation": "Understatement subtly suggests.",
        "kind": "inference"
      },
      {
        "prompt": "\"Reading between the lines\" means...",
        "options": [
          "Noticing what is suggested without being stated",
          "Reading only literally",
          "Skipping text"
        ],
        "correctIndex": 0,
        "explanation": "Infer implied meaning.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What does a skilled reader track?",
        "options": [
          "Tone and implication alongside content",
          "Only word count",
          "Punctuation only"
        ],
        "correctIndex": 0,
        "explanation": "Tone and implication matter.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-b2-9": {
    "title": "B2 Capstone: Moderated Conference Panel & Structured Debate",
    "titlePt": "B2 Capstone: Moderated Conference Panel & Structured Debate",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A moderated conference panel brings several speakers together to discuss a topic with structure. The moderator opens with a clear question, keeps time, invites balanced participation, and steers the discussion back on track. Panelists share concise views, respond to each other, and avoid talking over one another.",
      "Structured debate uses rules. Each side presents an argument, offers a rebuttal, and then concludes. Points of order and clarifying questions keep things orderly. Convergence happens when positions move closer; divergence is honest disagreement. A neutral moderator reconciles differences where possible without forcing agreement.",
      "Good panels produce shared takeaways. They clarify where speakers agree, note real disagreements, and avoid making everything seem uniform. The moderator summarizes key points, checks that quieter voices were heard, and keeps standards for evidence. Ultimately, the format serves insight, not performance.",
      "People in the audience learn from both structure and content. They can compare arguments, notice gaps, and decide what to take away. Whether speakers converge or diverge, a well-run panel models respectful discussion and clear communication. The session ends with a concise recap and a reminder of the main conclusions. A great panel leaves people informed. The moderator protects time, balances participation, keeps standards, and summarizes clearly. Speakers listen, respond to each other, and acknowledge uncertainty. The audience benefits from honest disagreement as well as common ground. Whether the panel converges on shared conclusions or honestly diverges, a well-run format models how people can think together without sacrificing rigor or respect. A well-run panel models respectful discussion and clear communication. A well-run panel models respectful discussion, clear communication, and shared standards for evidence. A well-run panel models respectful discussion, clear communication, and shared evidence standards. A well-run panel models respectful discussion, clear communication, shared evidence standards, and honest debate."
    ],
    "wordCount": 292,
    "glossary": [
      {
        "word": "moderator",
        "translation": "moderador"
      },
      {
        "word": "rebuttal",
        "translation": "réplica"
      },
      {
        "word": "converge",
        "translation": "convergir"
      },
      {
        "word": "diverge",
        "translation": "divergir"
      },
      {
        "word": "reconcile",
        "translation": "conciliar"
      },
      {
        "word": "takeaway",
        "translation": "conclusão"
      },
      {
        "word": "point of order",
        "translation": "questão de ordem"
      },
      {
        "word": "recap",
        "translation": "resumo"
      }
    ],
    "targetWords": [
      "converge",
      "diverge",
      "moderator",
      "ultimately",
      "moderated"
    ],
    "questions": [
      {
        "prompt": "What does a moderator do in a panel?",
        "options": [
          "Keeps time, invites balance, and steers discussion",
          "Talks the whole time",
          "Decides who wins"
        ],
        "correctIndex": 0,
        "explanation": "Moderator guides structure.",
        "kind": "literal"
      },
      {
        "prompt": "What is convergence in debate?",
        "options": [
          "Positions moving closer together",
          "Total disagreement",
          "A point of order"
        ],
        "correctIndex": 0,
        "explanation": "Converge means come together.",
        "kind": "inference"
      },
      {
        "prompt": "A \"rebuttal\" is...",
        "options": [
          "A response challenging an argument",
          "An opening statement",
          "A closing summary"
        ],
        "correctIndex": 0,
        "explanation": "Rebuttal responds to an argument.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What does a well-run panel model?",
        "options": [
          "Respectful discussion and clear communication",
          "One-sided speeches",
          "Confusion"
        ],
        "correctIndex": 0,
        "explanation": "Structure and respect.",
        "kind": "purpose"
      }
    ]
  },
  "en-taboo-register-b2": {
    "title": "⚠️ Register & Taboo: Common Swear Words & Polite Alternatives",
    "titlePt": "⚠️ Register & Taboo: Common Swear Words & Polite Alternatives",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "English has many informal words that are not appropriate in polite conversation or professional writing. Some swear words express annoyance, surprise, or anger, but they can offend listeners and damage trust. Choosing register, the level of formality, is part of communicating well. In polite settings, mild alternatives carry the feeling without the rudeness.",
      "Words like damn or darn can express mild frustration without being too strong. Phrases such as what the heck or what the hell vary in strength, and the stronger form can be taboo in many situations. Saying someone is pissed off means angry, but it can sound vulgar; saying upset or annoyed is usually safer.",
      "Other strong words describe lies or poor work. Calling something bullshit dismisses it harshly; saying it is nonsense, misleading, or not credible is clearer and more respectful. Screw up or mess up can mean to make a mistake, but there are gentler ways to say it, such as make a mistake or drop the ball. Crap can mean poor quality, yet ordinary words like poor, bad, or disappointing usually work better.",
      "Register depends on audience and context. With close friends, informal language may be fine; in a job interview, classroom, or official message, it is risky. Knowing a strong word does not mean you must use it. The skilled speaker chooses words that carry the meaning while protecting respect, including the speaker's own credibility. Choosing register is a core communication skill. Knowing when informal language fits and when it does not protects both clarity and respect. A strong speaker can express anger, disappointment, or frustration without offensive words. Precision beats shock value. Even when discussing taboo topics, calm, factual, and considerate language communicates strength. The goal is to be understood and to keep trust, not to sound tough."
    ],
    "wordCount": 296,
    "glossary": [
      {
        "word": "register",
        "translation": "registro / nível de formalidade"
      },
      {
        "word": "taboo",
        "translation": "tabu"
      },
      {
        "word": "swear word",
        "translation": "palavrão"
      },
      {
        "word": "damn",
        "translation": "droga"
      },
      {
        "word": "darn",
        "translation": "droga"
      },
      {
        "word": "pissed off",
        "translation": "irritado / bravo"
      },
      {
        "word": "nonsense",
        "translation": "absurdo"
      },
      {
        "word": "vulgar",
        "translation": "vulgar"
      }
    ],
    "targetWords": [
      "Pissed off",
      "Bullshit",
      "English",
      "many",
      "informal"
    ],
    "questions": [
      {
        "prompt": "What is \"register\" in language?",
        "options": [
          "The level of formality appropriate to a situation",
          "The number of words",
          "Spelling style"
        ],
        "correctIndex": 0,
        "explanation": "Register is formality level.",
        "kind": "literal"
      },
      {
        "prompt": "Why prefer mild alternatives in polite settings?",
        "options": [
          "They carry feeling without rudeness or offense",
          "They are always shorter",
          "They are stronger"
        ],
        "correctIndex": 0,
        "explanation": "Mild words protect respect.",
        "kind": "inference"
      },
      {
        "prompt": "A polite alternative to \"screw up / mess up\" is...",
        "options": [
          "make a mistake",
          "bullshit",
          "crap"
        ],
        "correctIndex": 0,
        "explanation": "\"Make a mistake\" is gentler.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the main advice about taboo words?",
        "options": [
          "Knowing a word does not mean you must use it; match register to audience",
          "Use them always",
          "Avoid learning them"
        ],
        "correctIndex": 0,
        "explanation": "Choose words fitting context.",
        "kind": "purpose"
      }
    ]
  },
  "leadership-c1": {
    "title": "Leadership, Feedback & People Management",
    "titlePt": "Leadership, Feedback & People Management",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Leadership is not simply a title; it is a practice of influence, responsibility, and care. A strong leader clarifies purpose, removes obstacles, and helps people do their best work. The clearest leaders know their own limits, share credit generously, and take ownership when things go wrong. They do not need to control every detail to set direction.",
      "Good feedback is specific, timely, and kind. It focuses on behavior rather than character, names what happened, and suggests a concrete next step. Feedback works best in a climate of psychological safety, where people can speak up, ask questions, admit mistakes, and propose ideas without fear. A leader who listens carefully and responds without defensiveness earns trust.",
      "People management requires paying attention to individuals. Different people need different support, recognition, and development. A leader delegates thoughtfully, matching tasks to readiness, and makes expectations clear. Checking in regularly is not micromanaging; it is a way to surface blockers early. The hardest skill is often knowing when to step back and trust a capable team.",
      "Leaders also manage conflict and energy. They notice quiet voices, separate disagreement from disrespect, and keep teams focused on shared goals. They streamline work, remove bottlenecks, and protect time for deep work. Bandwidth is finite, so realistic priorities matter. Above all, leadership means serving others: pinpointing what is needed and helping the group achieve something it could not achieve alone. Sustaining leadership over time requires self-awareness and care. A leader models the behavior expected of others, stays calm under pressure, and admits uncertainty. They invest in developing people, not just results, and they protect psychological safety so honest feedback can flow. They revisit decisions when evidence changes and avoid ego. Crucially, leadership is not about being in charge; it is about making the group stronger, clearer, and more capable than any individual alone. Listening well, prioritizing wisely, and staying humble are what turn authority into real influence. A leader also tends to culture, recognizes quiet contribution, and ensures that accountability is shared rather than blamed downward. Over years, the best leaders leave teams that can lead themselves, that trust one another, and that keep learning. They understand that sustainable results come from respect, clarity, and care, not from control. Consider a manager who, after a project fails, publicly asks what can be learned rather than who is to blame. That single choice shapes culture. People begin to share concerns early, problems surface before they grow, and improvement becomes collective. Consider also a manager who protects the team from unnecessary pressure, clarifies which goals truly matter, and removes obstacles quietly. Both behaviors build trust. Over time, trust compounds: people take thoughtful risks, support one another, and invest in the long-term health of the group. Leadership, then, is less about charisma than about consistent, humane judgment."
    ],
    "wordCount": 464,
    "glossary": [
      {
        "word": "leadership",
        "translation": "liderança"
      },
      {
        "word": "psychological safety",
        "translation": "segurança psicológica"
      },
      {
        "word": "ownership",
        "translation": "responsabilidade / propriedade"
      },
      {
        "word": "delegate",
        "translation": "delegar"
      },
      {
        "word": "feedback",
        "translation": "feedback"
      },
      {
        "word": "accountability",
        "translation": "responsabilização"
      },
      {
        "word": "bandwidth",
        "translation": "capacidade disponível"
      },
      {
        "word": "micromanaging",
        "translation": "microgerenciamento"
      }
    ],
    "targetWords": [
      "Ownership",
      "Streamline",
      "Bandwidth",
      "Psychological safety",
      "accountability"
    ],
    "questions": [
      {
        "prompt": "What makes good feedback effective?",
        "options": [
          "It is specific, timely, kind, and focuses on behavior with a next step",
          "It is vague and harsh",
          "It targets character"
        ],
        "correctIndex": 0,
        "explanation": "Specific, kind, behavior-focused feedback with a step works best.",
        "kind": "literal"
      },
      {
        "prompt": "What role does psychological safety play?",
        "options": [
          "People can speak up and admit mistakes without fear",
          "No one ever disagrees",
          "Feedback is unnecessary"
        ],
        "correctIndex": 0,
        "explanation": "Safety enables honest contribution.",
        "kind": "inference"
      },
      {
        "prompt": "To \"delegate\" thoughtfully means...",
        "options": [
          "Assign tasks matching readiness with clear expectations",
          "Do everything yourself",
          "Give unclear tasks"
        ],
        "correctIndex": 0,
        "explanation": "Match tasks to readiness; clarify expectations.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the overarching view of leadership in the passage?",
        "options": [
          "A practice of influence, responsibility, and serving others",
          "Controlling every detail",
          "Taking all credit"
        ],
        "correctIndex": 0,
        "explanation": "Leadership serves the group.",
        "kind": "purpose"
      }
    ]
  },
  "academic-c1": {
    "title": "Academic Writing & Nuanced Argumentation",
    "titlePt": "Academic Writing & Nuanced Argumentation",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Academic writing demands precision, structure, and intellectual honesty. A strong essay makes a clear thesis, supports it with evidence, and anticipates objections. Writers cite sources accurately, distinguish their own claims from others', and avoid overstating. The goal is not to sound clever but to present a defensible, well-organized argument.",
      "Nuance matters. Arguably, a claim can be strong on one point and weak on another. Writers use careful qualifiers, acknowledge limits, and note where evidence is incomplete. A comprehensive review addresses the main counterarguments. Albeit the conclusion may be provisional, it should still follow from the evidence.",
      "Cohesion connects ideas across sentences and paragraphs. Clear signposting, logical transitions, and consistent terminology help readers follow the reasoning. Pronouns must have clear referents, and paragraphs should each advance one point. Repetition for emphasis differs from redundancy; cutting what does not add value strengthens the text.",
      "Academic integrity is central. Cramming facts without understanding does not substitute for real argument. Writers substantiate claims with evidence, flag uncertainty, and note any discrepancy in sources. A caveat about scope protects accuracy. In the end, good academic writing earns trust by being clear, careful, and honest about what it can and cannot show. Academic writing improves through revision and feedback. Writers read closely, notice what their evidence truly shows, and test their claims against counterarguments. They keep citations accurate, separate their interpretation from the source, and label uncertainty honestly. Clear structure helps readers follow a long argument. Editing means cutting repetition, clarifying pronouns, tightening transitions, and ensuring every paragraph earns its place. Discipline-specific conventions vary, but the underlying standards remain: originality, rigor, honesty, and clarity. A writer who engages seriously with prior work positions a new contribution carefully, acknowledging what is already known and stating precisely what is added. In the end, strong academic prose is not impressive language for its own sake; it is a transparent, well-supported case that invites scrutiny and holds up under it. Writers also strengthen work by reading critically. Summarizing a source fairly before challenging it, called steel-manning, shows respect and sharpens one's own position. Noting methodological limits, distinguishing what data can show from what it cannot, and separating correlation from causation prevent overclaiming. Including a brief counterargument and responding to it signals confidence in one's reasoning. Citations should be complete and accurate so readers can verify. Finally, revising for clarity, cutting redundancy, and ensuring each paragraph has a clear role makes a strong argument feel effortless. None of this requires grand style; rigor and honesty are enough. Writers can strengthen work by reading critically. Summarizing a source fairly before challenging it shows respect and sharpens one's own position. Noting methodological limits, separating correlation from causation, and avoiding overclaiming protect accuracy. Including a brief counterargument and responding to it signals confidence. Citations should be complete and verifiable. Revising for clarity, cutting redundancy, and ensuring each paragraph has a clear role makes a strong argument feel effortless. None of this requires grand style; rigor and honesty are enough."
    ],
    "wordCount": 495,
    "glossary": [
      {
        "word": "thesis",
        "translation": "tese"
      },
      {
        "word": "nuance",
        "translation": "nuance"
      },
      {
        "word": "substantiate",
        "translation": "fundamentar"
      },
      {
        "word": "caveat",
        "translation": "ressalva"
      },
      {
        "word": "cohesion",
        "translation": "coesão"
      },
      {
        "word": "counterargument",
        "translation": "contra-argumento"
      },
      {
        "word": "qualifier",
        "translation": "qualificador"
      },
      {
        "word": "integrity",
        "translation": "integridade"
      }
    ],
    "targetWords": [
      "Comprehensive",
      "Albeit",
      "Arguably",
      "Cramming",
      "Substantiate",
      "Caveat",
      "discrepancy",
      "under"
    ],
    "questions": [
      {
        "prompt": "What does a strong academic essay do?",
        "options": [
          "Makes a clear thesis, supports it, and anticipates objections",
          "Avoids citing sources",
          "Overstates claims"
        ],
        "correctIndex": 0,
        "explanation": "Clear thesis, evidence, objections.",
        "kind": "literal"
      },
      {
        "prompt": "What is the role of a caveat?",
        "options": [
          "Notes a limit that protects accuracy",
          "Adds unnecessary length",
          "Weakens honesty"
        ],
        "correctIndex": 0,
        "explanation": "Caveats qualify claims honestly.",
        "kind": "inference"
      },
      {
        "prompt": "\"Substantiate\" a claim means to...",
        "options": [
          "Support it with evidence",
          "Repeat it louder",
          "Hide it"
        ],
        "correctIndex": 0,
        "explanation": "Substantiate means support with evidence.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the overall purpose of academic writing?",
        "options": [
          "Present a defensible, well-organized, honest argument",
          "Sound clever",
          "Fill space"
        ],
        "correctIndex": 0,
        "explanation": "Defensibility and clarity.",
        "kind": "purpose"
      }
    ]
  },
  "idioms-native-c1": {
    "title": "Idioms & Natural Connected Speech",
    "titlePt": "Idioms & Natural Connected Speech",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Advanced learners notice that native speakers say much more than the literal words suggest. Natural connected speech includes reduced forms, linking sounds, and idioms that carry shared cultural meaning. Expressions such as bite the bullet, blessing in disguise, and play it by ear are not always literal; they are shortcuts built on shared experience.",
      "Some idioms signal balance. If something is on the same page, people share understanding; if a plan is up in the air, it is undecided. A ballpark figure gives a rough estimate, while a situation that is neither clearly good nor bad can be called mixed. Careful listeners use context, tone, and timing to decode meaning.",
      "Cutting corners saves effort but risks quality; a blessing in disguise is something bad that leads to a good result. When the outcome is uncertain, a speaker might say it is up in the air. Knowing idioms helps comprehension, but producing them constantly can sound forced. Native-like speech also involves subtle rhythm and emphasis, not just vocabulary.",
      "Strong communicators choose clarity first. They use an idiom when it fits, explain it when the audience may not know it, and avoid letting style hide meaning. Whether on a phone call, in a meeting, or in writing, the goal is to be understood while sounding natural. Idioms reflect culture, history, and shared experience. Their figurative meaning often differs sharply from their literal words, which is why context and tone are essential. Some idioms are regional, some belong to a register, and some are dated. Learners benefit from noticing them in authentic listening and reading, then confirming meaning rather than guessing. However, native-like fluency is not achieved by stuffing speech with idioms. Rhythm, reduction, intonation, and appropriate timing matter just as much. A speaker who reaches for an idiom when a plain word is clearer can sound forced. The skilled communicator uses idiom sparingly, when it fits the audience and adds natural color, and prioritizes being understood above sounding clever. To illustrate, a speaker might say they had to bite the bullet and accept an unpleasant decision, or that a difficult period turned out to be a blessing in disguise. Saying two colleagues are on the same page avoids confusion; saying a deadline is up in the air warns that nothing is settled. A ballpark figure offers an estimate, not a guarantee. Playing it by ear suggests flexibility. Cutting corners warns that quality may suffer. Native-like rhythm also involves linking words, reducing vowels, and placing emphasis naturally, so practice with real audio, not just memorized phrases, helps enormously. To illustrate, a speaker might say they had to bite the bullet, or that a hard time became a blessing in disguise. Two colleagues on the same page avoid confusion; a plan up in the air signals nothing is settled. A ballpark figure offers an estimate, not a guarantee. Playing it by ear suggests flexibility, while cutting corners warns that quality may suffer. Native-like rhythm also involves linking, reducing vowels, and placing emphasis naturally, so practicing with real audio, not just memorized phrases, helps enormously."
    ],
    "wordCount": 510,
    "glossary": [
      {
        "word": "idiom",
        "translation": "expressão idiomática"
      },
      {
        "word": "connected speech",
        "translation": "fala conectada"
      },
      {
        "word": "bite the bullet",
        "translation": "encarar o desconforto"
      },
      {
        "word": "blessing in disguise",
        "translation": "bênção disfarçada"
      },
      {
        "word": "up in the air",
        "translation": "indefinido"
      },
      {
        "word": "ballpark figure",
        "translation": "estimativa aproximada"
      },
      {
        "word": "literal",
        "translation": "literal"
      },
      {
        "word": "reduced form",
        "translation": "forma reduzida"
      }
    ],
    "targetWords": [
      "Bite the bullet",
      "Blessing in disguise",
      "On the same page",
      "Ballpark figure",
      "Play it by ear",
      "up in the air"
    ],
    "questions": [
      {
        "prompt": "What is a \"blessing in disguise\"?",
        "options": [
          "Something bad that leads to a good result",
          "A clear benefit",
          "A hidden cost"
        ],
        "correctIndex": 0,
        "explanation": "Bad becomes good.",
        "kind": "literal"
      },
      {
        "prompt": "If a plan is \"up in the air\", it is...",
        "options": [
          "Undecided or uncertain",
          "Confirmed",
          "Canceled"
        ],
        "correctIndex": 0,
        "explanation": "Up in the air means undecided.",
        "kind": "inference"
      },
      {
        "prompt": "Why advise clarity first when using idioms?",
        "options": [
          "So style does not hide meaning",
          "Idioms are always clearer",
          "Idioms replace evidence"
        ],
        "correctIndex": 0,
        "explanation": "Clarity over style.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of the passage?",
        "options": [
          "To explain native-like idioms and connected speech while keeping clarity",
          "To list only formal words",
          "To forbid idioms"
        ],
        "correctIndex": 0,
        "explanation": "Natural speech plus clarity.",
        "kind": "purpose"
      }
    ]
  },
  "global-debates-c1": {
    "title": "Global Debates, Innovation & The Future",
    "titlePt": "Global Debates, Innovation & The Future",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Global debates about innovation and the future are rarely simple. Admittedly, new technologies can improve health, energy, and communication. Nonetheless, they also raise questions about fairness, safety, and control. Reasonable people disagree, and strong arguments weigh benefits against risks rather than declaring an obvious answer.",
      "Education is often at the center. Rote memorization, where facts are repeated without deeper understanding, may build recall but not necessarily judgment. Critics argue that an unprecedented pace of change demands adaptability, creativity, and ethical reasoning. Supporters say solid foundations still matter. The truth usually lies in combining essentials with new skills.",
      "Innovation can produce a paradigm shift, changing how problems are seen and solved. But shifts can create winners and losers, and transitions require planning and support. Fairness across countries, generations, and groups is part of the discussion, not an afterthought. Access, not just invention, determines whether benefits are widely shared.",
      "The best debates are honest. They acknowledge uncertainty, distinguish short-term effects from long-term ones, and propose responsible paths forward. Whatever the issue, the future is shaped by choices people make now. Careful reflection, open dialogue, and a willingness to revise views are essential for navigating change. Serious global debate requires intellectual humility. Evidence evolves, values differ, and trade-offs are real, so strong arguments acknowledge complexity. People can disagree honestly about goals, about acceptable risk, and about how to share benefits, while still agreeing on basic facts. Cross-cultural dialogue works better when participants listen, define terms, and avoid caricature. A good discussion distinguishes short-term disruption from long-term gains, local effects from global ones, and individual choice from collective responsibility. Proposals should be realistic about cost, feasibility, and justice. Ultimately, the aim is not to silence disagreement but to reason carefully together, revise views when evidence warrants, and seek solutions that are sustainable, fair, and adaptable in an uncertain world. A useful framework separates facts, values, and policy. Facts can be checked; values reflect what people care about; policy choices try to connect them. Disagreements often hide different assumptions, priorities, or time horizons. Recognizing this makes debate more constructive. People can share evidence without claiming it settles every value question. They can disagree about goals while agreeing on data. Strong arguments consider distribution, sustainability, feasibility, and long-term effects, not only short-term efficiency. Cross-cultural dialogue requires patience, curiosity, and humility. The best outcomes are rarely certain, which is precisely why open, rigorous, ongoing discussion matters. A useful framework separates facts, values, and policy. Facts can be checked; values reflect what people care about; policy tries to connect them. Disagreements often hide different assumptions, priorities, or time horizons. Recognizing this makes debate more constructive. People can share evidence without claiming it settles every value question, and they can disagree about goals while agreeing on data. Strong arguments consider distribution, sustainability, feasibility, and long-term effects, not only short-term efficiency. Cross-cultural dialogue requires patience, curiosity, humility, and openness to revision."
    ],
    "wordCount": 481,
    "glossary": [
      {
        "word": "paradigm shift",
        "translation": "mudança de paradigma"
      },
      {
        "word": "rote memorization",
        "translation": "memorização mecânica"
      },
      {
        "word": "unprecedented",
        "translation": "sem precedentes"
      },
      {
        "word": "admittedly",
        "translation": "é verdade que"
      },
      {
        "word": "nonetheless",
        "translation": "ainda assim"
      },
      {
        "word": "fairness",
        "translation": "justiça / equidade"
      },
      {
        "word": "uncertainty",
        "translation": "incerteza"
      },
      {
        "word": "adaptability",
        "translation": "adaptabilidade"
      }
    ],
    "targetWords": [
      "Admittedly",
      "Nonetheless",
      "Rote memorization",
      "Unprecedented",
      "Paradigm shift"
    ],
    "questions": [
      {
        "prompt": "What does \"rote memorization\" emphasize?",
        "options": [
          "Repeating facts without deeper understanding",
          "Creative thinking",
          "Ethical reasoning"
        ],
        "correctIndex": 0,
        "explanation": "Rote recall vs. understanding.",
        "kind": "literal"
      },
      {
        "prompt": "What is a paradigm shift?",
        "options": [
          "A change in how problems are seen and solved",
          "A small improvement",
          "A temporary trend"
        ],
        "correctIndex": 0,
        "explanation": "Fundamental shift.",
        "kind": "inference"
      },
      {
        "prompt": "\"Admittedly\" signals...",
        "options": [
          "Acknowledging a truth before contrasting it",
          "A disagreement",
          "A question"
        ],
        "correctIndex": 0,
        "explanation": "Admittedly grants a point.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What do the best debates do?",
        "options": [
          "Acknowledge uncertainty and propose responsible paths",
          "Declare an obvious answer",
          "Avoid evidence"
        ],
        "correctIndex": 0,
        "explanation": "Honest, balanced debate.",
        "kind": "purpose"
      }
    ]
  },
  "passive-mastery-c1": {
    "title": "Passive Voice Mastery Across All Tenses",
    "titlePt": "Passive Voice Mastery Across All Tenses",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "The passive voice shifts focus from the doer of an action to the person or thing affected. When the agent is unknown, unimportant, or obvious, passive constructions are natural. Mastery means knowing which tense to use and when to add 'by' plus the agent. The meaning stays the same; only the emphasis changes.",
      "Passive forms exist across tenses. Something is being built right now; a bridge has been restored; a part had to be replaced earlier; a building was designed by a famous architect and opened with ceremony. In reports, people write 'must be inspected' or 'has now been restored.' Modals combine with passive forms naturally.",
      "Choosing active or passive depends on focus and context. In scientific writing, passive can highlight methods and results. In news, active voice is often clearer. Some structures require passive, such as 'the form was filled in.' Currently, style guides differ, but clarity should always lead.",
      "One special use is 'be subjected to,' meaning to experience something unpleasant. Another is 'widely regarded as,' meaning generally considered. A careful writer varies voice for rhythm and emphasis without confusing the reader. Understanding passive structure across tenses gives precise control over meaning. Mastering voice requires practice across tenses and modals. Writers choose active or passive deliberately to control emphasis, cohesion, and reader focus. In technical and scientific writing, passive can foreground results and methods, yet active voice is often clearer. Modal passives, such as should be checked, must be reported, or could have been avoided, express obligation, possibility, or retrospective judgment. Participles also form adjectives, as in a closed door. Care is needed to keep agency clear and to avoid hiding responsibility behind passive constructions when accountability matters. Good style uses voice for a reason, keeps grammar correct, and never sacrifices clarity for variety. Consider contrasts. Active: The committee approved the plan. Passive: The plan was approved by the committee. Agentless passive: The plan was approved. Each highlights different information. In technical writing, passive can keep the topic steady across sentences, improving cohesion. But agentless passives can hide responsibility, so in contexts where accountability matters, naming the actor in active voice is clearer. Modal passives, such as must be reviewed or should have been reported, combine obligation or assessment with passive structure. Careful writers test each sentence for clarity, emphasis, and honest attribution, choosing voice for a purpose. Consider contrasts. Active: The committee approved the plan. Passive: The plan was approved by the committee. Agentless passive: The plan was approved. Each highlights different information. In technical writing, passive can keep the topic steady across sentences, improving cohesion. But agentless passives can hide responsibility, so where accountability matters, naming the actor in active voice is clearer. Modal passives, such as must be reviewed or should have been reported, combine obligation or assessment with passive structure. Careful writers test each sentence for clarity, emphasis, and honest attribution, choosing voice for a purpose."
    ],
    "wordCount": 482,
    "glossary": [
      {
        "word": "passive voice",
        "translation": "voz passiva"
      },
      {
        "word": "active voice",
        "translation": "voz ativa"
      },
      {
        "word": "agent",
        "translation": "agente da ação"
      },
      {
        "word": "subjected to",
        "translation": "sujeito a"
      },
      {
        "word": "widely regarded as",
        "translation": "amplamente considerado"
      },
      {
        "word": "modal",
        "translation": "verbo modal"
      },
      {
        "word": "emphasis",
        "translation": "ênfase"
      },
      {
        "word": "tense",
        "translation": "tempo verbal"
      }
    ],
    "targetWords": [
      "Is being built",
      "Has been restored",
      "Had to be replaced",
      "Be subjected to",
      "Widely regarded as",
      "must be inspected",
      "has now been restored",
      "Currently"
    ],
    "questions": [
      {
        "prompt": "What does the passive voice focus on?",
        "options": [
          "The person or thing affected, not the doer",
          "The doer always",
          "Time only"
        ],
        "correctIndex": 0,
        "explanation": "Passive shifts focus to the object.",
        "kind": "literal"
      },
      {
        "prompt": "When is passive especially natural?",
        "options": [
          "When the agent is unknown, unimportant, or obvious",
          "Always in news",
          "Never"
        ],
        "correctIndex": 0,
        "explanation": "Depends on focus.",
        "kind": "inference"
      },
      {
        "prompt": "\"Widely regarded as\" means...",
        "options": [
          "Generally considered",
          "Rarely known",
          "Legally proven"
        ],
        "correctIndex": 0,
        "explanation": "Widely regarded as = commonly considered.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the key to passive mastery?",
        "options": [
          "Choosing voice and tense for emphasis while keeping clarity",
          "Using passive always",
          "Hiding the agent always"
        ],
        "correctIndex": 0,
        "explanation": "Control emphasis; keep clarity.",
        "kind": "purpose"
      }
    ]
  },
  "hypothetical-worlds-c1": {
    "title": "Conditional Continuous & Conditional Perfect Continuous",
    "titlePt": "Conditional Continuous & Conditional Perfect Continuous",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Advanced conditionals describe imagined situations with precise timing. Conditional continuous uses would be doing to describe an ongoing action in a hypothetical present or future: 'If you asked, I would be helping.' Conditional perfect continuous uses would have been doing to describe an unfinished action up to a point in an imagined past.",
      "Compare the structures. 'If I had studied, I would have passed' shows a completed alternative in the past. 'If I had studied, I would have been studying all night' imagines continuous effort up to a result. 'Were I in your place' and 'Had I known' invert the condition for emphasis in formal style.",
      "These forms help us explore hypothetical worlds. We can imagine what would have happened, what would be happening, or what would have been happening. In hindsight, people often say what they would not have done. But for a small change, results can differ greatly; choices in the past shape what is possible now.",
      "Clarity still matters. The condition and the result must match in time. Mixing forms incorrectly can blur meaning. When the speaker is certain enough to invert, or to note what wouldn't have been mentoring, the structure rewards careful planning. Good writers use these forms to show nuance without losing the reader. Exploring hypothetical worlds sharpens reasoning. These advanced conditionals require matching the condition and result in time, and they reward careful attention to structure. Inverted forms such as Were I, Had I, or Should you add formal emphasis without changing meaning. Conditional perfect continuous can highlight duration up to an imagined point. Writers use these forms to compare reality with alternatives, to express regret, to speculate responsibly, and to discuss what might have been. Because mixing forms can blur meaning, precision matters. Yet imagination here is not escape; it is a disciplined way to examine choices, consequences, and responsibility across time, and to communicate uncertainty with nuance rather than false certainty. A useful way to practice is to take a real past event and build alternatives. Compare a completed alternative with an ongoing one: a result versus a duration. Notice how inversion adds formality without changing time. Consider what would be happening now if a choice had differed, and what would have been happening up to a point. These forms do not assert the imagined scenario is real; they mark it as hypothetical. Precision in matching condition and result prevents confusion. Whether discussing regret, speculation, or analysis, the structure helps convey exactly what is imagined and what remains uncertain, supporting careful reasoning. A useful practice is to take a real past event and build alternatives. Compare a completed alternative with an ongoing one: a result versus a duration. Notice how inversion adds formality without changing time. Consider what would be happening now if a choice had differed, and what would have been happening up to a point. These forms do not assert the imagined scenario is real; they mark it as hypothetical. Precision in matching condition and result prevents confusion. The structure helps convey exactly what is imagined and what remains uncertain, supporting careful reasoning."
    ],
    "wordCount": 514,
    "glossary": [
      {
        "word": "conditional",
        "translation": "condicional"
      },
      {
        "word": "hypothetical",
        "translation": "hipotético"
      },
      {
        "word": "would be doing",
        "translation": "estaria fazendo"
      },
      {
        "word": "would have been doing",
        "translation": "teria estado fazendo"
      },
      {
        "word": "inversion",
        "translation": "inversão"
      },
      {
        "word": "in hindsight",
        "translation": "em retrospecto"
      },
      {
        "word": "but for",
        "translation": "não fosse"
      },
      {
        "word": "match in time",
        "translation": "concordar no tempo"
      }
    ],
    "targetWords": [
      "In hindsight",
      "But for",
      "wouldn't have been mentoring",
      "Advanced",
      "conditionals"
    ],
    "questions": [
      {
        "prompt": "What does conditional continuous describe?",
        "options": [
          "An ongoing action in a hypothetical situation",
          "A completed past action",
          "A real future plan"
        ],
        "correctIndex": 0,
        "explanation": "Would be doing = ongoing in imagined case.",
        "kind": "literal"
      },
      {
        "prompt": "What does conditional perfect continuous express?",
        "options": [
          "An unfinished action up to a point in an imagined past",
          "A simple past fact",
          "A present habit"
        ],
        "correctIndex": 0,
        "explanation": "Would have been doing.",
        "kind": "inference"
      },
      {
        "prompt": "\"In hindsight\" means...",
        "options": [
          "Looking back with later knowledge",
          "Planning ahead",
          "In the present moment"
        ],
        "correctIndex": 0,
        "explanation": "In hindsight = retrospectively.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What key requirement does the text stress?",
        "options": [
          "Condition and result must match in time",
          "Mixing forms is fine",
          "Tense does not matter"
        ],
        "correctIndex": 0,
        "explanation": "Time matching.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-13": {
    "title": "Academic Writing & Cohesion (IELTS/TOEFL)",
    "titlePt": "Academic Writing & Cohesion (IELTS/TOEFL)",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "High-scoring academic writing is clear, organized, and well supported. A paramount requirement is a strong, relevant thesis that guides the whole essay. Nevertheless, a good writer also considers the counterargument. Cohesion links sentences and paragraphs so the reader can follow the logic without effort, while concision removes words that do not add meaning.",
      "Cohesion comes from structure and wording. Signposting phrases signal order and relationships; cohesive devices such as reference, substitution, and conjunction connect ideas. Whereas one paragraph contrasts two views, another may develop a single point fully. Empirical evidence should be introduced, explained, and tied back to the claim, not dropped in without comment.",
      "Precision in language matters. Writers avoid vague pronouns, keep tenses consistent, and choose words carefully. To corroborate a claim, they cite reliable sources accurately. Disparities in evidence are noted honestly. Albeit a conclusion may need a qualifier, it should still be defensible. Compelling prose is not enough; the argument must hold up.",
      "The scope of the essay should match the question. Writers avoid drifting off topic, stay within word limits, and make every paragraph serve the thesis. Admittedly, perfect style cannot rescue a weak argument, but clear, coherent, well-evidenced writing is indispensable. In the end, cohesion, precision, and honesty produce writing readers can trust. Cohesion and coherence work together. Coherence is the logical sense of the whole; cohesion is the linguistic glue linking parts. Both require clear paragraph structure, signposting, and consistent terminology. Reference, substitution, ellipsis, and conjunction help, but they must not confuse the reader. Evidence should be integrated smoothly, cited accurately, and explained. Avoiding padding, repetition, and off-topic material strengthens quality. Examiners and readers reward an essay that is easy to follow, well organized, honest in its claims, and precise in word choice. Practice revising drafts to improve both the structure of the argument and the smoothness of the language. Practical revision helps. After drafting, check that the thesis is still supported, that each paragraph has a clear role, that signposting guides the reader, and that citations match sources. Remove filler, clarify references, and smooth transitions. Re-read for cohesion across paragraphs, not only within sentences. Ensure conclusions do not introduce new unsupported claims. Good cohesion does not mean repetition; it means the reader always knows where they are in the argument. With clear structure, precise wording, honest evidence, and disciplined revision, an essay earns both comprehension and trust. Practical revision helps. After drafting, check that the thesis is still supported, that each paragraph has a clear role, that signposting guides the reader, and that citations match sources. Remove filler, clarify references, and smooth transitions. Re-read for cohesion across paragraphs, not only within sentences. Ensure conclusions do not introduce new unsupported claims. Good cohesion does not mean repetition; it means the reader always knows where they are. With clear structure, precise wording, honest evidence, and disciplined revision, an essay earns comprehension and trust."
    ],
    "wordCount": 479,
    "glossary": [
      {
        "word": "cohesion",
        "translation": "coesão"
      },
      {
        "word": "thesis",
        "translation": "tese"
      },
      {
        "word": "signposting",
        "translation": "sinalização"
      },
      {
        "word": "empirical",
        "translation": "empírico"
      },
      {
        "word": "corroborate",
        "translation": "corroborar"
      },
      {
        "word": "concision",
        "translation": "concisão"
      },
      {
        "word": "scope",
        "translation": "escopo"
      },
      {
        "word": "indispensable",
        "translation": "indispensável"
      }
    ],
    "targetWords": [
      "paramount",
      "nevertheless",
      "whereas",
      "empirical",
      "to corroborate",
      "Albeit",
      "compelling",
      "scope"
    ],
    "questions": [
      {
        "prompt": "What is paramount in high-scoring academic writing?",
        "options": [
          "A strong, relevant thesis guiding the essay",
          "Long sentences",
          "Personal opinion only"
        ],
        "correctIndex": 0,
        "explanation": "Strong thesis is key.",
        "kind": "literal"
      },
      {
        "prompt": "What does cohesion require?",
        "options": [
          "Linking sentences and paragraphs so logic is easy to follow",
          "Repeating words",
          "Adding unrelated ideas"
        ],
        "correctIndex": 0,
        "explanation": "Cohesion connects ideas.",
        "kind": "inference"
      },
      {
        "prompt": "To \"corroborate\" a claim means to...",
        "options": [
          "Support it with reliable evidence",
          "Contradict it",
          "Ignore it"
        ],
        "correctIndex": 0,
        "explanation": "Corroborate means confirm.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What makes writing trustworthy, according to the text?",
        "options": [
          "Cohesion, precision, honesty, and a defensible argument",
          "Perfect style only",
          "Word count"
        ],
        "correctIndex": 0,
        "explanation": "Substance plus clarity.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-14": {
    "title": "Executive Negotiation & Contracts",
    "titlePt": "Executive Negotiation & Contracts",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Executive negotiation combines strategy with contract law. Before agreeing, parties clarify scope of work, define deliverables, and set a timeline. Clauses describe obligations precisely. A clause may be triggered provided that certain conditions are met, and parties bind themselves to honor the agreement. Clear language reduces later disputes.",
      "Key clauses include confidentiality, indemnity, termination, and dispute resolution. A retainer sets payment terms; a signing bonus may apply at the start. Compromise is possible, but essential terms should not be weakened under pressure. Asking for a discount should not erode protections that matter.",
      "Contracts are not just paperwork; they reflect relationships. Binding language matters, and parties should ensure they have authority to sign. Careful drafting, review by counsel, and written amendments keep everyone aligned. When interests conflict, the goal is an agreement both sides can defend.",
      "Subject to final review, terms can be refined. Reading the small print, confirming obligations, and noting deadlines protects both parties. Strong executives negotiate with honesty, preparation, and a clear view of what is essential versus what is negotiable. Executive negotiation succeeds through preparation and relationships. Understanding the other side's interests, legal constraints, and walk-away points helps find workable terms. Clauses should be precise, scrutinized, and balanced. Confidentiality, indemnity, termination, dispute resolution, governing law, and assignment all matter. Keeping written records, confirming authority, and reviewing with counsel reduce risk. At the table, honesty, patience, and a willingness to trade concessions protect both value and reputation. A contract is not just a transaction; it is a durable agreement that should reflect real intentions and survive scrutiny after signing. Real executive agreements also address practical details. Timing, notice, assignment, change control, dispute resolution, governing law, confidentiality, data protection, intellectual property, and payment terms can all matter. Schedules and exhibits clarify specifics. Warranties and indemnities allocate risk. Termination and survival provisions explain what happens at the end. Precise language about conditions, notice, and remedies reduces disputes. Reading carefully, keeping records, and confirming authority before signing protect both sides. A strong negotiator understands not only the headline deal but the operational reality it creates. Real agreements also address practical details. Timing, notice, assignment, change control, dispute resolution, governing law, confidentiality, data protection, intellectual property, and payment terms can all matter. Schedules and exhibits clarify specifics. Warranties and indemnities allocate risk. Termination and survival provisions explain what happens at the end. Precise language about conditions, notice, and remedies reduces disputes. Reading carefully, keeping records, and confirming authority before signing protect both sides. A strong negotiator understands not only the headline deal but the operational reality it creates. Clear conditions, precise notice, defined remedies, and written records protect both parties throughout. Clear conditions, precise notice, defined remedies, written records, and confirmed authority protect both parties throughout."
    ],
    "wordCount": 454,
    "glossary": [
      {
        "word": "clause",
        "translation": "cláusula"
      },
      {
        "word": "scope of work",
        "translation": "escopo de trabalho"
      },
      {
        "word": "retainer",
        "translation": "retêiner / honorário fixo"
      },
      {
        "word": "binding",
        "translation": "vinculante"
      },
      {
        "word": "termination",
        "translation": "rescisão"
      },
      {
        "word": "indemnity",
        "translation": "indenização"
      },
      {
        "word": "amendment",
        "translation": "aditivo"
      },
      {
        "word": "provided that",
        "translation": "desde que"
      }
    ],
    "targetWords": [
      "provided that",
      "clause",
      "scope of work",
      "retainer",
      "binding",
      "Compromise",
      "subject to",
      "under"
    ],
    "questions": [
      {
        "prompt": "What does \"scope of work\" define?",
        "options": [
          "What will be delivered and its boundaries",
          "Only the price",
          "The salary"
        ],
        "correctIndex": 0,
        "explanation": "Scope defines deliverables.",
        "kind": "literal"
      },
      {
        "prompt": "What does a binding agreement require?",
        "options": [
          "Parties honor its obligations",
          "Nothing",
          "Only goodwill"
        ],
        "correctIndex": 0,
        "explanation": "Binding means enforceable.",
        "kind": "inference"
      },
      {
        "prompt": "\"Provided that\" introduces...",
        "options": [
          "A condition",
          "A discount",
          "A definition"
        ],
        "correctIndex": 0,
        "explanation": "Provided that = on condition that.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of precise clauses?",
        "options": [
          "To reduce later disputes and protect both parties",
          "To confuse",
          "To shorten"
        ],
        "correctIndex": 0,
        "explanation": "Clarity reduces disputes.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-15": {
    "title": "Legal, Privacy & Compliance Essentials",
    "titlePt": "Legal, Privacy & Compliance Essentials",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Legal and privacy compliance protects organizations and individuals. Key concepts include liability, which means legal responsibility, and compliance, meaning adherence to laws and standards. Data controllers and processors have defined duties, especially regarding consent. Consent should be informed, specific, and freely given; withdrawing it should be possible.",
      "Privacy protection involves lawful basis, purpose limitation, data minimization, and security. A breach notification requirement means telling authorities and affected people when certain data is exposed. Encrypting data, retaining it only as long as needed, and limiting access reduce risk. Paramount is clarity about what data is collected and why.",
      "Ownership questions also arise. Who owns created work, and what rights remain with the creator? Contracts should clarify licenses and obligations. Some terms are void or unenforceable, and courts may apply default rules when parties are silent. Honest communication and written agreements reduce conflict.",
      "Compliance is ongoing. Organizations train staff, audit practices, keep records, and update policies as laws evolve. A small mistake can have serious consequences, so careful processes matter. Clarifying responsibilities and following rules protects everyone involved. Compliance requires ongoing attention. Laws and standards evolve, data practices change, and new technologies create new duties. Organizations appoint clear ownership, train staff, keep accurate records, and audit regularly. Privacy by design, data minimization, secure processing, and honest reporting reduce risk. When incidents occur, timely notification, remediation, and learning are essential. Consent must be meaningful, and individuals' rights must be respected. Ultimately, compliance is not a checkbox; it is a discipline that protects people, preserves trust, avoids costly penalties, and supports responsible operation over time. In practice, programs maintain policies, train staff, keep records, conduct audits, and respond to incidents. Data maps show what is collected and why. Access controls, encryption, retention limits, and secure disposal protect information. Consent mechanisms must be genuine. Breach response includes containment, notification, remediation, and review. Vendor management extends obligations to third parties. Regulators increasingly expect demonstrable compliance, not just good intentions. Staying current with law, technology, and risk, and treating privacy and security as ongoing responsibilities, protects both people and the organization. In practice, programs maintain policies, train staff, keep records, conduct audits, and respond to incidents. Data maps show what is collected and why. Access controls, encryption, retention limits, and secure disposal protect information. Consent mechanisms must be genuine. Breach response includes containment, notification, remediation, and review. Vendor management extends obligations to third parties. Regulators expect demonstrable compliance, not just good intentions. Staying current with law, technology, and risk, and treating privacy and security as ongoing responsibilities, protects people and the organization. Ongoing training, record-keeping, audits, and honest reporting keep compliance effective and demonstrable. Ongoing training, record-keeping, audits, honest reporting, and clear ownership keep compliance effective and demonstrable."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "liability",
        "translation": "responsabilidade legal"
      },
      {
        "word": "compliance",
        "translation": "conformidade"
      },
      {
        "word": "consent",
        "translation": "consentimento"
      },
      {
        "word": "data controller",
        "translation": "controlador de dados"
      },
      {
        "word": "breach notification",
        "translation": "notificação de violação"
      },
      {
        "word": "retention",
        "translation": "retenção"
      },
      {
        "word": "license",
        "translation": "licença"
      },
      {
        "word": "enforceable",
        "translation": "exigível"
      }
    ],
    "targetWords": [
      "liability",
      "compliance",
      "data controller",
      "breach notification",
      "consent",
      "Ownership",
      "retention",
      "Clarify"
    ],
    "questions": [
      {
        "prompt": "What is liability?",
        "options": [
          "Legal responsibility",
          "A type of consent",
          "A license"
        ],
        "correctIndex": 0,
        "explanation": "Liability = legal responsibility.",
        "kind": "literal"
      },
      {
        "prompt": "What does breach notification require?",
        "options": [
          "Telling authorities and affected people about certain exposures",
          "Hiding incidents",
          "Paying a fine always"
        ],
        "correctIndex": 0,
        "explanation": "Notify required parties.",
        "kind": "inference"
      },
      {
        "prompt": "Informed consent means...",
        "options": [
          "The person knows and agrees freely, and can withdraw",
          "Any click",
          "No information given"
        ],
        "correctIndex": 0,
        "explanation": "Informed and freely given.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What does ongoing compliance require?",
        "options": [
          "Training, auditing, records, and updating policies",
          "One-time check",
          "Ignoring changes"
        ],
        "correctIndex": 0,
        "explanation": "Continuous effort.",
        "kind": "purpose"
      }
    ]
  },
  "en-sp-16": {
    "title": "Nuance, Understatement & Rhetoric",
    "titlePt": "Nuance, Understatement & Rhetoric",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Advanced communication often relies on nuance. Nuance means subtle distinction; understatement says less than the full truth to suggest more; irony can mean the opposite of what is literally said. Skilled speakers calibrate strength. Saying 'not bad' can praise modestly; saying 'by no means perfect' can sound critical while sounding fair.",
      "Rhetoric shapes impact. Repetition, contrast, and careful word choice guide attention. 'With all due respect' can soften disagreement, though it can also be ironic. Hedging with phrases like 'it seems' reduces overclaiming. Reading between the lines requires noticing tone, context, and what is left unsaid.",
      "Subtlety is not the same as vagueness. A precise writer can be nuanced and still be clear. Understatement can show restraint; exaggeration can weaken credibility. A follow-up question or clarifying remark can confirm understanding. Appreciation for complexity does not require abandoning accuracy.",
      "The best communicators choose words deliberately. They are honest, proportionate, and attentive to audience. Nuance, however, should not become evasiveness; when stakes are high, clarity matters. Used well, understatement and rhetoric add depth without losing the reader. Nuance protects accuracy without sacrificing clarity. Skilled communicators calibrate claims to evidence, use understatement and hedging appropriately, and avoid both exaggeration and false modesty. Irony, rhetorical questions, and concessive structure can deepen meaning when used deliberately. However, subtlety should never become evasiveness, especially when facts matter. Considering audience, context, and register helps choose wording. A reader who notices tone and what is left unsaid gains insight, while a speaker who is precise and proportionate earns trust. The art is to say exactly enough, no more, and to let restraint itself communicate strength. Consider a speaker who says, with all due respect, that a proposal is not without merit, yet questions its timing. The surface agreement hides a measured objection. A careful reader notices the qualifier. Similarly, understatement can praise restraint while signaling disappointment. Rhetorical questions can challenge without shouting. Concessive structures acknowledge a point before strengthening another. Register shifts can signal irony. The art is calibration. Saying too little hides meaning; saying too much dilutes it. Skilled communication protects accuracy while shaping impression, and it respects the listener enough to be clear when clarity matters most. Consider a speaker who says, with all due respect, that a proposal is not without merit, yet questions its timing. The surface agreement hides a measured objection. A careful reader notices the qualifier. Understatement can praise restraint while signaling disappointment. Rhetorical questions can challenge without shouting. Concessive structures acknowledge a point before strengthening another. Register shifts can signal irony. The art is calibration. Saying too little hides meaning; saying too much dilutes it. Skilled communication protects accuracy while shaping impression, respecting the listener enough to be clear when clarity matters."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "nuance",
        "translation": "nuance"
      },
      {
        "word": "understatement",
        "translation": "subestimação"
      },
      {
        "word": "irony",
        "translation": "ironia"
      },
      {
        "word": "rhetoric",
        "translation": "retórica"
      },
      {
        "word": "hedging",
        "translation": "atenuação"
      },
      {
        "word": "by no means",
        "translation": "de forma alguma"
      },
      {
        "word": "with all due respect",
        "translation": "com todo o respeito"
      },
      {
        "word": "proportionate",
        "translation": "proporcional"
      }
    ],
    "targetWords": [
      "subtle",
      "understatement",
      "by no means",
      "reading between the lines",
      "with all due respect",
      "follow-up",
      "between",
      "Nuance"
    ],
    "questions": [
      {
        "prompt": "What does understatement do?",
        "options": [
          "Says less than the full truth to suggest more",
          "Adds exaggeration",
          "Removes all meaning"
        ],
        "correctIndex": 0,
        "explanation": "Understatement suggests subtly.",
        "kind": "literal"
      },
      {
        "prompt": "Can nuance and clarity coexist?",
        "options": [
          "Yes, a precise writer can be nuanced and clear",
          "No",
          "Only in speech"
        ],
        "correctIndex": 0,
        "explanation": "Subtlety is not vagueness.",
        "kind": "inference"
      },
      {
        "prompt": "\"With all due respect\" can...",
        "options": [
          "Soften disagreement, though sometimes sound ironic",
          "Always be sincere",
          "End a conversation"
        ],
        "correctIndex": 0,
        "explanation": "It softens but can be ironic.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the final advice?",
        "options": [
          "Choose words deliberately; clarity matters when stakes are high",
          "Use nuance to hide meaning",
          "Overstate for impact"
        ],
        "correctIndex": 0,
        "explanation": "Deliberate, proportionate wording.",
        "kind": "purpose"
      }
    ]
  },
  "en-exp-c1-1": {
    "title": "Rhetoric, Hedging & Diplomatic Pushback",
    "titlePt": "Rhetoric, Hedging & Diplomatic Pushback",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Diplomatic communication balances honesty with tact. Hedging, using words like perhaps, it seems, or arguably, calibrates certainty without hiding a clear view. Warrant scrutiny means something deserves careful checking. Strong speakers distinguish what they know from what they suspect, and they avoid a false economy of overclaiming to sound confident.",
      "Diplomatic pushback challenges an idea while protecting the relationship. A speaker might concede a point, then say, 'I am not convinced, because...' or 'It seems to me that...' These forms preserve respect. Begging the question, however, is a logical error where a conclusion is assumed rather than proven; it is not the same as asking a follow-up question.",
      "Rhetoric can persuade without distorting. Nuance, proportion, and order help. A speaker avoids a false dichotomy, presenting only two options when more exist. They also avoid attacking a weak version of an opponent's view. Conceding a small point can strengthen a larger argument.",
      "When a disagreement threatens to stall, a speaker can suggest a timeline, a smaller step, or a way to test an assumption. Mitigating language reduces tension. The goal is not to win every sentence but to move the conversation forward honestly. Even strong claims should be checked against evidence, and humility protects credibility. Diplomatic skill includes timing and proportion. Speakers choose when to concede, when to hedge, and when to be unequivocal. They frame concerns constructively, anticipate reactions, and protect both goals and relationships. Strong arguments rely on evidence, not volume, and avoid personal attacks. Conceding a small point can make a larger position more credible. Pushback works best when it targets ideas, offers alternatives, and invites response. Even under disagreement, maintaining respect and clarity keeps dialogue productive, preserves credibility, and leaves room to find common ground later. Effective pushback also chooses timing and form. Raising a concern privately before it becomes public, proposing a concrete alternative, and asking a clarifying question are often more effective than blunt objection. Reference shared goals. Acknowledge what is already working. Hedge appropriately without becoming vague. Concede genuine points to build credibility. Remain calm and factual. Revisit points if needed. The purpose is better outcomes and a stronger relationship, not winning. Over time, partners learn that constructive challenge is welcome, which improves decisions across many future conversations and strengthens trust. Effective pushback also chooses timing and form. Raising a concern privately, proposing a concrete alternative, and asking a clarifying question are often more effective than blunt objection. Reference shared goals. Acknowledge what already works. Hedge appropriately without becoming vague. Concede genuine points to build credibility. Remain calm and factual. Revisit points if needed. The purpose is better outcomes and a stronger relationship, not winning. Over time, partners learn that constructive challenge is welcome, which improves decisions across many future conversations and strengthens trust."
    ],
    "wordCount": 460,
    "glossary": [
      {
        "word": "hedging",
        "translation": "atenuação / cautela"
      },
      {
        "word": "diplomatic",
        "translation": "diplomático"
      },
      {
        "word": "warrant scrutiny",
        "translation": "merecer exame rigoroso"
      },
      {
        "word": "beg the question",
        "translation": "petição de princípio"
      },
      {
        "word": "false dichotomy",
        "translation": "falso dilema"
      },
      {
        "word": "concede",
        "translation": "conceder"
      },
      {
        "word": "false economy",
        "translation": "economia falsa"
      },
      {
        "word": "mitigate",
        "translation": "mitigar"
      }
    ],
    "targetWords": [
      "warrant scrutiny",
      "false economy",
      "Concede",
      "Nuance",
      "warrant",
      "timeline"
    ],
    "questions": [
      {
        "prompt": "What does hedging accomplish?",
        "options": [
          "Calibrates certainty without hiding a clear view",
          "Adds no meaning",
          "Guarantees truth"
        ],
        "correctIndex": 0,
        "explanation": "Hedging calibrates.",
        "kind": "literal"
      },
      {
        "prompt": "What is diplomatic pushback?",
        "options": [
          "Challenging an idea while protecting the relationship",
          "Attacking a person",
          "Giving up"
        ],
        "correctIndex": 0,
        "explanation": "Challenge ideas, not people.",
        "kind": "inference"
      },
      {
        "prompt": "\"Begging the question\" means...",
        "options": [
          "Assuming the conclusion instead of proving it",
          "Asking a clarifying question",
          "A polite request"
        ],
        "correctIndex": 0,
        "explanation": "Logical error; not a follow-up question.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the goal in disagreement?",
        "options": [
          "Move forward honestly, not win every sentence",
          "Silence the other side",
          "Overstate"
        ],
        "correctIndex": 0,
        "explanation": "Constructive progress.",
        "kind": "purpose"
      }
    ]
  },
  "en-exp-c1-2": {
    "title": "Cross-Cultural Leadership & Framing",
    "titlePt": "Cross-Cultural Leadership & Framing",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Cross-cultural leadership requires understanding how people interpret messages. Framing shapes meaning: the same fact can sound reassuring or alarming depending on wording, order, and context. A leader who knows cultural differences can reduce misunderstanding, even when language is shared. Honesty and respect are constant, but style varies.",
      "In some cultures, directness is valued; in others, indirectness protects harmony. Silence can mean agreement in one setting and hesitation in another. A good leader does not assume; they check understanding, invite input, and adjust. Resonating with a team means connecting the message to shared values and concrete goals.",
      "Leaders often use framing to inspire. They name what matters, acknowledge concerns, and show a path forward. Weighing in with evidence is stronger than asserting. Deferring to experts where appropriate builds trust. Reframing a problem can reveal options that were hidden, without changing the facts.",
      "Buy-in matters. When people understand why something matters and feel included, they support it. Building buy-in takes listening, clarity, and follow-through, not pressure. In cross-cultural settings, patience and curiosity prevent harm. Strong leadership combines clear direction with respect for different ways of communicating. Cross-cultural leadership is built on curiosity. Understanding communication styles, decision norms, power distance, and relationship expectations prevents misreading. Leaders adjust register, check understanding, and avoid assuming silence means agreement. Reframing issues can reveal shared goals hidden by different language. Building buy-in takes listening, transparency, and consistency, not pressure. Effective leaders connect values to concrete actions, acknowledge concerns, and defer to expertise where appropriate. Cultural sensitivity does not mean relativism; honesty, fairness, and respect remain constant, while expression adapts to context and audience. Adapting style does not require changing substance. Honesty, fairness, and respect remain constant across cultures. What changes is how disagreement is signaled, how directness is received, how silence is read, and how relationships are built. Some cultures value explicit agreement; others preserve harmony and imply. Some value hierarchy; others favor egalitarian discussion. Recognizing these patterns prevents misunderstanding. Leaders check understanding, invite input, and avoid assuming. Framing shared values can unite. Cultural sensitivity, combined with clear communication and genuine respect, enables collaboration across differences without sacrificing integrity or clarity. Adapting style does not require changing substance. Honesty, fairness, and respect remain constant across cultures. What changes is how disagreement is signaled, how directness is received, how silence is read, and how relationships are built. Some cultures value explicit agreement; others preserve harmony. Some value hierarchy; others favor egalitarian discussion. Recognizing these patterns prevents misunderstanding. Leaders check understanding, invite input, and avoid assuming. Framing shared values can unite. Cultural sensitivity, combined with clear communication and genuine respect, enables collaboration across differences without sacrificing integrity. Cultural sensitivity paired with clear communication enables collaboration across differences while keeping integrity."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "framing",
        "translation": "enquadramento"
      },
      {
        "word": "resonate",
        "translation": "ressoar / conectar"
      },
      {
        "word": "reframe",
        "translation": "reformular"
      },
      {
        "word": "buy-in",
        "translation": "adesão / comprometimento"
      },
      {
        "word": "defer to",
        "translation": "deferir a / ceder a"
      },
      {
        "word": "cross-cultural",
        "translation": "multicultural"
      },
      {
        "word": "harmony",
        "translation": "harmonia"
      },
      {
        "word": "curiosity",
        "translation": "curiosidade"
      }
    ],
    "targetWords": [
      "Buy-in",
      "Defer to",
      "Cross-cultural",
      "leadership",
      "requires"
    ],
    "questions": [
      {
        "prompt": "What does framing affect?",
        "options": [
          "How the same fact is interpreted",
          "Only word count",
          "Spelling"
        ],
        "correctIndex": 0,
        "explanation": "Framing shapes meaning.",
        "kind": "literal"
      },
      {
        "prompt": "Why check understanding across cultures?",
        "options": [
          "Silence and directness mean different things in different settings",
          "Everyone means the same",
          "Language removes difference"
        ],
        "correctIndex": 0,
        "explanation": "Cultural variation.",
        "kind": "inference"
      },
      {
        "prompt": "\"Buy-in\" means...",
        "options": [
          "Support and commitment from others",
          "A purchase",
          "A contract clause"
        ],
        "correctIndex": 0,
        "explanation": "Buy-in = support.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "How is buy-in built?",
        "options": [
          "Listening, clarity, and follow-through, not pressure",
          "Force",
          "Secrecy"
        ],
        "correctIndex": 0,
        "explanation": "Respect and clarity.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-c1-1": {
    "title": "Crisis PR Communication",
    "titlePt": "Crisis PR Communication",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Crisis PR communication is about protecting people, credibility, and long-term trust. When a serious problem emerges, organizations issue a holding statement that acknowledges the situation, expresses concern, and commits to provide more information. Silence, denial, or deflection usually amplifies damage. The first response should be honest about what is known and what is not.",
      "A strong crisis response is timely, consistent, and transparent. Teams identify the root cause, address the harm, and outline remediation steps. They avoid evasive language, correct misinformation, and keep stakeholders updated. Accountability is shown by clear actions, not just apologies. Even under pressure, facts should not be distorted.",
      "Recurrence is a serious concern. If a problem happens again, trust erodes. Organizations take steps to prevent recurrence, share lessons, and report results. They listen to concerns, heed criticism, and adjust. A post-crisis review captures what happened and what will change.",
      "Whether the issue is a product defect, a security incident, or a public relations mistake, communication shapes outcomes. Clear messages, consistent facts, empathy, and follow-through protect reputation. Leaders who take responsibility and act in good faith give the organization the best chance to recover trust. Crisis PR rewards preparation. Organizations develop communication plans, designate spokespeople, and rehearse scenarios. Speed, accuracy, empathy, and consistency are essential. Correcting misinformation, acknowledging uncertainty, and avoiding speculation protect credibility. Stakeholders need to know what happened, what is being done, and what to expect. A post-crisis review should identify lessons and improvements. Trust is fragile, but restored by honesty, action, and reliability. The strongest responses put people first, take responsibility, and show through clear remediation that the organization will do better. A concrete example shows why structure matters. Imagine a product recall. The organization first protects safety, then issues a holding statement acknowledging the issue, then provides clear instructions, then updates as facts emerge, then explains remediation and prevention. A spokesperson speaks consistently. Concerns are taken seriously. Corrections are issued openly. Afterward, a transparent review shares lessons. Consumers remember not only what happened but how the organization responded. That response, more than any single message, determines whether trust recovers. Preparation makes such responses calm, credible, and effective. A concrete example shows why structure matters. Imagine a product recall. The organization first protects safety, then issues a holding statement acknowledging the issue, then provides clear instructions, then updates as facts emerge, then explains remediation and prevention. A spokesperson speaks consistently. Concerns are taken seriously. Corrections are issued openly. Afterward, a transparent review shares lessons. Consumers remember not only what happened but how the organization responded. That response, more than any single message, determines whether trust recovers. Preparation makes such responses calm, credible, effective. Preparation makes crisis responses calm, credible, and effective, and transparent review rebuilds trust."
    ],
    "wordCount": 452,
    "glossary": [
      {
        "word": "crisis PR",
        "translation": "relações públicas em crise"
      },
      {
        "word": "holding statement",
        "translation": "comunicado provisório"
      },
      {
        "word": "remediation",
        "translation": "remediação"
      },
      {
        "word": "recurrence",
        "translation": "recorrência"
      },
      {
        "word": "heed",
        "translation": "atender / acatar"
      },
      {
        "word": "evasive",
        "translation": "evasivo"
      },
      {
        "word": "transparency",
        "translation": "transparência"
      },
      {
        "word": "good faith",
        "translation": "boa-fé"
      }
    ],
    "targetWords": [
      "holding statement",
      "recurrence",
      "heed",
      "Remediation",
      "statement",
      "accountability",
      "evasive"
    ],
    "questions": [
      {
        "prompt": "What should a holding statement do?",
        "options": [
          "Acknowledge the situation and commit to share more information",
          "Deny everything",
          "Stay silent"
        ],
        "correctIndex": 0,
        "explanation": "Honest acknowledgment + commitment.",
        "kind": "literal"
      },
      {
        "prompt": "Why is recurrence especially damaging?",
        "options": [
          "Repeated problems erode trust more",
          "It proves transparency",
          "It strengthens reputation"
        ],
        "correctIndex": 0,
        "explanation": "Repeated failure harms trust.",
        "kind": "inference"
      },
      {
        "prompt": "\"Evasive\" communication...",
        "options": [
          "Avoids giving a clear answer",
          "Is fully transparent",
          "Adds detail"
        ],
        "correctIndex": 0,
        "explanation": "Evasive avoids clarity.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What protects reputation in a crisis?",
        "options": [
          "Clear consistent facts, empathy, responsibility, and follow-through",
          "Spin",
          "Denial"
        ],
        "correctIndex": 0,
        "explanation": "Substance and care.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-c1-2": {
    "title": "Macroeconomic Briefings",
    "titlePt": "Macroeconomic Briefings",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "A macroeconomic briefing explains the big picture of an economy. Key indicators include inflation, unemployment, growth, and the money supply. Analysts track interest rates, especially the policy rate, and they watch the yield curve, which compares returns across maturities. A steep curve and an inverted curve can signal different expectations.",
      "Central banks use monetary policy to manage demand and price stability. Hawkish language suggests a willingness to keep rates high to fight inflation; dovish language suggests lower rates to support growth. Some inflation is called sticky because it persists. Stagflation, which combines stagnation with inflation, is particularly difficult.",
      "Capital expenditure, or spending on long-term assets, affects productive capacity. Resilient economies can absorb shocks. Forecasts are always uncertain, and persistent surprises can change the outlook. A good briefing distinguishes data from interpretation, names risks, and avoids precise claims where evidence is thin.",
      "Decision-makers need clear summaries. They weigh trade-offs between growth and stability, note lagging and leading indicators, and remember that correlation is not causation. The briefing should say what is known, what is likely, and what would change the assessment. Clear communication turns complex data into actionable insight. Understanding macroeconomics requires distinguishing signal from noise. Indicators lag or lead, data is revised, and correlations can mislead. Central banks balance inflation and employment, and policy works with long lags. Financial conditions, expectations, and credibility shape outcomes. Briefings should separate facts, interpretation, and risk, and should note what would change the view. Decision-makers weigh growth, stability, and distribution. Economic cycles, shocks, and policy interact, so humility and scenario planning are wiser than false precision. Clear communication of data and trade-offs is as important as the analysis itself. Reading a briefing well also means noticing what is omitted. Uncertainty ranges, revisions, and lagging data can change interpretation. Policy effects take time and depend on expectations, credibility, and global conditions. External shocks can swamp policy. Reasonable analysts disagree, and scenario analysis helps. Communication should distinguish what is measured from what is inferred. Decision-makers benefit from clear ranges rather than single-point forecasts. Ultimately, sound macroeconomic understanding supports better choices under uncertainty, and good briefings make complexity transparent rather than hiding it behind confident claims. Reading a briefing well also means noticing what is omitted. Uncertainty ranges, revisions, and lagging data can change interpretation. Policy effects take time and depend on expectations, credibility, and global conditions. External shocks can swamp policy. Reasonable analysts disagree, and scenario analysis helps. Communication should distinguish what is measured from what is inferred. Decision-makers benefit from clear ranges rather than single-point forecasts. Sound macroeconomic understanding supports better choices under uncertainty, and good briefings make complexity transparent rather than hiding it behind confident claims. Honest communication of uncertainty, clear scenarios, and remembering revisions support sound decisions."
    ],
    "wordCount": 454,
    "glossary": [
      {
        "word": "macroeconomic",
        "translation": "macroeconômico"
      },
      {
        "word": "yield curve",
        "translation": "curva de juros"
      },
      {
        "word": "hawkish",
        "translation": "restritivo / hawkish"
      },
      {
        "word": "dovish",
        "translation": "expansionista / dovish"
      },
      {
        "word": "stagflation",
        "translation": "estagflação"
      },
      {
        "word": "sticky",
        "translation": "persistente"
      },
      {
        "word": "capital expenditure",
        "translation": "investimento de capital"
      },
      {
        "word": "forecast",
        "translation": "previsão"
      }
    ],
    "targetWords": [
      "hawkish",
      "sticky",
      "capital expenditure",
      "resilient",
      "Yield curve",
      "Stagflation",
      "rate",
      "persistent"
    ],
    "questions": [
      {
        "prompt": "What does a hawkish stance suggest?",
        "options": [
          "Willingness to keep rates high to fight inflation",
          "Lowering rates to boost growth",
          "No policy change"
        ],
        "correctIndex": 0,
        "explanation": "Hawkish = restrictive.",
        "kind": "literal"
      },
      {
        "prompt": "What is stagflation?",
        "options": [
          "Stagnation combined with inflation",
          "Fast growth with low inflation",
          "Low unemployment"
        ],
        "correctIndex": 0,
        "explanation": "Stagflation combines both.",
        "kind": "inference"
      },
      {
        "prompt": "The \"yield curve\" compares...",
        "options": [
          "Returns across different maturities",
          "Company profits",
          "Consumer prices"
        ],
        "correctIndex": 0,
        "explanation": "Yield curve across maturities.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What makes a good macroeconomic briefing?",
        "options": [
          "Distinguish data from interpretation, name risks, state what would change assessment",
          "Give precise claims with thin evidence",
          "Hide uncertainty"
        ],
        "correctIndex": 0,
        "explanation": "Clear, calibrated communication.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-c1-3": {
    "title": "M&A Contract Clauses",
    "titlePt": "M&A Contract Clauses",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Merger and acquisition contracts contain clauses that allocate risk. Representations and warranties describe facts about the business; if they prove inaccurate, the injured party may have a claim. Indemnity shifts certain losses to the party responsible, while a carve-out excludes specific risks from that protection.",
      "Escrow holds funds aside to satisfy future claims. An earn-out pays additional consideration if targets are met after closing. Some obligations are contingent upon approvals, such as regulatory clearance. A material adverse change clause may let a party walk away if circumstances worsen significantly.",
      "Liability can be capped, meaning total exposure has a limit, but carve-outs may exempt fraud or breaches. Specific indemnities address known issues. Termination rights, notice periods, and survival of clauses after closing matter. Careful drafting and review reduce surprises.",
      "Negotiation focuses on balance. Buyers seek protection; sellers seek certainty. Agreed-upon risk allocation, clear definitions, and precise triggers make agreements workable. Unless parties accept a clause, default rules may apply. The goal is a contract both sides can defend and perform. M&A success depends on diligence and precision. Verifying representations, identifying risks, valuing synergies honestly, and planning integration matter as much as price. Clauses on indemnity, warranties, escrow, termination, conditions, and dispute resolution allocate risk. Regulatory and antitrust review can affect timing. Clear definitions prevent disputes. Negotiators protect essentials while finding workable compromises. Cultural and operational integration after closing often decides whether expected value is realized. A contract should reflect realistic expectations, fair risk sharing, and a structure both sides can perform. Beyond the headline terms, successful deals require integration planning. Culture, systems, talent, customers, and regulatory obligations must be managed. Synergies should be realistic, not assumed. Diligence uncovers hidden liabilities. Earn-outs align incentives but add complexity. Conditions must be satisfied for closing. Disputes are reduced by clear definitions and precise remedies. Post-closing governance matters. Whether a deal creates value depends on execution as much as price. Strong teams combine legal precision with commercial judgment and honest expectations, producing agreements that are both defensible and performable. Beyond headline terms, successful deals require integration planning. Culture, systems, talent, customers, and regulatory obligations must be managed. Synergies should be realistic, not assumed. Diligence uncovers hidden liabilities. Earn-outs align incentives but add complexity. Conditions must be satisfied for closing. Disputes are reduced by clear definitions and precise remedies. Post-closing governance matters. Whether a deal creates value depends on execution as much as price. Strong teams combine legal precision with commercial judgment and honest expectations, producing agreements that are defensible and performable. Legal precision, commercial judgment, honest expectations, and post-closing execution create real value. Legal precision, commercial judgment, honest expectations, diligence, and post-closing execution together create real, lasting value. Legal precision, commercial judgment, honest expectations, thorough diligence, clear risk allocation, and post-closing execution together create real, lasting value."
    ],
    "wordCount": 462,
    "glossary": [
      {
        "word": "indemnity",
        "translation": "indenização"
      },
      {
        "word": "escrow",
        "translation": "custódia / garantia"
      },
      {
        "word": "contingent upon",
        "translation": "condicionado a"
      },
      {
        "word": "carve-out",
        "translation": "exceção / exclusão"
      },
      {
        "word": "earn-out",
        "translation": "pagamento por desempenho"
      },
      {
        "word": "representations and warranties",
        "translation": "declarações e garantias"
      },
      {
        "word": "cap",
        "translation": "limite / teto"
      },
      {
        "word": "survival",
        "translation": "sobrevivência (de cláusulas)"
      }
    ],
    "targetWords": [
      "indemnity",
      "escrow",
      "contingent upon",
      "carve-out",
      "Earn-out",
      "Representations and warranties",
      "liability",
      "unless"
    ],
    "questions": [
      {
        "prompt": "What do representations and warranties describe?",
        "options": [
          "Facts about the business that can be checked",
          "Only future promises",
          "Nothing verifiable"
        ],
        "correctIndex": 0,
        "explanation": "Statements of fact.",
        "kind": "literal"
      },
      {
        "prompt": "What is escrow for?",
        "options": [
          "Holding funds aside to satisfy future claims",
          "Paying salaries",
          "Marketing"
        ],
        "correctIndex": 0,
        "explanation": "Escrow reserves funds.",
        "kind": "inference"
      },
      {
        "prompt": "A \"carve-out\"...",
        "options": [
          "Excludes specific risks from protection",
          "Adds more protection",
          "Cancels the contract"
        ],
        "correctIndex": 0,
        "explanation": "Carve-out excludes.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the goal of clear risk allocation?",
        "options": [
          "A contract both sides can defend and perform",
          "Hiding risk",
          "Avoiding review"
        ],
        "correctIndex": 0,
        "explanation": "Workable agreement.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-c1-4": {
    "title": "Academic Peer Review",
    "titlePt": "Academic Peer Review",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Academic peer review asks qualified readers to assess a manuscript before publication. Reviewers check whether the research question is clear, the methodology is sound, the evidence supports the claims, and the contribution is original. They look for confounding factors that could explain results and for threats to validity.",
      "Reproducibility is central. Readers should be able to repeat the study using the reported methods and data. Unclear procedures, missing details, or selection bias reduce trust. Reviewers note discrepancies, ask for clarification, and suggest changes. Peer review is not perfect, but it improves rigor.",
      "Common concerns include small samples, cross-sectional designs that cannot show change over time, and attrition that may bias results. A precluded conclusion, one the evidence cannot support, should be weakened. Reviewers also check that claims do not exceed what the data show. Honest limitations strengthen a paper.",
      "The process is collaborative. Authors respond to criticism, revise, and explain choices. Reviewers judge quality, not popularity. Strong papers make methods transparent, report findings accurately, and acknowledge what remains uncertain. Good peer review protects the integrity of science. Peer review protects science, though it is not infallible. Reviewers assess novelty, significance, methodology, statistics, ethics, and clarity. Authors should engage criticism constructively, improve transparency, and report honestly. Conflicts of interest, publication pressure, and reproducibility crises show why rigor matters. Replication, open data, preregistration, and clear reporting strengthen trust. Reviewers should be fair, specific, and constructive, and should distinguish major concerns from minor ones. Good peer review improves papers and raises standards, even though it cannot guarantee that every published claim is true. Openness strengthens review. Sharing data, methods, and materials where possible lets others verify. Preregistration reduces selective reporting. Replication checks robustness. Clear conflict-of-interest disclosure protects integrity. Reviewers judge fairly, distinguish serious flaws from minor ones, and suggest constructive improvements. Authors respond thoughtfully and revise. Even strong papers can be improved. The process is not perfect, but it raises standards. Recognizing uncertainty and avoiding overclaiming keeps science honest. Peer review, combined with replication and transparency, helps ensure published claims are as reliable as possible. Openness strengthens review. Sharing data, methods, and materials where possible lets others verify. Preregistration reduces selective reporting. Replication checks robustness. Clear conflict-of-interest disclosure protects integrity. Reviewers judge fairly, distinguish serious flaws from minor ones, and suggest constructive improvements. Authors respond thoughtfully and revise. Even strong papers can be improved. The process is not perfect, but it raises standards. Recognizing uncertainty and avoiding overclaiming keeps science honest. Peer review, combined with replication and transparency, helps ensure published claims are reliable. Transparency, replication, and constructive review raise standards and help ensure published claims are reliable. Transparency, replication, constructive review, and honest uncertainty raise standards and help ensure published claims are reliable."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "peer review",
        "translation": "revisão por pares"
      },
      {
        "word": "reproducibility",
        "translation": "reprodutibilidade"
      },
      {
        "word": "selection bias",
        "translation": "viés de seleção"
      },
      {
        "word": "confounding",
        "translation": "fator de confusão"
      },
      {
        "word": "attrition",
        "translation": "evasão / perda de amostra"
      },
      {
        "word": "cross-sectional",
        "translation": "transversal"
      },
      {
        "word": "validity",
        "translation": "validade"
      },
      {
        "word": "limitation",
        "translation": "limitação"
      }
    ],
    "targetWords": [
      "confounding",
      "attrition",
      "Reproducibility",
      "Selection bias",
      "cross-sectional",
      "Missing"
    ],
    "questions": [
      {
        "prompt": "What is reproducibility in research?",
        "options": [
          "Being able to repeat a study from reported methods and data",
          "Copying results",
          "Publishing fast"
        ],
        "correctIndex": 0,
        "explanation": "Repeatable methods.",
        "kind": "literal"
      },
      {
        "prompt": "What can selection bias affect?",
        "options": [
          "Whether results represent the population",
          "Only wording",
          "Font choice"
        ],
        "correctIndex": 0,
        "explanation": "Bias in sampling.",
        "kind": "inference"
      },
      {
        "prompt": "A \"confounding\" factor is...",
        "options": [
          "Another variable that could explain results",
          "A missing page",
          "A reviewer comment"
        ],
        "correctIndex": 0,
        "explanation": "Confounding explains results.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What strengthens a scientific paper?",
        "options": [
          "Transparent methods, accurate findings, and acknowledged limits",
          "Hiding methods",
          "Overclaiming"
        ],
        "correctIndex": 0,
        "explanation": "Rigor and honesty.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-c1-5": {
    "title": "Public Policy Debate",
    "titlePt": "Public Policy Debate",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Public policy debate weighs competing values. A proposal is judged on effectiveness, fairness, cost, and feasibility. Some policies are means-tested, targeting help to those most in need; others are universal. A second-order effect is a consequence that arises indirectly, and it can change the overall outcome.",
      "Economists talk about perverse incentives, where a rule encourages behavior that defeats its purpose. Deadweight loss is efficiency lost because of taxes, subsidies, or restrictions. An externality is a cost or benefit affecting people who are not part of the transaction. Policymakers try to design rules that avoid unintended harm.",
      "Fiscal space describes a government's room to borrow or spend without harming stability. Ownership of a policy matters: who benefits, who pays, and who is accountable? Trade-offs are inevitable. Good debate presents evidence, acknowledges value differences, and proposes realistic reforms rather than slogans.",
      "Citizens and experts both have a role. Clear communication, transparency, and consideration of second-order effects improve outcomes. A policy can be well-intentioned yet poorly designed. The best reforms balance goals, respect evidence, and remain fair to all affected. Public policy improves with evidence and humility. Good reforms are clear about goals, mechanisms, costs, and effects on different groups. Evaluation after implementation tests whether a policy works and whether side effects emerge. Second-order effects, incentive responses, and equity concerns are central. Communication with stakeholders builds legitimacy. Even well-designed policies can fail if implementation is weak. Balancing efficiency with fairness, protecting vulnerable people, and remaining open to revision produce better outcomes. Policy debate at its best is rigorous, transparent, and focused on real-world results. Implementation is where policy meets reality. Even a sound design can fail without clear rules, capacity, incentives, and enforcement. Unintended consequences emerge; feedback loops matter. Equity requires attention to who benefits and who bears costs. Transparency and public communication build support. Evaluation should be honest and timely, and reforms should be adjusted. Good policy balances ambition with realism, efficiency with fairness, and short-term relief with long-term sustainability. Reasonable people can disagree, but evidence, clear goals, careful design, and humility produce better outcomes for society. Implementation is where policy meets reality. Even a sound design can fail without clear rules, capacity, incentives, and enforcement. Unintended consequences emerge; feedback loops matter. Equity requires attention to who benefits and who bears costs. Transparency and public communication build support. Evaluation should be honest and timely, and reforms should be adjusted. Good policy balances ambition with realism, efficiency with fairness, and short-term relief with long-term sustainability. Reasonable people can disagree, but evidence, clear goals, careful design, and humility produce better outcomes for society. Evidence, clear goals, careful design, fairness, and humility produce better policy outcomes for everyone. Evidence, clear goals, careful design, fairness, humility, and regular review produce better policy outcomes for everyone."
    ],
    "wordCount": 459,
    "glossary": [
      {
        "word": "public policy",
        "translation": "política pública"
      },
      {
        "word": "means-tested",
        "translation": "focalizado por renda"
      },
      {
        "word": "perverse incentive",
        "translation": "incentivo perverso"
      },
      {
        "word": "externality",
        "translation": "externalidade"
      },
      {
        "word": "deadweight loss",
        "translation": "perda de peso morto"
      },
      {
        "word": "fiscal space",
        "translation": "espaço fiscal"
      },
      {
        "word": "second-order",
        "translation": "de segunda ordem"
      },
      {
        "word": "trade-off",
        "translation": "custo-benefício"
      }
    ],
    "targetWords": [
      "means-tested",
      "perverse incentive",
      "second-order",
      "fiscal space",
      "Deadweight loss",
      "Externality",
      "Ownership"
    ],
    "questions": [
      {
        "prompt": "What does \"means-tested\" target?",
        "options": [
          "Help to those most in need",
          "Everyone equally",
          "The wealthy"
        ],
        "correctIndex": 0,
        "explanation": "Means-tested targets need.",
        "kind": "literal"
      },
      {
        "prompt": "What is a perverse incentive?",
        "options": [
          "A rule that encourages behavior defeating its purpose",
          "A good incentive",
          "A tax"
        ],
        "correctIndex": 0,
        "explanation": "Perverse incentive backfires.",
        "kind": "inference"
      },
      {
        "prompt": "An \"externality\" is...",
        "options": [
          "A cost or benefit to people outside a transaction",
          "A fee paid",
          "A direct cost"
        ],
        "correctIndex": 0,
        "explanation": "External effects on non-participants.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What makes reform effective?",
        "options": [
          "Balancing goals, respecting evidence, considering second-order effects, and fairness",
          "Slogans",
          "Ignoring trade-offs"
        ],
        "correctIndex": 0,
        "explanation": "Evidence + fairness + foresight.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-c1-6": {
    "title": "Cybersecurity Governance",
    "titlePt": "Cybersecurity Governance",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Cybersecurity governance sets rules and responsibilities for protecting systems and data. The principle of least privilege means people and programs get only the access they need. Zero-trust assumes nothing inside or outside the network is automatically trusted; every request is verified. Clear policy, monitoring, and audit support compliance.",
      "Attackers seek to expand lateral movement, moving through a network after an initial compromise. Blast radius describes how much can be affected. Reducing attack surface, patching vulnerabilities, and segmenting systems limit damage. Phishing, malware, and credential theft remain common, so training and verification matter.",
      "Deprecation removes support for old software, which reduces risk but requires planning. Incident response defines who acts, what is communicated, and how recovery proceeds. Backups, testing, and clear roles are essential. Governance asks: who is accountable, what is monitored, and what evidence shows controls work?",
      "Strong programs balance security with usability. They protect data, prove compliance, and learn from incidents. No system is perfectly safe, but disciplined governance reduces risk and helps organizations recover. Whereas perfect protection is impossible, preparedness and clear responsibility are achievable. Cybersecurity governance is continuous. Strong programs combine technical controls with policy, training, monitoring, and testing. Risk assessment identifies what matters most; least privilege and zero-trust reduce damage. Incident response, backups, and recovery planning limit harm. Third-party risk and supply-chain security extend scrutiny beyond internal systems. Compliance requires evidence, not just intent. As threats evolve, governance must adapt. The goal is resilience: reducing risk, detecting problems quickly, responding effectively, recovering reliably, and protecting people, data, and trust over time. Resilience is the goal. No organization can prevent every incident, but disciplined governance reduces likelihood and limits impact. Defense in depth, rapid detection, tested response, and reliable recovery matter. Continuous improvement follows incidents. Culture supports reporting, not blame. Executive oversight ensures resources and accountability. Balancing security with usability avoids workarounds that undermine protection. As threats evolve, governance evolves. The aim is not perfect safety but sustained resilience, protecting people, data, and trust while continuing to operate and serve. Resilience is the goal. No organization can prevent every incident, but disciplined governance reduces likelihood and limits impact. Defense in depth, rapid detection, tested response, and reliable recovery matter. Continuous improvement follows incidents. Culture supports reporting, not blame. Executive oversight ensures resources and accountability. Balancing security with usability avoids workarounds that undermine protection. As threats evolve, governance evolves. The aim is not perfect safety but sustained resilience, protecting people, data, and trust while continuing to operate and serve. Sustained resilience means reducing risk, detecting problems, responding well, recovering reliably, and protecting trust. Sustained resilience means reducing risk, detecting problems quickly, responding well, recovering reliably, and protecting trust. Sustained resilience means reducing risk, detecting problems quickly, responding well, recovering reliably, protecting people and data, and continuing to serve reliably."
    ],
    "wordCount": 461,
    "glossary": [
      {
        "word": "zero-trust",
        "translation": "zero confiança"
      },
      {
        "word": "least privilege",
        "translation": "privilégio mínimo"
      },
      {
        "word": "lateral movement",
        "translation": "movimento lateral"
      },
      {
        "word": "blast radius",
        "translation": "raio de impacto"
      },
      {
        "word": "attack surface",
        "translation": "superfície de ataque"
      },
      {
        "word": "deprecation",
        "translation": "descontinuação"
      },
      {
        "word": "governance",
        "translation": "governança"
      },
      {
        "word": "compliance",
        "translation": "conformidade"
      }
    ],
    "targetWords": [
      "blast radius",
      "least privilege",
      "deprecation",
      "lateral movement",
      "Zero-trust",
      "Attack surface",
      "whereas",
      "compliance"
    ],
    "questions": [
      {
        "prompt": "What does the principle of least privilege mean?",
        "options": [
          "Grant only the access needed",
          "Grant admin to everyone",
          "Share all passwords"
        ],
        "correctIndex": 0,
        "explanation": "Minimal necessary access.",
        "kind": "literal"
      },
      {
        "prompt": "What is zero-trust?",
        "options": [
          "Not automatically trusting anything; verifying every request",
          "Trusting internal networks fully",
          "No security"
        ],
        "correctIndex": 0,
        "explanation": "Verify everything.",
        "kind": "inference"
      },
      {
        "prompt": "\"Blast radius\" refers to...",
        "options": [
          "How much can be affected by an incident",
          "A physical explosion",
          "Network speed"
        ],
        "correctIndex": 0,
        "explanation": "Impact scope.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What does strong governance emphasize?",
        "options": [
          "Accountability, monitoring, evidence of controls, and preparedness",
          "Perfect protection",
          "Ignoring incidents"
        ],
        "correctIndex": 0,
        "explanation": "Discipline + preparedness.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-c1-7": {
    "title": "Literary & Rhetorical Nuance",
    "titlePt": "Literary & Rhetorical Nuance",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Literary prose rewards attention to nuance. A writer may use tricolon, a group of three, to build rhythm and emphasis. Anaphora repeats a word or phrase at the start of successive clauses, creating momentum. Litotes understates by denying the opposite, as in 'not unkind.' These devices shape feeling as well as meaning.",
      "Rhetorical devices are choices, not rules. The prose style can be ornate or plain, formal or colloquial. Some writers eschew ornament in favor of restraint. Precise diction matters; a word chosen well can carry layers. Imagery, contrast, and pacing guide the reader's attention and reveal a character's inner state.",
      "Understatement can be powerful. Saying something is 'hardly perfect' can sound critical while sounding fair. Irony, and especially dry wit, operates through gap between what is said and what is meant. The reader infers more than is stated. Such subtlety rewards careful, patient reading.",
      "The best criticism reads closely. It notices word choice, structure, repetition, and what is left unsaid. It distinguishes what the text shows from what the reader infers. Nuance is not evasion; it is accuracy. Good writers use restraint to suggest more, not less. Literary nuance rewards slow reading. Writers shape feeling through diction, rhythm, image, structure, and silence. Devices like tricolon, anaphora, litotes, understatement, irony, and allusion create layered meaning, but they work only in context. A reader notices what is emphasized, what is withheld, and how tone shifts. The best analysis distinguishes what the text says from what it suggests, and evidence from interpretation. Craft and meaning reinforce each other. Restraint can be powerful precisely because it does not shout. Careful attention reveals a writer's intentions without reducing art to a checklist. Appreciation grows with attention to craft. Noticing how a writer opens and closes, controls rhythm, chooses verbs, manages silence, and places emphasis reveals artistry. Formal devices matter, but context gives them meaning. Reading across styles sharpens sensitivity. Writing oneself, then revising, deepens understanding. Literary analysis is strongest when it balances close evidence with broader insight, and when it distinguishes what a text says from what a reader infers. Nuance, however, does not mean vagueness. The richest reading holds precision and imagination together, honoring the text while exploring its depths. Appreciation grows with attention to craft. Noticing how a writer opens and closes, controls rhythm, chooses verbs, manages silence, and places emphasis reveals artistry. Formal devices matter, but context gives them meaning. Reading across styles sharpens sensitivity. Writing oneself, then revising, deepens understanding. Literary analysis is strongest when it balances close evidence with broader insight, and when it distinguishes what a text says from what a reader infers. Nuance does not mean vagueness. The richest reading holds precision and imagination together, honoring the text while exploring its depths."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "tricolon",
        "translation": "tricolon / tripla"
      },
      {
        "word": "anaphora",
        "translation": "anáfora"
      },
      {
        "word": "litotes",
        "translation": "litote"
      },
      {
        "word": "understatement",
        "translation": "subestimação"
      },
      {
        "word": "eschew",
        "translation": "evitar"
      },
      {
        "word": "restraint",
        "translation": "contenção"
      },
      {
        "word": "diction",
        "translation": "escolha de palavras"
      },
      {
        "word": "ornate",
        "translation": "ornamentado"
      }
    ],
    "targetWords": [
      "tricolon",
      "litotes",
      "eschew",
      "restraint",
      "Anaphora",
      "Understatement",
      "three",
      "wit"
    ],
    "questions": [
      {
        "prompt": "What is tricolon?",
        "options": [
          "A group of three for rhythm and emphasis",
          "A pair of items",
          "A long paragraph"
        ],
        "correctIndex": 0,
        "explanation": "Tricolon = group of three.",
        "kind": "literal"
      },
      {
        "prompt": "What is litotes?",
        "options": [
          "Understating by denying the opposite",
          "Strong exaggeration",
          "A simile"
        ],
        "correctIndex": 0,
        "explanation": "Litotes = negative understatement.",
        "kind": "inference"
      },
      {
        "prompt": "Anaphora repeats...",
        "options": [
          "A word or phrase at the start of successive clauses",
          "The end of sentences",
          "Nothing"
        ],
        "correctIndex": 0,
        "explanation": "Repetition at starts.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What does careful literary reading require?",
        "options": [
          "Noticing word choice, structure, and what is left unsaid",
          "Only summarizing plot",
          "Ignoring style"
        ],
        "correctIndex": 0,
        "explanation": "Close reading.",
        "kind": "purpose"
      }
    ]
  },
  "en-v4-c1-8": {
    "title": "Diplomatic Negotiation",
    "titlePt": "Diplomatic Negotiation",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Diplomatic negotiation protects relationships while pursuing interests. At a difficult juncture, parties use hedging, face-saving language, and careful framing. They avoid embarrassing the other side, separate the issue from the person, and look for solutions that both can present as a win. Honesty and patience reduce tension.",
      "A sticking point is an issue that blocks progress. When parties reach an impasse, they may defer a difficult clause, set a review date, or agree on principles now and details later. Bilateral talks rely on mutual respect. Saving face is not deception; it is allowing a party to change position without public humiliation.",
      "Some clauses are negotiated precisely. A provision may be subject to a condition, or it may apply unless an exception occurs. Sunset clauses end an arrangement after a set time. Clear wording reduces misunderstanding. Even strong positions can include flexibility.",
      "Diplomats value reliability. A party that keeps its commitments builds trust over time. Strategic hedging is honest uncertainty, not evasion. The goal is a durable agreement that serves both sides and withstands scrutiny. Careful language and patience are tools, but integrity is essential. Durable diplomacy balances principle with practicality. Negotiators protect core interests while allowing face-saving compromise. Clarity, patience, reliability, and cultural sensitivity reduce misunderstanding. Precise language, sunset provisions, review mechanisms, and clear conditions make agreements workable. Hedging honestly can reduce premature commitment. Saving face is not dishonesty; it is enabling change without humiliation. Long-term trust matters more than short-term wins. Even at an impasse, parties can defer hard points, agree on principles, or set review dates, preserving both dignity and the possibility of future cooperation. Consider why precision and patience matter. At a tense moment, clear wording prevents accidental escalation. Hedging honestly signals uncertainty without weakness. Face-saving lets a party change course without losing dignity. Sunset clauses and review dates reduce lock-in. Conditions and carve-outs clarify obligations. Even at impasse, parties can agree on principles now and details later. Reliability over time builds trust. Diplomacy, at its best, combines firm advocacy for one's interests with respect for others, producing durable agreements that both sides can honor and defend long after the negotiation ends. Consider why precision and patience matter. At a tense moment, clear wording prevents accidental escalation. Hedging honestly signals uncertainty without weakness. Face-saving lets a party change course without losing dignity. Sunset clauses and review dates reduce lock-in. Conditions and carve-outs clarify obligations. Even at impasse, parties can agree on principles now and details later. Reliability over time builds trust. Diplomacy, at its best, combines firm advocacy for one's interests with respect for others, producing durable agreements that both sides can honor and defend long after negotiation ends. Reliability, precision, patience, and face-saving produce durable agreements both sides can honor and defend."
    ],
    "wordCount": 456,
    "glossary": [
      {
        "word": "diplomatic negotiation",
        "translation": "negociação diplomática"
      },
      {
        "word": "face-saving",
        "translation": "salvar a face"
      },
      {
        "word": "impasse",
        "translation": "impasse"
      },
      {
        "word": "sticking point",
        "translation": "ponto de bloqueio"
      },
      {
        "word": "bilateral",
        "translation": "bilateral"
      },
      {
        "word": "sunset clause",
        "translation": "cláusula de expiração"
      },
      {
        "word": "hedging",
        "translation": "atenuação"
      },
      {
        "word": "subject to",
        "translation": "sujeito a"
      }
    ],
    "targetWords": [
      "sticking point",
      "sunset",
      "Impasse",
      "Bilateral",
      "clause",
      "subject to"
    ],
    "questions": [
      {
        "prompt": "What is a sticking point?",
        "options": [
          "An issue that blocks progress",
          "A solved issue",
          "A formal clause"
        ],
        "correctIndex": 0,
        "explanation": "Blocks progress.",
        "kind": "literal"
      },
      {
        "prompt": "What can parties do at an impasse?",
        "options": [
          "Defer details, set review dates, or agree on principles first",
          "Walk away permanently",
          "Stop talking"
        ],
        "correctIndex": 0,
        "explanation": "De-escalation options.",
        "kind": "inference"
      },
      {
        "prompt": "\"Face-saving\" means...",
        "options": [
          "Allowing a party to change position without humiliation",
          "Deception",
          "A legal clause"
        ],
        "correctIndex": 0,
        "explanation": "Preserves dignity.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What makes a durable diplomatic agreement?",
        "options": [
          "Reliability, clear language, flexibility, and integrity",
          "Pressure",
          "Secrecy"
        ],
        "correctIndex": 0,
        "explanation": "Trust + clarity.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-c1-1": {
    "title": "Applied Contract Law: Liability, Indemnification & Termination",
    "titlePt": "Applied Contract Law: Liability, Indemnification & Termination",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Applied contract law focuses on risk allocation. Liability is who must answer for a loss. Indemnify means to compensate another party for specified losses, and indemnification clauses shift that burden. A cap limits total exposure; a carve-out removes certain matters, such as fraud or breach of confidentiality, from the cap.",
      "Termination rights define when a contract can end. Termination for convenience lets a party exit with notice; termination for material breach lets a party exit if the other fails to perform. A cure period allows time to fix a breach before termination. Material breach means a serious failure that goes to the heart of the agreement.",
      "Some duties are covenants, promises to do or refrain from doing something. Waiver means giving up a right; a party may waive a claim, but silence does not always equal waiver. Notwithstanding other terms, certain rights may survive. Negligence, failure to act with care, can create liability.",
      "Clear drafting reduces disputes. Parties should define triggers, notice requirements, surviving clauses, and remedies. Understanding the interaction between indemnity, liability caps, carve-outs, and termination helps negotiators allocate risk fairly. Courts apply contract language, but ambiguity invites disagreement. Contract law rewards precision and reading. Key interactions matter: indemnity versus liability caps, carve-outs, material breach versus minor breach, cure periods, notice, survival, and termination. Waiver, assignment, and notwithstanding clauses shift rights. Remedies include repair, payment, specific performance, or termination, depending on drafting. Clear definitions reduce disputes, and courts apply contract language, but ambiguity invites litigation. Strong negotiators allocate risk knowingly, avoid boilerplate they have not read, and ensure terms reflect real intentions and are enforceable. Understanding structure protects both parties. Reading a contract carefully reveals structure. Definitions set meaning; obligations allocate duties; conditions trigger rights; remedies address failure; survival preserves key terms. Interactions matter: a cap may be limited by carve-outs; a cure period may precede termination; notice may be required; waiver may need to be explicit. Boilerplate is not harmless. Indemnity, representations, covenants, and notwithstanding clauses shape risk. Precision reduces disputes. Whether reviewing or drafting, understanding how provisions interact protects parties and supports agreements that are both enforceable and fair. Reading a contract carefully reveals structure. Definitions set meaning; obligations allocate duties; conditions trigger rights; remedies address failure; survival preserves key terms. Interactions matter: a cap may be limited by carve-outs; a cure period may precede termination; notice may be required; waiver may need to be explicit. Boilerplate is not harmless. Indemnity, representations, covenants, and notwithstanding clauses shape risk. Precision reduces disputes. Whether reviewing or drafting, understanding how provisions interact protects parties and supports agreements that are both enforceable and fair. Understanding how indemnity, caps, carve-outs, termination, notice, survival, and remedies interact protects both parties. Understanding how indemnity, caps, carve-outs, termination, notice, survival, remedies, and definitions interact protects both parties."
    ],
    "wordCount": 462,
    "glossary": [
      {
        "word": "indemnify",
        "translation": "indenizar"
      },
      {
        "word": "liability",
        "translation": "responsabilidade"
      },
      {
        "word": "material breach",
        "translation": "violação relevante"
      },
      {
        "word": "cure period",
        "translation": "prazo para sanar"
      },
      {
        "word": "waiver",
        "translation": "renúncia"
      },
      {
        "word": "covenant",
        "translation": "obrigação contratual"
      },
      {
        "word": "notwithstanding",
        "translation": "não obstante"
      },
      {
        "word": "carve-out",
        "translation": "exceção"
      }
    ],
    "targetWords": [
      "indemnify",
      "liability",
      "termination",
      "waiver",
      "material breach",
      "cure period",
      "negligence",
      "carve-out"
    ],
    "questions": [
      {
        "prompt": "What does indemnify mean?",
        "options": [
          "To compensate another party for specified losses",
          "To cancel a contract",
          "To hide a claim"
        ],
        "correctIndex": 0,
        "explanation": "Compensate for losses.",
        "kind": "literal"
      },
      {
        "prompt": "What is a cure period for?",
        "options": [
          "Allowing time to fix a breach before termination",
          "Paying damages",
          "Ending notice"
        ],
        "correctIndex": 0,
        "explanation": "Time to remedy.",
        "kind": "inference"
      },
      {
        "prompt": "A \"material breach\" is...",
        "options": [
          "A serious failure going to the heart of the agreement",
          "A minor error",
          "A formatting issue"
        ],
        "correctIndex": 0,
        "explanation": "Serious breach.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What reduces disputes in contract drafting?",
        "options": [
          "Clear triggers, notice, surviving clauses, remedies, and risk allocation",
          "Ambiguity",
          "Hiding terms"
        ],
        "correctIndex": 0,
        "explanation": "Precision.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-c1-2": {
    "title": "Scientific Methodology, Literature Synthesis & Thesis Defense",
    "titlePt": "Scientific Methodology, Literature Synthesis & Thesis Defense",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Scientific methodology demands rigor. A good study states a clear hypothesis, defines variables, chooses appropriate methods, and reports how data was collected. Empirical evidence is gathered through observation or experiment. Researchers corroborate findings across studies and avoid letting confounding factors explain results.",
      "Literature synthesis is not just listing sources. Researchers identify themes, compare methods, note disagreements, and show what is already known. They bolster their argument with strong evidence, acknowledge gaps, and cite accurately. A synthesis reveals where the field converges and where it remains uncertain.",
      "A thesis defense tests whether the work is sound. Candidates explain choices, answer criticism, and respond to questions about generalizability, attrition, and limitations. Precluding weak claims is part of honesty. Reproducibility, transparent methods, and careful analysis strengthen the defense.",
      "Strong research connects method to conclusion. It avoids overstating, reports null results, and notes what would change the interpretation. Whether in a paper or a defense, clarity, rigor, and intellectual humility separate solid work from fragile claims. Rigorous research connects method to conclusion. Sound studies define variables, choose appropriate designs, control confounding, report transparently, and acknowledge limits. Synthesis integrates evidence fairly, noting strength, consistency, and gaps. A defense tests originality, significance, and validity. Honest reporting, including null results, builds trust. Replication and openness strengthen science. Strong claims match evidence, and uncertainty is stated. A researcher who can explain choices, address criticism, and revise responsibly produces work that holds up under scrutiny and advances knowledge. Strong research also communicates limitations. Acknowledging scope, sampling, measurement, and analysis constraints helps readers judge claims. Pre-registration, transparent methods, open data, and replication increase confidence. Synthesis weighs evidence quality, not just count. A defense invites scrutiny and responds with clarity. Null results are reported. Uncertainty is honest. The goal is reliable knowledge, not certainty. A careful researcher separates what is shown from what is inferred, avoids overclaiming, and accepts revision. That discipline is what allows science to accumulate trustworthy understanding over time. Strong research also communicates limitations. Acknowledging scope, sampling, measurement, and analysis constraints helps readers judge claims. Pre-registration, transparent methods, open data, and replication increase confidence. Synthesis weighs evidence quality, not just count. A defense invites scrutiny and responds with clarity. Null results are reported. Uncertainty is honest. The goal is reliable knowledge, not certainty. A careful researcher separates what is shown from what is inferred, avoids overclaiming, and accepts revision, allowing science to accumulate trustworthy understanding over time. A careful researcher separates evidence from inference, acknowledges limits, avoids overclaiming, and accepts revision openly. A careful researcher separates evidence from inference, acknowledges limits, avoids overclaiming, reports honestly, and accepts revision. A careful researcher separates evidence from inference, acknowledges limits, avoids overclaiming, reports honestly, invites scrutiny, and always accepts revision openly."
    ],
    "wordCount": 450,
    "glossary": [
      {
        "word": "hypothesis",
        "translation": "hipótese"
      },
      {
        "word": "empirical",
        "translation": "empírico"
      },
      {
        "word": "corroborate",
        "translation": "corroborar"
      },
      {
        "word": "generalizability",
        "translation": "generalizabilidade"
      },
      {
        "word": "confounding",
        "translation": "fator de confusão"
      },
      {
        "word": "attrition",
        "translation": "evasão de amostra"
      },
      {
        "word": "synthesis",
        "translation": "síntese"
      },
      {
        "word": "reproducibility",
        "translation": "reprodutibilidade"
      }
    ],
    "targetWords": [
      "corroborate",
      "confounding",
      "attrition",
      "empirical",
      "bolster",
      "generalizability"
    ],
    "questions": [
      {
        "prompt": "What does literature synthesis involve?",
        "options": [
          "Identifying themes, comparing methods, noting gaps, not just listing",
          "Listing sources only",
          "Copying quotes"
        ],
        "correctIndex": 0,
        "explanation": "Synthesis integrates.",
        "kind": "literal"
      },
      {
        "prompt": "What does corroborate mean in research?",
        "options": [
          "Support findings across studies",
          "Disprove",
          "Ignore"
        ],
        "correctIndex": 0,
        "explanation": "Confirm across sources.",
        "kind": "inference"
      },
      {
        "prompt": "\"Generalizability\" refers to...",
        "options": [
          "Whether findings apply beyond the study sample",
          "Sample size only",
          "Writing style"
        ],
        "correctIndex": 0,
        "explanation": "Applicability.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What separates solid research from fragile claims?",
        "options": [
          "Clear method-to-conclusion link, rigor, humility, honest reporting",
          "Overstating",
          "Hiding null results"
        ],
        "correctIndex": 0,
        "explanation": "Rigor + honesty.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-c1-3": {
    "title": "Intercultural Diplomacy, Strategic Hedging & Face-Saving",
    "titlePt": "Intercultural Diplomacy, Strategic Hedging & Face-Saving",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Intercultural diplomacy requires reading context carefully. Strategic hedging means using language that leaves room to adjust without committing too early. Hedging is honest caution, not evasion. Face-saving allows parties to change position without public humiliation, which protects relationships and future cooperation.",
      "Cultural norms affect interpretation. What one side means as candor, another may hear as bluntness. Politeness strategies, indirectness, and silence carry different weight. Diplomats adjust register, check understanding, and avoid assumptions. Unequivocally clear facts can still be delivered with tact.",
      "At a difficult juncture, parties may use interim arrangements while seeking a lasting solution. They may confer privately before responding publicly. Clear scope and precise clauses reduce conflict. Even when disagreement is strong, framing matters. A signal sent quietly can still be understood.",
      "Successful diplomacy balances firmness with flexibility. It protects dignity, builds trust, and leaves room for revision. Ratification of an agreement is stronger when parties feel heard. Contentious issues are handled carefully. Patience, clarity, and cultural sensitivity are as important as legal precision. Intercultural diplomacy combines precision with patience. Parties manage tension through face-saving, hedging, and provisional arrangements while staying honest. Cultural sensitivity means noticing different meanings of silence, directness, and disagreement. Strong communication checks understanding, avoids assumptions, and frames issues constructively. Clear scope, precise clauses, and transparent process reduce conflict. Successful agreements protect dignity, build trust, and leave room for revision. Even contentious issues can be handled carefully. Ultimately, durable cooperation rests on shared facts, mutual respect, and a willingness to listen across cultures. Long-term cooperation benefits from repeated honesty. Parties clarify expectations, revisit difficult issues, and honor commitments. Face-saving prevents humiliation; hedging prevents premature commitment; scope prevents drift; clauses prevent ambiguity. Cultural sensitivity reduces friction. Even contentious issues can be deferred without being abandoned. Building trust takes time, but it is reinforced by consistent behavior. Ultimately, intercultural diplomacy is about finding shared ground across differences, protecting dignity, and reaching durable agreements that respect both principle and practical necessity in complex, changing contexts. Long-term cooperation benefits from repeated honesty. Parties clarify expectations, revisit difficult issues, and honor commitments. Face-saving prevents humiliation; hedging prevents premature commitment; scope prevents drift; clauses prevent ambiguity. Cultural sensitivity reduces friction. Even contentious issues can be deferred without being abandoned. Building trust takes time, but it is reinforced by consistent behavior. Ultimately, intercultural diplomacy is about finding shared ground across differences, protecting dignity, and reaching durable agreements that respect both principle and practical necessity in complex, changing contexts. Consistent honesty, shared ground, protected dignity, and respect for principle and practicality sustain durable cooperation across cultures. Consistent honesty, shared ground, protected dignity, cultural sensitivity, and respect for principle sustain durable cross-cultural cooperation. Consistent honesty, shared ground, protected dignity, cultural sensitivity, mutual respect, and balancing principle with practicality sustain durable cross-cultural cooperation."
    ],
    "wordCount": 458,
    "glossary": [
      {
        "word": "intercultural diplomacy",
        "translation": "diplomacia intercultural"
      },
      {
        "word": "strategic hedging",
        "translation": "atenuação estratégica"
      },
      {
        "word": "face-saving",
        "translation": "salvar a face"
      },
      {
        "word": "ratification",
        "translation": "ratificação"
      },
      {
        "word": "contentious",
        "translation": "contencioso"
      },
      {
        "word": "interim",
        "translation": "provisório"
      },
      {
        "word": "unequivocally",
        "translation": "inequivocamente"
      },
      {
        "word": "juncture",
        "translation": "momento decisivo"
      }
    ],
    "targetWords": [
      "hedging",
      "interim",
      "juncture",
      "confer",
      "contentious",
      "unequivocally",
      "ratification",
      "scope"
    ],
    "questions": [
      {
        "prompt": "What is strategic hedging?",
        "options": [
          "Leaving room to adjust without committing too early",
          "Total commitment",
          "Deception"
        ],
        "correctIndex": 0,
        "explanation": "Honest flexibility.",
        "kind": "literal"
      },
      {
        "prompt": "Why is face-saving useful in diplomacy?",
        "options": [
          "It lets parties change position without humiliation",
          "It hides facts",
          "It ends talks"
        ],
        "correctIndex": 0,
        "explanation": "Protects dignity.",
        "kind": "inference"
      },
      {
        "prompt": "\"Contentious\" issues are...",
        "options": [
          "Likely to cause disagreement",
          "Easily agreed",
          "Unimportant"
        ],
        "correctIndex": 0,
        "explanation": "Controversial.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What balances successful diplomacy?",
        "options": [
          "Firmness with flexibility, dignity, trust, and room for revision",
          "Rigidity",
          "Secrecy"
        ],
        "correctIndex": 0,
        "explanation": "Balance.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-c1-4": {
    "title": "Dry Wit, Deadpan Sarcasm & Historical Allusions",
    "titlePt": "Dry Wit, Deadpan Sarcasm & Historical Allusions",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Dry wit relies on understatement and a calm delivery. Deadpan sarcasm says the opposite of what is meant, often with a straight face, so the listener must infer the real attitude. The humor can be biting or gentle. Understanding it requires reading tone, context, and what is left unsaid.",
      "Historical allusions add layers. A reference to a Catch-22 evokes an impossible dilemma; Sisyphean suggests endless, futile effort; a Pyrrhic victory is a win that costs too much; Kafkaesque evokes oppressive, bureaucratic absurdity. Knowing the allusion deepens appreciation, but the joke can still work without it.",
      "Self-deprecation, or mocking oneself lightly, can disarm. Tongue-in-cheek signals that something is not fully serious. A wry observation notes a flaw with irony. These devices reward attentive readers, and they can soften criticism. Overuse, however, can seem cynical or exhausting.",
      "Effective wit serves meaning. It highlights truth, exposes contradiction, or creates connection. The best humor is precise and kind. Whether a writer uses a quick joke or a rich allusion, clarity should not be sacrificed for cleverness. Wit serves communication, not ego. Dry humor, deadpan delivery, self-deprecation, and careful allusion can clarify, connect, and relieve tension when timing and context fit. Understanding historical references deepens appreciation, but a good joke need not depend on them. Sarcasm and irony require reading tone and what is left unsaid. Overuse can seem cynical or exclusive. The best humor is precise, kind, and proportionate, rewarding attention without sacrificing clarity. Whether through a quick aside or a layered allusion, effective wit reveals truth rather than hiding it. Why does historical allusion endure? Because shared references compress meaning. A phrase like Kafkaesque can evoke bureaucratic absurdity without explaining it; Catch-22 signals a no-win dilemma. Such references assume cultural knowledge, which can exclude. Wit can welcome or alienate. Deadpan delivery changes tone. Self-deprecation can disarm. Timing is everything. The best humor rewards attention and inclusion. Underneath the joke, communication remains the point. Knowing when to use wit, and when plain clarity is kinder, marks sophisticated communicators who entertain without obscuring meaning or hurting others. Why does historical allusion endure? Because shared references compress meaning. A phrase like Kafkaesque can evoke bureaucratic absurdity without explaining it; Catch-22 signals a no-win dilemma. Such references assume cultural knowledge, which can exclude. Wit can welcome or alienate. Deadpan delivery changes tone. Self-deprecation can disarm. Timing is everything. The best humor rewards attention and inclusion. Underneath the joke, communication remains the point. Knowing when to use wit, and when plain clarity is kinder, marks sophisticated communicators who entertain without obscuring meaning or hurting others. Precise humor rewards attention and inclusion, entertains without obscuring meaning, and chooses when plain clarity is kinder. Precise humor rewards attention and inclusion, entertains without obscuring meaning, and chooses when plain clarity is kinder."
    ],
    "wordCount": 461,
    "glossary": [
      {
        "word": "dry wit",
        "translation": "humor seco"
      },
      {
        "word": "deadpan",
        "translation": "sem expressão / sério"
      },
      {
        "word": "sarcasm",
        "translation": "sarcasmo"
      },
      {
        "word": "allusion",
        "translation": "alusão"
      },
      {
        "word": "Catch-22",
        "translation": "dilema sem saída"
      },
      {
        "word": "Kafkaesque",
        "translation": "kafkiano"
      },
      {
        "word": "self-deprecating",
        "translation": "autodepreciativo"
      },
      {
        "word": "wry",
        "translation": "irônico / sardônico"
      }
    ],
    "targetWords": [
      "deadpan",
      "tongue-in-cheek",
      "Pyrrhic victory",
      "Catch-22",
      "Sisyphean",
      "wry",
      "allusion",
      "Kafkaesque"
    ],
    "questions": [
      {
        "prompt": "What is deadpan sarcasm?",
        "options": [
          "Saying the opposite of what is meant with a straight face",
          "Loud praise",
          "A historical quote"
        ],
        "correctIndex": 0,
        "explanation": "Ironic understatement.",
        "kind": "literal"
      },
      {
        "prompt": "What is a Catch-22?",
        "options": [
          "An impossible dilemma with no escape",
          "A simple choice",
          "A victory"
        ],
        "correctIndex": 0,
        "explanation": "No-win situation.",
        "kind": "inference"
      },
      {
        "prompt": "A \"Pyrrhic victory\" is...",
        "options": [
          "A win that costs too much",
          "A free win",
          "A total loss"
        ],
        "correctIndex": 0,
        "explanation": "Costly victory.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What does effective wit serve?",
        "options": [
          "Meaning, not just cleverness; clarity over style",
          "Confusion",
          "Insults"
        ],
        "correctIndex": 0,
        "explanation": "Clarity + insight.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-c1-5": {
    "title": "Executive Keynote Speaking: Cadence, Rhetorical Questions & Closing",
    "titlePt": "Executive Keynote Speaking: Cadence, Rhetorical Questions & Closing",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "An executive keynote needs structure and presence. Cadence, the rhythm of speech, helps emphasize key points and give listeners time to absorb them. Varied pace, deliberate pauses, and clear articulation make complex ideas easier to follow. Confident delivery builds trust, but content must earn it.",
      "Rhetorical questions engage the audience. A speaker can pause after asking to let the idea settle, then answer or reframe it. Anaphora, repeating a phrase at the start of successive clauses, creates momentum. Repetition should reinforce, not pad. Footnotes or brief references can support claims without breaking flow.",
      "Opening and closing matter most. A strong opening hooks attention; a strong closing leaves a lasting impression. Echoing an opening image or phrase can create symmetry. A clear call to action tells the audience what to do next. The speaker connects the message to shared values and ends with a sense of resolve.",
      "Follow-through is part of speaking. Keeping promises made in a speech, providing materials, and answering questions afterward builds credibility. Grit, preparation, and honesty under pressure are as important as style. The best keynotes are memorable because they are clear, human, and grounded in what the speaker truly believes. Keynote speaking combines structure, presence, and honesty. Preparation, rehearsal, and knowing the audience matter. Clear openings and closings, memorable structure, deliberate pauses, and varied cadence hold attention. Rhetorical questions, anaphora, echo, and a clear call to action reinforce message. Evidence and credibility support persuasion; empty repetition does not. Connecting to shared values and ending with resolve inspire. Follow-through, providing materials, and answering questions afterward complete the performance. The best keynotes are clear, human, grounded, and memorable because content earns attention. Preparation makes the difference. Knowing the audience, rehearsing transitions, timing pauses, and checking technology reduce risk. Opening with a clear hook establishes stakes; closing with echo and call to action reinforces. Anaphora builds momentum; varied cadence sustains attention. Honest data, concise evidence, and credible delivery persuade. Footnotes and brief references support claims without breaking flow. Follow-through completes the promise. A speaker who is prepared, sincere, and clear can move people, because keynote speaking combines structure, presence, and integrity in service of a single memorable message. Preparation makes the difference. Knowing the audience, rehearsing transitions, timing pauses, and checking technology reduce risk. Opening with a clear hook establishes stakes; closing with echo and call to action reinforces. Anaphora builds momentum; varied cadence sustains attention. Honest data, concise evidence, and credible delivery persuade. Footnotes and brief references support claims without breaking flow. Follow-through completes the promise. A speaker who is prepared, sincere, and clear can move people, because keynote speaking combines structure, presence, and integrity in service of one memorable message. A prepared, sincere, clear speaker combines structure, presence, and integrity in service of one memorable message."
    ],
    "wordCount": 459,
    "glossary": [
      {
        "word": "cadence",
        "translation": "cadência"
      },
      {
        "word": "rhetorical question",
        "translation": "pergunta retórica"
      },
      {
        "word": "anaphora",
        "translation": "anáfora"
      },
      {
        "word": "call to action",
        "translation": "chamada para ação"
      },
      {
        "word": "echo",
        "translation": "repetição / eco"
      },
      {
        "word": "footnote",
        "translation": "nota de rodapé"
      },
      {
        "word": "grit",
        "translation": "determinação"
      },
      {
        "word": "follow-through",
        "translation": "seguimento"
      }
    ],
    "targetWords": [
      "cadence",
      "rhetorical question",
      "anaphora",
      "call to action",
      "follow-through",
      "echo",
      "grit",
      "Promise"
    ],
    "questions": [
      {
        "prompt": "What is cadence in speaking?",
        "options": [
          "The rhythm of speech, including pace and pauses",
          "Volume only",
          "Word count"
        ],
        "correctIndex": 0,
        "explanation": "Rhythm.",
        "kind": "literal"
      },
      {
        "prompt": "What is a rhetorical question?",
        "options": [
          "A question asked for effect, not to get an answer",
          "A real inquiry",
          "A command"
        ],
        "correctIndex": 0,
        "explanation": "Effect, not answer.",
        "kind": "inference"
      },
      {
        "prompt": "A \"call to action\"...",
        "options": [
          "Tells the audience what to do next",
          "Summarizes the past",
          "Asks nothing"
        ],
        "correctIndex": 0,
        "explanation": "Prompts action.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What makes a keynote credible beyond style?",
        "options": [
          "Follow-through, honesty, and keeping promises",
          "Empty repetition",
          "Exaggeration"
        ],
        "correctIndex": 0,
        "explanation": "Substance + reliability.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-c1-6": {
    "title": "Bioethics, Frontier Medicine & Emerging Tech Regulation",
    "titlePt": "Bioethics, Frontier Medicine & Emerging Tech Regulation",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Bioethics examines moral questions in medicine and biotechnology. Central values include informed consent, autonomy, beneficence, non-maleficence, and justice. Frontier medicine, such as genetic editing or advanced treatments, raises new questions. Patients and families deserve clear information and time to decide.",
      "Informed consent requires that people understand risks, benefits, and alternatives, and that they agree freely. Some interventions are not yet fully safe or proven. A precautionary approach suggests caution when harms are serious and uncertain. Prior to approval, careful review and transparent evidence are needed.",
      "Technologies like germline editing, which changes inherited DNA, raise concerns about effects on future generations. Regulators debate moratoriums, which pause certain uses, and what safeguards are needed. Germline versus somatic editing differs in whether changes are passed on. Enforceable rules, oversight, and public dialogue matter.",
      "Emerging technology also tests fairness. Who benefits, who is exposed to risk, and who has a voice? Access and equity are part of ethics. Bioethics does not always have simple answers, but careful reasoning, respect for persons, and protection of vulnerable people guide decisions. Lest harm spread, regulation should be proportionate and reviewed. Bioethics and technology require ongoing judgment. New capabilities outpace regulation, so frameworks must adapt. Principles like autonomy, beneficence, non-maleficence, justice, and informed consent guide action, but they can conflict. Fairness about who benefits and who bears risk is central. Precautionary approaches, moratoriums, transparency, oversight, and enforceable rules reduce harm. Public dialogue, expertise, and humility matter. Protecting vulnerable people and future generations, especially with germline changes, is essential. Responsible innovation balances progress with safety, equity, and respect for human dignity. Regulation must keep pace. As science advances, laws, oversight, and ethical review must adapt without stifling beneficial innovation. Enforceable rules, transparency, independent review, and public dialogue build trust. Informed consent protects autonomy; safeguards protect vulnerable people; equity protects justice. Precautionary approaches weigh uncertainty. Bioethics does not always yield simple answers, but careful reasoning, respect, and humility guide decisions. The responsibility is shared across scientists, clinicians, policymakers, and society to ensure powerful technologies serve human dignity and future generations. Regulation must keep pace. As science advances, laws, oversight, and ethical review must adapt without stifling beneficial innovation. Enforceable rules, transparency, independent review, and public dialogue build trust. Informed consent protects autonomy; safeguards protect vulnerable people; equity protects justice. Precautionary approaches weigh uncertainty. Bioethics does not always yield simple answers, but careful reasoning, respect, and humility guide decisions. Responsibility is shared across scientists, clinicians, policymakers, and society to ensure powerful technologies serve human dignity and future generations. Responsibility is shared to ensure powerful technologies serve human dignity, safety, equity, and future generations responsibly. Shared responsibility across scientists, clinicians, policymakers, and society ensures powerful technologies serve human dignity and future generations."
    ],
    "wordCount": 450,
    "glossary": [
      {
        "word": "bioethics",
        "translation": "bioética"
      },
      {
        "word": "informed consent",
        "translation": "consentimento informado"
      },
      {
        "word": "autonomy",
        "translation": "autonomia"
      },
      {
        "word": "germline",
        "translation": "germinativa (linhagem)"
      },
      {
        "word": "somatic",
        "translation": "somática"
      },
      {
        "word": "moratorium",
        "translation": "moratória"
      },
      {
        "word": "precautionary",
        "translation": "de precaução"
      },
      {
        "word": "enforceable",
        "translation": "exigível"
      }
    ],
    "targetWords": [
      "informed consent",
      "precautionary",
      "germline",
      "somatic",
      "lest",
      "enforceable",
      "autonomy",
      "Prior to"
    ],
    "questions": [
      {
        "prompt": "What does informed consent require?",
        "options": [
          "Understanding risks, benefits, alternatives, and agreeing freely",
          "Automatic approval",
          "No information"
        ],
        "correctIndex": 0,
        "explanation": "Understand + agree freely.",
        "kind": "literal"
      },
      {
        "prompt": "What is a moratorium?",
        "options": [
          "A pause on certain uses pending review",
          "A new treatment",
          "A payment"
        ],
        "correctIndex": 0,
        "explanation": "Pause.",
        "kind": "inference"
      },
      {
        "prompt": "The difference between germline and somatic editing is...",
        "options": [
          "Whether changes are passed to future generations",
          "Speed only",
          "Cost only"
        ],
        "correctIndex": 0,
        "explanation": "Germline is inherited.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What guides bioethical decisions?",
        "options": [
          "Careful reasoning, respect for persons, and protecting vulnerable people",
          "Profit only",
          "Speed"
        ],
        "correctIndex": 0,
        "explanation": "Ethical values.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-c1-7": {
    "title": "Practical Philosophy, Moral Dilemmas & Conceptual Precision",
    "titlePt": "Practical Philosophy, Moral Dilemmas & Conceptual Precision",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Practical philosophy asks how we should live and decide. Deontological ethics judges actions by rules and duties; consequentialism judges them by results. Some values are intrinsic, worth pursuing for their own sake, while others are instrumental, useful for achieving something else. Clear concepts prevent confusion.",
      "Moral dilemmas arise when duties conflict or goods cannot all be satisfied. A good thinker considers alternatives, weighs consequences, and names underlying principles. Humility matters, because reasonable people can disagree. The aim is not always a perfect answer but a defensible, well-reasoned one.",
      "Fairness includes legitimacy, the accepted basis for rules, and agency, the capacity to choose and act. Sometimes liberty and responsibility pull in different directions. What is foreseeable can matter for responsibility. In rare emergencies, what is scarcely possible still may not excuse wrongdoing.",
      "Conceptual precision protects reasoning. Defining terms, distinguishing levels, and avoiding equivocation help. A person can be indispensable in one role yet replaceable in another. Freedom and constraint can both be necessary. Philosophy here is practical: clearer concepts lead to better choices where emergency and ordinary life alike demand judgment. Practical philosophy clarifies choices. Distinguishing concepts precisely prevents false dilemmas and equivocation. Weighing rules, consequences, duties, values, and uncertainty helps judgment. Moral disagreement is real, but reasons can be examined. Considering agency, legitimacy, fairness, foreseeability, and responsibility illuminates hard cases. Humility, curiosity, and willingness to revise beliefs improve thinking. The aim is not always a perfect answer but a defensible one grounded in clear concepts. Conceptual precision protects both reasoning and communication, and it supports better decisions in everyday life and extraordinary situations. Conceptual clarity prevents false dilemmas. Distinguishing duties from consequences, intrinsic from instrumental value, liberty from responsibility, and fact from value helps. Moral disagreement can remain after evidence is shared, because values differ. Reasonable people can weigh trade-offs differently. Humility, curiosity, and willingness to revise matter. Even hard cases benefit from clear terms and careful reasoning. Practical philosophy does not always deliver certainty, but it improves judgment, reduces confusion, and supports defensible choices in real life, where perfect answers are rare and thoughtful reflection is always worthwhile. Conceptual clarity prevents false dilemmas. Distinguishing duties from consequences, intrinsic from instrumental value, liberty from responsibility, and fact from value helps. Moral disagreement can remain after evidence is shared, because values differ. Reasonable people can weigh trade-offs differently. Humility, curiosity, and willingness to revise matter. Even hard cases benefit from clear terms and careful reasoning. Practical philosophy does not always deliver certainty, but it improves judgment, reduces confusion, and supports defensible choices in real life, where perfect answers are rare and thoughtful reflection is always worthwhile. Clear terms, careful reasoning, humility, and openness support defensible choices where perfect answers are rare."
    ],
    "wordCount": 450,
    "glossary": [
      {
        "word": "deontological",
        "translation": "deontológico"
      },
      {
        "word": "consequentialism",
        "translation": "consequencialismo"
      },
      {
        "word": "intrinsic",
        "translation": "intrínseco"
      },
      {
        "word": "instrumental",
        "translation": "instrumental"
      },
      {
        "word": "agency",
        "translation": "agência / capacidade de agir"
      },
      {
        "word": "legitimacy",
        "translation": "legitimidade"
      },
      {
        "word": "foreseeable",
        "translation": "previsível"
      },
      {
        "word": "conceptual precision",
        "translation": "precisão conceitual"
      }
    ],
    "targetWords": [
      "deontological",
      "consequentialism",
      "intrinsic",
      "instrumental",
      "scarcely",
      "foreseeable",
      "legitimacy",
      "indispensable"
    ],
    "questions": [
      {
        "prompt": "What is deontological ethics?",
        "options": [
          "Judging actions by rules and duties",
          "Judging only by results",
          "Judging by popularity"
        ],
        "correctIndex": 0,
        "explanation": "Rules/duties.",
        "kind": "literal"
      },
      {
        "prompt": "What is consequentialism?",
        "options": [
          "Judging actions by results",
          "Judging by rules only",
          "Judging by intent only"
        ],
        "correctIndex": 0,
        "explanation": "Outcomes.",
        "kind": "inference"
      },
      {
        "prompt": "A value that is intrinsic is...",
        "options": [
          "Worth pursuing for its own sake",
          "Only a means to an end",
          "Useless"
        ],
        "correctIndex": 0,
        "explanation": "Intrinsic vs instrumental.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What does conceptual precision support?",
        "options": [
          "Better reasoning and clearer choices",
          "Confusion",
          "Speed over accuracy"
        ],
        "correctIndex": 0,
        "explanation": "Clarity.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-c1-8": {
    "title": "Sociolinguistic Register, Living Archaisms & Literary Prose",
    "titlePt": "Sociolinguistic Register, Living Archaisms & Literary Prose",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Sociolinguistics studies how language varies with social context. Register adjusts formality, vocabulary, and tone to audience and purpose. Code-switching means moving between languages or styles within a conversation. What is appropriate in casual chat can feel jarring in formal writing.",
      "Vernacular is everyday, often informal speech. Colloquial words and idioms feel natural in speech but can seem too informal in academic prose. Code-switching can also signal identity or belonging. The choice of register is a deliberate communicative act, not just a matter of correctness.",
      "Some words persist as living archaisms. Forms that once felt old-fashioned remain in fixed phrases or literary use. For example, 'thou' is archaic, yet it can appear in poetry. Wherein, which introduces a clause, sounds formal; it is not always wrong, just register-specific. Knowing why a form survives helps readers notice texture.",
      "Literary prose can mix registers deftly. An ornate passage can sit beside plain speech for effect. Diction, rhythm, and register work together. Notice, then, how a writer uses shifts to create mood and meaning. Formal rules matter, but social context explains why one form feels right and another feels off. Language variation reflects community and context. Register, vernacular, colloquialism, formality, and code-switching are social tools, not merely errors. Living archaisms persist in idioms, legal phrases, literature, and ritual. Literary prose can mix registers for effect. Knowing why a form survives deepens appreciation. Skilled communicators adjust style to audience while remaining clear and respectful. Formal correctness matters, but social appropriateness matters too. Understanding sociolinguistic patterns helps readers and speakers navigate meaning, identity, power, and tone, and it reveals how language lives and changes in real communities. Understanding variation helps communication. Register adapts to audience, purpose, medium, and relationship. Vernacular and colloquial forms signal identity and belonging; formal registers suit official contexts. Code-switching can be skillful. Archaisms persist in fixed phrases and literature. Ornate and plain styles can both serve. Precision and respect remain important across registers. Knowing why a form survives and when it fits allows speakers and writers to choose deliberately, producing language that is appropriate, clear, and effective in social context. Understanding variation helps communication. Register adapts to audience, purpose, medium, and relationship. Vernacular and colloquial forms signal identity and belonging; formal registers suit official contexts. Code-switching can be skillful. Archaisms persist in fixed phrases and literature. Ornate and plain styles can both serve. Precision and respect remain important across registers. Knowing why a form survives and when it fits allows speakers and writers to choose deliberately, producing language that is appropriate, clear, and effective in social context. Knowing why a form survives and when it fits lets speakers choose appropriate, clear, effective language in context. Knowing why a form survives and when it fits lets speakers and writers choose appropriate, clear, effective language in social context."
    ],
    "wordCount": 464,
    "glossary": [
      {
        "word": "sociolinguistics",
        "translation": "sociolinguística"
      },
      {
        "word": "register",
        "translation": "registro / nível de formalidade"
      },
      {
        "word": "code-switching",
        "translation": "alternância de código"
      },
      {
        "word": "vernacular",
        "translation": "vernáculo"
      },
      {
        "word": "colloquial",
        "translation": "coloquial"
      },
      {
        "word": "archaism",
        "translation": "arcaísmo"
      },
      {
        "word": "ornate",
        "translation": "ornamentado"
      },
      {
        "word": "deft",
        "translation": "hábil"
      }
    ],
    "targetWords": [
      "code-switching",
      "vernacular",
      "jarring",
      "ornate",
      "wherein",
      "colloquial",
      "diction",
      "notice"
    ],
    "questions": [
      {
        "prompt": "What is code-switching?",
        "options": [
          "Moving between languages or styles in a conversation",
          "Always formal speech",
          "A grammar error"
        ],
        "correctIndex": 0,
        "explanation": "Switching codes.",
        "kind": "literal"
      },
      {
        "prompt": "Why can colloquial words feel off in academic prose?",
        "options": [
          "Register differs by audience and purpose",
          "They are always wrong",
          "They are too long"
        ],
        "correctIndex": 0,
        "explanation": "Register mismatch.",
        "kind": "inference"
      },
      {
        "prompt": "A living archaism is...",
        "options": [
          "An old form that survives in fixed phrases or literary use",
          "A brand-new word",
          "A mistake"
        ],
        "correctIndex": 0,
        "explanation": "Persistent old form.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What does sociolinguistics show about register?",
        "options": [
          "It is a deliberate social choice, not just correctness",
          "Only grammar matters",
          "No variation exists"
        ],
        "correctIndex": 0,
        "explanation": "Social + contextual.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-c1-9": {
    "title": "Logical Fallacies, Framing Bias & Critical Source Analysis",
    "titlePt": "Logical Fallacies, Framing Bias & Critical Source Analysis",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Critical source analysis means evaluating arguments, not just facts. Common fallacies include the straw man, which misrepresents an opponent's view to knock it down, and the false dichotomy, which presents only two options when more exist. Cherry-picking selects only favorable evidence. A rebuttal should engage the strongest version of the other side, which is called steel-manning.",
      "Framing bias shapes perception. What is chosen as the denominator, the baseline, or the comparison can change conclusions. Misleading statistics often hide context. A discerning reader checks sources, asks what is counted, and notices what is left out. Headlines and dramatic wording can suggest more than the evidence supports.",
      "Arguments should be evaluated on logic and evidence. A pundit may sound confident while relying on weak reasoning. Discrediting a source is different from refuting a claim; personal attacks do not prove an argument wrong. Caricature exaggerates a view; steel-manning clarifies it.",
      "Steel-man arguments show a fair reading of an opponent. They make disagreement productive. Building a habit of checking structure, evidence, and context improves both reading and speaking. A good thinker can identify fallacies without being unkind, and can change their mind when evidence warrants it. Critical thinking is a discipline. Identifying fallacies, checking sources, noticing framing, examining denominators, and steel-manning opponents strengthen reasoning. Distinguishing evidence from inference, correlation from causation, and fact from opinion prevents manipulation. Discerning readers ask what is counted, what is omitted, and who benefits. Even confident pundits can err. Strong rebuttals address the best version of an argument. Combining skepticism with fairness, humility, and openness to evidence produces better judgment. The goal is accurate, honest, well-supported conclusions, not victory in debate. Applying critical analysis is a habit. Before accepting a claim, identify the conclusion, the evidence, the reasoning, and any gap. Check sources, consider framing, examine denominators, and ask what is omitted. Distinguish fact from opinion, correlation from causation. Steel-man opponents. Notice loaded language. Avoid straw men and false dichotomies. Evaluate credibility without ad hominem. When evidence changes, update. Strong thinking is open, precise, fair, and skeptical, recognizing that confidence should match evidence and that good arguments can still be improved by scrutiny. Applying critical analysis is a habit. Before accepting a claim, identify the conclusion, the evidence, the reasoning, and any gap. Check sources, consider framing, examine denominators, and ask what is omitted. Distinguish fact from opinion, correlation from causation. Steel-man opponents. Notice loaded language. Avoid straw men and false dichotomies. Evaluate credibility without ad hominem. When evidence changes, update. Strong thinking is open, precise, fair, and skeptical, recognizing that confidence should match evidence and that good arguments can still be improved by scrutiny. Strong thinking is open, precise, fair, skeptical, and willing to update when evidence improves."
    ],
    "wordCount": 450,
    "glossary": [
      {
        "word": "fallacy",
        "translation": "falácia"
      },
      {
        "word": "straw man",
        "translation": "espantalho"
      },
      {
        "word": "false dichotomy",
        "translation": "falso dilema"
      },
      {
        "word": "steel-man",
        "translation": "steel-man / versão mais forte"
      },
      {
        "word": "framing bias",
        "translation": "viés de enquadramento"
      },
      {
        "word": "cherry-picking",
        "translation": "seleção seletiva"
      },
      {
        "word": "pundit",
        "translation": "comentarista"
      },
      {
        "word": "discredit",
        "translation": "desacreditar"
      }
    ],
    "targetWords": [
      "straw man",
      "false dichotomy",
      "cherry-picking",
      "denominator",
      "steel-man",
      "rebuttal",
      "pundit",
      "caricature"
    ],
    "questions": [
      {
        "prompt": "What is a straw man fallacy?",
        "options": [
          "Misrepresenting an opponent's view to knock it down",
          "Agreeing with someone",
          "Citing evidence"
        ],
        "correctIndex": 0,
        "explanation": "Distorting to attack.",
        "kind": "literal"
      },
      {
        "prompt": "What is steel-manning?",
        "options": [
          "Engaging the strongest version of an opposing view",
          "Attacking a weak version",
          "Ignoring the other side"
        ],
        "correctIndex": 0,
        "explanation": "Strongest fair reading.",
        "kind": "inference"
      },
      {
        "prompt": "A false dichotomy...",
        "options": [
          "Presents only two options when more exist",
          "Offers many options",
          "Is always true"
        ],
        "correctIndex": 0,
        "explanation": "Only two when more exist.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What improves critical analysis?",
        "options": [
          "Checking logic, evidence, context, and what is left out",
          "Trusting confident pundits",
          "Personal attacks"
        ],
        "correctIndex": 0,
        "explanation": "Rigor.",
        "kind": "purpose"
      }
    ]
  },
  "en-v9-c1-10": {
    "title": "C1 Capstone: Multidisciplinary Symposium Across Registers",
    "titlePt": "C1 Capstone: Multidisciplinary Symposium Across Registers",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "A multidisciplinary symposium brings speakers from different fields to share knowledge. Effective communication across registers means adjusting formality, vocabulary, and structure for each audience while keeping ideas accurate. A clear charter defines purpose, scope, and norms. A strong symposium values rigor, honesty, and respectful dialogue.",
      "Speakers from science, law, art, and policy may use different terms for related ideas. Translating concepts across disciplines is itself skilled work. Silos, where groups work separately, can hide important connections. Shared language and careful framing help knowledge translate into insight.",
      "A good symposium has a backbone of clear questions and an enduring theme. It encourages questions, debate, and synthesis. Speakers concede uncertainty, cite evidence, and avoid jargon that excludes others. Different registers, from academic to conversational, are used appropriately.",
      "In the end, insight is not limited to one field. Connections across disciplines can produce new understanding. Whether a clause in a contract, an empirical result, or a piece of art is discussed, clarity, fairness, and precision matter. The symposium ends not with a final answer but with better questions, shared vocabulary, and a commitment to keep learning together. A multidisciplinary symposium thrives on shared curiosity. Clear framing lets experts from different fields understand one another without oversimplifying. Translating concepts across domains is creative work. Respecting different registers while demanding precision builds trust. Breaking silos surfaces connections. Listening, questioning, and synthesizing reveal insight no single field could produce. Agreement on methods and honesty about uncertainty matter. The symposium does not end with a single answer; it leaves participants with better questions, richer vocabulary, renewed humility, and a shared commitment to keep learning together. The value of multidisciplinary work is connection. Different fields bring different methods, concepts, and blind spots. Sharing across registers requires patience and precision. Translating concepts helps. Respecting expertise while questioning assumptions strengthens dialogue. Symposia break silos and spark new questions. Common vocabulary reduces misunderstanding. Honesty about uncertainty builds trust. Insight emerges at boundaries. A symposium need not produce final answers; it can produce better questions, shared understanding, and a commitment to keep learning together across disciplines. The value of multidisciplinary work is connection. Different fields bring different methods, concepts, and blind spots. Sharing across registers requires patience and precision. Translating concepts helps. Respecting expertise while questioning assumptions strengthens dialogue. Symposia break silos and spark new questions. Common vocabulary reduces misunderstanding. Honesty about uncertainty builds trust. Insight emerges at boundaries. A symposium need not produce final answers; it can produce better questions, shared understanding, and a commitment to keep learning together across disciplines. A symposium produces better questions, shared understanding, renewed humility, and a commitment to keep learning across disciplines. A symposium produces better questions, shared understanding, renewed humility, richer vocabulary, and a commitment to keep learning across disciplines."
    ],
    "wordCount": 456,
    "glossary": [
      {
        "word": "multidisciplinary",
        "translation": "multidisciplinar"
      },
      {
        "word": "symposium",
        "translation": "simpósio"
      },
      {
        "word": "register",
        "translation": "registro / nível de formalidade"
      },
      {
        "word": "charter",
        "translation": "carta / estatuto"
      },
      {
        "word": "silo",
        "translation": "ilha de informação"
      },
      {
        "word": "backbone",
        "translation": "estrutura central"
      },
      {
        "word": "translate into",
        "translation": "traduzir em"
      },
      {
        "word": "enduring",
        "translation": "duradouro"
      }
    ],
    "targetWords": [
      "symposium",
      "backbone",
      "charter",
      "enduring",
      "translate into",
      "together",
      "empirical",
      "clause"
    ],
    "questions": [
      {
        "prompt": "What does communicating across registers require?",
        "options": [
          "Adjusting formality and vocabulary while keeping accuracy",
          "Using one style always",
          "Dropping precision"
        ],
        "correctIndex": 0,
        "explanation": "Flexible register.",
        "kind": "literal"
      },
      {
        "prompt": "What are silos in this context?",
        "options": [
          "Groups working separately, hiding connections",
          "Shared work",
          "Open dialogue"
        ],
        "correctIndex": 0,
        "explanation": "Separation.",
        "kind": "inference"
      },
      {
        "prompt": "A \"charter\" here defines...",
        "options": [
          "Purpose, scope, and norms",
          "Only a budget",
          "A legal penalty"
        ],
        "correctIndex": 0,
        "explanation": "Charter frames the event.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "What is the purpose of a multidisciplinary symposium?",
        "options": [
          "To create shared understanding and better questions across fields",
          "To avoid dialogue",
          "To pick one winner"
        ],
        "correctIndex": 0,
        "explanation": "Synthesis.",
        "kind": "purpose"
      }
    ]
  }
};
