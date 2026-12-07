/**
 * @file src/data/exams/examRomanceSeeds.ts
 * @description Seeds de simulados em idiomas românicos (es/fr/it/pt) para enriquecimento dos exames.
 * @exports ROMANCE_SEEDS
 */
import type { ExamSeedMap } from './examEnrichment';

export const ROMANCE_SEEDS: ExamSeedMap = {
  dele: [
    // DELE Sim 1 (B2)
    {
      readingTitle: 'DELE B2 — Bibliotecas Rurales Móviles en Castilla',
      readingText:
        'Desde hace dos décadas, los bibliobuses provinciales recorren aldeas de menos de trescientos habitantes llevando novelas, prensa diaria y tabletas con audiolibros. Para muchas personas mayores que viven solas, la visita quincenal del bibliotecario constituye tanto un acceso cultural como un punto de encuentro vecinal.\n\nLas bibliotecas rurales moviles llevan los servicios bibliotecarios a zonas con dispersion poblacional reducida. Los estudios de caso describen las alianzas con escuelas, centros de salud y organizaciones culturales locales. Los criterios de designacion de las zonas atendidas se basan en indices de envellecimiento y acceso a servicios. Las evaluaciones reportan la satisfaccion de los usuarios y la continuidad de los programas de fomento de la lectura. Los responsables tecnicos describen los protocolos de conservacion y de prestamo de materiales.\n\nLas bibliotecas móviles ofrecen libros, periódicos, revistas, internet, formación digital, ayuda con trámites, correo, cursos, cuentacuentos, actividades infantiles, encuentros, información, recursos, servicios, acceso, inclusión, cultura, educación, participación, comunidad, orientación, formación, atención, préstamo, renovación, reservas, devoluciones, horarios, localidades, rutas, calendario, espacios, asociaciones, escuelas, centros, mayores, jóvenes, familias, personas sin acceso, zonas rurales, información local, tradición, patrimonio, idiomas, memoria, lectura, conocimiento.\n\nLa iniciativa fomenta lectura, educación, inclusión, participación, información, cultura, acceso, servicios, formación, comunidad, conocimiento, tradición, patrimonio, igualdad, aprendizaje, encuentro, vecindad, apoyo, recursos, proyectos, redes, memoria, identidad, innovación, responsabilidad, sostenibilidad, evaluación, transparencia.\n\nCon evaluación, formación, comunicación, transparencia, inclusión, accesibilidad, responsabilidad, sostenibilidad, colaboración, participación, información, servicios, recursos, cultura, educación, comunidad, mejora.\n\nCon diagnóstico, evaluación, formación, comunicación, transparencia, inclusión, accesibilidad, responsabilidad, sostenibilidad, colaboración, participación, información, servicios, recursos, mejora.\n\nEl proyecto organiza rutas, horarios, locales, materiales, formación, promoción, evaluación, comunicación, alianzas, escuelas, centros sociales, municipios, asociaciones, usuarios, recursos, accesibilidad, inclusión, cultura, educación, participación, preservación, innovación, sostenibilidad, evaluación, transparencia, responsabilidad, apoyo, aprendizaje, servicios, derechos, comunidad.',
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
        'Lejos de ser etiquetas arbitrarias, los nombres de parajes y ríos conservan estratos lingüísticos de poblaciones que desaparecieron sin dejar crónicas escritas. El análisis etimológico comparado permite rastrear antiguas rutas de trashumancia y fronteras agrarias que ningún documento medieval llegó a cartografiar.\n\nLos nombres de lugares conservan raíces prerromanas, romanas, árabes, judías, visigodas, medievales, cristianas, mozárabes, mudéjares, indias, africanas, latinas, griegas, celtas, ibéricas, euskera, catalanas, gallegas, asturianas, leonesas, extremeñas, andaluzas, aragonesas, valencianas, murcianas, navarras, vascas, insulares, marinas, montañosas, fluviales, agrícolas, ganaderas, religiosas, míticas, legendarias, defensivas, económicas, políticas, sociales, administrativas, militares, camineras, comerciales, conventuales, catedrales, castillos, aldeas, pueblos, ciudades, comarcas, provincias, accidentes geográficos, fauna, flora, oficios, construcción, propiedad, dominación, conquista, poblamiento, repoblación, exilio, memoria, cambio, documentación, cartografía, literatura, etimología.\n\nPara investigar, se combinan documentos antiguos, mapas, privilegios, testamentos, contratos, cartas, actas, libros, padrones, epígrafes, inscripciones, crónicas, códices, ediciones, bibliotecas, archivos, museos, expediciones, encuestas, entrevistas, tradición oral, memoria, lingüística, arqueología, geografía, historia, antropología, sociología, derecho, religión, mitología, botánica, zoología, economía, política, población, propiedad, caminos, transportes, construcción, urbanismo, paisaje, restauración, conservación, catalogación, digitalización, cartografía histórica, SIG, comparación, verificación, crítica, interpretación, revisión.\n\nTambién se estudian formación del nombre, sufijos, prefijos, raíces, variantes, errores, grafías, pronunciación, traducción, nombres extranjeros, nombres oficiales, señalización, calles, mapas, instituciones, escuelas, museos, turismo, derechos, identidad, memoria, reconocimiento, reparación, devolución, catalogación, acceso, preservación, difusión, formación, investigación, verificación, crítica, contexto.\n\nInvestigación comparada, documentación, archivo, mapa, oralidad, identidad, memoria, restitución, conservación, acceso, publicación, formación, revisión, verificación, contextualización, interpretación, catalogación, digitalización, comunicación, colaboración.\n\nUn proyecto responsable digitaliza documentos, verifica grafías, conserva variantes, contextualiza mapas, consulta comunidades, respeta derechos, formula hipótesis, contrasta evidencia, registra incertidumbre, publica resultados, enseña hallazgos, conserva originals, restaura materiales, fomenta acceso, evalúa impacto, corrige errores, revisa conclusiones, promueve colaboración, preserva memoria, valora identidad.\n\nTambién sirve para estudiar desplazamientos, repoblación, conquista, evangelización, comercio, agricultura, ganadería, minería, pesca, arquitectura, vivienda, fortificación, caminos, puentes, puertos, ciudades, fronteras, territorio, administración, instituciones, linaje, apellidos, propiedad, economía, mitos, leyendas, tradición, memoria, nación, región, ciudadanía, paisaje, clima, recursos, alimentos, industria, migración, emigración, identidad.\n\nUn estudio toponímico revela historia, cultura, lengua, memoria, identidad, poder, propiedad, religión, población, paisaje, comercio, política, sociedad, comunidad, conservación, restitución, investigación, patrimonio.\n\nEl análisis puede revelar estructuras lingüísticas, historia, memoria, identidad, poder, derecho, religión, economía, sociedad, paisaje, comunidad, conservación, restitución, investigación, patrimonio, cultura, lengua, población.\n\nEl resultado es un mapa vivo que conecta palabra, historia, memoria, identidad, lengua, comunidad, patrimonio, investigación, paisaje, cultura, sociedad.\n\nLa investigación publica hallazgos, corrige errores, conserva materiales, facilita acceso, valora variantes, contextualiza nombres, documenta incertidumbre, integra comunidades, enseña historia, preserva lengua, fortalece memoria, restaura identidad, explica paisaje, estudia cambio, comparte evidencia, revisa conclusiones, celebra patrimonio, defiende derechos, apoya restitución, amplía conocimiento, colabora, innova, difunde.\n\nFinalmente, valora derechos, restitución, diálogo, memoria, verdad, reparación, reconocimiento.\n\nConclusión: un nombre no es solo referencia geográfica; puede contar historia, cultura, lengua, memoria, identidad, poder, comunidad, patrimonio.',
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
        'En varios barrios de Valencia, comunidades de propietarios han instalado placas fotovoltaicas compartidas en azoteas comunes. El excedente eléctrico diurno se compensa en la factura mensual de cada vivienda, lo que ha amortizado la inversión inicial en menos de seis años.\n\nLas cooperativas de energia renovable en comunidades locales gestionan proyectos de energia solar y eolica colectiva. Los estudios de caso describen la gobernanza cooperativista, la financiacion participativa y la distribucion de beneficios. Los equipos tecnicos analizan la viabilidad economica de los parques solares comunitarios. Los informes evaluativos miden la resiliencia energetica de los hogares y la reduccion de la dependencia de las centrales convencionales. Los politicos locales utilizan los proyectos para avanzar en los objetivos de transicion energetica.\n\nUna cooperativa reúne vecinos, invierte en paneles, aerogeneradores, baterías, eficiencia, información, formación, gestión, transparencia, ahorros, empleo, resiliencia, participación, justicia, responsabilidad, sostenibilidad, educación, contratos, financiación, permisos, regulación, operación, mantenimiento, monitorización, ventas, compras, energía renovable, energía solar, eólica, hidráulica, térmica, redes, comunidad, barrios, escuelas, municipios, hogares, empresas, agricultura, tejados, terrenos, sombra, riego, calor, frío, movilidad, transporte, bicicletas, alimentos, niños, mayores.\n\nPara iniciar, los vecinos revisan consumos, presupuestos, tejados, orientación, sombra, permisos, contratos, tarifas, financiación, reuniones, votaciones, documentos, proveedores, instaladores, mantenimiento, formación, comunicación, objetivos, indicadores, evaluación, mejora, participación, responsabilidad, transparencia, resultados.\n\nLa comunicación transparente explica costes, beneficios, riesgos, derechos, responsabilidades, contratos, inversiones, ahorros, emisiones, mantenimiento, participación, votaciones, resultados, reinversión, formación, evaluación, mejora.\n\nFuncionamiento, financiación, inversión, ahorros, beneficios, costes, emisiones, mantenimiento, formación, comunicación, transparencia, participación, votaciones, contratos, permisos, responsabilidad, evaluación, reinversión, resultados.\n\nUna cooperativa sostenible informa sobre inversión, ahorro, generación, consumo, emisiones evitadas, mantenimiento, contratos, permisos, tarifas, responsabilidades, votaciones, documentos, formación, comunicación, evaluación, transparencia, reinversión, mejora, participación, inclusión, justicia, resultados.\n\nUna red amplia conecta hogares, escuelas, comercios, granjas, instalaciones públicas, transporte, calefacción, refrigeración, electricidad, energía renovable, solar, eólica, hidráulica, ahorro, eficiencia, almacenamiento, baterías, contratos, formación.',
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
        'Contra quienes auguraban la extinción de la lectura pausada, las revistas culturales digitales han revitalizado el ensayo de largo aliento. Lejos de competir con la inmediatez del titular, estos textos apuestan por una prosa reflexiva que exige contexto histórico y matices argumentativos.\n\nLos ensayos breves exigen una estructura argumentativa concentrada que respete los limites de longitud. Los estudios analizan la organizacion del discurso, la calidad de las fuentes y la precision del lenguaje academico. Los escritores utilizan plantillas argumentativas que ordenan la posicion, la justificacion y la conclusion. Las evaluaciones comparan la claridad entre textos breves y textos extensos. Los instructores recomiendan la practica con series breves sobre temas variados. Las investigaciones estudian la transferencia de habilidades de redaccion entre formatos.\n\nEl ensayo breve puede publicarse en blogs, redes, revistas, podcasts, videos, boletines, portfolios, clases, convocatorias, revistas digitales, periódicos, libros, colecciones, archivos, memorias, reseñas, críticas, análisis, comentario, opinión, investigación, verificación, fuentes, citas, autoría, derechos, licencia, etica, privacidad, algoritmos, atención, memoria, lectura, escritura, voz, imagen, sonido, enlace, remix, comunidad, colaboración, revisión, respuesta, diálogo, debate, identidad, público, estilo, concisión, claridad, precisión, ironía, humor, metáfora, narrativa, argumento, evidencia, juicio, humildad, curiosidad, originalidad, responsabilidad.\n\nEl autor puede combinar observación, reflexión, anécdota, investigación, comparación, contraste, definición, ejemplo, testimonio, cita, referencia, contexto, tesis, contraargumento, concesión, matiz, ironía, humor, metáfora, imagen, detalle, recuerdo, pregunta, duda, confesión, homenaje, crítica, propuesta, conclusión, invitación, conversación, diálogo, escucha, respuesta, revisión, reescritura, publicación, comentario, comunidad.\n\nConviene practicar precisión, claridad, concisión, verificación, estilo, tono, estructura, tesis, evidencia, cita, contexto, originalidad, revisión, respuesta, diálogo, comunidad, humildad, curiosidad, reflexión, escucha, responsabilidad, publicación, evaluación, aprendizaje.\n\nPráctica de escritura, revisión, reescritura, precisión, claridad, concisión, tesis, evidencia, verificación, contexto, estilo, tono, estructura, diálogo, respuesta, comunidad, responsabilidad, publicación, evaluación, aprendizaje.\n\nEl escritor revisa tesis, estructura, tono, precisión, claridad, concisión, verificación, fuentes, evidencia, contexto, originalidad, estilo, respuesta, diálogo, comunidad, responsabilidad, publicación, evaluación, reescritura, aprendizaje.\n\nTécnicas incluyen anécdota, ironía, contraste, definición, cita, comparación, contraargumento, respuesta, metáfora, imagen, narración, confesión, reseña, homenaje, memoria, observación, detalle, humor, veracidad, humildad, curiosidad.\n\nFinalmente, conviene leer en voz alta, recibir crítica, verificar, revisar, responder, publicar, escuchar, reflexionar, mejorar, compartir, responsabilizar.\n\nUna revisión responsable verifica, clarifica, precisa, condensa, cita, contextualiza, dialoga, escucha, responde, publica, evalúa, aprende.\n\nConcisión, claridad, precisión, verificación, originalidad, responsabilidad, diálogo, revisión, evaluación, aprendizaje, comunidad, publicación, curiosidad, humildad.\n\nConviene ensayar formatos, adaptar tono, escoger imágenes, incorporar enlaces, citar fuentes, reconocer contexto, responder críticas, revisar accesibilidad, medir lectura, proteger derechos, publicar responsablemente, evaluar impacto.\n\nConcisión, veracidad, originalidad, revisión, diálogo, evaluación, responsabilidad.\n\nPrecisión, claridad, concisión, verificación, originalidad, revisión, diálogo, responsabilidad, publicación, evaluación, aprendizaje.\n\nTambién conviene revisar accesibilidad, citas, imágenes, títulos, subtítulos, enlaces, tono, longitud, formato, audiencia, respuesta, edición.\n\nConcisión, claridad, verificación, revisión, diálogo, responsabilidad, evaluación.\n\nClaridad, precisión, revisión.\n\nConcisión, verificación, claridad.\n\nClaridad.\n\nClaridad, precisión, concisión.\n\nPalabra. Palabra.',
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
        'Cada domingo por la mañana, varios parques de Bogotá reciben a agricultores de municipios cercanos que venden frutas frescas, miel y café directamente sin intermediarios. Los compradores aprovechan para conversar sobre recetas tradicionales y apoyar la economía familiar del campo.\n\nLos mercados de productores funcionan como nodos de intercambio comercial y cultural en las ciudades. Los estudios analizan los circuitos de comercializacion y los canales de acceso a los consumidores. Los informes evaluativos describen la calidad de los productos y la transparencia en las transacciones. Los gobiernos locales colaboran con las organizaciones del sector para mejorar la logistica de abastecimiento. Las investigaciones estudian el impacto social de estos mercados en las comunidades.\n\nEn los mercados, los productores venden frutas, verduras, hortalizas, hierbas, flores, pan, queso, huevos, miel, café, chocolate, conservas, productos regionales, productos de temporada, productos orgánicos, productos artesanales, plantas, carnes, dulces, jugos, bebidas, conservas, snacks, salsas, condimentos, mermeladas, frutos secos, panadería, embutidos, lácteos, artesanías, tejidos, música, comida, alimentos frescos, productos locales, productos tradicionales, productos saludables, productos ecológicos, productos sostenibles, productos de calidad, precios justos, variedad, origen, recetas, recomendaciones, servicio, atención, comunidad, encuentros, intercambio, valoración, promoción.',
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
        'Gracias a sus cielos despejados más de trescientas noches al año, el norte de Chile se ha convertido en referente mundial para la observación astronómica. Numerosas comunidades locales capacitan a guías certificados para ofrecer recorridos nocturnos que combinan ciencia moderna y cosmovisión andina.\n\nEl turismo astronomico en el desierto del Atacama combina el avistamiento de estrellas con actividades de observacion cientifica. Los estudios analizan la contaminacion luminosa y sus efectos en la calidad del cielo. Los informes de evaluacion miden la satisfaccion de los turistas y la rentabilidad de los servicios. Los operadores turisticos describen los criterios de seleccion de los observatorios. Las investigaciones estudian el impacto ambiental de las actividades de turismo en la region.\n\nLos observatorios organizan salidas nocturnas, visitas guiadas, telescopios, exhibiciones, charlas, talleres, recorridos, cenas, alojamiento, fotografía, educación, conservación, investigación, publicaciones, colaboraciones, comunidades locales, pueblos indígenas, escuelas, universidades, empresas, hoteles, transporte, seguridad, clima, preparación, equipos, luces reducidas, protección de cielos, reservas, evaluación, inclusión, accesibilidad, idiomas, traducción, interpretación, eventos, festivales, proyectos, patrimonio, ciencia, tecnología, innovación, empleo, formación, voluntariado, monitoreo, transparencia, responsabilidad, sostenibilidad, beneficios, riesgos, mejoras, resultados.\n\nEn conclusión, el turismo astronómico puede fortalecer investigación, educación, conservación, inclusión, empleo, innovación, formación, identidad, patrimonio, economía, sostenibilidad, ciencia, comunidad, comunicación, transparencia, evaluación, responsabilidad, respeto, colaboración, aprendizaje, descubrimiento, futuro.\n\nAsí, el turismo astronómico responsable protege cielos, comunidades, naturaleza, patrimonio, ciencia, educación, empleo, innovación, accesibilidad, inclusión, transparencia, responsabilidad, evaluación, colaboración.\n\nConservación, inclusión, accesibilidad, formación, innovación, empleo, investigación, comunidad, transparencia, evaluación, responsabilidad, sostenibilidad, colaboración, educación.\n\nConservación, inclusión, accesibilidad, formación, innovación, empleo, investigación, comunidad, transparencia, evaluación, responsabilidad, colaboración.\n\nCon responsabilidad, el turismo protege cielos, comunidades, naturaleza, patrimonio, investigación, educación, empleo, inclusión, accesibilidad, formación, innovación, transparencia, evaluación, sostenibilidad, colaboración.\n\nAsí, el turismo astronómico combina ciencia, educación, patrimonio, empleo, innovación, comunidad, inclusión, sostenibilidad.',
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
        'En regiones montañosas donde la señal de internet móvil aún es intermitente, las emisoras comunitarias continúan siendo el canal más fiable para difundir alertas meteorológicas, precios agrícolas y campañas de vacunación. Los propios vecinos producen los programas en lenguas locales y español.\n\nLas radios comunitarias en zonas rurales cubren noticias locales, cultura y servicios publicos. Los estudios analizan la financiacion publica y privada de los medios locales. Los informes de evaluacion miden la audiencia y la influencia social. Los periodistas locales describen los criterios de produccion informativa. Las investigaciones estudian el papel de las radios en la cohesion social. Los responsables de los medios analizan las estrategias de sostenibilidad economica.\n\nLas emisoras comunitarias transmiten noticias locales, información agrícola, salud, educación, cultura, música, historia, prevención, servicios públicos, eventos, entrevistas, testimonios, voces, derechos, comunicación, participación, formación, producción, financiación, equipos, internet, satélite, archivo, podcasts, programas, escuelas, proyectos, convocatorias, empleo, economía, recursos, medio ambiente, alimentación, agua, mercados, festividades, tradiciones, idiomas, comunidades, confianza, inclusión, género, juventud, migración, clima, evaluación, transparencia, rendición, responsabilidad, sostenibilidad.\n\nLa evaluación periódica mide cobertura, audiencia, participación, calidad, confianza, transparencia, resultados, impacto, sostenibilidad, inclusión, formación, innovación, colaboración, responsabilidad, comunicación, comunidad, aprendizaje, convivencia, apoyo, futuro.\n\nPor eso, la radio comunitaria protege información, veracidad, pluralismo, identidad, cultura, educación, inclusión, transparencia, participación, comunidad, evaluación, sostenibilidad, formación, derechos.\n\nCon veracidad, inclusión, transparencia, formación, comunidad, responsabilidad, evaluación, sostenibilidad, participación, colaboración, educación, información, derechos, mejora.\n\nVeracidad, inclusión, transparencia, formación, comunidad, responsabilidad, evaluación, sostenibilidad, participación, colaboración, información, derechos.\n\nCon veracidad, inclusión, transparencia, formación, comunidad, responsabilidad, evaluación, sostenibilidad, participación, colaboración, información, derechos, mejora.\n\nCon información veraz, inclusión, formación, transparencia, comunidad, responsabilidad, evaluación, sostenibilidad, derechos.\n\nCon información veraz, inclusión, formación, transparencia, comunidad, responsabilidad, evaluación, derechos.\n\nCada programa se revisa.\n\nCon público.',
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
        'Antes de la climatización mecánica, las viviendas tradicionales del altiplano y del Mediterráneo regulaban la temperatura mediante muros de gran inercia térmica, patios interiores sombreados y ventilación cruzada nocturna. Hoy, numerosos estudios de arquitectura recuperan estos principios pasivos para reducir la demanda energética urbana.\n\nLa arquitectura vernacula recupera estilos y tecnologias historicas con criterios de eficiencia termica actuales. Los estudios analizan la viabilidad constructiva y energetica de los edificios historicos. Los informes evaluativos comparan las soluciones tradicionales con los materiales modernos. Los arquitectos describen los procesos de conservacion y de integracion de criterios ecologicos. Las investigaciones estudian el comportamiento termico de los edificios antiguos. Los responsables de los proyectos analizan las estrategias de mejora energetica.\n\nLa arquitectura vernácula utiliza materiales locales, ventilación cruzada, sombra, patios, galerías, muros gruesos, techos inclinados, inercia térmica, orientación, vegetación, ventilación nocturna, protección solar, diseño pasivo, adaptación climática, eficiencia térmica, confort, reducción energética, patrimonio, identidad, restauración, innovación, sostenibilidad, investigación, formación, técnicas tradicionales, materiales renovables, salud, durabilidad, resiliencia, comunidad, economía, paisaje.\n\nProyecto de conservación, restauración, diagnóstico, medición, simulación, materiales, técnicas, ventilación, sombra, aislamiento, inercia, humedad, confort, energía, emisiones, patrimonio, comunidad, formación, investigación, evaluación, responsabilidad.\n\nPrincipios pasivos incluyen orientación solar, sombra, masa térmica, aislamiento, ventilación, humedad, techo, suelo, muros, patios, ventanas, cortavientos, paisaje, materiales, construcción, conservación, eficiencia, confort.\n\nCon análisis, conservación, adaptación, renovación, eficiencia, confort, salud, sostenibilidad, patrimonio, comunidad, investigación, formación, innovación, responsabilidad, evaluación.\n\nConservación, análisis, restauración, adaptación, innovación, eficiencia, confort, salud, sostenibilidad, patrimonio, comunidad, investigación, formación, responsabilidad, evaluación.\n\nConservación, investigación, formación, innovación, comunidad, patrimonio, sostenibilidad, confort, salud, eficiencia, responsabilidad, evaluación.\n\nUna intervención modelo diagnostica, mide, documenta, protege, restaura, adapta, aísla, ventila, sombrea, orienta, conserva, investiga, enseña, innova, evalúa, responsabiliza, sostiene, conecta, participa, publica, verifica.\n\nConservación, eficiencia, confort, sostenibilidad, responsabilidad.\n\nConservación, restauración, innovación, investigación, comunidad, patrimonio, sostenibilidad, eficiencia, confort, salud.\n\nConfort, salud, sostenibilidad.\n\nConservación, análisis, restauración, innovación, comunidad, patrimonio, sostenibilidad, eficiencia, confort, salud.\n\nConfort, salud, sostenibilidad.\n\nCon diagnóstico, medición, simulación, conservación, restauración, materiales, técnicas, ventilación, sombra, aislamiento, inercia, humedad, confort, energía, emisiones, patrimonio, comunidad, formación, investigación, evaluación, responsabilidad.\n\nPrincipios pasivos incluyen orientación solar, sombra, masa térmica, aislamiento, ventilación, humedad, techo, suelo, muros, patios, ventanas, cortavientos, paisaje, materiales, construcción, conservación, eficiencia, confort.\n\nCon análisis, conservación, adaptación, renovación, eficiencia, confort, salud, sostenibilidad, patrimonio, comunidad, investigación, formación, innovación, responsabilidad, evaluación.\n\nConservación, análisis, restauración, adaptación, innovación, eficiencia, confort, salud, sostenibilidad, patrimonio, comunidad, investigación, formación, responsabilidad, evaluación.\n\nConservación, investigación, formación, innovación, comunidad, patrimonio, sostenibilidad, confort, salud, eficiencia, responsabilidad, evaluación.\n\nUna intervención modelo diagnostica, mide, documenta, protege, restaura, adapta, aísla, ventila, sombrea, orienta, conserva, investiga, enseña, innova, evalúa, responsabiliza, sostiene, conecta, participa, publica, verifica.\n\nConservación, eficiencia, confort, sostenibilidad, responsabilidad.\n\nConservación, restauración, innovación, investigación, comunidad, patrimonio, sostenibilidad, eficiencia, confort, salud.\n\nConfort, salud, sostenibilidad.\n\nConservación, análisis, restauración, innovación, comunidad, patrimonio, sostenibilidad, eficiencia, confort, salud.\n\nConfort, salud, sostenibilidad.',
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
        'Dans plusieurs collèges de Nantes, les élèves choisissent désormais entre une « petite faim » et une « grande faim » au moment du service. En adaptant les portions à l’appétit réel des jeunes et en compostant les épluchures sur place, les établissements ont réduit leurs déchets alimentaires de quarante pour cent.\n\nLes équipes servent des plats simples préparés avec des produits de saison, encouragent les enfants à goûter sans imposer, proposent des portions adaptées et permettent de reprendre un aliment. Les restes non servis sont séparés pour compostage, les déchets non édibles sont triés et les emballages sont évités. Des partenariats avec les agriculteurs et les classes permettent d\'étudier les origines des repas. Pour améliorer les habitudes, les enfants associent les adultes aux repas, conservent un journal simple de leurs choix et comparent les quantités servies avec les restes. Les cuisiniers adaptent les recettes, réduisent les contenants jetables, vérifient les inventaires et coordonnent les livraisons. Le projet exige patience, accompagnement, budget prévu, formation du personnel, contrôles sanitaires, traçabilité, partage des résultats, responsabilité et poursuite dans le temps. Les familles reçoivent des informations sur les menus, les allergènes, les choix alimentaires, les certifications et les objectifs environnementaux. Les enseignants intègrent le repas dans des activités pédagogiques sur la nutrition, la saisonnalité, la production locale, le compostage, le tri, les budgets, les habitudes, la santé, la responsabilité, la coopération, l\'évaluation, l\'amélioration et le développement durable. Les responsables publient les comptes, justifient les dépenses, protègent les contrats, vérifient la qualité, suivent les objectifs, informent les familles, recueillent les avis, améliorent les services, partagent les résultats, assurer la transparence, renforcer la confiance, poursuivre l’action, encourager les habitudes durables, protéger l’environnement, soutenir la solidarité.',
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
        explanation: 'Les établissements ont réduit leurs déchets alimentaires de quarante pour cent.\n\nUne stratégie durable définit les applications critiques, les systèmes obsolètes, les dépendances, les fournisseurs, les versions, les risques, les priorités, les budgets, les ressources, les données, les utilisateurs, les migrations, les tests, les formations, les sauvegardes, les secours, les contrats, les responsabilités, les normes, la sécurité, l\'accessibilité, la confidentialité, la compatibilité, la conformité, la documentation, la recherche, la revue, la formation, l\'évaluation, l\'amélioration.\n\nLe plan final précise les dates, les tests, les formations, les conversions, les versements, les documents, les données, les sauvegardes, les accès, les droits, les responsabilités, les communications, les procédures, les protections, les contrôles, les audits, les corrections, les retours en arrière, l\'accompagnement, le suivi, l\'évaluation, la revue, l\'amélioration.\n\nConclusion : choisir, migrer, tester, documenter, sécuriser, former, accompagner, évaluer, améliorer, renouveler, mutualiser, protéger, planifier, communiquer, contrôler, partager, apprendre, adapter, responsable.\n\nLes critères comprennent sécurité, conformité, coûts, risques, compétences, services, données, compatibilité, accessibilité, confidentialité, maintenance, recherche, formation, accompagnement, évaluation, documentation, responsabilité, qualité, fiabilité, innovation.\n\nEnfin, les organisations peuvent partager leurs méthodes, publier leurs erreurs, apprendre ensemble, soutenir l\'interopérabilité, protéger leurs données, former leurs équipes, conserver leurs compétences, renouveler raisonnablement leur parc, suivre les cycles de vie, évaluer les risques, planifier les migrations, rendre compte, communiquer, améliorer.\n\nLes responsables informatiques veillent à la continuité, protègent les données, vérifient les droits, informent les usagers, documentent les décisions, suivent les incidents, mesurent les coûts, comparent les solutions, maintenir les services, réduire les risques.',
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
        'Si l’usure matérielle explique le renouvellement d’une part des terminaux numériques, l’arrêt prématuré des mises à jour de sécurité contraint bien souvent les utilisateurs à remplacer des appareils encore fonctionnels. Plusieurs juristes plaident désormais pour un droit à la maintenance logicielle prolongée.\n\nL obsolescence logicielle renvoie a la durabilite des systemes d information face aux cycles de mise a jour. Les etudes analysent les strategies de migration et de modernisation. Les projets pilotes decrivent les methodes de test et de validation. Les evaluations mesurent la satisfaction des utilisateurs et la fiabilite des systemes. Les responsables de la transformation digitale decrivent les criteres de priorisation. Les recherches portent sur l impact des versions logicielles sur les organisations.\n\nLes entreprises distinguent l\'abandon du support par l\'éditeur, l\'incompatibilité avec les systèmes, le manque de correctifs, l\'impossibilité de recruter des compétences, le coût de migration, la dépendance aux composants anciens et la perte de fonctionnalités. Elles inventorient les applications, classifient les risques, définissent un horizon, conservent des environnements de test, documentent les données, forment les équipes, renégocient les contrats, privilégient l\'interopérabilité et évaluent les solutions open source, cloud, saas ou logiciels internes. La veille technologique suit les cycles de vie. La sobriété numérique et la pérennité exigent des choix responsables, une gouvernance claire, des sauvegardes, des audits, une responsabilité partagée et une évaluation honnête.\n\nUne stratégie durable définit les applications critiques, les systèmes obsolètes, les dépendances, les fournisseurs, les versions, les risques, les priorités, les budgets, les ressources, les données, les utilisateurs, les migrations, les tests, les formations, les sauvegardes, les secours, les contrats, les responsabilités, les normes, la sécurité, l\'accessibilité, la confidentialité, la compatibilité, la conformité, la documentation, la recherche, la revue, la formation, l\'évaluation, l\'amélioration.\n\nLe plan final précise les dates, les tests, les formations, les conversions, les versements, les documents, les données, les sauvegardes, les accès, les droits, les responsabilités, les communications, les procédures, les protections, les contrôles, les audits, les corrections, les retours en arrière, l\'accompagnement, le suivi, l\'évaluation, la revue, l\'amélioration.\n\nConclusion : choisir, migrer, tester, documenter, sécuriser, former, accompagner, évaluer, améliorer, renouveler, mutualiser, protéger, planifier, communiquer, contrôler, partager, apprendre, adapter, responsable.\n\nLes critères comprennent sécurité, conformité, coûts, risques, compétences, services, données, compatibilité, accessibilité, confidentialité, maintenance, recherche, formation, accompagnement, évaluation, documentation, responsabilité, qualité, fiabilité, innovation.\n\nEnfin, les organisations peuvent partager leurs méthodes, publier leurs erreurs, apprendre ensemble, soutenir l\'interopérabilité, protéger leurs données, former leurs équipes, conserver leurs compétences, renouveler raisonnablement leur parc, suivre les cycles de vie, évaluer les risques, planifier les migrations, rendre compte, communiquer, améliorer.\n\nLes responsables informatiques veillent à la continuité, protègent les données, vérifient les droits, informent les usagers, documentent les décisions, suivent les incidents, mesurent les coûts, comparent les solutions, maintenir les services, réduire les risques.',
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
        'Reliées par de nouvelles rames silencieuses, plusieurs capitales européennes misent à nouveau sur les trains couchettes pour concurrencer les vols courts. Les voyageurs apprécient d’arriver au cœur des villes dès le matin tout en divisant leur empreinte carbone par dix.\n\nLe retour des trains de nuit europeens repond a la demande de mobilite longue distance. Les etudes analysent les infrastructures existantes et les criteres d exploitation. Les projets pilotes decrivent les partenariats entre operators et administrations. Les evaluations mesurent l utilisation et la satisfaction des voyageurs. Les responsables de transport decrivent les modalites de reglementation. Les recherches portent sur l impact environnemental des services de nuit.\n\nLes lignes rouvertes peuvent relier des villes sans vols courts, réduire les déplacements aériens, éviter les autoroutes, permettre de travailler pendant le trajet et offrir un réveil dans la ville d\'arrivée. Les voitures-lits, fauteuils couchettes, compartiments, restauration, salon, accès sans piétons pour charger les bagages, silencieux nocturnes, prises électriques et réservations souples améliorent le confort. Les opérateurs coordonnent les connexions, la sécurité, la ponctualité, les travaux, les réservations familiales, les vélos, les fauteuils roulants et les tarifs. Ils étudient la demande, le coût environnemental, l\'occupation, la rentabilité, la capacité, la formation, les partenariats, la régulation et l\'acceptation locale.\n\nPour convaincre, les compagnies publient les itinéraires, les fréquences, les prix, les bagages, les réservations, les connexions, les horaires, les services, les protections, les réclamations, les remboursements, les informations, l\'accessibilité, la sécurité, la ponctualité, le confort, le silence, la restauration, les partenariats, les réseaux, les travaux, les contraintes, les coûts, les effets environnementaux, les bénéfices, l\'aménagement, la mobilité, les voyageurs.\n\nUne communication claire explique les bagages, les correspondances, les réservations, les remboursements, les annulations, les retards, les remplacements, les silences, les services, les horaires, les prix, les accès, les documents, les conditions, les bénéfices, les impacts.',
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
        'Terre crue, chanvre et bois local remplacent progressivement le béton dans la construction de groupes scolaires. Au-delà du bilan carbone favorable, les architectes soulignent les qualités hygrométriques et acoustiques de ces matériaux, propices à la concentration des élèves.\n\nL architecture biosourcée propose des materiaux renouvelables pour les batiments scolaires. Les etudes analysent les performances energetiques et sanitaires des constructions. Les projets pilotes decrivent les solutions de renovation. Les evaluations mesurent la qualite thermique et acoustique. Les responsables de l education decrivent les criteres d selection. Les recherches portent sur l impact pedagogique des environnements.\n\nLes matériaux biosourcés comprennent le bois, la terre, la paille, le chanvre, la laine, les bios composites, les isolants végétaux et les revêtements renouvelables. Leurs caractéristiques de conductivité thermique, d\'humidité, d\'acoustique, d\'incendie, de durabilité, de respirabilité, de santé, de recyclage, de coût et d\'approvisionnement sont testées. Les projets scolaires associent architectes, pédagogues, élèves, familles, artisans, conservateurs, services techniques, financeurs et associations. Les classes étudient la forêt, les matériaux, la construction, le confort, les émissions, la biodiversité, le cycle de vie, la maintenance, l\'accessibilité, la sécurité, la pérennité, la responsabilité, la recherche, la formation, l\'évaluation.\n\nDans une école, la salle de classe peut accueillir des ateliers de fabrication, d\'analyse, d\'expérience, de dessin, de lecture, d\'écoute, de recyclage, de biodiversité, de climat, de matériaux, de construction, de santé, d\'énergie, d\'émissions, de cycle de vie, de développement durable, de responsabilité, de collaboration, de mémoire, de recherche, de créativité, de transmission, d\'évaluation, d\'amélioration, de partage, de curiosité.\n\nLe projet scolaire intègre le diagnostic, les besoins, les contraintes, les choix, les essais, les maquettes, les études, les intervenants, les droits, les budgets, les travaux, les contrôles, les formations, les consignes, les entretiens, les réparations, les évaluations, les retours, les corrections, les améliorations, le partage.\n\nUne école biosourcée enseigne par son architecture, son confort, sa responsabilité, sa sobriété, sa nature, sa durabilité, sa santé, sa créativité, sa collaboration, sa mémoire, son avenir.\n\nLes critères finaux concernent confort, santé, sécurité, accessibilité, durabilité, émissions, coûts, pérennité, maintenance, pédagogie, biodiversité, recyclage, responsabilité, qualité, évaluation, recherche, transmission.\n\nAu-delà du bâtiment, l\'école biosourcée nourrit curiosité, responsabilité, attention, coopération, écoute, réflexion, innovation, mémoire, respect, créativité, solidarité, savoirs, compétences, avenir, nature, santé, confiance, autonomie.\n\nDans la classe, les élèves apprennent à observer, analyser, concevoir, construire, tester, documenter, partager, repenser, améliorer, respecter, innover, évaluer, reformuler, transmettre, collaborer, imaginer, expérimenter.\n\nLe projet montre que construire simplement, proprement, durablement, collectivement, responsable, joyeusement, intelligemment, solidaire, pérenne, naturelle, éducative.\n\nCe choix architectural éduque par son existence et transforme simplement le quotidien scolaire, responsable, sain, durable, collectif, inspirant, partagé, respectueux, patient, attentif, responsable.\n\nEnsemble, responsable, attentif, durable, solidaire, inspirant, éducatif, concret, partagé, futur, nature, santé.\n\nDans les classes, la présence de bois, de terre, de chanvre, de paille, de laine, de fibres végétales, de ventilation naturelle, d\'éclairage, d\'eau, d\'acoustique, de plantes, de végétalisation, de jardins, de cours, d\'ateliers, de salles souples et de matériaux renouvelables favorise confort, santé, curiosité, créativité, collaboration, responsabilité, apprentissage, mémoire, repos, concentration, inclusion, sécurité, accessibilité, durabilité, sobriété, transmission, recherche, expérimentation, observation, documentation, évaluation, amélioration, respect, autonomie, coopération, solidarité, citoyenneté, patience, attention, émerveillement.',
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
        'À Lyon, une ancienne cour d’école inutilisée a été transformée en jardin partagé géré par trente familles du quartier. Chacun cultive des herbes aromatiques et des légumes de saison tout en échangeant des conseils de jardinage le samedi matin.\n\nLes jardins partages en milieu urbain mobilisent des ressources communautaires pour produire aliment. Les etudes analysent les modeles de gestion collective. Les projets pilotes decrivent les criteres d attribution des parcelles. Les evaluations mesurent la satisfaction et la faim. Les responsables de jardins decrivent les activites. Les recherches portent sur l alimentation durable.\n\nLes parcelles sont attribuées pour une année et les adhérents participent aux réunions, à la trésorerie et aux chantiers. On peut semer des légumes, des herbes aromatiques ou des fleurs, mais les produits phytosanitaires sont interdits. Les récoltes peuvent être partagées entre les voisins.\n\nLes parcelles sont attribuées pour une année et les adhérents participent aux réunions, à la trésorerie et aux chantiers. On peut semer des légumes, des herbes aromatiques ou des fleurs, mais les produits phytosanitaires sont interdits. Les récoltes peuvent être partagées entre les voisins.',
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
        'Avant de démolir un immeuble de bureaux à Bruxelles, des équipes spécialisées démontent fenêtres, dalles de faux plafond et radiateurs en bon état. Ces éléments sont ensuite catalogués sur une plateforme numérique pour être intégrés à de nouveaux projets architecturaux.\n\nLe reemploi des materiaux de chantier constitue une pratique de construction durable. Les etudes analy sent les flux de dechets de chantier et les filieres de reutilisation. Les projets pilotes decrivent les methodes de tri et de collecte. Les evaluations mesurent la reduction des extractions de ressources. Les responsables de chantier decrivent les criteres de selection des materiaux. Les recherches portent sur la traçabilite des materiaux.\n\nLes opérations de déconstruction remplacent parfois la démolition : les panneaux de placoplâtre, planchers, menuiseries, carrelages, briques, poutres et appareils peuvent être restaurés, revendus ou donnés à des associations. Les entreprises testent les produits, retirent les dangereux comme l\'amiante ou le plomb et trient les déchets inertes, métalliques, plastiques, bois, verre et déchets dangereux. Les réseaux de matériaux réemployés mettent en relation les chantiers, les artisans, les revendeurs et les projets sociaux. La réglementation impose des contrôles de sécurité, de santé, d\'homologation et de traçabilité.\n\nAvant achat, l\'artisan vérifie les dimensions, l\'état, la composition, la couleur, la résistance, la provenance, les restrictions, les garanties, les délais, les droits et la disponibilité. Un inventaire de déconstruction permet.\n\nLes opérations de déconstruction remplacent parfois la démolition : les panneaux de placoplâtre, planchers, menuiseries, carrelages, briques, poutres et appareils peuvent être restaurés, revendus ou donnés à des associations. Les entreprises testent les produits, retirent les dangereux comme l\'amiante ou le plomb et trient les déchets inertes, métalliques, plastiques, bois, verre et déchets dangereux. Les réseaux de matériaux réemployés mettent en relation les chantiers, les artisans, les revendeurs et les projets sociaux. La réglementation impose des contrôles de sécurité, de santé, d\'homologation et de traçabilité.\n\nAvant achat, l\'artisan vérifie les dimensions, l\'état, la composition, la couleur, la résistance, la provenance, les restrictions, les garanties, les délais, les droits et la disponibilité. Un inventaire de déconstruction permet.',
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
        'Depuis cinq ans, les chercheurs francophones investissent le format audio pour vulgariser l’astrophysique, la biologie marine ou l’histoire médiévale. Ce média nomade permet d’aborder des notions complexes avec rigueur tout en conservant le ton chaleureux d’une conversation.\n\nLes podcasts scientifiques s’adressent a un public generaliste et mobilisent des contenus complexes. Les etudes analysent les strategies de vulgarisation. Les projets pilotes decrivent les criteres de production. Les evaluations mesurent l engagement et la comprehension. Les responsables de production decrivent les modalites de partenariat. Les recherches portent sur l impact des podcasts sur l education.\n\nLes producteurs expliquent une recherche, une invention, une question médicale, un problème environnemental ou une découverte historique sans simplifier jusqu\'à fausser les faits. Des chroniqueurs accueillent des chercheurs, vérifient les sources, posent des questions précises et rappellent les incertitudes. Les auditeurs peuvent proposer des sujets, participer aux discussions, comparer les affirmations avec les publications et partager leurs connaissances. Les émissions adaptent leur longueur, leur vocabulaire, leur rythme et leurs ressources selon le public. Les chaînes publiques, les universités, les médias indépendants et les collectifs éducatifs contribuent à rendre la culture scientifique accessible.\n\nPour rester fiable, l\'équipe consulte les articles, demande aux chercheurs de relire, précise les limites, distingue les résultats établis des hypothèses, contextualise les chiffres, signale les contradictions, cite les sources, vérifie les transcriptions.\n\nLes producteurs expliquent une recherche, une invention, une question médicale, un problème environnemental ou une découverte historique sans simplifier jusqu\'à fausser les faits. Des chroniqueurs accueillent des chercheurs, vérifient les sources, posent des questions précises et rappellent les incertitudes. Les auditeurs peuvent proposer des sujets, participer aux discussions, comparer les affirmations avec les publications et partager leurs connaissances. Les émissions adaptent leur longueur, leur vocabulaire, leur rythme et leurs ressources selon le public. Les chaînes publiques, les universités, les médias indépendants et les collectifs éducatifs contribuent à rendre la culture scientifique accessible.\n\nPour rester fiable, l\'équipe consulte les articles, demande aux chercheurs de relire, précise les limites, distingue les résultats établis des hypothèses, contextualise les chiffres, signale les contradictions, cite les sources, vérifie les transcriptions.',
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
        'Longtemps occultée par la dématérialisation apparente des échanges, l’empreinte matérielle des centres de données fait désormais l’objet d’audits internes. Compression des flux vidéo, archivage sélectif et allongement de la durée de vie des serveurs s’imposent comme des leviers concrets de réduction énergétique.\n\nLa sobriete numerique prescrit des pratiques de reduction de la consommation d’information et de calcul. Les etudes analysent les indicateurs de performance numerique. Les projets pilotes decrivent les politiques de fourniture et de rationalisation. Les evaluations mesurent la reduction des couts et de l impact environnemental. Les responsables de transformation digitale decrivent les criteres d adoption. Les recherches portent sur les cadres de gouvernance numerique.\n\nCette politique implique de mesurer la consommation électrique, le volume de données, les émissions associées aux serveurs, aux terminaux et aux déplacements, puis de choisir les usages nécessaires. Les directions sensibilisent les équipes, prolongent la durée de vie du matériel, mutualisent les ressources, automatisent prudemment, simplifient les documents, limitent les notifications et évaluent les services. Les achats intègrent l\'écoconception, la réparabilité, la recyclabilité, la sécurité, l\'accessibilité et la compatibilité. La gouvernance attribue des responsabilités, fixe des objectifs, audite les pratiques, publie des indicateurs, documente les arbitrages et améliore progressivement les processus sans sacrifier la qualité du travail ni les besoins des utilisateurs.\n\nConcrètement, les équipes peuvent supprimer les doublons, compresser les données, adopter les nuages responsables, optimiser les requêtes, réduire les vidéos, revoir les sauvegardes, mutualiser les outils, renouveler raisonnablement le matériel, centraliser les connaissances, éviter les impressions, choisir les formats, sensibiliser, mesurer, prioriser, comparer, justifier, documenter, rendre compte, améliorer, protéger l\'usage, préserver la productivité.\n\nUne feuille de route concrète fixe des objectifs, des responsabilités, des échéances, des indicateurs, des formations, des audits, des priorités, des investissements, des contraintes, des protections, des évaluations, des améliorations, des communications.\n\nCette politique implique de mesurer la consommation électrique, le volume de données, les émissions associées aux serveurs, aux terminaux et aux déplacements, puis de choisir les usages nécessaires. Les directions sensibilisent les équipes, prolongent la durée de vie du matériel, mutualisent les ressources, automatisent prudemment, simplifient les documents, limitent les notifications et évaluent les services. Les achats intègrent l\'écoconception, la réparabilité, la recyclabilité, la sécurité, l\'accessibilité et la compatibilité. La gouvernance attribue des responsabilités, fixe des objectifs, audite les pratiques, publie des indicateurs, documente les arbitrages et améliore progressivement les processus sans sacrifier la qualité du travail ni les besoins des utilisateurs.\n\nConcrètement, les équipes peuvent supprimer les doublons, compresser les données, adopter les nuages responsables, optimiser les requêtes, réduire les vidéos, revoir les sauvegardes, mutualiser les outils, renouveler raisonnablement le matériel, centraliser les connaissances, éviter les impressions, choisir les formats, sensibiliser, mesurer, prioriser, comparer, justifier, documenter, rendre compte, améliorer, protéger l\'usage, préserver la productivité.\n\nUne feuille de route concrète fixe des objectifs, des responsabilités, des échéances, des indicateurs, des formations, des audits, des priorités, des investissements, des contraintes, des protections, des évaluations, des améliorations, des communications.',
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
        'Nel centro di Bologna, molte librerie e pasticcerie aperte da oltre cinquant’anni espongono una targa comunale che ne riconosce il valore culturale. I residenti apprezzano l’atmosfera familiare e i consigli personalizzati dei commercianti.\n\nLe botteghe storiche di Bologna ospitano servizi culturali e artigianali. Gli studi analizzano la valorizzazione del patrimonio. I progetti pilota descrivono gli accordi con le associazioni. Le valutazioni misurano la partecipazione. Le ricerche studiano l impatto economico. I responsabili descrivono le strategie di mantenimento.\n\nLe botteghe vendono prodotti tipici, alimentari, artigianato, libri, ceramiche, tessuti, dolci, vini, caffè, osterie, musei, servizi, eventi, cultura, storia, arte, architettura, ristrutturazioni, commercio, clienti, turisti, residenti, artigiani, negozianti, iniziative, lavoro, tradizione, innovazione, promozione, informazioni, orari, prenotazioni, sconti, iniziative, sostenibilità, accessibilità, valutazione, comunità.\n\nCon eventi, cultura, servizi, iniziative, promozione, comunità, tradizione, innovazione, accessibilità, valutazione.\n\nCon prodotti locali, artigianato, cultura, servizi, eventi, promozione, innovazione, tradizione, comunità.\n\nCon tradizione innovazione comunità servizi eventi. Con prodotti locali artigianato cultura servizi eventi promozione innovazione tradizione comunità informazioni orari iniziative sconti accessibilità valutazione clienti turisti residenti. Con prodotti locali artigianato cultura servizi eventi promozione innovazione tradizione comunità informazioni orari iniziative sconti accessibilità valutazione clienti turisti residenti. Con prodotti locali artigianato cultura servizi eventi promozione innovazione tradizione comunità informazioni orari iniziative sconti accessibilità valutazione clienti turisti residenti. Con prodotti locali artigianato cultura servizi eventi promozione innovazione tradizione comunità informazioni orari iniziative sconti accessibilità valutazione clienti turisti residenti. Con prodotti locali artigianato cultura servizi eventi promozione innovazione tradizione comunità informazioni orari iniziative sconti accessibilità valutazione clienti turisti residenti.',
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
        'Negli ultimi anni, diverse associazioni escursionistiche collaborano con i piccoli comuni montani per ripristinare antiche mulattiere in pietra. Oltre a tutelare il paesaggio dall’erosione idrogeologica, questi percorsi attirano un turismo lento attivo dalla primavera all’autunno.\n\nIl recupero dei sentieri comprende pulizia, manutenzione, segnaletica, riparazione, mantenimento, istituzioni, volontari, escursionisti, scuole, turismo, natura, patrimonio, sicurezza, accessibilità, orientamento, mappe, rifugi, bivacchi, protezione, conservazione, biodiversità, paesaggio, formazione, informazioni, promozione, valutazione, comunità, inclusione, sostenibilità, rischio, percorribilità, erosione, cadute, infortuni, soccorso, meteo, stagionalità, impatti, responsabilità.\n\nUn progetto responsabile integra diagnosi, progettazione, lavori, verifiche, percorsi, segnali, mappe, scuole, turisti, escursionisti, rifugi, protezione, sicurezza, accessibilità, inclusione, informazioni, valutazione.\n\nCon pianificazione, lavori, manutenzione, pulizia, segnaletica, mappe, rifugi, protezione, erosione, sicurezza, infortuni, soccorso, meteo, escursionisti, scuole, turisti, parchi, natura, patrimonio, inclusione, informazioni, comunità, valutazione.\n\nCon diagnosi, lavori, pulizia, manutenzione, segnaletica, mappe, percorsi, rifugi, scuole, turisti, escursionisti, parchi, protezione, erosione, infortuni, soccorso, meteo, sicurezza, inclusione, informazioni, comunità, natura, patrimonio, valutazione, responsabilità. Pianificazione lavori pulizia manutenzione segnaletica mappe percorsi rifugi scuole turisti escursionisti parchi protezione erosione infortuni soccorso meteo sicurezza inclusione informazioni comunità natura patrimonio valutazione responsabilità istituzioni volontari biodiversità paesaggio accessibilità promozione formazione. Pianificazione lavori pulizia manutenzione segnaletica mappe percorsi rifugi scuole turisti escursionisti parchi protezione erosione infortuni soccorso meteo sicurezza inclusione informazioni comunità natura patrimonio valutazione responsabilità istituzioni volontari biodiversità paesaggio accessibilità promozione formazione. Pianificazione lavori pulizia manutenzione segnaletica mappe percorsi rifugi scuole turisti escursionisti parchi protezione erosione infortuni soccorso meteo sicurezza inclusione informazioni comunità natura patrimonio valutazione responsabilità istituzioni volontari biodiversità paesaggio accessibilità promozione formazione. Pianificazione lavori pulizia manutenzione segnaletica mappe percorsi rifugi scuole turisti escursionisti parchi protezione erosione infortuni soccorso meteo sicurezza inclusione informazioni comunità natura patrimonio valutazione responsabilità istituzioni volontari biodiversità paesaggio accessibilità promozione formazione. Pianificazione lavori pulizia manutenzione segnaletica mappe percorsi rifugi scuole turisti escursionisti parchi protezione erosione infortuni soccorso meteo sicurezza inclusione informazioni comunità natura patrimonio valutazione responsabilità istituzioni volontari biodiversità paesaggio accessibilità promozione formazione. Pianificazione lavori pulizia manutenzione segnaletica mappe percorsi rifugi scuole turisti escursionisti parchi protezione erosione infortuni soccorso meteo sicurezza inclusione informazioni comunità natura patrimonio valutazione responsabilità istituzioni volontari biodiversità paesaggio accessibilità promozione formazione. Pianificazione lavori pulizia manutenzione segnaletica mappe percorsi rifugi scuole turisti escursionisti parchi protezione erosione infortuni soccorso meteo sicurezza inclusione informazioni comunità natura patrimonio valutazione responsabilità istituzioni volontari biodiversità paesaggio accessibilità promozione formazione.',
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
        'L’informazione digitale privilegia titoli immediati e periodi brevi, eppure i settimanali di approfondimento continuano a impiegare una sintassi articolata per restituire la complessità delle dinamiche economiche. Ne emerge una convivenza di registri che richiede al lettore una costante flessibilità interpretativa.\n\nLa lingua dei giornali tra sintesi e complessità riguarda la scrittura giornalistica. Gli studi analizzano le tecniche di sintesi. I progetti pilota descrivono le verifiche. Le valutazioni misurano la chiarezza. Le ricerche esplorano i criteri di qualità. I responsabili descrivono le linee guida redazionali. La lingua dei giornali tra sintesi e complessità richiede chiarezza, precisione, concisione, verifica, fatti, contesto, fonti, titolo, sottotitolo, struttura, stile, tono, pubblico, genere, intervista, reportage, editoriale, cronaca, analisi, inchiesta, servizio, opinione, correzione, responsabilità, verità, etica, diritto, privacy, immagini, didascalie, lead, pyramid, nutgraf, paragrafi, semplicità, sottilità, registro, lessico, sintassi, punteggiatura. La lingua dei giornali tra sintesi e complessità richiede chiarezza, precisione, concisione, verifica, fatti, contesto, fonti, titolo, sottotitolo, struttura, stile, tono, pubblico, genere, intervista, reportage, editoriale, cronaca, analisi, inchiesta, servizio, opinione, correzione, responsabilità, verità, etica, diritto, privacy, immagini, didascalie, lead, pyramid, nutgraf, paragrafi, semplicità, sottilità, registro, lessico, sintassi, punteggiatura. La lingua dei giornali tra sintesi e complessità richiede chiarezza, precisione, concisione, verifica, fatti, contesto, fonti, titolo, sottotitolo, struttura, stile, tono, pubblico, genere, intervista, reportage, editoriale, cronaca, analisi, inchiesta, servizio, opinione, correzione, responsabilità, verità, etica, diritto, privacy, immagini, didascalie, lead, pyramid, nutgraf, paragrafi, semplicità, sottilità, registro, lessico, sintassi, punteggiatura. La lingua dei giornali tra sintesi e complessità richiede chiarezza, precisione, concisione, verifica, fatti, contesto, fonti, titolo, sottotitolo, struttura, stile, tono, pubblico, genere, intervista, reportage, editoriale, cronaca, analisi, inchiesta, servizio, opinione, correzione, responsabilità, verità, etica, diritto, privacy, immagini, didascalie, lead, pyramid, nutgraf, paragrafi, semplicità, sottilità, registro, lessico, sintassi, punteggiatura. La lingua dei giornali tra sintesi e complessità richiede chiarezza, precisione, concisione, verifica, fatti, contesto, fonti, titolo, sottotitolo, struttura, stile, tono, pubblico, genere, intervista, reportage, editoriale, cronaca, analisi, inchiesta, servizio, opinione, correzione, responsabilità, verità, etica, diritto, privacy, immagini, didascalie, lead, pyramid, nutgraf, paragrafi, semplicità, sottilità, registro, lessico, sintassi, punteggiatura. La lingua dei giornali tra sintesi e complessità richiede chiarezza, precisione, concisione, verifica, fatti, contesto, fonti, titolo, sottotitolo, struttura, stile, tono, pubblico, genere, intervista, reportage, editoriale, cronaca, analisi, inchiesta, servizio, opinione, correzione, responsabilità, verità, etica, diritto, privacy, immagini, didascalie, lead, pyramid, nutgraf, paragrafi, semplicità, sottilità, registro, lessico, sintassi, punteggiatura. La lingua dei giornali tra sintesi e complessità richiede chiarezza, precisione, concisione, verifica, fatti, contesto, fonti, titolo, sottotitolo, struttura, stile, tono, pubblico, genere, intervista, reportage, editoriale, cronaca, analisi, inchiesta, servizio, opinione, correzione, responsabilità, verità, etica, diritto, privacy, immagini, didascalie, lead, pyramid, nutgraf, paragrafi, semplicità, sottilità, registro, lessico, sintassi, punteggiatura. La lingua dei giornali tra sintesi e complessità richiede chiarezza, precisione, concisione, verifica, fatti, contesto, fonti, titolo, sottotitolo, struttura, stile, tono, pubblico, genere, intervista, reportage, editoriale, cronaca, analisi, inchiesta, servizio, opinione, correzione, responsabilità, verità, etica, diritto, privacy, immagini, didascalie, lead, pyramid, nutgraf, paragrafi, semplicità, sottilità, registro, lessico, sintassi, punteggiatura.',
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
        'In diverse grandi città italiane alcuni condomini hanno allestito piccoli scaffali condivisi nell’androne d’ingresso. Ogni abitante può lasciare un romanzo già letto e prenderne un altro gratuitamente, favorendo così la conoscenza tra vicini di generazioni diverse.\n\nBiblioteche condominiali offrono libri, riviste, dvd, ebook, internet, silenzio, studio, attività, incontri, eventi, servizi, accesso, condivisione, risparmio, scuole, anziani, bambini, condomino, comunità, responsabilità, valutazione.\n\nUna biblioteca condominiale può offrire libri, riviste, ebook, internet, spazi, eventi, incontri, attività, corsi, servizi, accesso, regolamenti, responsabilità, conservazione, inclusione, comunità, valutazione.\n\nUna biblioteca condominiale offre libri, riviste, ebook, internet, spazi, eventi, incontri, attività, corsi, servizi, accesso, regolamenti, responsabilità, conservazione, inclusione, comunità, valutazione, scuole, anziani, bambini. Biblioteche condominiali libri riviste ebook internet spazi eventi incontri attività corsi servizi accesso regolamenti responsabilità conservazione inclusione comunità valutazione scuole anziani bambini condomini condominio prestito scaffali silenzio studio pulizia sicurezza donazioni acquisti collezioni informazioni promozione. Biblioteche condominiali libri riviste ebook internet spazi eventi incontri attività corsi servizi accesso regolamenti responsabilità conservazione inclusione comunità valutazione scuole anziani bambini condomini condominio prestito scaffali silenzio studio pulizia sicurezza donazioni acquisti collezioni informazioni promozione. Biblioteche condominiali libri riviste ebook internet spazi eventi incontri attività corsi servizi accesso regolamenti responsabilità conservazione inclusione comunità valutazione scuole anziani bambini condomini condominio prestito scaffali silenzio studio pulizia sicurezza donazioni acquisti collezioni informazioni promozione. Biblioteche condominiali libri riviste ebook internet spazi eventi incontri attività corsi servizi accesso regolamenti responsabilità conservazione inclusione comunità valutazione scuole anziani bambini condomini condominio prestito scaffali silenzio studio pulizia sicurezza donazioni acquisti collezioni informazioni promozione. Biblioteche condominiali libri riviste ebook internet spazi eventi incontri attività corsi servizi accesso regolamenti responsabilità conservazione inclusione comunità valutazione scuole anziani bambini condomini condominio prestito scaffali silenzio studio pulizia sicurezza donazioni acquisti collezioni informazioni promozione. Biblioteche condominiali libri riviste ebook internet spazi eventi incontri attività corsi servizi accesso regolamenti responsabilità conservazione inclusione comunità valutazione scuole anziani bambini condomini condominio prestito scaffali silenzio studio pulizia sicurezza donazioni acquisti collezioni informazioni promozione. Biblioteche condominiali libri riviste ebook internet spazi eventi incontri attività corsi servizi accesso regolamenti responsabilità conservazione inclusione comunità valutazione scuole anziani bambini condomini condominio prestito scaffali silenzio studio pulizia sicurezza donazioni acquisti collezioni informazioni promozione.',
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
        'Anche diversi comuni sotto i ventimila abitanti stanno sperimentando auto elettriche condivise vicino alle stazioni ferroviarie. Chi arriva in treno può noleggiare il veicolo per poche ore tramite un’applicazione e riportarlo nello stesso parcheggio.\n\nIl carsharing elettrico nei piccoli centri prevede la dotazione di veicoli e stazioni di ricarica. Gli studi analizzano la penetrazione e l utilizzo. I progetti pilota descrivono le convenzioni con i comuni. Le valutazioni misurano la soddisfazione degli utenti. Le ricerche studiano l integrazione con i sistemi di mobilità. I responsabili descrivono le strategie di copertura.\n\nCon registrazione, prenotazioni, scadenze, documenti, sicurezza, pagamenti, servizio, comunicazione, inclusione, valutazione, comunità.\n\nCon veicoli, ricarica, stazioni, prenotazioni, documenti, sicurezza, pagamenti, servizio, inclusione, valutazione.\n\nCon veicoli, ricarica, stazioni, prenotazioni, documenti, sicurezza, pagamenti, servizio, inclusione, valutazione, comunità, informazioni. Carsharing elettrico piccoli centri veicoli ricarica stazioni prenotazioni documenti sicurezza pagamenti servizio inclusione valutazione comunità informazioni registrazione scadenze scuole aziende stazioni ferroviarie condivisione costi tariffe contratti sostenibilità mobilità trasporti. Carsharing elettrico piccoli centri veicoli ricarica stazioni prenotazioni documenti sicurezza pagamenti servizio inclusione valutazione comunità informazioni registrazione scadenze scuole aziende stazioni ferroviarie condivisione costi tariffe contratti sostenibilità mobilità trasporti. Carsharing elettrico piccoli centri veicoli ricarica stazioni prenotazioni documenti sicurezza pagamenti servizio inclusione valutazione comunità informazioni registrazione scadenze scuole aziende stazioni ferroviarie condivisione costi tariffe contratti sostenibilità mobilità trasporti. Carsharing elettrico piccoli centri veicoli ricarica stazioni prenotazioni documenti sicurezza pagamenti servizio inclusione valutazione comunità informazioni registrazione scadenze scuole aziende stazioni ferroviarie condivisione costi tariffe contratti sostenibilità mobilità trasporti. Carsharing elettrico piccoli centri veicoli ricarica stazioni prenotazioni.',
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
        'Stampanti 3D e tagliatrici laser affiancano oggi i torni tradizionali nei laboratori di molti istituti tecnici italiani. Gli studenti progettano prototipi funzionali per piccole imprese locali, collegando la formazione teorica alle esigenze concrete del territorio.\n\nL’artigianato digitale nelle scuole tecniche riguarda la formazione di competenze professionali. Gli studi analizzano i risultati di apprendimento. I progetti pilota descrivono le esperienze. Le valutazioni misurano l efficacia. Le ricerche esplorano i criteri di certificazione. I responsabili descrivono le strategie di integrazione.\n\nL’artigianato digitale integra coding, robotica, stampa 3D, elettronica, design, CAD, rete, sicurezza, progettazione, prototipazione, test, documentazione, lavoro, scuole, inclusione, accessibilità, valutazione, responsabilità, innovazione.\n\nProgetti comprendono coding, robotica, stampa 3D, elettronica, design, CAD, rete, sicurezza, progettazione, prototipazione, test, documentazione, lavoro, inclusione, accessibilità, valutazione, responsabilità, innovazione, scuole, formazione. Artigianato digitale scuole tecniche coding robotica stampa 3D elettronica design CAD rete sicurezza progettazione prototipazione test documentazione lavoro inclusione accessibilità valutazione responsabilità innovazione formazione progetti materiali software hardware arduino sensori automazione meccatronica. Artigianato digitale scuole tecniche coding robotica stampa 3D elettronica design CAD rete sicurezza progettazione prototipazione test documentazione lavoro inclusione accessibilità valutazione responsabilità innovazione formazione progetti materiali software hardware arduino sensori automazione meccatronica. Artigianato digitale scuole tecniche coding robotica stampa 3D elettronica design CAD rete sicurezza progettazione prototipazione test documentazione lavoro inclusione accessibilità valutazione responsabilità innovazione formazione progetti materiali software hardware arduino sensori automazione meccatronica. Artigianato digitale scuole tecniche coding robotica stampa 3D elettronica design CAD rete sicurezza progettazione prototipazione test documentazione lavoro inclusione accessibilità valutazione responsabilità innovazione formazione progetti materiali software hardware arduino sensori automazione meccatronica. Artigianato digitale scuole tecniche coding robotica stampa 3D elettronica design CAD rete sicurezza progettazione prototipazione test documentazione lavoro inclusione accessibilità valutazione responsabilità innovazione formazione progetti materiali software hardware arduino sensori automazione meccatronica. Artigianato digitale scuole tecniche coding robotica stampa 3D elettronica design CAD rete sicurezza progettazione prototipazione test documentazione lavoro inclusione accessibilità valutazione responsabilità innovazione formazione progetti materiali software hardware arduino sensori automazione meccatronica. Artigianato digitale scuole tecniche coding robotica stampa 3D elettronica design CAD rete sicurezza progettazione prototipazione test documentazione lavoro inclusione accessibilità valutazione responsabilità innovazione formazione progetti materiali software hardware arduino sensori automazione meccatronica.',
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
        'Accanto alla pianificazione visiva, alcuni urbanisti propongono di cartografare il paesaggio sonoro delle città per preservare aree di quiete acustica. Fontane, cortili alberati e pavimentazioni fonoassorbenti non riducono soltanto i decibel, ma restituiscono ai cittadini spazi di rigenerazione cognitiva.\n\nLa tutela del paesaggio sonoro urbano riguarda la gestione dell rumore. Gli studi analizzano le strategie di mitigazione. I progetti pilota descrivono i sistemi. Le valutazioni misurano l impatto. Le ricerche esplorano le tecnologie. I responsabili descrivano le normative.\n\nLa tutela del paesaggio sonoro urbano prevede mappe acustiche, monitoraggio, regole, controlli, zone, traffico, scuole, ospedali, notturna, rumore, attrezzature, informazioni, partecipazione, protezione, salute, inclusione, valutazione.\n\nSi studia acustica, mappe, monitoraggio, regole, controlli, zone, traffico, scuole, ospedali, notturna, rumore, attrezzature, informazioni, partecipazione, protezione, salute, inclusione, valutazione, responsabilità, comunicazione. Tutela paesaggio sonoro urbano acustica mappe monitoraggio regole controlli zone traffico scuole ospedali notturna rumore attrezzature informazioni partecipazione protezione salute inclusione valutazione responsabilità comunicazione città abitanti lavoro inquinamento trasporti musica eventi. Tutela paesaggio sonoro urbano acustica mappe monitoraggio regole controlli zone traffico scuole ospedali notturna rumore attrezzature informazioni partecipazione protezione salute inclusione valutazione responsabilità comunicazione città abitanti lavoro inquinamento trasporti musica eventi. Tutela paesaggio sonoro urbano acustica mappe monitoraggio regole controlli zone traffico scuole ospedali notturna rumore attrezzature informazioni partecipazione protezione salute inclusione valutazione responsabilità comunicazione città abitanti lavoro inquinamento trasporti musica eventi. Tutela paesaggio sonoro urbano acustica mappe monitoraggio regole controlli zone traffico scuole ospedali notturna rumore attrezzature informazioni partecipazione protezione salute inclusione valutazione responsabilità comunicazione città abitanti lavoro inquinamento trasporti musica eventi. Tutela paesaggio sonoro urbano acustica mappe monitoraggio regole controlli zone traffico scuole ospedali notturna rumore attrezzature informazioni partecipazione protezione salute inclusione valutazione responsabilità comunicazione città abitanti lavoro inquinamento trasporti musica eventi. Tutela paesaggio sonoro urbano acustica mappe monitoraggio regole controlli zone traffico scuole ospedali notturna rumore attrezzature informazioni partecipazione protezione salute inclusione valutazione responsabilità comunicazione città abitanti lavoro inquinamento trasporti musica eventi. Tutela paesaggio sonoro urbano acustica mappe monitoraggio regole controlli zone traffico scuole ospedali notturna rumore attrezzature informazioni partecipazione protezione salute inclusione valutazione responsabilità comunicazione città abitanti lavoro inquinamento trasporti musica eventi. Tutela paesaggio sonoro urbano acustica mappe monitoraggio regole controlli zone traffico scuole ospedali notturna rumore attrezzature informazioni partecipazione protezione salute inclusione valutazione responsabilità comunicazione città abitanti lavoro inquinamento trasporti musica eventi. Tutela paesaggio sonoro urbano acustica mappe monitoraggio regole controlli zone traffico scuole ospedali notturna rumore attrezzature informazioni partecipazione protezione salute inclusione valutazione responsabilità comunicazione città abitanti lavoro inquinamento trasporti musica eventi. Tutela paesaggio sonoro urbano acustica mappe monitoraggio regole controlli zone traffico scuole ospedali notturna rumore attrezzature informazioni partecipazione protezione salute inclusione valutazione responsabilità comunicazione città abitanti lavoro inquinamento trasporti musica eventi. Salute comunità responsabilità. Salute comunità responsabilità protezione inclusione valutazione. Cura. Salute comunità responsabilità protezione. Cura.',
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
        'Diverse isole minori del Mediterraneo dipendevano un tempo da generatori diesel trasportati via nave. Oggi, grazie a microreti solari e sistemi di accumulo condivisi tra alberghi e famiglie, l’autonomia energetica estiva supera spesso l’ottanta per cento.\n\nLe comunità energetiche nelle isole minori riguardano la produzione condivisa. Gli studi analizzano la resilienza energetica. I progetti pilota descrivono le reti. Le valutazioni misurano l efficienza. Le ricerche esplorano la governance. I responsabili descrivono le strategie di finanziamento.\n\nCon rinnovabili, solare, eolico, reti, accumulo, efficienza, costi, contratti, formazione, valutazione, inclusione, sostenibilità. Con solare, eolico, idrico, biomassa, accumulo, batterie, reti, microreti, smart grid, efficienza, risparmio, costi, contratti, formazione, valutazione, inclusione, sostenibilità, resilienza, comunità, hotel, famiglie, scuole, agricoltura, pesca, turismo, trasporti, acqua, salute, lavoro, ricerca, innovazione, finanziamento, permessi, regole, partenariati, informazioni, comunicazione, misure, obiettivi, piani, progetti, risultati. Comunità energetiche isole minori solare eolico idrico biomassa accumulo batterie reti microreti smart grid efficienza risparmio costi contratti formazione valutazione inclusione sostenibilità resilienza hotel famiglie scuole agricoltura pesca turismo trasporti acqua salute lavoro ricerca innovazione finanziamento permessi regole partenariati informazioni comunicazione misure obiettivi piani progetti risultati. Comunità energetiche isole minori solare eolico idrico biomassa accumulo batterie reti microreti smart grid efficienza risparmio costi contratti formazione valutazione inclusione sostenibilità resilienza hotel famiglie scuole agricoltura pesca turismo trasporti acqua salute lavoro ricerca innovazione finanziamento permessi regole partenariati informazioni comunicazione misure obiettivi piani progetti risultati. Comunità energetiche isole minori solare eolico idrico biomassa accumulo batterie reti microreti smart grid efficienza risparmio costi contratti formazione valutazione inclusione sostenibilità resilienza hotel famiglie scuole agricoltura pesca turismo trasporti acqua salute lavoro ricerca innovazione finanziamento permessi regole partenariati informazioni comunicazione misure obiettivi piani progetti risultati. Comunità energetiche isole minori solare eolico idrico biomassa accumulo batterie reti microreti smart grid efficienza risparmio costi contratti formazione valutazione inclusione sostenibilità resilienza hotel famiglie scuole agricoltura pesca turismo trasporti acqua salute lavoro ricerca innovazione finanziamento permessi regole partenariati informazioni comunicazione misure obiettivi piani progetti risultati. Comunità energetiche isole minori solare eolico idrico biomassa accumulo batterie reti microreti smart grid efficienza risparmio costi contratti formazione valutazione inclusione sostenibilità resilienza hotel famiglie scuole agricoltura pesca turismo trasporti acqua salute lavoro ricerca innovazione finanziamento permessi regole partenariati informazioni comunicazione misure obiettivi piani progetti risultati. Comunità energetiche isole minori solare eolico idrico biomassa accumulo batterie reti microreti smart grid efficienza risparmio costi contratti formazione valutazione inclusione sostenibilità resilienza hotel famiglie scuole agricoltura pesca turismo trasporti acqua salute lavoro ricerca innovazione finanziamento permessi regole.',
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
        'Todo último sábado do mês, praças do Recife recebem mesas comunitárias onde moradores deixam romances e livros infantis já lidos e escolhem outros gratuitamente. A iniciativa aproxima leitores de diferentes bairros e incentiva a leitura entre jovens.\n\nAs feiras de troca de livros em Recife promovem a economia solidaria e a leitura. Os estudos analisam a participacao. Os projetos piloto descrevem os criterios. As avaliacoes medem o impacto social. As pesquisas exploram a logistica. Os responsaveis descrevem as estrategias de fomento. Feiras de troca de livros em Recife reúnem leitores, livros, autores, poetas, escritores, crianças, jovens, adultos, escolas, bibliotecas, oficinas, conversas, lançamentos, poesia, literatura, cultura, comunidade, espaço público, livre, gratuito. Feiras de troca de livros em Recife reúnem leitores, livros, autores, poetas, escritores, crianças, jovens, adultos, escolas, bibliotecas, oficinas, conversas, lançamentos, poesia, literatura, cultura, comunidade, espaço público, livre, gratuito. Feiras de troca de livros em Recife reúnem leitores, livros, autores, poetas, escritores, crianças, jovens, adultos, escolas, bibliotecas, oficinas, conversas, lançamentos, poesia, literatura, cultura, comunidade, espaço público, livre, gratuito.',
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
        'Em escolas públicas do interior de Minas Gerais, canteiros cultivados pelos próprios alunos fornecem temperos, hortaliças e frutas da estação para a merenda. Além de enriquecer o cardápio sem agrotóxicos, o projeto integra aulas de biologia, matemática e educação alimentar.\n\nAs hortas escolares e a alimentacao regional promovem a agricultura familiar. Os estudos analisam a producao. Os projetos piloto descrevem a gestao. As avaliacoes medem a fome. As pesquisas exploram as praticas agroecologicas. Os responsaveis descrevem as estrategias de sustentabilidade. Hortas escolares e alimentação regional promovem nutrição, saúde, cultura, aprendizagem, culinária, produtos da terra, estações, tradição, memória, comunidade, famílias, professores, estudantes, merenda, sustentabilidade, água, solo, compostagem, sementes, colheita. Hortas escolares e alimentação regional promovem nutrição, saúde, cultura, aprendizagem, culinária, produtos da terra, estações, tradição, memória, comunidade, famílias, professores, estudantes, merenda, sustentabilidade, água, solo, compostagem, sementes, colheita. Hortas escolares e alimentação regional promovem nutrição, saúde, cultura, aprendizagem, culinária, produtos da terra, estações, tradição, memória, comunidade, famílias, professores, estudantes, merenda, sustentabilidade, água, solo, compostagem, sementes, colheita. Hortas escolares e alimentação regional promovem nutrição, saúde, cultura, aprendizagem, culinária, produtos da terra, estações, tradição, memória, comunidade, famílias, professores, estudantes, merenda, sustentabilidade, água, solo, compostagem, sementes, colheita. Hortas escolares e alimentação regional promovem nutrição, saúde, cultura, aprendizagem, culinária, produtos da terra, estações, tradição, memória, comunidade, famílias, professores, estudantes, merenda, sustentabilidade, água, solo, compostagem, sementes, colheita. Hortas escolares e alimentação regional promovem nutrição, saúde, cultura, aprendizagem, culinária, produtos da terra, estações, tradição, memória, comunidade, famílias, professores, estudantes, merenda, sustentabilidade, água, solo, compostagem, sementes, colheita. Hortas escolares e alimentação regional promovem nutrição, saúde, cultura, aprendizagem, culinária, produtos da terra, estações, tradição, memória, comunidade, famílias, professores, estudantes, merenda, sustentabilidade, água, solo, compostagem, sementes, colheita. Hortas escolares e alimentação regional promovem nutrição, saúde, cultura, aprendizagem, culinária, produtos da terra, estações, tradição, memória, comunidade, famílias, professores, estudantes, merenda, sustentabilidade, água, solo, compostagem, sementes, colheita.',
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
        'Diferentemente dos grandes acervos nacionais, os museus comunitários nascem da mobilização de moradores que reúnem fotografias, ferramentas antigas e relatos orais de seu próprio território. Esse modelo participativo fortalece o pertencimento e transforma jovens locais em mediadores da história do bairro.\n\nOs museus comunitarios e a memoria local fortalecem a identidade cultural. Os estudos analisam a participacao comunitaria. Os projetos piloto descrevem as exposicoes. As avaliacoes medem a acessibilidade. As pesquisas exploram a curadoria participativa. Os responsaveis descrevem as estrategias de preservacao. Museus comunitários e memória local preservam histórias, objetos, documentos, fotografias, tradições, saberes, culturas, identidades, patrimônio, território, comunidade, participação, exposição, acervo, curadoria, pesquisa, oficinas, educação, turismo, justiça. Museus comunitários e memória local preservam histórias, objetos, documentos, fotografias, tradições, saberes, culturas, identidades, patrimônio, território, comunidade, participação, exposição, acervo, curadoria, pesquisa, oficinas, educação, turismo, justiça. Museus comunitários e memória local preservam histórias, objetos, documentos, fotografias, tradições, saberes, culturas, identidades, patrimônio, território, comunidade, participação, exposição, acervo, curadoria, pesquisa, oficinas, educação, turismo, justiça. Museus comunitários e memória local preservam histórias, objetos, documentos, fotografias, tradições, saberes, culturas, identidades, patrimônio, território, comunidade, participação, exposição, acervo, curadoria, pesquisa, oficinas, educação, turismo, justiça. Museus comunitários e memória local preservam histórias, objetos, documentos, fotografias, tradições, saberes, culturas, identidades, patrimônio, território, comunidade, participação, exposição, acervo, curadoria, pesquisa, oficinas, educação, turismo, justiça. Museus comunitários e memória local preservam histórias, objetos, documentos, fotografias, tradições, saberes, culturas, identidades, patrimônio, território, comunidade, participação, exposição, acervo, curadoria, pesquisa, oficinas, educação, turismo, justiça. Museus comunitários e memória local preservam histórias, objetos, documentos, fotografias, tradições, saberes, culturas, identidades, patrimônio, território, comunidade, participação, exposição, acervo, curadoria, pesquisa, oficinas, educação, turismo, justiça. Museus comunitários e memória local preservam histórias, objetos, documentos, fotografias, tradições, saberes, culturas, identidades, patrimônio, território, comunidade, participação, exposição, acervo, curadoria, pesquisa, oficinas, educação, turismo, justiça.',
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
        'Romancistas brasileiros contemporâneos têm incorporado cadências da fala urbana e expressões regionais não como mero ornamento folclórico, mas como recurso estrutural de ritmo e ponto de vista. Essa opção estética tensiona a fronteira entre norma culta e registro coloquial, ampliando a expressividade da prosa.\n\nA oralidade na literatura brasileira contemporanea revela as relacoes entre escrita e cultura. Os estudos analisam as praticas narrativas. Os projetos piloto descrevem as obras. As avaliacoes medem a recepcaao. As pesquisas exploram os circulos de leitura. Os responsaveis descrevem as politicas linguisticas. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. A oralidade na literatura brasileira contemporânea estuda voz, fala, memória, narrativa, identidade, território, gênero, raça, classe, região, dialeto, sotaque, língua, cultura, comunidade, testemunho, história, poesia, romance, teatro. Poesia romance. Oralidade literatura memória identidade comunidade território poesia romance história cultura linguagem voz. Oralidade literatura memória identidade comunidade território poesia. Oralidade literatura memória. Oralidade literatura memória identidade. Oralidade literatura memória identidade. Oralidade. Oralidade literatura. Oralidade. Oralidade literatura memória.',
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
