/*
 * Banco de preguntas — Dominios 3 (Geometría) y 4 (Datos y azar).
 * Mismo formato que preguntas-numeros-algebra.js
 */
window.ECEP_BANCO = (window.ECEP_BANCO || []).concat([
  /* ───────────── G1 · Ángulos en la circunferencia ───────────── */
  {
    id: 'G1-01', sub: 'G1', dif: 1, paes: null,
    enun: 'En una circunferencia de centro O, el ángulo del centro ∠AOB mide 140°. Si C es un punto del arco mayor AB, ¿cuánto mide el ángulo inscrito ∠ACB?',
    alts: [
      { t: '70°', ok: true, fb: 'Correcto. Un ángulo inscrito mide la mitad del ángulo del centro que subtiende el mismo arco: 140°/2 = 70°.' },
      { t: '140°', fb: 'El ángulo inscrito no es igual al del centro, sino la mitad cuando subtienden el mismo arco.' },
      { t: '110°', fb: '110° = (360° − 140°)/2 correspondería a un punto C en el arco menor. C está en el arco mayor.' },
      { t: '40°', fb: 'Calculaste 180° − 140°, que no corresponde a ninguna propiedad de ángulos inscritos.' }
    ],
    pasos: [
      { p: '¿Qué arco subtiende ∠ACB?', r: 'El arco menor AB, que mide 140° (igual al ángulo del centro).' },
      { p: '¿Qué relación hay entre ángulo inscrito y ángulo del centro?', r: 'El inscrito mide la mitad del central que subtiende el mismo arco.' },
      { p: 'Calcula.', r: '∠ACB = 140°/2 = 70°.' }
    ],
    pista: 'Identifica qué arco "mira" el ángulo inscrito.',
    ped: 'La demostración del teorema del ángulo inscrito usando triángulos isósceles (OA = OC) es una buena actividad para la habilidad de argumentar.'
  },
  {
    id: 'G1-02', sub: 'G1', dif: 2, paes: null,
    enun: 'El cuadrilátero ABCD está inscrito en una circunferencia. Si ∠A = 3x y ∠C = x + 20°, ¿cuánto mide ∠A?',
    alts: [
      { t: '120°', ok: true, fb: 'Correcto. En un cuadrilátero inscrito los ángulos opuestos son suplementarios: 3x + x + 20° = 180° → x = 40° → ∠A = 120°.' },
      { t: '40°', fb: '40° es el valor de x, no de ∠A = 3x. Relee qué se pregunta.' },
      { t: '30°', fb: 'Igualaste los ángulos opuestos (3x = x + 20°). En un cuadrilátero inscrito los opuestos suman 180°, no son iguales.' },
      { t: '255°', fb: 'Usaste que suman 360°. La suma de TODOS los ángulos es 360°; cada par de opuestos suma 180°.' }
    ],
    pasos: [
      { p: '¿Qué propiedad cumplen los ángulos opuestos de un cuadrilátero inscrito?', r: 'Son suplementarios: suman 180°.' },
      { p: 'Plantea y resuelve.', r: '3x + x + 20° = 180° → 4x = 160° → x = 40°.' },
      { p: 'Calcula lo pedido y verifica.', r: '∠A = 120°, ∠C = 60°; 120° + 60° = 180° ✔' }
    ],
    pista: 'Cada ángulo opuesto subtiende arcos que juntos forman la circunferencia completa.',
    ped: 'Justificar la propiedad con ángulos inscritos (cada uno es la mitad de arcos que suman 360°) evita que se memorice como regla aislada.'
  },
  {
    id: 'G1-03', sub: 'G1', dif: 1, paes: null,
    enun: 'AB es un diámetro de una circunferencia y C es un punto de ella distinto de A y B. Si ∠CAB = 35°, ¿cuánto mide ∠ABC?',
    alts: [
      { t: '55°', ok: true, fb: 'Correcto. Por el teorema de Tales, ∠ACB = 90° (inscrito en una semicircunferencia). Entonces ∠ABC = 180° − 90° − 35° = 55°.' },
      { t: '35°', fb: 'Supusiste que el triángulo ABC es isósceles. Los triángulos isósceles son OAC y OBC (con O el centro), no ABC.' },
      { t: '90°', fb: '90° es la medida de ∠ACB, el ángulo inscrito en la semicircunferencia, no de ∠ABC.' },
      { t: '145°', fb: 'Calculaste 180° − 35° olvidando que ∠ACB = 90° también forma parte del triángulo.' }
    ],
    pasos: [
      { p: '¿Cuánto mide un ángulo inscrito que subtiende un diámetro?', r: '90°: subtiende un arco de 180°.' },
      { p: 'Aplica la suma de ángulos interiores en ABC.', r: '35° + 90° + ∠ABC = 180°.' },
      { p: 'Despeja.', r: '∠ABC = 55°.' }
    ],
    pista: '¿Qué ángulo forma un punto de la circunferencia con los extremos de un diámetro?',
    ped: 'Una construcción dinámica (mover C sobre la circunferencia y observar que ∠ACB se mantiene en 90°) favorece la formulación de conjeturas.'
  },
  /* ───────────── G2 · Semejanza y proporcionalidad ───────────── */
  {
    id: 'G2-01', sub: 'G2', dif: 1, paes: 'M1',
    enun: 'Una escalera de 5 m se apoya en una pared vertical formando un ángulo de 60° con el suelo horizontal. ¿A qué altura de la pared llega la escalera?',
    alts: [
      { t: '5√3/2 m', ok: true, fb: 'Correcto. La altura es el cateto opuesto al ángulo de 60°: h = 5 · sen 60° = 5 · √3/2 ≈ 4,33 m.' },
      { t: '5/2 m', fb: 'Usaste coseno: 5 · cos 60° = 2,5 m es la distancia del pie de la escalera a la pared (cateto adyacente).' },
      { t: '5√3 m', fb: 'Usaste tangente con la hipotenusa. La tangente relaciona los dos catetos, no la hipotenusa.' },
      { t: '10 m', fb: 'Calculaste 5/cos 60°. La altura no puede ser mayor que el largo de la escalera (la hipotenusa): analiza la pertinencia.' }
    ],
    pasos: [
      { p: 'Dibuja el triángulo rectángulo e identifica sus elementos.', r: 'Hipotenusa: escalera (5 m). Cateto opuesto a 60°: altura h. Cateto adyacente: distancia al muro.' },
      { p: '¿Qué razón relaciona cateto opuesto e hipotenusa?', r: 'sen α = cateto opuesto / hipotenusa.' },
      { p: 'Calcula.', r: 'h = 5 · sen 60° = 5√3/2 ≈ 4,33 m.' },
      { p: 'Analiza la pertinencia.', r: 'h < 5 m (menor que la hipotenusa) ✔' }
    ],
    pista: 'Haz un dibujo y marca qué lado es la hipotenusa.',
    ped: 'Pedir siempre un dibujo rotulado y una estimación de pertinencia (¿la altura puede superar la escalera?) desarrolla control metacognitivo.'
  },
  {
    id: 'G2-02', sub: 'G2', dif: 2, paes: 'M1',
    enun: 'A un triángulo de área 6 cm² se le aplica una homotecia de razón k = −2. ¿Cuál es el área del triángulo imagen?',
    alts: [
      { t: '24 cm²', ok: true, fb: 'Correcto. Las longitudes se multiplican por |k| = 2 y las áreas por k² = 4: 6 · 4 = 24 cm². El signo negativo solo invierte la figura respecto al centro.' },
      { t: '−12 cm²', fb: 'Un área nunca es negativa. Además, las áreas se multiplican por k², no por k.' },
      { t: '12 cm²', fb: 'Multiplicaste el área por |k|. Eso vale para longitudes (y perímetros); las áreas escalan por k².' },
      { t: '48 cm²', fb: 'Multiplicaste por |k|³ = 8, que corresponde a volúmenes, no a áreas.' }
    ],
    pasos: [
      { p: '¿Qué efecto tiene una razón negativa?', r: 'La imagen queda al otro lado del centro (rotada en 180°), pero el tamaño depende de |k|.' },
      { p: '¿Cómo cambian las longitudes?', r: 'Se multiplican por |k| = 2.' },
      { p: '¿Cómo cambian las áreas?', r: 'Se multiplican por k² = 4 → 24 cm².' }
    ],
    pista: 'Si duplicas base y altura, ¿qué le pasa al área?',
    ped: 'Usar papel cuadriculado para dibujar figuras ampliadas y contar unidades de área es una evidencia concreta de que el área escala con k².'
  },
  {
    id: 'G2-03', sub: 'G2', dif: 2, paes: 'M1',
    enun: 'En un triángulo rectángulo en C, la altura h trazada desde C divide la hipotenusa en dos segmentos (proyecciones) de 4 cm y 9 cm. ¿Cuánto mide h?',
    alts: [
      { t: '6 cm', ok: true, fb: 'Correcto. Por el teorema de Euclides (altura), h² = p · q = 4 · 9 = 36 → h = 6 cm.' },
      { t: '6,5 cm', fb: '6,5 cm es la mitad de la hipotenusa (radio de la circunferencia circunscrita), no la altura.' },
      { t: '13 cm', fb: '13 cm es la hipotenusa (p + q).' },
      { t: '√97 cm', fb: 'Aplicaste un "Pitágoras" a las proyecciones (4² + 9²). El teorema de Euclides establece h² = p · q.' }
    ],
    pasos: [
      { p: '¿Por qué los triángulos formados por la altura son semejantes?', r: 'Los dos triángulos pequeños y el grande comparten ángulos (criterio AA).' },
      { p: 'Escribe la proporción de la semejanza.', r: 'p/h = h/q → h² = p · q.' },
      { p: 'Calcula.', r: 'h² = 36 → h = 6 cm.' }
    ],
    pista: 'Teorema de Euclides: h² = p · q.',
    ped: 'Deducir los teoremas de Euclides desde la semejanza (en lugar de memorizarlos) conecta el contenido con criterios de semejanza, como pide el temario.'
  },
  {
    id: 'G2-04', sub: 'G2', dif: 2, paes: 'M1',
    enun: 'Las áreas de dos triángulos semejantes están en razón 9 : 16. Si el perímetro del triángulo menor es 30 cm, ¿cuál es el perímetro del mayor?',
    alts: [
      { t: '40 cm', ok: true, fb: 'Correcto. La razón de áreas es k² = 9/16, entonces la razón de semejanza es k = 3/4. Perímetro mayor = 30 · 4/3 = 40 cm.' },
      { t: '160/3 cm', fb: 'Usaste la razón de áreas (16/9) para el perímetro. Los perímetros están en la razón lineal k = 4/3.' },
      { t: '22,5 cm', fb: 'Invertiste la razón: calculaste el perímetro de un triángulo más pequeño (30 · 3/4).' },
      { t: '37 cm', fb: 'Sumaste la diferencia 16 − 9 = 7. Las razones de semejanza son multiplicativas, no aditivas.' }
    ],
    pasos: [
      { p: '¿Qué relación hay entre razón de áreas y razón de semejanza?', r: 'Razón de áreas = k².' },
      { p: 'Calcula k.', r: 'k = √(9/16) = 3/4.' },
      { p: 'Aplica k a los perímetros.', r: '30 / P = 3/4 → P = 40 cm.' }
    ],
    pista: 'Perímetro: razón k. Área: razón k².',
    ped: 'El razonamiento aditivo ("sumar la diferencia") es un obstáculo clásico en proporcionalidad; contrastarlo con el multiplicativo es clave en la enseñanza.'
  },
  /* ───────────── G3 · Áreas, volúmenes y cuerpos ───────────── */
  {
    id: 'G3-01', sub: 'G3', dif: 1, paes: 'M1',
    enun: 'Un rectángulo de lados 3 cm y 5 cm gira en torno a su lado de 5 cm. ¿Cuál es el volumen del cuerpo generado?',
    alts: [
      { t: '45π cm³', ok: true, fb: 'Correcto. Se genera un cilindro de radio 3 cm (lado perpendicular al eje) y altura 5 cm (lado sobre el eje): V = π · 3² · 5 = 45π cm³.' },
      { t: '75π cm³', fb: 'Giraste en torno al lado de 3 cm (radio 5, altura 3). El lado sobre el que se gira es la altura.' },
      { t: '15π cm³', fb: 'Olvidaste elevar el radio al cuadrado: V = π r² h.' },
      { t: '30π cm³', fb: '30π cm² es el área lateral (2π r h), no el volumen.' }
    ],
    pasos: [
      { p: '¿Qué cuerpo se genera al girar un rectángulo en torno a uno de sus lados?', r: 'Un cilindro.' },
      { p: '¿Cuál lado es la altura y cuál el radio?', r: 'El lado sobre el eje (5 cm) es la altura; el otro (3 cm) es el radio.' },
      { p: 'Calcula el volumen.', r: 'V = π · 9 · 5 = 45π cm³.' }
    ],
    pista: 'Imagina el rectángulo girando como una puerta en torno a su bisagra.',
    ped: 'Manipular material concreto (una tarjeta pegada a un palito que se gira) ayuda a visualizar los cuerpos de revolución antes de calcular.'
  },
  {
    id: 'G3-02', sub: 'G3', dif: 1, paes: 'M1',
    enun: '¿Cuál es el área de un sector circular de radio 6 cm y ángulo del centro 60°?',
    alts: [
      { t: '6π cm²', ok: true, fb: 'Correcto. El sector es 60/360 = 1/6 del círculo: A = (1/6) · π · 6² = 6π cm².' },
      { t: '2π cm²', fb: '2π cm es la longitud del arco: (1/6) · 2π · 6. Se pedía el área.' },
      { t: '36π cm²', fb: '36π cm² es el área del círculo completo. Falta considerar la fracción 60/360.' },
      { t: '(12 + 2π) cm²', fb: '12 + 2π es el perímetro del sector (dos radios más el arco) y se mide en cm, no en cm².' }
    ],
    pasos: [
      { p: '¿Qué fracción del círculo es el sector?', r: '60°/360° = 1/6.' },
      { p: 'Calcula el área del círculo.', r: 'π · 6² = 36π cm².' },
      { p: 'Aplica la fracción.', r: '36π / 6 = 6π cm².' }
    ],
    pista: 'Un sector es una "porción de pizza": ¿qué fracción del círculo es?',
    ped: 'Razonar con fracciones del círculo en lugar de memorizar (α/360)πr² hace más fácil distinguir arco, perímetro y área.'
  },
  {
    id: 'G3-03', sub: 'G3', dif: 3, paes: 'M1',
    enun: 'Un cono y una esfera tienen el mismo radio r y el mismo volumen. ¿Cuál es la altura del cono?',
    alts: [
      { t: '4r', ok: true, fb: 'Correcto. (1/3)πr²h = (4/3)πr³ → h = 4r.' },
      { t: '4r/3', fb: 'Olvidaste el factor 1/3 del volumen del cono: V = (1/3)πr²h.' },
      { t: '2r', fb: '2r es el diámetro de la esfera. Supusiste alturas iguales sin plantear la igualdad de volúmenes.' },
      { t: 'r/4', fb: 'Error al despejar: de r²h = 4r³ se obtiene h = 4r³/r² = 4r.' }
    ],
    pasos: [
      { p: 'Escribe ambos volúmenes.', r: 'V_cono = (1/3)πr²h; V_esfera = (4/3)πr³.' },
      { p: 'Iguala y simplifica.', r: '(1/3)πr²h = (4/3)πr³ → r²h = 4r³.' },
      { p: 'Despeja h.', r: 'h = 4r.' },
      { p: '¿Es razonable?', r: 'El cono "desperdicia" volumen por su forma puntiaguda; necesita ser más alto que la esfera (2r) ✔' }
    ],
    pista: 'Iguala las fórmulas de volumen.',
    ped: 'Experimentar con trasvasije de arena o agua entre un cono y un cilindro de igual base y altura da sentido al factor 1/3.'
  },
  {
    id: 'G3-04', sub: 'G3', dif: 2, paes: 'M1',
    enun: 'Un triángulo rectángulo de catetos 3 cm y 4 cm se traslada 10 cm en dirección perpendicular a su plano, generando un prisma. ¿Cuál es el área total del prisma?',
    alts: [
      { t: '132 cm²', ok: true, fb: 'Correcto. Dos bases: 2 · (3·4/2) = 12 cm². Caras laterales: (3 + 4 + 5) · 10 = 120 cm². Total: 132 cm².' },
      { t: '60 cm³', fb: '60 cm³ es el volumen (área basal 6 · altura 10), no el área total.' },
      { t: '120 cm²', fb: '120 cm² es solo el área lateral. Faltan las dos bases triangulares.' },
      { t: '126 cm²', fb: 'Contaste solo una base. Un prisma tiene dos bases congruentes.' }
    ],
    pasos: [
      { p: 'Calcula la hipotenusa del triángulo.', r: '√(3² + 4²) = 5 cm.' },
      { p: 'Calcula el área de las bases.', r: '2 · (3 · 4)/2 = 12 cm².' },
      { p: 'Calcula el área lateral.', r: 'Perímetro basal · altura = 12 · 10 = 120 cm².' },
      { p: 'Suma.', r: '12 + 120 = 132 cm².' }
    ],
    pista: 'Dibuja la red (desarrollo plano) del prisma.',
    ped: 'Construir la red del prisma con papel hace visible cada cara y reduce el error de omitir una base.'
  },
  /* ───────────── G4 · Vectores ───────────── */
  {
    id: 'G4-01', sub: 'G4', dif: 2, paes: 'M1',
    enun: 'Se aplica una homotecia de centro C = (1, 1) y razón k = 2 al punto P = (3, 2). ¿Cuáles son las coordenadas de la imagen P′?',
    alts: [
      { t: '(5, 3)', ok: true, fb: 'Correcto. CP⃗ = P − C = (2, 1); CP′⃗ = 2 · CP⃗ = (4, 2); P′ = C + (4, 2) = (5, 3).' },
      { t: '(6, 4)', fb: 'Calculaste 2 · P, que es una homotecia de centro en el origen. Aquí el centro es (1, 1).' },
      { t: '(7, 5)', fb: 'Sumaste el centro a 2P sin restarlo antes. Primero calcula el vector desde el centro: P − C.' },
      { t: '(4, 2)', fb: 'Ese es el vector CP′⃗. Falta sumarle el centro para obtener la posición del punto.' }
    ],
    pasos: [
      { p: '¿Cuál es el vector que va del centro al punto?', r: 'CP⃗ = (3 − 1, 2 − 1) = (2, 1).' },
      { p: 'Pondera el vector por k.', r: 'k · CP⃗ = (4, 2).' },
      { p: 'Ubica la imagen desde el centro.', r: 'P′ = C + k · CP⃗ = (1 + 4, 1 + 2) = (5, 3).' }
    ],
    pista: 'P′ = C + k · (P − C).',
    ped: 'La expresión vectorial P′ = C + k(P − C) unifica homotecias con cualquier centro y conecta geometría y álgebra.'
  },
  {
    id: 'G4-02', sub: 'G4', dif: 1, paes: 'M1',
    enun: 'Una homotecia de centro en el origen y razón k = −1/2 transforma el vector v⃗ = (4, −6). ¿Cuál es el vector imagen?',
    alts: [
      { t: '(−2, 3)', ok: true, fb: 'Correcto. Una homotecia de centro en el origen es el producto del vector por el escalar k: −1/2 · (4, −6) = (−2, 3).' },
      { t: '(2, −3)', fb: 'Usaste k = 1/2. El signo negativo invierte el sentido del vector (la imagen queda al otro lado del centro).' },
      { t: '(−8, 12)', fb: 'Multiplicaste por −2, el recíproco de la razón. Con |k| < 1 la imagen es una reducción.' },
      { t: '(3,5; −6,5)', fb: 'Sumaste k a cada componente. La homotecia multiplica el vector por el escalar k, no lo traslada.' }
    ],
    pasos: [
      { p: '¿Cómo se expresa vectorialmente una homotecia de centro O y razón k?', r: 'OP′⃗ = k · OP⃗: el vector se multiplica por el escalar k.' },
      { p: 'Multiplica cada componente.', r: '−1/2 · 4 = −2; −1/2 · (−6) = 3.' },
      { p: 'Interpreta el resultado.', r: 'El vector se reduce a la mitad y cambia de sentido (k < 0).' }
    ],
    pista: 'Multiplica cada componente por k.',
    ped: 'Relacionar el signo y el valor absoluto de k con la ampliación, reducción e inversión de la figura (en una tabla con varios valores de k) ayuda a generalizar.'
  },
  /* ───────────── D1 · Estadística ───────────── */
  {
    id: 'D1-01', sub: 'D1', dif: 1, paes: 'M2',
    enun: 'Dos cursos obtuvieron el mismo promedio, 5,2, en una prueba. La desviación estándar del curso A es 0,4 y la del curso B es 1,3. ¿Cuál conclusión es correcta?',
    alts: [
      { t: 'Las notas del curso A son más homogéneas que las del B.', ok: true, fb: 'Correcto. Una menor desviación estándar indica que los datos están más concentrados en torno al promedio.' },
      { t: 'El curso B tuvo mejor rendimiento que el A.', fb: 'La desviación estándar mide dispersión, no rendimiento. Ambos tienen el mismo promedio.' },
      { t: 'El curso A tiene más estudiantes con nota sobre 5,2.', fb: 'Con la media y la desviación estándar no se puede saber cuántos datos superan el promedio.' },
      { t: 'Como tienen igual promedio, sus distribuciones de notas son iguales.', fb: 'Igual promedio no implica igual distribución; la desviación estándar muestra que son distintas.' }
    ],
    pasos: [
      { p: '¿Qué mide la desviación estándar?', r: 'Cuánto se alejan, en promedio, los datos de la media.' },
      { p: 'Compara las desviaciones.', r: '0,4 < 1,3: las notas de A están más cerca de 5,2.' },
      { p: '¿Qué NO se puede concluir con estos datos?', r: 'Rendimiento superior, cantidad de datos sobre la media, igualdad de distribuciones.' }
    ],
    pista: 'La media mide el centro; la desviación estándar, la dispersión.',
    ped: 'Presentar dos conjuntos con igual media y distinta dispersión (por ejemplo, en gráficos de puntos) motiva la necesidad de medidas de dispersión.'
  },
  {
    id: 'D1-02', sub: 'D1', dif: 2, paes: 'M2',
    enun: '¿Cuál es la desviación estándar (poblacional) del conjunto de datos 2, 4, 4, 4, 5, 5, 7, 9?',
    alts: [
      { t: '2', ok: true, fb: 'Correcto. Media = 40/8 = 5. Suma de desviaciones cuadráticas = 9+1+1+1+0+0+4+16 = 32. Varianza = 32/8 = 4; σ = 2.' },
      { t: '4', fb: '4 es la varianza. La desviación estándar es su raíz cuadrada.' },
      { t: '32', fb: '32 es la suma de los cuadrados de las desviaciones. Falta dividir por n y extraer raíz.' },
      { t: '≈ 2,14', fb: 'Dividiste por n − 1 = 7 (desviación muestral). Se pedía la poblacional (dividir por n = 8).' }
    ],
    pasos: [
      { p: 'Calcula la media.', r: '(2+4+4+4+5+5+7+9)/8 = 40/8 = 5.' },
      { p: 'Calcula cada (xᵢ − x̄)².', r: '9, 1, 1, 1, 0, 0, 4, 16. Suma = 32.' },
      { p: 'Calcula la varianza poblacional.', r: '32/8 = 4.' },
      { p: 'Extrae la raíz.', r: 'σ = √4 = 2.' }
    ],
    pista: 'σ = √( Σ(xᵢ − x̄)² / n ).',
    ped: 'Una tabla con columnas xᵢ, xᵢ − x̄, (xᵢ − x̄)² organiza el procedimiento y permite mostrar por qué la suma de desviaciones (sin cuadrado) siempre da 0.'
  },
  {
    id: 'D1-03', sub: 'D1', dif: 2, paes: 'M1',
    enun: 'Los puntajes de dos cursos se resumen así: curso A: Q₁ = 50, Me = 60, Q₃ = 75; curso B: Q₁ = 58, Me = 62, Q₃ = 66. ¿Qué afirmación es correcta?',
    alts: [
      { t: 'El 50% central de los puntajes de B está más concentrado que el de A.', ok: true, fb: 'Correcto. Rango intercuartil: A = 75 − 50 = 25; B = 66 − 58 = 8. El 50% central de B es más homogéneo.' },
      { t: 'El curso A tiene mayor mediana que el curso B.', fb: 'Al revés: Me(A) = 60 es menor que Me(B) = 62. La mediana es el valor central (Q₂).' },
      { t: 'En el curso A, el 75% de los estudiantes obtuvo más de 75 puntos.', fb: 'Q₃ = 75 significa que aproximadamente el 75% obtuvo 75 puntos o menos (el 25% está sobre 75).' },
      { t: 'El rango de los puntajes del curso B es 8.', fb: '8 es el rango intercuartil (Q₃ − Q₁). El rango requiere el máximo y el mínimo, que no se conocen.' }
    ],
    pasos: [
      { p: '¿Qué indica el cuartil Q₃?', r: 'Bajo él se ubica aproximadamente el 75% de los datos.' },
      { p: 'Calcula el rango intercuartil de cada curso.', r: 'RIC(A) = 25; RIC(B) = 8.' },
      { p: 'Interpreta.', r: 'Menor RIC = mayor concentración del 50% central.' }
    ],
    pista: 'Dibuja ambos diagramas de caja sobre una misma escala.',
    ped: 'Confundir rango con rango intercuartil y "sobre/bajo" el cuartil son errores comunes; trabajar con diagramas de caja paralelos los hace visibles.'
  },
  {
    id: 'D1-04', sub: 'D1', dif: 1, paes: 'M1',
    enun: 'En la PAES, un estudiante quedó en el percentil 80 de Matemática. ¿Qué significa?',
    alts: [
      { t: 'Aproximadamente el 80% de quienes rindieron la prueba obtuvo un puntaje menor o igual al suyo.', ok: true, fb: 'Correcto. Un percentil es una medida de posición relativa dentro de un grupo.' },
      { t: 'Respondió correctamente el 80% de las preguntas.', fb: 'El percentil no indica porcentaje de logro, sino posición relativa respecto a los demás.' },
      { t: 'Solo el 20% de quienes rindieron la prueba obtuvo un puntaje menor que el suyo.', fb: 'Invertiste el sentido: el 20% obtuvo un puntaje mayor.' },
      { t: 'Está entre los 80 mejores puntajes del país.', fb: 'El percentil es un porcentaje de la población, no un lugar en un ranking.' }
    ],
    pasos: [
      { p: '¿Qué tipo de medida es un percentil?', r: 'Una medida de posición: divide los datos ordenados en 100 partes.' },
      { p: '¿Qué indica P₈₀?', r: 'El valor bajo el cual (o igual) se encuentra aproximadamente el 80% de los datos.' }
    ],
    pista: 'Piensa en "posición en la fila" y no en "nota".',
    ped: 'Usar las tablas de percentiles del crecimiento infantil o de la PAES contextualiza este concepto con información auténtica.'
  },
  {
    id: 'D1-05', sub: 'D1', dif: 1, paes: 'M1',
    enun: 'Se lanzan tres monedas y X es la variable aleatoria "número de caras obtenidas". ¿Cuál es el valor de P(X ≥ 2)?',
    alts: [
      { t: '1/2', ok: true, fb: 'Correcto. Hay 8 resultados equiprobables. X = 2 en 3 casos (CCS, CSC, SCC) y X = 3 en 1 caso: P = 4/8 = 1/2.' },
      { t: '3/8', fb: '3/8 es P(X = 2). "X ≥ 2" incluye también X = 3.' },
      { t: '1/8', fb: '1/8 es P(X = 3). "X ≥ 2" incluye X = 2 y X = 3.' },
      { t: '7/8', fb: '7/8 es P(X ≥ 1) = 1 − P(X = 0).' }
    ],
    pasos: [
      { p: '¿Cuántos resultados tiene el experimento?', r: '2³ = 8, todos equiprobables.' },
      { p: 'Escribe la función de probabilidad de X.', r: 'P(X=0) = 1/8, P(X=1) = 3/8, P(X=2) = 3/8, P(X=3) = 1/8.' },
      { p: 'Suma los casos pedidos.', r: 'P(X ≥ 2) = 3/8 + 1/8 = 1/2.' }
    ],
    pista: 'Haz el diagrama de árbol de las tres monedas.',
    ped: 'Traducir "a lo menos", "a lo más" y "más de" al lenguaje de variables aleatorias (≥, ≤, >) es una dificultad lingüística que conviene trabajar explícitamente.'
  },
  /* ───────────── D2 · Probabilidad ───────────── */
  {
    id: 'D2-01', sub: 'D2', dif: 2, paes: 'M2',
    enun: 'La función de probabilidad de una variable X es P(X = k) = c · k, para k = 1, 2, 3, 4. ¿Cuál es P(X > 2)?',
    alts: [
      { t: '7/10', ok: true, fb: 'Correcto. c(1 + 2 + 3 + 4) = 1 → c = 1/10. P(X > 2) = P(3) + P(4) = 3/10 + 4/10 = 7/10.' },
      { t: '1/2', fb: 'Supusiste que los 4 valores son equiprobables. La función indica que P depende de k.' },
      { t: '3/10', fb: '3/10 es P(X ≤ 2) = 1/10 + 2/10.' },
      { t: '7', fb: 'Olvidaste determinar c. Una probabilidad no puede ser mayor que 1.' }
    ],
    pasos: [
      { p: '¿Qué condición cumple toda función de probabilidad?', r: 'La suma de todas las probabilidades es 1.' },
      { p: 'Determina c.', r: 'c + 2c + 3c + 4c = 10c = 1 → c = 1/10.' },
      { p: 'Calcula P(X > 2).', r: 'P(3) + P(4) = 7/10.' }
    ],
    pista: 'Primero encuentra c usando que las probabilidades suman 1.',
    ped: 'Verificar que una probabilidad esté entre 0 y 1 es un control metacognitivo simple que detecta muchos errores.'
  },
  {
    id: 'D2-02', sub: 'D2', dif: 3, paes: 'M2',
    enun: 'En un colegio, el 60% de los estudiantes aprueba Matemática. De quienes aprueban Matemática, el 70% aprueba Física; de quienes no aprueban Matemática, solo el 20% aprueba Física. Si un estudiante aprobó Física, ¿cuál es la probabilidad de que haya aprobado Matemática?',
    alts: [
      { t: '0,84', ok: true, fb: 'Correcto. P(M∩F) = 0,6 · 0,7 = 0,42; P(F) = 0,42 + 0,4 · 0,2 = 0,50. P(M|F) = 0,42/0,50 = 0,84.' },
      { t: '0,70', fb: '0,70 es P(F|M). Se pide P(M|F): el orden de la condición importa.' },
      { t: '0,42', fb: '0,42 es P(M ∩ F). Falta dividir por P(F), pues sabemos que aprobó Física.' },
      { t: '0,50', fb: '0,50 es P(F), la probabilidad total de aprobar Física.' }
    ],
    pasos: [
      { p: 'Construye el árbol: primer nivel M / no M.', r: 'P(M) = 0,6; P(Mᶜ) = 0,4.' },
      { p: 'Calcula las ramas que terminan en F.', r: 'P(M∩F) = 0,42; P(Mᶜ∩F) = 0,08.' },
      { p: 'Calcula P(F) (probabilidad total).', r: '0,42 + 0,08 = 0,50.' },
      { p: 'Aplica la definición de probabilidad condicional.', r: 'P(M|F) = P(M∩F)/P(F) = 0,84.' }
    ],
    pista: 'Imagina 100 estudiantes y completa una tabla de doble entrada.',
    ped: 'Las "frecuencias naturales" (de 100 estudiantes, 60 aprueban M; de ellos, 42 aprueban F…) reducen drásticamente la confusión entre P(A|B) y P(B|A).'
  },
  {
    id: 'D2-03', sub: 'D2', dif: 1, paes: 'M1',
    enun: 'A y B son eventos independientes con P(A) = 0,3 y P(B) = 0,5. ¿Cuál es P(A ∪ B)?',
    alts: [
      { t: '0,65', ok: true, fb: 'Correcto. P(A∩B) = 0,3 · 0,5 = 0,15 (independencia). P(A∪B) = 0,3 + 0,5 − 0,15 = 0,65.' },
      { t: '0,80', fb: 'Sumaste sin restar la intersección: eso solo es válido si A y B son mutuamente excluyentes.' },
      { t: '0,15', fb: '0,15 es P(A ∩ B). La unión es "A o B".' },
      { t: '0,35', fb: '0,35 es la probabilidad de que no ocurra ninguno: 1 − P(A ∪ B).' }
    ],
    pasos: [
      { p: '¿Qué permite calcular la independencia?', r: 'P(A ∩ B) = P(A) · P(B) = 0,15.' },
      { p: 'Aplica la regla aditiva.', r: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0,65.' }
    ],
    pista: 'No confundas "independientes" con "excluyentes".',
    ped: 'Confundir independencia con exclusión mutua es muy frecuente; un diagrama de Venn muestra que dos eventos excluyentes (con probabilidad positiva) nunca son independientes.'
  },
  {
    id: 'D2-04', sub: 'D2', dif: 2, paes: 'M2',
    enun: 'Un estudiante responde al azar una prueba de 10 preguntas de verdadero o falso. ¿Cuál expresión representa la probabilidad de que acierte exactamente 7?',
    alts: [
      { t: 'C(10, 7) · (0,5)¹⁰', ok: true, fb: 'Correcto. Modelo binomial con n = 10 y p = 0,5: C(10,7) · 0,5⁷ · 0,5³ = 120/1024 ≈ 0,117.' },
      { t: '(0,5)⁷', fb: 'Solo consideraste los 7 aciertos. Faltan los 3 errores (0,5³) y las C(10,7) formas de ubicarlos.' },
      { t: '7/10', fb: '7/10 es la proporción de aciertos, no una probabilidad del modelo.' },
      { t: 'C(10, 7) · (0,5)⁷', fb: 'Faltó el factor de los 3 errores: (0,5)³. En la binomial aparece pᵏ(1 − p)ⁿ⁻ᵏ.' }
    ],
    pasos: [
      { p: '¿Se cumplen las condiciones del modelo binomial?', r: 'Sí: n = 10 ensayos independientes, dos resultados, p = 0,5 constante.' },
      { p: 'Escribe la fórmula.', r: 'P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ.' },
      { p: 'Reemplaza.', r: 'C(10,7) · 0,5⁷ · 0,5³ = C(10,7) · 0,5¹⁰ = 120/1024.' }
    ],
    pista: '¿De cuántas formas se pueden ubicar los 7 aciertos entre las 10 preguntas?',
    ped: 'Antes de la fórmula, contar con un árbol pequeño (n = 3) permite construir el sentido del coeficiente binomial.'
  },
  {
    id: 'D2-05', sub: 'D2', dif: 2, paes: 'M2',
    enun: 'Los puntajes de una prueba se distribuyen normalmente con media 500 y desviación estándar 100. ¿Aproximadamente qué porcentaje de los estudiantes obtuvo más de 700 puntos?',
    alts: [
      { t: '≈ 2,3%', ok: true, fb: 'Correcto. z = (700 − 500)/100 = 2. P(Z > 2) ≈ 1 − 0,977 = 0,023.' },
      { t: '≈ 5%', fb: 'Cerca del 95% está entre μ ± 2σ, así que el 5% queda fuera, pero repartido en las DOS colas: ≈ 2,3% en cada una.' },
      { t: '≈ 47,7%', fb: '≈ 47,7% es P(500 < X < 700), la región entre la media y 700.' },
      { t: '≈ 97,7%', fb: '≈ 97,7% es P(X < 700). Se pedía "más de 700".' }
    ],
    pasos: [
      { p: 'Estandariza el valor 700.', r: 'z = (x − μ)/σ = 2.' },
      { p: '¿Cuánto vale P(Z ≤ 2)?', r: '≈ 0,977 (tabla normal estándar).' },
      { p: 'Calcula el área a la derecha.', r: '1 − 0,977 ≈ 0,023 → ≈ 2,3%.' }
    ],
    pista: 'Estandariza y dibuja la campana sombreando la región pedida.',
    ped: 'Pedir siempre un bosquejo de la curva con la región sombreada antes de usar la tabla es una práctica que evita confundir colas.'
  },
  {
    id: 'D2-06', sub: 'D2', dif: 2, paes: 'M2',
    enun: '¿Cuál de las siguientes situaciones se modela adecuadamente con una distribución binomial?',
    alts: [
      { t: 'El número de estudiantes que responde bien una pregunta, entre 20 elegidos al azar de una gran población, si cada uno acierta con probabilidad 0,3 de forma independiente.', ok: true, fb: 'Correcto. Hay n = 20 ensayos independientes con dos resultados y probabilidad de éxito constante.' },
      { t: 'La estatura de los estudiantes de un colegio.', fb: 'La estatura es una variable continua; suele modelarse con una distribución normal.' },
      { t: 'El número de bolitas rojas al extraer 3, sin reposición, de una urna con 4 rojas y 2 azules.', fb: 'Sin reposición en una urna pequeña, la probabilidad cambia en cada extracción: los ensayos no son independientes (modelo hipergeométrico).' },
      { t: 'El tiempo que demora un estudiante en responder una prueba.', fb: 'El tiempo es continuo y no cuenta éxitos en ensayos.' }
    ],
    pasos: [
      { p: '¿Qué condiciones definen un experimento binomial?', r: 'n ensayos fijos, independientes, con dos resultados y probabilidad de éxito constante.' },
      { p: 'Revisa cada opción contra las condiciones.', r: 'Estatura y tiempo: continuas. Sin reposición: probabilidad no constante. La opción de los 20 estudiantes cumple todo.' }
    ],
    pista: 'Revisa: ¿cuenta éxitos?, ¿n fijo?, ¿p constante?, ¿independencia?',
    ped: 'Pedir a los estudiantes que inventen una situación binomial y una "casi binomial" que falle en una condición favorece la comprensión del modelo.'
  },
  {
    id: 'D2-07', sub: 'D2', dif: 2, paes: 'M1',
    enun: 'Un estudiante afirma: "Al lanzar dos dados, obtener suma 7 es igual de probable que obtener suma 6, porque cada una se forma con 3 pares: {1,6}, {2,5}, {3,4} y {1,5}, {2,4}, {3,3}". ¿Qué respuesta es correcta?',
    alts: [
      { t: 'La conjetura es falsa: P(suma 7) = 6/36 y P(suma 6) = 5/36, porque los resultados equiprobables son los pares ordenados.', ok: true, fb: 'Correcto. (1,6) y (6,1) son resultados distintos; (3,3) solo aparece una vez. Por Laplace se cuentan los 36 pares ordenados.' },
      { t: 'La conjetura es verdadera, pues ambas sumas se forman con 3 pares.', fb: 'Los pares no ordenados no son equiprobables: {1,6} ocurre de 2 maneras y {3,3} de una sola.' },
      { t: 'La conjetura es falsa: P(suma 6) = 6/36 es mayor que P(suma 7) = 5/36.', fb: 'Invertiste los conteos. La suma 7 tiene 6 pares ordenados; la suma 6 tiene 5.' },
      { t: 'La conjetura es falsa: P(suma 7) = 3/36 y P(suma 6) = 3/36.', fb: 'Si fueran 3/36 cada una serían iguales, lo que no refuta la conjetura. Además, el espacio muestral de 36 está formado por pares ordenados.' }
    ],
    pasos: [
      { p: '¿Cuál es el espacio muestral equiprobable?', r: 'Los 36 pares ordenados (d₁, d₂).' },
      { p: 'Cuenta los pares de suma 7.', r: '(1,6), (6,1), (2,5), (5,2), (3,4), (4,3): 6 pares.' },
      { p: 'Cuenta los pares de suma 6.', r: '(1,5), (5,1), (2,4), (4,2), (3,3): 5 pares.' },
      { p: 'Concluye.', r: '6/36 > 5/36: la conjetura es falsa.' }
    ],
    pista: 'Pinta los dos dados de colores distintos.',
    ped: 'Simular muchos lanzamientos (frecuencia relativa) y contrastar con la probabilidad teórica es una manera potente de refutar conjeturas en el aula.'
  }
]);
