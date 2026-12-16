/*
 * Temario ECEP 2026 — Educación Media Matemática (CPEIP, Mineduc).
 * Los indicadores se transcriben del documento oficial del temario.
 * La vinculación curricular es orientativa: verifique los OA específicos
 * en https://www.curriculumnacional.cl
 */
window.ECEP_TEMARIO = [
  {
    id: 'N', nombre: 'Números', color: '#2f6fde', icono: '🔢',
    subejes: [
      {
        id: 'N1', nombre: 'Sistemas numéricos',
        indicadores: [
          'Caracterizar números reales, racionales e irracionales, en función de las nociones básicas de estos conjuntos numéricos.',
          'Ordenar y comparar números reales, utilizando diversas estrategias (cálculo, arreglos esquemáticos, representaciones, etc.).',
          'Resolver problemas rutinarios o no rutinarios que involucren reconocer y aplicar las propiedades de los números reales en su solución.',
          'Resolver problemas que involucren adición, sustracción, multiplicación y división de números complejos, y el concepto de conjugado y módulo, en forma pictórica y simbólica.'
        ],
        curriculo: {
          niveles: '1° medio (racionales) · 2° medio (números reales) · 3° medio FG (números complejos)',
          eje: 'Números',
          paes: 'M1: racionales y reales · M2: contenidos de 3° y 4° medio'
        }
      },
      {
        id: 'N2', nombre: 'Potencias, raíces y logaritmos',
        indicadores: [
          'Relacionar potencias, raíces enésimas y logaritmos mediante conversiones y operaciones aritméticas.',
          'Resolver operaciones con potencias, raíces enésimas y/o logaritmos, aplicando propiedades.',
          'Resolver problemas rutinarios o no rutinarios que involucren modelar situaciones contextualizadas mediante potencias, raíces enésimas y/o logaritmos.'
        ],
        curriculo: {
          niveles: '1° medio (potencias de base racional) · 2° medio (relación entre potencias, raíces enésimas y logaritmos)',
          eje: 'Números',
          paes: 'M1'
        }
      }
    ]
  },
  {
    id: 'A', nombre: 'Álgebra', color: '#8a4fd6', icono: '📈',
    subejes: [
      {
        id: 'A1', nombre: 'Funciones',
        indicadores: [
          'Identificar y determinar asíntotas verticales y horizontales en la gráfica de las funciones o a partir de su expresión algebraica.',
          'Representar la composición de funciones a partir de funciones conocidas.',
          'Determinar la función inversa de funciones sencillas (lineal, afín, cuadrática, raíz cuadrada, logarítmica y exponencial), considerando dominio y recorrido.',
          'Identificar características gráficas de funciones, tales como ejes y puntos de simetría.',
          'Relacionar las raíces de la ecuación cuadrática con la gráfica de la función y/o con el discriminante.',
          'Resolver problemas que involucren ecuaciones de segundo grado, interpretando y analizando las soluciones.',
          'Identificar la gráfica de una función raíz cuadrada y representar algebraicamente una gráfica dada, considerando restricciones y dominios de validez.',
          'Resolver problemas que involucren modelar situaciones mediante las funciones logarítmica o exponencial.'
        ],
        curriculo: {
          niveles: '1° medio (función afín) · 2° medio (cuadrática, raíz cuadrada, inversa) · 3° medio FG (exponencial y logarítmica)',
          eje: 'Álgebra y funciones',
          paes: 'M1: lineal, afín y cuadrática · M2: exponencial, logarítmica y otras'
        }
      },
      {
        id: 'A2', nombre: 'Ecuaciones, inecuaciones y sistemas',
        indicadores: [
          'Traducir problemas a sistemas de ecuaciones, definiendo adecuadamente las incógnitas.',
          'Resolver problemas que se modelen con sistemas de ecuaciones lineales, analizando la existencia y pertinencia de las soluciones.',
          'Resolver problemas que se modelen con inecuaciones o sistemas de inecuaciones lineales, analizando la existencia y pertinencia de las soluciones.',
          'Resolver inecuaciones cuadráticas, fraccionarias y/o con valor absoluto.'
        ],
        curriculo: {
          niveles: '1° medio (sistemas de ecuaciones lineales) · 2° medio (ecuaciones cuadráticas) · profundización disciplinar (inecuaciones cuadráticas, fraccionarias y con valor absoluto)',
          eje: 'Álgebra y funciones',
          paes: 'M1: sistemas e inecuaciones lineales · M2: profundización'
        }
      }
    ]
  },
  {
    id: 'G', nombre: 'Geometría', color: '#0e9f6e', icono: '📐',
    subejes: [
      {
        id: 'G1', nombre: 'Ángulos en la circunferencia',
        indicadores: [
          'Relacionar las propiedades relativas a ángulos en la circunferencia y/o determinar medidas de ángulos utilizando criterios de congruencia y semejanza.'
        ],
        curriculo: {
          niveles: 'Profundización disciplinar (geometría euclidiana)',
          eje: 'Geometría',
          paes: 'Conocimiento disciplinar del docente'
        }
      },
      {
        id: 'G2', nombre: 'Semejanza y proporcionalidad',
        indicadores: [
          'Resolver situaciones problemáticas que involucren razones trigonométricas, analizando la pertinencia de las soluciones.',
          'Caracterizar propiedades de lados, ángulos, perímetro y área de figuras semejantes o congruentes en homotecias.',
          'Resolver situaciones problemáticas que se modelen mediante el teorema de Euclides, analizando la pertinencia de las soluciones.'
        ],
        curriculo: {
          niveles: '1° medio (homotecia, semejanza, teorema de Tales) · 2° medio (razones trigonométricas)',
          eje: 'Geometría',
          paes: 'M1'
        }
      },
      {
        id: 'G3', nombre: 'Áreas, volúmenes y cuerpos',
        indicadores: [
          'Calcular volúmenes y áreas de cuerpos generados por rotación o traslación de figuras planas.',
          'Resolver problemas de áreas y volúmenes de cuerpos generados por rotación o traslación, verificando conjeturas.',
          'Determinar perímetros y áreas de segmentos y sectores circulares.',
          'Resolver problemas no rutinarios de volúmenes de conos y/o esferas, y/o áreas de regiones en sus superficies.'
        ],
        curriculo: {
          niveles: '1° medio (cono) · 2° medio (esfera)',
          eje: 'Geometría',
          paes: 'M1'
        }
      },
      {
        id: 'G4', nombre: 'Vectores',
        indicadores: [
          'Representar homotecias en forma vectorial, como el producto de un vector por un escalar.'
        ],
        curriculo: {
          niveles: '8° básico (vectores y traslaciones) · 1° medio (homotecia en forma vectorial)',
          eje: 'Geometría',
          paes: 'M1'
        }
      }
    ]
  },
  {
    id: 'D', nombre: 'Datos y azar', color: '#d97706', icono: '🎲',
    subejes: [
      {
        id: 'D1', nombre: 'Estadística',
        indicadores: [
          'Comparar y/o concluir sobre dos o más muestras usando medidas de tendencia central y/o dispersión (rango, varianza y desviación estándar).',
          'Comparar y/o concluir sobre dos o más muestras usando medidas de posición (cuartiles, percentiles).',
          'Interpretar información conocida de probabilidades en el lenguaje de las variables aleatorias.'
        ],
        curriculo: {
          niveles: '1° medio (medidas de posición, diagramas de caja) · 2° medio (variable aleatoria) · 3° medio FG (medidas de dispersión)',
          eje: 'Probabilidad y estadística',
          paes: 'M1: posición y tendencia central · M2: dispersión'
        }
      },
      {
        id: 'D2', nombre: 'Probabilidad',
        indicadores: [
          'Relacionar la distribución teórica de una variable aleatoria con la distribución empírica de datos.',
          'Determinar probabilidades de eventos dada la función de probabilidad de una variable aleatoria discreta.',
          'Resolver problemas con el modelo de Laplace para establecer inferencias, verificar o refutar conjeturas.',
          'Resolver problemas con sucesos dependientes e independientes y probabilidad condicionada.',
          'Evaluar qué situaciones se representan con un modelo binomial o normal.',
          'Resolver problemas que involucren el modelo normal.'
        ],
        curriculo: {
          niveles: '2° medio (variable aleatoria, Laplace) · 3° medio FG (probabilidad condicional) · 4° medio y profundización (modelos binomial y normal)',
          eje: 'Probabilidad y estadística',
          paes: 'M1: Laplace y reglas · M2: condicional y modelos'
        }
      }
    ]
  },
  {
    id: 'P', nombre: 'Enseñanza y aprendizaje', color: '#db2777', icono: '🧑‍🏫',
    subejes: [
      {
        id: 'P1', nombre: 'Estrategias de enseñanza',
        indicadores: [
          'Determinar estrategias metodológicas y/o actividades para abordar objetivos o habilidades de la asignatura.',
          'Determinar el uso apropiado de distintas representaciones: analogías, ilustraciones, explicaciones, metáforas, ejemplos, contraejemplos, demostraciones.',
          'Identificar, en situaciones de aula, intervenciones pedagógicas que favorecen el aprendizaje.',
          'Seleccionar recursos didácticos variados y pertinentes a un objetivo y sus actividades.',
          'Evaluar el uso de estrategias o actividades en función de los énfasis curriculares de la asignatura.',
          'Distinguir estrategias para enfrentar las dificultades de aprendizaje de los estudiantes.'
        ],
        curriculo: {
          niveles: 'Todos los niveles · Habilidades: resolver problemas, argumentar y comunicar, modelar, representar',
          eje: 'Conocimiento pedagógico del contenido',
          paes: 'No aplica (dominio pedagógico)'
        }
      },
      {
        id: 'P2', nombre: 'Aprendizaje y errores',
        indicadores: [
          'Identificar los conocimientos previos requeridos para abordar los distintos aprendizajes.',
          'Identificar errores comunes en la asignatura, para retroalimentar y promover el aprendizaje a partir del error.'
        ],
        curriculo: {
          niveles: 'Todos los niveles',
          eje: 'Conocimiento pedagógico del contenido',
          paes: 'No aplica (dominio pedagógico)'
        }
      },
      {
        id: 'P3', nombre: 'Evaluación',
        indicadores: [
          'Identificar los indicadores de evaluación y desempeños que dan cuenta de los objetivos de aprendizaje.',
          'Caracterizar prácticas e interacciones pedagógicas que retroalimentan formativamente el aprendizaje.'
        ],
        curriculo: {
          niveles: 'Todos los niveles · Decreto 67/2018 de evaluación',
          eje: 'Conocimiento pedagógico del contenido',
          paes: 'No aplica (dominio pedagógico)'
        }
      }
    ]
  }
];

/* Índices de ayuda */
window.ECEP_SUBEJES = {};
window.ECEP_TEMARIO.forEach(function (d) {
  d.subejes.forEach(function (s) {
    window.ECEP_SUBEJES[s.id] = Object.assign({ dominio: d.id, dominioNombre: d.nombre, color: d.color, icono: d.icono }, s);
  });
});
