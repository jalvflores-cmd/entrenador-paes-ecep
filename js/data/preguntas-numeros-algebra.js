/*
 * Banco de preguntas — Dominios 1 (Números) y 2 (Álgebra).
 * Formato de cada ítem:
 *   id, sub (subeje), dif (1 básico · 2 intermedio · 3 avanzado), paes ('M1' | 'M2' | null)
 *   enun: enunciado (HTML)
 *   alts: alternativas [{ t: texto, ok: true si es correcta, fb: retroalimentación específica }]
 *   pasos: razonamiento paso a paso [{ p: pregunta guía, r: respuesta del paso }]
 *   pista: ayuda sin revelar la respuesta
 *   ped: nota de conocimiento pedagógico del contenido (cómo se enseña / errores en el aula)
 */
window.ECEP_BANCO = (window.ECEP_BANCO || []).concat([
  /* ───────────── N1 · Sistemas numéricos ───────────── */
  {
    id: 'N1-01', sub: 'N1', dif: 1, paes: 'M1',
    enun: '¿Cuál de los siguientes números es <b>irracional</b>?',
    alts: [
      { t: '√0,25', fb: '√0,25 = 0,5 = 1/2, que es racional. Antes de clasificar una raíz, verifica si el radicando es un cuadrado perfecto (0,25 = 0,5²).' },
      { t: '0,121212… (período 12)', fb: 'Todo decimal periódico es racional: 0,1̅2̅ = 12/99 = 4/33.' },
      { t: '√8 / √2', fb: '√8/√2 = √(8/2) = √4 = 2, racional. El cociente de dos irracionales puede ser racional.' },
      { t: '√3 + 1', ok: true, fb: 'Correcto. √3 es irracional y la suma de un irracional con un racional es siempre irracional (si fuera racional, √3 = (√3+1) − 1 sería racional).' }
    ],
    pasos: [
      { p: '¿Qué caracteriza a un número racional?', r: 'Puede escribirse como a/b con a, b enteros y b ≠ 0; su expansión decimal es finita o periódica.' },
      { p: 'Simplifica cada opción antes de clasificarla.', r: '√0,25 = 0,5; 0,1̅2̅ = 4/33; √8/√2 = 2; √3 + 1 no se simplifica.' },
      { p: '¿Por qué √3 + 1 es irracional?', r: 'Si √3 + 1 = q racional, entonces √3 = q − 1 sería racional: contradicción.' }
    ],
    pista: 'Simplifica cada expresión. ¿Alguna da un número que se pueda escribir como fracción?',
    ped: 'Los estudiantes suelen creer que "toda raíz es irracional" o que "operar dos irracionales da irracional". Los contraejemplos (√8/√2 = 2) son la herramienta didáctica clave.'
  },
  {
    id: 'N1-02', sub: 'N1', dif: 2, paes: 'M1',
    enun: 'Sean a = √5, b = 9/4 y c = 2,2̅ (2,222…). ¿Cuál es el orden correcto?',
    alts: [
      { t: 'c < a < b', ok: true, fb: 'Correcto. Al elevar al cuadrado (todos son positivos): c² = 400/81 ≈ 4,94; a² = 5; b² = 81/16 ≈ 5,06.' },
      { t: 'a < c < b', fb: '√5 ≈ 2,236 es mayor que 2,222… Si estimaste √5 ≈ 2,2 perdiste la precisión necesaria. Compara los cuadrados.' },
      { t: 'b < a < c', fb: 'Invertiste el orden. 9/4 = 2,25 es el mayor de los tres.' },
      { t: 'c < b < a', fb: '9/4 = 2,25 y √5 ≈ 2,236, por lo que b > a. Verifica: (9/4)² = 81/16 = 5,0625 > 5.' }
    ],
    pasos: [
      { p: 'Los tres números son positivos. ¿Qué estrategia permite compararlos sin calculadora?', r: 'Comparar sus cuadrados: para positivos, x < y ⇔ x² < y².' },
      { p: 'Escribe c como fracción.', r: '2,2̅ = 2 + 2/9 = 20/9.' },
      { p: 'Calcula los cuadrados.', r: 'a² = 5; b² = 81/16 = 5,0625; c² = 400/81 ≈ 4,938.' },
      { p: 'Ordena.', r: 'c² < a² < b², por lo tanto c < a < b.' }
    ],
    pista: 'Si a y b son positivos, compararlos equivale a comparar a² y b².',
    ped: 'Ordenar reales favorece usar varias estrategias (aproximación decimal, cuadrados, recta numérica). Pedir que los estudiantes comparen dos estrategias distintas fomenta la argumentación.'
  },
  {
    id: 'N1-03', sub: 'N1', dif: 1, paes: 'M2',
    enun: 'Si z = 3 + 4i y w = 1 − 2i, ¿cuál es el valor de z · w?',
    alts: [
      { t: '11 − 2i', ok: true, fb: 'Correcto. (3 + 4i)(1 − 2i) = 3 − 6i + 4i − 8i² = 3 − 2i + 8 = 11 − 2i.' },
      { t: '−5 − 2i', fb: 'Usaste i² = 1. Recuerda que i² = −1, por lo que −8i² = +8.' },
      { t: '3 − 8i', fb: 'Multiplicaste "parte real con parte real e imaginaria con imaginaria". El producto de complejos se distribuye como un producto de binomios.' },
      { t: '11 + 2i', fb: 'Error de signo en los términos imaginarios: −6i + 4i = −2i.' }
    ],
    pasos: [
      { p: '¿Cómo se multiplican dos complejos en forma binomial?', r: 'Distribuyendo como binomios: (a + bi)(c + di) = ac + adi + bci + bdi².' },
      { p: 'Desarrolla el producto.', r: '3·1 + 3·(−2i) + 4i·1 + 4i·(−2i) = 3 − 6i + 4i − 8i².' },
      { p: 'Reemplaza i² y agrupa.', r: '−8i² = 8 → (3 + 8) + (−6 + 4)i = 11 − 2i.' }
    ],
    pista: 'Trata i como una variable y al final reemplaza i² = −1.',
    ped: 'El error "multiplicar componente a componente" proviene de extender la suma de complejos al producto. Una representación útil es la multiplicación como rotación y escalamiento en el plano de Argand.'
  },
  {
    id: 'N1-04', sub: 'N1', dif: 1, paes: 'M2',
    enun: 'Si z = 2 − i, ¿cuál es el valor de z · z̄ (z por su conjugado)?',
    alts: [
      { t: '5', ok: true, fb: 'Correcto. z · z̄ = (2 − i)(2 + i) = 4 − i² = 4 + 1 = 5 = |z|².' },
      { t: '3', fb: 'Calculaste 4 − 1: olvidaste que −i² = −(−1) = +1.' },
      { t: '√5', fb: '√5 es el módulo |z|. El producto z·z̄ es el módulo al cuadrado.' },
      { t: '4 − 2i', fb: 'El conjugado de 2 − i es 2 + i (se cambia el signo de la parte imaginaria), y su producto siempre es un número real.' }
    ],
    pasos: [
      { p: '¿Cuál es el conjugado de z = 2 − i?', r: 'z̄ = 2 + i.' },
      { p: 'Multiplica usando suma por diferencia.', r: '(2 − i)(2 + i) = 2² − i² = 4 − (−1) = 5.' },
      { p: '¿Qué relación hay con el módulo?', r: 'z·z̄ = |z|² = 2² + 1² = 5.' }
    ],
    pista: '(a − b)(a + b) = a² − b².',
    ped: 'Representar z y z̄ en el plano complejo (reflexión respecto al eje real) ayuda a comprender por qué su producto es real y coincide con |z|².'
  },
  {
    id: 'N1-05', sub: 'N1', dif: 2, paes: 'M2',
    enun: '¿Cuál es el resultado de (1 + i) / (1 − i)?',
    alts: [
      { t: 'i', ok: true, fb: 'Correcto. Amplificando por el conjugado del denominador: (1 + i)²/((1 − i)(1 + i)) = (1 + 2i − 1)/2 = 2i/2 = i.' },
      { t: '0', fb: 'Dividiste parte real con parte real (1/1) e imaginaria con imaginaria (i/−i = −1). La división de complejos no se hace componente a componente.' },
      { t: '−i', fb: 'Error de signo. Revisa (1 + i)² = 1 + 2i + i² = 2i y (1 − i)(1 + i) = 1 − i² = 2.' },
      { t: '1 + i', fb: 'Usaste i² = 1 al desarrollar (1 + i)² = 1 + 2i + i², lo que da 2 + 2i en vez de 2i.' }
    ],
    pasos: [
      { p: '¿Qué estrategia se usa para dividir complejos?', r: 'Amplificar por el conjugado del denominador para que este sea real.' },
      { p: 'Calcula el nuevo numerador.', r: '(1 + i)(1 + i) = 1 + 2i + i² = 2i.' },
      { p: 'Calcula el nuevo denominador.', r: '(1 − i)(1 + i) = 1 − i² = 2.' },
      { p: 'Simplifica.', r: '2i / 2 = i.' }
    ],
    pista: 'Amplifica por (1 + i).',
    ped: 'Es análogo a racionalizar un denominador con raíces (a + √b): conectar ambos procedimientos fortalece la transferencia.'
  },
  {
    id: 'N1-06', sub: 'N1', dif: 3, paes: 'M1',
    enun: 'Sea p un número irracional y q un número racional distinto de cero. ¿Cuál(es) de las siguientes expresiones es (son) <b>siempre</b> irracional(es)?<br>I. p + q &nbsp;&nbsp; II. p · q &nbsp;&nbsp; III. p²',
    alts: [
      { t: 'Solo I', fb: 'II también es siempre irracional: si p·q = r racional, entonces p = r/q sería racional (q ≠ 0).' },
      { t: 'Solo I y II', ok: true, fb: 'Correcto. I y II se prueban por contradicción. III falla con el contraejemplo p = √2: p² = 2 es racional.' },
      { t: 'Solo III', fb: 'El cuadrado de un irracional puede ser racional: (√2)² = 2. Un solo contraejemplo basta para refutar "siempre".' },
      { t: 'I, II y III', fb: 'III no es siempre irracional: (√2)² = 2. Busca contraejemplos antes de aceptar una afirmación universal.' }
    ],
    pasos: [
      { p: '¿Cómo probar que p + q es irracional?', r: 'Si p + q = r racional, p = r − q sería racional: contradicción.' },
      { p: '¿Por qué importa que q ≠ 0 en II?', r: 'Si p·q = r racional, p = r/q sería racional (solo posible dividir si q ≠ 0). Si q = 0, p·q = 0 sería racional.' },
      { p: '¿Existe un irracional cuyo cuadrado sea racional?', r: 'Sí: (√2)² = 2. Por lo tanto III no es "siempre" irracional.' }
    ],
    pista: 'Para refutar "siempre" basta un contraejemplo; para afirmarlo, prueba por contradicción.',
    ped: 'Es una oportunidad para trabajar la habilidad de argumentar y comunicar: distinguir entre verificar ejemplos y demostrar en general.'
  },
  /* ───────────── N2 · Potencias, raíces y logaritmos ───────────── */
  {
    id: 'N2-01', sub: 'N2', dif: 1, paes: 'M1',
    enun: '¿Cuál es el valor de log₂ 8 + log₃ (1/9) − log 0,01?',
    alts: [
      { t: '3', ok: true, fb: 'Correcto. log₂ 8 = 3, log₃ (1/9) = −2 y log 0,01 = −2, entonces 3 + (−2) − (−2) = 3.' },
      { t: '−1', fb: 'Consideraste log 0,01 = 2. Como 0,01 = 10⁻², log 0,01 = −2.' },
      { t: '7', fb: 'Tomaste los logaritmos de 1/9 y 0,01 como positivos. Un logaritmo de un número entre 0 y 1 (con base > 1) es negativo.' },
      { t: '2', fb: 'Consideraste log 0,01 = −1 (contando el número de ceros). 0,01 = 10⁻², por lo que su logaritmo es −2.' }
    ],
    pasos: [
      { p: 'Convierte cada logaritmo a pregunta de potencia: ¿2 elevado a qué da 8?', r: '2³ = 8 → log₂ 8 = 3.' },
      { p: '¿3 elevado a qué da 1/9?', r: '3⁻² = 1/9 → log₃ (1/9) = −2.' },
      { p: '¿10 elevado a qué da 0,01?', r: '10⁻² = 0,01 → log 0,01 = −2.' },
      { p: 'Calcula.', r: '3 + (−2) − (−2) = 3.' }
    ],
    pista: 'logₐ b = c significa aᶜ = b.',
    ped: 'Leer el logaritmo como "¿a qué exponente…?" conecta con potencias y evita memorizar reglas sin sentido.'
  },
  {
    id: 'N2-02', sub: 'N2', dif: 2, paes: 'M1',
    enun: 'Si 3ˣ = 20, ¿cuál es el valor de x?',
    alts: [
      { t: 'log 20 / log 3', ok: true, fb: 'Correcto. x = log₃ 20 y, por cambio de base, log₃ 20 = log 20 / log 3 ≈ 2,73.' },
      { t: 'log 3 / log 20', fb: 'Invertiste el cambio de base. logₐ b = log b / log a: el argumento va en el numerador.' },
      { t: '20 / 3', fb: 'Dividir 20 por 3 resolvería 3·x = 20, no 3ˣ = 20. Para despejar un exponente se usa logaritmo.' },
      { t: 'log (20/3)', fb: 'log (20/3) = log 20 − log 3, que no es igual a log 20 / log 3. Confundiste el logaritmo de un cociente con el cociente de logaritmos.' }
    ],
    pasos: [
      { p: '¿Qué operación "deshace" una potencia para despejar el exponente?', r: 'El logaritmo: 3ˣ = 20 ⇔ x = log₃ 20.' },
      { p: 'Aplica logaritmo decimal a ambos lados.', r: 'log 3ˣ = log 20 → x · log 3 = log 20.' },
      { p: 'Despeja x.', r: 'x = log 20 / log 3 ≈ 1,301/0,477 ≈ 2,73.' },
      { p: 'Verifica la pertinencia: ¿es razonable?', r: '3² = 9 y 3³ = 27, así que x debe estar entre 2 y 3. ✔' }
    ],
    pista: 'Aplica log a ambos lados y usa log aⁿ = n · log a.',
    ped: 'Estimar antes de calcular (3² < 20 < 3³) es una estrategia metacognitiva para detectar errores de cambio de base.'
  },
  {
    id: 'N2-03', sub: 'N2', dif: 1, paes: 'M1',
    enun: '¿Cuál es el resultado de √12 + √27 − √48?',
    alts: [
      { t: '√3', ok: true, fb: 'Correcto. √12 = 2√3, √27 = 3√3 y √48 = 4√3: 2√3 + 3√3 − 4√3 = √3.' },
      { t: '9√3', fb: 'Sumaste los tres coeficientes (2 + 3 + 4). Respeta el signo menos de −√48.' },
      { t: 'No es real, pues 12 + 27 − 48 < 0', fb: 'Error frecuente: √a + √b ≠ √(a + b). Solo se suman raíces semejantes (mismo radicando).' },
      { t: '3√3', fb: 'Revisa √48: 48 = 16 · 3, entonces √48 = 4√3 (no 2√3).' }
    ],
    pasos: [
      { p: 'Descompón cada radicando buscando un cuadrado perfecto.', r: '12 = 4·3, 27 = 9·3, 48 = 16·3.' },
      { p: 'Extrae los factores.', r: '√12 = 2√3, √27 = 3√3, √48 = 4√3.' },
      { p: 'Opera las raíces semejantes.', r: '(2 + 3 − 4)√3 = √3.' }
    ],
    pista: 'Busca el mayor cuadrado perfecto que divide a cada número.',
    ped: 'La analogía "√3 es como una variable x" (2x + 3x − 4x = x) ayuda a comprender por qué solo se suman raíces semejantes.'
  },
  {
    id: 'N2-04', sub: 'N2', dif: 2, paes: 'M1',
    enun: 'Un cultivo inicia con 500 bacterias y su población se duplica cada 3 horas. ¿Cuántas horas deben pasar para que haya 16 000 bacterias?',
    alts: [
      { t: '15 horas', ok: true, fb: 'Correcto. 500 · 2ⁿ = 16 000 → 2ⁿ = 32 → n = 5 duplicaciones; 5 · 3 = 15 horas.' },
      { t: '5 horas', fb: '5 es el número de duplicaciones, no de horas. Cada duplicación demora 3 horas.' },
      { t: '96 horas', fb: 'Multiplicaste 32 · 3. El 32 es el factor de crecimiento (2⁵), no el número de duplicaciones.' },
      { t: '≈ 10,7 horas', fb: 'Usaste un modelo proporcional (32/3). El crecimiento es exponencial, no lineal.' }
    ],
    pasos: [
      { p: 'Define la variable y escribe el modelo.', r: 'Si t son las horas, N(t) = 500 · 2^(t/3).' },
      { p: 'Plantea la ecuación.', r: '500 · 2^(t/3) = 16 000 → 2^(t/3) = 32.' },
      { p: 'Expresa 32 como potencia de 2 y resuelve.', r: '32 = 2⁵ → t/3 = 5 → t = 15.' },
      { p: 'Verifica en el contexto.', r: '0 h: 500; 3 h: 1000; 6 h: 2000; 9 h: 4000; 12 h: 8000; 15 h: 16 000 ✔' }
    ],
    pista: 'Divide 16 000 entre 500 y pregúntate cuántas veces hay que duplicar.',
    ped: 'Una tabla de valores antes del modelo algebraico (representación tabular → simbólica) es una buena progresión didáctica para el modelamiento exponencial.'
  },
  {
    id: 'N2-05', sub: 'N2', dif: 2, paes: 'M1',
    enun: '¿Cuál es el valor de (2⁻¹ + 2⁻²)⁻¹?',
    alts: [
      { t: '4/3', ok: true, fb: 'Correcto. 2⁻¹ + 2⁻² = 1/2 + 1/4 = 3/4, y (3/4)⁻¹ = 4/3.' },
      { t: '6', fb: 'Distribuiste el exponente −1 sobre la suma: (a + b)⁻¹ ≠ a⁻¹ + b⁻¹. Primero resuelve el paréntesis.' },
      { t: '3/4', fb: 'Calculaste bien el paréntesis, pero olvidaste aplicar el exponente −1 exterior (el recíproco).' },
      { t: '8', fb: 'Multiplicaste las potencias (2⁻¹ · 2⁻² = 2⁻³) en lugar de sumarlas. La propiedad aᵐ · aⁿ = aᵐ⁺ⁿ es para productos.' }
    ],
    pasos: [
      { p: '¿Qué significa un exponente negativo?', r: 'a⁻ⁿ = 1/aⁿ: es el recíproco.' },
      { p: 'Calcula el paréntesis.', r: '1/2 + 1/4 = 3/4.' },
      { p: 'Aplica el exponente −1.', r: '(3/4)⁻¹ = 4/3.' }
    ],
    pista: 'Resuelve primero lo que está dentro del paréntesis.',
    ped: 'El error (a + b)ⁿ = aⁿ + bⁿ es una sobregeneralización de la propiedad distributiva; contraejemplos numéricos simples lo hacen visible.'
  },
  {
    id: 'N2-06', sub: 'N2', dif: 3, paes: 'M1',
    enun: '¿Cuál es el conjunto solución de la ecuación log x + log (x − 3) = 1?',
    alts: [
      { t: '{5}', ok: true, fb: 'Correcto. x(x − 3) = 10 → x² − 3x − 10 = 0 → x = 5 o x = −2. Como el argumento del logaritmo debe ser positivo, x = −2 se descarta.' },
      { t: '{5, −2}', fb: 'No verificaste el dominio: log(−2) no está definido en ℝ. Siempre comprueba las soluciones en la ecuación original.' },
      { t: '{−2}', fb: 'x = −2 hace negativos los argumentos de ambos logaritmos, así que no es solución.' },
      { t: '{13/2}', fb: 'Aplicaste log a + log b = log (a + b). La propiedad correcta es log a + log b = log (a · b).' }
    ],
    pasos: [
      { p: '¿Qué condición deben cumplir los argumentos?', r: 'x > 0 y x − 3 > 0, es decir, x > 3.' },
      { p: 'Aplica la propiedad del producto.', r: 'log [x(x − 3)] = 1 → x(x − 3) = 10.' },
      { p: 'Resuelve la ecuación cuadrática.', r: 'x² − 3x − 10 = 0 → (x − 5)(x + 2) = 0 → x = 5 o x = −2.' },
      { p: 'Analiza la pertinencia.', r: 'Solo x = 5 cumple x > 3. Solución: {5}.' }
    ],
    pista: 'Determina primero para qué valores de x existe la expresión.',
    ped: 'Pedir el dominio ANTES de resolver instala el hábito de analizar la pertinencia de las soluciones, explícito en el temario.'
  },
  /* ───────────── A1 · Funciones ───────────── */
  {
    id: 'A1-01', sub: 'A1', dif: 2, paes: 'M2',
    enun: '¿Cuáles son las asíntotas de la función f(x) = (2x + 1)/(x − 3)?',
    alts: [
      { t: 'Vertical x = 3; horizontal y = 2', ok: true, fb: 'Correcto. El denominador se anula en x = 3 (y el numerador no). Como los grados son iguales, la asíntota horizontal es el cociente de coeficientes principales: 2/1 = 2.' },
      { t: 'Vertical x = −3; horizontal y = 2', fb: 'La asíntota vertical se obtiene resolviendo x − 3 = 0, es decir, x = 3 (no −3).' },
      { t: 'Vertical x = 3; horizontal y = 0', fb: 'y = 0 es la asíntota horizontal solo cuando el grado del numerador es menor que el del denominador.' },
      { t: 'Vertical x = −1/2; horizontal y = 2', fb: 'x = −1/2 es el cero de la función (corte con el eje X), no una asíntota.' }
    ],
    pasos: [
      { p: '¿Dónde se anula el denominador?', r: 'x − 3 = 0 → x = 3. El numerador vale 7 ≠ 0 ahí, así que x = 3 es asíntota vertical.' },
      { p: 'Compara los grados del numerador y denominador.', r: 'Ambos son de grado 1.' },
      { p: '¿Qué ocurre con f(x) cuando x es muy grande?', r: '(2x + 1)/(x − 3) ≈ 2x/x = 2 → asíntota horizontal y = 2.' }
    ],
    pista: 'Vertical: ¿dónde se anula el denominador? Horizontal: ¿a qué valor tiende f cuando x crece?',
    ped: 'Una tabla con valores de x cada vez más grandes (100, 1000, 10 000) da sentido a la asíntota horizontal antes de formalizar con límites.'
  },
  {
    id: 'A1-02', sub: 'A1', dif: 1, paes: 'M2',
    enun: 'Si f(x) = x² + 1 y g(x) = 2x − 3, ¿cuál es la expresión de (f ∘ g)(x)?',
    alts: [
      { t: '4x² − 12x + 10', ok: true, fb: 'Correcto. (f ∘ g)(x) = f(g(x)) = (2x − 3)² + 1 = 4x² − 12x + 9 + 1.' },
      { t: '2x² − 1', fb: 'Calculaste (g ∘ f)(x) = 2(x² + 1) − 3. En f ∘ g se aplica primero g y luego f.' },
      { t: '4x² + 10', fb: 'Desarrollaste (2x − 3)² como 4x² + 9, olvidando el doble producto −12x.' },
      { t: '2x³ − 3x² + 2x − 3', fb: 'Multiplicaste f(x)·g(x). La composición no es un producto: se reemplaza g(x) dentro de f.' }
    ],
    pasos: [
      { p: '¿Qué significa (f ∘ g)(x)?', r: 'f(g(x)): primero se aplica g, y su resultado entra en f.' },
      { p: 'Reemplaza g(x) en f.', r: 'f(2x − 3) = (2x − 3)² + 1.' },
      { p: 'Desarrolla el cuadrado de binomio.', r: '(2x − 3)² = 4x² − 12x + 9 → f(g(x)) = 4x² − 12x + 10.' },
      { p: 'Verifica con x = 0.', r: 'g(0) = −3, f(−3) = 10; la expresión da 10 ✔' }
    ],
    pista: 'Se lee de derecha a izquierda: primero g, después f.',
    ped: 'La metáfora de "máquinas en cadena" y la verificación con un valor numérico ayudan a distinguir f ∘ g de g ∘ f y del producto.'
  },
  {
    id: 'A1-03', sub: 'A1', dif: 1, paes: 'M1',
    enun: '¿Cuál es la función inversa de f(x) = (3x − 2)/5?',
    alts: [
      { t: 'f⁻¹(x) = (5x + 2)/3', ok: true, fb: 'Correcto. y = (3x − 2)/5 → 5y = 3x − 2 → x = (5y + 2)/3; intercambiando variables, f⁻¹(x) = (5x + 2)/3.' },
      { t: 'f⁻¹(x) = 5/(3x − 2)', fb: 'Confundiste la inversa con el recíproco: f⁻¹(x) ≠ 1/f(x).' },
      { t: 'f⁻¹(x) = (5x − 2)/3', fb: 'Al despejar, el −2 pasa sumando: 5y + 2 = 3x.' },
      { t: 'f⁻¹(x) = (3x + 2)/5', fb: 'Solo cambiaste el signo. La inversa "deshace" las operaciones en orden inverso: multiplicar por 5, sumar 2, dividir por 3.' }
    ],
    pasos: [
      { p: 'Escribe y = f(x) y despeja x.', r: '5y = 3x − 2 → 3x = 5y + 2 → x = (5y + 2)/3.' },
      { p: 'Intercambia x e y.', r: 'f⁻¹(x) = (5x + 2)/3.' },
      { p: 'Verifica: f(f⁻¹(x)) = x.', r: 'f((5x + 2)/3) = (3·(5x + 2)/3 − 2)/5 = (5x + 2 − 2)/5 = x ✔' }
    ],
    pista: 'La inversa deshace las operaciones de f en orden contrario.',
    ped: 'La notación f⁻¹ induce a confundir inversa con recíproco (exponente −1). Explicitar el significado de la notación previene el error.'
  },
  {
    id: 'A1-04', sub: 'A1', dif: 3, paes: 'M2',
    enun: 'Sea f: [0, +∞[ → [−4, +∞[ con f(x) = x² − 4. ¿Cuál es su función inversa?',
    alts: [
      { t: 'f⁻¹(x) = √(x + 4), con x ≥ −4', ok: true, fb: 'Correcto. y = x² − 4 → x = √(y + 4) (raíz positiva, pues x ≥ 0). El dominio de f⁻¹ es el recorrido de f: [−4, +∞[.' },
      { t: 'f⁻¹(x) = ±√(x + 4)', fb: 'Una función no puede asignar dos imágenes. La restricción x ≥ 0 de f obliga a tomar solo la raíz positiva.' },
      { t: 'f⁻¹(x) = √(x − 4), con x ≥ 4', fb: 'Al despejar, el −4 pasa sumando: x² = y + 4.' },
      { t: 'f⁻¹(x) = √(x + 4), con x ≥ 0', fb: 'La expresión es correcta pero el dominio no: el dominio de f⁻¹ es el recorrido de f, [−4, +∞[.' }
    ],
    pasos: [
      { p: '¿Por qué se restringe el dominio de f a x ≥ 0?', r: 'Para que f sea inyectiva (biyectiva sobre su recorrido) y así invertible.' },
      { p: 'Despeja x de y = x² − 4.', r: 'x² = y + 4 → x = √(y + 4), tomando la raíz positiva porque x ≥ 0.' },
      { p: '¿Cuál es el dominio de f⁻¹?', r: 'El recorrido de f: [−4, +∞[.' },
      { p: '¿Cómo se ven gráficamente?', r: 'Las gráficas de f y f⁻¹ son simétricas respecto a la recta y = x.' }
    ],
    pista: 'Dominio de f⁻¹ = recorrido de f.',
    ped: 'Graficar f, f⁻¹ y la recta y = x en un software dinámico permite visualizar por qué se restringe el dominio de la cuadrática.'
  },
  {
    id: 'A1-05', sub: 'A1', dif: 2, paes: 'M1',
    enun: '¿Para qué valores de k la ecuación x² − 6x + k = 0 tiene dos soluciones reales distintas?',
    alts: [
      { t: 'k < 9', ok: true, fb: 'Correcto. Δ = 36 − 4k > 0 → k < 9.' },
      { t: 'k > 9', fb: 'Invertiste la desigualdad. Si k > 9, Δ < 0 y no hay soluciones reales.' },
      { t: 'k ≤ 9', fb: 'Con k = 9, Δ = 0 y la ecuación tiene una solución doble (x = 3), no dos distintas.' },
      { t: 'k < 36', fb: 'Olvidaste el factor 4 en Δ = b² − 4ac.' }
    ],
    pasos: [
      { p: '¿Qué condición sobre el discriminante da dos soluciones reales distintas?', r: 'Δ = b² − 4ac > 0.' },
      { p: 'Identifica a, b y c.', r: 'a = 1, b = −6, c = k.' },
      { p: 'Plantea y resuelve la inecuación.', r: '36 − 4k > 0 → k < 9.' },
      { p: 'Interpreta gráficamente.', r: 'La parábola y = x² − 6x + k corta al eje X en dos puntos cuando su vértice (3, k − 9) está bajo el eje X.' }
    ],
    pista: 'Usa el discriminante b² − 4ac.',
    ped: 'Conectar Δ con la posición del vértice relaciona las representaciones algebraica y gráfica, como pide el temario.'
  },
  {
    id: 'A1-06', sub: 'A1', dif: 2, paes: 'M1',
    enun: '¿Cuál es el vértice de la parábola f(x) = −2x² + 8x − 3?',
    alts: [
      { t: '(2, 5)', ok: true, fb: 'Correcto. x_v = −b/(2a) = −8/(−4) = 2 y f(2) = −8 + 16 − 3 = 5.' },
      { t: '(−2, −27)', fb: 'Error de signo en x_v = −b/(2a): −8/(2·(−2)) = 2, no −2.' },
      { t: '(2, 21)', fb: 'Al evaluar f(2) omitiste el signo de a: −2·2² = −8, no +8.' },
      { t: '(4, −3)', fb: '(4, −3) es el punto simétrico de (0, −3) respecto al eje x = 2, no el vértice.' }
    ],
    pasos: [
      { p: '¿Cómo se calcula la abscisa del vértice?', r: 'x_v = −b/(2a) = −8/(−4) = 2.' },
      { p: 'Calcula la ordenada.', r: 'f(2) = −2·4 + 16 − 3 = 5.' },
      { p: '¿Es máximo o mínimo? ¿Cuál es el eje de simetría?', r: 'a < 0: es un máximo. Eje de simetría: x = 2.' }
    ],
    pista: 'x_v = −b/(2a), luego evalúa.',
    ped: 'Mostrar que f(0) = f(4) = −3 (puntos simétricos) da sentido al eje de simetría y ofrece un método alternativo para hallar x_v.'
  },
  {
    id: 'A1-07', sub: 'A1', dif: 2, paes: 'M1',
    enun: '¿Cuál es el dominio y el recorrido de f(x) = √(x − 2) + 1?',
    alts: [
      { t: 'Dom = [2, +∞[; Rec = [1, +∞[', ok: true, fb: 'Correcto. El radicando debe ser ≥ 0 → x ≥ 2; la raíz es ≥ 0, entonces f(x) ≥ 1. La gráfica parte en (2, 1).' },
      { t: 'Dom = [−2, +∞[; Rec = [1, +∞[', fb: 'x − 2 ≥ 0 implica x ≥ 2. La gráfica de √(x − h) se traslada h unidades a la derecha.' },
      { t: 'Dom = [2, +∞[; Rec = [0, +∞[', fb: 'Olvidaste la traslación vertical +1: todo el gráfico sube una unidad.' },
      { t: 'Dom = [1, +∞[; Rec = [2, +∞[', fb: 'Intercambiaste los roles: el −2 dentro de la raíz afecta al dominio (horizontal) y el +1 al recorrido (vertical).' }
    ],
    pasos: [
      { p: '¿Qué restricción impone la raíz cuadrada en ℝ?', r: 'Radicando ≥ 0: x − 2 ≥ 0 → x ≥ 2.' },
      { p: '¿Qué valores puede tomar √(x − 2)?', r: 'Todos los reales ≥ 0.' },
      { p: '¿Cómo afecta el +1?', r: 'Traslada la gráfica 1 unidad hacia arriba: f(x) ≥ 1. Punto inicial: (2, 1).' }
    ],
    pista: 'Piensa en la gráfica de √x y sus traslaciones.',
    ped: 'Las traslaciones "dentro" de la función se mueven en sentido contrario al signo; es un obstáculo frecuente que se aborda bien con deslizadores en GeoGebra.'
  },
  {
    id: 'A1-08', sub: 'A1', dif: 2, paes: 'M2',
    enun: 'Un automóvil se compra en $10 000 000 y pierde el 15% de su valor cada año. ¿Qué función modela su valor V después de t años?',
    alts: [
      { t: 'V(t) = 10 000 000 · 0,85ᵗ', ok: true, fb: 'Correcto. Cada año conserva el 85% del valor del año anterior: se multiplica por 0,85.' },
      { t: 'V(t) = 10 000 000 · 0,15ᵗ', fb: '0,15 es lo que pierde, no lo que conserva. Tras 1 año valdría solo $1 500 000.' },
      { t: 'V(t) = 10 000 000 · (1 − 0,15t)', fb: 'Es un modelo lineal: pierde siempre $1 500 000. El 15% se calcula sobre el valor del año anterior, que va cambiando.' },
      { t: 'V(t) = 10 000 000 · 1,15⁻ᵗ', fb: 'Dividir por 1,15 equivale a multiplicar por ≈ 0,8696, es decir, una pérdida ≈ 13%, no 15%.' }
    ],
    pasos: [
      { p: '¿Cuánto vale después de 1 año?', r: '10 000 000 · (1 − 0,15) = 10 000 000 · 0,85 = 8 500 000.' },
      { p: '¿Y después de 2 años?', r: '8 500 000 · 0,85 = 10 000 000 · 0,85² = 7 225 000.' },
      { p: 'Generaliza.', r: 'V(t) = 10 000 000 · 0,85ᵗ (decrecimiento exponencial, factor 0,85).' }
    ],
    pista: 'Calcula el valor año a año y busca el patrón.',
    ped: 'Contrastar el modelo lineal con el exponencial en una tabla permite argumentar cuál representa mejor un cambio porcentual constante.'
  },
  {
    id: 'A1-09', sub: 'A1', dif: 2, paes: 'M1',
    enun: 'Un terreno rectangular tiene 20 m de perímetro y 24 m² de área. ¿Cuánto mide su lado mayor?',
    alts: [
      { t: '6 m', ok: true, fb: 'Correcto. Si un lado mide x, el otro mide 10 − x. x(10 − x) = 24 → x² − 10x + 24 = 0 → x = 4 o x = 6. Los lados son 4 y 6.' },
      { t: '4 m', fb: '4 m es el lado menor. Ambas soluciones de la ecuación corresponden a los dos lados del rectángulo.' },
      { t: '10 m', fb: '10 m es el semiperímetro (suma de los dos lados), no un lado.' },
      { t: '5 m', fb: 'Supusiste que es un cuadrado (20/4). Pero 5 · 5 = 25 ≠ 24.' }
    ],
    pasos: [
      { p: 'Define las incógnitas.', r: 'Largo x, ancho y. Perímetro: 2x + 2y = 20 → y = 10 − x.' },
      { p: 'Plantea la ecuación del área.', r: 'x(10 − x) = 24 → x² − 10x + 24 = 0.' },
      { p: 'Resuelve e interpreta las dos soluciones.', r: '(x − 4)(x − 6) = 0. Si x = 4, y = 6; si x = 6, y = 4. El lado mayor mide 6 m.' }
    ],
    pista: 'Expresa un lado en función del otro usando el perímetro.',
    ped: 'Interpretar ambas raíces en el contexto (no descartarlas mecánicamente) es parte de "analizar las soluciones" del temario.'
  },
  /* ───────────── A2 · Ecuaciones, inecuaciones y sistemas ───────────── */
  {
    id: 'A2-01', sub: 'A2', dif: 1, paes: 'M1',
    enun: 'Para una función de teatro se vendieron 120 entradas: las de adulto a $3 000 y las de niño a $2 000. Si se recaudaron $290 000, ¿cuántas entradas de adulto se vendieron?',
    alts: [
      { t: '50', ok: true, fb: 'Correcto. a + n = 120 y 3000a + 2000n = 290 000. Reemplazando n = 120 − a: 3a + 2(120 − a) = 290 → a = 50.' },
      { t: '70', fb: '70 es la cantidad de entradas de niño. Relee qué pregunta el problema.' },
      { t: '60', fb: 'Supusiste que se vendió la misma cantidad de cada tipo. Con 60 y 60 se recaudarían $300 000.' },
      { t: '10', fb: 'Error al distribuir: 3a + 2(120 − a) = 3a + 240 − 2a. Parece que sumaste 2a.' }
    ],
    pasos: [
      { p: 'Define las incógnitas.', r: 'a: entradas de adulto; n: entradas de niño.' },
      { p: 'Traduce las condiciones a ecuaciones.', r: 'a + n = 120; 3000a + 2000n = 290 000 (o 3a + 2n = 290).' },
      { p: 'Resuelve el sistema.', r: 'n = 120 − a → 3a + 240 − 2a = 290 → a = 50, n = 70.' },
      { p: 'Verifica.', r: '50 · 3000 + 70 · 2000 = 150 000 + 140 000 = 290 000 ✔' }
    ],
    pista: 'Escribe una ecuación para la cantidad de entradas y otra para el dinero.',
    ped: 'Pedir explícitamente "define tus incógnitas con palabras" reduce errores de traducción del lenguaje natural al algebraico.'
  },
  {
    id: 'A2-02', sub: 'A2', dif: 2, paes: 'M1',
    enun: '¿Para qué valor de k el sistema { 2x + ky = 4 ; 4x + 6y = 8 } tiene infinitas soluciones?',
    alts: [
      { t: 'k = 3', ok: true, fb: 'Correcto. Con k = 3, la segunda ecuación es el doble de la primera: son la misma recta.' },
      { t: 'k = 6', fb: 'Con k = 6 los coeficientes no son proporcionales (2/4 ≠ 6/6): hay solución única.' },
      { t: 'k = 12', fb: 'Para que sean proporcionales, 2/4 = k/6, es decir, k = 3 (no 6 · 2).' },
      { t: 'k = −3', fb: 'Con k = −3 las rectas se cortan en un punto. La proporcionalidad requiere el mismo signo.' }
    ],
    pasos: [
      { p: '¿Qué significa geométricamente "infinitas soluciones"?', r: 'Las dos ecuaciones representan la misma recta (rectas coincidentes).' },
      { p: '¿Qué condición algebraica deben cumplir?', r: 'Coeficientes y términos libres proporcionales: 2/4 = k/6 = 4/8.' },
      { p: 'Resuelve.', r: 'k/6 = 1/2 → k = 3.' },
      { p: '¿Qué pasa si k ≠ 3?', r: 'Las rectas tienen distinta pendiente y se cortan en un único punto.' }
    ],
    pista: 'Compara la segunda ecuación con el doble de la primera.',
    ped: 'Graficar las rectas al variar k (deslizador) permite analizar la existencia de soluciones: única, ninguna o infinitas.'
  },
  {
    id: 'A2-03', sub: 'A2', dif: 2, paes: 'M1',
    enun: 'El plan A de telefonía cobra $8 000 fijos más $50 por minuto; el plan B cobra $20 000 fijos más $20 por minuto. ¿Desde cuántos minutos de uso mensual el plan B es más económico?',
    alts: [
      { t: 'Más de 400 minutos', ok: true, fb: 'Correcto. 20 000 + 20m < 8 000 + 50m → 12 000 < 30m → m > 400.' },
      { t: 'Más de 240 minutos', fb: 'Dividiste 12 000 por 50. Debes agrupar los términos en m: 50m − 20m = 30m.' },
      { t: 'Menos de 400 minutos', fb: 'Con pocos minutos conviene A (menor cargo fijo). Revisa el sentido de la desigualdad.' },
      { t: 'Más de 600 minutos', fb: 'Dividiste 12 000 por 20. La diferencia por minuto es 50 − 20 = 30.' }
    ],
    pasos: [
      { p: 'Escribe el costo de cada plan en función de m minutos.', r: 'A(m) = 8 000 + 50m; B(m) = 20 000 + 20m.' },
      { p: 'Plantea la inecuación "B es más barato que A".', r: '20 000 + 20m < 8 000 + 50m.' },
      { p: 'Resuelve.', r: '12 000 < 30m → m > 400.' },
      { p: 'Verifica con un valor, por ejemplo 500 min.', r: 'A = 33 000, B = 30 000 → B es más barato ✔' }
    ],
    pista: 'Escribe "costo B < costo A".',
    ped: 'Graficar ambas rectas e interpretar el punto de intersección (400, 28 000) conecta inecuaciones con funciones afines.'
  },
  {
    id: 'A2-04', sub: 'A2', dif: 2, paes: 'M2',
    enun: '¿Cuál es el conjunto solución de x² − x − 6 < 0?',
    alts: [
      { t: ']−2, 3[', ok: true, fb: 'Correcto. (x − 3)(x + 2) < 0. La parábola (abre hacia arriba) es negativa entre sus raíces −2 y 3.' },
      { t: ']−∞, −2[ ∪ ]3, +∞[', fb: 'Ese es el conjunto donde x² − x − 6 > 0. La parábola abre hacia arriba: es negativa entre las raíces.' },
      { t: ']−3, 2[', fb: 'Error de signo al factorizar: x² − x − 6 = (x − 3)(x + 2), raíces 3 y −2.' },
      { t: '[−2, 3]', fb: 'La desigualdad es estricta (<): en x = −2 y x = 3 la expresión vale 0, que no es menor que 0.' }
    ],
    pasos: [
      { p: 'Factoriza o encuentra las raíces.', r: 'x² − x − 6 = (x − 3)(x + 2): raíces x = −2 y x = 3.' },
      { p: '¿Hacia dónde abre la parábola?', r: 'a = 1 > 0: hacia arriba.' },
      { p: '¿Dónde está bajo el eje X?', r: 'Entre las raíces: −2 < x < 3.' },
      { p: 'Verifica con x = 0.', r: '0 − 0 − 6 = −6 < 0 ✔' }
    ],
    pista: 'Haz un bosquejo de la parábola.',
    ped: 'La tabla de signos y el bosquejo de la parábola son dos representaciones complementarias; pedir ambas favorece la comprensión sobre la memorización.'
  },
  {
    id: 'A2-05', sub: 'A2', dif: 2, paes: 'M2',
    enun: '¿Cuál es el conjunto solución de |2x − 1| ≤ 5?',
    alts: [
      { t: '[−2, 3]', ok: true, fb: 'Correcto. −5 ≤ 2x − 1 ≤ 5 → −4 ≤ 2x ≤ 6 → −2 ≤ x ≤ 3.' },
      { t: ']−∞, 3]', fb: 'Solo consideraste 2x − 1 ≤ 5. También debe cumplirse 2x − 1 ≥ −5.' },
      { t: '[−3, 2]', fb: 'Error al despejar: suma 1 y luego divide por 2 en las tres partes.' },
      { t: ']−∞, −2] ∪ [3, +∞[', fb: 'Ese es el conjunto solución de |2x − 1| ≥ 5. "Menor o igual" da un intervalo acotado.' }
    ],
    pasos: [
      { p: '¿Qué significa |A| ≤ 5?', r: 'La distancia de A a 0 es a lo más 5: −5 ≤ A ≤ 5.' },
      { p: 'Plantea la doble desigualdad.', r: '−5 ≤ 2x − 1 ≤ 5.' },
      { p: 'Despeja x.', r: '−4 ≤ 2x ≤ 6 → −2 ≤ x ≤ 3.' }
    ],
    pista: 'Interpreta el valor absoluto como distancia.',
    ped: 'La interpretación del valor absoluto como distancia en la recta numérica da sentido a la diferencia entre |A| ≤ k (intervalo) y |A| ≥ k (unión).'
  },
  {
    id: 'A2-06', sub: 'A2', dif: 3, paes: 'M2',
    enun: '¿Cuál es el conjunto solución de (x − 1)/(x + 2) ≥ 0?',
    alts: [
      { t: ']−∞, −2[ ∪ [1, +∞[', ok: true, fb: 'Correcto. El cociente es ≥ 0 cuando numerador y denominador tienen el mismo signo, o el numerador es 0. x = −2 se excluye porque anula el denominador.' },
      { t: '[1, +∞[', fb: 'Multiplicaste ambos lados por (x + 2) suponiendo que es positivo. Si x < −2, ese factor es negativo y la desigualdad cambia de sentido.' },
      { t: ']−∞, −2] ∪ [1, +∞[', fb: 'x = −2 anula el denominador: la expresión no está definida y no puede ser solución.' },
      { t: ']−2, 1]', fb: 'Ese intervalo es donde el cociente es ≤ 0 (excepto x = −2). Revisa la tabla de signos.' }
    ],
    pasos: [
      { p: 'Encuentra los puntos críticos.', r: 'Numerador 0: x = 1. Denominador 0: x = −2 (siempre excluido).' },
      { p: 'Haz la tabla de signos en ]−∞,−2[, ]−2,1[, ]1,+∞[.', r: 'x = −3: (−)/(−) = +; x = 0: (−)/(+) = −; x = 2: (+)/(+) = +.' },
      { p: 'Selecciona los intervalos y revisa los extremos.', r: '≥ 0 en ]−∞, −2[ ∪ [1, +∞[ (1 incluido, −2 excluido).' }
    ],
    pista: 'No multipliques por x + 2 sin saber su signo: usa una tabla de signos.',
    ped: 'El error de "multiplicar cruzado" en inecuaciones es frecuente; un contraejemplo (x = −3 cumple la desigualdad original) lo pone en evidencia.'
  }
]);
