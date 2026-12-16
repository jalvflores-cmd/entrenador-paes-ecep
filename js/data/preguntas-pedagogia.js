/*
 * Banco de preguntas — Dominio 5: Enseñanza-aprendizaje en la asignatura de Matemática.
 * Situaciones pedagógicas contextualizadas (conocimiento pedagógico del contenido).
 */
window.ECEP_BANCO = (window.ECEP_BANCO || []).concat([
  /* ───────────── P1 · Estrategias de enseñanza ───────────── */
  {
    id: 'P1-01', sub: 'P1', dif: 1, paes: null,
    enun: 'Situación de aula: en 1° medio, varios estudiantes escriben (a + b)² = a² + b². ¿Qué intervención favorece más la comprensión del error?',
    alts: [
      { t: 'Mostrar un contraejemplo numérico, (2 + 3)² = 25 ≠ 13, y representar (a + b)² como el área de un cuadrado de lado a + b dividido en cuatro regiones.', ok: true, fb: 'Correcto. Combina un contraejemplo (genera conflicto cognitivo) con una representación geométrica que explica el término 2ab.' },
      { t: 'Repetir la fórmula correcta y pedir que la escriban diez veces en el cuaderno.', fb: 'La repetición mecánica no aborda el origen del error (sobregeneralizar la distributividad) ni genera comprensión.' },
      { t: 'Asignar una guía con 30 ejercicios similares para practicar.', fb: 'Sin entender por qué la regla es incorrecta, los estudiantes tienden a repetir el error en la práctica.' },
      { t: 'Indicar que la respuesta está mala y continuar con el siguiente contenido.', fb: 'Ignora una oportunidad de aprendizaje basado en el error; el error persistirá.' }
    ],
    pasos: [
      { p: '¿Cuál es el origen probable del error?', r: 'Sobregeneralizar la distributividad: tratar (a + b)² como si fuera 2(a + b).' },
      { p: '¿Qué recursos generan conflicto cognitivo?', r: 'Un contraejemplo numérico simple.' },
      { p: '¿Qué representación explica el término faltante?', r: 'El modelo de área: un cuadrado de lado a + b formado por a², b² y dos rectángulos ab.' }
    ],
    pista: 'Busca la opción que combine detectar el error con explicar por qué ocurre.',
    ped: 'El temario pide determinar el uso de representaciones (ilustraciones, contraejemplos, demostraciones) que hacen comprensibles los contenidos.'
  },
  {
    id: 'P1-02', sub: 'P1', dif: 2, paes: null,
    enun: 'Un profesor de 2° medio pide a sus estudiantes que, en parejas, expliquen por qué √2 no puede escribirse como una fracción, y luego presenten su razonamiento al curso. ¿Qué habilidad de las Bases Curriculares se trabaja <b>principalmente</b>?',
    alts: [
      { t: 'Argumentar y comunicar.', ok: true, fb: 'Correcto. Justificar una afirmación matemática y comunicarla a otros es el núcleo de esta habilidad.' },
      { t: 'Modelar.', fb: 'Modelar implica construir un modelo matemático de una situación (por ejemplo, una función para un fenómeno). Aquí no hay situación a modelar.' },
      { t: 'Representar.', fb: 'Representar implica usar y transitar entre representaciones (gráficas, tablas, símbolos). No es el foco de esta actividad.' },
      { t: 'Ninguna: es una actividad de cálculo.', fb: 'No se pide calcular, sino justificar y explicar. Las cuatro habilidades son: resolver problemas, argumentar y comunicar, modelar y representar.' }
    ],
    pasos: [
      { p: '¿Cuáles son las cuatro habilidades de Matemática en las Bases Curriculares?', r: 'Resolver problemas, argumentar y comunicar, modelar y representar.' },
      { p: '¿Qué hacen los estudiantes en la actividad?', r: 'Justifican por qué algo es verdadero y lo explican a otros.' }
    ],
    pista: 'Fíjate en el verbo de la actividad: "expliquen por qué".',
    ped: 'Identificar la habilidad que trabaja una actividad es clave para alinear la planificación con los énfasis curriculares.'
  },
  {
    id: 'P1-03', sub: 'P1', dif: 1, paes: null,
    enun: 'Una profesora quiere que sus estudiantes descubran cómo cambian las longitudes y las áreas de una figura al aplicar homotecias con distintas razones. ¿Qué recurso es más pertinente?',
    alts: [
      { t: 'Un software de geometría dinámica, con un deslizador para la razón k que permita observar la figura y medir lados y áreas.', ok: true, fb: 'Correcto. Permite explorar muchos casos, formular conjeturas (lados × |k|, áreas × k²) y verificarlas.' },
      { t: 'Una calculadora científica.', fb: 'Sirve para calcular, pero no permite visualizar ni explorar la transformación.' },
      { t: 'Una tabla de logaritmos.', fb: 'No tiene relación con el objetivo de la actividad.' },
      { t: 'Un listado de ejercicios con la fórmula ya entregada.', fb: 'Entregar la fórmula impide que los estudiantes descubran la relación, que es el objetivo planteado.' }
    ],
    pasos: [
      { p: '¿Cuál es el objetivo de la actividad?', r: 'Que los estudiantes descubran (exploren y conjeturen) relaciones en homotecias.' },
      { p: '¿Qué características debe tener el recurso?', r: 'Permitir manipular la razón, observar cambios y medir.' }
    ],
    pista: 'El verbo clave es "descubran".',
    ped: 'Seleccionar recursos pertinentes al objetivo (no solo "atractivos") es un indicador explícito del temario.'
  },
  {
    id: 'P1-04', sub: 'P1', dif: 2, paes: null,
    enun: 'Para introducir la noción de probabilidad frecuencial en 2° medio, ¿cuál actividad es más adecuada?',
    alts: [
      { t: 'Que los grupos lancen un dado muchas veces, registren la frecuencia relativa de cada cara y comparen cómo se acerca a 1/6 a medida que aumentan los lanzamientos, juntando los datos del curso.', ok: true, fb: 'Correcto. Relaciona distribución empírica y teórica, y permite observar la estabilización de la frecuencia relativa (ley de los grandes números).' },
      { t: 'Dictar la definición de Laplace y resolver ejemplos en la pizarra.', fb: 'Laplace es la probabilidad clásica (teórica), no la frecuencial; además la actividad no involucra a los estudiantes en la experimentación.' },
      { t: 'Lanzar un dado 5 veces y concluir la probabilidad de cada cara.', fb: 'Con tan pocos lanzamientos la frecuencia relativa varía mucho; la idea central es la estabilización con muchas repeticiones.' },
      { t: 'Calcular probabilidades con la fórmula binomial.', fb: 'La binomial es un contenido posterior y no introduce la noción frecuencial.' }
    ],
    pasos: [
      { p: '¿Qué es la probabilidad frecuencial?', r: 'La frecuencia relativa a la que tiende un evento cuando el experimento se repite muchas veces.' },
      { p: '¿Qué condición debe tener la actividad?', r: 'Muchas repeticiones, registro de datos y comparación con el valor teórico.' }
    ],
    pista: 'La clave es "a medida que aumentan los lanzamientos".',
    ped: 'Juntar los datos de todos los grupos (o simular con planilla) aumenta las repeticiones y hace visible la estabilización.'
  },
  {
    id: 'P1-05', sub: 'P1', dif: 2, paes: null,
    enun: 'Varios estudiantes confunden P(A|B) con P(B|A) al resolver problemas. ¿Qué estrategia es más efectiva para abordar esta dificultad?',
    alts: [
      { t: 'Trabajar con tablas de doble entrada o árboles usando frecuencias naturales (por ejemplo, "de 1000 personas…") y comparar explícitamente "de los A, cuántos son B" con "de los B, cuántos son A".', ok: true, fb: 'Correcto. Las frecuencias naturales hacen visible qué grupo es el total de referencia en cada condicional.' },
      { t: 'Enfatizar que la fórmula es P(A|B) = P(A∩B)/P(B) y pedir que la memoricen.', fb: 'Memorizar la fórmula no resuelve la confusión sobre cuál evento es la condición.' },
      { t: 'Evitar los problemas de probabilidad condicional por ser demasiado difíciles.', fb: 'Evitar el contenido no supera la dificultad; además es un objetivo del currículum de 3° medio.' },
      { t: 'Explicar que P(A|B) y P(B|A) son iguales cuando los eventos son excluyentes.', fb: 'Es incorrecto: si A y B son excluyentes, ambas valen 0, lo que no aclara la confusión general.' }
    ],
    pasos: [
      { p: '¿Cuál es la raíz de la confusión?', r: 'No identificar cuál es el grupo de referencia (la condición).' },
      { p: '¿Qué representación muestra el grupo de referencia?', r: 'Tablas de doble entrada o árboles con frecuencias naturales.' }
    ],
    pista: '¿Qué representación hace visible "de quiénes" se está hablando?',
    ped: 'Distinguir estrategias para enfrentar dificultades de aprendizaje es un indicador del dominio 5.1.'
  },
  /* ───────────── P2 · Aprendizaje y errores ───────────── */
  {
    id: 'P2-01', sub: 'P2', dif: 1, paes: null,
    enun: '¿Cuál es el conocimiento previo <b>más directamente necesario</b> para comprender el concepto de logaritmo?',
    alts: [
      { t: 'Potencias y sus propiedades.', ok: true, fb: 'Correcto. El logaritmo es el exponente al que hay que elevar la base; sus propiedades derivan de las de las potencias.' },
      { t: 'El teorema de Pitágoras.', fb: 'No tiene relación directa con el concepto de logaritmo.' },
      { t: 'La resolución de ecuaciones cuadráticas.', fb: 'Se usa en algunas ecuaciones logarítmicas, pero no es necesaria para comprender el concepto.' },
      { t: 'Las razones trigonométricas.', fb: 'No es un conocimiento previo para logaritmos.' }
    ],
    pasos: [
      { p: '¿Cómo se define logₐ b?', r: 'Es el número c tal que aᶜ = b.' },
      { p: '¿De dónde provienen sus propiedades?', r: 'De las propiedades de las potencias: log(xy) = log x + log y proviene de aᵐ · aⁿ = aᵐ⁺ⁿ.' }
    ],
    pista: 'Revisa la definición del logaritmo.',
    ped: 'Activar conocimientos previos al inicio de la clase (por ejemplo, con una tabla de potencias de 2) facilita el anclaje del nuevo concepto.'
  },
  {
    id: 'P2-02', sub: 'P2', dif: 2, paes: null,
    enun: 'Un estudiante resuelve x² = 9x dividiendo ambos lados por x y obtiene x = 9. ¿Qué error cometió y cuál es la retroalimentación más adecuada?',
    alts: [
      { t: 'Perdió la solución x = 0 al dividir por x, que podría ser cero. Pedirle que verifique si x = 0 cumple la ecuación y que resuelva factorizando: x(x − 9) = 0.', ok: true, fb: 'Correcto. Identifica el error conceptual (dividir por una expresión que puede ser 0) y propone que el estudiante descubra la solución perdida.' },
      { t: 'Cometió un error de cálculo: la respuesta correcta es x = 3.', fb: 'x = 3 no cumple la ecuación (9 ≠ 27). Las soluciones son x = 0 y x = 9.' },
      { t: 'No hay error, la respuesta es correcta.', fb: 'x = 9 es solución, pero falta x = 0: el conjunto solución es incompleto.' },
      { t: 'Debe usar siempre la fórmula general, sin explicarle más.', fb: 'Indicar un procedimiento sin explicar por qué falló el suyo no promueve el aprendizaje a partir del error.' }
    ],
    pasos: [
      { p: '¿Cuáles son las soluciones reales de x² = 9x?', r: 'x² − 9x = 0 → x(x − 9) = 0 → x = 0 o x = 9.' },
      { p: '¿Qué paso hizo perder una solución?', r: 'Dividir por x, lo que supone x ≠ 0.' },
      { p: '¿Qué caracteriza una retroalimentación formativa?', r: 'Identifica el error, explica su causa y orienta al estudiante a corregirlo por sí mismo.' }
    ],
    pista: 'Reemplaza x = 0 en la ecuación original.',
    ped: 'El temario pide identificar errores comunes para retroalimentar y promover el aprendizaje a partir del error.'
  },
  {
    id: 'P2-03', sub: 'P2', dif: 1, paes: null,
    enun: 'Un estudiante afirma que 2⁻³ = −8. ¿Qué intervención aborda mejor el origen del error?',
    alts: [
      { t: 'Analizar el patrón 2³ = 8, 2² = 4, 2¹ = 2, 2⁰ = 1, 2⁻¹ = 1/2…, observando que al bajar el exponente se divide por 2, y concluir que 2⁻³ = 1/8.', ok: true, fb: 'Correcto. El patrón da sentido al exponente negativo como recíproco, en lugar de imponer una regla.' },
      { t: 'Decirle que "el negativo se va abajo" y que lo memorice.', fb: 'Es una regla sin significado; puede generar nuevos errores (por ejemplo, con (−2)³).' },
      { t: 'Explicarle que el exponente negativo cambia el signo de la base.', fb: 'Esto refuerza justamente el error del estudiante.' },
      { t: 'Darle la respuesta correcta y continuar.', fb: 'No aborda el origen del error (confundir exponente negativo con resultado negativo).' }
    ],
    pasos: [
      { p: '¿Qué confusión revela el error?', r: 'Asociar exponente negativo con resultado negativo.' },
      { p: '¿Qué estrategia construye significado?', r: 'Un patrón numérico que extiende las potencias a exponentes 0 y negativos.' }
    ],
    pista: '¿Qué ocurre al pasar de 2³ a 2² a 2¹…?',
    ped: 'Las regularidades y patrones son un recurso didáctico potente para justificar convenciones matemáticas.'
  },
  {
    id: 'P2-04', sub: 'P2', dif: 1, paes: null,
    enun: 'Un estudiante dice: "Multiplicar siempre hace que un número sea más grande". ¿Cuál es la mejor respuesta del docente?',
    alts: [
      { t: 'Pedirle que calcule 6 · 0,5 y 6 · 1/3, y que formule cuándo multiplicar agranda y cuándo achica.', ok: true, fb: 'Correcto. Los contraejemplos generan conflicto cognitivo y la formulación de una nueva regla (factor mayor o menor que 1) promueve la argumentación.' },
      { t: 'Decirle que eso es correcto con números naturales y no profundizar.', fb: 'Incluso en naturales, multiplicar por 1 o por 0 no agranda. Dejar la creencia sin cuestionar genera dificultades con racionales.' },
      { t: 'Explicarle la definición de multiplicación de fracciones.', fb: 'Un procedimiento no cuestiona directamente la creencia del estudiante.' },
      { t: 'Darle ejercicios de multiplicación de números naturales.', fb: 'Refuerza la creencia errónea en lugar de cuestionarla.' }
    ],
    pasos: [
      { p: '¿Qué tipo de concepción tiene el estudiante?', r: 'Una generalización válida en algunos casos (naturales > 1) extendida indebidamente.' },
      { p: '¿Qué recurso cuestiona una afirmación universal?', r: 'El contraejemplo.' }
    ],
    pista: 'Busca un contraejemplo.',
    ped: 'Analogías, ejemplos y contraejemplos son representaciones nombradas explícitamente en el temario.'
  },
  /* ───────────── P3 · Evaluación ───────────── */
  {
    id: 'P3-01', sub: 'P3', dif: 2, paes: null,
    enun: 'Para un objetivo sobre la función cuadrática en 2° medio, ¿cuál de las siguientes opciones es un <b>indicador de evaluación</b> adecuado?',
    alts: [
      { t: 'Determinan la cantidad de puntos de intersección de la parábola con el eje X a partir del discriminante.', ok: true, fb: 'Correcto. Es un desempeño observable y evaluable, alineado con el objetivo.' },
      { t: 'El docente proyecta un video sobre parábolas en la arquitectura.', fb: 'Describe una actividad del docente, no un desempeño del estudiante.' },
      { t: 'Los estudiantes trabajan en grupos de cuatro.', fb: 'Describe una forma de organización, no un desempeño evaluable.' },
      { t: 'Comprenden la función cuadrática.', fb: 'Es demasiado general: "comprender" no es directamente observable. Un indicador precisa una acción concreta.' }
    ],
    pasos: [
      { p: '¿Qué es un indicador de evaluación?', r: 'Un desempeño observable del estudiante que evidencia el logro de un objetivo.' },
      { p: 'Revisa cada opción: ¿quién actúa?, ¿es observable?', r: 'Solo la primera describe una acción observable del estudiante vinculada al objetivo.' }
    ],
    pista: 'Un indicador dice qué hace el estudiante y se puede observar.',
    ped: 'Los Programas de Estudio del Mineduc presentan indicadores de evaluación para cada OA; analizarlos ayuda a planificar evaluaciones alineadas.'
  },
  {
    id: 'P3-02', sub: 'P3', dif: 1, paes: null,
    enun: 'Un estudiante resolvió 3x − 5 = 10 y obtuvo x = 5/3. ¿Cuál es la retroalimentación más formativa?',
    alts: [
      { t: '"Planteaste bien el despeje, pero revisa el signo al trasladar el −5. ¿Qué obtienes si reemplazas tu resultado en la ecuación original?"', ok: true, fb: 'Correcto. Reconoce lo logrado, focaliza el error y promueve que el estudiante se autocorrija (verificación).' },
      { t: '"Incorrecto. La respuesta es x = 5."', fb: 'Entrega la respuesta sin orientar sobre el error; no promueve la autorregulación.' },
      { t: '"Está malo, vuelve a hacerlo."', fb: 'No entrega información sobre qué mejorar.' },
      { t: '"Mira cómo lo hizo tu compañero."', fb: 'Puede ser útil como modelamiento, pero no ayuda al estudiante a comprender su propio error.' }
    ],
    pasos: [
      { p: '¿Cuál fue el error del estudiante?', r: 'Restó 5 en lugar de sumarlo: 3x = 5 → x = 5/3. Lo correcto: 3x = 15 → x = 5.' },
      { p: '¿Qué características tiene una retroalimentación formativa?', r: 'Es específica, oportuna, señala logros y orienta la mejora sin dar la respuesta.' }
    ],
    pista: 'Busca la retroalimentación que deja al estudiante pensando.',
    ped: 'El Decreto 67/2018 enfatiza la evaluación formativa y la retroalimentación como parte central del proceso de enseñanza.'
  },
  {
    id: 'P3-03', sub: 'P3', dif: 2, paes: null,
    enun: 'Una tarifa de taxi se modela por C(d) = 1500d + 450, con d en km. ¿Qué pregunta de evaluación permite evidenciar <b>comprensión</b> (y no solo cálculo) de la pendiente?',
    alts: [
      { t: '"Explica qué significa el número 1500 en el contexto del cobro del taxi."', ok: true, fb: 'Correcto. Exige interpretar la pendiente como tasa de cambio ($ por km) en el contexto.' },
      { t: '"Calcula C(4)."', fb: 'Evalúa un procedimiento (evaluar una función), no la comprensión de la pendiente.' },
      { t: '"Identifica la pendiente de la función."', fb: 'Identificar el coeficiente es un nivel de reconocimiento; no evidencia su significado.' },
      { t: '"Grafica la función en el plano cartesiano."', fb: 'Graficar puede hacerse de manera procedimental sin interpretar la pendiente.' }
    ],
    pasos: [
      { p: '¿Qué significa "comprender" la pendiente?', r: 'Interpretarla como razón de cambio en el contexto.' },
      { p: '¿Qué tipo de pregunta evidencia esa interpretación?', r: 'Una que pida explicar su significado en la situación.' }
    ],
    pista: 'Busca el verbo que exige interpretar.',
    ped: 'Las preguntas de "explica qué significa" permiten distinguir comprensión de dominio procedimental, clave en la evaluación de habilidades.'
  }
]);
