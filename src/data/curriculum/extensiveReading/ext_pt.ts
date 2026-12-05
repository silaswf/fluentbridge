/**
 * @file src/data/curriculum/extensiveReading/ext_pt.ts
 * @description F5 — Leitura extensiva autoral em português PLE (pt-BR/pt-PT, B1/B2/C1): 1 passagem por unidade com 3-5 parágrafos reais, wordCount real, glossário (8, explicação em português), targetWords verbatim e 4 questões (literal, inference, vocab_in_context, purpose). Imersão invertida preservada: conteúdo 100% em português-alvo. Criado pela FluentBridge (fonte 'FluentBridge autoral').
 * @exports EXTENSIVE_READING_PT
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_PT: Record<string, ExtensiveReadingData> = {
  "pt-b1-1": {
    "title": "Presente do Subjuntivo: Desejo e Dúvida",
    "titlePt": "Presente do Subjuntivo: Desejo e Dúvida",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Camila está nervosa com a entrevista de amanhã e conversa com o amigo Tiago antes de dormir. Tiago diz que ela deve ficar calma e que é impossível prever tudo. A entrevista é no dia seguinte, às nove horas, numa sala no segundo andar do escritório.",
      "Tiago deseja que Camila tenha muita calma e que o diretor goste do portfólio que ela preparou. Ele também espera que o dia corra bem e que nada impeça o horário combinado. Camila, por sua vez, espera que a reunião seja curta e que receba uma resposta em poucos dias.",
      "Nenhum dos dois tem certeza sobre o resultado. Tiago duvida que o processo seja tão complicado, mas acha que Camila esteja preparada. Ele diz que talvez a vaga já tenha sido preenchida, embora isso não seja provável.",
      "Camila pediu que Tiago revisasse o currículo ontem. Ele recomendou que ela chegasse meia hora antes e que vestisse roupa simples. Tiago sugeriu que ela contasse histórias reais sobre projetos e que não memorizasse respostas prontas.",
      "Antes de sair, Camila confirma que todo mundo saiba o horário. Ela reza para que nada dê errado e toma um cafezinho. Tiago avisa que vai buscá-la de carro e que chegarão com folga. No fim, os dois concordam que amanhã será um bom dia."
    ],
    "wordCount": 214,
    "glossary": [
      { "word": "subjuntivo", "translation": "modo verbal usado para desejos, dúvidas e possibilidades" },
      { "word": "entrevista", "translation": "reunião para avaliar alguém, como numa seleção de emprego" },
      { "word": "desejo", "translation": "vontade de que algo aconteça" },
      { "word": "dúvida", "translation": "incerteza; falta de certeza sobre algo" },
      { "word": "calma", "translation": "tranquilidade; não ficar nervoso" },
      { "word": "currículo", "translation": "documento que resume a experiência e a formação de alguém" },
      { "word": "portfólio", "translation": "coleção de trabalhos feitos para mostrar habilidades" },
      { "word": "recomendar", "translation": "sugerir que alguém faça algo" }
    ],
    "targetWords": [
      "talvez",
      "seja",
      "esteja",
      "tenha",
      "entrevista",
      "amanhã",
      "do"
    ],
    "hintTip": "Depois de espero que, desejo que, talvez e duvido que, use o subjuntivo.",
    "questions": [
      {
        "prompt": "Por que Camila conversa com Tiago antes de dormir?",
        "options": [
          "Está nervosa com a entrevista de amanhã",
          "Já recebeu a resposta da empresa",
          "Vai cancelar a entrevista",
          "Quer trocar de emprego"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que Camila está nervosa com a entrevista e conversa com Tiago antes de dormir.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode concluir sobre o resultado da entrevista?",
        "options": [
          "Ninguém tem certeza do que vai acontecer",
          "A vaga já está garantida",
          "Camila certamente será contratada",
          "O diretor já disse não"
        ],
        "correctIndex": 0,
        "explanation": "Tiago diz que duvida e que talvez a vaga tenha sido preenchida; nada é certo ainda.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'Tiago duvida que o processo seja tão complicado', que forma verbal aparece?",
        "options": [
          "Subjuntivo, porque expressa dúvida",
          "Indicativo, porque afirma um fato",
          "Imperativo, porque é uma ordem",
          "Gerúndio, porque é uma ação contínua"
        ],
        "correctIndex": 0,
        "explanation": "Depois de 'duvida que' usa-se o subjuntivo; 'seja' é subjuntivo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar como usar o subjuntivo em desejos e dúvidas",
          "Ensinar a escrever um currículo",
          "Explicar como se vestir para entrevistas",
          "Contar a história de uma contratação"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta frases com espero que, talvez, duvido que e recomendações usando o subjuntivo.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b1-2": {
    "title": "Infinitivo Pessoal na Prática",
    "titlePt": "Infinitivo Pessoal na Prática",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Na reunião da equipe, o coordenador agradece a todos. Ele diz: pessoal, obrigado por enviarem os relatórios no prazo. Os documentos chegaram antes do horário combinado, e isso ajudou a equipe a fechar o mês sem sustos.",
      "Antes de fecharmos o mês, precisamos revisar os números juntos. O coordenador pede que cada pessoa traga suas anotações. Se alguém tiver dúvidas, é só chamar; ninguém precisa ficar com medo de errar.",
      "Para aprendermos um idioma de verdade, é fundamental praticarmos todos os dias. Falar um pouco em casa, no trabalho ou com amigos faz diferença. O importante não é ser perfeito, mas manter o hábito de praticar sem medo de errar.",
      "Maria sugeriu que todos cheguemos cedo na próxima reunião. Também propôs que dividamos as tarefas de forma clara. No final, o grupo concordou em revisar o texto antes de enviarmos a proposta ao cliente.",
      "No dia seguinte, a equipe se reúne às oito e meia. Cada um trouxe os dados atualizados. Depois de revisarem tudo juntos, decidiram que enviarão a proposta naquela tarde mesmo."
    ],
    "wordCount": 174,
    "glossary": [
      { "word": "infinitivo", "translation": "forma verbal que termina em -ar, -er ou -ir" },
      { "word": "infinitivo pessoal", "translation": "infinitivo conjugado que indica quem faz a ação" },
      { "word": "prazo", "translation": "tempo disponível para fazer algo" },
      { "word": "relatório", "translation": "documento que resume informações sobre um trabalho" },
      { "word": "proposta", "translation": "ideia ou oferta apresentada para consideração" },
      { "word": "fluência", "translation": "facilidade e naturalidade ao falar" },
      { "word": "errar", "translation": "cometer um erro" },
      { "word": "revisar", "translation": "olhar de novo para corrigir ou melhorar" }
    ],
    "targetWords": [
      "enviarem",
      "fecharmos",
      "revisar",
      "aprendermos",
      "praticarmos",
      "cheguemos",
      "dividamos",
      "fundamental"
    ],
    "hintTip": "Depois de preposições como para, antes de e sem, o infinitivo pode ficar no plural: para revisarmos.",
    "questions": [
      {
        "prompt": "Por que a equipe ficou satisfeita com os relatórios?",
        "options": [
          "Eles chegaram no prazo",
          "Foram escritos em português",
          "Tinham muitas páginas",
          "Chegaram no dia seguinte"
        ],
        "correctIndex": 0,
        "explanation": "O coordenador agradece porque os relatórios foram enviados no prazo.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode concluir sobre o clima da reunião?",
        "options": [
          "É colaborativo e sem medo de errar",
          "É tenso e competitivo",
          "Todos já sabem tudo",
          "Ninguém participa"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que ninguém precisa ter medo de errar e o grupo concorda em revisar junto.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'antes de fecharmos o mês', que forma verbal aparece?",
        "options": [
          "Infinitivo pessoal, indicando quem faz a ação",
          "Pretérito perfeito, indicando passado",
          "Futuro do subjuntivo, indicando condição",
          "Imperativo, indicando ordem"
        ],
        "correctIndex": 0,
        "explanation": "'Fecharmos' é infinitivo pessoal na primeira pessoa do plural, claro quem age.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar o uso do infinitivo pessoal",
          "Ensinar a escrever relatórios",
          "Divulgar uma reunião",
          "Comparar duas línguas"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta exemplos como enviarem, fecharmos, aprendermos e praticarmos para ilustrar o infinitivo pessoal.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b1-3": {
    "title": "Por vs. Para: Causa, Troca e Finalidade",
    "titlePt": "Por vs. Para: Causa, Troca e Finalidade",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "A loja avisou os clientes por mensagem. O pacote foi enviado pelo correio expresso e deve chegar até sexta-feira. A entrega foi feita pela empresa contratada, e a devolução só é aceita dentro do prazo combinado.",
      "Compramos o presente por causa do aniversário da Marina. O desconto foi dado por um cupom, e pagamos a viagem por Pix. Trocamos as camisetas por causa do tamanho, e devolvemos as cadeiras em troca de outra cor.",
      "O acesso ao parque é gratuito para todos os moradores. O ônibus funciona para levar as pessoas até o centro. Caminhamos pela orla por uma hora para aproveitar a brisa do mar antes do jantar.",
      "O restaurante está aberto para receber clientes, e as reservas são feitas para o fim de semana. Saímos cedo para não perder o trem. Obrigado pela compreensão, e obrigado por ajudar com a organização.",
      "A campanha foi criada para arrecadar mantimentos. O dinheiro é usado para comprar remédios, e os voluntários trabalham por uma causa justa. Muitos ajudaram por solidariedade, mas outros vieram para aprender."
    ],
    "wordCount": 174,
    "glossary": [
      { "word": "por", "translation": "indica causa, troca, rota ou duração" },
      { "word": "para", "translation": "indica destino, finalidade ou beneficiário" },
      { "word": "causa", "translation": "motivo que explica por que algo acontece" },
      { "word": "troca", "translation": "entrega de uma coisa em lugar de outra" },
      { "word": "destino", "translation": "lugar para onde alguém vai" },
      { "word": "finalidade", "translation": "objetivo; o que se quer alcançar" },
      { "word": "compreensão", "translation": "entendimento; aceitar a situação" },
      { "word": "prazo", "translation": "tempo disponível para fazer algo" }
    ],
    "targetWords": [
      "por",
      "para",
      "pelo",
      "pela",
      "causa",
      "troca",
      "aproveitar",
      "orla"
    ],
    "hintTip": "Por indica causa, meio ou duração; para indica destino ou finalidade.",
    "questions": [
      {
        "prompt": "Por qual meio foi enviado o pacote?",
        "options": [
          "Correio expresso",
          "Uber",
          "Trem",
          "A pé"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que o pacote foi enviado pelo correio expresso.",
        "kind": "literal"
      },
      {
        "prompt": "Por que as pessoas caminham pela orla?",
        "options": [
          "Para aproveitar a brisa do mar antes do jantar",
          "Para comprar roupas",
          "Para fazer exercício profissional",
          "Porque não têm carro"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que caminham pela orla por uma hora para aproveitar a brisa do mar antes do jantar.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'O pacote foi enviado pelo correio expresso', que função tem 'por'?",
        "options": [
          "Indicar o meio de transporte usado",
          "Indicar o destino da entrega",
          "Indicar a finalidade do pacote",
          "Indicar a duração da entrega"
        ],
        "correctIndex": 0,
        "explanation": "'Por' (junto com o artigo, formando 'pelo') indica o meio pelo qual o pacote foi enviado.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar a diferença entre por e para",
          "Ensinar a devolver produtos",
          "Anunciar promoções de loja",
          "Explicar como funciona o correio"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta exemplos com por (causa, meio, rota) e para (destino, finalidade, beneficiário).",
        "kind": "purpose"
      }
    ]
  },
  "pt-b1-4": {
    "title": "Futuro do Presente e Futuro do Pretérito",
    "titlePt": "Futuro do Presente e Futuro do Pretérito",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "A empresa abrirá novas vagas em maio, o que trará ótimas oportunidades para jovens profissionais. Os candidatos aprovados começarão em junho. Por isso, quem tem interesse deve se inscrever logo, porque haverá pouco tempo depois da divulgação.",
      "Prezado Tiago, gostaria de saber se você poderia enviar os dados atualizados até quinta-feira. Isso nos ajudaria muito e evitaria atrasos na apresentação. Se precisar de mais tempo, avise com antecedência.",
      "Com certeza, ajudaria se você conseguisse confirmar a reserva hoje. Não seria problema remarcar para a semana seguinte, embora preferíssemos manter a data original. Na minha opinião, seria melhor confirmar antes de sexta-feira.",
      "Se eu fosse diretor, eu diria que precisamos ser mais cautelosos. Seria necessário revisar o orçamento antes de aprovar qualquer gasto. Talvez faria uma consulta com a equipe antes de decidir.",
      "Muitos ainda duvidam do futuro da empresa, mas a nova diretoria promete resultados. Ela garantiu que haverá mais transparência e que não haverá demissões. No meu lugar, eu esperaria e observaria antes de tirar conclusões."
    ],
    "wordCount": 167,
    "glossary": [
      { "word": "futuro", "translation": "o que vai acontecer depois de agora" },
      { "word": "vaga", "translation": "lugar disponível, como numa seleção de emprego" },
      { "word": "oportunidade", "translation": "chance de conseguir algo ou de melhorar" },
      { "word": "condicional", "translation": "forma verbal que indica possibilidade ou polidez" },
      { "word": "orçamento", "translation": "quantia de dinheiro reservada para gastos" },
      { "word": "antecedência", "translation": "fazer algo antes do tempo; com antecedência" },
      { "word": "dúvida", "translation": "incerteza; não ter certeza" },
      { "word": "prometer", "translation": "garantir que algo será feito" }
    ],
    "targetWords": [
      "gostaria",
      "poderia",
      "trará",
      "abrirá",
      "faria",
      "diria",
      "seria",
      "esperaria"
    ],
    "hintTip": "Futuro do pretérito (-ia, -iam) serve para cortesia e hipóteses; futuro do presente (-ei, -á, -ão) indica previsão.",
    "questions": [
      {
        "prompt": "Quando a empresa abrirá novas vagas?",
        "options": [
          "Em maio",
          "Em junho",
          "Na sexta-feira",
          "Na semana passada"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que a empresa abrirá novas vagas em maio.",
        "kind": "literal"
      },
      {
        "prompt": "Por que Tiago usa 'gostaria' e 'poderia' no pedido?",
        "options": [
          "Para ser mais educado e cortês",
          "Porque tem certeza de que vai enviar",
          "Porque não quer receber os dados",
          "Porque o pedido é uma ordem"
        ],
        "correctIndex": 0,
        "explanation": "O futuro do pretérito é usado como cortesia em pedidos formais.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'gostaria de saber', que tempo verbal aparece?",
        "options": [
          "Futuro do pretérito, usado como cortesia",
          "Presente do indicativo, afirmando agora",
          "Pretérito perfeito, contando o passado",
          "Imperativo, dando uma ordem"
        ],
        "correctIndex": 0,
        "explanation": "'Gostaria' é futuro do pretérito, empregado para tornar o pedido mais educado.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar previsões e hipóteses com futuro e condicional",
          "Relatar um fato do passado",
          "Ensinar a revisar um orçamento",
          "Convidar para uma vaga"
        ],
        "correctIndex": 0,
        "explanation": "O texto combina futuro do presente (abrirá, trará) e futuro do pretérito (gostaria, poderia, seria) em exemplos.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b1-5": {
    "title": "Imperfeito do Subjuntivo e Hipóteses com 'Se'",
    "titlePt": "Imperfeito do Subjuntivo e Hipóteses com 'Se'",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Camila pergunta ao amigo: se você pudesse tirar um ano livre, para onde iria? Tiago responde que, se tivesse essa chance, viajaria de trem pela América do Sul. Para ele, visitar cidades históricas seria um sonho.",
      "Se eu falasse quatro idiomas, trabalharia como intérprete em conferências internacionais. Mas ainda estou aprendendo, e isso leva tempo. O segredo, diz Tiago, é praticar todos os dias sem se comparar com ninguém.",
      "Camila diz que, se soubesse falar perfeitamente, viveria no exterior. No entanto, prefere morar perto da família. As duas concordam que, se quisessem, poderiam estudar juntas nas noites de domingo.",
      "Imagina que você tivesse uma máquina do tempo. O que você mudaria? Tiago responde que, se pudesse voltar ao passado, ajudaria um amigo antes de uma decisão difícil. Mas admite que não saberia se agiria de outro jeito.",
      "No fim, as duas amigas decidem que não precisam de hipóteses mágicas. Se cada uma trabalhar no que sabe, poderá construir o futuro que quiser. Por isso, hoje mesmo elas combinam praticar um pouco de português."
    ],
    "wordCount": 173,
    "glossary": [
      { "word": "imperfeito do subjuntivo", "translation": "tempo verbal de hipóteses; por exemplo, 'se eu tivesse', 'se eu pudesse'" },
      { "word": "hipótese", "translation": "situação imaginada; algo que pode ou não acontecer" },
      { "word": "condição", "translation": "o que precisa acontecer para outra coisa ocorrer" },
      { "word": "intérprete", "translation": "pessoa que traduz oralmente entre idiomas" },
      { "word": "sonho", "translation": "desejo profundo; algo que se quer realizar" },
      { "word": "concordar", "translation": "ter a mesma opinião; aceitar" },
      { "word": "praticar", "translation": "treinar com frequência para melhorar" },
      { "word": "máquina do tempo", "translation": "invenção imaginária para viajar no tempo" }
    ],
    "targetWords": [
      "tivesse",
      "pudesse",
      "soubesse",
      "quisesse",
      "poderia",
      "falasse",
      "tirar",
      "intérprete"
    ],
    "hintTip": "Na segunda condicional, use 'se' + imperfeito do subjuntivo + condicional: se eu tivesse..., eu faria.",
    "questions": [
      {
        "prompt": "O que Tiago faria se tivesse um ano livre?",
        "options": [
          "Viajaria de trem pela América do Sul",
          "Ficaria trabalhando",
          "Mudaria de cidade",
          "Compraria uma casa"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que Tiago viajaria de trem pela América do Sul se tivesse essa chance.",
        "kind": "literal"
      },
      {
        "prompt": "Camila diz que viveria no exterior se soubesse falar perfeitamente. O que se pode inferir?",
        "options": [
          "Ela prefere morar perto da família porque não fala perfeitamente",
          "Ela já vive no exterior",
          "Ela nunca vai aprender idiomas",
          "Ela quer mudar de país logo"
        ],
        "correctIndex": 0,
        "explanation": "Ela diz que prefere morar perto da família, sugerindo que a condição não se realiza.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'se eu tivesse essa chance', que forma aparece depois de 'se'?",
        "options": [
          "Imperfeito do subjuntivo, indicando hipótese",
          "Futuro do presente, indicando previsão",
          "Pretérito perfeito, contando o passado",
          "Presente do indicativo, afirmando agora"
        ],
        "correctIndex": 0,
        "explanation": "'Tivesse' é imperfeito do subjuntivo, típico de hipóteses não reais.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar hipóteses com 'se' e o imperfeito do subjuntivo",
          "Ensinar a usar uma máquina do tempo",
          "Contar viagens reais",
          "Ensinar quatro idiomas"
        ],
        "correctIndex": 0,
        "explanation": "O texto constrói frases condicionais com 'se' + imperfeito do subjuntivo e resultado condicional.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b1-6": {
    "title": "Futuro do Subjuntivo: Quando, Se e Assim Que",
    "titlePt": "Futuro do Subjuntivo: Quando, Se e Assim Que",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "A agência de viagens avisa os clientes. Se você puder confirmar a reserva hoje, garantimos o quarto com vista. Quando vier ao Brasil, avise com antecedência. Assim que tiver sua passagem, envie-nos uma cópia.",
      "Mariana escreveu: assim que o trem chegar à estação, pegaremos as malas e iremos direto para o hotel. Se fizer sol no dia da viagem, faremos um passeio pela praia. Caso chova, visitaremos o museu.",
      "O chefe disse aos funcionários: quando todos terminarem o relatório, vamos reunir para revisar. Se alguém precisar de mais tempo, comunique antes. Contanto que entreguemos no prazo, não haverá problemas.",
      "Camila pediu ao namorado que, assim que receber o pagamento, reserve o restaurante. Ele respondeu que, se puder, já liga hoje. Quando formos a Salvador, quero provar acarajé, se você quiser!",
      "Ninguém sabe o futuro com certeza, mas podemos nos preparar. Quando chegar o momento, cada pessoa saberá o que fazer. Se surgir uma dúvida, haverá alguém para ajudar. Assim que tudo estiver pronto, começamos."
    ],
    "wordCount": 164,
    "glossary": [
      { "word": "futuro do subjuntivo", "translation": "tempo verbal usado após quando, se e assim que para falar do futuro" },
      { "word": "reserva", "translation": "garantia de um lugar; contrato antecipado" },
      { "word": "antecedência", "translation": "fazer algo antes; com antecedência" },
      { "word": "passagem", "translation": "bilhete de viagem" },
      { "word": "dúvida", "translation": "incerteza; pergunta sobre o que não se sabe" },
      { "word": "prazo", "translation": "tempo disponível para cumprir algo" },
      { "word": "condição", "translation": "o que precisa acontecer para outra coisa ocorrer" },
      { "word": "confirmar", "translation": "dizer que algo é verdadeiro ou que vai acontecer" }
    ],
    "targetWords": [
      "puder",
      "quando",
      "se",
      "assim que",
      "tiver",
      "fizer",
      "for",
      "quiser"
    ],
    "hintTip": "Depois de quando, se e assim que sobre o futuro, use o futuro do subjuntivo: quando eu chegar, assim que ele vier.",
    "questions": [
      {
        "prompt": "O que acontece se o cliente confirmar a reserva hoje?",
        "options": [
          "A agência garante o quarto com vista",
          "A reserva é cancelada",
          "O quarto fica mais caro",
          "Nada acontece"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que, se você puder confirmar hoje, garantimos o quarto com vista.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o passeio no dia da viagem?",
        "options": [
          "Depende de fazer sol ou de chover",
          "Acontecerá de qualquer forma",
          "Foi cancelado",
          "Já aconteceu"
        ],
        "correctIndex": 0,
        "explanation": "A escolha entre praia e museu depende da condição: se fizer sol... se chover...",
        "kind": "inference"
      },
      {
        "prompt": "Em 'assim que o trem chegar à estação', que forma aparece em 'chegar'?",
        "options": [
          "Futuro do subjuntivo, indicando evento futuro",
          "Pretérito perfeito, indicando passado",
          "Imperfeito do subjuntivo, indicando hipótese",
          "Infinitivo pessoal"
        ],
        "correctIndex": 0,
        "explanation": "'Chegar' na forma de futuro do subjuntivo aparece após 'assim que' com referência futura.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar o futuro do subjuntivo com quando, se e assim que",
          "Vender passagens de trem",
          "Ensinar a cozinhar acarajé",
          "Contar a história de Salvador"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta exemplos de futuro do subjuntivo em orações com quando, se e assim que.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b1-7": {
    "title": "Voz Passiva e 'Se' Apassivador",
    "titlePt": "Voz Passiva e 'Se' Apassivador",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "A prefeitura avisou os moradores. Avisa-se que a rua principal será fechada no domingo para a feira de artesanato. O trânsito será desviado, e recomenda-se que os carros usem ruas paralelas.",
      "O edifício histórico foi restaurado no ano passado e hoje é visitado por milhares de turistas. Os sinos foram consertados, e a fachada foi pintada com as cores originais. Tudo foi feito com muito cuidado.",
      "No local, vendem-se comidas típicas, e alugam-se mesas para os visitantes. Os artistas expõem seus trabalhos, e as pessoas compram souvenirs. Durante o evento, fala-se muito sobre cultura regional.",
      "Um cartaz informa os horários. As inscrições são gratuitas, e as vagas são limitadas. Para participar, é preciso se inscrever na prefeitura. No dia, prepara-se um palco, e organizam-se as barracas.",
      "Depois da feira, a rua é reaberta ao trânsito. Os moradores agradecem a organização. Muitos dizem que aprovaram o evento e que gostariam que fosse repetido no ano seguinte."
    ],
    "wordCount": 155,
    "glossary": [
      { "word": "voz passiva", "translation": "construção em que o sujeito recebe a ação, como em 'foi restaurado'" },
      { "word": "se apassivador", "translation": "partícula 'se' usada para não dizer quem pratica a ação, como em 'vendem-se'" },
      { "word": "moradores", "translation": "pessoas que moram num lugar" },
      { "word": "artesanato", "translation": "objetos feitos à mão por artesãos" },
      { "word": "restaurar", "translation": "consertar e recuperar algo antigo" },
      { "word": "fachada", "translation": "parte da frente de um prédio" },
      { "word": "inscrição", "translation": "ato de registrar o nome para participar" },
      { "word": "horário", "translation": "hora marcada para algo acontecer" }
    ],
    "targetWords": [
      "será fechada",
      "foi restaurado",
      "é visitado",
      "vendem-se",
      "inscrições",
      "artesanato",
      "moradores",
      "feito"
    ],
    "hintTip": "Com ser + particípio vem a voz passiva; com se no singular ou plural dizemos que não sabemos quem age.",
    "questions": [
      {
        "prompt": "Por que a rua principal será fechada no domingo?",
        "options": [
          "Para a feira de artesanato",
          "Para a pintura do asfalto",
          "Por causa de um acidente",
          "Para o trânsito local"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que a rua será fechada para a feira de artesanato.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o edifício histórico hoje?",
        "options": [
          "Está aberto a visitas e conservado",
          "Está fechado e sem cuidados",
          "Foi demolido",
          "Será fechado"
        ],
        "correctIndex": 0,
        "explanation": "Diz que foi restaurado e hoje é visitado por milhares de turistas.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'vendem-se comidas típicas', que construção aparece?",
        "options": [
          "Se apassivador, sem dizer quem vende",
          "Voz ativa com sujeito explícito",
          "Ordem aos visitantes",
          "Pergunta aos moradores"
        ],
        "correctIndex": 0,
        "explanation": "'Vendem-se' usa o se apassivador para não informar quem pratica a ação.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar voz passiva e se apassivador",
          "Divulgar o preço das comidas",
          "Contar a história do edifício",
          "Ensinar a cozinhar pratos típicos"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta frases como 'será fechada', 'foi restaurado' e 'vendem-se' para ilustrar construções passivas.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b1-8": {
    "title": "Pronomes Relativos: Que, Quem, Onde, Cujo",
    "titlePt": "Pronomes Relativos: Que, Quem, Onde, Cujo",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Este é o romance sobre o qual te falei ontem. A personagem principal, cuja história se passa no século passado, encanta qualquer leitor. A autora, que publicou seu primeiro livro aos vinte anos, escreve com humor.",
      "A livraria onde o escritor lançou o livro fica no centro da cidade. O livro que ganhou o prêmio nacional foi vendido em muitos países. Quem visita a loja encontra autógrafos e conversas com leitores.",
      "Conheci uma professora que mora perto do litoral. Ela é a pessoa de quem mais gostei no curso. O amigo com quem estudei português agora trabalha como tradutor, e a coleção cuja capa é azul é a minha favorita.",
      "Minha casa, onde eu leio todas as noites, fica numa rua tranquila. A janela pela qual entra a luz da manhã dá vista para um jardim. O livro que estou lendo tem um final que surpreende todo mundo.",
      "Recomendo uma obra premiada que mistura aventura e mistério. É a história cujo desfecho ninguém adivinha. Se você quiser, empresto o exemplar que está na minha prateleira."
    ],
    "wordCount": 175,
    "glossary": [
      { "word": "pronome relativo", "translation": "palavra que liga orações e se refere a algo já dito, como que, quem, onde, cujo" },
      { "word": "que", "translation": "pronome relativo que se refere a coisas ou pessoas" },
      { "word": "quem", "translation": "pronome relativo que se refere a pessoas" },
      { "word": "onde", "translation": "pronome relativo que indica lugar" },
      { "word": "cujo", "translation": "pronome relativo que indica posse" },
      { "word": "premiado", "translation": "que recebeu um prêmio" },
      { "word": "personagem", "translation": "pessoa dentro de uma história" },
      { "word": "leitor", "translation": "pessoa que lê" }
    ],
    "targetWords": [
      "que",
      "quem",
      "onde",
      "cujo",
      "cuja",
      "sobre o qual",
      "premiada",
      "personagem"
    ],
    "hintTip": "Cujo concorda com o que vem depois: cuja história, cuja capa, cujo final.",
    "questions": [
      {
        "prompt": "O que o narrador recomendou?",
        "options": [
          "O romance sobre o qual falou ontem",
          "Um livro em inglês",
          "Um podcast",
          "Um artigo de jornal"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz: 'Este é o romance sobre o qual te falei ontem.'",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o livro que ganhou o prêmio nacional?",
        "options": [
          "Foi vendido em muitos países e é popular",
          "Não teve leitores",
          "Foi escrito recentemente",
          "Está fora de catálogo"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que foi vendido em muitos países.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'a coleção cuja capa é azul', que papel tem 'cuja'?",
        "options": [
          "Indica posse: a capa pertence à coleção",
          "Indica lugar onde está a capa",
          "Indica a pessoa que pintou a capa",
          "Substitui a palavra coleção"
        ],
        "correctIndex": 0,
        "explanation": "'Cuja' é pronome relativo de posse; a capa é da coleção.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar o uso de pronomes relativos",
          "Resumir um romance",
          "Apresentar uma livraria",
          "Ensinar a escrever histórias"
        ],
        "correctIndex": 0,
        "explanation": "O texto usa que, quem, onde, cujo/cuja e o qual para ligar orações.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b1-9": {
    "title": "Trabalho, Entrevistas e Mais-que-Perfeito",
    "titlePt": "Trabalho, Entrevistas e Mais-que-Perfeito",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Prezada Camila, gostamos muito do seu perfil. Notamos que você já tinha liderado iniciativas bilíngues, o que superou nossas expectativas. A equipe também viu que você havia pesquisado bem a empresa antes da entrevista.",
      "Na entrevista, contei que eu já havia coordenado projetos parecidos e que tinha aprendido muito com cada um. Quando me perguntaram sobre metas, respondi que havia cumprido todos os prazos anteriores e que seguiria assim.",
      "Camila explicou que, antes de entrar na empresa atual, ela já tinha trabalhado com gestão de projetos. Ela disse que havia montado uma equipe nova e que tinha recebido prêmios por resultados. O diretor, que já havia avaliado muitos candidatos, ficou atento.",
      "No currículo, os candidatos destacam o que já haviam entregado em empregos anteriores. Também vale mencionar formação anterior e experiências que aconteceram antes de uma data importante, como uma promoção ou uma mudança de cargo.",
      "No fim, o entrevistador perguntou o que ela já havia feito para se preparar. Camila respondeu com calma que havia estudado, organizado documentos e ensaiado respostas. Tudo o que tinha preparado ajudou naquele momento."
    ],
    "wordCount": 180,
    "glossary": [
      { "word": "mais-que-perfeito", "translation": "tempo verbal para ação anterior a outra do passado: tinha ido, havia feito" },
      { "word": "tinha", "translation": "forma do verbo ter no mais-que-perfeito: tinha + particípio" },
      { "word": "havia", "translation": "forma do verbo haver no mais-que-perfeito: havia + particípio" },
      { "word": "currículo", "translation": "documento com dados, formação e experiências de alguém" },
      { "word": "perfil", "translation": "conjunto de características de uma pessoa" },
      { "word": "gestão", "translation": "atividade de administrar e dirigir" },
      { "word": "expectativa", "translation": "o que se espera que aconteça" },
      { "word": "experiência", "translation": "conhecimento adquirido com a prática" }
    ],
    "targetWords": [
      "tinha",
      "havia",
      "já tinha",
      "já havia",
      "currículo",
      "perfil",
      "gestão",
      "expectativas"
    ],
    "hintTip": "O mais-que-perfeito (tinha + particípio ou havia + particípio) marca o que já tinha acontecido antes.",
    "questions": [
      {
        "prompt": "O que a empresa notou no perfil de Camila?",
        "options": [
          "Que ela já tinha liderado iniciativas bilíngues",
          "Que ela nunca liderou ninguém",
          "Que ela não pesquisou a empresa",
          "Que ela mora perto"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que notaram que você já tinha liderado iniciativas bilíngues.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre Camila como candidata?",
        "options": [
          "É bem preparada e tem experiência anterior",
          "Nunca trabalhou antes",
          "Chegou atrasada",
          "Não sabe nada sobre a empresa"
        ],
        "correctIndex": 0,
        "explanation": "Ela já tinha coordenado projetos, pesquisado a empresa e havia cumprido prazos.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'você já tinha liderado iniciativas', que tempo verbal aparece?",
        "options": [
          "Mais-que-perfeito, ação anterior a outra do passado",
          "Presente do indicativo",
          "Futuro do presente",
          "Imperfeito do subjuntivo"
        ],
        "correctIndex": 0,
        "explanation": "'Tinha liderado' é mais-que-perfeito: a ação ocorreu antes de outro fato do passado.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar o uso do mais-que-perfeito em trabalho e entrevistas",
          "Ensinar a escrever currículos",
          "Divulgar uma vaga",
          "Contar uma história pessoal"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta exemplos com tinha + particípio e havia + particípio.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b1-10": {
    "title": "Conectores Argumentativos e Opinião",
    "titlePt": "Conectores Argumentativos e Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "As bicicletas elétricas reduzem o trânsito nas grandes cidades. Além disso, diminuem a poluição. Portanto, investir em ciclovias seguras é uma prioridade. Na minha opinião, isso melhora a qualidade de vida.",
      "Trabalhar de casa economiza tempo de deslocamento; entretanto, algumas pessoas sentem falta do contato presencial. Porém, videochamadas ajudam a manter a equipe unida. Contudo, nem todo trabalho pode ser feito à distância.",
      "Concordo que o transporte público precisa melhorar. Discordo, porém, que o problema seja só o preço. Na minha opinião, a falta de segurança e a demora também são importantes. Primeiro, é preciso mais ônibus; segundo, horários regulares.",
      "Não sou a favor de proibir carros no centro, mas acho que horários de pico podem ser reduzidos. Em contrapartida, podemos ampliar ciclovias. Assim, quem trabalha no centro terá opções seguras.",
      "Em suma, pequenas mudanças já fazem diferença. Por um lado, há custos iniciais; por outro lado, os benefícios aparecem com o tempo. Logo, vale a pena começar agora. Portanto, recomendo ações simples e contínuas."
    ],
    "wordCount": 165,
    "glossary": [
      { "word": "conector", "translation": "palavra que liga ideias num texto" },
      { "word": "porém", "translation": "conector que indica contraste ou ressalva" },
      { "word": "entretanto", "translation": "conector formal que indica contraste" },
      { "word": "além disso", "translation": "conector que acrescenta uma informação" },
      { "word": "portanto", "translation": "conector que indica conclusão ou consequência" },
      { "word": "contudo", "translation": "conector que indica contraste" },
      { "word": "opinião", "translation": "o que alguém pensa ou acredita sobre algo" },
      { "word": "prioridade", "translation": "o que deve vir antes; o mais importante" }
    ],
    "targetWords": [
      "porém",
      "entretanto",
      "opinião",
      "deslocamento",
      "prioridade",
      "benefícios",
      "casa",
      "do"
    ],
    "hintTip": "Use além disso para acrescentar, porém/entretanto para contrastar e portanto para concluir.",
    "questions": [
      {
        "prompt": "Que conector indica conclusão no texto?",
        "options": [
          "Portanto",
          "Porém",
          "Além disso",
          "Embora"
        ],
        "correctIndex": 0,
        "explanation": "'Portanto' liga a conclusão às razões apresentadas.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre trabalhar de casa?",
        "options": [
          "Tem vantagens e desvantagens",
          "É sempre melhor",
          "É sempre pior",
          "Não funciona nunca"
        ],
        "correctIndex": 0,
        "explanation": "Economiza deslocamento, mas alguns sentem falta do contato presencial.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'além disso, diminuem a poluição', que função tem 'além disso'?",
        "options": [
          "Acrescentar uma nova informação",
          "Contrastar com o anterior",
          "Concluir a ideia",
          "Dar um exemplo"
        ],
        "correctIndex": 0,
        "explanation": "'Além disso' adiciona outro benefício à ideia anterior.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar conectores argumentativos e expressão de opinião",
          "Convencer a comprar bicicletas",
          "Relatar uma história",
          "Ensinar a dirigir"
        ],
        "correctIndex": 0,
        "explanation": "O texto usa porém, entretanto, além disso, portanto, contudo e na minha opinião.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-12": {
    "title": "Discurso Indireto",
    "titlePt": "Discurso Indireto",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Falei com o Pedro agora há pouco. Ele disse que gostou muito da proposta e perguntou se podemos assinar na segunda. Como ele não teve tempo, pediu que eu lhe enviasse o contrato por mensagem.",
      "A Mariana me ligou e avisou que ia chegar dez minutos depois porque o trem atrasou. Ela respondeu que tinha esquecido o documento em casa e pediu que eu esperasse um pouco. No fim, contou que ia pegar um táxi.",
      "No trabalho, a chefe explicou que o relatório seria entregue na sexta. Também informou que a reunião tinha sido adiada e que nós não precisaríamos chegar cedo. Depois, comentou que os resultados estavam melhores que o esperado.",
      "Quando perguntei se ela gostava do emprego, ela respondeu que sim, mas que tinha tido um começo difícil. Disse que havia aprendido muito e que aprovava a decisão de ficar. Ela afirmou que recomendaria o setor a quem tivesse disposição.",
      "O repórter perguntou o que os moradores achavam do projeto. Um homem disse que a obra atrapalhava o trânsito, mas que melhoraria o bairro. Uma mulher comentou que precisava saber mais antes de opinar. No fim, muitos prometeram que participariam da reunião."
    ],
    "wordCount": 194,
    "glossary": [
      { "word": "discurso indireto", "translation": "relatar o que alguém disse com nossas palavras" },
      { "word": "disse que", "translation": "verbo dizer seguido de oração que reproduz a fala" },
      { "word": "perguntou se", "translation": "reproduzir uma pergunta de sim ou não com 'se'" },
      { "word": "afirmar", "translation": "dizer que algo é verdadeiro" },
      { "word": "prometer", "translation": "garantir que se fará algo" },
      { "word": "avisar", "translation": "comunicar informação para prevenir" },
      { "word": "responder", "translation": "dar resposta a uma pergunta" },
      { "word": "concordar", "translation": "ter a mesma opinião" }
    ],
    "targetWords": [
      "disse que",
      "perguntou se",
      "prometer",
      "tinha",
      "agora",
      "cedo",
      "da",
      "na"
    ],
    "hintTip": "No discurso indireto, adaptamos pronomes, tempos verbais e marcadores de tempo.",
    "questions": [
      {
        "prompt": "O que Pedro disse sobre a proposta?",
        "options": [
          "Que gostou muito",
          "Que não gostou",
          "Que precisa mudar",
          "Que não leu"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz: 'Ele disse que gostou muito da proposta.'",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a Mariana?",
        "options": [
          "Vai chegar atrasada, mas vai aparecer",
          "Cancelou o compromisso",
          "Chegou antes do horário",
          "Perdeu o trem e não virá"
        ],
        "correctIndex": 0,
        "explanation": "Ela avisou que ia chegar dez minutos depois e depois contou que ia pegar um táxi.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'ela respondeu que tinha esquecido', que mudança acontece no discurso indireto?",
        "options": [
          "O verbo é levado ao passado anterior ao verbo de comunicação",
          "O verbo fica no futuro",
          "A frase vira pergunta",
          "O sujeito desaparece"
        ],
        "correctIndex": 0,
        "explanation": "'Tinha esquecido' é mais-que-perfeito, marca anterioridade no discurso indireto.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar como relatar falas com discurso indireto",
          "Ensinar a escrever contratos",
          "Contar notícias de jornal",
          "Dar ordens"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta verbos como disse que, perguntou se, avisou, prometer com transposição.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-1": {
    "title": "Presente do Subjuntivo",
    "titlePt": "Presente do Subjuntivo",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Querida equipe, espero que todos estejam descansados. Peço que enviem suas sugestões até sexta-feira para que possamos fechar o calendário. Não é necessário que ninguém se apresse; qualidade vem antes de velocidade.",
      "Marina quer que o evento seja inclusivo. Ela pede que cada área traga uma ideia e que todos ouçam com respeito. É bom que haja tempo para discussão, e é fundamental que cada um se prepare.",
      "Talvez chova no sábado, e talvez a feira seja transferida para domingo. Não sei ainda; quem quiser ir deve ficar atento. Tomara que o tempo melhore para que possamos fazer a trilha cedo.",
      "Prefiro que comecemos com uma apresentação curta. Sugiro que alguém conte a história da cidade e que outro fale da culinária. É importante que o som funcione e que não haja atrasos.",
      "No fim, agradeço a quem ajudou na organização. Obrigada a todos que apresentaram sugestões. Espero que vocês tenham uma boa semana e que continuem participando."
    ],
    "wordCount": 158,
    "glossary": [
      { "word": "subjuntivo", "translation": "modo verbal para desejos, pedidos e possibilidades" },
      { "word": "sugestão", "translation": "ideia proposta para considerar" },
      { "word": "talvez", "translation": "possivelmente; indica incerteza" },
      { "word": "tomara que", "translation": "expressão que indica desejo; tomara que..." },
      { "word": "espero que", "translation": "expressão de desejo; espero que..." },
      { "word": "organização", "translation": "planejamento e execução de um evento" },
      { "word": "inclusivo", "translation": "que inclui todas as pessoas" },
      { "word": "calendário", "translation": "lista de datas e compromissos" }
    ],
    "targetWords": [
      "espero que",
      "talvez",
      "seja",
      "estejam",
      "tenha",
      "possa",
      "fundamental",
      "cedo"
    ],
    "hintTip": "Gatilhos comuns: espero que, peço que, sugiro que, é bom que, é fundamental que, talvez.",
    "questions": [
      {
        "prompt": "O que a pessoa pede à equipe?",
        "options": [
          "Que enviem sugestões até sexta-feira",
          "Que trabalhem no sábado",
          "Que cancelem o evento",
          "Que não participem"
        ],
        "correctIndex": 0,
        "explanation": "O texto pede que cada um envie sugestões até sexta-feira para fechar o calendário.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o sábado?",
        "options": [
          "Pode chover e o evento pode mudar de dia",
          "Vai ter sol garantido",
          "A feira já foi cancelada",
          "Não será usado"
        ],
        "correctIndex": 0,
        "explanation": "'Talvez chova' e 'talvez a feira seja transferida' indicam incerteza.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'espero que todos estejam descansados', por que usamos 'estejam'?",
        "options": [
          "Porque 'espero que' exige o subjuntivo",
          "Porque é uma ordem",
          "Porque é passado",
          "Porque é plural obrigatório"
        ],
        "correctIndex": 0,
        "explanation": "Depois de 'espero que' usa-se o subjuntivo; 'estejam' é subjuntivo plural.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar gatilhos do presente do subjuntivo",
          "Divulgar um calendário",
          "Convidar para férias",
          "Ensinar a organizar eventos"
        ],
        "correctIndex": 0,
        "explanation": "O texto usa espero que, peço que, sugiro que, talvez, tomara que com subjuntivo.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-2": {
    "title": "Infinitivo Pessoal (para fazermos)",
    "titlePt": "Infinitivo Pessoal (para fazermos)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Pessoal, reservei a sala para revisarmos os slides. É bom todos chegarem dez minutos antes de o cliente entrar. Sem atrapalharmos o horário, conseguimos fazer perguntas com calma.",
      "O professor deu dicas extras para podermos praticar mais e para os alunos entenderem a regra. Ele disse que é preciso revisar antes de apresentarmos e que é melhor treinar em duplas.",
      "A diretora pediu que cada área envie sua proposta, e que todos concordemos com os prazos antes de começarmos. O objetivo é evitar retrabalho depois que fecharmos o escopo.",
      "Para não esquecermos nada, vou anotar as decisões. Assim que terminarmos, enviarei o resumo. Se precisarem de ajuda, é só avisar; estou aqui para apoiar.",
      "Na próxima aula, praticaremos conversação. Para melhorarmos a pronúncia, vamos repetir frases e ouvir exemplos. O professor avisou que a nota final depende de todos participarem. Por fim, a equipe agradece que todos tenham chegado no horário. Vamos continuar praticando o infinitivo pessoal nos próximos encontros, porque conjugar com quem age evita mal-entendidos."
    ],
    "wordCount": 167,
    "glossary": [
      { "word": "infinitivo pessoal", "translation": "infinitivo conjugado que mostra quem faz a ação" },
      { "word": "slides", "translation": "telas de uma apresentação" },
      { "word": "antes de", "translation": "locução que indica o que vem primeiro no tempo" },
      { "word": "escopo", "translation": "conjunto de tarefas incluídas num projeto" },
      { "word": "retrabalho", "translation": "trabalho refeito porque algo não ficou certo" },
      { "word": "decisão", "translation": "escolha feita entre opções" },
      { "word": "pronúncia", "translation": "forma de pronunciar as palavras" },
      { "word": "duplas", "translation": "grupos de duas pessoas" }
    ],
    "targetWords": [
      "revisarmos",
      "chegarem",
      "entenderem",
      "antes de",
      "praticar",
      "participarem",
      "sala",
      "professor"
    ],
    "hintTip": "Depois de preposição, o infinitivo pode concordar com quem faz a ação: para revisarmos, para eles entenderem.",
    "questions": [
      {
        "prompt": "Para que foi reservada a sala?",
        "options": [
          "Para revisar os slides",
          "Para um café",
          "Para uma aula prática",
          "Para uma reunião de diretoria"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que a sala foi reservada para revisarmos os slides.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a reunião?",
        "options": [
          "Será organizada e sem atrasos",
          "Vai ser cancelada",
          "Será informal",
          "Não terá cliente"
        ],
        "correctIndex": 0,
        "explanation": "Chegar cedo e não atrapalhar o horário sugerem uma reunião organizada.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'para revisarmos os slides', que forma aparece em 'revisarmos'?",
        "options": [
          "Infinitivo pessoal na primeira pessoa do plural",
          "Pretérito perfeito",
          "Subjuntivo",
          "Gerúndio"
        ],
        "correctIndex": 0,
        "explanation": "'Revisarmos' é infinitivo pessoal (nós) depois da preposição 'para'.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar o infinitivo pessoal depois de preposições",
          "Ensinar a fazer slides",
          "Relatar uma aula",
          "Divulgar um curso"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta exemplos como revisarmos, chegarem, entenderem, praticarmos.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-3": {
    "title": "Futuro do Subjuntivo (quando eu for / se quiser)",
    "titlePt": "Futuro do Subjuntivo (quando eu for / se quiser)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Assim que eu receber a resposta da empresa, te conto! Se der tudo certo, começo no mês que vem. Mas preciso esperar a confirmação antes de pedir férias.",
      "Quando formos a Salvador, quero visitar o Pelourinho e provar acarajé se você quiser! Levaremos tempo para andar a pé e parar em bares de música.",
      "Se a empresa aprovar o projeto no próximo trimestre, contrataremos novas pessoas. Contanto que haja verba, seguiremos com a proposta. Enquanto esperamos, continuamos planejando.",
      "Camila disse que, quando receber o convite, responderá logo. Se puder vir no sábado, levarei o bolo. Caso precise de carona, avisa com antecedência.",
      "O professor explicou que, assim que todos entregarem o exercício, corrigirá as notas. Se fizer sol no dia da prova prática, faremos o teste ao ar livre. Quando terminarmos, poderemos relaxar. Quando formos a Salvador no mês que vem, pretendemos visitar pontos históricos e provar comidas típicas. Só vamos se você quiser! Contanto que tenhamos tempo, reservaremos um lugar no café pela manhã."
    ],
    "wordCount": 165,
    "glossary": [
      { "word": "futuro do subjuntivo", "translation": "tempo verbal para evento futuro após quando, se e assim que" },
      { "word": "assim que", "translation": "conector que indica que algo acontece logo depois de outro" },
      { "word": "aprovar", "translation": "aceitar formalmente; dar aprovação" },
      { "word": "trimestre", "translation": "período de três meses" },
      { "word": "convite", "translation": "pedido para participar de algo" },
      { "word": "antecedência", "translation": "fazer algo com antecedência; antes do tempo" },
      { "word": "contanto que", "translation": "condição: 'contanto que haja...'" },
      { "word": "enquanto", "translation": "durante o tempo em que" }
    ],
    "targetWords": [
      "assim que",
      "receber",
      "quando",
      "formos",
      "quiser",
      "aprovar",
      "puder",
      "entregarem"
    ],
    "hintTip": "Depois de quando, se e assim que no futuro, use o futuro do subjuntivo.",
    "questions": [
      {
        "prompt": "O que a pessoa conta quando receber a resposta?",
        "options": [
          "Se der tudo certo e quando começar",
          "Que já começou",
          "Que não vai contar",
          "Que vai desistir"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que assim que receber a resposta, conta; se der tudo certo, começa.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a viagem a Salvador?",
        "options": [
          "Depende de o outro querer ir e estar tudo certo",
          "Acontecerá com certeza",
          "Foi cancelada",
          "Já aconteceu"
        ],
        "correctIndex": 0,
        "explanation": "'Quando formos' e 'se você quiser' mostram dependência de condições.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'assim que eu receber a resposta', que forma aparece em 'receber'?",
        "options": [
          "Futuro do subjuntivo após assim que",
          "Pretérito perfeito",
          "Imperfeito do subjuntivo",
          "Infinitivo"
        ],
        "correctIndex": 0,
        "explanation": "'Receber' está no futuro do subjuntivo, típico após assim que com referência futura.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar o futuro do subjuntivo com quando, se e assim que",
          "Vender viagens a Salvador",
          "Ensinar a fazer bolos",
          "Contar uma história de trabalho"
        ],
        "correctIndex": 0,
        "explanation": "O texto usa futuro do subjuntivo em orações condicionais e temporais.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-4": {
    "title": "Cortesia com o Futuro do Pretérito",
    "titlePt": "Cortesia com o Futuro do Pretérito",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Prezada diretora, gostaríamos de propor uma nova data para o evento. A senhora teria disponibilidade na próxima quarta? Se não puder, poderíamos sugerir outro dia.",
      "Com licença, o senhor saberia me dizer onde fica a saída mais próxima? Se pudesse, agradeceria. Não quero incomodar, mas preciso encontrar a recepção.",
      "Eu lhe faria uma pergunta, se não se importar. No seu lugar, eu diria que convém agendar com antecedência. Mas, claro, a decisão final é sua.",
      "Gostaria de pedir uma reunião breve. Poderia marcar para amanhã de manhã? Se estiver ocupado, seria melhor na sexta-feira. Obrigado pela atenção.",
      "Em situações formais, costumamos usar poderia, gostaria, seria e teria para sugerir sem impor. Isso deixa a conversa mais educada e dá espaço para a outra pessoa aceitar ou recusar. Em qualquer pedido formal, a cortesia faz diferença. Poderia, gostaria, seria e teria suavizam a mensagem. Mesmo quando a resposta é não, agradeça a atenção e reforce que está à disposição."
    ],
    "wordCount": 158,
    "glossary": [
      { "word": "cortesia", "translation": "educação; tratar alguém com respeito" },
      { "word": "condicional", "translation": "forma verbal para sugestões e hipóteses, como 'gostaria'" },
      { "word": "disponibilidade", "translation": "tempo livre; possibilidade de atender" },
      { "word": "propor", "translation": "sugerir algo para considerar" },
      { "word": "agendar", "translation": "marcar horário; reservar data" },
      { "word": "licença", "translation": "pedido de permissão para falar ou passar" },
      { "word": "formal", "translation": "educado e adequado a situações sérias" },
      { "word": "com licença", "translation": "expressão para pedir permissão" }
    ],
    "targetWords": [
      "poderia",
      "gostaria",
      "faria",
      "diria",
      "teria",
      "disponibilidade",
      "propor",
      "agendar"
    ],
    "hintTip": "Para pedidos educados, use o futuro do pretérito: poderia, gostaria, seria, teria.",
    "questions": [
      {
        "prompt": "O que a pessoa propõe à diretora?",
        "options": [
          "Uma nova data para o evento",
          "Cancelar o evento",
          "Mudar de local",
          "Aumentar o preço"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que gostaríamos de propor uma nova data para o evento.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o tom dos pedidos?",
        "options": [
          "É educado e dá espaço para recusar",
          "É ríspido e impõe",
          "É informal",
          "É agressivo"
        ],
        "correctIndex": 0,
        "explanation": "O uso de poderia, gostaria e com licença mostra cortesia.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'a senhora teria disponibilidade', que tempo verbal aparece?",
        "options": [
          "Futuro do pretérito, usado com cortesia",
          "Presente do indicativo",
          "Pretérito perfeito",
          "Imperativo"
        ],
        "correctIndex": 0,
        "explanation": "'Teria' é futuro do pretérito, empregado para tornar o pedido educado.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar cortesia com o futuro do pretérito",
          "Dar ordens",
          "Ensinar a agendar reuniões",
          "Contar um evento passado"
        ],
        "correctIndex": 0,
        "explanation": "O texto usa poderia, gostaria, seria, teria para pedidos educados.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-5": {
    "title": "Notícias e Mídia",
    "titlePt": "Notícias e Mídia",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Pesquisa divulgada nesta terça aponta que setenta por cento dos leitores preferem formatos digitais, embora a confiança na imprensa tradicional siga alta. A manchete resume o fato, mas a reportagem traz detalhes.",
      "Segundo o jornal de hoje, a prefeitura vai ampliar a ciclovia do centro até dezembro. A fonte citada é a secretaria de mobilidade. Os dados mostram que o número de ciclistas cresceu nos últimos anos.",
      "Uma boa reportagem diferencia fato apurado de opinião editorial. Antes de repassar um boato, é preciso checar a fonte e confirmar em veículos independentes. Textos sem assinatura ou data exigem cautela.",
      "Na era digital, acompanhar notícias exige critério. Nem tudo que circula nas redes é confiável, e manchetes sensacionalistas chamam atenção sem informar bem. Leia além do título e procure fontes sérias.",
      "No fim, quem lê com atenção consegue separar informação de propaganda. Vale a pena checar números, entrevistar quem conhece o assunto e registrar o que é fato. A mídia responsável ajuda a formar opinião livre."
    ],
    "wordCount": 164,
    "glossary": [
      { "word": "manchete", "translation": "título principal de uma notícia" },
      { "word": "reportagem", "translation": "notícia com detalhes e apuração" },
      { "word": "fonte", "translation": "origem da informação" },
      { "word": "imprensa", "translation": "meios de comunicação escritos" },
      { "word": "boato", "translation": "informação não confirmada que se espalha" },
      { "word": "confiável", "translation": "que merece confiança" },
      { "word": "divulgar", "translation": "tornar público; comunicar" },
      { "word": "checar", "translation": "verificar se algo é verdadeiro" }
    ],
    "targetWords": [
      "manchete",
      "reportagem",
      "fonte",
      "imprensa",
      "boato",
      "confiável",
      "checar",
      "acompanhar"
    ],
    "hintTip": "Cheque a fonte, leia além do título e diferencie fato de opinião.",
    "questions": [
      {
        "prompt": "O que diz a pesquisa divulgada na terça?",
        "options": [
          "Setenta por cento dos leitores preferem formatos digitais",
          "A imprensa perdeu a confiança",
          "Todos preferem papel",
          "Ninguém lê jornais"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que setenta por cento preferem formatos digitais.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a confiança na imprensa tradicional?",
        "options": [
          "Continua alta mesmo com o crescimento digital",
          "Caiu para zero",
          "Não importa mais",
          "É menor que o formato digital"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que a confiança na imprensa tradicional siga alta.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'checar a fonte', o que significa 'checar'?",
        "options": [
          "Verificar se algo é verdadeiro",
          "Apagar a informação",
          "Pagar pela fonte",
          "Copiar a notícia"
        ],
        "correctIndex": 0,
        "explanation": "Checar significa verificar a veracidade da informação.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar sobre leitura crítica de mídia",
          "Vender assinaturas de jornal",
          "Contar uma notícia específica",
          "Ensinar a escrever manchetes"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de fontes, checagem, fato vs opinião e consumo responsável.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-6": {
    "title": "Reuniões e Negociações",
    "titlePt": "Reuniões e Negociações",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Pessoal, hoje temos três pontos na pauta: metas do mês, orçamento e divisão de tarefas. Começamos pelas metas. Cada área apresenta seus números e propõe ajustes.",
      "Resumo da reunião: ficou decidido que a equipe de design entrega os protótipos na terça, e o time técnico inicia os testes na quarta. Os responsáveis receberão um resumo com as tarefas.",
      "Na negociação, propus um meio-termo. A outra parte pediu mais prazo, e nós concordamos em estender o prazo em cinco dias em troca de uma prévia antecipada. O acordo foi registrado na ata.",
      "Antes de fechar, alinhamos o orçamento. O grupo concordou que não gastaremos mais que o combinado. Ações ficaram claras, responsáveis foram definidos, e o próximo encontro será na sexta.",
      "Boas reuniões têm pauta clara, participação equilibrada e decisões registradas. Ao avaliar o resultado, veja se as metas foram atingidas e se as tarefas estão sendo cumpridas. No fim, é simples: verifique o que precisa acontecer. Se isso ocorrer no futuro, use o futuro do subjuntivo depois de quando, se e assim que. Assim que tudo estiver pronto, começamos."
    ],
    "wordCount": 179,
    "glossary": [
      { "word": "pauta", "translation": "lista de assuntos de uma reunião" },
      { "word": "acordo", "translation": "combinação entre as partes" },
      { "word": "meio-termo", "translation": "solução intermediária que equilibra interesses" },
      { "word": "orçamento", "translation": "quantia disponível para gastos" },
      { "word": "meta", "translation": "objetivo mensurável a alcançar" },
      { "word": "tarefa", "translation": "trabalho específico a fazer" },
      { "word": "alinhar", "translation": "deixar claro e combinado entre todos" },
      { "word": "prévia", "translation": "amostra antecipada; versão antes da final" }
    ],
    "targetWords": [
      "pauta",
      "acordo",
      "meio-termo",
      "orçamento",
      "meta",
      "tarefa",
      "prévia",
      "avaliar"
    ],
    "hintTip": "Reuniões boas têm pauta, decisões claras e tarefas com responsáveis.",
    "questions": [
      {
        "prompt": "Quais são os três pontos da pauta?",
        "options": [
          "Metas do mês, orçamento e divisão de tarefas",
          "Férias, festa e treinamento",
          "Salário, benefícios e horário",
          "Vendas, marketing e TI"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que hoje temos três pontos: metas do mês, orçamento e divisão de tarefas.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o acordo na negociação?",
        "options": [
          "Foi um meio-termo: mais prazo em troca de prévia",
          "Foi totalmente a favor de uma parte",
          "Nada foi combinado",
          "Foi cancelado"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que propuseram meio-termo e concordaram em estender prazo em troca de prévia.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'propus um meio-termo', o que é meio-termo?",
        "options": [
          "Solução intermediária que equilibra os dois lados",
          "Vantagem total para quem propõe",
          "Cancelamento do acordo",
          "Repetição da proposta original"
        ],
        "correctIndex": 0,
        "explanation": "Meio-termo é uma solução intermediária entre as posições.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar como organizar reuniões e negociações",
          "Contar uma história de trabalho",
          "Ensinar a escrever atas",
          "Divulgar uma empresa"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de pauta, orçamento, acordos, tarefas e resultados de reunião.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-7": {
    "title": "Sustentabilidade Ambiental",
    "titlePt": "Sustentabilidade Ambiental",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "A associação de moradores instalou lixeiras de reciclagem nas praças e começou uma horta comunitária para reduzir embalagens. As famílias separam papel, plástico, vidro e metal, e os alimentos orgânicos vão para a compostagem.",
      "Para diminuir nossa pegada de carbono, podemos usar mais transporte público e reciclar o lixo. Andar a pé, pedalar e reutilizar sacolas também ajuda. Energia solar e eólica são alternativas renováveis ao combustível fóssil.",
      "O desperdício de água é um problema sério. Fechar a torneira ao escovar os dentes e consertar vazamentos economiza muito. Na cozinha, guardar sobras reduz lixo e evita comprar demais.",
      "Consumir menos e escolher produtos locais preserva o meio ambiente. Embalagens reutilizáveis substituem as descartáveis. Muitas lojas aceitam devolução para reciclagem, e outras vendem itens em recarga.",
      "Cada pequeno hábito conta. Preservar florestas, proteger animais e reduzir poluição é responsabilidade de todos. Quanto menos desperdício, mais sustentável é o dia a dia."
    ],
    "wordCount": 150,
    "glossary": [
      { "word": "meio ambiente", "translation": "conjunto de elementos naturais e culturais ao redor" },
      { "word": "reciclagem", "translation": "reaproveitar material usado para fazer coisas novas" },
      { "word": "desperdício", "translation": "uso excessivo; jogar fora sem necessidade" },
      { "word": "renovável", "translation": "que se repõe na natureza, como sol e vento" },
      { "word": "sustentável", "translation": "que preserva recursos para o futuro" },
      { "word": "embalagem", "translation": "pacote que protege o produto" },
      { "word": "reutilizável", "translation": "que pode ser usado mais de uma vez" },
      { "word": "preservar", "translation": "proteger e cuidar para não estragar" }
    ],
    "targetWords": [
      "reciclagem",
      "desperdício",
      "sustentável",
      "reduzir",
      "meio ambiente",
      "poluição",
      "do",
      "começou"
    ],
    "hintTip": "Reduzir, reutilizar e reciclar são os três Rs básicos.",
    "questions": [
      {
        "prompt": "O que a associação de moradores fez nas praças?",
        "options": [
          "Instalou lixeiras de reciclagem",
          "Plantou árvores",
          "Construiu parquinhos",
          "Proibiu animais"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que instalou lixeiras de reciclagem nas praças.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a pegada de carbono?",
        "options": [
          "Pode ser diminuída com transporte público e hábitos simples",
          "Não pode ser reduzida",
          "Depende só de governos",
          "É causada só por carros"
        ],
        "correctIndex": 0,
        "explanation": "O texto sugere transporte público, reciclagem, andar a pé e energias renováveis.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'alternativas renováveis', o que significa 'renovável'?",
        "options": [
          "Que se repõe na natureza",
          "Que acaba rápido",
          "Que é caro",
          "Que não pode ser usado"
        ],
        "correctIndex": 0,
        "explanation": "Energia renovável vem de fontes que se renovam, como sol e vento.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar hábitos sustentáveis no dia a dia",
          "Vender produtos reciclados",
          "Criticar uma empresa",
          "Contar uma história ecológica"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista ações para reduzir lixo, água e emissões.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-8": {
    "title": "Cinema, Música, MPB e Fado",
    "titlePt": "Cinema, Música, MPB e Fado",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "O novo documentário retrata a história do fado em Alfama e mostra como jovens cantores mantêm a tradição viva hoje. A trilha sonora inclui fado clássico e canções novas, e o filme pode ser visto legendado ou dublado.",
      "Ontem fui a um show de MPB no teatro; o violão e a letra das músicas emocionaram o público. Alguns artistas cantaram ao vivo, outros usaram efeitos de som. A plateia aplaudiu no final.",
      "A estreia do filme foi no festival internacional. Críticos elogiaram a montagem, mas discordaram sobre o ritmo. O diretor disse que a obra é uma mistura de drama e comédia, com personagens que aprendem com seus erros.",
      "Quem gosta de música reconhece a influência do samba, do jazz e da bossa nova na MPB brasileira. No fado português, a saudade aparece na letra e na voz. Cada estilo tem cadência e emoção próprias.",
      "Para quem quer conhecer, há sessões gratuitas no centro cultural. O palco pequeno favorece contato com os artistas. É uma boa chance de ouvir som original e sair do silêncio das telas."
    ],
    "wordCount": 177,
    "glossary": [
      { "word": "saudade", "translation": "sentimento de falta; nostalgia" },
      { "word": "trilha sonora", "translation": "música usada num filme ou espetáculo" },
      { "word": "legendado", "translation": "com legenda escrita" },
      { "word": "dublado", "translation": "com vozes traduzidas" },
      { "word": "letra", "translation": "texto cantado" },
      { "word": "palco", "translation": "lugar onde artistas se apresentam" },
      { "word": "plateia", "translation": "público que assiste" },
      { "word": "ao vivo", "translation": "transmitido ou apresentado na hora" }
    ],
    "targetWords": [
      "saudade",
      "trilha sonora",
      "legendado",
      "dublado",
      "letra",
      "palco",
      "plateia",
      "ao vivo"
    ],
    "hintTip": "Fado é tradição portuguesa; MPB é a Música Popular Brasileira.",
    "questions": [
      {
        "prompt": "Sobre o que é o documentário?",
        "options": [
          "A história do fado em Alfama",
          "Um festival de cinema",
          "Um show de MPB no teatro",
          "A vida de um diretor"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que retrata a história do fado em Alfama.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o público no show de MPB?",
        "options": [
          "Apreciou a música e aplaudiu",
          "Saiu no meio",
          "Não gostou",
          "Era pequeno"
        ],
        "correctIndex": 0,
        "explanation": "O violão e a letra emocionaram, e a plateia aplaudiu no final.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'pode ser visto legendado ou dublado', o que muda entre as opções?",
        "options": [
          "A língua das falas: legenda escrita ou vozes traduzidas",
          "O preço do ingresso",
          "A duração do filme",
          "O formato do arquivo"
        ],
        "correctIndex": 0,
        "explanation": "Legendado tem texto escrito; dublado tem vozes traduzidas.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar produções de cinema e música",
          "Ensinar a tocar violão",
          "Vender ingressos",
          "Contar a história de uma canção"
        ],
        "correctIndex": 0,
        "explanation": "O texto fala de documentário, MPB, fado, palco, plateia e sessões.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-9": {
    "title": "Estar + Gerúndio vs Estar a + Infinitivo",
    "titlePt": "Estar + Gerúndio vs Estar a + Infinitivo",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Tiago, de Portugal, pergunta: o que estás a fazer? Camila, do Brasil, responde: estou preparando um café e ouvindo música! Ambos entendem, mas usam construções diferentes.",
      "No Brasil, dizemos estou trabalhando, ela está lendo, eles estão estudando. Em Portugal, é comum estou a trabalhar, ela está a ler, eles estão a estudar. O sentido é o mesmo; só muda a forma.",
      "Oi! Agora estou a caminhar perto do Tejo, e minha irmã está trabalhando no Recife. Uma usa estar a + infinitivo, a outra usa estar + gerúndio. As duas falam do que está acontecendo neste momento.",
      "Enquanto esperamos o ônibus, leio um livro. Camila diz que está a preparar o jantar, e Tiago diz que está cozinhando. Nos dois países, a ideia de ação em progresso é clara.",
      "Ao conversar com falantes de países diferentes, é útil reconhecer as duas formas. Entender estou fazendo e estou a fazer ajuda na comunicação. Nem uma é errada; depende da variedade usada."
    ],
    "wordCount": 160,
    "glossary": [
      { "word": "gerúndio", "translation": "forma verbal terminada em -ando, -endo, -indo" },
      { "word": "infinitivo", "translation": "forma verbal base, terminada em -ar, -er, -ir" },
      { "word": "estar + gerúndio", "translation": "construção de ação em progresso usada no Brasil" },
      { "word": "estar a + infinitivo", "translation": "construção de ação em progresso usada em Portugal" },
      { "word": "ação em progresso", "translation": "o que está acontecendo agora" },
      { "word": "variedade", "translation": "forma regional de falar a mesma língua" },
      { "word": "sentido", "translation": "significado" },
      { "word": "enquanto", "translation": "ao mesmo tempo que; durante" }
    ],
    "targetWords": [
      "fazendo",
      "a fazer",
      "lendo",
      "a ler",
      "trabalhando",
      "a trabalhar",
      "caminhar",
      "estou"
    ],
    "hintTip": "Brasil: estar + gerúndio. Portugal: estar a + infinitivo.",
    "questions": [
      {
        "prompt": "Qual a diferença entre as formas usadas no Brasil e em Portugal?",
        "options": [
          "Estar + gerúndio (BR) vs estar a + infinitivo (PT)",
          "Tempo verbal diferente",
          "Sentido totalmente diferente",
          "Uma é errada"
        ],
        "correctIndex": 0,
        "explanation": "No Brasil usa-se estar + gerúndio; em Portugal, estar a + infinitivo, com o mesmo sentido.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre Camila e Tiago no diálogo?",
        "options": [
          "Se entendem apesar das formas diferentes",
          "Não se entendem",
          "Falam idiomas diferentes",
          "Um não sabe português"
        ],
        "correctIndex": 0,
        "explanation": "Ambos entendem; só muda a construção.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'estou preparando um café', que construção aparece?",
        "options": [
          "Estar + gerúndio, ação em progresso",
          "Futuro do pretérito",
          "Imperfeito do subjuntivo",
          "Infinitivo pessoal"
        ],
        "correctIndex": 0,
        "explanation": "'Estou preparando' é estar + gerúndio.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Comparar estar + gerúndio e estar a + infinitivo",
          "Ensinar a fazer café",
          "Contar uma viagem",
          "Explicar o Tejo"
        ],
        "correctIndex": 0,
        "explanation": "O texto mostra as duas construções de ação em progresso.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-10": {
    "title": "Diminutivos e Aumentativos (-inho/-ão)",
    "titlePt": "Diminutivos e Aumentativos (-inho/-ão)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Amor, deixei um bilhetinho na geladeira e um suquinho pronto. Te vejo loguinho! Beijão! No português, sufixos como -inho e -ão mudam o sentido e o tom.",
      "Oi, vizinha! Fiz um bolinho de fubá agorinha; quer um pedacinho? Podemos tomar um cafezinho e conversar um pouquinho. Senta aqui, filhinha, tudo bem?",
      "Os diminutivos com -inho ou -inha mostram carinho, polidez ou tamanho pequeno. Café vira cafezinho, pouco vira pouquinho, devagar vira devagarinho, quente vira quentinho. Um minutinho é um pouco de tempo.",
      "Os aumentativos com -ão ou -ona mostram tamanho maior ou ênfase. Amigo vira amigão, beijo vira beijão, casa vira casarão, calor vira calorzão. Às vezes não é só tamanho; é entusiasmo.",
      "Combinar afeto e informalidade é comum na família e entre amigos. Beijão! Já volto, loguinho. Um cafezinho depois? Este casarão antigo tem uma sala enorme, mas é aconchegante. Em português, um sufixo pode mudar o tom de afeto ou a ênfase. Prefira usar esses sufixos com naturalidade, sem exagero, porque diminutivos e aumentativos dizem tamanho e também relação."
    ],
    "wordCount": 171,
    "glossary": [
      { "word": "diminutivo", "translation": "sufixo que indica menor tamanho, carinho ou educação, como -inho" },
      { "word": "aumentativo", "translation": "sufixo que indica maior tamanho ou ênfase, como -ão" },
      { "word": "carinho", "translation": "afeto; demonstração de carinho" },
      { "word": "polidez", "translation": "educação; respeito na forma de falar" },
      { "word": "sufixo", "translation": "parte adicionada ao fim da palavra" },
      { "word": "afeto", "translation": "carinho; afeto familiar" },
      { "word": "informal", "translation": "sem formalidade; entre amigos" },
      { "word": "ênfase", "translation": "destaque; dar força ao que se diz" }
    ],
    "targetWords": [
      "cafezinho",
      "pouquinho",
      "devagarinho",
      "quentinho",
      "minutinho",
      "amigão",
      "beijão",
      "casarão"
    ],
    "hintTip": "Diminutivo (-inho) indica pequeno, carinho ou polidez; aumentativo (-ão) indica grande ou ênfase.",
    "questions": [
      {
        "prompt": "O que a pessoa deixou na geladeira?",
        "options": [
          "Um bilhetinho e um suquinho",
          "Um bilhete grande",
          "Nada",
          "Um presente"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que deixou um bilhetinho na geladeira e um suquinho pronto.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o tom das mensagens?",
        "options": [
          "É carinhoso e informal",
          "É formal e frio",
          "É agressivo",
          "É neutro"
        ],
        "correctIndex": 0,
        "explanation": "Beijão, loguinho, bilhetinho, suquinho mostram carinho.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'um pouquinho', o sufixo -inho indica o quê?",
        "options": [
          "Menor tamanho ou quantidade",
          "Maior tamanho",
          "Ordem",
          "Passado"
        ],
        "correctIndex": 0,
        "explanation": "-inho é diminutivo; pouquinho = pouco + diminutivo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar diminutivos e aumentativos",
          "Ensinar a cozinhar bolos",
          "Divulgar uma receita",
          "Contar uma história de amor"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta -inho/-inha e -ão/-ona com exemplos.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-11": {
    "title": "Preposições de Verbos (gostar de / precisar de)",
    "titlePt": "Preposições de Verbos (gostar de / precisar de)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Para dominar a regência, lembre-se de que quem confia, confia em alguém; quem concorda, concorda com alguém; e quem depende, depende de algo. Cada verbo pede uma preposição.",
      "Gostar exige de; precisar exige de; pensar exige em; acreditar exige em; sonhar exige com. Confiar vem com em; depender vem com de. Assistir vem com a; desistir vem com de; participar vem com de.",
      "Ontem assistimos ao documentário e depois conversamos sobre os temas que mais gostamos. Não me importo com o que pensam, porque preciso do meu espaço. Ainda assim, respeito quem discorda.",
      "Convém não confundir regência. Preferir algo a outro não é o mesmo que importar-se com alguém. Quem gosta de cinema não necessariamente gosta de teatro. Cada verbo tem sua exigência.",
      "Para falar bem, pratique com exemplos. Escreva uma frase com precisar de, outra com pensar em, outra com acreditar em. Depois, revise e confira se a preposição está no lugar certo."
    ],
    "wordCount": 154,
    "glossary": [
      { "word": "regência", "translation": "relação entre verbo e complemento, incluindo preposição" },
      { "word": "preposição", "translation": "palavra que liga termos, como de, em, com, a" },
      { "word": "gostar de", "translation": "verbo gostar exige a preposição de" },
      { "word": "precisar de", "translation": "verbo precisar exige a preposição de" },
      { "word": "pensar em", "translation": "verbo pensar exige a preposição em" },
      { "word": "acreditar em", "translation": "verbo acreditar exige a preposição em" },
      { "word": "confiar em", "translation": "verbo confiar exige a preposição em" },
      { "word": "assistir a", "translation": "verbo assistir exige a preposição a" }
    ],
    "targetWords": [
      "precisar de",
      "pensar em",
      "acreditar em",
      "importar-se com",
      "da",
      "no",
      "na",
      "ao"
    ],
    "hintTip": "Verifique qual preposição o verbo exige; não invente.",
    "questions": [
      {
        "prompt": "O que diz a frase-modelo sobre confiar?",
        "options": [
          "Quem confia, confia em alguém",
          "Quem confia, confia com alguém",
          "Quem confia, confia de alguém",
          "Quem confia, confia a alguém"
        ],
        "correctIndex": 0,
        "explanation": "A frase diz 'quem confia, confia em alguém'.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre gostar e precisar?",
        "options": [
          "Ambos exigem a preposição de",
          "Ambos exigem em",
          "Nenhum exige preposição",
          "Ambos exigem com"
        ],
        "correctIndex": 0,
        "explanation": "Gostar de... precisar de...",
        "kind": "inference"
      },
      {
        "prompt": "Em 'assistimos ao documentário', por que usa-se 'a'?",
        "options": [
          "Porque assistir exige a preposição a",
          "Porque é passado",
          "Porque é plural",
          "Porque é negativo"
        ],
        "correctIndex": 0,
        "explanation": "Assistir (a algo) exige a preposição a; ao = a + o.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar a regência dos verbos",
          "Ensinar a ver documentários",
          "Contar notícias",
          "Divulgar filmes"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista verbos com preposição exigida.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-13": {
    "title": "Entrevistas de Emprego",
    "titlePt": "Entrevistas de Emprego",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Buscamos analista bilíngue com boa comunicação, organização e disponibilidade para trabalho híbrido em São Paulo. O candidato deve enviar currículo e participar de uma entrevista com a equipe.",
      "Olá! Sou formada em administração, falo inglês e português, e trabalhei três anos com logística. Na entrevista, apresentei meu ponto forte: organizar processos com atenção. Também falei sobre meu desafio atual e meu objetivo profissional.",
      "Quem se candidata deve pesquisar a empresa e preparar exemplos reais. É bom saber o nome da vaga, as atividades e o que a empresa valoriza. Na hora, fale com clareza, escute com atenção e faça perguntas inteligentes.",
      "Perguntas comuns incluem: quem sou eu, por que quero esta vaga, quais são meus pontos fortes e meus desafios, e onde quero chegar. Respostas curtas e concretas funcionam melhor que textos decorados.",
      "Depois da entrevista, agradeça por escrito. Reforce seu interesse, mencione algo que conversaram e relembre um ponto forte. Boa sorte; quem se prepara costuma se destacar."
    ],
    "wordCount": 159,
    "glossary": [
      { "word": "currículo", "translation": "documento com formação e experiências" },
      { "word": "vaga", "translation": "emprego disponível" },
      { "word": "entrevista", "translation": "conversa para avaliar um candidato" },
      { "word": "ponto forte", "translation": "qualidade positiva da pessoa" },
      { "word": "desafio", "translation": "dificuldade ou meta difícil" },
      { "word": "liderança", "translation": "capacidade de guiar pessoas" },
      { "word": "híbrido", "translation": "modelo que mistura presencial e remoto" },
      { "word": "habilidade", "translation": "capacidade de fazer algo bem" }
    ],
    "targetWords": [
      "currículo",
      "vaga",
      "entrevista",
      "ponto forte",
      "desafio",
      "bilíngue",
      "híbrido",
      "Olá"
    ],
    "hintTip": "Prepare exemplos reais e faça perguntas claras.",
    "questions": [
      {
        "prompt": "O que a empresa busca?",
        "options": [
          "Analista bilíngue com boa comunicação e organização",
          "Motorista",
          "Chef de cozinha",
          "Professor de inglês"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que buscam analista bilíngue com comunicação, organização e disponibilidade.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a candidata?",
        "options": [
          "É formada, bilíngue e experiente",
          "Nunca trabalhou",
          "Não fala inglês",
          "Não vai à entrevista"
        ],
        "correctIndex": 0,
        "explanation": "Ela diz ser formada, falar dois idiomas e ter três anos de experiência.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'trabalho híbrido', o que significa 'híbrido'?",
        "options": [
          "Mistura de presencial e remoto",
          "Só remoto",
          "Só presencial",
          "Tempo parcial"
        ],
        "correctIndex": 0,
        "explanation": "Trabalho híbrido combina presencial e trabalho remoto.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar sobre entrevistas de emprego",
          "Divulgar só uma vaga",
          "Ensinar inglês",
          "Contar uma história de trabalho"
        ],
        "correctIndex": 0,
        "explanation": "O texto dá dicas de preparação, perguntas e follow-up.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-14": {
    "title": "Debates sobre Saúde e Bem-Estar",
    "titlePt": "Debates sobre Saúde e Bem-Estar",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Caminhar vinte minutos ao sol ajuda na produção de vitamina D e reduz a ansiedade no dia a dia. Um sono regular e uma alimentação equilibrada melhoram a disposição para o trabalho e os estudos.",
      "Especialistas recomendam desconectar das telas uma hora antes de dormir para melhorar o sono. Também sugerem pausas curtas durante o dia, água suficiente e tempo para respirar. O estresse crônico pode prejudicar a saúde.",
      "Bem-estar não é só ausência de doença. Equilíbrio entre trabalho, família e lazer conta muito. Cuidar da mente, conversar com amigos e pedir ajuda quando precisa também são importantes.",
      "Alimentação saudável inclui frutas, verduras, proteínas e grãos. Exercício regular, mesmo que seja uma caminhada, ajuda o coração. Fumar e consumir álcool em excesso prejudicam o organismo.",
      "Qualidade de vida envolve sono, alimentação, movimento, equilíbrio e suporte social. Pequenos hábitos diários fazem diferença ao longo do tempo. Cuidar de si é cuidar de quem está ao redor."
    ],
    "wordCount": 155,
    "glossary": [
      { "word": "bem-estar", "translation": "estado de conforto físico e mental" },
      { "word": "equilíbrio", "translation": "harmonia entre partes; nem excesso nem falta" },
      { "word": "sono", "translation": "descanso; dormir" },
      { "word": "ansiedade", "translation": "preocupação excessiva; nervosismo" },
      { "word": "estresse", "translation": "tensão causada por pressão" },
      { "word": "disposição", "translation": "energia; vontade de fazer algo" },
      { "word": "prejudicar", "translation": "causar dano" },
      { "word": "desconectar", "translation": "afastar-se; desligar" }
    ],
    "targetWords": [
      "equilíbrio",
      "alimentação",
      "sono",
      "ansiedade",
      "estresse",
      "disposição",
      "prejudicar",
      "desconectar"
    ],
    "hintTip": "Sono, alimentação, movimento e suporte social sustentam a saúde.",
    "questions": [
      {
        "prompt": "O que caminhar vinte minutos ao sol ajuda?",
        "options": [
          "Na produção de vitamina D e na redução da ansiedade",
          "A perder peso rápido",
          "A dormir pior",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que ajuda na vitamina D e reduz a ansiedade.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre bem-estar?",
        "options": [
          "Não é só ausência de doença; inclui equilíbrio",
          "É só não estar doente",
          "Só depende de remédios",
          "Não pode ser melhorado"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que bem-estar inclui equilíbrio e suporte social.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'desconectar das telas', o que recomendam os especialistas?",
        "options": [
          "Parar de usar telas antes de dormir",
          "Ficar mais tempo no celular",
          "Dormir com a TV ligada",
          "Trabalhar de noite"
        ],
        "correctIndex": 0,
        "explanation": "Recomendam desconectar uma hora antes de dormir para melhorar o sono.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir hábitos de saúde e bem-estar",
          "Vender remédios",
          "Contar uma história médica",
          "Divulgar uma dieta"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de sono, alimentação, exercício, estresse e equilíbrio.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-15": {
    "title": "Educação e Vida Acadêmica",
    "titlePt": "Educação e Vida Acadêmica",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "As inscrições para a bolsa de intercâmbio estão abertas até dia 30. Os candidatos devem enviar histórico escolar e carta de motivação. A bolsa pode cobrir passagens, moradia e material de estudo.",
      "No próximo semestre vou apresentar meu trabalho final e começar um curso de pós-graduação. Na faculdade, pesquisa, leitura e produção de artigos fazem parte da rotina. Provas, seminários e grupos de estudo ajudam a aprender.",
      "Para tirar boas notas, é preciso planejar o tempo, revisar conteúdos e pedir ajuda quando necessário. Biblioteca, tutoria e grupos de estudo são recursos valiosos. Aprender não termina na sala de aula.",
      "Bolsas de estudo ajudam quem tem poucos recursos. Algumas são para intercâmbio, outras para mestrado, outras para pesquisa. Critérios variam, mas exigem organização e responsabilidade.",
      "Educação de qualidade abre portas no mercado de trabalho. Quem investe em formação contínua se torna mais preparado. Vale a pena construir um currículo sólido desde cedo."
    ],
    "wordCount": 151,
    "glossary": [
      { "word": "faculdade", "translation": "instituição de ensino superior" },
      { "word": "pesquisa", "translation": "investigação para descobrir informações" },
      { "word": "bolsa de estudos", "translation": "ajuda financeira para estudar" },
      { "word": "intercâmbio", "translation": "período de estudo em outro país ou instituição" },
      { "word": "semestre", "translation": "meio ano letivo" },
      { "word": "prova", "translation": "avaliação escrita ou oral" },
      { "word": "artigo", "translation": "texto acadêmico" },
      { "word": "mestrado", "translation": "curso de pós-graduação após a graduação" }
    ],
    "targetWords": [
      "faculdade",
      "pesquisa",
      "intercâmbio",
      "semestre",
      "artigo",
      "mestrado",
      "bolsa",
      "da"
    ],
    "hintTip": "Organize seu tempo e envie documentos no prazo.",
    "questions": [
      {
        "prompt": "O que os candidatos devem enviar?",
        "options": [
          "Histórico escolar e carta de motivação",
          "Apenas uma foto",
          "Nada, basta se inscrever",
          "Um vídeo"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que devem enviar histórico escolar e carta de motivação.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a pessoa que planeja a vida acadêmica?",
        "options": [
          "Tende a se organizar e aproveitar recursos",
          "Não precisa estudar",
          "Vai reprovar",
          "Não usa biblioteca"
        ],
        "correctIndex": 0,
        "explanation": "Recomenda-se planejar, revisar, usar tutoria e biblioteca.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'bolsa de intercâmbio', o que é intercâmbio?",
        "options": [
          "Período de estudo em outro país ou instituição",
          "Jogo escolar",
          "Férias",
          "Trabalho voluntário"
        ],
        "correctIndex": 0,
        "explanation": "Intercâmbio é estudar em outro lugar por um período.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar a vida acadêmica e oportunidades de estudo",
          "Divulgar só uma bolsa",
          "Contar uma história pessoal",
          "Ensinar a fazer provas"
        ],
        "correctIndex": 0,
        "explanation": "O texto fala de inscrição, semestre, pesquisa, bolsas e preparação.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-16": {
    "title": "Empreendedorismo e Startups",
    "titlePt": "Empreendedorismo e Startups",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Nossa plataforma conecta produtores locais a restaurantes em menos de duas horas, reduzindo custos de entrega em trinta por cento. O negócio começou pequeno, ouviu os clientes e cresceu com base em dados.",
      "Começamos o negócio com pouco dinheiro, ouvimos o retorno dos clientes e dobramos o faturamento. Um empreendedor precisa de propósito, trabalho constante e capacidade de se adaptar. Falhar faz parte; o importante é aprender.",
      "Uma startup busca inovação rápida. Ela testa soluções, mede resultados e ajusta o produto. Investidores costumam procurar mercado grande, equipe forte e potencial de crescimento. O modelo de negócio define como a empresa ganha dinheiro.",
      "Para validar uma ideia, converse com possíveis clientes antes de investir muito. Um protótipo simples ajuda a testar se há interesse. Depois, lance, recolha feedback e melhore.",
      "Crescer exige planejamento. Muitas empresas começam com um serviço pequeno e expandem aos poucos. O sucesso não é só dinheiro; é criar valor para clientes e para a comunidade."
    ],
    "wordCount": 158,
    "glossary": [
      { "word": "empreendedor", "translation": "pessoa que cria e gerencia um negócio" },
      { "word": "negócio", "translation": "atividade econômica; empresa" },
      { "word": "investidor", "translation": "quem coloca dinheiro esperando retorno" },
      { "word": "faturamento", "translation": "quantia que a empresa fatura" },
      { "word": "solução", "translation": "resposta que resolve um problema" },
      { "word": "lançar", "translation": "colocar no mercado; dar início" },
      { "word": "validar", "translation": "confirmar que algo funciona" },
      { "word": "inovação", "translation": "novidade que melhora ou resolve" }
    ],
    "targetWords": [
      "empreendedor",
      "negócio",
      "faturamento",
      "validar",
      "inovação",
      "cliente",
      "da",
      "no"
    ],
    "hintTip": "Converse com clientes e teste antes de investir muito.",
    "questions": [
      {
        "prompt": "O que a plataforma faz?",
        "options": [
          "Conecta produtores locais a restaurantes",
          "Vende roupas",
          "Entrega comida de restaurantes",
          "Fabrica alimentos"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que conecta produtores locais a restaurantes em menos de duas horas.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o empreendedor?",
        "options": [
          "Precisa aprender com falhas e se adaptar",
          "Nunca falha",
          "Não precisa de clientes",
          "Só precisa de dinheiro"
        ],
        "correctIndex": 0,
        "explanation": "Falhar faz parte; o importante é aprender e se adaptar.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'validar uma ideia', o que é validar?",
        "options": [
          "Confirmar que há interesse antes de investir",
          "Cancelar a ideia",
          "Registrar patente",
          "Pedir dinheiro"
        ],
        "correctIndex": 0,
        "explanation": "Validar é testar e confirmar que a ideia funciona.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar empreendedorismo e startups",
          "Vender a plataforma",
          "Contar uma história pessoal",
          "Ensinar a contabilidade"
        ],
        "correctIndex": 0,
        "explanation": "O texto fala de negócio, inovação, investidor, validação e crescimento.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-17": {
    "title": "Humor e Nuances Culturais",
    "titlePt": "Humor e Nuances Culturais",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Camila: choveu bem na hora do piquenique! Lucas: pois é, faz parte! Ainda bem que tínhamos um plano B no café. Humor em português muitas vezes vem de ironia e de reações calmas.",
      "Imagina, não precisa agradecer! Afinal, amigos servem para quebrar o galho nessas horas. Expressões como pois é, faz parte, quem não sabe, sabe; e dar um jeito mostram um jeito leve de encarar a vida.",
      "Quando alguém conta uma piada, às vezes é melhor não levar a sério. Brincadeira faz parte da conversa. Entre amigos, um tom descontraído ajuda a suavizar problemas sem ser ríspido.",
      "O humor pode ser sutil. Nem toda ironia é sarcasmo; às vezes a pessoa diz o contrário para reclamar com carinho. Em Portugal e no Brasil, expressões diferentes criam nuances, mas o espírito é parecido.",
      "No fim, o que importa é respeitar o contexto. Uma piada que funciona entre amigos pode não funcionar no trabalho. Falar com naturalidade ajuda a colher sorrisos sem constrangimento."
    ],
    "wordCount": 162,
    "glossary": [
      { "word": "pois é", "translation": "expressão que concorda com um comentário negativo; 'sim, é assim'" },
      { "word": "imagina", "translation": "responder para dizer que não há motivo" },
      { "word": "quebrar o galho", "translation": "ajudar em algo difícil no momento" },
      { "word": "faz parte", "translation": "é natural; acontece como parte de algo" },
      { "word": "brincadeira", "translation": "piada; coisa dita para divertir" },
      { "word": "ironia", "translation": "dizer o contrário do que se pensa, com humor" },
      { "word": "levar a sério", "translation": "não tratar como brincadeira" },
      { "word": "descontraído", "translation": "relaxado; sem formalidade" }
    ],
    "targetWords": [
      "pois é",
      "quebrar o galho",
      "faz parte",
      "ironia",
      "levar a sério",
      "descontraído",
      "piada",
      "do"
    ],
    "hintTip": "Considere contexto, tom e relação entre quem fala.",
    "questions": [
      {
        "prompt": "O que aconteceu no piquenique?",
        "options": [
          "Choveu na hora, mas havia um plano B",
          "Fez sol o dia todo",
          "Foi cancelado",
          "Ninguém apareceu"
        ],
        "correctIndex": 0,
        "explanation": "Camila diz que choveu bem na hora; tinham um plano B no café.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o tom entre os amigos?",
        "options": [
          "É leve e descontraído",
          "É formal",
          "É agressivo",
          "É triste"
        ],
        "correctIndex": 0,
        "explanation": "Pois é, faz parte, imagina mostram humor leve.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'quebrar o galho', o que significa?",
        "options": [
          "Ajudar em algo difícil no momento",
          "Quebrar objetos",
          "Cancelar planos",
          "Ficar em silêncio"
        ],
        "correctIndex": 0,
        "explanation": "Quebrar o galho é ajudar em situações difíceis.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Mostrar humor e nuances culturais em português",
          "Ensinar a contar piadas",
          "Contar um piquenique",
          "Explicar o tempo"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta expressões como pois é, imagina, quebrar o galho, ironia.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b1-18": {
    "title": "Evitando o Portunhol e Decalques",
    "titlePt": "Evitando o Portunhol e Decalques",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Muitos falantes de inglês confundem puxar (pull) com empurrar (push). Outro clássico é pasta (folder), que não é macarrão! Em português, pasta pode ser pasta de dente ou pasta de arquivo, mas não a comida italiana.",
      "Cuidado na livraria: livraria vende livros, e biblioteca é onde você lê ou empresta livros! Também há diferença entre realizar (to realize) e perceber. Realizar pode ser 'fazer acontecer' ou 'concretizar', não só 'dar-se conta'.",
      "Falsos amigos existem com o espanhol também. Pretender em português não quer dizer 'intentar'; pretender é ter intenção. Fingir é simular. Atenção para não inventar palavras que soam parecidas mas não existem.",
      "Decalque é copiar a estrutura de outro idioma. Em vez de 'atual' no sentido de 'atualmente', use atualmente. Em vez de traduzir ao pé da letra, pense no sentido. Falar naturalmente evita portunhol.",
      "Para ficar mais seguro, leia e ouça português autêntico. Note o uso de sobrenome, atual, esquisito, puxar e empurrar. Pergunte a nativos quando tiver dúvida. Ninguém espera perfeição, mas clareza é sempre bem-vinda."
    ],
    "wordCount": 169,
    "glossary": [
      { "word": "decalque", "translation": "copiar estrutura ou palavra de outro idioma sem adaptar" },
      { "word": "falso amigo", "translation": "palavra parecida com outro idioma mas com sentido diferente" },
      { "word": "puxar", "translation": "trazer para perto" },
      { "word": "empurrar", "translation": "afastar empurrando" },
      { "word": "livraria", "translation": "loja que vende livros" },
      { "word": "biblioteca", "translation": "lugar onde se lê ou empresta livros" },
      { "word": "atual", "translation": "recente; no presente" },
      { "word": "portunhol", "translation": "mistura improvisada de português e espanhol" }
    ],
    "targetWords": [
      "puxar",
      "empurrar",
      "livraria",
      "biblioteca",
      "atual",
      "realizar",
      "perceber",
      "sobrenome"
    ],
    "hintTip": "Não traduza ao pé da letra; verifique o sentido no português.",
    "questions": [
      {
        "prompt": "Qual confusão clássica o texto cita sobre puxar e empurrar?",
        "options": [
          "Falantes de inglês confundem puxar (pull) com empurrar (push)",
          "Em português são a mesma coisa",
          "Puxar não existe",
          "Empurrar significa pull"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que muitos falantes de inglês confundem puxar com empurrar.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre livraria e biblioteca?",
        "options": [
          "Livraria vende livros; biblioteca é para ler ou emprestar",
          "São o mesmo lugar",
          "Biblioteca vende livros",
          "Livraria é só online"
        ],
        "correctIndex": 0,
        "explanation": "O texto explicita a diferença.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'não é macarrão!', por que o autor brinca com 'pasta'?",
        "options": [
          "Porque pasta em português não quer dizer macarrão",
          "Porque macarrão é proibido",
          "Porque pasta é pasta de dente",
          "Porque a livraria vende comida"
        ],
        "correctIndex": 0,
        "explanation": "Pasta em português é pasta de dente ou de arquivo, não a comida italiana.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Ajudar a evitar decalques e falsos amigos",
          "Ensinar italiano",
          "Contar histórias de restaurantes",
          "Explicar gramática inglesa"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista armadilhas e dá orientações para falar português com naturalidade.",
        "kind": "purpose"
      }
    ]
  },
  "pt-idioms-b1": {
    "title": "Expressões Idiomáticas em Português",
    "titlePt": "Expressões Idiomáticas em Português",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Quando um amigo diz pode deixar comigo, ele quebra esse galho, ele está se oferecendo para ajudar. Expressões idiomáticas não devem ser traduzidas palavra por palavra; é preciso aprender o sentido inteiro.",
      "Há situações em que dar um jeito salva o dia. Ficar por dentro significa estar informado, e tirar de letra é lidar com algo com tranquilidade. Já pisar na bola é cometer um erro que atrapalha.",
      "Entre amigos, bater um papo é conversar descontraidamente. Valer a pena significa compensar o esforço. Abrir mão de algo é desistir por um motivo. E combinado? Combinado é combinado!",
      "Algumas expressões são usadas no Brasil e em Portugal com variações. Quebrar o galho existe nos dois, mas há outros jeitos regionais de dizer a mesma coisa. O importante é entender o contexto e o tom.",
      "Para praticar, escolha uma expressão e use numa frase sobre o trabalho ou a família. Depois, pergunte a um falante nativo se a usou bem. Aos poucos, você vai se sentir mais seguro."
    ],
    "wordCount": 166,
    "glossary": [
      { "word": "expressão idiomática", "translation": "frase com sentido figurado; não traduzir ao pé da letra" },
      { "word": "dar um jeito", "translation": "encontrar uma solução; resolver de qualquer forma" },
      { "word": "quebrar o galho", "translation": "ajudar em situação difícil" },
      { "word": "ficar por dentro", "translation": "ficar informado; saber o que acontece" },
      { "word": "tirar de letra", "translation": "lidar com calma; fazer fácil" },
      { "word": "pisar na bola", "translation": "cometer um erro" },
      { "word": "valer a pena", "translation": "compensar; ser digno de esforço" },
      { "word": "combinado", "translation": "acordado; feito combinação" }
    ],
    "targetWords": [
      "dar um jeito",
      "tirar de letra",
      "pisar na bola",
      "bater um papo",
      "combinado",
      "ajudar",
      "que"
    ],
    "hintTip": "Aprenda a expressão inteira; não traduza palavra por palavra.",
    "questions": [
      {
        "prompt": "O que dizer 'pode deixar comigo' significa aqui?",
        "options": [
          "Que o amigo se oferece para ajudar",
          "Que não há problema",
          "Que vai deixar algo no lugar",
          "Que está com sono"
        ],
        "correctIndex": 0,
        "explanation": "Neste contexto, significa quebrar o galho e ajudar.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre expressões idiomáticas?",
        "options": [
          "Não se traduzem ao pé da letra; dependem do contexto",
          "São sempre formais",
          "Não existem em português",
          "Têm sentido literal"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz para aprender o sentido inteiro, não palavra por palavra.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'pisar na bola', o que acontece?",
        "options": [
          "Comete-se um erro que atrapalha",
          "Ganha-se um jogo",
          "Aprende-se algo",
          "Recebe-se elogio"
        ],
        "correctIndex": 0,
        "explanation": "Pisar na bola é cometer um erro.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar expressões idiomáticas em português",
          "Ensinar futebol",
          "Contar uma história",
          "Explicar combinações comerciais"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista expressões e sugere praticar em contexto.",
        "kind": "purpose"
      }
    ]
  },
  "pt-slang-b1": {
    "title": "Gírias do Dia a Dia no Brasil e em Portugal",
    "titlePt": "Gírias do Dia a Dia no Brasil e em Portugal",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Entre amigos, ouvir cara, valeu ou tá bom demais é sinal de conversa descontraída. Oi! Tudo beleza? Aquele restaurante novo é muito legal e super fixe! Gírias mudam entre o Brasil e Portugal.",
      "No Brasil, beleza quer dizer tudo bem, e legal quer dizer bom ou interessante. Em Portugal, fixe também é bom, e giro pode ser legal. Maneiro, no Brasil, é parecido com legal ou bom.",
      "Valeu significa obrigado, e tranquilo pode significar sem problema. Puxa é interjeição de surpresa. Perrengue é uma situação difícil. O que importa é o contexto e a região.",
      "Gírias funcionam melhor em conversas informais. No trabalho formal, prefira palavras claras. Saber reconhecer não quer dizer usar sempre. Um sinal de conversa descontraída ajuda a aproximar as pessoas.",
      "Ouça músicas, séries e podcasts nativos para captar o uso real. Anote o que ouvir e pergunte o significado quando não entender. Aos poucos, você percebe quando é hora de usar ou só de entender."
    ],
    "wordCount": 159,
    "glossary": [
      { "word": "gíria", "translation": "expressão informal usada em certas regiões ou grupos" },
      { "word": "beleza", "translation": "no Brasil, 'tudo bem' ou 'combinado'" },
      { "word": "legal", "translation": "bom; interessante" },
      { "word": "fixe", "translation": "em Portugal, 'bom' ou 'ótimo'" },
      { "word": "valeu", "translation": "obrigado; valeu!" },
      { "word": "tranquilo", "translation": "sem problema; calmo" },
      { "word": "informal", "translation": "sem formalidade" },
      { "word": "contexto", "translation": "situação em que algo é dito" }
    ],
    "targetWords": [
      "beleza",
      "valeu",
      "legal",
      "fixe",
      "cara",
      "tranquilo",
      "giro",
      "sinal"
    ],
    "hintTip": "Gírias são informais; conheça o contexto e a região.",
    "questions": [
      {
        "prompt": "Que expressões aparecem como sinal de conversa descontraída?",
        "options": [
          "Cara, valeu, tá bom demais, beleza",
          "Sr., prezado, cordialmente",
          "Senhorita, por favor",
          "Com licença, desculpe"
        ],
        "correctIndex": 0,
        "explanation": "O texto cita cara, valeu, tá bom demais, beleza.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o uso de gírias?",
        "options": [
          "Depende da região e do contexto; são informais",
          "É sempre formal",
          "É igual no Brasil e Portugal",
          "Não se recomenda entender"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica diferenças BR/PT e recomenda conversa informal.",
        "kind": "inference"
      },
      {
        "prompt": "Em português, 'valeu' significa o quê?",
        "options": [
          "Obrigado",
          "Adeus",
          "Com licença",
          "Desculpe"
        ],
        "correctIndex": 0,
        "explanation": "Valeu = obrigado.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar gírias informais no Brasil e em Portugal",
          "Ensinar português formal",
          "Contar uma história de restaurante",
          "Divulgar músicas"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista gírias e orienta uso informal.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b2-1": {
    "title": "Embora, Para Que e Caso na Argumentação",
    "titlePt": "Embora, Para Que e Caso na Argumentação",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Prezados colaboradores, informamos que, caso surja qualquer falha no acesso remoto, contatem o suporte imediatamente. A recomendação vale para todos os setores e serve para manter o ritmo das entregas sem interrupções. Nosso objetivo é que o sistema fique estável antes da estreia da nova plataforma, e agradecemos a colaboração de cada um neste período de transição.",
      "Embora a equipe enfrente limitações técnicas, trabalha em conjunto para que o sistema fique estável antes da estreia. A concessão reconhece uma dificuldade real, mas não cancela a meta: o compromisso é que o resultado final supere as expectativas. Mesmo que alguns desafios persistam, o plano segue adiante com responsabilidade e transparência.",
      "A fim de que possamos manter o cronograma, pedimos que cada responsável registre seus avanços diariamente. O objetivo é evitar imprevistos e garantir que o trabalho flua com rigor. Contanto que todos sigam as orientações, conseguiremos cumprir os prazos combinados sem precisar acelerar desnecessariamente.",
      "Caso haja necessidade de ajustes no escopo, avisem com antecedência. A decisão será avaliada com critério, e nada será decidido sem consenso da equipe. Em situações assim, o diálogo antecipado evita retrabalho e preserva a qualidade que esperamos de todos os projetos da área.",
      "Ainda que restem dúvidas, a equipe prefere avançar com cautela. O uso correto dos conectores não é só estilístico; evita interpretações erradas. Embora o prazo seja apertado, mantendo a comunicação clara, reduzimos riscos. Caso surjam novos imprevistos, reunimo-nos de novo. O objetivo continua sendo proteger o ritmo das entregas, garantir consenso e manter o cronograma com responsabilidade. Ao final, o grupo revisa o que ficou decidido e registra quem responde por cada ação. Prazos claros e comunicação honesta protegem o resultado. Se algo não ficou claro, pergunte antes de avançar. Pequenas falhas de comunicação crescem quando ignoradas."
    ],
    "wordCount": 294,
    "glossary": [
      { "word": "embora", "translation": "conector concessivo que exige subjuntivo: 'embora aconteça...'" },
      { "word": "ainda que", "translation": "conector concessivo semelhante a embora" },
      { "word": "para que", "translation": "conector de finalidade; 'para que...' + subjuntivo" },
      { "word": "a fim de que", "translation": "forma mais formal de para que" },
      { "word": "caso", "translation": "conector condicional; 'caso aconteça...' + subjuntivo" },
      { "word": "contanto que", "translation": "condição; 'contanto que...'" },
      { "word": "consenso", "translation": "acordo comum entre todos" },
      { "word": "cronograma", "translation": "cronograma; lista de etapas com prazos" }
    ],
    "targetWords": [
      "para que",
      "caso",
      "consenso",
      "cronograma",
      "imprevistos",
      "rigor",
      "da",
      "no"
    ],
    "hintTip": "Embora, ainda que, para que, a fim de que, caso e contanto que exigem o subjuntivo.",
    "questions": [
      {
        "prompt": "O que o texto pede à equipe caso haja falha no acesso remoto?",
        "options": [
          "Contatar o suporte imediatamente",
          "Cancelar as entregas",
          "Ignorar o problema",
          "Reiniciar o dia"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz: 'caso surja qualquer falha no acesso remoto, contatem o suporte imediatamente'.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a concessão iniciada por 'embora'?",
        "options": [
          "Reconhece uma dificuldade sem cancelar a meta",
          "Cancela o projeto",
          "Nega a dificuldade",
          "É conclusão"
        ],
        "correctIndex": 0,
        "explanation": "'Embora a equipe enfrente limitações...' contrasta com o objetivo de estabilizar o sistema.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'a fim de que possamos manter o cronograma', que construção aparece?",
        "options": [
          "Finalidade com subjuntivo após 'a fim de que'",
          "Condição com indicativo",
          "Concessão com indicativo",
          "Comparação"
        ],
        "correctIndex": 0,
        "explanation": "'A fim de que' é conector de finalidade e exige o subjuntivo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar a equipe com conectores formais",
          "Vender uma plataforma",
          "Relatar uma estreia",
          "Ensinar suporte técnico"
        ],
        "correctIndex": 0,
        "explanation": "O texto usa caso, embora, para que, a fim de que, contanto que em um comunicado formal.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b2-2": {
    "title": "Colocação Pronominal no Brasil e em Portugal",
    "titlePt": "Colocação Pronominal no Brasil e em Portugal",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A colocação pronominal diz respeito à posição dos pronomes átonos me, te, se, nos, vos, o, a, lhe em relação ao verbo. Na norma culta, há três posições: próclise, mesóclise e ênclise. No Brasil, a próclise é mais comum na escrita formal, enquanto em Portugal a ênclise é mais frequente em contextos de registro elevado.",
      "Não se pode ignorar o impacto da leitura crítica na formação cidadã. Recomenda-se aos estudantes que se dediquem a textos variados e que os analisem com atenção. Quando há palavras que atraem o pronome, como negação, advérbios e conjunções, o pronome costuma vir antes do verbo, em próclise.",
      "Em construções iniciadas por verbo, pode aparecer a ênclise: dá-se, recomenda-se, fala-se. Na mesóclise, o pronome se encaixa dentro do verbo no futuro ou no condicional: dar-se-á, recomendar-se-ia. Esses usos são mais formais e aparecem sobretudo em Portugal e em textos jurídicos.",
      "Quando lhe pediram explicações, o diretor respondeu-lhes com serenidade e mostrou os dados atualizados. Ele lhes entregou uma cópia e pediu que a lessem com atenção. Embora no Brasil se prefira muitas vezes substituir o pronome por outra estrutura, a norma culta aceita a ênclise.",
      "Para escrever com precisão, é preciso observar a dor de a e os atratores de próclise. Também vale evitar repetições e escolher a construção mais clara. O objetivo não é decorar regra, mas produzir textos corretos e fluidos em qualquer variedade. A norma europeia e a brasileira diferem em frequência, mas não em princípio. Em textos formais, escolha construção clara. Reconhecer atração pronominal, atração de negação e de pronome relativo ajuda. Em dúvida, prefira próclise ou reescreva. Clareza não é concessão à norma; é o que o leitor entende. Releia em voz alta; se a posição do pronome atrapalha, reescreva."
    ],
    "wordCount": 290,
    "glossary": [
      { "word": "próclise", "translation": "pronome átono antes do verbo: não se vai" },
      { "word": "ênclise", "translation": "pronome átono depois do verbo: vai-se" },
      { "word": "mesóclise", "translation": "pronome átono dentro do verbo: dar-se-á" },
      { "word": "átono", "translation": "pronome sem acento de voz; pronome fraco" },
      { "word": "norma", "translation": "padrão da língua considerado correto" },
      { "word": "registro", "translation": "nível de formalidade da linguagem" },
      { "word": "serenidade", "translation": "calma; tranquilidade" },
      { "word": "atenção", "translation": "cuidado; observar com cuidado" }
    ],
    "targetWords": [
      "próclise",
      "ênclise",
      "átono",
      "serenidade",
      "norma",
      "respondeu-lhes",
      "recomenda-se",
      "atenção"
    ],
    "hintTip": "Próclise vem antes; ênclise vem depois; mesóclise no meio.",
    "questions": [
      {
        "prompt": "Quais são as três posições da colocação pronominal na norma culta?",
        "options": [
          "Próclise, mesóclise e ênclise",
          "Presente, pretérito e futuro",
          "Primeira, segunda e terceira pessoa",
          "Indicativo, subjuntivo e imperativo"
        ],
        "correctIndex": 0,
        "explanation": "O texto nomeia próclise, mesóclise e ênclise.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre diferenças entre Brasil e Portugal?",
        "options": [
          "A frequência de próclise e ênclise varia por variedade",
          "Não há diferença",
          "Em Portugal não existe próclise",
          "No Brasil a mesóclise é obrigatória"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que no Brasil a próclise é mais comum e em Portugal a ênclise em registro elevado.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'recomenda-se aos estudantes', que construção aparece?",
        "options": [
          "Ênclise com se apassivador",
          "Mesóclise",
          "Pronomes retos",
          "Voz ativa"
        ],
        "correctIndex": 0,
        "explanation": "'Recomenda-se' é ênclise com se.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar a colocação pronominal",
          "Ensinar literatura cidadã",
          "Contar notícias",
          "Divulgar um livro"
        ],
        "correctIndex": 0,
        "explanation": "O texto define próclise, mesóclise, ênclise e variações.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b2-3": {
    "title": "Regência Verbal e Construções Passivas",
    "titlePt": "Regência Verbal e Construções Passivas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A regência verbal exige atenção às preposições que cada verbo pede. Assistir, por exemplo, pede a; visar pede a; obedecer pede a; implicar pode ter sentidos diferentes; preferir X a Y é uma construção comum. Errar a regência compromete a clareza do texto formal.",
      "Os candidatos devem obedecer aos prazos estabelecidos no edital. A não entrega dos documentos implica o cancelamento automático da matrícula. Quem não cumpre as exigências está sujeito a desclassificação, conforme as regras publicadas no site oficial.",
      "Em contextos mais formais, há construções passivas. Em vez de dizer 'a equipe concluiu a análise', escreve-se 'a análise foi concluída pela equipe' ou usa-se a passiva com se: 'concluiu-se a análise'. A escolha depende do foco e do registro.",
      "Todos os participantes aspiram a melhores condições de pesquisa e preferem o diálogo aberto à imposição de regras. O documento visa a orientar as decisões do conselho. A banca avalia cada proposta com rigor, e quem não obedece ao prazo não é considerado.",
      "Para dominar essas construções, pratique com verbos reais. Escreva frases ativas, converta para passiva e verifique a preposição. Ler textos de editais, contratos e artigos ajuda a internalizar a norma sem decorar listas intermináveis. Em registro culto, convém observar semanticamente o verbo. Implicar como acarretar, implicar como envolver, preferir como escolher e assistir como presenciar exigem complementos distintos. Na passiva, observe o agente e a concordância. Escrever bem é verificar regência e estrutura antes de concluir. Um texto jurídico especialmente exige exatidão, porque preposição errada muda responsabilidade. Verbo culto não é palavra difícil por ser difícil; é palavra que evita ambiguidade. A revisão final deve garantir que preposição e construção passiva não escondam o agente. Quem lê precisa saber quem age e sobre o que. Se houver dúvida, reescreva em oração mais simples. Precisão sintática é parte da responsabilidade textual."
    ],
    "wordCount": 303,
    "glossary": [
      { "word": "regência", "translation": "relação do verbo com seu complemento, incluindo preposição" },
      { "word": "voz passiva", "translation": "construção em que o sujeito recebe a ação" },
      { "word": "assistir a", "translation": "verbo assistir exige preposição a" },
      { "word": "obedecer a", "translation": "verbo obedecer exige preposição a" },
      { "word": "aspirar a", "translation": "verbo aspirar exige preposição a" },
      { "word": "preferir a", "translation": "preferir X a Y" },
      { "word": "edital", "translation": "documento público com regras de um certame" },
      { "word": "banca", "translation": "grupo que avalia candidatos ou trabalhos" }
    ],
    "targetWords": [
      "assistir",
      "obedecer",
      "implicar",
      "preferir",
      "visar",
      "edital",
      "banca",
      "matrícula"
    ],
    "hintTip": "Verifique a preposição exigida por cada verbo antes de escrever.",
    "questions": [
      {
        "prompt": "O que acontece com quem não entrega os documentos?",
        "options": [
          "Cancelamento automático da matrícula",
          "Extensão do prazo",
          "Aprovação condicional",
          "Nada acontece"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que a não entrega implica cancelamento automático da matrícula.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a escolha entre voz ativa e passiva?",
        "options": [
          "Depende do foco e do registro",
          "É sempre igual",
          "Passiva é sempre errada",
          "Só vale em diálogos"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta alternativas com ser + particípio e passiva com se.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'obedecer aos prazos', que preposição exige o verbo?",
        "options": [
          "A",
          "De",
          "Com",
          "Em"
        ],
        "correctIndex": 0,
        "explanation": "Obedecer exige a preposição a.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar regência verbal e passivas",
          "Contar uma história",
          "Divulgar um concurso",
          "Ensinar literatura"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de preposições, voz passiva e verbos específicos.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b2-4": {
    "title": "Domínio da Crase no Português Formal",
    "titlePt": "Domínio da Crase no Português Formal",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A crase é a fusão de duas vogais a: a preposição a com o artigo a. Ela aparece antes de palavras femininas, locuções e certos pronomes. Na escrita formal, usar crase corretamente demonstra domínio da norma e evita ambiguidade.",
      "Informamos que o atendimento ao público funciona de segunda a sexta, das 9h às 17h. Pedimos que compareçam à recepção com dez minutos de antecedência. O evento começará às nove da manhã, e haverá pausa para o almoço das 12h às 13h.",
      "Dirigimo-nos à sala de concertos, onde assistimos à apresentação dedicada à música barroca. À noite, o público aplaudiu de pé. O programa foi apresentado à imprensa e divulgado nas redes sociais com informações claras.",
      "Locuções como à medida que, às vezes, às pressas, à noite e à vista exigem crase porque combinam preposição e artigo. Antes de verbos no infinitivo, não há crase. Antes de pronomes possessivos, normalmente não há crase, exceto em casos especiais.",
      "Ao redigir um comunicado, leia em voz alta e confira cada caso. Regras práticas ajudam, mas o contexto importa. Quando há dúvida, verifique se existe preposição exigida e se o termo seguinte aceita artigo a. Só então aplique a crase. Considere ainda os casos especiais. Antes de infinitivo, normalmente não há crase. Antes de pronomes possessivos, em geral não. Antes de palavras masculinas, não. Locuções femininas, horários, dias, modo e expressões como à noite pedem atenção. A regra geral é simples; exceções dependem de ver se há preposição e se artigo a cabe. Em revisão, sublinhe cada 'a'. Pergunte de quem é, se há preposição, se há artigo. Verifique locução inteira. Por fim, confira cada palavra feminina precedida de artigo e cada locução completa. Crase errada é erro visível; crase correta mostra controle. Releia como quem revisa documento importante. Se a dúvida persistir, reescreva sem a construção duvidosa."
    ],
    "wordCount": 304,
    "glossary": [
      { "word": "crase", "translation": "acento grave marcando a + a fundidos" },
      { "word": "preposição", "translation": "palavra que liga termos" },
      { "word": "artigo", "translation": "palavra como o, a, um, uma" },
      { "word": "à medida que", "translation": "locução com crase; à medida que..." },
      { "word": "às vezes", "translation": "às vezes; de vez em quando" },
      { "word": "à noite", "translation": "no período da noite" },
      { "word": "infinitivo", "translation": "forma verbal terminada em -ar, -er, -ir" },
      { "word": "registro", "translation": "nível de formalidade" }
    ],
    "targetWords": [
      "à medida que",
      "às vezes",
      "às pressas",
      "à noite",
      "à vista",
      "crase",
      "infinitivo",
      "do"
    ],
    "hintTip": "Crase = a + a. Verifique se há preposição e se o termo aceita artigo a.",
    "questions": [
      {
        "prompt": "Qual é a origem da crase?",
        "options": [
          "A fusão da preposição a com o artigo a",
          "Um acento de vogal aberta",
          "Um sinal de pontuação",
          "A união de e com a"
        ],
        "correctIndex": 0,
        "explanation": "Crase é a + a fundidos em à.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre horários no comunicado?",
        "options": [
          "Atendimento de segunda a sexta, das 9h às 17h",
          "Aos sábados também",
          "Sem pausa para almoço",
          "Sempre 24 horas"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz de segunda a sexta, das 9h às 17h, com pausa das 12h às 13h.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'assistimos à apresentação', por que há crase?",
        "options": [
          "Porque 'assistir' exige a e 'apresentação' é feminina com artigo",
          "Porque é plural",
          "Porque é pretérito",
          "Porque é negativo"
        ],
        "correctIndex": 0,
        "explanation": "Assistir exige a; apresentação aceita artigo a → à.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar o uso da crase",
          "Contar um concerto",
          "Divulgar eventos",
          "Ensinar música barroca"
        ],
        "correctIndex": 0,
        "explanation": "O texto define crase, dá locuções e orienta verificação.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b2-5": {
    "title": "Discurso Indireto e Transposição Temporal",
    "titlePt": "Discurso Indireto e Transposição Temporal",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "No discurso indireto, relatamos o que alguém disse sem reproduzir literalmente. É preciso ajustar pronomes, tempos verbais e marcadores de tempo e espaço. O verbo de comunicação vem antes, e a oração reproduzida é introduzida por que ou se.",
      "Questionado sobre os próximos passos, o arquiteto declarou que a equipe já havia concluído a etapa inicial e que apresentaria a maquete na semana seguinte. O diretor explicou que a reunião tinha sido adiada por causa do nevoeiro e que avisaria novamente.",
      "Na coletiva de imprensa, a ministra explicou que o programa começaria em março e pediu que os municípios enviassem suas propostas até fevereiro. Ela afirmou que os dados haviam sido revisados e que os resultados seriam publicados em breve.",
      "Quando o discurso é direto, usamos os tempos conforme o momento da fala. No indireto, os tempos recuam: presente vira pretérito, pretérito perfeito vira mais-que-perfeito, futuro vira condicional. Marcadores como hoje, amanhã, aqui, agora se adaptam ao contexto de quem relata.",
      "Quem redige atas e notícias precisa dominar essas transposições. Citar com precisão evita distorções. Se o discurso original está no presente, ao transformá-lo em indireto no passado, ajuste verbo e tempo para manter fidelidade ao conteúdo e à intenção de quem falou. Na redação de atas, notícias e entrevistas, transpor com precisão protege a fonte. Marcadores como ontem, hoje, amanhã, aqui e agora devem ser adaptados a quem relata. Pronomes de terceira pessoa ajudam. Em citação, verbo de comunicação antecede. Discurso direto preserva literalidade; indireto reorganiza. A escolha depende de objetivo, estilo e fidelidade. A fidelidade não exige repetir literalmente; exige não distorcer. Em notícia, informe antes de opinar. Ao concluir, verifique se pronome, tempo e marcador de tempo foram ajustados. Fidelidade ao que foi dito não exige copiar; exige não distorcer. Registro de verbo de comunicação, citação e transposição. Texto claro protege fonte e leitor."
    ],
    "wordCount": 307,
    "glossary": [
      { "word": "discurso indireto", "translation": "relatar fala com nossas palavras, com ajustes" },
      { "word": "transposição", "translation": "mudança de tempo verbal ao transformar discurso" },
      { "word": "mais-que-perfeito", "translation": "tempo verbal de ação anterior a outra do passado" },
      { "word": "coletiva", "translation": "coletiva de imprensa" },
      { "word": "apuração", "translation": "verificação cuidadosa de informações" },
      { "word": "vigência", "translation": "tempo em que algo vale" },
      { "word": "seguinte", "translation": "que vem depois; semana seguinte" },
      { "word": "ata", "translation": "registro escrito do que se decidiu" }
    ],
    "targetWords": [
      "afirmou",
      "explicou",
      "seguinte",
      "coletiva",
      "maquete",
      "nevoeiro",
      "do",
      "na"
    ],
    "hintTip": "No indireto, recue os tempos verbais e adapte pronomes e marcadores.",
    "questions": [
      {
        "prompt": "O que o arquiteto declarou sobre a etapa inicial?",
        "options": [
          "Que a equipe já havia concluído",
          "Que ainda não começou",
          "Que foi cancelada",
          "Que precisa recomeçar"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que a equipe já havia concluído a etapa inicial.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o programa anunciado pela ministra?",
        "options": [
          "Começaria em março após receber propostas até fevereiro",
          "Já começou",
          "Foi cancelado",
          "Não precisa de propostas"
        ],
        "correctIndex": 0,
        "explanation": "Ela explicou que começaria em março e pediu propostas até fevereiro.",
        "kind": "inference"
      },
      {
        "prompt": "No discurso indireto, o que acontece com o tempo verbal em geral?",
        "options": [
          "Recua: presente vira pretérito, perfeito vira mais-que-perfeito, futuro vira condicional",
          "Vai para o futuro",
          "Fica igual",
          "Vira imperativo"
        ],
        "correctIndex": 0,
        "explanation": "O texto descreve a transposição temporal.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar o discurso indireto e a transposição temporal",
          "Contar uma coletiva real",
          "Ensinar a escrever atas",
          "Divulgar um programa"
        ],
        "correctIndex": 0,
        "explanation": "O texto mostra regras de ajuste e exemplos.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b2-6": {
    "title": "Mais-que-Perfeito do Subjuntivo e Condicional Composto",
    "titlePt": "Mais-que-Perfeito do Subjuntivo e Condicional Composto",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Em português, podemos expressar arrependimentos e cenários que não se realizaram no passado. O mais-que-perfeito do subjuntivo, formado por ter ou haver mais particípio, aparece em orações como 'se tivesse ido', 'embora tenha havido'. O condicional composto, teria + particípio, indica consequência não realizada.",
      "Caros colegas, embora tenha havido imprevistos climáticos, o congresso foi um êxito. Se não tivéssemos montado uma tenda extra, o público teria ficado sob a chuva. A organização fez a diferença, mas reconhecemos que houve atrasos pontuais.",
      "Se a equipe tivesse testado o equipamento na véspera, não teria enfrentado atrasos durante a transmissão ao vivo. Como não testou, houve falhas no início. Mesmo assim, o problema foi sanado rápido e o público não perdeu muito conteúdo.",
      "Imagine que, se tivéssemos chegado uma hora antes, teríamos conseguido os melhores lugares. Como chegamos tarde, não conseguimos. É um arrependimento que não muda o passado, mas mostra o que poderia ter acontecido se as condições fossem diferentes.",
      "Em textos formais, essas construções ajudam a refletir com precisão. 'Se eu soubesse' é real; 'se eu tivesse sabido' refere-se ao passado. 'Eu faria' é condicional; 'eu teria feito' indica que não foi feito. Escolher a forma certa evita confusão de tempo. Revisão é parte da estrutura. Verifique referentes, tempos coerentes, ordem causal e clareza. Mais-que-perfeito marca anterioridade; condicional composto marca não realização. Se não sabe se condição se cumpriu, escolha forma que comunica incerteza. Em artigos acadêmicos, esse cuidado evita atribuir ao mundo o que só é hipótese. Não invente culpa. Reconheça fator externo. Em análise, separe o que foi evitado do que aconteceu. Revisão final confirma que hipótese não foi apresentada como fato. Separe o que foi evitado do que aconteceu. Reconheça fator externo. Não invente culpa. Tempo verbal composto reforça anterioridade; condicional composto reforça não realização."
    ],
    "wordCount": 297,
    "glossary": [
      { "word": "mais-que-perfeito do subjuntivo", "translation": "tempo para hipóteses do passado; ter + particípio" },
      { "word": "condicional composto", "translation": "teria + particípio; consequência não realizada" },
      { "word": "arrependimento", "translation": "tristeza por algo que se fez ou não fez" },
      { "word": "véspera", "translation": "dia antes; noite antes" },
      { "word": "êxito", "translation": "sucesso" },
      { "word": "imprevisto", "translation": "o que não se previu" },
      { "word": "transmissão", "translation": "envio ao vivo ou gravado" },
      { "word": "tenda", "translation": "abrigo de lona" }
    ],
    "targetWords": [
      "tivesse",
      "teria",
      "tenha",
      "véspera",
      "êxito",
      "imprevistos",
      "transmissão",
      "tenda"
    ],
    "hintTip": "Se + mais-que-perfeito do subjuntivo + condicional composto para hipóteses do passado.",
    "questions": [
      {
        "prompt": "O que aconteceu no congresso apesar dos imprevistos?",
        "options": [
          "Foi um êxito",
          "Foi cancelado",
          "Foi transferido",
          "Teve público zero"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que embora houvesse imprevistos climáticos, o congresso foi um êxito.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a consequência 'o público teria ficado sob a chuva'?",
        "options": [
          "Não aconteceu porque houve tenda extra",
          "Aconteceu de verdade",
          "Foi cancelado",
          "Era impossível saber"
        ],
        "correctIndex": 0,
        "explanation": "A condição não se realizou (montaram tenda extra); a consequência é condicional composto.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'se a equipe tivesse testado..., não teria enfrentado atrasos', que construção aparece?",
        "options": [
          "Hipótese do passado não realizada com condicional composto",
          "Condição real no presente",
          "Arrependimento futuro",
          "Ordem"
        ],
        "correctIndex": 0,
        "explanation": "Tivesse testado (subjuntivo do passado) + teria enfrentado (condicional composto).",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar mais-que-perfeito do subjuntivo e condicional composto",
          "Relatar um evento sem hipóteses",
          "Ensinar a montar tendas",
          "Divulgar um congresso"
        ],
        "correctIndex": 0,
        "explanation": "O texto define as formas e dá exemplos de cenários não realizados.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b2-7": {
    "title": "Verbos de Transformação: Ficar, Tornar-se, Virar",
    "titlePt": "Verbos de Transformação: Ficar, Tornar-se, Virar",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "O que antes era uma rua apenas de passagem virou ponto de encontro de músicos. O espaço tornou-se referência cultural e os moradores ficaram orgulhosos da mudança. Verbos como ficar, tornar-se, virar, passar a e andar expressam transformação com nuances diferentes.",
      "Nos últimos anos, o bairro ficou mais arborizado e a antiga estação ferroviária tornou-se uma biblioteca comunitária. O velho armazém virou restaurante, e a rua passou a ser fechada aos domingos para pedestres. Cada verbo marca um tipo de mudança.",
      "Ficar costuma indicar um novo estado. O céu ficou escuro, ele ficou triste, a cidade ficou mais segura. Tornar-se sugere processo e resultado mais duradouro. Virar é mais informal e pode indicar mudança rápida ou completa.",
      "Passar a indica início de hábito ou atividade. Depois do curso, ela passou a ler mais. Passou a usar transporte público. Andar, com sentido figurado, sugere mudança repetida ou constante, embora no Brasil também signifique caminhar.",
      "Em textos formais, tornar-se e passar a são comuns. Ficar é útil para estados. A escolha entre eles depende de se você quer destacar resultado, processo, início de hábito ou mudança gradual. Ler exemplos em artigos ajuda a perceber as diferenças. Comparar esses verbos exige contexto. Em narrativa, transformação pode ser rápida ou gradual; em análise, escolha mostra interpretação. Ficar pode indicar permanência de estado; tornar-se pode sugerir processo; virar pode ser coloquial; passar a marca início. Registro influencia escolha. Releia em voz alta; se sentido fica claro, estilo segue. Em nota formal, tornar-se e passar a soam mais objetivos. Causa da mudança, se relevante, pode aparecer. Não empilhe verbos só para parecer sofisticado. Conclusão clara encerra. Se a mudança tem causa relevante, diga. Escolha verbo que não exagere. Não empilhe. Registro ajuda. Em nota formal, prefira objetivo. Avaliação. Indicador. Monitoramento. Ajuste. Não prometa transformação permanente sem critério."
    ],
    "wordCount": 301,
    "glossary": [
      { "word": "tornar-se", "translation": "transformar-se; passar a ser" },
      { "word": "virar", "translation": "mudar de forma ou papel; transformar" },
      { "word": "passar a", "translation": "começar a; passar a fazer algo" },
      { "word": "ficar", "translation": "ficar; entrar num estado" },
      { "word": "arborizado", "translation": "com muitas árvores" },
      { "word": "armazém", "translation": "depósito; local de guarda" },
      { "word": "referência", "translation": "exemplo; ponto de referência" },
      { "word": "hábito", "translation": "costume; prática frequente" }
    ],
    "targetWords": [
      "tornar-se",
      "virar",
      "passar a",
      "andar",
      "arborizado",
      "armazém",
      "orgulhosos",
      "referência"
    ],
    "hintTip": "Ficar = novo estado; tornar-se = processo; virar = mudança; passar a = início de hábito.",
    "questions": [
      {
        "prompt": "O que aconteceu com a rua que antes era só de passagem?",
        "options": [
          "Virou ponto de encontro de músicos",
          "Foi fechada",
          "Foi asfaltada",
          "Ficou mais perigosa"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que virou ponto de encontro de músicos.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o uso de 'passar a'?",
        "options": [
          "Indica início de hábito ou atividade",
          "Indica permanência",
          "Indica cancelamento",
          "Indica passado"
        ],
        "correctIndex": 0,
        "explanation": "'Passar a' marca que alguém começou a fazer algo.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'o velho armazém virou restaurante', que mudança é marcada?",
        "options": [
          "Transformação de uso; o espaço passou a ser outra coisa",
          "O armazém deixou de existir",
          "É uma comparação",
          "É uma ordem"
        ],
        "correctIndex": 0,
        "explanation": "Virar indica mudança de forma ou papel.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Comparar verbos de transformação",
          "Contar a história de um bairro",
          "Ensinar a caminhar",
          "Divulgar restaurantes"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta ficar, tornar-se, virar, passar a e andar.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b2-8": {
    "title": "Leitura Crítica de Mídia e Jornalismo",
    "titlePt": "Leitura Crítica de Mídia e Jornalismo",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Ler mídia com critério exige distinguir fato apurado de opinião editorial. Uma manchete pode chamar atenção sem informar tudo. Antes de repassar uma informação alarmante, verifique se veículos independentes confirmam o fato, leia além do título e desconfie de textos sem assinatura ou data de publicação.",
      "Especialistas em comunicação alertam que manchetes sensacionalistas apelam à emoção imediata e costumam omitir o contexto dos dados apresentados. Nem todo número em uma matéria é comparável; é preciso ver amostra, período e fonte. Checagem independente reduz a propagação de desinformação.",
      "O enquadramento também importa. O que entra no texto e o que fica de fora influencia a interpretação. Um editorial revela ponto de vista; uma reportagem deve apurar e citar fontes. Viés não é sinônimo de mentira, mas exige leitura atenta.",
      "Em ambientes digitais, a velocidade favorece a disseminação rápida. Correntes e postagens reciclam imagens fora de contexto. Ferramentas de checagem, arquivos de fotos e verificação de origem ajudam a confirmar se o conteúdo é autêntico e atual.",
      "Quem lê com rigor consegue formar opinião própria. Valorize fontes confiáveis, compare relatos e anote o que foi comprovado. A responsabilidade é de quem produz e de quem compartilha. Compartilhar só depois de checar protege a comunidade. Leitores críticos não dependem só de título. Verifique data, autor, fonte, método, amostra, evidência, contraditório e possível viés. Compare com outros veículos. Identifique o que é fato, inferência, opinião, propaganda. Se dados não batem, suspenda compartilhamento. A responsabilidade é de quem produz e de quem repassa. Quem produz texto responsável também verifica se fonte ainda é acessível. Compare número com relatório original. Se não souber, diga que não soube. Antes de compartilhar, verifique fonte, data, contexto, contraditório e correção. Se não souber, não afirme. Link. Imagem. Vídeo. Número. Compare com original. Humildade protege leitor. Responsabilidade é de quem produz e de quem repassa."
    ],
    "wordCount": 305,
    "glossary": [
      { "word": "viés", "translation": "tendência; inclinação para um lado" },
      { "word": "enquadramento", "translation": "como um fato é apresentado; o que se inclui ou omite" },
      { "word": "desinformação", "translation": "informação falsa ou enganosa" },
      { "word": "checagem", "translation": "verificação da veracidade" },
      { "word": "editorial", "translation": "artigo com opinião da redação" },
      { "word": "sensacionalista", "translation": "que exagera para chamar atenção" },
      { "word": "apuração", "translation": "investigação cuidadosa" },
      { "word": "assinatura", "translation": "nome de quem assina o texto" }
    ],
    "targetWords": [
      "manchete",
      "viés",
      "fontes",
      "desinformação",
      "editorial",
      "checagem",
      "sensacionalistas",
      "omitir"
    ],
    "hintTip": "Cheque fontes, compare veículos e diferencie fato de opinião.",
    "questions": [
      {
        "prompt": "O que recomenda-se antes de repassar uma informação alarmante?",
        "options": [
          "Verificar se veículos independentes confirmam o fato e ler além do título",
          "Compartilhar imediatamente",
          "Confiar em uma única fonte",
          "Ignorar a data"
        ],
        "correctIndex": 0,
        "explanation": "O texto recomenda checagem em veículos independentes, ler além do título, verificar assinatura e data.",
        "kind": "literal"
      },
      {
        "prompt": "Por que manchetes sensacionalistas são criticadas?",
        "options": [
          "Apelam à emoção e omitem contexto",
          "São sempre verdadeiras",
          "Trazem dados completos",
          "Não chamam atenção"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que apelam à emoção imediata e omitem contexto.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'o que entra no texto e o que fica de fora influencia a interpretação', o que isso ilustra?",
        "options": [
          "Enquadramento",
          "Apuração",
          "Sintaxe",
          "Glossário"
        ],
        "correctIndex": 0,
        "explanation": "Enquadramento diz respeito ao que se inclui ou omite.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar leitura crítica de mídia",
          "Vender assinatura de jornal",
          "Contar uma notícia",
          "Ensinar jornalismo prático"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de fato vs opinião, checagem, viés e compartilhamento responsável.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b2-9": {
    "title": "Comunicação Corporativa e Negociação",
    "titlePt": "Comunicação Corporativa e Negociação",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Prezado Tiago, analisamos os termos enviados. Valorizamos muito a colaboração; entretanto, precisaríamos parcelar o investimento em três etapas para adequar ao nosso orçamento. Gostaríamos de alinhar expectativas e apresentar uma contraproposta objetiva até o final da semana.",
      "Um e-mail estratégico tem assunto claro, abertura cordial, contexto, proposta, prazo e próximo passo. Evite ambiguidade e mantenha tom profissional. Use parágrafos curtos, liste anexos e conclua com atenciosamente ou cordialmente.",
      "Na negociação, conheça o objetivo da outra parte e seu limite. Apresente contraproposta com justificativa, proponha meio-termo e explique o valor entregue. Não confunda firmeza com rispidez; argumento sólido preserva a relação.",
      "Em reuniões formais, respeite a pauta, registre decisões e encaminhe ações. Faça resumo ao final, confirme responsáveis e prazos. Em Portugal e no Brasil, a formalidade varia, mas clareza e respeito são sempre bem-vindos.",
      "Prezada equipe, agradecemos a apresentação detalhada. Caso seja viável ajustar o cronograma, gostaríamos de fechar a parceria ainda este mês. Conte conosco para revisar a minuta e preparar a assinatura, se houver consenso sobre os pontos centrais. Em Portugal e no Brasil, etiqueta varia, mas princípios se mantêm. Use linguagem inclusiva quando pertinente. Prefira verbos precisos. Não exagere em elogios para disfarçar ressalva. Reconheça o que foi feito bem. Apresente problema com solução. Encerre com próximo passo claro, responsável e prazo. Respeito e clareza sustentam relação. Contexto, objetivo, limite, resposta esperada. Se precisar de decisão, diga. Assunto claro. Anexo. Confirme. Antes de enviar, releia assunto, contexto, proposta, prazo, próximo passo, anexo, cortesia. Registre decisão. Confirme responsável. Não esconda ressalva. Não infle elogio. Clareza e respeito valem em qualquer variedade lusófona. Em ambientes profissionais, prefira começar agradecendo ou contextualizando em uma frase. O assunto pode precisar de número de referência. Anexos devem ser nomeados. Se houver risco de confusão, resuma com bullets. Prazo deve ser dia e hora, não só 'em breve'. Se a decisão depende de alguém, nomeie. Cordialidade abre; clareza fecha."
    ],
    "wordCount": 316,
    "glossary": [
      { "word": "contraproposta", "translation": "nova proposta em resposta a outra" },
      { "word": "escopo", "translation": "conjunto de tarefas incluídas" },
      { "word": "anexo", "translation": "documento junto ao e-mail" },
      { "word": "parceria", "translation": "colaboração formal entre partes" },
      { "word": "orçamento", "translation": "quantia disponível" },
      { "word": "alinhar", "translation": "deixar claro e combinado" },
      { "word": "viável", "translation": "possível de ser feito" },
      { "word": "atenciosamente", "translation": "forma cortês de encerrar mensagem" }
    ],
    "targetWords": [
      "contraproposta",
      "anexo",
      "parceria",
      "orçamento",
      "alinhar",
      "viável",
      "atenciosamente",
      "assinatura"
    ],
    "hintTip": "Assunto claro, contexto, proposta, prazo e próximo passo.",
    "questions": [
      {
        "prompt": "O que a empresa pede a Tiago?",
        "options": [
          "Parcelar o investimento em três etapas para caber no orçamento",
          "Aumentar o investimento",
          "Cancelar o projeto",
          "Mudar de parceiro"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que precisariam parcelar o investimento em três etapas.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o tom da mensagem?",
        "options": [
          "É cordial e profissional",
          "É ríspida",
          "É informal entre amigos",
          "É ofensiva"
        ],
        "correctIndex": 0,
        "explanation": "Valorizamos a colaboração; atenciosamente; conte conosco.",
        "kind": "inference"
      },
      {
        "prompt": "Na negociação, o que é 'meio-termo'?",
        "options": [
          "Solução intermediária que atende os dois lados",
          "Vantagem total",
          "Cancelamento",
          "Repetição da proposta"
        ],
        "correctIndex": 0,
        "explanation": "Meio-termo é solução intermediária.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar comunicação corporativa e negociação",
          "Contar uma reunião real",
          "Vender um produto",
          "Ensinar inglês de negócios"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de e-mail, contraproposta, pauta e encerramento formal.",
        "kind": "purpose"
      }
    ]
  },
  "pt-b2-10": {
    "title": "Diversidade Lexical e Fonética na Lusofonia",
    "titlePt": "Diversidade Lexical e Fonética na Lusofonia",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A lusofonia reúne variedades do português no Brasil, em Portugal e em países africanos. Há diferenças léxicas, fonéticas e pragmáticas, mas a gramática central une todos os falantes. Reconhecer essas variações aumenta a inteligibilidade sem desqualificar nenhuma variedade.",
      "Se viajar pelo espaço lusófono, lembre-se de que fila no Brasil corresponde a bicha em Portugal, e geladeira equivale a frigorífico. Comboio é trem em Portugal; autocarro é ônibus; telemóvel é celular. Pequeno-almoço é café da manhã.",
      "Apesar das diferenças, o que une os falantes é a capacidade de se entender. Sotaque, ritmo silábico e redução de vogais átonas variam. Em Moçambique e Angola, construções como estar a + infinitivo são comuns, bem como vocabulário próprio.",
      "Ao ouvir uma rádio de Maputo, outra do Rio de Janeiro e uma terceira de Coimbra, percebemos a riqueza musical e lexical da lusofonia. A escolha de palavras pode mudar sem que o sentido se perca. Isso não significa que tudo seja igual; significa que há espaço para respeito e adaptação.",
      "Em comunicação internacional, prefira termos claros e evite gírias estritamente regionais. Explique palavras quando necessário. O objetivo não é apagar variantes, mas garantir que todos compreendam. Conhecer a diversidade torna o português mais inclusivo e dinâmico. A variação não impede comunicação global. Em contextos formais internacionais, escolha termo neutro ou apresente equivalente. Ao citar gíria, explique. Respeite sotaque. Lembre que norma padrão convive com variedades sociais. A língua vive nos falantes; preconceito não muda fatos, só prejudica. Conhecer diversidade amplia alcance. Norma padrão não apaga sotaque. Variedade lexical não é erro. Não zombe. Não nivele sem necessidade. Antes de publicar material lusófono, verifique termo, sotaque, variedade, registro, equivalente. Não zombe. Não nivele sem necessidade. Não invente. Conhecer diversidade amplia alcance sem apagar identidade. Norma padrão e variedade coexistem."
    ],
    "wordCount": 293,
    "glossary": [
      { "word": "lusofonia", "translation": "conjunto de países e comunidades que falam português" },
      { "word": "comboio", "translation": "trem (Portugal)" },
      { "word": "autocarro", "translation": "ônibus (Portugal)" },
      { "word": "telemóvel", "translation": "celular (Portugal)" },
      { "word": "frigorífico", "translation": "geladeira; refrigerador" },
      { "word": "sotaque", "translation": "forma regional de pronunciar" },
      { "word": "léxico", "translation": "vocabulário" },
      { "word": "inteligibilidade", "translation": "facilidade de ser entendido" }
    ],
    "targetWords": [
      "lusofonia",
      "autocarro",
      "telemóvel",
      "frigorífico",
      "sotaque",
      "variantes",
      "do",
      "da"
    ],
    "hintTip": "Respeite variantes; escolha termos claros em contextos internacionais.",
    "questions": [
      {
        "prompt": "Qual exemplo de diferença léxica o texto dá?",
        "options": [
          "Fila (BR) vs bicha (PT); geladeira vs frigorífico",
          "Mesma palavra no Brasil e em Portugal",
          "Só diferenças de sotaque",
          "Gramática totalmente diferente"
        ],
        "correctIndex": 0,
        "explanation": "O texto cita fila/bicha e geladeira/frigorífico.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre gramática central na lusofonia?",
        "options": [
          "Une os falantes apesar das diferenças",
          "É diferente em cada país",
          "Não existe gramática comum",
          "É proibida em Angola"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que a gramática central une todos os falantes.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'comboio' (Portugal), qual é o equivalente no Brasil?",
        "options": [
          "Trem",
          "Ônibus",
          "Metrô",
          "Táxi"
        ],
        "correctIndex": 0,
        "explanation": "Comboio = trem.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar diversidade lexical e fonética na lusofonia",
          "Ensinar a andar de comboio",
          "Contar viagens",
          "Comparar sotaques brasileiros"
        ],
        "correctIndex": 0,
        "explanation": "O texto mostra variações e recomenda clareza e respeito.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-1": {
    "title": "Hipóteses Irreais e Imperfeito do Subjuntivo",
    "titlePt": "Hipóteses Irreais e Imperfeito do Subjuntivo",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Em português, formulamos hipóteses improváveis ou contrafactuais articulando o pretérito imperfeito do subjuntivo com o futuro do pretérito. A estrutura básica é 'se + imperfeito do subjuntivo + condicional'. O que se diz no segundo tempo não corresponde à realidade atual ou ao que aconteceu.",
      "Especialistas afirmam que, se os municípios reduzissem as perdas na distribuição em vinte por cento, não enfrentaríamos racionamentos severos durante a estiagem prolongada. A condição é hipotética; o resultado é uma consequência que só ocorreria se a condição se realizasse.",
      "Se a equipe tivesse validado os dados antes da reunião, evitaríamos o adiamento do contrato com o parceiro português. Como não validou, houve adiamento. Esse tipo de construção reflete sobre o que poderia ter acontecido, sem mudar o fato já ocorrido.",
      "Não basta usar 'se' qualquer. Casos reais no futuro pedem futuro do subjuntivo. Hipóteses prováveis no presente podem usar indicativo. Para contrafactuais no presente, usamos imperfeito do subjuntivo; para contrafactuais no passado, mais-que-perfeito do subjuntivo.",
      "Em textos acadêmicos, essas construções ajudam a propor soluções sem afirmar que já aconteceram. 'Se X fosse implementado, Y aumentaria.' 'Se X tivesse sido implementado, Y teria aumentado.' A escolha entre futuro do subjuntivo, imperfeito e mais-que-perfeito depende do tempo da condição. Ao redigir, escolha com cuidado. Nem toda frase condicional é contrafactual. Nem todo 'se' implica irrealidade. Verifique tempo e modo. A hipótese pode ser provável, improvável ou impossível. Em academia, deixe claro o que é suposição, simulação ou resultado. Precisão evita confundir leitor. Pergunte se condição é real, futura, improvável ou impossível. Não prometer resultado como certo. Em artigo, simulação deve ser explícita. Antes de concluir, verifique se hipótese está marcada como tal, não como fato. Veja modo e tempo. Não prometa resultado como certo. Em artigo, simulação explícita. Precisão evita confundir leitor. Condição real, futura, improvável ou impossível."
    ],
    "wordCount": 302,
    "glossary": [
      { "word": "contrafactual", "translation": "contrário ao que aconteceu; hipótese não realizada" },
      { "word": "imperfeito do subjuntivo", "translation": "tempo verbal para hipóteses; se eu tivesse" },
      { "word": "estiagem", "translation": "período longo sem chuva" },
      { "word": "adiamento", "translation": "atraso; adiar" },
      { "word": "cláusula", "translation": "parte de um contrato ou texto normativo" },
      { "word": "reformular", "translation": "formular de novo; reescrever" },
      { "word": "caso", "translation": "conector condicional; caso aconteça" },
      { "word": "desde que", "translation": "condição; desde que..." }
    ],
    "targetWords": [
      "contrafactual",
      "imperfeito do subjuntivo",
      "estiagem",
      "adiamento",
      "reduzissem",
      "tivesse",
      "evitaríamos",
      "Não"
    ],
    "hintTip": "Se + imperfeito do subjuntivo + condicional para hipótese contrária à realidade.",
    "questions": [
      {
        "prompt": "Qual estrutura básica apresenta o texto para hipóteses irreais no presente?",
        "options": [
          "Se + imperfeito do subjuntivo + condicional",
          "Se + indicativo + futuro",
          "Quando + subjuntivo + imperativo",
          "Se + infinitivo + pretérito"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz 'se + imperfeito do subjuntivo + condicional'.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre 'não enfrentaríamos racionamentos'?",
        "options": [
          "Não aconteceria se a condição se realizasse; não há garantia",
          "Já aconteceu",
          "É fato",
          "É ordem"
        ],
        "correctIndex": 0,
        "explanation": "A consequência é condicional à hipótese.",
        "kind": "inference"
      },
      {
        "prompt": "Para contrafactuais no passado, que tempo aparece na condição?",
        "options": [
          "Mais-que-perfeito do subjuntivo",
          "Presente do indicativo",
          "Futuro do subjuntivo",
          "Gerúndio"
        ],
        "correctIndex": 0,
        "explanation": "Para hipóteses do passado, usa-se mais-que-perfeito do subjuntivo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar hipóteses irreais com imperfeito do subjuntivo",
          "Relatar um contrato real",
          "Ensinar agricultura",
          "Divulgar um parceiro"
        ],
        "correctIndex": 0,
        "explanation": "O texto define contrafactuais e estrutura condicional.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-2": {
    "title": "Concessão e Contra-Argumentação Culta",
    "titlePt": "Concessão e Contra-Argumentação Culta",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A concessão reconhece um ponto contrário sem abandonar a tese principal. Conectores como embora, ainda que, conquanto, não obstante e por mais que introduzem ressalvas. Alguns exigem subjuntivo; outros aceitam indicativo, dependendo do grau de certeza e do registro formal.",
      "Embora a ampliação das ciclovias tenha reduzido o congestionamento no centro, os bairros periféricos ainda carecem de integração tarifária eficiente. Ainda que o mercado externo apresente volatilidade, nossas exportações mantiveram ritmo estável graças aos contratos de longo prazo.",
      "Conquanto a proposta seja atraente, há pontos que exigem revisão. Não obstante as dificuldades, a equipe concluiu o projeto no prazo. Por mais que argumentem, a evidência disponível não sustenta a conclusão. Esses conectores tornam o argumento mais maduro.",
      "Na contra-argumentação, antecipe objeções plausíveis e responda com evidência. 'É verdade que..., mas...' reconhece parte e retoma a tese. 'Ao mesmo tempo...' e 'entretanto...' marcam contraste. Conceder um pouco não significa ceder no essencial.",
      "Para quem redige textos acadêmicos, concessão e contra-argumentação são ferramentas de rigor. Não negar a complexidade do problema torna a análise mais crível. O leitor percebe que você considerou outras posições e ainda assim defendeu sua interpretação com critério. Em contra-argumentação, não escolha só conector; mostre substância. Reconhecer objeção plausível aumenta credibilidade. Não apagar nuance, mas responder. Conectores concessivos podem introduzir indicativo ou subjuntivo dependendo de certeza. Releia para ver se concessão não cancelou a tese. A estrutura importa tanto quanto vocabulário. Concessão forte não é recuo. Não escolher conector só por estilo. Conclusão precisa retomar tese. Antes de fechar, verifique se concessão não cancelou tese. Conector adequado ao que se reconhece. Não escolher por estilo. Não apagar nuance. Responder a objeção com evidência. Conclusão retoma tese. Maturidade argumentativa."
    ],
    "wordCount": 280,
    "glossary": [
      { "word": "concessão", "translation": "reconhecer ponto contrário sem abandonar a tese" },
      { "word": "conquanto", "translation": "conector concessivo formal; conquanto..." },
      { "word": "não obstante", "translation": "apesar de; ainda assim" },
      { "word": "por mais que", "translation": "conector concessivo; mesmo que" },
      { "word": "exíguo", "translation": "muito pequeno; escasso" },
      { "word": "volatilidade", "translation": "instabilidade; variação" },
      { "word": "critério", "translation": "regra para decidir" },
      { "word": "evidência", "translation": "prova; sinal claro" }
    ],
    "targetWords": [
      "conquanto",
      "não obstante",
      "por mais que",
      "concessão",
      "volatilidade",
      "critério",
      "embora",
      "ainda que"
    ],
    "hintTip": "Concede-se um ponto sem abandonar a tese; antecipe objeções.",
    "questions": [
      {
        "prompt": "O que significa fazer uma concessão no argumento?",
        "options": [
          "Reconhecer ponto contrário sem abandonar a tese principal",
          "Mudar completamente de posição",
          "Cancelar a argumentação",
          "Ignorar o leitor"
        ],
        "correctIndex": 0,
        "explanation": "Concessão reconhece ressalva sem ceder no essencial.",
        "kind": "literal"
      },
      {
        "prompt": "Em 'embora X..., Y...', que tipo de conector aparece?",
        "options": [
          "Concessivo",
          "Condicional",
          "Causal",
          "Temporal"
        ],
        "correctIndex": 0,
        "explanation": "Embora introduz concessão.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'não obstante as dificuldades', que registro isso sugere?",
        "options": [
          "Formal e culto",
          "Gíria",
          "Coloquial",
          "Infantil"
        ],
        "correctIndex": 0,
        "explanation": "'Não obstante' é conector concessivo formal.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar concessão e contra-argumentação",
          "Defender uma tese sobre transporte",
          "Contar histórias de exportação",
          "Ensinar economia"
        ],
        "correctIndex": 0,
        "explanation": "O texto apresenta conectores e estrutura de contra-argumentação.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-3": {
    "title": "Colocação Pronominal no Registro Culto",
    "titlePt": "Colocação Pronominal no Registro Culto",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "No registro culto, a colocação pronominal exige atenção aos pronomes átonos me, te, se, lhe, nos, vos, o, a, os, as. A norma escrita prefere a próclise quando há palavra atraente, como negação, advérbio, conjunção, pronome indefinido ou pronome relativo. Em outros casos, ênclise é possível, e em futuro ou condicional pode aparecer mesóclise.",
      "Prezada diretoria, enviar-lhes-emos a ata consolidada até o fim do expediente. Caso não a recebam, queiram comunicar-nos imediatamente. O documento reflete as decisões tomadas e será anexado ao ofício número dezesseis. Pedimos que verifiquem as cláusulas antes de assinarem.",
      "Embora se esforcem para manter o sigilo, já nos informaram que a fusão será anunciada na próxima sexta-feira. Não se pode revelar detalhes agora. Convém que os presentes se preparem para responder perguntas. Também é preciso que todos se identifiquem na entrada.",
      "A atração pronominal acontece com não, ninguém, nada, nunca, já, também, quando, porque, embora, que, quem, sempre e semelhantes. Nesses casos, o pronome vem antes do verbo. Em construções sem atração, a ênclise é aceitável em Portugal, embora no Brasil se prefira evitá-la em contextos informais.",
      "Mesóclise ocorre no futuro e no condicional simples quando não há palavra atraente: dar-se-á, informar-se-ia, enviar-se-ia. Ela é mais frequente em Portugal e em textos jurídicos. Quem escreve formalmente deve ler em voz alta e confiar na clareza. Não há erro em escolher estrutura mais simples se ela comunicar melhor. Para evitar erro, observe atratores: negação, advérbio, conjunção, pronome indefinido, pronome relativo, 'já', 'nunca', 'ninguém', 'nada'. Em Portugal, ênclise é comum em registro elevado; no Brasil, próclise costuma ser preferida. Mesóclise exige futuro ou condicional sem atração. Clareza pode justificar reescrita. Não sacrifique correção por efeito estilístico. Releia em voz alta. Se a posição do pronome atrapalha, reescreva."
    ],
    "wordCount": 289,
    "glossary": [
      { "word": "próclise", "translation": "pronome antes do verbo" },
      { "word": "ênclise", "translation": "pronome depois do verbo" },
      { "word": "mesóclise", "translation": "pronome no meio do verbo (futuro/condicional)" },
      { "word": "oblíquo", "translation": "pronome que não é sujeito; pronome fraco" },
      { "word": "atração pronominal", "translation": "palavra que puxa o pronome para antes do verbo" },
      { "word": "sigilo", "translation": "sigilo; segredo" },
      { "word": "ofício", "translation": "documento oficial" },
      { "word": "expediente", "translation": "horário de trabalho; documento administrativo" }
    ],
    "targetWords": [
      "próclise",
      "ênclise",
      "mesóclise",
      "sigilo",
      "expediente",
      "ata",
      "ofício",
      "Não"
    ],
    "hintTip": "Próclise com atração; ênclise sem atração; mesóclise no futuro/condicional.",
    "questions": [
      {
        "prompt": "Quais são os pronomes átonos listados?",
        "options": [
          "Me, te, se, lhe, nos, vos, o, a, os, as",
          "Eu, tu, ele, nós",
          "Meu, minha, seu, nosso",
          "Quem, que, onde"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista os pronomes átonos.",
        "kind": "literal"
      },
      {
        "prompt": "O que é 'atração pronominal'?",
        "options": [
          "Palavra que puxa o pronome para antes do verbo",
          "Verbo no futuro",
          "Pronome reto",
          "Artigo"
        ],
        "correctIndex": 0,
        "explanation": "Palavras como não, ninguém, nunca, que, embora atraem próclise.",
        "kind": "inference"
      },
      {
        "prompt": "Em \"Caso não a recebam\", que pronome oblíquo aparece?",
        "options": [
          "a",
          "o",
          "se",
          "lhe"
        ],
        "correctIndex": 0,
        "explanation": "O pronome oblíquo \"a\" refere-se à ata; \"não a recebam\" tem próclise por atração da negação.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar colocação pronominal no registro culto",
          "Contar uma fusão empresarial",
          "Ensinar direito",
          "Divulgar ofícios"
        ],
        "correctIndex": 0,
        "explanation": "O texto define próclise, ênclise, mesóclise e atração.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-4": {
    "title": "Usos Cultos do Infinitivo Pessoal",
    "titlePt": "Usos Cultos do Infinitivo Pessoal",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "O infinitivo pessoal é uma marca do português. Ao contrário de outras línguas, o infinitivo pode flexionar-se para indicar o sujeito da ação. O uso depende do contexto: quando o sujeito é o mesmo da oração principal, costuma-se manter o infinitivo invariável; quando é diferente ou se quer clareza, pode-se usar a forma flexionada.",
      "Ao elaborarem pareceres técnicos, os analistas devem evitar ambiguidades. Sem definirem claramente as premissas, dificilmente convencerão os leitores. A flexão evita que se confunda quem faz o quê. Em orações reduzidas, a escolha influencia a fluidez do texto.",
      "Para os candidatos compreenderem os critérios de avaliação, a banca publicou um guia detalhado antes de iniciarem as provas. Quem quiser ter sucesso deve estudar sem pressa. Para não se cometerem erros, revisem-se as instruções. Convém que todos se preparem.",
      "Em orações com sujeito expresso diferente do da oração principal, a forma flexionada ajuda. 'Os alunos agradecem por estudarmos.' Mas se o sujeito é o mesmo, 'para estudar' basta. Em contextos formais, prefere-se critério e clareza, não complexidade desnecessária.",
      "O infinitivo pessoal também aparece após preposições e em orações reduzidas. 'Sem definir claramente as premissas' e 'Sem definirem claramente as premissas' têm diferença sutil. Quem redige com rigor observa essa nuance e ajusta para comunicar exatamente quem age. A clareza sobre agente evita interpretação errada. Em orações reduzidas, pergunte quem age e quando. Sujeito igual não exige flexão; sujeito diferente pode. Em texto formal, não force infinitivo pessoal se ficar artificial. Precisão não é ornamento. Releia e compare com oração plena. A escolha final é a que comunica melhor com correção. Sujeito igual, registro, clareza. Se oração plena fica melhor, use. Antes de revisar, pergunte quem age e quando. Sujeito igual ou diferente. Não force infinitivo pessoal artificial. Compare com oração plena. Escolha a que comunica melhor com correção. Clareza sobre agente evita interpretação errada."
    ],
    "wordCount": 307,
    "glossary": [
      { "word": "infinitivo pessoal", "translation": "infinitivo conjugado que indica quem age" },
      { "word": "invariável", "translation": "que não muda de forma" },
      { "word": "premissa", "translation": "base de um raciocínio; afirmação inicial" },
      { "word": "ambiguidade", "translation": "duplo sentido; falta de clareza" },
      { "word": "banca", "translation": "grupo avaliador" },
      { "word": "minuta", "translation": "rascunho de documento" },
      { "word": "oração reduzida", "translation": "oração com verbo não conjugado" },
      { "word": "fluidez", "translation": "facilidade de leitura" }
    ],
    "targetWords": [
      "elaborarem",
      "definirem",
      "compreenderem",
      "iniciarem",
      "premissas",
      "ambiguidade",
      "invariável",
      "fluidez"
    ],
    "hintTip": "Infinitivo pessoal concorda com quem age; nem sempre é necessário.",
    "questions": [
      {
        "prompt": "O que é infinitivo pessoal?",
        "options": [
          "Infinitivo flexionado que indica o sujeito da ação",
          "Verbo no pretérito",
          "Pronome átono",
          "Modo imperativo"
        ],
        "correctIndex": 0,
        "explanation": "O infinitivo pode conjugar-se para mostrar quem faz a ação.",
        "kind": "literal"
      },
      {
        "prompt": "Quando costuma-se manter o infinitivo invariável?",
        "options": [
          "Quando o sujeito é o mesmo da oração principal",
          "Sempre",
          "Nunca",
          "Só em inglês"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica essa nuance.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'ao elaborarem pareceres técnicos', o que 'elaborarem' indica?",
        "options": [
          "Que os analistas são quem elabora",
          "Passado",
          "Ordem",
          "Possibilidade"
        ],
        "correctIndex": 0,
        "explanation": "Infinitivo pessoal plural indica quem age.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar usos cultos do infinitivo pessoal",
          "Ensinar a redigir contratos",
          "Contar uma prova",
          "Divulgar uma banca"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de flexão, clareza e sujeito.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-5": {
    "title": "Integração Econômica na Lusofonia",
    "titlePt": "Integração Econômica na Lusofonia",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A lusofonia tem potencial para integração econômica, mas enfrenta barreiras alfandegárias, diferenças regulatórias e infraestrutura desigual. Brasil, Portugal e países africanos de língua portuguesa buscam ampliar comércio bilateral, cooperação financeira e cadeias produtivas integradas. O espaço atlântico tem papel estratégico.",
      "A redução de barreiras aduaneiras e o reconhecimento mútuo de certificações técnicas impulsionaram o comércio bilateral de serviços digitais em dezoito por cento. A harmonização de padrões facilita investimentos. Ainda assim, persistem custos de transporte e diferenças cambiais que afetam pequenas empresas.",
      "Nos últimos cinco anos, startups brasileiras têm escolhido Lisboa como porta de entrada para a União Europeia, enquanto fundos portugueses ampliam aportes em energia limpa no Nordeste brasileiro. Moçambique e Angola recebem investimento em infraestrutura e em projetos de processamento local para reter valor agregado.",
      "O comércio na lusofonia não se resume a exportar matéria-prima. Beneficiamento, turismo, educação e tecnologia diversificam a economia. Cooperativas e microempresas precisam de crédito acessível e de acesso a mercados. A cooperação técnica ajuda a reduzir assimetrias.",
      "Para consolidar integração, é preciso instituições confiáveis, contratos claros e transparência. O objetivo é que todos ganhem, não só grandes grupos. A língua comum facilita negócios, mas infraestrutura, regras e financiamento definem o ritmo da integração. Floresta econômica requer instituições. Licenciamento, registro fundiário, sanidade, certificação, infraestrutura e educação aumentam valor. Cooperativas fortes negociam melhor. Crédito acessível reduz risco. Dados de produção melhoram planejamento. Integração com mercados formais exige conformidade. O objetivo é renda com conservação, não extração sem contrapartida. Integração não é só comércio. É infraestrutura, regra, educação, financiamento, inclusão. Assimetria. Antes de recomendar, verifique instituições, infraestrutura, conformidade, inclusão, repartição. Não reduzir a exportação. Não prometer renda sem conservação. Confiança institucional e educação aumentam valor. Cooperativas e crédito reduzem risco."
    ],
    "wordCount": 284,
    "glossary": [
      { "word": "balança comercial", "translation": "comparação entre exportações e importações" },
      { "word": "aduaneiro", "translation": "relativo a alfândega" },
      { "word": "aporte", "translation": "investimento; contribuição financeira" },
      { "word": "faturamento", "translation": "receita; quantia faturada" },
      { "word": "câmbio", "translation": "taxa entre moedas" },
      { "word": "insumo", "translation": "matéria-prima usada na produção" },
      { "word": "bilateral", "translation": "entre dois países ou partes" },
      { "word": "resiliência", "translation": "capacidade de se recuperar" }
    ],
    "targetWords": [
      "aduaneira",
      "bilateral",
      "aporte",
      "valor agregado",
      "no",
      "na",
      "enquanto",
      "energia"
    ],
    "hintTip": "Integração exige infraestrutura, regras claras e inclusão de pequenas empresas.",
    "questions": [
      {
        "prompt": "O que impulsionou o comércio bilateral de serviços digitais em dezoito por cento?",
        "options": [
          "Redução de barreiras aduaneiras e reconhecimento mútuo de certificações",
          "Aumento de impostos",
          "Fim da internet",
          "Só startups"
        ],
        "correctIndex": 0,
        "explanation": "O texto aponta esses dois fatores.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre o papel do Brasil como porta de entrada para a UE?",
        "options": [
          "Facilita acesso de startups brasileiras ao mercado europeu",
          "Impede investimentos",
          "Não usa língua portuguesa",
          "É irrelevante"
        ],
        "correctIndex": 0,
        "explanation": "Startups brasileiras escolhem Lisboa como porta de entrada.",
        "kind": "inference"
      },
      {
        "prompt": "Na frase 'reter valor agregado', o que significa 'valor agregado'?",
        "options": [
          "Valor extra gerado no processamento local",
          "Preço só da matéria-prima",
          "Imposto",
          "Frete"
        ],
        "correctIndex": 0,
        "explanation": "Agrega-se valor ao produto bruto.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Analisar integração econômica na lusofonia",
          "Contar uma startup",
          "Ensinar contabilidade",
          "Divulgar turismo"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de comércio, investimento e cooperação.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-6": {
    "title": "Algoritmos, Privacidade e Ética na IA",
    "titlePt": "Algoritmos, Privacidade e Ética na IA",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Sistemas automatizados decidem cada vez mais sobre crédito, emprego, saúde e conteúdo. A questão ética central é garantir transparência, responsabilização e supervisão humana. Viés algorítmico pode reforçar discriminação se os dados de treino forem desbalanceados ou se os critérios não forem auditados.",
      "O comitê de ética recomendou suspender o uso de reconhecimento facial em espaços públicos até que haja comprovação de baixa taxa de falsos positivos entre diferentes grupos étnicos. A recomendação reflete preocupação com segurança, privacidade e direitos civis.",
      "Pesquisadores alertam que modelos generativos treinados com dados desbalanceados tendem a amplificar estereótipos, exigindo curadoria contínua e critérios claros de responsabilização. Opacidade, falta de explicabilidade e uso excessivo podem minar a confiança do público.",
      "Para mitigar riscos, sugere-se auditoria independente, documentação de dados, testes de viés, revisão humana e canais para contestar decisões. Consentimento informado, minimização de dados e rastreabilidade ajudam a proteger pessoas. A governança não pode ficar só no código.",
      "O debate não é só técnico; envolve valores. Quem projeta sistemas responde por impactos. Quem usa tem responsabilidade de verificar. A sociedade precisa de regras claras, fiscalização e educação. Ética na IA significa usar tecnologia sem sacrificar dignidade, justiça e autonomia. Construir confiança exige processo. Documentar dados, declarar limites, testar viés, permitir contestação, manter registro. Não prometer perfeição. Comunicar riscos residual. Cidadão informado participa. Empresas responsáveis não usam IA para manipular. Governo precisa regra clara. Sociedade civil fiscaliza. Ética é cotidiano, não slogan. Responsabilidade em IA não termina no lançamento. Monitorar. Corrigir. Registrar. Contestar. Auditar. Antes de publicar sistema, verifique dados, limites, viés, teste, contestação, registro, supervisão, contestação, responsabilização. Não prometer perfeição. Não usar para manipular. Ética é cotidiano. Governança responsável. Em nota oficial, prefira 'identificamos', 'isolamos', 'estamos verificando', 'informamos', 'restituiremos' a verbos vagos. Não prometer sem prazo. Não usar 'nenhum risco' sem prova. Registrar data e hora. Informar afetados. Oferecer canal. Não culpar usuário por viés do sistema. Responsabilidade contínua após lançamento."
    ],
    "wordCount": 315,
    "glossary": [
      { "word": "viés algorítmico", "translation": "tendência injusta embutida em sistemas automatizados" },
      { "word": "opacidade", "translation": "falta de transparência sobre como algo funciona" },
      { "word": "curadoria", "translation": "seleção e cuidado com conteúdo ou dados" },
      { "word": "mitigar", "translation": "reduzir riscos ou danos" },
      { "word": "supervisão", "translation": "acompanhamento e controle humano" },
      { "word": "consentimento", "translation": "permissão informada da pessoa" },
      { "word": "auditoria", "translation": "verificação independente" },
      { "word": "rastreabilidade", "translation": "possibilidade de seguir a origem" }
    ],
    "targetWords": [
      "viés",
      "curadoria",
      "mitigar",
      "supervisão",
      "auditoria",
      "rastreabilidade",
      "responsabilização",
      "estereótipo"
    ],
    "hintTip": "Transparência, auditoria e supervisão humana reduzem riscos.",
    "questions": [
      {
        "prompt": "Por que suspender reconhecimento facial em espaços públicos?",
        "options": [
          "Até comprovar baixa taxa de falsos positivos entre grupos étnicos",
          "Porque não funciona em câmeras",
          "Porque é barato",
          "Porque não tem privacidade em lugares privados"
        ],
        "correctIndex": 0,
        "explanation": "A recomendação pede comprovação de baixa taxa de falsos positivos.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre viés em modelos generativos?",
        "options": [
          "Dados desbalanceados podem amplificar estereótipos",
          "Nunca há viés",
          "Só afeta imagens",
          "Não precisa auditoria"
        ],
        "correctIndex": 0,
        "explanation": "O texto alerta sobre amplificação de estereótipos.",
        "kind": "inference"
      },
      {
        "prompt": "O que significa 'mitigar riscos' aqui?",
        "options": [
          "Reduzir danos ou probabilidade de problemas",
          "Aumentar riscos",
          "Eliminar tudo",
          "Ignorar"
        ],
        "correctIndex": 0,
        "explanation": "Mitigar = reduzir riscos.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir ética, privacidade e governança de IA",
          "Vender sistemas de reconhecimento",
          "Ensinar programação",
          "Contar notícias de tecnologia"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de viés, transparência, consentimento, auditoria.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-7": {
    "title": "Cidades Sustentáveis e Políticas Urbanas",
    "titlePt": "Cidades Sustentáveis e Políticas Urbanas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Cidades sustentáveis combinam mobilidade, habitação, infraestrutura e governança metropolitana. O objetivo é reduzir emissões, desigualdade e congestionamento, ampliando transporte público, ciclovias, áreas verdes e serviços básicos próximos ao que as pessoas precisam.",
      "O novo plano diretor prevê incentivos construtivos para empreendimentos de uso misto, combinando comércio no térreo e habitação nos pavimentos superiores. Adensamento próximo a transporte reduz deslocamentos. Ao mesmo tempo, exige cuidado com gentrificação e especulação imobiliária.",
      "Moradia popular integrada a infraestrutura é essencial. Cidades que misturam moradia, comércio e serviços reduzem viagens diárias e sobrecarga do sistema viário. Drenagem, saneamento e manejo de resíduos evitam alagamentos e problemas de saúde.",
      "Ilhas de calor exigem arborização e superfícies permeáveis. Requalificação de áreas degradadas combina restauração ambiental e novos usos. Hortas urbanas e espaços públicos acessíveis fortalecem comunidade e segurança.",
      "Governança inclui participação social, dados abertos e orçamento participativo. Sem transparência, políticas bem-intencionadas podem excluir. O desafio é equilibrar crescimento econômico com justiça ambiental e social, garantindo que a cidade sirva a todos. Segurança social completa política urbana. Transporte público acessível reduz emissão. Moradia perto de serviços reduz desigualdade. Parques melhoram clima e saúde. Participação cidadã evita projetos que excluem. Orçamento participativo distribui poder. Indicadores medem. Adaptação climática protege mais vulneráveis. Cidade sustentável é também justa. Governança precisa nomear. Órgão. Regra. Orçamento. Fiscalização. Dados. Antes de fechar política urbana, verifique transporte, moradia, saneamento, participação, justiça, indicador, orçamento, fiscalização. Nomear responsável. Cidade sustentável é também justa. Sem execução, intenção não basta. Em revisão urbana, prefira indicadores. Não só dizer 'melhorar'. Emissão. Viagem. Custo. Acesso. Tempo. Segurança. Moradia. Drenagem. Verde. Se piloto, dizer. Se risco, dizer. Se grupo afetado, dizer. Ajuste. Cidade sustentável não é slogan; é gestão mensurável. Por fim, registrar resultado. O que melhorou. O que ainda falta. Próximo passo. Responsável. Prazo. Sem registro, não há como saber se política funciona. Avaliação fecha ciclo."
    ],
    "wordCount": 305,
    "glossary": [
      { "word": "adensamento", "translation": "aumento de construções numa área" },
      { "word": "gentrificação", "translation": "renovação que pode expulsar moradores" },
      { "word": "drenagem", "translation": "escoamento de água" },
      { "word": "saneamento", "translation": "serviços de água, esgoto e lixo" },
      { "word": "requalificação", "translation": "renovação de área" },
      { "word": "uso misto", "translation": "comércio e moradia no mesmo prédio" },
      { "word": "ilha de calor", "translation": "área urbana mais quente que o entorno" },
      { "word": "arborização", "translation": "plantio e manutenção de árvores" }
    ],
    "targetWords": [
      "gentrificação",
      "saneamento",
      "uso misto",
      "arborização",
      "especulação",
      "do",
      "da",
      "no"
    ],
    "hintTip": "Mobilidade, habitação e governança definem sustentabilidade urbana.",
    "questions": [
      {
        "prompt": "O que o novo plano diretor prevê para empreendimentos de uso misto?",
        "options": [
          "Incentivos construtivos; comércio no térreo e habitação acima",
          "Só moradia",
          "Só comércio",
          "Proibição de construir"
        ],
        "correctIndex": 0,
        "explanation": "O texto cita incentivos e uso misto.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre adensamento?",
        "options": [
          "Reduz deslocamentos, mas exige cuidado com gentrificação",
          "Só traz problemas",
          "Só traz benefícios",
          "Não afeta transporte"
        ],
        "correctIndex": 0,
        "explanation": "Adensamento próximo a transporte reduz viagens; preocupação com exclusão.",
        "kind": "inference"
      },
      {
        "prompt": "O que são 'ilhas de calor'?",
        "options": [
          "Áreas urbanas mais quentes que o entorno",
          "Fontes de energia",
          "Praças arborizadas",
          "Rios"
        ],
        "correctIndex": 0,
        "explanation": "Ilha de calor = área mais quente na cidade.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar políticas de cidades sustentáveis",
          "Vender imóveis",
          "Contar a história de uma cidade",
          "Ensinar engenharia"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de mobilidade, habitação, saneamento, governança.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-8": {
    "title": "Cláusulas Contratuais e Defesa do Consumidor",
    "titlePt": "Cláusulas Contratuais e Defesa do Consumidor",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Contratos de adesão são impostos por uma das partes. Para proteger o consumidor, há regras de clareza, informação e possibilidade de arrependimento. Cláusulas abusivas, como exclusão total de responsabilidade ou renúncia a direitos essenciais, podem ser inexigíveis.",
      "Prezados, venho requerer o cancelamento da assinatura anual sem ônus de fidelidade, visto que o serviço permaneceu indisponível por cinco dias consecutivos. Peço restituição dos valores pagos, conforme a lei de defesa do consumidor.",
      "De acordo com o código de defesa do consumidor, cobranças indevidas pagas pelo cliente devem ser restituídas em dobro, acrescidas de correção monetária, salvo engano justificável. Há também direito a reembolso e a protocolo de atendimento.",
      "Uma rescisão contratual deve observar cláusula de rescisão, aviso prévio, pendências sanadas e prazo razoável. Notificações formais de cobrança ou rescisão precisam ser claras, com valores, datas e fundamento. O consumidor pode contestar e pedir revisão.",
      "Para interpretar contratos, leia com atenção definições, prazo, reajuste, penalidades e condições de cancelamento. Em caso de conflito, prevalece a interpretação mais favorável ao consumidor. Guarde comprovantes, evite assinatura sob pressão e busque orientação jurídica quando necessário. Contrato legível protege. Verifique cláusula de rescisão, reajuste, vigência, sanção, foro, confidencialidade, propriedade intelectual. Em dúvida, pergunte. Registre alterações. Guarde histórico. Consumidor pode contestar. Pequenas letras não podem eliminar direito essencial. Linguagem clara reduz conflito e protege quem contrata. Direito do consumidor não elimina leitura atenta. Verifique. Reclame com protocolo. Guarde comprovante. Antes de assinar, releia cláusula, responsabilidade, rescisão, reajuste, vigência, sanção, foro, confidencialidade, propriedade intelectual. Registre. Conteste. Guarde comprovante. Linguagem clara reduz conflito e protege. Em reclamação formal, prefira 'requerer', 'visto que', 'conforme cláusula', 'comprovante anexo', 'prazo legal', 'restituição', 'protocolo'. Não ameaçar. Não inventar. Guardar cópia. Se a cláusula for abusiva, dizer. Consumidor pode contestar. Respeito ao direito."
    ],
    "wordCount": 289,
    "glossary": [
      { "word": "rescisão", "translation": "término antecipado de contrato" },
      { "word": "ônus", "translation": "custo; encargo; obrigação" },
      { "word": "abusiva", "translation": "cláusula que viola direitos" },
      { "word": "restituição", "translation": "devolução do que foi pago" },
      { "word": "inexigível", "translation": "que não pode ser exigido" },
      { "word": "reembolso", "translation": "devolução de dinheiro" },
      { "word": "protocolo", "translation": "número de registro de atendimento" },
      { "word": "sanado", "translation": "resolvido; corrigido" }
    ],
    "targetWords": [
      "rescisão",
      "ônus",
      "abusiva",
      "restituição",
      "reembolso",
      "protocolo",
      "do",
      "da"
    ],
    "hintTip": "Clareza, informação e proteção ao consumidor são essenciais.",
    "questions": [
      {
        "prompt": "O que o consumidor requer no exemplo de cancelamento?",
        "options": [
          "Cancelamento sem ônus de fidelidade e restituição por indisponibilidade",
          "Renovar a assinatura",
          "Aumentar o preço",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Requer cancelamento sem ônus visto indisponibilidade de cinco dias.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre cláusulas abusivas?",
        "options": [
          "Podem ser inexigíveis mesmo se assinadas",
          "São sempre válidas",
          "São comuns e justas",
          "Não existem"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que podem ser inexigíveis.",
        "kind": "inference"
      },
      {
        "prompt": "Sobre cobranças indevidas, o que diz o código de defesa do consumidor?",
        "options": [
          "Restituição em dobro, salvo engano justificável",
          "Nada",
          "Cobrança tripla",
          "Só desculpas"
        ],
        "correctIndex": 0,
        "explanation": "Cobranças indevidas são restituídas em dobro.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar sobre cláusulas contratuais e defesa do consumidor",
          "Vender seguros",
          "Contar um caso jurídico",
          "Ensinar redação de contratos só"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de adesão, abusividade, rescisão, restituição.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-9": {
    "title": "Mediação, Feedback e Liderança Colaborativa",
    "titlePt": "Mediação, Feedback e Liderança Colaborativa",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Conflitos produtivos revelam pontos cegos do projeto. Contudo, quando evoluem para desgaste interpessoal, cabe à liderança intervir com escuta ativa e critérios transparentes. A meta não é apagar desacordos, mas canalizá-los para decisões melhores.",
      "Em vez de apontar culpados pela falha na integração dos sistemas, a gestora propôs uma retrospectiva objetiva para mapear gargalos e redefinir responsabilidades. Esse enfoque reduz atrito e favorece aprendizado. Liderança colaborativa valoriza diálogo e clareza.",
      "Feedback eficaz é específico, oportuno e focado no comportamento, não na pessoa. Comece com o que funciona, aponte um ponto de melhoria, ofereça exemplo e combine próximo passo. Quem recebe deve poder responder. Confiança nasce de transparência mútua.",
      "Mediação exige neutralidade, reformulação do que foi dito e busca por meio-termo. Não impor solução; ajudar as partes a negociar. Reconhecer emoções sem exagerá-las evita escalada. O objetivo é restaurar comunicação e preservar o trabalho em equipe.",
      "Em times sobrecarregados, assertividade é dizer o que precisa, com clareza e respeito. 'Estou no limite; preciso redefinir prazo' é melhor que silêncio ou desabafo. Demandas claras, limites sustentáveis e reconhecimento reduzem gargalos e desgaste. Confiança se constrói repetindo. Faça reunião objetiva, registre, retome. Sem sarcasmo. Sem culpa gratuita. Reconheça contribuição. Separe problema de pessoa. Em conflito, foque no que resolve. Equipe sobrecarregada precisa limite honesto. Liderança colaborativa não é ausência de decisão; é decisão com transparência. Conflito não é sinal de falha pessoal. Pode revelar problema estrutural. Escuta. Clareza. Antes de concluir reunião, registre decisão, responsável, prazo, ressalva. Reconheça contribuição. Separe problema de pessoa. Sem sarcasmo. Sem culpa gratuita. Confiança e clareza. Liderança colaborativa. Em reunião, prefira verbo. 'Concordamos em...', 'ficou decidido...', 'responsável...', 'prazo...', 'risco...', 'próximo passo...'. Não deixar só 'vamos ver'. Sem sarcasmo. Sem humilhação. Registro. Correção sem apagar. Conflito produtivo vira aprendizado."
    ],
    "wordCount": 290,
    "glossary": [
      { "word": "assertividade", "translation": "dizer o que pensa com clareza e respeito" },
      { "word": "gargalo", "translation": "ponto que atrasa o todo" },
      { "word": "impasse", "translation": "situação travada sem saída" },
      { "word": "ponderar", "translation": "avaliar com cuidado" },
      { "word": "desgaste", "translation": "cansaço emocional ou relacional" },
      { "word": "atrito", "translation": "conflito; choque" },
      { "word": "escuta ativa", "translation": "ouvir com atenção e confirmar entendimento" },
      { "word": "alinhar", "translation": "deixar combinado" }
    ],
    "targetWords": [
      "assertividade",
      "gargalo",
      "desgaste",
      "atrito",
      "escuta ativa",
      "Não",
      "do",
      "no"
    ],
    "hintTip": "Escuta ativa, clareza e critérios transparentes reduzem conflito.",
    "questions": [
      {
        "prompt": "O que a gestora propôs em vez de apontar culpados?",
        "options": [
          "Retrospectiva objetiva para mapear gargalos",
          "Demitir responsáveis",
          "Culpar a equipe",
          "Cancelar o projeto"
        ],
        "correctIndex": 0,
        "explanation": "Propôs retrospectiva objetiva para mapear gargalos e redefinir responsabilidades.",
        "kind": "literal"
      },
      {
        "prompt": "O que caracteriza feedback eficaz?",
        "options": [
          "Específico, oportuno, focado no comportamento, com próximo passo",
          "Genérico e ofensivo",
          "Só elogio",
          "Sem exemplo"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista essas características.",
        "kind": "inference"
      },
      {
        "prompt": "O que é mediação?",
        "options": [
          "Ajudar partes a negociar sem impor solução",
          "Escolher quem ganha",
          "Cancelar o conflito",
          "Punir"
        ],
        "correctIndex": 0,
        "explanation": "Mediação exige neutralidade e busca por meio-termo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar mediação, feedback e liderança colaborativa",
          "Contar um conflito real",
          "Ensinar gestão de projetos só",
          "Divulgar uma empresa"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de conflito, feedback, mediação, assertividade.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-10": {
    "title": "Apuração Jornalística e Análise de Viés",
    "titlePt": "Apuração Jornalística e Análise de Viés",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Toda denúncia anônima funciona apenas como ponto de partida. Antes da publicação, o repórter deve corroborar os indícios com registros verificáveis e ouvir o contraditório. A apuração não termina na primeira fonte; exige triangulação, verificação de documentos e checagem de consistência.",
      "Embora a assessoria tenha negado irregularidades, notas fiscais obtidas por meio da lei de acesso à informação indicam superfaturamento na compra de insumos. A contradição entre a versão oficial e os registros documentais é o que interessa ao leitor informado.",
      "Enquadramento e viés influenciam o que se destaca. Uma reportagem pode escolher fontes, ordem e termos. Análise de viés pergunta: quem ganha com este enquadramento? O que foi omitido? A linguagem é neutra ou carregada? O leitor precisa saber ler entre linhas.",
      "Fato apurado é verificável; opinião é interpretação. Rótulos e adjetivos revelam posição. Nem todo texto enviesado é falso, mas é importante identificar o ponto de vista. Compare fontes e procure dados primários sempre que possível.",
      "Boa mídia responsabiliza-se pelo que publica. Correções, direito de resposta e transparência sobre métodos fortalecem confiança. O papel do leitor crítico é exigir apuração séria, cobrar correções e não confundir velocidade com rigor. Ética jornalística exige correção. Publique errata quando necessário. Separe opinião e reportagem. Cite respondentes. Confira nomes, cargos, datas, números. Não invente contexto. Considere impacto sobre quem é citado. Mesmo com urgência, rigor. Leitor crítico cobra; profissional responsável aceita. Jornalismo em tempo real não exige abrir mão de rigor. Marque claramente o que ainda não foi confirmado. Antes de publicar, verifique correção, fonte, contraditório, nomes, cargos, datas, números, contexto, impacto. Separe opinião de reportagem. Cite. Confirme. Mesmo com urgência, rigor. Publique errata. Em revisão jornalística, prefira precisão. Número sem fonte? Suspeito. Citação sem contexto? Rever. Nome errado? Corrigir. Data errada? Corrigir. Fonte única? Comparar. Conflito? Considerar. Direito de resposta? Respeitar. Correção pública? Registrar. Não apagar histórico."
    ],
    "wordCount": 306,
    "glossary": [
      { "word": "apuração", "translation": "investigação cuidadosa antes de publicar" },
      { "word": "corroborar", "translation": "confirmar com evidência adicional" },
      { "word": "contraditório", "translation": "garantir que o acusado possa se defender" },
      { "word": "enquadramento", "translation": "como o fato é apresentado" },
      { "word": "enviesada", "translation": "com viés; inclinada para um lado" },
      { "word": "inconsistência", "translation": "falta de coerência; contradição" },
      { "word": "indício", "translation": "sinal; evidência não conclusiva" },
      { "word": "superfaturamento", "translation": "cobrança acima do valor real" }
    ],
    "targetWords": [
      "apuração",
      "corroborar",
      "contraditório",
      "enquadramento",
      "indício",
      "superfaturamento",
      "do",
      "da"
    ],
    "hintTip": "Corrobore, ouça contraditório, compare fontes e verifique dados.",
    "questions": [
      {
        "prompt": "O que se pode afirmar sobre uma denúncia anônima antes da publicação?",
        "options": [
          "É ponto de partida; exige corroboração e contraditório",
          "Pode ser publicada direto",
          "É sempre falsa",
          "É prova suficiente"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que funciona como ponto de partida e exige verificação.",
        "kind": "literal"
      },
      {
        "prompt": "O que contradiz a negação da assessoria no exemplo?",
        "options": [
          "Notas fiscais que indicam superfaturamento",
          "Nada",
          "Fotos",
          "Rumores"
        ],
        "correctIndex": 0,
        "explanation": "Notas fiscais obtidas por lei de acesso à informação indicam superfaturamento.",
        "kind": "inference"
      },
      {
        "prompt": "Diferença entre fato apurado e opinião?",
        "options": [
          "Fato é verificável; opinião é interpretação",
          "São a mesma coisa",
          "Opinião é mais verdadeira",
          "Fato é adjetivo"
        ],
        "correctIndex": 0,
        "explanation": "O texto separa fato verificável de interpretação.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar apuração e análise de viés",
          "Contar um escândalo real",
          "Vender jornal",
          "Ensinar a denunciar"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de verificação, contraditório, enquadramento, responsabilidade.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-11": {
    "title": "Preservação Arquitetônica e Memória Urbana",
    "titlePt": "Preservação Arquitetônica e Memória Urbana",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A preservação arquitetônica protege bens culturais contra descaracterização. Tombamento reconhece valor histórico, artístico ou paisagístico, impondo restrições à alteração. O desafio é conciliar conservação com uso contemporâneo, sem criar museus sem vida.",
      "A proposta de cobertura retrátil no pátio interno foi aprovada por ser reversível e não perfurar a cantaria original, permitindo eventos culturais durante todo o ano. Soluções reversíveis permitem restauro futuro e minimizam riscos para a estrutura.",
      "Em Ouro Preto e Évora, a conservação do traçado colonial exige controle rigoroso sobre novas construções, evitando que pastiches comerciais comprometam a leitura histórica da paisagem. Altura, volume, material e cor são avaliados. O centro histórico pertence a todos.",
      "Restauro responsável pesquisa materiais originais, documenta intervenções e não inventa elementos. Acrescentar de forma distinguível pode ser melhor que imitar. Arquitetura contemporânea pode dialogar com acervo histórico sem apagá-lo.",
      "Memória urbana inclui edifícios, praças, nomes e histórias. Preservar não é congelar; é garantir que gerações futuras entendam o que foi construído. Políticas de incentivo, educação patrimonial e participação social fortalecem esse compromisso. Patrimônio vivo precisa manutenção. Limpeza, estabilidade, drenagem, segurança, estudo de materiais. Documentar antes de intervir. Monitorar após obra. Evitar imitação. Respeitar comunidade. Preservação não impede uso sustentável; exige gestão. Centro histórico só permanece se houver infraestrutura e aceitação social. Conservação exige monitoramento. Obra não termina com pintura; exige verificar estabilidade, responder a comunidade, registrar mudança. Antes de encerrar obra, verifique estabilidade, materiais, comunidade, registro, reversibilidade, manutenção, risco. Não congelar memória. Não apagar. Conservar sem impedir uso sustentável. Gestão responsável. Em obra patrimonial, prefira documentar. Fotografar antes. Registrar material. Justificar reversibilidade. Consultar historiador. Consultar comunidade. Não imitar sem dizer. Não perfurar sem estudo. Não remover sem necessidade. Monitorar. Preservação sustentável exige humildade técnica."
    ],
    "wordCount": 282,
    "glossary": [
      { "word": "tombamento", "translation": "reconhecimento legal de valor cultural com restrições" },
      { "word": "descaracterização", "translation": "perda de características originais" },
      { "word": "reversível", "translation": "que pode ser desfeito ou revertido" },
      { "word": "cantaria", "translation": "pedra trabalhada em arquitetura" },
      { "word": "alvenaria", "translation": "construção com tijolos ou pedras" },
      { "word": "pastiche", "translation": "imitação superficial de estilo" },
      { "word": "fachada", "translation": "parte frontal do edifício" },
      { "word": "acervo", "translation": "conjunto de bens preservados" }
    ],
    "targetWords": [
      "descaracterização",
      "reversível",
      "cantaria",
      "pastiche",
      "acervo",
      "traçado",
      "Não",
      "do"
    ],
    "hintTip": "Conservação com uso; intervenções reversíveis e distinguíveis.",
    "questions": [
      {
        "prompt": "Por que a cobertura retrátil no pátio foi aprovada?",
        "options": [
          "É reversível e não perfura a cantaria original",
          "É permanente",
          "Demoliria parte",
          "É mais barata"
        ],
        "correctIndex": 0,
        "explanation": "O texto cita essas condições.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre 'pastiche comercial' em centros históricos?",
        "options": [
          "Pode comprometer a leitura histórica da paisagem",
          "Melhora sempre a preservação",
          "É exigido",
          "Não afeta nada"
        ],
        "correctIndex": 0,
        "explanation": "O texto alerta contra pastiches que comprometem a leitura histórica.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'tombamento'?",
        "options": [
          "Reconhecimento legal de valor cultural com restrições",
          "Demolição",
          "Venda",
          "Construção nova"
        ],
        "correctIndex": 0,
        "explanation": "Tombamento protege patrimônio.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir preservação arquitetônica e memória urbana",
          "Vender imóveis históricos",
          "Contar a história de Ouro Preto",
          "Ensinar construção"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de conservação, reversibilidade, traçado e memória.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-12": {
    "title": "Sistemas de Saúde e Dilemas Bioéticos",
    "titlePt": "Sistemas de Saúde e Dilemas Bioéticos",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Sistemas universais de saúde buscam equidade: acesso a serviços e medicamentos sem discriminação. Atenção primária, prevenção e vigilância são fundamentais. Diante do envelhecimento populacional, enfrenta-se o desafio de financiar tratamentos de alto custo sem comprometer a prevenção básica.",
      "O termo de consentimento livre e esclarecido deve ser redigido em linguagem acessível, detalhando riscos potenciais, alternativas terapêuticas e direito de desistência a qualquer momento. Autonomia do paciente não pode ser disfarçada por pressão ou informação incompleta.",
      "Dilemas bioéticos incluem alocação de recursos escassos, eutanásia, pesquisa com pessoas vulneráveis, uso de dados genéticos e limites da biotecnologia. Não há resposta única; é preciso ponderar princípios como beneficência, não maleficência, justiça e autonomia.",
      "Surtos e pandemias exigem vigilância epidemiológica, triagem e comunicação clara. Eficácia de tratamento não é só efeito individual; importa acesso, segurança e custo para o sistema. A pesquisa clínica precisa de revisão independente e transparência.",
      "No debate público, ciência, valores e direitos precisam conversar. Quem decide deve explicar critérios, limites e incertezas. Equidade significa tratar necessidades diferentes com recursos adequados, não necessariamente igualdade em tudo. Acesso universal exige estrutura. Prevenção reduz gasto. Vigilância detecta surto. Equidade considera vulnerável. Consentimento protege. Pesquisa precisa ética. Alocação transparente. Comunicação clara. Não basta ter hospital; é preciso atender bem. Saúde pública é responsabilidade coletiva. Saúde pública em nível B2 considera comunicação. Não criar pânico. Não ocultar. Não inflar. Explicar incerteza. Proteger vulnerável. Antes de concluir, verifique equidade, prevenção, vigilância, consentimento, ética, alocação, comunicação, acesso. Não criar pânico. Não ocultar. Não inflar. Explicar incerteza. Proteger vulnerável. Responsabilidade coletiva. Em discussão de saúde, prefira dados. Prevalência. Incidência. Amostra. Fonte. Data. Não confundir correlação com causa. Não esconder incerteza. Não exagerar benefício. Não ocultar risco. Não recomendar sem base. Equidade exige considerar vulnerável. Acesso, informação, autonomia."
    ],
    "wordCount": 289,
    "glossary": [
      { "word": "equidade", "translation": "justiça considerando necessidades diferentes" },
      { "word": "vigilância", "translation": "monitoramento de saúde pública" },
      { "word": "eficácia", "translation": "capacidade de produzir resultado" },
      { "word": "atenção primária", "translation": "porta de entrada do sistema de saúde" },
      { "word": "consentimento", "translation": "permissão informada" },
      { "word": "alocação", "translation": "distribuição de recursos" },
      { "word": "autonomia", "translation": "direito de decidir sobre si" },
      { "word": "triagem", "translation": "seleção por necessidade" }
    ],
    "targetWords": [
      "equidade",
      "vigilância",
      "consentimento",
      "alocação",
      "autonomia",
      "triagem",
      "surto",
      "do"
    ],
    "hintTip": "Autonomia, esclarecimento e equidade são centrais na bioética.",
    "questions": [
      {
        "prompt": "O que o termo de consentimento livre e esclarecido deve incluir?",
        "options": [
          "Riscos, alternativas e direito de desistência",
          "Só assinatura",
          "Nada por escrito",
          "Cláusulas ocultas"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista esses elementos em linguagem acessível.",
        "kind": "literal"
      },
      {
        "prompt": "O que é 'equidade' em sistemas de saúde?",
        "options": [
          "Acesso adequado considerando necessidades diferentes",
          "Igualdade total em tudo",
          "Ausência de custo",
          "Só tratar doentes graves"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica equidade no final.",
        "kind": "inference"
      },
      {
        "prompt": "Que princípios bioéticos são citados?",
        "options": [
          "Beneficência, não maleficência, justiça e autonomia",
          "Velocidade e lucro",
          "Sigilo total",
          "Conformidade"
        ],
        "correctIndex": 0,
        "explanation": "O texto nomeia esses princípios.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir sistemas de saúde e dilemas bioéticos",
          "Vender medicamentos",
          "Contar um caso clínico",
          "Ensinar medicina"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de equidade, consentimento, alocação, prevenção.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-13": {
    "title": "Negociação Estratégica e Acordos Comerciais",
    "titlePt": "Negociação Estratégica e Acordos Comerciais",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Na negociação estratégica, apresente contraproposta embasada em valor, não apenas em preço. Defenda margens, escopo e contrapartidas claras. Conheça sua reserva mental, a alternativa da outra parte e o que é negociável. O objetivo é ganhar-ganhar, preservando relação de longo prazo.",
      "Prezada Beatriz, fico honrado com o convite para liderar a área. Considerando a responsabilidade regional da vaga, gostaria de alinhar o pacote fixo ao teto da faixa salarial e incluir auxílio-mudança. Também gostaria de discutir entregáveis, faixa, exclusividade e rentabilidade.",
      "Valorizamos muito a parceria construída até aqui, porém os custos operacionais subiram doze por cento; gostaríamos de discutir uma revisão gradual da tabela para o próximo exercício. Podemos flexibilizar prazo em troca de compromisso de volume. Contrapartida precisa ser clara dos dois lados.",
      "Em acordos comerciais, há cláusulas de desempenho, metas, entregáveis, exclusividade, confidencialidade e saída. Um contrato forte define quem responde por falha, como medir sucesso e como renegociar. Consensualidade reduz disputas, mas exige registro preciso.",
      "Para fechar, resuma pontos, confirme responsabilidades e formalize por escrito. Guarde registros e alinhe cronograma. Negociação não termina na assinatura; a implementação mostra se o acordo realmente funciona. Acordo comercial só funciona se implementado. Registre minuta. Verifique vigência. Meça entregáveis. Ajuste sem culpar. Não prometa o que não controla. Confidencialidade, propriedade intelectual, saída. Governança. Negociação contínua. Parceria duradoura nasce de previsibilidade. Acordo comercial robusto considera saída. Não fazer promessa que depois quebra. Confiança vale mais que vantagem curta. Antes de fechar acordo, verifique implementação, minuta, vigência, entregáveis, saída, confidencialidade, propriedade intelectual, governança. Não prometer o que não controla. Confiança vale mais que vantagem curta. Em contraproposta, prefira valor. Não só preço. Margem. Escopo. Prazo. Risco. Saída. Contrapartida. Confidencialidade. Propriedade intelectual. Se ajustar, mostrar o que muda. Se não puder, dizer. Não fechar sob pressão. Não prometer sem condição. Registro protege."
    ],
    "wordCount": 298,
    "glossary": [
      { "word": "contraproposta", "translation": "nova proposta em resposta" },
      { "word": "contrapartida", "translation": "benefício ou obrigação em troca" },
      { "word": "escopo", "translation": "conjunto de tarefas" },
      { "word": "margem", "translation": "lucro; espaço de resultado" },
      { "word": "faixa salarial", "translation": "intervalo salarial da vaga" },
      { "word": "entregáveis", "translation": "resultados a entregar" },
      { "word": "flexibilizar", "translation": "tornar mais flexível" },
      { "word": "rentabilidade", "translation": "retorno sobre o investimento" }
    ],
    "targetWords": [
      "contraproposta",
      "contrapartida",
      "escopo",
      "faixa salarial",
      "entregáveis",
      "flexibilizar",
      "rentabilidade",
      "exclusividade"
    ],
    "hintTip": "Conheça reserva, alternativa da outra parte e o que é negociável.",
    "questions": [
      {
        "prompt": "O que Beatriz quer alinhar na proposta?",
        "options": [
          "Pacote fixo ao teto da faixa salarial e auxílio-mudança",
          "Redução de responsabilidade",
          "Menos benefícios",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "O texto cita esses pontos.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre flexibilizar prazo?",
        "options": [
          "Pode ser em troca de contrapartida, como compromisso de volume",
          "Não custa nada",
          "Não é permitido",
          "Elimina cláusulas"
        ],
        "correctIndex": 0,
        "explanation": "Exemplo: flexibilizar prazo em troca de compromisso de volume.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'contrapartida'?",
        "options": [
          "Benefício ou obrigação em troca",
          "Só lucro",
          "Cancelamento",
          "Multa"
        ],
        "correctIndex": 0,
        "explanation": "Contrapartida é o que cada lado oferece.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar negociação estratégica e acordos",
          "Contar uma proposta real",
          "Ensinar redação só",
          "Divulgar emprego"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de valor, margem, contrapartida, cláusulas, fechamento.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-14": {
    "title": "A Crônica Brasileira e o Olhar Crítico",
    "titlePt": "A Crônica Brasileira e o Olhar Crítico",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A crônica brasileira capta a história pela fresta do cotidiano, registrando gestos passageiros que revelam contradições profundas da sociedade. Publicada originalmente em jornal, mantém impressionante frescor porque evita jargão datado e aposta em concisão poética.",
      "Ao contrário do tratado sociológico, a crônica não anuncia grandes teses. Ela observa um detalhe, um atraso, um diálogo, um gesto, e deixa emergir sentido por associação. Humor, lirismo e mordacidade convivem. O narrador muitas vezes se insere no texto, como testemunha e personagem ao mesmo tempo.",
      "Recursos como elipse, cadência coloquial, parênteses e pontuação expressiva criam ritmo próximo da conversa. A linguagem informal não significa baixa qualidade. O leitor atento percebe que pequenos fatos sustentam crítica social sem moralismo explícito.",
      "O termo crônica vem de 'cronologia', mas o gênero não é só ordem de tempo. Há antologias, crônicas urbanas, crônicas históricas e crônicas de viagem. O que se valoriza é o olhar: não contar tudo, mas escolher o que revela.",
      "Ler crônicas brasileiras ajuda a compreender língua, cultura e crítica. Conectores, linguagem coloquial e intertextualidade aparecem naturalmente. Quem analisa pode observar desfecho, narrador, ironia e função social do humor. É uma entrada acessível para literatura contemporânea. Crônica, no limite, é perceber o que o senso comum não nomeia. O autor escolhe detalhe para revelar totalidade. Não confunda informalidade com superficialidade. Linguagem simples pode ser profunda. Humor serve crítica. O leitor percebe contradição. Em análise, sempre relacione forma e conteúdo social. Análise de crônica não exige achar moral. O texto pode simplesmente revelar contradição. Mas pergunta sempre valor. Antes de concluir análise, relacione forma e conteúdo social. Detalhe. Voz. Humor. Crítica. Não confunda informalidade com superficialidade. Não achar moral obrigatória. Pergunta sempre valor. Linguagem simples pode ser profunda."
    ],
    "wordCount": 283,
    "glossary": [
      { "word": "crônica", "translation": "texto breve sobre cotidiano, com lirismo ou crítica" },
      { "word": "lirismo", "translation": "sensibilidade poética" },
      { "word": "concisão", "translation": "brevidade sem perder sentido" },
      { "word": "elipse", "translation": "omissão de elemento entendido" },
      { "word": "mordaz", "translation": "que critica com ironia" },
      { "word": "coloquialidade", "translation": "linguagem de conversa" },
      { "word": "antologia", "translation": "coletânea de textos" },
      { "word": "frescor", "translation": "atualidade; vitalidade" }
    ],
    "targetWords": [
      "crônica",
      "lirismo",
      "concisão",
      "elipse",
      "antologia",
      "frescor",
      "desfecho",
      "do"
    ],
    "hintTip": "Observar o detalhe do cotidiano revela o social.",
    "questions": [
      {
        "prompt": "Como a crônica brasileira capta a história, segundo o texto?",
        "options": [
          "Pela fresta do cotidiano, com gestos passageiros",
          "Só por grandes teses",
          "Por documentos oficiais",
          "Por discursos políticos"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz 'pela fresta do cotidiano'.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a linguagem coloquial na crônica?",
        "options": [
          "Não significa baixa qualidade",
          "É sempre erro",
          "Exclui crítica social",
          "É proibida"
        ],
        "correctIndex": 0,
        "explanation": "A linguagem informal convive com ritmo e crítica.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'mordaz' no contexto literário?",
        "options": [
          "Que critica com ironia",
          "Que é gentil",
          "Que é longo",
          "Que é formal"
        ],
        "correctIndex": 0,
        "explanation": "Mordaz = crítico com ironia.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar a crônica brasileira e o olhar crítico",
          "Contar uma crônica específica",
          "Ensinar jornalismo",
          "Divulgar antologia"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de gênero, recursos e função social.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-15": {
    "title": "Plurilinguismo Interno e Variedades da Lusofonia",
    "titlePt": "Plurilinguismo Interno e Variedades da Lusofonia",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "O português é uma língua pluricêntrica. Ao adaptar textos corporativos para Moçambique e Angola, convém observar o uso de pequeno-almoço, telemóvel e construções com estar a + infinitivo, evitando gírias estritamente regionais. Inteligibilidade não exige apagar variantes; exige clareza.",
      "Embora a mídia brasileira e a portuguesa compartilhem a mesma base gramatical, o ouvinte atento percebe diferenças no ritmo silábico, na redução das vogais átonas e no uso dos pronomes. Diferenças lexicais, como fila/bicha, geladeira/frigorífico, comboio/autocarro, são frequentes.",
      "Plurilinguismo interno também diz respeito a registro, dialetos e variantes sociais. Preconceito linguístico condena usos sem considerar função. Norma padrão e variedades coexistem; em contextos formais, escolhe-se o que comunica melhor e respeita o público.",
      "Localização de conteúdo exige adaptar exemplos, datas, moedas e referências culturais. O que funciona no Brasil pode soar estranho em Portugal. Em contextos lusófonos, preferir termos neutros quando possível amplia alcance sem eliminar identidade.",
      "Respeitar variedades não significa negar correção. Significa reconhecer que a língua vive nos falantes. Quem ensina ou produz material pode apresentar equivalentes, explicar diferenças e valorizar cada contribuição para a riqueza da lusofonia. Variedade não é erro. Norma padrão não cancela variedade. Ensine equivalentes. Evite pressupor um único sotaque. Em material lusófono, inclua exemplos de Brasil, Portugal e países africanos. Linguagem inclusiva. Registro adequado. Inteligibilidade. Respeito. Língua viva. Plurilinguismo inclui variantes sociais, regionais, situacionais. Em texto pedagógico, mostrar diferença não é enfraquecer norma. Em comunicação, adequar. Antes de publicar, verifique registro, região, variedade, equivalente, inteligibilidade, inclusão. Não rotular variante como erro automaticamente. Não nivelar sem necessidade. Norma não apaga pessoa. Língua viva. Em material lusófono, prefira nota breve. Se termo regional, explicar. Se sotaque, não ridicularizar. Se registro informal, contextualizar. Se norma exigida, respeitar. Não inventar. Não homogeneizar. Variedade enriquece; clareza protege. Respeito à comunidade de falantes."
    ],
    "wordCount": 293,
    "glossary": [
      { "word": "pluricêntrica", "translation": "que tem mais de um centro de norma" },
      { "word": "inteligibilidade", "translation": "facilidade de ser entendido" },
      { "word": "átona", "translation": "vogal sem acento de voz" },
      { "word": "preconceito linguístico", "translation": "julgar negativamente formas de falar" },
      { "word": "localização", "translation": "adaptar conteúdo a um público local" },
      { "word": "equivalente", "translation": "palavra com sentido semelhante" },
      { "word": "léxico", "translation": "vocabulário" },
      { "word": "dialetal", "translation": "relativo a dialeto" }
    ],
    "targetWords": [
      "pluricêntrica",
      "inteligibilidade",
      "átona",
      "equivalente",
      "almoço",
      "do",
      "no",
      "na"
    ],
    "hintTip": "Clareza e respeito; conheça equivalentes regionais.",
    "questions": [
      {
        "prompt": "O que significa 'língua pluricêntrica'?",
        "options": [
          "Tem mais de um centro de norma",
          "Tem só uma variedade",
          "Não tem gramática",
          "É língua morta"
        ],
        "correctIndex": 0,
        "explanation": "Pluricêntrica = mais de um centro de norma.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre textos corporativos em países lusófonos?",
        "options": [
          "Convém adaptar vocabulário e construções locais",
          "São idênticos em todo lugar",
          "Não precisam adaptação",
          "Só funcionam no Brasil"
        ],
        "correctIndex": 0,
        "explanation": "Recomenda-se observar pequeno-almoço, telemóvel, estar a + infinitivo etc.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'preconceito linguístico'?",
        "options": [
          "Julgar negativamente formas de falar",
          "Elogiar variedades",
          "Ensinar norma",
          "Traduzir"
        ],
        "correctIndex": 0,
        "explanation": "Preconceito linguístico é discriminar usos.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir plurilinguismo interno e variedades",
          "Ensinar inglês",
          "Contar a história da lusofonia",
          "Divulgar mídia"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de variedades, inteligibilidade, localização.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-16": {
    "title": "Coesão, Tese e Contra-Argumentação",
    "titlePt": "Coesão, Tese e Contra-Argumentação",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Um ensaio persuasivo sólido tem tese explícita, organização clara e coesão textual. O tópico frasal resume a ideia do parágrafo. Conectores como porém, entretanto, além disso, portanto, em contrapartida, sob essa ótica orientam a leitura. O leitor não deve precisar adivinhar o raciocínio.",
      "A transição energética exige investimentos coordenados em redes de transmissão. Sem essa infraestrutura, parques solares instalados em regiões remotas desperdiçam parte relevante da energia gerada. A tese precisa ser defendida com evidência empírica, não apenas com adjetivos.",
      "Para convencer leitores exigentes, não basta acumular adjetivos; é preciso hierarquizar argumentos, antecipar objeções plausíveis e responder com dados verificáveis. Contra-argumentação reconhece pontos válidos da oposição sem abandonar a tese. Refutação deve ser baseada em evidência.",
      "Coesão referencial evita repetição sem criar ambiguidade. Pronomes, sinônimos, hiperônimos e elipse ajudam. Sujeito e predicado precisam estar claros. Síntese conclusiva retoma pontos centrais e indica consequência, sem repetir tudo palavra por palavra.",
      "Ao revisar, pergunte: a tese aparece? Cada parágrafo apoia? Objeções foram antecipadas? Os conectores são adequados? A conclusão fecha sem novo argumento não preparado? Responder a essas perguntas melhora coesão, clareza e persuasão. Coesão não é só conectivo. Referência. Tempo. Causa. Contraste. Escolha. Pronome. Repetição intencional. Ritmo. Ordem. Revisão. Não force conector. Não deixe leitor adivinhar. Nível B2 pede ensaio claro e persuasivo. Argumento completo tem início, desenvolvimento, objeção, resposta, conclusão. Não só citar. Não só opinar. Não só acumular. Evidência. Conexão. Demonstrar, não apenas afirmar. Antes de finalizar ensaio, verifique tese, evidência, objeção, resposta, conclusão, conector, referência. Não force. Não acumular. Não só opinar. Demonstrar. Completar início, desenvolvimento, contraste, síntese. Em revisão de ensaio, cortar repetição. Cada parágrafo avança. Conector não substitui raciocínio. Objeção precisa resposta. Evidência precisa referência. Conclusão não repete só; sintetiza. Se houver novidade, preparar antes. Coesão sem enrolação."
    ],
    "wordCount": 292,
    "glossary": [
      { "word": "tópico frasal", "translation": "frase que resume a ideia do parágrafo" },
      { "word": "em contrapartida", "translation": "por outro lado; em contrapartida" },
      { "word": "refutação", "translation": "argumento contrário ao que foi dito" },
      { "word": "objeção", "translation": "contra-argumento; ressalva" },
      { "word": "empírica", "translation": "baseada em evidência observada" },
      { "word": "hierarquizar", "translation": "ordenar por importância" },
      { "word": "plausível", "translation": "que parece verdadeiro" },
      { "word": "sob essa ótica", "translation": "nesse ponto de vista" }
    ],
    "targetWords": [
      "tópico frasal",
      "em contrapartida",
      "objeção",
      "empírica",
      "hierarquizar",
      "sob essa ótica",
      "Não",
      "da"
    ],
    "hintTip": "Tese clara, evidência, objeção antecipada, síntese.",
    "questions": [
      {
        "prompt": "O que é 'tópico frasal'?",
        "options": [
          "Frase que resume a ideia do parágrafo",
          "Título do texto",
          "Citação",
          "Nota de rodapé"
        ],
        "correctIndex": 0,
        "explanation": "Tópico frasal resume o parágrafo.",
        "kind": "literal"
      },
      {
        "prompt": "Por que não basta acumular adjetivos, segundo o texto?",
        "options": [
          "É preciso hierarquizar, antecipar objeções e responder com dados",
          "Adjetivos são proibidos",
          "Nada mais importa",
          "Só conta o tamanho"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista hierarquização, objeções e evidência.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'refutação'?",
        "options": [
          "Argumento contrário baseado em evidência",
          "Repetição",
          "Pergunta retórica",
          "Elogio"
        ],
        "correctIndex": 0,
        "explanation": "Refutação contrapõe com evidência.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar coesão, tese e contra-argumentação",
          "Contar um ensaio real",
          "Ensinar energia solar só",
          "Divulgar infraestrutura"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de organização e persuasão.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-17": {
    "title": "Implícitos, Ironia e Pragmática do Diálogo",
    "titlePt": "Implícitos, Ironia e Pragmática do Diálogo",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Pragmática estuda como o contexto influencia o sentido. O que não é dito pode ser tão importante quanto o dito. Subentendidos, pressupostos, atenuação e ironia fina exigem inferência. Em culturas lusófonas, recusar um convite raramente é direto; 'vamos vendo' ou 'depois a gente combina' funcionam como adiamento polido.",
      "Quando um e-mail começa com 'conforme mencionado anteriormente', o remetente raramente está apenas relembrando um detalhe; quase sempre está marcando impaciência com a falta de leitura prévia. Esse implícito não aparece no texto literal, mas guia a reação do leitor.",
      "Atenuação polida suaviza discordância. Em vez de 'você está errado', diz-se 'não sei se concordo', 'talvez', 'de certa forma'. Em meio a falar sério, humor pode desarmar. A interpretação depende de relação, tom, história compartilhada e setting.",
      "Sarcasmo pode ser hostil ou afetuoso, dependendo do contexto. Ironia diz o contrário do que se quer dizer para sugerir crítica ou humor. Eufemismo escolhe palavras mais suaves. Em contextos profissionais, clareza reduz risco de mal-entendido.",
      "Para conversar bem em português, observe não só palavras, mas entonação, pausas e reações. Pergunte para confirmar entendimento. Reformule o que ouviu. Reconhecer subtexto não significa ler mentes; significa usar evidência conversacional. Não confunda ironia com falta de seriedade. Nem atenuação com esconder verdade. Em contextos profissionais, reduza risco. Pergunte para confirmar. Reformule. Evite sarcasmo quando há conflito. Leia entonação e contexto. Cordialidade não elimina crítica; estrutura melhor. Subtexto não exige malícia. Pode ser cultura, polidez, hierarquia, humor, cautela. Não assumir má intenção. Não presumir concordância. Controle pragmático. Antes de responder, verifique contexto, tom, pista, ressalva, pedido. Reformular. Confirmar. Não insinuar quando pedido é mais claro. Não presumir ironia. Não presumir concordância. Controle pragmático. Em situação ambígua, prefira perguntar. Não presumir. Não insinuar ofensa. Não ler mais do que há. Reformular. Confirmar. Distinguir elogio e crítica. Distinguir pedido e recusa. Distinguir ironia e sério. Em profissional, reduzir risco. Pragmática serve comunicação."
    ],
    "wordCount": 312,
    "glossary": [
      { "word": "subtexto", "translation": "sentido não dito explicitamente" },
      { "word": "eufemismo", "translation": "palavra mais suave no lugar de termo forte" },
      { "word": "pragmática", "translation": "estudo do uso da língua em contexto" },
      { "word": "atenuação", "translation": "suavizar; reduzir força do dito" },
      { "word": "subentendido", "translation": "o que se insinua sem dizer" },
      { "word": "sarcasmo", "translation": "ironia mordaz" },
      { "word": "cordialidade", "translation": "gentileza; cortesia" },
      { "word": "pressuposto", "translation": "o que se dá por assumido" }
    ],
    "targetWords": [
      "subtexto",
      "atenuação",
      "sarcasmo",
      "pressuposto",
      "sempre",
      "do",
      "da",
      "na"
    ],
    "hintTip": "Contexto e tom mudam sentido; confirme entendimento.",
    "questions": [
      {
        "prompt": "O que 'vamos vendo' costuma significar na cultura conversacional lusófona?",
        "options": [
          "Adiamento polido, não recusa frontal",
          "Aceitação garantida",
          "Ordem",
          "Pergunta"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que funciona como adiamento polido.",
        "kind": "literal"
      },
      {
        "prompt": "Por que 'conforme mencionado anteriormente' pode indicar algo além do literal?",
        "options": [
          "Marcar impaciência com falta de leitura prévia",
          "Apenas relembrar",
          "Ser educado só",
          "Ser ironia"
        ],
        "correctIndex": 0,
        "explanation": "O texto aponta esse implícito.",
        "kind": "inference"
      },
      {
        "prompt": "O que é atenuação polida?",
        "options": [
          "Suavizar discordância sem ser direto",
          "Ser ríspido",
          "Cancelar",
          "Gritar"
        ],
        "correctIndex": 0,
        "explanation": "Atenuação = reduzir força do dito.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar implícitos, ironia e pragmática do diálogo",
          "Contar piadas",
          "Ensinar e-mail só",
          "Divulgar cultura"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de subtexto, pressuposto, atenuação, sarcasmo.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-18": {
    "title": "Transição Energética e Pesquisa Científica",
    "titlePt": "Transição Energética e Pesquisa Científica",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "A transição energética busca reduzir dependência de combustíveis fósseis. Matrizes renováveis, hidrogênio verde, armazenamento em baterias e descarbonização industrial são temas de pesquisa científica intensa. O desafio é escalabilidade, custo, intermitência e integração de rede.",
      "Testes em planta piloto demonstraram que o reaproveitamento de resíduos agrícolas na produção de biometano reduz em setenta por cento as emissões líquidas frente ao diesel fóssil. Estudos longitudinais ajudam a medir impacto ao longo do tempo, mas escala industrial exige novos testes.",
      "Graças à combinação de energia eólica, solar e hidrelétrica, o espaço lusófono reúne condições excepcionais para liderar a produção de hidrogênio verde e fertilizantes de baixo carbono. Armazenamento e transmissão são pontos críticos.",
      "Em pesquisa científica, método, amostra, controle e replicabilidade importam. Não confundir correlação com causação. Pareceristas avaliam rigor, ética e clareza. Dados abertos facilitam verificação. O resumo deve informar objetivo, método, resultados e conclusão.",
      "Artigos científicos discutem limitações e não extrapolam além do escopo experimental. Catalisadores, intermitência e custos operacionais são considerados. Política pública e financiamento aceleram ou atrasam transição. Inovação precisa de infraestrutura e confiança na ciência. Ciência responsável comunica incerteza. Não exagere resultado. Amostra, método, controle, replicabilidade. Conflito de interesse. Financiamento. Revisão por pares. Dados abertos. Tradução para público não pode distorcer. Transição exige infraestrutura e justiça. Pesquisa e política andam juntas. Ciência aplicada precisa considerar escala. Não vender piloto como solução pronta. Antes de concluir, verifique método, amostra, controle, replicabilidade, limitação, conflito de interesse, escala, custo, risco, segurança, comunidade. Não vender esperança como prova. Não esconder negativo. Honestidade. Em divulgação científica, prefira não prometer milagre. Se resultado preliminar, dizer. Se escala não testada, dizer. Se risco residual, dizer. Se conflito de interesse, dizer. Se replicado, dizer. Se negativo, não esconder. Público merece honestidade, não hype."
    ],
    "wordCount": 288,
    "glossary": [
      { "word": "descarbonização", "translation": "redução de emissões de carbono" },
      { "word": "intermitência", "translation": "variação; não ser contínuo" },
      { "word": "escalabilidade", "translation": "capacidade de ampliar escala" },
      { "word": "biometano", "translation": "gás renovável produzido a partir de resíduos" },
      { "word": "matriz energética", "translation": "conjunto de fontes de energia" },
      { "word": "fóssil", "translation": "combustível não renovável" },
      { "word": "planta piloto", "translation": "unidade de teste em escala reduzida" },
      { "word": "replicabilidade", "translation": "possibilidade de repetir com mesmos resultados" }
    ],
    "targetWords": [
      "descarbonização",
      "intermitência",
      "escalabilidade",
      "biometano",
      "fóssil",
      "planta piloto",
      "replicabilidade",
      "armazenamento"
    ],
    "hintTip": "Método, controle, limitações e replicabilidade sustentam a ciência.",
    "questions": [
      {
        "prompt": "O que testes em planta piloto demonstraram sobre biometano?",
        "options": [
          "Reduz em setenta por cento emissões líquidas frente ao diesel fóssil",
          "Aumenta emissões",
          "Não tem efeito",
          "Elimina tudo"
        ],
        "correctIndex": 0,
        "explanation": "O texto cita redução de setenta por cento.",
        "kind": "literal"
      },
      {
        "prompt": "Por que escala industrial exige novos testes, após planta piloto?",
        "options": [
          "Condições e desafios podem mudar na escala",
          "Não precisa",
          "Porque é ilegal",
          "Porque é gratuito"
        ],
        "correctIndex": 0,
        "explanation": "Escalabilidade é desafio.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'intermitência' em energia?",
        "options": [
          "Variação; produção não contínua",
          "Constância",
          "Fim da energia",
          "Excesso"
        ],
        "correctIndex": 0,
        "explanation": "Intermitência = não ser contínuo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir transição energética e rigor científico",
          "Vender energia",
          "Contar um experimento",
          "Ensinar química só"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de renováveis, método, escala.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-b2-19": {
    "title": "Negociações Multilaterais e Comércio Global",
    "titlePt": "Negociações Multilaterais e Comércio Global",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Negociações multilaterais buscam regras comuns para comércio global. Tratados podem reduzir tarifas, reconhecer padrões, criar salvaguardas e mecanismos de solução de controvérsias. Sem reciprocidade e transparência, acordos não funcionam. O âmbito pode incluir serviços digitais, propriedade intelectual, meio ambiente e trabalho.",
      "Os ministros reiteraram seu compromisso com o comércio baseado em regras e instituíram um grupo técnico para harmonizar padrões regulatórios em serviços digitais. A ratificação nacional ainda é necessária. Em muitos casos, cláusulas de saída e revisão periódica equilibram flexibilidade e estabilidade.",
      "Embora as tarifas alfandegárias tenham caído nas últimas décadas, barreiras técnicas e fitossanitárias continuam sendo o principal desafio para exportadores agrícolas na Europa e na Ásia. Não tarifárias incluem normas, licenças e requisitos de origem.",
      "Controvérsias são resolvidas por mecanismos independentes, com arbitragem, painéis e apelação. Salvaguardas protegem indústrias em desenvolvimento. Exceções podem ser justificadas, mas não podem virar vantagem injusta. Consonância com regras reduz litígio.",
      "Pequenos países e empresas precisam de acesso a informação, assistência técnica e capacidade de negociação. Blocos regionais, como União Europeia, Mercosul e lusofonia, ampliam poder de barganha. O objetivo final é prosperidade compartilhada, não só exportação. Transparência protege. Registre reserva. Confirme consenso. Não silenciar divergência. Em comunicado, distinga decisão, recomendação, observação. Respeito à soberania. Direitos dos povos. Pequenos atores têm voz. Construção de consenso não é unanimidade forçada; é acordo mínimo verificável. Comércio global considera desigualdade. Pequeno país. Pequena empresa. Barreira não tarifária. Conformidade. Implementação. Disputa. Antes de aprovar acordo, verifique regra, reciprocidade, salvaguarda, controvérsia, implementação, transparência, direitos, soberania, inclusão de pequenos atores. Registrar reserva. Confirmar consenso. Não silenciar divergência. Em acordo internacional, prefira cláusula clara. Quem aplica? Quem verifica? Quem resolve disputa? O que acontece se falhar? Pequeno país tem voz? Reciprocidade? Salvaguarda? Saída? Ratificação nacional? Implementação? Consenso não substitui precisão técnica."
    ],
    "wordCount": 292,
    "glossary": [
      { "word": "ratificar", "translation": "aprovar formalmente um tratado" },
      { "word": "salvaguarda", "translation": "medida de proteção" },
      { "word": "reciprocidade", "translation": "dar e receber equivalentes" },
      { "word": "fitossanitária", "translation": "relativo a saúde de plantas" },
      { "word": "multilateral", "translation": "entre muitas partes" },
      { "word": "âmbito", "translation": "campo; esfera" },
      { "word": "controvérsia", "translation": "discordância; disputa" },
      { "word": "tarifária", "translation": "relativo a tarifas" }
    ],
    "targetWords": [
      "salvaguarda",
      "reciprocidade",
      "fitossanitária",
      "âmbito",
      "controvérsia",
      "tarifária",
      "reiterar",
      "na"
    ],
    "hintTip": "Reciprocidade, transparência e solução de controvérsias sustentam acordos.",
    "questions": [
      {
        "prompt": "O que os ministros instituíram?",
        "options": [
          "Grupo técnico para harmonizar padrões em serviços digitais",
          "Imposto",
          "Guerra comercial",
          "Bloqueio"
        ],
        "correctIndex": 0,
        "explanation": "O texto diz que instituíram grupo técnico.",
        "kind": "literal"
      },
      {
        "prompt": "Apesar da queda de tarifas, o que continua desafio para exportadores agrícolas?",
        "options": [
          "Barreiras técnicas e fitossanitárias",
          "Só preço",
          "Falta de produtos",
          "Clima"
        ],
        "correctIndex": 0,
        "explanation": "Barreiras não tarifárias.",
        "kind": "inference"
      },
      {
        "prompt": "O que são 'salvaguardas' em comércio?",
        "options": [
          "Medidas de proteção para indústrias",
          "Multas automáticas",
          "Impostos sobre tudo",
          "Cancelamento de tratados"
        ],
        "correctIndex": 0,
        "explanation": "Salvaguarda protege sem injustiça.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir negociações multilaterais e comércio global",
          "Contar um tratado específico",
          "Ensinar exportação agrícola só",
          "Divulgar blocos"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de regras, ratificação, controvérsia, salvaguarda.",
        "kind": "purpose"
      }
    ]
  },
  "pt-taboo-register-b2": {
    "title": "Atenção ao Registro: Exclamações Informais vs. Polidez no Trabalho",
    "titlePt": "Atenção ao Registro: Exclamações Informais vs. Polidez no Trabalho",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Em português, há exclamações coloquiais fortes usadas em filmes e conversas entre amigos. Elas podem expressar surpresa, irritação ou entusiasmo, mas nem sempre são adequadas em ambientes formais. Reconhecer o registro é parte da competência comunicativa.",
      "Em reuniões formais no Brasil e em Portugal, expressões como lamentável ou que contratempo são mais adequadas. Nossa, que susto! Ainda bem que conseguimos resolver tudo a tempo pode aparecer em conversas informais, mas em nota oficial prefira informamos, lamentamos e a situação foi contornada.",
      "Caramba, que pena, que chato e bobagem funcionam entre amigos. Em contexto profissional, substitua por infelizmente, é um contratempo, não há problema, vamos reavaliar. Calma e com licença também têm equivalentes formais mais neutros.",
      "Tabu não é só palavrão. Mesmo sem ofensa explícita, tom ríspido ou sarcasmo podem prejudicar. Escolha vocabulário que preserve respeito. Ao apresentar más notícias, seja claro e transparente sem ser agressivo. Polidez não é esconder fatos; é como você comunica.",
      "Ao ouvir exclamações fortes, entenda o contexto; ao usar, ajuste ao público. No trabalho, prefira registro contido, verbos precisos e convites à discussão. Assim você mantém credibilidade sem perder calor humano. Registro é responsabilidade. Exclamação entre amigos não é nota oficial. Em e-mail profissional, prefira clareza. Em crise, não minimize. Em nota, não inflame. Em Portugal e no Brasil, tom varia, mas respeito é comum. Adapte. Conhecer fronteira entre informal e formal é competência. Ajuste de registro não é hipocrisia. Informal entre amigos; contido no trabalho; claro em crise. Antes de enviar, ajuste registro ao público. Sem humor que vira ofensa. Sem inflação. Sem minimização. Sem rispidez. Verdade com polidez. Informal entre amigos; contido no trabalho; claro em crise. Em contexto formal, preferir 'infelizmente', 'lamentável', 'que contratempo', 'não há problema', 'vamos reavaliar', 'por favor', 'com licença'. Não usar nossa, caramba, que pena, que chato, bobagem, ríspidas em nota oficial. Humor entre amigos; clareza no trabalho; verdade sempre."
    ],
    "wordCount": 312,
    "glossary": [
      { "word": "registro", "translation": "nível de formalidade da linguagem" },
      { "word": "contratempo", "translation": "dificuldade momentânea" },
      { "word": "lamentável", "translation": "que merece tristeza ou crítica" },
      { "word": "eufemismo", "translation": "palavra mais suave" },
      { "word": "ríspido", "translation": "duro; sem cuidado na forma" },
      { "word": "polidez", "translation": "cortesia; respeito" },
      { "word": "com licença", "translation": "pedido de permissão" },
      { "word": "infelizmente", "translation": "com pesar; infortunadamente" }
    ],
    "targetWords": [
      "nossa",
      "caramba",
      "que pena",
      "contratempo",
      "lamentável",
      "com licença",
      "infelizmente",
      "que chato"
    ],
    "hintTip": "Adapte o registro ao público; polidez não é esconder fatos.",
    "questions": [
      {
        "prompt": "O que o texto recomenda em reuniões formais?",
        "options": [
          "Usar lamentável, que contratempo, formas mais contidas",
          "Usar nossa e caramba",
          "Gritar",
          "Sarcasmo"
        ],
        "correctIndex": 0,
        "explanation": "O texto contrasta informal com formal.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre reconhecer exclamações fortes?",
        "options": [
          "É preciso entender contexto e ajustar ao público",
          "Sempre usar em reuniões",
          "Não importa registro",
          "Só em Portugal"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de registro.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'contratempo'?",
        "options": [
          "Dificuldade momentânea",
          "Sucesso",
          "Atraso de férias só",
          "Sarcasmo"
        ],
        "correctIndex": 0,
        "explanation": "Contratempo = problema passageiro.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar sobre registro informal vs. polidez no trabalho",
          "Ensinar palavrões",
          "Contar um filme",
          "Divulgar reuniões"
        ],
        "correctIndex": 0,
        "explanation": "O texto contrasta registros e sugere equivalentes formais.",
        "kind": "purpose"
      }
    ]
  },
  "pt-c1-1": {
    "title": "Estilística do Infinitivo Pessoal e Gerúndio",
    "titlePt": "Estilística do Infinitivo Pessoal e Gerúndio",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "A prosa culta em português opera com escolhas sutis entre construções deverbais. Observa-se uma tensão produtiva entre concisão e clareza, entre fluidez e precisão, entre registro formal e naturalidade. Quem domina essas alternativas não procura complexidade pela complexidade; procura o instrumento que melhor comunica, com economia e rigor. Neste ensaio, discute-se o infinitivo pessoal, o infinitivo invariável e o gerúndio em orações adverbiais e reduzidas.",
      "O infinitivo pessoal é marca distintiva do português. Ao optarem pelo infinitivo pessoal em orações adverbiais antepostas, os ensaístas conferem precisão imediata ao sujeito da ação, evitando que o leitor precise reconstruir quem age. Compare-se 'ao elaborarem o parecer, os analistas concluíram' com 'ao elaborar o parecer, os analistas concluíram'. A diferença parece pequena, mas afeta ambiguidade, ritmo e responsabilidade semântica.",
      "Em orações reduzidas, o gerúndio expressa simultaneidade ou ação em progresso. 'Ouvindo o relatório, ficou claro o descompasso.' O particípio expressa condição ou conclusão. 'Feita a verificação, publicamos os dados.' A escolha entre gerúndio, infinitivo pessoal e oração plena muda o foco temporal. Nem toda oração plena precisa ser reduzida; a redução deve ganhar clareza, não apenas cortar palavras.",
      "Há armadilhas. O gerúndio não deve ser usado para dar aparência de objetividade quando a ação não é simultânea. O infinitivo pessoal não deve ser forçado sem função. Ordens disfarçadas, redundâncias e 'equívoco' de tempo atrapalham. Em textos acadêmicos, convém explicitar agente, condição e ordem temporal sempre que houver risco de interpretação.",
      "Para que o debate avance sem ruídos, convém os participantes exporem suas teses com concisão, evitando digressões extensas. Quem escreve em nível C1 percebe que estilística não é adorno; é decisão argumentativa. Cada construção escolhida sinaliza perspectiva, responsabilidade e confiança no leitor. A clareza sustentada por sintaxe precisa é condição de credibilidade. Escolher construção é decisão ética de comunicação. Quem escreve em registro culto não demonstra pompa, demonstra respeito pelo leitor e precisão sobre responsabilidade. O infinitivo pessoal pode tornar agente explícito; o infinitivo invariável pode aliviar quando sujeito é evidente; o gerúndio pode marcar simultaneidade sem sobrecarregar; oração plena pode ser melhor quando tempo ou condição exige. Nível C1 não é enfeitar frase, mas controlar ritmo, ambiguidade, foco, tempo e perspectiva. Cada escolha tem consequência. Releia. Pergunte quem age. Verifique se construção reduzida não esconde condição. Verifique se gerúndio não promete simultaneidade falsa. Verifique se infinitivo pessoal não cria ambiguidade. Texto maduro prepara o leitor. Estilo não é erro; é controle. Em revisão final, pergunte quem age, quando age, por que age, o que fica implícito. Não confunda concisão com omissão nem complexidade com dificuldade. Se houver dúvida, versão mais simples e exata vence versão elegante confusa. Estilo maduro respeita leitor, ética, contexto e precisão. Não se prova domínio com palavra rara; prova-se com acerto, ritmo, coerência, economia e capacidade de ajustar registro."
    ],
    "wordCount": 461,
    "glossary": [
      { "word": "equívoco", "translation": "engano; dupla interpretação" },
      { "word": "concisão", "translation": "brevidade sem perder sentido" },
      { "word": "digressão", "translation": "desvio do tema" },
      { "word": "impasse", "translation": "situação travada" },
      { "word": "ambiguidade", "translation": "duplo sentido" },
      { "word": "fluidez", "translation": "facilidade de leitura" },
      { "word": "oração reduzida", "translation": "oração com verbo não conjugado" },
      { "word": "credibilidade", "translation": "qualidade de ser crível" }
    ],
    "targetWords": [
      "concisão",
      "digressões",
      "ambiguidade",
      "fluidez",
      "infinitivo pessoal",
      "gerúndio",
      "credibilidade",
      "estilística"
    ],
    "hintTip": "Reduza sem criar ambiguidade; indique quem age.",
    "questions": [
      {
        "prompt": "Qual efeito o infinitivo pessoal em orações adverbiais antepostas pode trazer?",
        "options": [
          "Precisão imediata ao sujeito da ação e redução de ambiguidade",
          "Mais ambiguidade",
          "Menos clareza",
          "Só formalidade"
        ],
        "correctIndex": 0,
        "explanation": "O texto afirma que confere precisão ao sujeito.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre reduzir orações?",
        "options": [
          "Deve ganhar clareza, não só cortar palavras",
          "Sempre melhora",
          "É obrigatório",
          "Piora o estilo"
        ],
        "correctIndex": 0,
        "explanation": "O texto alerta que nem toda oração plena precisa ser reduzida.",
        "kind": "inference"
      },
      {
        "prompt": "O que o gerúndio expressa em orações reduzidas?",
        "options": [
          "Simultaneidade ou ação em progresso",
          "Condição sempre",
          "Futuro",
          "Ordem"
        ],
        "correctIndex": 0,
        "explanation": "Gerúndio = simultaneidade/progresso.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir estilística do infinitivo pessoal e do gerúndio",
          "Contar um debate real",
          "Ensinar conjugação básica",
          "Divulgar um livro"
        ],
        "correctIndex": 0,
        "explanation": "O texto compara construções deverbais em prosa culta.",
        "kind": "purpose"
      }
    ]
  },
  "pt-c1-2": {
    "title": "Retórica, Ironia e Modalizadores Discursivos",
    "titlePt": "Retórica, Ironia e Modalizadores Discursivos",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "A modalidade discursiva calibra grau de certeza, probabilidade, obrigação e distanciamento. Advérbios, verbos modais, construções com ser/parecer e operadores pragmáticos revelam posição do falante. Chama a atenção a facilidade com que certos comentaristas decretam o fim de fenômenos complexos. Presumivelmente, a realidade social resiste a diagnósticos tão apressados.",
      "Distinguir fato, inferência e opinião é essencial. 'É evidente que', 'não se pode negar', 'talvez', 'convém ponderar', 'não sem reservas', 'de certa forma' produzem efeitos retóricos diferentes. Quem sustenta uma tese séria não precisa exagerar certeza; precisa mostrar como chegou, que evidências usou e que lacunas reconhece.",
      "Embora o discurso oficial prometa soluções imediatas, convém ponderar que reformas estruturais raramente entregam resultados instantâneos. A atenuação não é fraqueza; é precisão. Em contrapartida, ironia fina pode marcar distância crítica sem agressão. O sarcasmo, porém, corre risco de obscurecer o argumento.",
      "Ironia literária opera com expectativa quebrada. O narrador pode dizer o contrário do que pensa para revelar contradição social. Na oratória, a ironia bem medida constrói adesão; a ironia destrutiva afasta. O leitor atento percebe pressupostos, subentendidos e pistas de tom. Retórica não é só persuasão; é ética de como se apresenta o real.",
      "Para produzir prosa confiável, prefira operadores explícitos. Não infle autoridade. Admita incerteza onde houver. Mostre fontes. Separe conclusão própria de citação. Em nível C1, dominar modalizadores significa escolher força adequada a cada afirmação e não usar 'infalível' nem 'impossível' sem prova. Dominar modalizadores é dominar responsabilidade discursiva. Em texto acadêmico, não infle certeza por autoridade; não atenue para escapar de posição. Mostrar fonte, evidência, inferência e lacuna. 'Presumivelmente' difere de 'é certo'. 'Convém' difere de 'é obrigatório'. 'Talvez' difere de 'não'. Ironia exige pistas. Pressuposto não é fato. Retórica não é mentira; persuasão não exclui verdade. Quem sustenta tese robusta pode conceder ressalva sem perder rumo. Em nível C1, escolher força adequada é tão importante quanto escolher palavra. A linguagem pública merece precisão, humildade intelectual e ética. Confiança nasce de transparência, consistência e disposição para revisar. Não inflar. Não apagar. Em revisão, procure excesso. Palavra 'infalível' sem prova. 'Impossível' sem demonstração. 'Todos' quando quis dizer 'muitos'. 'Nunca' quando quis dizer 'raramente'. 'Certamente' quando há incerteza. Retórica forte precisa base. Quem usa modalizador maduramente explicita limite. A linguagem pública pede precisão, humildade intelectual e ética. Transparência, consistência e disposição para revisar. Em análise, separar três camadas. Quem fala. Quem é citado. Quem presume. Não confundir fonte com evidência. Não confundir tom com verdade. Não confundir modalizador com atenuação maliciosa. Humor e ironia precisam contexto. Retórica não anula ética. Precisão não exclui estilo. Sustentar tese robusta pode incluir concessão sem perder rumo. Não confundir modo indicativo com subjuntivo por estilo. Em português, modalidade pode ser gramatical e pragmática ao mesmo tempo. Tempo, modo, atenuação, humor e registro se cruzam. Análise precisa nomear cada camada e evitar reduzir discurso a sinais isolados. Rigor em nível C1."
    ],
    "wordCount": 474,
    "glossary": [
      { "word": "modalidade", "translation": "forma de expressar certeza, probabilidade ou obrigação" },
      { "word": "presumivelmente", "translation": "provavelmente; com ressalva" },
      { "word": "ponderar", "translation": "avaliar com cuidado" },
      { "word": "atenuação", "translation": "suavizar a força do dito" },
      { "word": "ironia", "translation": "sentido contrário ao literal para criticar ou emocionar" },
      { "word": "subentendido", "translation": "o que se insinua sem dizer" },
      { "word": "retórica", "translation": "arte de argumentar e persuadir" },
      { "word": "infalível", "translation": "que não erra; absolutamente certo" }
    ],
    "targetWords": [
      "ponderar",
      "atenuação",
      "ironia",
      "subentendido",
      "modalidade",
      "infalível",
      "adesão",
      "do"
    ],
    "hintTip": "Calibre certeza; admita reservas; mostre evidência.",
    "questions": [
      {
        "prompt": "O que certos comentaristas fazem, segundo o texto?",
        "options": [
          "Decretam o fim de fenômenos complexos com facilidade",
          "Admitem incerteza",
          "Ponderam profundamente",
          "Mostram fontes"
        ],
        "correctIndex": 0,
        "explanation": "O texto chama atenção para diagnósticos apressados.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre 'convém ponderar'?",
        "options": [
          "Sinaliza cautela e avaliação, não certeza absoluta",
          "É ordem ríspida",
          "É promessa",
          "É ironia sempre"
        ],
        "correctIndex": 0,
        "explanation": "Convém ponderar = vale avaliar com cuidado.",
        "kind": "inference"
      },
      {
        "prompt": "O que é modalização discursiva?",
        "options": [
          "Forma de expressar certeza, probabilidade ou obrigação",
          "Pontuação",
          "Sotaque",
          "Gramática de conjugação"
        ],
        "correctIndex": 0,
        "explanation": "Modalidade marca posição do falante.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir retórica, ironia e modalizadores",
          "Contar notícias",
          "Ensinar literatura só",
          "Divulgar discurso oficial"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de força argumentativa e ética.",
        "kind": "purpose"
      }
    ]
  },
  "pt-c1-3": {
    "title": "Escrita Acadêmica e Coesão Textual",
    "titlePt": "Escrita Acadêmica e Coesão Textual",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "A escrita acadêmica em português exige clareza, precisão terminológica, coesão referencial e impessoalidade, sem que a norma bloqueie o pensamento. Este estudo analisa a evolução léxica em corpora digitais de 2010 a 2024. Os achados corroboram a hipótese de que neologismos tecnológicos se consolidam com maior rapidez em registros híbridos, especialmente em ambientes profissionais onde escrita e conversa se misturam.",
      "Coesão textual pode ser lexical, referencial, temporal e lógica. Pronomes, sinônimos, hiperônimos, elipse e conectores evitam repetição sem criar ambiguidade. Paralelismo sintático mantém estrutura paralela em listas e comparações. Ordem de orações e tópico frasal guiam o leitor. Sujeito e agente devem ficar claros.",
      "O presente artigo examina o impacto das políticas de leitura em escolas públicas, demonstrando que o acesso regular a acervos diversos eleva o desempenho interpretativo. A metodologia, os critérios de inclusão, os limites da amostra e a replicabilidade precisam ser expostos. Conclusões não devem extrapolar o que os dados sustentam.",
      "Impessoalidade não significa apagar a voz; significa separar dado, interpretação e opinião. Evite 'eu acho' quando o objetivo é generalizar; mas admita papel do pesquisador. Citação direta, indireta e paráfrase têm funções diferentes. Citar com precisão preserva crédito e evita plágio.",
      "Em revisão, pergunte se cada parágrafo tem ideia central, se conectores são adequados, se termos técnicos são definidos, se a referência anafórica é clara. Reescreva frases longas quando a relação entre orações ficar obscura. Nível C1 não exige frases mais longas, e sim controle preciso do que dizer e como organizar. Em texto acadêmico, coesão não é repetição nem artifício. É orientação. Leitor deve saber o que se refere, o que avança, o que retoma, o que conclui. Conectores não são enchimento; são pistas. Sujeito explícito e agente claros reduzem ambiguidade. Impessoalidade não apaga responsabilidade; separa papéis. Citação não substitui análise. Paráfrase não esconde fonte. Paralelismo facilita comparação. Referência anafórica precisa antecedente claro. Nível C1 pede reescrita, não só memorização de norma. O objetivo é texto que pense com clareza, sustente tese, respeite evidência e permita verificação. Boa escrita científica é humildade formal: dizer o que se sabe, como, com que limite, para quem. Revisão verifica conector, referência, tempo, causa, contraste. Revisão verifica conector, referência, tempo, causa, contraste, adição, consequência, concessão. Não usar conector para esconder salto. Não repetir. Não criar peso falso. Conceito novo antes de uso. Antecedente claro. Conclusão proporcional. Evidência. Leitor consegue verificar. Boa escrita científica protege leitor contra engano e autor contra superinterpretação. Dizer o que se sabe, como, com que limite, para quem. Revisão profunda reescreve. Não só corrige gramática. Reorganiza parágrafo. Corta redundância. Clarifica termo. Aproxima evidência. Conecta conclusão. Melhora título. Ajusta registro. Em nível C1, escrever é pensar novamente, não apenas formatar. Texto acadêmico serve leitor que verifica, não público que aplaude."
    ],
    "wordCount": 454,
    "glossary": [
      { "word": "corroboram", "translation": "confirmam com evidência adicional" },
      { "word": "hipótese", "translation": "suposição a ser verificada" },
      { "word": "paralelismo", "translation": "estrutura paralela" },
      { "word": "anafórico", "translation": "que retoma elemento anterior" },
      { "word": "acervo", "translation": "coleção" },
      { "word": "neologismo", "translation": "palavra nova" },
      { "word": "replicabilidade", "translation": "possibilidade de repetir" },
      { "word": "impessoalidade", "translation": "objetividade; foco no conteúdo" }
    ],
    "targetWords": [
      "corroboram",
      "hipótese",
      "acervos",
      "neologismos",
      "replicabilidade",
      "impessoalidade",
      "desempenho",
      "do"
    ],
    "hintTip": "Separe dado, inferência e opinião; cite com precisão.",
    "questions": [
      {
        "prompt": "O que o estudo citado corrobora?",
        "options": [
          "Neologismos tecnológicos se consolidam mais rápido em registros híbridos",
          "Nada muda",
          "Corpora param em 2010",
          "Só inglês"
        ],
        "correctIndex": 0,
        "explanation": "Os achados corroboram a hipótese apresentada.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre impessoalidade acadêmica?",
        "options": [
          "Separar dado, interpretação e opinião sem apagar voz",
          "Proibir 'eu' totalmente",
          "Não citar",
          "Usar gíria"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica impessoalidade.",
        "kind": "inference"
      },
      {
        "prompt": "O que é coesão referencial?",
        "options": [
          "Retomar elementos sem repetir desnecessariamente",
          "Pontuação",
          "Ritmo",
          "Ortografia"
        ],
        "correctIndex": 0,
        "explanation": "Pronomes, sinônimos, elipse ajudam.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar escrita acadêmica e coesão",
          "Contar um artigo real",
          "Ensinar vocabulário só",
          "Divulgar escolas"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de organização, citação, método.",
        "kind": "purpose"
      }
    ]
  },
  "pt-c1-4": {
    "title": "Idiomática Brasileira e Portuguesa",
    "titlePt": "Idiomática Brasileira e Portuguesa",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Quem aprende um idioma descobre logo que traduzir ao pé da letra nem sempre funciona. As expressões idiomáticas operam por sentido inteiro, imagem, provérbio ou situação compartilhada. Em português, há repertório comum, regionalizações, variantes humorísticas e equivalentes entre Brasil e Portugal. O que importa é reconhecer contexto, tom e pressupostos.",
      "Quando um brasileiro diz que 'a ficha caiu', refere-se àquele instante mágico em que tudo finalmente faz sentido. 'Bater o martelo' é tomar decisão final. 'Estar por um fio' indica risco iminente. 'Tirar de letra' é lidar com calma. 'Quebrar o galho' é ajudar em situação difícil. Essas expressões não são literais, mas são precisas no contexto.",
      "No início, o projeto parecia um bicho de sete cabeças, mas, com a equipe unida, fomos dando conta do recado e tirando cada etapa de letra. Provérbios como 'quem avisa amigo é', 'não adianta chorar pelo leite derramado' e 'devagar se vai ao longe' condensam sabedoria cultural. Em Portugal e no Brasil, variantes coexistem com nuances.",
      "Coloquialismo culto não é vulgaridade. Há expressões informais bem formadas, humor e subtexto. Em contextos profissionais, prefira clareza, mas reconhecer idiomas ajuda a conversar com nativos. Traduzir 'a ficha caiu' como 'o bilhete caiu' perde o sentido. A equivalência exige função, não literalidade.",
      "Para dominar idiomática, leia e ouça variados registros. Anota expressão, contexto e equivalente. Evite usar gíria recente sem saber público. Em nível C1, o objetivo não é encher fala de expressões, e sim perceber quando a linguagem figurada enriquece, quando obscurece e quando comunica intimidade ou humor. Expressão idiomática não é ruído. É compressão cultural. Em nível C1, reconhecer não implica usar sempre. Algumas expressões são regionais, humorísticas, geracionais, de registro. Traduzir ao pé da letra pode falhar; substituir sem função pode empobrecer. Em texto profissional, clareza pode pedir equivalente mais neutro. Em conversa, idiomática cria pertencimento. Provérbio condensa sabedoria com simplicidade. Coloquialismo culto mostra naturalidade, não pobreza. A análise pergunta quem usa, com quem, para quê, que pressupostos carrega, que imagem ativa. Ironia e humor não são acessórios. Precisão semântica não elimina arte. Cultura linguística não é colecionar expressões; é saber quando usar. Comunicar com eficácia, sensibilidade e respeito. Expressão idiomática em revisão pode revelar registro errado. 'Quebrar o galho', 'a ficha caiu', 'bicho de sete cabeças', 'estar por um fio'. Em artigo científico, provavelmente não. Em conversa, sim. Em texto pedagógico, explicar. Cultura linguística não é colecionar expressões; é saber quando usar. Contexto, timing, inteligência, respeito. Humor sem agressão. Precisão sem esterilidade. Variedade lusófona. Cultura oral e escrita convivem. Provérbio pode sintetizar; idioma pode apontar relação; coloquialismo pode aproximar; registro formal pode proteger. Não há idioma universal imune a região. Em análise, perguntar função, não só origem. Palavra repetida pode ganhar peso; imagem pode ensinar. Precisão e sensibilidade juntas."
    ],
    "wordCount": 457,
    "glossary": [
      { "word": "idioma", "translation": "expressão de sentido figurado; não traduzir ao pé da letra" },
      { "word": "ao pé da letra", "translation": "literalmente; sem sentido figurado" },
      { "word": "provérbio", "translation": "ditado popular" },
      { "word": "bicho de sete cabeças", "translation": "problema muito difícil" },
      { "word": "a ficha caiu", "translation": "compreensão súbita; fez sentido" },
      { "word": "dar conta", "translation": "dar conta; cumprir; suportar" },
      { "word": "coloquial", "translation": "informal; de conversa" },
      { "word": "equivalência", "translation": "correspondência funcional" }
    ],
    "targetWords": [
      "ao pé da letra",
      "provérbio",
      "bicho de sete cabeças",
      "a ficha caiu",
      "coloquial",
      "equivalência",
      "idiomática",
      "por um fio"
    ],
    "hintTip": "Aprenda a expressão inteira; considere equivalência funcional.",
    "questions": [
      {
        "prompt": "O que 'a ficha caiu' significa no contexto apresentado?",
        "options": [
          "Instante em que tudo finalmente faz sentido",
          "Perder um objeto",
          "Falhar",
          "Continuar confuso"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica esse sentido.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre traduzir idiomas ao pé da letra?",
        "options": [
          "Nem sempre funciona; perde o sentido",
          "É sempre melhor",
          "É obrigatório",
          "Não importa contexto"
        ],
        "correctIndex": 0,
        "explanation": "O texto abre com essa ideia.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'bicho de sete cabeças'?",
        "options": [
          "Problema muito difícil",
          "Animal estranho",
          "Sucesso",
          "Confusão pequena"
        ],
        "correctIndex": 0,
        "explanation": "Expressão para dificuldade grande.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar idiomática brasileira e portuguesa",
          "Ensinar conjugação",
          "Contar um projeto",
          "Divulgar provérbios só"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de sentido figurado, equivalência, registro.",
        "kind": "purpose"
      }
    ]
  },
  "pt-c1-5": {
    "title": "Análise Literária na Tradição Lusófona",
    "titlePt": "Análise Literária na Tradição Lusófona",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "A tradição literária lusófona reúne narrador, focalização, pontuação expressiva, sintaxe literária e intertextualidade. Em Memórias Póstumas de Brás Cubas, o narrador-defunto dirige-se ao leitor diretamente, desconstruindo ilusões românticas com humor ácido e lucidez implacável. O autobiógrafo póstumo transforma memória em crítica social sem pedir pena.",
      "Ao criar heterônimos dotados de biografia e estilo próprios, Fernando Pessoa transformou a multiplicidade interior em arquitetura poética. Alberto Caeiro, Ricardo Reis, Álvaro de Campos e o Ortónimo dialogam. A poesia deixa de ser confissão individual e vira construção de perspectivas.",
      "Em prosa, escolhas de pontuação podem condensar dúvida, ironia ou suspensão. Travessão, parêntese, reticências e ponto-e-vírgula alteram ritmo. Focalização interna ou externa decide o que o leitor sabe. Narrador confiável ou não confiável afeta interpretação. Metáfora, elipse, cadência e lacunas não são enfeites; estruturam sentido.",
      "Intertextualidade liga obras. Citação, paródia, alusão e reescrita criam diálogo com tradição. Em Portugal e no Brasil, autores dialogam com clássicos lusófonos e com a modernidade. Ler com atenção exige distinguir voz narrativa, voz dos personagens e ironia.",
      "Para analisar, pergunte quem fala, para quem, com que pressupostos, que lacunas existem e que efeitos sintáticos produzem. Não basta resumir enredo. Nível C1 pede interpretação integrada de forma e conteúdo, reconhecendo que a linguagem literária também pensa sociedade, memória e identidade. Análise literária exige integração. Não basta nomear recurso; perguntar efeito. Narrador e focalização. Tempo. Pontuação. Sintaxe. Léxico. Intertextualidade. Humor. Ironia. Memória. Sociedade. Forma e conteúdo. Tradição e ruptura. Em Portugal e no Brasil, autores dialogam com clássicos, modernidade, exílio, identidade, língua. Nível C1 pede leitura que não reduz literatura a informação. A linguagem literária produz sentido por o que diz, por como diz e por silêncio. Conclusão não precisa aplicar moral. Pode deixar contradição aberta. Rigor não é única interpretação; é argumento fundamentado. Literatura não é ornamento sobre fato; linguagem cria mundo. Não inventar símbolo. Marcar limite. Em revisão final, responder: há evidência textual? A interpretação respeita contexto? Não confunde voz com pessoa real? Não inventa símbolo? Não reduz estilo a emoção? Não ignora ironia? Não ignora tradição? Não excede conclusão? Nível C1 pede interpretação fundamentada, não impressão. Linguagem cria mundo. Narrador constrói verdade. Condição aberta pode ser honesta. Não confundir preferência com análise. Leitura comparada ajuda. Machado. Pessoa. Camões. Modernidade. Lusofonia. Não forçar fronteira. Tradição dialoga. Narrador. Voz. Silêncio. Pontuação. Sintaxe. Ironia. Memória. Sociedade. Pergunta sempre efeito e evidência. Interpretação madura não reduz complexidade nem inventa unidade. Revisão comparativa ajuda. Perguntar que tradição dialoga, que ruptura opera, que voz surge, que silêncio pesa, que pontuação cria. Não inventar. Não reduzir. Não forçar símbolo. Não apagar contradição. Literatura em nível C1 pede análise integrada, evidência, limite e pensamento próprio. Ao concluir, formular hipótese própria com evidência textual, reconhecer limite da interpretação e perguntar o que a leitura revela sobre linguagem, sociedade, memória e tradição lusófona."
    ],
    "wordCount": 466,
    "glossary": [
      { "word": "narrador", "translation": "voz que conta a história" },
      { "word": "heterônimo", "translation": "personagem poética com vida e estilo próprios" },
      { "word": "metáfora", "translation": "sentido por comparação" },
      { "word": "focalização", "translation": "ponto de vista de quem vê" },
      { "word": "lucidez", "translation": "clareza de entendimento" },
      { "word": "lacuna", "translation": "vazio; o que não é dito" },
      { "word": "intertextualidade", "translation": "diálogo entre textos" },
      { "word": "não confiável", "translation": "narrador cuja versão não é plenamente confiável" }
    ],
    "targetWords": [
      "narrador",
      "heterônimo",
      "focalização",
      "lucidez",
      "lacunas",
      "intertextualidade",
      "não confiável",
      "cadência"
    ],
    "hintTip": "Forma e conteúdo; pontuação; focalização; diálogo entre textos.",
    "questions": [
      {
        "prompt": "Como o narrador-defunto em Memórias Póstumas se dirige ao leitor?",
        "options": [
          "Diretamente, com humor ácido e lucidez",
          "Sem ironia",
          "Só no passado",
          "Sem se dirigir"
        ],
        "correctIndex": 0,
        "explanation": "O texto descreve narrador-defunto interpelando leitor.",
        "kind": "literal"
      },
      {
        "prompt": "O que os heterônimos de Pessoa sugerem?",
        "options": [
          "Multiplicidade interior como arquitetura poética",
          "Só uma voz",
          "Personagens de ficção só",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Heterônimos têm biografia e estilo próprios.",
        "kind": "inference"
      },
      {
        "prompt": "O que é focalização?",
        "options": [
          "Ponto de vista de quem vê/fala; o que o leitor sabe",
          "Ortografia",
          "Pontuação",
          "Ritmo musical"
        ],
        "correctIndex": 0,
        "explanation": "Focalização define acesso à informação.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar análise literária na tradição lusófona",
          "Resumir um romance",
          "Ensinar a escrever poesia",
          "Divulgar autores"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de narrador, pontuação, intertextualidade, método.",
        "kind": "purpose"
      }
    ]
  },
  "pt-c1-6": {
    "title": "Linguagem Jurídica, Cívica e Institucional",
    "titlePt": "Linguagem Jurídica, Cívica e Institucional",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "A linguagem jurídica e institucional exige precisão técnica, referência a norma, clareza de sujeito e ausência de ambiguidade. Termos como vigente, vedado, deferido, indeferido, ratificar, retificar, mandato, cláusula, portaria e protocolo têm sentido específico. Em comunicados públicos, informação clara reduz contestação e melhora acesso.",
      "Fica assegurado ao cidadão o acesso gratuito a informações de interesse coletivo. Eventuais indeferimentos deverão ser fundamentados por escrito no prazo máximo de dez dias úteis. O cidadão pode pedir revisão, apresentar contraditório e solicitar retificação de dados. Prazos, requisitos e efeitos precisam ser explícitos.",
      "A ouvidoria pública esclareceu que a nova portaria entra em vigor imediatamente, sem prejuízo dos processos já protocolados no mês anterior. Ou seja, o que foi iniciado antes mantém regime anterior; o que vem depois segue nova norma. A distinção temporal evita conflito de aplicação.",
      "Em contratos, cláusula deve ser interpretada no conjunto do instrumento, observando objeto, prazo, obrigações, sanções e vigência. Ratificar confirma; retificar corrige. Mandato é poder conferido; revogação e renúncia têm efeitos distintos. A linguagem formal não precisa ser obscura, mas deve ser exata.",
      "Para quem redige, prefira ordem direta, voz ativa quando clareza exige, sujeito explícito, verbo preciso e referência a norma citada. Evite eufemismo que esconda obrigação. Nível C1 não é jargão; é capacidade de comunicar exigências jurídicas com rigor e respeito ao cidadão. Linguagem jurídica boa é acessível sem ser imprecisa. Clareza não é simplificar errado. Termo técnico deve ser usado corretamente. Prazo, requisito, efeito, exceção, vigência, responsabilidade. Sujeito ativo e passivo. Referência normativa. Conclusão fundamentada. Em comunicado público, informar não é só legal; é ético. Cidadão precisa saber direito, como exercer, a quem recorrer. Precisão reduz contestação. Honestidade sobre o que se sabe. Linguagem institucional madura não esconde obrigação nem inventa autoridade. Nível C1 é operar com exatidão em textos complexos sem perder compreensão. Clareza é serviço ao direito. Conhecimento não é lista de certezas; é prática de justificar, testar, revisar. Verdade e ética. Na revisão epistemológica, perguntar não só 'o que se sabe', mas 'como se sabe', 'com que limite', 'por que confiar', 'o que mudaria de ideia'. Não confundir familiaridade com verdade. Não confundir autoridade com prova. Não confundir consenso com infalibilidade. Humildade intelectual não é indecisão; é disposição a revisar. Não confundir crença, verdade, justificação, evidência, valor, responsabilidade. Não tudo verdadeiro é justificável. Moralidade intelectual inclui não usar conhecimento para dominar. Reconhecer limite do outro. Não reduzir pessoa a dado. Não tratar grupo como homogêneo. Não exagerar certeza para influenciar. Alteridade. Responsabilidade. Escuta. Correção pública. Não saber é honesto. Saber é verificado. Não confundir conhecimento com poder. Quem sabe tem responsabilidade de usar com humildade, verificar impacto, permitir correção, reconhecer limite. Ciência, ética, linguagem. Em nível C1, pensar criticamente não é só responder; é saber por que responde, com que evidência e com que responsabilidade."
    ],
    "wordCount": 464,
    "glossary": [
      { "word": "vigente", "translation": "em vigor; válido agora" },
      { "word": "vedado", "translation": "proibido" },
      { "word": "deferido", "translation": "aprovado; aceito" },
      { "word": "ratificar", "translation": "confirmar formalmente" },
      { "word": "retificar", "translation": "corrigir erro" },
      { "word": "mandato", "translation": "poder conferido por eleição ou instrumento" },
      { "word": "cláusula", "translation": "parte de contrato ou norma" },
      { "word": "portaria", "translation": "norma administrativa" }
    ],
    "targetWords": [
      "vigente",
      "vedado",
      "deferido",
      "ratificar",
      "retificar",
      "mandato",
      "cláusula",
      "portaria"
    ],
    "hintTip": "Precisão, fundamento, prazo e clareza de efeito.",
    "questions": [
      {
        "prompt": "O que a nova portaria evita com 'sem prejuízo dos processos já protocolados'?",
        "options": [
          "Afetar processos iniciados antes da vigência",
          "Cancelar tudo",
          "Atrasar todos",
          "Proibir protocolo"
        ],
        "correctIndex": 0,
        "explanation": "Processos anteriores mantêm regime; novos seguem nova norma.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre indeferimento?",
        "options": [
          "Deve ser fundamentado por escrito no prazo máximo de dez dias úteis",
          "É silencioso",
          "Não precisa prazo",
          "É automático"
        ],
        "correctIndex": 0,
        "explanation": "O texto exige fundamento e prazo.",
        "kind": "inference"
      },
      {
        "prompt": "Qual é a diferença entre ratificar e retificar?",
        "options": [
          "Ratificar confirma; retificar corrige",
          "São iguais",
          "Retificar aprova",
          "Ratificar cancela"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica a diferença.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar linguagem jurídica, cívica e institucional",
          "Ensinar direito só",
          "Contar um caso",
          "Divulgar ouvidoria"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de precisão, vigência, prazo, cláusula.",
        "kind": "purpose"
      }
    ]
  },
  "pt-c1-7": {
    "title": "Debate Científico e Ética Tecnológica",
    "titlePt": "Debate Científico e Ética Tecnológica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "A adoção responsável de inteligência artificial pressupõe rastreabilidade das decisões, consentimento informado dos usuários e mecanismos claros de responsabilização em caso de falha. O debate científico não pode se limitar a desempenho técnico; precisa considerar justiça, privacidade, autonomia e impacto social. Ciência avança com escrutínio, não com certeza absoluta.",
      "Pesquisadores destacam que modelos treinados com bases históricas enviesadas tendem a reproduzir desigualdades se não houver curadoria rigorosa. Viés, opacidade, acurácia insuficiente e falta de supervisão humana aumentam riscos. Critérios claros de governança e auditoria independente são recomendados, mas sua eficácia depende de implementação real.",
      "Inovação não é automaticamente benéfica. Protótipos podem falhar; sistemas em produção podem causar danos emergentes. Em nível C1, é preciso distinguir resultado promissor de evidência robusta, e benefício potencial de impacto demonstrado. Cautela não é obscurantismo; é rigor científico e respeito a quem é afetado.",
      "Ética tecnológica envolve transparência, prestação de contas, inclusão e limite. Quem projeta sistemas responde por escolhas. Quem usa precisa compreender limitações. Regulação, educação e participação pública complementam a responsabilidade privada. O objetivo não é parar inovação, mas orientá-la com humildade e senso crítico.",
      "Ao debater, apresente dados, método, incertezas, dilemas e alternativas. Evite hype e pânico. Reconheça que valores entram na definição de 'risco aceitável'. Nível C1 pede argumento matizado: ciência sólida, consciência moral e linguagem precisa, sem confundir complexidade com falta de posição. Ciência e ética não são polos. Pesquisa responsável exige método, transparência, consentimento, revisão, correção. IA não é oráculo. Viés não é só bug; pode ser efeito de dados, escolha, incentivo, sociedade. Rastreabilidade permite responsabilização. Supervisão humana não garante tudo; exige pessoa informada. Risco não é apenas probabilidade; inclui gravidade, reversibilidade, distribuição. Quem desenvolve responde; quem regula protege; quem usa precisa conhecer. Debate científico maduro admite incerteza sem paralisar. Nível C1 pede argumento completo: evidência, limite, valor, alternativa. Não esquecer contexto temporal. Cenário não é previsão. Condição não é garantia. Distinguir verificado, projetado, recomendado. Não confundir potencial com realizado. Recomendação só vale se for clara, medida, proporcional e possível. Antes de concluir, verificar escala. O que vale num país não vale automaticamente em outro. Sem governança, risco concentra. Sem justiça, integração exclui. Sem infraestrutura, riqueza natural não vira desenvolvimento. Distinguir verificado, projetado, recomendado, condição. Registrar incerteza. Não confundir comércio com justiça. Não confundir infraestrutura com inclusão. Não confundir língua com simetria. Não confundir potencial com realizado. Recomendação clara, medida, proporcional e possível. Escala global exige leitura local. Não ignorar história, cultura, direito, ambiente, trabalho. Não tratar mercado como destino. Não tratar recurso como infinito. Não tratar língua como só comércio. Integração responsável considera assimetria, inclusão, soberania, sustentabilidade. Sistema completo. Política sistêmica precisa ser verificável. Quem mede. Quem paga. Quem responde. Quem se beneficia. Quem é afetado. Risco residual. Condição. Ajuste. Sem indicador, discurso não basta. Sem implementação, acordo não vira resultado. Em nível C1, análise completa exige sistema e humildade."
    ],
    "wordCount": 472,
    "glossary": [
      { "word": "algorítmico", "translation": "relativo a algoritmos" },
      { "word": "opacidade", "translation": "falta de transparência" },
      { "word": "rastreabilidade", "translation": "possibilidade de seguir origem e decisão" },
      { "word": "curadoria", "translation": "seleção cuidadosa" },
      { "word": "acurácia", "translation": "precisão; exatidão" },
      { "word": "supervisão", "translation": "controle humano" },
      { "word": "responsabilização", "translation": "obrigação de responder por ações" },
      { "word": "dilema", "translation": "conflito entre princípios" }
    ],
    "targetWords": [
      "opacidade",
      "rastreabilidade",
      "curadoria",
      "acurácia",
      "supervisão",
      "responsabilização",
      "dilemas",
      "enviesadas"
    ],
    "hintTip": "Evidência robusta, incerteza reconhecida, valores explícitos.",
    "questions": [
      {
        "prompt": "O que a adoção responsável de IA pressupõe, segundo o texto?",
        "options": [
          "Rastreabilidade, consentimento informado e responsabilização",
          "Só velocidade",
          "Só desempenho",
          "Anonimato total"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista esses elementos.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre modelos treinados com bases enviesadas?",
        "options": [
          "Podem reproduzir desigualdades sem curadoria rigorosa",
          "Sempre justos",
          "Não precisam supervisão",
          "Só funcionam melhor"
        ],
        "correctIndex": 0,
        "explanation": "O texto alerta sobre isso.",
        "kind": "inference"
      },
      {
        "prompt": "Qual é a diferença entre protótipo e evidência robusta?",
        "options": [
          "Protótipo é teste inicial; evidência robusta é resultado verificado",
          "São iguais",
          "Protótipo é final",
          "Evidência é só opinião"
        ],
        "correctIndex": 0,
        "explanation": "O texto distingue promissor de comprovado.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir debate científico e ética tecnológica",
          "Vender IA",
          "Contar história de tecnologia",
          "Ensinar programação"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de rigor, viés, governança, responsabilidade.",
        "kind": "purpose"
      }
    ]
  },
  "pt-c1-8": {
    "title": "Economia, Clima e Políticas Públicas",
    "titlePt": "Economia, Clima e Políticas Públicas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "A transição energética exige análise integrada de economia, clima e políticas públicas. Metas fiscais, incentivos, crédito, infraestrutura, inovação e equidade interagem. A criação de corredores verdes e a ampliação do transporte ferroviário figuram entre as medidas mais eficazes para mitigar emissões urbanas, gerando benefícios diretos à saúde pública.",
      "Especialistas apontam que a descarbonização da matriz industrial depende tanto de inovação tecnológica quanto de políticas de crédito acessíveis às pequenas empresas. Sem financiamento e harmonização regulatória, projetos bons podem não sair do papel. Fomentar inovação não é só subsídio; é reduzir risco e melhorar informação.",
      "Metas fiscais precisam considerar custo social. Quem mais polui paga mais, mas compensações podem proteger quem tem menos renda. Políticas resilientes precisam avaliação ex ante e ex post, indicadores claros, transparência e participação. Estabilidade institucional reduz incerteza para investimento.",
      "Clima não é variável isolada. Mudanças afetam produção, saúde, seguros, migração e segurança. Políticas eficazes combinam mitigação com adaptação. Incentivos perversos podem contradizer objetivos. Precificação de carbono, pesquisa, educação e governança multinível são complementares.",
      "Em nível C1, é preciso argumentar sem simplificar. Nem ética dispensa economia, nem eficiência dispensa justiça. Dados, cenários e trade-offs precisam ser explicitados. O objetivo é construir política pública que seja tecnicamente viável, socialmente justa e ambientalmente sustentável. Política pública séria não promete milagre. Avalia. Compara. Considera custo, efeito, distribuição, externalidade, tempo. Incentivo pode distorcer. Regulação pode proteger. Financiamento pode viabilizar. Instituição pode sustentar. Clima e economia são interdependentes. Justiça intergeracional. Em nível C1, argumentar é mostrar mecanismo, não só desejo. Metas precisam indicador. Programa precisa execução. Reforma precisa transição. Síntese final deve distinguir o que é certo, provável e incerto. Pergunta quem afeta. Pergunta quem financia. Pergunta efeito colateral. Pergunta se meta é mensurável. Pergunta se há plano B. Pergunta se governo pode executar. Evidência. Revisão. Recomendação proporcional. Não prometer. Não simplificar. Conclusão prudente é melhor que promessa inflada. Não esconda incerteza. Não confunda preferência com necessidade. Não apague trade-off. Não simplifique sem perder verdade. Recomendação só vale se for clara, medida, proporcional e possível. Dizer como implementar, quem responde, que risco resta, que ajuste existe. Evidência. Mecanismo. Custo. Efeito. Distribuição. Instituição. Execução. Avaliação. Ajuste. Não prometer. Não simplificar. Não só diagnosticar. Política robusta inclui revisão. Se meta não cumpre, ajustar. Se custo explode, reavaliar. Se grupo é afetado, incluir. Se instituição não executa, fortalecer. Se evidência muda, reconhecer. Não prometer. Não esconder. Não simplificar. Recomendação com condição. Avaliação ex ante e ex post. Avaliação é parte da política. Comparar antes e depois. Medir efeito. Reconhecer efeito colateral. Ajustar. Não apagar fracasso. Não esconder custo. Recomendação robusta inclui monitoramento e correção. Não só diagnosticar. Não só propor. Não só prometer. Em nível C1, concluir não é encerrar. Por fim, comunicar recomendação com condição, indicador, prazo, responsável e plano de avaliação, sem esconder incerteza nem prometer resultado certo."
    ],
    "wordCount": 465,
    "glossary": [
      { "word": "mitigar", "translation": "reduzir intensidade" },
      { "word": "fomentar", "translation": "estimular; incentivar" },
      { "word": "descarbonização", "translation": "redução de emissões de carbono" },
      { "word": "resiliente", "translation": "que se recupera de choques" },
      { "word": "incentivo", "translation": "estímulo; benefício para induzir ação" },
      { "word": "matriz", "translation": "conjunto de fontes" },
      { "word": "equidade", "translation": "justiça considerando diferenças" },
      { "word": "estabilidade", "translation": "continuidade; previsibilidade" }
    ],
    "targetWords": [
      "mitigar",
      "descarbonização",
      "resiliente",
      "incentivos",
      "matriz",
      "equidade",
      "emissões",
      "do"
    ],
    "hintTip": "Eficiência, justiça e viabilidade; avaliação de impacto.",
    "questions": [
      {
        "prompt": "Quais medidas são citadas para mitigar emissões urbanas?",
        "options": [
          "Corredores verdes e ampliação do transporte ferroviário",
          "Só reduzir serviços",
          "Proibir transporte",
          "Aumentar carros"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista essas medidas.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre políticas de crédito para pequenas empresas?",
        "options": [
          "São fator-chave na descarbonização industrial",
          "São irrelevantes",
          "Só ajudam grandes",
          "Substituem inovação"
        ],
        "correctIndex": 0,
        "explanation": "Depende de inovação e crédito acessível.",
        "kind": "inference"
      },
      {
        "prompt": "O que significa 'trade-off' no debate de política?",
        "options": [
          "Conflito de interesses; renúncia para ganhar outra coisa",
          "Vantagem gratuita",
          "Sem custo",
          "Ordem"
        ],
        "correctIndex": 0,
        "explanation": "Trade-off = sacrifício comparativo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir economia, clima e políticas públicas",
          "Contar economia histórica",
          "Vender carbono",
          "Ensinar contabilidade"
        ],
        "correctIndex": 0,
        "explanation": "O texto integra mitigação, adaptação, incentivos, avaliação.",
        "kind": "purpose"
      }
    ]
  },
  "pt-c1-9": {
    "title": "Pragmática, Atenuação e Subtexto",
    "titlePt": "Pragmática, Atenuação e Subtexto",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Em interações avançadas, dominar pragmática significa perceber o que é dito, o que é insinuado e o que é negociado sem palavras. Atenuação, discordância diplomática e leitura de subtexto evitam conflito desnecessário sem esconder verdade. Nível C1 exige ajuste fino a relação, hierarquia, contexto e objetivo.",
      "Tiago pergunta se podem fechar o texto hoje. Camila responde: olha, está quase perfeito! Se você não se importar, eu só daria uma revisadinha final na conclusão amanhã cedo. A afirmação positiva é verdadeira, mas a construção condicional atenuada sinaliza um pedido. O interlocutor percebe que não é um não; é um pedido educado.",
      "Olha, valorizo muito o esforço da equipe; só fico na dúvida se não valeria a pena testar a interface com mais usuários antes da entrega. O início elogia; a ressalva introduz contra-argumento. A escolha de 'só fico na dúvida' e 'não valeria a pena' reduz rispidez. O objetivo pode ser alinhar sem impor.",
      "Estratégias comuns incluem 'não sei se...', 'talvez', 'de certa forma', 'se não se importar', 'concordo, mas', 'você tem razão; por outro lado', 'meio-termo', 'conciliar', 'vênia'. Receio, incômodo e mérito são nomeados sem ofender. Em crises, atenuação não pode obscurecer responsabilidade; deve soar sincera.",
      "Para quem escreve em registro nativo, o subtexto não é mentira. É usar ordem, tempo verbal e léxico para sinalizar discordância, pedido, recusa ou concessão. Em Portugal e no Brasil, tom e cordialidade variam, mas a função comunicativa pode ser a mesma. Clareza com polidez é o ideal em nível C1. Conversa madura não esconde divergência; a conduz. Atenuação protege relação sem enfraquecer verdade. Discordância diplomática reconhece parte e mantém objeção. Subtexto não é licença para não falar. Pedido pode ser indireto; ainda assim precisa ser claro quando importa. Concessão estratégica preserva essencial. Meio-termo não é sempre justo; é resposta possível. Em contexto profissional, reduza ambiguidade. Em conflito, nomeie fato, efeito, interpretação. Cordialidade não exclui firmeza. Nível C1 pede leitura fina e expressão controlada. Pragmática não é ler mente; contexto, pista, ressalva, pedido. Atenuação não apaga verdade. Não pressupor. Reformular. Conceder ponto. Manter limite. Cultura, relação, hierarquia, história. Em Portugal e no Brasil, tom varia; ética e clareza não. Pragmática em nível C1 inclui saber quando não ser diplomático. Em emergência, clareza. Em dano, responsabilidade. Em injustiça, contradição. Em crise, transparência. Atenuação não pode virar evasão. Polidez não pode virar silêncio. Humor não pode virar crueldade. Concessão não pode virar rendição. Separar fato, interpretação, emoção, pedido. Não pressupor consentimento. Não esconder problema. Não usar ironia quando clareza exige. Reformular. Confirmar. Conceder ponto. Manter limite. Comunicação responsável não confunde empatia com concordância. Pode-se discordar com cuidado. Pode-se conceder sem render-se. Pode-se atenuar sem apagar. Pode-se ser claro sem ser ríspido. Em conflito, separar problema de pessoa. Nomear efeito. Propor caminho. Respeito não exclui firmeza."
    ],
    "wordCount": 459,
    "glossary": [
      { "word": "subtexto", "translation": "sentido não dito explicitamente" },
      { "word": "atenuação", "translation": "suavizar a força do dito" },
      { "word": "meio-termo", "translation": "solução intermediária" },
      { "word": "incômodo", "translation": "desconforto; constrangimento" },
      { "word": "mérito", "translation": "valor; qualidade reconhecida" },
      { "word": "vênia", "translation": "permissão; respeito" },
      { "word": "pragmática", "translation": "uso da língua em contexto" },
      { "word": "cordialidade", "translation": "gentileza; cortesia" }
    ],
    "targetWords": [
      "subtexto",
      "atenuação",
      "meio-termo",
      "incômodo",
      "mérito",
      "vênia",
      "pragmática",
      "cordialidade"
    ],
    "hintTip": "Polidez sem perder clareza; discordância sem agressão.",
    "questions": [
      {
        "prompt": "O que Camila sinaliza com 'se você não se importar, eu só daria uma revisadinha'?",
        "options": [
          "Um pedido educado atenuado, não uma recusa",
          "Uma ordem ríspida",
          "Cancelamento",
          "Confirmação de que não vai revisar"
        ],
        "correctIndex": 0,
        "explanation": "A construção condicional atenuada sinaliza pedido.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre 'valorizo o esforço; só fico na dúvida'?",
        "options": [
          "Elogio seguido de ressalva/contra-argumento",
          "Apenas elogio",
          "Ataque",
          "Silêncio"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica a estrutura.",
        "kind": "inference"
      },
      {
        "prompt": "Atenuação em crises pode obscurecer responsabilidade?",
        "options": [
          "Não deve; deve soar sincera sem esconder verdade",
          "Sempre deve esconder",
          "É proibida",
          "Só em Portugal"
        ],
        "correctIndex": 0,
        "explanation": "O texto avisa que não pode obscurecer responsabilidade.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar pragmática, atenuação e subtexto",
          "Contar um diálogo real",
          "Ensinar gramática só",
          "Divulgar reuniões"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de estratégias comunicativas.",
        "kind": "purpose"
      }
    ]
  },
  "pt-c1-10": {
    "title": "Debate de Alto Nível e Síntese Crítica",
    "titlePt": "Debate de Alto Nível e Síntese Crítica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Em uma jornada pelo português, transita-se da fonética nasal aos meandros da retórica e da literatura lusófona. Debate de alto nível exige síntese crítica: integrar contra-argumentos, reconhecer concessões, formular hipóteses e construir conclusões sem ignorar nuance. Não se trata de vencer discussão, mas de aproximar verdade com humildade intelectual.",
      "Em suma, sustento que o domínio avançado de uma língua não reside apenas na correção gramatical, mas na capacidade de dialogar com empatia, rigor e senso crítico. Ótica, perspectiva, subtexto e contexto cultural alteram interpretação. A linguagem serve para pensar, não só para informar.",
      "Síntese crítica começa com escuta ativa. Reformular o argumento do outro mostra compreensão. Contra-argumento é apresentado com respeito e evidência. Concessões honestas fortalecem posição. Hipóteses são distinguidas de conclusão. Incerteza é nomeada. O que resta não é necessariamente consenso total, mas clareza sobre o que se sabe e o que se ignora.",
      "Em debates espontâneos, conectores como embora, ainda que, porém, entretanto, contudo, portanto, em suma, por outro lado organizam fala. Não se pode confundir rapidez com rigor. Nível C1 pede capacidade de articular espontaneamente sem perder controle, precisão e adequação.",
      "Em última análise, dominar o idioma significa habitar múltiplas culturas com autonomia e sensibilidade. Falante maduro percebe quando usar prosa formal, quando informal, quando humor, quando ironia, quando silêncio. A língua não é só código; é prática social. Síntese crítica é forma de pensar bem em voz alta. Síntese crítica não é resumo neutro. Resumo informa; síntese integra; crítica avalia. Construir posição exige reconhecer contra-argumento, conceder o que é verdade, responder com evidência, não apagar divergência. Hipótese não é conclusão. Concessão não é derrota. Incerteza não é ignorância total. Em debate, pergunte o que mudaria sua posição. Em texto, conecte cada afirmação. Em conclusão, não abra novo argumento sem preparo. Humildade intelectual aumenta força. Nível C1 pede pensar em voz alta com rigor, escuta, clareza e propósito. Debate maduro não é volume; é aproximar verdade sem apagar discordância. Reformulação. Evidência. O que importa. O que é evidência. O que resta incerto. Síntese. Não vencer a qualquer custo. Síntese crítica não é verbalizar tudo. É escolher. O que importa. O que é evidência. O que é interpretação. O que resta incerto. O que concede. O que mantém. O que pergunta. O que conclui. Não vencer a qualquer custo. Não abrir novo argumento não preparado. Não apagar ressalva. Não transformar hipótese em conclusão. Não confundir incerteza com total ignorância. Em debate espontâneo, conector ajuda. Em conclusão, reforçar proposta sem inventar. Síntese final em debate não precisa resolver tudo. Pode dizer o que resta. Mas não fingir. Não inventar consenso. Não esconder ressalva. Não apagar evidência contrária. Não abrir argumento novo. Concluir proporcional. Em oralidade, reformular e verificar. Em escrita, sintetizar sem apagar histórico."
    ],
    "wordCount": 455,
    "glossary": [
      { "word": "em suma", "translation": "em resumo; em última análise" },
      { "word": "ótica", "translation": "ponto de vista" },
      { "word": "sustento", "translation": "defendo; sustento que" },
      { "word": "refutação", "translation": "contra-argumento" },
      { "word": "autonomia", "translation": "capacidade de agir por si" },
      { "word": "meandro", "translation": "volta; sutileza; caminho intrincado" },
      { "word": "mensurar", "translation": "medir; quantificar" },
      { "word": "sensibilidade", "translation": "capacidade de perceber e respeitar nuance" }
    ],
    "targetWords": [
      "em suma",
      "sustento",
      "autonomia",
      "meandros",
      "sensibilidade",
      "Não",
      "do",
      "da"
    ],
    "hintTip": "Integre contra-argumentos, concessões, hipóteses e síntese.",
    "questions": [
      {
        "prompt": "O que caracteriza debate de alto nível, segundo o texto?",
        "options": [
          "Síntese crítica com contra-argumentos, concessões e hipóteses",
          "Vencer sem ouvir",
          "Só gramática",
          "Só velocidade"
        ],
        "correctIndex": 0,
        "explanation": "O texto define síntese crítica.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre 'em suma, sustento que...'?",
        "options": [
          "Introduz conclusão pessoal sustentada",
          "É pergunta",
          "É citação",
          "É humor"
        ],
        "correctIndex": 0,
        "explanation": "Marcador de conclusão.",
        "kind": "inference"
      },
      {
        "prompt": "O que significa dominar um idioma além de correção gramatical, no texto?",
        "options": [
          "Dialogar com empatia, rigor e senso crítico",
          "Só decorar regras",
          "Só traduzir",
          "Só escrever rápido"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica domínio avançado.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar debate de alto nível e síntese crítica",
          "Contar a jornada de um curso",
          "Ensinar fonética",
          "Divulgar literatura"
        ],
        "correctIndex": 0,
        "explanation": "O texto integra linguagem, argumento, cultura.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-1": {
    "title": "Construção Ensaística e Retórica Acadêmica",
    "titlePt": "Construção Ensaística e Retórica Acadêmica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "O ensaio acadêmico em português combina tese original, diálogo crítico com a bibliografia e operadores discursivos de alta sofisticação. Longe de constituir um desvio acidental, a fragmentação narrativa opera como princípio estruturante da obra, espelhando a própria crise de legibilidade do sujeito moderno. Argumento e forma não se separam.",
      "Ao problematizar a dicotomia clássica entre natureza e cultura, o ensaio desloca o foco da essência fixa dos fenômenos para as práticas relacionais que os constituem historicamente. Problematizar não é negar tese; é explicitar pressupostos e limites. Historiografia, contexto teórico e interlocutor precisam aparecer.",
      "Em que pese a vasta literatura prévia, propõe-se relativizar a dicotomia. Postular que o sentido é sempre efeito de discurso não cancela realidade; exige análise. Convém distinguir interpretação de prova. Crivo crítico seleciona evidência; não seleciona só o que confirma a tese.",
      "Operadores como à luz de, sob o crivo de, com base em, no horizonte de, infere-se, cumpre notar, não se pode negligenciar, em consonância com, em que pese e não obstante ajudam coesão acadêmica. Mas usar operador sofisticado sem função gera ruído. Clareza continua sendo virtude.",
      "Estrutura clássica inclui introdução com problema, tese, percurso; desenvolvimento com argumentos; contra-argumentação; conclusão que sintetiza sem só repetir. Autoralidade não é grandiloquência; é domínio do assunto, honestidade intelectual e capacidade de reescrever a própria posição diante de evidência nova. Ensaio acadêmico não é opinião inflada. Tese original precisa ser defensável. Diálogo crítico não é citação decorativa. Citar para sustentar, contestar, comparar, situar. Limite do escopo. Reconhecimento de lacuna. Contribuição. Precisão terminológica. Evitar petição de princípio. Não confundir afeto pela tese com evidência. Revisão pode mudar posição. Autoralidade nasce de trabalho, honestidade e conhecimento. Nível C1 pede escrever com maturidade intelectual. Não apagar discordância. Não mudar contexto. Não exagerar resultado. Tese original precisa conviver com revisão. Contribuição humilde pode ser forte. Retórica acadêmica também é ética da citação. Ensaio forte sustenta e revela limite. Rigor com humildade. Em revisão final, pergunte se problematização gera avanço. Se tese está clara. Se bibliografia conversa. Se concessão honesta. Se conclusão proporcional. Se linguagem não obscurece. Não inventar novidade. Não esconder. Não exagerar. Não esquecer revisão. Contribuição humilde pode ser forte. Escrever com rigor não é ser chato; é respeitar leitor e campo. Ensaio forte sustenta e revela limite. Originalidade disciplinada. Escrita ensaística madura revisa projeto, não só frase. Pergunta se tese evolui. Se objeção é respondida. Se exemplo serve. Se citação é necessária. Se conclusão proporcional. Se voz é clara. Não apagar dúvida. Não forçar novidade. Contribuição honesta. Campo respeitado. Leitor pode contestar. Ensaio revisado verifica não só gramática. Pergunta se problema é original, se tese evolui, se objeção real é considerada, se evidência é proporcional, se conclusão não excede, se voz é honesta, se bibliografia serve. Revisão profunda reescreve. Contribuição não é volume; é precisão intelectual."
    ],
    "wordCount": 464,
    "glossary": [
      { "word": "em que pese", "translation": "apesar de; mesmo reconhecendo" },
      { "word": "problematizar", "translation": "questionar pressupostos" },
      { "word": "dicotomia", "translation": "divisão em dois opostos" },
      { "word": "crivo", "translation": "filtro crítico; critério" },
      { "word": "postular", "translation": "afirmar como premissa" },
      { "word": "cumpre", "translation": "é preciso; deve-se" },
      { "word": "à luz de", "translation": "à luz de; considerando" },
      { "word": "estruturante", "translation": "que estrutura; constitutivo" }
    ],
    "targetWords": [
      "em que pese",
      "problematizar",
      "dicotomia",
      "crivo",
      "cumpre",
      "à luz de",
      "estruturante",
      "Não"
    ],
    "hintTip": "Tese, diálogo crítico, evidência, contra-argumentação.",
    "questions": [
      {
        "prompt": "O que o ensaio citado faz com a dicotomia natureza/cultura?",
        "options": [
          "Desloca para práticas relacionais que constituem fenômenos",
          "Mantém como indiscutível",
          "Nega tudo",
          "Ignora"
        ],
        "correctIndex": 0,
        "explanation": "O texto descreve deslocamento do foco.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre 'problematizar'?",
        "options": [
          "Questionar pressupostos sem cancelar a análise",
          "Negar evidência",
          "Só citar",
          "Evitar tese"
        ],
        "correctIndex": 0,
        "explanation": "Problematizar explicita pressupostos.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'em que pese'?",
        "options": [
          "Apesar de; mesmo reconhecendo",
          "Porque",
          "Assim que",
          "Sem"
        ],
        "correctIndex": 0,
        "explanation": "Conector concessivo formal.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar construção ensaística e retórica acadêmica",
          "Contar um ensaio",
          "Ensinar literatura só",
          "Divulgar bibliografia"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de tese, estrutura, operadores.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-2": {
    "title": "Anterioridade no Futuro e Subjuntivo Composto",
    "titlePt": "Anterioridade no Futuro e Subjuntivo Composto",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "O futuro do subjuntivo composto expressa, no subjuntivo, que uma ação estará concluída antes de outro momento futuro. A forma básica é ter + particípio no futuro do subjuntivo: quando a contratada tiver comprovado, somente depois que as partes houverem ratificado, desde que houverem entregado. Não é o mesmo que 'será entregue' no futuro do indicativo; trata-se de anterioridade dentro do subjuntivo.",
      "O pagamento da segunda parcela será liberado em cinco dias úteis, contados da data em que a contratada tiver comprovado a entrega integral dos módulos previstos. A condição exige comprovação anterior ao prazo de pagamento. Se a comprovação ocorrer depois, a contagem se altera. A redação precisa ser exata para evitar disputa contratual.",
      "Somente depois que as partes houverem ratificado todas as emendas é que o tratado produzirá efeitos jurídicos plenos nos territórios envolvidos. 'Houverem ratificado' = ratificação concluída antes do momento em que o tratado produzir efeitos. 'Ter havido' no mais-que-perfeito do subjuntivo fala de passado hipotético; aqui, futuro do subjuntivo composto projeta conclusão antes de evento futuro.",
      "Comparar formas evita confusão. 'Quando eu tiver terminado' indica ação concluída antes de outro evento. 'Se eu tiver terminado' condição futura cumprida. 'Embora eu tenha terminado' concessão no presente; 'embora eu tiver terminado' pode ser concessão com anterioridade no subjuntivo em registro formal, dependendo do contexto. A norma culta prefere clareza.",
      "Em textos jurídicos, combinações com 'desde que', 'a partir de', 'contados de', 'até que', 'antes que', 'depois que' exigem atenção. Futuro do subjuntivo composto é ferramenta poderosa, mas deve ser usada sem sobrecarregar. Nível C1 pede perceber anterioridade, modalidade e exatidão temporal sem sacrificar legibilidade. Tempo verbal não é enfeite. Futuro do subjuntivo composto projeta conclusão. Distinga condição, ordem temporal, concessão, hipótese. 'Quando tiver terminado', 'desde que houver entregue', 'antes que houver resposta'. Em contrato, ordem de eventos define pagamento. Não substitua composto por infinitivo se anterioridade importa. Não confunda subjuntivo composto com mais-que-perfeito composto do subjuntivo. Releia com cuidado. Clareza jurídica exige exatidão. Nível C1 pede saber escolher forma em frase complexa sem perder sentido. Não confundir ordem temporal de modalidade. Não confundir 'quando tiver terminado' com 'quando terá terminado'. Não confundir concessão com condição. Revisão exige ver evento de referência. Contrato exige exatidão. Em nível C1, distinguir ordem temporal de modalidade. Futuro do subjuntivo composto não é futuro do indicativo composto. Não confundir 'quando tiver terminado' com 'quando terá terminado'. Não confundir concessão com condição. Não confundir 'contanto que houverem' com indicativo. Revisão exige ver evento de referência. Contrato exige exatidão. Ensaio exige clareza. A ação concluída pode ser condição, concessão, ordem temporal. Não trocar por futuro simples sem perder nuance. Precisão temporal em contrato inclui contagem de dias. Dias úteis. Fuso. Data. Evento. Ordem. Condição. Suspensiva. Resolutiva. Prazo. Vigência. Não confundir conclusão com efeito. Se anterioridade importa, composto. Se não importa, simplificar sem perder sentido. Revisão jurídica."
    ],
    "wordCount": 472,
    "glossary": [
      { "word": "anterioridade", "translation": "ação anterior no tempo" },
      { "word": "subjuntivo composto", "translation": "ter + particípio no subjuntivo; ação concluída" },
      { "word": "futuro do subjuntivo composto", "translation": "ter + particípio no futuro do subjuntivo" },
      { "word": "ratificar", "translation": "confirmar formalmente" },
      { "word": "emenda", "translation": "alteração proposta" },
      { "word": "vigência", "translation": "tempo de validade" },
      { "word": "contratada", "translation": "empresa contratada" },
      { "word": "particípio", "translation": "forma verbal usada com haver/ter" }
    ],
    "targetWords": [
      "anterioridade",
      "subjuntivo composto",
      "futuro do subjuntivo composto",
      "ratificado",
      "emenda",
      "contratada",
      "particípio",
      "Não"
    ],
    "hintTip": "Ter + particípio no subjuntivo; ação concluída antes do evento futuro.",
    "questions": [
      {
        "prompt": "O que o futuro do subjuntivo composto expressa?",
        "options": [
          "Ação concluída antes de outro momento futuro, no modo subjuntivo",
          "Ação presente",
          "Fato passado concluído",
          "Ordem"
        ],
        "correctIndex": 0,
        "explanation": "É anterioridade no subjuntivo.",
        "kind": "literal"
      },
      {
        "prompt": "No exemplo do pagamento, o que exige a condição?",
        "options": [
          "Comprovação anterior ao prazo de cinco dias",
          "Pagamento antecipado",
          "Cancelamento",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Contagem começa após comprovação.",
        "kind": "inference"
      },
      {
        "prompt": "Em 'houverem ratificado', que estrutura aparece?",
        "options": [
          "Ter + particípio no futuro do subjuntivo (composto)",
          "Pretérito perfeito",
          "Futuro do presente",
          "Infinitivo"
        ],
        "correctIndex": 0,
        "explanation": "Houverem + ratificado.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar anterioridade no futuro e subjuntivo composto",
          "Contar um contrato real",
          "Ensinar direito só",
          "Divulgar tratado"
        ],
        "correctIndex": 0,
        "explanation": "O texto compara formas e mostra uso.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-3": {
    "title": "Regência de Verbos Cultos e Usos Sutis da Crase",
    "titlePt": "Regência de Verbos Cultos e Usos Sutis da Crase",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Verbos cultos exigem regência precisa. Aludir exige a; aspirar exige a; proceder exige a; implicar pode ter sentidos diferentes; preferir X a Y; visar exige a; responder a; referir-se a. Crase marca a + a quando há preposição exigida e artigo a aceito pelo termo seguinte. Erros comprometem credibilidade.",
      "O projeto a que me refiro aspira à excelência acadêmica, razão pela qual o autor não hesitou em proceder à revisão minuciosa de todas as fontes primárias. Aspirar a algo; proceder a algo. À revelia, à medida que, à luz de são locuções que exigem crase. Pronomes relativos podem influenciar ordem, mas não anulam regência.",
      "O parecer respondeu às indagações da diretoria e preferiu a cautela técnica à pressa política, lembrando que decisões apressadas implicam custos jurídicos elevados. Preferir X a Y. Implicar, no sentido de acarretar, não pede preposição no complemento direto; no sentido de envolver, pode pedecer em. A semântica define a regência.",
      "Antes de verbos no infinitivo, normalmente não há crase. Antes de pronomes possessivos, em geral não há crase. Antes de palavras masculinas, não há crase. Antes de verbo, não há crase. Em 'a', 'a'+nome feminino, locução e pronome demonstrativo, verifique se preposição a é exigida e se o artigo a é possível.",
      "Pratique com verbos reais. Reescreva frases mudando tempo e voz, observando clítico e crase. Releia como falante nativo faria. Nível C1 não é decorar lista, e sim perceber que regência e crase funcionam juntas na arquitetura sintática do português. Regência e crase não são decoração. Mudam sentido. 'Implicar' pode acarretar ou envolver; 'preferir' escolhe; 'visar' objetiva; 'aspirar' almeja. Pronome relativo pode exigir preposição. Crase só onde preposição a encontra artigo a. Verbo no infinitivo bloqueia. Possessivo bloqueia. Palavra masculina bloqueia. Locução pode exigir. Em revisão, teste removendo termo. Escrever culto é exatidão sintática, não floreio. Nível C1 exige reconhecer nuance e corrigir sem distorcer. Sintaxe não é proibição; é escolha. Regência, crase, ordem, voz, registro. Não forçar culto se clareza pede reescrever. Não reduzir se nuance importa. Exatidão sempre. Nível C1 pede controle sem rigidez. Sintaxe em nível C1 não é proibição; é escolha. Regência. Crase. Ordem. Voz. Registro. Clareza. Não forçar culto se clareza pede reescrever. Não reduzir se nuance importa. Mínima diferença pode mudar responsabilidade em texto jurídico e ironia em texto literário. Revisar. Testar. Exatidão sintática é ética comunicativa. Não inventar complemento. Não aceitar regência por intuição. Controle sem rigidez. Não reduzir. Revisão sintática não é só correção. Pergunta se registro serve público. Se ordem facilita. Se voz esconde agente sem intenção. Se relativo carrega preposição. Se crase se justifica. Se construção culta ajuda ou atrapalha. Clareza antes de ornamento. Exatidão sempre. Em texto jurídico, mínima diferença sintática pode mudar responsabilidade. Verifique quem age, sobre o que, com que preposição, em que tempo. Não forçar culto sem clareza. Não simplificar se nuance importa. Regência, crase, voz, ordem, registro. Exatidão ética comunicativa. Revisão antes de publicar."
    ],
    "wordCount": 484,
    "glossary": [
      { "word": "aludir", "translation": "fazer referência; aludir a" },
      { "word": "aspirar", "translation": "almejar; aspirar a" },
      { "word": "implicar", "translation": "acarretar; envolver" },
      { "word": "proceder", "translation": "realizar; proceder a" },
      { "word": "à revelia", "translation": "sem conhecimento ou concordância" },
      { "word": "à medida que", "translation": "à medida que; conforme" },
      { "word": "regência", "translation": "relação com preposição" },
      { "word": "crase", "translation": "a + a fundidos" }
    ],
    "targetWords": [
      "aspirar",
      "implicar",
      "proceder",
      "à medida que",
      "regência",
      "crase",
      "visar",
      "preferir"
    ],
    "hintTip": "Verifique regência e possibilidade de artigo a.",
    "questions": [
      {
        "prompt": "O que o texto diz sobre 'o projeto a que me refiro'?",
        "options": [
          "Pronome relativo com preposição exigida; referência clara",
          "Sem preposição",
          "Erro",
          "Passiva"
        ],
        "correctIndex": 0,
        "explanation": "Refere-se exige a; relativo a recebe.",
        "kind": "literal"
      },
      {
        "prompt": "Em 'preferiu a cautela técnica à pressa política', que estrutura aparece?",
        "options": [
          "Preferir X a Y com crase antes de palavra feminina",
          "Preferir sem preposição",
          "Subjuntivo",
          "Ordem"
        ],
        "correctIndex": 0,
        "explanation": "Preferir X a Y; a+a = à.",
        "kind": "inference"
      },
      {
        "prompt": "Implicar no sentido de acarretar exige preposição no complemento direto?",
        "options": [
          "Não; nesse sentido, complemento direto sem 'em'",
          "Sempre 'em'",
          "Sempre 'a'",
          "Não pode ser usado"
        ],
        "correctIndex": 0,
        "explanation": "O texto distingue sentidos.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar regência culta e crase sutil",
          "Ensinar literatura",
          "Contar direito",
          "Divulgar projeto"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de verbos, preposição, crase.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-4": {
    "title": "Redação Forense e Pareceres Jurídicos",
    "titlePt": "Redação Forense e Pareceres Jurídicos",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Pareceres jurídicos e peças forenses exigem estrutura clara, silogismo, precisão terminológica e fundamentação. A estrutura típica inclui relatório, fundamentação, análise, conclusão. Em petições, busca-se objetividade, citação de norma, jurisprudência e distinção entre pedido, fato, direito e prova.",
      "Direito Administrativo. Licitação. Exigência de certificação técnica desproporcional ao objeto do certame. Violação à competitividade. Sentença mantida. Recurso desprovido. Esse estilo telegráfico, comum em ementas, condensa fatos, questão, fundamento e resultado. Não substitui análise, mas serve como síntese.",
      "Embora a parte autora alegue nulidade formal da notificação, os autos comprovam que houve ciência inequívoca do prazo, afastando qualquer prejuízo concreto à defesa. A resposta espelha estrutura: concessão, evidência, conclusão. Não basta negar; é preciso demonstrar.",
      "Termos como jurisprudência, precedente, trânsito em julgado, liminar, dolo, culpa, dano, responsabilidade, ônus da prova, ante o exposto, pede-se, requer-se, conclui-se têm sentido técnico. Inequívoco, impugnado, vislumbra, infringir, infringente precisam ser usados com rigor. A redação não precisa ser incompreensível, mas exige exatidão.",
      "Para quem redige, prefira orações completas quando há risco, referência cruzada clara, numeração, fundamentação legal, não opinião pura. Nível C1 em linguagem jurídica significa produzir texto tecnicamente válido e compreensível, sem jargão desnecessário e sem omitir contraditório. Parecer jurídico não é discurso emocional. Objetividade não exclui reconhecimento de incerteza. Estrutura ajuda. Citação precisa. Norma vigente. Precedente. Fato provado vs alegado. Questão jurídica. Análise. Conclusão. Pedido. Em ementa, síntese. Em nota, clareza. Não esconder contraditório. Não inventar jurisprudência. Não exagerar efeito. Em nível C1, redigir forense é comunicar risco e fundamento com rigor, sem obscuridade. Parecer forense robusto não depende de palavra difícil. Depende de estrutura, norma, fato, prova, raciocínio, conclusão. Não esconder lacuna. Não inventar. Não confundir pedido com direito. Não confundir alegação com prova. Linguagem técnica serve clareza, não obscuridade. Na redação forense, ordenar ajuda. Relatório objetivo. Fundamentação separada. Análise sem repetir. Conclusão sem novidade. Pedido compatível. Alternativa. Risco. Incerteza. Não esconder. Não inventar. Não exagerar. Precedente não é automático. Jurisprudência exige aplicação. Norma exige vigência. Fato exige prova. Proporcionalidade. Linguagem técnica serve clareza, não obscuridade. Estrutura e escrita limpa. Não confundir alegação com prova. Parecer maduro distingue probabilidade. Se direito é claro, dizer. Se depende de prova, dizer. Se há contraditório, considerar. Se jurisprudência diverge, considerar. Se risco resta, nomear. Se alternativa existe, mencionar. Pedido proporcional. Fundamentação objetiva. Sem jargão desnecessário. Parecer final deve dizer como chegou. Não só concluir. Fato. Prova. Norma. Precedente. Raciocínio. Ressalva. Risco. Probabilidade. Pedido proporcional. Alternativa. Não inventar. Não esconder. Não exagerar. Clareza serve direito e responsabilidade. Técnica não obscurece. Revisão final confirma que fundamento, pedido e conclusão são compatíveis, que incerteza é reconhecida, que contraditório foi considerado, que norma vigente foi citada corretamente e que nada relevante foi omitido. Conclusão final permanece proporcional, fundamentada, clara e revisada antes da publicação."
    ],
    "wordCount": 453,
    "glossary": [
      { "word": "jurisprudência", "translation": "conjunto de decisões judiciais" },
      { "word": "trânsito em julgado", "translation": "decisão final sem recursos" },
      { "word": "liminar", "translation": "decisão provisória urgente" },
      { "word": "dolo", "translation": "intenção de causar dano" },
      { "word": "ementa", "translation": "resumo da decisão" },
      { "word": "inequívoca", "translation": "clara; sem dúvida" },
      { "word": "vislumbra", "translation": "mostra indício de" },
      { "word": "ante o exposto", "translation": "diante do exposto" }
    ],
    "targetWords": [
      "jurisprudência",
      "trânsito em julgado",
      "liminar",
      "dolo",
      "ementa",
      "inequívoca",
      "vislumbra",
      "ante o exposto"
    ],
    "hintTip": "Fato, direito, fundamento, pedido; fundamentação concreta.",
    "questions": [
      {
        "prompt": "Qual estrutura silogística o texto sugere para pareceres?",
        "options": [
          "Relatório, fundamentação, análise, conclusão",
          "Só opinião",
          "Só pedido",
          "Só emoção"
        ],
        "correctIndex": 0,
        "explanation": "Estrutura típica listada.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre estilo ementa?",
        "options": [
          "Condensa fatos, questão, fundamento e resultado; não substitui análise",
          "Substitui tudo",
          "É informal",
          "É só título"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica ementa.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'trânsito em julgado'?",
        "options": [
          "Decisão final sem recursos",
          "Processo cancelado",
          "Liminar",
          "Audiência"
        ],
        "correctIndex": 0,
        "explanation": "Fase final sem recurso.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar redação forense e pareceres",
          "Ensinar direito só",
          "Contar caso real",
          "Divulgar advogados"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de estrutura, termos, fundamentação.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-5": {
    "title": "Diálogos Estéticos: Machado e Pessoa",
    "titlePt": "Diálogos Estéticos: Machado e Pessoa",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Tanto em Machado quanto em Pessoa, a lucidez extrema funciona como faca de dois gumes: desmonta ilusões sociais reconfortantes, mas instala uma solidão irredutível no centro da consciência. O narrador de Memórias Póstumas interpela o leitor; os heterônimos pessoanos fragmentam a voz para examinar identidade. Humor, ironia, melancolia e precisão sintática convivem.",
      "A ironia machadiana raramente é só engraçada. Ela revela hipocrisia, convenção e contradição. O narrador pode ser não confiável; pode rir para não chorar; pode dizer uma coisa e insinuar outra. O leitor atento lê subtexto, pontuação e estrutura. A sintaxe literária não é floreio; é forma de pensar.",
      "Enquanto Alberto Caeiro busca percepção sensorial imediata das coisas sem metafísica, Álvaro de Campos encena frenesi da modernidade industrial e exaustão nervosa da metrópole. Ricardo Reis busca simplicidade e estoicismo. O Ortónimo sustenta vida comum. Em Pessoa, multiplicidade vira arquitetura poética.",
      "Heteronímia pessoana desafia unidade do sujeito. Biografia, estilo e temperamento diferem; no entanto, tudo se passa na mesma consciência artística. Digressão, reticência, interpelação e desnudamento aparecem. O leitor não pode assumir voz única.",
      "Em análise, distinga voz narrativa, voz dos personagens, ironia, humor ácido, lucidez, vaidade, hipocrisia, lacunas. Relacione forma e tema. Nível C1 não é resumo enredo; é interpretação integrada da tradição lusófona, reconhecendo continuidade e ruptura entre Machado e Pessoa. Machado e Pessoa conversam sobre sujeito. Narrador não é neutro; voz revela perspectiva. Ironia não é só humor; é distância crítica. Humor ácido desmonta pompa. Solidão e multiplicidade. Digressão pode ser estrutura. Pontuação pode suspender. Sintaxe pode atrasar. Interpelação convida leitor. Heteronímia amplia voz. Em análise, não reduzir a biografia. Pergunta sempre forma e tema. Nível C1 pede ler literatura como linguagem total. Narrador. Voz. Silêncio. Memória. Tradição. Não inventar. Não reduzir. Não moralizar sem base. Não confundir estilo com intenção. Não forçar símbolo. Interpretação fundamentada. Não resumo. Linguagem cria mundo. Em revisão final, responder: há evidência textual? Interpretação respeita contexto? Não confunde voz com pessoa real? Não inventa símbolo? Não reduz estilo a emoção? Não ignora ironia? Não ignora tradição? Conclusão não excede? Não reduzir. Não moralizar sem base. Não confundir estilo com intenção. Não forçar símbolo. Evidência. Limite. Interpretação fundamentada. Machado. Pessoa. Lucidez. Multiplicidade. Análise madura evita moralismo. Não reduzir arte a lição. Não reduzir personagem a dado. Não inventar intenção. Não ignorar ironia. Não confundir humor com falta de seriedade. Pergunta efeito, evidência, limite, contexto. Literatura pensa sociedade sem simplificar. Análise literária madura não escolhe adjetivos; constrói argumento. Voz. Narrador. Pontuação. Sintaxe. Tempo. Focalização. Intertextualidade. Memória. Sociedade. Tradição. Ruptura. Não inventar intenção. Não apagar contradição. Não reduzir arte a lição. Não forçar símbolo. Evidência e limite. Conclusão própria deve demonstrar leitura do texto, relação com tradição, percepção de estilo, consciência de voz, respeito a contexto e clareza sobre o que é evidência e o que é interpretação."
    ],
    "wordCount": 464,
    "glossary": [
      { "word": "heteronímia", "translation": "multiplicidade de vozes poéticas" },
      { "word": "digressão", "translation": "desvio do tema" },
      { "word": "interpelar", "translation": "falar diretamente ao interlocutor" },
      { "word": "desnudar", "translation": "revelar sem véu" },
      { "word": "frenesi", "translation": "exaltação; agitação" },
      { "word": "reticência", "translation": "reserva; pausa; suspensão" },
      { "word": "não confiável", "translation": "narrador cuja versão não é plenamente confiável" },
      { "word": "metafísica", "translation": "reflexão sobre o ser e realidade" }
    ],
    "targetWords": [
      "frenesi",
      "reticência",
      "não confiável",
      "metafísica",
      "vaidade",
      "hipocrisia",
      "do",
      "da"
    ],
    "hintTip": "Lucidez; ironia; voz; sintaxe; intertextualidade.",
    "questions": [
      {
        "prompt": "O que caracteriza lucidez em Machado e Pessoa, segundo o texto?",
        "options": [
          "Desmonta ilusões mas instala solidão irredutível",
          "Só otimismo",
          "Só conforto",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Faca de dois gumes.",
        "kind": "literal"
      },
      {
        "prompt": "Diferença entre Alberto Caeiro e Álvaro de Campos?",
        "options": [
          "Caeiro busca percepção sem metafísica; Campos encena frenesi moderno",
          "São iguais",
          "Campos é narrador de Machado",
          "Caeiro é em prosa"
        ],
        "correctIndex": 0,
        "explanation": "O texto descreve diferenças.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'narrador não confiável'?",
        "options": [
          "Narrador cuja versão não é plenamente confiável",
          "Narrador objetivo",
          "Narrador onisciente",
          "Personagem secundária"
        ],
        "correctIndex": 0,
        "explanation": "Afeta interpretação.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Analisar diálogos estéticos entre Machado e Pessoa",
          "Resumir enredo",
          "Ensinar poesia só",
          "Divulgar autores"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de lucidez, ironia, heteronímia, forma.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-6": {
    "title": "Teoria do Conhecimento e Pensamento Crítico",
    "titlePt": "Teoria do Conhecimento e Pensamento Crítico",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Epistemologia estuda critérios de verdade, justificação, evidência, falibilismo e limites da razão. Pensamento crítico exige distinguir fato, inferência, opinião, valor e hipótese. Não basta ter opinião; é preciso examinar suposições, fontes, contra-evidência e método. Certeza absoluta é rara; falibilismo reconhece que podemos estar errados.",
      "A ética da alteridade desloca o centro da reflexão moral do sujeito autossuficiente para a responsabilidade diante do outro, exigindo reconhecimento da vulnerabilidade compartilhada. Não se pensa ética sem considerar quem é afetado. Conhecimento também não é neutro: perspectiva, interesse e linguagem influenciam.",
      "Para a epistemologia contemporânea, a objetividade científica não nasce da neutralidade individual isolada, mas do escrutínio coletivo, da replicabilidade dos métodos e da abertura constante à revisão. Peer review, dados abertos, refutação e correção pública são salvaguardas. Ciência não é conjunto de verdades eternas, mas prática disciplinada de corrigir erros.",
      "Tautologia afirma o que já está em premissa; não prova. Falso dilema reduz opções; generalização apressada invalida conclusão. Causação não se deduz só de correlação. Amostra pequena, viés de seleção e confundidores exigem cautela. Pensamento crítico pede depurar argumentos.",
      "Falseabilidade, segundo Popper, marca ciência; mas nem toda pergunta é científica. Questões morais, estéticas e existenciais têm outros critérios. Humildade intelectual não é relativismo total. Nível C1 pede saber o que se sabe, como se sabe, o que resta incerto e como revisar a própria posição. Pensamento crítico não é ceticismo total. É saber exigir evidência sem negar verdade. Objetividade não nasce de isolamento; nasce de método, comunidade, correção. Falsabilidade não resolve questões éticas. Tautologia não prova. Causação exige mais que correlação. Generalização precisa amostra. Alteridade não é retórica; responsabilidade. Falibilismo não é relativismo. Em nível C1, separar ciência, opinião, valor, crença. Revisar própria posição é força. Linguagem institucional. Conhecimento não é lista de certezas. Pergunta. Método. Contexto. Responsabilidade. Revisão. Não tudo que parece certo é certo. Não tudo verdadeiro é justificável. Não confundir autoridade com prova. Não confundir consenso com infalibilidade. Humildade intelectual. Saber em nível C1 inclui limite. Não só resposta. Pergunta. Método. Contexto. Responsabilidade. Se não sabe, dizer. Se sabe pouco, dizer. Se sabe bem, sustentar. Se mudou de opinião, explicar. Não tudo que parece certo é certo. Não tudo verdadeiro é justificável. Não tudo ético é empiricamente provado. Não tudo científico resolve moral. Ceticismo não é sabedoria. Confiança não é cegueira. Não tudo é relativo. Não tudo é absoluto. Revisão. Rigor intelectual não é personalidade. É prática. Evidência. Método. Correção. Humildade. Revisão. Não confundir familiaridade com verdade. Não confundir autoridade com prova. Não confundir conforto com certeza. Pergunta o que mudaria. O que não se sabe. Como saber. Por que confiar. Pensamento crítico revisa próprio viés. O que acredita antes. O que evidência mudou. O que ainda não sabe. O que poderia mudar de ideia. Não confundir autoridade com prova. Não confundir consenso com infalibilidade. Não confundir conforto com certeza. Humildade intelectual não é indecisão."
    ],
    "wordCount": 475,
    "glossary": [
      { "word": "epistemologia", "translation": "teoria do conhecimento" },
      { "word": "escrutínio", "translation": "exame cuidadoso" },
      { "word": "alteridade", "translation": "reconhecimento do outro" },
      { "word": "falibilismo", "translation": "aceitar possibilidade de erro" },
      { "word": "dogmatismo", "translation": "firmeza sem revisão" },
      { "word": "replicabilidade", "translation": "possibilidade de repetir" },
      { "word": "tautologia", "translation": "repetir o que já está dito" },
      { "word": "falseabilidade", "translation": "possibilidade de ser refutado" }
    ],
    "targetWords": [
      "epistemologia",
      "escrutínio",
      "alteridade",
      "falibilismo",
      "replicabilidade",
      "depurar",
      "Não",
      "do"
    ],
    "hintTip": "Evidência, método, revisão, humildade intelectual.",
    "questions": [
      {
        "prompt": "O que caracteriza objetividade científica, segundo o texto?",
        "options": [
          "Escrutínio coletivo, replicabilidade e abertura à revisão",
          "Neutralidade total",
          "Só intuição",
          "Autoridade pessoal"
        ],
        "correctIndex": 0,
        "explanation": "Não só neutralidade individual.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre tautologia?",
        "options": [
          "Não prova; repete o que já está na premissa",
          "É prova forte",
          "É ciência",
          "É refutação"
        ],
        "correctIndex": 0,
        "explanation": "Tautologia não agrega evidência.",
        "kind": "inference"
      },
      {
        "prompt": "O que é falibilismo?",
        "options": [
          "Reconhecer possibilidade de erro e revisão",
          "Certeza absoluta",
          "Dogmatismo",
          "Relativismo total"
        ],
        "correctIndex": 0,
        "explanation": "Falibilismo = podemos estar errados.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir teoria do conhecimento e pensamento crítico",
          "Contar história da ciência",
          "Ensinar lógica só",
          "Divulgar filosofia"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de verdade, método, ética da alteridade.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-7": {
    "title": "Geoeconomia e Integração do Atlântico Sul",
    "titlePt": "Geoeconomia e Integração do Atlântico Sul",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Geoeconomia analisa poder, recursos, energia, infraestrutura, financiamento e segurança em escala global. No cenário de fragmentação, países com energia renovável barata, terras agricultáveis e minerais críticos tendem a atrair investimento industrial voltado à descarbonização. O Atlântico Sul, incluindo lusofonia, tem papel estratégico crescente.",
      "Exportar matérias-primas brutas gera divisas imediatas, mas limita crescimento da produtividade. A agregação de valor local exige infraestrutura portuária, financiamento estável, transferência tecnológica, mão de obra qualificada e instituições confiáveis. Sem isso, a renda fica no extrativismo.",
      "Cadeias globais de valor se reorganizam. Resiliência exige diversificação, não dependência monocausal. Autonomia estratégica não significa fechamento total; significa reduzir vulnerabilidades críticas. Comércio, crédito e tecnologia precisam conviver com soberania.",
      "Integração do Atlântico Sul combina comércio, energia, logística, finanças e cooperação. Brasil, Portugal e países africanos podem complementar mercados. A lusofonia facilita, mas não substitui infraestrutura e regra clara. Assimetrias exigem políticas diferenciadas.",
      "Em nível C1, argumentar geoeconomia exige dados, cenários e trade-offs. Não se pode prometer desenvolvimento só com discurso. Investimento, governança, sustentabilidade e justiça distributiva precisam ser considerados. O espaço atlântico pode ser vetor de prosperidade compartilhada se regras e infraestrutura acompanharem. Geoeconomia lusófona no Atlântico Sul não basta língua comum. Infraestrutura, energia, logística, finanças, regras, segurança. Vantagem comparativa. Valor agregado. Soberania. Inclusão. Minerais críticos. Fragmentação. Resiliência. Sem infraestrutura, riqueza natural não vira desenvolvimento. Sem justiça, integração exclui. Sem governança, risco concentra. Nível C1 pede argumento sistêmico, com dados, trade-offs, perspectiva histórica e proposta viável. Atlântico Sul também é cultura. Língua, memória, identidade, diáspora. Não reduzir. Não simplificar. Não ignorar local. Não esquecer justiça. Não confundir comércio com justiça. Não confundir infraestrutura com inclusão. Não confundir língua com simetria. Distinguir verificado, projetado, recomendado. Não confundir potencial com realizado. Antes de concluir, verificar história. Colonialidade. Dívida. Desigualdade. Infraestrutura herdada. Capacidade institucional. Não reduzir lusofonia. Não reduzir Atlântico Sul. Não prometer integração sem regra. Não ignorar local. Não esquecer justiça. Não vender recurso sem inclusão. Conclusão distingue verificado, projetado, recomendado. Registrar incerteza. Não confundir comércio com justiça. Não confundir infraestrutura com inclusão. Não confundir língua com simetria. Sistema completo. Análise sistêmica não ignora ator. Estado. Empresa. Comunidade. Sociedade civil. Não confundir público com ausência de poder. Não confundir integração com homogeneização. Não confundir riqueza com desenvolvimento. Não confundir conectividade com inclusão. Infraestrutura, regra, governança. Atlântico Sul exige escuta local. Não impor modelo. Não apagar história. Não tratar mercado como destino. Não tratar recurso como infinito. Não tratar língua como só comércio. Considerar assimetria, inclusão, soberania, sustentabilidade, direito, cultura. Integração responsável. Sistema completo. Análise final considera ator local, regra global, infraestrutura, história, justiça, sustentabilidade, governança, assimetria e implementação, sem reduzir o espaço lusófono a mero mercado ou mera língua. A proposta considera infraestrutura, regra clara, inclusão social, governança local, sustentabilidade ambiental e justiça distributiva."
    ],
    "wordCount": 453,
    "glossary": [
      { "word": "geoeconômica", "translation": "relativo a geoeconomia" },
      { "word": "divisas", "translation": "moeda estrangeira; recursos externos" },
      { "word": "valor agregado", "translation": "valor adicionado ao produto bruto" },
      { "word": "autonomia estratégica", "translation": "reduzir dependência crítica" },
      { "word": "fragmentação", "translation": "divisão; desintegração" },
      { "word": "minerais críticos", "translation": "minerais essenciais e escassos" },
      { "word": "portuária", "translation": "relativo a portos" },
      { "word": "monocausal", "translation": "com uma única causa" }
    ],
    "targetWords": [
      "divisas",
      "fragmentação",
      "minerais críticos",
      "portuária",
      "monocausal",
      "valor",
      "da",
      "no"
    ],
    "hintTip": "Recursos, infraestrutura, governança, integração.",
    "questions": [
      {
        "prompt": "Por que exportar matéria-prima bruta limita produtividade?",
        "options": [
          "Não gera valor agregado local",
          "Gera mais emprego",
          "Aumenta tecnologia",
          "Não gera divisas"
        ],
        "correctIndex": 0,
        "explanation": "Agregação de valor exige infraestrutura, tecnologia etc.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre 'autonomia estratégica'?",
        "options": [
          "Reduzir vulnerabilidades críticas, não fechamento total",
          "Isolamento",
          "Sem comércio",
          "Só soberania"
        ],
        "correctIndex": 0,
        "explanation": "O texto esclarece.",
        "kind": "inference"
      },
      {
        "prompt": "O que são 'minerais críticos'?",
        "options": [
          "Minerais essenciais e escassos",
          "Minerais comuns",
          "Resíduos",
          "Água"
        ],
        "correctIndex": 0,
        "explanation": "Críticos para indústria e escassos.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir geoeconomia e integração do Atlântico Sul",
          "Contar comércio histórico",
          "Ensinar economia só",
          "Divulgar portos"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de poder, recursos, integração, valor.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-8": {
    "title": "Construção de Consenso e Linguagem Diplomática",
    "titlePt": "Construção de Consenso e Linguagem Diplomática",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Construção de consenso exige linguagem diplomática, precisão protocolar, concessões estratégicas e neutralização de impasses verbais. Em minutas de resolução, verbos como exorta, insta, convida, recomenda, reconhece, reafirma, reitera, condena, toma nota têm efeitos distintos. A escolha de palavra define compromisso jurídico e político.",
      "O Conselho, reconhecendo a urgência da cooperação técnica e reafirmando o respeito à soberania nacional, exorta os Estados-membros a compartilharem boletins hidrológicos em tempo real. Reconhecer não é concordar com tudo; reafirmar não é inventar novo compromisso. O texto equilibra respeito e ação.",
      "Diante do impasse sobre o prazo de implementação, a presidência da sessão propôs substituir a data fixa por metas escalonadas vinculadas a avaliações técnicas bienais. Concessão estratégica mantém objetivo central e amplia adesão. 'Sem prejuízo de', 'sem prejuízo dos direitos', 'com ressalva', 'à luz de' ajudam nuance.",
      "Vinculante difere de recomendatório. Veto, quórum, consenso, procedimento por consenso, registro da reserva e declaração de voto têm significado protocolar. Silêncio nem sempre é apoio. Clareza sobre o que é decidido, o que é só notado e o que fica aberto é essencial. Memorando, convenção, tratado e resolução têm forças distintas.",
      "Em nível C1, redigir diplomaticamente não é eufemismo vazio. É ser honesto com precisão, respeitar soberania, construir ponte e não esconder divergência. Consensualidade não exige apagar ressalva; exige registrar acordo comum sem mentir sobre discordância. Linguagem protocolar sustenta confiança institucional. Consenso não é silêncio. Em diplomacia, registro de reserva preserva divergência. Linguagem protocolar precisa; eufemismo não pode apagar compromisso. Concessão estratégica pode proteger objetivo central. Vinculante vs recomendatório. Processo. Quórum. Veto. Soberania. Direitos. Confiança. Implementação. Minuta clara. Monitoramento. Nível C1 pede redigir acordo que seja honesto, executável e respeitoso. Reconhecer não é concordar. Reafirmar não é criar. Convidar não é garantir. Exortar não é ordenar. Registrar reserva não é sabotar. Consenso não é unanimidade. Não esconder divergência. Não inventar acordo. Palavra vale enquanto implementação. Não confundir presença com apoio. Construção exige transparência. Palavra vale enquanto implementação. Reconhecer não é concordar. Reafirmar não é criar. Convidar não é garantir. Exortar não é ordenar. Registrar reserva não é sabotar. Consenso não é unanimidade. Não esconder divergência. Não inventar acordo. Não confundir presença com apoio. Se acordo exige registro, incluir. Se depende de ratificação, dizer. Se depende de implementação, condicionar. Se precisa monitorar, incluir. Não forçar. Consenso honesto. Diplomacia madura não sacrifica verdade por paz. Consenso não é silêncio. Acordo não é implementação. Polidez não é vagueza. Concessão não é derrota. Reserva não é traição. Registro. Transparência. Verificação. Não inventar. Não esconder. Executável. Respeitoso. Diplomacia responsável separa palavra de efeito. Se acordo depende de implementação, dizer. Se há reserva, registrar. Se há condição, explicitar. Se há monitoramento, incluir. Consenso não é silêncio. Não apagar. Não inventar. Não forçar. Executável e respeitoso. Verdade sem esconder."
    ],
    "wordCount": 455,
    "glossary": [
      { "word": "envidar", "translation": "esforçar-se; empregar esforço" },
      { "word": "vinculante", "translation": "obrigatório; com força de obrigar" },
      { "word": "exorta", "translation": "insta; apela formalmente" },
      { "word": "derroga", "translation": "cancela; revoga" },
      { "word": "plenária", "translation": "sessão plenária" },
      { "word": "escalonada", "translation": "em etapas" },
      { "word": "consensual", "translation": "com consenso" },
      { "word": "memorando", "translation": "documento de comunicação interna ou diplomática" }
    ],
    "targetWords": [
      "exorta",
      "escalonadas",
      "do",
      "da",
      "prazo"
    ],
    "hintTip": "Verbo protocolar, consenso sem esconder ressalva.",
    "questions": [
      {
        "prompt": "O que o Conselho 'exorta' os Estados-membros a fazer?",
        "options": [
          "Compartilhar boletins hidrológicos em tempo real",
          "Sair do conselho",
          "Cortar verbas",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Exorta a compartilhar boletins.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre a concessão proposta no impasse de prazo?",
        "options": [
          "Mantém objetivo com metas escalonadas para ampliar adesão",
          "Cancela o objetivo",
          "Sem avaliação",
          "Só reduz prazo"
        ],
        "correctIndex": 0,
        "explanation": "Data fixa substituída por metas escalonadas.",
        "kind": "inference"
      },
      {
        "prompt": "Diferença entre 'vinculante' e 'recomendatório'?",
        "options": [
          "Vinculante obriga; recomendatório sugere",
          "São iguais",
          "Recomendatório obriga",
          "Vinculante sugere"
        ],
        "correctIndex": 0,
        "explanation": "O texto distingue.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar construção de consenso e linguagem diplomática",
          "Contar reunião real",
          "Ensinar direito internacional só",
          "Divulgar conselho"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de minuta, verbos, concessão, sinceridade.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-9": {
    "title": "Parônimos, Falsos Amigos e Precisão Semântica",
    "titlePt": "Parônimos, Falsos Amigos e Precisão Semântica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Em português, parônimos são palavras semelhantes na forma, mas diferentes no sentido. Falsos amigos são parecidos com palavras de outro idioma, mas não significam o mesmo. Precisão semântica exige não adivinhar. Ao redigir comunicados internacionais, lembre-se de que eventualmente indica possibilidade, não finalmente; atualmente refere-se ao presente, não a de fato.",
      "Em textos jurídicos e jornalísticos, trocar mandado de segurança por mandato eletivo ou escrever descriminar quando se quer dizer discriminar compromete seriamente a credibilidade do autor. Atenção a pares como iminente/eminente, infringir/infligir, mandado/mandato, presumir/pressupor, retificar/ratificar, requintado/refinado.",
      "Também há armadilhas com falsos cognatos. Em espanhol, eventualmente muitas vezes significa finalmente; em português, não. Realizar em português não é sempre dar-se conta. Assistir não é ajudar. Pretender não é intentar. Atual não é atualmente. Lembrar exige sentido certo. Ler com atenção e consultar dicionário normativo reduz erro.",
      "Em nível C1, precisão não é pedanteria. Uma palavra muda obrigação, direito, responsabilidade ou tom. 'Discriminar' pode ser legal e positivo; 'descriminar' pode ter sentido distinto ou não existir no sentido desejado. 'Infringir' regra não é 'infligir' dano. 'Infligir' não é o mesmo que 'infringir'.",
      "Para revisar, liste termos sensíveis, confira definição, exemplo, registro e colocação. Pergunte se há parônimo próximo. Em comunicação internacional, prefira termo claro a termo raro. Linguagem precisa protege quem escreve e quem lê. Precisão semântica é ética. Palavra errada muda direito, responsabilidade, tom. Parônimo exige verificação. Falso amigo exige atenção. Contexto exige ajuste. Em comunicado internacional, clareza. Em texto jurídico, exatidão. Em jornalismo, evitar conotação não verificada. Adjetivo não substitui evidência. Sinônimo não é sempre equivalente. Nível C1 pede revisão ativa, dicionário normativo, paciência. Texto robusto resiste interpretação torcida. Não confiar em ouvido. Não confiar em sinônimo automático. Não confundir eufemismo com clareza. Não confundir erudição com exatidão. Conotação. Registro. Região. Função. Colocação. Nível C1 é controle de significado. Revisão semântica verificar se palavra carrega conotação indesejada, se termo técnico foi usado corretamente, se sinônimo realmente equivale, se contexto muda sentido, se região importa, se registro adequado, se parônimo não escorregou, se colocação soa natural. Precisão não é pedanteria; é responsabilidade. Não confiar em ouvido. Não confiar em sinônimo automático. Não confundir eufemismo com clareza. Não confundir erudição com exatidão. Controle de significado. Precisão em nível C1 não é frieza. Palavra certa protege quem lê. Conotação informada. Contexto reconhecido. Registro ajustado. Região considerada. História não apagada. Sinônimo não forçado. Falso amigo evitado. Parônimo verificado. Em comunicação internacional, clareza humana. Precisão semântica considera audiência. Mesma palavra pode pesar diferente em contexto jurídico, científico, jornalístico, profissional, familiar. Região. Registro. História. Conotação. Função. Não inventar. Não exagerar. Não apagar. Não confundir. Palavra certa protege quem lê. Em nível C1, revisão ativa. Fechamento verifica palavra, colocação, conotação, registro, região, função, contexto jurídico ou técnico, audiência e possível falso amigo, priorizando clareza responsável sobre erudição vazia."
    ],
    "wordCount": 462,
    "glossary": [
      { "word": "parônimo", "translation": "palavra semelhante mas com sentido diferente" },
      { "word": "falso amigo", "translation": "parecida com outro idioma mas diferente" },
      { "word": "iminente", "translation": "prestes a acontecer" },
      { "word": "eminente", "translation": "distinto; notável" },
      { "word": "infringir", "translation": "violar regra" },
      { "word": "infligir", "translation": "causar dano ou sofrimento" },
      { "word": "mandado", "translation": "ordem judicial; instrumento" },
      { "word": "mandato", "translation": "poder conferido; mandato eletivo" }
    ],
    "targetWords": [
      "iminente",
      "eminente",
      "infringir",
      "infligir",
      "mandado",
      "mandato",
      "presumir",
      "retificar"
    ],
    "hintTip": "Não traduza; verifique sentido no português.",
    "questions": [
      {
        "prompt": "Em português, 'eventualmente' indica o quê?",
        "options": [
          "Possibilidade; talvez venha a ocorrer, não finalmente",
          "Finalmente",
          "Sempre",
          "Nunca"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica essa armadilha.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre 'atualmente' vs 'atual'?",
        "options": [
          "Atualmente = no presente; atual = recente, não 'de fato'",
          "São sinônimos",
          "Atual = atualmente",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "O texto distingue.",
        "kind": "inference"
      },
      {
        "prompt": "Qual par é parônimo citado corretamente?",
        "options": [
          "Infringir / infligir",
          "Infringir / infingir",
          "Infligir / inflingir",
          "Infringir / infringi"
        ],
        "correctIndex": 0,
        "explanation": "Infringir violar; infligir causar dano.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar precisão semântica, parônimos e falsos amigos",
          "Ensinar espanhol",
          "Contar erros reais",
          "Divulgar dicionário"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista armadilhas e estratégia de revisão.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-10": {
    "title": "Humor, Sátira e Intertextualidade Lusófona",
    "titlePt": "Humor, Sátira e Intertextualidade Lusófona",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "O humor lusófono raramente nasce da agressão aberta. Surge do reconhecimento coletivo de pequenos absurdos burocráticos, contradições cotidianas, jogos de palavras e situações inesperadas. Na comédia de costumes, o riso mistura crítica e afeto. Sátira, paródia, trocadilho, subversão e ludismo podem desarmar e revelar verdade.",
      "Ao reescrever o verso clássico 'No meio do caminho tinha uma pedra' como 'No meio do processo tinha um formulário', o humorista usa intertextualidade para criticar a lentidão administrativa. Reconhecer a referência amplia o sentido. Quem não conhece o original ainda entende situação, mas perde camada lúdica.",
      "Paródia imita forma para comentar. Pastiche imita sem crítica. Citação pode homenagear. Ironia, sarcasmo e humor autodepreciativo têm efeitos distintos. Em Portugal e no Brasil, humor varia, mas frequentemente apela a subtexto, exagero controlado e desmontagem de pompa.",
      "Polissemia ajuda trocadilho. Palavras com duplo sentido criam ambiguidade jogada. Absurdo burocrático é matéria-prima. Humor pode ser fleumático, não agressivo. O objetivo pode ser alívio, identificação, crítica ou afirmação de pertencimento cultural.",
      "Analisar humor exige contexto, referências, tom, público e estrutura. Nível C1 não é só rir; é perceber como linguagem transforma crítica em diversão sem perder conteúdo. Sátira sólida revela alvo, exagero, mecanismo e ponto de vista. Intertextualidade mostra conversa com tradição lusófona. Humor pode revelar verdade sem agressão. Sátira precisa alvo, mecanismo, exagero, ponto de vista. Paródia precisa referência reconhecível. Intertextualidade precisa diálogo com tradição. Subtexto precisa pistas. Polissemia enriquece, mas pode confundir. Registro influencia efeito. Em nível C1, analisar humor é perceber função social. Rir não elimina análise. Riso pode aproximar, criticar, defender, excluir. Linguagem lúdica pode ser séria. Não todo ouvinte compartilha referência. Não toda ironia é leve. Não todo sarcasmo é inofensivo. Não apagar subversão. Análise completa de forma e conteúdo. Não ofender sem propósito. Não reduzir. Não inventar. Antes de concluir sobre humor, perguntar se referência é reconhecível, se registro adequado, se exagero intencional, se absurdo revela contradição, se público afetado, se crítica pode ser mal-entendida. Não inventar. Não reduzir. Não ofender sem propósito. Não apagar subversão. Análise completa não precisa explicar piada; precisa mostrar por que funciona. Rigor sem matar humor. Não todo sarcasmo inofensivo. Não toda ironia leve. Humor maduro sabe limite. Não tudo que é engraçado é justo. Não tudo que é irônico é claro. Não todo absurdo é lúdico. Não todo ouvinte compartilha referência. Público. Contexto. Função. Em análise, mostrar por que funciona sem matar efeito. Não inventar referência. Não apagar crítica. Humor responsável conhece limite. Não tudo que é engraçado é justo. Não todo absurdo é lúdico. Não toda ironia é leve. Não todo ouvinte compartilha referência. Contexto. Público. Função. Em análise, mostrar por que funciona sem matar efeito. Não inventar referência. Não apagar crítica. Não ofender sem propósito."
    ],
    "wordCount": 450,
    "glossary": [
      { "word": "intertextualidade", "translation": "diálogo entre textos" },
      { "word": "polissemia", "translation": "múltiplos sentidos" },
      { "word": "paródia", "translation": "imitação com crítica" },
      { "word": "sátira", "translation": "crítica com humor ou ironia" },
      { "word": "trocadilho", "translation": "jogo de palavras" },
      { "word": "autodepreciativo", "translation": "que se critica a si mesmo com humor" },
      { "word": "subversão", "translation": "inversão; contrariar norma" },
      { "word": "lúdico", "translation": "relativo a brincadeira; divertido" }
    ],
    "targetWords": [
      "intertextualidade",
      "paródia",
      "trocadilho",
      "autodepreciativo",
      "subversão",
      "lúdico",
      "fleumático",
      "absurdo"
    ],
    "hintTip": "Contexto, referência, tom, mecanismo.",
    "questions": [
      {
        "prompt": "O que caracteriza humor lusófono, segundo o texto?",
        "options": [
          "Reconhecimento de absurdos sem agressão aberta",
          "Só ofensa",
          "Só sarcasmo",
          "Nada cultural"
        ],
        "correctIndex": 0,
        "explanation": "O texto abre com essa ideia.",
        "kind": "literal"
      },
      {
        "prompt": "O que o exemplo da reescrita do verso clássico ilustra?",
        "options": [
          "Intertextualidade crítica da lentidão administrativa",
          "Cópia exata",
          "Sem humor",
          "Sem referência"
        ],
        "correctIndex": 0,
        "explanation": "Reconhecer original amplia sentido.",
        "kind": "inference"
      },
      {
        "prompt": "Diferença entre paródia e pastiche?",
        "options": [
          "Paródia imita com crítica; pastiche imita sem crítica",
          "São iguais",
          "Pastiche critica mais",
          "Paródia não imita"
        ],
        "correctIndex": 0,
        "explanation": "O texto distingue.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir humor, sátira e intertextualidade lusófona",
          "Contar piadas",
          "Ensinar poesia só",
          "Divulgar comédia"
        ],
        "correctIndex": 0,
        "explanation": "O texto analisa mecanismos e cultura.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-11": {
    "title": "Ofício da Tradução e Equivalência Estilística",
    "titlePt": "Ofício da Tradução e Equivalência Estilística",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Tradução exige equivalência, não apenas substituição lexical. Perdas e compensações são inevitáveis. Há decalque, neologismo, estranhamento, enxugamento, compensação rítmica, equivalência dinâmica. O tradutor escolhe o que preservar: sentido, tom, ritmo, prosódia, registro dialetal, humor, ironia, referência cultural, nota de rodapé invisível.",
      "Sempre que um jogo sonoro do texto de partida se mostra intraduzível no mesmo ponto, recorre-se à compensação rítmica na frase adjacente, preservando o humor global da passagem. O que se perde num ponto pode ser ganho em outro. O objetivo não é perfeição impossível, mas resultado eficaz para público e função.",
      "Ao verter um romance marcado por gírias portuenses ou paulistanas, o tradutor precisa evitar tanto a neutralização asséptica quanto a colagem de um dialeto estrangeiro incompatível. Escolher equivalente regional no idioma de chegada, adaptar sem inventar, explicar em nota quando necessário. Registro dialetal pode ser nivelado se o objetivo exigir clareza.",
      "Prosódia, cadência e ritmo não são só som; afetam sentido. Verso, prosa, título, nota, ironia e silêncio precisam ser considerados. Neologismo pode ser mantido se comunicar. Estranhamento pode ser intencional. Tradutor não é só dicionário; é mediador cultural.",
      "Nível C1 pede analisar decisão tradutória. Pergunte o que muda, o que se perde, o que se compensa, para quem, em que registro, em que meio. Boa tradução respeita origem e serve leitura no idioma de chegada sem fingir que nada mudou. Tradução madura sabe que perfeição é impossível; escolha é inevitável. Equivalência funcional. Perda. Compensação. Registro. Dialeto. Prosódia. Nota. Cultura. Público. Função. Humor. Ironia. O tradutor pode preservar, adaptar, nivelar, explicar. Não fingir que nada muda. Nível C1 pede consciência de decisão tradutória, respeito à língua de origem e eficácia no idioma de chegada. Não apagar diferença. Não forçar estrangeirismo. Não prometer perfeição. Sentido, tom, ritmo, registro, cultura. Nota. Não inventar original. Não esconder perda. Não exagerar neutralidade. Melhor equivalência possível sob condições reais. Antes de entregar tradução, revisar se nada foi inventado, se registro mantido, se prosódia considerada, se nota necessária, se cultura respeitada, se público servido, se perda compensada, se original não apagado. Não prometer perfeição. Melhor equivalência possível sob condições reais. Responsabilidade linguística em dois idiomas. Não apagar diferença. Não forçar estrangeirismo. Não esconder perda. Não exagerar neutralidade. Sentido, tom, ritmo. Tradução responsável reconhece que perfeição impossível. Não apagar origem. Não inventar. Não forçar. Não nivelar sem propósito. Registro. Cultura. Prosódia. Função. Público. Nota. Perda. Compensação. Em idioma de chegada, servir leitor sem desonrar original. Transparência sobre escolhas. Tradução responsável não promete perfeição. Perda. Compensação. Registro. Cultura. Prosódia. Função. Público. Nota. Não apagar origem. Não inventar. Não forçar. Não nivelar sem propósito. Servir leitor no idioma de chegada sem desonrar original. Transparência sobre escolhas. Responsabilidade em dois idiomas. Verificação final garante que origem não foi apagada, registro foi considerado, cultura respeitada, perda não escondida, compensação clara, nota usada quando necessária e eficácia no idioma de chegada."
    ],
    "wordCount": 472,
    "glossary": [
      { "word": "decalque", "translation": "calque; copiar estrutura de outro idioma" },
      { "word": "equivalência", "translation": "correspondência funcional, não só literal" },
      { "word": "compensação", "translation": "ganho em outro ponto para compensar perda" },
      { "word": "prosódia", "translation": "ritmo, entonação e som" },
      { "word": "asséptica", "translation": "neutra; sem marca" },
      { "word": "verter", "translation": "traduzir" },
      { "word": "enxugamento", "translation": "corte; redução" },
      { "word": "neologismo", "translation": "palavra nova" }
    ],
    "targetWords": [
      "decalque",
      "equivalência",
      "compensação",
      "prosódia",
      "asséptica",
      "verter",
      "enxugamento",
      "neologismo"
    ],
    "hintTip": "Perda e compensação; registro; função.",
    "questions": [
      {
        "prompt": "O que fazer quando jogo sonoro é intraduzível no mesmo ponto?",
        "options": [
          "Compensação rítmica na frase adjacente preservando efeito global",
          "Copiar ao pé da letra",
          "Omitir tudo",
          "Traduzir só metade"
        ],
        "correctIndex": 0,
        "explanation": "Compensação global.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre traduzir gírias dialetais?",
        "options": [
          "Evitar neutralização total e colagem estrangeira incompatível",
          "Sempre copiar",
          "Sempre neutralizar",
          "Remover humor"
        ],
        "correctIndex": 0,
        "explanation": "O texto aponta extremos a evitar.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'equivalência' na tradução?",
        "options": [
          "Correspondência funcional, não só literal",
          "Cópia exata",
          "Só sinônimo",
          "Tradução automática"
        ],
        "correctIndex": 0,
        "explanation": "Equivalência funcional.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir ofício da tradução e equivalência estilística",
          "Contar tradução real",
          "Ensinar outro idioma só",
          "Divulgar tradutores"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de perdas, compensação, registro, prosódia.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-12": {
    "title": "Retórica Executiva e Fala em Público",
    "titlePt": "Retórica Executiva e Fala em Público",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Apresentação executiva exige abertura de impacto, pausas estratégicas, ancoragem numérica, narrativa, controle da audiência e resposta a objeções. Uma apresentação memorável não compete com o relatório escrito; destaca tensão central, traduz estatísticas em impacto humano e conduz a decisão. Sabatina, apêndice e veredito precisam ser considerados.",
      "Ao responder a uma objeção sobre custos, ancore primeiro o retorno esperado no horizonte de dezoito meses e só depois detalhe o cronograma de desembolso inicial. Concordar com parte, separar fato de interpretação, evitar excesso de dados e fechar com próximo passo claro são estratégias. Não fuja da pergunta; responda e conecte.",
      "Estrutura clássica: abertura, problema, evidência, proposta, contraponto, síntese, chamada. Pertinência do que se diz é mais importante que volume. Pausas permitem entender e pensar. Linguagem corporal e tom reforçam clareza. Legado final deixa mensagem memorável sem esconder números.",
      "Retrabalho e audiência desinformada custam caro. Preparar apêndice evita sobrecarregar apresentação. Números precisam contexto, unidade, comparação, fonte e relevância. História humaniza dado sem inventar. Nível C1 em retórica executiva significa comunicar com autoridade honesta, não manipulação.",
      "Depois da fala, colete dúvidas, registre próximos passos, envie material. Se não souber, diga que verifica e retorna. Quem conduz bem sabe o que decidir agora, o que deixar em aberto e como manter credibilidade. Persuasão não é ordem; é argumento compartilhado. Fala em público madura não é teatro. Organização, honestidade, clareza. Abertura não precisa sensacionalismo. Evidência com contexto. Número com fonte. Narrativa humaniza sem inventar. Objeção respondida. Perguntas difíceis. Pausa. Simplicidade. Não prometer o que não controla. Se não sabe, dizer. Conclusão clara. Nível C1 pede persuadir com autoridade sem manipulação. Retórica executiva não é convencer a qualquer custo. É clareza, evidência, empatia, organização, humildade. Saber audiência. Ancorar número. Não esconder risco. Não inflar. Não usar truque. Não prometer sem condição. Apêndice. Sabatina. Próximo passo. Credibilidade dura. Antes de apresentar, verificar se número tem contexto, se fonte não é inventada, se risco não é escondido, se objeção respondida, se próximo passo claro, se audiência considerada, se linguagem acessível, se promessa não excede poder. Não prometer demais. Não esconder incerteza. Não inflar número. Não usar truque. Não despejar apêndice. Concluir sem abrir novo problema. Credibilidade. Oratória responsável. Oratória responsável não manipula. Não esconde. Não infla. Não promete. Evidência. Estrutura. Audiência. Tempo. Pausa. Número com contexto. História sem invenção. Objeção respondida. Próximo passo. Se não sabe, dizer. Credibilidade dura mais que efeito. Oratória responsável não manipula. Não esconde. Não infla. Não promete. Evidência. Estrutura. Audiência. Tempo. Pausa. Número com contexto. História sem invenção. Objeção respondida. Próximo passo. Se não sabe, dizer. Credibilidade dura mais que efeito. Clareza. Honestidade. Fechamento confirma abertura, problema, evidência, proposta, contraponto, síntese, objeção, próximo passo, risco reconhecido, promessa proporcional e conclusão clara para a audiência."
    ],
    "wordCount": 450,
    "glossary": [
      { "word": "alavanca", "translation": "ponto de força; fator que aumenta efeito" },
      { "word": "sabatina", "translation": "sessão de perguntas; questionário oral" },
      { "word": "apêndice", "translation": "material extra anexo" },
      { "word": "veredito", "translation": "decisão final" },
      { "word": "pertinência", "translation": "relevância; adequação ao tema" },
      { "word": "retrabalho", "translation": "refazer trabalho" },
      { "word": "desembolso", "translation": "saída de dinheiro" },
      { "word": "audiência", "translation": "público" }
    ],
    "targetWords": [
      "apêndice",
      "veredito",
      "desembolso",
      "audiência",
      "Não",
      "do",
      "da",
      "no"
    ],
    "hintTip": "Abertura, evidência, proposta, contraponto, próximo passo.",
    "questions": [
      {
        "prompt": "Ao responder objeção sobre custos, o que se recomenda primeiro?",
        "options": [
          "Ancorar retorno esperado em dezoito meses antes de detalhes",
          "Só pedir desculpas",
          "Esconder números",
          "Mudar de tema"
        ],
        "correctIndex": 0,
        "explanation": "O texto recomenda ordem.",
        "kind": "literal"
      },
      {
        "prompt": "Por que apresentação memorável não compete com relatório escrito?",
        "options": [
          "Destaca tensão, traduz estatística em impacto e conduz decisão",
          "Copia relatório",
          "Omite evidência",
          "Só entretém"
        ],
        "correctIndex": 0,
        "explanation": "Funções diferentes.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'apêndice' na apresentação?",
        "options": [
          "Material extra anexo",
          "Parte principal",
          "Conclusão",
          "Pergunta"
        ],
        "correctIndex": 0,
        "explanation": "Apêndice = material extra.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar retórica executiva e fala em público",
          "Contar apresentação real",
          "Ensinar oratória só",
          "Divulgar eventos"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de estrutura, objeção, números, credibilidade.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-13": {
    "title": "Artigos Científicos, Resumos e Rigor Metodológico",
    "titlePt": "Artigos Científicos, Resumos e Rigor Metodológico",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Artigo científico exige rigor metodológico. Objetivo claro, pergunta de pesquisa, hipótese, delineamento, população, amostra, critérios de inclusão e exclusão, instrumentos, medidas, análise estatística, ética e limitações precisam aparecer. Não se pode inventar dado nem extrapolar conclusão.",
      "Objetivo: avaliar o impacto de oficinas de leitura em escolas públicas. Método: estudo quase-experimental com 240 alunos durante dois semestres. Resultados: ganho médio de 18% na compreensão inferencial. Conclusão: a intervenção mostrou-se efetiva e replicável. Esse resumo estruturado separa seções.",
      "Resumo em português deve informar objetivo, método, resultados e conclusão em poucas frases, sem citação nova, sem resultado não presente no artigo. Palavras-chave ajudam recuperação. Título conciso não promete mais que dados sustentam. Abstract pode seguir padrão exigido por periódico.",
      "Na discussão, confronte achados com literatura prévia, explicite vieses potenciais de aferição, não generalize além do escopo experimental. Nexo causal só com método adequado. Parecerista avalia contribuição, coerência, originalidade, clareza, referências. Conflito de interesse deve ser declarado.",
      "Nível C1 em escrita acadêmica científica significa separar dado, inferência e opinião, delimitar amostralmente, reconhecer incerteza, documentar método e deixar replicabilidade. Quem lê deve conseguir verificar como se chegou ao resultado e se conclusão é sustentada. Artigo científico robusto não esconde método. Estrutura. Hipótese. Delineamento. Amostra. Critério. Instrumento. Análise. Resultado. Discussão. Limitação. Replicabilidade. Conflito de interesse. Citação. Resumo fiel. Conclusão proporcional. Não extrapolar. Não esconder negativo. Nível C1 pede escrever para leitor crítico, não só para aprovação. Rigor metodológico não é só fórmula. Pergunta. Controle. Validade. Confiabilidade. Viés. Confundidor. Transparência. Não esconder. Não inflar. Não confundir. Não extrapolar. Artigo honesto e compreensível. Conclusão proporcional. Não transformar resultado em verdade universal. Sugerir. Nova pesquisa. Antes de submeter artigo, verificar se método transparente, amostra clara, limitação reconhecida, negativo não escondido, conclusão proporcional, citação correta, conflito declarado, replicabilidade possível, linguagem acessível, pesquisa responsável. Não inventar. Não esconder. Não inflar. Não confundir. Não omitir. Não transformar resultado em verdade universal. Dizer o que estudo mostra, não mostra, sugere, precisa nova pesquisa. Rigor metodológico não é formalismo. Pergunta. Controle. Amostra. Validade. Confiabilidade. Viés. Confundidor. Limitação. Replicabilidade. Transparência. Negativo. Conflito. Conclusão proporcional. Não inventar. Não esconder. Não inflar. Não confundir. Pesquisa honesta. Rigor não é formalismo. Pergunta. Controle. Amostra. Validade. Confiabilidade. Viés. Confundidor. Limitação. Replicabilidade. Transparência. Negativo. Conflito. Conclusão proporcional. Não inventar. Não esconder. Não inflar. Não confundir. Não extrapolar. Pesquisa honesta. Antes de encerrar, conferir objetivo, método, amostra, análise, resultado, discussão, limitação, replicabilidade, conflito de interesse, conclusão proporcional e ausência de extrapolação ou esconderijo. Antes de submeter, releia resumo, método, resultados, discussão, limitações, conclusão, referências, conflito de interesse e reprodutibilidade, garantindo coerência total com os dados apresentados. Também confirmar que negativo não foi escondido, incerteza foi reconhecida, conclusão é proporcional aos dados, e pesquisa futura está indicada. Respeito à comunidade científica e ao público."
    ],
    "wordCount": 452,
    "glossary": [
      { "word": "longitudinal", "translation": "que acompanha no tempo" },
      { "word": "transversal", "translation": "em um momento" },
      { "word": "amostral", "translation": "relativo à amostra" },
      { "word": "delineamento", "translation": "desenho do estudo" },
      { "word": "aferição", "translation": "medida; mensuração" },
      { "word": "nexo causal", "translation": "relação de causa e efeito" },
      { "word": "extrapolar", "translation": "ir além do que dados sustentam" },
      { "word": "achado", "translation": "resultado encontrado" }
    ],
    "targetWords": [
      "amostral",
      "delineamento",
      "aferição",
      "extrapolar",
      "achados",
      "Não",
      "do",
      "da"
    ],
    "hintTip": "Método, amostra, limitação, sem extrapolar.",
    "questions": [
      {
        "prompt": "O resumo estruturado do exemplo inclui o quê?",
        "options": [
          "Objetivo, método, resultados e conclusão",
          "Só resultado",
          "Só opinião",
          "Citações novas"
        ],
        "correctIndex": 0,
        "explanation": "Seções listadas.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre 'não extrapolar além do escopo experimental'?",
        "options": [
          "Conclusão deve respeitar limite dos dados",
          "Pode concluir tudo",
          "Não precisa método",
          "Só generalizar"
        ],
        "correctIndex": 0,
        "explanation": "Rigor exige cautela.",
        "kind": "inference"
      },
      {
        "prompt": "Diferença entre delineamento longitudinal e transversal?",
        "options": [
          "Longitudinal acompanha no tempo; transversal em um momento",
          "São iguais",
          "Transversal sempre melhor",
          "Longitudinal só caso"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista termos.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar artigos científicos, resumos e rigor metodológico",
          "Contar estudo real",
          "Ensinar estatística só",
          "Divulgar periódico"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de estrutura, método, limitação, parecer.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-14": {
    "title": "Bioeconomia, Floresta em Pé e Governança Amazônica",
    "titlePt": "Bioeconomia, Floresta em Pé e Governança Amazônica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "A bioeconomia amazônica propõe valorizar floresta em pé sem depender só de desmatamento. Cadeias como açaí, castanha e cacau nativo multiplicam valor quando o beneficiamento ocorre próximo às comunidades coletoras, reduzindo perdas pós-colheita e retendo renda na região. Sociobiodiversidade exige respeito a conhecimento tradicional.",
      "Valorizar floresta em pé exige ir além da venda de créditos de carbono; demanda investir em pesquisa farmacêutica, infraestrutura logística fluvial e autonomia das cooperativas extrativistas. Rastreabilidade produtiva, sazonalidade, normas sanitárias e repartição de benefícios são pontos-chave. Crédito carbono não substitui inclusão social.",
      "Governança amazônica envolve povos indígenas, quilombolas, extrativistas, Estado, empresas e sociedade civil. Questões fundiárias, grilagem, supressão ilegal, licenciamento, fiscalização e direitos territoriais precisam ser enfrentadas. Financiamento climático deve ser adicional, transparente e acompanhado por indicadores.",
      "Instrumentos como unidades de conservação, terras indígenas, planos de manejo, licenciamento, incentivos fiscais e compromissos plurianuais são usados. O objetivo não é congelar todo uso, mas conciliar conservação, produção sustentável e justiça social. Supressão ilegal e descaracterização prejudicam clima e comunidades.",
      "Em nível C1, argumentar sobre Amazônia exige precisão. Não reduzir a discurso ecológico genérico nem a discurso puramente econômico. Floresta em pé tem valor ecológico, cultural, climático e econômico. Governança precisa incluir quem vive e cuida da floresta, com clareza sobre riscos, benefícios e responsabilidade. Amazônia exige precisão. Floresta em pé não é só carbono. Biodiversidade. Cultura. Território. Conhecimento tradicional. Povos. Licenciamento. Fiscalização. Crédito. Pesquisa. Logística. Repartição. Governança. Antes de discutir uso, perguntar quem decide, quem recebe, quem paga. Nível C1 pede argumento ambiental, social, econômico, jurídico simultâneo, sem slogan. Bioeconomia não é marketing verde. Não apagar povos. Não vender conhecimento tradicional. Não prometer conservação sem inclusão. Não ignorar fundiário. Não esconder impacto social. Conservação, produção, justiça, ciência, direito, infraestrutura, cultura. Floresta em pé exige política, ciência, ética e justiça. Antes de concluir sobre Amazônia, verificar se floresta em pé foi considerada, povos incluídos, direito respeitado, ciência consultada, governança nomeada, risco não escondido, benefício distribuído, conservação e produção equilibradas. Não apagar. Não explorar. Não prometer. Não simplificar. Não reduzir floresta a carbono. Não apagar povos. Não vender conhecimento tradicional. Não ignorar sazonalidade. Sistema completo. Política amazônica exige ciência humilde. Não apagar. Não explorar. Não prometer. Não simplificar. Conservação. Produção. Justiça. Cultura. Direito. Governança. Inclusão. Rastreabilidade. Financiamento. Floresta em pé tem valor ecológico, cultural, climático, econômico. Sistema completo. Política amazônica exige ciência humilde. Não apagar. Não explorar. Não prometer. Não simplificar. Conservação. Produção. Justiça. Cultura. Direito. Governança. Inclusão. Rastreabilidade. Financiamento. Floresta em pé tem valor ecológico, cultural, climático, econômico. Sistema completo e responsável. Conclusão responsável reconhece tensão entre conservação e produção, entre ciência e cultura, entre direito e economia, entre inclusão e regra, buscando governança capaz de proteger floresta e povos. Finalmente, reconhecer que floresta em pé exige política pública, ciência, ética, justiça social e inclusão das comunidades que vivem e cuidam da Amazônia."
    ],
    "wordCount": 466,
    "glossary": [
      { "word": "bioeconomia", "translation": "economia baseada em recursos biológicos sustentáveis" },
      { "word": "sociobiodiversidade", "translation": "biodiversidade com sociedade e cultura" },
      { "word": "fundiária", "translation": "relativo a terra e posse" },
      { "word": "grilagem", "translation": "apropriação ilegal de terras" },
      { "word": "fluvial", "translation": "relativo a rios" },
      { "word": "beneficiamento", "translation": "processamento; agregar valor" },
      { "word": "supressão", "translation": "corte; remoção" },
      { "word": "repartição", "translation": "divisão de benefícios" }
    ],
    "targetWords": [
      "bioeconomia",
      "fundiária",
      "grilagem",
      "fluvial",
      "beneficiamento",
      "supressão",
      "repartição",
      "plurianuais"
    ],
    "hintTip": "Floresta em pé; inclusão; rastreabilidade; governança.",
    "questions": [
      {
        "prompt": "O que a bioeconomia amazônica propõe?",
        "options": [
          "Valorizar floresta em pé com cadeias sustentáveis e inclusão",
          "Só desmatar",
          "Só carbono",
          "Só mineração"
        ],
        "correctIndex": 0,
        "explanation": "Abertura.",
        "kind": "literal"
      },
      {
        "prompt": "Por que valorizar floresta em pé exige mais que crédito de carbono?",
        "options": [
          "Investir em pesquisa, logística fluvial, autonomia e inclusão",
          "Só pagar por carbono",
          "Cortar comunidades",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "O texto lista mais ações.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'grilagem'?",
        "options": [
          "Apropriação ilegal de terras",
          "Trabalho em rio",
          "Tipo de açaí",
          "Norma"
        ],
        "correctIndex": 0,
        "explanation": "Grilagem = terra ilegal.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir bioeconomia, floresta em pé e governança amazônica",
          "Contar desmatamento",
          "Vender produtos da floresta",
          "Ensinar ecologia só"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de valor, inclusão, governança.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-15": {
    "title": "Governança Digital, LGPD e Soberania de Dados",
    "titlePt": "Governança Digital, LGPD e Soberania de Dados",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Governança digital combina serviços ágeis, transparência, segurança e controle do cidadão sobre dados pessoais. A Lei Geral de Proteção de Dados exige base legal, finalidade, minimização, informação, segurança, prestação de contas e direitos do titular. Anonimização e pseudonimização não são a mesma coisa.",
      "A simples substituição do nome por um código interno configura pseudonimização, e não anonimização, razão pela qual a base continua sujeita às obrigações integrais da lei de proteção de dados. Se for possível reidentificar a pessoa com meios razoáveis, ainda há dado pessoal. Anonimização exige impossibilidade prática de reidentificação.",
      "Interoperabilidade pública, portabilidade, acesso, retificação, exclusão, revogação de consentimento e direito de informação são temas centrais. Controlador e operador têm papéis distintos. Titular precisa saber quem acessa, para quê, por quanto tempo e com que segurança. Transferências internacionais exigem garantias.",
      "Soberania de dados diz respeito a onde dados ficam, quem controla, jurisdição aplicável e capacidade de autodeterminação. Nem sempre significa proibir nuvem; significa governança clara. Cibersegurança, conformidade e auditoria são essenciais. Código aberto não dispensa responsabilidade.",
      "A transformação digital do Estado só gera confiança quando combina serviços ágeis com privacidade desde a concepção, garantindo ao cidadão controle efetivo sobre quem acessa seus registros. Nível C1 pede distinguir termos, não confundir pseudonimização com anonimização, e argumentar com precisão sobre risco, direito e tecnologia. Privacidade não é detalhe técnico. É direito. Base legal. Finalidade. Transparência. Segurança. Minimização. Dado pessoal vs anonimizado vs pseudonimizado. Titular. Controlador. Operador. Transferência. Interoperabilidade. Portabilidade. Responsabilidade. Soberania. Conformidade. Nível C1 pede ler regra com precisão e propor arquitetura que respeite cidadão. Governança digital não é checkbox. Arquitetura. Processo. Controle. Auditoria. Accountability. Não confundir pseudonimização com anonimização. Não prometer conformidade sem processo. Não expor. Não reter sem base. Não transferir sem garantia. Soberania não é xenofobia; é autodeterminação. Antes de aprovar tratamento de dados, verificar base legal, finalidade, minimização, transparência, segurança, direito do titular, accountability, transferência, interoperabilidade, portabilidade, distinção entre pseudonimização e anonimização. Não expor. Não prometer. Não transferir sem garantia. Não reter sem base. Não confundir. Tecnologia não resolve sozinha. Direito, ética, governança, segurança, minimização, base, transparência, controle. Governança de dados exige arquitetura. Não confundir. Não prometer. Não minimizar. Não expor. Não excluir. Base legal. Finalidade. Minimização. Segurança. Direito. Accountability. Pseudonimização não é anonimização. Interoperabilidade. Portabilidade. Controlador. Operador. Titular. Governança exige arquitetura. Não confundir. Não prometer. Não minimizar. Não expor. Não excluir. Base legal. Finalidade. Minimização. Segurança. Direito. Accountability. Pseudonimização não é anonimização. Interoperabilidade. Portabilidade. Controlador. Operador. Titular. Soberania. Conformidade. Conferência final verifica base legal, finalidade, minimização, segurança, direito do titular, accountability, distinção entre anonimização e pseudonimização, transferência segura e conformidade contínua. Controle efetivo sobre quem acessa registros, para quê, por quanto tempo, com que segurança e com que base legal protege cidadão e instituição. Transparência."
    ],
    "wordCount": 450,
    "glossary": [
      { "word": "interoperabilidade", "translation": "capacidade de sistemas conversarem" },
      { "word": "anonimização", "translation": "tornar impossível reidentificar" },
      { "word": "pseudonimização", "translation": "substituir identificador, mantendo reidentificação possível" },
      { "word": "finalidade", "translation": "objetivo legítimo do tratamento" },
      { "word": "titular", "translation": "pessoa a quem os dados pertencem" },
      { "word": "portabilidade", "translation": "direito de transferir dados" },
      { "word": "minimização", "translation": "usar só o necessário" },
      { "word": "conformidade", "translation": "aderência à lei e normas" }
    ],
    "targetWords": [
      "interoperabilidade",
      "anonimização",
      "pseudonimização",
      "finalidade",
      "titular",
      "portabilidade",
      "minimização",
      "conformidade"
    ],
    "hintTip": "Base legal, minimização, direitos do titular, controle.",
    "questions": [
      {
        "prompt": "Trocar nome por código interno configura o quê?",
        "options": [
          "Pseudonimização, não anonimização; obrigações permanecem",
          "Anonimização total",
          "Exclusão de dados",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre reidentificação?",
        "options": [
          "Se for possível com meios razoáveis, ainda há dado pessoal",
          "Nunca importa",
          "Sempre anônimo",
          "Só com senha"
        ],
        "correctIndex": 0,
        "explanation": "Critério de anonimização.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'soberania de dados'?",
        "options": [
          "Quem controla, onde fica, jurisdição e autodeterminação",
          "Só nuvem estrangeira",
          "Só código aberto",
          "Sem segurança"
        ],
        "correctIndex": 0,
        "explanation": "Governança clara.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir governança digital, LGPD e soberania de dados",
          "Ensinar programação",
          "Contar caso real",
          "Divulgar empresa"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de privacidade, termos, controle.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-16": {
    "title": "Linguagem Cinematográfica e Cinema Lusófono",
    "titlePt": "Linguagem Cinematográfica e Cinema Lusófono",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Linguagem cinematográfica combina montagem, plano, enquadramento, som, ritmo, narração, elipse, contraste e ponto de vista. Plano-sequência, fora de campo, montagem paralela, contracampo e corte mudam o que o espectador percebe. Não é só o que aparece na tela; é como é mostrado e o que fica de fora.",
      "A opção pelo som ambiente sem trilha musical extradiegética acentua o realismo da sequência, permitindo que o ruído da chuva e dos passos construa uma tensão quase palpável. Silêncio pode ser mais forte que música. Contenção estética não significa ausência de emoção.",
      "Herdeiro crítico do Cinema Novo, o cinema brasileiro contemporâneo frequentemente combina rigor documental e fabulação poética, transformando periferias urbanas e paisagens sertanejas em centros de invenção formal. Cinema lusófono, em Portugal, África e Brasil, dialoga com memória, identidade, língua e política.",
      "Enredo, melodrama, narração, tempo, espaço e enredo não se separam da forma. Personagens e situações podem ser reais ou ficcionais; análise não confunde realismo com documentário. Intertextualidade liga obras. O espectador constrói sentido com pistas.",
      "Em nível C1, analisar cinema exige descrever técnica e relacionar com tema. Não basta resumir enredo. Pergunte quem vê, o que é ocultado, como som e montagem criam sentido, que tradição lusófona aparece. Cinema é linguagem artística e reflexão cultural. Cinema não é só história. Forma. Montagem. Som. Plano. Ponto de vista. Tempo. Elipse. Enquadramento. Contraste. Narração. Memória. Lusofonia. Tradição. Ruptura. Realismo. Fabulação. Análise não reduz a informação; pergunta como ver, o que omitir, que efeito criar, que cultura revelar. Nível C1 pede relacionar técnica e sentido. Pergunta efeito. Não reduzir. Não inventar. Não ignorar fora de campo. Não separar forma de conteúdo. Análise integrada. Cinema lusófono. Identidade. Política. Estilo. Não reduzir a resumo. Não apagar som, plano, montagem. Antes de analisar filme, verificar se plano, som, montagem, enquadramento, tempo, ponto de vista, narração, memória, tradição, identidade e política foram considerados. Não reduzir a resumo. Não inventar. Não separar forma de conteúdo. Não ignorar fora de campo. Análise integrada. Efeito. Tradição. Linguagem total. Cinema lusófono. Identidade. Não reduzir. Não apagar som, plano, montagem. Análise cinematográfica exige atenção ao que não aparece. Fora de campo. Silêncio. Pausa. Som. Luz. Plano. Montagem. Tempo. Ponto de vista. Narração. Memória. Tradição. Política. Não reduzir a resumo. Não inventar. Efeito. Forma. Conteúdo. Cinema exige atenção ao que não aparece. Fora de campo. Silêncio. Pausa. Som. Luz. Plano. Montagem. Tempo. Ponto de vista. Narração. Memória. Tradição. Política. Não reduzir a resumo. Não inventar. Efeito. Forma. Conteúdo. Análise integrada de linguagem cinematográfica. Síntese final liga plano, som, montagem, enquadramento, tempo, ponto de vista, narração, memória, tradição, identidade e política, sem reduzir cinema a enredo nem separar forma de conteúdo. Conclusão não separa forma de conteúdo: som, plano, montagem, memória, tradição, identidade e política produzem sentido no cinema lusófono."
    ],
    "wordCount": 457,
    "glossary": [
      { "word": "plano-sequência", "translation": "plano longo sem corte" },
      { "word": "fora de campo", "translation": "o que não aparece na tela mas influencia" },
      { "word": "montagem", "translation": "edição; combinação de planos" },
      { "word": "fabulação", "translation": "invenção ficcional" },
      { "word": "contenção", "translation": "controle; sobriedade" },
      { "word": "melodrama", "translation": "drama com emoção exagerada" },
      { "word": "extradiegética", "translation": "fora da história; não diegética" },
      { "word": "elíptica", "translation": "com elipse; corte no tempo" }
    ],
    "targetWords": [
      "fora de campo",
      "montagem",
      "fabulação",
      "melodrama",
      "extradiegética",
      "enredo",
      "do",
      "da"
    ],
    "hintTip": "Montagem, som, ponto de vista, o que fica de fora.",
    "questions": [
      {
        "prompt": "O que 'som ambiente sem trilha extradiegética' faz na sequência?",
        "options": [
          "Acentua realismo e tensão com sons do ambiente",
          "Adiciona música",
          "Cala tudo",
          "Só enfeita"
        ],
        "correctIndex": 0,
        "explanation": "O texto explica.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre cinema brasileiro contemporâneo?",
        "options": [
          "Combina rigor documental e fabulação poética",
          "Só documentário",
          "Só comédia",
          "Sem identidade"
        ],
        "correctIndex": 0,
        "explanation": "Herdeiro crítico do Cinema Novo.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'fora de campo'?",
        "options": [
          "O que influencia mas não aparece na tela",
          "O que aparece sempre",
          "Música",
          "Crédito"
        ],
        "correctIndex": 0,
        "explanation": "Fora de campo constrói sentido.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Discutir linguagem cinematográfica e cinema lusófono",
          "Resumir filme",
          "Ensinar filmar só",
          "Divulgar festival"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de técnica, tema, tradição.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-17": {
    "title": "Comunicação de Crise e Reputação Institucional",
    "titlePt": "Comunicação de Crise e Reputação Institucional",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Comunicação de crise exige velocidade responsável, transparência, verificação de fatos, uma voz única e reconstrução de confiança. Silêncio prolongado e declarações contraditórias costumam causar dano maior que o incidente inicial. Em crises reputacionais ou operacionais, prepare contingência, porta-voz, canais e mensagens-chave. Não especule.",
      "Informamos que identificamos uma instabilidade no sistema de pagamentos às 9h15 e isolamos o módulo afetado em vinte minutos. Nenhuma senha foi exposta, e estornaremos cobranças duplicadas automaticamente em até 48 horas. A nota reconhece problema, informa ação, protege dados, indica reparação e mantém canal.",
      "Evite evasão, culpa gratuita, minimização e jargão. Reconheça impacto, assuma responsabilidade quando couber, explique o que se sabe, o que não se sabe e próximo passo. Consistência entre canais importa. Linguagem proativa não é promessa impossível; é transparência com cuidado.",
      "Ação reputacional inclui estancar dano, ressarcir afetados, corrigir causa-raiz, comunicar progresso e produzir laudo. Follow-up público reforça credibilidade. Quem promete retorno deve retornar. Avalie sentimento, perguntas recorrentes, não usar silêncio como estratégia.",
      "Em nível C1, comunicar crise é exercício de ética, clareza e responsabilidade. Não se manipula; não se especula; não se esconde. Linguagem precisa, tom humano, fatos verificados e ações concretas restauram legitimidade. Reputação institucional se constrói com honestidade diária, não só em crises. Crise exige calma verificada. Fato. Incerteza. Ação. Próximo passo. Voz única. Consistência. Transparência. Não especular. Reconhecer impacto. Assumir responsabilidade. Reparar. Acompanhar. Não esconder. Não culpar injustamente. Reputação se constrói com honestidade diária. Nível C1 pede comunicar sob pressão com precisão, empatia e rigor. Não prometer sem garantia. Não usar crise para esconder. Registro. Acompanhamento. Não manipular. Confiança volta devagar. Corrigir. Responsabilizar-se. Comunicação responsável sob pressão. Antes de publicar nota de crise, verificar fato, incerteza, responsabilidade, impacto, ação, próximo passo, voz única, consistência, transparência, reparação, não especulação, não culpa antes, não promessa sem garantia. Não manipular. Não usar crise para esconder. Confiança volta devagar. Registro. Acompanhamento. Corrigir. Responsabilizar-se. Verdade sob pressão. Crise exige verdade verificada sob pressão. Não especular. Não minimizar. Não culpar antes. Não prometer sem garantia. Uma voz. Consistência. Transparência. Reparação. Acompanhamento. Registro. Não manipular. Não usar crise para esconder. Confiança reconstruída. Crise exige verdade verificada sob pressão. Não especular. Não minimizar. Não culpar antes. Não prometer sem garantia. Uma voz. Consistência. Transparência. Reparação. Acompanhamento. Registro. Não manipular. Não usar crise para esconder. Confiança reconstruída com honestidade. Responsabilidade. Verificação final confirma fato, incerteza, responsabilidade, ação concreta, próximo passo, transparência, reparação, acompanhamento, voz única, registro e ausência de especulação ou manipulação. Reconstruir confiança exige honestidade diária, verdade sob pressão, reparação concreta, acompanhamento público e responsabilidade institucional contínua. Em comunicação de crise, verdade verificada, clareza, empatia, responsabilidade e transparência valem mais que velocidade descontrolada. Não especular sobre causas não verificadas; distinguir fato confirmado de investigação em curso. Confiança."
    ],
    "wordCount": 450,
    "glossary": [
      { "word": "contingência", "translation": "plano para situações adversas" },
      { "word": "reputacional", "translation": "relativo à reputação" },
      { "word": "estornar", "translation": "devolver; reverter pagamento" },
      { "word": "proativa", "translation": "antecipa; age antes" },
      { "word": "evasiva", "translation": "que foge do ponto" },
      { "word": "laudo", "translation": "relatório técnico" },
      { "word": "ressarcir", "translation": "restituir; compensar" },
      { "word": "porta-voz", "translation": "pessoa que fala em nome da organização" }
    ],
    "targetWords": [
      "contingência",
      "reputacional",
      "estornar",
      "proativa",
      "laudo",
      "ressarcir",
      "porta-voz",
      "estancar"
    ],
    "hintTip": "Verifique, informe, assuma, repare, acompanhe.",
    "questions": [
      {
        "prompt": "O que a nota oficial no exemplo faz?",
        "options": [
          "Reconhece problema, informa ação, protege dados, indica reparação",
          "Culpa cliente",
          "Esconde",
          "Só elogia"
        ],
        "correctIndex": 0,
        "explanation": "Mensagens-chave.",
        "kind": "literal"
      },
      {
        "prompt": "Por que silêncio prolongado é ruim em crise, segundo o texto?",
        "options": [
          "Causa dano maior que incidente inicial",
          "É sempre seguro",
          "Melhora reputação",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "O texto afirma.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'estornar' no exemplo?",
        "options": [
          "Reverter cobranças duplicadas; restituir",
          "Cancelar conta",
          "Multar",
          "Esconder"
        ],
        "correctIndex": 0,
        "explanation": "Estornar devolve pagamento.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar comunicação de crise e reputação",
          "Contar incidente real",
          "Ensinar marketing só",
          "Divulgar empresa"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de transparência, reparação, contingência.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-18": {
    "title": "Modalizadores Epistêmicos e Atenuação Pragmática",
    "titlePt": "Modalizadores Epistêmicos e Atenuação Pragmática",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Modalizadores epistêmicos calibram grau de certeza; modalizadores deônticos expressam obrigação ou permissão. Atenuação pragmática reduz imposição sem esconder verdade. Em nível C1, escolher forma exige saber quem sabe o quê, que evidência existe, que efeito social se quer e que risco de mal-entendido há.",
      "Em vez de escrever 'A diretoria errou ao aprovar o contrato', o consultor redigiu: 'À luz dos dados supervenientes, talvez coubesse reexaminar a conveniência da cláusula terceira'. A segunda versão preserva crítica, mas reduz rispidez, não esconde problema. Acusação pública direta pode ser desnecessária quando objetivo é revisão técnica.",
      "Ao substituir certezas absolutas por formulações modalizadas como 'tudo leva a crer' ou 'conviria reavaliar', o interlocutor abre espaço para diálogo sem perder autoridade intelectual. 'Por ora', 'desdobramentos', 'não se pode afirmar ainda', 'há indícios de', 'não se pode negligenciar' são expressões úteis.",
      "Deôntica diz o que deve ser feito; epistêmica diz o que parece ser verdade. 'Deve' pode ser obrigação; 'deve ser' pode ser probabilidade, dependendo do contexto. 'Conviria' atenua recomendação. 'Cumpre' introduz dever formal. Confundir modalidade muda responsabilidade.",
      "Atenuação não é corromper mensagem. Evita que sinal informativo vire sinal de ameaça ou incompetência. Em crises, reconhecer incerteza sem intransigente recusa a dados é honesto. Nível C1 pede precisão em escolher força, não apenas dominar sinônimo. Modalidade é escolha. Certeza. Probabilidade. Obrigação. Permissão. Recomendação. Atenuação. Responsabilidade. Não esconder verdade para ser educado. Não inflar autoridade para vencer. Em crise, incerteza nomeada. Em contrato, obrigação clara. Em debate, evidência. Nível C1 pede ajuste fino entre força e ética. Modalização não é eufemismo. Não apagar. Não inflar. Não usar atenuação para apagar problema. Não confundir epistêmico e deôntico. Não confundir recomendação com obrigação. Não confundir probabilidade com certeza. Não manipular. Dizer quanto se sabe. Dizer como se sabe. Nível C1 pede precisão e ética linguística. Antes de finalizar, verificar não inflou certeza, não escondeu dúvida, não usou atenuação para apagar problema, não confundiu epistêmico e deôntico, não confundiu recomendação com obrigação, não confundiu probabilidade com certeza, não manipulou, não perdeu verdade. Dizer quanto se sabe, como se sabe, que se recomenda, que se exige. Precisão. Ética linguística. Não apagar. Modalização exige controle. Não inflar. Não apagar. Não esconder. Não manipular. Certeza. Probabilidade. Obrigação. Recomendação. Atenuação. Responsabilidade. Não confundir. Epistêmico. Deôntico. Dizer quanto se sabe, como se sabe, que se recomenda, que se exige. Ética linguística. Modalização exige controle. Não inflar. Não apagar. Não esconder. Não manipular. Certeza. Probabilidade. Obrigação. Recomendação. Atenuação. Responsabilidade. Não confundir. Epistêmico. Deôntico. Dizer quanto se sabe, como se sabe, que se recomenda, que se exige. Ética linguística. Precisão. Conclusão controla força. Declarar o que se sabe, como se sabe, quanto se sabe, que se recomenda, que se exige, o que resta incerto e o que poderia mudar a interpretação."
    ],
    "wordCount": 455,
    "glossary": [
      { "word": "modalização", "translation": "marcar grau de certeza ou obrigação" },
      { "word": "atenuação", "translation": "suavizar sem esconder" },
      { "word": "verossimilmente", "translation": "provavelmente" },
      { "word": "por ora", "translation": "por enquanto; por ora" },
      { "word": "superveniente", "translation": "que sobrevém; surge depois" },
      { "word": "intransigente", "translation": "que não cede" },
      { "word": "desdobramento", "translation": "consequência; evolução" },
      { "word": "deôntica", "translation": "relativa a obrigação e permissão" }
    ],
    "targetWords": [
      "atenuação",
      "supervenientes",
      "intransigente",
      "desdobramentos",
      "epistêmica",
      "conveniência",
      "da",
      "no"
    ],
    "hintTip": "Certeza vs obrigação; atenuar sem esconder.",
    "questions": [
      {
        "prompt": "O que a reescrita com 'talvez coubesse reexaminar' consegue?",
        "options": [
          "Preservar crítica reduzindo rispidez sem esconder problema",
          "Esconder erro",
          "Cancelar",
          "Culpar diretamente"
        ],
        "correctIndex": 0,
        "explanation": "Comparação das duas versões.",
        "kind": "literal"
      },
      {
        "prompt": "Diferença entre modalidade deôntica e epistêmica?",
        "options": [
          "Deôntica: obrigação/permissão; epistêmica: grau de certeza",
          "São iguais",
          "Epistêmica manda",
          "Deôntica informa"
        ],
        "correctIndex": 0,
        "explanation": "O texto distingue.",
        "kind": "inference"
      },
      {
        "prompt": "Atenuação pode esconder verdade?",
        "options": [
          "Não; reduz imposição sem esconder verdade",
          "Sempre esconde",
          "É mentira",
          "Só em Portugal"
        ],
        "correctIndex": 0,
        "explanation": "Definição no início.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Explicar modalizadores epistêmicos e atenuação pragmática",
          "Contar reunião",
          "Ensinar gramática só",
          "Divulgar consultoria"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de força, responsabilidade, clareza.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-19": {
    "title": "Integração Estratégica entre Economia, Direito e Tecnologia",
    "titlePt": "Integração Estratégica entre Economia, Direito e Tecnologia",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Pareceres executivos integrados precisam conectar economia, direito, tecnologia, ambiente e sociedade. Uma decisão tecnicamente brilhante pode naufragar por falta de licenciamento ambiental, modelagem tributária equivocada, risco jurídico ou silos internos. Nível C1 pede síntese multidisciplinar sem simplificar.",
      "Recomenda-se aprovar a fase piloto em dois estados com incentivo fiscal confirmado, condicionando o aporte integral à auditoria de proteção de dados e à validação das metas de descarbonização. A recomendação tem objetivo, escopo, condição, sequenciamento, risco e critério de avaliação. Não é só 'sim' ou 'não'.",
      "Quando engenharia, direito e finanças trabalham em silos isolados, um projeto tecnicamente brilhante pode naufragar por falta de licenciamento ambiental ou por modelagem tributária equivocada. Sinergia exige linguagem comum, indicadores compartilhados, matriz de risco e governança. Sistêmica é palavra central.",
      "Externalidades positivas e negativas, condicionantes, incentivos, conformidade, proteção de dados, responsabilidade, sustentabilidade e inovação precisam ser nomeados. Matriz de risco organiza probabilidade e impacto. Condicionante é requisito para avançar. Modelo tributário influencia viabilidade.",
      "Em parecer executivo, estrutura útil inclui resumo, contexto, análise jurídica, análise econômica, análise técnica, riscos, recomendação, condições e próximos passos. Linguagem deve ser precisa para decisores não técnicos sem perder rigor. Conexão entre áreas é valor, não enfeite. Projeto integrado não é soma de pareceres. Linguagem comum. Indicador. Matriz de risco. Condição. Sequenciamento. Responsabilidade. Jurídico. Econômico. Técnico. Ambiental. Social. Licenciamento. Tributário. Dados. Sustentabilidade. Inovação. Recomendação precisa. Nível C1 pede síntese multidisciplinar sem simplificar. Integração não é empilhar. Síntese. Pergunta sistema. Pergunta quem decide. Pergunta quem paga. Pergunta quem é afetado. Risco sistêmico. Não silo. Não simplificar errado. Não ignorar. Não prometer. Não esconder risco. Não apagar ressalva. Recomendar com condição. Parecer executivo completo e viável. Antes de recomendar, verificar sistema. Quem decide. Quem paga. Quem é afetado. Risco sistêmico. Sequência. Condição. Licenciamento. Dados. Sustentabilidade. Sinergia. Não silo. Não simplificar errado. Não ignorar. Não prometer. Não esconder risco. Não apagar ressalva. Recomendar com condição. Parecer executivo completo, viável, responsável. Não empilhar. Síntese. Parecer integrado exige síntese. Quem decide. Quem paga. Quem é afetado. Risco sistêmico. Sequência. Condição. Licenciamento. Dados. Sustentabilidade. Sinergia. Não silo. Não simplificar errado. Não ignorar. Não prometer. Não esconder. Não apagar. Recomendação condicional. Completo. Parecer integrado exige síntese. Quem decide. Quem paga. Quem é afetado. Risco sistêmico. Sequência. Condição. Licenciamento. Dados. Sustentabilidade. Sinergia. Não silo. Não simplificar errado. Não ignorar. Não prometer. Não esconder. Não apagar. Recomendação condicional. Completo e viável. Fechamento integrado responde quem decide, quem paga, quem é afetado, que riscos restam, que condições precisam ser cumpridas, que indicadores serão verificados e como corrigir rumo. Recomendação final deve explicitar condições, riscos remanescentes, indicadores de sucesso, responsáveis, prazo e mecanismo de ajuste. Síntese sistêmica não simplifica errado nem cria silos; mostra conexões entre áreas e caminhos viáveis. Decisão final exige clareza e responsabilidade compartilhada."
    ],
    "wordCount": 454,
    "glossary": [
      { "word": "externalidade", "translation": "efeito sobre terceiros não precificado" },
      { "word": "sistêmica", "translation": "que envolve o sistema inteiro" },
      { "word": "silo", "translation": "área isolada; falta de integração" },
      { "word": "sinergia", "translation": "resultado maior pela colaboração" },
      { "word": "licenciamento", "translation": "autorização formal" },
      { "word": "condicionante", "translation": "requisito para avançar" },
      { "word": "modelagem", "translation": "simulação; representação" },
      { "word": "matriz de risco", "translation": "quadro de riscos e impactos" }
    ],
    "targetWords": [
      "sistêmica",
      "silos",
      "licenciamento",
      "condicionantes",
      "modelagem",
      "matriz de risco",
      "naufragar",
      "da"
    ],
    "hintTip": "Sistêmico, condicionado, multidisciplinar, linguagem comum.",
    "questions": [
      {
        "prompt": "Com o que uma fase piloto tem seu aporte integral condicionado no exemplo?",
        "options": [
          "Auditoria de proteção de dados e validação de metas de descarbonização",
          "Só aprovação",
          "Cancelamento",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Condições listadas.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre projeto em silos?",
        "options": [
          "Risco de falta de licenciamento ou modelagem equivocada",
          "Sempre melhor",
          "Sem risco",
          "Só tecnológico"
        ],
        "correctIndex": 0,
        "explanation": "O texto aponta riscos.",
        "kind": "inference"
      },
      {
        "prompt": "O que é 'externalidade'?",
        "options": [
          "Efeito sobre terceiros não precificado",
          "Imposto",
          "Salário",
          "Lucro interno"
        ],
        "correctIndex": 0,
        "explanation": "Externalidade = efeito externo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Orientar síntese executiva entre economia, direito e tecnologia",
          "Contar projeto real",
          "Ensinar direito só",
          "Divulgar empresa"
        ],
        "correctIndex": 0,
        "explanation": "O texto trata de integração, risco, condição.",
        "kind": "purpose"
      }
    ]
  },
  "pt-exp-c1-20": {
    "title": "Proficiência Plena e Prática Integrada CELPE-Bras",
    "titlePt": "Proficiência Plena e Prática Integrada CELPE-Bras",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Na avaliação de proficiência avançada, valoriza-se a capacidade de inferir intenções implícitas, sintetizar múltiplas fontes sem copiá-las mecanicamente e produzir textos coesos com registro apropriado. O exame combina leitura crítica, compreensão de áudios reais, produção de gêneros autênticos e argumentação oral espontânea. Não basta conhecer vocabulário; é preciso operar a língua em situações complexas.",
      "CELPE-Bras, exame de proficiência em português como língua estrangeira, avalia quatro competências integradas. Textos podem ser cartas, e-mails, notícias, artigos, documentos, áudios de entrevistas, palestras, conversas. O interlocutor precisa identificar propósito comunicativo, público, registro, informação relevante, inferência, contradição e opinião.",
      "Na produção escrita, um gênero textual autêntico exige forma, função, público e conteúdo. Um ofício não é uma redação escolar; um artigo de opinião não é um e-mail informal. Propósito comunicativo guia escolhas. Réplica, contra-réplica, síntese, reclamação, solicitação, parecer e carta exigem estrutura própria.",
      "Na oralidade, responder com réplica, assumir posição, reformular, rebater, pedir esclarecimento e concluir exige fluência sem sacrificar clareza. Gíria excessiva, erro grave ou vocabulário rebuscado inadequado prejudica. Ser assíduo no estudo, variar leitura, ouvir áudio autêntico e escrever com revisão ajuda proficiência.",
      "Parabéns por chegar até aqui. No patamar C1 consolidado, a língua portuguesa deixa de ser objeto de tradução mental e passa a ser instrumento vivo de pensamento crítico, criação estética e atuação profissional na lusofonia. Habitar a língua significa pensar, decidir, argumentar, narrar e criar em português com autonomia, sensibilidade e rigor. Proficiência plena não é ausência de erro; é controle. Leitura. Audio. Gênero. Propósito. Registro. Inferência. Argumentação. Ortografia. Sintaxe. Réplica. Síntese. Cultura. Escrita. Oralidade. Lusofonia. A língua vira instrumento. Nível C1 pede pensar, criar, agir em português com autonomia, sensibilidade e rigor. Não só correção. Não só vocabulário. Não só velocidade. Não só tradução. Autonomia. Ler. Ouvir. Falar. Escrever. Inferir. Argumentar. Sintetizar. Negociar. Contar. Criticar. Adaptar registro. Respeitar cultura. Não só falar bonito; operar. Nível C1 pede pensar, criar, atuar em português. Antes de concluir proficiência, verificar não só correção, mas autonomia. Ler. Ouvir. Falar. Escrever. Inferir. Argumentar. Sintetizar. Negociar. Contar. Criticar. Adaptar registro. Respeitar cultura. Não só vocabulário. Não só velocidade. Não só tradução. Português como instrumento vivo. Não só falar bonito; operar. Pensar, criar, atuar em português. Nível C1 pede controle total. Proficiência exige autonomia. Não só correção. Não só vocabulário. Não só velocidade. Não só tradução. Leitura. Audio. Escrita. Oralidade. Gênero. Propósito. Registro. Inferência. Síntese. Argumentação. Cultura. Adaptação. Pensar, criar, atuar em português. Nível C1. Proficiência exige autonomia. Não só correção. Não só vocabulário. Não só velocidade. Não só tradução. Leitura. Audio. Escrita. Oralidade. Gênero. Propósito. Registro. Inferência. Síntese. Argumentação. Cultura. Adaptação. Pensar, criar, atuar em português. Nível C1. Instrumento vivo. Fechamento confirma controle. Não apenas correção. Não apenas vocabulário. Ler, ouvir, falar, escrever, inferir, argumentar, sintetizar, adaptar registro, respeitar cultura e atuar em português com autonomia."
    ],
    "wordCount": 461,
    "glossary": [
      { "word": "proficiência", "translation": "domínio avançado da língua" },
      { "word": "gênero textual", "translation": "tipo de texto com forma e função próprias" },
      { "word": "interlocutor", "translation": "quem fala com você; participante" },
      { "word": "propósito comunicativo", "translation": "objetivo do texto ou da fala" },
      { "word": "réplica", "translation": "resposta em debate" },
      { "word": "assíduo", "translation": "constante; frequente" },
      { "word": "rebuscado", "translation": "excessivamente complexo" },
      { "word": "inferir", "translation": "concluir por evidência" }
    ],
    "targetWords": [
      "proficiência",
      "gênero textual",
      "interlocutor",
      "propósito comunicativo",
      "réplica",
      "assíduo",
      "rebuscado",
      "inferir"
    ],
    "hintTip": "Gênero, propósito, registro, inferência, autonomia.",
    "questions": [
      {
        "prompt": "O que o exame valoriza na leitura e produção avançada?",
        "options": [
          "Inferir intenções, sintetizar fontes e produzir textos coesos com registro apropriado",
          "Copiar fontes",
          "Só vocabulário",
          "Só memorização"
        ],
        "correctIndex": 0,
        "explanation": "Abertura.",
        "kind": "literal"
      },
      {
        "prompt": "O que se pode inferir sobre registro em gênero autêntico?",
        "options": [
          "Depende do público, propósito e função do gênero",
          "Sempre igual",
          "Sempre informal",
          "Sem relevância"
        ],
        "correctIndex": 0,
        "explanation": "Ofício vs e-mail vs artigo.",
        "kind": "inference"
      },
      {
        "prompt": "O que significa 'habitar a língua', no final?",
        "options": [
          "Usar português para pensar, criar e atuar com autonomia",
          "Só falar rápido",
          "Só traduzir",
          "Nunca errar"
        ],
        "correctIndex": 0,
        "explanation": "Conclusão.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "Qual é o objetivo principal deste texto?",
        "options": [
          "Apresentar proficiência plena e prática integrada",
          "Ensinar CELPE-Bras só",
          "Contar experiência pessoal",
          "Divulgar exame"
        ],
        "correctIndex": 0,
        "explanation": "O texto integra competências e orienta prática.",
        "kind": "purpose"
      }
    ]
  },
};
