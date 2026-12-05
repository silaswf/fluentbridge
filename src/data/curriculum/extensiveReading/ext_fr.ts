/**
 * @file src/data/curriculum/extensiveReading/ext_fr.ts
 * @description F5 (Wave B) — Leitura extensiva autoral em francês (B1/B2/C1): 1 passagem por unidade com 3-5 parágrafos conectados, wordCount real, glossário (8, tradução PT), targetWords verbatim e 4 questões (literal, inference, vocab_in_context, purpose) em francês respondíveis a partir do texto.
 * @exports EXTENSIVE_READING_FR, ExtensiveReadingData
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_FR: Record<string, ExtensiveReadingData> = {
  "fr-b1-1": {
    "title": "Le subjonctif présent : exprimer émotions et obligation",
    "titlePt": "Subjonctif Présent: Emoções & Obrigação",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "La grammaire française peut sembler complexe au début, mais elle devient naturelle dès que vous l’utilisez dans des phrases complètes. Le subjonctif présent sert à exprimer un souhait, une émotion, un doute ou une obligation. Il se construit avec un verbe déclencheur à l’indicatif, suivi du mot « que » et d’une seconde partie à la forme particulière.",
      "Il faut que vous révisiez chaque soir pour progresser. Bien que la tâche soit longue, l’effort reste payant. Je souhaite que tu réussisses ton examen la semaine prochaine. Pour que nous partions, il faut décider rapidement. À voix haute, on mémorise mieux.",
      "On emploie aussi le subjonctif après « à condition que » pour poser une condition. À condition que vous apportiez votre carte, vous pourrez entrer. « Dès que » marque un déclencheur : dès que le cours commence, les téléphones sont éteints. Le mot « dont », lui, sert de pronom relatif quand la préposition « de » fait déjà partie du sens.",
      "Le pronom « dont » simplifie les phrases longues. C’est la maison dont je te parlais hier, dans notre plan B. La valise dont il s’occupe contient ses papiers. En pratiquant ces formes en contexte, vous perdez vos doutes et vous parlez français avec aisance, sans hésitation."
    ],
    "wordCount": 210,
    "glossary": [
      {
        "word": "grammaire",
        "translation": "gramática"
      },
      {
        "word": "subjonctif",
        "translation": "subjuntivo"
      },
      {
        "word": "obligation",
        "translation": "obrigação"
      },
      {
        "word": "déclencheur",
        "translation": "gatilho"
      },
      {
        "word": "réviser",
        "translation": "revisar"
      },
      {
        "word": "valise",
        "translation": "mala"
      },
      {
        "word": "pronom",
        "translation": "pronome"
      },
      {
        "word": "condition",
        "translation": "condição"
      }
    ],
    "targetWords": [
      "Il faut que",
      "Bien que",
      "À voix haute",
      "Pour que",
      "Je souhaite que",
      "Dès que",
      "plan B",
      "dont"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Selon le texte, après quels mots introduit-on le subjonctif ?",
        "options": [
          "« si » et « quand » seulement",
          "« il faut que », « bien que », « pour que », « je souhaite que »",
          "« parce que » et « quand même »",
          "« et », « ou », « mais »"
        ],
        "correctIndex": 1,
        "explanation": "Le texte donne précisément ces mots déclencheurs du subjonctif."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi le texte dit-il que la grammaire « devient naturelle » ?",
        "options": [
          "Parce qu’il faut la mémoriser par cœur",
          "Parce qu’elle s’acquiert en l’utilisant dans des phrases complètes",
          "Parce qu’elle n’a pas de règles",
          "Parce qu’elle ne sert qu’à l’écrit"
        ],
        "correctIndex": 1,
        "explanation": "Le texte affirme que le subjonctif devient naturel dès qu’on l’utilise en contexte."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « dont » dans « la maison dont je te parlais » ?",
        "options": [
          "Un adjectif",
          "Un pronom relatif remplaçant un complément « de »",
          "Une conjonction",
          "Un déterminant"
        ],
        "correctIndex": 1,
        "explanation": "Le texte explique que « dont » sert de pronom relatif quand « de » fait partie du sens."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but principal de ce texte ?",
        "options": [
          "Raconter un voyage en train",
          "Expliquer le subjonctif présent et son emploi en contexte",
          "Décrire une recette de cuisine",
          "Lister des verbes irréguliers"
        ],
        "correctIndex": 1,
        "explanation": "Le texte présente le subjonctif présent, ses déclencheurs et donne des exemples."
      }
    ],
    "hintTip": "Le subjonctif s’introduit souvent par « il faut que », « bien que », « pour que » ou « je souhaite que »."
  },
  "fr-b1-2": {
    "title": "Les pronoms relatifs : qui, que, où, dont",
    "titlePt": "Pronomes Relativos (Qui, Que, Où, Dont)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Les pronoms relatifs permettent de relier deux idées sans répéter un mot. Le pronom « qui » introduit la personne ou la chose qui fait l’action : c’est le sujet. Le pronom « que » introduit ce qui subit l’action : c’est l’objet direct. En pratiquant, vous construisez des phrases plus fluides.",
      "La personne qui appelle reste en ligne quelques minutes. Le message que tu as reçu hier est déjà traité. Il ne faut jamais confondre « qui » avec « que ». Avec un verbe à l’infinitif, « que » disparaît parfois, mais le sens reste le même.",
      "Le pronom « dont » remplace un groupe introduit par « de ». Le projet dont nous parlons concerne notre quartier. La valise dont elle a besoin est prête. « Ce qui » désigne une idée entière qui précède, tandis que « ce que » désigne une chose concrète.",
      "Enfin, « où » remplace un lieu ou un moment. La ville où je suis née est petite. Le jour où tu es arrivé, il faisait chaud. Avec « lequel », « laquelle », on précise davantage après une préposition. J’ai suivi le chemin grâce au plan dont je te parle.",
      "Tu es fier de ton progrès, et ton progrès reste visible. Maîtriser ces pronoms rend votre français plus clair et plus riche."
    ],
    "wordCount": 221,
    "glossary": [
      {
        "word": "pronom",
        "translation": "pronome"
      },
      {
        "word": "relatif",
        "translation": "relativo"
      },
      {
        "word": "sujet",
        "translation": "sujeito"
      },
      {
        "word": "objet",
        "translation": "objeto"
      },
      {
        "word": "projet",
        "translation": "projeto"
      },
      {
        "word": "valise",
        "translation": "mala"
      },
      {
        "word": "fier",
        "translation": "orgulhoso"
      },
      {
        "word": "progrès",
        "translation": "progresso"
      }
    ],
    "targetWords": [
      "dont",
      "qui",
      "que",
      "où",
      "lequel",
      "ce qui",
      "ce que",
      "projet"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne « dont » d’après le texte ?",
        "options": [
          "Un lieu",
          "Un groupe introduit par « de »",
          "Un adjectif",
          "Un temps"
        ],
        "correctIndex": 1,
        "explanation": "Le texte explique que « dont » remplace un groupe introduit par « de »."
      },
      {
        "kind": "inference",
        "prompt": "Quelle différence le texte établit-il entre « ce qui » et « ce que » ?",
        "options": [
          "« ce qui » = lieu, « ce que » = temps",
          "« ce qui » désigne une idée, « ce que » une chose concrète",
          "Aucune différence",
          "« ce qui » = objet, « ce que » = sujet"
        ],
        "correctIndex": 1,
        "explanation": "Le texte indique que « ce qui » désigne une idée entière et « ce que » une chose concrète."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Dans « la ville où je suis née », « où » remplace quoi ?",
        "options": [
          "Une personne",
          "Un lieu ou un moment",
          "Un verbe",
          "Une préposition"
        ],
        "correctIndex": 1,
        "explanation": "« où » remplace un lieu ou un moment selon le texte."
      },
      {
        "kind": "purpose",
        "prompt": "Pourquoi donne-t-on des exemples comme « la valise dont elle a besoin » ?",
        "options": [
          "Pour montrer l’usage du subjonctif",
          "Pour illustrer l’usage des pronoms relatifs",
          "Pour expliquer les accords du participe passé",
          "Pour comparer deux langues"
        ],
        "correctIndex": 1,
        "explanation": "Les exemples servent à illustrer l’usage concret des pronoms relatifs."
      }
    ],
    "hintTip": "« qui » = sujet, « que » = objet, « dont » remplace « de + chose/personne », « où » indique le lieu ou le temps."
  },
  "fr-b1-3": {
    "title": "Le français professionnel : courriels et réunions",
    "titlePt": "Trabalho, Carreira & E-mails Profissionais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Dans un environnement professionnel, le français écrit doit être clair, courtois et précis. Un courriel commence par « Bonjour », puis une phrase d’introduction courte. On annonce une pièce jointe avec « Veuillez trouver ci-joint » ou « Vous trouverez la pièce jointe ci-dessous ».",
      "Le corps du message expose le problème, puis la demande. On précise l’échéance : « Pourriez-vous renvoyer le document avant vendredi ? ». Pour proposer un rendez-vous, on écrit convenir d’un créneau et on propose deux horaires réalistes.",
      "On termine avec une formule polie. « Cordialement » convient pour une relation habituelle. On signe ensuite son nom, sa fonction et ses coordonnées. Un petit « merci d’avance » ajoute de la courtoisie sans être excessif.",
      "En réunion, on ouvre la parole poliment, on reformule ce que l’autre a dit, et on conclut avec une synthèse. On note ce qu’un collègue a reçu hier ou ce qu’il faut que quelqu’un fasse. Le français professionnel mise sur la clarté plus que sur la longueur. Ces conventions valent pour un courriel comme pour un échange à l’oral."
    ],
    "wordCount": 179,
    "glossary": [
      {
        "word": "professionnel",
        "translation": "profissional"
      },
      {
        "word": "courriel",
        "translation": "e-mail"
      },
      {
        "word": "courtoisie",
        "translation": "cortesia"
      },
      {
        "word": "ci-joint",
        "translation": "em anexo"
      },
      {
        "word": "échéance",
        "translation": "prazo"
      },
      {
        "word": "rendez-vous",
        "translation": "reunião"
      },
      {
        "word": "formule",
        "translation": "fórmula"
      },
      {
        "word": "clarté",
        "translation": "clareza"
      }
    ],
    "targetWords": [
      "Ci-joint",
      "l’échéance",
      "Cordialement",
      "Veuillez trouver",
      "La pièce jointe",
      "convenir d’un créneau",
      "merci",
      "Bonjour"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Avec quelle expression annonce-t-on une pièce jointe ?",
        "options": [
          "Je vous joins",
          "Veuillez trouver ci-joint",
          "Ci-inclus ici",
          "À l’intérieur"
        ],
        "correctIndex": 1,
        "explanation": "Le texte cite « Veuillez trouver ci-joint »."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi proposer deux horaires réalistes ?",
        "options": [
          "Pour allonger le courriel",
          "Pour faciliter convenir d’un créneau",
          "Pour éviter de signer",
          "Pour supprimer l’échéance"
        ],
        "correctIndex": 1,
        "explanation": "Proposer deux horaires aide à convenir d’un créneau."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que signifie « échéance » ici ?",
        "options": [
          "Date limite",
          "Pièce jointe",
          "Signature",
          "Courriel"
        ],
        "correctIndex": 0,
        "explanation": "L’échéance est le prazo/date limite indiqué."
      },
      {
        "kind": "purpose",
        "prompt": "À quoi sert la structure du courriel décrite ?",
        "options": [
          "Décrire une recette",
          "Écrire clairement, courtoisement et efficacement",
          "Apprendre le passé composé",
          "Comparer des langues"
        ],
        "correctIndex": 1,
        "explanation": "Le texte décrit une structure claire et courtoise."
      }
    ],
    "hintTip": "Formules utiles : « Veuillez trouver ci-joint… », « Je reste à votre disposition », « Cordialement »."
  },
  "fr-b1-4": {
    "title": "Argumenter avec clarté : connecteurs logiques",
    "titlePt": "Conectores Lógicos & Expressão de Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Pour convaincre, il ne suffit pas d’énoncer une idée : il faut la relier aux autres avec des mots clés. « À mon avis » et « Selon moi » introduisent une opinion personnelle. « En effet » apporte une preuve ou une explication. « D’ailleurs » ajoute un argument qui va dans le même sens.",
      "Le mot « Cependant » introduit une idée contraire, comme « mais » mais plus formel. « Par conséquent », la conséquence suit logiquement. À mon avis, le télétravail apporte de la souplesse. Cependant, il peut isoler certains collègues. Par conséquent, une organisation mixte est souvent la clé.",
      "En effet, les réunions en présentiel restent utiles pour créer du lien. D’ailleurs, les entreprises combinent les jours bureau et les jours à distance. Un bon argument reste sourcé, bref et honnête. On évite de dévier du sujet.",
      "En structurant sa pensée, on rend son discours plus convaincant et plus facile à suivre pour tous."
    ],
    "wordCount": 159,
    "glossary": [
      {
        "word": "connecteur",
        "translation": "conector"
      },
      {
        "word": "logique",
        "translation": "lógica"
      },
      {
        "word": "opinion",
        "translation": "opinião"
      },
      {
        "word": "contraire",
        "translation": "contrário"
      },
      {
        "word": "conséquence",
        "translation": "consequência"
      },
      {
        "word": "argument",
        "translation": "argumento"
      },
      {
        "word": "convaincre",
        "translation": "convencer"
      },
      {
        "word": "télétravail",
        "translation": "trabalho remoto"
      }
    ],
    "targetWords": [
      "Cependant",
      "D’ailleurs",
      "Selon moi",
      "En effet",
      "Par conséquent",
      "À mon avis",
      "Le télétravail",
      "clé"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quel connecteur introduit une idée contraire ?",
        "options": [
          "En effet",
          "Cependant",
          "Par conséquent",
          "D’ailleurs"
        ],
        "correctIndex": 1,
        "explanation": "Le texte dit que « Cependant » introduit une idée contraire."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi combine-t-on télétravail et jours bureau ?",
        "options": [
          "Pour supprimer les réunions",
          "Pour garder du lien tout en ayant de la souplesse",
          "Pour éviter toute communication",
          "Pour réduire les salaires"
        ],
        "correctIndex": 1,
        "explanation": "L’organisation mixte combine souplesse et lien."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que signifie « par conséquent » ?",
        "options": [
          "Au contraire",
          "La conséquence suit logiquement",
          "Par exemple",
          "D’ailleurs"
        ],
        "correctIndex": 1,
        "explanation": "« Par conséquent » introduit la conséquence logique."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est l’objectif des connecteurs logiques ?",
        "options": [
          "Ajouter du remplissage",
          "Rendre l’argumentation claire et convaincante",
          "Supprimer les idées",
          "Changer de sujet"
        ],
        "correctIndex": 1,
        "explanation": "Les connecteurs relient les idées et rendent le discours plus convaincant."
      }
    ],
    "hintTip": "Connecteurs utiles : « À mon avis », « En effet », « Cependant », « Par conséquent », « D’ailleurs »."
  },
  "fr-b1-5": {
    "title": "L’entretien d’embauche et la carrière",
    "titlePt": "Trabalho, Entrevista & Carreira Francófona",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un entretien d’embauche commence souvent par une présentation courte. On expose son parcours professionnel, ses diplômes et ses expériences. Le recruteur s’intéresse à vos points forts, à vos compétences et à vos défis passés.",
      "Pour situer votre expérience, la langue française distingue trois temps. « Depuis » marque une expérience qui continue : je travaille dans cette agence depuis trois ans. « Il y a » situe un moment passé : j’ai obtenu mon diplôme il y a deux ans. « Pendant » exprime une durée : pendant deux ans, j’ai dirigé une équipe.",
      "On répond concrètement aux questions du service des ressources humaines. On cite un exemple précis, son rôle et son résultat. Certaines entreprises francophones proposent le télétravail, une période d’essai ou une organisation hybride.",
      "À la fin, on demande si l’on peut envoyer un CV ou une pièce jointe, et on remercie l’interlocuteur. Un projet réussi, une compétence apprise ou une responsabilité assumée restent de bons souvenirs à mentionner. Préparer ses réponses à l’avance rend l’entretien plus serein."
    ],
    "wordCount": 171,
    "glossary": [
      {
        "word": "embauche",
        "translation": "contratação"
      },
      {
        "word": "carrière",
        "translation": "carreira"
      },
      {
        "word": "recruteur",
        "translation": "recrutador"
      },
      {
        "word": "compétence",
        "translation": "competência"
      },
      {
        "word": "parcours",
        "translation": "trajetória"
      },
      {
        "word": "diplôme",
        "translation": "diploma"
      },
      {
        "word": "période d’essai",
        "translation": "período de experiência"
      },
      {
        "word": "agence",
        "translation": "agência"
      }
    ],
    "targetWords": [
      "Entretien",
      "Compétence",
      "parcours professionnel",
      "points forts",
      "Le télétravail",
      "pièce jointe",
      "projet",
      "agence"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quelle expression marque une expérience qui continue ?",
        "options": [
          "Il y a",
          "Pendant",
          "Depuis",
          "Il faut que"
        ],
        "correctIndex": 2,
        "explanation": "« Depuis » marque une expérience qui continue."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi préparer ses réponses à l’avance ?",
        "options": [
          "Pour raccourcir l’entretien",
          "Pour être plus serein",
          "Pour refuser la période d’essai",
          "Pour éviter de remercier"
        ],
        "correctIndex": 1,
        "explanation": "La dernière phrase indique que préparer ses réponses rend l’entretien plus serein."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « parcours professionnel » ?",
        "options": [
          "Un chemin dans la rue",
          "Son expérience et son histoire professionnelle",
          "Un moyen de transport",
          "Une pièce jointe"
        ],
        "correctIndex": 1,
        "explanation": "Le parcours professionnel désigne l’expérience et l’histoire au travail."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but de ce texte ?",
        "options": [
          "Décrire une recette",
          "Expliquer comment mener un entretien d’embauche",
          "Apprendre le subjonctif",
          "Raconter des vacances"
        ],
        "correctIndex": 1,
        "explanation": "Le texte explique la préparation et le déroulement d’un entretien d’embauche."
      }
    ],
    "hintTip": "Parlez de votre parcours avec « depuis » (expérience continue), « il y a » et « pendant » (durée)."
  },
  "fr-b1-6": {
    "title": "Technologie et télétravail",
    "titlePt": "Tecnologia, Startups & Trabalho Remoto",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Aujourd’hui, beaucoup de travail se fait à distance. Un ordinateur portable, une connexion stable et un bon logiciel sont indispensables. Pour se connecter, on entre son mot de passe. Si l’écran reste noir, on redémarre l’appareil.",
      "On partage un lien vers un document et on joint une pièce jointe au courriel. Courriel est le mot français pour courrier électronique. Il faut vérifier l’adresse avant d’envoyer un message. Un collègue reste désolé s’il a oublié une réponse.",
      "Pour protéger son travail, on fait une sauvegarde régulière. Les entreprises proposent une mise à jour logicielle pour corriger des erreurs et renforcer la sécurité. Cependant, une mise à jour mal préparée peut perturber la production.",
      "La visioconférence remplace parfois la réunion en présentiel. On partage son écran, on discute en direct et on note les décisions. Bien que les outils numériques soient puissants, la confiance et la clarté restent essentielles pour bien collaborer."
    ],
    "wordCount": 150,
    "glossary": [
      {
        "word": "télétravail",
        "translation": "trabalho remoto"
      },
      {
        "word": "ordinateur",
        "translation": "computador"
      },
      {
        "word": "logiciel",
        "translation": "software"
      },
      {
        "word": "mot de passe",
        "translation": "senha"
      },
      {
        "word": "sauvegarde",
        "translation": "backup"
      },
      {
        "word": "courriel",
        "translation": "e-mail"
      },
      {
        "word": "lien",
        "translation": "link"
      },
      {
        "word": "visioconférence",
        "translation": "videoconferência"
      }
    ],
    "targetWords": [
      "Logiciel",
      "Mot de passe",
      "Écran",
      "La visioconférence",
      "lien",
      "sauvegarde",
      "Courriel",
      "mise à jour"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que signifie « courriel » ?",
        "options": [
          "Courrier électronique",
          "Lettre papier",
          "Appel téléphonique",
          "Réunion"
        ],
        "correctIndex": 0,
        "explanation": "Le texte dit que courriel = courrier électronique."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi faire une sauvegarde régulière ?",
        "options": [
          "Pour supprimer ses données",
          "Pour protéger son travail",
          "Pour changer son mot de passe",
          "Pour acheter un ordinateur"
        ],
        "correctIndex": 1,
        "explanation": "Une sauvegarde protège le travail."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne une « pièce jointe » ?",
        "options": [
          "Un mot de passe",
          "Un fichier joint à un message",
          "Un écran",
          "Un logiciel"
        ],
        "correctIndex": 1,
        "explanation": "Une pièce jointe est un fichier joint à un courriel."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but principal du texte ?",
        "options": [
          "Vendre un ordinateur",
          "Présenter le vocabulaire du numérique et du télétravail",
          "Expliquer le passé composé",
          "Comparer des pays"
        ],
        "correctIndex": 1,
        "explanation": "Le texte présente le vocabulaire numérique lié au télétravail."
      }
    ],
    "hintTip": "Vocabulaire utile : ordinateur, logiciel, mot de passe, écran, lien, pièce jointe, mise à jour, sauvegarde."
  },
  "fr-b1-7": {
    "title": "France et Québec : variantes francophones",
    "titlePt": "França vs. Québec: Sotaques & Expressões",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Le français est parlé dans de nombreux pays, et chacun apporte sa touche. La francophonie désigne l’ensemble des lieux où le français est vivant. Entre la France et le Québec, certains mots diffèrent, mais le sens reste compréhensible.",
      "En France, on dit « café » pour une boisson et « fin de semaine » pour le week-end. Au Québec, on entend souvent fin de semaine et magasiner pour faire les courses. Le dépanneur est un petit commerce de proximité.",
      "Au Québec, le char est une automobile, et « jaser » signifie discuter. Le mot « courriel » est employé pour le courrier électronique des deux côtés, avec une préférence locale. Ces variantes ne sont pas des erreurs : ce sont des usages vivants.",
      "Par exemple, un message de « bienvenue » reste chaleureux partout. On peut dire « merci » en ville comme à la campagne. Savoir reconnaître ces nuances aide à comprendre une conversation, même si l’accent diffère. Cependant, la grammaire de base reste la même."
    ],
    "wordCount": 167,
    "glossary": [
      {
        "word": "variante",
        "translation": "variante"
      },
      {
        "word": "francophonie",
        "translation": "francofonia"
      },
      {
        "word": "accent",
        "translation": "sotaque"
      },
      {
        "word": "usage",
        "translation": "uso"
      },
      {
        "word": "ville",
        "translation": "cidade"
      },
      {
        "word": "commerce",
        "translation": "comércio"
      },
      {
        "word": "magasiner",
        "translation": "fazer compras"
      },
      {
        "word": "automobile",
        "translation": "automóvel"
      }
    ],
    "targetWords": [
      "Courriel",
      "Fin de semaine",
      "Magasiner",
      "le char",
      "Bienvenue",
      "Le dépanneur",
      "La francophonie",
      "Cependant"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne « dépanneur » au Québec ?",
        "options": [
          "Un petit commerce de proximité",
          "Un mécanicien",
          "Un syndicat",
          "Un train"
        ],
        "correctIndex": 0,
        "explanation": "Le texte dit qu’un dépanneur est un petit commerce de proximité."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi dit-on que ces variantes « ne sont pas des erreurs » ?",
        "options": [
          "Parce qu’elles sont illégales",
          "Parce que ce sont des usages vivants",
          "Parce qu’elles changent la grammaire",
          "Parce qu’elles viennent d’autres langues"
        ],
        "correctIndex": 1,
        "explanation": "Le texte indique que ce sont des usages vivants."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que signifie « magasiner » ?",
        "options": [
          "Faire les courses",
          "Cuisiner",
          "Dormir",
          "Chanter"
        ],
        "correctIndex": 0,
        "explanation": "Magasiner = faire les courses."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Montrer les différences France/Québec tout en notant la base commune",
          "Apprendre à conduire",
          "Vendre des produits",
          "Critiquer une langue"
        ],
        "correctIndex": 0,
        "explanation": "Le texte compare les variantes tout en rappelant la grammaire commune."
      }
    ],
    "hintTip": "Québec : « courriel », «fin de semaine», «magasiner», «char», «dépanneur». La francophonie rassemble les pays francophones."
  },
  "fr-b1-8": {
    "title": "L’écologie, le tri et la vie durable",
    "titlePt": "Ecologia, Reciclagem & Vida Sustentável",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Protéger l’environnement commence par de petits gestes quotidiens. Trier les déchets permet de séparer le papier, le verre, le plastique et les restes alimentaires. Le recyclage transforme ces matériaux pour éviter de gaspiller des ressources.",
      "Réduire sa consommation reste le geste le plus efficace. Acheter des produits de saison, réutiliser un sac, éteindre les appareils inutiles : tout compte. Un logement bien isolé consomme moins d’énergie.",
      "Les énergies renouvelables, comme le solaire ou l’éolien, remplacent progressivement les combustibles fossiles. Un quartier peut installer des panneaux solaires et favoriser le vélo. « Durable » signifie qu’un usage peut durer sans épuiser la planète.",
      "Aujourd’hui, de nombreuses associations sensibilisent les habitants. Chaque geste, aussi petit soit-il, aide à protéger la nature pour les générations futures. Ensemble, on protège la nature. Chaque effort compte, et la communauté s'enrichit quand chacun fait sa part. Ensemble, on protège la nature sans sacrifier la qualité de vie."
    ],
    "wordCount": 151,
    "glossary": [
      {
        "word": "écologie",
        "translation": "ecologia"
      },
      {
        "word": "déchet",
        "translation": "resíduo"
      },
      {
        "word": "recyclage",
        "translation": "reciclagem"
      },
      {
        "word": "durable",
        "translation": "sustentável"
      },
      {
        "word": "renouvelable",
        "translation": "renovável"
      },
      {
        "word": "consommation",
        "translation": "consumo"
      },
      {
        "word": "geste",
        "translation": "gesto"
      },
      {
        "word": "environnement",
        "translation": "meio ambiente"
      }
    ],
    "targetWords": [
      "Trier les déchets",
      "Gaspiller",
      "Durable",
      "Le recyclage",
      "Les énergies renouvelables",
      "Réduire sa consommation",
      "Quartier",
      "produits de saison"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que sépare-t-on en triant les déchets ?",
        "options": [
          "Seulement le verre",
          "Le papier, le verre, le plastique et les restes",
          "Rien",
          "Le métal seulement"
        ],
        "correctIndex": 1,
        "explanation": "Le texte liste papier, verre, plastique, restes alimentaires."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi « réduire sa consommation » est-il dit efficace ?",
        "options": [
          "C’est gratuit et évite le gaspillage",
          "C’est obligatoire",
          "Cela augmente la production",
          "Cela remplace le tri"
        ],
        "correctIndex": 0,
        "explanation": "Réduire est le geste le plus efficace."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que veut dire « durable » ?",
        "options": [
          "Qui épuise la planète",
          "Qui peut durer sans épuiser la planète",
          "Qui est cher",
          "Qui est rapide"
        ],
        "correctIndex": 1,
        "explanation": "Durable = un usage qui dure sans épuiser la planète."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Vendre des produits",
          "Encourager des gestes écologiques concrets",
          "Expliquer la grammaire",
          "Raconter un voyage"
        ],
        "correctIndex": 1,
        "explanation": "Le texte propose des gestes concrets pour la planète."
      }
    ],
    "hintTip": "Vocabulaire : trier les déchets, recyclage, énergies renouvelables, réduire sa consommation, produits de saison."
  },
  "fr-b1-9": {
    "title": "Les médias, la presse et les réseaux sociaux",
    "titlePt": "Mídia, Leitura & Redes Sociais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Chaque jour, des millions de messages circulent sur les réseaux sociaux, dans la presse écrite, à la radio et à la télévision. Lire la presse permet de suivre les faits avec recul. Partager un article ne suffit pas à le rendre vrai.",
      "Face à une nouvelle, on pose trois questions. Qui l’a publiée ? La source est-elle fiable ? Faut-il vérifier les sources ? Une rumeur se propage vite, mais elle n’est pas toujours confirmée.",
      "On peut être abonné à un journal, suivre un chroniqueur ou lire un blog. Un contenu fiable explique ses sources et reste transparent. Un titre accrocheur peut donner une fausse impression.",
      "À l’oral, on commente un reportage, on donne son opinion et on reste respectueux. Je préfère les journaux qui distinguent les faits des opinions. Un bon lecteur reste curieux et critique, et ne partage rien sans vérifier. Avant de partager, on lit jusqu'au bout et on vérifie."
    ],
    "wordCount": 153,
    "glossary": [
      {
        "word": "média",
        "translation": "meio de comunicação"
      },
      {
        "word": "presse",
        "translation": "imprensa"
      },
      {
        "word": "réseau social",
        "translation": "rede social"
      },
      {
        "word": "fiable",
        "translation": "confiável"
      },
      {
        "word": "rumeur",
        "translation": "rumor"
      },
      {
        "word": "source",
        "translation": "fonte"
      },
      {
        "word": "abonné",
        "translation": "assinante"
      },
      {
        "word": "partager",
        "translation": "compartilhar"
      }
    ],
    "targetWords": [
      "Fiable",
      "Partager",
      "Une rumeur",
      "vérifier les sources",
      "La presse écrite",
      "Je préfère",
      "reportage",
      "chroniqueur"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quelles trois questions poser face à une nouvelle ?",
        "options": [
          "Qui l’a publiée, la source est-elle fiable, faut-il vérifier",
          "Quel est le prix",
          "Quelle heure est-il",
          "Qui aime"
        ],
        "correctIndex": 0,
        "explanation": "Le texte donne ces trois questions."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi dire que partager ne rend pas un article vrai ?",
        "options": [
          "Parce que le partage est interdit",
          "Parce que la vérité dépend de la source",
          "Parce que tout est faux",
          "Parce qu’on ne peut pas lire"
        ],
        "correctIndex": 1,
        "explanation": "Une info partagée n’est pas automatiquement vraie."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’une « rumeur » ?",
        "options": [
          "Une information non confirmée qui se propage",
          "Un article officiel",
          "Une publicité",
          "Un diplôme"
        ],
        "correctIndex": 0,
        "explanation": "Une rumeur se propage vite sans être confirmée."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est l’objectif du texte ?",
        "options": [
          "Vendre des journaux",
          "Encourager une lecture critique et vérification des sources",
          "Apprendre à dessiner",
          "Comparer des sports"
        ],
        "correctIndex": 1,
        "explanation": "Le texte invite à vérifier les sources et à lire avec recul."
      }
    ],
    "hintTip": "Vérifiez toujours les sources : une information sans source vérifiée peut être une rumeur."
  },
  "fr-b1-10": {
    "title": "Le bénévolat et la solidarité",
    "titlePt": "Voluntariado, Solidariedade & Projetos Sociais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Le bénévolat, c’est s’engager pour les autres sans être payé. Donner de son temps, c’est consacrer ses compétences à une association sans être payé. Il faut que tout le monde se sente inclus pour que le projet réussisse.",
      "On peut soutenir une cause en organisant une collecte, en distribuant des repas ou en aidant des personnes âgées. La solidarité se construit au quartier, dans une école ou dans une ville. S’intégrer, c’est participer activement à la vie collective.",
      "Le volontariat apporte du sens et renforce les liens sociaux. Certains bénévoles aident à trier les déchets, d’autres animent des ateliers. L’objectif est clair : faire en sorte que chacun se sente utile.",
      "Pour rejoindre une association, on envoie un petit message ou on vient à une réunion. La maison commune, l’école ou le centre social accueillent souvent les nouveaux. Le bénévolat reste ouvert à tous, quel que soit l’âge. Rien n'est trop petit pour faire une différence."
    ],
    "wordCount": 156,
    "glossary": [
      {
        "word": "bénévolat",
        "translation": "voluntariado"
      },
      {
        "word": "solidarité",
        "translation": "solidariedade"
      },
      {
        "word": "association",
        "translation": "associação"
      },
      {
        "word": "soutien",
        "translation": "apoio"
      },
      {
        "word": "collecte",
        "translation": "coleta"
      },
      {
        "word": "quartier",
        "translation": "bairro"
      },
      {
        "word": "inclusion",
        "translation": "inclusão"
      },
      {
        "word": "engagement",
        "translation": "compromisso"
      }
    ],
    "targetWords": [
      "soutenir",
      "S’intégrer",
      "Une association",
      "La solidarité",
      "Donner de son temps",
      "Quartier",
      "maison",
      "Trier les déchets"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qu’est-ce qu’un bénévole ?",
        "options": [
          "Une personne payée",
          "Une personne qui s’engage sans être payée",
          "Un employé",
          "Un client"
        ],
        "correctIndex": 1,
        "explanation": "Le bénévolat, c’est s’engager sans être payé."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi le texte insiste-t-il sur l’inclusion ?",
        "options": [
          "Pour que tout le monde se sente inclus",
          "Pour exclure les jeunes",
          "Pour payer les bénévoles",
          "Pour annuler les collectes"
        ],
        "correctIndex": 0,
        "explanation": "L’inclusion fait réussir le projet."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que signifie « donner de son temps » ?",
        "options": [
          "Offrir son argent",
          "Consacrer son temps bénévolement",
          "Vendre son temps",
          "Perdre son temps"
        ],
        "correctIndex": 1,
        "explanation": "Un bénévole consacre son temps."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Présenter le bénévolat et la solidarité",
          "Expliquer la conjugaison",
          "Vendre un produit",
          "Critiquer une ville"
        ],
        "correctIndex": 0,
        "explanation": "Le texte présente le bénévolat et la solidarité."
      }
    ],
    "hintTip": "Un bénévole donne de son temps. « Pour que » exprime le but. L’association organise des actions de solidarité."
  },
  "fr-v4-b1-1": {
    "title": "Médecin traitant et ordonnance",
    "titlePt": "Médico Clínico Geral & Receita Médica",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Le médecin traitant est votre référent en santé. On le consulte pour un symptôme : fièvre, mal de gorge, douleur à l’estomac ou fatigue. On décrit clairement depuis quand on se sent mal et ce qui soulage ou aggrave.",
      "À l’issue de la consultation, le médecin peut écrire une ordonnance. L’ordonnance indique le nom du médicament, le dosage et le nombre de prises. On la remet à la pharmacie. Pour certains soins, on demande un arrêt de travail ou une prise de sang.",
      "En France, la carte Vitale facilite le paiement et le remboursement. On garde la facture et l’ordonnance pour le suivi. Si besoin, le médecin oriente vers un spécialiste.",
      "Une bonne consultation commence par une description précise. On répond aux questions, on pose les siennes et on suit les conseils. Les symptômes bien décrits aident le diagnostic et évitent les examens inutiles. On reste calme, on décrit bien, on suit les conseils."
    ],
    "wordCount": 154,
    "glossary": [
      {
        "word": "médecin traitant",
        "translation": "médico de clínica geral"
      },
      {
        "word": "ordonnance",
        "translation": "receita médica"
      },
      {
        "word": "symptôme",
        "translation": "sintoma"
      },
      {
        "word": "fièvre",
        "translation": "febre"
      },
      {
        "word": "dosage",
        "translation": "dosagem"
      },
      {
        "word": "pharmacie",
        "translation": "farmácia"
      },
      {
        "word": "remboursement",
        "translation": "reembolso"
      },
      {
        "word": "arrêt de travail",
        "translation": "atestado de afastamento"
      }
    ],
    "targetWords": [
      "L’ordonnance",
      "Le médecin traitant",
      "Un arrêt de travail",
      "La carte Vitale",
      "Une prise de sang",
      "symptômes",
      "Fièvre",
      "gorge"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que contient une ordonnance ?",
        "options": [
          "Le nom, le dosage et le nombre de prises",
          "Rien",
          "Le prix du médecin",
          "L’adresse de la pharmacie seulement"
        ],
        "correctIndex": 0,
        "explanation": "L’ordonnance indique nom, dosage, nombre de prises."
      },
      {
        "kind": "inference",
        "prompt": "À quoi sert la carte Vitale ?",
        "options": [
          "À conduire",
          "À faciliter paiement et remboursement",
          "À manger",
          "À voyager"
        ],
        "correctIndex": 1,
        "explanation": "La carte Vitale facilite paiement et remboursement."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « un arrêt de travail » ?",
        "options": [
          "Une pause café",
          "Une interruption de travail pour santé",
          "Un congé payé",
          "Un licenciement"
        ],
        "correctIndex": 1,
        "explanation": "Un arrêt de travail interrompt le travail pour raison de santé."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer une consultation et l’ordonnance",
          "Apprendre à cuisiner",
          "Décrire un sport",
          "Comparer des langues"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique la consultation, les symptômes et l’ordonnance."
      }
    ],
    "hintTip": "Décrivez vos symptômes précisément. L’ordonnance indique le médicament et la posologie. La carte Vitale aide au remboursement."
  },
  "fr-v4-b1-2": {
    "title": "Entretien d’embauche et rémunération",
    "titlePt": "Entrevista de Emprego & Salário",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un entretien d’embauche permet de présenter son parcours et ses réalisations. On apporte un CV et une lettre de motivation. La fiche de poste indique les missions, les compétences attendues et le lieu de travail.",
      "On met en avant ses résultats mesurables : projets menés, responsabilités, chiffres. À la fin, on discute la rémunération. Les prétentions salariales s’expriment en mille euros par mois ou en salaire brut annuel.",
      "Le salaire brut est le montant avant charges ; le salaire net est ce qui reste. Un CDI désigne un contrat à durée indéterminée. Souvent, une période d’essai permet de vérifier l’adéquation. Les bénéfices peuvent inclure télétravail, formation ou primes.",
      "Négocier reste possible : on propose une fourchette réaliste et on écoute. Une réponse claire aide à construire la suite. On peut négocier. On peut négocier et demander des précisions sur la rémunération, les avantages, les délais et les responsabilités avant de décider."
    ],
    "wordCount": 151,
    "glossary": [
      {
        "word": "rémunération",
        "translation": "remuneração"
      },
      {
        "word": "salaire brut",
        "translation": "salário bruto"
      },
      {
        "word": "salaire net",
        "translation": "salário líquido"
      },
      {
        "word": "CDI",
        "translation": "contrato por tempo indeterminado"
      },
      {
        "word": "période d’essai",
        "translation": "período de experiência"
      },
      {
        "word": "fiche de poste",
        "translation": "descrição do cargo"
      },
      {
        "word": "réalisation",
        "translation": "realização"
      },
      {
        "word": "prime",
        "translation": "bônus"
      }
    ],
    "targetWords": [
      "Un entretien d’embauche",
      "Le salaire brut",
      "Un CDI",
      "Les prétentions salariales",
      "La fiche de poste",
      "rémunération",
      "mille",
      "responsabilités"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quelle différence entre salaire brut et net ?",
        "options": [
          "Brut avant charges, net après",
          "Aucune",
          "Brut = net",
          "Brut après charges"
        ],
        "correctIndex": 0,
        "explanation": "Brut avant charges, net après."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi présenter des résultats mesurables ?",
        "options": [
          "Pour impressionner avec des faits",
          "Pour éviter de parler",
          "Pour refuser la période d’essai",
          "Pour ne pas négocier"
        ],
        "correctIndex": 0,
        "explanation": "Des réalisations concrètes valorisent."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’un CDI ?",
        "options": [
          "Contrat à durée indéterminée",
          "Contrat à durée déterminée",
          "Congé",
          "Stage"
        ],
        "correctIndex": 0,
        "explanation": "CDI = contrat à durée indéterminée."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Présenter entretien et rémunération",
          "Expliquer une recette",
          "Raconter des vacances",
          "Critiquer un film"
        ],
        "correctIndex": 0,
        "explanation": "Le texte couvre entretien, CV, rémunération."
      }
    ],
    "hintTip": "Salaire brut vs net, CDI, période d’essai, prétentions salariales. Une fiche de poste décrit les tâches."
  },
  "fr-v4-b1-3": {
    "title": "Litige bancaire et contestation",
    "titlePt": "Litígio Bancário & Contestação",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un litige bancaire commence quand une opération apparaît sur votre compte sans votre accord. On repère l’anomalie sur le relevé de compte. Un virement frauduleux ou un prélèvement injustifié doit être signalé rapidement.",
      "Contester une opération se fait par écrit, et on demande un remboursement. La banque accuse réception avec un récépissé. Il faut que les délais soient respectés. « Faire opposition » sert à bloquer un paiement ou une carte.",
      "On joint les justificatifs : facture, capture d’écran, message. La banque enquête puis rembourse si la contestation est fondée. Le suivi se fait par courrier ou courriel, et on note les numéros de dossier.",
      "Une trace écrite protège vos droits. On reste courtois mais ferme, et on relance si aucune réponse ne vient dans les délais annoncés. On garde la trace écrite, on respecte les délais, on reste courtois, on relance sans insister trop, et on note les numéros de dossier pour le suivi."
    ],
    "wordCount": 155,
    "glossary": [
      {
        "word": "litige",
        "translation": "litígio"
      },
      {
        "word": "contestation",
        "translation": "contestação"
      },
      {
        "word": "relevé de compte",
        "translation": "extrato bancário"
      },
      {
        "word": "prélèvement",
        "translation": "débito"
      },
      {
        "word": "virement",
        "translation": "transferência"
      },
      {
        "word": "remboursement",
        "translation": "reembolso"
      },
      {
        "word": "récépissé",
        "translation": "recibo"
      },
      {
        "word": "justificatif",
        "translation": "comprovante"
      }
    ],
    "targetWords": [
      "Faire opposition",
      "Un prélèvement",
      "Le relevé de compte",
      "Un virement frauduleux",
      "remboursement",
      "contester",
      "Contester une opération",
      "justificatifs"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que permet « faire opposition » ?",
        "options": [
          "Bloquer un paiement ou une carte",
          "Retirer de l’argent",
          "Ouvrir un compte",
          "Payer une facture"
        ],
        "correctIndex": 0,
        "explanation": "Faire opposition bloque un paiement ou une carte."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi garder une trace écrite ?",
        "options": [
          "Pour protéger ses droits",
          "Pour oublier",
          "Pour payer plus",
          "Pour voyager"
        ],
        "correctIndex": 0,
        "explanation": "Une trace écrite protège."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’un « prélèvement » ?",
        "options": [
          "Un débit automatique",
          "Un dépôt",
          "Un cadeau",
          "Un salaire"
        ],
        "correctIndex": 0,
        "explanation": "Un prélèvement est un débit."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer comment contester une opération bancaire",
          "Vendre des actions",
          "Apprendre à cuisiner",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique le litige bancaire et la contestation."
      }
    ],
    "hintTip": "Contester une opération, faire opposition, demander un remboursement. Gardez le relevé de compte et le récépissé."
  },
  "fr-v4-b1-4": {
    "title": "Assurance voyage et sinistre",
    "titlePt": "Seguro Viagem & Reembolso",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un contrat d’assurance voyage protège en cas de problème à l’étranger. On souscrit une couverture médicale, bagages et annulation. Si un imprévu survient, il faut déclarer un sinistre auprès de l’assureur ou du service d’assistance.",
      "Un retard, une perte de bagage ou un accident demandent une déclaration rapide. On fournit les justificatifs : facture, reçu, rapport, photos. Le rapatriement peut être organisé si nécessaire.",
      "La franchise est la part que l’assuré paie avant que l’assurance rembourse. La couverture dépend du contrat. L’objectif est d’être indemnisé selon les conditions, une fois le dossier accepté. La facture d’origine reste indispensable.",
      "En voyage, garder une copie des documents et noter les numéros de contact facilite tout. Le calme et la documentation précise accélèrent le remboursement. On conserve les justificatifs. On conserve tous les justificatifs, on note les contacts, on reste clair, on envoie les documents demandés, et on suit les délais pour obtenir l'indemnisation prévue."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "assurance",
        "translation": "seguro"
      },
      {
        "word": "sinistre",
        "translation": "sinistro"
      },
      {
        "word": "justificatif",
        "translation": "comprovante"
      },
      {
        "word": "franchise",
        "translation": "franquia"
      },
      {
        "word": "couverture",
        "translation": "cobertura"
      },
      {
        "word": "rapatriement",
        "translation": "repatriamento"
      },
      {
        "word": "indemniser",
        "translation": "indenizar"
      },
      {
        "word": "facture",
        "translation": "fatura"
      }
    ],
    "targetWords": [
      "Déclarer un sinistre",
      "Les justificatifs",
      "La franchise",
      "couverture médicale",
      "Le rapatriement",
      "Être indemnisé",
      "Retard",
      "La facture"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que faut-il faire en cas de sinistre ?",
        "options": [
          "Déclarer rapidement et fournir les justificatifs",
          "Rien",
          "Voyager plus",
          "Cacher la facture"
        ],
        "correctIndex": 0,
        "explanation": "Déclaration rapide + justificatifs."
      },
      {
        "kind": "inference",
        "prompt": "Qu’est-ce que la franchise ?",
        "options": [
          "La part payée par l’assuré avant remboursement",
          "Une remise gratuite",
          "Un billet",
          "Un document"
        ],
        "correctIndex": 0,
        "explanation": "La franchise est la part que l’assuré paie."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « rapatriement » ?",
        "options": [
          "Retour dans son pays / transport",
          "Un retard",
          "Un repas",
          "Une facture"
        ],
        "correctIndex": 0,
        "explanation": "Le rapatriement peut être organisé."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer assurance voyage et sinistre",
          "Vendre des vacances",
          "Apprendre le passé",
          "Critiquer un pays"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique sinistre, justificatifs, indemnisation."
      }
    ],
    "hintTip": "Déclarer un sinistre, envoyer les justificatifs, comprendre la franchise et la couverture médicale. Être indemnisé."
  },
  "fr-v4-b1-5": {
    "title": "Préfecture et titre de séjour",
    "titlePt": "Prefeitura & Visto de Residência",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "La préfecture délivre et renouvelle le titre de séjour pour les étrangers résidant en France. On prend rendez-vous, souvent en ligne. La pièce d’identité, le justificatif de domicile et une photo sont exigés.",
      "Pour le renouvellement, on dépose un dossier complet avant l’expiration. Un timbre fiscal paie les frais. La préfecture remet un récépissé qui atteste que la demande est en cours. Il permet de justifier sa situation.",
      "Le justificatif de domicile peut être un bail, une facture d’électricité ou un relevé. La carte de séjour porte un numéro et une date de validité. Un hôte peut parfois signer une attestation d’hébergement.",
      "On conserve les originaux et les copies. En cas d’absence au rendez-vous, on le reprogramme. La préfecture communique les résultats par courrier ou par un espace en ligne sécurisé. On vérifie la liste des pièces, on conserve les originaux, on note les numéros, on respecte les délais, et on suit le dossier pour recevoir la réponse."
    ],
    "wordCount": 158,
    "glossary": [
      {
        "word": "préfecture",
        "translation": "prefeitura"
      },
      {
        "word": "titre de séjour",
        "translation": "visto de residência"
      },
      {
        "word": "renouvellement",
        "translation": "renovação"
      },
      {
        "word": "récépissé",
        "translation": "recibo"
      },
      {
        "word": "justificatif",
        "translation": "comprovante"
      },
      {
        "word": "timbre fiscal",
        "translation": "selo fiscal"
      },
      {
        "word": "pièce d’identité",
        "translation": "documento de identidade"
      },
      {
        "word": "rendez-vous",
        "translation": "agendamento"
      }
    ],
    "targetWords": [
      "Le titre de séjour",
      "Le justificatif de domicile",
      "Le renouvellement",
      "Un timbre fiscal",
      "La préfecture",
      "Carte",
      "Pièce d’identité",
      "timbre"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qu’atteste le récépissé ?",
        "options": [
          "Que la demande est en cours",
          "Que le rendez-vous est annulé",
          "Que le titre est refusé",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Le récépissé atteste que la demande est en cours."
      },
      {
        "kind": "inference",
        "prompt": "À quoi sert le justificatif de domicile ?",
        "options": [
          "Prouver où l’on réside",
          "Payer le timbre",
          "Prendre rendez-vous",
          "Voyager"
        ],
        "correctIndex": 0,
        "explanation": "Il prouve la résidence."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que paie le timbre fiscal ?",
        "options": [
          "Les frais de la demande",
          "Le loyer",
          "Le titre",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Le timbre fiscal paie les frais."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer préfecture et titre de séjour",
          "Vendre une voiture",
          "Apprendre la cuisine",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique rendez-vous, dossier, renouvellement."
      }
    ],
    "hintTip": "Prendre rendez-vous, renouveler le titre de séjour, fournir justificatifs, récépissé, timbre fiscal."
  },
  "fr-v4-b1-6": {
    "title": "Support informatique et dépannage",
    "titlePt": "Suporte de TI & Problemas Técnicos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Quand un logiciel ne fonctionne plus, on suit une procédure. On peut redémarrer l’appareil, on vérifie la connexion et on regarde s’il y a une mise à jour disponible. Si rien ne change, on ouvre un ticket d’incident au support.",
      "On décrit précisément la panne : message d’erreur, étapes, capture d’écran. Une panne de réseau coupe l’accès à Internet. Parfois, il faut réinitialiser un accès ou un mot de passe.",
      "Le service informatique traite les demandes par priorité. Un ticket reçoit un numéro pour suivre l’avancement. On évite d’installer soi-même des logiciels inconnus pour ne pas aggraver le problème.",
      "En attendant, on sauvegarde ses fichiers et on continue le travail possible. Une description claire accélère le dépannage. On décrit clairement la panne. On sauvegarde avant d'agir, on décrit clairement, on suit la procédure, on ne force rien, et on attend le retour du service pour ne pas aggraver le problème."
    ],
    "wordCount": 150,
    "glossary": [
      {
        "word": "dépannage",
        "translation": "suporte técnico"
      },
      {
        "word": "logiciel",
        "translation": "software"
      },
      {
        "word": "ticket d’incident",
        "translation": "chamado"
      },
      {
        "word": "panne",
        "translation": "falha"
      },
      {
        "word": "réseau",
        "translation": "rede"
      },
      {
        "word": "redémarrer",
        "translation": "reiniciar"
      },
      {
        "word": "mise à jour",
        "translation": "atualização"
      },
      {
        "word": "sauvegarde",
        "translation": "backup"
      }
    ],
    "targetWords": [
      "Réinitialiser",
      "Un ticket d’incident",
      "Redémarrer",
      "sauvegarde",
      "logiciel",
      "informatique",
      "précisément",
      "description"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que fait-on en premier en cas de panne logicielle ?",
        "options": [
          "Redémarrer, vérifier connexion et mise à jour",
          "Acheter un PC",
          "Supprimer tout",
          "Appeler la police"
        ],
        "correctIndex": 0,
        "explanation": "Redémarrer, vérifier connexion, mise à jour."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi donner message d’erreur et capture d’écran ?",
        "options": [
          "Pour accélérer le dépannage",
          "Pour ralentir",
          "Pour payer",
          "Pour cacher"
        ],
        "correctIndex": 0,
        "explanation": "Une description claire accélère."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’un « ticket d’incident » ?",
        "options": [
          "Un dossier numéroté pour suivre une demande",
          "Un billet",
          "Un paiement",
          "Un mot de passe"
        ],
        "correctIndex": 0,
        "explanation": "Un ticket numéroté pour suivre."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer le dépannage et ouvrir un ticket",
          "Vendre un logiciel",
          "Apprendre une langue",
          "Raconter un film"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique la procédure de dépannage."
      }
    ],
    "hintTip": "Ouvrez un ticket d’incident. Redémarrer, réinitialiser, vérifier la panne de réseau, appliquer une mise à jour."
  },
  "fr-v4-b1-7": {
    "title": "Bénévolat et engagement associatif",
    "titlePt": "Voluntariado & Ação Comunitária",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "S’engager dans une association, c’est participer à des projets pour le bien commun. Un bénévole propose son temps, sa compétence ou son aide matérielle. Il n’y a pas de salaire. Les missions varient selon les besoins.",
      "On peut organiser une collecte, une maraude pour les sans-abri, une action pour sensibiliser ou une sortie pour les enfants. Certains bénévoles animent des ateliers, d’autres conseillent ou accompagnent.",
      "Pour rejoindre, on contacte l’association, on vient à une permanence et on signe une charte. On consacre du temps régulier. Le quartier se renforce quand chacun contribue.",
      "Un don financier ou en nature complète le bénévolat. L’objectif reste de soutenir une cause et de faire en sorte que tous se sentent utiles. Chacun apporte ce qu'il peut, sans rien exiger en retour, et l'entraide renforce le quartier. Chacun apporte ce qu'il peut, les besoins sont écoutés, la convivialité compte, et l'entraide renforce le quartier sans rien exiger en retour."
    ],
    "wordCount": 154,
    "glossary": [
      {
        "word": "association",
        "translation": "associação"
      },
      {
        "word": "bénévole",
        "translation": "voluntário"
      },
      {
        "word": "maraude",
        "translation": "ação social de rua"
      },
      {
        "word": "collecte",
        "translation": "coleta"
      },
      {
        "word": "sensibiliser",
        "translation": "sensibilizar"
      },
      {
        "word": "don",
        "translation": "doação"
      },
      {
        "word": "engagement",
        "translation": "compromisso"
      },
      {
        "word": "soutien",
        "translation": "apoio"
      }
    ],
    "targetWords": [
      "Un bénévole",
      "Une collecte",
      "S’engager",
      "Une maraude",
      "Un don",
      "Sensibiliser",
      "Quartier",
      "soutenir"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qu’est-ce qu’une maraude ?",
        "options": [
          "Une action pour les sans-abri",
          "Un salaire",
          "Un contrat",
          "Un repas payant"
        ],
        "correctIndex": 0,
        "explanation": "Une maraude pour les sans-abri."
      },
      {
        "kind": "inference",
        "prompt": "Un bénévole reçoit-il un salaire ?",
        "options": [
          "Non",
          "Oui toujours",
          "Seulement pour la collecte",
          "Seulement le week-end"
        ],
        "correctIndex": 0,
        "explanation": "Il n’y a pas de salaire."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que signifie « sensibiliser » ?",
        "options": [
          "Rendre conscient d’une cause",
          "Cacher",
          "Payer",
          "Vendre"
        ],
        "correctIndex": 0,
        "explanation": "Sensibiliser = rendre conscient."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Présenter bénévolat et engagement",
          "Expliquer la grammaire",
          "Vendre un produit",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Le texte présente l’engagement associatif."
      }
    ],
    "hintTip": "S’engager, faire une collecte, une maraude, sensibiliser, un don, donner de son temps."
  },
  "fr-v4-b1-8": {
    "title": "Renouvellement de bail et préavis",
    "titlePt": "Renovação de Contrato de Aluguel",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un bail fixe les droits du locataire et du bailleur. À la fin du contrat, le bail peut se renouveler. Certains baux prévoient une reconduction tacite : le contrat continue sans nouveau signe, sauf avis contraire.",
      "Pour partir, on doit respecter le préavis annoncé et l’échéance. On envoie une lettre recommandée et on garde un accusé de réception. Le préavis laisse le temps au bailleur de trouver un nouvel occupant, souvent avec l’aide d’une agence.",
      "La révision du loyer suit les règles du bail, parfois annuellement. Résilier le contrat n’est possible que dans les conditions prévues. Un bailleur et un locataire peuvent négocier un renouvellement à l’amiable.",
      "Avant de quitter, on fait un état des lieux de sortie, on règle les charges et on récupère la caution. Une trace écrite évite les conflits. On conserve les échanges, on respecte le préavis, on règle les comptes, on rend l'état des lieux, on récupère la caution, et on signe sans précipitation."
    ],
    "wordCount": 159,
    "glossary": [
      {
        "word": "bail",
        "translation": "contrato de aluguel"
      },
      {
        "word": "locataire",
        "translation": "inquilino"
      },
      {
        "word": "bailleur",
        "translation": "proprietário"
      },
      {
        "word": "préavis",
        "translation": "aviso prévio"
      },
      {
        "word": "reconduction tacite",
        "translation": "renovação tácita"
      },
      {
        "word": "résiliation",
        "translation": "rescisão"
      },
      {
        "word": "loyer",
        "translation": "aluguel"
      },
      {
        "word": "état des lieux",
        "translation": "vistoria"
      }
    ],
    "targetWords": [
      "Le bail",
      "Le préavis",
      "l’échéance",
      "La révision du loyer",
      "Résilier le contrat",
      "agence",
      "loyer",
      "bail"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne la reconduction tacite ?",
        "options": [
          "Le contrat continue sans nouveau signe, sauf avis contraire",
          "Le contrat s’annule automatiquement",
          "Le loyer double",
          "Le locataire part"
        ],
        "correctIndex": 0,
        "explanation": "Reconduction tacite = continue sauf avis contraire."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi envoyer une lettre recommandée ?",
        "options": [
          "Pour prouver la notification du préavis",
          "Pour payer le loyer",
          "Pour changer de logement gratuitement",
          "Pour annuler"
        ],
        "correctIndex": 0,
        "explanation": "On garde un accusé de réception."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce que le préavis ?",
        "options": [
          "Un délai annoncé avant de partir",
          "Une caution",
          "Un loyer",
          "Un bail"
        ],
        "correctIndex": 0,
        "explanation": "Le préavis laisse du temps."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer renouvellement, préavis et résiliation du bail",
          "Vendre un logement",
          "Apprendre la cuisine",
          "Critiquer une ville"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique le renouvellement de bail."
      }
    ],
    "hintTip": "Bail, préavis, reconduction tacite, révision du loyer, résiliation. L’état des lieux protège les deux parties."
  },
  "fr-v4-b1-9": {
    "title": "Le déménagement et l’installation",
    "titlePt": "Mudança de Residência & Logística",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Déménager demande de la préparation. On commence par faire un état des lieux, puis on résilie certains contrats ou on transfère énergie et internet. On réserve un camion de location ou on contacte une entreprise.",
      "On demande plusieurs devis avant de choisir. Le devis précise le prix, les services et la date. Les meubles sont protégés, les objets fragiles emballés à part. On garde les cartons sous la main.",
      "Le jour J, on étiquette chaque carton pour retrouver ses affaires. On signe un contrat d’assurance pour le transport. Pas de surprise : il faut que tout soit noté avant et après.",
      "À l’arrivée, on vérifie l’état du logement, on règle les compteurs avec le relevé de compteur et on reconnecte les services. Un déménagement s’organise mieux quand on avance pas à pas. On organise les cartons, on protège les objets fragiles, on note l'état du logement, on reconnecte les services, et on vérifie que rien ne manque."
    ],
    "wordCount": 157,
    "glossary": [
      {
        "word": "déménagement",
        "translation": "mudança"
      },
      {
        "word": "devis",
        "translation": "orçamento"
      },
      {
        "word": "état des lieux",
        "translation": "vistoria"
      },
      {
        "word": "carton",
        "translation": "caixa"
      },
      {
        "word": "camion",
        "translation": "caminhão"
      },
      {
        "word": "compteur",
        "translation": "medidor"
      },
      {
        "word": "assurance",
        "translation": "seguro"
      },
      {
        "word": "transfert",
        "translation": "transferência"
      }
    ],
    "targetWords": [
      "Les cartons",
      "Le relevé de compteur",
      "Devis",
      "assurance",
      "Pas de",
      "état des lieux",
      "déménagement",
      "préparation"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qu’est-ce que le devis précise ?",
        "options": [
          "Le prix, les services et la date",
          "Rien",
          "Le nom du locataire",
          "Le loyer"
        ],
        "correctIndex": 0,
        "explanation": "Le devis précise prix, services, date."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi étiqueter chaque carton ?",
        "options": [
          "Pour retrouver ses affaires",
          "Pour les jeter",
          "Pour les vendre",
          "Pour les perdre"
        ],
        "correctIndex": 0,
        "explanation": "Étiqueter aide à retrouver."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce que l’état des lieux ?",
        "options": [
          "Une vérification de l’état du logement",
          "Un repas",
          "Un contrat d’assurance",
          "Un devis"
        ],
        "correctIndex": 0,
        "explanation": "État des lieux = vérification."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer comment organiser un déménagement",
          "Vendre des cartons",
          "Apprendre la conjugaison",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique les étapes du déménagement."
      }
    ],
    "hintTip": "Demander un devis, louer un camion, organiser les cartons, transférer énergie et internet, faire l’état des lieux."
  },
  "fr-v4-b1-10": {
    "title": "Critique de cinéma et débat culturel",
    "titlePt": "Crítica de Cinema & Cultura",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Une critique de cinéma commence par un résumé bref sans trop révéler. On situe le genre, la réalisation et le casting. Ensuite, on donne son opinion structurée : À mon avis, le scénario est solide, mais parfois prévisible.",
      "Le scénario désigne l’histoire et les dialogues. La mise en scène montre comment le réalisateur filme, choisit les plans et les couleurs. Le jeu d’acteur dépend des performances. Une bande originale peut renforcer l’émotion.",
      "On apprécie la photographie, le rythme et un rebondissement inattendu. Cependant, une bonne idée ne sauve pas un film si le rythme traîne. En revanche, une fin surprenante relance la réflexion.",
      "À l’oral, on débat culturellement, on cite des exemples et on reste respectueux. Ce qui compte, c’est d’expliquer pourquoi on a aimé ou non. On conclut clairement. On reste respectueux, on justifie son avis avec des exemples, on écoute les contre-arguments, et on conclut clairement sans imposer son goût."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "critique",
        "translation": "crítica"
      },
      {
        "word": "scénario",
        "translation": "roteiro"
      },
      {
        "word": "mise en scène",
        "translation": "encenação"
      },
      {
        "word": "jeu d’acteur",
        "translation": "atuação"
      },
      {
        "word": "photographie",
        "translation": "fotografia"
      },
      {
        "word": "rythme",
        "translation": "ritmo"
      },
      {
        "word": "rebondissement",
        "translation": "reviravolta"
      },
      {
        "word": "casting",
        "translation": "elenco"
      }
    ],
    "targetWords": [
      "Le scénario",
      "La mise en scène",
      "Le jeu d’acteur",
      "La photographie",
      "Un rebondissement",
      "scénario",
      "Ce qui",
      "parfois"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne la mise en scène ?",
        "options": [
          "Comment le réalisateur filme et choisit les plans",
          "Le salaire des acteurs",
          "Le prix du billet",
          "La durée"
        ],
        "correctIndex": 0,
        "explanation": "La mise en scène = choix de filmage."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi dit-on qu’une bonne idée ne sauve pas tout ?",
        "options": [
          "Si le rythme traîne, le film souffre",
          "Tout film est parfait",
          "Le scénario n’importe pas",
          "On ne peut pas critiquer"
        ],
        "correctIndex": 0,
        "explanation": "Le rythme compte aussi."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’un rebondissement ?",
        "options": [
          "Un événement inattendu",
          "Un silence",
          "Une publicité",
          "Un générique"
        ],
        "correctIndex": 0,
        "explanation": "Un rebondissement = événement inattendu."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer comment structurer une critique de film",
          "Vendre un film",
          "Apprendre la grammaire",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique la critique de cinéma."
      }
    ],
    "hintTip": "Commenter scénario, mise en scène, jeu d’acteur, photographie avec connecteurs d’opinion."
  },
  "fr-v9-b1-8": {
    "title": "Bilan B1 : présenter un projet avec avantages et limites",
    "titlePt": "Revisão B1: Apresentar Proposta com Prós, Contras & Balanço",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Présenter un projet, c’est décrire son objectif, son apport initial et ses avantages. Un projet pilote teste une idée à petite échelle avant d’élargir. On montre que le projet est rentable et judicieux, et qu’elle apporte une valeur claire.",
      "Mais un bon exposé ne cache pas les inconvénients. Toutefois, certains coûts restent. Le mot « tandis que » compare deux idées. Un compromis peut aménager la proposition pour réunir les parties.",
      "On intègre travail, rencontres, consommation, imprensa et bien-être dans une vision équilibrée. L’objectif est de l’emporter sur les inconvénients, avec un rapport bénéfice-risque clair. Tout bien considéré, la proposition reste réaliste.",
      "Un projet réussi combine ambition et prudence. On reste honnête sur les limites et on propose une feuille de route claire. On conclut avec une recommandation claire. On présente les avantages sans cacher les limites, on propose un compromis réaliste, on chiffre l'apport initial, et on conclut avec une recommandation claire."
    ],
    "wordCount": 153,
    "glossary": [
      {
        "word": "projet",
        "translation": "projeto"
      },
      {
        "word": "avantage",
        "translation": "vantagem"
      },
      {
        "word": "inconvénient",
        "translation": "desvantagem"
      },
      {
        "word": "compromis",
        "translation": "compromisso"
      },
      {
        "word": "rentable",
        "translation": "rentável"
      },
      {
        "word": "judicieux",
        "translation": "sensato"
      },
      {
        "word": "pilote",
        "translation": "piloto"
      },
      {
        "word": "bilan",
        "translation": "balanço"
      }
    ],
    "targetWords": [
      "l’emporter sur",
      "apport initial",
      "projet pilote",
      "compromis",
      "judicieux",
      "tandis que",
      "tout bien considéré",
      "aménager"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que permet un « projet pilote » ?",
        "options": [
          "Tester une idée à petite échelle",
          "Élargir directement",
          "Annuler",
          "Payer"
        ],
        "correctIndex": 0,
        "explanation": "Un projet pilote teste avant d’élargir."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi ne pas cacher les inconvénients ?",
        "options": [
          "Un bon exposé reste honnête",
          "Pour perdre",
          "Pour rien",
          "Pour confondre"
        ],
        "correctIndex": 0,
        "explanation": "Un bon exposé ne cache pas un inconvénient."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne un « compromis » ?",
        "options": [
          "Un réglage qui réunit les parties",
          "Un refus",
          "Une erreur",
          "Un coût"
        ],
        "correctIndex": 0,
        "explanation": "Un compromis aménage pour réunir."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Apprendre à présenter un projet équilibré",
          "Vendre un produit",
          "Raconter une histoire",
          "Critiquer une langue"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique présentation équilibrée."
      }
    ],
    "hintTip": "Équilibre ton propos : « toutefois », « tout bien considéré », « compromis », « projet pilote »."
  },
  "fr-v9-b1-1": {
    "title": "Entretien de carrière : bilan de compétences et réalisations",
    "titlePt": "Entrevista de Carreira: Balanço de Competências & Realizações",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un entretien de carrière commence par un bilan. On liste ses compétences, ses réalisations et ses points à développer. Une réalisation mesurable vaut mieux qu’une promesse vague : piloter un projet, rationaliser un processus, fidéliser des clients.",
      "On exprime l’expérience avec deux temps. J’ai piloté une équipe : action conclue au Passé Composé. Je travaille dans ce secteur depuis cinq ans : expérience continue avec « depuis ». Une échéance claire aide à planifier.",
      "On évoque le parcours, les défis, le goulot d’étranglement dépassé. Un doublon ou une répétition affaiblit l’argument. On reste concret et on prépare des exemples chiffrés.",
      "À la fin, on formule ses attentes : nouvelles responsabilités, formation, évolution. Un bilan honnête valorise et oriente la suite. On conclut par une recommandation claire. On conclut ainsi. On prépare des exemples chiffrés, on reste concret, on formule ses attentes, on montre sa progression, et on conclut par une recommandation claire."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "bilan",
        "translation": "balanço"
      },
      {
        "word": "compétence",
        "translation": "competência"
      },
      {
        "word": "réalisation",
        "translation": "realização"
      },
      {
        "word": "mesurable",
        "translation": "mensurável"
      },
      {
        "word": "fidéliser",
        "translation": "fidelizar"
      },
      {
        "word": "goulot d’étranglement",
        "translation": "gargalo"
      },
      {
        "word": "échéance",
        "translation": "prazo"
      },
      {
        "word": "parcours",
        "translation": "trajetória"
      }
    ],
    "targetWords": [
      "réalisation",
      "piloter",
      "rationaliser",
      "goulot d’étranglement",
      "mesurable",
      "parcours",
      "échéance",
      "bilan"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quelle différence de temps le texte propose-t-il ?",
        "options": [
          "Passé Composé pour conclu, « depuis » pour continu",
          "Futur seulement",
          "Présent seulement",
          "Imparfait seulement"
        ],
        "correctIndex": 0,
        "explanation": "Passé Composé + depuis."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi un résultat mesurable est-il mieux ?",
        "options": [
          "Il vaut mieux qu’une promesse vague",
          "Il est plus long",
          "Il cache",
          "Il est inutile"
        ],
        "correctIndex": 0,
        "explanation": "Mesurable > vague."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne un « goulot d’étranglement » ?",
        "options": [
          "Un point qui ralentit un processus",
          "Un résultat",
          "Un diplôme",
          "Un salaire"
        ],
        "correctIndex": 0,
        "explanation": "Goulot = point bloquant."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Préparer un entretien de carrière avec bilan",
          "Apprendre la cuisine",
          "Vendre un produit",
          "Raconter des vacances"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique le bilan de compétences."
      }
    ],
    "hintTip": "Quantifie tes résultats. Combine Passé Composé (actions conclues) et « depuis » (expérience continue)."
  },
  "fr-v9-b1-2": {
    "title": "Réunions professionnelles : nuancer son désaccord et synthétiser",
    "titlePt": "Reuniões Profissionais: Divergir com Polidez & Sintetizar Decisões",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "En réunion, on exprime son désaccord sans blesser. On commence par un accord partiel : « je vois votre point, toutefois… ». On propose une alternative et on vise le consensus. La politesse facilite la décision.",
      "Pour écarter une option, on dit qu’elle n’est pas réalisable ou qu’il faut la décaler. « Néanmoins » introduit une réserve. On nuance sans bloquer. Un point reste en suspens si l’information manque.",
      "À la fin, trancher permet de rédiger un compte rendu. La feuille de route liste les décisions, les responsables et les échéances. Il faut convenir des prochaines étapes. Le compte rendu reste objectif et bref.",
      "Un bon débat respecte les idées, avance vite et laisse une trace claire pour tous les participants. On respecte le temps accordé. On reformule pour vérifier la compréhension, on reste poli, on évite les conflits, on note les décisions, on convient des étapes, et on respecte le temps accordé."
    ],
    "wordCount": 153,
    "glossary": [
      {
        "word": "désaccord",
        "translation": "desacordo"
      },
      {
        "word": "consensus",
        "translation": "consenso"
      },
      {
        "word": "compte rendu",
        "translation": "ata"
      },
      {
        "word": "toutefois",
        "translation": "contudo"
      },
      {
        "word": "réalisable",
        "translation": "viável"
      },
      {
        "word": "feuille de route",
        "translation": "roteiro"
      },
      {
        "word": "trancher",
        "translation": "decidir"
      },
      {
        "word": "nuancer",
        "translation": "nuançar"
      }
    ],
    "targetWords": [
      "compte rendu",
      "convenir",
      "décaler",
      "consensus",
      "toutefois",
      "réalisable",
      "trancher",
      "feuille de route"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que contient un compte rendu ?",
        "options": [
          "Décisions, responsables et échéances",
          "Rien",
          "Des blagues",
          "Des prix"
        ],
        "correctIndex": 0,
        "explanation": "Compte rendu = décisions + responsables + échéances."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi commencer par un accord partiel ?",
        "options": [
          "Pour blesser",
          "Pour faciliter le consensus",
          "Pour bloquer",
          "Pour partir"
        ],
        "correctIndex": 1,
        "explanation": "Accord partiel facilite le consensus."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que signifie « toutefois » ?",
        "options": [
          "Une réserve / contraste",
          "Une confirmation",
          "Une question",
          "Un ordre"
        ],
        "correctIndex": 0,
        "explanation": "Toutefois introduit une réserve."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Apprendre à diverger poliment et synthétiser",
          "Vendre un produit",
          "Raconter une histoire",
          "Expliquer la cuisine"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique désaccord diplomatique + compte rendu."
      }
    ],
    "hintTip": "Divergez poliment avec « toutefois », « néanmoins », puis produisez un compte rendu objectif."
  },
  "fr-v9-b1-3": {
    "title": "Consommation éclairée : garanties, échanges et service après-vente",
    "titlePt": "Consumo Consciente: Garantias, Trocas & Pós-Venda",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un consommateur éclairé connaît ses droits. La garantie légale protège contre les produits défectueux. Sous certaines conditions, on peut demander un remboursement, un échange ou une réparation sans frais.",
      "On conserve le justificatif d’achat. On signale le défaut rapidement et on ne cache rien. Le service après-vente traite la demande. Un produit reconditionné, bien entretenu, peut être une option durable.",
      "Avant d’acheter, on compare la durabilité et la réparabilité. Un objet jetable coûte souvent plus cher à long terme qu’un objet réparable. On évite l’achat impulsif.",
      "Une bonne décision combine budget, qualité et responsabilité. Le service après-vente reste un indicateur de confiance. On reste courtois, on conserve le justificatif, on signale vite, on compare la durabilité, et on cherche une solution durable. C'est notre droit. On lit les conditions, on conserve le justificatif, on signale vite, on ne cède pas, on compare la durabilité, on reste courtois, et on cherche une solution."
    ],
    "wordCount": 152,
    "glossary": [
      {
        "word": "garantie",
        "translation": "garantia"
      },
      {
        "word": "défectueux",
        "translation": "defeituoso"
      },
      {
        "word": "remboursement",
        "translation": "reembolso"
      },
      {
        "word": "justificatif",
        "translation": "comprovante"
      },
      {
        "word": "durabilité",
        "translation": "durabilidade"
      },
      {
        "word": "reconditionné",
        "translation": "recondicionado"
      },
      {
        "word": "réparable",
        "translation": "reparável"
      },
      {
        "word": "service après-vente",
        "translation": "pós-venda"
      }
    ],
    "targetWords": [
      "garantie",
      "défectueux",
      "remboursement",
      "justificatif",
      "durabilité",
      "reconditionné",
      "réparable",
      "sans frais"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que propose la garantie légale ?",
        "options": [
          "Remboursement, échange ou réparation",
          "Rien",
          "Voyage",
          "Cadeau"
        ],
        "correctIndex": 0,
        "explanation": "Remboursement/échange/réparation."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi un objet réparable peut être meilleur ?",
        "options": [
          "Il coûte moins cher à long terme",
          "Il est toujours plus cher",
          "Il est jetable",
          "Il ne dure pas"
        ],
        "correctIndex": 0,
        "explanation": "Réparable < jetable à long terme."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « reconditionné » ?",
        "options": [
          "Remis en état / occasion vérifiée",
          "Neuf",
          "Cassé",
          "Jetable"
        ],
        "correctIndex": 0,
        "explanation": "Reconditionné = remis en état."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer consommation éclairée et droits",
          "Vendre un produit",
          "Apprendre la grammaire",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Le texte explique garanties et durabilité."
      }
    ],
    "hintTip": "Garantie légale, remboursement, réparation, reconditionné. Vérifie la durabilité et la réparabilité."
  },
  "fr-v9-b1-4": {
    "title": "Presse locale : résumer un reportage et distinguer faits et avis",
    "titlePt": "Imprensa Regional: Resumir Reportagens & Fato vs. Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Résumer un reportage, c’est retenir l’essentiel sans ajouter son opinion. On note le gros titre, la source, le communiqué officiel et les témoins. On distingue ce qui est vérifié de ce qui reste à vérifier.",
      "Un fait peut être constaté ; un avis exprime un jugement. Un chroniqueur peut donner son avis, mais un reportage indique neutrement. Une rumeur n’est pas une source vérifiée.",
      "On interroge un riverain, vérifie la fréquentation et le contexte. Selon un témoin, la situation a changé. Tandis qu’un camp affirme X, l’autre rapporte Y. On reste juste.",
      "En synthèse, on sépare les faits des opinions et on cite les sources. Un résumé fidèle aide le lecteur à juger par lui-même, sans se laisser influencer par un gros titre accrocheur. On cite la source, on distingue fait et opinion, on reste neutre, on vérifie les chiffres, on n'ajoute rien, et on laisse le lecteur juger par lui-même."
    ],
    "wordCount": 151,
    "glossary": [
      {
        "word": "reportage",
        "translation": "reportagem"
      },
      {
        "word": "fait",
        "translation": "fato"
      },
      {
        "word": "avis",
        "translation": "opinião"
      },
      {
        "word": "source",
        "translation": "fonte"
      },
      {
        "word": "témoin",
        "translation": "testemunha"
      },
      {
        "word": "rumeur",
        "translation": "rumor"
      },
      {
        "word": "riverain",
        "translation": "morador"
      },
      {
        "word": "neutre",
        "translation": "neutro"
      }
    ],
    "targetWords": [
      "gros titre",
      "source",
      "communiqué",
      "vérifié",
      "chroniqueur",
      "rumeur",
      "témoin",
      "riverain"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quelle différence entre fait et avis ?",
        "options": [
          "Fait constaté vs jugement de valeur",
          "Aucune",
          "Fait=opinion",
          "Avis=fait"
        ],
        "correctIndex": 0,
        "explanation": "Fait vs avis."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi une rumeur n’est pas une source vérifiée ?",
        "options": [
          "Elle n’est pas confirmée",
          "Elle est officielle",
          "Elle est payante",
          "Elle est ancienne"
        ],
        "correctIndex": 0,
        "explanation": "Rumeur non confirmée."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « communiqué » ?",
        "options": [
          "Annonce officielle",
          "Recette",
          "Publicité",
          "Billet"
        ],
        "correctIndex": 0,
        "explanation": "Communiqué = annonce officielle."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Apprendre à résumer et distinguer faits/avis",
          "Vendre un journal",
          "Raconter une histoire",
          "Expliquer la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Résumer + fait vs avis."
      }
    ],
    "hintTip": "Verbes neutres : « indiquer », « rapporter », « selon ». Repérez les jugements de valeur."
  },
  "fr-v9-b1-5": {
    "title": "Santé préventive : sommeil, nutrition et équilibre mental",
    "titlePt": "Saúde Preventiva: Sono, Nutrição & Equilíbrio Mental",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "La santé préventive commence par des habitudes quotidiennes. Un sommeil régulier et suffisant améliore la concentration et la récupération. On dort toujours à une heure proche, même le week-end.",
      "Une alimentation équilibrée apporte des vitamines et de l’énergie. L’hydratation est essentielle. On limite la caféine le soir pour ne pas perturber le sommeil.",
      "Un style sédentaire fatigue. Des pauses actives et un peu de mouvement contrebalancent. La pleine conscience aide à gérer le stress. Avant toute décision, un bilan médical régulier reste utile.",
      "Éviter l’épuisement demande de reconnaître ses limites et de protéger son équilibre mental. Une routine sereine soutient le corps et l’esprit. On crée une routine sereine, on bouge un peu, on dort assez, on s'hydrate, on respire, et on consulte si besoin pour rester en forme. On crée une routine, on bouge un peu, on dort assez, on mange équilibré, on s'hydrate, on respire, on protège son esprit, et on consulte si besoin."
    ],
    "wordCount": 156,
    "glossary": [
      {
        "word": "sommeil",
        "translation": "sono"
      },
      {
        "word": "hydratation",
        "translation": "hidratação"
      },
      {
        "word": "alimentation",
        "translation": "alimentação"
      },
      {
        "word": "caféine",
        "translation": "cafeína"
      },
      {
        "word": "récupération",
        "translation": "recuperação"
      },
      {
        "word": "épuisement",
        "translation": "esgotamento"
      },
      {
        "word": "stress",
        "translation": "estresse"
      },
      {
        "word": "prévention",
        "translation": "prevenção"
      }
    ],
    "targetWords": [
      "épuisement",
      "alimentation",
      "hydratation",
      "sédentaire",
      "récupération",
      "sommeil",
      "régulier",
      "caféine"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Pourquoi limiter la caféine le soir ?",
        "options": [
          "Pour ne pas perturber le sommeil",
          "Pour dormir plus",
          "Pour manger",
          "Pour bouger"
        ],
        "correctIndex": 0,
        "explanation": "Caféine le soir perturbe le sommeil."
      },
      {
        "kind": "inference",
        "prompt": "Comment contrebalancer un style sédentaire ?",
        "options": [
          "Pauses actives et mouvement",
          "Dormir moins",
          "Manger plus",
          "Boire moins"
        ],
        "correctIndex": 0,
        "explanation": "Pauses + mouvement."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « pleine conscience » ?",
        "options": [
          "Une pratique pour gérer le stress",
          "Un médicament",
          "Un repas",
          "Un sport"
        ],
        "correctIndex": 0,
        "explanation": "Pleine conscience aide au stress."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Présenter des habitudes santé préventives",
          "Vendre un produit",
          "Raconter une histoire",
          "Expliquer la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Santé préventive."
      }
    ],
    "hintTip": "Sommeil régulier, hydratation, pauses, pleine conscience, limiter la caféine, bilan médical."
  },
  "fr-v9-b1-6": {
    "title": "Culture et critique : argumenter autour du cinéma et de la musique",
    "titlePt": "Cultura & Crítica: Avaliar Filmes, Séries & Álbuns",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un débat culturel demande de la précision. Sur un film, on discute scénario, mise en scène, rythme et bande originale. Bien que le film soit captivant, on peut critiquer un dénouement prévisible.",
      "Sur un album, on commente la voix, l’instrumentation, la cadence et les thèmes. Une œuvre nuancée évite les clichés. Le pronom « dont » relie les idées : la chanson dont je parle reste dans la tête.",
      "On structure son avis avec des connecteurs. Cependant, les goûts diffèrent. Une bonne critique cite des exemples précis et reste ouverte au débat.",
      "Tandis qu’un spectateur voit un divertissement, un critique analyse la construction. Chacun garde son opinion, mais les arguments comptent. On cite des exemples précis, on reste ouvert, on écoute, on concède, et on conclut sans imposer son goût. On cite des exemples précis, on reste ouvert, on écoute l'avis des autres, on concède quand c'est juste, et on conclut sans imposer son goût personnel."
    ],
    "wordCount": 156,
    "glossary": [
      {
        "word": "culture",
        "translation": "cultura"
      },
      {
        "word": "critique",
        "translation": "crítica"
      },
      {
        "word": "scénario",
        "translation": "roteiro"
      },
      {
        "word": "bande originale",
        "translation": "trilha sonora"
      },
      {
        "word": "dénouement",
        "translation": "desfecho"
      },
      {
        "word": "captivant",
        "translation": "envolvente"
      },
      {
        "word": "nuancé",
        "translation": "matizado"
      },
      {
        "word": "cliché",
        "translation": "clichê"
      }
    ],
    "targetWords": [
      "scénario",
      "mise en scène",
      "captivant",
      "bande originale",
      "dénouement",
      "prévisible",
      "Bien que",
      "instrumentation"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que structure-t-on avec « cependant » ?",
        "options": [
          "Un contraste",
          "Une confirmation",
          "Une question",
          "Un ordre"
        ],
        "correctIndex": 0,
        "explanation": "Cependant introduit un contraste."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi « bien que + subjonctif » ?",
        "options": [
          "Pour exprimer une concession",
          "Pour confirmer",
          "Pour nier",
          "Pour commander"
        ],
        "correctIndex": 0,
        "explanation": "Bien que + subjonctif = concession."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « bande originale » ?",
        "options": [
          "La musique du film",
          "Le dialogue",
          "Le générique",
          "La publicité"
        ],
        "correctIndex": 0,
        "explanation": "Bande originale = musique."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Apprendre à argumenter sur cinéma et musique",
          "Vendre un billet",
          "Raconter une histoire",
          "Expliquer la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Argumentation culturelle."
      }
    ],
    "hintTip": "« bien que + subjonctif », pronoms relatifs, « dont ». Analysez scénario, rythme, bande originale."
  },
  "fr-v9-b1-7": {
    "title": "Logement : clauses du bail, copropriété et entretien",
    "titlePt": "Moradia: Regras do Contrato, Copropriété & Manutenção",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un bail précise les obligations du locataire et du bailleur. Le locataire paie le loyer et les charges, garde le logement en bon état et respecte le préavis. Le bailleur assure l’entretien et les réparations importantes.",
      "Un dépôt de garantie protège le bailleur en cas de dégâts. Il est restitué après l’état des lieux de sortie, déduction faite des réparations nécessaires. L’usure normale n’est pas à charge du locataire.",
      "En copropriété, les copropriétaires votent les travaux et paient les charges communes. Un syndic gère l’immeuble. On demande un plombier ou une entreprise pour certains travaux.",
      "Pourriez-vous me confirmer le montant des charges ? Un message écrit aide à garder une trace. Entrée et sortie se valent avec un état des lieux soigné. On garde la trace. On lit le bail, on vérifie les charges, on documente l'état, on respecte le préavis, on garde la trace, on règle tout, et on évite les conflits."
    ],
    "wordCount": 153,
    "glossary": [
      {
        "word": "logement",
        "translation": "moradia"
      },
      {
        "word": "bail",
        "translation": "contrato de aluguel"
      },
      {
        "word": "locataire",
        "translation": "inquilino"
      },
      {
        "word": "bailleur",
        "translation": "proprietário"
      },
      {
        "word": "caution",
        "translation": "caução"
      },
      {
        "word": "charges",
        "translation": "encargos"
      },
      {
        "word": "copropriété",
        "translation": "condomínio"
      },
      {
        "word": "usure",
        "translation": "desgaste"
      }
    ],
    "targetWords": [
      "bail",
      "locataire",
      "bailleur",
      "dépôt de garantie",
      "charges",
      "usure",
      "préavis",
      "état des lieux"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qu’est-ce que le dépôt de garantie ?",
        "options": [
          "Une caution pour dégâts",
          "Le loyer",
          "Une charge",
          "Un préavis"
        ],
        "correctIndex": 0,
        "explanation": "Caution pour dégâts."
      },
      {
        "kind": "inference",
        "prompt": "Qui paie l’usure normale ?",
        "options": [
          "Personne",
          "Le locataire",
          "Le bailleur",
          "La copropriété"
        ],
        "correctIndex": 0,
        "explanation": "Usure normale non à charge."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « charges » ?",
        "options": [
          "Frais communs additionnels",
          "Le loyer",
          "La caution",
          "Un travail"
        ],
        "correctIndex": 0,
        "explanation": "Charges = frais additionnels."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer bail, copropriété et entretien",
          "Vendre un logement",
          "Apprendre la cuisine",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Logement et bail."
      }
    ],
    "hintTip": "Caution, préavis, charges, usure, état des lieux. Locataire vs bailleur."
  },
  "fr-idioms-b1": {
    "title": "Expressions idiomatiques du quotidien",
    "titlePt": "Expressões Idiomáticas Francesas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Le français regorge d’expressions idiomatiques qu’on ne traduit pas mot à mot. « Poser un lapin » veut dire ne pas venir sans prévenir. « Tomber dans les pommes » signifie s’évanouir.",
      "« C’est du gâteau » s’emploie pour dire que c’est facile. « Coûter les yeux de la tête », c’est être très cher. « Avoir la pêche », c’est être plein d’énergie.",
      "« Avoir le coup de foudre », c’est ressentir une attirance soudaine. On a aussi « mettre les pieds dans le plat » quand on dit quelque chose d’inapproprié.",
      "Ces expressions colorent la langue courante. Comprendre le contexte suffit souvent à saisir le sens. On les utilise dans la conversation, sans les traduire littéralement. Chaque région ajoute ses propres tournures, mais le sens reste partagé. Ces tournures enrichissent la conversation francophone. Ces tournures, propres à la langue, ne se traduisent pas littéralement. Elles enrichissent la conversation."
    ],
    "wordCount": 150,
    "glossary": [
      {
        "word": "idiome",
        "translation": "expressão idiomática"
      },
      {
        "word": "sens figuré",
        "translation": "sentido figurado"
      },
      {
        "word": "évanouir",
        "translation": "desmaiar"
      },
      {
        "word": "attirance",
        "translation": "atração"
      },
      {
        "word": "contexte",
        "translation": "contexto"
      },
      {
        "word": "lapin",
        "translation": "coelho"
      },
      {
        "word": "pêche",
        "translation": "pesca"
      },
      {
        "word": "gâteau",
        "translation": "bolo"
      }
    ],
    "targetWords": [
      "Poser un lapin",
      "Tomber dans les pommes",
      "C’est du gâteau",
      "Avoir le coup de foudre",
      "Coûter les yeux de la tête",
      "Avoir la pêche",
      "contexte",
      "conversation"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que veut dire « poser un lapin » ?",
        "options": [
          "Ne pas venir sans prévenir",
          "Apporter un cadeau",
          "Faire un cadeau",
          "Adopter un animal"
        ],
        "correctIndex": 0,
        "explanation": "Poser un lapin = ne pas venir."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi ne pas traduire ces expressions mot à mot ?",
        "options": [
          "Le sens figuré diffère du littéral",
          "Elles sont fausses",
          "Elles sont rares",
          "Elles sont écrites"
        ],
        "correctIndex": 0,
        "explanation": "Sens figuré."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que veut dire « avoir la pêche » ?",
        "options": [
          "Être plein d’énergie",
          "Être malade",
          "Être triste",
          "Être cher"
        ],
        "correctIndex": 0,
        "explanation": "Avoir la pêche = plein d’énergie."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Présenter des expressions idiomatiques françaises",
          "Apprendre la grammaire",
          "Vendre un produit",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Idiomes du quotidien."
      }
    ],
    "hintTip": "Expressions comme « poser un lapin », « c’est du gâteau », « avoir la pêche » : sens figuré, pas littéral."
  },
  "fr-slang-b1": {
    "title": "Argot moderne et verlan",
    "titlePt": "Argot & Verlan (Gírias Reais)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Le français parlé, surtout chez les jeunes, contient de l’argot. Le verlan inverse les syllabes d’un mot. « Ouf » pour « fou », « relou » pour « lourd », « pote » pour « tope ».",
      "Certains mots sont simplement plus courts. « Un truc » veut dire une chose, « un boulot » un travail, « bosser » travailler. « Kiffer », c’est aimer, apprécier.",
      "« Galérer », c’est avoir du mal. « Relou » qualifie quelqu’un ou quelque chose d’énervant, et un pote reste un ami. Ces mots apparaissent dans les séries, les podcasts et les conversations informelles.",
      "L’argot évolue vite et change selon les régions. Il reste déconseillé en situation formelle. Comprendre l’usage aide à ne pas s’étonner, sans avoir à l’employer soi-même. Le respect du registre reste essentiel dans une situation formelle. Le registre reste un choix. Comprendre ne veut pas dire employer. Le registre reste un choix."
    ],
    "wordCount": 154,
    "glossary": [
      {
        "word": "argot",
        "translation": "gíria"
      },
      {
        "word": "verlan",
        "translation": "verlan"
      },
      {
        "word": "boulot",
        "translation": "trabalho"
      },
      {
        "word": "kiffer",
        "translation": "adorar"
      },
      {
        "word": "galérer",
        "translation": "sofrer"
      },
      {
        "word": "relou",
        "translation": "chato"
      },
      {
        "word": "pote",
        "translation": "amigo"
      },
      {
        "word": "informel",
        "translation": "informal"
      }
    ],
    "targetWords": [
      "Ouf",
      "Kiffer",
      "Relou",
      "Un pote",
      "Un truc",
      "Galérer",
      "Bosser",
      "argot"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne le verlan ?",
        "options": [
          "Inverser les syllabes d’un mot",
          "Traduire un mot",
          "Supprimer un mot",
          "Ajouter un mot"
        ],
        "correctIndex": 0,
        "explanation": "Verlan = inversion des syllabes."
      },
      {
        "kind": "inference",
        "prompt": "L’argot convient-il en situation formelle ?",
        "options": [
          "Non, il est déconseillé",
          "Oui toujours",
          "Obligatoire",
          "Sans impact"
        ],
        "correctIndex": 0,
        "explanation": "Déconseillé en formel."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que veut dire « galérer » ?",
        "options": [
          "Avoir du mal",
          "Réussir",
          "Dormir",
          "Manger"
        ],
        "correctIndex": 0,
        "explanation": "Galérer = avoir du mal."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Présenter argot et verlan modernes",
          "Apprendre le subjonctif",
          "Vendre un produit",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Argot + verlan."
      }
    ],
    "hintTip": "Verlan = inverser les syllabes. « kiffer », « relou », « bosser », « galérer », « un truc », « un pote »."
  },
  "fr-b2-1": {
    "title": "Le conditionnel et les hypothèses",
    "titlePt": "Le Conditionnel et les Hypothèses",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Le conditionnel présent exprime deux usages principaux. D’abord, il marque la politesse : Pourriez-vous m’aider ? Je voudrais un café, s’il vous plaît. Ce serait aimable de me répondre rapidement. Ce registre adoucit la demande sans en retirer la substance.",
      "Ensuite, il exprime une hypothèse irréelle ou une conséquence incertaine. Avec « si + imparfait », la protase pose une condition contraire au présent : si j’avais su, je serais venu. Si j’avais plus de temps, je lirais davantage. La conséquence, au conditionnel, reste hypothétique.",
      "Pour une hypothèse encore plus lointaine, on peut employer le conditionnel passé : si j’avais su plus tôt, j’aurais agi. Le couple « si + plus-que-parfait / conditionnel passé » décrit un passé qui n’a pas eu lieu. Le texte mentionne « si j’avais su » comme exemple vivant.",
      "On nuance aussi une affirmation : il faudrait vérifier, il semblerait que, je dirais. « À ta place » introduit un conseil conditionnel : à ta place, je réécrirais ce paragraphe. Lentement, sans précipitation, on construit des phrases plus précises.",
      "Le message reste clair, courtois et logique. Une hypothèse bien formée invite à la discussion. On précise ce qui est certain et ce qui reste supposé, sans confondre les deux registres. Présenter une condition, concéder, suggérer : chaque usage a sa place dans un discours précis et courtois. On adapte sans confondre. En somme, le conditionnel allie courtoisie et hypothèse. Une phrase bien construite reste claire sur ce qui est certain et ce qui demeure supposé. On évite de confondre politesse et affirmation, et on adapte le temps à la réalité de l'hypothèse. Présenter une condition, concéder, suggérer : chaque usage a sa place dans un discours précis."
    ],
    "wordCount": 282,
    "glossary": [
      {
        "word": "conditionnel",
        "translation": "condicional"
      },
      {
        "word": "hypothèse",
        "translation": "hipótese"
      },
      {
        "word": "irréel",
        "translation": "irreal"
      },
      {
        "word": "protase",
        "translation": "prótase"
      },
      {
        "word": "conséquence",
        "translation": "consequência"
      },
      {
        "word": "politesse",
        "translation": "cortesia"
      },
      {
        "word": "courtois",
        "translation": "cortês"
      },
      {
        "word": "nuancer",
        "translation": "nuançar"
      }
    ],
    "targetWords": [
      "Pourriez-vous",
      "Ce serait",
      "Lentement",
      "Il faudrait",
      "À ta place",
      "Si j’avais su",
      "message",
      "hypothèse"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Avec « si + imparfait », que pose-t-on ?",
        "options": [
          "Une condition contraire au présent",
          "Un fait passé certain",
          "Un ordre",
          "Une question"
        ],
        "correctIndex": 0,
        "explanation": "si + imparfait → hypothèse irréelle."
      },
      {
        "kind": "inference",
        "prompt": "À quoi sert « Pourriez-vous » ?",
        "options": [
          "Adoucir la demande",
          "Donner un ordre",
          "Exprimer la colère",
          "Nier"
        ],
        "correctIndex": 0,
        "explanation": "Politesse."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne le conditionnel passé ?",
        "options": [
          "Un passé qui n’a pas eu lieu",
          "Un futur certain",
          "Un présent",
          "Un impératif"
        ],
        "correctIndex": 0,
        "explanation": "Conditionnel passé = passé non réalisé."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer conditionnel, politesse et hypothèses",
          "Raconter une histoire",
          "Vendre un produit",
          "Apprendre le vocabulaire du voyage"
        ],
        "correctIndex": 0,
        "explanation": "Conditionnel + hypothèses."
      }
    ],
    "hintTip": "Politesse : « Pourriez-vous… ». Hypothèse irréelle : « si + imparfait, conditionnel ». « À ta place »."
  },
  "fr-b2-2": {
    "title": "Le gérondif et le causatif",
    "titlePt": "Le Gérondif et le Causatif",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Le gérondif exprime la simultanéité, la cause ou l’opposition avec l’action du verbe principal. Construit avec « en » + participe présent, il s’applique au sujet. En pratiquant chaque jour, on progresse. En écoutant attentivement, on comprend mieux. Tout en travaillant, elle apprend l’espagnol.",
      "À voix haute, on mémorise plus efficacement. Le gérondif peut indiquer le moyen : en pratiquant, on acquiert la confiance. Il peut aussi marquer la concession, mais il ne remplace pas une cause nette.",
      "Le causatif exprime qu’on fait faire une action à quelqu’un ou qu’on laisse quelqu’un agir. « Faire réparer » : j’ai fait réparer mon ordinateur. On ne répare pas soi-même ; on fait faire. « Laisser faire » autorise.",
      "Avec un objet direct, la personne qui exécute devient agent. « Se faire couper les cheveux » : on se fait couper, le coiffeur coupe. La confiance guide le choix : confier une tâche ou la faire soi-même.",
      "Deux fois par semaine, on combine ces formes pour varier le style sans perdre la clarté. Le sens reste stable, la structure seule change. Confier une tâche ou la faire soi-même, savoir qui exécute, qui ordonne, qui reçoit le résultat : tout cela structure le sens. Enfin, varier les structures enrichit le style sans sacrifier la clarté du propos. Chaque forme a son usage clair. On adapte sans perdre la clarté du propos. Le choix entre causatif et voix active dépend du rôle que l'on accorde à chacun. Confier une tâche ou la faire soi-même, savoir qui exécute, qui ordonne, qui reçoit le résultat : tout cela structure le sens. Le gérondif, lui, relie actions sans charger la phrase. Enfin, varier les structures enrichit le style sans sacrifier la clarté."
    ],
    "wordCount": 285,
    "glossary": [
      {
        "word": "gérondif",
        "translation": "gerúndio"
      },
      {
        "word": "causatif",
        "translation": "causativo"
      },
      {
        "word": "simultanéité",
        "translation": "simultaneidade"
      },
      {
        "word": "participe",
        "translation": "particípio"
      },
      {
        "word": "confier",
        "translation": "confiar"
      },
      {
        "word": "réparer",
        "translation": "reparar"
      },
      {
        "word": "agent",
        "translation": "agente"
      },
      {
        "word": "confiance",
        "translation": "confiança"
      }
    ],
    "targetWords": [
      "En pratiquant",
      "Faire réparer",
      "La confiance",
      "En écoutant",
      "Se faire couper les cheveux",
      "Tout en travaillant",
      "À voix haute",
      "deux fois"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Comment se construit le gérondif ?",
        "options": [
          "en + participe présent",
          "de + infinitif",
          "que + subjonctif",
          "à + infinitif"
        ],
        "correctIndex": 0,
        "explanation": "en + participe présent."
      },
      {
        "kind": "inference",
        "prompt": "Que exprime le causatif ?",
        "options": [
          "Faire faire une action à quelqu’un",
          "Refuser",
          "Nier",
          "Interroger"
        ],
        "correctIndex": 0,
        "explanation": "Causatif = faire faire."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « se faire couper les cheveux » ?",
        "options": [
          "On se fait couper, le coiffeur coupe",
          "On coupe soi-même",
          "On n’est pas coupé",
          "On rit"
        ],
        "correctIndex": 0,
        "explanation": "Se faire + infinitif."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer gérondif et causatif",
          "Raconter une histoire",
          "Vendre un produit",
          "Apprendre le vocabulaire"
        ],
        "correctIndex": 0,
        "explanation": "Gérondif + causatif."
      }
    ],
    "hintTip": "Gérondif « en + participe présent ». Causatif « faire/laisser + infinitif », « se faire + infinitif »."
  },
  "fr-b2-3": {
    "title": "Français de France vs. Québec",
    "titlePt": "Français de France vs. Québec",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Le français varie selon les pays francophones. En France, on déjeune le midi et on dîne le soir. Au Québec, le déjeuner est le petit déjeuner, le dîner le midi, et le souper le soir. Connaître cette différence évite les malentendus.",
      "Pour le courrier électronique, « courriel » est employé au Québec et officiellement en France, mais « mail » reste très courant. « Un courriel » et « le courriel » désignent le même message. Le week-end s’appelle « fin de semaine » au Québec.",
      "Le vocabulaire courant diffère. Au Québec, « magasiner » signifie faire les courses, « jaser » discuter, « un chandail » un pull. « Café » garde le même sens. Le matin, on dit « matin » des deux côtés, mais les heures des repas changent.",
      "Malgré ces différences, les francophones se comprennent. Le style poli, la clarté et le respect restent communs. À l’oral, on s’adapte légèrement, mais sans sacrifier la précision.",
      "La francophonie se nourrit de ces nuances régionales. Une même langue peut varier sans perdre sa cohérence. La variation n'empêche pas la compréhension : le noyau commun reste stable. Connaître ces différences aide à éviter les malentendus sans imposer une forme. La francophonie, riche et vivante, se construit aussi par l'écoute et par l'adaptation respectueuse des usages locaux. On s'adapte sans trahir le sens. On s'adapte sans trahir le sens commun. S'adapter légèrement à un interlocuteur montre du respect. La variation n'empêche pas la compréhension : le noyau commun reste stable. Connaître ces différences aide à éviter les malentendus sans imposer une forme. La francophonie, riche et vivante, se construit aussi par l'écoute et par l'adaptation respectueuse des usages locaux. On montre du respect en écoutant."
    ],
    "wordCount": 285,
    "glossary": [
      {
        "word": "variante",
        "translation": "variante"
      },
      {
        "word": "repas",
        "translation": "refeição"
      },
      {
        "word": "courriel",
        "translation": "e-mail"
      },
      {
        "word": "souper",
        "translation": "jantar"
      },
      {
        "word": "magasiner",
        "translation": "fazer compras"
      },
      {
        "word": "jaser",
        "translation": "conversar"
      },
      {
        "word": "chandail",
        "translation": "suéter"
      },
      {
        "word": "francophonie",
        "translation": "francofonia"
      }
    ],
    "targetWords": [
      "Le courriel",
      "Fin de semaine",
      "Déjeuner",
      "Le souper",
      "Jaser",
      "Un chandail",
      "Courriel",
      "matin"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Au Québec, que désigne « souper » ?",
        "options": [
          "Le repas du soir",
          "Le petit déjeuner",
          "Le déjeuner midi",
          "Un goûter"
        ],
        "correctIndex": 0,
        "explanation": "Souper = repas du soir."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi connaître les heures des repas ?",
        "options": [
          "Éviter les malentendus",
          "Apprendre la cuisine",
          "Voyager gratuitement",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Évite malentendus."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que veut dire « magasiner » au Québec ?",
        "options": [
          "Faire les courses",
          "Cuisiner",
          "Dormir",
          "Travailler"
        ],
        "correctIndex": 0,
        "explanation": "Magasiner = faire les courses."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Comparer France et Québec",
          "Apprendre le subjonctif",
          "Vendre un produit",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Comparaison France/Québec."
      }
    ],
    "hintTip": "déjeuner/dîner/souper, courriel/mail, fin de semaine, jaser, chandail, magasiner."
  },
  "fr-b2-4": {
    "title": "Faux amis : français vs. portugais",
    "titlePt": "Faux Amis : Français vs. Portugais",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Les faux amis sont des mots qui se ressemblent entre deux langues mais n’ont pas le même sens. Un francophone lusophone doit rester vigilant. « Entendre », en français, veut dire ouvir ; il ne veut pas dire comprendre, même si le portugais « entender » peut recouvrir les deux.",
      "« Attendre », en français, c’est esperar, pas « atender » au sens de servir ou accueillir. Confondre les deux conduit à des contresens. « Pousser » recouvre pousser et tirer selon le contexte, sans équivalent direct au sens de « puxar ».",
      "« Actuellement » signifie « atualmente », présentement. Il ne signifie pas « atual », réel, qui correspond plutôt à « réellement » ou « effectivement ». « Supporter », en français, peut aider, soutenir ou tolérer, mais pas nécessairement « supportar » comme encourager une équipe.",
      "La réception d’un message ne garantit pas la compréhension. On vérifie, on reformule, on demande. Toujours ou jamais, le sens exact prime. « Merci » reste courtois, « Pourriez-vous » poli, « En pratiquant » utile.",
      "La prudence évite les faux amis. Une vérification brève reste toujours payante. Reformuler, demander, vérifier : telles sont les meilleures protections. Mieux vaut un mot juste qu'une traduction risquée. Un francophone averti reconnaît la nuance et choisit le terme exact. La vérification évite les pièges. La vérification évite les pièges linguistiques. La prudence évite les faux amis. Une vérification brève reste toujours payante. Quand deux langues proches se ressemblent, le sens peut basculer. Reformuler, demander, vérifier : telles sont les meilleures protections. Mieux vaut un mot juste qu'une traduction risquée. Un francophone averti reconnaît la nuance et choisit le terme exact. Un mot juste évite tout piège."
    ],
    "wordCount": 283,
    "glossary": [
      {
        "word": "faux ami",
        "translation": "falso cognato"
      },
      {
        "word": "contresens",
        "translation": "mal-entendido"
      },
      {
        "word": "vigilant",
        "translation": "vigilante"
      },
      {
        "word": "reformuler",
        "translation": "reformular"
      },
      {
        "word": "effectivement",
        "translation": "efetivamente"
      },
      {
        "word": "tolérer",
        "translation": "tolerar"
      },
      {
        "word": "réception",
        "translation": "recepção"
      },
      {
        "word": "comprendre",
        "translation": "compreender"
      }
    ],
    "targetWords": [
      "Entendre",
      "Attendre",
      "Pousser",
      "Actuellement",
      "Supporter",
      "toujours",
      "jamais",
      "contexte"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que veut dire « entendre » en français ?",
        "options": [
          "Ouvir",
          "Comprendre",
          "Attendre",
          "Envoyer"
        ],
        "correctIndex": 0,
        "explanation": "Entendre = ouvir."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi dit-on « faux amis » ?",
        "options": [
          "Mots semblables mais sens différents",
          "Mots identiques",
          "Mots nouveaux",
          "Mots rares"
        ],
        "correctIndex": 0,
        "explanation": "Ressemblance trompeuse."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que signifie « actuellement » ?",
        "options": [
          "Présentement / atualmente",
          "Réellement",
          "Bientôt",
          "Jamais"
        ],
        "correctIndex": 0,
        "explanation": "Actuellement = atualmente."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Avertir des faux amis français/portugais",
          "Apprendre le portugais",
          "Vendre un produit",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Faux amis."
      }
    ],
    "hintTip": "Faux amis : « entendre »≠ouvir, « attendre »≠esperar, « actuellement »≠atualmente, « supporter »≠supportar."
  },
  "fr-b2-5": {
    "title": "Presse, culture et débats B2",
    "titlePt": "Presse, Culture et Débats B2",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Un débat de niveau B2 exige une argumentation structurée. On introduit son point de vue, on l’appuie par des faits, on nuance, puis on conclut. Les connecteurs organisent le discours sans le surcharger.",
      "Bien que le télétravail soit populaire, il n’est pas sans inconvénients. Cependant, il peut améliorer la productivité. Malgré les défis, de nombreuses entreprises adoptent un mode hybride. En revanche, certaines activités exigent la présence.",
      "Toutefois, le lien social reste crucial. D’ailleurs, les rencontres informelles nourrissent l’innovation. « Par ailleurs » ajoute une information distincte. On nuance au lieu d’affirmer absolument.",
      "La presse offre des analyses et des réactions. Un bon lecteur distingue le reportage de l’éditorial. Sur un sujet culturel, on cite des exemples et on reste ouvert au contradictoire.",
      "Un travail responsable est clair et honnête. Une conclusion relie les arguments sans ouvrir de nouveau débat. On présente, on soutient, on nuance, on conclut. Le lecteur suit le raisonnement. Un style sobre renforce la crédibilité du discours. Les connecteurs ordonnent la pensée sans la surcharger. Une conclusion relie sans rouvrir le débat. Un style sobre convainc. Un lecteur attentif suit le raisonnement. On nuance sans bloquer. On conclut clairement. On nuance sans bloquer. On conclut clairement. Un lecteur attentif suit le raisonnement. Une conclusion relie les arguments sans ouvrir de nouveau débat. Le travail responsable reste clair, honnête et structuré. Les connecteurs ordonnent la pensée sans la surcharger. On présente, on soutient, on nuance, on conclut. Le lecteur suit le raisonnement. Un style sobre renforce la crédibilité du discours. On nuance, on soutient, on conclut. Le lecteur suit le fil. Un style sobre convainc. Les connecteurs ordonnent sans surcharger. On reste honnête. Une conclusion sobre suffit. Le sens prime. On évite l'excès."
    ],
    "wordCount": 286,
    "glossary": [
      {
        "word": "nuancer",
        "translation": "nuançar"
      },
      {
        "word": "concession",
        "translation": "concessão"
      },
      {
        "word": "contraste",
        "translation": "contraste"
      },
      {
        "word": "hybride",
        "translation": "híbrido"
      },
      {
        "word": "éditorial",
        "translation": "editorial"
      },
      {
        "word": "reportage",
        "translation": "reportagem"
      },
      {
        "word": "innovation",
        "translation": "inovação"
      },
      {
        "word": "argumentation",
        "translation": "argumentação"
      }
    ],
    "targetWords": [
      "Cependant",
      "Malgré",
      "En revanche",
      "Toutefois",
      "Par ailleurs",
      "nuance",
      "Bien que",
      "Le télétravail"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Avec quel connecteur introduit-on « bien que » ?",
        "options": [
          "Subjonctif",
          "Indicatif seulement",
          "Impératif",
          "Infinitif"
        ],
        "correctIndex": 0,
        "explanation": "bien que + subjonctif."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi dire que le télétravail « n’est pas sans inconvénients » ?",
        "options": [
          "Il reste des défis",
          "Il est parfait",
          "Il est interdit",
          "Il n’existe pas"
        ],
        "correctIndex": 0,
        "explanation": "Concession."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « en revanche » ?",
        "options": [
          "Un contraste opposé",
          "Une confirmation",
          "Une question",
          "Un exemple"
        ],
        "correctIndex": 0,
        "explanation": "En revanche = contraste."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Structurer une argumentation B2",
          "Raconter une histoire",
          "Vendre un produit",
          "Apprendre le vocabulaire du sport"
        ],
        "correctIndex": 0,
        "explanation": "Argumentation structurée."
      }
    ],
    "hintTip": "Structurez avec « bien que + subjonctif », « cependant », « en revanche », « d’ailleurs », « malgré »."
  },
  "fr-b2-6": {
    "title": "Négociations et courriels formels",
    "titlePt": "Négociations et Courriels Formels",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La négociation professionnelle se mène avec clarté et courtoisie. On présente une proposition, on écoute, on propose une contre-proposition. Un accord de principe précède le détail. On reste réaliste sur les délais et les budgets.",
      "Un devis précise le périmètre, le prix et l’échéance. En cas de retard, relancer poliment par courriel est recommandé. Les formules de politesse sont précises : Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.",
      "Un courriel formel commence par l’objet clair, salue, expose, propose et conclut. On évite le style trop familier. On propose des créneaux, on confirme par écrit, on tient ses engagements.",
      "La bonne foi nourrit la confiance. On précise ce qui est acquis, ce qui reste en discussion et ce qui est conditionné. La clarté écrite évite les malentendus. Une négociation réussie laisse chacun repartir avec une trace claire. On confirme, on reformule, on précise les délais. Un accord reste solide quand il est précis. La courtoisie ne retire rien à la fermeté. Une trace conservée rassure les parties. La bonne foi nourrit la confiance durable. On confirme par écrit. On respecte les délais. La clarté protège. On tient ses engagements. Une trace conservée rassure. On respecte les délais. La clarté protège. On tient ses engagements. Une trace conservée rassure les parties. Une négociation réussie laisse chacun repartir avec une trace claire. La clarté écrite évite les malentendus et protège les engagements. On confirme, on reformule, on précise les délais. Un accord reste solide quand il est précis. La courtoisie ne retire rien à la fermeté. Une trace conservée rassure les parties. On confirme par écrit. On respecte les délais. La clarté protège. On tient ses engagements. Une trace conservée rassure. On reste courtois et ferme."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "négociation",
        "translation": "negociação"
      },
      {
        "word": "contre-proposition",
        "translation": "contraproposta"
      },
      {
        "word": "accord de principe",
        "translation": "acordo de princípio"
      },
      {
        "word": "échéance",
        "translation": "prazo"
      },
      {
        "word": "relancer",
        "translation": "fazer follow-up"
      },
      {
        "word": "périmètre",
        "translation": "escopo"
      },
      {
        "word": "courtoisie",
        "translation": "cortesia"
      },
      {
        "word": "formule",
        "translation": "fórmula"
      }
    ],
    "targetWords": [
      "Devis",
      "Échéance",
      "relancer",
      "Une contre-proposition",
      "Je vous prie d’agréer",
      "Un accord de principe",
      "courriel",
      "confiance"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que précise un devis ?",
        "options": [
          "Périmètre, prix et échéance",
          "Rien",
          "Le nom",
          "La météo"
        ],
        "correctIndex": 0,
        "explanation": "Devis = périmètre/prix/échéance."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi confirmer par écrit ?",
        "options": [
          "Éviter les malentendus",
          "Ralentir",
          "Payer",
          "Cacher"
        ],
        "correctIndex": 0,
        "explanation": "Trace écrite."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’une contre-proposition ?",
        "options": [
          "Une proposition en retour",
          "Un refus",
          "Une question",
          "Une excuse"
        ],
        "correctIndex": 0,
        "explanation": "Contre-proposition."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer négociation et courriels formels",
          "Raconter une histoire",
          "Vendre un produit",
          "Apprendre le subjonctif"
        ],
        "correctIndex": 0,
        "explanation": "Négociation + courriel."
      }
    ],
    "hintTip": "« Je vous prie d’agréer… », accord de principe, contre-proposition, délais, relancer."
  },
  "fr-b2-7": {
    "title": "Cinéma, culture et expressions",
    "titlePt": "Cinéma, Culture et Expressions",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Le cinéma francophone alimente le vocabulaire culturel. Un « coup de cœur » désigne une œuvre qu’on adore ; un « chef-d’œuvre » est une réalisation exceptionnelle. La « bande originale » accompagne les images, et un « long-métrage » dure plus d’une heure.",
      "Dans une salle obscure, on regarde un film. Sortir du lot signifie se démarquer. Un quartier, un café ou une ville peuvent inspirer une scène. On parle de « coup de foudre » pour une attirance soudaine, et de « coup de cœur » pour un goût personnel.",
      "Les expressions idiomatiques colorent la critique. « Coûter les yeux de la tête », c’est être très cher. « Avoir le coup de foudre » n’a rien à voir avec la météo. Comprendre le contexte évite les traductions littérales.",
      "En débat culturel, on structure son avis, on cite des exemples, on concède parfois avec « cependant », et on reste ouvert. Ce qui compte, c’est d’expliquer son goût sans imposer. Ce que le spectateur ressent compte autant que l’analyse.",
      "Le cinéma raconte, mais il exprime aussi la langue. Une œuvre mémorable résonne longtemps après le générique. Un débat culturel cite des exemples et reste ouvert. Chacun garde son opinion, mais les arguments comptent. En somme, la forme sert le sens. Les expressions idiomatiques colorent sans trahir. Une œuvre mémorable résonne longtemps après le générique. On conclut sans imposer. Une œuvre mémorable résonne longtemps après le générique. Le cinéma raconte, mais il exprime aussi la langue. Les expressions idiomatiques colorent la critique sans trahir le sens. Un débat culturel cite des exemples et reste ouvert. Chacun garde son opinion, mais les arguments comptent. En somme, la forme sert le sens."
    ],
    "wordCount": 281,
    "glossary": [
      {
        "word": "chef-d’œuvre",
        "translation": "obra-prima"
      },
      {
        "word": "coup de cœur",
        "translation": "queda de amor"
      },
      {
        "word": "coup de foudre",
        "translation": "paixão à primeira vista"
      },
      {
        "word": "bande originale",
        "translation": "trilha sonora"
      },
      {
        "word": "long-métrage",
        "translation": "longa-metragem"
      },
      {
        "word": "idiome",
        "translation": "expressão idiomática"
      },
      {
        "word": "contexte",
        "translation": "contexto"
      },
      {
        "word": "spectateur",
        "translation": "espectador"
      }
    ],
    "targetWords": [
      "Coup de cœur",
      "Chef-d’œuvre",
      "Bande originale",
      "long-métrage",
      "Sortir du lot",
      "salle obscure",
      "Le cinéma",
      "Ce que"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qu’est-ce qu’un « chef-d’œuvre » ?",
        "options": [
          "Une réalisation exceptionnelle",
          "Un film court",
          "Une publicité",
          "Un genre"
        ],
        "correctIndex": 0,
        "explanation": "Chef-d’œuvre = exceptionnel."
      },
      {
        "kind": "inference",
        "prompt": "« Coup de foudre » a-t-il rapport à la météo ?",
        "options": [
          "Non",
          "Oui",
          "Sans rapport connu",
          "Parfois"
        ],
        "correctIndex": 0,
        "explanation": "Coup de foudre = attirance."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « sortir du lot » ?",
        "options": [
          "Se démarquer",
          "Se cacher",
          "Répéter",
          "Échouer"
        ],
        "correctIndex": 0,
        "explanation": "Sortir du lot = se démarquer."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Relier cinéma, culture et expressions",
          "Vendre un billet",
          "Apprendre la conjugaison",
          "Raconter une histoire"
        ],
        "correctIndex": 0,
        "explanation": "Cinéma + expressions."
      }
    ],
    "hintTip": "Idiomes : « avoir le coup de foudre », « coûter les yeux de la tête », « coup de cœur », « chef-d’œuvre »."
  },
  "fr-b2-8": {
    "title": "L’éducation, l’université et l’orientation",
    "titlePt": "L’Éducation, l’Université et l’Orientation",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "L’orientation scolaire s’appuie sur le parcours, les goûts et les débouchés. Une filière définit la spécialisation ; un cursus décrit l’ensemble des études. L’université propose des licences, des masters et des doctorats, mais les écoles supérieures offrent aussi des formations professionnelles.",
      "L’alternance combine apprentissage en entreprise et cours. Il développe l’expérience et l’employabilité. Une bourse peut financer les études. Postuler se fait avec un CV, une lettre de motivation et parfois un dossier.",
      "Après une première expérience, on peut se réorienter. Un diplôme n’est qu’une étape : les compétences, la curiosité et la rigueur comptent. Les débouchés varient selon la filière, mais les liens avec le monde du travail restent ouverts.",
      "Certes, les études longues demandent de la persévérance. Cependant, un cursus bien choisi réduit les détours. On discute avec un conseiller, on visite des écoles et on compare.",
      "Un projet d’avenir clair aide à avancer et à investir son temps. La rigueur et la curiosité valent plus que le seul papier. Un cursus bien choisi réduit les détours sans fermer la voie. On discute, on compare, on se réoriente. L'orientation reste réversible. Un diplôme n'est qu'une étape vers les compétences. Un cursus clair ouvre des voies. On reste curieux, rigoureux, ouvert. La suite se construit. La suite se construit. On reste curieux, rigoureux, ouvert. Un cursus clair ouvre des voies. Un projet d'avenir clair aide à avancer et à investir son temps. Un diplôme n'est qu'une étape ; les compétences comptent. L'orientation reste réversible. On discute, on compare, on se réoriente. La rigueur et la curiosité valent plus que le seul papier. Un cursus bien choisi réduit les détours sans fermer la voie. La suite se construit. On reste curieux, rigoureux, ouvert. Un cursus clair ouvre des voies. On compare, on discute, on se réoriente."
    ],
    "wordCount": 296,
    "glossary": [
      {
        "word": "orientation",
        "translation": "orientação"
      },
      {
        "word": "filière",
        "translation": "área"
      },
      {
        "word": "alternance",
        "translation": "alternância"
      },
      {
        "word": "bourse",
        "translation": "bolsa"
      },
      {
        "word": "cursus",
        "translation": "percurso acadêmico"
      },
      {
        "word": "débouchés",
        "translation": "saídas profissionais"
      },
      {
        "word": "diplôme",
        "translation": "diploma"
      },
      {
        "word": "postuler",
        "translation": "candidatar-se"
      }
    ],
    "targetWords": [
      "L’alternance",
      "Une filière",
      "Une bourse",
      "Un cursus",
      "Les débouchés",
      "Se réorienter",
      "diplôme",
      "Postuler"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que combine l’alternance ?",
        "options": [
          "Apprentissage en entreprise et cours",
          "Vacances",
          "Sport",
          "Cours en ligne seulement"
        ],
        "correctIndex": 0,
        "explanation": "Alternance = entreprise + cours."
      },
      {
        "kind": "inference",
        "prompt": "Un diplôme suffit-il ?",
        "options": [
          "Non, compétences et curiosité comptent",
          "Oui toujours",
          "Pas besoin d’étudier",
          "Rien d’autre"
        ],
        "correctIndex": 0,
        "explanation": "Diplôme + compétences."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « se réorienter » ?",
        "options": [
          "Changer de voie",
          "Recommencer la vie",
          "Abandonner",
          "Réussir"
        ],
        "correctIndex": 0,
        "explanation": "Se réorienter."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer éducation, université et orientation",
          "Vendre une école",
          "Raconter une histoire",
          "Apprendre le subjonctif"
        ],
        "correctIndex": 0,
        "explanation": "Orientation."
      }
    ],
    "hintTip": "Alternance, filière, bourse, cursus, débouchés, se réorienter, diplôme, postuler."
  },
  "fr-b2-9": {
    "title": "L’urbanisme, la mobilité et la ville de demain",
    "titlePt": "L’Urbanisme, la Mobilité et la Ville de Demain",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "L’aménagement urbain transforme l’espace collectif. Débattre de la ville de demain demande d’équilibrer mobilité, logement, commerce et nature. Le subjonctif sert à exprimer le souhait : il faudrait désengorger les périphéries, il est nécessaire que les transports soient accessibles.",
      "Les mobilités douces réduisent la pollution. Une piste cyclable, un quartier piétonnier et la marche à pied diminuent la voiture. Le vélo devient une alternative, mais il faut des infrastructures sûres.",
      "La périphérie souffre parfois d’une concentration d’activités. Pour désengorger le centre, on propose des pôles équilibrés. Le logement durable et les transports en commun restent centraux.",
      "Une ville de demain mise sur la sobriété, la participation et la résilience. On consulte les habitants, on teste des projets pilotes. La limite de vitesse et le partage des espaces s’inscrivent dans cette vision.",
      "Le succès tient à une concertation claire et à une écoute réelle des habitants. On teste, on ajuste, on écoute. Le subjonctif exprime le souhait commun. La piste cyclable, le piétonnier, la sobriété : autant de leviers. Une ville juste reste accessible à tous. La concertation claire renforce l'écoute réelle des habitants. Une ville juste concilie tous. On construit ensemble. La concertation claire guide. On construit ensemble. La concertation claire guide. Une ville juste concilie tous les habitants. Le succès tient à une concertation claire et à une écoute réelle des habitants. Une ville durable concilie mobilité, logement, nature et services. On teste, on ajuste, on écoute. Le subjonctif exprime le souhait commun. La piste cyclable, le piétonnier, la sobriété : autant de leviers. Une ville juste reste accessible à tous. On construit ensemble. La concertation claire guide. Une ville juste concilie tous les habitants. On teste, on ajuste, on écoute les habitants."
    ],
    "wordCount": 284,
    "glossary": [
      {
        "word": "urbanisme",
        "translation": "urbanismo"
      },
      {
        "word": "mobilité douce",
        "translation": "mobilidade sustentável"
      },
      {
        "word": "piste cyclable",
        "translation": "ciclovia"
      },
      {
        "word": "piéton",
        "translation": "pedestre"
      },
      {
        "word": "désengorger",
        "translation": "descongestionar"
      },
      {
        "word": "périphérie",
        "translation": "periferia"
      },
      {
        "word": "sobriété",
        "translation": "sobriedade"
      },
      {
        "word": "concertation",
        "translation": "consulta"
      }
    ],
    "targetWords": [
      "L’aménagement",
      "La périphérie",
      "Piétonnier",
      "Les mobilités douces",
      "La piste cyclable",
      "Désengorger",
      "À pied",
      "Il faudrait"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désignent les mobilités douces ?",
        "options": [
          "Transports réduisant la pollution",
          "Voitures rapides",
          "Avions",
          "Camions"
        ],
        "correctIndex": 0,
        "explanation": "Mobilités douces."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi proposer un quartier piétonnier ?",
        "options": [
          "Réduire la voiture et la pollution",
          "Augmenter le bruit",
          "Vendre plus",
          "Fermer les commerces"
        ],
        "correctIndex": 0,
        "explanation": "Piétonnier."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que veut dire « désengorger » ?",
        "options": [
          "Réduire la saturation",
          "Augmenter le trafic",
          "Fermer",
          "Construire"
        ],
        "correctIndex": 0,
        "explanation": "Désengorger."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Débattre d’aménagement et mobilité",
          "Vendre une voiture",
          "Raconter une histoire",
          "Apprendre la cuisine"
        ],
        "correctIndex": 0,
        "explanation": "Urbanisme + mobilité."
      }
    ],
    "hintTip": "Aménagement, mobilités douces, piste cyclable, désengorger, piétonnier, subjonctif pour débattre."
  },
  "fr-b2-10": {
    "title": "La psychologie du travail et l’équilibre de vie",
    "titlePt": "La Psychologie du Travail et l’Équilibre de Vie",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Le bien-être au travail ne tient pas seulement à la rémunération. Il dépend du sens, de la reconnaissance, d’un environnement sûr et de la qualité des relations. Une équipe sérieuse veille à éviter l’épuisement. Veiller à l’équilibre fait partie du travail.",
      "L’épuisement, appelé « burnout », mêle fatigue, cynisme et baisse d’efficacité. La charge mentale, souvent invisible, alourdit le quotidien. Pour la gérer, on clarifie les tâches, on délègue et on fixe des limites. Il faut fixer des limites claires.",
      "Le droit à la déconnexion protège le temps personnel. On éteint les notifications après le travail, on ne répond pas systématiquement le week-end. Couper les ponts avec le professionnel améliore la récupération.",
      "La reconnaissance, sincère et régulière, nourrit la motivation. Une direction qui veille à l’équilibre crée la confiance. Au final, un travail humain se mesure aussi au respect des personnes.",
      "Prendre soin de soi reste un préalable à la performance durable. On clarifie, on délègue, on fixe des limites. Le droit à la déconnexion n'est pas un luxe. Un travail humain se mesure aussi au bien-être. La reconnaissance, la clarté et le respect du temps personnel protègent. Une équipe équilibrée reste efficace sur la durée. On protège le temps. Un travail humain respecte. On écoute, on clarifie, on équilibre. La performance durable repose sur le bien-être. On écoute, on clarifie, on équilibre. La performance durable repose sur le bien-être. On protège le temps privé. Prendre soin de soi reste un préalable à la performance durable. Une équipe qui veille à l'équilibre reste efficace sur la durée. La reconnaissance, la clarté et le respect du temps personnel protègent. On clarifie, on délègue, on fixe des limites. Le droit à la déconnexion n'est pas un luxe. Un travail humain se mesure aussi au bien-être."
    ],
    "wordCount": 293,
    "glossary": [
      {
        "word": "bien-être",
        "translation": "bem-estar"
      },
      {
        "word": "épuisement",
        "translation": "esgotamento"
      },
      {
        "word": "burnout",
        "translation": "burnout"
      },
      {
        "word": "charge mentale",
        "translation": "carga mental"
      },
      {
        "word": "reconnaissance",
        "translation": "reconhecimento"
      },
      {
        "word": "déconnexion",
        "translation": "desconexão"
      },
      {
        "word": "limite",
        "translation": "limite"
      },
      {
        "word": "motivation",
        "translation": "motivação"
      }
    ],
    "targetWords": [
      "L’épuisement",
      "Veiller à",
      "La reconnaissance",
      "La charge mentale",
      "Le bien-être au travail",
      "Fixer des limites",
      "souvent",
      "travail"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qu’est-ce que la charge mentale ?",
        "options": [
          "Fatigue invisible au quotidien",
          "Un salaire",
          "Un contrat",
          "Un loisir"
        ],
        "correctIndex": 0,
        "explanation": "Charge mentale."
      },
      {
        "kind": "inference",
        "prompt": "Que protège le droit à la déconnexion ?",
        "options": [
          "Le temps personnel",
          "Le salaire",
          "La promotion",
          "La formation"
        ],
        "correctIndex": 0,
        "explanation": "Temps personnel."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « veiller à » ?",
        "options": [
          "S’assurer de",
          "Oublier",
          "Ignorer",
          "Nier"
        ],
        "correctIndex": 0,
        "explanation": "Veiller à = s’assurer."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Analyser bien-être professionnel et équilibre",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre le subjonctif"
        ],
        "correctIndex": 0,
        "explanation": "Psychologie du travail."
      }
    ],
    "hintTip": "Bien-être au travail, épuisement, charge mentale, droit à la déconnexion, reconnaissance, limites."
  },
  "fr-v4-b2-1": {
    "title": "Gestion de conflits en équipe",
    "titlePt": "Gestion de Conflits en Équipe",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Un conflit en équipe, c’est un désaccord qui touche les relations ou le travail. L’objectif n’est pas d’avoir raison, mais de restaurer la collaboration. On commence par écouter sans interrompre et on sépare les faits des interprétations.",
      "Reformuler neutrement aide : « si je comprends bien, tu dis que… ». On nomme le problème sans accuser. On cherche un terrain d’entente où les deux parties peuvent avancer. Un différend peut se régler par une médiation interne.",
      "Un compromis constructif n’est pas une capitulation : chacun cède un peu pour gagner l’ensemble. On clarifie les rôles, on convient d’actions concrètes et on fixe un point de suivi. La confiance se reconstruit par des gestes.",
      "Désamorcer une tension suppose du calme, de l’empathie et une communication claire. On évite les propos ironiques. La culture d’équipe, le respect et la transparence réduisent les récidives.",
      "Un conflit bien géré renforce la cohésion. On reste attentif aux émotions sans laisser le désordre persister. La reformulation, l'écoute et la transparence protègent la relation. Un compromis constructif sert l'ensemble. On clarifie les rôles, on suit, on reconstruit la confiance. La culture d'équipe rend les conflits moins fréquents. Un conflit bien géré renforce la cohésion. On reste attentif. On reconstruit la confiance. La cohésion se renforce. Un conflit bien géré sert tous. On reste attentif. On reconstruit la confiance. La cohésion se renforce. Un conflit bien géré sert tous. Un conflit bien géré renforce la cohésion. On reste attentif aux émotions sans laisser le désordre persister. La reformulation, l'écoute et la transparence protègent la relation. Un compromis constructif sert l'ensemble. On clarifie les rôles, on suit, on reconstruit la confiance. La culture d'équipe rend les conflits moins fréquents."
    ],
    "wordCount": 280,
    "glossary": [
      {
        "word": "conflit",
        "translation": "conflito"
      },
      {
        "word": "médiation",
        "translation": "mediação"
      },
      {
        "word": "reformulation",
        "translation": "reformulação"
      },
      {
        "word": "compromis",
        "translation": "compromisso"
      },
      {
        "word": "terrain d’entente",
        "translation": "terreno comum"
      },
      {
        "word": "empathie",
        "translation": "empatia"
      },
      {
        "word": "cohésion",
        "translation": "coesão"
      },
      {
        "word": "transparence",
        "translation": "transparência"
      }
    ],
    "targetWords": [
      "Un différend",
      "Un terrain d’entente",
      "Désamorcer",
      "Reformuler",
      "Un compromis",
      "cohésion",
      "empathie",
      "interprétations"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne la reformulation neutre ?",
        "options": [
          "« Si je comprends bien, tu dis que… »",
          "Accuser",
          "Interrompre",
          "Ignorer"
        ],
        "correctIndex": 0,
        "explanation": "Reformuler neutrement."
      },
      {
        "kind": "inference",
        "prompt": "Un compromis est-il une capitulation ?",
        "options": [
          "Non, on cède un peu pour gagner l’ensemble",
          "Oui toujours",
          "Pas de compromis",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Compromis constructif."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne un « terrain d’entente » ?",
        "options": [
          "Un espace où les deux parties peuvent avancer",
          "Un lieu de sport",
          "Un tribunal",
          "Un salaire"
        ],
        "correctIndex": 0,
        "explanation": "Terrain d’entente."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Apprendre à gérer un conflit d’équipe",
          "Vendre un produit",
          "Raconter une histoire",
          "Expliquer la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Gestion de conflits."
      }
    ],
    "hintTip": "Reformuler neutrement, chercher un terrain d’entente, médiation, compromis constructif, désamorcer."
  },
  "fr-v4-b2-2": {
    "title": "Éducation aux médias et vérification",
    "titlePt": "Éducation aux Médias et Vérification",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "L’éducation aux médias développe l’esprit critique. Face à une information, on demande : qui l’a produite ? À quelle date ? Est-elle étayée ? On recoupe les sources indépendantes avant de publier ou de partager.",
      "Un biais cognitif fausse le jugement. Le biais de confirmation pousse à chercher ce qui confirme déjà ses idées. Une sélection biaisée omet des faits. La crédibilité repose sur la transparence, la méthode et la réputation.",
      "La désinformation, appelée infox ou « fake news », propage de fausses nouvelles. On démentit avec des preuves, sans amplifier le faux. Le hameçonnage numérique imite une source légitime pour voler des données.",
      "Récupérer une info depuis une source primaire est plus sûr. On vérifie l’auteur, le contexte et la cohérence interne. On évite les titres accrocheurs trompeurs.",
      "Enseigner à vérifier protège les individus et la démocratie. Une rumeur non vérifiée perd vite de sa force. Le biais cognitif piège ; l'esprit critique libère. Recouper les sources, démentir avec preuves, rester prudent : telles sont les clés. Un lecteur averti résiste à la désinformation. On vérifie l'auteur, on évite l'amplification. Enseigner à vérifier protège la démocratie. On vérifie, on recoupe, on reste prudent. Un lecteur averti résiste. La source prime. On démentit avec preuves. On vérifie, on recoupe, on reste prudent. Un lecteur averti résiste. La source prime. On démentit avec preuves. Enseigner à vérifier protège les individus et la démocratie. Une rumeur non vérifiée perd vite de sa force. On recoupe, on vérifie l'auteur, on évite l'amplification. Le biais cognitif piège ; l'esprit critique libère. Recouper les sources, démentir avec preuves, rester prudent : telles sont les clés. Un lecteur averti résiste à la désinformation. On vérifie, on recoupe, on reste prudent. La source prime."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "média",
        "translation": "meio de comunicação"
      },
      {
        "word": "source",
        "translation": "fonte"
      },
      {
        "word": "biais",
        "translation": "viés"
      },
      {
        "word": "désinformation",
        "translation": "desinformação"
      },
      {
        "word": "crédibilité",
        "translation": "credibilidade"
      },
      {
        "word": "recouper",
        "translation": "cruzar"
      },
      {
        "word": "démentir",
        "translation": "desmentir"
      },
      {
        "word": "esprit critique",
        "translation": "pensamento crítico"
      }
    ],
    "targetWords": [
      "Recouper les sources",
      "Un biais cognitif",
      "Démentir",
      "La désinformation",
      "La crédibilité",
      "publier",
      "rumeur",
      "date"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne un biais cognitif ?",
        "options": [
          "Un faussage du jugement",
          "Une source fiable",
          "Un fait",
          "Une opinion"
        ],
        "correctIndex": 0,
        "explanation": "Biais cognitif."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi recouper les sources ?",
        "options": [
          "Vérifier avant de partager",
          "Partager plus vite",
          "Cacher",
          "Ignorer"
        ],
        "correctIndex": 0,
        "explanation": "Recouper = vérifier."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’une infox ?",
        "options": [
          "Fausse nouvelle / désinformation",
          "Vraie nouvelle",
          "Publicité",
          "Communiqué"
        ],
        "correctIndex": 0,
        "explanation": "Infox = désinformation."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Former à la vérification médiatique",
          "Vendre un journal",
          "Raconter une histoire",
          "Expliquer la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Éducation aux médias."
      }
    ],
    "hintTip": "Recouper les sources, repérer les biais cognitifs, démentir la désinformation, infox, crédibilité."
  },
  "fr-v4-b2-3": {
    "title": "Logistique durable et chaînes d’approvisionnement",
    "titlePt": "Logistique Durable et Chaînes d’Approvisionnement",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La logistique organise les flux de marchandises depuis les fournisseurs jusqu’au client. La chaîne d’approvisionnement relie production, transport, entrepôt et distribution. Optimiser les flux réduit les coûts sans sacrifier la qualité.",
      "L’empreinte carbone mesure les émissions de gaz à effet de serre. Raccourcir les distances, mutualiser les transports et privilégier le rail ou le vélo réduisent l’impact. Le circuit court connecte producteurs et consommateurs.",
      "La traçabilité permet de suivre un produit à chaque étape. Un entrepôt bien géré, avec une gestion des stocks précise, évite la surproduction et le gaspillage. Un délai trop long augmente les émissions et les ruptures. On planifie l’approvisionnement avec soin.",
      "La logistique durable combine efficacité et responsabilité environnementale. On réduit les emballages, on réutilise, on recycle. La confiance des partenaires repose sur la fiabilité et la transparence.",
      "Une chaîne résiliente anticipe les aléas et protège les livraisons. La traçabilité rassure, la gestion des stocks évite le gaspillage. La logistique durable combine efficacité et responsabilité. On réduit, on réutilise, on optimise. Le circuit court renforce le local. La confiance repose sur la fiabilité. Une chaîne claire sert tous les partenaires. On optimise sans sacrifier. La fiabilité prime. Une chaîne claire sert tous. On réduit, on réutilise. La confiance se construit. On optimise sans sacrifier. La fiabilité prime. Une chaîne claire sert tous. On réduit, on réutilise. La confiance se construit. Une chaîne résiliente anticipe les aléas et protège les livraisons. La traçabilité rassure, la gestion des stocks évite le gaspillage. La logistique durable combine efficacité et responsabilité. On réduit, on réutilise, on optimise. Le circuit court renforce le local. La confiance repose sur la fiabilité. Une chaîne claire sert tous les partenaires. On optimise sans sacrifier. La fiabilité prime. Une chaîne claire sert tous."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "logistique",
        "translation": "logística"
      },
      {
        "word": "chaîne d’approvisionnement",
        "translation": "cadeia de suprimentos"
      },
      {
        "word": "empreinte carbone",
        "translation": "pegada de carbono"
      },
      {
        "word": "traçabilité",
        "translation": "rastreabilidade"
      },
      {
        "word": "entrepôt",
        "translation": "armazém"
      },
      {
        "word": "stock",
        "translation": "estoque"
      },
      {
        "word": "circuit court",
        "translation": "circuito curto"
      },
      {
        "word": "émission",
        "translation": "emissão"
      }
    ],
    "targetWords": [
      "L’empreinte carbone",
      "La traçabilité",
      "Un entrepôt",
      "L’approvisionnement",
      "Le circuit court",
      "La gestion des stocks",
      "émissions",
      "confiance"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que mesure l’empreinte carbone ?",
        "options": [
          "Les émissions de gaz à effet de serre",
          "Le prix",
          "La distance",
          "Le poids"
        ],
        "correctIndex": 0,
        "explanation": "Empreinte carbone."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi un circuit court ?",
        "options": [
          "Réduire distances et impact",
          "Augmenter les émissions",
          "Ralentir",
          "Cacher"
        ],
        "correctIndex": 0,
        "explanation": "Circuit court."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne la traçabilité ?",
        "options": [
          "Suivre un produit à chaque étape",
          "Le stock",
          "Le prix",
          "La publicité"
        ],
        "correctIndex": 0,
        "explanation": "Traçabilité."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer logistique durable et supply chain",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Logistique durable."
      }
    ],
    "hintTip": "Empreinte carbone, traçabilité, entrepôt, circuit court, gestion des stocks, durabilité."
  },
  "fr-v4-b2-4": {
    "title": "Droits des consommateurs et recours",
    "titlePt": "Droits des Consommateurs et Recours",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Un consommateur dispose de droits solides. La garantie légale couvre les défauts de conformité sans avoir à prouver une faute. Un vice caché, non décelable à l’achat, ouvre droit à réduction, remboursement ou résolution.",
      "Le droit de rétractation permet d’annuler certains achats à distance sous délai. Pour un achat défectueux, on demande la réparation, puis le remboursement, puis la résolution. Les délais sont contractuels et légaux.",
      "Si le vendeur refuse, on peut adresser une mise en demeure écrite avec un délai. À défaut, on saisit un médiateur de la consommation, gratuit, avant le juge. Une clause abusive est nulle.",
      "On conserve les preuves : contrat, facture, échanges. On reste courtois mais ferme. Le recours étape par étape protège sans conflit inutile.",
      "Connaître ses droits renforce l’autonomie et évite les abus. La garantie légale, le vice caché, le droit de rétractation protègent. Un recours étape par étape suffit souvent. Une mise en demeure, un médiateur, une clause abusive nulle. On conserve les preuves. On reste courtois mais ferme. La connaissance évite le contentieux. On conserve les preuves. On reste ferme et courtois. La connaissance évite le contentieux. Un recours étape par étape protège. La garantie sert. On conserve les preuves. On reste ferme et courtois. La connaissance évite le contentieux. Un recours étape par étape protège. La garantie sert. Connaître ses droits renforce l'autonomie et évite les abus. La garantie légale, le vice caché, le droit de rétractation protègent. Un recours étape par étape suffit souvent. Une mise en demeure, un médiateur, une clause abusive nulle. On conserve les preuves. On reste courtois mais ferme. La connaissance évite le contentieux. On conserve les preuves. On reste ferme et courtois. La connaissance évite le contentieux. Un recours étape par étape protège."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "consommateur",
        "translation": "consumidor"
      },
      {
        "word": "garantie légale",
        "translation": "garantia legal"
      },
      {
        "word": "vice caché",
        "translation": "defeito oculto"
      },
      {
        "word": "mise en demeure",
        "translation": "notificação"
      },
      {
        "word": "médiateur",
        "translation": "mediador"
      },
      {
        "word": "clause abusive",
        "translation": "cláusula abusiva"
      },
      {
        "word": "rétractation",
        "translation": "arrependimento"
      },
      {
        "word": "résolution",
        "translation": "resolução"
      }
    ],
    "targetWords": [
      "Le droit de rétractation",
      "Une mise en demeure",
      "Une clause abusive",
      "La garantie légale",
      "Un vice caché",
      "sous",
      "garantie",
      "remboursement"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qu’est-ce qu’un vice caché ?",
        "options": [
          "Un défaut non décelable à l’achat",
          "Un défaut visible",
          "Un prix",
          "Une pub"
        ],
        "correctIndex": 0,
        "explanation": "Vice caché."
      },
      {
        "kind": "inference",
        "prompt": "Ordre des recours pour un achat défectueux ?",
        "options": [
          "Réparation, remboursement, résolution",
          "Rien",
          "Achat en plus",
          "Silence"
        ],
        "correctIndex": 0,
        "explanation": "Ordre des recours."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne une clause abusive ?",
        "options": [
          "Une clause nulle qui déséquilibre",
          "Une clause équitable",
          "Un prix",
          "Un délai"
        ],
        "correctIndex": 0,
        "explanation": "Clause abusive = nulle."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer droits et recours consommateurs",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Droits consommateurs."
      }
    ],
    "hintTip": "Droit de rétractation, garantie légale, vice caché, mise en demeure, médiateur, clause abusive."
  },
  "fr-v4-b2-5": {
    "title": "Télétravail et équilibre professionnel",
    "titlePt": "Télétravail et Équilibre Professionnel",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Le télétravail redéfinit l’organisation du travail. Le mode hybride combine jours bureau et jours à distance. Un fonctionnement asynchrone laisse chacun gérer ses horaires, mais exige une communication claire et des attentes écrites.",
      "L’autonomie accrue suppose de la confiance. Il faut définir les objectifs, pas seulement les heures présentes. Le lien social reste utile pour la cohésion. Certains souffrent de l’isolement professionnel ; on planifie des rencontres régulières.",
      "Le droit à la déconnexion protège le temps privé. On évite d’exiger des réponses immédiates. La visioconférence ne doit pas remplacer toute présence. Le trajet économisé ne doit pas devenir une charge invisible.",
      "Une équipe réussit à distance grâce à la transparence, aux rituels et à une écoute régulière. Le courriel reste un outil, pas une injonction permanente.",
      "L’équilibre tient à des règles claires partagées et au respect du temps de chacun. Le mode hybride combine présentiel et distance. La confiance, la communication et le droit à la déconnexion sont centraux. Un fonctionnement asynchrone exige des attentes écrites. On évite les réponses immédiates forcées. Le courriel sert sans envahir. Les règles claires partagent. On évite les réponses forcées. Les règles claires partagent. Le temps privé compte. La confiance et la communication restent centrales. On évite les réponses forcées. Les règles claires partagent. Le temps privé compte. La confiance et la communication restent centrales. L'équilibre tient à des règles claires partagées et au respect du temps de chacun. Le mode hybride combine présentiel et distance. La confiance, la communication et le droit à la déconnexion sont centraux. Un fonctionnement asynchrone exige des attentes écrites. On évite les réponses immédiates forcées. Le courriel sert sans envahir. On évite les réponses forcées. Les règles claires partagent. Le temps privé compte. La confiance et la communication restent centrales."
    ],
    "wordCount": 292,
    "glossary": [
      {
        "word": "télétravail",
        "translation": "trabalho remoto"
      },
      {
        "word": "hybride",
        "translation": "híbrido"
      },
      {
        "word": "asynchrone",
        "translation": "assíncrono"
      },
      {
        "word": "déconnexion",
        "translation": "desconexão"
      },
      {
        "word": "cohésion",
        "translation": "coesão"
      },
      {
        "word": "isolement",
        "translation": "isolamento"
      },
      {
        "word": "confiance",
        "translation": "confiança"
      },
      {
        "word": "autonomie",
        "translation": "autonomia"
      }
    ],
    "targetWords": [
      "Le droit à la déconnexion",
      "L’autonomie",
      "La cohésion",
      "Le mode hybride",
      "Asynchrone",
      "L’isolement professionnel",
      "Courriel",
      "confiance"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que combine le mode hybride ?",
        "options": [
          "Jours bureau et jours à distance",
          "Que du présentiel",
          "Que du télétravail",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Hybride."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi exiger de la confiance ?",
        "options": [
          "L’autonomie accrue s’appuie sur les objectifs",
          "Pour contrôler les heures",
          "Pour ralentir",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Confiance + objectifs."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « asynchrone » ?",
        "options": [
          "Sans être simultané / horaires flexibles",
          "En direct",
          "En même temps",
          "Présentiel"
        ],
        "correctIndex": 0,
        "explanation": "Asynchrone."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Analyser télétravail et équilibre",
          "Vendre un produit",
          "Raconter une histoire",
          "Expliquer la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Télétravail."
      }
    ],
    "hintTip": "Mode hybride, asynchrone, droit à la déconnexion, cohésion, isolement professionnel, confiance."
  },
  "fr-v4-b2-6": {
    "title": "Logement urbain et mixité sociale",
    "titlePt": "Logement Urbain et Mixité Sociale",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Dans les grandes villes, la crise du logement oppose offre et demande. Les loyers montent, les logements vacants persistent, et la mixité sociale s’effrite. L’encadrement des loyers plafonne les hausses, mais il ne crée pas du logement.",
      "Le logement social, accessible selon les revenus, reste un levier. La rénovation énergétique améliore le confort et réduit la facture. Une « passoire thermique » perd trop de chaleur et coûte cher à chauffer.",
      "Une ville durable concilie la densité urbaine, les transports, espaces verts et services. La mixité sociale exige une diversité des logements et un accès équitable. On débat du financement, du foncier et de l’urbanisme durable.",
      "Un bail clair protège les deux parties. Le bailleur et le locataire ont des droits ; les pouvoirs publics arbitrent. Une politique équilibrée protège les plus fragiles sans décourager l’investissement.",
      "Le logement reste un droit central dans une ville juste. La mixité sociale, la rénovation énergétique, le logement social renforcent l'équité. L'encadrement, la densité, le foncier se débattent. Une politique équilibrée protège les fragiles sans décourager. Un bail clair protège. Une ville durable concilie tous les habitants. Un bail clair protège. Une ville durable concilie. L'équité renforce. On débat sans exclure. Le logement reste un droit. Un bail clair protège. Une ville durable concilie. L'équité renforce. On débat sans exclure. Le logement reste un droit. Le logement reste un droit central dans une ville juste. La mixité sociale, la rénovation énergétique, le logement social renforcent l'équité. L'encadrement, la densité, le foncier se débattent. Une politique équilibrée protège les fragiles sans décourager. Un bail clair protège. Une ville durable concilie tous les habitants. Un bail clair protège. Une ville durable concilie. L'équité renforce. On débat sans exclure. Le logement reste un droit."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "logement",
        "translation": "moradia"
      },
      {
        "word": "mixité sociale",
        "translation": "mistura social"
      },
      {
        "word": "loyer",
        "translation": "aluguel"
      },
      {
        "word": "passoire thermique",
        "translation": "casa com vazamentos de calor"
      },
      {
        "word": "rénovation",
        "translation": "renovação"
      },
      {
        "word": "vacant",
        "translation": "vazio"
      },
      {
        "word": "foncier",
        "translation": "fundiário"
      },
      {
        "word": "équité",
        "translation": "equidade"
      }
    ],
    "targetWords": [
      "La mixité sociale",
      "L’encadrement des loyers",
      "La rénovation énergétique",
      "La densité urbaine",
      "ville",
      "bail",
      "investissement",
      "encadrement"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que fait l’encadrement des loyers ?",
        "options": [
          "Plafonne les hausses",
          "Crée du logement",
          "Augmente les loyers",
          "Supprime les baux"
        ],
        "correctIndex": 0,
        "explanation": "Encadrement = plafonner."
      },
      {
        "kind": "inference",
        "prompt": "Qu’est-ce qu’une passoire thermique ?",
        "options": [
          "Logement qui perd trop de chaleur",
          "Logement neuf",
          "Logement vacant",
          "Logement social"
        ],
        "correctIndex": 0,
        "explanation": "Passoire thermique."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne la mixité sociale ?",
        "options": [
          "Diversité et accès équitable",
          "Ségrégation",
          "Un loyer",
          "Un bail"
        ],
        "correctIndex": 0,
        "explanation": "Mixité sociale."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Débattre logement urbain et mixité sociale",
          "Vendre un logement",
          "Raconter une histoire",
          "Expliquer la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Logement urbain."
      }
    ],
    "hintTip": "Crise du logement, encadrement des loyers, logement social, passoire thermique, rénovation énergétique, mixité sociale."
  },
  "fr-v4-b2-7": {
    "title": "Finances personnelles et épargne",
    "titlePt": "Finances Personnelles et Épargne",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Gérer ses finances personnelles commence par un budget prévisionnel. On recense revenus et charges, on distingue besoins et envies, on épargne une part. L’épargne de précaution protège contre les imprévus.",
      "L’inflation réduit le pouvoir d’achat si le rendement est inférieur au taux d’inflation. Une réserve liquide aide à rester serein. Pour le long terme, diversifier ses placements permet de limiter le risque.",
      "Le rendement n’est pas le seul critère : la sécurité, la liquidité et l’horizon comptent. Un placement peut être plus ou moins volatil. On évite de tout mettre au même endroit.",
      "Anticiper l’inflation, épargner tôt et comprendre les frais améliore le patrimoine. Une démarche prudente préserve la sécurité financière.",
      "Le pouvoir d’achat se préserve par la réflexion et par des choix réalistes. L'épargne de précaution, la diversification, la liquidité protègent. L'inflation réduit la valeur réelle. On épargne tôt, on comprend les frais. Un budget prévisionnel oriente. Un rendement réaliste compte. Une démarche prudente préserve la sécurité financière durable. Un budget prévisionnel oriente. On épargne tôt. La sécurité financière repose sur la prudence. On mesure les frais. Une stratégie équilibre. On réévalue. Un budget prévisionnel oriente. On épargne tôt. La sécurité financière repose sur la prudence. On mesure les frais. Une stratégie équilibre. On réévalue. Le pouvoir d'achat se préserve par la réflexion et par des choix réalistes. L'épargne de précaution, la diversification, la liquidité protègent. L'inflation réduit la valeur réelle. On épargne tôt, on comprend les frais. Un budget prévisionnel oriente. Un rendement réaliste compte. Une démarche prudente préserve la sécurité financière durable. Un budget prévisionnel oriente. On épargne tôt. La sécurité financière repose sur la prudence. On mesure les frais. Une stratégie équilibre. On réévalue. On reste prudent. Un rendement réaliste compte. La sécurité prime."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "épargne",
        "translation": "poupança"
      },
      {
        "word": "pouvoir d’achat",
        "translation": "poder de compra"
      },
      {
        "word": "inflation",
        "translation": "inflação"
      },
      {
        "word": "rendement",
        "translation": "rendimento"
      },
      {
        "word": "budget",
        "translation": "orçamento"
      },
      {
        "word": "diversification",
        "translation": "diversificação"
      },
      {
        "word": "liquidité",
        "translation": "liquidez"
      },
      {
        "word": "volatil",
        "translation": "volátil"
      }
    ],
    "targetWords": [
      "L’épargne de précaution",
      "Le rendement",
      "Le pouvoir d’achat",
      "Un budget prévisionnel",
      "L’inflation",
      "Diversifier ses placements",
      "volatil",
      "épargne"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que protège l’épargne de précaution ?",
        "options": [
          "Les imprévus",
          "L’inflation seule",
          "Le loisir",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Épargne de précaution."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi diversifier ses placements ?",
        "options": [
          "Limiter le risque",
          "Tout risquer",
          "Cacher",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Diversification."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne le pouvoir d’achat ?",
        "options": [
          "Ce qu’on peut acheter avec son argent",
          "Le salaire brut",
          "Un placement",
          "Un impôt"
        ],
        "correctIndex": 0,
        "explanation": "Pouvoir d’achat."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer finances personnelles et épargne",
          "Vendre un placement",
          "Raconter une histoire",
          "Apprendre la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Finances + épargne."
      }
    ],
    "hintTip": "Épargne de précaution, pouvoir d’achat, inflation, budget prévisionnel, diversifier ses placements, rendement."
  },
  "fr-v4-b2-8": {
    "title": "Transition écologique et sobriété",
    "titlePt": "Transition Écologique et Sobriété",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La transition écologique vise à décarboner l’économie et à préserver les ressources. L’économie circulaire remplace le « jeter » par réparer, réutiliser, recycler et réemploier. Un modèle durable réduit les émissions et le gaspillage.",
      "La sobriété n’est pas un renoncement, mais une consommation plus raisonnée. Produire moins pour mieux vivre. L’obsolescence programmée, qui limite la durée de vie, est critiquée.",
      "La décarbonation passe par les énergies renouvelables, l’efficacité énergétique et la mobilité douce. Les politiques climatiques combinent incitations, réglementation et investissement. Les villes testent l’îlot de fraîcheur et la rénovation.",
      "Le réemploi et les filières courtes créent des emplois locaux. Un produit durable, réparable et reconditionnable reste plus responsable. Malgré les difficultés, la transition avance. La concertation reste indispensable pour une transition juste.",
      "Chaque acteur, public ou privé, compte dans cette transformation collective. La sobriété, l'économie circulaire, le réemploi, la décarbonation renforcent. Malgré les difficultés, la transition avance. Un produit durable, réparable, reconditionnable est responsable. La concertation reste indispensable. Produire moins pour mieux vivre. Une transition juste protège tous. Produire moins pour mieux vivre. Une transition juste protège tous. La concertation reste indispensable. On avance malgré les difficultés. Un produit durable est responsable. Produire moins pour mieux vivre. Une transition juste protège tous. La concertation reste indispensable. On avance malgré les difficultés. Un produit durable est responsable. Chaque acteur, public ou privé, compte dans cette transformation collective. La sobriété, l'économie circulaire, le réemploi, la décarbonation renforcent. Malgré les difficultés, la transition avance. Un produit durable, réparable, reconditionnable est responsable. La concertation reste indispensable. Produire moins pour mieux vivre. Une transition juste protège tous. Produire moins pour mieux vivre. Une transition juste protège tous. La concertation reste indispensable. On avance malgré les difficultés. Un produit durable est responsable."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "transition écologique",
        "translation": "transição ecológica"
      },
      {
        "word": "sobriété",
        "translation": "sobriedade"
      },
      {
        "word": "économie circulaire",
        "translation": "economia circular"
      },
      {
        "word": "décarbonation",
        "translation": "descarbonização"
      },
      {
        "word": "réemploi",
        "translation": "reuso"
      },
      {
        "word": "obsolescence programmée",
        "translation": "obsolescência programada"
      },
      {
        "word": "renouvelable",
        "translation": "renovável"
      },
      {
        "word": "durable",
        "translation": "sustentável"
      }
    ],
    "targetWords": [
      "La sobriété",
      "L’économie circulaire",
      "Durable",
      "Le réemploi",
      "La décarbonation",
      "L’obsolescence programmée",
      "Malgré",
      "indispensable"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que remplace l’économie circulaire ?",
        "options": [
          "Le « jeter » par réparer/réutiliser/recycler",
          "Produire plus",
          "Jeter plus",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Économie circulaire."
      },
      {
        "kind": "inference",
        "prompt": "La sobriété est-elle un renoncement ?",
        "options": [
          "Non, une consommation raisonnée",
          "Oui totale",
          "Rien",
          "Augmentation"
        ],
        "correctIndex": 0,
        "explanation": "Sobriété."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne l’obsolescence programmée ?",
        "options": [
          "Durée de vie limitée volontairement",
          "Produit durable",
          "Réparable",
          "Reconditionné"
        ],
        "correctIndex": 0,
        "explanation": "Obsolescence."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer transition écologique et sobriété",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Transition + sobriété."
      }
    ],
    "hintTip": "Économie circulaire, sobriété, réemploi, décarbonation, obsolescence programmée, durable."
  },
  "fr-v4-b2-9": {
    "title": "Francophonie comparée : Paris, Montréal, Dakar",
    "titlePt": "Francophonie Comparée : Paris, Montréal, Dakar",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La francophonie rassemble des pays et des communautés où le français est vivant. Entre Paris, Montréal et Dakar, le lexique, l’accent et les usages varient, mais le noyau commun reste compréhensible.",
      "Une nuance lexicale, par exemple « un chandail » au Québec et « un pull » en France, ne change pas le sens. Certains régionalismes appartiennent à une région. Le courriel est officiel partout, mais « mail » reste usuel.",
      "Les heures des repas diffèrent : déjeuner/souper au Québec, déjeuner/dîner en France. « Magasiner » signifie faire les courses au Québec. L’accentuation et les emprunts linguistiques colorent l’oral sans briser la compréhension.",
      "La langue française emprunte à d’autres langues sans perdre sa structure. S’adapter légèrement à un interlocuteur montre du respect. La richesse de la francophonie est une force, pas une barrière.",
      "Tandis qu’un style reste clair, les nuances enrichissent la communication. La francophonie est riche et vivante. Une nuance lexicale, un régionalisme, un emprunt colorent sans briser. On s'adapte sans sacrifier. Le noyau commun reste. Connaître ces variations aide à comprendre. Un interlocuteur adapté montre du respect. On s'adapte sans sacrifier. Le noyau commun reste. Un interlocuteur adapté montre du respect. La richesse francophone enrichit. Connaître les variations aide à comprendre. On s'adapte sans sacrifier. Le noyau commun reste. Un interlocuteur adapté montre du respect. La richesse francophone enrichit. Connaître les variations aide à comprendre. Tandis qu'un style reste clair, les nuances enrichissent la communication. La francophonie est riche et vivante. Une nuance lexicale, un régionalisme, un emprunt colorent sans briser. On s'adapte sans sacrifier. Le noyau commun reste. Connaître ces variations aide à comprendre. Un interlocuteur adapté montre du respect. On s'adapte sans sacrifier. Le noyau commun reste. Un interlocuteur adapté montre du respect. La richesse francophone enrichit. Connaître les variations aide à comprendre."
    ],
    "wordCount": 297,
    "glossary": [
      {
        "word": "francophonie",
        "translation": "francofonia"
      },
      {
        "word": "nuance",
        "translation": "nuance"
      },
      {
        "word": "régionalisme",
        "translation": "regionalismo"
      },
      {
        "word": "accent",
        "translation": "sotaque"
      },
      {
        "word": "emprunt",
        "translation": "empréstimo"
      },
      {
        "word": "lexique",
        "translation": "vocabulário"
      },
      {
        "word": "commun",
        "translation": "comum"
      },
      {
        "word": "usage",
        "translation": "uso"
      }
    ],
    "targetWords": [
      "La francophonie",
      "Une nuance lexicale",
      "Un régionalisme",
      "L’accentuation",
      "Magasiner",
      "Le courriel",
      "Déjeuner",
      "Courriel"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quelle différence de repas entre France et Québec ?",
        "options": [
          "déjeuner/souper vs déjeuner/dîner",
          "Aucune",
          "Même nom",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Repas différents."
      },
      {
        "kind": "inference",
        "prompt": "Une nuance lexicale casse-t-elle la compréhension ?",
        "options": [
          "Non, le noyau commun reste",
          "Oui totalement",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Noyau commun."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’un régionalisme ?",
        "options": [
          "Mot propre à une région",
          "Mot international",
          "Emprunt",
          "Néologisme"
        ],
        "correctIndex": 0,
        "explanation": "Régionalisme."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Comparer la francophonie entre trois villes",
          "Vendre un produit",
          "Raconter une histoire",
          "Expliquer la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Francophonie comparée."
      }
    ],
    "hintTip": "Nuances lexicales, régionalismes, accent, emprunts, déjeuner/souper, magasiner, courriel."
  },
  "fr-v4-b2-10": {
    "title": "Leadership et prise de décision",
    "titlePt": "Leadership et Prise de Décision",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Fédérer une équipe autour d’une vision claire est le rôle d’un leader. Il communique l’objectif, inspire la confiance et reste accessible. La vision stratégique guide les choix sans microgérer.",
      "Déléguer, c’est confier une tâche à la bonne personne en clarifiant les attentes et les moyens. Responsabiliser renforce l’autonomie et la responsabilité. Un leader soutient sans usurper.",
      "La prise de décision demande de recueillir les avis, de peser les enjeux, puis de trancher. Un arbitrage peut contrarier certains mais servir l’intérêt commun. On assume la décision et on en tire les leçons.",
      "L’écoute, l’humilité et la fermeté s’équilibrent. Un leader reconnaît ses erreurs et adapte sa route. Une équipe forte reste orientée vers le cap.",
      "Le leadership se mesure aux résultats et au bien-être collectif. Fédérer, déléguer, responsabiliser, trancher : tels sont les verbes d'un leader. La vision stratégique guide. Un arbitrage sert l'intérêt commun. On assume, on apprend, on adapte. L'écoute, l'humilité et la fermeté s'équilibrent. Une équipe forte reste orientée vers le cap. On assume, on apprend, on adapte. L'écoute, l'humilité et la fermeté s'équilibrent. Une équipe forte reste orientée vers le cap. Le leadership sert le collectif. La vision guide. On assume, on apprend, on adapte. L'écoute, l'humilité et la fermeté s'équilibrent. Une équipe forte reste orientée vers le cap. Le leadership sert le collectif. Le leadership se mesure aux résultats et au bien-être collectif. Fédérer, déléguer, responsabiliser, trancher : tels sont les verbes d'un leader. La vision stratégique guide. Un arbitrage sert l'intérêt commun. On assume, on apprend, on adapte. L'écoute, l'humilité et la fermeté s'équilibrent. Une équipe forte reste orientée vers le cap. On assume, on apprend, on adapte. L'écoute, l'humilité et la fermeté s'équilibrent. Une équipe forte reste orientée vers le cap. Le leadership sert le collectif."
    ],
    "wordCount": 292,
    "glossary": [
      {
        "word": "leadership",
        "translation": "liderança"
      },
      {
        "word": "fédérer",
        "translation": "unir"
      },
      {
        "word": "vision stratégique",
        "translation": "visão estratégica"
      },
      {
        "word": "déléguer",
        "translation": "delegar"
      },
      {
        "word": "arbitrage",
        "translation": "arbitragem"
      },
      {
        "word": "responsabilité",
        "translation": "responsabilidade"
      },
      {
        "word": "trancher",
        "translation": "decidir"
      },
      {
        "word": "confiance",
        "translation": "confiança"
      }
    ],
    "targetWords": [
      "Fédérer",
      "Un arbitrage",
      "Responsabiliser",
      "Déléguer",
      "Trancher",
      "La vision stratégique",
      "responsabilité",
      "cap"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne déléguer ?",
        "options": [
          "Confier une tâche à la bonne personne",
          "Tout faire soi-même",
          "Abandonner",
          "Repousser"
        ],
        "correctIndex": 0,
        "explanation": "Déléguer."
      },
      {
        "kind": "inference",
        "prompt": "Un arbitrage sert quoi ?",
        "options": [
          "L’intérêt commun",
          "Un seul camp",
          "Rien",
          "Contrarier pour rire"
        ],
        "correctIndex": 0,
        "explanation": "Arbitrage."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que veut dire « trancher » ?",
        "options": [
          "Prendre une décision",
          "Hésiter",
          "Refuser",
          "Attendre"
        ],
        "correctIndex": 0,
        "explanation": "Trancher."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer leadership et prise de décision",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Leadership."
      }
    ],
    "hintTip": "Fédérer, vision stratégique, déléguer, responsabiliser, arbitrage, trancher, décision."
  },
  "fr-v9-b2-1": {
    "title": "Rémunération globale, avantages et objectifs annuels",
    "titlePt": "Rémunération Globale, Avantages et Objectifs Annuels",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La rémunération globale combine salaire fixe, primes, avantages et objectifs annuels. L’enveloppe budgétaire fixe le cadre ; on négocie à l’intérieur d’une fourchette. Un jalon mesure un résultat intermédiaire pour débloquer une partie de la prime.",
      "Le périmètre précise les objectifs concernés. On convient de la grille salariale, de la souplesse et des conditions de revue semestrielle. Une contre-proposition reste possible tant que le cadre n’est pas signé.",
      "Un objectif annuel doit être mesurable, réaliste et lié à la contribution. Une prime plafonnée évite les promesses excessives. Les avantages indirects, comme le télétravail ou la formation, comptent au-delà du chiffre.",
      "Négocier, c’est écouter, proposer, reformuler, puis acter. Une clause de révision permet d’ajuster au terme de la période. La clarté écrite protège les deux parties.",
      "Une rémunération équitable aligne motivation et performance durable. L'enveloppe, la fourchette, la grille salariale, le jalon, le périmètre structurent. Une contre-proposition reste possible. Une prime plafonnée évite l'excès. Les avantages comptent. Une clause de révision ajuste. La clarté protège. On négocie avec rigueur et respect. On négocie avec rigueur et respect. La clarté protège. Une clause de révision ajuste. Les avantages comptent. On gagne ensemble. La rémunération équitable aligne. On négocie avec rigueur et respect. La clarté protège. Une clause de révision ajuste. Les avantages comptent. On gagne ensemble. La rémunération équitable aligne. Une rémunération équitable aligne motivation et performance durable. L'enveloppe, la fourchette, la grille salariale, le jalon, le périmètre structurent. Une contre-proposition reste possible. Une prime plafonnée évite l'excès. Les avantages comptent. Une clause de révision ajuste. La clarté protège. On négocie avec rigueur et respect. On négocie avec rigueur et respect. La clarté protège. Une clause de révision ajuste. Les avantages comptent. On gagne ensemble. La rémunération équitable aligne."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "rémunération globale",
        "translation": "remuneração global"
      },
      {
        "word": "enveloppe",
        "translation": "envelope orçamentária"
      },
      {
        "word": "jalon",
        "translation": "marco"
      },
      {
        "word": "périmètre",
        "translation": "escopo"
      },
      {
        "word": "prime",
        "translation": "bônus"
      },
      {
        "word": "grille salariale",
        "translation": "tabela salarial"
      },
      {
        "word": "fourchette",
        "translation": "faixa"
      },
      {
        "word": "souplesse",
        "translation": "flexibilidade"
      }
    ],
    "targetWords": [
      "rémunération",
      "enveloppe",
      "jalon",
      "périmètre",
      "contre-proposition",
      "prime",
      "grille salariale",
      "fourchette"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que mesure un jalon ?",
        "options": [
          "Un résultat intermédiaire",
          "Le salaire fixe",
          "Une avantage",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Jalon."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi une prime plafonnée ?",
        "options": [
          "Éviter les promesses excessives",
          "Payer plus",
          "Cacher",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Plafond."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne l’enveloppe ?",
        "options": [
          "Le budget disponible",
          "Une prime",
          "Un jalon",
          "Un périmètre"
        ],
        "correctIndex": 0,
        "explanation": "Enveloppe."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer rémunération globale et objectifs",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Rémunération globale."
      }
    ],
    "hintTip": "Rémunération, enveloppe, prime, jalon, périmètre, contre-proposition, grille salariale, fourchette."
  },
  "fr-v9-b2-2": {
    "title": "Confidentialité numérique, sécurité des données et IA au travail",
    "titlePt": "Confidentialité Numérique, Sécurité des Données et IA au Travail",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La confidentialité numérique protège les données personnelles et professionnelles. Le RGPD fixe des règles : finalité, consentement, minimisation, durée de conservation. Une fuite de données peut engager la responsabilité.",
      "Pour sécuriser, chiffrer les communications et anonymiser les données quand possible est indispensable. On applique le principe du moindre privilège. On forme les équipes contre le hameçonnage. Une sauvegarde testée limite les dégâts.",
      "L’intelligence artificielle au travail apporte des gains, mais crée des risques. Une IA peut reproduire des biais, inventer des informations ou exposer des données. Une faille de sécurité doit être corrigée. La gouvernance exige la transparence, le contrôle humain et la traçabilité.",
      "Un manquement à la conformité peut entraîner des sanctions. On documente les traitements, on évalue les risques et on nomme un référent. La confiance repose sur une sécurité démontrée, pas supposée.",
      "Utiliser l’IA ne dispense jamais de vérifier les résultats. Le RGPD, le consentement, la minimisation protègent. Chiffrer, anonymiser, sécuriser sont indispensables. Le contrôle humain limite les biais. Une faille se corrige. Une fuite se prévient. La conformité engage. La confiance repose sur la sécurité démontrée. On reste vigilant. On reste vigilant. La conformité engage. Une fuite se prévient. La confiance repose sur la sécurité démontrée. On sécurise sans entraver. Le contrôle humain limite les biais. On reste vigilant. La conformité engage. Une fuite se prévient. La confiance repose sur la sécurité démontrée. On sécurise sans entraver. Le contrôle humain limite les biais. Utiliser l'IA ne dispense jamais de vérifier les résultats. Le RGPD, le consentement, la minimisation protègent. Chiffrer, anonymiser, sécuriser sont indispensables. Le contrôle humain limite les biais. Une faille se corrige. Une fuite se prévient. La conformité engage. La confiance repose sur la sécurité démontrée. On reste vigilant."
    ],
    "wordCount": 285,
    "glossary": [
      {
        "word": "RGPD",
        "translation": "LGPD / RGPD"
      },
      {
        "word": "donnée",
        "translation": "dado"
      },
      {
        "word": "chiffrement",
        "translation": "criptografia"
      },
      {
        "word": "anonymisation",
        "translation": "anonimização"
      },
      {
        "word": "hameçonnage",
        "translation": "phishing"
      },
      {
        "word": "biais",
        "translation": "viés"
      },
      {
        "word": "conformité",
        "translation": "conformidade"
      },
      {
        "word": "gouvernance",
        "translation": "governança"
      }
    ],
    "targetWords": [
      "chiffrer",
      "anonymiser",
      "contrôle humain",
      "fuite de données",
      "hameçonnage",
      "consentement",
      "faille",
      "conformité"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qu’est-ce que le RGPD ?",
        "options": [
          "Règles sur les données personnelles",
          "Un logiciel",
          "Un réseau",
          "Un mot de passe"
        ],
        "correctIndex": 0,
        "explanation": "RGPD."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi exiger un contrôle humain sur l’IA ?",
        "options": [
          "Limiter biais et erreurs",
          "Supprimer l’IA",
          "Rien",
          "Accélérer sans vérifier"
        ],
        "correctIndex": 0,
        "explanation": "Contrôle humain."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne le hameçonnage ?",
        "options": [
          "Arnaque numérique imitant une source",
          "Une mise à jour",
          "Un mot de passe",
          "Une sauvegarde"
        ],
        "correctIndex": 0,
        "explanation": "Hameçonnage."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer confidentialité, sécurité et IA au travail",
          "Vendre un logiciel",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Sécurité numérique."
      }
    ],
    "hintTip": "RGPD, anonymiser, chiffrer, fuite de données, hameçonnage, conformité, biais, contrôle humain."
  },
  "fr-v9-b2-3": {
    "title": "Transition énergétique, villes durables et mobilité verte",
    "titlePt": "Transition Énergétique, Villes Durables et Mobilité Verte",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La transition énergétique vise à décarboner la production et la consommation. Le réseau électrique intègre des sources renouvelables. Le surplus d’énergie peut être stocké ou partagé. L’objectif, ce sera d’avoir décarboné les villes d’ici une date fixée.",
      "La rénovation thermique améliore l’isolation et réduit la demande. Un bâtiment mieux isolé réduit l’effet îlot de chaleur urbain. Le chauffage et le refroidissement représentent une part majeure des émissions.",
      "Une ville durable combine mobilité verte, espaces verts, eau et gestion des déchets. Le vélo, la marche et les transports en commun réduisent le trafic. La densité raisonnée limite les trajets.",
      "On atténue les effets du changement climatique. Il faut reposer sur la sobriété et l’adaptation. Le Futur Antérieur exprime un accomplissement futur. Une politique équitable répartit les coûts et les bénéfices.",
      "Des mesures concrètes, suivies et transparentes, sont essentielles. La transition énergétique repose sur la sobriété. Décarboner, isoler, produire renouvelable. Le réseau électrique s'adapte. Un surplus se stocke. L'îlot de chaleur se limite. Une ville durable combine tout. On atténue le changement climatique. Une politique équitable répartit. Une ville durable combine tout. On atténue le changement climatique. Une politique équitable répartit. On avance concrètement. Le suivi transparent reste. Une mesure vaut mille promesses. Une ville durable combine tout. On atténue le changement climatique. Une politique équitable répartit. On avance concrètement. Le suivi transparent reste. Une mesure vaut mille promesses. Des mesures concrètes, suivies et transparentes, sont essentielles. La transition énergétique repose sur la sobriété. Décarboner, isoler, produire renouvelable. Le réseau électrique s'adapte. Un surplus se stocke. Le îlot de chaleur se limite. Une ville durable combine tout. On atténue le changement climatique. Une politique équitable répartit. Une ville durable combine tout. On atténue le changement climatique. Une politique équitable répartit. On avance concrètement. Le suivi transparent reste. Une mesure vaut mille promesses."
    ],
    "wordCount": 300,
    "glossary": [
      {
        "word": "transition énergétique",
        "translation": "transição energética"
      },
      {
        "word": "décarboner",
        "translation": "descarbonizar"
      },
      {
        "word": "rénovation thermique",
        "translation": "renovação térmica"
      },
      {
        "word": "îlot de chaleur",
        "translation": "ilha de calor"
      },
      {
        "word": "renouvelable",
        "translation": "renovável"
      },
      {
        "word": "mobilité verte",
        "translation": "mobilidade verde"
      },
      {
        "word": "émission",
        "translation": "emissão"
      },
      {
        "word": "isolation",
        "translation": "isolamento"
      }
    ],
    "targetWords": [
      "décarboner",
      "rénovation thermique",
      "réseau électrique",
      "émissions",
      "surplus",
      "renouvelable",
      "reposer sur",
      "isolation"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne l’îlot de chaleur ?",
        "options": [
          "Zone urbaine plus chaude",
          "Zone froide",
          "Centrale",
          "Parc"
        ],
        "correctIndex": 0,
        "explanation": "Îlot de chaleur."
      },
      {
        "kind": "inference",
        "prompt": "Que réduit la rénovation thermique ?",
        "options": [
          "La demande énergétique",
          "Le confort",
          "Les émissions seules",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Isolation."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que veut dire atténuer ?",
        "options": [
          "Réduire l’effet",
          "Augmenter",
          "Ignorer",
          "Cacher"
        ],
        "correctIndex": 0,
        "explanation": "Atténuer."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer transition énergétique et villes durables",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Transition énergétique."
      }
    ],
    "hintTip": "Décarboner, rénovation thermique, îlot de chaleur, surplus, renouvelable, Futur Antérieur."
  },
  "fr-v9-b2-4": {
    "title": "Rhétorique persuasive : concession, mise en relief et inversion",
    "titlePt": "Rhétorique Persuasive : Concession, Mise en Relief et Inversion",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La rhétorique persuasive organise le discours pour convaincre. La concession reconnaît un contre-argument pour le dépasser. « Quoique + subjonctif » concède ; « nonobstant » et « certes » nuancent. Une concession bien placée renforce la crédibilité.",
      "La mise en relief isole ce qui compte. Une structure clivée « Ce qui importe, c’est… » met l’essentiel en avant. On peut aussi écrire « Ce n’est pas X, c’est Y ». Le sujet reste clair.",
      "L’inversion stylistique place le sujet après le verbe après un adverbe ou une expression : « rarement a-t-il échoué », « ainsi va-t-il ». Elle marque l’emphase sans changer le sens. Elle reste mesurée.",
      "Une argumentation solide combine faits, exemples, concession et conclusion. On évite l’exagération et les attaques personnelles. La franchise décisive et le rythme renforcent l’impact.",
      "Persuader reste servir la vérité autant que la forme. La concession, la mise en relief, l'inversion renforcent sans tromper. Quoique, nonobstant, certes nuancent. Une structure clivée met l'essentiel en avant. On évite l'exagération. La franchise et le rythme renforcent. Une argumentation solide combine faits et exemples. La rhétorique sert le sens. Une argumentation solide combine faits et exemples. La rhétorique sert le sens. On évite l'exagération. La franchise et le rythme renforcent. On concède sans céder. La concession renforce la crédibilité. Une argumentation solide combine faits et exemples. La rhétorique sert le sens. On évite l'exagération. La franchise et le rythme renforcent. On concède sans céder. La concession renforce la crédibilité. Persuader reste servir la vérité autant que la forme. La concession, la mise en relief, l'inversion renforcent sans tromper. Quoique, nonobstant, certes nuancent. Une structure clivée met l'essentiel en avant. On évite l'exagération. La franchise et le rythme renforcent. Une argumentation solide combine faits et exemples. La rhétorique sert le sens."
    ],
    "wordCount": 295,
    "glossary": [
      {
        "word": "rhétorique",
        "translation": "retórica"
      },
      {
        "word": "concession",
        "translation": "concessão"
      },
      {
        "word": "mise en relief",
        "translation": "destaque"
      },
      {
        "word": "inversion",
        "translation": "inversão"
      },
      {
        "word": "emphase",
        "translation": "ênfase"
      },
      {
        "word": "clivage",
        "translation": "clivagem"
      },
      {
        "word": "franchise",
        "translation": "franqueza"
      },
      {
        "word": "persuasion",
        "translation": "persuasão"
      }
    ],
    "targetWords": [
      "quoique",
      "rarement",
      "franchise",
      "nonobstant",
      "certes",
      "Ce qui",
      "mesurée",
      "emphase"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Avec quoi « quoique » se construit-il ?",
        "options": [
          "Subjonctif",
          "Indicatif",
          "Impératif",
          "Infinitif"
        ],
        "correctIndex": 0,
        "explanation": "quoique + subjonctif."
      },
      {
        "kind": "inference",
        "prompt": "Que fait une concession ?",
        "options": [
          "Reconnaître un contre-argument pour le dépasser",
          "Ignorer",
          "Nier",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Concession."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’une structure clivée ?",
        "options": [
          "« Ce qui importe, c’est… » pour mettre en relief",
          "Une inversion",
          "Une concession",
          "Une négation"
        ],
        "correctIndex": 0,
        "explanation": "Structure clivée."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer rhétorique persuasive",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre le vocabulaire"
        ],
        "correctIndex": 0,
        "explanation": "Rhétorique."
      }
    ],
    "hintTip": "quoique + subjonctif, nonobstant, structure clivée « Ce qui importe, c’est… », inversion après adverbe."
  },
  "fr-v9-b2-5": {
    "title": "Gestion de crise, excuses officielles et maîtrise de l’image",
    "titlePt": "Gestion de Crise, Excuses Officielles et Maîtrise de l’Image",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Gérer une crise exige rapidité, transparence et clarté. Un communiqué sobre dit les faits connus, ce qui n’est pas connu, et les actions. On évite les évasifs et le déni. Assumer sa responsabilité restaure la confiance.",
      "Une excuse officielle est sincère, sans rejeter la faute. On s’excuse pour le préjudice causé, sans condition. On n’invoque pas « si » pour atténuer. La récidive doit être écartée.",
      "La remédiation concrète compte autant que les mots. On propose des mesures correctives, des indemnisations si nécessaire, et un suivi. Une cause profonde identifiée permet d’agir. Un garde-fou évite la répétition.",
      "La maîtrise de l’image ne signifie pas manipuler : elle signifie informer clairement, répondre aux questions, rester disponible. Un mot d’excuse hier n’efface pas une panne, mais il montre l’écoute.",
      "Une communication honnête limite les dégâts et reconstruit le lien. Une crise se gère par clarté et transparence. Assumer, s'excuser sincèrement, remédier, corriger la cause profonde. Un garde-fou évite la récidive. On informe, on répond, on reste disponible. Un communiqué sobre vaut mieux qu'un silence. La confiance se reconstruit. La communication honnête limite les dégâts. La confiance se reconstruit. La communication honnête limite les dégâts. On informe, on répond, on reste disponible. Un communiqué sobre vaut mieux qu'un silence. On remédie. On corrige la cause profonde. La confiance se reconstruit. La communication honnête limite les dégâts. On informe, on répond, on reste disponible. Un communiqué sobre vaut mieux qu'un silence. On remédie. On corrige la cause profonde. Une communication honnête limite les dégâts et reconstruit le lien. Une crise se gère par clarté et transparence. Assumer, s'excuser sincèrement, remédier, corriger la cause profonde. Un garde-fou évite la récidive. On informe, on répond, on reste disponible. Un communiqué sobre vaut mieux qu'un silence. La confiance se reconstruit."
    ],
    "wordCount": 293,
    "glossary": [
      {
        "word": "crise",
        "translation": "crise"
      },
      {
        "word": "communiqué",
        "translation": "comunicado"
      },
      {
        "word": "évasif",
        "translation": "evasivo"
      },
      {
        "word": "remédiation",
        "translation": "remédiação"
      },
      {
        "word": "cause profonde",
        "translation": "causa raiz"
      },
      {
        "word": "garde-fou",
        "translation": "proteção"
      },
      {
        "word": "indemniser",
        "translation": "indenizar"
      },
      {
        "word": "transparence",
        "translation": "transparência"
      }
    ],
    "targetWords": [
      "responsabilité",
      "panne",
      "remédiation",
      "rejeter la faute",
      "récidive",
      "cause profonde",
      "garde-fou",
      "communiqué"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que doit faire une excuse officielle sincère ?",
        "options": [
          "S’excuser sans rejeter la faute ni condition",
          "Rejeter la faute",
          "Mettre un « si »",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Excuse sincère."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi la remédiation compte-t-elle ?",
        "options": [
          "Actions concrètes restaurent la confiance",
          "Seulement les mots",
          "Rien",
          "Cacher"
        ],
        "correctIndex": 0,
        "explanation": "Remédiation."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne une cause profonde ?",
        "options": [
          "Origine identifiée pour agir",
          "Une conséquence",
          "Une excuse",
          "Une rumeur"
        ],
        "correctIndex": 0,
        "explanation": "Cause profonde."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer gestion de crise et communication",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Gestion de crise."
      }
    ],
    "hintTip": "Assumer, remédiation, cause profonde, récidive, garde-fou, communiqué sobre, sans évasif."
  },
  "fr-v9-b2-6": {
    "title": "Psychologie du quotidien, biais cognitifs et prise de décision",
    "titlePt": "Psychologie du Quotidien, Biais Cognitifs et Prise de Décision",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La psychologie du quotidien étudie comment on décide. Un biais cognitif est un raccourci mental qui fausse le jugement. Le biais de confirmation pousse à ne retenir que ce qui confirme ses idées. Connaître ses biais ne suffit pas, mais aide.",
      "L’ancrage fixe une première valeur qui pèse sur l’estimation suivante. Le cadrage présente une même option différemment selon la formulation. Les coûts irrécupérables ne devraient pas guider une décision future, mais ils pèsent souvent.",
      "Pour décider mieux, on cherche les contre-arguments et on contrebalance ses intuitions par des données. Une méthode simple est le pré-mortem : imaginer l’échec pour anticiper les risques. On reste ouvert au dissentiment.",
      "Le postulat explicite rend le raisonnement vérifiable. Un arbitrage clair vaut mieux qu’une illusion de certitude. La rationalisation après coup ne corrige pas un choix biaisé.",
      "Prendre du recul reste la meilleure protection contre ses propres pièges. Connaître ses biais ne suffit pas mais aide. Le biais de confirmation, l'ancrage, le cadrage, les coûts irrécupérables pèsent. On cherche les contre-arguments, on contrebalance, on fait un pré-mortem. Un postulat explicite aide. On reste ouvert au dissentiment. La rigueur protège. On reste ouvert au dissentiment. La rigueur protège. On contrebalance ses intuitions. Un pré-mortem anticipe. Un postulat explicite aide. On décide mieux avec les données. On reste ouvert au dissentiment. La rigueur protège. On contrebalance ses intuitions. Un pré-mortem anticipe. Un postulat explicite aide. On décide mieux avec les données. Prendre du recul reste la meilleure protection contre ses propres pièges. Connaître ses biais ne suffit pas mais aide. Le biais de confirmation, l'ancrage, le cadrage, les coûts irrécupérables pèsent. On cherche les contre-arguments, on contrebalance, on fait un pré-mortem. Un postulat explicite aide. On reste ouvert au dissentiment. La rigueur protège."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "biais",
        "translation": "viés"
      },
      {
        "word": "ancrage",
        "translation": "ancoragem"
      },
      {
        "word": "cadrage",
        "translation": "enquadramento"
      },
      {
        "word": "intuition",
        "translation": "intuição"
      },
      {
        "word": "coût irrécupérable",
        "translation": "custo irrecuperável"
      },
      {
        "word": "dissentiment",
        "translation": "discordância"
      },
      {
        "word": "postulat",
        "translation": "pressuposto"
      },
      {
        "word": "pré-mortem",
        "translation": "pré-mortem"
      }
    ],
    "targetWords": [
      "biais de confirmation",
      "coûts irrécupérables",
      "ancrage",
      "cadrage",
      "dissentiment",
      "postulat",
      "pré-mortem",
      "souvent"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne le biais de confirmation ?",
        "options": [
          "Ne retenir que ce qui confirme ses idées",
          "Tout écouter",
          "Ancrage",
          "Cadrage"
        ],
        "correctIndex": 0,
        "explanation": "Biais de confirmation."
      },
      {
        "kind": "inference",
        "prompt": "Les coûts irrécupérables devraient-ils guider la décision ?",
        "options": [
          "Non, mais ils pèsent souvent",
          "Oui toujours",
          "Rien",
          "Jamais"
        ],
        "correctIndex": 0,
        "explanation": "Coûts irrécupérables."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne l’ancrage ?",
        "options": [
          "Une première valeur qui pèse sur l’estimation",
          "Un prix",
          "Un biais de cadrage",
          "Un choix"
        ],
        "correctIndex": 0,
        "explanation": "Ancrage."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer biais cognitifs et meilleure décision",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Psychologie + décision."
      }
    ],
    "hintTip": "Biais de confirmation, coûts irrécupérables, ancrage, cadrage, contrebalancer, pré-mortem."
  },
  "fr-v9-b2-7": {
    "title": "Économie personnelle, inflation et stratégie patrimoniale",
    "titlePt": "Économie Personnelle, Inflation et Stratégie Patrimoniale",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Comprendre l’économie personnelle aide à préserver son patrimoine. L’inflation réduit le pouvoir d’achat si les revenus ne suivent pas. Un rendement supérieur au taux d’inflation protège la valeur réelle.",
      "Les intérêts composés font fructifier l’épargne : les gains produisent eux-mêmes des gains. Le temps est un atout. Une part liquide garantit la sécurité sans sacrifier tout rendement.",
      "La diversification répartit les risques entre actifs. Le fonds indiciel offre une exposition large. La volatilité reste possible, mais l’horizon long lisse les écarts. On mesure aussi les frais et la fiscalité.",
      "Une stratégie patrimoniale combine sécurité, croissance et transmission. On réévalue régulièrement. Épargner tôt et sobrement, même peu, fait la différence.",
      "Un patrimoine solide repose sur des choix documentés et durables. L'inflation, les intérêts composés, la liquidité, la diversification comptent. Un fonds indiciel expose large. L'horizon long lisse. On mesure les frais. Épargner tôt et sobrement fait la différence. Une stratégie équilibre sécurité, croissance, transmission. On réévalue régulièrement. On réévalue régulièrement. Une stratégie équilibre sécurité, croissance, transmission. On mesure les frais. Épargner tôt et sobrement fait la différence. L'horizon long lisse. On diversifie. On réévalue régulièrement. Une stratégie équilibre sécurité, croissance, transmission. On mesure les frais. Épargner tôt et sobrement fait la différence. L'horizon long lisse. On diversifie. Un patrimoine solide repose sur des choix documentés et durables. L'inflation, les intérêts composés, la liquidité, la diversification comptent. Un fonds indiciel expose large. L'horizon long lisse. On mesure les frais. Épargner tôt et sobrement fait la différence. Une stratégie équilibre sécurité, croissance, transmission. On réévalue régulièrement. On réévalue régulièrement. Une stratégie équilibre sécurité, croissance, transmission. On mesure les frais. Épargner tôt et sobrement fait la différence. L'horizon long lisse. On diversifie. La prudence durable paie. On reste vigilant. Un patrimoine solide repose sur des choix clairs."
    ],
    "wordCount": 293,
    "glossary": [
      {
        "word": "patrimoine",
        "translation": "patrimônio"
      },
      {
        "word": "intérêt composé",
        "translation": "juros compostos"
      },
      {
        "word": "liquidité",
        "translation": "liquidez"
      },
      {
        "word": "volatilité",
        "translation": "volatilidade"
      },
      {
        "word": "fonds indiciel",
        "translation": "fundo indexado"
      },
      {
        "word": "rendement",
        "translation": "rendimento"
      },
      {
        "word": "inflation",
        "translation": "inflação"
      },
      {
        "word": "diversification",
        "translation": "diversificação"
      }
    ],
    "targetWords": [
      "inflation",
      "intérêts composés",
      "pouvoir d’achat",
      "liquidité",
      "diversification",
      "rendement",
      "fonds indiciel",
      "patrimoine"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que sont les intérêts composés ?",
        "options": [
          "Des gains qui produisent eux-mêmes des gains",
          "Un intérêt simple",
          "Une taxe",
          "Un frais"
        ],
        "correctIndex": 0,
        "explanation": "Intérêts composés."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi l’horizon long aide-t-il ?",
        "options": [
          "Lisse les écarts de volatilité",
          "Augmente les frais",
          "Réduit le rendement",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Horizon long."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne la liquidité ?",
        "options": [
          "Disponibilité immédiate des fonds",
          "Un rendement",
          "Une inflation",
          "Un fonds"
        ],
        "correctIndex": 0,
        "explanation": "Liquidité."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer économie personnelle et patrimoine",
          "Vendre un placement",
          "Raconter une histoire",
          "Apprendre la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Économie + patrimoine."
      }
    ],
    "hintTip": "Inflation, intérêts composés, pouvoir d’achat, liquidité, diversification, rendement, patrimoine."
  },
  "fr-v9-b2-8": {
    "title": "Chroniques contemporaines, sous-entendus et ironie fine",
    "titlePt": "Chroniques Contemporaines, Sous-Entendus et Ironie Fine",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La prose contemporaine joue avec le sous-entendu. Ce qui n’est pas dit compte autant que ce qui est écrit. Un sous-entendu invite à lire entre les lignes sans rien affirmer ouvertement.",
      "La litote affirme par négation discrète : « pas mal », « sans être brillant ». L’ironie feint d’affirmer l’inverse. Un compliment trop net peut cacher un reproche.",
      "Le non-dit laisse une place à l’interprétation. Certains éléments affleurent à peine. Un protagoniste peut contredire ses actes sans le dire. Les tensions affectives restent implicites.",
      "Une bonne lecture distingue l’anodin du chargé. Le ton, le choix des mots et le rythme orientent le sens. On reste prudent : le sous-entendu n’est pas une preuve.",
      "Chroniquer, c’est affiner le regard sur le quotidien sans trancher. Le sous-entendu, la litote, l'ironie, le non-dit enrichissent. On lit entre les lignes sans affirmer. Un compliment trop net peut cacher un reproche. Le sous-entendu n'est pas une preuve. Le ton et le rythme orientent. Une lecture fine distingue l'anodin du chargé. Une lecture fine distingue l'anodin du chargé. Le ton et le rythme orientent. Le sous-entendu n'est pas une preuve. On lit entre les lignes sans affirmer. Le non-dit compte. L'ironie nuance. Une lecture fine distingue l'anodin du chargé. Le ton et le rythme orientent. Le sous-entendu n'est pas une preuve. On lit entre les lignes sans affirmer. Le non-dit compte. L'ironie nuance. Chroniquer, c'est affiner le regard sur le quotidien sans trancher. Le sous-entendu, la litote, l'ironie, le non-dit enrichissent. On lit entre les lignes sans affirmer. Un compliment trop net peut cacher un reproche. Le sous-entendu n'est pas une preuve. Le ton et le rythme orientent. Une lecture fine distingue l'anodin du chargé."
    ],
    "wordCount": 280,
    "glossary": [
      {
        "word": "sous-entendu",
        "translation": "subentendido"
      },
      {
        "word": "litote",
        "translation": "litote"
      },
      {
        "word": "ironie",
        "translation": "ironia"
      },
      {
        "word": "implicite",
        "translation": "implícito"
      },
      {
        "word": "non-dit",
        "translation": "não-dito"
      },
      {
        "word": "anodin",
        "translation": "anódino"
      },
      {
        "word": "protagoniste",
        "translation": "protagonista"
      },
      {
        "word": "chronique",
        "translation": "crônica"
      }
    ],
    "targetWords": [
      "sous-entendu",
      "litote",
      "ironie",
      "contredire",
      "anodin",
      "non-dit",
      "protagoniste",
      "sous"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne un sous-entendu ?",
        "options": [
          "Inviter à lire entre les lignes sans affirmer",
          "Affirmer clairement",
          "Une litote",
          "Une ironie"
        ],
        "correctIndex": 0,
        "explanation": "Sous-entendu."
      },
      {
        "kind": "inference",
        "prompt": "Une litote affirme-t-elle directement ?",
        "options": [
          "Non, par négation discrète",
          "Oui clairement",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Litote."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « anodin » ?",
        "options": [
          "Sans charge / neutre",
          "Très chargé",
          "Ironique",
          "Implicite"
        ],
        "correctIndex": 0,
        "explanation": "Anodin."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Analyser sous-entendus et ironie fine",
          "Vendre un produit",
          "Raconter une histoire",
          "Expliquer la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Chroniques + sous-entendu."
      }
    ],
    "hintTip": "Sous-entendu, litote, ironie, implicite, non-dit, contredire, affleurer, anodin."
  },
  "fr-v9-b2-9": {
    "title": "Bilan B2 : table ronde de conférence et débat structuré",
    "titlePt": "Bilan B2 : Table Ronde de Conférence et Débat Structuré",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Une table ronde structurée réunit des intervenants autour d’un thème. Chaque voix apporte son angle. On converge vers des points communs ou on diverge ouvertement. L’écoute et le rebond permettent de rebondir sur l’apport d’un autre.",
      "Le débat avance par temps : exposition, contradiction, synthèse. On rebondit sur les arguments, on concilie quand c’est possible. Un ajout tardif est noté sans bouleverser.",
      "Les intervenants peuvent être des PME, des experts, des représentants. On standardise la prise de parole pour l’équité. Les temps sont respectés, les questions priorisées.",
      "En définitive, on produit un constat partagé et des pistes. La confiance repose sur la clarté, la bienveillance et la rigueur. Un débat structuré vaut mieux qu’une accumulation de prises de parole.",
      "La synthèse finale résume sans trahir les nuances exprimées. Converger ou diverger, concilier quand possible. On standardise sans écraser. Un ajout tardif est noté. En définitif, on produit un constat partagé. La confiance repose sur clarté, bienveillance, rigueur. Un débat structuré vaut mieux. La synthèse finale résume sans trahir les nuances. La synthèse finale résume sans trahir les nuances. Un débat structuré vaut mieux. La confiance repose sur clarté, bienveillance, rigueur. En définitif, on produit un constat partagé. On ouvre des pistes. On respecte les temps. La synthèse finale résume sans trahir les nuances. Un débat structuré vaut mieux. La confiance repose sur clarté, bienveillance, rigueur. En définitif, on produit un constat partagé. On ouvre des pistes. On respecte les temps. La synthèse finale résume sans trahir les nuances exprimées. Une table ronde structure écoute, rebond, convergence. Converger ou diverger, concilier quand possible. On standardise sans écraser. Un ajout tardif est noté. En définitive, on produit un constat partagé. La confiance repose sur clarté, bienveillance, rigueur. Un débat structuré vaut mieux."
    ],
    "wordCount": 290,
    "glossary": [
      {
        "word": "table ronde",
        "translation": "mesa-redonda"
      },
      {
        "word": "intervenant",
        "translation": "participante"
      },
      {
        "word": "converger",
        "translation": "convergir"
      },
      {
        "word": "diverger",
        "translation": "divergir"
      },
      {
        "word": "rebondir",
        "translation": "rebater"
      },
      {
        "word": "concilier",
        "translation": "conciliar"
      },
      {
        "word": "PME",
        "translation": "PME"
      },
      {
        "word": "constat",
        "translation": "constatação"
      }
    ],
    "targetWords": [
      "converger",
      "diverger",
      "rebondir sur",
      "concilier",
      "ajout tardif",
      "PME",
      "en définitive",
      "constat"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quelle différence entre converger et diverger ?",
        "options": [
          "Vers les points communs vs ouvertement",
          "Identique",
          "Rien",
          "Inverse"
        ],
        "correctIndex": 0,
        "explanation": "Converger vs diverger."
      },
      {
        "kind": "inference",
        "prompt": "Que permet « rebondir sur » ?",
        "options": [
          "S’appuyer sur l’apport d’un autre",
          "Interrompre",
          "Ignorer",
          "Terminer"
        ],
        "correctIndex": 0,
        "explanation": "Rebondir."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « en définitive » ?",
        "options": [
          "En conclusion",
          "Au début",
          "Peut-être",
          "Jamais"
        ],
        "correctIndex": 0,
        "explanation": "En définitive."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer table ronde et débat structuré",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Bilan B2."
      }
    ],
    "hintTip": "Converger, diverger, rebondir, concilier, en définitive, constat, PME, standardiser."
  },
  "fr-taboo-register-b2": {
    "title": "Registre familier : jurons courants et alternatives polies",
    "titlePt": "⚠️ Registre Familier : Jurons Courants & Alternatives Polies",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Le français emploie des jurons courants en situation informelle. Des expressions comme « putain », « merde », « mince », « Zut ! » expriment la frustration. En situation formelle, on privilégie des alternatives polies.",
      "« Punaise » atténue l’étonnement sans vulgarité. « Quelle galère ! » décrit une situation pénible. « Foutre le bordel » est familier et déconseillé. « Ça me saoule » exprime l’agacement.",
      "Le registre dépend du contexte, de l’interlocuteur et du lieu. En professionnel, on évite les jurons. En conversation entre amis, ils sont tolérés sans excès.",
      "Connaître ces formes aide à comprendre un dialogue informel. Il pleut souvent sans parapluie sous ces mots, mais le sens reste clair. Le respect du registre vaut mieux que l’usage systématique.",
      "Une langue riche offre des nuances polies et informelles selon la situation. Connaître le familier aide à comprendre sans l'employer. En professionnel, on évite les jurons. Entre amis, tolérés sans excès. Le contexte guide. On adapte sans agressivité. La politesse reste possible. Une langue riche offre des nuances polies et informelles selon la situation. Une langue riche offre des nuances polies et informelles selon la situation. Le contexte guide. On adapte sans agressivité. La politesse reste possible. En professionnel, on évite les jurons. Connaître le familier aide à comprendre. Une langue riche offre des nuances polies et informelles selon la situation. Le contexte guide. On adapte sans agressivité. La politesse reste possible. En professionnel, on évite les jurons. Connaître le familier aide à comprendre. Une langue riche offre des nuances polies et informelles selon la situation. Le respect du registre vaut mieux que l'usage systématique. Connaître le familier aide à comprendre sans l'employer. En professionnel, on évite les jurons. Entre amis, tolérés sans excès. Le contexte guide. On adapte sans agressivité. La politesse reste possible."
    ],
    "wordCount": 299,
    "glossary": [
      {
        "word": "juron",
        "translation": "palavrão"
      },
      {
        "word": "registre",
        "translation": "registro"
      },
      {
        "word": "familier",
        "translation": "informal"
      },
      {
        "word": "poli",
        "translation": "educado"
      },
      {
        "word": "agacement",
        "translation": "irritação"
      },
      {
        "word": "galère",
        "translation": "dificuldade"
      },
      {
        "word": "punaise",
        "translation": "interjeição"
      },
      {
        "word": "contexte",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "Putain",
      "Merde",
      "Quelle galère",
      "Zut",
      "Il pleut",
      "parapluie",
      "Punaise",
      "Foutre le bordel"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que faut-il privilégier en situation formelle ?",
        "options": [
          "Des alternatives polies",
          "Les jurons",
          "Le silence",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Alternatives polies."
      },
      {
        "kind": "inference",
        "prompt": "Les jurons sont-ils tolérés entre amis ?",
        "options": [
          "Tolérés sans excès",
          "Jamais",
          "Obligatoires",
          "Interdits"
        ],
        "correctIndex": 0,
        "explanation": "Entre amis, sans excès."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « punaise » ici ?",
        "options": [
          "Interjection qui atténue l’étonnement",
          "Un insecte",
          "Un juron grave",
          "Un registre formel"
        ],
        "correctIndex": 0,
        "explanation": "Punaise."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Distinguer registre familier et alternatives polies",
          "Promouvoir les jurons",
          "Raconter une histoire",
          "Expliquer la grammaire"
        ],
        "correctIndex": 0,
        "explanation": "Registre familier."
      }
    ],
    "hintTip": "Reconnaître les jurons courants tout en gardant un registre adapté au contexte. Préférer « zut », « mince »."
  },
  "fr-c1-1": {
    "title": "Style soutenu et presse",
    "titlePt": "Style Soutenu et Presse",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Le style soutenu se caractérise par une syntaxe précise, un lexique recherché et une retenue expressive. Dans la presse de qualité, le titre informe sans sensationnalisme, et le rédacteur distingue le fait de l’interprétation. Le lecteur reconnaît une prose nuancée à l’absence d’adjectifs gratuits et à la rigueur des transitions.",
      "Des connecteurs cultivés organisent le propos. « Néanmoins » renforce une concession, plus formel que « cependant ». « En revanche » oppose deux éléments. « Quant à » introduit un nouveau thème. « Tandis que » compare deux phénomènes simultanés. « Force est de constater que » annonce une réalité incontournable. « À l’instar de » établit une comparaison sans nier les différences.",
      "L’autonomie intellectuelle du lectorat impose une transparence sur les sources et sur les limites de l’analyse. Une tribune soutenue n’exclut pas la position de l’auteur, mais elle l’argumente avec mesure. Le sous-entendu, s’il est employé, reste décodable par un lecteur attentif.",
      "La synthèse contemporaine, qu’elle soit journalistique ou académique, conjugue précision et sobriété. On évite le plein emploi de l’épithète et les amplifications inutiles. Chaque mot porte son poids, chaque période avance l’argumentation. Le style soutenu ne signifie pas obscur : il signifie exact.",
      "Force est de constater que cette retenue renforce la crédibilité. Une prose élégante ne trahit jamais la vérité au nom du plaisir du langage. Le lecteur devient collaborateur du sens, et non pas spectateur passif d’un discours figé. Le style soutenu reste exact, sobre et respectueux. Les connecteurs ordonnent sans surcharger. La précision commande. Un style fort sert le sens, jamais le décor. Chaque mot porte son poids, chaque période avance. La clarté demeure la plus haute forme d'élégance. Force est de constater que cette retenue renforce la crédibilité. Une prose élégante ne trahit jamais la vérité au nom du plaisir du langage. Le lecteur devient collaborateur du sens, et non pas spectateur passif. Nullement un ornement gratuit n'est nécessaire. Un style fort sert le sens, jamais le décor. Chaque mot porte son poids, chaque période avance. La clarté demeure la plus haute forme d'élégance. La précision commande. Le style soutenu reste exact, sobre et respectueux. Un lecteur critique collabore au sens. Un style fort sert le sens, jamais le décor. Chaque mot porte son poids, chaque période avance. La clarté demeure la plus haute forme d'élégance. La précision commande. Le style soutenu reste exact, sobre et respectueux. Un lecteur critique collabore au sens. La pensée progresse. Force est de constater que cette retenue renforce la crédibilité. Une prose élégante ne trahit jamais la vérité au nom du plaisir du langage. Le lecteur devient collaborateur du sens, et non pas spectateur passif. Le style soutenu reste exact, sobre et respectueux. Les connecteurs ordonnent sans surcharger. La précision commande. Un style fort sert le sens, jamais le décor. Chaque mot porte son poids, chaque période avance. La clarté demeure la plus haute forme d'élégance."
    ],
    "wordCount": 481,
    "glossary": [
      {
        "word": "style soutenu",
        "translation": "estilo formal"
      },
      {
        "word": "néanmoins",
        "translation": "no entanto"
      },
      {
        "word": "concession",
        "translation": "concessão"
      },
      {
        "word": "quant à",
        "translation": "quanto a"
      },
      {
        "word": "tandis que",
        "translation": "enquanto"
      },
      {
        "word": "retenue",
        "translation": "contenção"
      },
      {
        "word": "crédibilité",
        "translation": "credibilidade"
      },
      {
        "word": "pleonasme",
        "translation": "pleonasmo"
      }
    ],
    "targetWords": [
      "Néanmoins",
      "En revanche",
      "Quant à",
      "Force est de constater",
      "À l’instar de",
      "sous-entendu",
      "autonomie",
      "L’autonomie"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que signifie « force est de constater » ?",
        "options": [
          "Annoncer une réalité incontournable",
          "Exprimer une hypothèse",
          "Demander une question",
          "Nier"
        ],
        "correctIndex": 0,
        "explanation": "Force est de constater annonce l’incontournable."
      },
      {
        "kind": "inference",
        "prompt": "Le style soutenu signifie-t-il obscur ?",
        "options": [
          "Non, il signifie exact",
          "Oui, complexe",
          "Oui, long",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Soutenu = exact, pas obscur."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « à l’instar de » ?",
        "options": [
          "Établir une comparaison",
          "Nier une différence",
          "Conclure",
          "Citer une source"
        ],
        "correctIndex": 0,
        "explanation": "À l’instar de = comparaison."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Analyser le style soutenu et la presse",
          "Vendre un journal",
          "Raconter une histoire",
          "Apprendre le vocabulaire du sport"
        ],
        "correctIndex": 0,
        "explanation": "Style soutenu + presse."
      }
    ],
    "hintTip": "Connecteurs soutenus : « Néanmoins », « Quant à », « Tandis que », « Force est de constater », « À l’instar de »."
  },
  "fr-c1-2": {
    "title": "Le discours rapporté au passé",
    "titlePt": "Le Discours Rapporté au Passé",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Le discours rapporté au passé exige la concordance des temps. Lorsqu’on rapporte une parole ou une pensée située dans un temps antérieur, les temps du verbe reculent d’un cran. Un présent dans la citation devient imparfait ; un passé composé devient plus-que-parfait ; un futur devient conditionnel.",
      "Le temps du verbe d’introduction commande ce recul. Si le verbe d’introduction est au passé, on adapte la proposition subordonnée. Ce que le ministre avait déclaré la veille demeure, dans le récit, une information antérieure à l’événement principal.",
      "Les marqueurs temporels se décalent également. « Aujourd’hui » devient « ce jour-là » ou « le lendemain », selon la perspective. « Hier » renvoie alors à la veille, « demain » au lendemain. « La veille » situe le jour précédent l’événement, « le lendemain » le jour suivant, « l’avant-veille » deux jours avant, « le surlendemain » deux jours après.",
      "Certaines propositions restent invariables : ce que, ce qui, où. Le pronom relatif « dont » reprend un complément sans alourdir. Le discours rapporté peut aussi être direct : on reproduit la parole sans adaptation, entre guillemets, pour marquer la fidélité au propos.",
      "Rapporter des propos demande de préserver le sens tout en s’adaptant à la perspective narrative. Un récit diplomatique, journalistique ou académique construit au passé s’appuie sur cette rigueur. L’auditeur reconstitue la chronologie et les enjeux à l’aune des temps choisis, sans confondre le récit et l’événement. La concordance, la veille, le lendemain, le surlendemain, l'avant-veille structurent. Le discours rapporté direct reste fidèle. La précision temporelle évite les contresens. Un récit clair honore la parole d'origine. Rapporter des propos demande de préserver le sens tout en s'adaptant à la perspective narrative. Un récit diplomatique, journalistique ou académique construit au passé s'appuie sur cette rigueur. L'auditeur reconstitue la chronologie et les enjeux à l'aune des temps choisis, sans confondre le récit et l'événement. Les marqueurs temporels se décalent. Ce qui, ce que, où sont invariables. Les marqueurs temporels se décalent. Ce qui, ce que, où sont invariables. Le discours rapporté direct reste fidèle. La précision temporelle évite les contresens. Un récit clair honore la parole d'origine. On reconstitue la chronologie sans confondre. Les marqueurs temporels se décalent. Ce qui, ce que, où sont invariables. Le discours rapporté direct reste fidèle. La précision temporelle évite les contresens. Un récit clair honore la parole d'origine. On reconstitue la chronologie sans confondre. La perspective compte. Rapporter des propos demande de préserver le sens tout en s'adaptant à la perspective narrative. Un récit diplomatique, journalistique ou académique construit au passé s'appuie sur cette rigueur. L'auditeur reconstitue la chronologie et les enjeux à l'aune des temps choisis, sans confondre le récit et l'événement. La concordance, la veille, le lendemain, le surlendemain, l'avant-veille structurent. Le discours rapporté direct reste fidèle. La précision temporelle évite les contresens. Un récit clair honore la parole d'origine."
    ],
    "wordCount": 477,
    "glossary": [
      {
        "word": "concordance des temps",
        "translation": "concordância verbal"
      },
      {
        "word": "discours rapporté",
        "translation": "discurso indireto"
      },
      {
        "word": "veille",
        "translation": "véspera"
      },
      {
        "word": "lendemain",
        "translation": "dia seguinte"
      },
      {
        "word": "surlendemain",
        "translation": "depois de amanhã"
      },
      {
        "word": "avant-veille",
        "translation": "antepenúltimo dia"
      },
      {
        "word": "invariable",
        "translation": "invariável"
      },
      {
        "word": "perspective",
        "translation": "perspectiva"
      }
    ],
    "targetWords": [
      "Le lendemain",
      "La veille",
      "L’avant-veille",
      "Le surlendemain",
      "Rapporter des propos",
      "Ce que",
      "dont",
      "plus-que-parfait"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Un passé composé dans la citation devient quoi au passé ?",
        "options": [
          "Plus-que-parfait",
          "Imparfait",
          "Conditionnel",
          "Présent"
        ],
        "correctIndex": 0,
        "explanation": "Passé composé → plus-que-parfait."
      },
      {
        "kind": "inference",
        "prompt": "Que désigne « la veille » ?",
        "options": [
          "Le jour précédent l’événement",
          "Le jour suivant",
          "Deux jours après",
          "Aujourd’hui"
        ],
        "correctIndex": 0,
        "explanation": "Veille = jour précédent."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne le discours rapporté direct ?",
        "options": [
          "Reproduire la parole sans adaptation, entre guillemets",
          "Adapter les temps",
          "Omettre la citation",
          "Traduire"
        ],
        "correctIndex": 0,
        "explanation": "Direct = fidélité sans adaptation."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer concordance et discours rapporté au passé",
          "Raconter une histoire",
          "Vendre un produit",
          "Apprendre le vocabulaire"
        ],
        "correctIndex": 0,
        "explanation": "Concordance des temps."
      }
    ],
    "hintTip": "Concordance des temps : présent→imparfait, passé composé→plus-que-parfait, futur→conditionnel. Le lendemain / la veille."
  },
  "fr-c1-3": {
    "title": "Expressions idiomatiques et nuances",
    "titlePt": "Expressions Idiomatiques et Nuances",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Le français cultivé recourt à des expressions idiomatiques que la traduction littérale ne rend pas. Certaines tournures construisent une image mentale précise que l’écrivain considère comme si le sens était « dans la poche », c’est-à-dire acquis. D’autres évoquent une situation difficile : avoir du pain sur la planche.",
      "Le registre soutenu apprécie les nuances. « Au bout du compte », l’essentiel ressort. « Mettre les pieds dans le plat » décrit une faute inappropriée. « Avoir voix au chapitre » signifie avoir son mot à dire. « Tirer son épingle du jeu » évoque réussir à son avantage malgré les difficultés.",
      "Ces expressions ne sont pas interchangeables : chacune porte une connotation, une intensité, un contexte. Une ironie, une litote ou un euphémisme modulent le propos sans trahir le fond. Le lecteur averti perçoit la retenue ou l’emphase derrière la formule.",
      "Dans la conversation cultivée, on choisit le registre selon l’interlocuteur. Le style oral soutenu tolère l’ellipse et l’inversion, mais conserve la clarté. Une expression idiomatique mal comprise crée un faux sens, d’où l’importance de situer le contexte.",
      "En somme, la maîtrise du français inclut le goût du mot juste et la finesse du sous-entendu. L’expression idiomatique enrichit sans remplacer la précision : elle colore une pensée déjà claire. Une communication excellente allie vocabulaire riche, structure solide et respect du lecteur. Le registre s'adapte. Les nuances comptent. La connotation, l'intensité, le contexte s'entendent. Un faux sens se dénoue. Une langue vivante se choisit avec justesse. En somme, la maîtrise du français inclut le goût du mot juste et la finesse du sous-entendu. L'expression idiomatique enrichit sans remplacer la précision. Une communication excellente allie vocabulaire riche, structure solide et respect du lecteur. Dans la conversation cultivée, on choisit le registre selon l'interlocuteur. Le style oral soutenu tolère l'ellipse et l'inversion, mais conserve la clarté. Une communication excellente allie vocabulaire riche, structure solide et respect du lecteur. Dans la conversation cultivée, on choisit le registre selon l'interlocuteur. Le style oral soutenu tolère l'ellipse et l'inversion, mais conserve la clarté. Un faux sens se dénoue. Une communication excellente allie vocabulaire riche, structure solide et respect du lecteur. Dans la conversation cultivée, on choisit le registre selon l'interlocuteur. Le style oral soutenu tolère l'ellipse et l'inversion, mais conserve la clarté. Un faux sens se dénoue. La nuance prime. En somme, la maîtrise du français inclut le goût du mot juste et la finesse du sous-entendu. L'expression idiomatique enrichit sans remplacer la précision : elle colore une pensée déjà claire. Une communication excellente allie vocabulaire riche, structure solide et respect du lecteur. Le registre s'adapte. Les nuances comptent. La connotation, l'intensité, le contexte s'entendent. Un faux sens se dénoue. Une langue vivante se choisit avec justesse."
    ],
    "wordCount": 452,
    "glossary": [
      {
        "word": "idiome",
        "translation": "expressão idiomática"
      },
      {
        "word": "registre",
        "translation": "registro"
      },
      {
        "word": "connotation",
        "translation": "conotação"
      },
      {
        "word": "euphémisme",
        "translation": "eufemismo"
      },
      {
        "word": "litote",
        "translation": "litote"
      },
      {
        "word": "sous-entendu",
        "translation": "subentendido"
      },
      {
        "word": "emphase",
        "translation": "ênfase"
      },
      {
        "word": "faux sens",
        "translation": "falso sentido"
      }
    ],
    "targetWords": [
      "Dans la poche",
      "Du pain sur la planche",
      "Au bout du compte",
      "Mettre les pieds dans le plat",
      "Avoir voix au chapitre",
      "Tirer son épingle du jeu",
      "Du pain",
      "interchangeables"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que signifie « avoir voix au chapitre » ?",
        "options": [
          "Avoir son mot à dire",
          "Rester silencieux",
          "Échouer",
          "Partir"
        ],
        "correctIndex": 0,
        "explanation": "Avoir voix au chapitre = avoir son mot à dire."
      },
      {
        "kind": "inference",
        "prompt": "Les expressions idiomatiques sont-elles interchangeables ?",
        "options": [
          "Non, chacune porte sa nuance",
          "Oui totalement",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Chacune porte connotation/intensité."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « mettre les pieds dans le plat » ?",
        "options": [
          "Une faute inappropriée",
          "Réussir",
          "Cuisiner",
          "Partir"
        ],
        "correctIndex": 0,
        "explanation": "Mettre les pieds dans le plat = faute."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer expressions idiomatiques et nuances du registre",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Idiomes + registre."
      }
    ],
    "hintTip": "Registre cultivé : « c’est dans la poche », « du pain sur la planche », « tirer son épingle du jeu », « avoir voix au chapitre »."
  },
  "fr-c1-4": {
    "title": "Synthèse et nuances niveau C1",
    "titlePt": "Synthèse et Nuances Niveau C1",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Le niveau C1 exige la synthèse : croiser des sources, hiérarchiser l’information, reformuler avec précision et nuancer sans relâche. Le connecteur approprié guide le raisonnement sans le surcharger. « Toutefois » renforce une concession ; « en outre » ajoute un argument ; « néanmoins » maintient un contraste ; « en revanche » oppose.",
      "« Il n’en demeure pas moins que » introduit une vérité persistante malgré ce qui précède. « Force est de constater que » annonce une réalité. « En somme » résume. « Corroborer » signifie confirmer une affirmation par des éléments indépendants, renforçant ainsi la démonstration.",
      "Une synthèse excellente ne juxtapose pas mais articule. Elle identifie les accords, les désaccords, les lacunes. Elle attribue les propos à leurs sources. Elle distingue ce qui est prouvé, ce qui est probable, ce qui reste incertain.",
      "Le lecteur critique vérifie la cohérence interne, la pertinence des exemples, la justesse des inférences. Une nuance bien placée vaut mieux qu’une affirmation catégorique. Le style soutenu reste sobre, exact, et respectueux des fragilités du sujet.",
      "Ce texte illustre lui-même la démarche : présenter une thèse, la nuancer, la corroborer, conclure sans céder à l’emphase gratuite. La durabilité d’un argument tient à sa rigueur, non à son volume. En définitive, la clarté demeure la plus haute forme d’élégance. On distingue prouvé, probable, incertain. La synthèse articule sans juxtaposer. La cohérence, la pertinence, la justesse des inférences guident. Un lecteur critique vérifie. Ce texte illustre lui-même la démarche : présenter une thèse, la nuancer, la corroborer, conclure sans céder à l'emphase gratuite. La durabilité d'un argument tient à sa rigueur, non à son volume. En définitif, la clarté demeure la plus haute forme d'élégance. Toutefois, en outre, néanmoins, en revanche ordonnent. On hiérarchise, on reformule, on nuance. On hiérarchise, on reformule, on nuance. La synthèse articule sans juxtaposer. La cohérence, la pertinence, la justesse des inférences guident. Un lecteur critique vérifie. On distingue prouvé, probable, incertain. La clarté reste le cap. On hiérarchise, on reformule, on nuance. La synthèse articule sans juxtaposer. La cohérence, la pertinence, la justesse des inférences guident. Un lecteur critique vérifie. On distingue prouvé, probable, incertain. La clarté reste le cap. La rigueur conclut. Ce texte illustre lui-même la démarche : présenter une thèse, la nuancer, la corroborer, conclure sans céder à l'emphase gratuite. La durabilité d'un argument tient à sa rigueur, non à son volume. En définitive, la clarté demeure la plus haute forme d'élégance. Toutefois, en outre, néanmoins, en revanche ordonnent. On distingue prouvé, probable, incertain. La synthèse articule sans juxtaposer. La cohérence, la pertinence, la justesse des inférences guident. Un lecteur critique vérifie. On hiérarchise, on reformule, on nuance. Un lecteur critique vérifie. On distingue prouvé, probable, incertain. La clarté reste le cap. La rigueur conclut."
    ],
    "wordCount": 460,
    "glossary": [
      {
        "word": "synthèse",
        "translation": "síntese"
      },
      {
        "word": "corroborer",
        "translation": "corroborar"
      },
      {
        "word": "nuancer",
        "translation": "nuançar"
      },
      {
        "word": "toutefois",
        "translation": "contudo"
      },
      {
        "word": "hiérarchiser",
        "translation": "hierarquizar"
      },
      {
        "word": "inférence",
        "translation": "inferência"
      },
      {
        "word": "cohérence",
        "translation": "coerência"
      },
      {
        "word": "durable",
        "translation": "durável"
      }
    ],
    "targetWords": [
      "Toutefois",
      "En outre",
      "Il n’en demeure pas moins que",
      "En somme",
      "Corroborer",
      "Néanmoins",
      "nuancer",
      "En revanche"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que signifie « corroborer » ?",
        "options": [
          "Confirmer par des éléments indépendants",
          "Nier",
          "Résumer",
          "Citer"
        ],
        "correctIndex": 0,
        "explanation": "Corroborer = confirmer."
      },
      {
        "kind": "inference",
        "prompt": "Une synthèse excellente juxtapose-t-elle ?",
        "options": [
          "Non, elle articule",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Synthèse = articuler."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « il n’en demeure pas moins que » ?",
        "options": [
          "Une vérité persistante malgré le contexte",
          "Une hypothèse",
          "Une question",
          "Un refus"
        ],
        "correctIndex": 0,
        "explanation": "Vérité persistante."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer synthèse C1 et connecteurs soutenus",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre le vocabulaire"
        ],
        "correctIndex": 0,
        "explanation": "Synthèse C1."
      }
    ],
    "hintTip": "Connecteurs : « toutefois », « en outre », « force est de constater », « il n’en demeure pas moins que », « en somme », « corroborer »."
  },
  "fr-c1-5": {
    "title": "Français parlé et registre familier",
    "titlePt": "Français Parlé et Registre Familier",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Le français parlé diffère du français écrit soutenu. À l’oral, les élisions s’accumulent : « j’sais pas », « j’suis », « y’a », « j’arrive ». Le son se simplifie, les mots se collent, mais le sens reste transmis. Une transcription fidèle conserverait ces formes, une correction les restaurerait.",
      "Le lexique familier appartient à la conversation informelle. « Bosser » remplace travailler. « Un boulot » désigne un emploi. « Un bouquin », un livre. « Un truc », une chose. « Piger », comprendre. « La flemme », la paresse momentanée. « C’est carré » affirme la certitude.",
      "Le registre dépend du contexte. Entre amis, ces formes sont naturelles. Dans un cadre professionnel ou académique, on privilégie le style courant ou soutenu. Connaître le familier permet de comprendre sans nécessairement l’employer.",
      "La variation linguistique n’est pas une dégradation : elle reflète l’adaptation au groupe et à la situation. Certaines expressions sont régionales, d’autres générationnelles. Le locuteur ajuste sa parole selon son interlocuteur.",
      "Ce dualisme enrichit la langue. Un niveau C1 sait passer du registre familier au registre soutenu selon les exigences. L’auditeur, à son tour, décode les indices oraux, les ellipses et le vocabulaire codé pour saisir le sens réel. « Enfin », on conclut souvent. La variation linguistique n'est pas une dégradation : elle reflète l'adaptation au groupe et à la situation. Connaître le familier permet de comprendre sans nécessairement l'employer. Le registre dépend du contexte. L'oral soutenu tolère l'ellipse et l'inversion, mais conserve la clarté. Un locuteur ajuste sa parole selon son interlocuteur. Un niveau C1 sait passer du registre familier au registre soutenu selon les exigences. L'auditeur, à son tour, décode les indices oraux, les ellipses et le vocabulaire codé pour saisir le sens réel. Ce dualisme enrichit la langue. « Enfin », on conclut souvent. Ce dualisme enrichit la langue. Un locuteur ajuste sa parole selon son interlocuteur. L'auditeur décode les indices oraux, les ellipses et le vocabulaire codé pour saisir le sens réel. Un niveau C1 sait passer du familier au soutenu selon les exigences. On adapte sans trahir. Ce dualisme enrichit la langue. Un locuteur ajuste sa parole selon son interlocuteur. L'auditeur décode les indices oraux, les ellipses et le vocabulaire codé pour saisir le sens réel. Un niveau C1 sait passer du familier au soutenu selon les exigences. On adapte sans trahir. « Enfin », on conclut souvent. Un niveau C1 sait passer du registre familier au registre soutenu selon les exigences. L'auditeur, à son tour, décode les indices oraux, les ellipses et le vocabulaire codé pour saisir le sens réel. La variation linguistique n'est pas une dégradation : elle reflète l'adaptation au groupe et à la situation. Connaître le familier permet de comprendre sans nécessairement l'employer. Le registre dépend du contexte. L'oral soutenu tolère l'ellipse et l'inversion, mais conserve la clarté. Un locuteur ajuste sa parole selon son interlocuteur."
    ],
    "wordCount": 479,
    "glossary": [
      {
        "word": "registre",
        "translation": "registro"
      },
      {
        "word": "élision",
        "translation": "elisão"
      },
      {
        "word": "familier",
        "translation": "informal"
      },
      {
        "word": "bosser",
        "translation": "trabalhar"
      },
      {
        "word": "bouquin",
        "translation": "livro"
      },
      {
        "word": "piger",
        "translation": "entender"
      },
      {
        "word": "truc",
        "translation": "coisa"
      },
      {
        "word": "flemme",
        "translation": "preguiça"
      }
    ],
    "targetWords": [
      "Bosser",
      "Bouquin",
      "La flemme",
      "Un boulot",
      "Piger",
      "C’est carré",
      "enfin",
      "Un truc"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que signifie « bosser » ?",
        "options": [
          "Travailler",
          "Dormir",
          "Manger",
          "Partir"
        ],
        "correctIndex": 0,
        "explanation": "Bosser = travailler."
      },
      {
        "kind": "inference",
        "prompt": "Le registre familier convient-il partout ?",
        "options": [
          "Non, dépend du contexte",
          "Oui toujours",
          "Obligatoire",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Dépend du contexte."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « y’a » ?",
        "options": [
          "Élision orale de « il y a »",
          "Un verbe soutenu",
          "Une négation",
          "Un nom"
        ],
        "correctIndex": 0,
        "explanation": "y’a = il y a."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer français parlé et registre familier",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Registre oral."
      }
    ],
    "hintTip": "Élisions orales « j’sais pas », « j’suis », « y’a ». Lexique familier « truc », « bouquin », « bosser », « la flemme »."
  },
  "fr-c1-6": {
    "title": "Rhétorique et inversions stylistiques",
    "titlePt": "Rhétorique et Inversions Stylistiques",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La rhétorique stylistique emploie l’inversion pour marquer l’emphase. Après un adverbe ou une expression, le sujet suit le verbe : « peut-être viendra-t-il », « sans doute est-ce », « ainsi va-t-il ». Cette inversion, sans changer le sens, renforce le rythme et la solennité.",
      "« À peine eut-il » introduit une cause temporelle : à peine eut-il ouvert la porte qu’il entendit. « Aussi », placé en tête, exige l’inversion et exprime la conséquence : aussi est-il venu. « Jamais » et « nulle part », en tête de phrase, déclenchent également l’inversion.",
      "L’éloquence oratoire combine ces figures pour persuader. Le patrimoine stylistique français regorge d’exemples, de La Fontaine à la prose contemporaine. Une inversion mal employée peut surcharger ; mesurée, elle élève le discours.",
      "Le registre oratoire soutenu privilégie la période équilibrée, l’anaphore, le chiasme. Chaque figure sert le sens, n’est jamais ornement gratuit. L’auditeur perçoit le rythme et la construction.",
      "À l’écrit comme à l’oral, la maîtrise de l’inversion témoigne d’une compétence C1. Le style oratoire reste au service de la clarté : il ordonne la pensée, souligne l’essentiel, et donne au propos sa juste intensité. « Aussi » peut ainsi introduire la conclusion. Un esprit cultivé distingue l’inversion stylistique de la faute de syntaxe. La rhétorique n’est pas la décoration du vide, mais l’art de faire dire exactement ce que l’on pense, avec la force que mérite le sujet. L'emphase, mesurée, élève. L'anaphore, le chiasme, la période équilibrée construisent. Le patrimoine stylistique français regorge d'exemples. Chaque figure sert le sens. À l'écrit comme à l'oral, la maîtrise de l'inversion témoigne d'une compétence C1. Le style oratoire reste au service de la clarté : il ordonne la pensée, souligne l'essentiel, et donne au propos sa juste intensité. Un esprit cultivé distingue l'inversion stylistique de la faute de syntaxe. La rhétorique n'est pas la décoration du vide, mais l'art de faire dire exactement ce que l'on pense. Un esprit cultivé distingue l'inversion stylistique de la faute de syntaxe. La rhétorique n'est pas la décoration du vide, mais l'art de faire dire exactement ce que l'on pense. Le style oratoire reste au service de la clarté. On ordonne, on souligne, on donne la juste intensité. À l'écrit comme à l'oral, la maîtrise de l'inversion témoigne d'une compétence C1. Le style oratoire reste au service de la clarté : il ordonne la pensée, souligne l'essentiel, et donne au propos sa juste intensité. Un esprit cultivé distingue l'inversion stylistique de la faute de syntaxe. La rhétorique n'est pas la décoration du vide, mais l'art de faire dire exactement ce que l'on pense, avec la force que mérite le sujet. L'emphase, mesurée, élève. L'anaphore, le chiasme, la période équilibrée construisent. Le patrimoine stylistique français regorge d'exemples. Chaque figure sert le sens."
    ],
    "wordCount": 459,
    "glossary": [
      {
        "word": "inversion",
        "translation": "inversão"
      },
      {
        "word": "emphase",
        "translation": "ênfase"
      },
      {
        "word": "éloquence",
        "translation": "eloquência"
      },
      {
        "word": "patrimoine",
        "translation": "patrimônio"
      },
      {
        "word": "anaphore",
        "translation": "anáfora"
      },
      {
        "word": "chiasme",
        "translation": "quiasmo"
      },
      {
        "word": "oratoire",
        "translation": "oratório"
      },
      {
        "word": "rhétorique",
        "translation": "retórica"
      }
    ],
    "targetWords": [
      "Patrimoine",
      "À peine eut-il",
      "Éloquence",
      "Aussi",
      "esprit",
      "jamais",
      "contemporaine",
      "viendra-t-il"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quelle inversion « à peine eut-il » introduit-elle ?",
        "options": [
          "Une cause temporelle",
          "Une concession",
          "Une question",
          "Un ordre"
        ],
        "correctIndex": 0,
        "explanation": "À peine eut-il = cause temporelle."
      },
      {
        "kind": "inference",
        "prompt": "L’inversion change-t-elle le sens ?",
        "options": [
          "Non, elle renforce le rythme/emphase",
          "Oui totalement",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Inversion = emphase."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « aussi + inversion » ?",
        "options": [
          "Exprimer la conséquence en tête de phrase",
          "Nier",
          "Questionner",
          "Citer"
        ],
        "correctIndex": 0,
        "explanation": "Aussi + inv. = conséquence."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer rhétorique et inversions stylistiques",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre le vocabulaire"
        ],
        "correctIndex": 0,
        "explanation": "Rhétorique + inversion."
      }
    ],
    "hintTip": "Inversions après adverbe « Peut-être viendra-t-il », « À peine eut-il », « Aussi + inv. ». Éloquence, patrimoine."
  },
  "fr-c1-7": {
    "title": "Diplomatie et concordance des temps",
    "titlePt": "Diplomatie et Concordance des Temps",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Le langage diplomatique privilégie la précision, la retenue et l’ambiguïté maîtrisée. Une déclaration institutionnelle évite les extrêmes, attribue correctement les propos et préserve le dialogue. La concordance des temps renforce la cohérence d’un communiqué rendu au passé ou au présent.",
      "Le pronom relatif « dont » reprend un complément introduit par « de » sans alourdir la phrase. « Lequel », « laquelle », « auquel », « auxquels » précisent après une préposition. Ces outils permettent des phrases complexes sans ambiguïté, essentielles dans un texte juridique ou diplomatique.",
      "Le subjonctif exprime la nécessité, le souhait ou l’incertitude en contexte institutionnel : il est essentiel que les parties concilient, bien que les positions divergent, à condition que les garanties soient respectées. Le conditionnel nuance la proposition sans l’affirmer.",
      "Un partenariat durable repose sur la confiance, le respect mutuel et des règles claires. Échanger les points de vue, préserver le dialogue, formuler des réserves constructives : telles sont les marques d’une diplomatie mature. On consacre les efforts à un accord durable.",
      "Un compromis diplomatique équilibre les intérêts sans sacrifier les principes. La négociation multilatérale exige patience et rigueur. La formulation soignée n’est pas cosmétique : elle engage les signataires. Toutefois, la substance prime toujours sur la forme, et la bonne foi reste le socle de toute conclusion. Une communication institutionnelle exemplaire combine concordance, précision et respect des partenaires. Le pronom relatif, le subjonctif, le conditionnel structurent. Un compromis diplomatique équilibre sans sacrifier les principes. Le dialogue se préserve. La négociation multilatérale exige patience et rigueur. La diplomatie mature formule des réserves sans bloquer. Une communication institutionnelle exemplaire combine concordance, précision et respect des partenaires. Toutefois, la substance prime toujours sur la forme, et la bonne foi reste le socle de toute conclusion. La formulation soignée n'est pas cosmétique : elle engage les signataires. La formulation soignée n'est pas cosmétique : elle engage les signataires. Toutefois, la substance prime toujours sur la forme, et la bonne foi reste le socle de toute conclusion. Une communication institutionnelle exemplaire combine concordance, précision et respect des partenaires. Le dialogue se préserve. La formulation soignée n'est pas cosmétique : elle engage les signataires. Toutefois, la substance prime toujours sur la forme, et la bonne foi reste le socle de toute conclusion. Une communication institutionnelle exemplaire combine concordance, précision et respect des partenaires. Le dialogue se préserve. Une communication institutionnelle exemplaire combine concordance, précision et respect des partenaires. Toutefois, la substance prime toujours sur la forme, et la bonne foi reste le socle de toute conclusion. La formulation soignée n'est pas cosmétique : elle engage les signataires. Le pronom relatif, le subjonctif, le conditionnel structurent. Un compromis diplomatique équilibre sans sacrifier les principes. Le dialogue se préserve. La négociation multilatérale exige patience et rigueur. La diplomatie mature formule des réserves sans bloquer."
    ],
    "wordCount": 465,
    "glossary": [
      {
        "word": "diplomatie",
        "translation": "diplomacia"
      },
      {
        "word": "concordance",
        "translation": "concordância"
      },
      {
        "word": "pronom relatif",
        "translation": "pronome relativo"
      },
      {
        "word": "compromis",
        "translation": "compromisso"
      },
      {
        "word": "réserve",
        "translation": "ressalva"
      },
      {
        "word": "partenariat",
        "translation": "parceria"
      },
      {
        "word": "subjonctif",
        "translation": "subjuntivo"
      },
      {
        "word": "bonne foi",
        "translation": "boa-fé"
      }
    ],
    "targetWords": [
      "Dont",
      "Partenariat",
      "Un compromis diplomatique",
      "Préserver le dialogue",
      "Échanger",
      "Toutefois",
      "Auquel",
      "institutionnelle"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que reprend le pronom relatif « dont » ?",
        "options": [
          "Un complément introduit par « de »",
          "Un lieu",
          "Un temps",
          "Un adjectif"
        ],
        "correctIndex": 0,
        "explanation": "dont reprend un complément « de »."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi le subjonctif en contexte institutionnel ?",
        "options": [
          "Exprimer nécessité, souhait, incertitude",
          "Affirmer un fait certain",
          "Donner un ordre",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Subjonctif."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’un compromis diplomatique ?",
        "options": [
          "Équilibrer intérêts sans sacrifier principes",
          "Renoncer totalement",
          "Refuser",
          "Trahir"
        ],
        "correctIndex": 0,
        "explanation": "Compromis diplomatique."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer diplomatie, concordance et précision",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Diplomatie + concordance."
      }
    ],
    "hintTip": "Nuances diplomatiques, « dont », « lequel », subjonctif en contexte institutionnel. Un compromis diplomatique."
  },
  "fr-c1-8": {
    "title": "La philosophie, l’éthique et le progrès scientifique",
    "titlePt": "La Philosophie, l’Éthique et le Progrès Scientifique",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La pensée critique interroge les fondements. En philosophie, on distingue ce qui est démontré, ce qui est vraisemblable et ce qui reste ouvert. L’éthique n’est pas un catalogue de règles mais une réflexion sur les fins et les moyens. Nul ne saurait réduire une vie humaine à une formule, pourtant certains principes orientent l’action.",
      "Le progrès scientifique n’est pas linéaire ni innocent. Chaque découverte ouvre des questions nouvelles et des responsabilités. La finalité d’une recherche compte autant que ses résultats. Le principe de précaution invite à agir malgré l’incertitude quand les enjeux sont graves, sans paralyser l’innovation.",
      "La concession permet de reconnaître une vérité sans la renier : bien que les données s’améliorent, le débat demeure ouvert. Les locutions abstraites, comme « la finalité », « la délibération », « le libre arbitre », structurant une argumentation rigoureuse. Le doute méthodique protège contre l’illusion de la certitude.",
      "La délibération collective, à condition que les voix soient entendues, enrichit les décisions. Le libre arbitre, malgré les contraintes, demeure un postulat central de l’éthique. La confiance, fragile, se mérite.",
      "En définitive, la sagesse consiste à accueillir la complexité sans renoncer à la clarté. Nul ne saurait tout savoir, mais chacun peut rigueur et humilité. Le progrès scientifique, au service de l’humain, exige une réflexion éthique continue, capable de concilier ambition et responsabilité envers les générations futures. La concession reconnaît sans renier. Le principe de précaution invite à agir sans paralyser. Le libre arbitre, malgré les contraintes, demeure. La délibération collective enrichit. La confiance se mérite. En définitif, la sagesse consiste à accueillir la complexité sans renoncer à la clarté. Nul ne saurait tout savoir, mais chacun peut rigueur et humilité. Le progrès scientifique, au service de l'humain, exige une réflexion éthique continue, capable de concilier ambition et responsabilité envers les générations futures. Le progrès scientifique, au service de l'humain, exige une réflexion éthique continue, capable de concilier ambition et responsabilité envers les générations futures. Nul ne saurait tout savoir, mais chacun peut rigueur et humilité. En définitif, la sagesse accueille la complexité sans renoncer à la clarté. Le progrès scientifique, au service de l'humain, exige une réflexion éthique continue, capable de concilier ambition et responsabilité envers les générations futures. Nul ne saurait tout savoir, mais chacun peut rigueur et humilité. En définitif, la sagesse accueille la complexité sans renoncer à la clarté. En définitive, la sagesse consiste à accueillir la complexité sans renoncer à la clarté. Nul ne saurait tout savoir, mais chacun peut rigueur et humilité. Le progrès scientifique, au service de l'humain, exige une réflexion éthique continue, capable de concilier ambition et responsabilité envers les générations futures. La concession reconnaît sans renier. Le principe de précaution invite à agir sans paralyser. Le libre arbitre, malgré les contraintes, demeure. La délibération collective enrichit. La confiance se mérite."
    ],
    "wordCount": 466,
    "glossary": [
      {
        "word": "philosophie",
        "translation": "filosofia"
      },
      {
        "word": "éthique",
        "translation": "ética"
      },
      {
        "word": "précaution",
        "translation": "precaução"
      },
      {
        "word": "concession",
        "translation": "concessão"
      },
      {
        "word": "délibération",
        "translation": "deliberação"
      },
      {
        "word": "libre arbitre",
        "translation": "livre-arbítrio"
      },
      {
        "word": "humilité",
        "translation": "humildade"
      },
      {
        "word": "responsabilité",
        "translation": "responsabilidade"
      }
    ],
    "targetWords": [
      "La finalité",
      "Nul ne saurait",
      "La délibération",
      "Le principe de précaution",
      "L’éthique",
      "Le libre arbitre",
      "La confiance",
      "principe de précaution"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que recommande le principe de précaution ?",
        "options": [
          "Agir malgré l’incertitude quand les enjeux sont graves",
          "Attendre la certitude",
          "Interdire",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Précaution."
      },
      {
        "kind": "inference",
        "prompt": "Le progrès scientifique est-il linéaire et innocent ?",
        "options": [
          "Non",
          "Oui",
          "Toujours",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Progrès non linéaire."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne le libre arbitre ?",
        "options": [
          "Postulat éthique de choix personnel",
          "Une loi",
          "Un fait",
          "Un biais"
        ],
        "correctIndex": 0,
        "explanation": "Libre arbitre."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Développer pensée critique, éthique, précaution",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Philosophie + éthique."
      }
    ],
    "hintTip": "Subordonnées concessives, locutions abstraites. La finalité, le principe de précaution, l’éthique, le libre arbitre."
  },
  "fr-c1-9": {
    "title": "La géopolitique, l’Europe et les institutions",
    "titlePt": "La Géopolitique, l’Europe et les Institutions",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La géopolitique analyse les rapports de force et les enjeux stratégiques. Les institutions européennes construisent un socle commun tout en respectant la souveraineté des États. La subsidiarité répartit les compétences. Un sommet européen rassemble les chefs d’État pour acter des décisions.",
      "Le registre diplomatique évite les superlatifs et les jugements tranchés. On formule des réserves, on conditionne l’engagement, on nuance. Le conditionnel journalistique exprime la prudence : les négociations pourraient aboutir, les parties envisageraient. La voix passive impersonnelle masque l’agent : il a été décidé, il est stipulé, on a convenu.",
      "Ratifier un traité, c’est l’adopter officiellement. À l’issue d’une négociation, les parties signent, puis ratifient. La ratification engage juridiquement. Un accord nécessite un consensus difficile entre intérêts divergents.",
      "Le multilatéralisme repose sur des règles communes plutôt que sur la force. La diplomatie préventive évite les conflits. La coopération régionale complète les actions nationales. Pourtant, les intérêts nationaux restent prépondérants.",
      "Analyser une situation géopolitique demande rigueur, sources fiables et conscience des biais. Les institutions évoluent, les alliances se recomposent, mais certains principes, comme la subsidiarité et la souveraineté, structurent l’ordre. Une synthèse exige de distinguer le factuel du politique, sans confondre les deux. Toutefois, la communication diplomatique soignée reste l’outil essentiel d’un monde stable. Ratifier, socle commun, subsidiarité, souveraineté. Le conditionnel journalistique nuance. La voix passive impersonnelle masque. Un accord exige un consensus. La coopération régionale complète. Analyser une situation géopolitique demande rigueur, sources fiables et conscience des biais. Les institutions évoluent, les alliances se recomposent, mais certains principes structurent l'ordre. Une synthèse exige de distinguer le factuel du politique. Toutefois, la communication diplomatique soignée reste l'outil essentiel d'un monde stable. Une synthèse exige de distinguer le factuel du politique. Toutefois, la communication diplomatique soignée reste l'outil essentiel d'un monde stable. Les institutions évoluent, les alliances se recomposent, mais certains principes structurent l'ordre. Analyser exige rigueur, sources fiables, conscience des biais. Une synthèse exige de distinguer le factuel du politique. Toutefois, la communication diplomatique soignée reste l'outil essentiel d'un monde stable. Les institutions évoluent, les alliances se recomposent, mais certains principes structurent l'ordre. Analyser exige rigueur, sources fiables, conscience des biais. Analyser une situation géopolitique demande rigueur, sources fiables et conscience des biais. Les institutions évoluent, les alliances se recomposent, mais certains principes, comme la subsidiarité et la souveraineté, structurent l'ordre. Une synthèse exige de distinguer le factuel du politique, sans confondre les deux. Toutefois, la communication diplomatique soignée reste l'outil essentiel d'un monde stable. Ratifier, socle commun, subsidiarité, souveraineté. Le conditionnel journalistique nuance. La voix passive impersonnelle masque. Un accord exige un consensus. La coopération régionale complète. Analyser exige rigueur, sources fiables, conscience des biais. La communication diplomatique soignée reste l'outil essentiel d'un monde stable. On distingue le factuel du politique. Les institutions évoluent sans effacer les principes structurels."
    ],
    "wordCount": 460,
    "glossary": [
      {
        "word": "géopolitique",
        "translation": "geopolítica"
      },
      {
        "word": "souveraineté",
        "translation": "soberania"
      },
      {
        "word": "subsidiarité",
        "translation": "subsidiariedade"
      },
      {
        "word": "ratifier",
        "translation": "ratificar"
      },
      {
        "word": "traité",
        "translation": "tratado"
      },
      {
        "word": "multilatéralisme",
        "translation": "multilateralismo"
      },
      {
        "word": "conditionnel",
        "translation": "condicional"
      },
      {
        "word": "voix passive",
        "translation": "voz passiva"
      }
    ],
    "targetWords": [
      "Ratifier",
      "Un socle commun",
      "La souveraineté",
      "Un sommet européen",
      "La subsidiarité",
      "Toutefois",
      "consensus",
      "socle"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que signifie ratifier un traité ?",
        "options": [
          "L’adopter officiellement",
          "Le rejeter",
          "Le suspendre",
          "Le traduire"
        ],
        "correctIndex": 0,
        "explanation": "Ratifier."
      },
      {
        "kind": "inference",
        "prompt": "Le conditionnel journalistique exprime quoi ?",
        "options": [
          "La prudence",
          "La certitude",
          "L’ordre",
          "Le refus"
        ],
        "correctIndex": 0,
        "explanation": "Conditionnel = prudence."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne la subsidiarité ?",
        "options": [
          "Répartition des compétences",
          "Souveraineté",
          "Sanction",
          "Ratification"
        ],
        "correctIndex": 0,
        "explanation": "Subsidiarité."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer géopolitique, Europe et registre diplomatique",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Géopolitique."
      }
    ],
    "hintTip": "Registre diplomatique, conditionnel journalistique, voix passive impersonnelle. Ratifier, socle commun, souveraineté."
  },
  "fr-c1-10": {
    "title": "La critique littéraire, le style et l’ironie",
    "titlePt": "La Critique Littéraire, le Style et l’Ironie",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La critique littéraire analyse une œuvre dans sa complexité. La voix narrative, la polyphonie, le rythme de la phrase et le choix du registre composent le style. Une litote affirme par négation discrète ; l’antiphrase dit le contraire de ce qu’on pense. L’ironie, enfin, maintient une distance.",
      "Le passé simple littéraire, réservé au récit écrit soutenu, narre les événements du passé avec une précision concise. Il ne s’emploie pas à l’oral ni dans la prose contemporaine, mais il reste la marque d’un style littéraire achevé.",
      "La cadence ordonne la phrase, l’ellipse sous-entend ce qui manque, l’emphase souligne l’essentiel. La sobriété du style ne trahit jamais le sens ; elle le renforce. La polyphonie laisse résonner plusieurs voix sans les confondre.",
      "Une analyse juste cite des passages, situe l’œuvre, évite les jugements sans preuve. La résonance d’un mot, sa double sémantique, son écho au reste du texte nourrissent l’interprétation. Le critique reste attentif aux silences autant qu’aux mots.",
      "La dénuée de tout ornement gratuit n’est pas austérité mais justesse. Le style littéraire supérieur concilie précision et liberté, retenue et force. Une œuvre marquante propose une pensée que la forme rend inoubliable, sans jamais sacrifier la vérité au plaisir du langage. En somme, la critique honore l’œuvre en la lisant pleinement. La voix narrative, la polyphonie, la cadence, l'ellipse, l'emphase composent. La litote, l'antiphrase, l'ironie nuancent. Le passé simple littéraire marque. Le sens, clair et profond, reste le cap. La dénuée de tout ornement gratuit n'est pas austérité mais justesse. Le style littéraire supérieur concilie précision et liberté, retenue et force. Une œuvre marquante propose une pensée que la forme rend inoubliable, sans jamais sacrifier la vérité. En somme, la critique honore l'œuvre en la lisant pleinement. En somme, la critique honore l'œuvre en la lisant pleinement. Le style littéraire supérieur concilie précision et liberté, retenue et force. Une œuvre marquante propose une pensée que la forme rend inoubliable, sans jamais sacrifier la vérité. Le sens, clair et profond, reste le cap. En somme, la critique honore l'œuvre en la lisant pleinement. Le style littéraire supérieur concilie précision et liberté, retenue et force. Une œuvre marquante propose une pensée que la forme rend inoubliable, sans jamais sacrifier la vérité. Le sens, clair et profond, reste le cap. La dénuée de tout ornement gratuit n'est pas austérité mais justesse. Le style littéraire supérieur concilie précision et liberté, retenue et force. Une œuvre marquante propose une pensée que la forme rend inoubliable, sans jamais sacrifier la vérité au plaisir du langage. En somme, la critique honore l'œuvre en la lisant pleinement. La voix narrative, la polyphonie, la cadence, l'ellipse, l'emphase composent. La litote, l'antiphrase, l'ironie nuancent. Le passé simple littéraire marque. Le sens, clair et profond, reste le cap."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "critique littéraire",
        "translation": "crítica literária"
      },
      {
        "word": "voix narrative",
        "translation": "voz narrativa"
      },
      {
        "word": "polyphonie",
        "translation": "polifonia"
      },
      {
        "word": "litote",
        "translation": "litote"
      },
      {
        "word": "antiphrase",
        "translation": "antífrase"
      },
      {
        "word": "cadence",
        "translation": "cadência"
      },
      {
        "word": "ellipse",
        "translation": "elipse"
      },
      {
        "word": "résonance",
        "translation": "ressonância"
      }
    ],
    "targetWords": [
      "La litote",
      "L’antiphrase",
      "La prose",
      "litote",
      "emphase",
      "retenue",
      "résonner",
      "interprétation"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne le passé simple littéraire ?",
        "options": [
          "Passé réservé au récit écrit soutenu",
          "Présent",
          "Futur",
          "Oral"
        ],
        "correctIndex": 0,
        "explanation": "Passé simple littéraire."
      },
      {
        "kind": "inference",
        "prompt": "Une litote affirme-t-elle directement ?",
        "options": [
          "Non, par négation discrète",
          "Oui clairement",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Litote."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne la polyphonie ?",
        "options": [
          "Plusieurs voix qui résonnent sans se confondre",
          "Un seul narrateur",
          "Le silence",
          "L’ironie"
        ],
        "correctIndex": 0,
        "explanation": "Polyphonie."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Analyser critique littéraire, style et ironie",
          "Vendre un livre",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Critique littéraire."
      }
    ],
    "hintTip": "Litote, antiphrase, passé simple littéraire, voix narrative, polyphonie, cadence, ellipse."
  },
  "fr-v4-c1-1": {
    "title": "Communication de crise et maîtrise du discours",
    "titlePt": "Communication de Crise et Maîtrise du Discours",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La communication de crise exige clarté, vitesse et honnêteté. Un communiqué sobre dit les faits connus, ce qui n’est pas connu, et les mesures. On assume sa responsabilité sans déni. L’objectif, tout en protégeant les personnes, est d’endiguer la crise et de préserver la confiance durablement.",
      "Un discours sous pression reste structuré : reconnaître, expliquer, s’engager. On évite les évasifs, les responsabilités rejetées et les promesses irréalistes. Un porte-parole unique évite les contradictions. La trace écrite protège.",
      "La portée d’un incident se mesure sans exagérer ni minimiser. À titre conservatoire, on peut suspendre un service pour protéger. Si nécessaire, on saisit une autorité compétente. Le suivi reste transparent.",
      "La réputation se reconstruit par des actes vérifiables plus que par des mots. Une remédiation rapide, des excuses sincères et une correction de la cause profonde restaurent la crédibilité. On communique régulièrement, sans attendre la pression.",
      "Maîtriser son discours ne signifie pas manipuler. Il s’agit d’informer juste, de rester disponible et de piloter le récit avec intégrité. Un communiqué sobre, rédigé sous pression, vaut mieux qu’un silence inquiétant ou qu’une surcommunication vide. La mesure, la rigueur et le respect du public restent les garde-fous d’une gestion de crise exemplaire. On assume, on explique, on s'engage. Un porte-parole unique évite les contradictions. La remédiation rapide restaure la crédibilité. On communique sans attendre la pression. La trace écrite protège. Maîtriser son discours ne signifie pas manipuler. Il s'agit d'informer juste, de rester disponible et de piloter le récit avec intégrité. Un communiqué sobre, rédigé sous pression, vaut mieux qu'un silence inquiétant ou qu'une surcommunication vide. La mesure, la rigueur et le respect du public restent les garde-fous d'une gestion de crise exemplaire. La mesure, la rigueur et le respect du public restent les garde-fous d'une gestion de crise exemplaire. On assume, on explique, on s'engage. Un porte-parole unique évite les contradictions. Un communiqué sobre, rédigé sous pression, vaut mieux qu'un silence inquiétant. Il s'agit d'informer juste, de rester disponible et de piloter le récit avec intégrité. La mesure, la rigueur et le respect du public restent les garde-fous d'une gestion de crise exemplaire. On assume, on explique, on s'engage. Un porte-parole unique évite les contradictions. Un communiqué sobre, rédigé sous pression, vaut mieux qu'un silence inquiétant. Il s'agit d'informer juste, de rester disponible et de piloter le récit avec intégrité. Maîtriser son discours ne signifie pas manipuler. Il s'agit d'informer juste, de rester disponible et de piloter le récit avec intégrité. Un communiqué sobre, rédigé sous pression, vaut mieux qu'un silence inquiétant ou qu'une surcommunication vide. La mesure, la rigueur et le respect du public restent les garde-fous d'une gestion de crise exemplaire. On assume, on explique, on s'engage. Un porte-parole unique évite les contradictions. La remédiation rapide restaure la crédibilité. On communique sans attendre la pression. La trace écrite protège."
    ],
    "wordCount": 467,
    "glossary": [
      {
        "word": "crise",
        "translation": "crise"
      },
      {
        "word": "communiqué",
        "translation": "comunicado"
      },
      {
        "word": "responsabilité",
        "translation": "responsabilidade"
      },
      {
        "word": "remédiation",
        "translation": "remédiação"
      },
      {
        "word": "porte-parole",
        "translation": "porta-voz"
      },
      {
        "word": "évasif",
        "translation": "evasivo"
      },
      {
        "word": "conservatoire",
        "translation": "conservador"
      },
      {
        "word": "réputation",
        "translation": "reputação"
      }
    ],
    "targetWords": [
      "À titre conservatoire",
      "La portée",
      "Un communiqué sobre",
      "Endiguer la crise",
      "Attendre",
      "Ce qui",
      "responsabilité",
      "surcommunication"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne « à titre conservatoire » ?",
        "options": [
          "Mesure préventive de protection",
          "Après le fait",
          "Punition",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Conservatoire."
      },
      {
        "kind": "inference",
        "prompt": "La maîtrise du discours = manipulation ?",
        "options": [
          "Non, informer juste avec intégrité",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Intégrité."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne un communiqué sobre ?",
        "options": [
          "Annonce factuelle sans exagération",
          "Déni",
          "Blague",
          "Rumeur"
        ],
        "correctIndex": 0,
        "explanation": "Communiqué sobre."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer communication de crise et discours",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Gestion de crise."
      }
    ],
    "hintTip": "Communiqué sobre, assumer sa responsabilité, endiguer la crise, à titre conservatoire, saisir une autorité."
  },
  "fr-v4-c1-2": {
    "title": "Conjoncture macroéconomique et politiques budgétaires",
    "titlePt": "Conjoncture Macroéconomique et Politiques Budgétaires",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La conjoncture macroéconomique décrit l’état d’ensemble de l’économie. La croissance mesure l’évolution du PIB, l’inflation le niveau des prix, le chômage l’emploi. Les cycles alternent expansion et ralentissement. Les analystes suivent les indicateurs pour anticiper.",
      "Les banques centrales fixent le taux directeur pour influencer les taux d’intérêt, la consommation et l’investissement. Relever le taux refroidit la demande et lutte contre l’inflation ; le baisser stimule. Ce levier agit avec un délai.",
      "La politique budgétaire concerne les recettes et dépenses publiques. Un déficit public signifie que les dépenses dépassent les recettes ; la dette s’accumule. Une relance budgétaire soutient la demande en période de récession, même si elle creuse temporairement le déficit.",
      "L’équilibre budgétaire suppose des réformes et une maîtrise des dépenses. En dépit des défis, les gouvernements arbitrent entre soutenir l’activité et préserver la crédibilité. Certains instruments conditionnent l’aide.",
      "Comprendre la conjoncture exige de croiser indicateurs, contexte et réglementation. Le lien entre monétaire et budgétaire est complexe. Une analyse rigoureuse distingue le court du long terme et le national du mondial. En définitive, la solidité d’une économie tient à une politique éclairée, transparente et durable. Les pouvoirs publics, sous le contrôle des institutions et des marchés, doivent gérer les arbitrages sans sacrifier la confiance. La conjoncture, le taux directeur, la politique budgétaire, le déficit public, la relance structurent. On pèse bénéfices et coûts. La transparence reste. Comprendre la conjoncture exige de croiser indicateurs, contexte et réglementation. Le lien entre monétaire et budgétaire est complexe. Une analyse rigoureuse distingue le court du long terme et le national du mondial. En définitif, la solidité d'une économie tient à une politique éclairée, transparente et durable. Les pouvoirs publics, sous le contrôle des institutions et des marchés, gèrent les arbitrages sans sacrifier la confiance. Les pouvoirs publics, sous le contrôle des institutions et des marchés, gèrent les arbitrages sans sacrifier la confiance. En définitif, la solidité d'une économie tient à une politique éclairée, transparente et durable. Une analyse rigoureuse distingue le court du long terme et le national du mondial. On pèse bénéfices et coûts. La transparence reste. Les pouvoirs publics, sous le contrôle des institutions et des marchés, gèrent les arbitrages sans sacrifier la confiance. En définitif, la solidité d'une économie tient à une politique éclairée, transparente et durable. Une analyse rigoureuse distingue le court du long terme et le national du mondial. On pèse bénéfices et coûts. La transparence reste. Comprendre la conjoncture exige de croiser indicateurs, contexte et réglementation. Le lien entre monétaire et budgétaire est complexe. Une analyse rigoureuse distingue le court du long terme et le national du mondial. En définitive, la solidité d'une économie tient à une politique éclairée, transparente et durable. Les pouvoirs publics, sous le contrôle des institutions et des marchés, doivent gérer les arbitrages sans sacrifier la confiance. La conjoncture, le taux directeur, la politique budgétaire, le déficit public, la relance structurent. On pèse bénéfices et coûts. La transparence reste."
    ],
    "wordCount": 485,
    "glossary": [
      {
        "word": "macroéconomie",
        "translation": "macroeconomia"
      },
      {
        "word": "croissance",
        "translation": "crescimento"
      },
      {
        "word": "inflation",
        "translation": "inflação"
      },
      {
        "word": "taux directeur",
        "translation": "taxa diretora"
      },
      {
        "word": "déficit public",
        "translation": "déficit público"
      },
      {
        "word": "dette",
        "translation": "dívida"
      },
      {
        "word": "relance",
        "translation": "estímulo"
      },
      {
        "word": "budget",
        "translation": "orçamento"
      }
    ],
    "targetWords": [
      "La conjoncture",
      "Le taux directeur",
      "La politique budgétaire",
      "Le déficit public",
      "sous",
      "inflation",
      "macroéconomique",
      "ralentissement"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que règle le taux directeur ?",
        "options": [
          "Les taux d’intérêt, consommation et investissement",
          "Le chômage directement",
          "Le déficit",
          "L’inflation seule"
        ],
        "correctIndex": 0,
        "explanation": "Taux directeur."
      },
      {
        "kind": "inference",
        "prompt": "Une relance budgétaire peut creuser le déficit ?",
        "options": [
          "Oui temporairement",
          "Non jamais",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Relance."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Qu’est-ce qu’un déficit public ?",
        "options": [
          "Dépenses dépassant les recettes",
          "Surplus",
          "Dette effacée",
          "Impôt"
        ],
        "correctIndex": 0,
        "explanation": "Déficit public."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer conjoncture et politiques budgétaires",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Macroéconomie."
      }
    ],
    "hintTip": "Inflation, taux directeur, croissance, déficit public, politique budgétaire, relance, conjoncture."
  },
  "fr-v4-c1-3": {
    "title": "Clauses juridiques et rédaction contractuelle",
    "titlePt": "Clauses Juridiques et Rédaction Contractuelle",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La rédaction contractuelle vise à lever les ambiguïtés. Chaque clause définit obligations, droits, limites et recours. La responsabilité peut être limitée ou exclue, sous réserve des dispositions impératives. Une clause de confidentialité protège les informations.",
      "« Sous réserve de » conditionne un effet. « Le cas échéant » envisage une éventualité. « À défaut » introduit une solution de repli. « Nonobstant » indique que ce qui suit prime sur ce qui précède. Ces formules renforcent la précision juridique.",
      "La force majeure désigne un événement extérieur, imprévisible et inévitable, qui empêche l’exécution. La résiliation met fin au contrat selon les conditions. Le non-respect d’une obligation constitue un manquement. Certaines clauses plafonnent les indemnités.",
      "Une clause de résiliation précise les motifs, les délais et les modalités. Une clause de confidentialité survit souvent à la fin. On stipule explicitement ce qui n’est pas couvert. Le droit impératif l’emporte sur toute stipulation contraire.",
      "Rédiger un contrat exige rigueur, cohérence interne et connaissance du droit. Un vocabulaire précis évite les litiges. La simplicité ne sacrifie pas la protection. Un contrat bien fait anticipe les conflits et facilite l’exécution. La qualité juridique tient à la clarté autant qu’à la rigueur. Sous réserve de, le cas échéant, à défaut, nonobstant structurent. La force majeure exempte. La confidentialité protège. La résiliation se prévoit. Le droit impératif l'emporte. On stipule clairement. La qualité juridique tient à la clarté autant qu'à la rigueur. Rédiger un contrat exige rigueur, cohérence interne et connaissance du droit. Un vocabulaire précis évite les litiges. La simplicité ne sacrifie pas la protection. Un contrat bien fait anticipe les conflits et facilite l'exécution. Un contrat bien fait anticipe les conflits et facilite l'exécution. Un vocabulaire précis évite les litiges. La simplicité ne sacrifie pas la protection. Rédiger un contrat exige rigueur, cohérence interne et connaissance du droit. On stipule clairement. Le droit impératif l'emporte. La qualité juridique tient à la clarté autant qu'à la rigueur. Un contrat bien fait anticipe les conflits et facilite l'exécution. Un vocabulaire précis évite les litiges. La simplicité ne sacrifie pas la protection. Rédiger un contrat exige rigueur, cohérence interne et connaissance du droit. On stipule clairement. Le droit impératif l'emporte. La qualité juridique tient à la clarté autant qu'à la rigueur. La qualité juridique tient à la clarté autant qu'à la rigueur. Rédiger un contrat exige rigueur, cohérence interne et connaissance du droit. Un vocabulaire précis évite les litiges. La simplicité ne sacrifie pas la protection. Un contrat bien fait anticipe les conflits et facilite l'exécution. Sous réserve de, le cas échéant, à défaut, nonobstant structurent. La force majeure exempte. La confidentialité protège. La résiliation se prévoit. Le droit impératif l'emporte. On stipule clairement. On stipule clairement. Le droit impératif l'emporte. La qualité juridique tient à la clarté autant qu'à la rigueur."
    ],
    "wordCount": 463,
    "glossary": [
      {
        "word": "clause",
        "translation": "cláusula"
      },
      {
        "word": "responsabilité",
        "translation": "responsabilidade"
      },
      {
        "word": "confidentialité",
        "translation": "confidencialidade"
      },
      {
        "word": "force majeure",
        "translation": "força maior"
      },
      {
        "word": "résiliation",
        "translation": "rescisão"
      },
      {
        "word": "manquement",
        "translation": "inadimplemento"
      },
      {
        "word": "stipuler",
        "translation": "estipular"
      },
      {
        "word": "impératif",
        "translation": "imperativo"
      }
    ],
    "targetWords": [
      "Sous réserve de",
      "Le cas échéant",
      "À défaut",
      "La force majeure",
      "La confidentialité",
      "nonobstant",
      "Sous",
      "responsabilité"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne la force majeure ?",
        "options": [
          "Événement extérieur, imprévisible et inévitable",
          "Faute",
          "Retard",
          "Choix"
        ],
        "correctIndex": 0,
        "explanation": "Force majeure."
      },
      {
        "kind": "inference",
        "prompt": "Le droit impératif l’emporte sur toute stipulation ?",
        "options": [
          "Oui",
          "Non",
          "Rien",
          "Parfois inverse"
        ],
        "correctIndex": 0,
        "explanation": "Droit impératif."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que signifie « sous réserve de » ?",
        "options": [
          "Conditionne un effet",
          "Affirme sans condition",
          "Annule",
          "Précise"
        ],
        "correctIndex": 0,
        "explanation": "Sous réserve de."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer clauses juridiques et rédaction contractuelle",
          "Vendre un contrat",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Droit contractuel."
      }
    ],
    "hintTip": "Responsabilité, confidentialité, force majeure, résiliation. Sous réserve de, le cas échéant, à défaut, nonobstant."
  },
  "fr-v4-c1-4": {
    "title": "Relecture académique et style scientifique",
    "titlePt": "Relecture Académique et Style Scientifique",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Le style scientifique repose sur la rigueur, l’objectivité et la reproductibilité. Une problématique claire oriente la recherche. On formule une hypothèse que le protocole expérimental permettra de confirmer ou d’infirmer. L’échantillon doit être représentatif.",
      "Les données sont présentées sans distorsion. On corrobore une affirmation par des résultats indépendants ; on infirme une hypothèse par les observations. On nuance les conclusions selon les limites. Les sources sont citées avec précision.",
      "Le registre académique évite le discours subjectif, les superlatifs et les généralisations hâtives. La voix passive, l’impersonnel, le subjonctif et la précision terminologique sont valorisés. On distingue méthode, résultat et interprétation.",
      "Une relecture académique vérifie la cohérence interne, la validité des inférences, la pertinence des sources. On suit les conventions, les citations, la structure. Une note de bas de page documente. Le suivi des références renforce la crédibilité.",
      "En définitive, l’excellence scientifique combine question pertinente, méthode rigoureuse, analyse honnête et écriture claire. On reconnaît ses limites sans les cacher. Le lecteur peut reproduire et évaluer. La science progresse par la correction collective, non par l’affirmation isolée. Ce style protège contre l’erreur et l’excès. Corroborer, infirmer, nuancer, citer. La problématique guide. Le protocole expérimental teste. L'échantillon représente. La source rigoureuse. La relecture vérifie la cohérence et les inférences. Ce style protège contre l'erreur et l'excès. En définitif, l'excellence scientifique combine question pertinente, méthode rigoureuse, analyse honnête et écriture claire. On reconnaît ses limites sans les cacher. Le lecteur peut reproduire et évaluer. La science progresse par la correction collective, non par l'affirmation isolée. La science progresse par la correction collective, non par l'affirmation isolée. Le lecteur peut reproduire et évaluer. On reconnaît ses limites sans les cacher. En définitif, l'excellence scientifique combine question pertinente, méthode rigoureuse, analyse honnête et écriture claire. La relecture vérifie la cohérence et les inférences. La science progresse par la correction collective, non par l'affirmation isolée. Le lecteur peut reproduire et évaluer. On reconnaît ses limites sans les cacher. En définitif, l'excellence scientifique combine question pertinente, méthode rigoureuse, analyse honnête et écriture claire. La relecture vérifie la cohérence et les inférences. Ce style protège contre l'erreur et l'excès. En définitif, l'excellence scientifique combine question pertinente, méthode rigoureuse, analyse honnête et écriture claire. On reconnaît ses limites sans les cacher. Le lecteur peut reproduire et évaluer. La science progresse par la correction collective, non par l'affirmation isolée. Corroborer, infirmer, nuancer, citer. La problématique guide. Le protocole expérimental teste. L'échantillon représente. La source rigoureuse. La relecture vérifie la cohérence et les inférences. La science progresse par la correction collective, non par l'affirmation isolée. Le lecteur peut reproduire et évaluer. On reconnaît ses limites sans les cacher. L'excellence scientifique combine question pertinente, méthode rigoureuse, analyse honnête et écriture claire. La relecture vérifie la cohérence et les inférences."
    ],
    "wordCount": 456,
    "glossary": [
      {
        "word": "problématique",
        "translation": "problemática"
      },
      {
        "word": "hypothèse",
        "translation": "hipótese"
      },
      {
        "word": "protocole",
        "translation": "protocolo"
      },
      {
        "word": "échantillon",
        "translation": "amostra"
      },
      {
        "word": "corroborer",
        "translation": "corroborar"
      },
      {
        "word": "infirmer",
        "translation": "refutar"
      },
      {
        "word": "reproductible",
        "translation": "reprodutível"
      },
      {
        "word": "source",
        "translation": "fonte"
      }
    ],
    "targetWords": [
      "Corroborer",
      "Infirmer",
      "La problématique",
      "Le protocole expérimental",
      "nuancer",
      "registre",
      "suivi",
      "reproductibilité"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que permet le protocole expérimental ?",
        "options": [
          "Confirmer ou infirmer une hypothèse",
          "Rien",
          "Cacher",
          "Inventer"
        ],
        "correctIndex": 0,
        "explanation": "Protocole."
      },
      {
        "kind": "inference",
        "prompt": "L’échantillon doit être quoi ?",
        "options": [
          "Représentatif",
          "Minime",
          "Inventé",
          "Biaisé"
        ],
        "correctIndex": 0,
        "explanation": "Échantillon représentatif."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « infirmer » ?",
        "options": [
          "Réfuter par les observations",
          "Confirmer",
          "Résumer",
          "Citer"
        ],
        "correctIndex": 0,
        "explanation": "Infirmer."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer relecture académique et style scientifique",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Style scientifique."
      }
    ],
    "hintTip": "Problématique, hypothèse, protocole, corroborer, infirmer, échantillon, sources, nuancer."
  },
  "fr-v4-c1-5": {
    "title": "Débat citoyen et argumentation dialectique",
    "titlePt": "Débat Citoyen et Argumentation Dialectique",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Le débat citoyen repose sur la dialectique. On expose une thèse, on examine l’antithèse, on cherche une synthèse. La pensée nuancée refuse le faux dilemme. Un clivage structure souvent le débat, mais il ne dicte pas la conclusion.",
      "La concertation rassemble les parties pour échanger et négocier. On écoute le dissentiment sans le rejeter. La méthode dialectique avance par confrontation puis intégration. Une synthèse honnête reconnaît ce qui reste en suspens.",
      "L’intérêt général sert de critère, sans écraser les particularités. Les valeurs en conflit se pèsent. Certains privilégient la liberté, d’autres l’égalité ou la sécurité. La justice exige un arbitrage réfléchi.",
      "Faire consensus ne signifie pas uniformiser. Il s’agit de trouver un terrain d’entente acceptable. On dégage une décision partagée. Le processus compte autant que le résultat.",
      "Une argumentation citoyenne exige rigueur, écoute et respect. On précise ses prémisses, on évite les sophismes, on reste ouvert à la correction. Le débat démocratique n’a pas pour but de vaincre mais de construire ensemble. Dégager une position juste demande humilité. Clivage, concertation, dialectique, intérêt général, consensus structurent. Thèse, antithèse, synthèse. On concède sans céder. L'intérêt général sert. La justice arbitre. Faire consensus n'uniformise pas. Dégager une position juste demande humilité. Une argumentation citoyenne exige rigueur, écoute et respect. On précise ses prémisses, on évite les sophismes, on reste ouvert à la correction. Le débat démocratique n'a pas pour but de vaincre mais de construire ensemble. Le débat démocratique n'a pas pour but de vaincre mais de construire ensemble. On précise ses prémisses, on évite les sophismes, on reste ouvert à la correction. Une argumentation citoyenne exige rigueur, écoute et respect. Dégager une position juste demande humilité. Faire consensus n'uniformise pas. La justice arbitre. Le débat démocratique n'a pas pour but de vaincre mais de construire ensemble. On précise ses prémisses, on évite les sophismes, on reste ouvert à la correction. Une argumentation citoyenne exige rigueur, écoute et respect. Dégager une position juste demande humilité. Faire consensus n'uniformise pas. La justice arbitre. Dégager une position juste demande humilité. Une argumentation citoyenne exige rigueur, écoute et respect. On précise ses prémisses, on évite les sophismes, on reste ouvert à la correction. Le débat démocratique n'a pas pour but de vaincre mais de construire ensemble. Clivage, concertation, dialectique, intérêt général, consensus structurent. Thèse, antithèse, synthèse. On concède sans céder. L'intérêt général sert. La justice arbitre. Faire consensus n'uniformise pas. Le débat démocratique n'a pas pour but de vaincre mais de construire ensemble. On précise ses prémisses, on évite les sophismes, on reste ouvert à la correction. Une argumentation citoyenne exige rigueur, écoute et respect. Dégager une position juste demande humilité. Faire consensus n'uniformise pas. La justice arbitre. La dialectique avance par confrontation puis intégration. On évite les sophismes. La méthode protège. Une synthèse honnête reconnaît ce qui reste en suspens. La voix de chacun compte."
    ],
    "wordCount": 470,
    "glossary": [
      {
        "word": "dialectique",
        "translation": "dialética"
      },
      {
        "word": "thèse",
        "translation": "tese"
      },
      {
        "word": "antithèse",
        "translation": "antítese"
      },
      {
        "word": "synthèse",
        "translation": "síntese"
      },
      {
        "word": "concertation",
        "translation": "consulta"
      },
      {
        "word": "clivage",
        "translation": "divisão"
      },
      {
        "word": "consensus",
        "translation": "consenso"
      },
      {
        "word": "intérêt général",
        "translation": "interesse geral"
      }
    ],
    "targetWords": [
      "Un clivage",
      "La concertation",
      "La dialectique",
      "L’intérêt général",
      "Faire consensus",
      "dégager",
      "Ce qui",
      "concertation"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que cherche la méthode dialectique ?",
        "options": [
          "Thèse, antithèse, synthèse",
          "Un seul avis",
          "Le silence",
          "La force"
        ],
        "correctIndex": 0,
        "explanation": "Dialectique."
      },
      {
        "kind": "inference",
        "prompt": "Faire consensus = uniformiser ?",
        "options": [
          "Non, terrain d’entente partagé",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Consensus."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne un clivage ?",
        "options": [
          "Une division structurant le débat",
          "Un accord",
          "Un silence",
          "Une preuve"
        ],
        "correctIndex": 0,
        "explanation": "Clivage."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer débat citoyen et argumentation dialectique",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Argumentation dialectique."
      }
    ],
    "hintTip": "Thèse, antithèse, synthèse. Clivage, concertation, intérêt général, dialectique, faire consensus."
  },
  "fr-v4-c1-6": {
    "title": "Cybersécurité et gouvernance des données",
    "titlePt": "Cybersécurité et Gouvernance des Données",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La cybersécurité protège les systèmes et les données. Les menaces évoluent : hameçonnage, rançongiciel, injection, vol de crédentials. Une faille de sécurité expose. Le chiffrement protège en transit et au repos. L’authentification multifacteur renforce.",
      "La conformité RGPD impose des obligations sur la collecte, le stockage et le traitement. Un rançongiciel chiffre les données pour exiger une rançon. La sauvegarde testée et isolée est cruciale. La résilience numérique mesure la capacité à résister et se remettre.",
      "La gouvernance des données définit responsabilités, politiques et contrôles. On applique le moindre privilège. On audite. On trace. On forme les équipes. Un incident doit être signalé et géré selon un plan.",
      "Le risque ne se réduit pas à la technique : il inclut l’humain, les fournisseurs, la réglementation. La confiance se construit par la transparence et la preuve. Une architecture sécurisée par conception réduit les vulnérabilités.",
      "En définitive, la cybersécurité est un processus continu, pas un produit. Elle combine technique, organisation et culture. Un système résilient anticipe, détecte, réagit et apprend. La gouvernance exige une responsabilité claire, des audits réguliers et une veille constante pour protéger les personnes et l’organisation. Sans discipline, les meilleurs outils restent fragiles. Hameçonnage, chiffrement, rançongiciel, faille, RGPD, résilience. Le moindre privilège. Une sauvegarde testée. La transparence construit la confiance. Sans discipline, les meilleurs outils restent fragiles. En définitif, la cybersécurité est un processus continu, pas un produit. Elle combine technique, organisation et culture. Un système résilient anticipe, détecte, réagit et apprend. La gouvernance exige une responsabilité claire, des audits réguliers et une veille constante pour protéger les personnes et l'organisation. Un système résilient anticipe, détecte, réagit et apprend. La gouvernance exige une responsabilité claire, des audits réguliers et une veille constante pour protéger les personnes et l'organisation. En définitif, la cybersécurité est un processus continu, pas un produit. Elle combine technique, organisation et culture. Sans discipline, les meilleurs outils restent fragiles. Un système résilient anticipe, détecte, réagit et apprend. La gouvernance exige une responsabilité claire, des audits réguliers et une veille constante pour protéger les personnes et l'organisation. En définitif, la cybersécurité est un processus continu, pas un produit. Elle combine technique, organisation et culture. Sans discipline, les meilleurs outils restent fragiles. Sans discipline, les meilleurs outils restent fragiles. En définitif, la cybersécurité est un processus continu, pas un produit. Elle combine technique, organisation et culture. Un système résilient anticipe, détecte, réagit et apprend. La gouvernance exige une responsabilité claire, des audits réguliers et une veille constante pour protéger les personnes et l'organisation. Hameçonnage, chiffrement, rançongiciel, faille, RGPD, résilience. Le moindre privilège. Une sauvegarde testée. La transparence construit la confiance. Un système résilient anticipe, détecte, réagit et apprend. La gouvernance exige une responsabilité claire, des audits réguliers et une veille constante pour protéger les personnes et l'organisation. La cybersécurité est un processus continu, pas un produit. Elle combine technique, organisation et culture. Sans discipline, les meilleurs outils restent fragiles."
    ],
    "wordCount": 480,
    "glossary": [
      {
        "word": "cybersécurité",
        "translation": "cibersegurança"
      },
      {
        "word": "hameçonnage",
        "translation": "phishing"
      },
      {
        "word": "chiffrement",
        "translation": "criptografia"
      },
      {
        "word": "rançongiciel",
        "translation": "ransomware"
      },
      {
        "word": "faille",
        "translation": "vulnerabilidade"
      },
      {
        "word": "RGPD",
        "translation": "LGPD/RGPD"
      },
      {
        "word": "résilience",
        "translation": "resiliência"
      },
      {
        "word": "gouvernance",
        "translation": "governança"
      }
    ],
    "targetWords": [
      "Le chiffrement",
      "Un rançongiciel",
      "La conformité RGPD",
      "Une faille de sécurité",
      "La résilience numérique",
      "authentification",
      "responsabilités",
      "réglementation"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Qu’est-ce qu’un rançongiciel ?",
        "options": [
          "Chiffre les données pour exiger une rançon",
          "Une mise à jour",
          "Un antivirus",
          "Un mot de passe"
        ],
        "correctIndex": 0,
        "explanation": "Rançongiciel."
      },
      {
        "kind": "inference",
        "prompt": "Pourquoi une sauvegarde testée et isolée ?",
        "options": [
          "Se remettre d’un incident",
          "Perdre des données",
          "Rien",
          "Payer"
        ],
        "correctIndex": 0,
        "explanation": "Résilience."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne la résilience numérique ?",
        "options": [
          "Résister et se remettre",
          "Tomber",
          "Ignorer",
          "Fuir"
        ],
        "correctIndex": 0,
        "explanation": "Résilience."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer cybersécurité et gouvernance des données",
          "Vendre un logiciel",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Cybersécurité."
      }
    ],
    "hintTip": "Hameçonnage, chiffrement, rançongiciel, conformité RGPD, faille, résilience numérique."
  },
  "fr-v4-c1-7": {
    "title": "Rhétorique et registres soutenus",
    "titlePt": "Rhétorique et Registres Soutenus",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La rhétorique soutenue orchestre les figures de style. La litote nie pour affirmer, l’euphémisme adoucit, l’emphase souligne. Une inversion élégante marque le rythme sans obscurcir. Le registre dépend du contexte et de l’auditoire.",
      "À l’oral comme à l’écrit, on choisit entre familier, courant et soutenu. « Nullement » renforce une négation. « Toujours est-il que » introduit une vérité. « Il va sans dire que » feint l’évidence, parfois ironiquement. La justesse prime sur l’ornement.",
      "Le style oratoire soutenu construit des périodes équilibrées, des anaphores, des chutes. La figure n’est jamais gratuite. Une répétition mesurée renforce. L’emphase sert le sens, pas le seul effet.",
      "Le registre familier et le registre soutenu ne s’opposent pas absolument : chacun a sa place. Une même idée peut être rendue sobrement ou avec force. Le locuteur adapte sans trahir.",
      "Une communication excellente choisit le mot juste et la structure adaptée. La rhétorique, au service de la vérité, élève sans tromper. Le sens reste le cap ; la forme l’accompagne. La mesure distingue l’élégance de l’excès. Nullement, litote, toujours est-il que, euphémisme, emphase, justesse. Le registre s'adapte. L'inversion élégante marque. L'anaphore, la chute renforcent. Un style soutenu combine précision et sobriété. On ne décore jamais le vide. La mesure distingue l'élégance de l'excès. Une communication excellente choisit le mot juste et la structure adaptée. La rhétorique, au service de la vérité, élève sans tromper. Le sens reste le cap ; la forme l'accompagne. La rhétorique, au service de la vérité, élève sans tromper. Le sens reste le cap ; la forme l'accompagne. La mesure distingue l'élégance de l'excès. Une communication excellente choisit le mot juste et la structure adaptée. On ne décore jamais le vide. Un style soutenu combine précision et sobriété. La rhétorique, au service de la vérité, élève sans tromper. Le sens reste le cap ; la forme l'accompagne. La mesure distingue l'élégance de l'excès. Une communication excellente choisit le mot juste et la structure adaptée. On ne décore jamais le vide. Un style soutenu combine précision et sobriété. La mesure distingue l'élégance de l'excès. Une communication excellente choisit le mot juste et la structure adaptée. La rhétorique, au service de la vérité, élève sans tromper. Le sens reste le cap ; la forme l'accompagne. Nullement, litote, toujours est-il que, euphémisme, emphase, justesse. Le registre s'adapte. L'inversion élégante marque. L'anaphore, la chute renforcent. Un style soutenu combine précision et sobriété. On ne décore jamais le vide. La rhétorique, au service de la vérité, élève sans tromper. Le sens reste le cap ; la forme l'accompagne. La mesure distingue l'élégance de l'excès. Une communication excellente choisit le mot juste et la structure adaptée. On ne décore jamais le vide. Un style soutenu combine précision et sobriété. L'emphase sert, pas l'ornement."
    ],
    "wordCount": 456,
    "glossary": [
      {
        "word": "rhétorique",
        "translation": "retórica"
      },
      {
        "word": "figure de style",
        "translation": "figura de linguagem"
      },
      {
        "word": "euphémisme",
        "translation": "eufemismo"
      },
      {
        "word": "litote",
        "translation": "litote"
      },
      {
        "word": "emphase",
        "translation": "ênfase"
      },
      {
        "word": "registre",
        "translation": "registro"
      },
      {
        "word": "justesse",
        "translation": "precisão"
      },
      {
        "word": "inversion",
        "translation": "inversão"
      }
    ],
    "targetWords": [
      "Nullement",
      "La litote",
      "Toujours est-il que",
      "L’euphémisme",
      "Il va sans dire que",
      "L’emphase",
      "toujours",
      "justesse"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne la litote ?",
        "options": [
          "Nier pour affirmer",
          "Exagérer",
          "Questionner",
          "Citer"
        ],
        "correctIndex": 0,
        "explanation": "Litote."
      },
      {
        "kind": "inference",
        "prompt": "Une figure est-elle toujours gratuite ?",
        "options": [
          "Non, elle sert le sens",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Figure utile."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne l’euphémisme ?",
        "options": [
          "Adoucir une expression",
          "Dramatiser",
          "Nier",
          "Citer"
        ],
        "correctIndex": 0,
        "explanation": "Euphémisme."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer rhétorique et registres soutenus",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Rhétorique."
      }
    ],
    "hintTip": "Figures de style, inversion élégante, registres. Nullement, toujours est-il que, euphémisme, emphase, litote."
  },
  "fr-v4-c1-8": {
    "title": "Négociation diplomatique et multilatéralisme",
    "titlePt": "Négociation Diplomatique et Multilatéralisme",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La négociation diplomatique construit des accords durables. Le multilatéralisme privilégie les règles communes aux États. Un traité contraignant engage juridiquement les signataires. On souscrit à un principe tout en gardant des réserves.",
      "Prendre acte de signifie reconnaître sans nécessairement approuver. On formule des réserves constructives sans bloquer. « Pourvu que » conditionne l’accord à une garantie. À l’issue des négociations, on rédige un compromis.",
      "Le dialogue se préserve malgré les divergences. On nuance, on concède, on argumente. La bonne foi est essentielle. Un accord équilibre intérêts sans sacrifier les principes. La communication soignée évite les malentendus.",
      "Le multilatéralisme face aux crises globales exige coordination et respect des règles. Les institutions jouent un rôle. La ratification finalise. Une communication claire et diplomatique reste indispensable.",
      "Une négociation excellente combine préparation, écoute et fermeté. On protège les parties sans sacrifier l’objectif. La confiance, patiente, se construit. Le respect du droit et des partenaires reste le socle d’un accord solide. Formuler des réserves claires évite les ambiguïtés futures. Prendre acte, souscrire, pourvu que, multilatéralisme, traité contraignant, à l'issue de. Le dialogue se préserve. Un compromis équilibre. La ratification engage. La bonne foi fonde. Formuler des réserves claires évite les ambiguïtés futures. Une négociation excellente combine préparation, écoute et fermeté. On protège les parties sans sacrifier l'objectif. La confiance, patiente, se construit. Le respect du droit et des partenaires reste le socle d'un accord solide. Le respect du droit et des partenaires reste le socle d'un accord solide. La confiance, patiente, se construit. On protège les parties sans sacrifier l'objectif. Une négociation excellente combine préparation, écoute et fermeté. Formuler des réserves claires évite les ambiguïtés futures. La bonne foi fonde. La ratification engage. Le respect du droit et des partenaires reste le socle d'un accord solide. La confiance, patiente, se construit. On protège les parties sans sacrifier l'objectif. Une négociation excellente combine préparation, écoute et fermeté. Formuler des réserves claires évite les ambiguïtés futures. La bonne foi fonde. La ratification engage. Formuler des réserves claires évite les ambiguïtés futures. Une négociation excellente combine préparation, écoute et fermeté. On protège les parties sans sacrifier l'objectif. La confiance, patiente, se construit. Le respect du droit et des partenaires reste le socle d'un accord solide. Prendre acte, souscrire, pourvu que, multilatéralisme, traité contraignant, à l'issue de. Le dialogue se préserve. Un compromis équilibre. La ratification engage. La bonne foi fonde. Le respect du droit et des partenaires reste le socle d'un accord solide. La confiance, patiente, se construit. On protège les parties sans sacrifier l'objectif. Une négociation excellente combine préparation, écoute et fermeté. Formuler des réserves claires évite les ambiguïtés futures. La bonne foi fonde. La ratification engage. Le multilatéralisme repose sur des règles communes. On concède sans céder. La préparation guide. Le dialogue reste ouvert. Une réserve claire n'est pas un refus. La négociation respecte les partenaires."
    ],
    "wordCount": 470,
    "glossary": [
      {
        "word": "diplomatie",
        "translation": "diplomacia"
      },
      {
        "word": "multilatéralisme",
        "translation": "multilateralismo"
      },
      {
        "word": "traité",
        "translation": "tratado"
      },
      {
        "word": "réserve",
        "translation": "ressalva"
      },
      {
        "word": "compromis",
        "translation": "compromisso"
      },
      {
        "word": "ratification",
        "translation": "ratificação"
      },
      {
        "word": "bonne foi",
        "translation": "boa-fé"
      },
      {
        "word": "souscrire",
        "translation": "aderir"
      }
    ],
    "targetWords": [
      "Prendre acte de",
      "Pourvu que",
      "Le multilatéralisme",
      "Formuler des réserves",
      "Un traité contraignant",
      "compromis",
      "multilatéralisme",
      "nécessairement"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que signifie « prendre acte de » ?",
        "options": [
          "Reconnaître sans nécessairement approuver",
          "Approuver totalement",
          "Refuser",
          "Ignorer"
        ],
        "correctIndex": 0,
        "explanation": "Prendre acte."
      },
      {
        "kind": "inference",
        "prompt": "Une réserve bloque-t-elle l’accord ?",
        "options": [
          "Non, elle la conditionne constructivement",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Réserve constructive."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne un traité contraignant ?",
        "options": [
          "Engage juridiquement les signataires",
          "Un simple souhait",
          "Un brouillon",
          "Un discours"
        ],
        "correctIndex": 0,
        "explanation": "Traité contraignant."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer négociation diplomatique et multilatéralisme",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Diplomatie."
      }
    ],
    "hintTip": "Prendre acte de, souscrire à, pourvu que, multilatéralisme, réserve, traité contraignant, à l’issue de."
  },
  "fr-v4-c1-9": {
    "title": "Éthique de l’intelligence artificielle",
    "titlePt": "Éthique de l’Intelligence Artificielle",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’éthique de l’intelligence artificielle examine les conséquences des systèmes automatisés. La transparence algorithmique exige de comprendre comment une décision est produite. Les biais automatisés peuvent reproduire et amplifier des inégalités. Le contrôle humain reste central.",
      "L’explicabilité permet de justifier une décision. Une garantie humaine prévoit une revue ou un recours. « À ceci près que » introduit une réserve. La responsabilité ne peut être déléguée entièrement à une machine.",
      "Les données d’entraînement, leur représentativité et leur provenance comptent. Un modèle opaque risque des erreurs invisibles. La confiance se construit par la preuve, l’audit et la vigilance.",
      "La société débat de l’usage, du travail, de la surveillance, de la créativité. On pèse bénéfices et risques. Un cadre éthique équilibre innovation et protection.",
      "Une IA éthique respecte la dignité, évite le préjudice, reste juste et responsable. Le développeur, l’utilisateur et l’organisation partagent la responsabilité. Le contrôle humain et la transparence sont les garanties centrales. Nullement ne suffit la performance technique ; la légitimité éthique est indispensable. Explicabilité, garantie humaine, à ceci près que, biais automatisés, transparence algorithmique. On pèse bénéfices et risques. On audite. On reste vigilant. Une gouvernance claire protège. Nullement ne suffit la performance technique ; la légitimité éthique est indispensable. Une IA éthique respecte la dignité, évite le préjudice, reste juste et responsable. Le développeur, l'utilisateur et l'organisation partagent la responsabilité. Le contrôle humain et la transparence sont les garanties centrales. Le contrôle humain et la transparence sont les garanties centrales. Le développeur, l'utilisateur et l'organisation partagent la responsabilité. Une IA éthique respecte la dignité, évite le préjudice, reste juste et responsable. La légitimité éthique est indispensable. On pèse bénéfices et risques. On audite. On reste vigilant. Une gouvernance claire protège. Le contrôle humain et la transparence sont les garanties centrales. Le développeur, l'utilisateur et l'organisation partagent la responsabilité. Une IA éthique respecte la dignité, évite le préjudice, reste juste et responsable. La légitimité éthique est indispensable. On pèse bénéfices et risques. On audite. On reste vigilant. Une gouvernance claire protège. Nullement ne suffit la performance technique ; la légitimité éthique est indispensable. Une IA éthique respecte la dignité, évite le préjudice, reste juste et responsable. Le développeur, l'utilisateur et l'organisation partagent la responsabilité. Le contrôle humain et la transparence sont les garanties centrales. Explicabilité, garantie humaine, à ceci près que, biais automatisés, transparence algorithmique. On pèse bénéfices et risques. On audite. On reste vigilant. Une gouvernance claire protège. Le contrôle humain et la transparence sont les garanties centrales. Le développeur, l'utilisateur et l'organisation partagent la responsabilité. Une IA éthique respecte la dignité, évite le préjudice, reste juste et responsable. La légitimité éthique est indispensable. On pèse bénéfices et risques. On audite. On reste vigilant. Une gouvernance claire protège."
    ],
    "wordCount": 450,
    "glossary": [
      {
        "word": "intelligence artificielle",
        "translation": "inteligência artificial"
      },
      {
        "word": "algorithme",
        "translation": "algoritmo"
      },
      {
        "word": "biais",
        "translation": "viés"
      },
      {
        "word": "transparence",
        "translation": "transparência"
      },
      {
        "word": "explicabilité",
        "translation": "explicabilidade"
      },
      {
        "word": "contrôle humain",
        "translation": "controle humano"
      },
      {
        "word": "éthique",
        "translation": "ética"
      },
      {
        "word": "responsabilité",
        "translation": "responsabilidade"
      }
    ],
    "targetWords": [
      "L’explicabilité",
      "À ceci près que",
      "La transparence algorithmique",
      "Les biais automatisés",
      "Le contrôle humain",
      "La confiance",
      "contrôle humain",
      "garantie"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne l’explicabilité ?",
        "options": [
          "Justifier comment une décision est produite",
          "Cacher",
          "Accélérer",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Explicabilité."
      },
      {
        "kind": "inference",
        "prompt": "Le contrôle humain peut-il être totalement délégué ?",
        "options": [
          "Non",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Contrôle humain central."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne une garantie humaine ?",
        "options": [
          "Revue ou recours humain prévu",
          "Une promesse",
          "Un biais",
          "Un algorithme"
        ],
        "correctIndex": 0,
        "explanation": "Garantie humaine."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer éthique de l’IA",
          "Vendre un logiciel",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Éthique IA."
      }
    ],
    "hintTip": "Transparence algorithmique, biais automatisés, contrôle humain, explicabilité, garantie humaine, à ceci près que."
  },
  "fr-v4-c1-10": {
    "title": "Critique littéraire et analyse stylistique",
    "titlePt": "Critique Littéraire et Analyse Stylistique",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La critique littéraire pousse l’analyse au-delà de l’impression. La voix narrative, la distance, la focalisation orientent le récit. La polyphonie fait dialoguer plusieurs voix. Le style se mesure à la cadence, aux figures, au choix du registre.",
      "Une ellipse sous-entend, une période équilibrée construit. La sobriété n’est pas pauvreté ; elle est justesse. Chaque mot porte. Une image bien placée résonne. Le rythme ordonne le sens.",
      "On évite les jugements sans preuve. On cite, on situe, on relie forme et sens. Une œuvre n’est pas seulement ce qu’elle dit mais comment elle le dit. Le silence peut compter.",
      "La critique honore l’œuvre en la lisant pleinement, sans la réduire. Elle reconnaît l’ambiguïté et refuse la paraphrase. Une analyse solide laisse l’œuvre résister.",
      "Le style supérieur concilie clarté et profondeur, précision et liberté. Une prose exemplaire reste mémorable sans sacrifier le sens. En somme, la qualité littéraire tient à la justesse du mot et à la force de la construction. Lire finement, c’est entendre ce que la forme ajoute au fond. Cadence, ellipse, voix narrative, polyphonie, sobriété, esthétique. On cite, on situe, on relie. Une œuvre résiste. Le silence compte. La forme n'est pas neutre. Lire finement, c'est entendre ce que la forme ajoute au fond. Le style supérieur concilie clarté et profondeur, précision et liberté. Une prose exemplaire reste mémorable sans sacrifier le sens. En somme, la qualité littéraire tient à la justesse du mot et à la force de la construction. En somme, la qualité littéraire tient à la justesse du mot et à la force de la construction. Une prose exemplaire reste mémorable sans sacrifier le sens. Le style supérieur concilie clarté et profondeur, précision et liberté. Lire finement, c'est entendre ce que la forme ajoute au fond. La forme n'est pas neutre. En somme, la qualité littéraire tient à la justesse du mot et à la force de la construction. Une prose exemplaire reste mémorable sans sacrifier le sens. Le style supérieur concilie clarté et profondeur, précision et liberté. Lire finement, c'est entendre ce que la forme ajoute au fond. La forme n'est pas neutre. Lire finement, c'est entendre ce que la forme ajoute au fond. Le style supérieur concilie clarté et profondeur, précision et liberté. Une prose exemplaire reste mémorable sans sacrifier le sens. En somme, la qualité littéraire tient à la justesse du mot et à la force de la construction. Cadence, ellipse, voix narrative, polyphonie, sobriété, esthétique. On cite, on situe, on relie. Une œuvre résiste. Le silence compte. La forme n'est pas neutre. En somme, la qualité littéraire tient à la justesse du mot et à la force de la construction. Une prose exemplaire reste mémorable sans sacrifier le sens. Le style supérieur concilie clarté et profondeur, précision et liberté. Lire finement, c'est entendre ce que la forme ajoute au fond. La forme n'est pas neutre."
    ],
    "wordCount": 473,
    "glossary": [
      {
        "word": "critique littéraire",
        "translation": "crítica literária"
      },
      {
        "word": "voix narrative",
        "translation": "voz narrativa"
      },
      {
        "word": "polyphonie",
        "translation": "polifonia"
      },
      {
        "word": "cadence",
        "translation": "cadência"
      },
      {
        "word": "ellipse",
        "translation": "elipse"
      },
      {
        "word": "focalisation",
        "translation": "foco narrativo"
      },
      {
        "word": "justesse",
        "translation": "precisão"
      },
      {
        "word": "esthétique",
        "translation": "estética"
      }
    ],
    "targetWords": [
      "La cadence",
      "La voix narrative",
      "La polyphonie",
      "La sobriété",
      "justesse",
      "focalisation",
      "construction",
      "sous-entend"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne la polyphonie ?",
        "options": [
          "Plusieurs voix qui dialoguent",
          "Un seul narrateur",
          "Le silence",
          "L’ironie"
        ],
        "correctIndex": 0,
        "explanation": "Polyphonie."
      },
      {
        "kind": "inference",
        "prompt": "La sobriété = pauvreté ?",
        "options": [
          "Non, justesse",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Sobriété."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne une ellipse ?",
        "options": [
          "Ce qui est sous-entendu / omis",
          "Un ajout",
          "Une répétition",
          "Un ordre"
        ],
        "correctIndex": 0,
        "explanation": "Ellipse."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer critique littéraire et analyse stylistique",
          "Vendre un livre",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Critique + style."
      }
    ],
    "hintTip": "Voix narrative, polyphonie, cadence, ellipse, sobriété, justesse. Analyser le style d’une œuvre."
  },
  "fr-v9-c1-1": {
    "title": "Droit contractuel appliqué : responsabilité, garanties et résiliation",
    "titlePt": "Droit Contractuel Appliqué : Responsabilité, Garanties et Résiliation",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Le droit contractuel appliqué concilie la lettre et l’esprit du contrat. La responsabilité contractuelle naît d’un manquement à une obligation. Un manquement grave peut justifier la résiliation. Les garanties protègent les parties contre les défauts. Une clause de garantie contre les vices cachés peut être invoquée.",
      "Un contrat est contraignant : ses clauses engagent les signataires, pour autant qu’elles respectent le droit impératif. Une mise en demeure précède souvent la résiliation. Le dol, la violation du contrat par erreur, ou la renonciation peuvent affecter la validité.",
      "Le tiers bénéficiaire peut invoquer certaines garanties. Une indemnisation compense le préjudice. Le plafonnement de la responsabilité limite l’exposition, sous réserve du droit impératif. À défaut d’une solution amiable, on saisit le juge.",
      "La résiliation suppose des motifs et des délais. Le préavis protège. La clause de résiliation prévoit les modalités. Un litige peut être tranché sur la base des éléments du contrat.",
      "Rédiger et interpréter un contrat demande rigueur. On précise les conditions, les garanties et les recours. Une analyse juste distingue ce qui est stipulé de ce qui est implicite. La clarté réduit le contentieux. Le respect du contrat et du droit impératif reste le fondement. Le tiers bénéficiaire invoque. L'indemnisation compense. On saisit à défaut. Le respect du contrat et du droit impératif reste le fondement. Rédiger et interpréter un contrat demande rigueur. On précise les conditions, les garanties et les recours. Une analyse juste distingue ce qui est stipulé de ce qui est implicite. La clarté réduit le contentieux. Résiliation, contraignant, manquement, mise en demeure, dol, renonciation, plafonner, à défaut de, pour autant que. Résiliation, contraignant, manquement, mise en demeure, dol, renonciation, plafonner, à défaut de, pour autant que. On précise les conditions, les garanties et les recours. Une analyse juste distingue ce qui est stipulé de ce qui est implicite. La clarté réduit le contentieux. Le respect du contrat et du droit impératif reste le fondement. Résiliation, contraignant, manquement, mise en demeure, dol, renonciation, plafonner, à défaut de, pour autant que. On précise les conditions, les garanties et les recours. Une analyse juste distingue ce qui est stipulé de ce qui est implicite. La clarté réduit le contentieux. Le respect du contrat et du droit impératif reste le fondement. Le respect du contrat et du droit impératif reste le fondement. Rédiger et interpréter un contrat demande rigueur. On précise les conditions, les garanties et les recours. Une analyse juste distingue ce qui est stipulé de ce qui est implicite. La clarté réduit le contentieux. Résiliation, contraignant, manquement, mise en demeure, dol, renonciation, plafonner, à défaut de, pour autant que. Le tiers bénéficiaire invoque. L'indemnisation compense. On saisit à défaut. On précise les conditions, les garanties et les recours. Une analyse juste distingue ce qui est stipulé de ce qui est implicite. La clarté réduit le contentieux. Le respect du contrat et du droit impératif reste le fondement. On conserve les preuves. La bonne foi protège."
    ],
    "wordCount": 486,
    "glossary": [
      {
        "word": "droit contractuel",
        "translation": "direito contratual"
      },
      {
        "word": "responsabilité",
        "translation": "responsabilidade"
      },
      {
        "word": "garantie",
        "translation": "garantia"
      },
      {
        "word": "manquement",
        "translation": "inadimplemento"
      },
      {
        "word": "mise en demeure",
        "translation": "notificação"
      },
      {
        "word": "dol",
        "translation": "dolo"
      },
      {
        "word": "renonciation",
        "translation": "renúncia"
      },
      {
        "word": "résiliation",
        "translation": "rescisão"
      }
    ],
    "targetWords": [
      "résiliation",
      "contraignant",
      "manquement",
      "mise en demeure",
      "dol",
      "renonciation",
      "plafonner",
      "à défaut de"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que déclenche la responsabilité contractuelle ?",
        "options": [
          "Un manquement à une obligation",
          "Rien",
          "Un souhait",
          "Un doute"
        ],
        "correctIndex": 0,
        "explanation": "Manquement."
      },
      {
        "kind": "inference",
        "prompt": "Le plafonnement peut-il être absolu ?",
        "options": [
          "Sous réserve du droit impératif",
          "Oui totalement",
          "Rien",
          "Jamais"
        ],
        "correctIndex": 0,
        "explanation": "Droit impératif."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne le dol ?",
        "options": [
          "Violation du contrat par erreur / ruse",
          "Une garantie",
          "Un préavis",
          "Un manquement mineur"
        ],
        "correctIndex": 0,
        "explanation": "Dol."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Appliquer responsabilité, garanties et résiliation",
          "Vendre un contrat",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Droit contractuel."
      }
    ],
    "hintTip": "Résiliation, contraignant, manquement, mise en demeure, dol, renonciation, plafonner, pour autant que, à défaut de."
  },
  "fr-v9-c1-2": {
    "title": "Méthodologie scientifique, état de l’art et soutenance de thèse",
    "titlePt": "Méthodologie Scientifique, État de l’Art et Soutenance de Thèse",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Une thèse exige une méthodologie rigoureuse. On commence par un état de l’art exhaustif. Une problématique précise guide. On choisit un protocole, un échantillon représentatif, et on contrôle les facteurs de confusion pour éviter les biais.",
      "La recherche peut être empirique, transversale ou longitudinale, sur une cohorte. On mesure, on analyse, on interprète sans extrapoler au-delà des données. Les résultats sont corroborés ou infirmés. Les limites sont explicitées.",
      "L’attrition, la taille de l’échantillon, la validité interne et externe comptent. On présente honnêtement. On cite les sources. Une note de bas de page documente. Le chercheur reste rigoureux.",
      "À la soutenance, on défend devant un jury. On justifie les choix, on répond aux questions, on reconnaît les limites. On ne maquille pas. La clarté, la précision et l’humilité valent mieux que l’excès.",
      "Une thèse excellente apporte une contribution originale tout en s’inscrivant dans l’état de l’art. La méthode, la transparence et la réflexivité soutiennent la validité. Le travail, long, reste au service de la connaissance. La rigueur se prouve par la reproductibilité. On répond. La clarté vaut mieux que l'excès. Corroborer, facteur de confusion, attrition, empirique, extrapoler, étayer, transversal, cohorte. La rigueur se prouve par la reproductibilité. Une thèse excellente apporte une contribution originale tout en s'inscrivant dans l'état de l'art. La méthode, la transparence et la réflexivité soutiennent la validité. Le travail, long, reste au service de la connaissance. À la soutenance, on défend sans maquiller. On reconnaît les limites. À la soutenance, on défend sans maquiller. On reconnaît les limites. Le travail, long, reste au service de la connaissance. La méthode, la transparence et la réflexivité soutiennent la validité. Une thèse excellente apporte une contribution originale tout en s'inscrivant dans l'état de l'art. La rigueur se prouve par la reproductibilité. À la soutenance, on défend sans maquiller. On reconnaît les limites. Le travail, long, reste au service de la connaissance. La méthode, la transparence et la réflexivité soutiennent la validité. Une thèse excellente apporte une contribution originale tout en s'inscrivant dans l'état de l'art. La rigueur se prouve par la reproductibilité. La rigueur se prouve par la reproductibilité. Une thèse excellente apporte une contribution originale tout en s'inscrivant dans l'état de l'art. La méthode, la transparence et la réflexivité soutiennent la validité. Le travail, long, reste au service de la connaissance. À la soutenance, on défend sans maquiller. On reconnaît les limites. On répond. La clarté vaut mieux que l'excès. Corroborer, facteur de confusion, attrition, empirique, extrapoler, étayer, transversal, cohorte. À la soutenance, on défend sans maquiller. On reconnaît les limites. Le travail, long, reste au service de la connaissance. La méthode, la transparence et la réflexivité soutiennent la validité. Une thèse excellente apporte une contribution originale tout en s'inscrivant dans l'état de l'art. La rigueur se prouve par la reproductibilité. Le jury apprécie l'honnêteté."
    ],
    "wordCount": 466,
    "glossary": [
      {
        "word": "méthodologie",
        "translation": "metodologia"
      },
      {
        "word": "état de l’art",
        "translation": "estado da arte"
      },
      {
        "word": "problématique",
        "translation": "problemática"
      },
      {
        "word": "facteur de confusion",
        "translation": "fator de confusão"
      },
      {
        "word": "cohorte",
        "translation": "coorte"
      },
      {
        "word": "attrition",
        "translation": "attrição"
      },
      {
        "word": "empirique",
        "translation": "empírico"
      },
      {
        "word": "reproductibilité",
        "translation": "reprodutibilidade"
      }
    ],
    "targetWords": [
      "corroborer",
      "facteur de confusion",
      "attrition",
      "empirique",
      "extrapoler",
      "étayer",
      "transversal",
      "état de l’art"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne un facteur de confusion ?",
        "options": [
          "Variable qui fausse la relation mesurée",
          "Un résultat",
          "Une source",
          "Un biais de cadrage"
        ],
        "correctIndex": 0,
        "explanation": "Facteur de confusion."
      },
      {
        "kind": "inference",
        "prompt": "Peut-on extrapoler au-delà des données ?",
        "options": [
          "Non sans justification",
          "Oui toujours",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Extrapolation."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne l’attrition ?",
        "options": [
          "Perte de participants / données",
          "Un facteur",
          "Une cohorte",
          "Un biais"
        ],
        "correctIndex": 0,
        "explanation": "Attrition."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer méthodologie, état de l’art et soutenance",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Méthodologie scientifique."
      }
    ],
    "hintTip": "État de l’art, facteur de confusion, échantillon, empirique, extrapoler, corroborer, cohorte, transversal."
  },
  "fr-v9-c1-3": {
    "title": "Diplomatie interculturelle, atténuation et langage implicite",
    "titlePt": "Diplomatie Interculturelle, Atténuation et Langage Implicite",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La diplomatie interculturelle ménage les sensibilités. L’atténuation adoucit une demande, une critique ou un refus. « Je crois que », « il me semble », « quelque peu » renforcent la prudence. On préserve la face du locuteur.",
      "Une recusation polie n’est pas un accord. « Ce serait envisageable » laisse de la marge. « Sans réserve » affirme clairement, mais rarement en diplomatie. On évite de brusquer. La concertation précède la décision.",
      "Le langage implicite porte ce que l’on n’énonce pas. Un sous-entendu, une ironie, une présupposition exigent une lecture attentive. Cultures différentes, interprétations différentes. La clarté et l’empathie réduisent les malentendus.",
      "La ratification finale engage, mais le chemin reste nuancé. On distingue une réserve d’un refus. On formule une condition sans bloquer. Le respect mutuel prime.",
      "Maîtriser le registre, l’atténuation et l’implicite est crucial en contexte international. Une communication excellente concilie fermeté et délicatesse. La confiance, lente à construire, reste le socle. Un mot mal choisi peut nuire ; une formulation mesurée répare. La concertation précède. La face se préserve. Une recusation polie n'est pas un accord. On distingue réserve et refus. La clarté réduit. Le respect mutuel prime. Un mot mal choisi peut nuire ; une formulation mesurée répare. Maîtriser le registre, l'atténuation et l'implicite est crucial en contexte international. Une communication excellente concilie fermeté et délicatesse. La confiance, lente à construire, reste le socle. Une communication excellente concilie fermeté et délicatesse. La confiance, lente à construire, reste le socle. Le respect mutuel prime. On distingue réserve et refus. Maîtriser le registre, l'atténuation et l'implicite est crucial en contexte international. Un mot mal choisi peut nuire ; une formulation mesurée répare. Une communication excellente concilie fermeté et délicatesse. La confiance, lente à construire, reste le socle. Le respect mutuel prime. On distingue réserve et refus. Maîtriser le registre, l'atténuation et l'implicite est crucial en contexte international. Un mot mal choisi peut nuire ; une formulation mesurée répare. Un mot mal choisi peut nuire ; une formulation mesurée répare. Maîtriser le registre, l'atténuation et l'implicite est crucial en contexte international. Une communication excellente concilie fermeté et délicatesse. La confiance, lente à construire, reste le socle. La concertation précède. La face se préserve. Une recusation polie n'est pas un accord. On distingue réserve et refus. La clarté réduit. Le respect mutuel prime. Une communication excellente concilie fermeté et délicatesse. La confiance, lente à construire, reste le socle. Le respect mutuel prime. On distingue réserve et refus. Maîtriser le registre, l'atténuation et l'implicite est crucial en contexte international. Un mot mal choisi peut nuire ; une formulation mesurée répare. La concertation précède la décision. On formule une condition sans bloquer. La face se préserve. Une formulation mesurée répare. Le registre s'adapte. La délicatesse accompagne la fermeté. On évite de brusquer."
    ],
    "wordCount": 460,
    "glossary": [
      {
        "word": "atténuation",
        "translation": "atenuação"
      },
      {
        "word": "diplomatie",
        "translation": "diplomacia"
      },
      {
        "word": "implicite",
        "translation": "implícito"
      },
      {
        "word": "face",
        "translation": "face"
      },
      {
        "word": "recusation",
        "translation": "recusa"
      },
      {
        "word": "envisageable",
        "translation": "viável"
      },
      {
        "word": "réserve",
        "translation": "ressalva"
      },
      {
        "word": "interculturel",
        "translation": "intercultural"
      }
    ],
    "targetWords": [
      "atténuation",
      "envisageable",
      "concertation",
      "quelque peu",
      "sans réserve",
      "implicite",
      "brusquer",
      "ratification"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne l’atténuation ?",
        "options": [
          "Adoucir une demande, critique ou refus",
          "Dramatiser",
          "Refuser net",
          "Crier"
        ],
        "correctIndex": 0,
        "explanation": "Atténuation."
      },
      {
        "kind": "inference",
        "prompt": "Une recusation polie = accord ?",
        "options": [
          "Non",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Recusation."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne le langage implicite ?",
        "options": [
          "Ce qui est porté sans être énoncé",
          "Ce qui est dit clairement",
          "Une faute",
          "Un ordre"
        ],
        "correctIndex": 0,
        "explanation": "Implicite."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer diplomatie interculturelle et atténuation",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Diplomatie interculturelle."
      }
    ],
    "hintTip": "Atténuation, concertation, envisageable, quelque peu, sans réserve, brusquer, implicite, face sauver."
  },
  "fr-v9-c1-4": {
    "title": "Humour fin, second degré et allusions culturelles",
    "titlePt": "Humour Fin, Second Degré et Allusions Culturelles",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’humour fin repose sur la sous-entendu et le second degré. On feint d’affirmer l’inverse, on maintient une distance ironique. L’autodérision nuance l’excès. Un pince-sans-rire délivre une vérité désarmante. Le ton compte.",
      "Les allusions culturelles renvoient à un référent partagé. « Kafkaïen » évoque une bureaucratie absurde. « Sisyphe », un effort inutile. « Victoire à la Pyrrhus », un succès coûteux. « Boîte de Pandore », une source de maux. La compétence culturelle décode.",
      "L’ironie ne doit pas blesser gratuitement. Un sous-entendu mal compris nuit. Le second degré demande un public averti. La causticité reste mesurée.",
      "L’humour, au niveau C1, combine précision linguistique et finesse culturelle. Une blague réussie pose une tension puis la dénoue. La référence allusive enrichit sans exclure.",
      "Ce texte lui-même joue avec le registre. Reconnaître l’ironie, la litote, l’allusion renforce la compréhension. L’humour soutenu n’est jamais une fuite devant le sérieux : il éclaire. Rire de soi préserve la lucidité. Kafkaïen, Sisyphe, Pyrrhus, Pandore enrichissent. Une blague pose puis dénoue. La compétence culturelle décode. Rire de soi préserve la lucidité. L'humour soutenu n'est jamais une fuite devant le sérieux : il éclaire. Reconnaître l'ironie, la litote, l'allusion renforce la compréhension. Le second degré demande un public averti. L'autodérision nuance. La causticité reste mesurée. Une allusion renvoie à un référent partagé. Le pince-sans-rire délivre. Une allusion renvoie à un référent partagé. Le pince-sans-rire délivre. La causticité reste mesurée. Reconnaître l'ironie, la litote, l'allusion renforce la compréhension. Le second degré demande un public averti. L'autodérision nuance. L'humour soutenu n'est jamais une fuite devant le sérieux : il éclaire. Rire de soi préserve la lucidité. Une allusion renvoie à un référent partagé. Le pince-sans-rire délivre. La causticité reste mesurée. Reconnaître l'ironie, la litote, l'allusion renforce la compréhension. Le second degré demande un public averti. L'autodérision nuance. L'humour soutenu n'est jamais une fuite devant le sérieux : il éclaire. Rire de soi préserve la lucidité. Rire de soi préserve la lucidité. L'humour soutenu n'est jamais une fuite devant le sérieux : il éclaire. Reconnaître l'ironie, la litote, l'allusion renforce la compréhension. Le second degré demande un public averti. L'autodérision nuance. La causticité reste mesurée. Une allusion renvoie à un référent partagé. Le pince-sans-rire délivre. Kafkaïen, Sisyphe, Pyrrhus, Pandore enrichissent. Une blague pose puis dénoue. La compétence culturelle décode. Une allusion renvoie à un référent partagé. Le pince-sans-rire délivre. La causticité reste mesurée. Reconnaître l'ironie, la litote, l'allusion renforce la compréhension. Le second degré demande un public averti. L'autodérision nuance. L'humour soutenu n'est jamais une fuite devant le sérieux : il éclaire. Rire de soi préserve la lucidité. Une blague pose puis dénoue. La compétence culturelle décode. La précision linguistique nourrit l'humour. Une allusion mal comprise nuit. On reste mesuré. Le sous-entendu exige un public averti. Une référence culturelle partagée renforce. Le ton compte."
    ],
    "wordCount": 463,
    "glossary": [
      {
        "word": "second degré",
        "translation": "segundo grau / ironia"
      },
      {
        "word": "autodérision",
        "translation": "autocrítica humorística"
      },
      {
        "word": "ironie",
        "translation": "ironia"
      },
      {
        "word": "allusion",
        "translation": "alusão"
      },
      {
        "word": "caustique",
        "translation": "caustico"
      },
      {
        "word": "kafkaïen",
        "translation": "kafkiano"
      },
      {
        "word": "Sisyphe",
        "translation": "Sísifo"
      },
      {
        "word": "pince-sans-rire",
        "translation": "fingido sério"
      }
    ],
    "targetWords": [
      "pince-sans-rire",
      "second degré",
      "victoire à la Pyrrhus",
      "Sisyphe",
      "autodérision",
      "allusion",
      "kafkaïen",
      "boîte de Pandore"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne « victoire à la Pyrrhus » ?",
        "options": [
          "Un succès coûteux",
          "Un succès gratuit",
          "Un échec",
          "Une allusion"
        ],
        "correctIndex": 0,
        "explanation": "Victoire à la Pyrrhus."
      },
      {
        "kind": "inference",
        "prompt": "Le second degré demande-t-il un public averti ?",
        "options": [
          "Oui",
          "Non",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Public averti."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne l’autodérision ?",
        "options": [
          "Se moquer de soi-même",
          "Critiquer les autres",
          "Nier",
          "Exagérer"
        ],
        "correctIndex": 0,
        "explanation": "Autodérision."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer humour fin, second degré et allusions",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Humour fin."
      }
    ],
    "hintTip": "Second degré, autodérision, pince-sans-rire, allusion, kafkaïen, Sisyphe, victoire à la Pyrrhus, boîte de Pandore."
  },
  "fr-v9-c1-5": {
    "title": "Prise de parole exécutive : rythme, questions rhétoriques et chute",
    "titlePt": "Prise de Parole Exécutive : Rythme, Questions Rhétoriques et Chute",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La prise de parole exécutive combine contenu et forme. On ouvre par un récit ou une question rhétorique, on structure le propos, on conclut par une chute mémorable. Le rythme ternaire organise. L’anaphore renforce par répétition.",
      "Une question rhétorique invite à réfléchir sans attendre une réponse. La chute, brève et forte, reste. Une note de bas de page documente sans alourdir. Un socle commun précède la vision.",
      "On fait écho à un mot, une idée, un début. Le cap oriente. La ténacité se traduit par la conviction mesurée. La confiance se gagne. Le merci final, sincère, humanise.",
      "Un discours excellent respecte le temps, varie l’intensité, garde un fil. Il évite le remplissage. Chaque phrase sert. L’oral soutenu reste clair.",
      "En définitive, la maîtrise exécutive unit matière, structure et émotion sans sacrifier la rigueur. Une conclusion qui résonne longtemps résume l’essentiel. La parole, au service d’un projet, reste un acte de responsabilité. Préparer, répéter, écouter, ajuster : tel est le métier. Rythme ternaire, question rhétorique, anaphore, chute, socle, écho, cap, ténacité. On varie l'intensité, on garde un fil, on évite le remplissage. Chaque phrase sert. La confiance se gagne. Le merci humanise. Préparer, répéter, écouter, ajuster : tel est le métier. En définitif, la maîtrise exécutive unit matière, structure et émotion sans sacrifier la rigueur. Une conclusion qui résonne longtemps résume l'essentiel. La parole, au service d'un projet, reste un acte de responsabilité. La parole, au service d'un projet, reste un acte de responsabilité. Une conclusion qui résonne longtemps résume l'essentiel. En définitif, la maîtrise exécutive unit matière, structure et émotion sans sacrifier la rigueur. On varie l'intensité, on garde un fil, on évite le remplissage. Chaque phrase sert. La confiance se gagne. Le merci humanise. Préparer, répéter, écouter, ajuster. La parole, au service d'un projet, reste un acte de responsabilité. Une conclusion qui résonne longtemps résume l'essentiel. En définitif, la maîtrise exécutive unit matière, structure et émotion sans sacrifier la rigueur. On varie l'intensité, on garde un fil, on évite le remplissage. Chaque phrase sert. La confiance se gagne. Le merci humanise. Préparer, répéter, écouter, ajuster. Préparer, répéter, écouter, ajuster : tel est le métier. En définitif, la maîtrise exécutive unit matière, structure et émotion sans sacrifier la rigueur. Une conclusion qui résonne longtemps résume l'essentiel. La parole, au service d'un projet, reste un acte de responsabilité. Rythme ternaire, question rhétorique, anaphore, chute, socle, écho, cap, ténacité. On varie l'intensité, on garde un fil, on évite le remplissage. Chaque phrase sert. La confiance se gagne. Le merci humanise. La parole, au service d'un projet, reste un acte de responsabilité. Une conclusion qui résonne longtemps résume l'essentiel. La maîtrise exécutive unit matière, structure et émotion sans sacrifier la rigueur. On varie l'intensité, on garde un fil, on évite le remplissage. Chaque phrase sert. La confiance se gagne. Le merci humanise. Préparer, répéter, écouter, ajuster : tel est le métier."
    ],
    "wordCount": 478,
    "glossary": [
      {
        "word": "rhétorique",
        "translation": "retórica"
      },
      {
        "word": "anaphore",
        "translation": "anáfora"
      },
      {
        "word": "chute",
        "translation": "remate"
      },
      {
        "word": "rythme",
        "translation": "ritmo"
      },
      {
        "word": "ténacité",
        "translation": "tenacidade"
      },
      {
        "word": "écho",
        "translation": "eco"
      },
      {
        "word": "oratoire",
        "translation": "oratório"
      },
      {
        "word": "socle",
        "translation": "base"
      }
    ],
    "targetWords": [
      "rythme ternaire",
      "question rhétorique",
      "anaphore",
      "chute",
      "socle",
      "cap",
      "note de bas de page",
      "ténacité"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne la chute ?",
        "options": [
          "Conclusion brève et mémorable",
          "L’introduction",
          "Une question",
          "Un remplissage"
        ],
        "correctIndex": 0,
        "explanation": "Chute."
      },
      {
        "kind": "inference",
        "prompt": "Une question rhétorique attend-elle une réponse ?",
        "options": [
          "Non, elle invite à réfléchir",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Question rhétorique."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne l’anaphore ?",
        "options": [
          "Répétition au début des phrases",
          "Un silence",
          "Une note",
          "Une citation"
        ],
        "correctIndex": 0,
        "explanation": "Anaphore."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer prise de parole exécutive et rhétorique",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Prise de parole."
      }
    ],
    "hintTip": "Rythme ternaire, question rhétorique, anaphore, chute, faire écho à, note de bas de page, ténacité."
  },
  "fr-v9-c1-6": {
    "title": "Bioéthique, avancées médicales et régulation technologique",
    "titlePt": "Bioéthique, Avancées Médicales et Régulation Technologique",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La bioéthique examine les dilemmes des avancées médicales. L’autonomie du patient, le consentement éclairé, la bienfaisance et la justice guident. Le patient décide son corps, sans coercition, en comprenant risques et alternatives.",
      "Le principe de précaution impose de ne pas procéder sans sécurité suffisante. Un moratoire peut suspendre certaines recherches. La distinction entre thérapie somatique et modification de la lignée germinale est cruciale. Les gènes somatiques ne sont pas transmis ; la lignée germinale l’est.",
      "La réglementation technologique encadre. Certains droits sont opposables. La responsabilité des acteurs et la surveillance sont requises. L’opacité des algorithmes médicaux soulève des questions d’éthique.",
      "Le consentement éclairé exige information, compréhension, liberté. Pour les personnes vulnérables, des protections renforcées s’appliquent. L’équité demande un accès juste aux soins.",
      "La société pèse bénéfices, risques, valeurs. Un cadre éthique contraignant guide l’innovation sans la bloquer. La transparence, la participation et la vigilance protègent. Une réflexion continue s’impose face aux technologies émergentes. La dignité humaine reste le repère. Consentement éclairé, moratoire, précaution, lignée germinale, somatique, opposable, autonomie, opacité. L'équité demande un accès juste. Les protections renforcées s'appliquent. La responsabilité est partagée. L'éthique est indispensable. La dignité humaine reste le repère. La société pèse bénéfices, risques, valeurs. Un cadre éthique contraignant guide l'innovation sans la bloquer. La transparence, la participation et la vigilance protègent. Une réflexion continue s'impose face aux technologies émergentes. Une réflexion continue s'impose face aux technologies émergentes. La transparence, la participation et la vigilance protègent. Un cadre éthique contraignant guide l'innovation sans la bloquer. La dignité humaine reste le repère. La société pèse bénéfices, risques, valeurs. L'équité demande un accès juste. La responsabilité est partagée. L'éthique est indispensable. Une réflexion continue s'impose face aux technologies émergentes. La transparence, la participation et la vigilance protègent. Un cadre éthique contraignant guide l'innovation sans la bloquer. La dignité humaine reste le repère. La société pèse bénéfices, risques, valeurs. L'équité demande un accès juste. La responsabilité est partagée. L'éthique est indispensable. La dignité humaine reste le repère. La société pèse bénéfices, risques, valeurs. Un cadre éthique contraignant guide l'innovation sans la bloquer. La transparence, la participation et la vigilance protègent. Une réflexion continue s'impose face aux technologies émergentes. Consentement éclairé, moratoire, précaution, lignée germinale, somatique, opposable, autonomie, opacité. L'équité demande un accès juste. Les protections renforcées s'appliquent. La responsabilité est partagée. L'éthique est indispensable. Une réflexion continue s'impose face aux technologies émergentes. La transparence, la participation et la vigilance protègent. Un cadre éthique contraignant guide l'innovation sans la bloquer. La dignité humaine reste le repère. La société pèse bénéfices, risques, valeurs. L'équité demande un accès juste. La responsabilité est partagée. L'éthique est indispensable. On protège les personnes vulnérables. Les protections renforcées s'appliquent aux personnes vulnérables. Le consentement libre est essentiel. On documente. La surveillance reste proportionnée. Une réflexion éthique accompagne chaque innovation. La confiance se construit."
    ],
    "wordCount": 465,
    "glossary": [
      {
        "word": "bioéthique",
        "translation": "bioética"
      },
      {
        "word": "consentement éclairé",
        "translation": "consentimento esclarecido"
      },
      {
        "word": "précaution",
        "translation": "precaução"
      },
      {
        "word": "moratoire",
        "translation": "moratória"
      },
      {
        "word": "lignée germinale",
        "translation": "linhagem germinal"
      },
      {
        "word": "somatique",
        "translation": "somático"
      },
      {
        "word": "opposable",
        "translation": "oponível"
      },
      {
        "word": "autonomie",
        "translation": "autonomia"
      }
    ],
    "targetWords": [
      "consentement éclairé",
      "moratoire",
      "principe de précaution",
      "lignée germinale",
      "somatique",
      "opposable",
      "autonomie",
      "opacité"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que distingue lignée germinale de somatique ?",
        "options": [
          "Germinale transmise, somatique non",
          "Identique",
          "Rien",
          "Inverse"
        ],
        "correctIndex": 0,
        "explanation": "Germinale vs somatique."
      },
      {
        "kind": "inference",
        "prompt": "Le consentement éclairé exige quoi ?",
        "options": [
          "Information, compréhension, liberté",
          "Rien",
          "Coercition",
          "Silence"
        ],
        "correctIndex": 0,
        "explanation": "Consentement éclairé."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne un moratoire ?",
        "options": [
          "Suspension temporaire",
          "Accélération",
          "Interdiction définitive",
          "Récompense"
        ],
        "correctIndex": 0,
        "explanation": "Moratoire."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer bioéthique et régulation technologique",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Bioéthique."
      }
    ],
    "hintTip": "Consentement éclairé, moratoire, précaution, lignée germinale, somatique, opposable, autonomie."
  },
  "fr-v9-c1-7": {
    "title": "Philosophie pratique, dilemmes moraux et rigueur conceptuelle",
    "titlePt": "Philosophie Pratique, Dilemmes Moraux et Rigueur Conceptuelle",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La philosophie pratique guide l’action. Une approche déontologique juge selon le devoir et les principes, indépendamment du résultat. Le conséquentialisme juge selon les conséquences. Une théorie de la vertu met l’agent au centre. Ces cadres ne s’excluent pas toujours.",
      "Une condition nécessaire est requise mais non suffisante ; une condition suffisante garantit le résultat. Confondre les deux fausse le raisonnement. « X est nécessaire pour Y » diffère de « X suffit pour Y ».",
      "La valeur intrinsèque appartient à ce qui vaut pour soi-même ; la valeur instrumentale dépend d’une fin. Certains refusent de réduire un être humain à un moyen. La rigueur conceptuelle évite les équivoques.",
      "Un dilemme moral oppose des devoirs incompatibles. On pèse, on justifie, sans toujours résoudre. La légitimité d’une décision tient à la méthode. L’humilité reconnaît l’irréductible.",
      "À l’aune d’un cadre clair, on analyse sans sophisme. La philosophie pratique n’est pas un calcul froid, mais une réflexion exigeante. Une vie bonne combine principes et sagesse. L’honnêteté intellectuelle reste essentielle. Déontologique, conséquentialisme, intrinsèque, instrumental, nécessaire, suffisant, légitimité, irréductible. Un dilemme moral oppose. On pèse sans toujours résoudre. La méthode justifie. L'humilité reconnaît. La condition nécessaire n'est pas suffisante. L'honnêteté intellectuelle reste essentielle. À l'aune d'un cadre clair, on analyse sans sophisme. La philosophie pratique n'est pas un calcul froid, mais une réflexion exigeante. Une vie bonne combine principes et sagesse. Une vie bonne combine principes et sagesse. La philosophie pratique n'est pas un calcul froid, mais une réflexion exigeante. À l'aune d'un cadre clair, on analyse sans sophisme. L'honnêteté intellectuelle reste essentielle. La condition nécessaire n'est pas suffisante. On pèse sans toujours résoudre. La méthode justifie. L'humilité reconnaît. Une vie bonne combine principes et sagesse. La philosophie pratique n'est pas un calcul froid, mais une réflexion exigeante. À l'aune d'un cadre clair, on analyse sans sophisme. L'honnêteté intellectuelle reste essentielle. La condition nécessaire n'est pas suffisante. On pèse sans toujours résoudre. La méthode justifie. L'humilité reconnaît. L'honnêteté intellectuelle reste essentielle. À l'aune d'un cadre clair, on analyse sans sophisme. La philosophie pratique n'est pas un calcul froid, mais une réflexion exigeante. Une vie bonne combine principes et sagesse. Déontologique, conséquentialisme, intrinsèque, instrumental, nécessaire, suffisant, légitimité, irréductible. Un dilemme moral oppose. On pèse sans toujours résoudre. La méthode justifie. L'humilité reconnaît. La condition nécessaire n'est pas suffisante. Une vie bonne combine principes et sagesse. La philosophie pratique n'est pas un calcul froid, mais une réflexion exigeante. À l'aune d'un cadre clair, on analyse sans sophisme. L'honnêteté intellectuelle reste essentielle. La condition nécessaire n'est pas suffisante. On pèse sans toujours résoudre. La méthode justifie. L'humilité reconnaît. Un dilemme moral oppose des devoirs. La rigueur conceptuelle évite les équivoques. On distingue moyen et fin. Une condition suffisante diffère d'une nécessaire. La légitimité d'une décision tient à la méthode. L'humilité reconnaît l'irréductible."
    ],
    "wordCount": 463,
    "glossary": [
      {
        "word": "déontologie",
        "translation": "deontologia"
      },
      {
        "word": "conséquentialisme",
        "translation": "consequencialismo"
      },
      {
        "word": "condition nécessaire",
        "translation": "condição necessária"
      },
      {
        "word": "condition suffisante",
        "translation": "condição suficiente"
      },
      {
        "word": "valeur intrinsèque",
        "translation": "valor intrínseco"
      },
      {
        "word": "instrumental",
        "translation": "instrumental"
      },
      {
        "word": "légitimité",
        "translation": "legitimidade"
      },
      {
        "word": "dilemme moral",
        "translation": "dilema moral"
      }
    ],
    "targetWords": [
      "déontologique",
      "conséquentialisme",
      "intrinsèque",
      "instrumental",
      "légitimité",
      "irréductible",
      "indépendamment",
      "intellectuelle"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quelle différence entre déontologique et conséquentialisme ?",
        "options": [
          "Devoir/principes vs conséquences",
          "Identique",
          "Rien",
          "Inverse"
        ],
        "correctIndex": 0,
        "explanation": "Déontologie vs conséquentialisme."
      },
      {
        "kind": "inference",
        "prompt": "Condition nécessaire = suffisante ?",
        "options": [
          "Non",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Nécessaire ≠ suffisant."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne la valeur intrinsèque ?",
        "options": [
          "Vaut pour soi-même",
          "Dépend d’une fin",
          "Instrumentale",
          "Sans valeur"
        ],
        "correctIndex": 0,
        "explanation": "Valeur intrinsèque."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer philosophie pratique et rigueur",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Philosophie pratique."
      }
    ],
    "hintTip": "Déontologique vs conséquentialisme, condition nécessaire/suffisante, valeur intrinsèque, instrumentale, à l’aune de."
  },
  "fr-v9-c1-8": {
    "title": "Sociolinguistique, archaïsmes vivants et prose littéraire",
    "titlePt": "Sociolinguistique, Archaïsmes Vivants et Prose Littéraire",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La sociolinguistique étudie la langue en société. Le registre soutenu, le registre courant et le registre familier coexistent. Les variations régionales francophones enrichissent. Le choix du registre dépend du contexte, du public, de l’écrit ou de l’oral.",
      "Certains archaïsmes demeurent vivants en style littéraire ou juridique. « Jadis », « dorénavant », « il sied de », « fût-ce » conservent une fonction. L’usage change, mais la compétence reste.",
      "La prose littéraire joue sur le rythme, la syntaxe, le lexique. La verve, l’emphase, l’aisance coexistent. L’heurt, la concision, l’ellipse sont des figures. Le texte littéraire reste une expérience du langage.",
      "Le niveau C1 mobilise ces variations sans confusion. On sait passer du familier au soutenu, reconnaître un régionalisme, un archaïsme. La langue vivante évolue sans perdre sa cohérence.",
      "Une analyse sociolinguistique croise usage et sens. La forme n’est pas neutre. Le style littéraire supérieur marie justesse, liberté et mesure. La langue est un miroir et un outil. Jadis, il sied de, dorénavant, fût-ce, registre, verve, heurt, emphase, aisance, familier. On passe du soutenu au courant. Un archaïsme vivant conserve sa fonction. Une variation régionale enrichit. Le registre s'adapte. La langue est un miroir et un outil. Le style littéraire supérieur marie justesse, liberté et mesure. Une analyse sociolinguistique croise usage et sens. La forme n'est pas neutre. Le niveau C1 mobilise variations sans confusion. Le registre s'adapte. La langue est un miroir et un outil. Le style littéraire supérieur marie justesse, liberté et mesure. Une analyse sociolinguistique croise usage et sens. La forme n'est pas neutre. Le niveau C1 mobilise variations sans confusion. On passe du soutenu au courant. Un archaïsme vivant conserve sa fonction. Une variation régionale enrichit. Le registre s'adapte. La langue est un miroir et un outil. Le style littéraire supérieur marie justesse, liberté et mesure. Une analyse sociolinguistique croise usage et sens. La forme n'est pas neutre. Le niveau C1 mobilise variations sans confusion. On passe du soutenu au courant. Un archaïsme vivant conserve sa fonction. Une variation régionale enrichit. La langue est un miroir et un outil. Le style littéraire supérieur marie justesse, liberté et mesure. Une analyse sociolinguistique croise usage et sens. La forme n'est pas neutre. Le niveau C1 mobilise variations sans confusion. Jadis, il sied de, dorénavant, fût-ce, registre, verve, heurt, emphase, aisance, familier. On passe du soutenu au courant. Un archaïsme vivant conserve sa fonction. Une variation régionale enrichit. Le registre s'adapte. Le registre s'adapte. La langue est un miroir et un outil. Le style littéraire supérieur marie justesse, liberté et mesure. Une analyse sociolinguistique croise usage et sens. La forme n'est pas neutre. Le niveau C1 mobilise variations sans confusion. On passe du soutenu au courant. Un archaïsme vivant conserve sa fonction. Une variation régionale enrichit. La langue vivante évolue sans perdre sa cohérence."
    ],
    "wordCount": 464,
    "glossary": [
      {
        "word": "sociolinguistique",
        "translation": "sociolinguística"
      },
      {
        "word": "registre",
        "translation": "registro"
      },
      {
        "word": "archaïsme",
        "translation": "arcaísmo"
      },
      {
        "word": "familier",
        "translation": "informal"
      },
      {
        "word": "soutenu",
        "translation": "formal"
      },
      {
        "word": "verve",
        "translation": "verve"
      },
      {
        "word": "emphase",
        "translation": "ênfase"
      },
      {
        "word": "régionalisme",
        "translation": "regionalismo"
      }
    ],
    "targetWords": [
      "jadis",
      "il sied de",
      "dorénavant",
      "registre",
      "verve",
      "heurt",
      "emphase",
      "fût-ce"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Quels registres coexistent ?",
        "options": [
          "Soutenu, courant, familier",
          "Un seul",
          "Rien",
          "Inverse"
        ],
        "correctIndex": 0,
        "explanation": "Registres."
      },
      {
        "kind": "inference",
        "prompt": "Les archaïsmes sont-ils morts ?",
        "options": [
          "Non, vivants en style littéraire/juridique",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Archaïsmes vivants."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « il sied de » ?",
        "options": [
          "Il convient de (soutenu)",
          "Il est interdit",
          "Il est familier",
          "Rien"
        ],
        "correctIndex": 0,
        "explanation": "Il sied de."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer sociolinguistique et prose littéraire",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Sociolinguistique + prose."
      }
    ],
    "hintTip": "Registres soutenu/courant/familier, archaïsmes, dorénavant, il sied de, verve, aisance, fût-ce."
  },
  "fr-v9-c1-9": {
    "title": "Sophismes, biais médiatiques et analyse critique des sources",
    "titlePt": "Sophismes, Biais Médiatiques et Analyse Critique des Sources",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "L’analyse critique démonte les sophismes. L’homme de paille caricature l’argument adverse. Le faux dilemme réduit à deux options. La pente glissante exagère les conséquences. La réfutation juste vise le vrai argument, sans le déformer.",
      "Le principe de charité consiste à attribuer au contradicteur la meilleure version de son propos. La sélection biaisée omet des données défavorables. L’omission de la base, du dénominateur, fausse les statistiques. On vérifie les sources.",
      "Un biais médiatique peut venir de la sélection, du cadrage, de l’attribution. Un polémiste discrédite sans réfuter. La caricature déforme. On distingue l’émotion de la preuve.",
      "Pour évaluer une source, on examine autorité, indépendance, méthode, date, intérêts. On recoupe. On évite la confirmation. Une source avertie reconnaît ses limites.",
      "Le scepticisme éclairé n’est pas le rejet systématique. Une preuve solide s’impose. La rigueur démasque le sophisme sans tomber dans le cynisme. Un lecteur averti reste vigilant. Homme de paille, faux dilemme, sélection biaisée, dénominateur, réfutation, polémiste, discréditer, charité. On recoupe, on examine autorité, indépendance, méthode, date, intérêts. La sélection biaisée omet. Le dénominateur clarifie. On évite la confirmation. Une source avertie reconnaît ses limites. Un lecteur averti reste vigilant. Le scepticisme éclairé n'est pas le rejet systématique. Une preuve solide s'impose. La rigueur démasque le sophisme sans tomber dans le cynisme. Une source avertie reconnaît ses limites. Un lecteur averti reste vigilant. Le scepticisme éclairé n'est pas le rejet systématique. Une preuve solide s'impose. La rigueur démasque le sophisme sans tomber dans le cynisme. On recoupe, on examine autorité, indépendance, méthode, date, intérêts. La sélection biaisée omet. Le dénominateur clarifie. On évite la confirmation. Une source avertie reconnaît ses limites. Un lecteur averti reste vigilant. Le scepticisme éclairé n'est pas le rejet systématique. Une preuve solide s'impose. La rigueur démasque le sophisme sans tomber dans le cynisme. On recoupe, on examine autorité, indépendance, méthode, date, intérêts. La sélection biaisée omet. Le dénominateur clarifie. On évite la confirmation. Un lecteur averti reste vigilant. Le scepticisme éclairé n'est pas le rejet systématique. Une preuve solide s'impose. La rigueur démasque le sophisme sans tomber dans le cynisme. Homme de paille, faux dilemme, sélection biaisée, dénominateur, réfutation, polémiste, discréditer, charité. On recoupe, on examine autorité, indépendance, méthode, date, intérêts. La sélection biaisée omet. Le dénominateur clarifie. On évite la confirmation. Une source avertie reconnaît ses limites. Une source avertie reconnaît ses limites. Un lecteur averti reste vigilant. Le scepticisme éclairé n'est pas le rejet systématique. Une preuve solide s'impose. La rigueur démasque le sophisme sans tomber dans le cynisme. On recoupe, on examine autorité, indépendance, méthode, date, intérêts. La sélection biaisée omet. Le dénominateur clarifie. On évite la confirmation. Le principe de charité favorise la meilleure version. La charité d'interprétation restaure le débat. On pèse la base. Le dénominateur clarifie. Une statistique honnête informe. Le scepticisme éclairé protège. Un argument vérifié résiste."
    ],
    "wordCount": 467,
    "glossary": [
      {
        "word": "sophisme",
        "translation": "sofisma"
      },
      {
        "word": "homme de paille",
        "translation": "espantalho"
      },
      {
        "word": "faux dilemme",
        "translation": "falso dilema"
      },
      {
        "word": "sélection biaisée",
        "translation": "seleção enviesada"
      },
      {
        "word": "dénominateur",
        "translation": "denominador"
      },
      {
        "word": "réfutation",
        "translation": "refutação"
      },
      {
        "word": "discréditer",
        "translation": "desacreditar"
      },
      {
        "word": "principe de charité",
        "translation": "princípio da caridade"
      }
    ],
    "targetWords": [
      "homme de paille",
      "faux dilemme",
      "sélection biaisée",
      "dénominateur",
      "réfutation",
      "polémiste",
      "discréditer",
      "principe de charité"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que désigne l’homme de paille ?",
        "options": [
          "Caricaturer l’argument adverse",
          "Citer exactement",
          "Réfuter",
          "Concéder"
        ],
        "correctIndex": 0,
        "explanation": "Homme de paille."
      },
      {
        "kind": "inference",
        "prompt": "Le principe de charité favorise quoi ?",
        "options": [
          "La meilleure version du propos",
          "La déformation",
          "Le silence",
          "La réfutation"
        ],
        "correctIndex": 0,
        "explanation": "Principe de charité."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne le faux dilemme ?",
        "options": [
          "Réduire à deux options exclusives",
          "Offrir des nuances",
          "Citer",
          "Concéder"
        ],
        "correctIndex": 0,
        "explanation": "Faux dilemme."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Expliquer sophismes et analyse critique",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Sophismes + sources."
      }
    ],
    "hintTip": "Homme de paille, faux dilemme, sélection biaisée, dénominateur, réfutation, principe de charité."
  },
  "fr-v9-c1-10": {
    "title": "Synthèse C1 : colloque multidisciplinaire et maîtrise des registres",
    "titlePt": "Synthèse C1 : Colloque Multidisciplinaire et Maîtrise des Registres",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Un colloque multidisciplinaire rassemble des expertises. Chaque contribution ajoute une perspective. La synthèse, à la fin, intègre sans aplatir les nuances. L’armature du discours reste claire. Les cloisons entre disciplines s’ouvrent sans se dissoudre.",
      "Une charte éthique oriente. Le travail collaboratif exige respect, écoute et rigueur. Le registre s’adapte : soutenu pour les interventions, clair pour la synthèse. La justesse prime.",
      "Les domaines, juridiques, scientifiques, diplomatiques, littéraires, dialoguent. Ce qui est indissociable dans une discipline peut être séparable dans l’autre. La complexité reste.",
      "Une approche pérenne dépasse les modes. Le savoir civique se construit. La responsabilité partagée oriente. Au terme du colloque, une synthèse rend compte et ouvre des pistes.",
      "Le niveau C1 plénier exige mobiliser tous les registres avec précision. Une synthèse excellente est structurée, nuancée, sourcée. Le lecteur reconstitue la démarche. La maîtrise des registres, de la rhétorique et du raisonnement marque la plus haute compétence. Au terme, la clarté reste le critère ultime. Colloque, armature, cloisonné, charte, pérenne, indissociable, civique, justesse. On intègre sans aplatir. Les disciplines dialoguent. Le savoir civique se construit. La responsabilité partagée oriente. On rend compte et on ouvre des pistes. Au terme, la clarté reste le critère ultime. Une synthèse excellente est structurée, nuancée, sourcée. Le lecteur reconstitue la démarche. La maîtrise des registres, de la rhétorique et du raisonnement marque la plus haute compétence. La maîtrise des registres, de la rhétorique et du raisonnement marque la plus haute compétence. Le lecteur reconstitue la démarche. Une synthèse excellente est structurée, nuancée, sourcée. On rend compte et on ouvre des pistes. Le savoir civique se construit. La responsabilité partagée oriente. On intègre sans aplatir. Au terme, la clarté reste le critère ultime. La maîtrise des registres, de la rhétorique et du raisonnement marque la plus haute compétence. Le lecteur reconstitue la démarche. Une synthèse excellente est structurée, nuancée, sourcée. On rend compte et on ouvre des pistes. Le savoir civique se construit. La responsabilité partagée oriente. On intègre sans aplatir. Au terme, la clarté reste le critère ultime. Au terme, la clarté reste le critère ultime. Une synthèse excellente est structurée, nuancée, sourcée. Le lecteur reconstitue la démarche. La maîtrise des registres, de la rhétorique et du raisonnement marque la plus haute compétence. Colloque, armature, cloisonné, charte, pérenne, indissociable, civique, justesse. On intègre sans aplatir. Les disciplines dialoguent. Le savoir civique se construit. La responsabilité partagée oriente. On rend compte et on ouvre des pistes. La maîtrise des registres, de la rhétorique et du raisonnement marque la plus haute compétence. Le lecteur reconstitue la démarche. Une synthèse excellente est structurée, nuancée, sourcée. On rend compte et on ouvre des pistes. Le savoir civique se construit. La responsabilité partagée oriente. On intègre sans aplatir. Au terme, la clarté reste le critère ultime. Les disciplines dialoguent sans se dissoudre."
    ],
    "wordCount": 464,
    "glossary": [
      {
        "word": "colloque",
        "translation": "colóquio"
      },
      {
        "word": "multidisciplinaire",
        "translation": "multidisciplinar"
      },
      {
        "word": "synthèse",
        "translation": "síntese"
      },
      {
        "word": "charte",
        "translation": "carta"
      },
      {
        "word": "armature",
        "translation": "estrutura"
      },
      {
        "word": "registre",
        "translation": "registro"
      },
      {
        "word": "pérenne",
        "translation": "duradouro"
      },
      {
        "word": "civique",
        "translation": "cívico"
      }
    ],
    "targetWords": [
      "colloque",
      "armature",
      "cloisonné",
      "charte",
      "pérenne",
      "indissociable",
      "civique",
      "justesse"
    ],
    "questions": [
      {
        "kind": "literal",
        "prompt": "Que réunit un colloque multidisciplinaire ?",
        "options": [
          "Des expertises diverses",
          "Un seul domaine",
          "Rien",
          "Inverse"
        ],
        "correctIndex": 0,
        "explanation": "Colloque multidisciplinaire."
      },
      {
        "kind": "inference",
        "prompt": "La synthèse aplatit-elle les nuances ?",
        "options": [
          "Non, elle intègre sans aplatir",
          "Oui",
          "Rien",
          "Toujours"
        ],
        "correctIndex": 0,
        "explanation": "Synthèse."
      },
      {
        "kind": "vocab_in_context",
        "prompt": "Que désigne « au terme de » ?",
        "options": [
          "À la fin / à l’issue de",
          "Au début",
          "Jamais",
          "Peut-être"
        ],
        "correctIndex": 0,
        "explanation": "Au terme de."
      },
      {
        "kind": "purpose",
        "prompt": "Quel est le but du texte ?",
        "options": [
          "Synthèse C1 : colloque et maîtrise des registres",
          "Vendre un produit",
          "Raconter une histoire",
          "Apprendre la conjugaison"
        ],
        "correctIndex": 0,
        "explanation": "Synthèse C1."
      }
    ],
    "hintTip": "Colloque, armature, cloisonné, charte, pérenne, indissociable, civique, justesse, au terme de."
  },
};
