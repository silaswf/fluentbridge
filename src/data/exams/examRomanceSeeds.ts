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
        'Desde hace dos décadas, los bibliobuses provinciales recorren aldeas de menos de trescientos habitantes llevando novelas, prensa diaria y tabletas con audiolibros. Para muchas personas mayores que viven solas, la visita quincenal del bibliotecario constituye tanto un acceso cultural como un punto de encuentro vecinal. Aunque el frío invernal y las carreteras estrechas dificultan algunos trayectos por la meseta castellana, estos vehículos rara vez suspenden su ruta programada. Cada parada dura entre treinta y sesenta minutos, tiempo suficiente para atender consultas con calma y renovar préstamos pendientes.\n\nEl interior de cada unidad está diseñado para aprovechar al máximo un espacio reducido. En sus estanterías conviven títulos de letra grande para lectores con dificultades visuales, manuales de historia comarcal, guías prácticas de jardinería y álbumes ilustrados para los pocos niños que residen en la zona. Además de gestionar préstamos en papel, el personal ayuda a descargar libros digitales, recomienda lecturas según los gustos de cada usuario y tramita peticiones especiales conectadas con las bibliotecas centrales de la provincia. De ese modo, cualquier vecino puede recibir en la siguiente ruta un ensayo reciente o una película clásica sin desplazarse a la capital.\n\nCuando el camión aparca junto a la plaza mayor, la rutina del pueblo cambia durante casi una hora. Los residentes se acercan con bolsas de tela para devolver ejemplares leídos, intercambian opiniones sobre los capítulos más emocionantes y aprovechan para conversar sobre asuntos cotidianos. En localidades donde ya cerraron la tienda tradicional, la escuela o la sucursal bancaria, esa cita cada quince días mantiene vivo el hábito de reunirse en el espacio público y combate el aislamiento.\n\nEn algunos municipios se organizan incluso pequeños clubes de lectura estacionales coordinados por el propio conductor y bibliotecario. Lejos de perder relevancia frente a los teléfonos inteligentes, los bibliobuses demuestran que la lectura compartida sigue fortaleciendo la cohesión social en la España rural. Su continuidad depende del apoyo estable de las diputaciones y de la dedicación cercana de quienes mantienen viva cada ruta.',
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
        'Lejos de ser etiquetas arbitrarias, los nombres de parajes y ríos conservan estratos lingüísticos de poblaciones que desaparecieron sin dejar crónicas escritas. El análisis etimológico comparado permite rastrear antiguas rutas de trashumancia y fronteras agrarias que ningún documento medieval llegó a cartografiar. En la península ibérica, lingüistas e historiadores recurren a esta disciplina para reconstruir contactos culturales que precedieron en varios siglos a los primeros archivos monásticos. Cada denominación geográfica funciona así como un testigo involuntario de desplazamientos humanos, pactos territoriales y formas pretéritas de nombrar el entorno natural.\n\nLa metodología toponímica exige cautela, pues la transmisión oral suele deformar las voces originales por analogía con palabras más familiares para los hablantes posteriores. Un investigador atento distingue entre hidrónimos muy antiguos, cuya estabilidad resiste incluso cambios profundos de población, y designaciones más recientes ligadas a oficios, cultivos o linajes señoriales. Cuando una raíz prerromana aparece combinada con un sufijo latino o un artículo árabe, el propio topónimo actúa como un corte estratigráfico que revela qué lenguas convivieron en un mismo valle y en qué orden se superpusieron. Descartar falsas etimologías populares obliga a cotejar las formas actuales con las variantes conservadas en escrituras notariales, apeos de tierras y libros de cuentas locales. Sin ese contraste documental, un término agrícola olvidado puede confundirse fácilmente con el nombre de un santo o de una antigua batalla. También resulta fundamental analizar la geografía física del lugar, puesto que muchas voces descriptivas solo cobran sentido cuando se observa la pendiente del terreno o la orientación respecto al viento dominante.\n\nAdemás de iluminar procesos migratorios, los nombres geográficos aportan datos valiosos sobre la transformación ecológica del territorio. Parajes hoy áridos o urbanizados aún conservan denominaciones alusivas a hayedos, humedales, acequias o pasos de ganado estacional. Al cruzar esa memoria verbal con registros polínicos, restos arqueológicos y fotografías aéreas de mediados del siglo XX, los equipos multidisciplinares logran datar la retracción de bosques autóctonos o identificar cauces fluviales alterados por la agricultura intensiva. Esta cartografía histórica resulta especialmente útil en proyectos actuales de restauración hidrográfica, prevención de inundaciones y recuperación de vías pecuarias. Allí donde los archivos administrativos callan, el nombre de una ladera suele explicar por qué el agua se estanca tras cada tormenta o qué especies arbóreas prosperaron antes de las repoblaciones modernas.\n\nSin embargo, este archivo vivo afronta hoy un riesgo inédito debido al despoblamiento acelerado de las comarcas rurales. Mientras los nombres de municipios y cumbres principales figuran en mapas oficiales, miles de microtopónimos referidos a senderos, fuentes, peñas y lindes de cultivo solo sobreviven en la memoria de los habitantes de mayor edad. Para evitar su desaparición silenciosa, diversas universidades e institutos locales graban entrevistas sobre el terreno y georreferencian cada voz en repositorios digitales abiertos. Escuchar la pronunciación exacta de pastores y labradores permite fijar matices fonéticos que la cartografía estándar suele regularizar en exceso. Asimismo, la colaboración con escuelas rurales ayuda a que las generaciones más jóvenes reconozcan el valor histórico de su propio entorno cotidiano. Documentar sistemáticamente esas denominaciones antes de que se pierdan resulta indispensable tanto para la historia de la lengua como para la gestión sostenible del paisaje.',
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
        'En varios barrios de Valencia, comunidades de propietarios han instalado placas fotovoltaicas compartidas en azoteas comunes. El excedente eléctrico diurno se compensa en la factura mensual de cada vivienda, lo que ha amortizado la inversión inicial en menos de seis años. Impulsadas por subvenciones municipales y trámites administrativos más ágiles, decenas de fincas residenciales han seguido este ejemplo durante los últimos veranos. Incluso edificios construidos en los años setenta han comprobado que sus terrazas planas ofrecen un potencial solar excelente cuando se orientan adecuadamente los paneles.\n\nEl funcionamiento cotidiano de estas pequeñas cooperativas vecinales destaca por su sencillez técnica. Tras aprobar el proyecto en junta, los residentes acuerdan coeficientes de reparto según el consumo habitual de cada piso y acceden a una aplicación móvil donde consultan cuánta energía limpia genera el edificio en tiempo real. Cuando las familias ponen en marcha la lavadora o el aire acondicionado durante las horas centrales del día, aprovechan directamente la electricidad producida sobre su propio tejado y reducen la dependencia de la red convencional. La parte que no se utiliza al instante se vierte al sistema y se descuenta luego en el recibo mensual de cada vecino mediante liquidaciones transparentes.\n\nMás allá del ahorro económico, la experiencia ha transformado la convivencia en bloques donde antes apenas existía trato entre puertas. Las reuniones para revisar el mantenimiento de los paneles, contratar seguros conjuntos o planificar mejoras de aislamiento térmico han fomentado acuerdos prácticos y una mayor conciencia ambiental. Asimismo, el consumo de proximidad disminuye las pérdidas de transporte eléctrico y ayuda a descongestionar las líneas urbanas durante las olas de calor estival.\n\nAunque todavía persisten obstáculos en inmuebles protegidos o en comunidades con escasa capacidad de ahorro previo, el autoconsumo colectivo gana terreno en las ciudades mediterráneas. Algunos ayuntamientos estudian ya ampliar el radio permitido para compartir energía con comercios de planta baja y colegios cercanos, consolidando un modelo accesible, rentable y participativo para todo el vecindario.',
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
        'Contra quienes auguraban la extinción de la lectura pausada, las revistas culturales digitales han revitalizado el ensayo de largo aliento. Lejos de competir con la inmediatez del titular, estos textos apuestan por una prosa reflexiva que exige contexto histórico y matices argumentativos. Al amparo de suscripciones directas y boletines editoriales independientes, miles de lectores dedican cada semana veinte o treinta minutos seguidos a piezas que exploran un problema con rigor y serenidad. Esta fidelidad demuestra que el entorno digital no impone necesariamente la brevedad superficial, sino que también puede sostener comunidades atentas al análisis demorado y al diálogo crítico.\n\nEste resurgimiento responde en buena medida al agotamiento que provoca la opinión apresurada de las redes sociales. Mientras la polémica instantánea tiende a reducir debates complejos a consignas binarias, el ensayo contemporáneo recupera la duda metódica y el contraste paciente de fuentes. Sus autores no escriben para zanjar una discusión en tres párrafos ni para halagar prejuicios previos, sino para acompañar al lector por los pliegues éticos, estéticos o políticos de una cuestión cuya respuesta rara vez admite fórmulas simples. En esa tradición heredada de la mejor prosa hispánica, la digresión controlada y el ejemplo concreto cumplen una función cognitiva esencial. Al evitar el tono sentencioso, el texto invita a pensar junto con quien escribe. Esta cercanía intelectual entronca con la gran tradición ensayística iberoamericana y europea, donde el rigor conceptual convive con la observación cotidiana y la sensibilidad estilística.\n\nEl soporte digital también ha liberado al género de las restricciones espaciales propias de los suplementos impresos tradicionales. Sin la tiranía de un número fijo de columnas, las publicaciones en línea permiten adaptar la extensión al peso real del tema e incorporar notas al pie discretas o enlaces a documentos primarios sin interrumpir el pulso literario. Algunas cabeceras añaden además versiones leídas en voz alta para acompañar trayectos largos, ampliando el alcance del texto sin alterar su arquitectura argumentativa. Cuando la edición cuida la tipografía y evita los reclamos publicitarios invasivos, la pantalla deja de funcionar como un escaparate nervioso y se convierte en un espacio propicio para la concentración. Asimismo, el intercambio respetuoso en foros reservados a suscriptores prolonga la vida útil de cada artículo mucho más allá de su semana de estreno, generando conversaciones sosegadas entre lectores de distintos países.\n\nPersiste, no obstante, la tentación de ceder ante las métricas de audiencia rápida y sacrificar la densidad analítica en favor del comentario coyuntural. Las revistas que logran consolidarse demuestran que el público no rechaza la complejidad, siempre que el estilo evite la pedantería académica y mantenga una voz clara. El equilibrio financiero tampoco resulta sencillo, pero las cuotas modestas de lectores comprometidos garantizan mayor independencia editorial que la publicidad programática. Cuando una redacción dispone de margen para encargar reportajes largos, verificar datos históricos y editar borradores con calma, la diferencia se percibe en cada párrafo. El vigor actual del ensayo confirma que la lectura lenta no ha desaparecido; simplemente busca refugio allí donde la calidad intelectual justifica el tiempo invertido.',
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
        'Cada domingo por la mañana, varios parques de Bogotá reciben a agricultores de municipios cercanos que venden frutas frescas, miel y café directamente sin intermediarios. Los compradores aprovechan para conversar sobre recetas tradicionales y apoyar la economía familiar del campo.\n\nDesde las siete en punto, las carpas blancas se llenan de aromas a hierbas aromáticas, queso campesino y pan recién horneado. Muchas familias del barrio llegan temprano con bolsas reutilizables para escoger mangos maduros, papas nativas, fresas dulces y flores cortadas el día anterior en fincas de Cundinamarca y Boyacá. Al tratar cara a cara con quienes cultivan la tierra, los clientes entienden mejor el esfuerzo detrás de cada cosecha y reciben consejos prácticos para conservar los alimentos durante toda la semana.\n\nAdemás de ofrecer precios justos para productores y compradores, estos mercados itinerantes fortalecen la vida comunitaria de la ciudad. Los organizadores rotan las sedes entre distintas localidades cada mes para que más vecinos puedan acercarse caminando, disfrutar de música en vivo, probar jugos naturales y descubrir productos regionales difíciles de encontrar en los supermercados convencionales. Antes de mediodía, muchos puestos ya han vendido casi toda su mercancía.',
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
        'Gracias a sus cielos despejados más de trescientas noches al año, el norte de Chile se ha convertido en referente mundial para la observación astronómica. Numerosas comunidades locales capacitan a guías certificados para ofrecer recorridos nocturnos que combinan ciencia moderna y cosmovisión andina. La elevada altitud y la extrema sequedad atmosférica del desierto de Atacama reducen la distorsión luminosa hasta niveles difíciles de hallar en otros continentes. Por esa razón, tanto investigadores internacionales como viajeros curiosos encuentran allí condiciones excepcionales para explorar el cielo austral.\n\nMientras los grandes observatorios internacionales operan en cumbres restringidas al trabajo científico, el astroturismo comunitario acerca el firmamento al público general en las afueras de San Pedro de Atacama y el valle del Elqui. Antes de comenzar la sesión, los guías reparten mantas térmicas, sirven infusiones calientes y piden a los asistentes apagar las pantallas de sus teléfonos para adaptar la vista a la oscuridad. En grupos reducidos, los visitantes observan cúmulos estelares, planetas y nebulosas mediante telescopios de alcance medio instalados lejos del resplandor urbano. Al mismo tiempo, los anfitriones explican cómo los pueblos atacameños interpretaron durante siglos las manchas oscuras de la Vía Láctea para anticipar lluvias, organizar siembras y cuidar el agua en un entorno árido.\n\nEste diálogo entre astronomía contemporánea y saberes ancestrales ha generado empleo especializado durante todo el año para jóvenes de la región. Muchos participantes completan cursos de óptica básica, divulgación científica, primeros auxilios e idiomas para atender a visitantes de todo el mundo sin abandonar sus pueblos de origen. De ese modo, la economía local reduce su dependencia exclusiva de la minería y diversifica sus ingresos.\n\nPara proteger ese recurso natural a largo plazo, los municipios aplican ordenanzas estrictas contra la contaminación lumínica. Regular el ángulo, la potencia y el tono cálido del alumbrado público permite preservar la oscuridad nocturna, facilitar el trabajo de los observatorios y garantizar un modelo turístico respetuoso con el frágil ecosistema desértico.',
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
        'En regiones montañosas donde la señal de internet móvil aún es intermitente, las emisoras comunitarias continúan siendo el canal más fiable para difundir alertas meteorológicas, precios agrícolas y campañas de vacunación. Los propios vecinos producen los programas en lenguas locales y español. Con un transmisor modesto alimentado por placas solares, una radio de alcance comarcal logra cubrir valles enteros que las grandes redes comerciales suelen dejar sin cobertura por su baja rentabilidad.\n\nLa programación diaria nace directamente de las necesidades prácticas de cada municipio. A primera hora de la mañana, los docentes anuncian cambios de horario escolar cuando las lluvias bloquean los caminos rurales, mientras los pequeños productores comparan cotizaciones de grano o café antes de salir hacia la feria semanal. Los centros de salud envían asimismo recordatorios sobre jornadas médicas, fechas de vacunación infantil y prevención estacional para que las familias de veredas apartadas organicen sus traslados con tiempo. Por la tarde, jóvenes voluntarios graban entrevistas con personas mayores para conservar relatos orales, recetas medicinales y repertorios musicales que rara vez aparecen en los medios nacionales.\n\nEmitir los contenidos informativos en las lenguas originarias de la zona cumple una función social decisiva. Al escuchar avisos sanitarios o instrucciones de emergencia en su idioma materno, las familias comprenden los detalles con exactitud y participan con mayor confianza en las asambleas locales. Además, los talleres de locución, guion y mantenimiento técnico ofrecen a los adolescentes una formación práctica que fortalece el arraigo comunitario y despierta vocaciones comunicativas en pueblos con pocas salidas laborales.\n\nEl sostenimiento de estas radios se apoya en pequeñas cuotas vecinales, rifas solidarias y convenios transparentes con ayuntamientos o cooperativas agrarias. Cuando una tormenta interrumpe el suministro eléctrico, sus baterías de respaldo permiten mantener informada a toda la población sin interrupciones prolongadas. Lejos de quedar desplazadas por las plataformas digitales, demuestran que la tecnología más eficaz es aquella que responde a la realidad geográfica y cultural de su audiencia.',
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
        'Antes de la climatización mecánica, las viviendas tradicionales del altiplano y del Mediterráneo regulaban la temperatura mediante muros de gran inercia térmica, patios interiores sombreados y ventilación cruzada nocturna. Hoy, numerosos estudios de arquitectura recuperan estos principios pasivos para reducir la demanda energética urbana. Este giro no obedece a una nostalgia estética, sino a la urgencia de adaptar ciudades densas a olas de calor cada vez más prolongadas y costosas. Frente al aumento sostenido del consumo eléctrico estival, mirar hacia el repertorio constructivo tradicional ofrece soluciones probadas durante siglos.\n\nLa eficacia de la arquitectura vernácula descansa en una lectura precisa de los materiales disponibles y del microclima local. Los muros gruesos de adobe, tapial o piedra absorben lentamente la radiación solar durante las horas de mayor insolación y liberan ese calor acumulado cuando desciende la temperatura nocturna, evitando oscilaciones bruscas en el interior. Este desfase térmico amortigua los picos de calor vespertinos sin consumir un solo kilovatio. En el altiplano andino, esa misma masa térmica retiene el calor diurno durante las heladas de madrugada. En las costas mediterráneas, en cambio, los patios con vegetación, pérgolas y pequeñas láminas de agua refrescan el aire por evaporación antes de impulsarlo a través de estancias estrechas y ventanas estratégicamente orientadas. Al caer la tarde, la apertura de huecos opuestos aprovecha las brisas marinas para disipar el calor acumulado durante la jornada laboral.\n\nFrente a la homogeneidad de las torres acristaladas exportadas a climas muy dispares, que atrapan energía térmica y exigen refrigeración continua, el diseño bioclimático contemporáneo reinterpreta aquellas soluciones ancestrales con herramientas actuales. Aleros profundos, celosías móviles, fachadas encaladas de alta reflectancia y cubiertas ventiladas se combinan hoy con simulaciones digitales de asoleamiento y aislamientos naturales de alto rendimiento, como el corcho expandido o la fibra de madera. De este modo, el edificio deja de comportarse como una cápsula hermética dependiente de la red eléctrica y pasa a dialogar con los vientos dominantes, la orientación solar y el ciclo de las estaciones. Incluso en rehabilitaciones de bloques urbanos construidos sin criterios climáticos, añadir sombreado exterior y vegetación caduca reduce de forma apreciable la temperatura interior durante julio y agosto.\n\nLa adopción masiva de estos criterios enfrenta todavía trabas normativas, ya que muchos códigos técnicos fueron redactados pensando casi exclusivamente en el hormigón armado y en equipos mecánicos estandarizados. A ello se suma la escasez de mano de obra especializada en técnicas de tierra compactada o morteros de cal transpirables, cuyo aprendizaje quedó relegado durante décadas en numerosas escuelas de arquitectura e ingeniería. Superar esa brecha formativa requiere certificar ensayos de durabilidad en laboratorio y actualizar los pliegos de contratación pública para que valoren el ahorro pasivo a lo largo de todo el ciclo de vida del inmueble. No obstante, recientes promociones de vivienda pública, bibliotecas de barrio y centros escolares demuestran que integrar sabiduría constructiva tradicional e ingeniería moderna reduce drásticamente el consumo eléctrico en horas punta, disminuye la huella de carbono de la obra y mejora el confort acústico y térmico de sus habitantes. Lejos de representar un retroceso técnico, esta síntesis marca una vía realista hacia ciudades más resilientes.',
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
        'Dans plusieurs collèges de Nantes, les élèves choisissent désormais entre une « petite faim » et une « grande faim » au moment du service. En adaptant les portions à l’appétit réel des jeunes et en compostant les épluchures sur place, les établissements ont réduit leurs déchets alimentaires de quarante pour cent. Cette démarche concrète s’inscrit dans un programme municipal destiné à sensibiliser les adolescents à la valeur des ressources agricoles et au respect du travail quotidien des équipes de cuisine.\n\nAvant la mise en place de ce dispositif, des plateaux presque intacts finissaient chaque midi à la poubelle, notamment lorsque les accompagnements dépassaient les besoins de certains collégiens pressés de rejoindre la cour de récréation. Les cuisiniers ont donc réorganisé la ligne de self avec des repères visuels simples afin que chacun annonce librement la quantité souhaitée, tout en gardant la possibilité de revenir chercher un supplément de légumes ou de féculents. Parallèlement, une table de partage recueille les fruits frais, les morceaux de pain non touchés et les yaourts encore fermés pour les élèves qui souhaitent compléter leur déjeuner ou prendre une collation l’après-midi. Des ambassadeurs volontaires, formés au tri dès la classe de sixième, rappellent également les bons gestes près des bacs de récupération et proposent des recettes anti-gaspillage aux familles.\n\nPour renforcer la prise de conscience collective, des pesées hebdomadaires affichent dans le réfectoire le volume exact de nourriture jetée chaque jour, transformant l’objectif écologique en défi commun entre classes. Les économies réalisées sur l’achat de denrées auparavant gaspillées permettent aux gestionnaires d’intégrer davantage de produits locaux, de saison et issus de l’agriculture biologique sans augmenter le tarif payé par les familles. Quant au compost mûr obtenu derrière les bâtiments grâce aux restes végétaux, il sert désormais à nourrir les carrés du potager pédagogique entretenu tout au long de l’année par les professeurs de sciences et leurs élèves.',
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
        'Si l’usure matérielle explique le renouvellement d’une part des terminaux numériques, l’arrêt prématuré des mises à jour de sécurité contraint bien souvent les utilisateurs à remplacer des appareils encore fonctionnels. Plusieurs juristes plaident désormais pour un droit à la maintenance logicielle prolongée afin de freiner un gaspillage technologique aussi coûteux pour les ménages que néfaste pour l’environnement et la souveraineté des consommateurs.\n\nContrairement à une panne mécanique soudaine, cette forme d’obsolescence s’installe de manière progressive et presque silencieuse. Au bout de deux ou trois ans seulement après la commercialisation d’un modèle, certains fabricants cessent de publier les correctifs indispensables pour protéger les téléphones, les tablettes ou les téléviseurs connectés contre les failles informatiques connues. Rapidement, les applications bancaires refusent de s’ouvrir pour des raisons de conformité, les navigateurs signalent des risques d’intrusion et la fluidité générale se dégrade après des mises à niveau devenues trop lourdes pour des processeurs pourtant robustes. Privé d’une interface fiable pour ses démarches administratives ou professionnelles quotidiennes, l’acheteur se retrouve ainsi poussé vers un appareil neuf alors que la batterie, l’écran tactile et les capteurs photo de son équipement conservent toutes leurs capacités d’origine.\n\nLes répercussions de ce cycle de remplacement accéléré pèsent lourdement sur les ressources minérales et sur les budgets publics ou associatifs. Produire sans cesse de nouveaux terminaux exige l’extraction intensive de métaux critiques, consomme d’importants volumes d’eau industrielle et génère des montagnes de déchets électroniques encore mal recyclés à l’échelle mondiale. De surcroît, les filières de reconditionnement peinent à revendre à bas prix des tablettes parfaitement propres lorsque les éditeurs d’applications ne garantissent plus leur compatibilité avec d’anciennes versions du système. Par ailleurs, les établissements scolaires, les collectivités locales et les petites entreprises doivent régulièrement renouveler des parcs informatiques entiers non pas par défaillance physique, mais parce que la fin du suivi logiciel rend leurs postes incompatibles avec les normes actuelles de protection des données et expose leurs réseaux internes à des cyberattaques évitables.\n\nFace à ce constat préoccupant, les spécialistes du droit de la consommation et du numérique proposent de dissocier clairement la garantie matérielle de la durée légale d’assistance logicielle. Ils suggèrent d’imposer aux constructeurs un engagement minimal de sept à dix ans pour les correctifs de sécurité essentiels, tout en distinguant ces patchs vitaux des ajouts fonctionnels superflus qui alourdissent inutilement la mémoire des appareils anciens. Ces obligations s’accompagneraient d’une information transparente dès l’achat, indiquant de manière lisible en rayon comme en ligne la date exacte de fin de suivi prévue pour chaque référence vendue. Plusieurs chercheurs et associations recommandent également d’obliger les éditeurs à libérer les pilotes techniques ou le code source lorsque le suivi commercial s’achève. Cette ouverture permettrait à des communautés indépendantes ou à des réparateurs agréés de maintenir ces machines en service de façon sûre, démontrant que la durabilité numérique dépend avant tout de choix réglementaires clairs.',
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
        'Reliées par de nouvelles rames silencieuses, plusieurs capitales européennes misent à nouveau sur les trains couchettes pour concurrencer les vols courts. Les voyageurs apprécient d’arriver au cœur des villes dès le matin tout en divisant leur empreinte carbone par dix. Longtemps reléguées au second plan par l’essor des compagnies aériennes à bas coût, ces liaisons nocturnes connaissent aujourd’hui un regain d’intérêt remarquable auprès d’un public varié, sensible au confort comme aux enjeux climatiques.\n\nPour répondre aux attentes d’une clientèle exigeante, les opérateurs ferroviaires ont profondément repensé l’aménagement intérieur des voitures. Loin de l’image spartiate et bruyante des anciens wagons des années quatre-vingt, les compartiments récents proposent une isolation phonique soignée, des liseuses individuelles, des prises électriques, un accès sans fil fiable et parfois de petits cabinets de toilette privés. Des espaces sécurisés permettent également d’embarquer des vélos ou des bagages encombrants sans frais cachés ni procédures compliquées. Pour les familles avec enfants comme pour les cadres en déplacement professionnel, embarquer en soirée après le dîner permet d’économiser une nuit d’hôtel coûteuse, de profiter d’un trajet reposant et d’éviter les contrôles interminables ainsi que les transferts vers des aéroports situés loin des centres urbains.\n\nMalgré l’enthousiasme des usagers et des taux de remplissage souvent élevés durant les fins de semaine et les vacances scolaires, l’extension du réseau se heurte encore à de lourdes contraintes opérationnelles. La traversée de plusieurs frontières oblige fréquemment à changer de locomotive, à s’adapter à des systèmes de signalisation nationaux incompatibles et à négocier des créneaux horaires avec les chantiers de maintenance effectués la nuit sur les voies. Les défenseurs du rail soulignent donc que seule une meilleure coordination européenne des horaires, accompagnée d’une baisse des péages d’infrastructure, d’une billetterie unifiée et d’achats groupés de matériel roulant, permettra à ces services nocturnes d’offrir des tarifs accessibles toute l’année.',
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
        'Terre crue, chanvre et bois local remplacent progressivement le béton dans la construction de groupes scolaires. Au-delà du bilan carbone favorable, les architectes soulignent les qualités hygrométriques et acoustiques de ces matériaux, propices à la concentration des élèves. Cette évolution marque un tournant notable dans la commande publique, longtemps dominée par des procédés industriels standardisés et par la recherche exclusive de chantiers rapides.\n\nDans les salles de classe traditionnelles aux parois lisses, vitrées et fortement minérales, la réverbération sonore amplifie rapidement le frottement des chaises et le brouhaha des conversations, générant une fatigue vocale chez les enseignants comme une tension nerveuse chez les enfants. Les enduits épais en terre crue et les panneaux de fibres végétales absorbent au contraire une grande partie des ondes acoustiques tout en régulant naturellement le taux d’humidité ambiant. Lors des épisodes de chaleur intense de juin ou de septembre, ces parois respirantes et massives retardent la montée de la température intérieure pendant plusieurs heures sans recourir systématiquement à une climatisation coûteuse et bruyante. Des relevés menés dans plusieurs écoles rénovées confirment un air moins sec en hiver, une meilleure stabilité thermique nocturne et une nette baisse des maux de tête signalés en fin de journée. De plus, le choix de bois massif non traité et d’isolants biosourcés limite nettement l’émission de composés organiques volatils dans l’air respiré chaque jour par les plus jeunes.\n\nL’adoption de ces filières transforme également le tissu économique des territoires ruraux et périurbains environnants. En privilégiant le bois issu de forêts gérées durablement à quelques dizaines de kilomètres du chantier ou la paille pressée récoltée par des exploitations voisines, les collectivités soutiennent des charpentiers, des scieries familiales et des artisans qualifiés plutôt que des importations lointaines. Cette proximité réduit aussi le trafic de poids lourds autour des quartiers résidentiels pendant la durée des travaux. Certes, le coût initial des études d’ingénierie et de la mise en œuvre peut paraître légèrement supérieur à celui d’un bâtiment classique en béton préfabriqué. Toutefois, l’analyse financière menée sur quarante ans démontre que la sobriété énergétique et la facilité de rénovation compensent largement cet écart budgétaire.\n\nCe renouveau architectural exige néanmoins une adaptation rigoureuse des méthodes de chantier et de gestion quotidienne. Les maîtres d’œuvre doivent protéger soigneusement les matériaux sensibles à la pluie durant le montage, valider des essais stricts de résistance au feu et former les agents municipaux à des gestes d’entretien compatibles avec des enduits naturels. Il convient aussi de planifier les récoltes agricoles et le séchage du bois bien en amont du calendrier scolaire afin d’éviter tout retard de livraison. Lorsque les poutres apparentes, les briques de terre compressée ou les murs en pisé restent visibles dans les préaux et les bibliothèques, l’architecture de l’école devient elle-même un outil pédagogique concret qui relie les élèves aux ressources de leur région et éveille leur attention aux métiers manuels.',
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
        'À Lyon, une ancienne cour d’école inutilisée a été transformée en jardin partagé géré par trente familles du quartier. Chacun cultive des herbes aromatiques et des légumes de saison tout en échangeant des conseils de jardinage le samedi matin. Ce projet citoyen a redonné vie à un grand espace bitumé qui restait fermé au public depuis plusieurs années.\n\nPour faciliter les débuts des habitants, la mairie a installé des bacs en bois surélevés, un récupérateur d’eau de pluie et un petit abri destiné au rangement des outils communs. Les locataires qui ne possèdent ni balcon ni terrasse peuvent ainsi semer des radis, récolter des tomates cerises ou entretenir quelques pieds de basilic et de menthe fraîche. Les jardiniers les plus expérimentés guident volontiers les débutants dans le choix des plantes résistantes et adaptées au climat urbain.\n\nAu fil des mois, ce lieu de culture est devenu un véritable point de rencontre entre générations. Retraités, jeunes parents et étudiants se croisent autour des plates-bandes, organisent parfois des goûters simples avec les récoltes du jour et préparent ensemble la fête conviviale du printemps.',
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
        'Avant de démolir un immeuble de bureaux à Bruxelles, des équipes spécialisées démontent fenêtres, dalles de faux plafond et radiateurs en bon état. Ces éléments sont ensuite catalogués sur une plateforme numérique pour être intégrés à de nouveaux projets architecturaux.\n\nLongtemps, le secteur du bâtiment a privilégié la démolition rapide à la pelle mécanique, envoyant des tonnes de gravats, de bois et de métaux vers des centres d’enfouissement. Face au coût croissant des matières premières et aux objectifs européens de réduction des déchets, la déconstruction sélective s’impose peu à peu comme une alternative réaliste et rentable. Chaque composant récupéré est soigneusement mesuré, photographié puis évalué par des techniciens afin de vérifier qu’il répond toujours aux normes actuelles de sécurité, de résistance mécanique et d’isolation thermique. Lorsque cela s’avère nécessaire, certains éléments subissent un nettoyage approfondi ou une remise en conformité électrique avant d’être proposés à la vente.\n\nPour les architectes, travailler à partir de matériaux de réemploi modifie profondément la manière de concevoir un édifice. Plutôt que de dessiner d’abord les plans dans l’abstrait et de commander ensuite des pièces neuves sur mesure, il faut composer avec les stocks réellement disponibles au moment du chantier. Ce changement de méthode demande une anticipation plus fine, une grande souplesse de conception ainsi que des espaces de stockage temporaires en périphérie urbaine, car les calendriers de démontage et de reconstruction coïncident rarement. Les maîtres d’ouvrage doivent également accepter une part d’imprévu dans le choix des finitions.\n\nMalgré ces contraintes logistiques, les pouvoirs publics encouragent activement cette filière en finançant des formations destinées aux ouvriers du bâtiment et en récompensant les projets exemplaires dans les marchés publics. Au-delà de l’importante économie d’énergie grise liée à la fabrication du verre, du béton ou de l’acier, le réemploi valorise des matériaux robustes qui conservent parfois un cachet architectural difficile à reproduire aujourd’hui. À Bruxelles comme dans d’autres métropoles européennes, plusieurs bâtiments publics rénovés prouvent déjà que l’économie circulaire peut s’appliquer à grande échelle sans sacrifier l’esthétique.',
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
        'Depuis cinq ans, les chercheurs francophones investissent le format audio pour vulgariser l’astrophysique, la biologie marine ou l’histoire médiévale. Ce média nomade permet d’aborder des notions complexes avec rigueur tout en conservant le ton chaleureux d’une conversation.\n\nContrairement aux conférences académiques ou aux revues spécialisées, le podcast accompagne les auditeurs dans leurs déplacements quotidiens, pendant une promenade en forêt ou lors des tâches ménagères. Libérés de la contrainte visuelle des diapositives et des graphiques, les intervenants prennent le temps de dérouler un raisonnement étape par étape, de contextualiser leurs hypothèses et de recourir à des images parlantes issues du quotidien. Les questions posées par l’animateur reflètent souvent les interrogations légitimes du grand public, ce qui évite un jargon trop hermétique sans jamais sacrifier la précision scientifique ni céder au sensationnalisme.\n\nDe nombreux laboratoires universitaires soutiennent désormais ces initiatives éditoriales, car ils y voient un moyen efficace de tisser un lien direct avec les citoyens et d’éveiller la curiosité des jeunes générations. Certains épisodes donnent longuement la parole à des doctorants, à des archivistes ou à des techniciens de terrain, montrant ainsi les coulisses concrètes de la recherche, ses hésitations méthodologiques, ses impasses et ses découvertes inattendues. Cette proximité humaine contribue largement à démystifier le monde scientifique, parfois perçu comme distant ou inaccessible. Les enseignants du secondaire intègrent d’ailleurs volontiers certains extraits sonores dans leurs cours pour illustrer un thème du programme.\n\nToutefois, la production d’émissions de qualité exige un investissement considérable en préparation documentaire, en enregistrement et en montage sonore. Faute de financements pérennes ou de reconnaissance institutionnelle dans leur carrière, beaucoup d’universitaires réalisent encore ces épisodes sur leur temps libre, avec un matériel modeste. Malgré cette limite bien réelle, la richesse croissante des catalogues francophones confirme que l’écoute attentive et approfondie conserve toute sa place à l’ère de la consommation rapide et des vidéos courtes sur les réseaux sociaux.',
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
        'Longtemps occultée par la dématérialisation apparente des échanges, l’empreinte matérielle des centres de données fait désormais l’objet d’audits internes. Compression des flux vidéo, archivage sélectif et allongement de la durée de vie des serveurs s’imposent comme des leviers concrets de réduction énergétique.\n\nDans l’imaginaire collectif, le stockage en ligne évoque un nuage impalpable, affranchi des contraintes physiques et géographiques. En réalité, chaque requête formulée par un salarié mobilise des infrastructures industrielles extrêmement lourdes : fermes de serveurs refroidies à grands renforts d’eau douce et d’électricité, réseaux de câbles sous-marins et terminaux renouvelés à un rythme soutenu. Les directions des systèmes d’information découvrent ainsi, chiffres à l’appui, que la fabrication des équipements concentre une large part des émissions totales d’une entreprise, bien avant leur consommation électrique quotidienne en phase d’utilisation. L’extraction des métaux rares nécessaires aux composants électroniques, ainsi que leur acheminement sur plusieurs continents, accentue encore ce bilan environnemental caché. Dès lors, porter la durée d’utilisation d’un ordinateur portable ou d’un serveur de trois à cinq ou six ans devient une décision stratégique majeure. Cette prolongation s’accompagne idéalement d’une politique systématique de réparation, de mise à niveau modulaire et de reconditionnement en interne, afin d’éviter la mise au rebut prématurée de machines encore parfaitement fonctionnelles.\n\nAu-delà du matériel, les audits révèlent une accumulation silencieuse de données redondantes, temporaires ou obsolètes, conservées par défaut sur plusieurs espaces partagés et répliquées automatiquement dans différents centres d’hébergement. La mise en place d’une gouvernance stricte des données permet de trier régulièrement les archives, de limiter les copies automatiques inutiles et d’adapter la définition des visioconférences aux besoins réels de la réunion, en désactivant par exemple la caméra lors des simples présentations de documents. Parallèlement, les équipes de développement sont encouragées à pratiquer l’écoconception logicielle : alléger le code source, optimiser les requêtes vers les bases de données, réduire le poids des interfaces graphiques et supprimer les fonctionnalités énergivores rarement utilisées par les salariés. Même le choix des prestataires d’hébergement évolue, puisque les entreprises scrutent désormais l’efficacité énergétique des salles informatiques et la provenance renouvelable de l’électricité consommée.\n\nCette transition écologique se heurte néanmoins à des injonctions parfois contradictoires au sein même des organisations. D’un côté, les dirigeants affichent des objectifs ambitieux de neutralité carbone dans leurs rapports annuels ; de l’autre, ils déploient massivement des outils d’intelligence artificielle générative, des assistants automatisés et des plateformes collaboratives en continu qui exigent une puissance de calcul considérable. Les responsables de la cybersécurité rappellent également que la conservation prolongée de journaux d’activité et la multiplication des sauvegardes redondantes demeurent indispensables pour prévenir les pannes graves ou les cyberattaques par rançongiciel. Face à ces tensions techniques et budgétaires, plusieurs grands groupes expérimentent désormais des quotas de stockage par service, forment leurs collaborateurs aux usages raisonnés dès leur arrivée et intègrent des critères de durabilité contraignants dans leurs appels d’offres technologiques. Ces initiatives montrent que la sobriété numérique ne consiste pas à renoncer au progrès technique, mais à arbitrer lucidement entre utilité professionnelle réelle, résilience opérationnelle et confort numérique superflu.',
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
        'Nel centro di Bologna, molte librerie e pasticcerie aperte da oltre cinquant’anni espongono una targa comunale che ne riconosce il valore culturale e la lunga tradizione. I residenti apprezzano l’atmosfera familiare e i consigli personalizzati dei commercianti, che conoscono spesso i gusti dei clienti abituali da diverse generazioni.\n\nPasseggiando sotto i portici storici, è facile notare vetrine curate con legno antico, insegne dipinte a mano e ricette tramandate con passione in famiglia. A differenza dei grandi centri commerciali della periferia, queste attività offrono un punto d’incontro quotidiano e rassicurante per tutto il quartiere. Gli anziani si fermano a scambiare qualche parola al mattino, mentre gli studenti universitari chiedono suggerimenti su un romanzo o si concedono una pausa golosa tra una lezione e l’altra.\n\nNegli ultimi anni l’aumento degli affitti e la concorrenza del commercio elettronico hanno messo in seria difficoltà diversi negozi tradizionali. Per evitare che scompaiano, il comune e le associazioni cittadine promuovono iniziative di sostegno, itinerari tematici con visite guidate e utili agevolazioni fiscali per chi mantiene l’insegna originale. Proteggere queste botteghe storiche significa difendere non solo un prezioso patrimonio architettonico, ma anche la vitalità sociale e l’identità autentica della città.',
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
        'Negli ultimi anni, diverse associazioni escursionistiche collaborano attivamente con i piccoli comuni montani per ripristinare antiche mulattiere in pietra lungo le vallate alpine. Oltre a tutelare il paesaggio dall’erosione idrogeologica, questi percorsi recuperati attirano un turismo lento attivo dalla primavera all’autunno, capace di distribuire i visitatori in modo più equilibrato sul territorio.\n\nPer secoli queste vie lastricate hanno collegato i villaggi di fondovalle agli alpeggi d’alta quota, consentendo il trasporto di legname, formaggi e provviste essenziali anche nei mesi più umidi. Con l’abbandono progressivo delle terre alte e la costruzione delle moderne strade asfaltate, molti tratti erano stati invasi dalla boscaglia o gravemente danneggiati dalle piogge intense. Il lavoro paziente dei volontari e degli artigiani locali consiste nel ripulire la vegetazione infestante, ricostruire i muretti a secco con pietre del luogo e ripristinare le canalette trasversali di scolo. Proprio questi piccoli canali svolgono una funzione decisiva nel convogliare l’acqua piovana fuori dal tracciato senza provocare pericolosi smottamenti lungo i pendii.\n\nLa riscoperta della rete sentieristica produce effetti positivi e duraturi anche sull’economia dei borghi più isolati, spesso segnati dallo spopolamento giovanile. Gli escursionisti che percorrono itinerari di più giorni cercano ospitalità in piccoli rifugi a conduzione familiare, acquistano prodotti tipici nei caseifici locali e si fermano nelle osterie dei paesi attraversati. A differenza del turismo sciistico invernale, concentrato in pochi mesi e ormai fortemente dipendente dall’innevamento artificiale, la stagione escursionistica si estende per gran parte dell’anno e richiede infrastrutture molto meno invasive per l’ecosistema.\n\nPer rendere sostenibile questo afflusso crescente, le amministrazioni comunali investono in segnaletica uniforme, mappe digitali consultabili senza rete mobile e campagne informative di educazione ambientale. I visitatori vengono invitati a non uscire dal tracciato segnalato, a riportare a valle i propri rifiuti e a rispettare il lavoro quotidiano dei pastori e dei malgari. In questo modo, la manutenzione costante di un’infrastruttura storica diventa uno strumento concreto per salvaguardare insieme la fragilità dell’ambiente alpino e la vitalità delle comunità residenti.',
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
        'L’informazione digitale privilegia titoli immediati e periodi brevi, eppure i settimanali di approfondimento continuano a impiegare una sintassi articolata per restituire la complessità delle dinamiche economiche e sociali. Ne emerge una convivenza di registri che richiede al lettore una costante flessibilità interpretativa, spingendolo a passare in pochi istanti dalla sintesi fulminea delle notifiche sullo schermo al ragionamento disteso e documentato dell’articolo d’analisi.\n\nQuesta trasformazione stilistica non dipende soltanto dal formato tecnologico, ma riflette un mutamento profondo nei tempi e nelle abitudini della lettura pubblica. Sulle testate online, progettate per catturare l’attenzione in un flusso continuo e competitivo di aggiornamenti, prevalgono la frase nominale, la coordinazione serrata e una struttura a piramide rovesciata che colloca la notizia essenziale già nelle prime righe. Il linguaggio diventa rapido, incisivo ed emotivo, orientato spesso a favorire il commento impulsivo e la condivisione immediata sui social network. Al contrario, le riviste periodiche e gli inserti culturali rivendicano la necessità della pausa critica e della distanza analitica. Attraverso subordinate concessive, nessi causali espliciti e un lessico specialistico accuratamente calibrato, il giornalista può distinguere con chiarezza tra ipotesi e dati verificati, illustrare i rapporti di forza tra istituzioni e mostrare le contraddizioni interne di una riforma senza ridurla a uno slogan semplicistico.\n\nTuttavia, sarebbe ingenuo tracciare un confine rigido tra una scrittura digitale superficiale e una carta stampata invariabilmente rigorosa. Molti quotidiani tradizionali hanno ormai adottato formule editoriali ibride, integrando nella propria offerta web lunghi reportage multimediali che uniscono analisi approfondite, infografiche interattive, archivi consultabili e testimonianze dirette raccolte sul campo. Allo stesso tempo, anche numerose edizioni cartacee hanno alleggerito l’impaginazione tradizionale, introducendo sommari a punti, box esplicativi e interviste dal taglio colloquiale per non scoraggiare i lettori più giovani o meno avvezzi alla prosa saggistica. Il vero discrimine qualitativo non risiede dunque nel supporto fisico né nella lunghezza meccanica del periodo, bensì nella chiarezza argomentativa, nella verifica rigorosa dei fatti e nella trasparenza delle fonti citate. Un testo breve può risultare impeccabile sul piano informativo, così come una prosa eccessivamente contorta rischia talvolta di mascherare l’assenza di dati solidi dietro una patina di falsa autorevolezza accademica.\n\nPer i cittadini esposti ogni giorno a una pluralità così vasta e disomogenea di stimoli linguistici, l’educazione alla lettura critica assume un valore civico primario. Comprendere l’intenzione comunicativa di un titolo sensazionalistico, riconoscere l’ironia sottile di un commento editoriale o seguire il filo logico di un saggio sulle politiche industriali europee sono competenze distinte ma profondamente complementari. Nelle scuole superiori e nelle università cresce pertanto l’attenzione didattica verso il confronto diretto tra articoli dedicati al medesimo evento in testate di orientamento politico e formato editoriale differenti. Analizzare come la scelta di un verbo, l’uso prudente del condizionale, l’omissione di un contesto storico o la collocazione di una cifra modifichino la percezione del pubblico aiuta gli studenti a diventare lettori consapevoli e autonomi. In un ecosistema mediatico veloce e frammentato, saper abitare con disinvoltura tanto l’urgenza della cronaca quanto la lentezza della riflessione resta la migliore garanzia di un dibattito democratico maturo.',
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
        'In diverse grandi città italiane alcuni condomini hanno allestito piccoli scaffali condivisi nell’androne d’ingresso. Ogni abitante può lasciare un romanzo già letto e prenderne un altro gratuitamente, favorendo così la conoscenza tra vicini di generazioni diverse. Quella che nasce come una semplice soluzione pratica contro l’accumulo di volumi sugli scaffali domestici si trasforma presto in uno spazio di socialità spontanea.\n\nL’organizzazione richiede poche regole essenziali, spesso concordate durante una breve riunione di condominio o tramite un avviso affisso in bacheca. Un residente volontario si occupa di verificare che lo scaffale rimanga ordinato e che vengano depositati soltanto libri in buone condizioni, evitando vecchi cataloghi pubblicitari o manuali scolastici troppo rovinati. Col passare dei mesi la raccolta si arricchisce di generi molto diversi: gialli, saggi storici, libri illustrati per bambini e guide di viaggio. Accanto ai volumi compaiono talvolta piccoli biglietti scritti a mano con un commento discreto sulla trama o sul piacere della lettura.\n\nIl valore più sorprendente dell’iniziativa riguarda la qualità delle relazioni quotidiane all’interno dello stabile. In contesti urbani dove spesso ci si incrocia appena sulle scale con un saluto frettoloso, un libro lasciato nell’atrio diventa un pretesto naturale per avviare una conversazione sincera. Un pensionato appassionato di storia scopre di avere gusti simili a quelli di una studentessa appena trasferita, mentre i genitori scambiano racconti per l’infanzia con altre famiglie del palazzo. Anche gli inquilini temporanei si sentono subito più accolti quando trovano un angolo curato e aperto a tutti.\n\nDal punto di vista pratico ed ecologico, la biblioteca condominiale promuove un modello concreto di economia circolare a costo quasi zero. Ogni volume circola tra più lettori prima di invecchiare in cantina, riducendo gli acquisti impulsivi e valorizzando il riuso culturale. Alcuni palazzi organizzano persino incontri stagionali in cortile per scambiare opinioni sui testi più letti, dimostrando che basta un mobile di recupero per restituire calore umano alla vita di quartiere.',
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
        'Anche diversi comuni sotto i ventimila abitanti stanno sperimentando auto elettriche condivise vicino alle stazioni ferroviarie. Chi arriva in treno può noleggiare il veicolo per poche ore tramite un’applicazione sullo smartphone e riportarlo nello stesso parcheggio prima di ripartire. Questa formula semplice offre una soluzione pratica e conveniente dove gli autobus locali passano di rado, soprattutto nelle ore serali o nei giorni festivi.\n\nIl funzionamento del servizio è pensato per essere chiaro e intuitivo anche per chi lo utilizza per la prima volta. Dopo una breve registrazione con la patente di guida e un metodo di pagamento digitale, l’utente prenota l’auto disponibile sulla mappa e sblocca le portiere direttamente dal telefono. Le colonnine di ricarica installate negli stalli riservati garantiscono che le batterie siano sempre pronte per il viaggiatore successivo senza costi aggiuntivi o lunghe attese.\n\nPer i residenti, il carsharing rappresenta un modo economico per evitare l’acquisto e la manutenzione di una seconda auto familiare usata solo per commissioni occasionali. Allo stesso tempo, i turisti che scelgono il treno possono visitare facilmente borghi vicini, aziende agricole o sentieri naturalistici nei dintorni. Riducendo il traffico e il rumore nei centri storici, queste piccole flotte elettriche migliorano l’aria e rendono i paesi più moderni e accessibili.',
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
        'Stampanti 3D e tagliatrici laser affiancano oggi i torni tradizionali nei laboratori di molti istituti tecnici italiani. Gli studenti progettano prototipi funzionali per piccole imprese locali, collegando la formazione teorica alle esigenze concrete del territorio. Invece di esercitarsi soltanto su pezzi standardizzati privi di una reale applicazione, le classi affrontano commesse autentiche che richiedono precisione esecutiva, rispetto rigoroso delle scadenze e confronto diretto con chi lavora ogni giorno in produzione. Questo cambio di prospettiva trasforma l’ora di laboratorio in un’esperienza molto simile a quella di uno studio tecnico professionale, abituando i ragazzi a ragionare sui costi dei materiali e sulla riparabilità dei componenti.\n\nIl percorso inizia quasi sempre con una visita in officina, durante la quale i titolari di falegnamerie, carpenterie metalliche o aziende agricole descrivono un problema pratico da risolvere. Tornati a scuola, i ragazzi analizzano i vincoli meccanici, elaborano i modelli tridimensionali con software di progettazione assistita e verificano ingombri e tolleranze attraverso rapide stampe in plastica biodegradabile. Quando il disegno risponde alle misure concordate, gli stessi studenti preparano il ciclo di lavorazione sulle macchine utensili convenzionali per fresare o tornire il componente definitivo in alluminio, ottone o legno massello. Anche le tagliatrici laser vengono impiegate per realizzare sagome di controllo, staffe di fissaggio e guarnizioni su misura in tempi brevissimi.\n\nQuesta integrazione tra fabbricazione digitale e lavorazione meccanica classica produce vantaggi evidenti per tutti gli attori coinvolti. I docenti osservano un netto aumento della motivazione, perché ogni errore di calcolo diventa subito visibile sul banco di prova e spinge il gruppo a correggere il progetto con spirito critico. Le piccole imprese locali, dal canto loro, ottengono componenti personalizzati e verifiche preliminari a costi sostenibili, senza dover rivolgersi a costosi centri di ricerca esterni. Infine, i diplomati entrano nel mondo del lavoro già abituati a muoversi con sicurezza tra disegno digitale, manualità tradizionale e lavoro di squadra.',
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
        'Accanto alla pianificazione visiva, alcuni urbanisti propongono di cartografare il paesaggio sonoro delle città per preservare aree di quiete acustica. Fontane, cortili alberati e pavimentazioni fonoassorbenti non riducono soltanto i decibel, ma restituiscono ai cittadini spazi di rigenerazione cognitiva. Per decenni, infatti, il governo del territorio ha considerato la dimensione uditiva esclusivamente come un problema tecnico legato al traffico veicolare, intervenendo a posteriori con barriere fonoisolanti o limiti orari. Questo approccio puramente difensivo ha però ignorato che una città vivibile non si definisce soltanto per l’assenza di frastuono patologico, bensì per l’equilibrio qualitativo tra suoni naturali, voci umane e rumori meccanici. Studiare l’acustica urbana significa quindi progettare la qualità dell’esperienza quotidiana fin dalle prime fasi del disegno di un quartiere.\n\nLa mappatura del paesaggio sonoro supera la semplice rilevazione strumentale della pressione acustica espressa in decibel medi. Accanto alle centraline fisse e ai fonometri portatili distribuiti nei diversi rioni, i ricercatori organizzano passeggiate d’ascolto guidate e somministrano questionari percettivi ai residenti di età e professioni differenti. Due ambienti con identico livello sonoro possono infatti suscitare reazioni opposte a seconda della sorgente che prevale e della sua prevedibilità nel tempo. Un ronzio industriale continuo a bassa frequenza risulta spesso logorante e ansiogeno, mentre il mormorio regolare dell’acqua, il fruscio delle foglie o il chiacchiericcio distante di un mercato rionale conferiscono vitalità a una piazza senza affaticare chi la attraversa. Proprio questa distinzione tra rumore invasivo e suono identitario orienta le scelte progettuali più raffinate.\n\nSulla base di queste mappe dettagliate, diverse amministrazioni europee stanno integrando la tutela acustica nei piani regolatori, proprio come avviene per il verde pubblico o per i beni monumentali. Gli interventi più efficaci combinano soluzioni ingegneristiche e disegno architettonico: l’impiego di asfalti porosi lungo le arterie di scorrimento abbatte il rumore di rotolamento degli pneumatici, mentre la disposizione a corte chiusa degli edifici protegge i giardini interni dalle onde sonore provenienti dalle strade principali. Nei parchi cittadini, l’installazione strategica di fontane a cascata e la piantumazione di siepi dense non bloccano fisicamente tutto il traffico, ma contribuiscono a mascherare le frequenze più sgradevoli, creando microclimi uditivi in cui torna possibile conversare a bassa voce, leggere su una panchina o ascoltare il canto degli uccelli.\n\nLe ricadute di queste scelte vanno ben oltre il comfort immediato e investono direttamente la salute pubblica e la coesione sociale. Numerosi studi epidemiologici indicano che l’esposizione cronica al rumore ambientale mantiene elevati i livelli di cortisolo, frammenta l’attenzione involontaria e compromette la qualità del riposo notturno perfino negli individui convinti di essersi ormai assuefatti al traffico. Garantire in ogni quartiere isole di calma acustica raggiungibili a piedi significa allora democratizzare l’accesso alla rigenerazione cognitiva, offrendo anche a chi vive in appartamenti piccoli o affacciati su viali trafficati un rifugio gratuito dove recuperare lucidità mentale, rallentare il ritmo della giornata e riscoprire una relazione più serena con lo spazio condiviso.',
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
        'Diverse isole minori del Mediterraneo dipendevano un tempo da generatori diesel trasportati via nave. Oggi, grazie a microreti solari e sistemi di accumulo condivisi tra alberghi e famiglie, l’autonomia energetica estiva supera spesso l’ottanta per cento. Fino a pochi anni fa, questo modello tradizionale rendeva le comunità insulari particolarmente vulnerabili: ogni mareggiata invernale o ritardo delle navi cisterna rischiava di compromettere l’approvvigionamento elettrico, mentre il prezzo finale dell’energia risultava molto più alto rispetto alla terraferma. Inoltre, il funzionamento continuo delle vecchie centrali produceva emissioni inquinanti e un rumore costante percepibile soprattutto nei pressi dei porti.\n\nIl cambiamento è stato reso possibile dalla nascita di comunità energetiche locali che mettono in rete edifici comunali, scuole, strutture ricettive e abitazioni private. I pannelli fotovoltaici installati sui tetti piani e sulle pensiline dei parcheggi producono elettricità pulita nelle ore centrali della giornata, quando l’irraggiamento solare raggiunge il picco massimo. L’energia che non viene consumata subito confluisce in grandi batterie modulari di quartiere, pronte a restituirla dopo il tramonto. Un sistema digitale di gestione controlla i flussi in tempo reale e bilancia i bisogni domestici dei residenti con la domanda serale di ristoranti, cucine professionali e impianti di climatizzazione durante l’alta stagione turistica. In diversi casi, anche le imbarcazioni elettriche usate per il trasporto costiero ricaricano le proprie batterie attingendo alla stessa rete.\n\nI benefici ambientali ed economici di questa transizione sono diventati rapidamente misurabili per i piccoli comuni. Le famiglie aderenti hanno registrato una riduzione sensibile delle bollette, mentre il traffico marittimo legato al trasporto di combustibile fossile si è dimezzato rispetto al decennio precedente. Permangono comunque alcune sfide tecniche che richiedono attenzione costante, tra cui la protezione dei componenti elettronici dalla salsedine marina e la necessità di formare tecnici locali per la manutenzione ordinaria. Nonostante tali ostacoli, l’esperienza di queste isole dimostra che la condivisione intelligente delle risorse può trasformare un limite geografico in un modello concreto di sostenibilità.',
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
        'Todo último sábado do mês, praças do Recife recebem mesas comunitárias onde moradores deixam romances e livros infantis já lidos e escolhem outros gratuitamente. A iniciativa aproxima leitores de diferentes bairros e incentiva a leitura entre jovens. Organizado por coletivos culturais e voluntários locais, o projeto transformou espaços públicos comuns em pontos de encontro abertos para toda a vizinhança.\n\nO funcionamento é simples e não exige cadastro prévio nem pagamento de qualquer taxa. Basta levar exemplares em bom estado de conservação, colocá-los sobre a mesa correspondente ao gênero e procurar uma nova história para ler em casa. Além de romances e títulos infantis, também aparecem livros de poesia, biografias e obras de autores nordestinos que circulam de mão em mão entre estudantes, famílias e aposentados.\n\nDurante as trocas, os participantes costumam conversar sobre os livros que mais gostaram e dar sugestões uns aos outros. Em algumas edições, professores e escritores da cidade promovem rodas de leitura ao ar livre e oficinas curtas de contação de histórias para crianças. Para quem deseja renovar a estante sem gastar dinheiro, o encontro mensal se tornou uma alternativa cultural acessível e acolhedora.',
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
        'Em escolas públicas do interior de Minas Gerais, canteiros cultivados pelos próprios alunos fornecem temperos, hortaliças e frutas da estação para a merenda. Além de enriquecer o cardápio sem agrotóxicos, o projeto integra aulas de biologia, matemática e educação alimentar.\n\nA iniciativa nasceu da parceria entre professoras de ciências, merendeiras e famílias da zona rural, que doaram sementes crioulas e ferramentas simples usadas no início das atividades. Antes de plantar cada variedade, as turmas analisam a umidade e a acidez do solo, calculam o espaçamento adequado entre as mudas, estimam o volume de água necessário e organizam uma escala semanal de rega e capina. Dessa forma, conceitos de geometria, proporção e ciclos ecológicos deixam de ser fórmulas abstratas no quadro-negro e passam a fazer sentido no cotidiano escolar, despertando interesse mesmo entre estudantes que antes demonstravam desânimo ou dificuldade nas disciplinas exatas.\n\nNas cozinhas das instituições participantes, o impacto da horta também se reflete na redução do desperdício e na valorização dos ingredientes regionais. As merendeiras adaptaram receitas tradicionais mineiras para aproveitar integralmente folhas, talos e cascas, preparando pratos nutritivos com couve, abóbora, taioba, mandioca e ora-pro-nóbis. Quando os alunos reconhecem na bandeja exatamente os alimentos que ajudaram a semear e colher nas semanas anteriores, a curiosidade supera a desconfiança inicial. A aceitação de saladas e legumes cresce de maneira visível e reduz a preferência por salgadinhos e bebidas ultraprocessadas trazidos de casa.\n\nOutro ganho apontado pelos diretores é o fortalecimento do vínculo entre a escola e a comunidade do entorno. Periodicamente, avós e pequenos agricultores são convidados a visitar os canteiros para compartilhar técnicas de compostagem orgânica, rotação de culturas e controle natural de pragas sem recorrer a defensivos químicos. Ao unir saberes tradicionais do campo e método científico, a experiência consolida um modelo acessível e replicável de educação ambiental que melhora a saúde dos jovens, dinamiza o currículo e incentiva hábitos alimentares duradouros.',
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
        'Diferentemente dos grandes acervos nacionais, os museus comunitários nascem da mobilização de moradores que reúnem fotografias, ferramentas antigas e relatos orais de seu próprio território. Esse modelo participativo fortalece o pertencimento e transforma jovens locais em mediadores da história do bairro.\n\nEm vez de aguardar a instalação de equipamentos culturais dispendiosos financiados pelo poder público, associações de moradores ocupam antigas estações ferroviárias, sedes de clubes operários ou salas cedidas por escolas para organizar exposições permanentes e mostras temáticas temporárias. Cada peça exibida costuma chegar acompanhada de uma trajetória familiar, registrada em cadernos de memória ou gravada em áudio pelos próprios voluntários. Uma máquina de costura da década de 1960, um livro de atas de sindicato, uma caderneta de armazém ou o uniforme desgastado de um time de futebol amador ganham novo significado quando contextualizados pelas vozes de quem construiu o bairro ao longo de gerações.\n\nA formação dos jovens mediadores ocupa papel central na continuidade e renovação desses espaços. Por meio de oficinas de pesquisa histórica, catalogação básica e escuta ativa, estudantes do ensino médio aprendem a entrevistar idosos da vizinhança, digitalizar retratos antigos em papel e conduzir visitas guiadas para turmas escolares e visitantes de outras regiões da cidade. Esse protagonismo juvenil ajuda a desmontar o estereótipo de que periferias urbanas ou cidades pequenas carecem de patrimônio digno de preservação, fortalecendo a autoestima coletiva e o diálogo intergeracional.\n\nAinda que enfrentem desafios constantes de manutenção predial, climatização simples e obtenção de recursos para despesas básicas, os museus comunitários demonstram que a preservação da memória não depende exclusivamente de edifícios monumentais ou curadorias distantes. Ao colocar os próprios habitantes no comando das escolhas sobre o que deve ser guardado, pesquisado e exibido em cada sala, essas iniciativas democratizam o acesso aos bens culturais e asseguram que histórias cotidianas de trabalho, festa, mutirão e resistência permaneçam vivas fora dos livros didáticos.',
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
        'Romancistas brasileiros contemporâneos têm incorporado cadências da fala urbana e expressões regionais não como mero ornamento folclórico, mas como recurso estrutural de ritmo e ponto de vista. Essa opção estética tensiona a fronteira entre norma culta e registro coloquial, ampliando a expressividade da prosa.\n\nAo longo de boa parte do século XX, o diálogo entre literatura e oralidade esteve frequentemente vinculado ao projeto regionalista ou à busca por uma identidade nacional coesa. Em muitos romances daquele período, um narrador letrado conservava distância irônica ou etnográfica em relação aos personagens populares, reservando as marcas da fala cotidiana quase exclusivamente aos diálogos delimitados por aspas ou travessões. Na ficção produzida nas últimas décadas, contudo, essa hierarquia discursiva vem sendo desmontada de dentro para fora. Autores passam a contaminar a própria voz narrativa com hesitações, elipses, repetições enfáticas, inversões sintáticas e marcadores conversacionais típicos das periferias metropolitanas, das feiras populares e dos sertões interioranos. Com isso, a linguagem deixa de retratar o personagem à distância para encarnar sua experiência imediata e seu horizonte perceptivo.\n\nEsse deslocamento estilístico não implica abandono do rigor formal, como por vezes sugerem leituras apressadas que confundem coloquialismo com descuido. Pelo contrário, reproduzir na página impressa a respiração de uma conversa real exige domínio apurado da pontuação, da prosódia e da economia verbal. Um período aparentemente espontâneo resulta de escolha deliberada entre cadências mais secas, próximas do rap e da crônica de rua, ou fluxos extensos que mimetizam a memória falada em depoimentos orais e confissões familiares. Nesse laboratório expressivo, a sintaxe transforma-se em instrumento sutil de caracterização social e psicológica. Antes mesmo de qualquer explicação explícita sobre origem geográfica ou faixa de renda, o leitor reconhece no ritmo da frase as assimetrias de poder, os afetos contidos e as estratégias cotidianas de sobrevivência que atravessam o enredo. Além disso, a incorporação de vocabulários ligados ao trabalho informal, às religiões de matriz africana e às redes digitais altera a própria arquitetura dos capítulos.\n\nA recepção crítica, pedagógica e editorial também tem acompanhado essa virada, ainda que cercada de debates fecundos sobre legitimidade linguística. Tradutores estrangeiros enfrentam o desafio complexo de recriar nuances de gírias, interjeições e entonações brasileiras sem reduzi-las a caricaturas padronizadas ou notas de rodapé excessivas em outras línguas. Ao mesmo tempo, professores universitários, críticos literários e bancas de exames discutem como ampliar o cânone escolar para contemplar múltiplas variedades do português em pé de igualdade, superando preconceitos históricos contra falares regionais e urbanos. Recusar uma língua literária asséptica e artificialmente neutra não significa empobrecer o repertório escrito, mas reconhecer que a vitalidade da prosa se alimenta do atrito constante com a língua viva falada fora dos círculos acadêmicos. Mais do que registrar modismos passageiros ou gírias datadas, essa vertente constrói um arquivo sensível do tempo presente. Ela demonstra que a inovação formal mais consistente nasce justamente quando o texto acolhe vozes historicamente silenciadas e transforma sua dicção em matéria estética, política e afetiva de alto alcance.',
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
