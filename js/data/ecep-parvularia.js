/*
 * ECEP Educación Parvularia: temario 2026 y pruebas anteriores (2017–2024).
 *
 * Temario: CPEIP, «Instrumento de Evaluación de Conocimientos Específicos y Pedagógicos 2026 — Educación Parvularia»
 * (evaluacionconocimientos.cl). Los indicadores se transcriben del documento oficial. El temario agrupa en 3.1 los
 * núcleos Identidad y Autonomía y Corporalidad y Movimiento, y en 4.1 Lenguaje Verbal y Lenguajes Artísticos;
 * aquí se separan por núcleo para practicar y medir el avance de cada uno.
 *
 * Pruebas: cuadernillos y claves de los instrumentos CPEIP compartidos por el usuario. Igual que en Matemática,
 * no se copian enunciados: cada pregunta remite al cuadernillo y se corrige con su clave. Por pregunta:
 *   n: número en el cuadernillo · k: clave · s: subeje del temario 2026 (clasificación propia, orientativa)
 *   t: tema (etiqueta propia) · f: 1 si depende de imagen, tabla o lámina
 * La prueba 2022 y la 2023 son el mismo cuadernillo y la misma clave, por eso aparece una sola vez.
 * Las preguntas abiertas de 2017 a 2019 no se incluyen (no tienen clave). La de 2021 tiene 42 preguntas.
 */
window.ECEP_TEMARIO_PARVULARIA = [
  {
    id: 'EPC', nombre: 'Currículum, fundamentos y políticas', color: '#2f6fde', icono: '📜',
    subejes: [
      {
        id: 'EP-C1', nombre: 'Fundamentos y principios pedagógicos',
        indicadores: [
          'Identificar situaciones educativas, pertinentes y colaborativas que resguardan el protagonismo de niños y niñas, basadas en los principios fundantes del nivel.'
        ],
        curriculo: { niveles: 'Sala Cuna, Nivel Medio y Nivel de Transición', eje: 'Dominio 1 · 1.1 Nociones generales y fundamentos de la Educación Parvularia', ref: 'Bases Curriculares de la Educación Parvularia 2018: fundamentos, enfoque y principios pedagógicos' }
      },
      {
        id: 'EP-C2', nombre: 'Institucionalidad y políticas educativas',
        indicadores: [
          'Comprender los aportes de la Ley N° 20.529 Sistema Nacional de Aseguramiento de la Calidad de la Educación Parvularia, Básica y Media y su Fiscalización; Ley N° 20.835 crea la Subsecretaría de Educación Parvularia; Ley N° 20.845 de Inclusión Escolar.',
          'Reconocer los propósitos y fundamentos de la Ley N° 20.911, crea el Plan de Formación Ciudadana para los Establecimientos Educacionales reconocidos por el Estado y sus implicancias en el nivel de Educación Parvularia.'
        ],
        curriculo: { niveles: 'Todos los niveles', eje: 'Dominio 1 · 1.2 Institucionalidad y políticas educativas', ref: 'Leyes 20.529, 20.835, 20.845 y 20.911' }
      },
      {
        id: 'EP-C3', nombre: 'Bases Curriculares, planificación y evaluación',
        indicadores: [
          'Reconocer los propósitos e implicancias de la Ley N° 20.835 en Educación Parvularia, que resguarda los compromisos de la política con la niñez basada en convenciones internacionales que garantizan los derechos de niños y niñas.',
          'Reconocer innovaciones y modificaciones de la propuesta curricular y las relaciones entre ellas (fundamento, estructura curricular y contextos de aprendizaje).',
          'Implementar en los procesos formativos, los principios pedagógicos que sustentan la educación de calidad, oportuna y pertinente para propiciar una formación integral y favorecer aprendizajes relevantes y significativos.',
          'Proponer ambientes de aprendizaje significativos, y congruentes con las características e intereses de los niños y niñas, con el contexto sociocultural, intercultural y lingüístico, ya sea dentro o fuera del establecimiento.'
        ],
        curriculo: { niveles: 'Tramos 1, 2 y 3 de las Bases Curriculares', eje: 'Dominio 1 · 1.3 Conocimiento del Currículum de la Educación Parvularia', ref: 'Contextos para el aprendizaje: planificación y evaluación, ambientes, familia y comunidad' }
      }
    ]
  },
  {
    id: 'EPD', nombre: 'Desarrollo integral de niñas y niños', color: '#8a4fd6', icono: '🌱',
    subejes: [
      {
        id: 'EP-D1', nombre: 'Desarrollo cognitivo',
        indicadores: ['Identificar momentos claves del desarrollo cognitivo de niñas y niños, que permitan sustentar las decisiones pedagógicas en congruencia con estos procesos.'],
        curriculo: { niveles: '0 a 6 años', eje: 'Dominio 2 · 2.1 Desarrollo cognitivo', ref: 'Piaget, Vygotsky y otros autores del desarrollo' }
      },
      {
        id: 'EP-D2', nombre: 'Desarrollo socioemocional',
        indicadores: ['Asociar las características de los distintos tipos de apego y su relación con el desarrollo socioemocional del párvulo (basado en autores como Bowlby y Ainsworth).'],
        curriculo: { niveles: '0 a 6 años', eje: 'Dominio 2 · 2.2 Desarrollo socioemocional', ref: 'Bowlby, Ainsworth, Erikson, Kohlberg; estilos de crianza' }
      },
      {
        id: 'EP-D3', nombre: 'Desarrollo psicomotriz',
        indicadores: ['Proponer experiencias de aprendizaje que permitan el desarrollo psicomotor de niños y niñas, fortaleciendo su autonomía y su capacidad de exploración para actuar en el entorno.'],
        curriculo: { niveles: '0 a 6 años', eje: 'Dominio 2 · 2.3 Desarrollo psicomotriz', ref: 'Hitos motores, equilibrio, prensión y motricidad fina' }
      },
      {
        id: 'EP-D4', nombre: 'Bienestar integral',
        indicadores: ['Identificar características de ambientes físicos variados, seguros e inclusivos, con espacios y recursos educativos planificados previamente, de acuerdo con las características de todos los niños y niñas en ambientes libres de estereotipos, con recursos de apoyo según los requerimientos individuales y colectivos.'],
        curriculo: { niveles: 'Todos los niveles', eje: 'Dominio 2 · 2.4 Bienestar integral de niñas y niños', ref: 'Salud, alimentación, seguridad e inclusión' }
      }
    ]
  },
  {
    id: 'EPS', nombre: 'Ámbito Desarrollo Personal y Social', color: '#0e9f6e', icono: '🤝',
    subejes: [
      {
        id: 'EP-S1', nombre: 'Identidad y Autonomía',
        indicadores: [
          'Conocer conceptos básicos que favorecen el desarrollo de la Identidad y Autonomía en niños y niñas, y que permitan orientar prácticas educativas que propician la construcción gradual de la conciencia de sí mismos como personas únicas y valiosas; con identificación, comprensión y expresión de las emociones («alfabetización emocional»).',
          'Seleccionar estrategias de enseñanza y aprendizaje que favorezcan la Identidad y Autonomía, incorporándolas de manera transversal en el desarrollo de los otros núcleos del nivel de Educación Parvularia.',
          'Seleccionar estrategias de evaluación asociadas a instrumentos y técnicas adecuadas a la naturaleza de los OA del Núcleo Identidad y Autonomía.'
        ],
        curriculo: { niveles: 'Tramos 1, 2 y 3', eje: 'Dominio 3 · 3.1 Núcleo Identidad y Autonomía', ref: 'Bases Curriculares 2018, ámbito Desarrollo Personal y Social' }
      },
      {
        id: 'EP-S2', nombre: 'Corporalidad y Movimiento',
        indicadores: [
          'Analizar los principales componentes disciplinarios del Núcleo de Corporalidad y Movimiento como: conocimiento de sí mismo, corporalidad y valoración de las posibilidades motrices para ampliar la exploración del medio y conquistar una mayor autonomía.',
          'Promover estrategias de retroalimentación para recoger evidencias de aprendizaje de niños y niñas del Núcleo Corporalidad y Movimiento.'
        ],
        curriculo: { niveles: 'Tramos 1, 2 y 3', eje: 'Dominio 3 · 3.1 Núcleo Corporalidad y Movimiento', ref: 'Bases Curriculares 2018, ámbito Desarrollo Personal y Social' }
      },
      {
        id: 'EP-S3', nombre: 'Convivencia y Ciudadanía',
        indicadores: [
          'Conocer conceptos básicos que favorecen el desarrollo de la Convivencia y Ciudadanía en niños y niñas, orientando prácticas educativas que promueven la interacción social, la participación, la colaboración y la resolución pacífica de conflictos, en coherencia con la formación ciudadana del nivel.',
          'Seleccionar estrategias de enseñanza y aprendizaje que favorezcan la Convivencia y Ciudadanía, incorporándolas de manera transversal en el desarrollo de los demás núcleos del nivel.',
          'Seleccionar estrategias de evaluación asociadas a instrumentos y técnicas adecuadas a la naturaleza del Núcleo Convivencia y Ciudadanía.'
        ],
        curriculo: { niveles: 'Tramos 1, 2 y 3', eje: 'Dominio 3 · 3.2 Núcleo Convivencia y Ciudadanía', ref: 'Bases Curriculares 2018, ámbito Desarrollo Personal y Social' }
      }
    ]
  },
  {
    id: 'EPL', nombre: 'Ámbito Comunicación Integral', color: '#d97706', icono: '💬',
    subejes: [
      {
        id: 'EP-L1', nombre: 'Lenguaje Verbal',
        indicadores: [
          'Comprender el desarrollo del lenguaje verbal, no verbal y paraverbal para propiciar acciones pedagógicas pertinentes al desarrollo del lenguaje de niños y niñas.',
          'Comprender la dimensión oral y escrita del lenguaje para propiciar la implementación de acciones pedagógicas pertinentes al desarrollo del lenguaje de niños y niñas.',
          'Seleccionar estrategias de evaluación que incorporen instrumentos y técnicas adecuadas a la naturaleza de los OA del Núcleo Lenguaje Verbal.',
          'Identificar estrategias de enseñanza que promueven en los niños y niñas aprendizajes del Núcleo Lenguaje Verbal.'
        ],
        curriculo: { niveles: 'Tramos 1, 2 y 3', eje: 'Dominio 4 · 4.1 Núcleo Lenguaje Verbal', ref: 'Conciencia fonológica, lectura y escritura emergente, comunicación oral' }
      },
      {
        id: 'EP-L2', nombre: 'Lenguajes Artísticos',
        indicadores: [
          'Comprender los fundamentos asociados a la sensibilización y apreciación estética, en niños y niñas.',
          'Determinar los componentes disciplinares vinculados al Núcleo de Lenguajes Artísticos: Expresión creativa, sensibilidad y apreciación artística.',
          'Seleccionar estrategias de enseñanza y de evaluación que incorporen instrumentos y técnicas adecuadas a la naturaleza de los OA del Núcleo Lenguajes Artísticos.',
          'Implementar estrategias de enseñanza y recursos pedagógicos que promuevan en los niños y niñas objetivos de aprendizaje del Núcleo Lenguajes Artísticos.',
          'Proponer interacciones pedagógicas que retroalimenten a los niños y niñas para contribuir al logro de los aprendizajes del Núcleo Lenguajes Artísticos (utilización del error, utilización de las intervenciones de los/as párvulos, entre otros).'
        ],
        curriculo: { niveles: 'Tramos 1, 2 y 3', eje: 'Dominio 4 · 4.1 Núcleo Lenguajes Artísticos', ref: 'Música, artes visuales, expresión corporal y dibujo infantil' }
      }
    ]
  },
  {
    id: 'EPE', nombre: 'Ámbito Interacción y Comprensión del Entorno', color: '#db2777', icono: '🔎',
    subejes: [
      {
        id: 'EP-E1', nombre: 'Exploración del Entorno Natural',
        indicadores: [
          'Comprender las áreas del saber disciplinario vinculado a la Exploración del Entorno Natural como: descubrimiento de su entorno, desarrollo sostenible y pensamiento científico.',
          'Conocer y seleccionar diversas estrategias de enseñanza-aprendizaje y evaluación que integren conocimientos, habilidades y actitudes del Núcleo Exploración del Entorno Natural.'
        ],
        curriculo: { niveles: 'Tramos 1, 2 y 3', eje: 'Dominio 5 · 5.1 Núcleo Exploración del Entorno Natural', ref: 'Seres vivos, materia, Tierra y universo, sostenibilidad' }
      },
      {
        id: 'EP-E2', nombre: 'Comprensión del Entorno Sociocultural',
        indicadores: [
          'Comprender las áreas del saber disciplinario vinculado al Entorno Sociocultural como: manifestaciones del patrimonio cultural, material e inmaterial del país.',
          'Conocer y seleccionar diversas estrategias de enseñanza y evaluación coherentes con el Núcleo Comprensión del Entorno Sociocultural.'
        ],
        curriculo: { niveles: 'Tramos 1, 2 y 3', eje: 'Dominio 5 · 5.2 Núcleo Comprensión del Entorno Sociocultural', ref: 'Pueblos originarios, patrimonio, historia de Chile, comunidad' }
      },
      {
        id: 'EP-E3', nombre: 'Pensamiento Matemático',
        indicadores: [
          'Conocer y seleccionar diversas estrategias de enseñanza y evaluación coherentes con el Núcleo Pensamiento Matemático.',
          'Comprender las áreas del saber disciplinario vinculado al Pensamiento Matemático como: Desarrollo de la resolución de problemas a partir del razonamiento lógico; establecimiento de relaciones causales; desarrollo de nociones tempo espaciales; y uso de la cuantificación en situaciones cotidianas.'
        ],
        curriculo: { niveles: 'Tramos 1, 2 y 3', eje: 'Dominio 5 · 5.3 Núcleo Pensamiento Matemático', ref: 'Clasificación, seriación, número, patrones, geometría y medición' }
      }
    ]
  }
];

/* Índice común de subejes (se suma al de Matemática de temario.js). */
window.ECEP_SUBEJES = window.ECEP_SUBEJES || {};
window.ECEP_TEMARIO_PARVULARIA.forEach(function (d) {
  d.subejes.forEach(function (s) {
    window.ECEP_SUBEJES[s.id] = Object.assign({ dominio: d.id, dominioNombre: d.nombre, color: d.color, icono: d.icono, asig: 'par' }, s);
  });
});

window.ECEP_PARVULARIA = [
 {
  "id": "ECEP-PAR-2017",
  "prueba": "ECEP",
  "asig": "par",
  "nombre": "ECEP Educación Parvularia 2017",
  "forma": "EP-P(17)",
  "minutos": 150,
  "pdf": "cuadernillos/ecep/ECEP-Educacion-Parvularia-2017.pdf",
  "web": "https://evaluaciondocentechile.cl/pruebas-ecep-anteriores/",
  "items": [
   {
    "n": 1,
    "k": "B",
    "s": "EP-C1",
    "t": "principio pedagógico en una planificación diversificada"
   },
   {
    "n": 2,
    "k": "C",
    "s": "EP-E3",
    "t": "habilidades a la base del concepto de número"
   },
   {
    "n": 3,
    "k": "B",
    "s": "EP-E3",
    "t": "noción de inclusión jerárquica"
   },
   {
    "n": 4,
    "k": "B",
    "s": "EP-E3",
    "t": "principio de cardinalidad"
   },
   {
    "n": 5,
    "k": "B",
    "s": "EP-E3",
    "t": "aprendizajes que se logran con la seriación"
   },
   {
    "n": 6,
    "k": "C",
    "s": "EP-E3",
    "t": "nociones lógico-matemáticas: conservación"
   },
   {
    "n": 7,
    "k": "D",
    "s": "EP-E3",
    "t": "progresión de la seriación",
    "f": 1
   },
   {
    "n": 8,
    "k": "C",
    "s": "EP-E3",
    "t": "problemas de estimación"
   },
   {
    "n": 9,
    "k": "D",
    "s": "EP-E3",
    "t": "correspondencia al repartir"
   },
   {
    "n": 10,
    "k": "D",
    "s": "EP-E3",
    "t": "problemas para el concepto de división"
   },
   {
    "n": 11,
    "k": "A",
    "s": "EP-E3",
    "t": "red de un cuerpo geométrico",
    "f": 1
   },
   {
    "n": 12,
    "k": "C",
    "s": "EP-E3",
    "t": "habilidad lógico-matemática al reproducir figuras"
   },
   {
    "n": 13,
    "k": "A",
    "s": "EP-D1",
    "t": "etapa preoperacional de Piaget"
   },
   {
    "n": 14,
    "k": "A",
    "s": "EP-D1",
    "t": "conservación de cantidad (Piaget)"
   },
   {
    "n": 15,
    "k": "A",
    "s": "EP-D1",
    "t": "características del pensamiento preoperacional"
   },
   {
    "n": 16,
    "k": "C",
    "s": "EP-D1",
    "t": "tipos de juego: juego funcional"
   },
   {
    "n": 17,
    "k": "C",
    "s": "EP-S3",
    "t": "habilidades que desarrolla el juego reglado"
   },
   {
    "n": 18,
    "k": "A",
    "s": "EP-S3",
    "t": "liderazgo y reglas en juegos grupales"
   },
   {
    "n": 19,
    "k": "D",
    "s": "EP-S3",
    "t": "estereotipos de género en la convivencia"
   },
   {
    "n": 20,
    "k": "B",
    "s": "EP-S1",
    "t": "conversación sobre emociones"
   },
   {
    "n": 21,
    "k": "A",
    "s": "EP-S1",
    "t": "autorregulación emocional en NT2"
   },
   {
    "n": 22,
    "k": "B",
    "s": "EP-D2",
    "t": "desarrollo moral según Kohlberg"
   },
   {
    "n": 23,
    "k": "C",
    "s": "EP-L1",
    "t": "teorías del desarrollo del lenguaje"
   },
   {
    "n": 24,
    "k": "C",
    "s": "EP-L1",
    "t": "sobregeneralización en el habla temprana"
   },
   {
    "n": 25,
    "k": "D",
    "s": "EP-L1",
    "t": "estrategias de lectura con la familia"
   },
   {
    "n": 26,
    "k": "C",
    "s": "EP-L1",
    "t": "conciencia pragmática"
   },
   {
    "n": 27,
    "k": "C",
    "s": "EP-L1",
    "t": "logros de lectura esperables a los cuatro años"
   },
   {
    "n": 28,
    "k": "D",
    "s": "EP-L1",
    "t": "reconocer el sonido inicial de palabras"
   },
   {
    "n": 29,
    "k": "A",
    "s": "EP-L1",
    "t": "habilidades metalingüísticas",
    "f": 1
   },
   {
    "n": 30,
    "k": "B",
    "s": "EP-L1",
    "t": "conciencia semántica"
   },
   {
    "n": 31,
    "k": "D",
    "s": "EP-L1",
    "t": "conciencia fonológica al cambiar letras"
   },
   {
    "n": 32,
    "k": "D",
    "s": "EP-L1",
    "t": "progresión de la grafomotricidad"
   },
   {
    "n": 33,
    "k": "A",
    "s": "EP-L1",
    "t": "secuencia de trazos en grafomotricidad",
    "f": 1
   },
   {
    "n": 34,
    "k": "C",
    "s": "EP-L2",
    "t": "actividades artísticas que desarrollan la creatividad"
   },
   {
    "n": 35,
    "k": "C",
    "s": "EP-L2",
    "t": "elementos del lenguaje musical"
   },
   {
    "n": 36,
    "k": "B",
    "s": "EP-L2",
    "t": "composición en una obra de arte",
    "f": 1
   },
   {
    "n": 37,
    "k": "D",
    "s": "EP-L2",
    "t": "etapas del dibujo infantil (Lowenfeld)"
   },
   {
    "n": 38,
    "k": "C",
    "s": "EP-L2",
    "t": "principios del dibujo infantil",
    "f": 1
   },
   {
    "n": 39,
    "k": "C",
    "s": "EP-E1",
    "t": "pasos de una indagación científica"
   },
   {
    "n": 40,
    "k": "A",
    "s": "EP-E1",
    "t": "propiedades de la materia"
   },
   {
    "n": 41,
    "k": "D",
    "s": "EP-E1",
    "t": "cambios de estado: condensación"
   },
   {
    "n": 42,
    "k": "B",
    "s": "EP-E1",
    "t": "cambios de estado: sublimación"
   },
   {
    "n": 43,
    "k": "C",
    "s": "EP-E1",
    "t": "elementos del tiempo atmosférico"
   },
   {
    "n": 44,
    "k": "A",
    "s": "EP-E1",
    "t": "causas de las marejadas"
   },
   {
    "n": 45,
    "k": "B",
    "s": "EP-E1",
    "t": "movimiento de placas tectónicas",
    "f": 1
   },
   {
    "n": 46,
    "k": "B",
    "s": "EP-E1",
    "t": "estaciones del año e inclinación de la Tierra"
   },
   {
    "n": 47,
    "k": "C",
    "s": "EP-E1",
    "t": "tipos de reproducción animal",
    "f": 1
   },
   {
    "n": 48,
    "k": "D",
    "s": "EP-E1",
    "t": "relaciones entre seres vivos: mutualismo"
   },
   {
    "n": 49,
    "k": "D",
    "s": "EP-E1",
    "t": "cuidado del medio ambiente: reciclaje"
   },
   {
    "n": 50,
    "k": "D",
    "s": "EP-E2",
    "t": "ubicación de los pueblos originarios"
   },
   {
    "n": 51,
    "k": "A",
    "s": "EP-E2",
    "t": "herencia cultural de los pueblos andinos"
   },
   {
    "n": 52,
    "k": "A",
    "s": "EP-E2",
    "t": "actividades del pueblo atacameño"
   },
   {
    "n": 53,
    "k": "D",
    "s": "EP-E2",
    "t": "instrumentos musicales mapuche"
   },
   {
    "n": 54,
    "k": "C",
    "s": "EP-E2",
    "t": "fiestas tradicionales: Cuasimodo"
   },
   {
    "n": 55,
    "k": "C",
    "s": "EP-E2",
    "t": "personajes de la Independencia de Chile"
   },
   {
    "n": 56,
    "k": "B",
    "s": "EP-E2",
    "t": "población indígena en la Conquista"
   },
   {
    "n": 57,
    "k": "D",
    "s": "EP-E2",
    "t": "origen del himno nacional"
   },
   {
    "n": 58,
    "k": "C",
    "s": "EP-E2",
    "t": "consecuencias de la Guerra del Pacífico"
   }
  ]
 },
 {
  "id": "ECEP-PAR-2018",
  "prueba": "ECEP",
  "asig": "par",
  "nombre": "ECEP Educación Parvularia 2018",
  "forma": "EP-P(18)",
  "minutos": 150,
  "pdf": "cuadernillos/ecep/ECEP-Educacion-Parvularia-2018.pdf",
  "web": "https://evaluaciondocentechile.cl/pruebas-ecep-anteriores/",
  "items": [
   {
    "n": 1,
    "k": "C",
    "s": "EP-C1",
    "t": "principio pedagógico: singularidad"
   },
   {
    "n": 2,
    "k": "D",
    "s": "EP-C1",
    "t": "principio pedagógico de potenciación"
   },
   {
    "n": 3,
    "k": "C",
    "s": "EP-C3",
    "t": "organización del espacio educativo"
   },
   {
    "n": 4,
    "k": "C",
    "s": "EP-D1",
    "t": "conservación de la cantidad (Piaget)"
   },
   {
    "n": 5,
    "k": "A",
    "s": "EP-D1",
    "t": "características del pensamiento preoperacional"
   },
   {
    "n": 6,
    "k": "C",
    "s": "EP-L1",
    "t": "teorías del desarrollo del lenguaje"
   },
   {
    "n": 7,
    "k": "C",
    "s": "EP-L1",
    "t": "sobregeneralización en el habla temprana"
   },
   {
    "n": 8,
    "k": "C",
    "s": "EP-D3",
    "t": "equilibrio dinámico"
   },
   {
    "n": 9,
    "k": "C",
    "s": "EP-D3",
    "t": "psicomotricidad fina"
   },
   {
    "n": 10,
    "k": "C",
    "s": "EP-S3",
    "t": "juego de roles y argumentación grupal"
   },
   {
    "n": 11,
    "k": "C",
    "s": "EP-S3",
    "t": "actividades que favorecen la empatía"
   },
   {
    "n": 12,
    "k": "D",
    "s": "EP-S1",
    "t": "expresión y regulación emocional"
   },
   {
    "n": 13,
    "k": "B",
    "s": "EP-D1",
    "t": "juego simbólico"
   },
   {
    "n": 14,
    "k": "C",
    "s": "EP-D1",
    "t": "tipos de juego: juego funcional"
   },
   {
    "n": 15,
    "k": "B",
    "s": "EP-D2",
    "t": "desarrollo moral según Kohlberg"
   },
   {
    "n": 16,
    "k": "B",
    "s": "EP-S3",
    "t": "resolución pacífica de conflictos"
   },
   {
    "n": 17,
    "k": "B",
    "s": "EP-S3",
    "t": "mediación de conflictos entre párvulos"
   },
   {
    "n": 18,
    "k": "A",
    "s": "EP-L1",
    "t": "conciencia pragmática"
   },
   {
    "n": 19,
    "k": "A",
    "s": "EP-L1",
    "t": "habilidades metalingüísticas",
    "f": 1
   },
   {
    "n": 20,
    "k": "D",
    "s": "EP-L1",
    "t": "conciencia fonológica al cambiar letras"
   },
   {
    "n": 21,
    "k": "A",
    "s": "EP-L1",
    "t": "habilidades metalingüísticas con un cuadro",
    "f": 1
   },
   {
    "n": 22,
    "k": "B",
    "s": "EP-L1",
    "t": "conciencia fonológica en un juego"
   },
   {
    "n": 23,
    "k": "B",
    "s": "EP-L1",
    "t": "habilidades metalingüísticas con una lámina",
    "f": 1
   },
   {
    "n": 24,
    "k": "C",
    "s": "EP-L1",
    "t": "propósito comunicativo de un afiche",
    "f": 1
   },
   {
    "n": 25,
    "k": "D",
    "s": "EP-L1",
    "t": "estrategias de lectura con la familia"
   },
   {
    "n": 26,
    "k": "C",
    "s": "EP-L1",
    "t": "lectura emergente"
   },
   {
    "n": 27,
    "k": "C",
    "s": "EP-L1",
    "t": "escritura en espejo del nombre",
    "f": 1
   },
   {
    "n": 28,
    "k": "C",
    "s": "EP-L2",
    "t": "instrumentos musicales del norte de Chile"
   },
   {
    "n": 29,
    "k": "A",
    "s": "EP-L2",
    "t": "clasificar instrumentos musicales chilenos"
   },
   {
    "n": 30,
    "k": "A",
    "s": "EP-L2",
    "t": "elementos del lenguaje musical: pulso y ritmo"
   },
   {
    "n": 31,
    "k": "C",
    "s": "EP-L2",
    "t": "elementos del lenguaje musical"
   },
   {
    "n": 32,
    "k": "A",
    "s": "EP-L2",
    "t": "etapa esquemática del dibujo infantil"
   },
   {
    "n": 33,
    "k": "C",
    "s": "EP-L2",
    "t": "actividades para la expresión artística"
   },
   {
    "n": 34,
    "k": "C",
    "s": "EP-E1",
    "t": "cadena alimentaria",
    "f": 1
   },
   {
    "n": 35,
    "k": "D",
    "s": "EP-E1",
    "t": "relaciones entre seres vivos: mutualismo"
   },
   {
    "n": 36,
    "k": "D",
    "s": "EP-E1",
    "t": "características de anfibios y reptiles",
    "f": 1
   },
   {
    "n": 37,
    "k": "D",
    "s": "EP-E1",
    "t": "clasificación de animales"
   },
   {
    "n": 38,
    "k": "C",
    "s": "EP-E1",
    "t": "tipos de reproducción animal",
    "f": 1
   },
   {
    "n": 39,
    "k": "B",
    "s": "EP-E1",
    "t": "movimientos de la Tierra y la Luna"
   },
   {
    "n": 40,
    "k": "A",
    "s": "EP-E1",
    "t": "preguntas que promueven el pensamiento científico"
   },
   {
    "n": 41,
    "k": "A",
    "s": "EP-E1",
    "t": "propiedades de la materia"
   },
   {
    "n": 42,
    "k": "D",
    "s": "EP-E1",
    "t": "cuidado del medio ambiente: reciclaje"
   },
   {
    "n": 43,
    "k": "B",
    "s": "EP-E2",
    "t": "ubicación de los pueblos originarios"
   },
   {
    "n": 44,
    "k": "A",
    "s": "EP-E2",
    "t": "actividades del pueblo atacameño"
   },
   {
    "n": 45,
    "k": "C",
    "s": "EP-E2",
    "t": "fiestas tradicionales: Cuasimodo"
   },
   {
    "n": 46,
    "k": "B",
    "s": "EP-E2",
    "t": "Independencia de Chile"
   },
   {
    "n": 47,
    "k": "A",
    "s": "EP-E2",
    "t": "mujeres en la historia de Chile"
   },
   {
    "n": 48,
    "k": "C",
    "s": "EP-E3",
    "t": "habilidad lógico-matemática al reproducir figuras"
   },
   {
    "n": 49,
    "k": "B",
    "s": "EP-E3",
    "t": "conservación de la cantidad"
   },
   {
    "n": 50,
    "k": "B",
    "s": "EP-E3",
    "t": "medición con unidades no convencionales"
   },
   {
    "n": 51,
    "k": "A",
    "s": "EP-E3",
    "t": "patrones con atributos"
   },
   {
    "n": 52,
    "k": "D",
    "s": "EP-E3",
    "t": "razonamiento lógico: clasificación"
   },
   {
    "n": 53,
    "k": "D",
    "s": "EP-E3",
    "t": "progresión de la seriación",
    "f": 1
   },
   {
    "n": 54,
    "k": "A",
    "s": "EP-E3",
    "t": "orientación espacial"
   },
   {
    "n": 55,
    "k": "A",
    "s": "EP-E3",
    "t": "características de cuerpos geométricos"
   },
   {
    "n": 56,
    "k": "A",
    "s": "EP-E3",
    "t": "red de un cuerpo geométrico",
    "f": 1
   },
   {
    "n": 57,
    "k": "B",
    "s": "EP-E3",
    "t": "principio de cardinalidad"
   },
   {
    "n": 58,
    "k": "A",
    "s": "EP-E3",
    "t": "subitización",
    "f": 1
   }
  ]
 },
 {
  "id": "ECEP-PAR-2019",
  "prueba": "ECEP",
  "asig": "par",
  "nombre": "ECEP Educación Parvularia 2019",
  "forma": "EP-P(19)",
  "minutos": 150,
  "pdf": "cuadernillos/ecep/ECEP-Educacion-Parvularia-2019.pdf",
  "web": "https://evaluaciondocentechile.cl/pruebas-ecep-anteriores/",
  "items": [
   {
    "n": 1,
    "k": "B",
    "s": "EP-C3",
    "t": "articulación entre NT1 y primero básico"
   },
   {
    "n": 2,
    "k": "A",
    "s": "EP-C3",
    "t": "rol de las familias según las Bases Curriculares"
   },
   {
    "n": 3,
    "k": "A",
    "s": "EP-D1",
    "t": "características del pensamiento preoperacional"
   },
   {
    "n": 4,
    "k": "B",
    "s": "EP-S1",
    "t": "componentes emocionales: autoestima y logros"
   },
   {
    "n": 5,
    "k": "C",
    "s": "EP-L1",
    "t": "sobregeneralización en el habla temprana"
   },
   {
    "n": 6,
    "k": "A",
    "s": "EP-D3",
    "t": "control dinámico en un circuito motor"
   },
   {
    "n": 7,
    "k": "C",
    "s": "EP-D3",
    "t": "psicomotricidad fina"
   },
   {
    "n": 8,
    "k": "C",
    "s": "EP-S3",
    "t": "juego de roles y argumentación grupal"
   },
   {
    "n": 9,
    "k": "C",
    "s": "EP-D2",
    "t": "etapas psicosociales de Erikson"
   },
   {
    "n": 10,
    "k": "C",
    "s": "EP-S3",
    "t": "progresión de la interacción social en NT1"
   },
   {
    "n": 11,
    "k": "D",
    "s": "EP-S3",
    "t": "técnicas de resolución de conflictos"
   },
   {
    "n": 12,
    "k": "B",
    "s": "EP-D2",
    "t": "desarrollo moral según Kohlberg"
   },
   {
    "n": 13,
    "k": "B",
    "s": "EP-L1",
    "t": "diagnóstico de la expresión oral"
   },
   {
    "n": 14,
    "k": "D",
    "s": "EP-L1",
    "t": "evaluación de la comunicación oral"
   },
   {
    "n": 15,
    "k": "B",
    "s": "EP-L1",
    "t": "iniciación a la escritura con signos propios"
   },
   {
    "n": 16,
    "k": "B",
    "s": "EP-L1",
    "t": "etapa silábico-alfabética de la escritura"
   },
   {
    "n": 17,
    "k": "C",
    "s": "EP-L1",
    "t": "comprensión de textos no literarios"
   },
   {
    "n": 18,
    "k": "B",
    "s": "EP-L1",
    "t": "atributos fonológicos de las palabras"
   },
   {
    "n": 19,
    "k": "A",
    "s": "EP-L1",
    "t": "evaluación de la segmentación fonémica"
   },
   {
    "n": 20,
    "k": "A",
    "s": "EP-L1",
    "t": "conciencia pragmática"
   },
   {
    "n": 21,
    "k": "D",
    "s": "EP-L1",
    "t": "recursos para la conciencia sintáctica"
   },
   {
    "n": 22,
    "k": "B",
    "s": "EP-L1",
    "t": "habilidades metalingüísticas con una lámina",
    "f": 1
   },
   {
    "n": 23,
    "k": "C",
    "s": "EP-L2",
    "t": "habilidades kinestésicas en lenguajes artísticos"
   },
   {
    "n": 24,
    "k": "C",
    "s": "EP-L2",
    "t": "etapas del dibujo infantil"
   },
   {
    "n": 25,
    "k": "D",
    "s": "EP-L2",
    "t": "el color en la expresión visual"
   },
   {
    "n": 26,
    "k": "B",
    "s": "EP-L2",
    "t": "progresión de la expresión creativa en NT1"
   },
   {
    "n": 27,
    "k": "C",
    "s": "EP-L2",
    "t": "cualidades del sonido"
   },
   {
    "n": 28,
    "k": "A",
    "s": "EP-L2",
    "t": "clasificar instrumentos musicales chilenos"
   },
   {
    "n": 29,
    "k": "C",
    "s": "EP-L2",
    "t": "elementos del lenguaje musical"
   },
   {
    "n": 30,
    "k": "C",
    "s": "EP-E1",
    "t": "hipótesis y comprobación en un experimento"
   },
   {
    "n": 31,
    "k": "D",
    "s": "EP-E1",
    "t": "estaciones del año: el otoño"
   },
   {
    "n": 32,
    "k": "B",
    "s": "EP-E1",
    "t": "evaluación del crecimiento de animales y plantas"
   },
   {
    "n": 33,
    "k": "B",
    "s": "EP-E1",
    "t": "interacciones biológicas entre seres vivos"
   },
   {
    "n": 34,
    "k": "B",
    "s": "EP-E1",
    "t": "clasificación de invertebrados: arácnidos"
   },
   {
    "n": 35,
    "k": "C",
    "s": "EP-E1",
    "t": "tipos de reproducción animal",
    "f": 1
   },
   {
    "n": 36,
    "k": "B",
    "s": "EP-E1",
    "t": "mareas y fuerza de gravedad"
   },
   {
    "n": 37,
    "k": "B",
    "s": "EP-E1",
    "t": "movimientos de la Tierra y la Luna"
   },
   {
    "n": 38,
    "k": "A",
    "s": "EP-E1",
    "t": "manejo de residuos: reducir"
   },
   {
    "n": 39,
    "k": "D",
    "s": "EP-E1",
    "t": "cuidado del medio ambiente: reciclaje"
   },
   {
    "n": 40,
    "k": "A",
    "s": "EP-E2",
    "t": "fiestas tradicionales: Tapati Rapa Nui"
   },
   {
    "n": 41,
    "k": "B",
    "s": "EP-E2",
    "t": "ceremonias mapuche"
   },
   {
    "n": 42,
    "k": "B",
    "s": "EP-E2",
    "t": "ubicación de los pueblos originarios",
    "f": 1
   },
   {
    "n": 43,
    "k": "A",
    "s": "EP-E2",
    "t": "actividades del pueblo atacameño"
   },
   {
    "n": 44,
    "k": "C",
    "s": "EP-E2",
    "t": "fiestas tradicionales: Cuasimodo"
   },
   {
    "n": 45,
    "k": "D",
    "s": "EP-E2",
    "t": "hechos relevantes de la historia de Chile"
   },
   {
    "n": 46,
    "k": "C",
    "s": "EP-E2",
    "t": "personajes de la historia universal"
   },
   {
    "n": 47,
    "k": "C",
    "s": "EP-E2",
    "t": "experiencias para el entorno sociocultural"
   },
   {
    "n": 48,
    "k": "D",
    "s": "EP-E3",
    "t": "conservación de la cantidad"
   },
   {
    "n": 49,
    "k": "A",
    "s": "EP-E3",
    "t": "patrones con atributos"
   },
   {
    "n": 50,
    "k": "C",
    "s": "EP-E3",
    "t": "habilidades previas a la seriación"
   },
   {
    "n": 51,
    "k": "B",
    "s": "EP-E3",
    "t": "la clasificación en el concepto de número"
   },
   {
    "n": 52,
    "k": "D",
    "s": "EP-E3",
    "t": "conservación de la cantidad"
   },
   {
    "n": 53,
    "k": "A",
    "s": "EP-E3",
    "t": "orientación espacial"
   },
   {
    "n": 54,
    "k": "B",
    "s": "EP-E3",
    "t": "principio de cardinalidad"
   },
   {
    "n": 55,
    "k": "C",
    "s": "EP-E3",
    "t": "definición de polígono"
   },
   {
    "n": 56,
    "k": "A",
    "s": "EP-E3",
    "t": "características de cuerpos geométricos"
   },
   {
    "n": 57,
    "k": "A",
    "s": "EP-E3",
    "t": "caras y vértices de cuerpos geométricos"
   },
   {
    "n": 58,
    "k": "D",
    "s": "EP-E3",
    "t": "medición con unidades no convencionales"
   }
  ]
 },
 {
  "id": "ECEP-PAR-2020",
  "prueba": "ECEP",
  "asig": "par",
  "nombre": "ECEP Educación Parvularia 2020",
  "forma": "EP-N123(20)",
  "minutos": 150,
  "pdf": "cuadernillos/ecep/ECEP-Educacion-Parvularia-2020.pdf",
  "web": "https://evaluaciondocentechile.cl/pruebas-ecep-anteriores/",
  "items": [
   {
    "n": 1,
    "k": "D",
    "s": "EP-C1",
    "t": "enfoque Reggio Emilia y documentación pedagógica"
   },
   {
    "n": 2,
    "k": "D",
    "s": "EP-C2",
    "t": "institucionalidad: Subsecretaría de Educación Parvularia"
   },
   {
    "n": 3,
    "k": "A",
    "s": "EP-C1",
    "t": "el juego en el enfoque pedagógico de las Bases"
   },
   {
    "n": 4,
    "k": "C",
    "s": "EP-S1",
    "t": "autonomía y responsabilidades en la jornada"
   },
   {
    "n": 5,
    "k": "D",
    "s": "EP-C3",
    "t": "progresión de los OA de Pensamiento Matemático"
   },
   {
    "n": 6,
    "k": "B",
    "s": "EP-C3",
    "t": "componentes de los objetivos de aprendizaje",
    "f": 1
   },
   {
    "n": 7,
    "k": "A",
    "s": "EP-C3",
    "t": "participación de las familias"
   },
   {
    "n": 8,
    "k": "C",
    "s": "EP-C3",
    "t": "relación entre planificación y evaluación"
   },
   {
    "n": 9,
    "k": "C",
    "s": "EP-D1",
    "t": "el juego simbólico según Piaget"
   },
   {
    "n": 10,
    "k": "B",
    "s": "EP-D1",
    "t": "fin de la etapa sensoriomotriz"
   },
   {
    "n": 11,
    "k": "B",
    "s": "EP-D2",
    "t": "estilos de crianza"
   },
   {
    "n": 12,
    "k": "C",
    "s": "EP-D2",
    "t": "etapas psicosociales de Erikson"
   },
   {
    "n": 13,
    "k": "B",
    "s": "EP-D3",
    "t": "tipos de agarre en la motricidad fina"
   },
   {
    "n": 14,
    "k": "C",
    "s": "EP-D3",
    "t": "desarrollo del equilibrio en el primer año"
   },
   {
    "n": 15,
    "k": "D",
    "s": "EP-D4",
    "t": "alimentación saludable"
   },
   {
    "n": 16,
    "k": "B",
    "s": "EP-S1",
    "t": "componentes emocionales: autoestima y logros"
   },
   {
    "n": 17,
    "k": "A",
    "s": "EP-S1",
    "t": "autorregulación emocional en NT2"
   },
   {
    "n": 18,
    "k": "B",
    "s": "EP-S1",
    "t": "aspectos del desarrollo de la identidad"
   },
   {
    "n": 19,
    "k": "C",
    "s": "EP-S3",
    "t": "evidencias de colaboración entre pares"
   },
   {
    "n": 20,
    "k": "B",
    "s": "EP-S1",
    "t": "independencia en la rutina diaria"
   },
   {
    "n": 21,
    "k": "C",
    "s": "EP-S3",
    "t": "habilidades que desarrolla el juego reglado"
   },
   {
    "n": 22,
    "k": "D",
    "s": "EP-S3",
    "t": "técnicas de resolución de conflictos"
   },
   {
    "n": 23,
    "k": "B",
    "s": "EP-S3",
    "t": "criterios para estrategias de Convivencia y Ciudadanía"
   },
   {
    "n": 24,
    "k": "C",
    "s": "EP-S3",
    "t": "progresión de la interacción social en NT1"
   },
   {
    "n": 25,
    "k": "A",
    "s": "EP-S3",
    "t": "evaluación de un OA de Convivencia y Ciudadanía"
   },
   {
    "n": 26,
    "k": "B",
    "s": "EP-S2",
    "t": "fases de la definición de la lateralidad"
   },
   {
    "n": 27,
    "k": "B",
    "s": "EP-S2",
    "t": "habilidades a la base de la lateralidad"
   },
   {
    "n": 28,
    "k": "A",
    "s": "EP-S2",
    "t": "experiencias motrices en Sala Cuna Mayor"
   },
   {
    "n": 29,
    "k": "D",
    "s": "EP-S2",
    "t": "motricidad fina en una experiencia integrada"
   },
   {
    "n": 30,
    "k": "C",
    "s": "EP-S2",
    "t": "evaluación de un indicador de Corporalidad y Movimiento"
   },
   {
    "n": 31,
    "k": "C",
    "s": "EP-S2",
    "t": "capacidades motrices en un registro descriptivo"
   },
   {
    "n": 32,
    "k": "A",
    "s": "EP-L1",
    "t": "etapas de la lectura: etapa holográfica"
   },
   {
    "n": 33,
    "k": "B",
    "s": "EP-L1",
    "t": "sistemas de escritura (Ferreiro y Teberosky)",
    "f": 1
   },
   {
    "n": 34,
    "k": "D",
    "s": "EP-L1",
    "t": "recursos para atributos fonológicos",
    "f": 1
   },
   {
    "n": 35,
    "k": "D",
    "s": "EP-L1",
    "t": "evaluación de la comunicación oral"
   },
   {
    "n": 36,
    "k": "B",
    "s": "EP-L1",
    "t": "diagnóstico de la expresión oral"
   },
   {
    "n": 37,
    "k": "A",
    "s": "EP-L1",
    "t": "evaluación de la segmentación fonémica"
   },
   {
    "n": 38,
    "k": "C",
    "s": "EP-L2",
    "t": "cualidades del sonido"
   },
   {
    "n": 39,
    "k": "D",
    "s": "EP-L2",
    "t": "el color en la expresión visual"
   },
   {
    "n": 40,
    "k": "C",
    "s": "EP-L2",
    "t": "habilidades kinestésicas en lenguajes artísticos"
   },
   {
    "n": 41,
    "k": "C",
    "s": "EP-L2",
    "t": "exploración de texturas en Sala Cuna"
   },
   {
    "n": 42,
    "k": "C",
    "s": "EP-L2",
    "t": "actividades artísticas que desarrollan la creatividad"
   },
   {
    "n": 43,
    "k": "D",
    "s": "EP-L2",
    "t": "evidencias de logro en interpretación de canciones"
   },
   {
    "n": 44,
    "k": "A",
    "s": "EP-E1",
    "t": "cambios de estado de la materia"
   },
   {
    "n": 45,
    "k": "B",
    "s": "EP-E1",
    "t": "mareas y fuerza de gravedad"
   },
   {
    "n": 46,
    "k": "B",
    "s": "EP-E1",
    "t": "recursos para habilidades científicas"
   },
   {
    "n": 47,
    "k": "B",
    "s": "EP-E1",
    "t": "experiencias sobre el paisaje en nivel Medio"
   },
   {
    "n": 48,
    "k": "C",
    "s": "EP-E1",
    "t": "mezclas y disoluciones"
   },
   {
    "n": 49,
    "k": "D",
    "s": "EP-E2",
    "t": "autores de la literatura universal"
   },
   {
    "n": 50,
    "k": "D",
    "s": "EP-E2",
    "t": "patrimonio material e inmaterial"
   },
   {
    "n": 51,
    "k": "B",
    "s": "EP-E2",
    "t": "ubicación de los pueblos originarios",
    "f": 1
   },
   {
    "n": 52,
    "k": "C",
    "s": "EP-E2",
    "t": "experiencias para el entorno sociocultural"
   },
   {
    "n": 53,
    "k": "B",
    "s": "EP-E2",
    "t": "objetos tecnológicos de la vida cotidiana"
   },
   {
    "n": 54,
    "k": "B",
    "s": "EP-E2",
    "t": "evaluación de actividades de la comunidad"
   },
   {
    "n": 55,
    "k": "B",
    "s": "EP-E3",
    "t": "medidas estandarizadas"
   },
   {
    "n": 56,
    "k": "D",
    "s": "EP-E3",
    "t": "definición de prisma"
   },
   {
    "n": 57,
    "k": "B",
    "s": "EP-E3",
    "t": "instrumentos de evaluación en Pensamiento Matemático"
   },
   {
    "n": 58,
    "k": "B",
    "s": "EP-E3",
    "t": "seriación por tamaño"
   },
   {
    "n": 59,
    "k": "A",
    "s": "EP-E3",
    "t": "clasificación y seriación"
   },
   {
    "n": 60,
    "k": "A",
    "s": "EP-E3",
    "t": "principio de cardinalidad"
   }
  ]
 },
 {
  "id": "ECEP-PAR-2021",
  "prueba": "ECEP",
  "asig": "par",
  "nombre": "ECEP Educación Parvularia 2021",
  "forma": "EP-N123(21)",
  "minutos": 105,
  "pdf": "cuadernillos/ecep/ECEP-Educacion-Parvularia-2021.pdf",
  "web": "https://evaluaciondocentechile.cl/pruebas-ecep-anteriores/",
  "items": [
   {
    "n": 1,
    "k": "D",
    "s": "EP-C1",
    "t": "experiencia de aprendizaje mediado (Feuerstein)"
   },
   {
    "n": 2,
    "k": "D",
    "s": "EP-C1",
    "t": "modalidades curriculares: Reggio Emilia"
   },
   {
    "n": 3,
    "k": "D",
    "s": "EP-C2",
    "t": "institucionalidad: Subsecretaría de Educación Parvularia"
   },
   {
    "n": 4,
    "k": "A",
    "s": "EP-C3",
    "t": "el ambiente educativo como tercer educador"
   },
   {
    "n": 5,
    "k": "B",
    "s": "EP-C3",
    "t": "progresión de un OA de Lenguaje Verbal"
   },
   {
    "n": 6,
    "k": "A",
    "s": "EP-C3",
    "t": "participación de las familias"
   },
   {
    "n": 7,
    "k": "B",
    "s": "EP-D1",
    "t": "fin de la etapa sensoriomotriz"
   },
   {
    "n": 8,
    "k": "B",
    "s": "EP-D2",
    "t": "estilos de crianza"
   },
   {
    "n": 9,
    "k": "C",
    "s": "EP-D3",
    "t": "desarrollo del equilibrio en el primer año"
   },
   {
    "n": 10,
    "k": "C",
    "s": "EP-D3",
    "t": "tipos de prensión en Sala Cuna"
   },
   {
    "n": 11,
    "k": "D",
    "s": "EP-D4",
    "t": "alimentación saludable"
   },
   {
    "n": 12,
    "k": "D",
    "s": "EP-S1",
    "t": "estrategias transversales de Identidad y Autonomía"
   },
   {
    "n": 13,
    "k": "C",
    "s": "EP-S3",
    "t": "instrumento para evaluar la colaboración"
   },
   {
    "n": 14,
    "k": "B",
    "s": "EP-S3",
    "t": "criterios para estrategias de Convivencia y Ciudadanía"
   },
   {
    "n": 15,
    "k": "A",
    "s": "EP-S3",
    "t": "mediación de conflictos entre párvulos"
   },
   {
    "n": 16,
    "k": "C",
    "s": "EP-S3",
    "t": "evidencias de logro en Convivencia en Sala Cuna"
   },
   {
    "n": 17,
    "k": "D",
    "s": "EP-S3",
    "t": "intervenciones para un OA de Convivencia"
   },
   {
    "n": 18,
    "k": "B",
    "s": "EP-S2",
    "t": "habilidades a la base de la lateralidad"
   },
   {
    "n": 19,
    "k": "B",
    "s": "EP-S2",
    "t": "cuento motor"
   },
   {
    "n": 20,
    "k": "D",
    "s": "EP-E1",
    "t": "evidencias de un OA transversal en Entorno Natural"
   },
   {
    "n": 21,
    "k": "D",
    "s": "EP-S2",
    "t": "motricidad fina en una experiencia integrada"
   },
   {
    "n": 22,
    "k": "C",
    "s": "EP-L1",
    "t": "etapas prelingüística y lingüística"
   },
   {
    "n": 23,
    "k": "B",
    "s": "EP-L1",
    "t": "sistemas de escritura (Ferreiro y Teberosky)",
    "f": 1
   },
   {
    "n": 24,
    "k": "D",
    "s": "EP-L1",
    "t": "recursos para atributos fonológicos",
    "f": 1
   },
   {
    "n": 25,
    "k": "D",
    "s": "EP-L1",
    "t": "diagnóstico de habilidades de lenguaje"
   },
   {
    "n": 26,
    "k": "B",
    "s": "EP-L2",
    "t": "importancia de la apreciación estética"
   },
   {
    "n": 27,
    "k": "C",
    "s": "EP-L2",
    "t": "exploración de texturas en Sala Cuna"
   },
   {
    "n": 28,
    "k": "D",
    "s": "EP-L2",
    "t": "apreciación de una obra pictórica",
    "f": 1
   },
   {
    "n": 29,
    "k": "B",
    "s": "EP-L2",
    "t": "evaluación musical en Sala Cuna"
   },
   {
    "n": 30,
    "k": "A",
    "s": "EP-E1",
    "t": "interacciones biológicas entre seres vivos"
   },
   {
    "n": 31,
    "k": "C",
    "s": "EP-E1",
    "t": "mezclas y disoluciones"
   },
   {
    "n": 32,
    "k": "D",
    "s": "EP-E1",
    "t": "evidencias de logro en Entorno Natural"
   },
   {
    "n": 33,
    "k": "A",
    "s": "EP-E1",
    "t": "evaluación de acciones para ambientes sostenibles"
   },
   {
    "n": 34,
    "k": "C",
    "s": "EP-E2",
    "t": "derechos de la mujer: voto femenino municipal"
   },
   {
    "n": 35,
    "k": "D",
    "s": "EP-E2",
    "t": "patrimonio material e inmaterial"
   },
   {
    "n": 36,
    "k": "D",
    "s": "EP-E2",
    "t": "OA del entorno sociocultural en el juego"
   },
   {
    "n": 37,
    "k": "B",
    "s": "EP-E2",
    "t": "objetos tecnológicos: diseño y utilidad"
   },
   {
    "n": 38,
    "k": "A",
    "s": "EP-E2",
    "t": "evaluación en Sala Cuna del entorno sociocultural"
   },
   {
    "n": 39,
    "k": "A",
    "s": "EP-E3",
    "t": "atributos de cuerpos geométricos",
    "f": 1
   },
   {
    "n": 40,
    "k": "B",
    "s": "EP-E3",
    "t": "medidas estandarizadas"
   },
   {
    "n": 41,
    "k": "A",
    "s": "EP-E3",
    "t": "clasificación y seriación"
   },
   {
    "n": 42,
    "k": "A",
    "s": "EP-E3",
    "t": "habilidades a la base de una serie"
   }
  ]
 },
 {
  "id": "ECEP-PAR-2022",
  "prueba": "ECEP",
  "asig": "par",
  "nombre": "ECEP Educación Parvularia 2022 y 2023",
  "forma": "EP-N123(22)",
  "minutos": 150,
  "pdf": "cuadernillos/ecep/ECEP-Educacion-Parvularia-2022.pdf",
  "web": "https://evaluaciondocentechile.cl/pruebas-ecep-anteriores/",
  "items": [
   {
    "n": 1,
    "k": "D",
    "s": "EP-C1",
    "t": "experiencia de aprendizaje mediado (Feuerstein)"
   },
   {
    "n": 2,
    "k": "C",
    "s": "EP-C1",
    "t": "modalidades curriculares"
   },
   {
    "n": 3,
    "k": "D",
    "s": "EP-C2",
    "t": "institucionalidad: Subsecretaría de Educación Parvularia"
   },
   {
    "n": 4,
    "k": "C",
    "s": "EP-C2",
    "t": "Ley 20.911: Plan de Formación Ciudadana"
   },
   {
    "n": 5,
    "k": "A",
    "s": "EP-C1",
    "t": "principios pedagógicos en una experiencia de inicio de unidad"
   },
   {
    "n": 6,
    "k": "A",
    "s": "EP-C3",
    "t": "el ambiente educativo como tercer educador"
   },
   {
    "n": 7,
    "k": "D",
    "s": "EP-C3",
    "t": "progresión de los OA de Identidad y Autonomía"
   },
   {
    "n": 8,
    "k": "C",
    "s": "EP-C3",
    "t": "relación entre planificación y evaluación"
   },
   {
    "n": 9,
    "k": "D",
    "s": "EP-C3",
    "t": "comunicación efectiva con las familias"
   },
   {
    "n": 10,
    "k": "A",
    "s": "EP-D1",
    "t": "subetapas sensoriomotrices de Piaget"
   },
   {
    "n": 11,
    "k": "A",
    "s": "EP-D2",
    "t": "estilos de crianza"
   },
   {
    "n": 12,
    "k": "C",
    "s": "EP-D3",
    "t": "desarrollo del equilibrio en el primer año"
   },
   {
    "n": 13,
    "k": "B",
    "s": "EP-D3",
    "t": "hitos del desarrollo motor del lactante",
    "f": 1
   },
   {
    "n": 14,
    "k": "D",
    "s": "EP-D4",
    "t": "alimentación saludable"
   },
   {
    "n": 15,
    "k": "B",
    "s": "EP-D4",
    "t": "Programa Nacional de Inmunizaciones"
   },
   {
    "n": 16,
    "k": "B",
    "s": "EP-D2",
    "t": "autoconcepto y autoestima"
   },
   {
    "n": 17,
    "k": "A",
    "s": "EP-S1",
    "t": "estrategias para la alfabetización emocional"
   },
   {
    "n": 18,
    "k": "A",
    "s": "EP-S1",
    "t": "evidencias de logro en Identidad y Autonomía en Sala Cuna"
   },
   {
    "n": 19,
    "k": "C",
    "s": "EP-S3",
    "t": "instrumento para evaluar la colaboración"
   },
   {
    "n": 20,
    "k": "D",
    "s": "EP-S3",
    "t": "interacciones en la muda y convivencia"
   },
   {
    "n": 21,
    "k": "B",
    "s": "EP-S3",
    "t": "criterios para estrategias de Convivencia y Ciudadanía"
   },
   {
    "n": 22,
    "k": "D",
    "s": "EP-S3",
    "t": "estrategias para el juego con pares"
   },
   {
    "n": 23,
    "k": "B",
    "s": "EP-S3",
    "t": "acuerdos y normas para una convivencia armónica"
   },
   {
    "n": 24,
    "k": "D",
    "s": "EP-S3",
    "t": "evidencias de logro en Convivencia y Ciudadanía"
   },
   {
    "n": 25,
    "k": "B",
    "s": "EP-S2",
    "t": "habilidades a la base de la lateralidad"
   },
   {
    "n": 26,
    "k": "C",
    "s": "EP-S2",
    "t": "tono corporal y esquema corporal"
   },
   {
    "n": 27,
    "k": "D",
    "s": "EP-S2",
    "t": "experiencias integradas en Sala Cuna Menor"
   },
   {
    "n": 28,
    "k": "C",
    "s": "EP-S2",
    "t": "grafomotricidad y signos gráficos"
   },
   {
    "n": 29,
    "k": "A",
    "s": "EP-S2",
    "t": "evaluación de un indicador en Sala Cuna Menor"
   },
   {
    "n": 30,
    "k": "D",
    "s": "EP-S2",
    "t": "motricidad fina en una experiencia integrada"
   },
   {
    "n": 31,
    "k": "C",
    "s": "EP-L1",
    "t": "etapas prelingüística y lingüística"
   },
   {
    "n": 32,
    "k": "A",
    "s": "EP-L1",
    "t": "etapas de desarrollo de la escritura"
   },
   {
    "n": 33,
    "k": "D",
    "s": "EP-L1",
    "t": "actividades para el lenguaje en Sala Cuna Mayor"
   },
   {
    "n": 34,
    "k": "D",
    "s": "EP-L1",
    "t": "recursos para atributos fonológicos",
    "f": 1
   },
   {
    "n": 35,
    "k": "C",
    "s": "EP-L1",
    "t": "evidencias de comprensión de textos"
   },
   {
    "n": 36,
    "k": "B",
    "s": "EP-L1",
    "t": "evaluación de la expresión oral"
   },
   {
    "n": 37,
    "k": "B",
    "s": "EP-L2",
    "t": "importancia de la apreciación estética"
   },
   {
    "n": 38,
    "k": "B",
    "s": "EP-L2",
    "t": "movimientos artísticos",
    "f": 1
   },
   {
    "n": 39,
    "k": "D",
    "s": "EP-L2",
    "t": "imitación de gestos y sonidos en Sala Cuna"
   },
   {
    "n": 40,
    "k": "C",
    "s": "EP-L2",
    "t": "evidencias de logro en la expresión plástica"
   },
   {
    "n": 41,
    "k": "C",
    "s": "EP-L2",
    "t": "retroalimentación en la expresión plástica"
   },
   {
    "n": 42,
    "k": "B",
    "s": "EP-E1",
    "t": "movimientos de la Tierra y sus efectos en los seres vivos"
   },
   {
    "n": 43,
    "k": "A",
    "s": "EP-E1",
    "t": "interacciones biológicas entre seres vivos"
   },
   {
    "n": 44,
    "k": "D",
    "s": "EP-E1",
    "t": "conjeturas sobre fenómenos naturales"
   },
   {
    "n": 45,
    "k": "B",
    "s": "EP-E1",
    "t": "importancia del agua y la energía solar"
   },
   {
    "n": 46,
    "k": "C",
    "s": "EP-E1",
    "t": "retroalimentación en un experimento"
   },
   {
    "n": 47,
    "k": "C",
    "s": "EP-E2",
    "t": "Día Nacional de los Pueblos Indígenas"
   },
   {
    "n": 48,
    "k": "D",
    "s": "EP-E2",
    "t": "patrimonio material e inmaterial"
   },
   {
    "n": 49,
    "k": "C",
    "s": "EP-E2",
    "t": "historia personal y familiar"
   },
   {
    "n": 50,
    "k": "C",
    "s": "EP-E2",
    "t": "evaluación en Sala Cuna del entorno sociocultural"
   },
   {
    "n": 51,
    "k": "A",
    "s": "EP-E2",
    "t": "evidencias de logro en el entorno sociocultural"
   },
   {
    "n": 52,
    "k": "A",
    "s": "EP-E2",
    "t": "roles de la familia y la comunidad"
   },
   {
    "n": 53,
    "k": "D",
    "s": "EP-E3",
    "t": "atributos de figuras 2D y 3D",
    "f": 1
   },
   {
    "n": 54,
    "k": "B",
    "s": "EP-E3",
    "t": "medidas estandarizadas"
   },
   {
    "n": 55,
    "k": "D",
    "s": "EP-E3",
    "t": "cuantificar hasta 20 en situaciones cotidianas"
   },
   {
    "n": 56,
    "k": "A",
    "s": "EP-E3",
    "t": "material para representar números y cantidades"
   },
   {
    "n": 57,
    "k": "A",
    "s": "EP-E3",
    "t": "clasificación y seriación"
   },
   {
    "n": 58,
    "k": "A",
    "s": "EP-E3",
    "t": "diagnóstico de un OA matemático en Sala Cuna"
   }
  ]
 },
 {
  "id": "ECEP-PAR-2024",
  "prueba": "ECEP",
  "asig": "par",
  "nombre": "ECEP Educación Parvularia 2024",
  "forma": "EP-N123(24)",
  "minutos": 150,
  "pdf": "cuadernillos/ecep/ECEP-Educacion-Parvularia-2024.pdf",
  "web": "https://evaluaciondocentechile.cl/pruebas-ecep-anteriores/",
  "items": [
   {
    "n": 1,
    "k": "C",
    "s": "EP-C1",
    "t": "diferencia entre juego y actividad lúdica"
   },
   {
    "n": 2,
    "k": "C",
    "s": "EP-C2",
    "t": "Ley 20.911: Plan de Formación Ciudadana"
   },
   {
    "n": 3,
    "k": "D",
    "s": "EP-C3",
    "t": "experiencias y evidencias con pertinencia cultural"
   },
   {
    "n": 4,
    "k": "D",
    "s": "EP-C2",
    "t": "decreto sobre los primeros niveles de educación formal"
   },
   {
    "n": 5,
    "k": "C",
    "s": "EP-D4",
    "t": "apoyo inclusivo a un párvulo con TEA"
   },
   {
    "n": 6,
    "k": "C",
    "s": "EP-S3",
    "t": "evidencias de resolución pacífica de conflictos"
   },
   {
    "n": 7,
    "k": "B",
    "s": "EP-E3",
    "t": "progresión de nociones de ubicación espacial"
   },
   {
    "n": 8,
    "k": "B",
    "s": "EP-C3",
    "t": "evaluación auténtica"
   },
   {
    "n": 9,
    "k": "C",
    "s": "EP-C3",
    "t": "trabajo colaborativo con la familia y la comunidad"
   },
   {
    "n": 10,
    "k": "B",
    "s": "EP-L1",
    "t": "teorías de la adquisición del lenguaje",
    "f": 1
   },
   {
    "n": 11,
    "k": "B",
    "s": "EP-S1",
    "t": "autonomía en estaciones de trabajo"
   },
   {
    "n": 12,
    "k": "A",
    "s": "EP-D2",
    "t": "apego y adaptación al jardín"
   },
   {
    "n": 13,
    "k": "A",
    "s": "EP-S3",
    "t": "sentido de las normas de convivencia"
   },
   {
    "n": 14,
    "k": "B",
    "s": "EP-D2",
    "t": "estilos de crianza: estilo permisivo"
   },
   {
    "n": 15,
    "k": "D",
    "s": "EP-S2",
    "t": "desempeños esperados en desplazamientos"
   },
   {
    "n": 16,
    "k": "A",
    "s": "EP-D4",
    "t": "primeros auxilios"
   },
   {
    "n": 17,
    "k": "C",
    "s": "EP-D4",
    "t": "hábitos de alimentación saludable"
   },
   {
    "n": 18,
    "k": "A",
    "s": "EP-D2",
    "t": "autoestima en la primera infancia"
   },
   {
    "n": 19,
    "k": "D",
    "s": "EP-S1",
    "t": "rasgos de identidad en experiencias integradas"
   },
   {
    "n": 20,
    "k": "D",
    "s": "EP-S1",
    "t": "evidencias de logro al planificar proyectos y juegos"
   },
   {
    "n": 21,
    "k": "D",
    "s": "EP-S1",
    "t": "autoconcepto y valoración de sí mismo"
   },
   {
    "n": 22,
    "k": "D",
    "s": "EP-S3",
    "t": "funciones ejecutivas, convivencia y ciudadanía"
   },
   {
    "n": 23,
    "k": "A",
    "s": "EP-S3",
    "t": "participación y ciudadanía en la jornada"
   },
   {
    "n": 24,
    "k": "D",
    "s": "EP-S3",
    "t": "estrategias para actividades colaborativas"
   },
   {
    "n": 25,
    "k": "A",
    "s": "EP-S3",
    "t": "empatía en el juego"
   },
   {
    "n": 26,
    "k": "A",
    "s": "EP-S3",
    "t": "desempeños esperados en Convivencia y Ciudadanía"
   },
   {
    "n": 27,
    "k": "C",
    "s": "EP-S2",
    "t": "evaluación de la motricidad fina en Sala Cuna"
   },
   {
    "n": 28,
    "k": "D",
    "s": "EP-D3",
    "t": "progresión de la prensión"
   },
   {
    "n": 29,
    "k": "D",
    "s": "EP-S2",
    "t": "experiencias motrices desafiantes"
   },
   {
    "n": 30,
    "k": "B",
    "s": "EP-L2",
    "t": "expresión corporal integrada con movimiento"
   },
   {
    "n": 31,
    "k": "C",
    "s": "EP-S2",
    "t": "evaluación de la coordinación y precisión"
   },
   {
    "n": 32,
    "k": "B",
    "s": "EP-D3",
    "t": "equilibrio dinámico"
   },
   {
    "n": 33,
    "k": "C",
    "s": "EP-L1",
    "t": "disfrutar de la literatura"
   },
   {
    "n": 34,
    "k": "B",
    "s": "EP-L1",
    "t": "atributos fonológicos: sonidos iniciales y finales"
   },
   {
    "n": 35,
    "k": "A",
    "s": "EP-L1",
    "t": "producción de signos gráficos"
   },
   {
    "n": 36,
    "k": "A",
    "s": "EP-L1",
    "t": "evidencias de discriminación auditiva"
   },
   {
    "n": 37,
    "k": "D",
    "s": "EP-L1",
    "t": "lectura de logos y símbolos"
   },
   {
    "n": 38,
    "k": "D",
    "s": "EP-L1",
    "t": "reconocimiento de palabras y fonemas"
   },
   {
    "n": 39,
    "k": "B",
    "s": "EP-L2",
    "t": "movimientos artísticos"
   },
   {
    "n": 40,
    "k": "D",
    "s": "EP-L2",
    "t": "cualidades del sonido: intensidad"
   },
   {
    "n": 41,
    "k": "B",
    "s": "EP-L2",
    "t": "expresión plástica de emociones"
   },
   {
    "n": 42,
    "k": "B",
    "s": "EP-L2",
    "t": "evaluación de la expresión corporal"
   },
   {
    "n": 43,
    "k": "C",
    "s": "EP-L2",
    "t": "etapas del dibujo infantil",
    "f": 1
   },
   {
    "n": 44,
    "k": "C",
    "s": "EP-E1",
    "t": "observación de seres vivos"
   },
   {
    "n": 45,
    "k": "D",
    "s": "EP-E1",
    "t": "tipos de reproducción de especies marinas"
   },
   {
    "n": 46,
    "k": "C",
    "s": "EP-E1",
    "t": "elementos representativos del entorno natural"
   },
   {
    "n": 47,
    "k": "C",
    "s": "EP-E1",
    "t": "evaluación de acciones para ambientes sostenibles"
   },
   {
    "n": 48,
    "k": "A",
    "s": "EP-E1",
    "t": "propiedades de elementos naturales"
   },
   {
    "n": 49,
    "k": "B",
    "s": "EP-S3",
    "t": "instituciones y toma de decisiones democráticas"
   },
   {
    "n": 50,
    "k": "C",
    "s": "EP-E2",
    "t": "formas de vida de las comunidades"
   },
   {
    "n": 51,
    "k": "D",
    "s": "EP-E2",
    "t": "pueblo mapuche y experiencias integradas"
   },
   {
    "n": 52,
    "k": "A",
    "s": "EP-E2",
    "t": "evaluación de actividades de la comunidad"
   },
   {
    "n": 53,
    "k": "A",
    "s": "EP-E2",
    "t": "utensilios domésticos y objetos tecnológicos"
   },
   {
    "n": 54,
    "k": "B",
    "s": "EP-E2",
    "t": "evidencias de logro en el entorno sociocultural"
   },
   {
    "n": 55,
    "k": "A",
    "s": "EP-E3",
    "t": "aprendizaje de la clasificación"
   },
   {
    "n": 56,
    "k": "D",
    "s": "EP-E3",
    "t": "iniciar el aprendizaje de patrones"
   },
   {
    "n": 57,
    "k": "A",
    "s": "EP-E3",
    "t": "progresión de patrones"
   },
   {
    "n": 58,
    "k": "A",
    "s": "EP-E3",
    "t": "evaluación de atributos de tamaño"
   },
   {
    "n": 59,
    "k": "A",
    "s": "EP-E3",
    "t": "resolución de situaciones concretas en Sala Cuna"
   },
   {
    "n": 60,
    "k": "B",
    "s": "EP-E3",
    "t": "seriación con material concreto"
   }
  ]
 }
];
