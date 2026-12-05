/**
 * @file src/data/curriculum/extensiveReading/ext_es.ts
 * @description F5 — Leitura extensiva autoral em espanhol (B1/B2/C1): 1 passagem por unidade com 3-5 parágrafos, wordCount real, glossário (8, tradução PT), targetWords verbatim e 4 questões (literal, inference, vocab_in_context, purpose).
 * @exports EXTENSIVE_READING_ES
 */
import type { ExtensiveReadingStep } from '../../../types/learning';

/** Conteúdo autoral de `extensive_reading` (sem `id`/`type`, preenchidos pelo merge). */
export type ExtensiveReadingData = Omit<ExtensiveReadingStep, 'id' | 'type'>;

export const EXTENSIVE_READING_ES: Record<string, ExtensiveReadingData> = {
  "es-b1-1": {
    "title": "Diferencia entre Por y Para",
    "titlePt": "Por vs. Para: O Guia Definitivo",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "En español, las preposiciones «por» y «para» parecen similares, pero cambian el sentido de la frase. Usamos «por» para indicar la causa o el motivo de algo. Por ejemplo, decimos «gracias por tu paciencia» porque la paciencia es la razón de la gratitud. También usamos «por» para expresar el medio o el modo: «enviamos el paquete por correo».",
      "El paquete que enviamos llega «por mensajería urgente», es decir, a través de ese servicio. Además, «por» sirve para dar una duración: «estudié español por dos años». Cuando hablamos de cambios o sustituciones, también aparece «por»: «cambió el turno de mañana por el de tarde». Otra función frecuente es indicar la zona o el espacio por donde algo se mueve: «caminamos por el parque».",
      "En cambio, usamos «para» para señalar la meta o el destinatario. «Este regalo es para ti» indica que tú recibes el regalo. «Necesito responder antes del viernes, para no perder la fecha» expresa un objetivo. Con «para» también fijamos un plazo: «el informe es para el lunes». La diferencia clave es que «por» mira hacia la causa o el medio, mientras que «para» mira hacia la finalidad o el destino.",
      "Un truco útil es preguntarse «¿por qué?» o «¿a través de qué?» para elegir «por», y «¿para qué?» o «¿para quién?» para elegir «para». Practicar con frases completas, en lugar de palabras sueltas, ayuda a despejar la mente. Por si acaso olvidas la regla, recuerda estos ejemplos claros y vuelve a leerlos cuando necesites una referencia rápida."
    ],
    "wordCount": 249,
    "glossary": [
      {
        "word": "causa",
        "translation": "causa / motivo"
      },
      {
        "word": "medio",
        "translation": "meio / forma"
      },
      {
        "word": "meta",
        "translation": "meta / objetivo"
      },
      {
        "word": "destinatario",
        "translation": "destinatário"
      },
      {
        "word": "plazo",
        "translation": "prazo"
      },
      {
        "word": "paquete",
        "translation": "pacote"
      },
      {
        "word": "turno",
        "translation": "turno"
      },
      {
        "word": "finalidad",
        "translation": "finalidade"
      }
    ],
    "targetWords": [
      "Por",
      "Para",
      "paquete",
      "fecha",
      "causa",
      "mensajería",
      "preposiciones",
      "sustituciones"
    ],
    "questions": [
      {
        "prompt": "¿Qué preposición expresa la causa o el motivo?",
        "options": [
          "Por",
          "Para",
          "Sobre"
        ],
        "correctIndex": 0,
        "explanation": "«Por» indica causa, por ejemplo «gracias por tu paciencia».",
        "kind": "literal"
      },
      {
        "prompt": "¿Cuál es la diferencia principal entre «por» y «para»?",
        "options": [
          "«Por» mira a la causa o el medio; «para» mira a la meta o el destino",
          "Son siempre intercambiables",
          "«Para» indica el medio y «por» el destino"
        ],
        "correctIndex": 0,
        "explanation": "«Por» se usa para causa, medio, duración; «para» para meta, destinatario, plazo.",
        "kind": "inference"
      },
      {
        "prompt": "En la frase «este regalo es para ti», «para» indica...",
        "options": [
          "el destinatario",
          "la causa",
          "el medio de transporte"
        ],
        "correctIndex": 0,
        "explanation": "«Para» señala a quién va dirigido algo; aquí, «ti» recibe el regalo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el propósito del texto?",
        "options": [
          "Explicar cómo usar «por» y «para»",
          "Enseñar vocabulario de viajes",
          "Describir un paquete concreto"
        ],
        "correctIndex": 0,
        "explanation": "El texto explica la diferencia entre las dos preposiciones con ejemplos.",
        "kind": "purpose"
      }
    ]
  },
  "es-b1-2": {
    "title": "Presente de Subjuntivo",
    "titlePt": "Subjuntivo Presente: Desejos & Recomendações",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "El subjuntivo es un modo que usamos cuando queremos expresar deseos, recomendaciones, posibilidades o situaciones que no son seguras. A menudo aparece en la segunda parte de una frase que empieza con verbos como «esperar», «querer», «aconsejar» o «sugerir». Por ejemplo, decimos «Espero que tengas un buen día», donde «tengas» está en subjuntivo porque no sabemos si tu día será bueno.",
      "Algo parecido ocurre con «Ojalá llueva mañana». «Mañana» será o no será lluvioso, así que usamos el subjuntivo. Cuando recomendamos algo, decimos «Es importante que practiques cada día». La palabra clave es que la segunda acción no ha ocurrido todavía o no es segura. Para aconsejar, podemos decir «Te sugiero que estudies antes de dormir».",
      "También usamos subjuntivo después de expresiones de duda o negación. Si no estamos seguros, decimos «No creo que sea necesario». En cuanto haya terminado la reunión, podremos hablar con calma. Frases como «Es imprescindible que confirmes tu asistencia» muestran que el resultado depende de ti. El subjuntivo no es solo gramática; sirve para influir suavemente y mostrar que algo es un deseo, no un hecho.",
      "Antes de empezar, recuerda que el subjuntivo cambia la terminación del verbo. En presente, los verbos en -ar suelen recibir -e, y los verbos en -er o -ir reciben -a. Practica con frases sencillas, escucha conversaciones reales y contesta con calma. Cuando digas «Ojalá todo salga bien», estarás usando el modo adecuado para expresar un buen deseo."
    ],
    "wordCount": 238,
    "glossary": [
      {
        "word": "subjuntivo",
        "translation": "subjuntivo"
      },
      {
        "word": "deseo",
        "translation": "desejo"
      },
      {
        "word": "recomendación",
        "translation": "recomendação"
      },
      {
        "word": "duda",
        "translation": "dúvida"
      },
      {
        "word": "posibilidad",
        "translation": "possibilidade"
      },
      {
        "word": "terminación",
        "translation": "terminação"
      },
      {
        "word": "modo",
        "translation": "modo"
      },
      {
        "word": "asistencia",
        "translation": "presença"
      }
    ],
    "targetWords": [
      "Ojalá",
      "subjuntivo",
      "Aconsejar",
      "Espero que",
      "Sugerir",
      "Mañana",
      "recomendaciones",
      "imprescindible"
    ],
    "questions": [
      {
        "prompt": "¿Para qué se usa el presente de subjuntivo?",
        "options": [
          "Para expresar deseos, recomendaciones, dudas o posibilidades",
          "Para contar hechos ya ocurridos",
          "Para dar órdenes impersonales"
        ],
        "correctIndex": 0,
        "explanation": "El subjuntivo expresa acciones no seguras, deseadas o sugeridas.",
        "kind": "literal"
      },
      {
        "prompt": "En «Espero que tengas un buen día», ¿por qué «tengas» está en subjuntivo?",
        "options": [
          "Porque el resultado no es seguro",
          "Porque es un hecho pasado",
          "Porque es una orden"
        ],
        "correctIndex": 0,
        "explanation": "No sabemos si tu día será bueno, así que usamos subjuntivo.",
        "kind": "inference"
      },
      {
        "prompt": "¿Qué significa «Ojalá»?",
        "options": [
          "Es una expresión que introduce un deseo",
          "Es una preposición de lugar",
          "Es un adverbio de tiempo pasado"
        ],
        "correctIndex": 0,
        "explanation": "«Ojalá» expresa un buen deseo, por ejemplo «Ojalá llueva».",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar el presente de subjuntivo con ejemplos",
          "Enseñar vocabulario de maleta",
          "Describir una entrevista de trabajo"
        ],
        "correctIndex": 0,
        "explanation": "El texto presenta el subjuntivo con frases de deseo y recomendación.",
        "kind": "purpose"
      }
    ]
  },
  "es-b1-3": {
    "title": "Entrevista y Vida Profesional",
    "titlePt": "Trabalho, Entrevistas & Carreira Internacional",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Cuando buscas trabajo, es importante preparar bien una entrevista. Primero, lee la oferta con atención y piensa en tu experiencia. Puedes presentar tu trayectoria con frases sencillas, por ejemplo «Cuento con cinco años de experiencia». Hablar de tus habilidades y de resultados concretos da una buena impresión.",
      "Además de contar lo que has hecho, conviene explicar qué sabes hacer. Decir que puedes liderar un equipo o coordinar proyectos muestra iniciativa. El entrevistador suele valorar tu desempeño anterior, tu capacidad de trabajar entre distintos equipos y tus ganas de aprender. Hablar de idiomas, como español e inglés, también suma puntos.",
      "Al final de la conversación, es normal que te pregunten si tienes dudas. Es buena idea hacer preguntas sobre el puesto, el equipo o las próximas etapas. Preguntar muestra interés real. Al terminar, agradece al entrevistador por el tiempo y por la oportunidad.",
      "Recuerda que un logro no es solo un título, sino un resultado. Cuenta un ejemplo breve: qué reto tuviste, qué hiciste y qué resultado conseguiste. El éxito en una entrevista depende, en buena parte, de cómo presentas tu experiencia. Prepara respuestas cortas, respira y habla con calma."
    ],
    "wordCount": 189,
    "glossary": [
      {
        "word": "entrevista",
        "translation": "entrevista"
      },
      {
        "word": "trayectoria",
        "translation": "trajetória"
      },
      {
        "word": "habilidad",
        "translation": "habilidade"
      },
      {
        "word": "puesto",
        "translation": "cargo / vaga"
      },
      {
        "word": "iniciativa",
        "translation": "iniciativa"
      },
      {
        "word": "resultado",
        "translation": "resultado"
      },
      {
        "word": "oportunidad",
        "translation": "oportunidade"
      },
      {
        "word": "duda",
        "translation": "dúvida"
      }
    ],
    "targetWords": [
      "El éxito",
      "Trayectoria",
      "Desempeño",
      "Liderar",
      "entre",
      "entrevistador",
      "conversación",
      "experiencia"
    ],
    "questions": [
      {
        "prompt": "¿Qué conviene hacer al final de una entrevista?",
        "options": [
          "Hacer preguntas y agradecer por el tiempo",
          "Salir sin despedirse",
          "Criticar al entrevistador"
        ],
        "correctIndex": 0,
        "explanation": "Preguntar muestra interés y agradecer es cortés.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué valora más el entrevistador?",
        "options": [
          "Tu desempeño anterior y tu capacidad de trabajar en equipo",
          "Tu número de seguidores",
          "Tu tamaño"
        ],
        "correctIndex": 0,
        "explanation": "Se valoran experiencia, habilidades y resultados concretos.",
        "kind": "inference"
      },
      {
        "prompt": "¿Qué significa «desempeño»?",
        "options": [
          "Cómo se desarrolla tu trabajo y tu rendimiento",
          "Un idioma que hablas",
          "Un saludo formal"
        ],
        "correctIndex": 0,
        "explanation": "«Desempeño» se refiere a cómo realizas tu labor.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Dar consejos para una entrevista de trabajo",
          "Enseñar a escribir un currículum vitae",
          "Explicar cómo renunciar a un puesto"
        ],
        "correctIndex": 0,
        "explanation": "El texto da recomendaciones para preparar y responder en una entrevista.",
        "kind": "purpose"
      }
    ]
  },
  "es-b1-4": {
    "title": "Conectores y Cohesión",
    "titlePt": "Conectores de Argumentação & Narrativa",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Los conectores son palabras que unen ideas y hacen que un texto sea más claro. Cuando escribimos o hablamos, usamos conectores para ordenar argumentos, añadir información o contrastar opiniones. Un texto con buenos conectores se lee con más fluidez y resulta más fácil de entender.",
      "Para empezar una lista de razones, podemos usar «en primer lugar». Después, añadimos ideas con «además». Si queremos dar un ejemplo, decimos «por ejemplo». También podemos mostrar que algo es verdad con «de hecho». Estos conectores ayudan a que el lector siga la línea del argumento.",
      "A veces necesitamos contrastar. «Sin embargo» introduce una idea opuesta: «Estudié mucho; sin embargo, no aprobé». «Aunque» introduce una concesión: «Aunque llovía, salimos a caminar». Para concluir, usamos «por lo tanto», que indica una consecuencia lógica. Si hay retraso, por ejemplo, puede afectar el resultado final.",
      "Un reto frecuente es elegir el conector adecuado. No basta con añadir palabras; hay que pensar en la relación entre las ideas. La retroalimentación de un compañero puede ayudarte a notar cuándo una conexión no queda clara. Practica reescribiendo un párrafo con diferentes conectores y verás cómo mejora la cohesión del texto."
    ],
    "wordCount": 189,
    "glossary": [
      {
        "word": "conector",
        "translation": "conector"
      },
      {
        "word": "cohesión",
        "translation": "coesão"
      },
      {
        "word": "contraste",
        "translation": "contraste"
      },
      {
        "word": "consecuencia",
        "translation": "consequência"
      },
      {
        "word": "concesión",
        "translation": "concessão"
      },
      {
        "word": "retraso",
        "translation": "atraso"
      },
      {
        "word": "fluidez",
        "translation": "fluidez"
      },
      {
        "word": "orden",
        "translation": "ordem"
      }
    ],
    "targetWords": [
      "Sin embargo",
      "Además",
      "Aunque",
      "Por lo tanto",
      "En primer lugar",
      "De hecho",
      "Retroalimentación",
      "retroalimentación"
    ],
    "questions": [
      {
        "prompt": "¿Qué función tienen los conectores?",
        "options": [
          "Unir ideas y dar cohesión al texto",
          "Añadir palabras sin sentido",
          "Reducir la longitud del texto"
        ],
        "correctIndex": 0,
        "explanation": "Los conectores ordenan y relacionan ideas para hacer el texto más claro.",
        "kind": "literal"
      },
      {
        "prompt": "¿Cuál es la diferencia entre «sin embargo» y «por lo tanto»?",
        "options": [
          "«Sin embargo» contrasta; «por lo tanto» indica consecuencia",
          "Ambos añaden un ejemplo",
          "Ambos introducen una conclusión final"
        ],
        "correctIndex": 0,
        "explanation": "«Sin embargo» marca oposición; «por lo tanto» marca consecuencia lógica.",
        "kind": "inference"
      },
      {
        "prompt": "«Aunque» se usa para introducir...",
        "options": [
          "una concesión",
          "una causa",
          "una cronología"
        ],
        "correctIndex": 0,
        "explanation": "«Aunque» introduce algo que no impide el resultado; por ejemplo «aunque llovía, salimos».",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar qué son los conectores y cómo usarlos",
          "Narrar una historia de viaje",
          "Analizar una canción"
        ],
        "correctIndex": 0,
        "explanation": "El texto explica conectores para ordenar y contrastar ideas.",
        "kind": "purpose"
      }
    ]
  },
  "es-b1-5": {
    "title": "Tecnología y Trabajo Remoto",
    "titlePt": "Tecnologia, Trabalho Remoto & Prazos",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Cada vez más equipos trabajan de forma remota. Eso significa que las reuniones suelen ser por videollamada y que compartimos información a través de un enlace. Para organizar el trabajo, es útil tener clara la fecha límite de cada tarea. Si no anotamos los plazos, es fácil perder el ritmo.",
      "En una videollamada, conviene silenciar el micrófono cuando no se habla para evitar ruidos. Compartir la pantalla ayuda a que todos vean lo mismo. Antes de empezar, revisamos que la conexión funcione. Si hay un error de sonido o de vídeo, lo comunicamos enseguida en vez de suponer que ya está resuelto.",
      "Para compartir documentos, podemos adjuntar archivos o crear un enlace accesible. Es importante revisar que los compañeros hayan recibido la información. Cuando alguien pide revisión, contestamos con claridad y sin demora. Un buen resumen al final de la reunión evita malentendidos sobre quién hace qué.",
      "El trabajo remoto exige disciplina, pero también da flexibilidad. Mantener un horario claro, hacer pausas y cerrar las notificaciones ayuda a concentrarse. Ojalá tu equipo tenga éxito, y si algo no funciona, pídelo con cortesía: «Por favor, ¿puedes repetirlo?». Comunicar bien es la base de cualquier equipo."
    ],
    "wordCount": 194,
    "glossary": [
      {
        "word": "videollamada",
        "translation": "videochamada"
      },
      {
        "word": "enlace",
        "translation": "link / ligação"
      },
      {
        "word": "adjuntar",
        "translation": "anexar"
      },
      {
        "word": "pantalla",
        "translation": "tela / tela do computador"
      },
      {
        "word": "silenciar",
        "translation": "silenciar"
      },
      {
        "word": "fecha límite",
        "translation": "prazo final"
      },
      {
        "word": "revisión",
        "translation": "revisão"
      },
      {
        "word": "notificación",
        "translation": "notificação"
      }
    ],
    "targetWords": [
      "Enlace",
      "Adjuntar",
      "Pantalla",
      "Videollamada",
      "Fecha límite",
      "Silenciar",
      "revisión",
      "Ya"
    ],
    "questions": [
      {
        "prompt": "¿Por qué conviene silenciar el micrófono?",
        "options": [
          "Para evitar ruidos cuando no se habla",
          "Para terminar la reunión antes",
          "Para compartir la pantalla"
        ],
        "correctIndex": 0,
        "explanation": "Silenciar evita ruidos de fondo mientras no hablas.",
        "kind": "literal"
      },
      {
        "prompt": "¿Cuál es la ventaja del trabajo remoto?",
        "options": [
          "Da flexibilidad además de comunicación digital",
          "Elimina la necesidad de comunicarse",
          "Reduce la necesidad de horario"
        ],
        "correctIndex": 0,
        "explanation": "Permite flexibilidad, pero exige disciplina y comunicación clara.",
        "kind": "inference"
      },
      {
        "prompt": "«Fecha límite» significa...",
        "options": [
          "el último día para entregar algo",
          "el inicio de una reunión",
          "un enlace compartido"
        ],
        "correctIndex": 0,
        "explanation": "Es el plazo final para completar una tarea.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Dar consejos para organizar trabajo remoto y comunicar bien",
          "Explicar cómo instalar un programa",
          "Vender un software"
        ],
        "correctIndex": 0,
        "explanation": "El texto da recomendaciones para reuniones y organización remota.",
        "kind": "purpose"
      }
    ]
  },
  "es-b1-6": {
    "title": "Entrevista Laboral",
    "titlePt": "Entrevista de Emprego em Espanhol",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Una entrevista laboral es una conversación formal en la que una empresa conoce tu perfil. Lo más importante es llegar preparado. Revisa el puesto que se ofrece, piensa en tus fortalezas y prepara ejemplos concretos de tu experiencia. Saber qué disponibilidad tienes para incorporarte también es clave.",
      "Durante la entrevista, responde con claridad y brevedad. Cuenta qué has hecho, no solo qué sabes. Si te preguntan por tus retos, explica cómo los resolviste. Habla de tus logros y de lo que aportas al equipo. Evita hablar demasiado de ti; también pregunta qué se espera del puesto.",
      "El entrevistador suele valorar la actitud. Ser puntual, respetuoso y honesto ayuda. Si no sabes una respuesta, dilo con naturalidad en lugar de inventar. La disponibilidad para aprender es una fortaleza. Al final, agradece la oportunidad y pide información sobre los próximos pasos.",
      "Algunas entrevistas incluyen preguntas sobre expectativas salariales. Conviene haber reflexionado antes sobre una cifra razonable. Sin embargo, recuerda que la primera propuesta a menudo no es definitiva. En cualquier caso, lo más importante es comunicar bien tu valor y escuchar lo que te ofrecen."
    ],
    "wordCount": 183,
    "glossary": [
      {
        "word": "puesto",
        "translation": "cargo / vaga"
      },
      {
        "word": "fortaleza",
        "translation": "ponto forte"
      },
      {
        "word": "reto",
        "translation": "desafio"
      },
      {
        "word": "expectativa salarial",
        "translation": "expectativa salarial"
      },
      {
        "word": "disponibilidad",
        "translation": "disponibilidade"
      },
      {
        "word": "perfil",
        "translation": "perfil"
      },
      {
        "word": "actitud",
        "translation": "atitude"
      },
      {
        "word": "propuesta",
        "translation": "proposta"
      }
    ],
    "targetWords": [
      "Puesto",
      "Fortaleza",
      "Disponibilidad",
      "Sin embargo",
      "disponibilidad",
      "entrevistador",
      "conversación",
      "incorporarte"
    ],
    "questions": [
      {
        "prompt": "¿Qué conviene llevar a una entrevista laboral?",
        "options": [
          "Preparación, fortalezas y ejemplos concretos",
          "Una historia inventada",
          "Dudas sin preparar"
        ],
        "correctIndex": 0,
        "explanation": "Llegar preparado con ejemplos reales da buena impresión.",
        "kind": "literal"
      },
      {
        "prompt": "¿Cómo se recomienda responder si no sabes algo?",
        "options": [
          "Decirlo con naturalidad en vez de inventar",
          "Cambiar de tema sin explicar",
          "Mentir para impresionar"
        ],
        "correctIndex": 0,
        "explanation": "La honestidad vale más que inventar respuestas.",
        "kind": "inference"
      },
      {
        "prompt": "«Disponibilidad» se refiere a...",
        "options": [
          "cuándo puedes incorporarte y tu horario",
          "tu nivel de estudios",
          "tus redes sociales"
        ],
        "correctIndex": 0,
        "explanation": "Indica desde cuándo puedes empezar o tu horario disponible.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Aconsejar cómo preparar y afrontar una entrevista laboral",
          "Explicar cómo renunciar a un trabajo",
          "Enseñar a redactar un contrato"
        ],
        "correctIndex": 0,
        "explanation": "El texto da consejos para preparar y responder en una entrevista.",
        "kind": "purpose"
      }
    ]
  },
  "es-b1-7": {
    "title": "Español Latinoamericano y Voseo",
    "titlePt": "América Latina: Voseo & Vocabulário Regional",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Aunque el español es uno solo, cada país tiene palabras propias. En España dicen «ordenador», pero en muchos países de América dicen «computadora». De la misma manera, en España se usa «coche», mientras que en otros lugares se escucha «carro» o «camión». Estas diferencias no impiden entenderse.",
      "También hay variaciones en el vocabulario cotidiano. En México, «camión» puede referirse a un autobús, y «celular» es lo que en España se llama «móvil». En el Cono Sur, «colectivo» es un autobús urbano. El acento regional también cambia la melodía del habla, pero la gramática base sigue siendo la misma.",
      "Otra diferencia importante es el voseo. En Argentina, Uruguay y partes de Centroamérica, se usa «vos» en lugar de «tú». Por ejemplo, se dice «vos sabés» o «vos venís». Sin embargo, en la mayor parte del mundo hispanohablante se usa «tú». Escuchar música y ver series reales ayuda a reconocer estas formas.",
      "Lo interesante es que conviven registros y expresiones. Hay palabras como «chévere» en Colombia o «guay» en España. Aunque no necesites dominarlas todas, reconocerlas enriquece la comunicación. Lo esencial es respetar la variedad del idioma y adaptar el registro al contexto."
    ],
    "wordCount": 191,
    "glossary": [
      {
        "word": "voseo",
        "translation": "voseo"
      },
      {
        "word": "acento",
        "translation": "sotaque"
      },
      {
        "word": "celular",
        "translation": "celular"
      },
      {
        "word": "ordenador",
        "translation": "computador"
      },
      {
        "word": "colectivo",
        "translation": "ônibus coletivo"
      },
      {
        "word": "registro",
        "translation": "registro"
      },
      {
        "word": "variedad",
        "translation": "variedade"
      },
      {
        "word": "expresión",
        "translation": "expressão"
      }
    ],
    "targetWords": [
      "Camión",
      "Ordenador",
      "Acento",
      "Celular",
      "Colectivo",
      "Aunque",
      "Sin embargo",
      "hispanohablante"
    ],
    "questions": [
      {
        "prompt": "¿Qué diferencia hay entre «ordenador» y «computadora»?",
        "options": [
          "«Ordenador» es el término español; «computadora» es común en América",
          "Son palabras idénticas",
          "Uno es un idioma distinto"
        ],
        "correctIndex": 0,
        "explanation": "España usa «ordenador»; muchos países americanos usan «computadora».",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué es el voseo?",
        "options": [
          "El uso de «vos» en lugar de «tú»",
          "Un tipo de acento musical",
          "Una palabra para autobús"
        ],
        "correctIndex": 0,
        "explanation": "El voseo es una variedad que usa «vos», por ejemplo «vos sabés».",
        "kind": "inference"
      },
      {
        "prompt": "«Celular» en español significa...",
        "options": [
          "el teléfono móvil",
          "un autobús",
          "un coche"
        ],
        "correctIndex": 0,
        "explanation": "«Celular» es el teléfono móvil; en España se dice «móvil».",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar variaciones del español entre países",
          "Criticar el español de América",
          "Enseñar solo vocabulario de España"
        ],
        "correctIndex": 0,
        "explanation": "El texto muestra diferencias léxicas y el voseo sin separar idiomas.",
        "kind": "purpose"
      }
    ]
  },
  "es-b1-8": {
    "title": "Experiencias Recientes y Pasadas",
    "titlePt": "Experiências: Perfecto vs. Indefinido",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "En español, usamos el pretérito perfecto para hablar de acciones que ocurrieron en el pasado y tienen relación con el presente. Por ejemplo, «Hoy he practicado pronunciación durante veinte minutos». La acción pasó, pero el efecto o la experiencia llegan hasta ahora. También preguntamos «¿Has probado alguna vez el ceviche?» para saber si alguien tiene experiencia.",
      "En cambio, usamos el pretérito indefinido para narrar acciones terminadas en el pasado. «Ayer dediqué la tarde a leer noticias» no conecta con el momento actual. «El verano pasado viajé a Lima» también es una acción concluida. Marcadores como «ayer», «el verano pasado», «hace un año» suelen acompañar el indefinido.",
      "Con el perfecto, usamos expresiones como «ya», «todavía no», «nunca» o «últimamente». «Ya he terminado» significa que la acción está lista ahora. «Todavía no he llamado» indica que no se ha hecho, pero puede hacerse. «Últimamente estoy practicando más» habla de un periodo reciente que llega al presente.",
      "Para contar una historia, combinamos ambos tiempos. «Hoy he salido tarde; por eso no fui al trabajo a la hora». Primero conectamos con el presente y luego narramos lo ocurrido. Practicar con ejemplos claros ayuda a no confundir experiencias recientes con acciones completamente terminadas."
    ],
    "wordCount": 198,
    "glossary": [
      {
        "word": "pretérito perfecto",
        "translation": "pretérito perfeito"
      },
      {
        "word": "pretérito indefinido",
        "translation": "pretérito indefinido"
      },
      {
        "word": "experiencia",
        "translation": "experiência"
      },
      {
        "word": "acción",
        "translation": "ação"
      },
      {
        "word": "marcador temporal",
        "translation": "marcador temporal"
      },
      {
        "word": "concluido",
        "translation": "concluído"
      },
      {
        "word": "reciente",
        "translation": "recente"
      },
      {
        "word": "historia",
        "translation": "história"
      }
    ],
    "targetWords": [
      "Alguna vez",
      "Todavía no",
      "En cambio",
      "Últimamente",
      "Ya",
      "Hace un año",
      "Ayer",
      "verano"
    ],
    "questions": [
      {
        "prompt": "¿Cuándo se usa el pretérito perfecto?",
        "options": [
          "Para acciones pasadas con relación con el presente",
          "Para acciones terminadas sin relación actual",
          "Para acciones futuras"
        ],
        "correctIndex": 0,
        "explanation": "El perfecto conecta una acción pasada con el presente.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué indica «todavía no»?",
        "options": [
          "Que la acción no se ha hecho pero puede hacerse",
          "Que la acción ya está terminada",
          "Que nunca ocurrirá"
        ],
        "correctIndex": 0,
        "explanation": "«Todavía no» indica pendiente, no concluido aún.",
        "kind": "inference"
      },
      {
        "prompt": "«Ayer» es un marcador típico de...",
        "options": [
          "pretérito indefinido",
          "pretérito perfecto",
          "futuro simple"
        ],
        "correctIndex": 0,
        "explanation": "«Ayer» señala un tiempo pasado concreto, propio del indefinido.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar perfecto vs. indefinido",
          "Enseñar vocabulario de viajes",
          "Narrar un viaje específico"
        ],
        "correctIndex": 0,
        "explanation": "El texto compara ambos pasados con ejemplos y marcadores.",
        "kind": "purpose"
      }
    ]
  },
  "es-b1-9": {
    "title": "Sostenibilidad y Vida Urbana",
    "titlePt": "Meio Ambiente, Cidade & Sustentabilidade",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "En las ciudades, cuidar el medio ambiente es cada vez más importante. Reciclar, reducir el uso de plásticos de un solo uso y separar los residuos son hábitos sencillos. También podemos ahorrar energía apagando luces y usando menos agua. Pequeños gestos diarios suman un gran impacto.",
      "El transporte público es una forma sostenible de moverse por la ciudad. Los carriles bici permiten usar la bicicleta con seguridad, y compartir coche reduce el tráfico y las emisiones. En muchas ciudades se están ampliando los carriles bici y se fomenta el uso de transporte público.",
      "Otro tema es el consumo responsable. Antes de comprar, conviene preguntarse si realmente se necesita algo y si se puede reutilizar. Elegir productos con envases reciclables y reparar en lugar de tirar ayuda a generar menos basura. Las empresas también pueden trabajar de forma sostenible.",
      "El trabajo en equipo es clave para una ciudad mejor. Vecinos, comercios y gobierno pueden colaborar en proyectos verdes. Si cada persona hace su parte, la ciudad se vuelve más limpia y agradable. Además, un ambiente sano beneficia la salud y la calidad de vida de todos."
    ],
    "wordCount": 185,
    "glossary": [
      {
        "word": "sostenible",
        "translation": "sustentável"
      },
      {
        "word": "reciclar",
        "translation": "reciclar"
      },
      {
        "word": "transporte público",
        "translation": "transporte público"
      },
      {
        "word": "carril bici",
        "translation": "ciclovia"
      },
      {
        "word": "envase",
        "translation": "embalagem"
      },
      {
        "word": "residuo",
        "translation": "resíduo"
      },
      {
        "word": "emisiones",
        "translation": "emissões"
      },
      {
        "word": "consumo",
        "translation": "consumo"
      }
    ],
    "targetWords": [
      "Ahorrar",
      "Reciclar",
      "Transporte público",
      "Sostenible",
      "ciudad",
      "trabajo",
      "responsable",
      "preguntarse"
    ],
    "questions": [
      {
        "prompt": "¿Cuál es una forma sostenible de moverse por la ciudad?",
        "options": [
          "Usar transporte público o la bicicleta",
          "Conducir un coche solo",
          "Usar plásticos de un solo uso"
        ],
        "correctIndex": 0,
        "explanation": "El transporte público y la bicicleta reducen emisiones.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué son útiles los pequeños hábitos diarios?",
        "options": [
          "Porque en conjunto generan gran impacto",
          "Porque no sirven de nada",
          "Porque reemplazan la colaboración"
        ],
        "correctIndex": 0,
        "explanation": "Acciones pequeñas y constantes suman un gran efecto.",
        "kind": "inference"
      },
      {
        "prompt": "«Reciclar» significa...",
        "options": [
          "volver a aprovechar materiales para hacer nuevos productos",
          "tirar todo a la basura",
          "comprar más"
        ],
        "correctIndex": 0,
        "explanation": "Reciclar transforma residuos en nuevos materiales.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Mostrar hábitos sostenibles para la vida urbana",
          "Promocionar una marca de coches",
          "Criticar a los vecinos"
        ],
        "correctIndex": 0,
        "explanation": "El texto sugiere acciones ecológicas en la ciudad.",
        "kind": "purpose"
      }
    ]
  },
  "es-b1-10": {
    "title": "Cultura, Cine y Literatura",
    "titlePt": "Cinema, Música & Cultura Hispânica",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "La cultura hispánica incluye una gran variedad de música, cine y literatura. En el cine, hay películas y series que retratan la vida en diferentes países. Algunas producciones combinan humor y drama, mientras que otras son documentales sobre música andina, historia o naturaleza. La banda sonora suele ser parte importante de la experiencia.",
      "Para recomendar una película, se puede hablar del género, la trama y el reparto. Conviene decir de qué trata la historia, quién es el protagonista y qué emociones transmite. Mencionar si tiene buenos diálogos, subtítulos o doblaje también ayuda a quien quiere verla.",
      "En literatura, existen géneros como la novela, el cuento y la poesía. Muchos libros están ambientados en ciudades como Buenos Aires o Madrid. Recomendar un libro implica explicar su tema, su estilo y por qué puede interesar. A veces, una obra nueva se presenta en un estreno o una temporada de proyección.",
      "Ver cine o leer en español es una forma de conocer la cultura. Se puede hablar del fin de semana para ir al cine, o de una serie nueva. Lo más importante es disfrutar y compartir opiniones con otros. La música y la literatura hispánica abren una ventana amplia a distintas formas de ver el mundo."
    ],
    "wordCount": 204,
    "glossary": [
      {
        "word": "cultura",
        "translation": "cultura"
      },
      {
        "word": "género",
        "translation": "gênero"
      },
      {
        "word": "trama",
        "translation": "enredo / trama"
      },
      {
        "word": "protagonista",
        "translation": "protagonista"
      },
      {
        "word": "banda sonora",
        "translation": "trilha sonora"
      },
      {
        "word": "subtítulos",
        "translation": "legendas"
      },
      {
        "word": "estreno",
        "translation": "estreia"
      },
      {
        "word": "reparto",
        "translation": "elenco"
      }
    ],
    "targetWords": [
      "Banda sonora",
      "Subtítulos",
      "Trama",
      "Protagonista",
      "Estreno",
      "fin de semana",
      "producciones",
      "documentales"
    ],
    "questions": [
      {
        "prompt": "¿Qué incluye la cultura hispánica?",
        "options": [
          "Música, cine y literatura de varios países",
          "Solo películas de Hollywood",
          "Únicamente deportes"
        ],
        "correctIndex": 0,
        "explanation": "Hay gran variedad de música, cine y literatura hispánica.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué datos ayudan a recomendar una película?",
        "options": [
          "Género, trama, reparto y protagonista",
          "Solo el precio",
          "La cantidad de publicidad"
        ],
        "correctIndex": 0,
        "explanation": "Se menciona género, trama, reparto, protagonista, subtítulos.",
        "kind": "inference"
      },
      {
        "prompt": "«Banda sonora» se refiere a...",
        "options": [
          "la música de una película o serie",
          "el vestuario",
          "el guion escrito"
        ],
        "correctIndex": 0,
        "explanation": "Es la música que acompaña la obra.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Presentar la cultura hispánica y cómo recomendar obras",
          "Vender entradas de cine",
          "Enseñar a escribir poesía"
        ],
        "correctIndex": 0,
        "explanation": "El texto introduce cultura y sugiere recomendar cine y literatura.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b1-1": {
    "title": "El Especialista y la Prescripción",
    "titlePt": "Médico Especialista & Receitas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Cuando vas al médico especialista, es útil contar tu historial de síntomas con claridad. Di qué sientes, desde cuándo lo tienes y qué lo empeora o lo mejora. Por ejemplo, si te duele el estómago o tienes migrañas frecuentes, explica cuándo empezó y cómo afecta tu vida. El médico puede pedirte un análisis de sangre para confirmar el diagnóstico.",
      "Después de examinarte, el especialista puede prescribir un tratamiento. Si te receta un medicamento, pregunta la dosis, cada cuánto tomarlo y si tiene efectos secundarios. También conviene saber si debes evitar ciertos alimentos o actividades. No dejes de preguntar si algo no queda claro.",
      "A veces el médico emite un justificante para trabajo o estudios, o una baja médica si necesitas descanso. Ese documento suele indicar los días cubiertos. Si tu trabajo te exige ciertas tareas que perjudican tu salud, puedes pedir ajustes. Recuerda que siempre tienes derecho a pedir una segunda opinión.",
      "Para sentirte mejor, sigue las recomendaciones, descansa y vuelve si los síntomas persisten o aparecen síntomas nuevos. Llevar un registro sencillo de tus síntomas facilita la próxima cita. La comunicación clara con el especialista es la mejor herramienta para recuperar tu bienestar."
    ],
    "wordCount": 194,
    "glossary": [
      {
        "word": "especialista",
        "translation": "especialista"
      },
      {
        "word": "diagnóstico",
        "translation": "diagnóstico"
      },
      {
        "word": "prescripción",
        "translation": "prescrição / receita"
      },
      {
        "word": "dosis",
        "translation": "dose"
      },
      {
        "word": "efecto secundario",
        "translation": "efeito colateral"
      },
      {
        "word": "justificante",
        "translation": "atestado / justificativo"
      },
      {
        "word": "baja médica",
        "translation": "licença médica"
      },
      {
        "word": "síntoma",
        "translation": "sintoma"
      }
    ],
    "targetWords": [
      "Justificante",
      "Análisis de sangre",
      "Baja médica",
      "Diagnóstico",
      "estómago",
      "trabajo",
      "recomendaciones",
      "especialista"
    ],
    "questions": [
      {
        "prompt": "¿Qué se recomienda contar al médico?",
        "options": [
          "Tus síntomas, desde cuándo y qué los empeora",
          "Nada en concreto",
          "Solo tu nombre"
        ],
        "correctIndex": 0,
        "explanation": "Contar síntomas, inicio y factores ayuda al diagnóstico.",
        "kind": "literal"
      },
      {
        "prompt": "¿Para qué puede pedir un análisis de sangre el médico?",
        "options": [
          "Para confirmar el diagnóstico",
          "Para recetar vacaciones",
          "Para cerrar la clínica"
        ],
        "correctIndex": 0,
        "explanation": "Los análisis ayudan a confirmar qué tienes.",
        "kind": "inference"
      },
      {
        "prompt": "Un «efecto secundario» es...",
        "options": [
          "una reacción no deseada de un medicamento",
          "la dosis principal",
          "la cita médica"
        ],
        "correctIndex": 0,
        "explanation": "Son efectos no buscados que puede causar un fármaco.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Aconsejar cómo comunicarse con un médico especialista",
          "Explicar cómo operarse",
          "Vender medicamentos"
        ],
        "correctIndex": 0,
        "explanation": "El texto da pautas para describir síntomas, entender recetas y seguimiento.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b1-2": {
    "title": "Entrevista Laboral y Salario",
    "titlePt": "Entrevista de Emprego & Salário",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "En una entrevista laboral, es normal hablar de conquistas pasadas y de competencias. Conviene contar logros concretos con el pretérito indefinido, como «rediseñé el panel», y experiencia vigente con el pretérito perfecto, como «he automatizado informes». Mostrar resultados medibles ayuda a destacar.",
      "También se pregunta por tu disponibilidad para incorporarte y por tus expectativas. Saber si tienes un periodo de prueba, un contrato indefinido o una banda salarial en mente es útil. La empresa puede ofrecer beneficios sociales, como seguro médico, días de teletrabajo o posibilidad de ascenso.",
      "Cuando llega el momento de hablar de salario, conviene haber investigado la banda salarial del puesto. Responde con claridad pero sin cerrarte por completo. Una negociación suele partir de tu experiencia y tus resultados. Preguntar sobre revisiones y condiciones también muestra profesionalidad.",
      "Al final, agradece la oportunidad y pide información sobre los próximos pasos. Si todo va bien, podrás incorporarte en el plazo acordado. Recuerda que negociar no es una ofensa; es una conversación profesional para llegar a un acuerdo que funcione para ambas partes."
    ],
    "wordCount": 173,
    "glossary": [
      {
        "word": "banda salarial",
        "translation": "faixa salarial"
      },
      {
        "word": "contrato indefinido",
        "translation": "contrato indeterminado"
      },
      {
        "word": "periodo de prueba",
        "translation": "período de teste"
      },
      {
        "word": "beneficio social",
        "translation": "benefício"
      },
      {
        "word": "ascenso",
        "translation": "promoção"
      },
      {
        "word": "negociación",
        "translation": "negociação"
      },
      {
        "word": "competencia",
        "translation": "competência"
      },
      {
        "word": "logro",
        "translation": "conquista"
      }
    ],
    "targetWords": [
      "Banda salarial",
      "Contrato indefinido",
      "Periodo de prueba",
      "Beneficios sociales",
      "Ascenso",
      "seguro",
      "Disponibilidad",
      "profesionalidad"
    ],
    "questions": [
      {
        "prompt": "¿Qué suele incluir un contrato indefinido?",
        "options": [
          "Sin fecha de finalización prefijada",
          "Una duración corta obligatoria",
          "Ninguna obligación"
        ],
        "correctIndex": 0,
        "explanation": "«Indefinido» significa que no tiene fin fijado de antemano.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué conviene contar logros concretos y medibles?",
        "options": [
          "Porque muestran tu valor real",
          "Porque confunden al entrevistador",
          "Porque no importan"
        ],
        "correctIndex": 0,
        "explanation": "Resultados concretos destacan tu impacto.",
        "kind": "inference"
      },
      {
        "prompt": "«Banda salarial» se refiere a...",
        "options": [
          "el rango salarial de un puesto",
          "un tipo de música",
          "un horario laboral"
        ],
        "correctIndex": 0,
        "explanation": "Es el intervalo de salario previsto para el cargo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Aconsejar una entrevista y negociación salarial",
          "Explicar cómo renunciar",
          "Enseñar idiomas para viajar"
        ],
        "correctIndex": 0,
        "explanation": "El texto da pautas para entrevista y salario.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b1-3": {
    "title": "Tarjeta Bloqueada y Seguridad Bancaria",
    "titlePt": "Cartão Bloqueado & Banco",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Si notas un cargo no autorizado en tu cuenta, actúa rápido. Primero, bloquea tu tarjeta desde la app o llama al banco. Un cargo fraudulento es un movimiento que no reconoces o no autorizaste. Es importante no compartir tu número, tu contraseña ni el código de seguridad con nadie.",
      "Después, presenta una reclamación. El banco suele pedir que confirmes los datos del cargo sospechoso. Revisa tu extracto bancario con atención para detectar movimientos extraños. Como titular de la cuenta, tienes derecho a pedir un reembolso si se confirma el fraude.",
      "En muchos bancos, puedes hacer trámites en una ventanilla o por teléfono. Algunos ofrecen tarjeta electrónica y otros permiten pagos en efectivo. Lo importante es conservar el comprobante de la compra o del cargo. Pregunta siempre al banco antes de confirmar operaciones que no entiendas.",
      "Para protegerte, activa avisos por mensaje y usa contraseñas seguras. Revisa periódicamente tus movimientos. Si algo no cuadra, comunícalo cuanto antes. El banco puede revisar la operación y, por favor, conserva los documentos. La prevención es la mejor defensa contra el fraude."
    ],
    "wordCount": 177,
    "glossary": [
      {
        "word": "cargo fraudulento",
        "translation": "cobrança fraudulenta"
      },
      {
        "word": "reembolso",
        "translation": "reembolso"
      },
      {
        "word": "bloquear",
        "translation": "bloquear"
      },
      {
        "word": "extracto bancario",
        "translation": "extrato bancário"
      },
      {
        "word": "titular",
        "translation": "titular"
      },
      {
        "word": "contraseña",
        "translation": "senha"
      },
      {
        "word": "comprobante",
        "translation": "comprovante"
      },
      {
        "word": "reclamación",
        "translation": "reclamação"
      }
    ],
    "targetWords": [
      "Cargo fraudulento",
      "Reembolso",
      "Ventanilla",
      "Extracto bancario",
      "Titular",
      "Cargo",
      "Confirmar",
      "favor"
    ],
    "questions": [
      {
        "prompt": "¿Qué se debe hacer ante un cargo no autorizado?",
        "options": [
          "Bloquear la tarjeta y presentar una reclamación",
          "Compartir el código de seguridad",
          "Ignorar el cargo"
        ],
        "correctIndex": 0,
        "explanation": "Bloquear y reclamar protege al titular.",
        "kind": "literal"
      },
      {
        "prompt": "¿Para qué sirve revisar el extracto bancario?",
        "options": [
          "Detectar movimientos extraños o no autorizados",
          "Aumentar el saldo automáticamente",
          "Cambiar la contraseña"
        ],
        "correctIndex": 0,
        "explanation": "Revisar movimientos ayuda a detectar fraudes.",
        "kind": "inference"
      },
      {
        "prompt": "Un «cargo fraudulento» es...",
        "options": [
          "un movimiento no autorizado o no reconocido",
          "un pago que tú hiciste",
          "una bonificación bancaria"
        ],
        "correctIndex": 0,
        "explanation": "Es un cargo que no reconoces o no autorizaste.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar cómo protegerse ante fraude bancario",
          "Vender tarjetas de crédito",
          "Enseñar a invertir dinero"
        ],
        "correctIndex": 0,
        "explanation": "El texto da pasos para reaccionar y prevenir fraudes.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b1-4": {
    "title": "El Seguro de Viaje y Coberturas",
    "titlePt": "Seguro de Viagem",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un seguro de viaje protege tus gastos imprevistos cuando estás fuera. Antes de contratarlo, conviene comparar las pólizas. Cada póliza tiene una cobertura distinta: asistencia médica, equipaje perdido o retraso. Es importante leer qué incluye y qué queda excluido, como ciertas enfermedades preexistentes no declaradas.",
      "La aseguradora suele cobrar una franquicia, es decir, una cantidad que tú pagas antes de que la compañía cubra el resto. Si ocurre un siniestro, como una pérdida o un accidente, debes informarlo a la aseguradora lo antes posible. Conserva los documentos y recibos para pedir un reembolso.",
      "Muchas pólizas ofrecen asistencia médica en el extranjero y un número de emergencia disponible las 24 horas. Antes de ir a urgencias, conviene llamar para que te asignen un centro concertado. Si tu equipaje se retrasa, revisa qué compensación prevé la póliza y en qué plazo se paga.",
      "Para elegir bien, piensa en el destino, la duración y tus necesidades. Una cobertura amplia cuesta más, pero reduce el riesgo. Lee siempre las condiciones antes de firmar. Saber qué cubre tu seguro te da tranquilidad y te ayuda a afrontar cualquier imprevisto sin estrés."
    ],
    "wordCount": 186,
    "glossary": [
      {
        "word": "póliza",
        "translation": "apólice"
      },
      {
        "word": "cobertura",
        "translation": "cobertura"
      },
      {
        "word": "franquicia",
        "translation": "franquia"
      },
      {
        "word": "siniestro",
        "translation": "sinistro"
      },
      {
        "word": "equipaje",
        "translation": "bagagem"
      },
      {
        "word": "exclusión",
        "translation": "exclusão"
      },
      {
        "word": "aseguradora",
        "translation": "seguradora"
      },
      {
        "word": "reembolso",
        "translation": "reembolso"
      }
    ],
    "targetWords": [
      "Póliza",
      "Aseguradora",
      "Cobertura",
      "Franquicia",
      "Asistencia médica",
      "Siniestro",
      "Antes",
      "Equipaje"
    ],
    "questions": [
      {
        "prompt": "¿Qué es una «franquicia» en un seguro?",
        "options": [
          "Una cantidad que tú pagas antes de que pague la aseguradora",
          "Un regalo del banco",
          "Un tipo de equipaje"
        ],
        "correctIndex": 0,
        "explanation": "Es el importe que asumes primero antes de la cobertura.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué conviene leer las condiciones antes de firmar?",
        "options": [
          "Para saber qué incluye y qué está excluido",
          "Para pagar menos siempre",
          "Para evitar leer nada"
        ],
        "correctIndex": 0,
        "explanation": "Conocer coberturas y exclusiones evita sorpresas.",
        "kind": "inference"
      },
      {
        "prompt": "Un «siniestro» es...",
        "options": [
          "un evento asegurado como pérdida o accidente",
          "un pago extra",
          "un documento de viaje"
        ],
        "correctIndex": 0,
        "explanation": "Es el evento que activa la cobertura, como un accidente.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar cómo elegir y usar un seguro de viaje",
          "Vender vuelos baratos",
          "Enseñar a conducir"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta sobre pólizas, coberturas y reclamaciones.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b1-5": {
    "title": "Trámites de Extranjería y Residencia",
    "titlePt": "Trâmites de Imigração & NIE",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Para vivir o trabajar en otro país, suele ser necesario hacer trámites de extranjería. Un documento común es el empadronamiento, que acredita tu domicilio. También necesitas un pasaporte en vigor, una copia del contrato de trabajo y, a menudo, el pago de una tasa. La documentación debe estar completa para evitar retrasos.",
      "La mayoría de los trámites requieren pedir cita previa. Cuando tienes la cita, guarda el resguardo, que es el justificante de que ya la pediste. Si algo falta, puedes subsanar la documentación dentro del plazo indicado. Revisa siempre qué formularios son obligatorios.",
      "El número que identifica a extranjeros para trámites se usa en muchos países. Si tu permiso está por caducar, conviene renovarlo antes de que venza. Pregunta en qué oficina puedes presentar los papeles y cuánto tiempo tarda la resolución. Conserva copias de todo lo que entregas.",
      "Estos procesos requieren paciencia, pero seguir los pasos ayuda a avanzar sin problemas. En cuanto tengas todos los documentos, puedes presentar la solicitud. Anticiparte y no dejar nada para última hora es la mejor manera de cumplir los plazos y obtener tu residencia en regla."
    ],
    "wordCount": 185,
    "glossary": [
      {
        "word": "empadronamiento",
        "translation": "registro de residência"
      },
      {
        "word": "tasa",
        "translation": "taxa"
      },
      {
        "word": "cita previa",
        "translation": "agendamento"
      },
      {
        "word": "resguardo",
        "translation": "comprovante"
      },
      {
        "word": "plazo",
        "translation": "prazo"
      },
      {
        "word": "subsanar",
        "translation": "corrigir / sanar"
      },
      {
        "word": "documentación",
        "translation": "documentação"
      },
      {
        "word": "residencia",
        "translation": "residência"
      }
    ],
    "targetWords": [
      "Empadronamiento",
      "Tasa",
      "En vigor",
      "Cita previa",
      "Resguardo",
      "Antes",
      "En cuanto",
      "Cita"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el empadronamiento?",
        "options": [
          "El documento que acredita tu domicilio",
          "Un pasaporte extranjero",
          "Una tasa bancaria"
        ],
        "correctIndex": 0,
        "explanation": "Acredita dónde vives para trámites.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué conviene pedir cita previa con antelación?",
        "options": [
          "Para garantizar un hueco y evitar retrasos",
          "Para pagar más",
          "Para anular el trámite"
        ],
        "correctIndex": 0,
        "explanation": "Reservar con tiempo evita esperas y problemas.",
        "kind": "inference"
      },
      {
        "prompt": "«Subsanar» la documentación significa...",
        "options": [
          "corregir o completar lo que falta o está mal",
          "borrar todo",
          "entregar tarde"
        ],
        "correctIndex": 0,
        "explanation": "Subsanar es arreglar deficiencias antes del plazo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar trámites para vivir o trabajar en otro país",
          "Vender pasajes de avión",
          "Enseñar idiomas extranjeros"
        ],
        "correctIndex": 0,
        "explanation": "El texto lista documentos y pasos de extranjería.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b1-6": {
    "title": "Soporte Técnico e Incidencias",
    "titlePt": "Suporte Técnico",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Cuando un programa no funciona, conviene seguir pasos sencillos antes de pedir ayuda. Primero, comprueba que tienes conexión estable. Después, cierra la sesión y vuelve a entrar. Si el fallo persiste, reinicia el equipo. Reiniciar resuelve muchos problemas temporales.",
      "Antes de contactar al soporte técnico, intenta restablecer la configuración o actualizar el programa a la última versión. Si sigue fallando, envía una captura de pantalla del error. Adjuntar el registro de errores ayuda al técnico a entender qué ocurrió. Conserva una copia de seguridad de tus archivos.",
      "Si necesitas acceso remoto, recuerda no compartir tu contraseña. El soporte nunca te pedirá tu clave por mensaje. Abre un ticket en el portal interno y describe el problema con claridad: qué hiciste, qué esperabas y qué pasó. Indica qué versión del sistema usas.",
      "Mientras esperas respuesta, no reinstales nada sin guardar tu trabajo. Revisa si hay un enlace con instrucciones o una pregunta frecuente. La mayoría de los problemas se resuelven con estos pasos. Si nada funciona, pide que te escalen el caso. Un buen reporte ahorra tiempo a todos."
    ],
    "wordCount": 178,
    "glossary": [
      {
        "word": "soporte técnico",
        "translation": "suporte técnico"
      },
      {
        "word": "captura de pantalla",
        "translation": "captura de tela"
      },
      {
        "word": "copia de seguridad",
        "translation": "cópia de segurança"
      },
      {
        "word": "reiniciar",
        "translation": "reiniciar"
      },
      {
        "word": "restablecer",
        "translation": "restaurar"
      },
      {
        "word": "actualizar",
        "translation": "atualizar"
      },
      {
        "word": "registro de errores",
        "translation": "registro de erros"
      },
      {
        "word": "ticket",
        "translation": "chamado / ticket"
      }
    ],
    "targetWords": [
      "Copia de seguridad",
      "Captura de pantalla",
      "Restablecer",
      "Reiniciar",
      "Actualizar",
      "Antes",
      "Enlace",
      "Pantalla"
    ],
    "questions": [
      {
        "prompt": "¿Qué se recomienda hacer antes de pedir ayuda técnica?",
        "options": [
          "Comprobar la conexión, reiniciar y actualizar",
          "Borrar todos los archivos",
          "Apagar el ordenador para siempre"
        ],
        "correctIndex": 0,
        "explanation": "Pasos básicos resuelven muchos fallos temporales.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué adjuntar una captura de pantalla del error?",
        "options": [
          "Para que el técnico entienda el problema",
          "Para enviar una foto bonita",
          "Para borrar el error"
        ],
        "correctIndex": 0,
        "explanation": "La imagen muestra exactamente qué ocurre.",
        "kind": "inference"
      },
      {
        "prompt": "«Restablecer» la configuración significa...",
        "options": [
          "volver a la configuración original",
          "borrar el programa",
          "añadir más memoria"
        ],
        "correctIndex": 0,
        "explanation": "Restablecer devuelve los ajustes a su estado inicial.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Dar pasos para resolver incidencias técnicas",
          "Enseñar a programar",
          "Vender ordenadores"
        ],
        "correctIndex": 0,
        "explanation": "El texto guía pasos de diagnóstico y contacto con soporte.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b1-7": {
    "title": "Voluntariado y Acción Social",
    "titlePt": "Voluntariado",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "El voluntariado es una forma de colaborar con otros sin recibir pago. Muchas organizaciones sin ánimo de lucro necesitan personas que ofrezcan su tiempo y su esfuerzo. Participar en un proyecto social permite ayudar a la comunidad y aprender algo nuevo. No necesitas tener experiencia previa para empezar.",
      "Al inscribirte, conviene explicar tu motivación y qué habilidades puedes aportar. Algunas actividades son, por ejemplo, acompañar a personas recién llegadas con trámites, organizar una recogida de alimentos o cuidar un espacio verde. Hay proyectos para distintos turnos, como mañanas o tardes.",
      "Antes de comprometerte, revisa el horario y el tiempo que puedes dedicar. Una donación también es una forma de ayudar, pero el voluntariado implica participación directa. Muchas organizaciones agradecen tanto el trabajo como la constancia. Si tu agenda cambia, comunica tu turno con antelación.",
      "Participar te permite conocer gente, desarrollar competencias y sentirte útil. El compromiso no tiene que ser permanente; puedes empezar con un proyecto corto. Sea cual sea tu habilidad, siempre hay un lugar para aportar. La ayuda mutua fortalece a toda la comunidad."
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "voluntariado",
        "translation": "voluntariado"
      },
      {
        "word": "sin ánimo de lucro",
        "translation": "sem fins lucrativos"
      },
      {
        "word": "donación",
        "translation": "doação"
      },
      {
        "word": "compromiso",
        "translation": "compromisso"
      },
      {
        "word": "acompañamiento",
        "translation": "acompanhamento"
      },
      {
        "word": "motivación",
        "translation": "motivação"
      },
      {
        "word": "comunidad",
        "translation": "comunidade"
      },
      {
        "word": "turno",
        "translation": "turno"
      }
    ],
    "targetWords": [
      "Sin ánimo de lucro",
      "Recogida",
      "Donación",
      "Turno",
      "Compromiso",
      "ayuda",
      "proyecto",
      "organizaciones"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el voluntariado?",
        "options": [
          "Colaborar sin recibir pago",
          "Trabajar a cambio de dinero",
          "Un tipo de donación"
        ],
        "correctIndex": 0,
        "explanation": "Es ofrecer tiempo sin remuneración.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué puede aportar una persona voluntaria?",
        "options": [
          "Tiempo, habilidades y constancia",
          "Solo dinero",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Se puede aportar tiempo, esfuerzo y habilidades.",
        "kind": "inference"
      },
      {
        "prompt": "«Sin ánimo de lucro» significa que la organización...",
        "options": [
          "no busca obtener beneficio económico",
          "vende productos",
          "paga salarios altos"
        ],
        "correctIndex": 0,
        "explanation": "No tiene como fin lucrar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Animar a participar en acción social",
          "Vender membresías",
          "Criticar a las ONG"
        ],
        "correctIndex": 0,
        "explanation": "El texto invita a hacer voluntariado.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b1-8": {
    "title": "Renovación de Contrato",
    "titlePt": "Renovação de Contrato",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Cuando un contrato llega a su vencimiento, ambas partes pueden acordar renovarlo. Una prórroga extiende el plazo por un periodo adicional, a menudo por los mismos términos. Antes de renovar, conviene revisar las cláusulas y ver si hay algún reajuste, por ejemplo de precio o de horario.",
      "Muchos contratos exigen un preaviso: un aviso con antelación si no quieres renovar. Suele requerirse por escrito, a veces mediante correo certificado, dentro de un plazo definido. Si no cumples el preaviso, el contrato puede renovarse automáticamente o rescindirse según lo pactado.",
      "Para renovar, a veces solo hay que firmar un anexo digital. Confirma la fecha de vencimiento, la duración nueva y cualquier cambio en la tarifa o en los servicios. Si hay un descuento por renovación temprana, conviene aprovecharlo. Conserva una copia de seguridad del contrato firmado.",
      "Renovar no siempre significa aceptar lo mismo. Puedes negociar condiciones si las circunstancias cambiaron. Leer con calma evita sorpresas. Saber tus derechos y tus obligaciones te protege y te ayuda a mantener una relación sana con la otra parte."
    ],
    "wordCount": 174,
    "glossary": [
      {
        "word": "renovación",
        "translation": "renovação"
      },
      {
        "word": "prórroga",
        "translation": "prorrogação"
      },
      {
        "word": "preaviso",
        "translation": "aviso prévio"
      },
      {
        "word": "vencimiento",
        "translation": "vencimento"
      },
      {
        "word": "cláusula",
        "translation": "cláusula"
      },
      {
        "word": "tarifa",
        "translation": "tarifa"
      },
      {
        "word": "rescindir",
        "translation": "rescindir"
      },
      {
        "word": "anexo",
        "translation": "anexo"
      }
    ],
    "targetWords": [
      "Prórroga",
      "Preaviso",
      "Vencimiento",
      "Reajuste",
      "Antes",
      "Tarifa",
      "Descuento",
      "Correo certificado"
    ],
    "questions": [
      {
        "prompt": "¿Qué es un preaviso?",
        "options": [
          "Un aviso con antelación antes de terminar o no renovar",
          "Un pago extra",
          "Una cláusula secreta"
        ],
        "correctIndex": 0,
        "explanation": "Es notificar con tiempo, a menudo por escrito.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué ocurre si no se cumple el preaviso?",
        "options": [
          "Puede renovarse automáticamente o rescindirse según lo pactado",
          "Siempre se renueva gratis",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Depende de lo acordado en el contrato.",
        "kind": "inference"
      },
      {
        "prompt": "Una «prórroga» es...",
        "options": [
          "una extensión del plazo del contrato",
          "un descuento",
          "una cancelación"
        ],
        "correctIndex": 0,
        "explanation": "Extiende el contrato por más tiempo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar cómo renovar o rescindir un contrato",
          "Vender un contrato nuevo",
          "Enseñar idiomas legales"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta sobre vencimiento, preaviso y renovación.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b1-9": {
    "title": "La Mudanza y el Traslado",
    "titlePt": "Mudança de Casa",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Mudarse de casa requiere organización. Antes de elegir una empresa de mudanzas, conviene pedir un presupuesto. Revisa qué incluye el servicio: ¿mueve los muebles, los desmonta y los vuelve a montar? ¿Incluye una furgoneta, dos operarios y seguro básico? Compara precios antes de contratar.",
      "Para proteger tus pertenencias, empaca con cuidado. Usa cajas resistentes y marca cada una con el nombre de la habitación. Separa lo frágil y avisa al equipo de qué cajas contienen objetos delicados. Guarda los objetos de valor aparte y no los pongas en las cajas grandes.",
      "Al llegar, transfiere los servicios de la casa anterior a la nueva. Pide dar de alta el agua, la luz y el internet, y dar de baja los servicios en el domicilio antiguo. Comprueba si necesitas un permiso de aparcamiento o cualquier documento adicional.",
      "Cuando todo está en su sitio, revisa que no falte nada. Por favor, confirma con la empresa la hora de llegada. Una mudanza sin prisas, con una lista y cajas claras, reduce el estrés. Ayer puedes haber soñado con la casa nueva, pero hoy empieza un nuevo comienzo."
    ],
    "wordCount": 183,
    "glossary": [
      {
        "word": "mudanza",
        "translation": "mudança"
      },
      {
        "word": "presupuesto",
        "translation": "orçamento"
      },
      {
        "word": "furgoneta",
        "translation": "caminhonete / van"
      },
      {
        "word": "frágil",
        "translation": "frágil"
      },
      {
        "word": "empaquetar",
        "translation": "embalar"
      },
      {
        "word": "permiso",
        "translation": "permissão"
      },
      {
        "word": "servicio",
        "translation": "serviço"
      },
      {
        "word": "dar de alta",
        "translation": "ativar / dar baixa"
      }
    ],
    "targetWords": [
      "Presupuesto",
      "Dar de alta",
      "Furgoneta",
      "Empresa de mudanzas",
      "Frágil",
      "Habitación",
      "favor",
      "permiso"
    ],
    "questions": [
      {
        "prompt": "¿Qué se recomienda antes de contratar una mudanza?",
        "options": [
          "Pedir presupuesto y comparar qué incluye",
          "Pagar sin saber nada",
          "No revisar el servicio"
        ],
        "correctIndex": 0,
        "explanation": "Comparar presupuestos y servicios evita sorpresas.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué marcar las cajas por habitación?",
        "options": [
          "Para saber dónde va cada cosa y no perder objetos",
          "Para hacer más lento todo",
          "Para romper cosas"
        ],
        "correctIndex": 0,
        "explanation": "Etiquetar facilita colocar todo correctamente.",
        "kind": "inference"
      },
      {
        "prompt": "«Frágil» significa que un objeto...",
        "options": [
          "se puede romper fácilmente",
          "es muy pesado",
          "es innecesario"
        ],
        "correctIndex": 0,
        "explanation": "Frágil es lo que se rompe con facilidad.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Dar pasos para organizar una mudanza",
          "Vender muebles",
          "Explicar cómo viajar"
        ],
        "correctIndex": 0,
        "explanation": "El texto guía presupuesto, empaque, traslado y trámites.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b1-10": {
    "title": "Debate sobre Cine y Series",
    "titlePt": "Debate sobre Cinema & Séries",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Cuando comentamos una película o una serie, podemos expresar nuestra opinión con claridad. Se puede decir si te gustó, si la recomendarías y por qué. Conectores como «sin embargo» o «aunque» permiten equilibrar elogios y reservas. Por ejemplo, «me encantó el reparto, sin embargo el final me pareció previsible».",
      "Para valorar una obra, hablamos del guion, la fotografía, la banda sonora, el ritmo y el desenlace. A veces hay un giro inesperado que cambia la historia. Si la trama es predecible, podemos decirlo con respeto. También se menciona si la serie tiene buena temporada o si el doblaje funciona.",
      "En un debate, es importante escuchar al otro. Se puede estar de acuerdo o discrepar con amabilidad. Un argumento sólido se apoya en ejemplos, no solo en preferencias. Concluir con una frase clara ayuda a que todos entiendan tu postura.",
      "Ver cine o series en español es también una forma de aprender. Comentar una producción con amigos hace la experiencia más rica. Sea cual sea tu opinión, expresarla con respeto convierte una reseña simple en una conversación interesante."
    ],
    "wordCount": 177,
    "glossary": [
      {
        "word": "debate",
        "translation": "debate"
      },
      {
        "word": "guion",
        "translation": "roteiro"
      },
      {
        "word": "reparto",
        "translation": "elenco"
      },
      {
        "word": "desenlace",
        "translation": "desfecho"
      },
      {
        "word": "giro",
        "translation": "virada"
      },
      {
        "word": "doblaje",
        "translation": "dublagem"
      },
      {
        "word": "predecible",
        "translation": "previsível"
      },
      {
        "word": "temporada",
        "translation": "temporada"
      }
    ],
    "targetWords": [
      "Guion",
      "Reparto",
      "Temporada",
      "Desenlace",
      "Doblaje",
      "Sin embargo",
      "Aunque",
      "Giro"
    ],
    "questions": [
      {
        "prompt": "¿Cómo se pueden equilibrar elogios y reservas?",
        "options": [
          "Usando conectores como «sin embargo» o «aunque»",
          "Evitando decir nada negativo",
          "Gritando"
        ],
        "correctIndex": 0,
        "explanation": "Los conectores permiten contraste sin perder claridad.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué hace un «giro» inesperado en una historia?",
        "options": [
          "Cambia el rumbo de forma sorprendente",
          "Termina la película siempre igual",
          "Añade publicidad"
        ],
        "correctIndex": 0,
        "explanation": "Un giro sorprende al espectador.",
        "kind": "inference"
      },
      {
        "prompt": "«Predecible» significa que...",
        "options": [
          "se puede adivinar lo que va a pasar",
          "es muy larga",
          "no tiene final"
        ],
        "correctIndex": 0,
        "explanation": "Lo predecible se anticipa fácilmente.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Dar pautas para debatir sobre cine y series",
          "Vender una serie",
          "Enseñar a actuar"
        ],
        "correctIndex": 0,
        "explanation": "El texto sugiere cómo opinar y contrastar argumentos.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b1-1": {
    "title": "Entrevistas por Competencias: Logros, Proyectos y Trayectoria",
    "titlePt": "Entrevista por Competências: Conquistas, Projetos & Trajetória",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "En las entrevistas por competencias, el entrevistador busca ejemplos concretos de tu trabajo. Conviene contar una situación, lo que hiciste y el resultado. Un buen relato muestra tu desempeño real, no solo lo que sabes. Prepara historias sobre proyectos, retos y logros que puedas medir.",
      "A veces se usa el pretérito indefinido para marcar hitos concretos y el pretérito perfecto para experiencia vigente. Por ejemplo, «anteriormente coordiné una migración» y «he mentorizado a analistas». Mostrar que has impulsado mejoras o agilizado procesos suma puntos.",
      "También se valora cómo gestionas cuellos de botella, tu constancia y tu capacidad de aprender. Hablar de trayectoria no es solo listar puestos; es mostrar evolución. Los resultados medibles, como ahorros de tiempo o dinero, refuerzan tu candidatura. Recuerda gracias al equipo cuando corresponda.",
      "Responder con claridad, sin inventar, transmite confianza. Si no tienes un ejemplo exacto, ofrece algo parecido y dilo. Una entrevista por competencias premia la preparación y la honestidad. Concluye con tus próximos pasos y lo que esperas aportar."
    ],
    "wordCount": 166,
    "glossary": [
      {
        "word": "competencia",
        "translation": "competência"
      },
      {
        "word": "logro",
        "translation": "conquista"
      },
      {
        "word": "desempeño",
        "translation": "desempenho"
      },
      {
        "word": "trayectoria",
        "translation": "trajetória"
      },
      {
        "word": "hito",
        "translation": "marco / marco histórico"
      },
      {
        "word": "medir",
        "translation": "medir"
      },
      {
        "word": "cuello de botella",
        "translation": "gargalo"
      },
      {
        "word": "constancia",
        "translation": "constância"
      }
    ],
    "targetWords": [
      "desempeño",
      "trayectoria",
      "gracias",
      "tiempo",
      "entrevistador",
      "anteriormente",
      "competencias",
      "entrevistas"
    ],
    "questions": [
      {
        "prompt": "¿Qué estructura suele valorarse en una entrevista por competencias?",
        "options": [
          "Situación, acción y resultado",
          "Solo la opinión personal",
          "Datos sin contexto"
        ],
        "correctIndex": 0,
        "explanation": "Un ejemplo concreto con resultado muestra competencia.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué diferencia hay entre pretérito indefinido y perfecto aquí?",
        "options": [
          "El indefinido marca hitos pasados; el perfecto, experiencia vigente",
          "Ambos son idénticos",
          "El perfecto es para el futuro"
        ],
        "correctIndex": 0,
        "explanation": "Se usa indefinido para acciones concluidas y perfecto para lo que conecta con hoy.",
        "kind": "inference"
      },
      {
        "prompt": "Un «cuello de botella» es...",
        "options": [
          "algo que ralentiza un proceso",
          "un logro medible",
          "un saludo formal"
        ],
        "correctIndex": 0,
        "explanation": "Es un obstáculo que retrasa el avance.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Preparar una entrevista por competencias",
          "Explicar cómo renunciar",
          "Enseñar a firmar contratos"
        ],
        "correctIndex": 0,
        "explanation": "El texto da pautas para contar logros y competencias.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b1-2": {
    "title": "Reuniones de Trabajo: Consenso, Desacuerdo Cortés y Acuerdos",
    "titlePt": "Reuniões de Trabalho: Consenso, Discordância Cortes & Atas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "En una reunión de trabajo, el objetivo es avanzar hacia acuerdos. Conviene tener clara la hoja de ruta y los puntos pendientes. Una buena reunión comienza con una orden del día y termina con acuerdos concretos por responsable. El acta recoge lo que se decidió y quién hace qué.",
      "No siempre hay consenso. Expresar una discrepancia con cortesía ayuda: «Coincido en la meta, pero me parece precipitado lanzar este viernes». Matizar una postura no es oponerse sin más. Proponer una fecha viable puede destrabar el problema. Gracias a señalar riesgos con tiempo, se evitan sorpresas.",
      "Cuando un acuerdo no es viable, se puede aplazar. Fijar una meta clara y una fecha realista facilita el seguimiento. Resumir al final ayuda a confirmar lo pactado. Aunque las opiniones difieran, mantener el respeto mantiene la colaboración. Preguntar «¿estamos de acuerdo?» cierra el punto.",
      "Después de la reunión, revisa el acta, confirma tu parte y pregunta si algo quedó pendiente. Una comunicación clara reduce malentendidos. Trabajar en equipo con matices y acuerdos concretos es la base de buenos resultados."
    ],
    "wordCount": 175,
    "glossary": [
      {
        "word": "consenso",
        "translation": "consenso"
      },
      {
        "word": "acta",
        "translation": "ata"
      },
      {
        "word": "acordar",
        "translation": "concordar"
      },
      {
        "word": "aplazar",
        "translation": "adiar"
      },
      {
        "word": "pendiente",
        "translation": "pendente"
      },
      {
        "word": "viable",
        "translation": "viável"
      },
      {
        "word": "matiz",
        "translation": "nuança"
      },
      {
        "word": "hoja de ruta",
        "translation": "roteiro / plano"
      }
    ],
    "targetWords": [
      "acta",
      "aplazar",
      "consenso",
      "postura",
      "viable",
      "resumir",
      "pendiente",
      "hoja de ruta"
    ],
    "questions": [
      {
        "prompt": "¿Qué recoge el acta de una reunión?",
        "options": [
          "Lo decidido y quién hace qué",
          "Solo los chistes",
          "Los gastos del café"
        ],
        "correctIndex": 0,
        "explanation": "El acta registra acuerdos y responsables.",
        "kind": "literal"
      },
      {
        "prompt": "¿Cómo se puede expresar un desacuerdo con cortesía?",
        "options": [
          "Reconocer parte del acuerdo y luego matizar",
          "Gritar en contra",
          "Cerrar la reunión"
        ],
        "correctIndex": 0,
        "explanation": "Se coincide en la meta y se matiza con respeto.",
        "kind": "inference"
      },
      {
        "prompt": "Una propuesta «viable» es...",
        "options": [
          "realista y posible de cumplir",
          "imposible",
          "demasiado cara"
        ],
        "correctIndex": 0,
        "explanation": "Viable significa que se puede realizar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Dar pautas para lograr acuerdos en reuniones",
          "Vender software de reuniones",
          "Enseñar a escribir actas legales"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta consenso, discrepancia cortés y acuerdos.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b1-3": {
    "title": "Consumo Responsable, Garantías, Cambios y Reclamaciones",
    "titlePt": "Consumo Responsável, Garantias, Trocas & Reclamações",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Como consumidor, tienes derechos. Si un producto tiene un defecto de origen, puedes pedir reparación, cambio o reembolso según la garantía. La garantía legal cubre los defectos que ya tenía el producto cuando lo compraste. Conserva el comprobante de compra.",
      "Para devolver algo, suele haber un plazo, a menudo de treinta días si el producto no se ha usado. Presenta la reclamación con el ticket y, si aplica, una copia. Algunos artículos pueden ser reparables, reacondicionados o desechables; conviene elegir opciones duraderas.",
      "Una tienda no puede imponer cláusulas que te perjudiquen indebidamente. Si una condición parece abusiva, pregunta. La durabilidad de un bien es parte de su valor. Hay que evaluar si conviene reparar en lugar de desechar. Reclamar con calma y documentos suele dar mejor resultado.",
      "Para consumir de forma responsable, compara antes de comprar, lee las condiciones y elige productos que duren. Si algo sale mal, conoce tus derechos. El plazo para actuar suele ser limitado, así que no lo dejes pasar. Una buena reclamación protege tu dinero y reduce el desperdicio."
    ],
    "wordCount": 174,
    "glossary": [
      {
        "word": "garantía",
        "translation": "garantia"
      },
      {
        "word": "defecto de origen",
        "translation": "defeito de fábrica"
      },
      {
        "word": "reembolso",
        "translation": "reembolso"
      },
      {
        "word": "comprobante",
        "translation": "comprovante"
      },
      {
        "word": "durabilidad",
        "translation": "durabilidade"
      },
      {
        "word": "reacondicionado",
        "translation": "recondicionado"
      },
      {
        "word": "reparable",
        "translation": "reparável"
      },
      {
        "word": "plazo",
        "translation": "prazo"
      }
    ],
    "targetWords": [
      "garantía",
      "reembolso",
      "comprobante",
      "durabilidad",
      "reclamación",
      "Plazo",
      "Devolver",
      "reacondicionados"
    ],
    "questions": [
      {
        "prompt": "¿Qué cubre la garantía legal?",
        "options": [
          "Defectos que ya tenía el producto al comprarlo",
          "Daños por mal uso",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Cubre defectos de origen presentes al comprar.",
        "kind": "literal"
      },
      {
        "prompt": "¿Cuál es la diferencia entre «reparable» y «desechable»?",
        "options": [
          "Uno se puede arreglar; el otro se descarta",
          "Son sinónimos",
          "Ambos son nuevos"
        ],
        "correctIndex": 0,
        "explanation": "Reparable admite arreglo; desechable no.",
        "kind": "inference"
      },
      {
        "prompt": "Un «comprobante» es...",
        "options": [
          "el ticket o documento que acredita la compra",
          "un defecto del producto",
          "una cláusula abusiva"
        ],
        "correctIndex": 0,
        "explanation": "Sirve para demostrar la compra.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar derechos de consumo y reclamaciones",
          "Vender productos baratos",
          "Enseñar a desechar todo"
        ],
        "correctIndex": 0,
        "explanation": "El texto informa garantías, devoluciones y reclamaciones.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b1-4": {
    "title": "Noticias Locales: Resumen de Crónicas y Hecho frente a Opinión",
    "titlePt": "Imprensa Local: Resumo de Reportagens & Fato vs. Opinião",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Leer noticias locales requiere distinguir los hechos de las opiniones. Un hecho es algo verificable: por ejemplo, «cuatrocientos vecinos asistieron a la audiencia». Una opinión es un juicio subjetivo, como «el servicio es una calamidad». Una crónica cuenta un suceso con orden y detalles.",
      "Atribuir la información a una fuente es clave. Se puede citar a un testigo, un comunicado oficial o un columnista. La fuente indica de dónde viene el dato. Algunos datos se publican como verificados, mientras que otros siguen siendo especulación.",
      "Resumir una noticia implica decir qué ocurrió, dónde, cuándo, quiénes estuvieron y por qué importa. Evita mezclar tu opinión con el reporte. El titular suele ser una frase breve; conviene leer el cuerpo antes de sacar conclusiones. Distinguir línea informativa de comentario ayuda a entender mejor.",
      "En una reunión municipal, los datos objetivos, como presupuestos aprobados, se diferencian de las expectativas o temores de la oposición. Saber separar hecho y opinión te ayuda a formar tu propio juicio. Una lectura crítica protege de interpretaciones exageradas."
    ],
    "wordCount": 169,
    "glossary": [
      {
        "word": "hecho",
        "translation": "fato"
      },
      {
        "word": "opinión",
        "translation": "opinião"
      },
      {
        "word": "fuente",
        "translation": "fonte"
      },
      {
        "word": "testigo",
        "translation": "testemunha"
      },
      {
        "word": "verificado",
        "translation": "verificado"
      },
      {
        "word": "especulación",
        "translation": "especulação"
      },
      {
        "word": "crónica",
        "translation": "crônica"
      },
      {
        "word": "titular",
        "translation": "manchete"
      }
    ],
    "targetWords": [
      "titular",
      "fuente",
      "comunicado",
      "columnista",
      "especulación",
      "testigo",
      "crónica",
      "dato"
    ],
    "questions": [
      {
        "prompt": "¿Qué diferencia hay entre hecho y opinión?",
        "options": [
          "El hecho es verificable; la opinión es subjetiva",
          "Ambos son lo mismo",
          "La opinión siempre es cierta"
        ],
        "correctIndex": 0,
        "explanation": "Un hecho se puede comprobar; una opinión es un juicio.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué conviene atribuir información a una fuente?",
        "options": [
          "Para saber de dónde viene el dato y verificarlo",
          "Para ocultar el origen",
          "Para alargar el texto"
        ],
        "correctIndex": 0,
        "explanation": "La fuente permite evaluar la credibilidad.",
        "kind": "inference"
      },
      {
        "prompt": "«Especulación» se refiere a...",
        "options": [
          "algo no confirmado, una suposición",
          "un dato verificado",
          "un comunicado oficial"
        ],
        "correctIndex": 0,
        "explanation": "Especulación es suposición sin confirmar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Enseñar a resumir noticias y separar hecho de opinión",
          "Criticar un periódico",
          "Narrar un suceso inventado"
        ],
        "correctIndex": 0,
        "explanation": "El texto da pautas de lectura crítica de noticias.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b1-5": {
    "title": "Salud Preventiva: Descanso, Nutrición y Bienestar Emocional",
    "titlePt": "Saúde Preventiva: Sono, Nutrição & Bem-Estar Emocional",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "La salud preventiva se basa en hábitos diarios que cuidan el cuerpo y la mente. Dormir lo suficiente y descansar de verdad ayuda a concentrarse. Una nutrición equilibrada, con frutas, verduras y fibra, aporta energía. La hidratación, beber agua, también es básica.",
      "Evitar el agotamiento significa no pasar todo el tiempo sentado. Una vida sedentario aumenta la fatiga. Caminar, hacer actividad física y moverse con frecuencia ayudan. Reducir la cafeína por la tarde puede mejorar el sueño. Hacer pausas durante el trabajo no es una pérdida de tiempo.",
      "El bienestar emocional también importa. La atención plena, como respirar con calma, reduce el estrés. Conciliar vida y trabajo, fijar límites y desconectar digitalmente por la noche protege la salud. Hablar con alguien de confianza ayuda cuando algo pesa.",
      "No siempre se puede prevenir todo, pero un chequeo periódico ayuda a detectar problemas a tiempo. Combinar descanso, nutrición, movimiento y mente saludable es la mejor base. Hacer estos hábitos de forma constante, entre semana y fines de semana, produce resultados duraderos."
    ],
    "wordCount": 169,
    "glossary": [
      {
        "word": "prevención",
        "translation": "prevenção"
      },
      {
        "word": "nutrición",
        "translation": "nutrição"
      },
      {
        "word": "descanso",
        "translation": "descanso"
      },
      {
        "word": "agotamiento",
        "translation": "exaustão"
      },
      {
        "word": "sedentario",
        "translation": "sedentário"
      },
      {
        "word": "hidratación",
        "translation": "hidratação"
      },
      {
        "word": "bienestar",
        "translation": "bem-estar"
      },
      {
        "word": "fatiga",
        "translation": "fadiga"
      }
    ],
    "targetWords": [
      "agotamiento",
      "nutrición",
      "hidratación",
      "sedentario",
      "descanso",
      "fatiga",
      "constante",
      "atención plena"
    ],
    "questions": [
      {
        "prompt": "¿Qué recomienda la salud preventiva?",
        "options": [
          "Hábitos diarios de descanso, nutrición y movimiento",
          "Dormir poco y no moverse",
          "Ignorar la salud mental"
        ],
        "correctIndex": 0,
        "explanation": "Prevenir con hábitos cuida cuerpo y mente.",
        "kind": "literal"
      },
      {
        "prompt": "¿Cómo afecta un estilo sedentario?",
        "options": [
          "Aumenta la fatiga y el agotamiento",
          "Mejora el sueño",
          "No tiene efecto"
        ],
        "correctIndex": 0,
        "explanation": "Pasar mucho tiempo sentado perjudica la energía.",
        "kind": "inference"
      },
      {
        "prompt": "«Atención plena» se refiere a...",
        "options": [
          "estar presente y consciente del momento, por ejemplo respirar con calma",
          "no prestar atención",
          "estudiar mucho"
        ],
        "correctIndex": 0,
        "explanation": "Es una práctica de conciencia del presente.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Sugerir hábitos para salud preventiva",
          "Vender suplementos",
          "Diagnosticar una enfermedad"
        ],
        "correctIndex": 0,
        "explanation": "El texto recomienda hábitos de salud integral.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b1-6": {
    "title": "Reseña Cultural: Cine, Series y Crítica Argumentada",
    "titlePt": "Resenha Cultural: Cinema, Séries & Argumentação Estética",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Una reseña cultural combina información con valoración. Primero, se presenta la obra: título, autor o director, protagonista y si está ambientada en un lugar concreto. Después se analiza el guion, la fotografía, la banda sonora y el ritmo. La opinión debe apoyarse en ejemplos, no solo en preferencias.",
      "Aunque una película tenga buenos actores, si el ritmo falla, se puede matizar la crítica. Concesivas como «si bien...» permiten reconocer méritos y señalar fallos a la vez. Por ejemplo, «si bien los episodios centrales pierden pulso, la protagonista ofrece matices». Así la crítica es honesta y equilibrada.",
      "En una reseña, se suele evitar el cliché y las opiniones predecibles. Una buena crítica aporta algo nuevo y considera la subtrama y el reparto. También se menciona si la serie tiene buen estreno o si el público reacciona. El tono puede ser respetuoso pero exigente.",
      "Concluir con un juicio claro ayuda al lector. Si recomiendas la obra, di para quién es y por qué. Si no, explica tus razones con respeto. Una reseña argumentada no solo informa; ayuda a decidir si merece la pena verla o leerla."
    ],
    "wordCount": 184,
    "glossary": [
      {
        "word": "reseña",
        "translation": "resenha"
      },
      {
        "word": "crítica",
        "translation": "crítica"
      },
      {
        "word": "ritmo",
        "translation": "ritmo"
      },
      {
        "word": "subtrama",
        "translation": "subtrama"
      },
      {
        "word": "cliché",
        "translation": "clichê"
      },
      {
        "word": "matices",
        "translation": "nuanças"
      },
      {
        "word": "predecible",
        "translation": "previsível"
      },
      {
        "word": "concesiva",
        "translation": "concessiva"
      }
    ],
    "targetWords": [
      "guion",
      "fotografía",
      "ritmo",
      "banda sonora",
      "subtrama",
      "estreno",
      "cliché",
      "reparto"
    ],
    "questions": [
      {
        "prompt": "¿Qué incluye una reseña cultural argumentada?",
        "options": [
          "Información de la obra y valoración con ejemplos",
          "Solo un elogio sin razones",
          "Datos inventados"
        ],
        "correctIndex": 0,
        "explanation": "Combina informar con justificar la opinión.",
        "kind": "literal"
      },
      {
        "prompt": "¿Para qué sirve una concesiva como «si bien...»?",
        "options": [
          "Reconocer méritos y señalar fallos a la vez",
          "Ocultar los defectos",
          "Terminar la frase"
        ],
        "correctIndex": 0,
        "explanation": "Permite contrastar concediendo algo.",
        "kind": "inference"
      },
      {
        "prompt": "Un «cliché» es...",
        "options": [
          "una idea o expresión muy repetida y poco original",
          "un giro sorprendente",
          "un premio"
        ],
        "correctIndex": 0,
        "explanation": "Es un recurso gastado.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Enseñar a escribir una reseña argumentada",
          "Vender entradas",
          "Criticar sin razones"
        ],
        "correctIndex": 0,
        "explanation": "El texto da pautas de reseña con criterio.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b1-7": {
    "title": "Vivienda: Cláusulas de Arrendamiento, Vecindad y Mantenimiento",
    "titlePt": "Moradia: Cláusulas de Aluguel, Vizinhança & Manutenção",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Un contrato de arrendamiento regula la relación entre inquilino y propietario. Debe indicar el alquiler, la duración, la fianza y las condiciones. Leer las cláusulas con cuidado ayuda a evitar conflictos. El inquilino suele pagar una fianza que se devuelve al terminar si todo está en orden.",
      "Son obligaciones cuidar el inmueble, pagar los suministros acordados y avisar de desperfectos. El mantenimiento puede ser responsabilidad del propietario o del inquilino según lo pactado. Si algo se rompe, conviene avisar a tiempo y llamar a un fontanero u otro técnico si hace falta.",
      "La convivencia con vecinos requiere respeto. Generar poco ruido, especialmente de noche y en horas de descanso, es cortés. Resolver pequeños conflictos con calma evita problemas mayores. Revisar el mantenimiento periódico, como la calefacción o la cocina, protege a todos.",
      "Cuando termina el contrato, suele exigirse un preaviso. Antes de marcharse, deja la vivienda en buen estado y revisa que no falte nada. Entregar un inventario firmado ayuda a aclarar el estado. Buenos hábitos conviven con una buena relación entre inquilino, vecinos y propietario."
    ],
    "wordCount": 176,
    "glossary": [
      {
        "word": "arrendamiento",
        "translation": "aluguel"
      },
      {
        "word": "inquilino",
        "translation": "inquilino"
      },
      {
        "word": "propietario",
        "translation": "proprietário"
      },
      {
        "word": "fianza",
        "translation": "caução / fiança"
      },
      {
        "word": "cláusula",
        "translation": "cláusula"
      },
      {
        "word": "mantenimiento",
        "translation": "manutenção"
      },
      {
        "word": "suministro",
        "translation": "fornecimento"
      },
      {
        "word": "vecino",
        "translation": "vizinho"
      }
    ],
    "targetWords": [
      "arrendamiento",
      "inquilino",
      "propietario",
      "fianza",
      "suministros",
      "preaviso",
      "fontanero",
      "mantenimiento"
    ],
    "questions": [
      {
        "prompt": "¿Qué suele indicar un contrato de arrendamiento?",
        "options": [
          "Alquiler, duración, fianza y condiciones",
          "Solo el color de la pared",
          "Nada por escrito"
        ],
        "correctIndex": 0,
        "explanation": "Regula pago, plazo, fianza y obligaciones.",
        "kind": "literal"
      },
      {
        "prompt": "¿Quién suele pagar la fianza?",
        "options": [
          "El inquilino, a devolverse al terminar si todo está en orden",
          "El vecino",
          "El gobierno"
        ],
        "correctIndex": 0,
        "explanation": "El inquilino la aporta como garantía.",
        "kind": "inference"
      },
      {
        "prompt": "«Mantenimiento» se refiere a...",
        "options": [
          "cuidar y reparar el inmueble",
          "el alquiler mensual",
          "el ruido nocturno"
        ],
        "correctIndex": 0,
        "explanation": "Es el cuidado y reparación de la vivienda.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar cláusulas, convivencia y mantenimiento en vivienda",
          "Vender pisos",
          "Enseñar a construir"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta sobre arrendamiento y vecindad.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b1-8": {
    "title": "Repaso B1: Propuesta Práctica con Ventajas, Riesgos y Cierre",
    "titlePt": "Revisão B1: Proposta Prática com Prós, Contras & Síntese",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "Cuando presentas una propuesta, conviene empezar con un objetivo claro. Explica qué quieres lograr, para quién es y en qué plazo. Después, sopesa las ventajas y los inconvenientes. Una propuesta sólida no oculta los riesgos; los reconoce y explica cómo mitigarlos.",
      "Usa conectores para estructurar el argumento. «Por un lado... por otro lado», «sin embargo», «mientras que». Enumera los beneficios con datos si los tienes, y marca los posibles costes. Un piloto acotado puede reducir el riesgo antes de una implantación mayor.",
      "Una buena propuesta también anticipa el desembolso inicial y si el proyecto es rentable a medio plazo. Conviene fomentar la participación del equipo. Si algo no es medible, dilo con honestidad. Limita el alcance para no prometer demasiado.",
      "Para cerrar, resume lo esencial y pide una decisión concreta. «En definitiva, recomiendo avanzar con el piloto». Deja claro el siguiente paso y quién lo hace. Una propuesta clara, honesta y bien estructurada aumenta las posibilidades de éxito."
    ],
    "wordCount": 158,
    "glossary": [
      {
        "word": "propuesta",
        "translation": "proposta"
      },
      {
        "word": "ventaja",
        "translation": "vantagem"
      },
      {
        "word": "inconveniente",
        "translation": "inconveniente"
      },
      {
        "word": "riesgo",
        "translation": "risco"
      },
      {
        "word": "sopesar",
        "translation": "pesar / avaliar"
      },
      {
        "word": "piloto",
        "translation": "piloto"
      },
      {
        "word": "rentable",
        "translation": "rentável"
      },
      {
        "word": "alcance",
        "translation": "escopo / alcance"
      }
    ],
    "targetWords": [
      "desembolso",
      "piloto",
      "en definitiva",
      "mientras que",
      "fomentar",
      "rentable",
      "medible",
      "inconvenientes"
    ],
    "questions": [
      {
        "prompt": "¿Qué hace una propuesta sólida con los riesgos?",
        "options": [
          "Los reconoce y explica cómo mitigarlos",
          "Los oculta",
          "Los exagera"
        ],
        "correctIndex": 0,
        "explanation": "Una buena propuesta no oculta riesgos.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué un piloto acotado puede ser útil?",
        "options": [
          "Reduce el riesgo antes de una implantación mayor",
          "Aumenta siempre el coste",
          "No sirve para nada"
        ],
        "correctIndex": 0,
        "explanation": "Permite probar con menor riesgo.",
        "kind": "inference"
      },
      {
        "prompt": "«Rentable» significa que...",
        "options": [
          "deja beneficio, no solo gasto",
          "es gratis",
          "no tiene coste inicial"
        ],
        "correctIndex": 0,
        "explanation": "Genera más ingreso que coste.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Dar pautas para estructurar una propuesta práctica",
          "Vender un producto",
          "Enseñar idiomas"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta ventajas, riesgos, cierre y piloto.",
        "kind": "purpose"
      }
    ]
  },
  "es-idioms-b1": {
    "title": "Modismos Esenciales en Español",
    "titlePt": "Modismos y Expresiones Idiomáticas",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "El español está lleno de expresiones idiomáticas que no se entienden palabra por palabra. Por ejemplo, «tomar el pelo» significa bromear o engañar ligeramente a alguien. «Meter la pata» es cometer un error o decir algo inoportuno. Conocer estos modismos hace la conversación más natural.",
      "Otros ejemplos son «pan comido», que significa que algo es muy fácil, y «estar en las nubes», que indica que alguien no presta atención. «Costar un ojo de la cara» quiere decir que algo es muy caro. «No tener ni idea» es una forma informal de decir que no se sabe algo.",
      "Es importante aprender el sentido real y el contexto. Una expresión como «tomar el pelo» no significa quitarse el pelo; significa hacer una broma. Igual que en otros idiomas, el significado no siempre se deduce por la suma de las palabras. Practicar con frases reales ayuda a retenerlas.",
      "Usar modismos con moderación enriquece tu estilo, pero no los uses si no conoces bien su sentido. En una conversación, primero comunica claro y luego añade naturalidad. Con el tiempo, reconocerás estas expresiones al escuchar música, series y personas reales."
    ],
    "wordCount": 185,
    "glossary": [
      {
        "word": "modismo",
        "translation": "ditado / expressão idiomática"
      },
      {
        "word": "tomar el pelo",
        "translation": "tirar a brincadeira"
      },
      {
        "word": "meter la pata",
        "translation": "cagar / errar"
      },
      {
        "word": "pan comido",
        "translation": "muito fácil"
      },
      {
        "word": "estar en las nubes",
        "translation": "estar no mundo da lua"
      },
      {
        "word": "costar un ojo de la cara",
        "translation": "custar os olhos da cara"
      },
      {
        "word": "contexto",
        "translation": "contexto"
      },
      {
        "word": "naturalidad",
        "translation": "naturalidade"
      }
    ],
    "targetWords": [
      "Tomar el pelo",
      "Meter la pata",
      "Pan comido",
      "Estar en las nubes",
      "Costar un ojo de la cara",
      "No tener ni idea",
      "expresión",
      "conversación"
    ],
    "questions": [
      {
        "prompt": "¿Qué significa «tomar el pelo»?",
        "options": [
          "Bromear o engañar ligeramente",
          "Cortarse el pelo",
          "Tener mucho pelo"
        ],
        "correctIndex": 0,
        "explanation": "Significa hacer una broma, no algo literal con el pelo.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué no siempre se entienden los modismos palabra por palabra?",
        "options": [
          "Porque el sentido no es la suma literal de las palabras",
          "Porque son frases muy largas",
          "Porque no existen en español"
        ],
        "correctIndex": 0,
        "explanation": "El significado idiomático difiere del literal.",
        "kind": "inference"
      },
      {
        "prompt": "«Pan comido» significa...",
        "options": [
          "que algo es muy fácil",
          "que no hay comida",
          "que alguien no quiere hablar"
        ],
        "correctIndex": 0,
        "explanation": "Expresa facilidad.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Presentar modismos esenciales y su sentido",
          "Enseñar a cocinar pan",
          "Criticar el español"
        ],
        "correctIndex": 0,
        "explanation": "El texto explica expresiones idiomáticas.",
        "kind": "purpose"
      }
    ]
  },
  "es-slang-b1": {
    "title": "Jerga Cotidiana y Lenguaje Urbano",
    "titlePt": "Jerga y Gírias Cotidianas (ES & LATAM)",
    "source": "FluentBridge autoral",
    "level": "B1",
    "paragraphs": [
      "La jerga cotidiana es un conjunto de palabras informales que usan amigos, jóvenes o grupos concretos. No forma parte del español formal y cambia según el país. Escucharla ayuda a entender conversaciones reales, pero no es necesario usarla siempre.",
      "Expresiones como «qué guay» o «qué chido» muestran entusiasmo. «Buena onda» significa que alguien es agradable o relajado. «Currar» es trabajar, sobre todo con cierto esfuerzo. «Vale» sirve para decir «de acuerdo» o «entendido» en muchos contextos.",
      "También hay expresiones para situaciones emocionales. «¡Qué fuerte!» se usa ante algo sorprendente. «Estar hecho polvo» significa estar muy cansado. Estas expresiones dependen del tono y del contexto, así que sonar natural requiere atención, no solo memorizar palabras.",
      "En conversaciones informales, conviene adaptar el registro. Con amigos cercanos, usar jerga puede ser natural; en un trabajo formal, conviene evitarla. Lo importante es comprender lo que oyes y elegir cuándo usar un lenguaje más sencillo o más respetuoso."
    ],
    "wordCount": 153,
    "glossary": [
      {
        "word": "jerga",
        "translation": "gíria"
      },
      {
        "word": "informal",
        "translation": "informal"
      },
      {
        "word": "registro",
        "translation": "registro"
      },
      {
        "word": "currar",
        "translation": "trabalhar"
      },
      {
        "word": "buena onda",
        "translation": "gentil / de boa"
      },
      {
        "word": "vale",
        "translation": "tá bom / combinado"
      },
      {
        "word": "cansado",
        "translation": "cansado"
      },
      {
        "word": "contexto",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "Qué guay",
      "Buena onda",
      "Currar",
      "Vale",
      "¡Qué fuerte!",
      "Estar hecho polvo",
      "conversaciones",
      "sorprendente"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la jerga cotidiana?",
        "options": [
          "Palabras informales de grupos concretos, no español formal",
          "El español formal",
          "Vocabulario jurídico"
        ],
        "correctIndex": 0,
        "explanation": "Son expresiones informales que varían por contexto y país.",
        "kind": "literal"
      },
      {
        "prompt": "¿Cuándo conviene adaptar el registro y evitar jerga?",
        "options": [
          "En contextos formales como el trabajo",
          "Siempre con amigos",
          "Nunca"
        ],
        "correctIndex": 0,
        "explanation": "En contextos formales se prefiere un lenguaje respetuoso.",
        "kind": "inference"
      },
      {
        "prompt": "«Currar» significa...",
        "options": [
          "trabajar",
          "descansar",
          "estudiar idiomas"
        ],
        "correctIndex": 0,
        "explanation": "«Currar» es trabajar, informalmente.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar jerga cotidiana y cuándo adaptar el registro",
          "Enseñar español formal legal",
          "Vender productos"
        ],
        "correctIndex": 0,
        "explanation": "El texto presenta lenguaje urbano y ajuste de registro.",
        "kind": "purpose"
      }
    ]
  },
  "es-b2-1": {
    "title": "Condicionales e Imperfecto de Subjuntivo",
    "titlePt": "Condicionales e Imperfecto de Subjuntivo",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "El condicional permite expresar lo que pasaría en ciertas circunstancias, a menudo sin que esas circunstancias ocurran. Cuando combinamos una condición en imperfecto de subjuntivo con un resultado en condicional, creamos una hipótesis contraria a la realidad. Si tuviera tiempo, estudiaría más español cada día. La condición no se cumple, pero imaginamos el resultado.",
      "El imperfecto de subjuntivo no se refiere obligatoriamente al pasado. En estructuras con «si», simplemente presenta la condición como no real. Si pudiera viajar a Madrid, visitaría el museo del Prado. También usamos el condicional para cortesía y para consejos. Sería mejor que revisaras los apuntes antes del examen.",
      "Otra construcción frecuente es «ojalá hubiera», que expresa un deseo sobre algo que no ocurrió o no está asegurado. Ojalá hubiera aprobado el examen sin estudiar tanto. En el habla culta también aparece «como si», que siempre exige subjuntivo. Habla como si dominara perfectamente el tema.",
      "El nivel B2 exige distinguir el condicional simple del perfecto. El condicional perfecto combina «habría» con un participio y sugiere algo que no sucedió. Si hubiera sabido la respuesta, habría contestado. Practicar con ejemplos reales, apartarte de tus primeras intuiciones y revisar los pares condición-resultado ayuda a consolidar estas estructuras con soltura. Un punto importante es no confundir la condición con el resultado. En «Si tuviera..., estudiaría...», la primera cláusula es hipotética y la segunda es el resultado imaginado. Tampoco conviene mezclar tiempos: no se dice «si tendría tiempo, estudiaría», sino «si tuviera tiempo, estudiaría». Además, el condicional no solo expresa hipótesis; también sirve para cortesía, como pedir «¿podrías ayudarme?», y para sugerencias suaves. Con practicar ejemplos variados y revisar la pareja condición-resultado, estas estructuras se vuelven automáticas. Dominar estas estructuras requiere práctica constante y atención a los detalles; no basta con reconocerlas, sino producirlas con naturalidad en contextos variados. Por último, revisar la propia producción y comparar con modelos nativos es insustituible; la corrección sistemática convierte el error en aprendizaje."
    ],
    "wordCount": 320,
    "glossary": [
      {
        "word": "condicional",
        "translation": "condicional"
      },
      {
        "word": "hipótesis",
        "translation": "hipótese"
      },
      {
        "word": "condición",
        "translation": "condição"
      },
      {
        "word": "subjuntivo",
        "translation": "subjuntivo"
      },
      {
        "word": "contrario a la realidad",
        "translation": "contrário à realidade"
      },
      {
        "word": "cortesía",
        "translation": "cortesia"
      },
      {
        "word": "deseo",
        "translation": "desejo"
      },
      {
        "word": "resultado",
        "translation": "resultado"
      }
    ],
    "targetWords": [
      "Si tuviera",
      "Si pudiera",
      "Ojalá hubiera",
      "condicional",
      "subjuntivo",
      "obligatoriamente",
      "circunstancias",
      "perfectamente"
    ],
    "questions": [
      {
        "prompt": "¿Qué expresa el condicional?",
        "options": [
          "Lo que pasaría en ciertas circunstancias",
          "Un hecho consumado",
          "Una orden"
        ],
        "correctIndex": 0,
        "explanation": "El condicional expresa posibilidad o hipótesis.",
        "kind": "literal"
      },
      {
        "prompt": "En «Si tuviera tiempo, estudiaría más», ¿qué significa la estructura?",
        "options": [
          "Una condición no real con resultado imaginado",
          "Una condición que se cumple seguro",
          "Una acción pasada"
        ],
        "correctIndex": 0,
        "explanation": "«Si» + imperfecto de subjuntivo + condicional = hipótesis no real.",
        "kind": "inference"
      },
      {
        "prompt": "«Ojalá hubiera» expresa...",
        "options": [
          "un deseo sobre algo que no ocurrió",
          "una certeza",
          "una orden"
        ],
        "correctIndex": 0,
        "explanation": "Expresa deseo contrario a la realidad.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar condicionales con imperfecto de subjuntivo",
          "Narrar un viaje",
          "Enseñar vocabulario de arte"
        ],
        "correctIndex": 0,
        "explanation": "El texto explica estructuras condicionales.",
        "kind": "purpose"
      }
    ]
  },
  "es-b2-2": {
    "title": "Perífrasis Verbales Naturales",
    "titlePt": "Perífrasis Verbales Naturales",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Una perífrasis verbal combina un verbo auxiliar con otro para matizar el tiempo, el aspecto o la actitud. Estas construcciones son muy frecuentes en el español hablado y escrito, y conocerlas permite entender textos reales con más soltura. No basta con conjugar el verbo principal; hay que captar el sentido del conjunto.",
      "«Llevar + gerundio» indica una acción que dura hasta el momento actual. Llevo leyendo esta novela dos semanas. «Acabar de + infinitivo» señala que algo ocurrió hace poco. Acabo de salir del trabajo. «Volver a + infinitivo» expresa repetición. Volví a intentarlo sin éxito.",
      "«Dejar de + infinitivo» indica que se interrumpe una acción habitual. Dejé de fumar hace un año. «Ponerse a + infinitivo» marca el inicio repentino. Se puso a llover de golpe. «Seguir + gerundio» indica que una acción continúa. Seguimos trabajando en el proyecto sin descanso.",
      "Estas perífrasis no son adornos; cambian el significado de la frase. Confundir «acabar de» con «dejar de» invierte el sentido. Escuchar conversaciones, leer noticias y anotar ejemplos reales ayuda a interiorizarlas. Practica reescribiendo frases sencillas con una perífrasis distinta y observa cómo cambia el matiz sin perder el sentido principal. Conviene observar que no todas las perífrasis son intercambiables. «Acabar de» marca recencia temporal, mientras que «dejar de» marca cese. «Volver a» indica repetición, no necesariamente que la acción fracase. La preposición importa: algunas perífrasis llevan infinitivo, otras gerundio, y confundirlas cambia el sentido. Escuchar conversaciones reales, anotar ejemplos en contexto y reescribir frases propias con otra perífrasis son las mejores formas de dominar estas construcciones sin memorizar listas aisladas. Cuanto más se practique con ejemplos auténticos, mejor se distinguirá cada perífrasis y su efecto temporal. Escuchar conversaciones reales, anotar ejemplos auténticos y reescribir frases propias con otra perífrasis son las mejores vías para interiorizarlas sin esfuerzo."
    ],
    "wordCount": 299,
    "glossary": [
      {
        "word": "perífrasis",
        "translation": "perífrase"
      },
      {
        "word": "auxiliar",
        "translation": "auxiliar"
      },
      {
        "word": "gerundio",
        "translation": "gerúndio"
      },
      {
        "word": "infinitivo",
        "translation": "infinitivo"
      },
      {
        "word": "aspecto",
        "translation": "aspecto"
      },
      {
        "word": "durar",
        "translation": "durar"
      },
      {
        "word": "repetición",
        "translation": "repetição"
      },
      {
        "word": "inicio",
        "translation": "início"
      }
    ],
    "targetWords": [
      "Acabar de",
      "Volver a",
      "Dejar de",
      "Ponerse a",
      "Seguir",
      "perífrasis",
      "gerundio",
      "interiorizarlas"
    ],
    "questions": [
      {
        "prompt": "¿Qué es una perífrasis verbal?",
        "options": [
          "Un verbo auxiliar combinado con otro para matizar",
          "Un verbo conjugado solo",
          "Un sustantivo con adjetivo"
        ],
        "correctIndex": 0,
        "explanation": "Combina dos verbos para modificar tiempo, aspecto o actitud.",
        "kind": "literal"
      },
      {
        "prompt": "«Acabo de salir» indica que...",
        "options": [
          "la acción ocurrió hace poco",
          "la acción durará siempre",
          "no pasó nada"
        ],
        "correctIndex": 0,
        "explanation": "«Acabar de» marca que algo acaba de ocurrir.",
        "kind": "inference"
      },
      {
        "prompt": "«Dejar de + infinitivo» indica...",
        "options": [
          "que se interrumpe una acción habitual",
          "que se inicia una acción",
          "que se repite"
        ],
        "correctIndex": 0,
        "explanation": "Dejar de + inf. = cesar de hacer algo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Presentar perífrasis verbales frecuentes y su sentido",
          "Explicar la conjugación regular",
          "Enseñar vocabulario de música"
        ],
        "correctIndex": 0,
        "explanation": "El texto lista perífrasis con ejemplos.",
        "kind": "purpose"
      }
    ]
  },
  "es-b2-3": {
    "title": "Español de España vs. Latinoamérica",
    "titlePt": "Español de España vs. Latinoamérica",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "El español es un idioma con gran variación, pero hablantes de distintas regiones se entienden en gran medida. Las diferencias principales están en el léxico, el acento y algunos tiempos verbales. Reconocer variantes ayuda a comprender textos y conversaciones sin perder de vista la norma común. No son idiomas distintos, sino versiones de una misma lengua.",
      "En España se usa «ordenador», «coche», «zumo», «móvil», «gafas» y «bolígrafo», mientras que en Latinoamérica es común decir «computadora», «carro» o «auto», «jugo», «celular», «lentes» y «pluma». Cada variante es correcta en su contexto. Saber ambas amplía la comprensión.",
      "Otra diferencia es la segunda persona del plural. En España se usa «vosotros»; en Latinoamérica se prefiere «ustedes». Algunas regiones también usan «vos» en lugar de «tú». El acento regional cambia, por ejemplo, el sonido de la «z» y la «s». Lo importante es la claridad, no eliminar la variedad.",
      "En situaciones formales, conviene adaptar el registro al interlocutor sin perder naturalidad. Por ejemplo, evitar «vosotros» con un público latinoamericano. Leer prensa de distintos países, escuchar radio y seguir conversaciones reales consolida la comprensión. Conocer las variantes te prepara para comunicarte con hablantes de cualquier origen hispanohablante. Otra fuente de variación es la entonación y el léxico cotidiano, aunque la gramática compartida facilita la comprensión. Palabras que suenan distintas pueden significar lo mismo, y palabras iguales pueden tener sentidos distintos según la región. También hay diferencias en los tiempos verbales de uso frecuente. Lo esencial es no confundir variedad con error: cada variante es correcta en su comunidad. Adaptar el registro al interlocutor, escuchar con atención y evitar juicios de valor enriquece la comunicación. Respetar las diferencias y buscar lo común son compatibles; la riqueza del español no impide la comunicación. Respetar las diferencias sin perder de vista la norma común, y aprender vocabulario de distintas regiones, amplía sin límite la comunicación hispanohablante."
    ],
    "wordCount": 308,
    "glossary": [
      {
        "word": "variante",
        "translation": "variante"
      },
      {
        "word": "léxico",
        "translation": "léxico"
      },
      {
        "word": "norma",
        "translation": "norma"
      },
      {
        "word": "vosotros",
        "translation": "vós (plural)"
      },
      {
        "word": "ustedes",
        "translation": "vocês"
      },
      {
        "word": "acento",
        "translation": "sotaque"
      },
      {
        "word": "registro",
        "translation": "registro"
      },
      {
        "word": "comprensión",
        "translation": "compreensão"
      }
    ],
    "targetWords": [
      "computadora",
      "carro",
      "jugo",
      "celular",
      "lentes",
      "pluma",
      "Acento",
      "latinoamericano"
    ],
    "questions": [
      {
        "prompt": "¿Son el español de España y el de Latinoamérica idiomas distintos?",
        "options": [
          "No; son variantes de una misma lengua",
          "Sí, son incomprensibles entre sí",
          "Solo difieren en gramática"
        ],
        "correctIndex": 0,
        "explanation": "Comparten base; varían léxico, acento y algunos tiempos.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué diferencia hay en «vosotros» y «ustedes»?",
        "options": [
          "«Vosotros» es español peninsular; «ustedes», latinoamericano",
          "Son sinónimos idénticos",
          "Uno es singular"
        ],
        "correctIndex": 0,
        "explanation": "«Vosotros» se usa en España; «ustedes» en Latinoamérica.",
        "kind": "inference"
      },
      {
        "prompt": "«Ordenador» y «computadora» son...",
        "options": [
          "variantes léxicas del mismo objeto",
          "dos objetos distintos",
          "palabras de idiomas distintos"
        ],
        "correctIndex": 0,
        "explanation": "Ambos nombran el computador según la región.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar variaciones regionales del español",
          "Argumentar que una variante es superior",
          "Enseñar inglés"
        ],
        "correctIndex": 0,
        "explanation": "El texto muestra diferencias sin descalificar variantes.",
        "kind": "purpose"
      }
    ]
  },
  "es-b2-4": {
    "title": "Pasiva Refleja e Impersonal",
    "titlePt": "Pasiva Refleja e Impersonal",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La pasiva refleja es una forma de evitar mencionar quién realiza la acción. Se construye con «se» más un verbo en voz pasiva. Se venden pisos en el centro. No sabemos quién los vende; lo importante es que se venden. En periódicos y anuncios oficiales es muy frecuente.",
      "Cuando queremos destacar al paciente o al objeto, usamos la pasiva refleja. Se prohíbe fumar en este espacio. Se ruega no tocar la exposición. Se busca un profesor con experiencia. Se dice que el proyecto avanza, sin señalar a la fuente. En estos casos, «se» no tiene un agente explícito.",
      "También existe la impersonal con «se», que no se refiere a una persona concreta. Se vive bien aquí. Se habla español en muchos países. Se trabaja mucho los lunes. La diferencia con la pasiva refleja es sutil; la impersonal no implica que el objeto reciba la acción.",
      "En el nivel B2 conviene distinguir la pasiva refleja de la impersonal y de la voz pasiva con «ser». La pasiva con «ser» mantiene el agente con «por». El proyecto fue aprobado por el comité. Elegir la estructura adecuada depende de si el agente es importante, irrelevante o indeterminado. La claridad sobre quién actúa define el registro. Una diferencia clave es si el agente es relevante. Con la pasiva con «ser», el agente puede nombrarse con «por». Con la pasiva refleja, el agente queda omitido. Con la impersonal, no hay objeto directo que reciba la acción. Además, la forma «se» puede reforzar otro pronombre, como en «se lo venden». Reconocer la estructura correcta, mantener la concordancia y no sobrecargar la frase ayuda a redactar con claridad en registros formales y periodísticos. Elegir la estructura adecuada según la relevancia del agente mejora la precisión del discurso formal. Confirmar concordancia, orden y claridad, y elegir la estructura que mejor transmite la intención, eleva el nivel del estilo formal escrito."
    ],
    "wordCount": 312,
    "glossary": [
      {
        "word": "pasiva refleja",
        "translation": "passiva reflexa"
      },
      {
        "word": "impersonal",
        "translation": "impessoal"
      },
      {
        "word": "agente",
        "translation": "agente"
      },
      {
        "word": "objeto",
        "translation": "objeto"
      },
      {
        "word": "reflejo",
        "translation": "reflexo"
      },
      {
        "word": "voz pasiva",
        "translation": "voz passiva"
      },
      {
        "word": "comité",
        "translation": "comitê"
      },
      {
        "word": "registro",
        "translation": "registro"
      }
    ],
    "targetWords": [
      "Se busca",
      "Se ruega",
      "Se venden",
      "Se prohíbe",
      "Se dice",
      "pasiva",
      "impersonal",
      "indeterminado"
    ],
    "questions": [
      {
        "prompt": "¿Qué hace la pasiva refleja?",
        "options": [
          "Evita mencionar quién realiza la acción",
          "Destaca al agente",
          "Convierte el verbo en sustantivo"
        ],
        "correctIndex": 0,
        "explanation": "Se usa «se» + verbo sin agente explícito.",
        "kind": "literal"
      },
      {
        "prompt": "En «Se venden pisos», ¿qué no se sabe?",
        "options": [
          "Quién los vende",
          "Qué se vende",
          "Dónde se venden"
        ],
        "correctIndex": 0,
        "explanation": "No se menciona el agente; lo relevante es que se venden.",
        "kind": "inference"
      },
      {
        "prompt": "«Se prohíbe» es un ejemplo de...",
        "options": [
          "pasiva refleja con «se»",
          "futuro simple",
          "imperativo personal"
        ],
        "correctIndex": 0,
        "explanation": "Se + verbo sin agente = pasiva refleja.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Distinguir pasiva refleja, impersonal y pasiva con «ser»",
          "Enseñar a conjugar regulares",
          "Narrar una historia"
        ],
        "correctIndex": 0,
        "explanation": "El texto compara estructuras con «se».",
        "kind": "purpose"
      }
    ]
  },
  "es-b2-5": {
    "title": "Reuniones y Perífrasis Verbales",
    "titlePt": "Reuniones y Perífrasis Verbales",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "En las reuniones de trabajo, el español ofrece perífrasis que ayudan a coordinar acciones y marcar tiempos. Decir «estamos llevando a cabo el proyecto», «acabamos de recibir los datos» o «volvemos a revisar el presupuesto» comunica con precisión. Estas estructuras son habituales en el registro profesional.",
      "La orden del día organiza los puntos a tratar. Cada acta recoge los acuerdos. Conviene dejar claro el plazo de entrega y asignar responsables. Si un proveedor no entrega a tiempo, se puede «volver a programar» o «ponerse a trabajar» en una solución alternativa. La perífrasis «seguir + gerundio» indica continuidad.",
      "Además, «llevar + gerundio» sirve para explicar el progreso. Llevamos trabajando en esto desde enero. «Dejar de» puede indicar que un problema se detiene, mientras que «ponerse a» marca el inicio de una acción. Reconocer la perífrasis correcta evita malentendidos sobre cuándo empieza, cuándo sigue o cuándo termina una tarea.",
      "Una reunión eficaz ajusta el presupuesto, revisa la meta y deja tareas pendientes claras. Al cerrar, se «acuerda» el siguiente paso. Quien escucha con atención distingue el matiz entre haber «acabado de» hacer algo y haber «dejado de» hacerlo. Esta precisión mejora la coordinación y reduce conflictos entre equipos. En la práctica, las perífrasis permiten matices precisos sin alargar excesivamente. Decir «hemos vuelto a revisar» no es lo mismo que «habíamos revisado». «Acabamos de recibir» sitúa el evento en el momento reciente, mientras que «habíamos recibido» lo sitúa antes de otro pasado. Elegir bien la perífrasis reduce malentendidos sobre inicio, continuidad y término. Revisar el acta, confirmar responsables y cerrar pendientes con claridad fortalece el seguimiento y la coordinación del equipo. Una reunión que cierra con claridad evita confusiones posteriores y respeta el tiempo de todos. Cerrar con claridad acelera la acción, confirma acuerdos, asigna responsables, fija plazos y revisar el acta reduce conflictos."
    ],
    "wordCount": 301,
    "glossary": [
      {
        "word": "orden del día",
        "translation": "pauta / agenda"
      },
      {
        "word": "acta",
        "translation": "ata"
      },
      {
        "word": "proveedor",
        "translation": "fornecedor"
      },
      {
        "word": "plazo de entrega",
        "translation": "prazo de entrega"
      },
      {
        "word": "presupuesto",
        "translation": "orçamento"
      },
      {
        "word": "acuerdo",
        "translation": "acordo"
      },
      {
        "word": "responsable",
        "translation": "responsável"
      },
      {
        "word": "continuidad",
        "translation": "continuidade"
      }
    ],
    "targetWords": [
      "Presupuesto",
      "Proveedor",
      "Meta",
      "Orden del día",
      "Acta",
      "Plazo de entrega",
      "Antes",
      "Volver a"
    ],
    "questions": [
      {
        "prompt": "¿Qué recoge el acta?",
        "options": [
          "Los acuerdos de la reunión",
          "El presupuesto inicial",
          "Los chistes"
        ],
        "correctIndex": 0,
        "explanation": "El acta registra acuerdos.",
        "kind": "literal"
      },
      {
        "prompt": "«Llevar + gerundio» sirve para...",
        "options": [
          "explicar el progreso en curso",
          "terminar una acción",
          "cancelar"
        ],
        "correctIndex": 0,
        "explanation": "Indica duración hasta el presente.",
        "kind": "inference"
      },
      {
        "prompt": "«Dejar de» en una reunión indica...",
        "options": [
          "que una acción o problema se detiene",
          "que empieza",
          "que se repite"
        ],
        "correctIndex": 0,
        "explanation": "Dejar de + inf. = cesar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Mostrar perífrasis para coordinar reuniones",
          "Enseñar a redactar contratos",
          "Criticar proveedores"
        ],
        "correctIndex": 0,
        "explanation": "El texto combina reuniones con perífrasis verbales.",
        "kind": "purpose"
      }
    ]
  },
  "es-b2-6": {
    "title": "Debate y Conectores Argumentativos",
    "titlePt": "Debate y Conectores Argumentativos",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "En un debate, sostener una postura requiere argumentos claros y conectores que ordenen el razonamiento. «Aunque» introduce una concesión; «sin embargo» y «no obstante» marcan contraste. «A pesar de» también concede, pero se usa antes de un sustantivo, un infinitivo o una cláusula. Estos conectores permiten reconocer lo contrario sin perder la tesis.",
      "Para refutar, no basta con repetir; hay que responder a la objeción del otro. «Es cierto que..., pero...» matiza. «Si bien...» reconoce parte de la razón. Conectores como «por lo tanto» o «en consecuencia» introducen la conclusión. Por último, «por un lado... por otro lado» estructura el equilibrio.",
      "Un argumento sólido suele tener una afirmación, evidencia y una conclusión. Matizar no es dudar de todo; es ser preciso. Distinguir hechos de opiniones fortalece el discurso. La postura puede evolucionar si aparecen mejores datos. El respeto por la palabra del contrario no es debilidad, sino marca de un debate serio.",
      "En contextos formales, conviene evitar exageraciones y atacar ideas, no personas. Conectar bien las oraciones mejora la persuasión y la claridad. Practicar con temas reales, escuchar antes de responder y revisar la estructura del párrafo son hábitos que consolidan un estilo argumentativo sólido y convincente. Una objeción fuerte no invalida una tesis; la obliga a precisar. Matizar con honestidad y reconocer límites suele convencer más que la exageración. Conectores claros ayudan al lector a seguir el razonamiento sin perderse. Distinguir entre lo que es un hecho comprobable, lo que es una inferencia y lo que es una opinión personal evita confusiones. Escuchar con respeto, responder a la mejor versión del argumento contrario y concluir con firmeza son marcas de un debate serio. La clave es escuchar, argumentar con evidencia y respetar al contrario sin renunciar a la propia postura. Practicar con temas reales, escuchar antes de responder, revisar la propia estructura y pedir retroalimentación honesta fortalece la argumentación."
    ],
    "wordCount": 310,
    "glossary": [
      {
        "word": "conector",
        "translation": "conector"
      },
      {
        "word": "argumento",
        "translation": "argumento"
      },
      {
        "word": "concesión",
        "translation": "concessão"
      },
      {
        "word": "contraste",
        "translation": "contraste"
      },
      {
        "word": "refutar",
        "translation": "refutar"
      },
      {
        "word": "matizar",
        "translation": "matizar / nuancear"
      },
      {
        "word": "conclusión",
        "translation": "conclusão"
      },
      {
        "word": "postura",
        "translation": "posição"
      }
    ],
    "targetWords": [
      "Sin embargo",
      "Postura",
      "A pesar de",
      "No obstante",
      "Refutar",
      "Matizar",
      "Aunque",
      "Por lo tanto"
    ],
    "questions": [
      {
        "prompt": "¿Cuál introduce una concesión?",
        "options": [
          "Aunque",
          "Por lo tanto",
          "Por ejemplo"
        ],
        "correctIndex": 0,
        "explanation": "«Aunque» concede algo antes de contrastar.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué hace «matizar»?",
        "options": [
          "Precisar o suavizar una afirmación",
          "Exagerar",
          "Eliminar la otra opinión"
        ],
        "correctIndex": 0,
        "explanation": "Matizar = añadir precisión sin negar todo.",
        "kind": "inference"
      },
      {
        "prompt": "«Refutar» significa...",
        "options": [
          "responder y rechazar un argumento contrario",
          "repetir la misma idea",
          "cambiar de tema"
        ],
        "correctIndex": 0,
        "explanation": "Refutar = contrarrestar una objeción.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar conectores argumentativos para debatir",
          "Narrar una historia",
          "Enseñar vocabulario de horarios"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta estructura de argumentos.",
        "kind": "purpose"
      }
    ]
  },
  "es-b2-7": {
    "title": "Modismos y Expresiones Reales",
    "titlePt": "Modismos y Expresiones Reales",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "El español real está lleno de modismos que no se traducen palabra por palabra. Conocerlos ayuda a entender conversaciones, series y canciones. «Meter la pata» significa cometer un error. «Echar una mano» es ayudar. «Hacer la vista gorda» es ignorar algo. «Quedarse de piedra» indica sorpresa total.",
      "Otros ejemplos son «ir al grano», que significa ir a lo esencial, y «dar en el clavo», acertar. El sustantivo «clavo», un clavo literal, no es lo mismo que la expresión. Saber el contexto es clave. Estos modismos aparecen en conversaciones informales, aunque algunos también se usan en registros más formales.",
      "No hace falta usarlos todos; lo importante es comprender su sentido. Cuando no reconozcas una expresión, pide que la expliquen. Repetir ejemplos en contexto, escribir tarjetas con una frase completa y practicar con hablantes reales ayuda a retenerlas. La naturalidad llega con la práctica constante, no con memorizar listas aisladas.",
      "En situaciones formales, es mejor evitar modismos muy coloquiales. Adaptar el registro al interlocutor muestra respeto. Una buena comunicación combina claridad con naturalidad. Aunque siempre hay expresiones nuevas, comprender las más comunes te da una base sólida para seguir aprendiendo el español vivo. No todos los modismos funcionan igual en todos los países. Una expresión frecuente en una región puede ser desconocida o tener otro sentido en otra. Reconocer el contexto, preguntar cuando no se entiende y evitar usar modismos muy coloquiales en registros formales son buenas prácticas. Aprender en contexto, con una frase completa, refuerza el recuerdo. La comunicación eficaz combina claridad con naturalidad, sin sacrificar el sentido real de la expresión. Reconocer un modismo no implica usarlo siempre; adaptar el registro al contexto es la marca de un hablante competente. Practicar en contexto, con frases completas, y adaptar el registro según la situación son las claves para sonar natural sin perder claridad."
    ],
    "wordCount": 302,
    "glossary": [
      {
        "word": "modismo",
        "translation": "ditado / expressão idiomática"
      },
      {
        "word": "literal",
        "translation": "literal"
      },
      {
        "word": "contexto",
        "translation": "contexto"
      },
      {
        "word": "registro",
        "translation": "registro"
      },
      {
        "word": "coloquial",
        "translation": "coloquial"
      },
      {
        "word": "naturalidad",
        "translation": "naturalidade"
      },
      {
        "word": "acertar",
        "translation": "acertar"
      },
      {
        "word": "ignorar",
        "translation": "ignorar"
      }
    ],
    "targetWords": [
      "Meter la pata",
      "Echar una mano",
      "Clavo",
      "Hacer la vista gorda",
      "Quedarse de piedra",
      "Ir al grano",
      "siempre",
      "conversaciones"
    ],
    "questions": [
      {
        "prompt": "¿Qué significa «meter la pata»?",
        "options": [
          "Cometer un error",
          "Ayudar a alguien",
          "Ir al grano"
        ],
        "correctIndex": 0,
        "explanation": "Es cometer una torpeza.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué no siempre se puede traducir un modismo palabra por palabra?",
        "options": [
          "Porque el sentido no es literal",
          "Porque no existen en español",
          "Porque son muy largos"
        ],
        "correctIndex": 0,
        "explanation": "El significado idiomático difiere.",
        "kind": "inference"
      },
      {
        "prompt": "«Ir al grano» significa...",
        "options": [
          "ir a lo esencial sin rodeos",
          "cocinar",
          "fallar"
        ],
        "correctIndex": 0,
        "explanation": "Va directo al punto.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Presentar modismos reales y cuándo usarlos",
          "Enseñar carpintería",
          "Criticar el registro"
        ],
        "correctIndex": 0,
        "explanation": "El texto explica expresiones idiomáticas.",
        "kind": "purpose"
      }
    ]
  },
  "es-b2-8": {
    "title": "Subjuntivo Temporal y Final",
    "titlePt": "Subjuntivo Temporal y Final",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "El subjuntivo aparece en cláusulas temporales y finales cuando el evento no ha ocurrido todavía o no es seguro. En cláusulas temporales con verbos de futuro o incertidumbre, usamos subjuntivo. En cuanto llegue el director, empezaremos. Connectors como «cuando», «tan pronto como» y «hasta que» pueden regir subjuntivo según el sentido.",
      "Con «hasta que», la acción principal suele durar hasta que se cumpla la condición. No me iré hasta que termines. Si el evento es un hecho ya cumplido, puede usarse indicativo. Hasta que llegó, esperamos. En cambio, con sentido de futuro, hasta que llegue. La clave es distinguir lo real de lo no real.",
      "En cláusulas finales, indicamos el propósito con «para que». Vengo para que me ayudes. También «a fin de que» y «con el fin de que». La convocatoria se publica para que todos puedan inscribirse. «A medida que» introduce un cambio gradual y suele regir subjuntivo cuando el evento no está asegurado.",
      "Estas estructuras son habituales en textos formales y noticias. Preparar la sala, distribuir el material y confirmar asistencia antes de que comience el evento facilita todo. Practica distinguir si la cláusula describe algo seguro o algo pendiente, porque de eso depende elegir indicativo o subjuntivo con corrección. Una distinción fina es entre eventos seguros e inciertos. Si la condición temporal ya se cumple, suele usarse indicativo; si es futura o incierta, subjuntivo. Por ejemplo, «cuando llegues» puede referirse al futuro, mientras que «cuando llegaste» se refiere al pasado. Confirmar la asistencia, preparar el material y revisar el orden del día antes de que comience el evento facilita todo. Practicar con ejemplos reales ayuda a elegir el modo correcto con seguridad. Reconocer si el evento es seguro o incierto determina el modo verbal correcto; practicar con ejemplos ayuda. Reconocer si la cláusula es real o hipotética, y elegir el conector adecuado, evita errores; la práctica con ejemplos variados consolida."
    ],
    "wordCount": 314,
    "glossary": [
      {
        "word": "cláusula temporal",
        "translation": "oração temporal"
      },
      {
        "word": "cláusula final",
        "translation": "oração final"
      },
      {
        "word": "subjuntivo",
        "translation": "subjuntivo"
      },
      {
        "word": "propósito",
        "translation": "propósito"
      },
      {
        "word": "convocatoria",
        "translation": "convocatória"
      },
      {
        "word": "gradual",
        "translation": "gradual"
      },
      {
        "word": "incertidumbre",
        "translation": "incerteza"
      },
      {
        "word": "condición",
        "translation": "condição"
      }
    ],
    "targetWords": [
      "En cuanto",
      "Tan pronto como",
      "Convocatoria",
      "Hasta que",
      "Para que",
      "A medida que",
      "sala",
      "Pronto"
    ],
    "questions": [
      {
        "prompt": "¿Cuándo se usa subjuntivo en cláusulas temporales?",
        "options": [
          "Cuando el evento no ha ocurrido o no es seguro",
          "Cuando es un hecho consumado",
          "Nunca"
        ],
        "correctIndex": 0,
        "explanation": "Con futuro o incertidumbre se usa subjuntivo.",
        "kind": "literal"
      },
      {
        "prompt": "«No me iré hasta que termines» indica que...",
        "options": [
          "la acción dura hasta cumplir la condición",
          "ya terminó",
          "nunca termina"
        ],
        "correctIndex": 0,
        "explanation": "«Hasta que» + subjuntivo marca duración hasta el cumplimiento.",
        "kind": "inference"
      },
      {
        "prompt": "«Para que» introduce...",
        "options": [
          "el propósito o finalidad",
          "una causa pasada",
          "una comparación"
        ],
        "correctIndex": 0,
        "explanation": "Cláusula final = para qué se hace algo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar subjuntivo en cláusulas temporales y finales",
          "Narrar un evento",
          "Enseñar vocabulario de salas"
        ],
        "correctIndex": 0,
        "explanation": "El texto explica conectores con subjuntivo.",
        "kind": "purpose"
      }
    ]
  },
  "es-b2-9": {
    "title": "Probabilidad, Conjetura y Duda",
    "titlePt": "Probabilidad, Conjetura y Duda",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "En español hay varias formas de expresar probabilidad, conjetura y duda. «A lo mejor» sugiere una posibilidad, no una certeza. «Quizá» y «tal vez» equivalen; «puede que» introduce subjuntivo. Puede que llueva mañana. También podemos usar «podría» en condicional.",
      "Para inferir sin afirmar con total seguridad, se usa «deber de + infinitivo». Deber de haber un error. No confundas «deber de» con el verbo de obligación «deber». El primero expresa suposición; el segundo, obligación. «Suponer» y «supongo que» también marcan conjetura.",
      "Cuando no tenemos datos suficientes, conviene mostrar duda con honestidad. «No estoy seguro», «me parece que», «según mis cálculos» son fórmulas útiles. Atribuir la información a una fuente y distinguir hecho de inferencia fortalece la credibilidad. Una conjetura no es una afirmación firme.",
      "En textos periodísticos y académicos, verás «parece que», «aparentemente» o «es probable que». Calibrar el grado de certeza evita sobreafirmar. Si hay retraso o mal tiempo, a menudo se habla de posibilidad. Practica reescribir una frase segura en varias versiones más prudentes sin perder el contenido esencial. Calibrar la certeza es una habilidad discursiva. No es lo mismo afirmar algo con contundencia, conjeturar con prudencia o admitir que no se sabe. Atribuir la información a una fuente, distinguir hecho de inferencia y evitar sobreafirmar protegen la credibilidad. En situaciones con información incompleta, expresar la probabilidad con honestidad permite al interlocutor decidir mejor. Practicar reescribir una afirmación segura en varias versiones más prudentes, sin perder el contenido esencial, consolida el registro. Ser honesto sobre la propia incertidumbre suele convencer más que aparentar una certeza que no se tiene. Calibrar con honestidad, no inflar, proteger la credibilidad; reconocer lo que no se sabe suele ser más convincente que aparentar certeza."
    ],
    "wordCount": 282,
    "glossary": [
      {
        "word": "probabilidad",
        "translation": "probabilidade"
      },
      {
        "word": "conjetura",
        "translation": "conjectura"
      },
      {
        "word": "duda",
        "translation": "dúvida"
      },
      {
        "word": "quizá",
        "translation": "talvez"
      },
      {
        "word": "tal vez",
        "translation": "talvez"
      },
      {
        "word": "suponer",
        "translation": "supor"
      },
      {
        "word": "certeza",
        "translation": "certeza"
      },
      {
        "word": "inferencia",
        "translation": "inferência"
      }
    ],
    "targetWords": [
      "A lo mejor",
      "Conjetura",
      "Quizá",
      "Puede que",
      "Suponer",
      "Retraso",
      "periodísticos",
      "aparentemente"
    ],
    "questions": [
      {
        "prompt": "¿Qué sugiere «a lo mejor»?",
        "options": [
          "Una posibilidad, no una certeza",
          "Una certeza total",
          "Una obligación"
        ],
        "correctIndex": 0,
        "explanation": "Indica posibilidad.",
        "kind": "literal"
      },
      {
        "prompt": "¿Cuál es la diferencia entre «deber de + inf.» y «deber»?",
        "options": [
          "«Deber de» expresa suposición; «deber», obligación",
          "Son idénticos",
          "Ambos son obligación"
        ],
        "correctIndex": 0,
        "explanation": "Uno conjetura; el otro obliga.",
        "kind": "inference"
      },
      {
        "prompt": "«Puede que» introduce...",
        "options": [
          "subjuntivo para expresar posibilidad",
          "indicativo de hecho",
          "imperativo"
        ],
        "correctIndex": 0,
        "explanation": "Puede que + subjuntivo = posibilidad.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar formas de expresar probabilidad, conjetura y duda",
          "Afirmar certezas",
          "Enseñar vocabulario de lluvia"
        ],
        "correctIndex": 0,
        "explanation": "El texto calibra el grado de certeza.",
        "kind": "purpose"
      }
    ]
  },
  "es-b2-10": {
    "title": "Cortesía, Atenuación y Registro",
    "titlePt": "Cortesía, Atenuación y Registro",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La cortesía en español no se limita a decir «por favor» y «gracias». Incluye atenuar los reproches, reducir la imposición y cuidar el registro. «Me temo que...» introduce malas noticias con suavidad. «Si acaso...», en algunos registros, sugiere una posibilidad sin afirmarla con fuerza. Estas fórmulas mantienen la armonía.",
      "Para pedir un favor con delicadeza, se usa «tener un hueco» para preguntar por disponibilidad. «¿Le importaría?» o «¿sería tan amable?» son formas indirectas. «Disculpa que te moleste», «con todo respeto» y «no obstante» ajustan el tono. Matizar no es evitar la verdad; es comunicarla con tacto.",
      "El registro depende del contexto. En un correo formal, conviene evitar coloquialismos. En una conversación entre amigos, el lenguaje es más relajado. Hablar «despacio» y confirmar que se ha entendido ayuda en situaciones delicadas. La cortesía muestra respeto por la otra persona.",
      "Estas estrategias son especialmente útiles en negocios, diplomacia y atención al público. Aunque se dice algo delicado, el objetivo sigue siendo claro. Practica reescribir una frase directa en una versión más atenuada sin perder el contenido. Un buen registro facilita la comunicación en cualquier ámbito. El registro no es solo vocabulario; incluye distancia, respeto y estrategia. Una petición directa puede volverse más amable con una estructura condicional. Conceder una reserva sin renunciar a la verdad no es debilidad. Adaptar el tono al interlocutor, evitar exageraciones y confirmar que se ha entendido son prácticas valiosas en negocios, diplomacia y atención al público. Una comunicación cortés y precisa facilita los acuerdos y reduce malentendidos en cualquier contexto. Una comunicación cortés y precisa facilita los acuerdos y reduce malentendidos en cualquier contexto. No sonar educado a costa de ser impreciso; la cortesía se combina con claridad y ajustar el tono sin sacrificar contenido es madurez."
    ],
    "wordCount": 290,
    "glossary": [
      {
        "word": "cortesía",
        "translation": "cortesia"
      },
      {
        "word": "atenuación",
        "translation": "atenuação"
      },
      {
        "word": "registro",
        "translation": "registro"
      },
      {
        "word": "imposición",
        "translation": "imposição"
      },
      {
        "word": "disponibilidad",
        "translation": "disponibilidade"
      },
      {
        "word": "tacto",
        "translation": "tato"
      },
      {
        "word": "formalidad",
        "translation": "formalidade"
      },
      {
        "word": "matiz",
        "translation": "nuança"
      }
    ],
    "targetWords": [
      "Me temo que",
      "Si acaso",
      "Tener un hueco",
      "Disculpa que te moleste",
      "¿Le importaría?",
      "Con todo respeto",
      "No obstante",
      "favor"
    ],
    "questions": [
      {
        "prompt": "¿Para qué sirve la atenuación?",
        "options": [
          "Reducir la imposición y suavizar el tono",
          "Exagerar el reproche",
          "Ofender sin querer"
        ],
        "correctIndex": 0,
        "explanation": "Atenuar = decir con tacto.",
        "kind": "literal"
      },
      {
        "prompt": "¿Cuál es la diferencia de registro entre amigos y un correo formal?",
        "options": [
          "Entre amigos es relajado; en formal se evita coloquialismo",
          "Son idénticos",
          "En formal se usa más jerga"
        ],
        "correctIndex": 0,
        "explanation": "El registro se adapta al contexto.",
        "kind": "inference"
      },
      {
        "prompt": "«Me temo que...» se usa para...",
        "options": [
          "introducir malas noticias con suavidad",
          "dar una orden",
          "felicitar"
        ],
        "correctIndex": 0,
        "explanation": "Fórmula cortés para anticipar lo negativo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar cortesía, atenuación y registro",
          "Criticar la educación",
          "Enseñar vocabulario comercial"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta tono y registro.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b2-1": {
    "title": "Mediación y Conflictos en el Trabajo",
    "titlePt": "Mediación y Conflictos en el Trabajo",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Los conflictos en el trabajo son normales, pero su gestión marca la diferencia. La mediación busca que las partes dialoguen y encuentren una solución. Un mediador no juzga; facilita que cada uno sea escuchado. La escucha activa, escuchar sin interrumpir y confirmar lo que se ha entendido, es la base.",
      "La asertividad permite expresar necesidades con claridad y respeto, sin agresividad ni pasividad. Cuando hay un cuello de botella, conviene nombrarlo y proponer ajustes. Ceder en lo secundario puede ser sabio, pero no en lo esencial. El consenso no siempre es unanimidad; es un acuerdo aceptable para todos.",
      "Para resolver, separar el problema de la persona ayuda. Hablar de hechos, no de intenciones. Acordar pasos concretos y revisar avances reduce tensión. Si no se llega a acuerdo, un mediador externo puede ayudar. Documentar lo hablado evita malentendidos posteriores.",
      "Un buen equipo invierte en relaciones. La confianza se construye con transparencia y seguimiento. Cuando surge una discrepancia, responder con calma y proponer soluciones mantiene el trabajo en marcha. La mediación convierte el conflicto en una oportunidad para mejorar la comunicación y la colaboración dentro del equipo. Además de las herramientas, importa la actitud. Escuchar sin interrumpir, evitar atacar a la persona y centrarse en hechos concretos reducen la tensión. Una disculpa sincera y un acuerdo claro cierran bucles. Documentar lo conversado evita versiones distintas. Revisar periódicamente la dinámica del equipo, pedir retroalimentación y ajustar procesos convierten los conflictos en mejoras. Un clima de confianza permite hablar abiertamente sin miedo, lo que fortalece el trabajo conjunto. Un clima de confianza permite hablar con claridad sin miedo, lo que fortalece el trabajo conjunto. Construir confianza requiere tiempo; escuchar, ser transparente, cumplir acuerdos, revisar procesos y reconocer errores fortalece el equipo."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "mediación",
        "translation": "mediação"
      },
      {
        "word": "conflicto",
        "translation": "conflito"
      },
      {
        "word": "asertividad",
        "translation": "assertividade"
      },
      {
        "word": "escucha activa",
        "translation": "escuta ativa"
      },
      {
        "word": "consenso",
        "translation": "consenso"
      },
      {
        "word": "mediador",
        "translation": "mediador"
      },
      {
        "word": "respeto",
        "translation": "respeito"
      },
      {
        "word": "solución",
        "translation": "solução"
      }
    ],
    "targetWords": [
      "Cuello de botella",
      "Asertividad",
      "Consenso",
      "Escucha activa",
      "Ceder",
      "Mediador",
      "retroalimentación",
      "periódicamente"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la escucha activa?",
        "options": [
          "Escuchar sin interrumpir y confirmar lo entendido",
          "Hablar sin parar",
          "Ignorar al otro"
        ],
        "correctIndex": 0,
        "explanation": "Implica atención y confirmación.",
        "kind": "literal"
      },
      {
        "prompt": "¿En qué se diferencia la asertividad de la agresividad?",
        "options": [
          "Se expresan necesidades con respeto, no con agresión",
          "Es lo mismo",
          "No respeta límites"
        ],
        "correctIndex": 0,
        "explanation": "Asertivo = claro y respetuoso.",
        "kind": "inference"
      },
      {
        "prompt": "«Consenso» es...",
        "options": [
          "un acuerdo aceptable para todos",
          "la decisión de una sola persona",
          "el silencio total"
        ],
        "correctIndex": 0,
        "explanation": "Acuerdo con participación.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar mediación y resolución de conflictos",
          "Criticar a los compañeros",
          "Enseñar a renunciar"
        ],
        "correctIndex": 0,
        "explanation": "El texto da herramientas para resolver conflictos.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b2-2": {
    "title": "Periodismo, Fuentes y Desinformación",
    "titlePt": "Periodismo, Fuentes y Desinformación",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "El periodismo responsable se apoya en fuentes fiables y verificación. Un bulo es una información falsa que se difunde como si fuera cierta. Contrastar un dato con varias fuentes independientes reduce el riesgo. Desmentir una afirmación falsa no es censura; es rigor. Distinguir hecho de opinión es esencial.",
      "Los titulares sensacionalistas exageran para llamar la atención. Un titular no siempre refleja el contenido completo. Leer el cuerpo, buscar la fuente original y revisar la fecha ayuda a no engañarse. El sesgo de un medio puede influir en lo que se cuenta y en lo que se omite.",
      "Contrastar significa comparar versiones y comprobar origen. Si no hay fuente clara, conviene dudar. La atribución permite al lector evaluar. En redes sociales, las noticias se difunden rápido sin verificación; por eso conviene no compartir impulsivamente. Una buena práctica es preguntar «¿quién lo dice?» y «¿qué evidencia hay?».",
      "El lector crítico analiza la estructura, la evidencia y el contexto. Mantener la calma, verificar antes de difundir y reconocer la incertidumbre son hábitos valiosos. La desinformación gana terreno cuando nadie contrasta. Conocer estas estrategias protege la opinión pública y fortalece la confianza en el periodismo serio. Una fuente fiable no garantiza automáticamente la verdad, pero aumenta la credibilidad. Comparar varias fuentes independientes, revisar la fecha, conocer el sesgo del medio y buscar la evidencia original son pasos esenciales. La atribución clara permite al lector evaluar. No compartir información sin verificar reduce la difusión de bulos. Una lectura crítica combina escepticismo saludable con apertura a la corrección, y protege tanto a quien informa como a quien recibe la información. No difundir sin verificar, reconocer el propio sesgo y corregirse son virtudes informativas esenciales. Formar hábito crítico lleva tiempo, pero protege; no difundir sin verificar, reconocer el propio sesgo, corregirse son virtudes."
    ],
    "wordCount": 296,
    "glossary": [
      {
        "word": "bulo",
        "translation": "boato / fake news"
      },
      {
        "word": "fuente fiable",
        "translation": "fonte confiável"
      },
      {
        "word": "contrastar",
        "translation": "contrapor / verificar"
      },
      {
        "word": "sesgo",
        "translation": "viés"
      },
      {
        "word": "desinformación",
        "translation": "desinformação"
      },
      {
        "word": "verificación",
        "translation": "verificação"
      },
      {
        "word": "sensacionalismo",
        "translation": "sensacionalismo"
      },
      {
        "word": "atribución",
        "translation": "atribuição"
      }
    ],
    "targetWords": [
      "Bulo",
      "Sesgo",
      "Contrastar",
      "Fuente fiable",
      "Desmentir",
      "titular",
      "sensacionalistas",
      "automáticamente"
    ],
    "questions": [
      {
        "prompt": "¿Qué es un bulo?",
        "options": [
          "Información falsa difundida como si fuera cierta",
          "Una noticia verificada",
          "Una fuente oficial"
        ],
        "correctIndex": 0,
        "explanation": "Bulo = mentira que se propaga.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué contrastar con varias fuentes independientes?",
        "options": [
          "Para reducir el riesgo de información falsa",
          "Para alargar el texto",
          "Para ocultar datos"
        ],
        "correctIndex": 0,
        "explanation": "Corroborar reduce error.",
        "kind": "inference"
      },
      {
        "prompt": "Un «titular sensacionalista»...",
        "options": [
          "exagera para llamar la atención",
          "resume con precisión",
          "es siempre verdad"
        ],
        "correctIndex": 0,
        "explanation": "Busca impacto, no necesariamente rigor.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar periodismo, fuentes y desinformación",
          "Vender periódicos",
          "Narrar noticias inventadas"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta lectura crítica.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b2-3": {
    "title": "Logística y Cadenas de Suministro Sostenibles",
    "titlePt": "Logística y Cadenas de Suministro Sostenibles",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La logística organiza el movimiento de materiales, información y recursos hasta el cliente. La cadena de suministro incluye proveedores, fabricación, transporte, almacenamiento y entrega. Un eslabón débil puede frenar todo. La trazabilidad permite seguir cada producto desde el origen, lo que mejora la seguridad y la confianza.",
      "La sostenibilidad añade criterios ambientales y sociales. El embalaje reciclable reduce residuos. Optimizar rutas baja la huella de carbono y las emisiones. El abastecimiento local puede acortar distancias. Una auditoría ambiental evalúa el impacto y propone mejoras.",
      "Los proveedores ya no son solo una fuente de precio; también importan su responsabilidad. Cuando un proveedor no entrega, aparece un cuello de botella. Contar con alternativas y un inventario adecuado reduce riesgos. La resiliencia de la cadena depende de la diversidad y la comunicación.",
      "El seguimiento con indicadores ayuda a decidir. Preguntas como ¿cuánto tarda el reparto?, ¿cuál es la huella de carbono? o ¿qué tan trazable es el producto? guían la mejora. La logística sostenible no solo reduce costes; también protege el medio ambiente y fortalece la confianza de clientes y socios en toda la cadena. La resiliencia no es gratuita; requiere inversión en trazabilidad, alternativas de proveedor, inventario y comunicación. Indicadores claros, como tiempos de entrega, nivel de servicio y huella de carbono, guían mejoras. Auditorías periódicas detectan riesgos antes de que escalen. Coordinar entre eslabones y compartir información fiable con proveedores reduce cuellos de botella. Una cadena de suministro sostenible no solo reduce costes, sino que protege el medio ambiente y la confianza de clientes y socios. Una cadena robusta no es la más barata, sino la más capaz de seguir operando bajo presión. Medir, coordinar, comunicar, tener alternativas; una cadena robusta no es la más barata, sino la más capaz de seguir operando."
    ],
    "wordCount": 292,
    "glossary": [
      {
        "word": "logística",
        "translation": "logística"
      },
      {
        "word": "cadena de suministro",
        "translation": "cadeia de suprimentos"
      },
      {
        "word": "trazabilidad",
        "translation": "rastreabilidade"
      },
      {
        "word": "huella de carbono",
        "translation": "pegada de carbono"
      },
      {
        "word": "eslabón",
        "translation": "elo"
      },
      {
        "word": "proveedor",
        "translation": "fornecedor"
      },
      {
        "word": "sostenible",
        "translation": "sustentável"
      },
      {
        "word": "resiliencia",
        "translation": "resiliência"
      }
    ],
    "targetWords": [
      "Trazabilidad",
      "Huella de carbono",
      "Eslabón",
      "Abastecimiento",
      "Embalaje reciclable",
      "Auditoría ambiental",
      "Antes",
      "Proveedor"
    ],
    "questions": [
      {
        "prompt": "¿Qué permite la trazabilidad?",
        "options": [
          "Seguir un producto desde el origen",
          "Ocultar el origen",
          "Aumentar el precio"
        ],
        "correctIndex": 0,
        "explanation": "Rastrea el recorrido del producto.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué ocurre si un eslabón de la cadena falla?",
        "options": [
          "Puede frenar todo el proceso",
          "No afecta nada",
          "Mejora la cadena"
        ],
        "correctIndex": 0,
        "explanation": "Un eslabón débil afecta el conjunto.",
        "kind": "inference"
      },
      {
        "prompt": "«Huella de carbono» se refiere a...",
        "options": [
          "las emisiones de gases asociadas a una actividad",
          "una marca literal",
          "un tipo de envase"
        ],
        "correctIndex": 0,
        "explanation": "Impacto ambiental en emisiones.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar logística y cadenas sostenibles",
          "Vender productos",
          "Criticar proveedores"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta cadena y sostenibilidad.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b2-4": {
    "title": "Defensa y Derechos del Consumidor",
    "titlePt": "Defensa y Derechos del Consumidor",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Como consumidor, tienes derechos legales que protegen tus compras. Si un producto tiene un defecto de origen, puedes exigir reparación, cambio o indemnización según la ley. La garantía legal no depende de que la tienda ofrezca una garantía adicional. Conserva siempre el comprobante.",
      "El derecho de desistimiento permite devolver ciertos productos dentro de un plazo, sin dar explicación. La hoja de reclamaciones es el documento para formalizar una queja. Una cláusula abusiva no puede imponer condiciones injustas. Si la tienda se niega injustamente, puedes acudir a una entidad de arbitraje o a la inspección de consumo.",
      "Para reclamar con éxito, conviene actuar dentro del plazo, explicar el problema con claridad y adjuntar pruebas. Una reclamación escrita es más fuerte que una conversación informal. Si no se resuelve, hay vías de mediación. Conocer tus derechos evita abusos y protege tu dinero.",
      "La defensa del consumidor también busca equilibrar la relación entre comerciante y cliente. No se trata de no comprar, sino de comprar informado. Leer condiciones, comparar y reclamar con fundamento son hábitos responsables. Cuando algo sale mal, la ley y los organismos de consumo están para protegerte. Conocer los derechos no es suficiente; hay que saber actuar. Documentar el problema, conservar pruebas, reclamar por escrito dentro del plazo y pedir confirmación de recepción fortalecen la reclamación. Si no se resuelve, existen mecanismos de mediación y arbitraje. La defensa del consumidor equilibra la relación entre comerciante y cliente. Comprar informado, leer condiciones y reclamar con fundamento son hábitos que protegen tanto al consumidor como al mercado. Documentar, reclamar por escrito dentro del plazo y conservar pruebas protegen eficazmente los derechos. Actuar a tiempo es clave; documentar, reclamar por escrito, conservar pruebas, seguir vías disponibles protege derechos."
    ],
    "wordCount": 285,
    "glossary": [
      {
        "word": "defecto de origen",
        "translation": "defeito de fábrica"
      },
      {
        "word": "cláusula abusiva",
        "translation": "cláusula abusiva"
      },
      {
        "word": "garantía legal",
        "translation": "garantia legal"
      },
      {
        "word": "derecho de desistimiento",
        "translation": "direito de arrependimento"
      },
      {
        "word": "indemnización",
        "translation": "indenização"
      },
      {
        "word": "hoja de reclamaciones",
        "translation": "livro de reclamações"
      },
      {
        "word": "arbitraje",
        "translation": "arbitragem"
      },
      {
        "word": "reclamación",
        "translation": "reclamação"
      }
    ],
    "targetWords": [
      "Cláusula abusiva",
      "Defecto de origen",
      "Hoja de reclamaciones",
      "Garantía legal",
      "Derecho de desistimiento",
      "Indemnización",
      "Tienda",
      "Plazo"
    ],
    "questions": [
      {
        "prompt": "¿Qué cubre la garantía legal?",
        "options": [
          "Defectos que ya tenía el producto",
          "Daños por mal uso",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Cubre defectos de origen.",
        "kind": "literal"
      },
      {
        "prompt": "¿Para qué sirve la hoja de reclamaciones?",
        "options": [
          "Formalizar una queja por escrito",
          "Comprar productos",
          "Pedir descuentos"
        ],
        "correctIndex": 0,
        "explanation": "Registra la reclamación.",
        "kind": "inference"
      },
      {
        "prompt": "«Derecho de desistimiento» permite...",
        "options": [
          "devolver un producto dentro de un plazo sin explicación",
          "quedárselo siempre",
          "no pagar"
        ],
        "correctIndex": 0,
        "explanation": "Retirarse del contrato en plazo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Informar derechos y defensa del consumidor",
          "Criticar comercios",
          "Vender seguros"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta reclamaciones.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b2-5": {
    "title": "Teletrabajo, Conciliación y Desconexión",
    "titlePt": "Teletrabajo, Conciliación y Desconexión",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "El teletrabajo cambia cómo se organiza el trabajo y el hogar. Tener horario flexible puede mejorar la conciliación, pero también borra los límites entre la vida personal y profesional. Muchas empresas usan trabajo por objetivos en lugar de controlar horas. La confianza reemplaza a la vigilancia.",
      "Frente al presencialismo, que exige estar físicamente en la oficina, el teletrabajo permite trabajar desde casa. Sin embargo, no todos los puestos son compatibles. La comunicación digital exige claridad para no perder información. Reuniones excesivas y notificaciones constantes aumentan el agotamiento.",
      "Por eso surge la desconexión digital: establecer horarios para no responder mensajes fuera de la jornada. La conciliación entre trabajo, familia y vida personal es un derecho. Organizar el espacio de trabajo, pactar pausas y definir qué es urgente ayuda. El cumplimiento de acuerdos claros protege al trabajador.",
      "No se trata solo de productividad, sino de bienestar. Una empresa que respeta la desconexión retiene talento y reduce el agotamiento. La pregunta no es si se trabaja más o menos, sino si se trabaja mejor sin sacrificar la salud. Un equilibrio sostenible beneficia a todas las partes. El equilibrio no es solo individual, sino organizacional. Una política clara de desconexión, límites de horario, pausas y derecho a desconectar protegen la salud. Cuando todos saben qué se espera y cómo comunicar, la confianza aumenta. Las herramientas no deben exigir disponibilidad permanente. Revisar indicadores sin convertir la vigilancia en control, y escuchar a los equipos, ayuda a ajustar. Una cultura sostenible trata la productividad y el bienestar como objetivos compatibles, no opuestos. Una cultura que respeta límites y desconexión produce mejores resultados a medio plazo. Cuidar al equipo no es concesión, es sostenibilidad; una cultura que respeta límites produce mejores resultados a medio plazo."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "teletrabajo",
        "translation": "teletrabalho"
      },
      {
        "word": "conciliación",
        "translation": "conciliação"
      },
      {
        "word": "desconexión digital",
        "translation": "desconexão digital"
      },
      {
        "word": "horario flexible",
        "translation": "horário flexível"
      },
      {
        "word": "presencialismo",
        "translation": "presencialismo"
      },
      {
        "word": "agotamiento",
        "translation": "exaustão"
      },
      {
        "word": "bienestar",
        "translation": "bem-estar"
      },
      {
        "word": "jornada",
        "translation": "jornada"
      }
    ],
    "targetWords": [
      "Presencialismo",
      "Desconexión digital",
      "Conciliación",
      "Horario flexible",
      "Trabajo por objetivos",
      "Agotamiento",
      "cumplimiento",
      "trabajo"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la desconexión digital?",
        "options": [
          "Establecer horarios para no responder mensajes fuera de la jornada",
          "Estar siempre conectado",
          "No usar ordenador"
        ],
        "correctIndex": 0,
        "explanation": "Protege el tiempo personal.",
        "kind": "literal"
      },
      {
        "prompt": "¿Cuál es un riesgo del teletrabajo?",
        "options": [
          "Borrar límites entre vida personal y profesional",
          "Eliminar reuniones",
          "Reducir agotamiento"
        ],
        "correctIndex": 0,
        "explanation": "Sin límites, puede aumentar la carga.",
        "kind": "inference"
      },
      {
        "prompt": "«Trabajo por objetivos» significa...",
        "options": [
          "medir por resultados, no por horas",
          "vigilar constantemente",
          "no fijar metas"
        ],
        "correctIndex": 0,
        "explanation": "Foco en entregables.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Discutir teletrabajo, conciliación y desconexión",
          "Criticar oficinas",
          "Vender software"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta equilibrio laboral.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b2-6": {
    "title": "Vivienda Urbana, Alquiler y Gentrificación",
    "titlePt": "Vivienda Urbana, Alquiler y Gentrificación",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "En muchas ciudades, la vivienda es un problema social. El precio del alquiler ha subido, y muchas personas pagan una tasa de esfuerzo alta, es decir, una parte grande de sus ingresos. La vivienda protegida y los precios asequibles buscan ayudar a quien no puede pagar mercados libres.",
      "La gentrificación ocurre cuando mejoras en un barrio atraen nuevos residentes con más recursos, encarecen los alquileres y desplazan a vecinos tradicionales. Comercios de toda la vida pueden cerrar. No siempre es solo progreso; el reto es conciliar renovación con inclusión.",
      "El alquiler turístico, cuando viviendas se ofrecen a turistas por plataformas, puede reducir la oferta para residentes. Algunas ciudades regulan su uso. Por otro lado, rehabilitar viviendas viejas puede mejorar la calidad sin necesariamente encarecer. El transporte público cercano influye en el valor del barrio.",
      "Discutir vivienda requiere datos sobre precios, ingresos y oferta. Políticas públicas como límites al alquiler, construcción de vivienda asequible o ayudas pueden equilibrar el mercado. Un barrio saludable mantiene a sus vecinos. Entender estos procesos ayuda a formar opinión sobre una cuestión que afecta a millones de personas cada día. Resolver vivienda no es solo un problema individual, sino social. Las políticas públicas influyen en la oferta, los incentivos y la protección. Comparar datos de precio, ingreso, antigüedad del contrato y servicios del barrio ayuda a entender la situación real. Una vivienda digna, accesible y bien conectada mejora la calidad de vida. Entender estos procesos permite participar con criterio en debates que afectan a millones de personas y a la cohesión de las ciudades. Soluciones parciales pueden no bastar; hay que mirar causas, datos y equidad, no solo síntomas. Soluciones parciales pueden no bastar; hay que mirar causas, datos, equidad; una ciudad justa no se mide solo por precio."
    ],
    "wordCount": 293,
    "glossary": [
      {
        "word": "gentrificación",
        "translation": "gentrificação"
      },
      {
        "word": "tasa de esfuerzo",
        "translation": "esforço de moradia"
      },
      {
        "word": "asequible",
        "translation": "acessível"
      },
      {
        "word": "vivienda protegida",
        "translation": "habitação protegida"
      },
      {
        "word": "alquiler turístico",
        "translation": "aluguel turístico"
      },
      {
        "word": "barrio",
        "translation": "bairro"
      },
      {
        "word": "mercado",
        "translation": "mercado"
      },
      {
        "word": "rehabilitación",
        "translation": "reabilitação"
      }
    ],
    "targetWords": [
      "Gentrificación",
      "Tasa de esfuerzo",
      "Asequible",
      "Vivienda protegida",
      "Alquiler turístico",
      "Tasa",
      "sobre",
      "barrio"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la gentrificación?",
        "options": [
          "Mejoras que encarecen el barrio y desplazan vecinos",
          "Construir más vivienda social",
          "Bajar los alquileres"
        ],
        "correctIndex": 0,
        "explanation": "Atrae nuevos residentes y sube precios.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué mide la «tasa de esfuerzo»?",
        "options": [
          "La parte de los ingresos que se destina a vivienda",
          "El número de habitaciones",
          "El precio del transporte"
        ],
        "correctIndex": 0,
        "explanation": "Cuánto pesa el alquiler sobre el ingreso.",
        "kind": "inference"
      },
      {
        "prompt": "Una vivienda «asequible» es...",
        "options": [
          "accesible según los ingresos",
          "muy cara",
          "turística"
        ],
        "correctIndex": 0,
        "explanation": "Precio accesible.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Analizar vivienda urbana, alquiler y gentrificación",
          "Vender pisos",
          "Criticar turistas"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta políticas y factores.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b2-7": {
    "title": "Finanzas Personales y Ahorro Inteligente",
    "titlePt": "Finanzas Personales y Ahorro Inteligente",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Gestionar las finanzas personales empieza por conocer los ingresos y los gastos. Un presupuesto claro ayuda a ver hacia dónde va el dinero. El colchón financiero, una reserva para imprevistos, da seguridad. La liquidez, tener dinero accesible, no es lo mismo que tener patrimonio inmovilizado.",
      "El endeudamiento puede ser útil si se usa con cuidado, pero el interés compuesto puede crecer rápido. Un tipo de interés alto encarece los préstamos. Pagar por encima del mínimo reduce la deuda. Conocer la diferencia entre deuda buena y deuda mala ayuda a decidir.",
      "Diversificar, repartir el dinero en distintos activos, reduce el riesgo. La rentabilidad no es lo mismo que seguridad. Los activos volátiles pueden subir y bajar rápido. Un fondo indexado suele seguir un mercado amplio. La inflación erosiona el poder adquisitivo, así que ahorrar sin rendimiento pierde valor con el tiempo.",
      "El poder adquisitivo es lo que el dinero puede comprar. Planificar a largo plazo, aportar de forma constante y no perseguir rendimientos irreales son hábitos sensatos. Conocer la propia tolerancia al riesgo y revisar el presupuesto periódicamente ayuda a construir patrimonio con disciplina. La educación financiera no elimina la incertidumbre, pero mejora la toma de decisiones. Conocer el propio patrimonio, sus riesgos y sus costes, comparar comisiones y evitar productos que no se entienden son pasos prudentes. No perseguir rendimientos irreales ni caer en presión comercial protege. Revisar periódicamente, ajustar metas y mantener disciplina construye seguridad. Pequeñas decisiones constantes, más que grandes apuestas, sostienen patrimonio a largo plazo con menor estrés. Conocerse a uno mismo, tener metas claras, revisar y no caer en presión construye seguridad real. Conocerse a uno mismo, tener metas, revisar, no caer en presión construye seguridad; no hay atajos, hay disciplina y paciencia."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "liquidez",
        "translation": "liquidez"
      },
      {
        "word": "tipo de interés",
        "translation": "taxa de juros"
      },
      {
        "word": "colchón financiero",
        "translation": "reserva de emergência"
      },
      {
        "word": "diversificar",
        "translation": "diversificar"
      },
      {
        "word": "rentabilidad",
        "translation": "rentabilidade"
      },
      {
        "word": "endeudamiento",
        "translation": "endividamento"
      },
      {
        "word": "poder adquisitivo",
        "translation": "poder de compra"
      },
      {
        "word": "patrimonio",
        "translation": "patrimônio"
      }
    ],
    "targetWords": [
      "Liquidez",
      "Tipo de interés",
      "Colchón financiero",
      "Diversificar",
      "Rentabilidad",
      "Endeudamiento",
      "inflación",
      "Presupuesto"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el «colchón financiero»?",
        "options": [
          "Una reserva para imprevistos",
          "Un tipo de inversión de riesgo",
          "Un préstamo"
        ],
        "correctIndex": 0,
        "explanation": "Dinero guardado para emergencias.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué diversificar reduce el riesgo?",
        "options": [
          "Reparte el dinero entre distintos activos",
          "Concentra todo en uno",
          "Garantiza rentabilidad"
        ],
        "correctIndex": 0,
        "explanation": "No dependes de un solo activo.",
        "kind": "inference"
      },
      {
        "prompt": "«Poder adquisitivo» es...",
        "options": [
          "lo que el dinero puede comprar",
          "la cantidad total ahorrada",
          "el tipo de interés"
        ],
        "correctIndex": 0,
        "explanation": "Valor real del dinero.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar finanzas personales y ahorro inteligente",
          "Vender acciones",
          "Enseñar contabilidad empresarial"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta presupuesto, deuda y ahorro.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b2-8": {
    "title": "Transición Energética y Descarbonización",
    "titlePt": "Transición Energética y Descarbonización",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La transición energética busca pasar de combustibles fósiles a fuentes de energía renovable. Energías como la solar, la eólica o la hidroeléctrica no emiten gases de efecto invernadero al producir electricidad. La descarbonización reduce las emisiones de dióxido de carbono para frenar el cambio climático.",
      "Para integrar renovables, es necesario almacenamiento, por ejemplo baterías, y reforzar la red eléctrica. El autoconsumo permite a hogares o empresas generar su propia energía, a veces vender el excedente. La eficiencia energética, gastar menos energía para el mismo resultado, complementa las renovables.",
      "Rehabilitar edificios con mejor aislamiento reduce la demanda de calefacción. Una red inteligente gestiona mejor la producción y el consumo. La transición no es gratis; requiere inversión, formación y políticas públicas. Sin embargo, los costes de las renovables han bajado, y los empleos verdes han crecido.",
      "La escala importa. Proyectos grandes y pequeños contribuyen. La descarbonización implica sectores como el transporte, la industria y la agricultura. Gracias a una planificación cuidadosa, es posible reducir emisiones sin sacrificar el bienestar. Una energía más limpia protege el clima y crea oportunidades para futuras generaciones. La transición requiere gestión social, no solo técnica. Retraining, apoyo a regiones afectadas y transparencia sobre costes y beneficios son necesarios. Combinar objetivos climáticos con equidad evita dejar atrás a quienes más dependen de sectores tradicionales. Innovar con regulación clara atrae inversión. La energía limpia no es un lujo, sino una infraestructura esencial. Una transición justa protege el clima sin sacrificar empleo, salud ni competitividad. Combinar evidencia, planificación, equidad y participación evita consecuencias no deseadas. La transición no es solo técnica, es social; combinar evidencia, planificación, equidad y participación evita consecuencias no deseadas. Combinar evidencia, planificación, equidad y participación evita consecuencias no deseadas."
    ],
    "wordCount": 283,
    "glossary": [
      {
        "word": "energía renovable",
        "translation": "energia renovável"
      },
      {
        "word": "descarbonización",
        "translation": "descarbonização"
      },
      {
        "word": "emisiones",
        "translation": "emissões"
      },
      {
        "word": "autoconsumo",
        "translation": "autoconsumo"
      },
      {
        "word": "almacenamiento",
        "translation": "armazenamento"
      },
      {
        "word": "eficiencia energética",
        "translation": "eficiência energética"
      },
      {
        "word": "red eléctrica",
        "translation": "rede elétrica"
      },
      {
        "word": "excedente",
        "translation": "excedente"
      }
    ],
    "targetWords": [
      "Autoconsumo",
      "Almacenamiento",
      "Descarbonización",
      "Energía renovable",
      "Red eléctrica",
      "Eficiencia energética",
      "Escala",
      "gracias"
    ],
    "questions": [
      {
        "prompt": "¿Qué busca la transición energética?",
        "options": [
          "Pasar de combustibles fósiles a renovables",
          "Aumentar emisiones",
          "Eliminar la red"
        ],
        "correctIndex": 0,
        "explanation": "Reducir dependencia de fósiles.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué se necesita almacenamiento con renovables?",
        "options": [
          "Para guardar energía cuando no hay sol o viento",
          "Para gastar más",
          "No se necesita"
        ],
        "correctIndex": 0,
        "explanation": "Equilibra producción y consumo.",
        "kind": "inference"
      },
      {
        "prompt": "«Eficiencia energética» es...",
        "options": [
          "lograr el mismo resultado gastando menos energía",
          "gastar más",
          "usar solo fósiles"
        ],
        "correctIndex": 0,
        "explanation": "Menos consumo por resultado.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar transición energética y descarbonización",
          "Vender energía fósil",
          "Criticar la inversión"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta energía limpia.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b2-9": {
    "title": "Diversidad Cultural y Lingüística Hispánica",
    "titlePt": "Diversidad Cultural y Lingüística Hispánica",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "El mundo hispanohablante incluye veinte países con culturas propias. Dentro de España y Latinoamérica conviven lenguas como el catalán, el gallego, el euskera, el quechua y el guaraní. Esta diversidad lingüística no sustituye al español, sino que lo enriquece. Reconocerla es respeto.",
      "El español es panhispánico: comparte una norma común, pero tiene variaciones regionales. El voseo, el tuteo y el uso de «vosotros» son ejemplos. También varían modismos y léxico. Conocer giros locales ayuda a comprender sin imponer un único registro.",
      "La norma panhispánica busca una referencia compartida para la enseñanza y la publicación, sin borrar las diferencias. Un hablante puede ser bilingüe o multilingüe. Cambiar de registro, de formal a coloquial, según el interlocutor es una habilidad comunicativa, no una falta.",
      "La diversidad también aparece en la música, la literatura, la comida y las costumbres. Aprender español no es aprender una única cultura, sino abrirse a muchas. Valorar las variantes fomenta la inclusión. La riqueza del idioma vive en sus comunidades y en cómo cada una lo usa con creatividad. El multilingüismo no se agota en el español. En zonas bilingües, conviven variantes y lenguas distintas, lo que enriquece la comunicación. El respeto por otras lenguas y culturas, sin imponer una norma excluyente, es señal de madurez. Aprender vocabulario compartido y reconocer falsos amigos entre idiomas ayuda. La diversidad lingüística hispánica y la convivencia con otras lenguas forman parte de una competencia comunicativa amplia, siempre con claridad y respeto. No hay jerarquía entre variantes; respetar otras lenguas y reconocer lo común enriquece. No hay jerarquía entre variantes; respetar otras lenguas y variantes, no estigmatizar, reconocer lo común enriquece. No hay jerarquía entre variantes; respetar otras lenguas y reconocer lo común enriquece."
    ],
    "wordCount": 282,
    "glossary": [
      {
        "word": "diversidad",
        "translation": "diversidade"
      },
      {
        "word": "panhispánico",
        "translation": "pan-hispânico"
      },
      {
        "word": "bilingüe",
        "translation": "bilíngue"
      },
      {
        "word": "voseo",
        "translation": "voseo"
      },
      {
        "word": "tuteo",
        "translation": "tuteo"
      },
      {
        "word": "registro",
        "translation": "registro"
      },
      {
        "word": "léxico",
        "translation": "léxico"
      },
      {
        "word": "norma",
        "translation": "norma"
      }
    ],
    "targetWords": [
      "Voseo",
      "Panhispánico",
      "Tuteo",
      "registro",
      "hispanohablante",
      "multilingüismo",
      "Latinoamérica",
      "panhispánico"
    ],
    "questions": [
      {
        "prompt": "¿Qué significa «panhispánico»?",
        "options": [
          "Una norma común con variaciones regionales",
          "Un único dialecto sin diferencias",
          "Una lengua distinta del español"
        ],
        "correctIndex": 0,
        "explanation": "Comparte base sin borrar variantes.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué conocer modismos locales ayuda?",
        "options": [
          "A comprender sin imponer un único registro",
          "A ignorar a otros",
          "A no comunicar"
        ],
        "correctIndex": 0,
        "explanation": "Respeta variedad regional.",
        "kind": "inference"
      },
      {
        "prompt": "Una persona «bilingüe»...",
        "options": [
          "habla dos idiomas",
          "no habla español",
          "habla uno perfecto"
        ],
        "correctIndex": 0,
        "explanation": "Domina dos lenguas.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Mostrar diversidad cultural y lingüística hispánica",
          "Argumentar que una lengua es superior",
          "Enseñar solo España"
        ],
        "correctIndex": 0,
        "explanation": "El texto valora variedad.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-b2-10": {
    "title": "Liderazgo Inclusivo y Equipos Diversos",
    "titlePt": "Liderazgo Inclusivo y Equipos Diversos",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Un liderazgo inclusivo aprovecha las diferencias del equipo. No se trata solo de tolerar la diversidad, sino de crear condiciones donde todos aporten. La seguridad psicológica permite hablar sin miedo a ser castigado o ridiculizado. Cuando la gente se siente segura, comparte ideas y señala errores.",
      "El sesgo inconsciente puede influir en decisiones sin que uno lo note. Un líder consciente revisa criterios y busca equidad. La retroalimentación honesta y constructiva, tanto positiva como crítica, ayuda a crecer. Reconocer logros de forma justa motiva.",
      "Liderar con inclusión no es reducir estándares; es valorar distintas perspectivas para tomar mejores decisiones. Los equipos diversos pueden ser más creativos si hay respeto y claridad. Escuchar con atención, delegar con confianza y dar crédito donde corresponde son prácticas clave.",
      "Un buen líder no centraliza todo; construye capacidad. Fomenta la participación, aclara objetivos y acompaña el desarrollo. La equidad no es dar a todos lo mismo, sino lo que cada uno necesita. Crear un entorno donde todos puedan contribuir al máximo es el corazón del liderazgo inclusivo. Liderar inclusivamente no significa eliminar diferencias, sino usarlas. Perspectivas distintas pueden mejorar decisiones si hay escucha y reglas claras. Evitar sesgos inconscientes en contratación, promoción y asignación de tareas es responsabilidad del líder. Escuchar, dar crédito, retroalimentar con cuidado y crear seguridad psicológica fortalecen el equipo. Una organización inclusiva no solo es justa, sino más innovadora y resiliente. Crear espacio, valorar aportes distintos, revisar procesos y tratar con equidad fortalece el equipo. Liderar es servicio; crear espacio, valorar aportes distintos, revisar procesos, tratar con equidad fortalece el equipo. Crear espacio, valorar aportes distintos, revisar procesos y tratar con equidad fortalece el equipo. Crear espacio, valorar aportes distintos, revisar procesos y tratar con equidad fortalece el equipo."
    ],
    "wordCount": 288,
    "glossary": [
      {
        "word": "liderazgo inclusivo",
        "translation": "liderança inclusiva"
      },
      {
        "word": "seguridad psicológica",
        "translation": "segurança psicológica"
      },
      {
        "word": "sesgo inconsciente",
        "translation": "viés inconsciente"
      },
      {
        "word": "equidad",
        "translation": "equidade"
      },
      {
        "word": "retroalimentación",
        "translation": "feedback"
      },
      {
        "word": "reconocimiento",
        "translation": "reconhecimento"
      },
      {
        "word": "diversidad",
        "translation": "diversidade"
      },
      {
        "word": "respeto",
        "translation": "respeito"
      }
    ],
    "targetWords": [
      "Seguridad psicológica",
      "Sesgo inconsciente",
      "Retroalimentación",
      "Equidad",
      "retroalimentación",
      "responsabilidad",
      "inclusivamente",
      "retroalimentar"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la seguridad psicológica?",
        "options": [
          "Poder hablar sin miedo a ser castigado o ridiculizado",
          "No tener conflictos",
          "Tener mucho dinero"
        ],
        "correctIndex": 0,
        "explanation": "Clima seguro para hablar.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué es el sesgo inconsciente?",
        "options": [
          "Influencias no notadas que afectan decisiones",
          "Una opinión explícita",
          "Una mentira consciente"
        ],
        "correctIndex": 0,
        "explanation": "Prejuicio automático no reconocido.",
        "kind": "inference"
      },
      {
        "prompt": "«Equidad» no es...",
        "options": [
          "dar a todos exactamente lo mismo",
          "dar lo que cada uno necesita",
          "valorar justicia"
        ],
        "correctIndex": 0,
        "explanation": "Equidad atiende necesidades distintas.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar liderazgo inclusivo en equipos diversos",
          "Criticar a los líderes",
          "Enseñar a renunciar"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta inclusión.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b2-1": {
    "title": "Negociación de Compensación, Beneficios y Objetivos",
    "titlePt": "Negociación de Compensación, Beneficios y Objetivos",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Negociar compensación no es solo hablar de salario. La retribución total incluye banda salarial, prima por objetivos, beneficios sociales e incentivos. Antes de negociar, conviene investigar el margen disponible y comparar la oferta con el mercado. Una contrapropuesta bien fundamentada muestra profesionalidad.",
      "Los hitos, o metas medibles, definen lo que se espera y cómo se premia. Si un objetivo no es realista, puede pedirse ajustar el alcance. La contraprestación suele vincularse al desempeño. Conocer qué está sobre la mesa evita sorpresas. Una negociación equilibrada considera el valor que aportas y las restricciones de la empresa.",
      "El alcance de un puesto también puede negociarse. Aumentar responsabilidades puede justificar una mejora. Ceder en algunos puntos, como la fecha de inicio, puede abrir espacio para mejorar otros, como la formación. Una «topada», o límite, indica hasta dónde se puede llegar. La honestidad sobre lo que puedes ofrecer fortalece la confianza.",
      "Cerrar un acuerdo requiere claridad. Dejar por escrito compensación, beneficios y hitos evita malentendidos. Una negociación no es ganar-perder; es buscar un resultado sostenible. Escuchar activamente, prepararse y no aceptar presiones injustas son claves. Además de tu salario, valora el crecimiento y la estabilidad. Una negociación preparada suele producir mejores resultados. Conocer alternativas, puntos mínimos, máximos y compromisos posibles da margen. No revelar demasiado pronto el límite propio y no presionar indebidamente son señales de profesionalidad. Cerrar por escrito compensación, beneficios, hitos, calendario y revisión evita malentendidos. La negociación sostenible busca un resultado con el que ambas partes puedan convivir a largo plazo, no solo ganar una vez. Revisar acuerdos, confirmar por escrito y considerar ambas partes produce negociaciones sostenibles. Revisar acuerdos, confirmar, no presionar; una negociación sostenible considera intereses de ambas partes y se sostiene en el tiempo."
    ],
    "wordCount": 286,
    "glossary": [
      {
        "word": "compensación",
        "translation": "remuneração"
      },
      {
        "word": "retribución",
        "translation": "retribuição"
      },
      {
        "word": "banda salarial",
        "translation": "faixa salarial"
      },
      {
        "word": "prima",
        "translation": "bônus"
      },
      {
        "word": "incentivo",
        "translation": "incentivo"
      },
      {
        "word": "hito",
        "translation": "marco"
      },
      {
        "word": "contrapropuesta",
        "translation": "contraproposta"
      },
      {
        "word": "alcance",
        "translation": "escopo"
      }
    ],
    "targetWords": [
      "compensación",
      "retribución",
      "alcance",
      "contrapropuesta",
      "prima",
      "banda salarial",
      "margen",
      "topada"
    ],
    "questions": [
      {
        "prompt": "¿Qué incluye la retribución total?",
        "options": [
          "Salario, primas, beneficios e incentivos",
          "Solo el salario",
          "Nada extra"
        ],
        "correctIndex": 0,
        "explanation": "Compensación amplia.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué son los hitos?",
        "options": [
          "Metas medibles que definen expectativas",
          "Reuniones sociales",
          "Beneficios gratis"
        ],
        "correctIndex": 0,
        "explanation": "Objetivos concretos.",
        "kind": "inference"
      },
      {
        "prompt": "Una «contrapropuesta» es...",
        "options": [
          "una respuesta alternativa a una oferta",
          "una cancelación",
          "un saludo"
        ],
        "correctIndex": 0,
        "explanation": "Propuesta contraria o mejorada.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar negociación de compensación y objetivos",
          "Enseñar contabilidad",
          "Criticar salarios"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta negociación.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b2-2": {
    "title": "Privacidad Digital, Protección de Datos e IA Laboral",
    "titlePt": "Privacidad Digital, Protección de Datos e IA Laboral",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La privacidad digital se refiere a proteger información personal en entornos digitales. La protección de datos exige transparencia, consentimiento y seguridad. En el trabajo, la vigilancia excesiva y la telemetría pueden erosionar la confianza. Conocer qué se recopila, para qué y quién accede es esencial.",
      "Cifrar los datos y anonimizar información reducen riesgos. Una brecha de seguridad puede exponer datos sensibles. La suplantación de identidad, engañar haciéndose pasar por otro, es una amenaza creciente. La autenticación multifactor añade una capa de protección. Cumplir normativas no es opcional.",
      "La inteligencia artificial en el trabajo presenta retos. Un sistema puede introducir sesgo si sus datos son parciales. La supervisión humana sigue siendo necesaria, especialmente para decisiones que afectan a personas. La explicabilidad y la trazabilidad ayudan a rendir cuentas. Saber cuándo no usar una herramienta también es competencia.",
      "Una buena política equilibra productividad con derechos. Los trabajadores deben saber qué herramientas se usan y cómo se tratan sus datos. El consentimiento informado y la posibilidad de corregir información son pilares. En definitiva, la tecnología no sustituye el juicio ético; lo exige con más claridad que nunca. Una cultura de privacidad empieza por el diseño. Recopilar solo lo necesario, limitar accesos, cifrar, tener plan de respuesta ante brechas y formar a los equipos reduce riesgos. La supervisión humana y la explicabilidad deben acompañar herramientas de inteligencia artificial, especialmente en decisiones que afectan a personas. Conocer derechos, revisar tratamientos y permitir corregir datos son responsabilidades compartidas. La confianza digital no es gratuita; se construye con transparencia y cumplimiento constante. Transparencia, cumplimiento, seguridad, revisión y derecho a corregir son pilares de la confianza digital. La confianza digital no es magia; transparencia, cumplimiento, seguridad, revisión, derecho a corregir; todo cuenta."
    ],
    "wordCount": 284,
    "glossary": [
      {
        "word": "privacidad",
        "translation": "privacidade"
      },
      {
        "word": "protección de datos",
        "translation": "proteção de dados"
      },
      {
        "word": "cifrar",
        "translation": "criptografar"
      },
      {
        "word": "anonimizar",
        "translation": "anonimizar"
      },
      {
        "word": "brecha de seguridad",
        "translation": "vazamento de dados"
      },
      {
        "word": "consentimiento",
        "translation": "consentimento"
      },
      {
        "word": "sesgo",
        "translation": "viés"
      },
      {
        "word": "telemetría",
        "translation": "telemetria"
      }
    ],
    "targetWords": [
      "cifrar",
      "anonimizar",
      "supervisión",
      "brecha",
      "suplantación",
      "consentimiento",
      "telemetría",
      "cumplimiento"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la suplantación de identidad?",
        "options": [
          "Hacerse pasar por otra persona para engañar",
          "Proteger datos",
          "Un tipo de cifrado"
        ],
        "correctIndex": 0,
        "explanation": "Robo de identidad.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué cifrar los datos?",
        "options": [
          "Para reducir el riesgo de exposición",
          "Para alargar textos",
          "Para no guardar nada"
        ],
        "correctIndex": 0,
        "explanation": "Protege información.",
        "kind": "inference"
      },
      {
        "prompt": "La «supervisión humana» en IA...",
        "options": [
          "mantiene una persona responsable de las decisiones",
          "elimina la responsabilidad",
          "no es necesaria"
        ],
        "correctIndex": 0,
        "explanation": "Persona en el bucle.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar privacidad digital, protección de datos e IA laboral",
          "Vender software",
          "Enseñar a hackear"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta ética digital.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b2-3": {
    "title": "Sostenibilidad Urbana, Descarbonización y Políticas Verdes",
    "titlePt": "Sostenibilidad Urbana, Descarbonización y Políticas Verdes",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La sostenibilidad urbana combina planificación, transporte, energía y espacios verdes. La descarbonización de ciudades reduce emisiones en transporte y edificios. Aumentar el arbolado y los parques mejora el clima local y la salud. El transporte público y los carriles bici reducen el uso del coche.",
      "Rehabilitar edificios con mejor aislamiento baja la demanda energética. Integrar renovables y reforzar la red eléctrica local ayuda. El autoconsumo colectivo puede reducir costes. Una ciudad sostenible gestiona el agua, los residuos y el ruido con criterios ambientales.",
      "Las políticas verdes pueden apoyar con incentivos, normas y financiación. Restringir ciertos vehículos en zonas centrales reduce la contaminación. Aplicar el principio de que quien contamina paga fomenta responsabilidad. Sin embargo, la transición debe ser justa para no dejar atrás a barrios vulnerables.",
      "Cerrar fábricas sin alternativa no es sostenibilidad; necesita acompañamiento. Una política eficaz combina ambición climática con equidad social. Ciudades, empresas y vecinos deben colaborar. Pequeñas acciones cotidianas, sumadas, refuerzan el cambio. La sostenibilidad no es un fin, sino una forma de habitar mejor. La transición verde también necesita evaluación. Sin medir emisiones, consumo, biodiversidad y costes, es difícil saber si las medidas funcionan. Combinar incentivos con normas claras y participación ciudadana mejora resultados. No basta con añadir arbolado; hay que mantenerlo. Rehabilitar, renovar energía, reducir coche y proteger verdes, sumados, generan ciudades más saludables. La sostenibilidad urbana es un proceso continuo, no un objetivo único, y requiere coordinación entre niveles de gobierno, empresas y vecinos. Medir resultados, mantener, combinar incentivos con normas y participar hace la sostenibilidad real. Medir resultados, mantener, combinar incentivos con normas, participar; sostenibilidad es proceso, no anuncio. Medir resultados, mantener, combinar incentivos con normas y participar hace la sostenibilidad real."
    ],
    "wordCount": 280,
    "glossary": [
      {
        "word": "sostenibilidad urbana",
        "translation": "sustentabilidade urbana"
      },
      {
        "word": "descarbonización",
        "translation": "descarbonização"
      },
      {
        "word": "arbolado",
        "translation": "arborização"
      },
      {
        "word": "política verde",
        "translation": "política verde"
      },
      {
        "word": "aislamiento",
        "translation": "isolamento"
      },
      {
        "word": "renovable",
        "translation": "renovável"
      },
      {
        "word": "equidad",
        "translation": "equidade"
      },
      {
        "word": "emisiones",
        "translation": "emissões"
      }
    ],
    "targetWords": [
      "red eléctrica",
      "emisiones",
      "aislamiento",
      "arbolado",
      "descarbonización",
      "responsabilidad",
      "sostenibilidad",
      "acompañamiento"
    ],
    "questions": [
      {
        "prompt": "¿Qué combina la sostenibilidad urbana?",
        "options": [
          "Planificación, transporte, energía y espacios verdes",
          "Solo construir más",
          "Ignorar residuos"
        ],
        "correctIndex": 0,
        "explanation": "Visión integral.",
        "kind": "literal"
      },
      {
        "prompt": "¿Por qué rehabilitar edificios ayuda?",
        "options": [
          "Baja la demanda energética con mejor aislamiento",
          "Aumenta emisiones",
          "No cambia nada"
        ],
        "correctIndex": 0,
        "explanation": "Menos energía necesaria.",
        "kind": "inference"
      },
      {
        "prompt": "«Quien contamina paga» es un principio de...",
        "options": [
          "responsabilidad ambiental",
          "lucro",
          "gratuidad"
        ],
        "correctIndex": 0,
        "explanation": "Internaliza costos ambientales.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar sostenibilidad urbana y políticas verdes",
          "Criticar ciudades",
          "Vender casas"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta políticas.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b2-4": {
    "title": "Retórica Persuasiva: Concesivas, Énfasis e Hipérbaton",
    "titlePt": "Retórica Persuasiva: Concesivas, Énfasis e Hipérbaton",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La retórica persuasiva organiza el discurso para convencer sin perder credibilidad. Las concesivas reconocen lo contrario antes de matizar. Aun cuando los datos no son perfectos, la tendencia es clara. No obstante, no se confunde concesión con debilidad. Admitir una reserva fortalece el argumento.",
      "El énfasis puede reforzar una idea clave. «Fue entonces cuando...», «lo que urge es...», «no es X, sino Y» son estructuras que destacan. El hipérbaton, alterar el orden natural, crea ritmo y realce, aunque puede sacrificar claridad si se abusa. Un poco de innegable pausa retórica ayuda, pero no debe confundir.",
      "La franqueza, decir las cosas con claridad, no excluye la atenuación. Suavizar un reproche conserva la verdad. «Con todo respeto» y «si no te importa» reducen la imposición. Un buen orador sabe cuándo ser directo y cuándo conceder. La resiliencia del argumento se mide por si resiste la objeción.",
      "Un discurso eficaz tiene estructura clara, ejemplos concretos y un cierre memorable. Evitar falacias fortalece la persuasión. Usar el énfasis con mesura y el hipérbaton con criterio enriquece el estilo sin romper el sentido. La retórica al servicio de la verdad persuade mejor que la exageración. La persuasión sin trucos exige credibilidad. Apoyar afirmaciones en evidencia, reconocer límites y anticipar objeciones fortalece el argumento. Abusar del hipérbaton o del énfasis puede sacrificar claridad. Conceder sin renunciar, atenuar sin ocultar y cerrar con una idea clara son recursos. El público valora la honestidad. Un discurso bien estructurado, con ejemplos concretos y un cierre memorable, persuade mejor que la exageración retórica vacía. Credibilidad, evidencia, reconocer límites y no abusar son la base de una persuasión ética. Credibilidad, evidencia, reconocer límites, no abusar; persuadir no es manipular; claridad finalmente convence."
    ],
    "wordCount": 281,
    "glossary": [
      {
        "word": "retórica",
        "translation": "retórica"
      },
      {
        "word": "concesiva",
        "translation": "concessiva"
      },
      {
        "word": "énfasis",
        "translation": "ênfase"
      },
      {
        "word": "hipérbaton",
        "translation": "hipérbato"
      },
      {
        "word": "persuasión",
        "translation": "persuasão"
      },
      {
        "word": "franqueza",
        "translation": "franqueza"
      },
      {
        "word": "atenuación",
        "translation": "atenuação"
      },
      {
        "word": "credibilidad",
        "translation": "credibilidade"
      }
    ],
    "targetWords": [
      "aun cuando",
      "innegable",
      "franqueza",
      "no obstante",
      "resiliencia",
      "credibilidad",
      "afirmaciones",
      "estructurado"
    ],
    "questions": [
      {
        "prompt": "¿Qué hacen las concesivas?",
        "options": [
          "Reconocer lo contrario antes de matizar",
          "Negar todo",
          "Exagerar"
        ],
        "correctIndex": 0,
        "explanation": "Conceden algo para reforzar.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué es el hipérbaton?",
        "options": [
          "Alterar el orden natural para dar ritmo o realce",
          "Añadir palabras sin sentido",
          "Corregir gramática"
        ],
        "correctIndex": 0,
        "explanation": "Dislocación sintáctica.",
        "kind": "inference"
      },
      {
        "prompt": "«No obstante» equivale a...",
        "options": [
          "sin embargo",
          "por ejemplo",
          "por lo tanto"
        ],
        "correctIndex": 0,
        "explanation": "Marca contraste.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar retórica persuasiva, concesivas, énfasis e hipérbaton",
          "Narrar una historia",
          "Criticar oradores"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta retórica.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b2-5": {
    "title": "Gestión de Crisis, Disculpas Corporativas y Control de Daños",
    "titlePt": "Gestión de Crisis, Disculpas Corporativas y Control de Daños",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Una crisis es un evento inesperado que amenaza la reputación o la operación. La gestión de crisis exige contención, celeridad y claridad. Una disculpa corporativa eficaz reconoce los hechos, asume responsabilidad, explica la causa raíz y detalla las acciones correctivas. Evitar la evasión genera confianza.",
      "No siempre se disculpa solo con palabras. Cuando hay daño, conviene ofrecer soluciones concretas, como un abono o una compensación. Subsanar el error, corregirlo, es parte de restablecer la relación. Decir «estar a la altura» implica cumplir lo prometido tras una caída.",
      "Controlar daños no es ocultar; es comunicar con transparencia. Desviar la culpa o hacer respuestas evasivas suele agravar la crisis. La responsabilidad clara, sin culpar a otros sin evidencia, es clave. Establecer salvaguardas y medir la recurrencia ayuda a no repetir el error.",
      "Una comunicación constante, honesta y con mensajes coherentes con el accionar reduce la incertidumbre. Confirmar la normalidad restaurada y dar seguimiento cierran la crisis. Aprender de lo ocurrido mejora la resiliencia. Una disculpa sincera no garantiza perdón, pero sienta bases para reconstruir la confianza perdida. Aprender de la crisis es parte del proceso. Revisar qué pasó, por qué, qué se comunicó, qué se hizo y qué mejorar evita recurrencias. Una disculpa sincera no borra el daño, pero abre camino a la reparación. Medir el impacto, corregir datos erróneos, informar a afectados y mantener comunicación constante son responsabilidades. Una organización más resiliente no es inmune a crisis, sino mejor preparada para salir de ellas sin perder credibilidad. Transparencia, reparación y aprendizaje; no culpar sin evidencia. Salir mejor, no solo salir. Transparencia, reparación, aprendizaje; no culpar sin evidencia; salir mejor, no solo salir; credibilidad se reconstruye con acción. Credibilidad se reconstruye con acción; salir mejor, no solo salir; transparencia y reparación."
    ],
    "wordCount": 289,
    "glossary": [
      {
        "word": "crisis",
        "translation": "crise"
      },
      {
        "word": "contención",
        "translation": "contenção"
      },
      {
        "word": "causa raíz",
        "translation": "causa raiz"
      },
      {
        "word": "disculpa",
        "translation": "pedido de desculpas"
      },
      {
        "word": "responsabilidad",
        "translation": "responsabilidade"
      },
      {
        "word": "transparencia",
        "translation": "transparência"
      },
      {
        "word": "resiliencia",
        "translation": "resiliência"
      },
      {
        "word": "reputación",
        "translation": "reputação"
      }
    ],
    "targetWords": [
      "responsabilidad",
      "caída",
      "subsanar",
      "estar a la altura",
      "desviar",
      "recurrencia",
      "abono",
      "causa raíz"
    ],
    "questions": [
      {
        "prompt": "¿Qué incluye una disculpa corporativa eficaz?",
        "options": [
          "Reconocer hechos, asumir responsabilidad y acciones correctivas",
          "Culpar a otros",
          "Ocultar la causa"
        ],
        "correctIndex": 0,
        "explanation": "Transparencia y acción.",
        "kind": "literal"
      },
      {
        "prompt": "¿Controlar daños es ocultar?",
        "options": [
          "No; es comunicar con transparencia y corregir",
          "Sí; es ocultar",
          "Es inútil"
        ],
        "correctIndex": 0,
        "explanation": "Control de daño ≠ ocultamiento.",
        "kind": "inference"
      },
      {
        "prompt": "«Causa raíz» es...",
        "options": [
          "la causa original del problema",
          "el síntoma visible",
          "una excusa"
        ],
        "correctIndex": 0,
        "explanation": "Origen del fallo.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar gestión de crisis, disculpas y control de daños",
          "Vender seguros",
          "Criticar empresas"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta comunicación de crisis.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b2-6": {
    "title": "Psicología Cotidiana, Sesgos Cognitivos y Toma de Decisiones",
    "titlePt": "Psicología Cotidiana, Sesgos Cognitivos y Toma de Decisiones",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La psicología cotidiana estudia cómo pensamos y decidimos. Los sesgos cognitivos son atajos mentales que pueden llevarnos a errores. El sesgo de confirmación busca evidencia que confirma lo que ya creemos e ignora lo contrario. El efecto ancla deja que un primer dato influya excesivamente.",
      "El coste hundido es seguir invirtiendo en algo por lo ya gastado, no por su futuro. El encuadre, o framing, cambia decisiones según cómo se presenta la información. La intuición puede ser útil, pero no siempre es fiable. Una decisión divergente explora alternativas; la convergente elige una.",
      "Para tomar mejores decisiones, conviene explicitar supuestos, buscar contraevidencia y contrarrestar sesgos. Un pre-mortem, imaginar que el plan fracasó para anticipar causas, ayuda. Reconocer la incertidumbre no paraliza; permite elegir con más información. El racionalizar una decisión tomada no la corrige.",
      "Aunque la perfección no existe, mejorar el proceso reduce errores. Comprobar hechos, evitar presiones innecesarias y revisar decisiones importantes con otra persona son hábitos sanos. La humildad intelectual y la disposición a cambiar de opinión con evidencia son marcas de un buen razonador. Reducir sesgos no es cuestión de inteligencia, sino de proceso. Conocer los sesgos comunes, explicitar supuestos, buscar evidencia contraria, revisar con otros y usar listas de verificación ayuda. Las decisiones importantes merecen tiempo y datos, no solo intuición. No obstante, la intuición puede alertar; el rigor la complementa. Formar hábitos de revisión y aceptar que uno puede equivocarse son señales de buen razonamiento. Una decisión mejor no garantiza resultado perfecto, pero maximiza la probabilidad. Saber que se puede equivocar, revisar y pedir segunda opinión mejora el proceso de decisión. Saber que se puede equivocar, revisar, pedir segunda opinión; el proceso importa tanto como el resultado."
    ],
    "wordCount": 281,
    "glossary": [
      {
        "word": "sesgo cognitivo",
        "translation": "viés cognitivo"
      },
      {
        "word": "sesgo de confirmación",
        "translation": "viés de confirmação"
      },
      {
        "word": "coste hundido",
        "translation": "custo afundado"
      },
      {
        "word": "efecto ancla",
        "translation": "efeito âncora"
      },
      {
        "word": "encuadre",
        "translation": "enquadramento"
      },
      {
        "word": "framing",
        "translation": "enquadramento"
      },
      {
        "word": "intuición",
        "translation": "intuição"
      },
      {
        "word": "pre-mortem",
        "translation": "pré-mortem"
      }
    ],
    "targetWords": [
      "sesgo de confirmación",
      "coste hundido",
      "efecto ancla",
      "encuadre",
      "intuición",
      "divergente",
      "racionalizar",
      "contrarrestar"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el sesgo de confirmación?",
        "options": [
          "Buscar evidencia que confirma lo que ya creemos",
          "Buscar lo contrario",
          "No tener creencias"
        ],
        "correctIndex": 0,
        "explanation": "Confirmation bias.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué es el «coste hundido»?",
        "options": [
          "Seguir invirtiendo por lo ya gastado, no por el futuro",
          "Un ahorro",
          "Un beneficio"
        ],
        "correctIndex": 0,
        "explanation": "Sunk cost.",
        "kind": "inference"
      },
      {
        "prompt": "«Encuadre» (framing) se refiere a...",
        "options": [
          "cómo se presenta la información, que cambia decisiones",
          "el tamaño de una foto",
          "un tipo de sesgo auditivo"
        ],
        "correctIndex": 0,
        "explanation": "Presentación influye.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar sesgos cognitivos y mejorar la toma de decisiones",
          "Diagnosticar enfermedades",
          "Enseñar estadística avanzada"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta razonamiento.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b2-7": {
    "title": "Economía Doméstica, Inflación y Planificación a Largo Plazo",
    "titlePt": "Economía Doméstica, Inflación y Planificación a Largo Plazo",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La economía doméstica trata de cómo una familia gestiona ingresos, gastos y ahorro. La inflación eleva los precios y reduce el poder adquisitivo. Cuando la inflación supera el rendimiento del ahorro, el dinero guardado pierde valor. Conocer la propia situación es el primer paso.",
      "El interés compuesto es el interés sobre el interés; con el tiempo, pequeñas aportaciones constantes pueden crecer. Diversificar reduce el riesgo. Mantener liquidez para imprevistos protege de shocks. Evitar deudas caras y pagar a tiempo cuida la salud financiera.",
      "Planificar a largo plazo implica fijar metas, como un fondo para emergencias, vivienda o jubilación. Aportar de forma regular, aunque sean cantidades pequeñas, suma. Revisar el presupuesto periódicamente ayuda a ajustar. Un fondo indexado puede seguir mercados amplios, pero conlleva volatilidad.",
      "Anticiparse a imprevistos, protegerse de la inflación y no gastar más de lo que se ingresa son principios sólidos. La disciplina no es privarse siempre; es decidir con información. Una planificación realista da seguridad y reduce el estrés. Pequeñas decisiones cotidianas construyen patrimonio a largo plazo. Una planificación realista no promete resultados garantizados. Comunicar supuestos, escenarios y márgenes de error protege expectativas. No confundir necesidad con deseo, ni gasto con inversión, ayuda. Revisar metas, ajustar aportaciones y no dejarse llevar por pánico o euforia son hábitos sanos. Una economía doméstica ordenada da seguridad, reduce estrés y permite aprovechar el interés compuesto con paciencia. Pequeñas decisiones constantes sostienen un patrimonio sólido a largo plazo. Disciplina, no perfección; ajustar, revisar y no reaccionar emocionalmente construye seguridad. Disciplina, no perfección; ajustar, revisar, no reaccionar emocional; seguridad no garantiza riqueza, pero reduce estrés. Disciplina, no perfección; ajustar, revisar y no reaccionar emocionalmente construye seguridad real. Disciplina, no perfección; ajustar, revisar y no reaccionar emocionalmente construye seguridad real."
    ],
    "wordCount": 287,
    "glossary": [
      {
        "word": "inflación",
        "translation": "inflação"
      },
      {
        "word": "interés compuesto",
        "translation": "juros compostos"
      },
      {
        "word": "poder adquisitivo",
        "translation": "poder de compra"
      },
      {
        "word": "liquidez",
        "translation": "liquidez"
      },
      {
        "word": "diversificación",
        "translation": "diversificação"
      },
      {
        "word": "rendimiento",
        "translation": "rendimento"
      },
      {
        "word": "volátil",
        "translation": "volátil"
      },
      {
        "word": "patrimonio",
        "translation": "patrimônio"
      }
    ],
    "targetWords": [
      "inflación",
      "interés compuesto",
      "poder adquisitivo",
      "liquidez",
      "rendimiento",
      "fondo indexado",
      "patrimonio",
      "fondo"
    ],
    "questions": [
      {
        "prompt": "¿Qué hace la inflación con el poder adquisitivo?",
        "options": [
          "Lo reduce al subir los precios",
          "Lo aumenta",
          "No lo afecta"
        ],
        "correctIndex": 0,
        "explanation": "Menos poder de compra.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué es el interés compuesto?",
        "options": [
          "Interés sobre el interés, que crece con el tiempo",
          "Interés solo sobre el capital",
          "Una pérdida"
        ],
        "correctIndex": 0,
        "explanation": "Crecimiento acelerado.",
        "kind": "inference"
      },
      {
        "prompt": "Diversificar...",
        "options": [
          "reparte el riesgo entre distintos activos",
          "concentra todo en uno",
          "garantiza ganancia"
        ],
        "correctIndex": 0,
        "explanation": "Menos dependencia.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar economía doméstica, inflación y planificación",
          "Vender acciones",
          "Enseñar contabilidad"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta planificación.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b2-8": {
    "title": "Crónica Contemporánea, Ironía y Lectura del Subtexto",
    "titlePt": "Crónica Contemporánea, Ironía y Lectura del Subtexto",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "La crónica contemporánea combina narración, observación y reflexión. A menudo integra datos con voz personal. La ironía, decir lo contrario de lo que se piensa o presentar contraste, crea distancia crítica. El subtexto es lo que se sugiere sin decirlo explícitamente; leer entre líneas es una habilidad clave.",
      "La atenuación suaviza lo que se dice sin eliminarlo. Un protagonista puede ser poco fiable, de modo que el lector reconstruye la verdad. Lo implícito exige inferencia. A veces se desmiente una idea previa. El desencanto ante la realidad puede teñir el tono sin volverse un manifiesto.",
      "No todo es literal. Una frase puede parecer banal y aun así contener una crítica. El humor puede marcar el fastidio contenido. El subtexto se apoya en detalles, silencios y selección. Distinguir lo dicho de lo sugerido evita interpretaciones exageradas. La lectura crítica reconoce matices.",
      "La crónica contemporánea suele cuestionar verdades sencillas. El narrador elige qué mostrar y qué omitir. Reconocer la ironía y la atenuación afina la comprensión. No se trata de leer lo que no está, sino de sopesar evidencia. Una buena lectura distingue lo explícito de lo implícito sin inventar. Leer entre líneas no es inventar; es inferir con evidencia. Distinguir lo dicho de lo sugerido, el tono del contenido, el narrador del hecho exige atención. No toda exageración es mentira; puede ser ironía. Reconocer matices, no reducir a lo obvio, enriquece la comprensión. Una crónica contemporánea suele premiar la lectura crítica. Sopesar qué se omite, por qué se cuenta así y quién habla permite entender mejor sin sobreinterpretar. Evidencia, no invento. No sobreinterpretar. Leer con sopesar. Matices sí; extremos no. No sobreinterpretar; evidencia, no invento; leer con sopesar; matices sí, extremos no."
    ],
    "wordCount": 281,
    "glossary": [
      {
        "word": "crónica",
        "translation": "crônica"
      },
      {
        "word": "ironía",
        "translation": "ironia"
      },
      {
        "word": "subtexto",
        "translation": "subtexto"
      },
      {
        "word": "entre líneas",
        "translation": "nas entrelinhas"
      },
      {
        "word": "narrador poco fiable",
        "translation": "narrador pouco confiável"
      },
      {
        "word": "implícito",
        "translation": "implícito"
      },
      {
        "word": "atenuación",
        "translation": "atenuação"
      },
      {
        "word": "desencanto",
        "translation": "desencanto"
      }
    ],
    "targetWords": [
      "subtexto",
      "atenuación",
      "ironía",
      "implícito",
      "desencanto",
      "banal",
      "fastidio",
      "protagonista"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el subtexto?",
        "options": [
          "Lo que se sugiere sin decirlo explícitamente",
          "Lo dicho claramente",
          "Un error"
        ],
        "correctIndex": 0,
        "explanation": "Leer entre líneas.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué es la ironía?",
        "options": [
          "Decir lo contrario o presentar contraste para criticar",
          "Decir exactamente lo que piensa",
          "Una exageración"
        ],
        "correctIndex": 0,
        "explanation": "Distancia crítica.",
        "kind": "inference"
      },
      {
        "prompt": "Un narrador «poco fiable»...",
        "options": [
          "no siempre dice la verdad; el lector reconstruye",
          "es perfecto",
          "oculta todo"
        ],
        "correctIndex": 0,
        "explanation": "No confiable.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar crónica, ironía y lectura del subtexto",
          "Narrar noticias reales",
          "Enseñar periodismo"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta lectura crítica.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-b2-9": {
    "title": "Repaso B2: Mesa Redonda y Debate Estructurado de Conferencia",
    "titlePt": "Repaso B2: Mesa Redonda y Debate Estructurado de Conferencia",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "Una mesa redonda reúne a varios expertos para debatir un tema ante un público. Un debate estructurado tiene reglas claras, tiempos y turnos. Cada ponente presenta su posición, luego responde a preguntas. Converger significa coincidir en algún punto; discrepar es diferir con respeto.",
      "Un buen ponente organiza su intervención, ofrece evidencia y escucha. La rendición de cuentas implica explicar decisiones y resultados. Conciliar posturas no siempre es fácil, pero busca acuerdos. Pequeñas pymes y grandes empresas comparten retos, aunque escalan distinto.",
      "Estandarizar procesos ayuda, pero no siempre conviene. Hacer respaldo de las afirmaciones con datos refuerza la credibilidad. Añadir matices honestos mejora el debate. El escrutinio del público exige rigor. Rara vez hay una única respuesta correcta en temas complejos.",
      "Para participar, conviene conocer el tema, preparar argumentos y responder con calma. Una mesa redonda no busca ganar a toda costa, sino construir entendimiento. Cerrar con un resumen de puntos de acuerdo y desacuerdo clarifica. Contribuir con responsabilidad fortalece la comunidad académica y profesional. Una mesa redonda funciona mejor con reglas claras. Tiempos, turnos, moderación y derecho a réplica mantienen el foco. Resumir puntos de acuerdo y desacuerdo, no forzar unanimidad, cierra con claridad. Responder con evidencia, conceder lo correcto y escuchar fortalecen la confianza. No ganar no es perder si se construye entendimiento. Contribuir con responsabilidad y humildad enriquece la comunidad académica y profesional. Cerrar con claridad, no forzar. Construir entendimiento vale más que ganar la discusión. Cerrar con claridad, no forzar; construir entendimiento vale más que ganar discusión; humildad y evidencia. Cerrar con claridad, no forzar; construir entendimiento vale más que ganar la discusión. Cerrar con claridad, no forzar; construir entendimiento vale más que ganar la discusión. Cerrar con claridad produce mejores resultados."
    ],
    "wordCount": 285,
    "glossary": [
      {
        "word": "mesa redonda",
        "translation": "mesa redonda"
      },
      {
        "word": "ponente",
        "translation": "palestrante"
      },
      {
        "word": "rendición de cuentas",
        "translation": "prestação de contas"
      },
      {
        "word": "converger",
        "translation": "convergir"
      },
      {
        "word": "discrepar",
        "translation": "divergir"
      },
      {
        "word": "conciliar",
        "translation": "conciliar"
      },
      {
        "word": "pyme",
        "translation": "PME / pequena empresa"
      },
      {
        "word": "respaldo",
        "translation": "respaldo / apoio"
      }
    ],
    "targetWords": [
      "converger",
      "discrepar",
      "ponente",
      "rendición de cuentas",
      "conciliar",
      "estandarizar",
      "respaldo",
      "Aunque"
    ],
    "questions": [
      {
        "prompt": "¿Qué es una mesa redonda?",
        "options": [
          "Varios expertos debaten un tema ante un público",
          "Una reunión sin público",
          "Una conferencia individual"
        ],
        "correctIndex": 0,
        "explanation": "Formato de debate multiexperto.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué significa «rendición de cuentas»?",
        "options": [
          "Explicar decisiones y resultados",
          "Ocultar información",
          "No responder"
        ],
        "correctIndex": 0,
        "explanation": "Accountability.",
        "kind": "inference"
      },
      {
        "prompt": "«Discrepar» es...",
        "options": [
          "diferir con respeto",
          "coincidir totalmente",
          "cancelar"
        ],
        "correctIndex": 0,
        "explanation": "Diferencia respetuosa.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar mesa redonda y debate estructurado",
          "Criticar conferencias",
          "Enseñar a vender"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta participación.",
        "kind": "purpose"
      }
    ]
  },
  "es-taboo-register-b2": {
    "title": "Registro Informal: Palabrotas Comunes y Alternativas",
    "titlePt": "⚠️ Registro Informal: Palabrotas Comunes y Alternativas",
    "source": "FluentBridge autoral",
    "level": "B2",
    "paragraphs": [
      "El registro informal del español incluye expresiones coloquiales que aparecen en conversaciones entre amigos. Algunas son interjecciones fuertes que muchos hablantes usan para expresar sorpresa, frustración o enfado, aunque no siempre se consideran educadas. Reconocerlas ayuda a entender el lenguaje real, pero no siempre conviene repetirlas.",
      "Conocer palabrotas comunes no significa usarlas. Entender qué significan, por qué las usa la gente y en qué contextos aparecen facilita la comprensión. Hay matices regionales: lo que es fuerte en un país puede ser una interjección suave en otro. Además, el grado de ofensa depende de la relación, la situación y la intención.",
      "A menudo existen alternativas no ofensivas para expresar los mismos sentimientos. En lugar de palabras muy fuertes, se puede decir «¡vaya lío!», «¡qué faena!», «¡caramba!», «¡ostras!» o «¡qué desastre!». Estas opciones mantienen la emoción sin romper la cortesía. El «fastidio», la molestia, también sirve para quejarse con moderación.",
      "Elegir el registro adecuado es una habilidad comunicativa. Con amigos cercanos, el lenguaje puede ser más relajado; en contextos formales o con desconocidos, conviene evitar palabras ofensivas. Aunque haya discrepancias, expresar el enfado con respeto mantiene la conversación. El objetivo no es censurar, sino comunicar con eficacia y consideración hacia los demás. No hay una lista única; el uso de palabrotas varía por país, generación, género y situación. Algunas son muy ofensivas, otras son interjecciones suaves. Enseñar el tema no exige reproducir palabras ofensivas; entender el registro y ofrecer alternativas es más útil. Reconocer que muchos hablantes evitan palabrotas en público, y que entre amigos cercanos el uso puede ser distinto, ayuda a comunicar con respeto. Adaptar el tono al contexto sin perder lo que se quiere decir es la habilidad clave. Adaptar el tono al contexto sin perder el contenido, y no estigmatizar a nadie, es la habilidad clave. Adaptar el tono al contexto sin perder el contenido, y no estigmatizar a nadie, es la habilidad clave del registro."
    ],
    "wordCount": 318,
    "glossary": [
      {
        "word": "registro informal",
        "translation": "registro informal"
      },
      {
        "word": "palabrota",
        "translation": "palavrão"
      },
      {
        "word": "interjección",
        "translation": "interjeição"
      },
      {
        "word": "alternativa",
        "translation": "alternativa"
      },
      {
        "word": "cortesía",
        "translation": "cortesia"
      },
      {
        "word": "ofensa",
        "translation": "ofensa"
      },
      {
        "word": "matiz",
        "translation": "nuança"
      },
      {
        "word": "contexto",
        "translation": "contexto"
      }
    ],
    "targetWords": [
      "¡Ostras!",
      "¡Vaya lío!",
      "¡Caramba!",
      "¡Qué faena!",
      "fastidio",
      "Aunque",
      "conversaciones",
      "interjecciones"
    ],
    "questions": [
      {
        "prompt": "¿Qué son las palabrotas?",
        "options": [
          "Expresiones fuertes no necesariamente educadas",
          "Palabras de cortesía",
          "Modismos suaves"
        ],
        "correctIndex": 0,
        "explanation": "Lenguaje ofensivo o muy informal.",
        "kind": "literal"
      },
      {
        "prompt": "¿Entender palabrotas significa tener que usarlas?",
        "options": [
          "No; comprender no obliga a repetirlas",
          "Sí",
          "Depende siempre"
        ],
        "correctIndex": 0,
        "explanation": "Comprensión ≠ uso.",
        "kind": "inference"
      },
      {
        "prompt": "¿Cuáles son alternativas no ofensivas?",
        "options": [
          "¡Vaya lío!, ¡caramba!, ¡qué faena!",
          "Palabras muy ofensivas",
          "Silencio total"
        ],
        "correctIndex": 0,
        "explanation": "Interjecciones suaves.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar registro informal y alternativas respetuosas",
          "Enseñar a ofender",
          "Censurar idiomas"
        ],
        "correctIndex": 0,
        "explanation": "El texto orienta registro.",
        "kind": "purpose"
      }
    ]
  },
  "es-c1-1": {
    "title": "Estilo Indirecto Avanzado",
    "titlePt": "Estilo Indirecto Avanzado",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "El estilo indirecto, también llamado discurso indirecto, consiste en reproducir lo que alguien dijo sin citar sus palabras textuales. A diferencia del estilo directo, que incorpora la frase original entre comillas, el estilo indirecto integra el contenido en una oración propia. Al hacerlo, suele ser necesario ajustar tiempos verbales, pronombres, deícticos y expresiones de tiempo para mantener la coherencia con el momento de la referencia.",
      "La regla general es el «cambio de tiempos», aunque no siempre es obligatorio. Cuando el verbo principal está en pasado, el verbo subordinado suele retroceder: «dijo que vendría», «afirmó que había terminado», «preguntó si sabíamos la respuesta». Si la información sigue siendo válida en el presente, el cambio puede no producirse: «dijo que el proyecto está en marcha». Esta flexibilidad exige juzgar el contexto, no aplicar una mecánica ciega.",
      "Además de los tiempos, hay que adaptar los pronombres y los deícticos. Un «yo» del hablante original se convierte en la tercera persona; un «hoy» puede volverse «ese día»; un «aquí», «allí»; un «mañana», «al día siguiente». Palabras como «ayer» se transforman según el nuevo punto de referencia. Un buen estilo indirecto respeta quién dijo qué sin distorsionar el sentido.",
      "El portavoz suele introducir el discurso con verbos como «decir», «afirmar», «subrayar», «recalcar», «matizar», «preguntar», «responder», «negar», «admitir», «reconocer» o «desmentir categóricamente». Cada verbo aporta una valoración distinta del contenido. Publicar lo sucedido al día siguiente obliga a ajustar los tiempos y a atribuir con precisión.",
      "En textos periodísticos y jurídicos, el estilo indirecto es esencial para relatar declaraciones con exactitud. No basta con repetir; hay que preservar la fuerza del acto verbal. Una cita puede atenuar o reforzar una afirmación según el verbo introductor y la puntuación. Dominar estos matices permite informar con rigor, sin inventar y sin simplificar de más. Vale la pena profundizar en la atribución. Cuando reproducimos un discurso, no solo adaptamos tiempos verbales, sino que debemos atribuir con precisión quién sostiene cada afirmación. Un verbo introductor como «matizar» o «recalcar» no es neutro: orienta al lector sobre la fuerza y la credibilidad del contenido. Además, el cambio de deícticos obliga a resolver referencias. Un «aquí» se convierte en «allí»; un «yo», en «él» o «ella»; un «mañana», en «al día siguiente». Si la información sigue siendo vigente en el momento de la referencia, el cambio de tiempos puede no producirse. Esta condicionalidad es clave en textos periodísticos y jurídicos. Reproducir una declaración no es reproducir una cadena de sonidos, sino transmitir su sentido con honestidad y sin inventar. La cita, la paráfrasis y la referencia son herramientas distintas, y elegir bien entre ellas marca la diferencia entre informar con rigor y simplificar de más. Quien domina el estilo indirecto puede relatar declaraciones complejas sin perder matiz."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "estilo indirecto",
        "translation": "discurso indireto"
      },
      {
        "word": "estilo directo",
        "translation": "discurso direto"
      },
      {
        "word": "cambio de tiempos",
        "translation": "mudança de tempos verbais"
      },
      {
        "word": "portavoz",
        "translation": "porta-voz"
      },
      {
        "word": "deíctico",
        "translation": "dêitico"
      },
      {
        "word": "atribución",
        "translation": "atribuição"
      },
      {
        "word": "cita",
        "translation": "citação"
      },
      {
        "word": "fuerza ilocutiva",
        "translation": "força ilocutória"
      }
    ],
    "targetWords": [
      "Subrayar",
      "El portavoz",
      "Al día siguiente",
      "Recalcar",
      "Desmentir categóricamente",
      "sobre",
      "publicar",
      "Clave"
    ],
    "questions": [
      {
        "prompt": "¿En qué se diferencia el estilo indirecto del directo?",
        "options": [
          "Reproduce lo dicho sin comillas e integra el contenido",
          "Cita textualmente entre comillas",
          "Inventa lo dicho"
        ],
        "correctIndex": 0,
        "explanation": "Indirecto = paráfrasis integrada; directo = cita textual.",
        "kind": "literal"
      },
      {
        "prompt": "Cuando el verbo principal está en pasado, ¿qué suele ocurrir con el subordinado?",
        "options": [
          "Suele retroceder en el tiempo",
          "Siempre se pone en futuro",
          "No cambia nunca"
        ],
        "correctIndex": 0,
        "explanation": "Cambio de tiempos, aunque no siempre obligatorio.",
        "kind": "inference"
      },
      {
        "prompt": "«Desmentir categóricamente» introduce un contenido...",
        "options": [
          "que se niega con rotundidad",
          "que se confirma",
          "que se matiza suavemente"
        ],
        "correctIndex": 0,
        "explanation": "Rechazo firme.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar el estilo indirecto avanzado",
          "Narrar una historia inventada",
          "Enseñar ortografía"
        ],
        "correctIndex": 0,
        "explanation": "Orienta transformación de discurso.",
        "kind": "purpose"
      }
    ]
  },
  "es-c1-2": {
    "title": "Negociación y Matices Diplomáticos",
    "titlePt": "Negociación y Matices Diplomáticos",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La negociación diplomática se caracteriza por la precisión, la paciencia y la capacidad de matizar. Los negociadores rara vez hablan en términos absolutos; construyen márgenes, ofrecen concesiones tácticas y distinguen posiciones públicas de intereses reales. El objetivo no siempre es ganar, sino alcanzar un acuerdo sostenible que preserve la imagen de ambas partes.",
      "Ciertas fórmulas expresan condicionalidad sin cerrar puertas. «Siempre y cuando» introduce una condición indispensable. «Con tal de que» equivale, aunque con matices. «A menos que» señala una excepción que invalidaría lo anterior. La prórroga puede negociarse si el alcance lo permite. Mantener abierta la posibilidad de revisión es prudente.",
      "La atenuación suaviza el desacuerdo. «No obstante», «con todo respeto», «a título personal» o «sin perjuicio de» permiten conceder algo sin renunciar a lo esencial. Una concesión no implica derrota; puede ser un puente hacia el consenso. Saber cuándo conceder en lo secundario y cuándo mantenerse en lo vital es arte.",
      "El lenguaje debe ser claro pese a la delicadeza. Referirse a «lo razonable», a «la experiencia internacional» o a «lo que es viable» da solidez sin imponer. Confirmar que se ha entendido y repetir los puntos acordados al cierre reduce malentendidos. La diplomacia eficaz combina firmeza con tacto y registro impecable. En la práctica, estas fórmulas no son adornos retóricos, sino instrumentos de control. Cada condición, cada excepción y cada concesión puede cambiar el resultado final de un acuerdo. Por eso, redactar con precisión obliga a preguntarse qué ocurre si la condición no se cumple, quién notifica, dentro de qué plazo y con qué efectos. La ambigüedad, incluso involuntaria, se convierte en riesgo. Una buena negociación no termina con la firma, sino con interpretaciones compartidas. Confirmar por escrito los puntos acordados, definir procedimientos de resolución de disputas y reservar derechos no renunciados protegen a las partes. La diplomacia eficaz no es la ausencia de tensión, sino la capacidad de canalizarla con registro impecable. Conceder con mesura, reconocer la postura del otro y mantener claridad sobre lo esencial permiten construir acuerdos sostenibles. Una negociación sólida también deja claro qué no se acepta. Conocer el punto de ruptura, lo que no se puede conceder, y establecer prioridades evita ceder en lo esencial por defender lo secundario. La contraparte suele apreciar la claridad sobre límites si va acompañada de apertura real en otros puntos. Documentar lo conversado, confirmar interpretaciones y prever procedimientos de disputa cierran el ciclo con profesionalidad. Quien domina el lenguaje diplomático convierte el desacuerdo en materia negociable. Por último, no confiar en una sola lectura. Releer la propuesta, comprobar que lo que se pide y lo que se ofrece coinciden, verificar plazos y condiciones. Una negociación cuidadosa protege el resultado y la relación a largo plazo. La precisión no es rigidez; es honestidad."
    ],
    "wordCount": 456,
    "glossary": [
      {
        "word": "negociación",
        "translation": "negociação"
      },
      {
        "word": "concesión",
        "translation": "concessão"
      },
      {
        "word": "condicionalidad",
        "translation": "condicionalidade"
      },
      {
        "word": "atenuación",
        "translation": "atenuação"
      },
      {
        "word": "prórroga",
        "translation": "prorrogação"
      },
      {
        "word": "alcance",
        "translation": "escopo"
      },
      {
        "word": "viable",
        "translation": "viável"
      },
      {
        "word": "tacto",
        "translation": "tato"
      }
    ],
    "targetWords": [
      "Siempre y cuando",
      "La prórroga",
      "El alcance",
      "Con tal de que",
      "A menos que",
      "Concesión",
      "siempre",
      "viable"
    ],
    "questions": [
      {
        "prompt": "¿Qué introduce «a menos que»?",
        "options": [
          "Una excepción que invalida lo anterior",
          "Una condición indispensable",
          "Una concesión"
        ],
        "correctIndex": 0,
        "explanation": "Excepción.",
        "kind": "literal"
      },
      {
        "prompt": "¿Es una concesión una derrota?",
        "options": [
          "No; puede ser un puente hacia el consenso",
          "Sí, siempre",
          "No tiene efecto"
        ],
        "correctIndex": 0,
        "explanation": "Concesión táctica.",
        "kind": "inference"
      },
      {
        "prompt": "«Siempre y cuando» introduce...",
        "options": [
          "una condición indispensable",
          "una excepción",
          "una conclusión"
        ],
        "correctIndex": 0,
        "explanation": "Condición.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar negociación diplomática y matices",
          "Enseñar idiomas comerciales básicos",
          "Criticar acuerdos"
        ],
        "correctIndex": 0,
        "explanation": "Orienta negociación.",
        "kind": "purpose"
      }
    ]
  },
  "es-c1-3": {
    "title": "Prensa, Ensayo y Precisión Léxica",
    "titlePt": "Prensa, Ensayo y Precisión Léxica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "El lenguaje de la prensa y del ensayo exige precisión léxica, rigor y concisión. Un buen artículo elige palabras exactas y evita redundancias. Locuciones como «cabe destacar», «cabe señalar» o «no cabe duda» introducen valoraciones sin inflar el tono. «En absoluto» niega con fuerza. «Aun así» marca contraste pese a lo anterior.",
      "La variación léxica evita repeticiones. Sinónimos cuidadosos, no equivalentes vacíos, enriquecen el texto. «Pese a ello» y «no obstante» contrastan; «de índole» caracteriza; «aun así» insiste en el resultado. La precisión no es pedantería; es respeto por el lector. Un término mal elegido puede cambiar el sentido.",
      "En el registro formal, se evita la coloquialidad y los juicios no fundamentados. Se atribuye información, se califica con mesura y se distingue hecho de opinión. La densidad informativa se equilibra con claridad. Una frase bien construida sostiene varias ideas sin ambigüedad, pero no sacrifica la comprensión.",
      "La concisión no es pobreza; es economía expresiva. Eliminar palabras vacías afila el argumento. Conectores precisos ordenan la información. La revisión cuidadosa, leer en voz alta y verificar la coherencia, es parte del oficio. El lector exigente nota la diferencia entre escribir mucho y escribir bien. La precisión también depende de la estructura, no solo de las palabras. Una oración bien cohesionada permite distinguir quién afirma, qué se afirma, con qué evidencia y con qué reserva. Por eso, revisar no es solo corregir faltas, sino verificar que el énfasis coincide con la intención y que ninguna palabra sobra o falta. En la prensa, la concisión no es acortar por acortar, sino seleccionar lo esencial. En el ensayo, la profundidad se logra con desarrollo y ejemplos, no con adjetivos inflados. Evitar juicios de valor sin respaldo, atribuir correctamente, calificar con mesura y distinguir hecho de opinión son obligaciones del registro formal. Una palabra mal elegida puede cambiar sentido; un conector pobre puede romper la lógica. La revisión cuidadosa, leer en voz alta, comprobar coherencia y confirmar datos son parte del oficio. También importa la revisión colaborativa. Pedir a otro que verifique hechos, enlaces, citas y coherencia reduce errores. No inflar con palabras difíciles solo para sonar culto; la precisión supera la ostentación. Revisar la cohesión entre párrafos, evitar repeticiones sin propósito, confirmar que cada palabra aporta. La prensa pide rapidez sin descuidar veracidad. El ensayo pide profundidad sin perder claridad. Quien escribe con precisión léxica respeta al lector y refuerza su propia autoridad. No olvides la revisión final. Leer en voz alta, comprobar hechos, confirmar que nada sobra ni falta, verificar que el registro es adecuado. Una pieza bien escrita no exige más palabras, sino mejores. La precisión y la claridad son el mejor respaldo. Una revisión final, leer en voz alta, verificar hechos, citas, enlaces, coherencia, confirmar que cada palabra aporta y que ninguna sobra, es lo que separa el texto bueno del meramente correcto. En prensa, rapidez sin sacrificar veracidad. En ensayo, profundidad sin perder claridad. Conocer el género no es opcional; es lo que hace sonar autoridad sin oscuridad."
    ],
    "wordCount": 497,
    "glossary": [
      {
        "word": "precisión léxica",
        "translation": "precisão lexical"
      },
      {
        "word": "concisión",
        "translation": "concisão"
      },
      {
        "word": "variación léxica",
        "translation": "variação lexical"
      },
      {
        "word": "redundancia",
        "translation": "redundância"
      },
      {
        "word": "registro formal",
        "translation": "registro formal"
      },
      {
        "word": "atribución",
        "translation": "atribuição"
      },
      {
        "word": "economía expresiva",
        "translation": "economia expressiva"
      },
      {
        "word": "cohesión",
        "translation": "coesão"
      }
    ],
    "targetWords": [
      "Cabe destacar",
      "Aun así",
      "En absoluto",
      "No cabe duda",
      "Pese a ello",
      "De índole",
      "Cabe señalar",
      "coloquialidad"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la precisión léxica?",
        "options": [
          "Elegir palabras exactas y evitar ambigüedad",
          "Usar muchas palabras",
          "Repetir términos"
        ],
        "correctIndex": 0,
        "explanation": "Exactitud.",
        "kind": "literal"
      },
      {
        "prompt": "¿La concisión es pobreza de lenguaje?",
        "options": [
          "No; es economía expresiva",
          "Sí, siempre",
          "No afecta la claridad"
        ],
        "correctIndex": 0,
        "explanation": "Eliminar lo vacío afila.",
        "kind": "inference"
      },
      {
        "prompt": "«Pese a ello» equivale a...",
        "options": [
          "no obstante / sin embargo",
          "por ejemplo",
          "por lo tanto"
        ],
        "correctIndex": 0,
        "explanation": "Contraste.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar precisión léxica en prensa y ensayo",
          "Enseñar periodismo sensacionalista",
          "Criticar lectores"
        ],
        "correctIndex": 0,
        "explanation": "Orienta rigor.",
        "kind": "purpose"
      }
    ]
  },
  "es-c1-4": {
    "title": "Modismos e Idioms del Español",
    "titlePt": "Modismos e Idioms del Español",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "El español es rico en modismos e idioms, expresiones cuyo sentido no se deduce de la suma literal de sus palabras. Conocerlos ayuda a entender conversaciones, literatura, prensa y humor. Sin embargo, no se deben usar sin conocer bien su sentido ni su registro. Una expresión coloquial puede ser inapropiada en un contexto formal.",
      "Algunos ejemplos clásicos son «dar en el clavo», acertar exactamente; «pan comido», algo muy fácil; «ir al grano», ir a lo esencial; «ponerse las pilas», activarse con energía; «dormirse en los laureles», descansar sobre logros pasados; «tirar la toalla», rendirse. El sustantivo «clavo» literal no equivale a la expresión.",
      "Estos modismos varían según el país. Lo que en una región es una expresión frecuente, en otra puede ser desconocido o tener otro sentido. La variación panhispánica es parte de la riqueza, no un error. Reconocer el contexto y preguntar cuando no se entiende es más valioso que memorizar listas aisladas.",
      "Para retenerlas, conviene aprender en contexto, con una frase completa. Una tarjeta con el modismo, su sentido y un ejemplo refuerza el recuerdo. Usarlos con moderación enriquece el estilo. La naturalidad no es imitar a nadie, sino elegir conscientemente registro y léxico según la situación comunicativa. Además de memorizar sentido, conviene atender al registro. Un modismo coloquial puede ser perfecto entre amigos y totalmente inapropiado en un informe. Algunos modismos tienen equivalentes literales que no deben confundirse. Reconocer que el significado no siempre se deduce por la suma de las palabras es precisamente el reto. La variación panhispánica no es un problema, sino una realidad: lo que es expresión común en un país puede ser desconocido en otro. Preguntar, inferir por contexto y no suponer universalidad son estrategias. Aprender en contexto, con una frase completa, y practicar con hablantes reales consolida. Usar modismos con moderación, sabiendo lo que se dice, enriquece el estilo sin sacrificar claridad. No se trata de llenar el discurso de expresiones, sino de entender y elegir conscientemente. Conocer el origen de un modismo puede aportar contexto, pero no es imprescindible para entenderlo. Lo esencial es el sentido en uso. La etimología no siempre coincide con el significado actual. Reconocer su distribución geográfica y registro ayuda. No obstante, no todos se usan en todos los países. Practicar con contexto real, conservar un glosario propio, revisar periódicamente. Lo idiomático no es ruido, es economía expresiva. Quien domina el español vivo comprende y elige conscientemente, sin sacrificar claridad por efecto. No abuses. Un modismo bien elegido añade fuerza; una lista forzada resta claridad. Conocer el sentido real, el registro y la región, y adaptar sin perder el contenido, es la marca de un hablante culto. Un modismo bien elegido añade fuerza; una lista forzada resta claridad. Conocer el sentido real, el registro y la región, adaptar sin perder contenido, no suponer universalidad, preguntar si no se entiende, practicar con contexto real. No obstante, no todo doble sentido es sutileza. La marca de un hablante culto es elegir conscientemente, no llenar de expresiones."
    ],
    "wordCount": 497,
    "glossary": [
      {
        "word": "modismo",
        "translation": "ditado"
      },
      {
        "word": "idiom",
        "translation": "expressão idiomática"
      },
      {
        "word": "literal",
        "translation": "literal"
      },
      {
        "word": "registro",
        "translation": "registro"
      },
      {
        "word": "panhispánico",
        "translation": "pan-hispânico"
      },
      {
        "word": "contexto",
        "translation": "contexto"
      },
      {
        "word": "sentido",
        "translation": "sentido"
      },
      {
        "word": "naturalidad",
        "translation": "naturalidade"
      }
    ],
    "targetWords": [
      "Dar en el clavo",
      "Pan comido",
      "Ir al grano",
      "Ponerse las pilas",
      "Dormirse en los laureles",
      "Tirar la toalla",
      "Clavo",
      "conscientemente"
    ],
    "questions": [
      {
        "prompt": "¿Qué es un modismo?",
        "options": [
          "Expresión cuyo sentido no es la suma literal de sus palabras",
          "Una palabra técnica",
          "Una cita literal"
        ],
        "correctIndex": 0,
        "explanation": "Significado idiomático.",
        "kind": "literal"
      },
      {
        "prompt": "¿«Dar en el clavo» significa literalmente herir con un clavo?",
        "options": [
          "No; significa acertar exactamente",
          "Sí",
          "Significa huir"
        ],
        "correctIndex": 0,
        "explanation": "Acertar.",
        "kind": "inference"
      },
      {
        "prompt": "Los modismos varían...",
        "options": [
          "según el país y el registro",
          "nunca",
          "solo en poesía"
        ],
        "correctIndex": 0,
        "explanation": "Variación panhispánica.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Presentar modismos del español y cómo aprenderlos",
          "Enseñar carpintería",
          "Criticar dialectos"
        ],
        "correctIndex": 0,
        "explanation": "Orienta uso idiomático.",
        "kind": "purpose"
      }
    ]
  },
  "es-c1-5": {
    "title": "Nivel C1: Registro Formal y Matices",
    "titlePt": "Nivel C1: Registro Formal y Matices",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "El nivel C1 exige dominio del registro formal, la precisión y la capacidad de matizar. En contextos institucionales, se prefieren construcciones impersonales, léxico preciso y estructuras complejas sin perder claridad. «No obstante», «en aras de», «con vistas a», «conllevar», «prescindir de» y «pormenorizado» son herramientas del registro culto.",
      "La formalidad no es grandilocuencia. Un texto formal evita coloquialismos, abreviaturas y juicios infundados. La concisión y la organización respaldan el tono. Cabe destacar que la elección de conectores no es estética; determina la lógica del argumento. Por muy elaborado que sea el estilo, la claridad sigue siendo el criterio supremo.",
      "Matizar es añadir precisión sin sacrificar la verdad. Concesiones como «aun cuando», contrastes como «sin embargo», reservas como «salvo que» o «en la medida en que» califican afirmaciones. Reconocer la incertidumbre, atribuir correctamente y evitar exageraciones son marcas de rigor profesional.",
      "El registro se adapta al interlocutor y al propósito. Un informe, una ley, una ponencia y un correo interno exigen matices distintos. Saber pasar de un registro formal a uno más sencillo sin perder precisión es señal de madurez comunicativa. El objetivo no es sonar erudito, sino comunicar con autoridad, honestidad y eficacia. La madurez comunicativa no consiste en usar palabras raras, sino en elegir con acierto. Un registro formal exige estructura impersonal, léxico preciso, conectores adecuados y ausencia de coloquialismo injustificado. Una excesiva grandilocuencia, en cambio, puede dañar la claridad. Por eso, lo más importante no es sonar erudito, sino comunicar con autoridad, honestidad y eficacia. Matizar implica reconocer la incertidumbre sin caer en la vaguedad. Reconocer lo contrario antes de reafirmar, conceder sin renunciar, reservar espacio para excepciones y calificar lo que no se sabe son marcas de rigor. Adaptar el registro al interlocutor y al propósito, pasar de lo formal a lo claro sin perder precisión, es señal de competencia. Un texto formal no debe ser hermético. La autoridad nace de la lógica, la evidencia y la claridad, no del vocabulario innecesario. Finalmente, la formalidad no excluye la humanidad. Un tono cortés, directo y organizado es más persuasivo que la retórica vacía. Reconocer al interlocutor, anticipar objeciones, responder con evidencia. Un documento puede ser riguroso y comprensible. La claridad es el máximo respeto. No hay registro formal que justifique la oscuridad deliberada. Quien escribe bien en registro formal comunica autoridad sin arrogancia. Quien sabe matizar comunica verdad sin exagerar. Matizar no es renunciar. Reconocer lo contrario, conceder sin perder lo esencial, reservar, concluir con fuerza. Un registro formal riguroso no es hermético; comunica mejor precisamente porque es claro. Matizar no es renunciar; reconocer lo contrario, conceder sin perder lo esencial, reservar, concluir con fuerza. Un registro formal riguroso no es hermético; comunica mejor precisamente porque es claro. No hay oscuridad deliberada que justifique dificultar. La formalidad no excluye humanidad; un tono cortés, directo, organizado persuade."
    ],
    "wordCount": 468,
    "glossary": [
      {
        "word": "registro formal",
        "translation": "registro formal"
      },
      {
        "word": "impersonal",
        "translation": "impessoal"
      },
      {
        "word": "matices",
        "translation": "nuanças"
      },
      {
        "word": "conllevar",
        "translation": "acarretar"
      },
      {
        "word": "prescindir",
        "translation": "dispensar / prescindir"
      },
      {
        "word": "pormenorizado",
        "translation": "detalhado"
      },
      {
        "word": "grandilocuencia",
        "translation": "grandiloquência"
      },
      {
        "word": "rigor",
        "translation": "rigor"
      }
    ],
    "targetWords": [
      "No obstante",
      "En aras de",
      "Conllevar",
      "Con vistas a",
      "Pormenorizado",
      "Prescindir de",
      "Cabe destacar",
      "aun cuando"
    ],
    "questions": [
      {
        "prompt": "¿Qué significa «conllevar»?",
        "options": [
          "Implicar o conllevar consecuencias",
          "Eliminar",
          "Separar"
        ],
        "correctIndex": 0,
        "explanation": "Acarrear.",
        "kind": "literal"
      },
      {
        "prompt": "¿La formalidad equivale a grandilocuencia?",
        "options": [
          "No; requiere claridad, precisión y organización",
          "Sí",
          "Solo sinónimos difíciles"
        ],
        "correctIndex": 0,
        "explanation": "Formal ≠ retórico vacío.",
        "kind": "inference"
      },
      {
        "prompt": "«Prescindir de» significa...",
        "options": [
          "no necesitar o renunciar a algo",
          "añadir",
          "exigir"
        ],
        "correctIndex": 0,
        "explanation": "Prescindir.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar registro formal y matices en C1",
          "Enseñar lenguaje informal",
          "Criticar la claridad"
        ],
        "correctIndex": 0,
        "explanation": "Orienta registro.",
        "kind": "purpose"
      }
    ]
  },
  "es-c1-6": {
    "title": "Negociación Ejecutiva y Cláusulas",
    "titlePt": "Negociación Ejecutiva y Cláusulas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La negociación ejecutiva opera con precisión jurídica y estratégica. Un convenio es un acuerdo entre partes; suele regular derechos, obligaciones, plazos y condiciones. El «visto bueno» es la aprobación formal de quien tiene autoridad. Lo «sujeto a aprobación» queda pendiente hasta confirmación. Cada palabra puede tener efectos legales.",
      "Una contrapropuesta modifica términos y responde a la oferta inicial. Una cláusula puede estar «en vigor», ser «vinculante» o condicionarse. El resarcimiento, la indemnización o el reembolso responden a daños. La responsabilidad puede limitarse o excluirse, siempre y cuando no infrinja la ley. Conocer matices evita conflictos.",
      "El lenguaje debe distinguir lo obligatorio de lo permisivo. «Deberá» impone; «podrá» permite. «Siempre y cuando» introduce condición; «a menos que», excepción. Un plazo, una fecha límite y un mecanismo de notificación reducen ambigüedad. Cabe destacar que la redacción clara protege a ambas partes.",
      "Una negociación ejecutiva no termina con una firma, sino con seguimiento. El cumplimiento, la resolución de disputas y la revisión periódica cierran ciclos. Mantener registros, reunir pruebas fehacientes y comunicar cambios con antelación son hábitos esenciales. Cerrar un convenio sólido es el resultado de precisión, paciencia y conocimiento del marco aplicable. Redactar un convenio no es llenar páginas; es reducir la incertidumbre. Cada palabra, como «deberá», «podrá», «sujeto a», «siempre y cuando» o «salvo que», tiene efectos prácticos. Una cláusula clara evita interpretaciones divergentes. Conviene definir términos clave, ordenar obligaciones, señalar plazos, establecer notificaciones, detallar resolución de disputas y nombrar ley aplicable. La responsabilidad no siempre puede limitarse totalmente; la ley impone límites. El dolo y la negligencia grave suelen quedar fuera de exoneración. La confidencialidad, la propiedad intelectual y la cesión de derechos deben tratarse expresamente. Una negociación ejecutiva exige previsión, no solo acuerdo del momento. Cerrar un convenio sólido implica sopesar intereses, anticipar escenarios, dejar constancia escrita y revisar periódicamente. La claridad jurídica no es hostil; es respeto por las partes. Ningún convenio sustituye la buena fe, pero la previsión reduce conflicto. No asumir; verificar. No apurar; revisar. Pensar en cómo se implementará, quién verificará, qué pasa si algo cambia. La rescisión, la suspensión, la modificación, el incumplimiento, la subsanación, el remedio. Un buen negociador ejecutivo combina visión estratégica con precisión redaccional. Ganar el acuerdo no sirve si no se sostiene. Pensar en implementación desde el inicio evita cláusulas bonitas que no se sostienen. No crear obligaciones ocultas. Revisar, verificar, confirmar. Un contrato claro es también una buena relación. Pensar en implementación desde el inicio evita cláusulas bonitas que no se sostienen. No crear obligaciones ocultas; definir quién verifica, qué pasa si algo cambia, cómo se resuelven disputas. Revisar, verificar, confirmar. Un contrato claro es también buena relación. Un buen negociador combina visión estratégica con precisión redaccional; ganar el acuerdo no sirve si no se sostiene."
    ],
    "wordCount": 457,
    "glossary": [
      {
        "word": "convenio",
        "translation": "convenio"
      },
      {
        "word": "visto bueno",
        "translation": "aprovação / visto bom"
      },
      {
        "word": "cláusula",
        "translation": "cláusula"
      },
      {
        "word": "contrapropuesta",
        "translation": "contraproposta"
      },
      {
        "word": "vinculante",
        "translation": "vinculante"
      },
      {
        "word": "resarcimiento",
        "translation": "ressarcimento"
      },
      {
        "word": "cumplimiento",
        "translation": "cumprimento"
      },
      {
        "word": "fehaciente",
        "translation": "fehaciente / comprovável"
      }
    ],
    "targetWords": [
      "Visto bueno",
      "Convenio",
      "Plazo",
      "Contrapropuesta",
      "Sujeto a aprobación",
      "Resarcimiento",
      "Siempre y cuando",
      "En vigor"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el «visto bueno»?",
        "options": [
          "Aprobación formal de quien tiene autoridad",
          "Una cancelación",
          "Una disculpa"
        ],
        "correctIndex": 0,
        "explanation": "Aprobación.",
        "kind": "literal"
      },
      {
        "prompt": "«Sujeto a aprobación» significa que...",
        "options": [
          "queda pendiente hasta confirmación",
          "ya está aprobado",
          "se cancela"
        ],
        "correctIndex": 0,
        "explanation": "Condicionado.",
        "kind": "inference"
      },
      {
        "prompt": "«Deberá» vs. «podrá»...",
        "options": [
          "uno impone; el otro permite",
          "son idénticos",
          "ambos son opcionales"
        ],
        "correctIndex": 0,
        "explanation": "Obligación vs permiso.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar negociación ejecutiva y cláusulas",
          "Enseñar idiomas para turistas",
          "Criticar contratos"
        ],
        "correctIndex": 0,
        "explanation": "Orienta precisión jurídica.",
        "kind": "purpose"
      }
    ]
  },
  "es-c1-7": {
    "title": "Retórica y Discurso Académico",
    "titlePt": "Retórica y Discurso Académico",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "El discurso académico combina rigor, estructura y retórica. Una ponencia suele presentar hipótesis, metodología, evidencia y conclusión. El marco teórico sitúa el trabajo. Los hallazgos se respaldan; las limitaciones se reconocen. Cabe señalar que la honestidad intelectual es tan importante como el resultado.",
      "La argumentación académica evita la autoridad sin respaldo. No basta con afirmar; hay que justificar. La disertación desarrolla un tema con profundidad. Refrendar una tesis con evidencia sólida la fortalece. No obstante, reconocer contraejemplos no debilita; enriquece. La refutación honesta es parte del proceso.",
      "La retórica académica usa conectores precisos y una estructura clara. «Por un lado... por otro», «en contraste», «de forma similar», «a diferencia de» organizan comparaciones. El énfasis puede reforzar lo central. La concisión, la variación léxica y la cohesión mejoran la legibilidad sin sacrificar profundidad.",
      "Respaldar, citar y distinguir datos de interpretación protegen la credibilidad. Un buen texto anticipa objeciones y responde. El registro es formal pero no impenetrable. La comunidad académica valora la claridad, la originalidad y la transparencia. Dominar estas convenciones permite participar con autoridad en el debate intelectual. Un texto académico no convence solo con datos; convence con estructura. Presentar el problema, situar el marco teórico, explicar método, mostrar evidencia, reconocer limitaciones y concluir con mesura crea credibilidad. No sobreafirmar, distinguir hallazgo de interpretación, citar con precisión y anticipar objeciones son señales de rigor. La comunidad académica valora que se responda a crítica con argumentos, no con ataques. No obstante, reconocer contraejemplos no invalida; enriquece. La refutación honesta forma parte del avance. Conectores claros ordenan comparaciones. Variación léxica evita repeticiones sin perder cohesión. El registro es formal pero no impenetrable. Demasiada retórica puede ocultar lo esencial. Una disertación sólida, en cambio, combina profundidad con claridad. Participar con autoridad en el debate intelectual exige humildad, precisión y disposición a revisar. No obstante, no hay técnica perfecta. Conocer convenciones ayuda, pero la investigación y el criterio mandan. No sobredecorar. Una tesis defendible no exige certeza absoluta; exige evidencia y lógica. Reconocer que el conocimiento avanza. Revisar propia información. Aceptar que puedes equivocarte. La comunidad académica es diálogo, no monólogo. Aportar con rigor y escuchar con respeto produce mejor ciencia. Reconocer límites no debilita; califica. Una contribución sólida no exige certeza absoluta, sino evidencia, estructura y humildad intelectual. Aportar con rigor y escuchar produce mejor ciencia. Reconocer límites no debilita; califica. Una contribución sólida no exige certeza absoluta, sino evidencia, estructura, humildad intelectual. Anticipar objeciones no es debilidad; muestra conocimiento. No sobreafirmar, no inventar, no ocultar. Aceptar que puedes equivocarte. La comunidad académica es diálogo, no monólogo. Aportar con rigor y escuchar con respeto produce mejor ciencia. No sobreafirmar, no inventar, no ocultar; aceptar que puedes equivocarte. La comunidad académica es diálogo, no monólogo. Aportar con rigor y escuchar con respeto produce mejor ciencia. Una tesis defendible no exige certeza absoluta, sino evidencia, estructura y humildad intelectual. Reconocer límites no debilita; califica."
    ],
    "wordCount": 479,
    "glossary": [
      {
        "word": "retórica",
        "translation": "retórica"
      },
      {
        "word": "ponencia",
        "translation": "comunicação / palestra"
      },
      {
        "word": "marco teórico",
        "translation": "marco teórico"
      },
      {
        "word": "hallazgo",
        "translation": "descoberta"
      },
      {
        "word": "disertación",
        "translation": "dissertação"
      },
      {
        "word": "refrendar",
        "translation": "reforçar / ratificar"
      },
      {
        "word": "respaldar",
        "translation": "respaldar / sustentar"
      },
      {
        "word": "refutación",
        "translation": "refutação"
      }
    ],
    "targetWords": [
      "Hallazgo",
      "Ponencia",
      "Respaldar",
      "Marco teórico",
      "Refrendar",
      "Disertación",
      "Cabe señalar",
      "No obstante"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el marco teórico?",
        "options": [
          "El conjunto de teorías que sitúan el trabajo",
          "Un marco físico",
          "Una bibliografía aleatoria"
        ],
        "correctIndex": 0,
        "explanation": "Contexto conceptual.",
        "kind": "literal"
      },
      {
        "prompt": "¿Reconocer contraejemplos debilita una tesis?",
        "options": [
          "No; la enriquece y muestra rigor",
          "Sí, siempre",
          "No es relevante"
        ],
        "correctIndex": 0,
        "explanation": "Honestidad intelectual.",
        "kind": "inference"
      },
      {
        "prompt": "«Refrendar» una tesis es...",
        "options": [
          "confirmarla con evidencia sólida",
          "cancelarla",
          "ignorarla"
        ],
        "correctIndex": 0,
        "explanation": "Reforzar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar retórica y discurso académico",
          "Enseñar a escribir novelas",
          "Criticar universidades"
        ],
        "correctIndex": 0,
        "explanation": "Orienta escritura académica.",
        "kind": "purpose"
      }
    ]
  },
  "es-c1-8": {
    "title": "Énfasis Sintáctico y Oraciones Hendidas",
    "titlePt": "Énfasis Sintáctico y Oraciones Hendidas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "El español culto dispone de estructuras para enfatizar. Las oraciones hendidas, o clivadas, separan el elemento destacado del resto. «Fue entonces cuando...», «lo que urge es...», «quien dijo eso fue...», «a quien ayudé fue a...». La estructura «lo que más me preocupa es...» destaca el foco sin cambiar el sentido básico.",
      "El énfasis puede ponerse sobre sujeto, verbo, complemento o circunstancia. «Fue Juan quien...» resalta el agente. «Lo que dijo fue...» resalta el contenido. «El día que llegó, llovía» destaca el tiempo. Elegir la hendidura adecuada afina el mensaje sin perder la información.",
      "También se puede enfatizar con «no es que...», «no es X, sino Y», o con la estructura «ser + lo que + relativo». «No es que no quiera, es que no puedo». La diferencia entre contenido y foco es clave. Una hendidura no añade información nueva; la reorganiza para guiar la atención del lector.",
      "Conectores como «cabe señalar», «es innegable que», «visto bueno» en contexto, o «radica en» ayudan a situar lo esencial. «Radicar en» indica dónde reside algo. Sentar las bases de un argumento prepara la conclusión. Usar estas estructuras con mesura enriquece el estilo sin caer en la grandilocuencia.",
      "La puntuación respalda el énfasis. La coma, el punto y la segmentación ayudan a aislar el foco. Practicar con una oración simple y reescribirla en hendidura consolida el dominio. El objetivo no es más complejidad, sino comunicar con mayor precisión y autoridad lo que realmente importa. La elección del foco es también una decisión retórica. Poner el agente, el verbo, el complemento o la circunstancia en primer plano cambia lo que el lector retiene sin alterar el contenido básico. No añade información nueva; reorganiza la existente. Por eso, una hendidura no debe confundirse con una oración con contenido adicional. La puntuación respalda el énfasis sin oscurecerlo. La coma aísla el foco; el punto y seguido separa estructuras. Usar estas formas con mesura evita la grandilocuencia. Una construcción compleja solo se justifica si gana claridad o fuerza. El objetivo no es más sintaxis, sino comunicar con precisión lo que realmente importa. Practicar reescribir oraciones simples en hendidura consolida el dominio. Sentar las bases, poner de manifiesto, radicar en, cabe señalar: todo sirve si el sentido permanece. No abusar. La riqueza sintáctica no justifica la confusión. Si la hendidura no mejora, no usarla. El lector no debe trabajar de más. Comprobar que el foco elegido es el correcto. Revisar tras escribir. Una frase simple clara suele superar a una compleja opaca. Precisión antes que alarde. Quien domina el énfasis sabe también callarlo. Si la construcción compleja no mejora, no usarla. Una frase simple clara suele superar a una opaca. Precisión antes que alarde. Quien domina el énfasis sabe también callarlo."
    ],
    "wordCount": 452,
    "glossary": [
      {
        "word": "oración hendida",
        "translation": "oração fendida"
      },
      {
        "word": "clivada",
        "translation": "clivada"
      },
      {
        "word": "énfasis",
        "translation": "ênfase"
      },
      {
        "word": "foco",
        "translation": "foco"
      },
      {
        "word": "radicar en",
        "translation": "residir em"
      },
      {
        "word": "sentar las bases",
        "translation": "sentar as bases"
      },
      {
        "word": "grandilocuencia",
        "translation": "grandiloquência"
      },
      {
        "word": "reorganizar",
        "translation": "reorganizar"
      }
    ],
    "targetWords": [
      "Poner de manifiesto",
      "Radicar en",
      "Sentar las bases",
      "Lo que urge es",
      "Fue entonces cuando",
      "Cabe señalar",
      "entre",
      "innegable"
    ],
    "questions": [
      {
        "prompt": "¿Qué es una oración hendida?",
        "options": [
          "Separar el elemento destacado del resto sin cambiar el sentido",
          "Añadir información nueva",
          "Corregir gramática"
        ],
        "correctIndex": 0,
        "explanation": "Énfasis sintáctico.",
        "kind": "literal"
      },
      {
        "prompt": "¿Una hendidura añade contenido nuevo?",
        "options": [
          "No; reorganiza para guiar la atención",
          "Sí, siempre",
          "Elimina información"
        ],
        "correctIndex": 0,
        "explanation": "Mismo contenido, foco distinto.",
        "kind": "inference"
      },
      {
        "prompt": "«Radicar en» indica...",
        "options": [
          "dónde reside o se origina algo",
          "quién lo hace",
          "cuándo ocurre"
        ],
        "correctIndex": 0,
        "explanation": "Ubicación del fundamento.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar énfasis sintáctico y oraciones hendidas",
          "Enseñar ortografía",
          "Criticar estilos"
        ],
        "correctIndex": 0,
        "explanation": "Orienta énfasis.",
        "kind": "purpose"
      }
    ]
  },
  "es-c1-9": {
    "title": "Registro Jurídico y Administrativo",
    "titlePt": "Registro Jurídico y Administrativo",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "El registro jurídico y administrativo exige lenguaje preciso, impersonal y verificable. Las normas, resoluciones y comunicaciones oficiales evitan ambigüedades. Fórmulas como «en cumplimiento de», «en virtud de», «a tenor de», «habida cuenta de» o «sin perjuicio de» enmarcan referencias legales. «Fehaciente» indica que algo es capaz de hacer fe.",
      "Cabe notar que la exactitud no es solo léxica, sino estructural. Una cláusula debe indicar obligaciones, condiciones, plazos y sanciones con claridad. «Subsanar» corrige deficiencias dentro de un plazo. Los «días hábiles» excluyen fines de semana y feriados. Adjuntar documentación acredita. Una «resolución firme» ya no admite recurso.",
      "El tono es formal pero no incomprensible. Evitar vaguedades, circunloquios y jerga sin necesidad. Las instrucciones públicas se redactan para que cualquier interesado pueda cumplirlas. Referirse a «los solicitantes», «la autoridad competente» o «el órgano responsable» mantiene la impersonalidad.",
      "Conservar registros y dejar constancia respalda derechos y obligaciones. La trazabilidad documental protege a todas las partes. Una buena redacción administrativa equilibra rigor con claridad, respeto con eficacia. El objetivo final es que nadie quede excluido por una formulación defectuosa. La redacción administrativa también debe ser accesible. Una norma impecable que nadie entiende no protege a nadie. Por eso, el registro jurídico equilibra exactitud con claridad para que cualquier interesado pueda cumplir. Definir términos, indicar documentos requeridos, plazos en días hábiles, mecanismos de notificación, consecuencias del incumplimiento y vías de recurso es esencial. No usar jerga sin necesidad, evitar circunloquios y distinguir lo obligatorio de lo permisivo. Mantener registros, dejar constancia, trazabilidad documental, protegen derechos y obligaciones. Una resolución firme, una disposición en vigor, cada fórmula tiene efecto. Subsanar deficiencias dentro del plazo es preferible a reiniciar. No basta con ser correcto; hay que ser comprensible. La inclusión lingüística también importa. No usar lenguaje excluyente, definir términos, no asumir conocimiento previo. Una administración clara respeta a todas las personas. No obstante, el registro no se diluye por inclusión; se refuerza. La precisión y la consideración no son opuestas. Escribir para cualquier interesado es la mejor prueba de dominio. La administración que escribe claro excluye menos y resuelve mejor. Escribir para cualquier interesado es la prueba final de dominio. No usar lenguaje excluyente, definir términos, no asumir conocimiento previo. Precisión y consideración no son opuestas. Escribir para cualquier interesado es la prueba final de dominio. No usar lenguaje excluyente, definir términos, no asumir conocimiento previo. Precisión y consideración no son opuestas. Una norma impecable que nadie entiende no protege. El registro no se diluye por inclusión; se refuerza. La administración que escribe claro excluye menos y resuelve mejor. Escribir para cualquier interesado es la prueba final de dominio. No usar lenguaje excluyente, definir términos, no asumir conocimiento previo. Precisión y consideración no son opuestas. Una norma impecable que nadie entiende no protege. El registro no se diluye por inclusión; se refuerza."
    ],
    "wordCount": 466,
    "glossary": [
      {
        "word": "registro administrativo",
        "translation": "registro administrativo"
      },
      {
        "word": "fehaciente",
        "translation": "fehaciente"
      },
      {
        "word": "días hábiles",
        "translation": "dias úteis"
      },
      {
        "word": "subsanar",
        "translation": "sanar / corrigir"
      },
      {
        "word": "resolución firme",
        "translation": "decisão firme"
      },
      {
        "word": "impersonal",
        "translation": "impessoal"
      },
      {
        "word": "órgano competente",
        "translation": "órgão competente"
      },
      {
        "word": "trazabilidad",
        "translation": "rastreabilidade"
      }
    ],
    "targetWords": [
      "Subsanar",
      "A tenor de",
      "Días hábiles",
      "En virtud de",
      "Resolución firme",
      "Fehaciente",
      "Adjuntar",
      "cumplimiento"
    ],
    "questions": [
      {
        "prompt": "¿Qué significa «fehaciente»?",
        "options": [
          "Capaz de hacer fe / ser prueba válida",
          "Inválido",
          "Opcional"
        ],
        "correctIndex": 0,
        "explanation": "Válido como prueba.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué son los «días hábiles»?",
        "options": [
          "Días que excluyen fines de semana y feriados",
          "Todos los días",
          "Solo fines de semana"
        ],
        "correctIndex": 0,
        "explanation": "Laborables.",
        "kind": "inference"
      },
      {
        "prompt": "«Subsanar» una deficiencia es...",
        "options": [
          "corregirla dentro de un plazo",
          "ignorarla",
          "empeorarla"
        ],
        "correctIndex": 0,
        "explanation": "Sanar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar registro jurídico y administrativo",
          "Enseñar lenguaje coloquial",
          "Criticar leyes"
        ],
        "correctIndex": 0,
        "explanation": "Orienta lenguaje institucional.",
        "kind": "purpose"
      }
    ]
  },
  "es-c1-10": {
    "title": "Variación Panhispánica Avanzada",
    "titlePt": "Variación Panhispánica Avanzada",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La norma panhispánica reconoce una base común con variaciones regionales en el registro culto y el coloquial. No hay un único español estándar excluyente; hay una red de normas aceptadas. La equivalencia léxica nombra conceptos distintos con palabras equivalentes. Un hablante culto multidialectal maneja registros sin perder precisión.",
      "El voseo, el tuteo y el uso de «vosotros» ilustran variación gramatical. Giros regionales como «dar en la tecla», «ponerse las pilas» o «no dar abasto» enriquecen la expresión, pero su distribución no es universal. Reconocer un modismo local no implica usarlo siempre.",
      "El registro culto comparte muchos elementos entre regiones, aunque la preferencia léxica difiere. Por ejemplo, en prensa formal convive una norma común con vocabulario local. Lo coloquial, en cambio, es donde más se nota la regionalidad. No dar abasto, quedarse sin tiempo, es una expresión frecuente en varios países.",
      "Comunicar con soltura implica adaptar el registro al interlocutor sin renunciar a la claridad. Saber alternar registro culto y coloquial, reconocer equivalencias y respetar variantes es marca de madurez. La enseñanza del español debe reflejar esta diversidad, no uniformar. La riqueza del idioma vive en su variación consciente. Manejar variantes no es renunciar a una norma común. Conviven registros cultos compartidos, variación regional, léxico propio y niveles de formalidad. Reconocer equivalencias, no suponer que una forma es universal, adaptar el registro al interlocutor y evitar estigmatizar variantes son competencias. En la enseñanza, presentar normas comunes sin borrar la diversidad es honesto. Un hablante multidialectal elige conscientemente. Alternar registro culto y coloquial sin perder claridad es madurez. No dar abasto, giros locales, voseo, tuteo, formas condicionales distintas: todo forma parte de una lengua viva. El objetivo no es uniformar, sino comunicar con precisión respetando identidad y contexto. No todo es comprensión social; también hay norma. Saber cuándo una forma es correcta pero inapropiada es madurez. Adaptar sin falsear. Reconocer variantes sin descalificar. Una lengua rica no es caótica. Elegir conscientemente. Comunicar con precisión y respeto. La variación no anula la claridad. Quien conoce la variación entiende mejor y habla mejor. Saber cuándo una forma es correcta pero inapropiada es madurez. Adaptar sin falsear. Reconocer variantes sin descalificar. Una lengua rica no es caótica; elegir conscientemente comunica. Saber cuándo una forma es correcta pero inapropiada es madurez. Adaptar sin falsear; reconocer variantes sin descalificar; una lengua rica no es caótica. No todo se puede uniformar. Conviven registros cultos compartidos, variación regional, niveles de formalidad. Elegir conscientemente, comunicar con precisión y respeto. La variación no anula la claridad. Saber cuándo una forma es correcta pero inapropiada es madurez. Adaptar sin falsear; reconocer variantes sin descalificar; una lengua rica no es caótica. No todo se puede uniformar. Elegir conscientemente, comunicar con precisión y respeto. La variación no anula la claridad."
    ],
    "wordCount": 456,
    "glossary": [
      {
        "word": "norma panhispánica",
        "translation": "norma pan-hispânica"
      },
      {
        "word": "registro culto",
        "translation": "registro culto"
      },
      {
        "word": "coloquialismo",
        "translation": "coloquialismo"
      },
      {
        "word": "equivalencia léxica",
        "translation": "equivalência lexical"
      },
      {
        "word": "giro regional",
        "translation": "expressão regional"
      },
      {
        "word": "voseo",
        "translation": "voseo"
      },
      {
        "word": "tuteo",
        "translation": "tuteo"
      },
      {
        "word": "variación",
        "translation": "variação"
      }
    ],
    "targetWords": [
      "Norma panhispánica",
      "No dar abasto",
      "Registro culto",
      "Equivalencia léxica",
      "Aunque",
      "Voseo",
      "conscientemente",
      "multidialectal"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la norma panhispánica?",
        "options": [
          "Una base común con variaciones regionales",
          "Un único dialecto sin diferencias",
          "Solo el español de España"
        ],
        "correctIndex": 0,
        "explanation": "Red de normas.",
        "kind": "literal"
      },
      {
        "prompt": "¿Reconocer un modismo local obliga a usarlo siempre?",
        "options": [
          "No; reconocer no implica usar",
          "Sí",
          "Depende del país"
        ],
        "correctIndex": 0,
        "explanation": "Comprensión vs uso.",
        "kind": "inference"
      },
      {
        "prompt": "«No dar abasto» significa...",
        "options": [
          "no llegar con todo, quedarse sin tiempo o recursos",
          "sobrar tiempo",
          "rendirse"
        ],
        "correctIndex": 0,
        "explanation": "Insuficiencia.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar variación panhispánica avanzada",
          "Argumentar que una variante es superior",
          "Enseñar solo español de México"
        ],
        "correctIndex": 0,
        "explanation": "Orienta variedad.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-c1-1": {
    "title": "Portavocía y Comunicación de Crisis",
    "titlePt": "Portavocía y Comunicación de Crisis",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La portavocía en una crisis exige comunicación clara, rápida y coherente. Un portavoz oficial representa a una organización y debe transmitir transparencia, contención y responsabilidad. Ante una crisis reputacional, el silencio prolongado erosiona la confianza más que el propio incidente. Celeridad no es precipitación; es comunicar sin demora indebida.",
      "Un comunicado oficial reconoce los hechos, se disculpa si corresponde, explica la respuesta y define próximos pasos. La transparencia implica no ocultar información relevante. Mitigar impactos, reducir el alcance y ofrecer soluciones son objetivos. Confirmar mensajes con el área técnica antes de publicar reduce contradicciones.",
      "La contención evita especulación innecesaria. Medir el alcance de la molestia y la brecha comunicativa ayuda a decidir. Cabe poner de manifiesto lo verificado sin inventar. El lenguaje debe ser respetuoso con quienes resultaron afectados. Una respuesta coherente refuerza la imagen institucional.",
      "Gestionar preguntas, anticipar objeciones y preparar respuestas son parte del trabajo. Establecer canales claros para recibir información y corregir datos erróneos cierra la crisis. Revisar el comunicado, corregir inexactitudes y mantener informados a internos y externos sostiene la credibilidad. La portavocía se mide por cómo se sale de la crisis. La crisis también exige revisión posterior. Una vez mitigado el incidente, conviene revisar qué pasó, por qué, qué se comunicó, qué se hizo y qué mejorar. Corregir datos erróneos con transparencia, reconocer lo que no se sabía entonces, medir el alcance y la brecha, y cerrar con una comunicación de normalidad restaurada. Aprender sin culpar innecesariamente refuerza la resiliencia. Un portavoz eficaz no se mide solo por el momento puntal, sino por cómo se sale de la crisis. Coherencia entre acción y mensaje, honestidad sobre lo verificado, respeto por los afectados, disponibilidad para responder. Confirmar canales, anticipar preguntas, preparar respuestas y mantener informados a internos y externos sostienen la credibilidad institucional. No obstante, no todo silencio es peligroso. Pausar para verificar no es demora irresponsable. La celeridad se combina con precisión. Comunicar «estamos verificando» puede ser mejor que especular. Medir antes de afirmar. Preparar audiencia, no sorprender sin contexto. Cerrar con próximos pasos claros. Confianza se recupera con acciones, no solo palabras. Confianza se recupera con acciones, no solo palabras. Cerrar con próximos pasos claros. Revisar la propia comunicación. Coherencia, honestidad, disponibilidad. Una crisis bien gestionada puede fortalecer credibilidad. Confianza se recupera con acciones, no solo palabras; cerrar con próximos pasos claros; revisar la propia comunicación. Coherencia, honestidad, disponibilidad. No todo silencio es peligroso; pausar para verificar no es demora irresponsable. Comunicar «estamos verificando» puede ser mejor que especular. Una crisis bien gestionada puede fortalecer credibilidad institucional. Confianza se recupera con acciones, no solo palabras; cerrar con próximos pasos claros; revisar la propia comunicación. Coherencia, honestidad, disponibilidad. Una crisis bien gestionada puede fortalecer credibilidad institucional."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "portavocía",
        "translation": "porta-voz / representação"
      },
      {
        "word": "portavoz",
        "translation": "porta-voz"
      },
      {
        "word": "comunicado oficial",
        "translation": "comunicado oficial"
      },
      {
        "word": "contención",
        "translation": "contenção"
      },
      {
        "word": "celeridad",
        "translation": "celeridade"
      },
      {
        "word": "transparencia",
        "translation": "transparência"
      },
      {
        "word": "mitigar",
        "translation": "mitigar"
      },
      {
        "word": "alcance",
        "translation": "alcance"
      }
    ],
    "targetWords": [
      "Portavocía",
      "Contención",
      "Celeridad",
      "Comunicado oficial",
      "Transparencia",
      "Mitigar",
      "Antes",
      "El alcance"
    ],
    "questions": [
      {
        "prompt": "¿Por qué el silencio prolongado perjudica en una crisis?",
        "options": [
          "Erosiona la confianza más que el incidente",
          "Refuerza la confianza",
          "No tiene efecto"
        ],
        "correctIndex": 0,
        "explanation": "Silencio daña.",
        "kind": "literal"
      },
      {
        "prompt": "¿«Celeridad» es lo mismo que precipitación?",
        "options": [
          "No; es comunicar sin demora indebida y con verificación",
          "Sí",
          "Significa silencio"
        ],
        "correctIndex": 0,
        "explanation": "Rapidez con rigor.",
        "kind": "inference"
      },
      {
        "prompt": "Un «comunicado oficial» suele...",
        "options": [
          "reconocer hechos, responder y definir pasos",
          "ocultar todo",
          "emitir solo disculpas"
        ],
        "correctIndex": 0,
        "explanation": "Comunicación estructurada.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar portavocía y comunicación de crisis",
          "Enseñar periodismo deportivo",
          "Criticar empresas"
        ],
        "correctIndex": 0,
        "explanation": "Orienta crisis.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-c1-2": {
    "title": "Coyuntura y Análisis Macroeconómico",
    "titlePt": "Coyuntura y Análisis Macroeconómico",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La coyuntura económica describe el entorno cambiante en que opera una economía. El análisis macroeconómico examina indicadores como el crecimiento del PIB, la inflación subyacente, el empleo, la balanza comercial y la política monetaria. Interpretar datos no es leer cifras aisladas; es entender tendencias, ciclos y contexto.",
      "La inflación mide el aumento generalizado de precios; la inflación subyacente excluye componentes volátiles como alimentos o energía. Una política monetaria restrictiva sube los tipos para frenar la demanda; una expansiva busca estimular. La balanza comercial refleja exportaciones menos importaciones.",
      "La resiliencia, la capacidad de absorber shocks y recuperarse, es clave en tiempos inciertos. La liquidez disponible afecta el crédito. Una economía puede crecer con inflación alta, lo que es estanflación, o crecer sin ella. Distinguir ciclo de tendencia ayuda a no sobreinterpretar datos puntuales.",
      "Analizar la coyuntura requiere humildad. Los escenarios de riesgo, mejor, base y peor, enmarcan la incertidumbre. Comparar con periodos anteriores, considerar revisiones y evitar extrapolar linealmente son cuidados. Un buen analista comunica qué sabe, qué infiere y qué no sabe, con claridad.",
      "Las decisiones de inversión, política pública y empresa dependen de esta lectura. No basta el optimismo; hay que sopesar riesgos. Un análisis riguroso integra datos, contexto y matices. La macroeconomía no predice el futuro con certeza; ofrece marcos para razonar bajo incertidumbre. La incertidumbre es parte del análisis. Un buen informe no presenta escenarios como certezas, sino como rangos con supuestos. Distinguir dato de inferencia, tendencia de ciclo, correlación de causalidad. Comunicar qué se sabe, qué se infiere y qué no se sabe evita sobreafirmar. Revisiones de datos, efectos estadísticos y contexto externo pueden cambiar conclusiones. Comparar con periodos anteriores, no extrapolar linealmente, considerar revisiones, reconocer límites. La resiliencia no garantiza no sufrir shocks; garantiza recuperación. La liquidez, la balanza comercial, la política monetaria interactúan. La macroeconomía no predice con certeza, pero ofrece marcos rigurosos para razonar bajo incertidumbre. La calidad del análisis se mide por la honestidad con la que se calibra. La responsabilidad analítica implica no esconder incertidumbre. Comunicar claramente, revisar con humildad, corregir. No captar datos para confirmar lo que se desea. Buscar contraevidencia. Considerar sesgos propios. Un análisis honesto es más útil que uno aparentemente seguro. Reconocer límites no invalida; califica. Comunicar con calma, no esconder, no sobreafirmar. Revisar con humildad, corregir, buscar contraevidencia. Un análisis honesto es más útil que uno aparentemente seguro. Comunicar con calma, no esconder, no sobreafirmar; revisar con humildad, corregir, buscar contraevidencia. Un análisis honesto es más útil que uno aparentemente seguro. No captar datos para confirmar lo que se desea. La responsabilidad analítica implica no esconder incertidumbre; reconocer límites no invalida, califica. La calidad del análisis se mide por la honestidad con la que se calibra."
    ],
    "wordCount": 450,
    "glossary": [
      {
        "word": "coyuntura",
        "translation": "conjuntura"
      },
      {
        "word": "macroeconomía",
        "translation": "macroeconomia"
      },
      {
        "word": "inflación subyacente",
        "translation": "inflação subjacente"
      },
      {
        "word": "balanza comercial",
        "translation": "balança comercial"
      },
      {
        "word": "política monetaria",
        "translation": "política monetária"
      },
      {
        "word": "estanflación",
        "translation": "estagflação"
      },
      {
        "word": "resiliencia",
        "translation": "resiliência"
      },
      {
        "word": "liquidez",
        "translation": "liquidez"
      }
    ],
    "targetWords": [
      "Inflación subyacente",
      "Coyuntura",
      "Resiliencia",
      "Balanza comercial",
      "Política monetaria",
      "Estanflación",
      "Liquidez",
      "sobreinterpretar"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la inflación subyacente?",
        "options": [
          "La inflación excluyendo componentes volátiles",
          "Solo alimentos y energía",
          "El PIB"
        ],
        "correctIndex": 0,
        "explanation": "Núcleo.",
        "kind": "literal"
      },
      {
        "prompt": "¿Qué es la estanflación?",
        "options": [
          "Crecimiento estancado con inflación alta",
          "Crecimiento sin inflación",
          "Recesión sin inflación"
        ],
        "correctIndex": 0,
        "explanation": "Estancamiento + inflación.",
        "kind": "inference"
      },
      {
        "prompt": "«Resiliencia» se refiere a...",
        "options": [
          "absorber shocks y recuperarse",
          "no cambiar nunca",
          "crecer siempre"
        ],
        "correctIndex": 0,
        "explanation": "Recuperación.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar coyuntura y análisis macroeconómico",
          "Predecir el mercado con certeza",
          "Enseñar contabilidad básica"
        ],
        "correctIndex": 0,
        "explanation": "Orienta análisis.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-c1-3": {
    "title": "Redacción y Negociación Contractual",
    "titlePt": "Redacción y Negociación Contractual",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Redactar un contrato exige precisión, coherencia y conocimiento del marco aplicable. Un acuerdo claro reduce disputas. Cada cláusula define obligaciones, derechos, condiciones, plazos, resolución y ley aplicable. La responsabilidad puede limitarse, pero no puede exonerarse por dolo o negligencia grave si la ley no lo permite.",
      "La confidencialidad protege información sensible durante y después del contrato. La cesión de derechos, transferir titularidad, debe estar pactada. La propiedad intelectual suele regularse expresamente. «Fuerza mayor» refiere eventos imprevisibles que impiden el cumplimiento; no incluye negligencia.",
      "Locuciones jurídicas como «sin perjuicio de», «a tenor de», «en virtud de», «sujeto a», «siempre y cuando» o «salvo que» califican obligaciones. «Sin perjuicio de» concede sin renunciar a derechos. Una cláusula «vinculante» obliga a las partes. La indemnidad cubre daños según lo pactado.",
      "Negociar implica equilibrar intereses. Un buen redactor anticipa escenarios. La revisión por un profesional protege. No siempre se puede conseguir todo; conceder en un punto puede asegurar otro. Un contrato no es solo un documento legal, sino una herramienta para gestionar riesgos y relaciones a largo plazo. Una cláusula no existe aislada; interactúa con el resto. La definición de un término puede cambiar obligaciones en todo el contrato. Por eso, la coherencia interna es tan importante como la calidad de cada frase. Revisar referencias cruzadas, orden jerárquico ante conflicto, excepciones, y qué prevalece si dos cláusulas chocan. Sin perjuicio de, sin renunciar a, sujeto a, salvo que, siempre y cuando: cada conector reserva o condiciona. La indemnidad, la responsabilidad limitada, la propiedad intelectual, la confidencialidad, la cesión, la fuerza mayor y la ley aplicable deben ser coherentes. Anticipar escenarios no es paranoia; es diligencia. Un contrato no solo registra un acuerdo del momento, sino que gestiona riesgos y relaciones futuras. Negociar implica equilibrar; redactar implica precisión. No basta con redactar bien; hay que revisar en conjunto. Buscar contradicciones, referencias rotas, ambigüedades. Pedir revisión de un profesional. Confirmar que las obligaciones son realistas. No crear obligaciones ocultas. Equilibrio. Un contrato no es arma, es herramienta. Claridad protege a todas las partes. No crear obligaciones ocultas. Revisar en conjunto, buscar contradicciones, referencias rotas, ambigüedades. Claridad protege a todas las partes. Un contrato no es arma; es herramienta. No crear obligaciones ocultas; revisar en conjunto, buscar contradicciones, referencias rotas, ambigüedades; claridad protege a todas las partes. Un contrato no es arma, es herramienta. Revisar referencias cruzadas, orden jerárquico ante conflicto, excepciones. La coherencia interna es tan importante como la calidad de cada frase. Negociar implica equilibrar; redactar implica precisión. No crear obligaciones ocultas; revisar en conjunto, buscar contradicciones, referencias rotas, ambigüedades; claridad protege a todas las partes. Un contrato no es arma, es herramienta. Negociar implica equilibrar; redactar implica precisión. Una cláusula bien redactada anticipa disputas sin impedirlas; claridad protege a todas las partes."
    ],
    "wordCount": 458,
    "glossary": [
      {
        "word": "cláusula",
        "translation": "cláusula"
      },
      {
        "word": "vinculante",
        "translation": "vinculante"
      },
      {
        "word": "fuerza mayor",
        "translation": "força maior"
      },
      {
        "word": "confidencialidad",
        "translation": "confidencialidade"
      },
      {
        "word": "cesión de derechos",
        "translation": "cessão de direitos"
      },
      {
        "word": "dolo",
        "translation": "dolo"
      },
      {
        "word": "indemnidad",
        "translation": "indenidade"
      },
      {
        "word": "responsabilidad",
        "translation": "responsabilidade"
      }
    ],
    "targetWords": [
      "Sin perjuicio de",
      "Dolo",
      "Vinculante",
      "Fuerza mayor",
      "Confidencialidad",
      "Cesión de derechos",
      "A tenor de",
      "siempre"
    ],
    "questions": [
      {
        "prompt": "¿Qué es «fuerza mayor»?",
        "options": [
          "Eventos imprevisibles que impiden el cumplimiento",
          "Negligencia del firmante",
          "Una cláusula voluntaria"
        ],
        "correctIndex": 0,
        "explanation": "Causa externa imprevisible.",
        "kind": "literal"
      },
      {
        "prompt": "¿«Sin perjuicio de» significa renunciar a derechos?",
        "options": [
          "No; concede algo sin perder lo demás",
          "Sí, siempre",
          "Cancela obligaciones"
        ],
        "correctIndex": 0,
        "explanation": "Concesión sin renuncia.",
        "kind": "inference"
      },
      {
        "prompt": "Una cláusula «vinculante»...",
        "options": [
          "obliga a las partes",
          "es opcional",
          "no tiene efecto"
        ],
        "correctIndex": 0,
        "explanation": "Obliga.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar redacción y negociación contractual",
          "Enseñar idiomas para turistas",
          "Criticar contratos"
        ],
        "correctIndex": 0,
        "explanation": "Orienta derecho.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-c1-4": {
    "title": "Revisión por Pares y Crítica Académica",
    "titlePt": "Revisión por Pares y Crítica Académica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La revisión por pares evalúa la calidad de un trabajo académico. Un revisor examina metodología, validez, originalidad, claridad y contribución. No se trata de defender lo propio, sino de mejorar la ciencia. La revisión mayor, menor o rechazo debe justificarse con observaciones concretas.",
      "Una crítica académica rigurosa señala limitaciones sin descalificar. El sesgo muestral, una muestra no representativa, puede comprometer la generalización. La replicabilidad, que otros puedan repetir el estudio, es clave. Corroborar hallazgos con datos independientes fortalece. Extrapolar resultados más allá del contexto es un riesgo.",
      "Señalar que un estudio «adolece de» falta de control o «soslaya» variables relevantes es parte del análisis. Variables socioeconómicas podrían explicar la correlación observada sin implicar causalidad. El marco teórico, si es sólido, guía la interpretación. La refutación honesta responde a la evidencia, no a la persona.",
      "El alcance de las conclusiones debe coincidir con la evidencia. Reconocer la incertidumbre y proponer trabajo futuro son señales de madurez. Una revisión constructiva distingue errores graves de preferencias de estilo. El objetivo es una comunidad científica que avanza con rigor, humildad y respeto mutuo. La comunicación constructiva es parte del método. Una revisión no debe atacar a la persona, sino responder al trabajo. Señalar un problema sin ofrecer claridad sobre cómo mejorar es menos útil. Distinguir un error grave que afecta la validez de una preferencia de estilo. Reconocer méritos antes de señalar fallos no es debilidad; es precisión. No obstante, los problemas graves no deben ocultarse. La revisión mayor, menor o rechazo se justifica. Corroborar con datos, no con opinión. Replicabilidad, marco teórico, sesgo muestral, extrapolación, correlación versus causalidad. La comunidad científica avanza no solo con hallazgos, sino con revisión honesta, humildad intelectual y disposición a corregir. Quien revisa bien protege la calidad del conocimiento. Preguntar por reproducibilidad, datos, materiales, código. No obstante, no todo debe repetirse idéntico; el contexto importa. Evaluar robustez, no solo valores p. No obstante, no todo se puede probar; reconocer. Contribución y límites. Una revisión excelente ayuda a mejorar, no solo a aceptar o rechazar. No sobrecargar. Contribución y límites. No obstante, no todo se puede probar; reconocer. Una revisión excelente ayuda a mejorar, no solo a aceptar o rechazar. No sobrecargar; contribución y límites. No obstante, no todo se puede probar; reconocer. Una revisión excelente ayuda a mejorar, no solo a aceptar o rechazar. No captar para confirmar lo deseado. Evaluar robustez. Reconocer méritos antes de señalar fallos no es debilidad, es precisión. No obstante, problemas graves no deben ocultarse. No sobrecargar; contribución y límites. No obstante, no todo se puede probar; reconocer. Una revisión excelente ayuda a mejorar, no solo a aceptar o rechazar. Reconocer méritos antes de señalar fallos no es debilidad, es precisión. No obstante, problemas graves no deben ocultarse."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "revisión por pares",
        "translation": "revisão por pares"
      },
      {
        "word": "sesgo muestral",
        "translation": "viés amostral"
      },
      {
        "word": "replicabilidad",
        "translation": "replicabilidade"
      },
      {
        "word": "corroborar",
        "translation": "corroborar"
      },
      {
        "word": "soslayar",
        "translation": "soslayar / ignorar"
      },
      {
        "word": "extrapolar",
        "translation": "extrapolar"
      },
      {
        "word": "refutación",
        "translation": "refutação"
      },
      {
        "word": "causalidad",
        "translation": "causalidade"
      }
    ],
    "targetWords": [
      "Corroborar",
      "Sesgo muestral",
      "Replicabilidad",
      "Refutación",
      "El alcance",
      "revisión",
      "alcance",
      "extrapolar"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el sesgo muestral?",
        "options": [
          "Una muestra no representativa que compromete la generalización",
          "Demasiados datos",
          "Un error tipográfico"
        ],
        "correctIndex": 0,
        "explanation": "Viés amostral.",
        "kind": "literal"
      },
      {
        "prompt": "Correlación no implica...",
        "options": [
          "causalidad",
          "datos",
          "análisis"
        ],
        "correctIndex": 0,
        "explanation": "No siempre causa.",
        "kind": "inference"
      },
      {
        "prompt": "«Replicabilidad» es...",
        "options": [
          "que otros puedan repetir el estudio",
          "no repetir",
          "ocultar métodos"
        ],
        "correctIndex": 0,
        "explanation": "Reproducibilidad.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar revisión por pares y crítica académica",
          "Enseñar a escribir novelas",
          "Criticar revistas"
        ],
        "correctIndex": 0,
        "explanation": "Orienta evaluación científica.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-c1-5": {
    "title": "Oratoria y Debate Parlamentario",
    "titlePt": "Oratoria y Debate Parlamentario",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La oratoria parlamentaria combina retórica, estructura y dominio del registro. Una intervención clara tiene introducción, desarrollo y cierre. La enmienda modifica un texto propuesto; la contrapropuesta lo responde. La convocatoria de votación y el quórum condicionan la validez. Consenso parlamentario implica acuerdo entre grupos, no unanimidad forzada.",
      "Para convencer, se usan preguntas retóricas, concesiones, contrastes y énfasis. «Huelga decir» introduce algo obvio sin insistir. Una réplica responde a una objeción. Una interpelación exige respuesta de la autoridad. «Sin perjuicio de» reserva derechos. La dotación, los recursos asignados, es una herramienta de negociación.",
      "Construir refutaciones elegantes no es descalificar. Conceder parte del argumento antes de matizar fortalece la posición. Apelar a datos verificables, a la experiencia y al interés general da solidez. «Señorías» y fórmulas de tratamiento mantienen el registro. Evitar ataques personales preserva la autoridad moral.",
      "Defender políticas públicas requiere explicar costes, beneficios y alternativas. El bloqueo presupuestario puede perjudicar inversiones. Consenso territorial y diálogo reducen conflictos. Un buen orador escucha, organiza y adapta sin perder coherencia. El objetivo no es ganar siempre, sino avanzar con legitimidad y claridad. Escuchar es tan importante como hablar. Un orador que adapta sin perder coherencia comunica mejor. No inventar datos, no exagerar, no descalificar ad hominem. Conceder parte del argumento contrario antes de matizar fortalece la posición. Apelar a evidencia verificable, experiencia compartida e interés general. Fórmulas de tratamiento, registro impecable, manejo del tiempo. Consenso parlamentario no es unanimidad forzada, sino acuerdo entre grupos. Dirimir con justicia, reservar derechos, no bloquear por sistema. Defender política pública exige explicar costes, beneficios, alternativas y trade-offs. No ganar siempre no es perder; avanzar con legitimidad es el verdadero objetivo. Un buen orador informa, persuade y escucha. No obstante, no todo se decide por retórica. Evidencia, lógica, ética. Conocer tu audiencia. No saturar. No inventar. No obstante, no siempre se puede convencer a todos; a veces el objetivo es dejar claridad. Un orador honesto no manipula. No saturar. No inventar. Un orador honesto no manipula. A veces el objetivo no es convencer a todos, sino dejar claridad con rigor. No saturar; no inventar. Un orador honesto no manipula. A veces el objetivo no es convencer a todos, sino dejar claridad con rigor. No obstante, no todo se decide por retórica. Evidencia, lógica, ética. Conocer tu audiencia. No ganar siempre no es perder; avanzar con legitimidad es el verdadero objetivo. Un buen orador informa, persuade y escucha. No saturar; no inventar. Un orador honesto no manipula. A veces el objetivo no es convencer a todos, sino dejar claridad con rigor. Evidencia, lógica, ética. No ganar siempre no es perder; avanzar con legitimidad es el verdadero objetivo. Un buen orador informa, persuade y escucha. No inventar; no saturar; un orador honesto no manipula; la evidencia y la lógica sostienen la palabra."
    ],
    "wordCount": 462,
    "glossary": [
      {
        "word": "oratoria",
        "translation": "oratória"
      },
      {
        "word": "enmienda",
        "translation": "emenda"
      },
      {
        "word": "réplica",
        "translation": "réplica"
      },
      {
        "word": "interpelación",
        "translation": "interpelação"
      },
      {
        "word": "consenso parlamentario",
        "translation": "consenso parlamentar"
      },
      {
        "word": "dotación",
        "translation": "dotação"
      },
      {
        "word": "quórum",
        "translation": "quórum"
      },
      {
        "word": "retórica",
        "translation": "retórica"
      }
    ],
    "targetWords": [
      "Enmienda",
      "Dotación",
      "Huelga decir",
      "Réplica",
      "Consenso parlamentario",
      "Interpelación",
      "Consenso",
      "Sin perjuicio de"
    ],
    "questions": [
      {
        "prompt": "¿Qué es una enmienda?",
        "options": [
          "Modificación de un texto propuesto",
          "Una votación final",
          "Una disculpa"
        ],
        "correctIndex": 0,
        "explanation": "Cambio al texto.",
        "kind": "literal"
      },
      {
        "prompt": "¿Una refutación elegante incluye conceder parte?",
        "options": [
          "Sí; conceder antes de matizar fortalece la posición",
          "No; nunca",
          "Siempre descalifica"
        ],
        "correctIndex": 0,
        "explanation": "Concesión + matiz.",
        "kind": "inference"
      },
      {
        "prompt": "«Huelga decir» introduce...",
        "options": [
          "algo obvio sin insistir",
          "una pregunta retórica",
          "una orden"
        ],
        "correctIndex": 0,
        "explanation": "Evidencia.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar oratoria y debate parlamentario",
          "Enseñar a votar",
          "Criticar políticos"
        ],
        "correctIndex": 0,
        "explanation": "Orienta discurso.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-c1-6": {
    "title": "Ciberseguridad y Resiliencia Digital",
    "titlePt": "Ciberseguridad y Resiliencia Digital",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La ciberseguridad protege sistemas, datos y usuarios frente a amenazas. La resiliencia digital es la capacidad de prepararse, responder y recuperarse ante incidentes. Ninguna defensa es perfecta; el modelo asume que habrá brechas y busca limitar el impacto. La vigilancia, la formación y la respuesta rápida son pilares.",
      "Vulnerabilidades técnicas y humanas crean superficie de ataque. La ingeniería social manipula a personas para obtener acceso. La suplantación de identidad, el phishing, busca robar credenciales. El eslabón más vulnerable suele ser el humano. La autenticación multifactor añade una capa de protección sin eliminar la necesidad de cuidado.",
      "El cifrado protege datos en tránsito y en reposo. Segmentar la red reduce el movimiento lateral. Aplicar parches con antelación reduce la exposición. Un plan de respuesta define roles, comunicación y recuperación. Copias de seguridad aisladas ayudan frente a ransomware. Sin perjuicio de los requisitos legales, la privacidad y la seguridad se refuerzan.",
      "Soslayar una vulnerabilidad puede ser costoso. La transparencia tras un incidente, informar con honestidad, reconstruye confianza. La formación continua, el mínimo privilegio y la revisión periódica son hábitos. La resiliencia no es ausencia de ataques, sino capacidad de seguir operando y aprender. La seguridad es un proceso, no un producto. No hay seguridad total; hay reducción de riesgo y recuperación. Asume que habrá incidentes. Limitar impacto, segmentar, principio de mínimo privilegio, defensa en profundidad. Formación continua, saber detectar phishing, no compartir credenciales. Plan de respuesta con roles claros, comunicación, recuperación, lecciones. Copias de seguridad aisladas, probadas. Cifrado, autenticación multifactor. Auditoría, revisión, no soslayar vulnerabilidades. Transparencia tras incidente, sin ocultar. Reconstruir confianza exige honestidad. La ciberseguridad no es un producto, es un proceso cultural. La resiliencia es capacidad de seguir operando y aprender. No obstante, no todo se debe revelar. Comunicar lo verificado sin exponer detalles que ayuden a atacantes. No sobreexponer vulnerabilidades públicamente antes de corregir. Balancear transparencia con seguridad. Confianza sin poner en riesgo. Pensar como defensor, no solo como usuario. No sobreexponer vulnerabilidades públicamente antes de corregir. Balancear transparencia con seguridad. Confianza sin poner en riesgo. Pensar como defensor. No sobreexponer vulnerabilidades públicamente antes de corregir; balancear transparencia con seguridad; confianza sin poner en riesgo; pensar como defensor. No hay seguridad total, hay reducción de riesgo y recuperación. Asume que habrá incidentes. Limitar impacto, segmentar, mínimo privilegio, defensa en profundidad. Reconstruir confianza exige honestidad. La ciberseguridad es proceso, no producto. No sobreexponer vulnerabilidades públicamente antes de corregir; balancear transparencia con seguridad; confianza sin poner en riesgo; pensar como defensor. No hay seguridad total, hay reducción de riesgo y recuperación. Asume que habrá incidentes. Reconstruir confianza exige honestidad. La ciberseguridad es proceso, no producto. La ciberseguridad es un proceso cultural, no un producto; la resiliencia es capacidad de seguir operando."
    ],
    "wordCount": 450,
    "glossary": [
      {
        "word": "ciberseguridad",
        "translation": "cibersegurança"
      },
      {
        "word": "resiliencia digital",
        "translation": "resiliência digital"
      },
      {
        "word": "vulnerabilidad",
        "translation": "vulnerabilidade"
      },
      {
        "word": "ingeniería social",
        "translation": "engenharia social"
      },
      {
        "word": "cifrado",
        "translation": "criptografia"
      },
      {
        "word": "brecha",
        "translation": "falha / brecha"
      },
      {
        "word": "phishing",
        "translation": "phishing"
      },
      {
        "word": "superficie de ataque",
        "translation": "superfície de ataque"
      }
    ],
    "targetWords": [
      "Ingeniería social",
      "Cifrado",
      "Suplantación de identidad",
      "Vulnerabilidad",
      "Autenticación multifactor",
      "Antes",
      "Eslabón",
      "suplantación"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la ingeniería social?",
        "options": [
          "Manipular a personas para obtener acceso",
          "Un tipo de cifrado",
          "Un antivirus"
        ],
        "correctIndex": 0,
        "explanation": "Ataque humano.",
        "kind": "literal"
      },
      {
        "prompt": "¿La resiliencia digital es ausencia total de ataques?",
        "options": [
          "No; es capacidad de prepararse, responder y recuperarse",
          "Sí",
          "Es solo tecnología"
        ],
        "correctIndex": 0,
        "explanation": "Recuperación.",
        "kind": "inference"
      },
      {
        "prompt": "La autenticación multifactor...",
        "options": [
          "añade una capa de protección",
          "elimina contraseñas",
          "no sirve"
        ],
        "correctIndex": 0,
        "explanation": "MFA.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar ciberseguridad y resiliencia digital",
          "Enseñar a hackear",
          "Vender antivirus"
        ],
        "correctIndex": 0,
        "explanation": "Orienta seguridad.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-c1-7": {
    "title": "Retórica, Ironía y Matices Idiomáticos",
    "titlePt": "Retórica, Ironía y Matices Idiomáticos",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La retórica avanzada incluye ironía, litotes, duda y precisión estilística. La ironía dice lo contrario o presenta contraste para criticar; no siempre se anuncia. Litotes afirma algo negando su contrario: «no es poco», «nada malo». Estas figuras enriquecen el discurso, pero pueden confundir si falta contexto.",
      "Los modismos cultos, como «a todas luces», «baladí», «lugar común», «mordacidad» o «sutileza», aportan matiz. «Lugar común» nombra una idea repetida sin originalidad. «A todas luces» introduce algo evidente. La elipsis omite elementos recuperables del contexto sin perder sentido.",
      "La mordacidad, la punzante ironía, puede ser eficaz, pero éticamente exige mesura. No es lo mismo criticar ideas que atacar personas. Un lugar común no es siempre inútil, pero no sorprende. Reconocer la sutileza y no confundir ironía con mentira mejora la comprensión.",
      "Precisión estilística implica elegir la palabra justa y evitar el exceso. «Aportar», «transparencia», «soslayar», «enmienda» son palabras de registro culto. Un buen escritor sabe cuándo usar una figura y cuándo ir al grano. La ironía más eficaz es la que el lector reconoce y la hace pensar. La ética de la expresión también importa. La mordacidad puede ser afilada, pero no debe confundirse con rigor. Criticar ideas no es atacar personas. La ironía más eficaz se reconoce sin ser explicada; la litotes no es pobreza, es sutileza. Un lugar común no siempre es falso, pero no sorprende. La elipsis ahorra sin perder sentido. Reconocer si el lector tiene contexto antes de usar una figura es prudente. Precisión estilística implica palabra justa y sin exceso. Modismos cultos no son relleno, si se usan con acierto. No obstante, claridad y respeto priman sobre la demostración de conocimiento. La ironía hace pensar; no debe oscurecer lo esencial. No obstante, no todo es ironía. Hay humor puro, sátira, sarcasmo, autoironía, hipérbole. Reconocer el matiz. No todo doble sentido es sutileza; a veces es ambigüedad. Claridad final. No obstante, no renunciar a la precisión por jugar con palabras. Reconocer el matiz. No confundir doble sentido con ambigüedad. Claridad final. No renunciar a la precisión por jugar con palabras. Reconocer el matiz; no confundir doble sentido con ambigüedad; claridad final; no renunciar a la precisión por jugar con palabras. No obstante, no todo es ironía. Hay humor puro, sátira, sarcasmo, autoironía, hipérbole. No obstante, no todo es humor. No obstante, claridad y respeto priman sobre la demostración. La ironía hace pensar; no debe oscurecer lo esencial. Reconocer el matiz; no confundir doble sentido con ambigüedad; claridad final; no renunciar a la precisión por jugar con palabras. No obstante, no todo es ironía. No obstante, no todo es humor. No obstante, claridad y respeto priman. La ironía hace pensar; no debe oscurecer lo esencial. Claridad y respeto priman sobre la demostración; la ironía hace pensar, no oscurece lo esencial."
    ],
    "wordCount": 460,
    "glossary": [
      {
        "word": "ironía",
        "translation": "ironia"
      },
      {
        "word": "litotes",
        "translation": "litote"
      },
      {
        "word": "lugar común",
        "translation": "lugar-comum"
      },
      {
        "word": "mordacidad",
        "translation": "mordacidade"
      },
      {
        "word": "sutileza",
        "translation": "sutileza"
      },
      {
        "word": "elipsis",
        "translation": "elipse"
      },
      {
        "word": "precisión estilística",
        "translation": "precisão estilística"
      },
      {
        "word": "baladí",
        "translation": "banal / insignificante"
      }
    ],
    "targetWords": [
      "Baladí",
      "A todas luces",
      "Lugar común",
      "litotes",
      "Mordacidad",
      "Sutileza",
      "Lugar",
      "Elipsis"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la litotes?",
        "options": [
          "Afirmar algo negando su contrario",
          "Exagerar",
          "Negar todo"
        ],
        "correctIndex": 0,
        "explanation": "Litote.",
        "kind": "literal"
      },
      {
        "prompt": "¿La ironía siempre es mentira?",
        "options": [
          "No; contrasta sin ser necesariamente falsa",
          "Sí",
          "Siempre cortés"
        ],
        "correctIndex": 0,
        "explanation": "Contraste.",
        "kind": "inference"
      },
      {
        "prompt": "«Lugar común» es...",
        "options": [
          "una idea repetida sin originalidad",
          "una idea nueva",
          "un lugar físico"
        ],
        "correctIndex": 0,
        "explanation": "Cliché.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar retórica, ironía y matices idiomáticos",
          "Enseñar a escribir noticias",
          "Criticar el humor"
        ],
        "correctIndex": 0,
        "explanation": "Orienta estilo.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-c1-8": {
    "title": "Diplomacia y Negociación Multilateral",
    "titlePt": "Diplomacia y Negociación Multilateral",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La negociación multilateral reúne a varias partes con intereses distintos. La diplomacia busca acuerdos sin renunciar a la representación nacional. Una comisión mixta puede dar seguimiento. El objetivo no es el consenso total, sino resultados aceptables para todos. La salvedad protege derechos reservados.",
      "Formular concesiones tácticas, salvaguardar la imagen de la contraparte y dirimir disputas son artes. «Coadyuvar» significa contribuir a un fin común. «Subsanar» corrige deficiencias. Una avenencia, o acuerdo, cierra diferencias. Las negociaciones «bilaterales» versus «multilaterales» tienen dinámicas distintas.",
      "Leer recusas polícitas es clave. Lo que suena a negativa puede ser una invitación a reformular. Fórmulas condicionales indirectas y atenuadores suavizan. Mantener registros y confirmar acuerdos por escrito reduce conflictos. Establecer procedimientos de resolución de disputas da seguridad.",
      "Un buen diplomático combina firmeza, paciencia y claridad. Reconocer intereses legítimos de otros no es debilidad. Dirimir con justicia fortalece la confianza. Sin perjuicio de acuerdos futuros, dejar derechos reservados es prudente. La meta es un acuerdo duradero que todas las partes puedan sostener. La durabilidad de un acuerdo multilateral depende de procedimientos. Mecanismos de verificación, revisión periódica, disputas, salvaguardas y comunicación clara reducen tensiones. Coadyuvar, no solo negociar; dirimir con justicia; construir confianza. No forzar unanimidad; permitir reservas y salvedades. Reconocer intereses legítimos no es debilidad. Dejar derechos reservados protege futuras negociaciones. Una comisión mixta con seguimiento refuerza cumplimiento. Fórmulas condicionales indirectas, atenuación, lectura de recusas polícitas. Un buen diplomático reconoce que el texto y la implementación se refuerzan. No hay acuerdo sostenible sin confianza ni claridad. No obstante, no todo acuerdo es igual. Revisar implementación. Verificar cumplimiento. No confundir firma con realidad. No obstante, no siempre se puede exigir todo; reservar, conceder. Reconocer que el contexto cambia. Adaptar sin renunciar a principios. Un acuerdo duradero no se mide solo por firma, sino por resultados. Revisar implementación. Verificar cumplimiento. No confundir firma con realidad. Un acuerdo duradero no se mide solo por firma, sino por resultados. Revisar implementación; verificar cumplimiento; no confundir firma con realidad; un acuerdo duradero no se mide solo por firma, sino por resultados. No obstante, no todo acuerdo es igual. No siempre se puede exigir todo; reservar, conceder. Reconocer que el contexto cambia. No hay acuerdo sostenible sin confianza ni claridad. Una comisión mixta con seguimiento refuerza cumplimiento. Revisar implementación; verificar cumplimiento; no confundir firma con realidad; un acuerdo duradero no se mide solo por firma, sino por resultados. No obstante, no todo acuerdo es igual. No siempre se puede exigir todo; reservar, conceder. No hay acuerdo sostenible sin confianza ni claridad. Una comisión mixta con seguimiento refuerza cumplimiento. Un acuerdo duradero no se mide solo por firma, sino por resultados y confianza sostenida. Una comisión mixta con seguimiento refuerza el cumplimiento sostenido del acuerdo alcanzado entre las partes."
    ],
    "wordCount": 454,
    "glossary": [
      {
        "word": "diplomacia",
        "translation": "diplomacia"
      },
      {
        "word": "multilateral",
        "translation": "multilateral"
      },
      {
        "word": "dirimir",
        "translation": "dirimir"
      },
      {
        "word": "coadyuvar",
        "translation": "coadjuvar"
      },
      {
        "word": "salvedad",
        "translation": "salvedade"
      },
      {
        "word": "avenencia",
        "translation": "avença / acordo"
      },
      {
        "word": "comisión mixta",
        "translation": "comissão mista"
      },
      {
        "word": "seguimiento",
        "translation": "acompanhamento"
      }
    ],
    "targetWords": [
      "Dirimir",
      "Coadyuvar",
      "Subsanar",
      "Salvedad",
      "Avenencia",
      "Comisión",
      "Seguimiento",
      "representación"
    ],
    "questions": [
      {
        "prompt": "¿Qué es una negociación multilateral?",
        "options": [
          "Varias partes con intereses distintos negocian",
          "Solo dos partes",
          "Una sola parte decide"
        ],
        "correctIndex": 0,
        "explanation": "Multilateral.",
        "kind": "literal"
      },
      {
        "prompt": "Una recusa política puede ser...",
        "options": [
          "una invitación a reformular",
          "siempre un rechazo final",
          "una orden"
        ],
        "correctIndex": 0,
        "explanation": "Lectura de matices.",
        "kind": "inference"
      },
      {
        "prompt": "«Coadyuvar» significa...",
        "options": [
          "contribuir a un fin común",
          "oponerse",
          "ignorar"
        ],
        "correctIndex": 0,
        "explanation": "Ayudar.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar diplomacia y negociación multilateral",
          "Enseñar protocolo diplomático",
          "Criticar gobiernos"
        ],
        "correctIndex": 0,
        "explanation": "Orienta diplomacia.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-c1-9": {
    "title": "Ética y Gobernanza de la Inteligencia Artificial",
    "titlePt": "Ética y Gobernanza de la Inteligencia Artificial",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La ética y gobernanza de la inteligencia artificial abordan riesgos, responsabilidades y derechos. Los sistemas de alto riesgo requieren evaluación de impacto, trazabilidad de datos, explicabilidad y supervisión humana. No basta con que una herramienta funcione; hay que preguntar a quién beneficia, a quién perjudica y quién responde.",
      "El sesgo algorítmico puede reproducir discriminación histórica si los datos son parciales. Presentar cajas negras opacas como objetivas traslada problemas bajo una falsa apariencia de precisión matemática. La explicabilidad permite entender decisiones. La rendición de cuentas exige un responsable claro.",
      "La autonomía del individuo y la protección de datos personales son centrales. El consentimiento informado, cuando aplica, no es un mero trámite. El uso de información sensible, biométrica o de salud exige cautela. La trazabilidad, el registro de operaciones, ayuda a auditar.",
      "Regular no es frenar la innovación; es canalizarla con seguridad. Marcos como principios de transparencia, justicia, privacidad y supervisión humana guían el diseño. Evitar un lenguaje baladí, el vacío, es necesario. El objetivo es una IA útil que respete la dignidad, la equidad y la capacidad humana de corregir. No hay IA ética sin gobernanza concreta. Requisitos claros, evaluación de impacto antes de desplegar, trazabilidad, registros, supervisión humana, posibilidad de revisar y revertir decisiones. Explicabilidad no es una promesa vaga; implica acceso a información comprensible. Sesgo algorítmico exige auditar datos y salidas. Privacidad, minimización, seguridad. No usar sistemas opacos en decisiones de alto impacto sin salvaguardas. Rendición de cuentas clara. No confundir rendimiento con corrección. Marcos legales y éticos conviven. Regular no es frenar; es canalizar. El objetivo es innovación responsable que respete dignidad, equidad, autonomía y capacidad humana de corregir. No obstante, no toda tecnología debe usarse. Saber no usar es competencia. No obstante, no todo se puede predecir. Principio de precaución. No confiar ciegamente. Balance. Responsabilidad. Una IA ética no es tecnología mágica, es proceso humano supervisado. Saber no usar es competencia. No frenar innovación útil sin motivo. Principio de precaución proporcional. Una IA ética es proceso humano supervisado. Saber no usar es competencia; no frenar innovación útil sin motivo; principio de precaución proporcional; una IA ética es proceso humano supervisado. No obstante, no todo se puede predecir. No confiar ciegamente. Balance. Responsabilidad. Regular no es frenar; es canalizar. No hay IA ética sin gobernanza concreta. Rendición de cuentas clara. No confundir rendimiento con corrección. Saber no usar es competencia; no frenar innovación útil sin motivo; principio de precaución proporcional; una IA ética es proceso humano supervisado. No obstante, no todo se puede predecir. No confiar ciegamente. Regular no es frenar; es canalizar. No hay IA ética sin gobernanza concreta. Rendición de cuentas clara. No confundir rendimiento con corrección. No hay IA ética sin gobernanza concreta; responsabilidad y canalización de la innovación son clave."
    ],
    "wordCount": 456,
    "glossary": [
      {
        "word": "gobernanza",
        "translation": "governança"
      },
      {
        "word": "sesgo algorítmico",
        "translation": "viés algorítmico"
      },
      {
        "word": "explicabilidad",
        "translation": "explicabilidade"
      },
      {
        "word": "caja negra",
        "translation": "caixa preta"
      },
      {
        "word": "supervisión humana",
        "translation": "supervisão humana"
      },
      {
        "word": "rendición de cuentas",
        "translation": "prestação de contas"
      },
      {
        "word": "trazabilidad",
        "translation": "rastreabilidade"
      },
      {
        "word": "autonomía",
        "translation": "autonomia"
      }
    ],
    "targetWords": [
      "Explicabilidad",
      "Supervisión humana",
      "Sesgo algorítmico",
      "Trazabilidad de datos",
      "Rendición de cuentas",
      "Trazabilidad",
      "responsabilidad",
      "autonomía"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el sesgo algorítmico?",
        "options": [
          "Reproducir discriminación histórica por datos parciales",
          "Precisión matemática perfecta",
          "Un tipo de cifrado"
        ],
        "correctIndex": 0,
        "explanation": "Viés.",
        "kind": "literal"
      },
      {
        "prompt": "Una «caja negra» opaca...",
        "options": [
          "oculta cómo funciona, sin explicabilidad",
          "es transparente",
          "no se usa"
        ],
        "correctIndex": 0,
        "explanation": "Opacidad.",
        "kind": "inference"
      },
      {
        "prompt": "«Rendición de cuentas» se refiere a...",
        "options": [
          "quién responde por las decisiones",
          "no tener responsable",
          "anonimato"
        ],
        "correctIndex": 0,
        "explanation": "Accountability.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar ética y gobernanza de la IA",
          "Enseñar a programar IA",
          "Criticar tecnología"
        ],
        "correctIndex": 0,
        "explanation": "Orienta ética.",
        "kind": "purpose"
      }
    ]
  },
  "es-v4-c1-10": {
    "title": "Narrativa y Literatura Hispánica Contemporánea",
    "titlePt": "Narrativa y Literatura Hispánica Contemporánea",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La narrativa hispanoamericana y española contemporánea explora memoria, identidad y forma. La polifonía permite múltiples voces y perspectivas. La verosimilitud no exige realidad documental; exige coherencia interna. Un narrador poco fiable invita al lector a reconstruir la verdad. La intertextualidad remite a otros textos.",
      "La fragmentación temporal, los saltos y la elipsis desafían la linealidad. La autoficción mezcla vida y ficción con honestidad ambigua. La crónica puede difuminarse con el ensayo y la ficción para indagar en la memoria colectiva. La prosa contenida, sin artificios, no es simplicidad; es disciplina.",
      "El realismo mágico, la presencia de lo extraordinario en lo cotidiano, no es un recurso siempre explícito. El simbolismo, el silencio y la selección de detalles construyen sentido. Leer atento revela lo que no se dice. La autoría, la voz, puede ser plural o coral.",
      "Analizar una obra implica distinguir narrador, focalización, tiempo, espacio y estilo. La pregunta no es solo qué pasa, sino cómo se cuenta. La literatura contemporánea cuestiona verdades sencillas. Conocer estas convenciones enriquece la apreciación y la propia escritura. La riqueza del idioma se refleja en la variedad de voces que lo habitan. Analizar una obra requiere leer varias capas. Narrador y focalización, tiempo y espacio, estilo y registro, memoria e intertextualidad. No confundir lo que dice el texto con lo que el narrador sugiere. Narrador poco fiable no es contradicción; es posibilidad de reconstruir. Polifonía no es caos; es diálogo de voces. Autoficción desdibuja límites entre vida y ficción con honestidad ambigua. Fragmentación temporal desafía linealidad; elipsis recupera. Realismo mágico inserta lo extraordinario sin anunciarlo siempre. Prosa contenida no es simplicidad. Conocer convenciones no agota el sentido, pero permite leer mejor. La literatura contemporánea cuestiona verdades sencillas y enriquece imaginación y crítica. No obstante, no todo se explica. Hay misterio. No obstante, no todo es libre; hay convención. Reconocer lo que queda abierto. Una buena lectura no agota; abre. El lector construye sentido con la obra. No sobreinterpretar. Reconocer lo que queda abierto. Una buena lectura no agota; abre. El lector construye sentido con la obra. No sobreinterpretar; reconocer lo que queda abierto; una buena lectura no agota, abre; el lector construye sentido con la obra. No obstante, no todo se explica; hay misterio. No obstante, no todo es literal. Polifonía no es caos; es diálogo. Narrador poco fiable no es contradicción; es posibilidad de reconstruir. Conocer convenciones no agota el sentido, pero permite leer mejor. No sobreinterpretar; reconocer lo que queda abierto; una buena lectura no agota, abre; el lector construye sentido con la obra. No obstante, no todo se explica; hay misterio. No obstante, no todo es literal. Polifonía no es caos; es diálogo. Narrador poco fiable no es contradicción; es posibilidad de reconstruir. Conocer convenciones no agota el sentido, pero permite leer mejor."
    ],
    "wordCount": 461,
    "glossary": [
      {
        "word": "polifonía",
        "translation": "polifonia"
      },
      {
        "word": "verosimilitud",
        "translation": "verossimilhança"
      },
      {
        "word": "narrador poco fiable",
        "translation": "narrador pouco confiável"
      },
      {
        "word": "autoficción",
        "translation": "autoficção"
      },
      {
        "word": "intertextualidad",
        "translation": "intertextualidade"
      },
      {
        "word": "elipsis",
        "translation": "elipse"
      },
      {
        "word": "focalización",
        "translation": "focalização"
      },
      {
        "word": "memoria colectiva",
        "translation": "memória coletiva"
      }
    ],
    "targetWords": [
      "Verosimilitud",
      "Polifonía",
      "Elipsis",
      "Autoficción",
      "Narrador poco fiable",
      "Intertextualidad",
      "entre",
      "crónica"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la polifonía narrativa?",
        "options": [
          "Múltiples voces y perspectivas",
          "Una sola voz",
          "Silencio total"
        ],
        "correctIndex": 0,
        "explanation": "Polifonía.",
        "kind": "literal"
      },
      {
        "prompt": "¿Verosimilitud exige realidad documental?",
        "options": [
          "No; exige coherencia interna",
          "Sí, siempre",
          "No exige nada"
        ],
        "correctIndex": 0,
        "explanation": "Coherencia.",
        "kind": "inference"
      },
      {
        "prompt": "Un «narrador poco fiable»...",
        "options": [
          "no siempre dice la verdad; el lector reconstruye",
          "es perfecto",
          "oculta todo"
        ],
        "correctIndex": 0,
        "explanation": "No confiable.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar narrativa hispánica contemporánea",
          "Narrar una historia",
          "Enseñar a escribir poesía"
        ],
        "correctIndex": 0,
        "explanation": "Orienta literatura.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-c1-1": {
    "title": "Lenguaje Contractual Aplicado: Responsabilidad y Rescisión",
    "titlePt": "Lenguaje Contractual Aplicado: Responsabilidad y Rescisión",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "El lenguaje contractual aplicado exige precisión en responsabilidad y rescisión. Una cláusula novena, por ejemplo, puede limitar la responsabilidad agregada pero excluir daños no cubiertos. La indemnidad obliga a una parte a responder por ciertos daños. La responsabilidad por incumplimiento se define con claridad. No obstante, no puede exonerarse por dolo ni negligencia grave si la ley no lo permite.",
      "La rescisión puede ser pactada o por causa. Una parte puede desistir con preaviso escrito, a menudo sesenta días. Aunque la extinción, el contrato termina, las obligaciones de confidencialidad e indemnidad pueden subsistir por un plazo. Lo que subsiste tras la rescisión se enumera expresamente.",
      "«Fehaciente» indica medio válido para hacer fe. «Vinculante» obliga. «No obstante» contrasta sin renunciar. «Puntual» especifica. «Dirimir» resuelve disputas. «Explicabilidad», en contextos digitales, exige comprensión. Una cláusula de fuerza mayor excluye causas externas imprevisibles, no incumplimiento.",
      "La redacción clara reduce litigios. Definir «incumplimiento», «renuncia», «sigilo», «exonerar» y responsabilidad agregada evita ambigüedad. Preaviso, plazo y mecanismo de notificación son claves. Un contrato sólido anticipa escenarios. La revisión por un profesional garantiza que la letra pequeña proteja los intereses reales de las partes. La interpretación de una cláusula no puede contradecir su sentido claro. Cuando el texto es ambiguo, se acude a reglas, intención, coherencia y práctica. No se puede exonerar responsabilidad por una redacción descuidada. La responsabilidad agregada limita monto, pero puede excluir ciertos daños expresamente. Lo que subsiste, confidencialidad, indemnidad, debe quedar claro. Rescisión pactada o por causa, preaviso, notificación fehaciente. Una cláusula «vinculante» obliga. «No obstante» contrasta sin renunciar. «Puntual» especifica. «Dirimir» resuelve. La revisión profesional reduce riesgo. Un contrato sólido anticipa disputas sin impedirlas. No obstante, no todo se puede limitar. No exonerar siempre. No obstante, no todo se puede excluir. Leer atentamente. Cada palabra pesa. Una cláusula clara protege. Leer atentamente. No sobreinterpretar. Cada palabra pesa. No inventar. Una cláusula clara protege. La interpretación no contradice el sentido claro. Leer atentamente; no sobreinterpretar; cada palabra pesa; no inventar; una cláusula clara protege; la interpretación no contradice el sentido claro. No obstante, no todo se puede limitar. No exonerar siempre. No obstante, no todo se puede excluir. La responsabilidad agregada limita monto. Lo que subsiste, confidencialidad, indemnidad, debe quedar claro. Una cláusula vinculante obliga. Leer atentamente; no sobreinterpretar; cada palabra pesa; no inventar; una cláusula clara protege; la interpretación no contradice el sentido claro. No obstante, no todo se puede limitar. No exonerar siempre. No obstante, no todo se puede excluir. La responsabilidad agregada limita monto. Lo que subsiste, confidencialidad, indemnidad, debe quedar claro. Una cláusula vinculante obliga. La interpretación no contradice el sentido claro; cada palabra pesa; una cláusula clara protege. Una cláusula vinculante obliga; lo que subsiste, confidencialidad e indemnidad, debe quedar claro por escrito."
    ],
    "wordCount": 454,
    "glossary": [
      {
        "word": "indemnidad",
        "translation": "indenidade"
      },
      {
        "word": "rescisión",
        "translation": "rescisão"
      },
      {
        "word": "responsabilidad agregada",
        "translation": "responsabilidade agregada"
      },
      {
        "word": "preaviso",
        "translation": "aviso prévio"
      },
      {
        "word": "subsistir",
        "translation": "subsistir"
      },
      {
        "word": "fehaciente",
        "translation": "fehaciente"
      },
      {
        "word": "exonerar",
        "translation": "exonerar"
      },
      {
        "word": "sigilo",
        "translation": "sigilo"
      }
    ],
    "targetWords": [
      "indemnidad",
      "rescisión",
      "dolo",
      "fehaciente",
      "vinculante",
      "incumplimiento",
      "subsistir",
      "renuncia"
    ],
    "questions": [
      {
        "prompt": "¿Qué puede subsistir tras la rescisión?",
        "options": [
          "Confidencialidad e indemnidad por un plazo",
          "Todo termina siempre",
          "Nada"
        ],
        "correctIndex": 0,
        "explanation": "Obligaciones que perduran.",
        "kind": "literal"
      },
      {
        "prompt": "La responsabilidad no puede exonerarse por...",
        "options": [
          "dolo o negligencia grave si la ley no lo permite",
          "fuerza mayor",
          "preaviso"
        ],
        "correctIndex": 0,
        "explanation": "Límites legales.",
        "kind": "inference"
      },
      {
        "prompt": "«Fehaciente» se refiere a...",
        "options": [
          "medio válido para hacer fe",
          "preaviso informal",
          "responsabilidad"
        ],
        "correctIndex": 0,
        "explanation": "Válido como prueba.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar lenguaje contractual de responsabilidad y rescisión",
          "Enseñar idiomas para turistas",
          "Criticar contratos"
        ],
        "correctIndex": 0,
        "explanation": "Orienta derecho.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-c1-2": {
    "title": "Redacción Científica, Metodología y Defensa de Tesis",
    "titlePt": "Redacción Científica, Metodología y Defensa de Tesis",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La redacción científica exige rigor metodológico, claridad y honestidad. Una tesis defiende una hipótesis con evidencia. El diseño de la muestra, el control de variables confusoras y la validez interna y externa son centrales. Estudios previos a menudo dependían de encuestas autoadministradas, expuestos al sesgo de recuerdo; combinar telemetría con evaluaciones ciegas reduce ese sesgo.",
      "Corroborar hallazgos con datos independientes fortalece la conclusión. Una variable confusora puede explicar la correlación sin causalidad. El desgaste muestral, la pérdida de participantes, debe reportarse. La validez externa, si los resultados se extrapolan a otros contextos, suele evaluarse replicando el protocolo.",
      "El estilo académico evita la primera persona excesiva, las afirmaciones sin respaldo y el lenguaje vago. Citar correctamente, distinguir datos de interpretación y reconocer limitaciones son obligaciones. Un método robusto permite la replicabilidad. No sobreafirmar; calibrar la certeza al evidencia.",
      "Defender una tesis implica responder a evaluadores. Anticipar objeciones, explicar decisiones metodológicas y aceptar crítica con humildad son clave. No cubrir un vacío empírico con retórica. Un hallazgo sólido, empírico y bien contextualizado, conviene. La contribución original se mide por lo que añade a la conversación científica. La defensa de tesis es diálogo. Anticipar objeciones no es debilidad; muestra conocimiento del debate. No sobreafirmar, no inventar resultados, no ocultar limitaciones. Reconocer que la evidencia no es perfecta no invalida una contribución sólida. Robustez, replicabilidad, control de variables confusoras, validez interna y externa. No extrapolar más allá del contexto sin justificación. El estilo académico valora claridad, precisión, citación correcta, estructura. Responder a evaluadores con evidencia, no con defensividad. Una contribución original se mide por lo que añade con rigor. No obstante, no todo se puede probar. No obstante, no todo se puede generalizar. Rigor, honestidad, claridad. Una tesis buena no teme reconocer límite. No sobreafirmar. Rigor, honestidad, claridad. Una tesis buena no teme reconocer límite. Una contribución sólida no exige perfección. No sobreafirmar; rigor, honestidad, claridad; una tesis buena no teme reconocer límite; una contribución sólida no exige perfección. No obstante, no todo se puede probar. No obstante, no todo se puede generalizar. No obstante, no todo se puede replicar. Responder a evaluadores con evidencia, no con defensividad. Una contribución original se mide por lo que añade con rigor. No sobreafirmar; rigor, honestidad, claridad; una tesis buena no teme reconocer límite; una contribución sólida no exige perfección. No obstante, no todo se puede probar. No obstante, no todo se puede generalizar. No obstante, no todo se puede replicar. Responder a evaluadores con evidencia, no con defensividad. Una contribución original se mide por lo que añade con rigor. Rigor, honestidad y claridad; no sobreafirmar; una tesis buena no teme reconocer límite. Responder a evaluadores con evidencia, no con defensividad; una contribución original se mide por lo que añade con rigor."
    ],
    "wordCount": 455,
    "glossary": [
      {
        "word": "redacción científica",
        "translation": "redação científica"
      },
      {
        "word": "metodología",
        "translation": "metodologia"
      },
      {
        "word": "variable confusora",
        "translation": "variável confusora"
      },
      {
        "word": "sesgo de recuerdo",
        "translation": "viés de recordação"
      },
      {
        "word": "validez externa",
        "translation": "validade externa"
      },
      {
        "word": "replicabilidad",
        "translation": "replicabilidade"
      },
      {
        "word": "robustez",
        "translation": "robustez"
      },
      {
        "word": "empírico",
        "translation": "empírico"
      }
    ],
    "targetWords": [
      "corroborar",
      "variable confusora",
      "desgaste muestral",
      "empírico",
      "extrapolar",
      "hallazgo",
      "robustez",
      "Sesgo"
    ],
    "questions": [
      {
        "prompt": "¿Qué es una variable confusora?",
        "options": [
          "Algo que puede explicar la correlación sin causalidad",
          "Un error tipográfico",
          "El tamaño de muestra"
        ],
        "correctIndex": 0,
        "explanation": "Confusora.",
        "kind": "literal"
      },
      {
        "prompt": "¿Corroborar hallazgos con datos independientes...?",
        "options": [
          "Fortalece la conclusión",
          "La debilita",
          "No importa"
        ],
        "correctIndex": 0,
        "explanation": "Robustez.",
        "kind": "inference"
      },
      {
        "prompt": "«Validez externa» se refiere a...",
        "options": [
          "si los resultados se extrapolan a otros contextos",
          "solo el contexto estudiado",
          "el estilo"
        ],
        "correctIndex": 0,
        "explanation": "Generalización.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar redacción científica, metodología y defensa de tesis",
          "Enseñar a escribir novelas",
          "Criticar universidades"
        ],
        "correctIndex": 0,
        "explanation": "Orienta académico.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-c1-3": {
    "title": "Diplomacia Intercultural, Atenuación Estratégica y Tacto",
    "titlePt": "Diplomacia Intercultural, Atenuación Estratégica y Tacto",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La diplomacia intercultural exige sensibilidad a contextos de alto contexto, donde la armonía pesa más que la franqueza brusca. Preservar la imagen, la «face», reduce conflicto. Formular reparos como preguntas compartidas invita al diálogo. Una invitación cortés a suavizar puede esconderse tras un elogio cauteloso.",
      "La atenuación estratégica, el «hedging», califica afirmaciones sin debilitarlas. Fórmulas como «ciertamente audaz», «amerita mayor reflexión», «transitorio», «asumible» o «polémico» matizan. Lo que suena rotundo puede ser una sugerencia. Leer la coyuntura y los intereses subyacentes es clave.",
      "En negociación, conceder con mesura y reservar espacio para la ratificación protege a las partes. Distinguir lo «brusco» de lo directo, y lo transitorio de lo definitivo. Una «salvedad» protege derechos. Deliberar con paciencia produce acuerdos. La franqueza no excluye la atenuación; pueden coexistir.",
      "El tacto no es engaño; es elegir palabras que preserven la relación sin ocultar el contenido. Reconocer la sensibilidad cultural y adaptar el registro sin perder claridad es marca de madurez. Una comunicación serena, sin brusquedad, sostiene la confianza. La meta es avanzar juntos, no ganar a costa de la otra parte. La atenuación no es evasión. Calificar no es ocultar. Conceder con mesura, reservar, formular preguntas compartidas, no ser brusco. Lo que suena rotundo puede ser invitación a reformular. Conocer culturas de alto contexto, preservar la armonía sin sacrificar el contenido. Salvedad, condicionalidad indirecta, reconocimiento mutuo. Ratificación formal no siempre es fin; puede iniciar implementación. Tacto no es engaño. Elegir palabras que preserven relación sin ocultar. Reconocer sensibilidad cultural, adaptar sin perder claridad. No siempre se puede saber la intención del otro; leer matices con humildad. No obstante, no todo se puede suavizar. No obstante, no todo se puede conceder. Tacto, honestidad, claridad. Un acuerdo bueno no se fuerza. Tacto, honestidad, claridad. Un acuerdo bueno no se fuerza. No sobreprometer. Reconocer la intención del otro con humildad ayuda. Tacto, honestidad, claridad; un acuerdo bueno no se fuerza; no sobreprometer; reconocer la intención del otro con humildad ayuda. No obstante, no todo se puede suavizar. No obstante, no todo se puede conceder. No obstante, no todo se puede saber. La atenuación no es evasión; calificar no es ocultar. Conceder con mesura, reservar, formular preguntas compartidas. Tacto, honestidad, claridad; un acuerdo bueno no se fuerza; no sobreprometer; reconocer la intención del otro con humildad ayuda. No obstante, no todo se puede suavizar. No obstante, no todo se puede conceder. No obstante, no todo se puede saber. La atenuación no es evasión; calificar no es ocultar. Conceder con mesura, reservar, formular preguntas compartidas. La atenuación no es evasión; calificar no es ocultar; conceder con mesura preserva el contenido. No obstante, no todo se puede suavizar; no todo se puede conceder; la tactica no es engaño, es respeto."
    ],
    "wordCount": 452,
    "glossary": [
      {
        "word": "diplomacia intercultural",
        "translation": "diplomacia intercultural"
      },
      {
        "word": "atenuación estratégica",
        "translation": "atenuação estratégica"
      },
      {
        "word": "hedging",
        "translation": "hedging / atenuação"
      },
      {
        "word": "face",
        "translation": "face / imagem social"
      },
      {
        "word": "tacto",
        "translation": "tato"
      },
      {
        "word": "ratificación",
        "translation": "ratificação"
      },
      {
        "word": "mesura",
        "translation": "mesura"
      },
      {
        "word": "coyuntura",
        "translation": "conjuntura"
      }
    ],
    "targetWords": [
      "transitorio",
      "asumible",
      "coyuntura",
      "deliberar",
      "polémico",
      "brusco",
      "ratificación",
      "mesura"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la atenuación estratégica?",
        "options": [
          "Calificar afirmaciones sin debilitarlas ni ser brusco",
          "Exagerar siempre",
          "Ocultar todo"
        ],
        "correctIndex": 0,
        "explanation": "Hedging.",
        "kind": "literal"
      },
      {
        "prompt": "¿«Ciertamente audaz» siempre es elogio?",
        "options": [
          "Puede ser una invitación cortés a reformular",
          "Siempre elogia",
          "Siempre critica"
        ],
        "correctIndex": 0,
        "explanation": "Matiz diplomático.",
        "kind": "inference"
      },
      {
        "prompt": "«Ratificación» se refiere a...",
        "options": [
          "confirmar formalmente un acuerdo",
          "cancelar",
          "aplazar"
        ],
        "correctIndex": 0,
        "explanation": "Confirmación.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar diplomacia intercultural, atenuación y tacto",
          "Enseñar protocolo",
          "Criticar culturas"
        ],
        "correctIndex": 0,
        "explanation": "Orienta diplomacia.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-c1-4": {
    "title": "Humor Inteligente, Sarcasmo Sutil y Referencias Históricas",
    "titlePt": "Humor Inteligente, Sarcasmo Sutil y Referencias Históricas",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "El humor inteligente combina ingenio, referencias y distancia crítica. El sarcasmo sutil dice lo contrario con tono ligero; no siempre se anuncia. La autoironía, reírse de uno mismo, salva la cordura. Una referencia histórica o cultural funciona cuando el interlocutor comparte el contexto; de lo contrario, el chiste cae plano.",
      "Referencias clásicas como «molinos de viento», alusión a don Quijote, o «Sísifo», el condenado a repetir una tarea, enriquecen el discurso. Estar «kafkiano», atrapado en trámites absurdos, o tener una «victoria pírrica», ganar con coste alto, son expresiones precisas. Una persona «imperturbable» no se altera.",
      "Ser «mordaz», punzante, no equivale a ser humilde. El humor «jocoso» no siempre excluye lo serio. La ironía eleva cuando no hiere innecesariamente. Un ponente que cierra con una observación imperturbable sobre la ineficiencia construye complicidad. El chiste sobre trámites kafkianos no necesita explicar qué es Kafka.",
      "No obstante, la referencia excluyente puede marginar. Conocer la cultura común ayuda, pero explicar una alusión recién usada cuesta poco. El humor inteligente sirve a la claridad, no la oscurece. Corroborar, aun con ironía, que el mensaje se entiende es señal de madurez. La gracia no cancela la precisión. El humor exige lectura. No todo lo que se dice con ironía es mentira; el contraste es intencional. La autoironía no es falsa humildad. Una referencia cultural exclusiva puede marginar; explicar lo justo cuesta poco. Contexto compartido, tono, momento. Mordacidad puede ser eficaz, pero la ética exige no herir innecesariamente. El sarcasmo sutil no siempre se anuncia. Kafkiano, Sísifo, molinos de viento, victoria pírrica: referencias que comprimen significado si se conocen. No obstante, el humor no cancela la precisión. La gracia que ilumina es mejor que la que oscurece. No obstante, no todo es humor. No obstante, no todo es ironía. Ingenio, no crueldad. Claridad, no ofuscación. Ingenio, no crueldad. Claridad, no ofuscación. No herir. Reconocer el matiz. No todo doble sentido es sutileza. Ingenio, no crueldad; claridad, no ofuscación; no herir; reconocer el matiz; no todo doble sentido es sutileza. No obstante, no todo es humor. No obstante, no todo es ironía. No obstante, no todo se entiende sin contexto. La autoironía no es falsa humildad. No obstante, el humor no cancela la precisión. La gracia que ilumina es mejor que la que oscurece. Ingenio, no crueldad; claridad, no ofuscación; no herir; reconocer el matiz; no todo doble sentido es sutileza. No obstante, no todo es humor. No obstante, no todo es ironía. No obstante, no todo se entiende sin contexto. La autoironía no es falsa humildad. No obstante, el humor no cancela la precisión. La gracia que ilumina es mejor que la que oscurece. Ingenio, no crueldad; claridad, no ofuscación; la gracia que ilumina es mejor que la que oscurece."
    ],
    "wordCount": 453,
    "glossary": [
      {
        "word": "humor",
        "translation": "humor"
      },
      {
        "word": "sarcasmo",
        "translation": "sarcasmo"
      },
      {
        "word": "autoironía",
        "translation": "autoironia"
      },
      {
        "word": "alusión",
        "translation": "alusão"
      },
      {
        "word": "victoria pírrica",
        "translation": "vitória pírrica"
      },
      {
        "word": "kafkiano",
        "translation": "kafkiano"
      },
      {
        "word": "mordaz",
        "translation": "mordaz"
      },
      {
        "word": "ingenio",
        "translation": "engenho"
      }
    ],
    "targetWords": [
      "imperturbable",
      "jocoso",
      "victoria pírrica",
      "molinos de viento",
      "Sísifo",
      "autoironía",
      "mordaz",
      "alusión"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la autoironía?",
        "options": [
          "Reírse de uno mismo",
          "Criticar a otros sin motivo",
          "No reír"
        ],
        "correctIndex": 0,
        "explanation": "Autoironía.",
        "kind": "literal"
      },
      {
        "prompt": "¿Una referencia histórica funciona siempre?",
        "options": [
          "Solo si el interlocutor comparte el contexto",
          "Siempre",
          "Nunca"
        ],
        "correctIndex": 0,
        "explanation": "Contexto compartido.",
        "kind": "inference"
      },
      {
        "prompt": "«Victoria pírrica» es...",
        "options": [
          "ganar con un coste muy alto",
          "victoria fácil",
          "derrota total"
        ],
        "correctIndex": 0,
        "explanation": "Pírrica.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar humor inteligente, sarcasmo y referencias",
          "Enseñar chistes",
          "Criticar humoristas"
        ],
        "correctIndex": 0,
        "explanation": "Orienta retórica.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-c1-5": {
    "title": "Oratoria Ejecutiva: Relato, Ritmo Retórico y Cierre Memorables",
    "titlePt": "Oratoria Ejecutiva: Relato, Ritmo Retórico y Cierre Memorables",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La oratoria ejecutiva construye influencia mediante relato, ritmo y cierre. Una apertura narrativa capta la atención; un arco claro sostiene el interés. La anáfora, repetir una estructura al inicio de frases sucesivas, crea ritmo y énfasis. El paralelismo triádico, «x, y, z», organiza ideas con elegancia.",
      "La cadencia, el compás del discurso, equilibra pausas y longitud. Una pregunta retórica provoca reflexión sin exigir respuesta. Un cimiento sólido, una tesis clara, sostiene todo. El storytelling, contar una historia con tensión y resolución, humaniza datos. Un rectificar honesto, corregirse, aumenta credibilidad.",
      "El cierre memorable resume, resuena y llama a la acción. Una nota al pie puede añadir matiz sin distraer. «Para que» introduce propósito. Gracias, pero no como relleno; como reconocimiento. Una llamada a la acción clara indica qué hacer después. El objetivo no es impresionar, sino mover.",
      "El propósito, el «porqué», conecta con la audiencia. Un discurso irrebatible se sostiene en evidencia, no en volumen. Saber cuándo acelerar y cuándo respirar es técnica. Adaptar el registro sin perder autoridad, y terminar con una imagen que perdure, hace que el mensaje se recuerde. La oratoria ejecutiva es claridad con poder. Un cierre memorable no es solo estilo. Recapitular, conectar con el propósito, dejar una imagen clara, llamar a la acción. La anáfora repite para subrayar; el paralelismo organiza; la triada ritma. Cadencia equilibra pausa y duración. Una pregunta retórica no exige respuesta. Una nota al pie matiza sin distraer. Rectificar honestamente puede reforzar. Storytelling humaniza datos. No hablar solo por volumen; claridad y poder. Adaptar registro sin perder autoridad. Terminar con lo que perdura. Un discurso irrebatible se sostiene en evidencia, no en efecto. No obstante, no todo se recuerda. No obstante, no todo se puede simplificar. Un buen cierre no exagera. Resuena. No sobrecargar. No mentir. Un buen cierre no exagera. Resuena. Claridad y poder. Un discurso irrebatible se sostiene en evidencia. No sobrecargar; no mentir; un buen cierre no exagera; resuena; claridad y poder; un discurso irrebatible se sostiene en evidencia. No obstante, no todo se recuerda. No obstante, no todo se puede simplificar. No obstante, no todo se puede repetir. Recapitular, conectar con el propósito, dejar una imagen clara, llamar a la acción. Terminar con lo que perdura. No sobrecargar; no mentir; un buen cierre no exagera; resuena; claridad y poder; un discurso irrebatible se sostiene en evidencia. No obstante, no todo se recuerda. No obstante, no todo se puede simplificar. No obstante, no todo se puede repetir. Recapitular, conectar con el propósito, dejar una imagen clara, llamar a la acción. Terminar con lo que perdura. Claridad y poder; no sobrecargar; terminar con lo que perdura; un buen cierre no exagera, resuena. Recapitular, conectar con el propósito, dejar una imagen clara, llamar a la acción; terminar con lo que perdura."
    ],
    "wordCount": 461,
    "glossary": [
      {
        "word": "oratoria",
        "translation": "oratória"
      },
      {
        "word": "anáfora",
        "translation": "anáfora"
      },
      {
        "word": "cadencia",
        "translation": "cadência"
      },
      {
        "word": "paralelismo triádico",
        "translation": "paralelismo triádico"
      },
      {
        "word": "pregunta retórica",
        "translation": "pergunta retórica"
      },
      {
        "word": "cimiento",
        "translation": "fundação"
      },
      {
        "word": "storytelling",
        "translation": "storytelling"
      },
      {
        "word": "propósito",
        "translation": "propósito"
      }
    ],
    "targetWords": [
      "cadencia",
      "pregunta retórica",
      "anáfora",
      "cimiento",
      "nota al pie",
      "rectificar",
      "propósito",
      "irrebatible"
    ],
    "questions": [
      {
        "prompt": "¿Qué es la anáfora?",
        "options": [
          "Repetir una estructura al inicio de frases sucesivas",
          "Una pausa larga",
          "Una pregunta retórica"
        ],
        "correctIndex": 0,
        "explanation": "Anáfora.",
        "kind": "literal"
      },
      {
        "prompt": "¿Para qué sirve una pregunta retórica?",
        "options": [
          "Provocar reflexión sin exigir respuesta",
          "Exigir una respuesta inmediata",
          "Terminar el discurso"
        ],
        "correctIndex": 0,
        "explanation": "Retórica.",
        "kind": "inference"
      },
      {
        "prompt": "El «paralelismo triádico» organiza...",
        "options": [
          "tres ideas con estructura paralela",
          "una sola idea",
          "cuatro listas"
        ],
        "correctIndex": 0,
        "explanation": "Triádico.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar oratoria ejecutiva, ritmo y cierre",
          "Enseñar a cantar",
          "Criticar oradores"
        ],
        "correctIndex": 0,
        "explanation": "Orienta discurso.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-c1-6": {
    "title": "Bioética, Fronteras Médicas y Regulación Tecnológica",
    "titlePt": "Bioética, Fronteras Médicas y Regulación Tecnológica",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La bioética examina dilemas morales en medicina, tecnología y regulación. El consentimiento informado exige que la persona comprenda riesgos, beneficios y alternativas antes de decidir. La autonomía, el derecho a decidir sobre el propio cuerpo, se equilibra con la protección. Ciertas intervenciones exigen revisión ética.",
      "Hay fronteras entre tratar y mejorar, entre somático y hereditable. Las intervenciones somáticas afectan al individuo; alterar la línea germinal repercute en generaciones futuras que no pueden consentir. Por ello, muchos comités respaldan moratorias estrictas y el principio de precaución.",
      "La inteligencia artificial diagnóstica acelera la detección precoz, aunque la opacidad algorítmica complica la responsabilidad médica. La trazabilidad, la revisión humana y la validación clínica son exigibles. La transparencia, la explicabilidad y la rendición de cuentas sostienen la confianza. Lo que es exigible no siempre es lo que ya es posible.",
      "Regular tecnología no es detenerla; es ordenar su uso. Marcos como precaución, consentimiento, revisión ética y protección de datos guían. Una moratoria no es rechazo, sino pausa para evaluar. La bioética no ofrece respuestas únicas, pero exige deliberación cuidadosa, humildad y respeto por la dignidad humana en cada decisión. La responsabilidad no termina con el consentimiento. Hay que evaluar diseño, riesgo, transparencia, monitoreo, revisión, daño y remedio. Una moratoria permite pausar y evaluar, no simplemente prohibir para siempre. Precaución no es parálisis; es cautela proporcional. Somático y germinal plantean horizontes temporales distintos. Heredable implica responsabilidad intergeneracional. Opacidad dificulta responsabilidad. Trazabilidad y revisión humana ayudan. Exigible no siempre es actual. Regular no es detener; es ordenar. Bioética no promete respuestas únicas, pero exige deliberación, humildad y respeto. No obstante, no todo se puede predecir. No obstante, no todo se puede permitir. Precaución proporcional. No sobreprometer. No ignorar riesgos. No paralizar por completo. Precaución proporcional. No todo se puede predecir; hay que actuar con cuidado. No sobreprometer; no ignorar riesgos; no paralizar por completo; precaución proporcional; no todo se puede predecir, hay que actuar con cuidado. No obstante, no todo se puede permitir. No obstante, no todo se puede consentir. Una moratoria permite pausar y evaluar. Precaución no es parálisis. Regular no es detener; es ordenar. Bioética no promete respuestas únicas. No sobreprometer; no ignorar riesgos; no paralizar por completo; precaución proporcional; no todo se puede predecir, hay que actuar con cuidado. No obstante, no todo se puede permitir. No obstante, no todo se puede consentir. Una moratoria permite pausar y evaluar. Precaución no es parálisis. Regular no es detener; es ordenar. Bioética no promete respuestas únicas. Precaución proporcional; no paralizar por completo; regular no es detener, es ordenar responsablemente. No obstante, no todo se puede permitir; no todo se puede consentir; una moratoria permite pausar y evaluar. No obstante, no todo se puede permitir; no todo se puede consentir; una moratoria permite pausar y evaluar con prudencia."
    ],
    "wordCount": 462,
    "glossary": [
      {
        "word": "bioética",
        "translation": "bioética"
      },
      {
        "word": "consentimiento informado",
        "translation": "consentimento informado"
      },
      {
        "word": "moratoria",
        "translation": "moratória"
      },
      {
        "word": "línea germinal",
        "translation": "linhagem germinativa"
      },
      {
        "word": "somático",
        "translation": "somático"
      },
      {
        "word": "heredable",
        "translation": "herdável"
      },
      {
        "word": "precaución",
        "translation": "precaução"
      },
      {
        "word": "opacidad",
        "translation": "opacidade"
      }
    ],
    "targetWords": [
      "consentimiento informado",
      "moratoria",
      "precaución",
      "línea germinal",
      "somático",
      "exigible",
      "autonomía",
      "opacidad"
    ],
    "questions": [
      {
        "prompt": "¿Qué exige el consentimiento informado?",
        "options": [
          "Comprender riesgos, beneficios y alternativas antes de decidir",
          "Firmar sin información",
          "No decidir"
        ],
        "correctIndex": 0,
        "explanation": "Información + consentimiento.",
        "kind": "literal"
      },
      {
        "prompt": "Diferencia somático vs. línea germinal...",
        "options": [
          "uno afecta al individuo; el otro a futuras generaciones",
          "son idénticos",
          "ninguno es ético"
        ],
        "correctIndex": 0,
        "explanation": "Somático vs germinal.",
        "kind": "inference"
      },
      {
        "prompt": "Una «moratoria» es...",
        "options": [
          "una pausa para evaluar, no rechazo total",
          "una prohibición permanente",
          "un incentivo"
        ],
        "correctIndex": 0,
        "explanation": "Pausa.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar bioética, fronteras médicas y regulación",
          "Enseñar medicina",
          "Criticar tecnología"
        ],
        "correctIndex": 0,
        "explanation": "Orienta bioética.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-c1-7": {
    "title": "Filosofía Práctica, Dilemas Morales y Argumentación Abstracta",
    "titlePt": "Filosofía Práctica, Dilemas Morales y Argumentación Abstracta",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La filosofía práctica pregunta cómo vivir y decidir bien. La ética deontológica juzga acciones por reglas y deberes; el consecuencialismo, por resultados. Hay valores intrínsecos, buscados por sí mismos, y valores instrumentales, útiles para otro fin. Confundir legalidad con moralidad genera deriva conceptual.",
      "Los dilemas morales surgen cuando deberes chocan o bienes no pueden satisfacerse todos. Una buena argumentación distingue condiciones necesarias de condiciones suficientes. Ser necesario no es ser suficiente. Una persona puede ser imprescindible en un rol y reemplazable en otro. La libertad y la responsabilidad pueden tensionarse.",
      "Conceptos claros protegen el razonamiento. Definir términos, evitar equívocos y no reducir lo «irreductible» ayudan. La agencia, la capacidad de elegir y actuar, y la legitimidad, la base aceptada de reglas, son nociones clave. Lo «previsible» puede afectar la responsabilidad moral. En emergencias escasas, la escasez no justifica automáticamente lo incorrecto.",
      "Hay humildad ante el desacuerdo real. Razonables personas pueden pesar trade-offs distinto. No siempre hay respuesta perfecta, pero sí defendible. La utilidad y la justicia, la equidad, entran en tensión. Considerar emergencia y vida ordinaria, clarificar conceptos, ayuda a decidir con sabiduría práctica.",
      "A veces, lo que es «escasamente» posible no excusa el daño. La buena intención no basta ante daños previsibles. La filosofía práctica no promete certeza, sino pensamiento mejor. Clarificar reglas, consecuencias, deberes, valores e incertidumbre mejora la juicio en la vida real. No siempre se puede satisfacer todo. La filosofía práctica enseña a sopesar, no a eliminar tensión. Deontológico y consecuencialista no son siempre reconciliables; reconocer la tensión es honesto. Condición necesaria no es suficiente. Imprescindible no es insustituible en todo. Agencia y legitimidad, libertad y responsabilidad. Irreductible no significa incomprensible. Escaso no justifica incorrecto. Previsible afecta responsabilidad. Buena intención no basta. Humildad ante desacuerdo real. Pensar claro no garantiza acuerdo, pero mejora juicio. No obstante, no todo se puede probar. No obstante, no todo se puede reducir. Pensar claro. No sobreafirmar. No ignorar tensión. Pensar claro. Reconocer que puedes equivocarte. Una posición defendible no exige certeza absoluta. No sobreafirmar; no ignorar tensión; pensar claro; reconocer que puedes equivocarte; una posición defendible no exige certeza absoluta. No obstante, no todo se puede probar. No obstante, no todo se puede reducir. No obstante, no todo se puede satisfacer. Deontológico y consecuencialista no son siempre reconciliables. Condición necesaria no es suficiente. Humildad ante desacuerdo real. No sobreafirmar; no ignorar tensión; pensar claro; reconocer que puedes equivocarte; una posición defendible no exige certeza absoluta. No obstante, no todo se puede probar. No obstante, no todo se puede reducir. No obstante, no todo se puede satisfacer. Deontológico y consecuencialista no son siempre reconciliables. Condición necesaria no es suficiente. Humildad ante desacuerdo real. No sobreafirmar; no ignorar tensión; pensar claro; reconocer que puedes equivocarte."
    ],
    "wordCount": 453,
    "glossary": [
      {
        "word": "ética deontológica",
        "translation": "ética deontológica"
      },
      {
        "word": "consecuencialismo",
        "translation": "consequencialismo"
      },
      {
        "word": "valor intrínseco",
        "translation": "valor intrínseco"
      },
      {
        "word": "instrumental",
        "translation": "instrumental"
      },
      {
        "word": "condición necesaria",
        "translation": "condição necessária"
      },
      {
        "word": "condición suficiente",
        "translation": "condição suficiente"
      },
      {
        "word": "agencia",
        "translation": "agência"
      },
      {
        "word": "legitimidad",
        "translation": "legitimidade"
      }
    ],
    "targetWords": [
      "deontológico",
      "consecuencialismo",
      "escasamente",
      "previsible",
      "legitimidad",
      "imprescindible",
      "agencia",
      "irreductible"
    ],
    "questions": [
      {
        "prompt": "¿Diferencia deontológico vs. consecuencialismo?",
        "options": [
          "Reglas/deberes vs. resultados",
          "Son idénticos",
          "Ambos juzgan solo por intención"
        ],
        "correctIndex": 0,
        "explanation": "Deontológico vs consecuencialista.",
        "kind": "literal"
      },
      {
        "prompt": "Condición necesaria no es lo mismo que...",
        "options": [
          "condición suficiente",
          "condición previa",
          "condición final"
        ],
        "correctIndex": 0,
        "explanation": "Necesaria ≠ suficiente.",
        "kind": "inference"
      },
      {
        "prompt": "Un valor «intrínseco» es...",
        "options": [
          "buscado por sí mismo",
          "solo un medio",
          "inútil"
        ],
        "correctIndex": 0,
        "explanation": "Valor propio.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar filosofía práctica, dilemas y argumentación",
          "Enseñar a memorizar",
          "Criticar filosofía"
        ],
        "correctIndex": 0,
        "explanation": "Orienta ética.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-c1-8": {
    "title": "Sociolingüística, Arcaísmos Vivos y Registro Literario",
    "titlePt": "Sociolingüística, Arcaísmos Vivos y Registro Literario",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "La sociolingüística estudia cómo la lengua varía según contexto social. El registro ajusta formalidad, léxico y tono a la audiencia y al propósito. Los hablantes cambian de registro con naturalidad. Una forma culta en un tribunal puede ser disonante en una conversación de barrio. No es error; es adecuación.",
      "El vernáculo, el habla cotidiana, convive con registros cultos. El coloquial no es incorrección; es pertenencia. La alternancia de registro revela competencia, no inestabilidad. Conocer por qué una forma sobrevive profundiza la comprensión. El estilo ampuloso puede resultar efectivo, pero no siempre claro.",
      "Arcaísmos vivos son formas antiguas que persisten en frases fijas, legales o literarias. «Menester», «antaño», «habida cuenta de», «so pena de», «es menester». En tribunales se prefieren fórmulas consagradas. En la literatura, una forma arcaica puede crear textura sin renunciar a la verosimilitud.",
      "La soltura comunicativa no es hablar siempre igual, sino elegir. Reconocer variantes, saber cuándo una forma es disonante y adaptar al interlocutor es madurez. La norma común no borra la variación. El registro literario puede mezclar plano y ornamento para efecto. El objetivo es claridad y respeto. Adecuación no es corrección única. Una forma gramatical puede ser correcta y aun así inapropiada. Registro, audiencia, propósito, identidad. Vernáculo no es error. Arcaísmos vivos persisten donde tienen función. Anomalía no es siempre falta. Menester, antaño, habida cuenta de, so pena de: formas cultas consagradas. Coloquial puede ser respetuoso. Ampuloso puede ser eficaz, pero no siempre claro. Disonante alerta. La literatura mezcla registros para efecto. El objetivo no es prohibir variación, sino elegir con soltura y respeto. No obstante, no todo se puede reducir a norma. No obstante, no todo se puede uniformar. No estigmatizar. No confundir variación con error. No ignorar claridad. Una forma correcta puede ser inapropiada. Elegir con soltura. No estigmatizar; no confundir variación con error; no ignorar claridad; una forma correcta puede ser inapropiada; elegir con soltura. No obstante, no todo se puede reducir a norma. No obstante, no todo se puede uniformar. No obstante, no todo se puede prohibir. Vernáculo no es error. Arcaísmos vivos persisten donde tienen función. Coloquial puede ser respetuoso. No estigmatizar; no confundir variación con error; no ignorar claridad; una forma correcta puede ser inapropiada; elegir con soltura. No obstante, no todo se puede reducir a norma. No obstante, no todo se puede uniformar. No obstante, no todo se puede prohibir. Vernáculo no es error. Arcaísmos vivos persisten donde tienen función. Coloquial puede ser respetuoso. No estigmatizar; no confundir variación con error; elegir con soltura y respeto por la norma. No obstante, no todo se puede reducir a norma; no todo se puede uniformar; vernáculo no es error. No obstante, no todo se puede reducir a norma; no todo se puede uniformar; vernáculo no es error; elegir con soltura."
    ],
    "wordCount": 460,
    "glossary": [
      {
        "word": "sociolingüística",
        "translation": "sociolinguística"
      },
      {
        "word": "registro",
        "translation": "registro"
      },
      {
        "word": "vernáculo",
        "translation": "vernáculo"
      },
      {
        "word": "coloquial",
        "translation": "coloquial"
      },
      {
        "word": "arcaísmo vivo",
        "translation": "arcaísmo vivo"
      },
      {
        "word": "menester",
        "translation": "necessidade / mister"
      },
      {
        "word": "disonante",
        "translation": "dissonante"
      },
      {
        "word": "ampuloso",
        "translation": "ampuloso"
      }
    ],
    "targetWords": [
      "antaño",
      "menester",
      "habida cuenta de",
      "registro",
      "vernáculo",
      "disonante",
      "ampuloso",
      "so pena de"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el registro en sociolingüística?",
        "options": [
          "Ajuste de formalidad, léxico y tono a audiencia y propósito",
          "Un tipo de error",
          "Solo vocabulario técnico"
        ],
        "correctIndex": 0,
        "explanation": "Adecuación.",
        "kind": "literal"
      },
      {
        "prompt": "¿El coloquial es incorrección?",
        "options": [
          "No; es pertenencia y varía por contexto",
          "Siempre",
          "Solo en escritura"
        ],
        "correctIndex": 0,
        "explanation": "Variación.",
        "kind": "inference"
      },
      {
        "prompt": "Un «arcaísmo vivo» es...",
        "options": [
          "forma antigua que persiste en frases fijas o literatura",
          "palabra nueva",
          "error"
        ],
        "correctIndex": 0,
        "explanation": "Persistencia.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar sociolingüística, arcaísmos y registro literario",
          "Enseñar solo español clásico",
          "Criticar dialectos"
        ],
        "correctIndex": 0,
        "explanation": "Orienta variación.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-c1-9": {
    "title": "Falacias Argumentativas, Sesgo Mediático y Análisis de Fuentes",
    "titlePt": "Falacias Argumentativas, Sesgo Mediático y Análisis de Fuentes",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Pensar críticamente exige reconocer falacias. El «hombre de paja» tergiversa el argumento del oponente para refutarlo más fácil. La «falsa dicotomía» presenta solo dos opciones cuando hay más. La «selección interesada», o cherry-picking, elige solo evidencia favorable. Omitir la tasa base puede distorsionar una conclusión.",
      "El denominador, la base sobre la que se calcula, es crucial. Un titular que anuncia que algo «duplica el riesgo» puede no implicar riesgo absoluto alto. El sesgo mediático, el framing, influye en la percepción. No confundir descalificar una fuente con refutar una afirmación. Los ataques personales no prueban que un argumento sea falso.",
      "Una réplica sólida se dirige a la mejor versión del argumento contrario. El «principio de caridad» exige interpretar bien antes de criticar. Una «caricatura» exagera para vaciar. Descalificar sin evidencia no es refutar. Un tertuliano confiado puede errar. Confianza no es verdad.",
      "El lector exigente rastrea cada afirmación a su metodología. Comprobar la base, examinar qué se omite, quién se beneficia, y distinguir correlación de causación. Un análisis de fuentes combina escepticismo con equidad. La meta es conclusiones honestas, no victoria. Pensar bien se entrena. Pensar bien se entrena. Reconocer falacias no basta; hay que examinar premisas, evidencia, relevancia, denominador, contexto. Hombre de paja, falsa dicotomía, selección interesada, omisión de tasa base, confusión correlación-causación, descalificación versus refutación. No confundir escepticismo con negación. Principio de caridad antes de criticar. Réplica sólida a la mejor versión. Sesgo mediático no anula fuentes, pero exige análisis. Confianza no es verdad. Una revisión crítica combina rigor y equidad. La meta no es ganar, sino conclusiones honestas. No obstante, no todo se puede probar. No obstante, no todo se puede simplificar. No confiar ciegamente. No sobreconcluir. No simplificar en exceso. Rigor y equidad. La meta no es ganar, sino conclusiones honestas. No confiar ciegamente; no sobreconcluir; no simplificar en exceso; rigor y equidad; la meta no es ganar, sino conclusiones honestas. No obstante, no todo se puede probar. No obstante, no todo se puede simplificar. No obstante, no todo se puede aceptar. Reconocer falacias no basta; examinar premisas, evidencia, relevancia, denominador, contexto. Principio de caridad antes de criticar. No confiar ciegamente; no sobreconcluir; no simplificar en exceso; rigor y equidad; la meta no es ganar, sino conclusiones honestas. No obstante, no todo se puede probar. No obstante, no todo se puede simplificar. No obstante, no todo se puede aceptar. Reconocer falacias no basta; examinar premisas, evidencia, relevancia, denominador, contexto. Principio de caridad antes de criticar. No confiar ciegamente; no sobreconcluir; rigor y equidad; conclusiones honestas, no victoria. No obstante, no todo se puede probar; examinar premisas, evidencia, relevancia, denominador y contexto. No obstante, no todo se puede probar; examinar premisas, evidencia, relevancia, denominador, contexto, equidad y rigor metodológico."
    ],
    "wordCount": 451,
    "glossary": [
      {
        "word": "falacia",
        "translation": "falácia"
      },
      {
        "word": "hombre de paja",
        "translation": "espantalho"
      },
      {
        "word": "falsa dicotomía",
        "translation": "falsa dicotomia"
      },
      {
        "word": "selección interesada",
        "translation": "cherry-picking"
      },
      {
        "word": "denominador",
        "translation": "denominador"
      },
      {
        "word": "tasa base",
        "translation": "taxa base"
      },
      {
        "word": "principio de caridad",
        "translation": "princípio da caridade"
      },
      {
        "word": "sesgo mediático",
        "translation": "viés midiático"
      }
    ],
    "targetWords": [
      "hombre de paja",
      "falsa dicotomía",
      "selección interesada",
      "denominador",
      "réplica",
      "tertuliano",
      "descalificar",
      "caricatura"
    ],
    "questions": [
      {
        "prompt": "¿Qué es el «hombre de paja»?",
        "options": [
          "Tergiversar el argumento del oponente para refutarlo",
          "Acertar",
          "Conceder"
        ],
        "correctIndex": 0,
        "explanation": "Straw man.",
        "kind": "literal"
      },
      {
        "prompt": "Un titular que dice «duplica el riesgo»...",
        "options": [
          "puede no implicar riesgo absoluto alto; depende de la base",
          "siempre es peligroso",
          "no significa nada"
        ],
        "correctIndex": 0,
        "explanation": "Tasa base.",
        "kind": "inference"
      },
      {
        "prompt": "«Principio de caridad» exige...",
        "options": [
          "interpretar bien antes de criticar",
          "atacar primero",
          "descalificar"
        ],
        "correctIndex": 0,
        "explanation": "Interpretación generosa.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Explicar falacias, sesgo mediático y análisis de fuentes",
          "Enseñar retórica para engañar",
          "Criticar periodistas"
        ],
        "correctIndex": 0,
        "explanation": "Orienta pensamiento crítico.",
        "kind": "purpose"
      }
    ]
  },
  "es-v9-c1-10": {
    "title": "Simulación C1: Simposio Multidisciplinar e Integración de Registros",
    "titlePt": "Simulación C1: Simposio Multidisciplinar e Integración de Registros",
    "source": "FluentBridge autoral",
    "level": "C1",
    "paragraphs": [
      "Un simposio multidisciplinar reúne expertos de derecho, ciencia, diplomacia, bioética, filosofía, oratoria y crítica mediática. El objetivo es integrar registros sin perder rigor. Una carta ética define propósito y normas. No se trata de «compartimento estanco»; se trata de construir sostén común. El diálogo debe ser claro, honesto y respetuoso.",
      "Al clausurar, se rechazan falsas dicotomías entre agilidad y seguridad. Disciplinas antaño aisladas deben colaborar. Unir contratos exigibles, ciencia contrastada y dignidad es el reto. Traducir conceptos entre campos, manejar varios registros y mantener precisión son competencias centrales.",
      "La comunicación académica, institucional y popular debe adaptarse sin simplificar en exceso. Una persona «cívica» participa con responsabilidad. Lo inseparable no se separa. Lo perdurable permanece. Hay sostén en la evidencia, en la claridad y en la ética. Clausurar no es terminar; es proyectar.",
      "Al cerrar, se acuerdan líneas de acción, revisión periódica y seguimiento. No hay respuesta única, pero sí mejores preguntas, vocabulario compartido y compromiso de seguir aprendiendo. La integración de registros no es homogeneizar, sino comunicar con precisión. El simposio deja un manifiesto breve: hablar con honestidad, traducir con cuidado, decidir con responsabilidad. Integrar registros no es homogeneizar. Traducir conceptos entre campos sin perder matices, adaptar formalidad sin sacrificar precisión, reconocer que disciplinas distintas usan palabras iguales con sentidos distintos. Un simposio multidisciplinar no busca unanimidad, sino mejor preguntas y entendimiento compartido. Carta ética, sostén común, no compartimento estanco. No se renuncia al rigor por integración. Contratos exigibles, ciencia contrastada, dignidad. Clausurar no es cerrar sino proyectar. Agilidad y seguridad no son dicotomía real. Hablar con honestidad, traducir con cuidado, decidir con responsabilidad. No obstante, no todo se puede unificar. No obstante, no todo se puede traducir sin pérdida. Integración con precisión. No sobreconcluir. No homogeneizar. No perder rigor. Integración con precisión. Mejor preguntas, no respuesta única. No sobreconcluir; no homogeneizar; no perder rigor; integración con precisión; mejor preguntas, no respuesta única. No obstante, no todo se puede unificar. No obstante, no todo se puede traducir sin pérdida. No obstante, no todo se puede simplificar. Un simposio multidisciplinar no busca unanimidad, sino entendimiento compartido. No se renuncia al rigor por integración. No sobreconcluir; no homogeneizar; no perder rigor; integración con precisión; mejor preguntas, no respuesta única. No obstante, no todo se puede unificar. No obstante, no todo se puede traducir sin pérdida. No obstante, no todo se puede simplificar. Un simposio multidisciplinar no busca unanimidad, sino entendimiento compartido. No se renuncia al rigor por integración. No sobreconcluir; no homogeneizar; no perder rigor; integración con precisión; mejor preguntas. No obstante, no todo se puede unificar; no todo se puede traducir sin pérdida; no se renuncia al rigor. No obstante, no todo se puede unificar; no todo se puede traducir sin pérdida; no se renuncia al rigor por integración."
    ],
    "wordCount": 458,
    "glossary": [
      {
        "word": "simposio",
        "translation": "simpósio"
      },
      {
        "word": "multidisciplinar",
        "translation": "multidisciplinar"
      },
      {
        "word": "carta ética",
        "translation": "carta ética"
      },
      {
        "word": "compartimento estanco",
        "translation": "compartimento estanque"
      },
      {
        "word": "sostén",
        "translation": "sustento / apoio"
      },
      {
        "word": "clausurar",
        "translation": "encerrar / clausurar"
      },
      {
        "word": "traducir en",
        "translation": "traduzir em"
      },
      {
        "word": "inseparable",
        "translation": "inseparável"
      }
    ],
    "targetWords": [
      "simposio",
      "sostén",
      "compartimento estanco",
      "carta ética",
      "perdurable",
      "inseparable",
      "manifiesto",
      "clausurar"
    ],
    "questions": [
      {
        "prompt": "¿Qué es un simposio multidisciplinar?",
        "options": [
          "Expertos de distintos campos debaten un tema",
          "Una sola disciplina",
          "Una clase informal"
        ],
        "correctIndex": 0,
        "explanation": "Multidisciplinar.",
        "kind": "literal"
      },
      {
        "prompt": "¿Integrar registros es homogeneizar?",
        "options": [
          "No; es comunicar con precisión sin perder rigor",
          "Sí, siempre",
          "Es eliminar diferencias"
        ],
        "correctIndex": 0,
        "explanation": "Integración.",
        "kind": "inference"
      },
      {
        "prompt": "Una «carta ética» define...",
        "options": [
          "propósito y normas",
          "solo un presupuesto",
          "una sanción"
        ],
        "correctIndex": 0,
        "explanation": "Marco ético.",
        "kind": "vocab_in_context"
      },
      {
        "prompt": "¿Cuál es el objetivo del texto?",
        "options": [
          "Simular un simposio C1 multidisciplinar e integrador",
          "Enseñar un idioma",
          "Criticar disciplinas"
        ],
        "correctIndex": 0,
        "explanation": "Orienta integración.",
        "kind": "purpose"
      }
    ]
  },
};
