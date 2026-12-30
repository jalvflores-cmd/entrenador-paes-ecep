/*
 * Convierte las preguntas de pruebas reales en ítems del banco del entrenador:
 *  - Pruebas oficiales PAES M1/M2 del DEMRE (js/data/demre-oficiales.js).
 *  - Pruebas ECEP anteriores de Matemática Media 2017–2024 (js/data/ecep-anteriores.js), instrumentos del CPEIP.
 *  - Pruebas ECEP anteriores de Educación Parvularia 2017–2024 (js/data/ecep-parvularia.js), instrumentos del CPEIP.
 *  - Pruebas ECEP anteriores de otras disciplinas 2017–2024 (js/data/ecep-disciplinas.js): Básica Generalista,
 *    Lenguaje y Matemática; Media Lengua y Literatura, Historia e Inglés.
 *  - Pruebas propias con clave (p. ej. ECEP de años anteriores) creadas en «Mis pruebas».
 * Así se usan en la práctica (guiada, intercalada, repaso espaciado), la simulación y el progreso por subeje,
 * sin una sección aparte. El enunciado no se copia: el ítem remite al cuadernillo oficial (PDF) y
 * la corrección usa la clave publicada. Las alternativas conservan el orden del cuadernillo (fijo: true).
 * Se carga después de propias.js y antes de app.js.
 */
(function () {
  var LETRAS = 'ABCDE';
  // Sitio publicado (GitHub Pages o entrenador.notalia.cl): los cuadernillos no se redistribuyen y se abre su página de origen.
  var PUBLICO = /(\.github\.io|notalia\.cl)$/.test(location.hostname);
  var NOMBRE_EJE = { N: 'Números', A: 'Álgebra y funciones', G: 'Geometría', D: 'Probabilidad y estadística', P: 'Enseñanza y aprendizaje' };

  /* Subeje del temario ECEP según el eje y el tema de la pregunta (clasificación orientativa). */
  function subeje(e, tema) {
    var t = String(tema || '').toLowerCase();
    if (e === 'N') return /potenc|ra[ií]z|raíces|logarit|notaci[oó]n cient|radical/.test(t) ? 'N2' : 'N1';
    if (e === 'A') return /funci|gr[aá]fic|par[aá]bola|v[eé]rtice|exponencial|cuadr[aá]tic|modelo|f\(|seno|crecimiento|decrecimiento|inter[eé]s compuesto|logar/.test(t) ? 'A1' : 'A2';
    if (e === 'G') {
      if (/vector|traslaci|rotaci|reflex|isometr|simetr|coordenad/.test(t)) return 'G4';
      if (/homotecia|semejan|escala|caja oscura|refracci/.test(t)) return 'G2';
      if (/circunferencia|cuerda|[aá]ngulo inscrito/.test(t)) return 'G1';
      return 'G3';
    }
    if (e === 'D') return /probab|dado|moneda|bolit|azar|binomial/.test(t) ? 'D2' : 'D1';
    if (e === 'P') return 'P1';
    return null;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var MODULO = { MC: 'módulo común', ME: 'módulo electivo', MTP: 'módulo técnico profesional' };
  /* Pista y nota para el aula de las asignaturas PAES distintas de Matemática. */
  var GUIA = {
    cl: {
      pista: 'Vuelve a la lectura en el cuadernillo y ubica el párrafo o la parte a la que se refiere la pregunta. Distingue si te pide algo dicho (localizar), algo que se deduce (interpretar) o un juicio sobre el texto (evaluar), y descarta las alternativas que el texto no respalda.',
      ped: 'Para estudiar: anota qué marca del texto (palabra, conector, párrafo) justifica la clave y qué parte de cada distractor no coincide con la lectura.'
    },
    his: {
      pista: 'En el cuadernillo, identifica el proceso histórico o el concepto y la época o el contexto. Si hay una fuente (texto, mapa, gráfico), lee qué afirma y descarta las alternativas que no se desprenden de ella o mezclan periodos.',
      ped: 'Para estudiar: escribe en una línea qué proceso, concepto o institución evalúa la pregunta y por qué cada distractor es anacrónico, parcial o no se sigue de la fuente.'
    },
    cie: {
      pista: 'En el cuadernillo, identifica la variable o el fenómeno en estudio y lo que piden (hipótesis, procedimiento, resultado o conclusión). Anota los datos de tablas o gráficos antes de mirar las alternativas.',
      ped: 'Para estudiar: relaciona la pregunta con su área temática y con la habilidad científica (plantear preguntas, planificar, analizar evidencia, evaluar o comunicar) y anota qué error conceptual representa cada distractor.'
    }
  };
  var CIENCIAS = { bio: 1, fis: 1, qui: 1, tp: 1 };
  /* Pista y nota para el aula de las ECEP de otras disciplinas (js/data/ecep-disciplinas.js). */
  var GUIA_ECEP = {
    pista: 'En el cuadernillo, identifica primero si la pregunta evalúa un conocimiento de la disciplina o una decisión pedagógica (estrategia, aprendizaje o evaluación). Si es pedagógica, ubica el nivel y el objetivo de aprendizaje, y descarta las alternativas que no se ajustan a ese objetivo o a esos estudiantes.',
    ped: 'Para el aula: relaciona la pregunta con la sección del temario 2026 y con las Bases Curriculares del nivel, y anota qué concepción o práctica docente representa cada distractor.'
  };

  function aItem(p, it, origen) {
    var sub = it.s || subeje(it.e, it.t);
    var ecep = origen === 'ECEP';
    var par = p.asig === 'par';
    var asig = p.asig || 'mat';
    var guia = GUIA[CIENCIAS[asig] ? 'cie' : asig];
    var otra = asig !== 'mat' && asig !== 'par' && ((window.ENTRENADOR_ASIGNATURAS || {})[asig] || {}).modo === 'ecep';
    var subInfo = (window.ECEP_SUBEJES || {})[sub];
    if (!sub || !it.k) return null; // sin eje del temario o pregunta eliminada
    var n = it.o || 4;
    var nombre = origen === 'DEMRE' ? (p.nombreAsig || 'PAES ' + p.prueba) + ' · ' + p.nombre + ' · forma ' + p.forma : p.nombre;
    var fuente = origen === 'DEMRE' ? 'DEMRE ' + p.prueba + ' ' + p.nombre.replace(/ \(.*\)$/, '').replace('PAES ', '') + ', p. ' + it.n
      : (ecep ? p.nombre.replace(/ \(.*\)$/, '') + ' (CPEIP), p. ' + it.n : p.nombre + ', p. ' + it.n);
    // En la versión pública (GitHub Pages) los cuadernillos ECEP no se redistribuyen: se abre la página donde están publicados.
    var pdf = p.web && (PUBLICO || !p.pdf) ? p.web : p.pdf;
    var enlace = pdf
      ? '<a class="btn small" href="' + esc(pdf) + '" target="_blank" rel="noopener">📄 ' + (pdf === p.web ? 'Ver cuadernillo (sitio externo)' : 'Abrir cuadernillo') + '</a>'
      : (p.archivo ? '<button class="btn small" data-archivo="' + esc(p.archivo) + '">📄 Abrir cuadernillo</button>' : '');
    return {
      id: 'OF:' + p.id + ':' + it.n,
      sub: sub, dif: 2, asig: asig, paes: origen === 'DEMRE' ? p.prueba : null, modulo: it.m || null,
      oficial: origen === 'DEMRE', ecep: ecep, propia: origen === 'propia', fijo: true, fuente: fuente,
      enun: '<div class="of-ref"><div><span class="of-n">' + it.n + '</span></div><div><b>Responde la pregunta ' + it.n + ' del cuadernillo</b><br>' +
        '<span class="muted">' + esc(nombre) + '</span><br><span class="muted">Tema: ' + esc(it.t) + (it.f ? ' · 📊 incluye figura, tabla o gráfico' : '') + (it.o === 5 ? ' · alternativas A a E' : '') + '</span>' +
        (enlace ? '<div class="row" style="margin-top:.5rem">' + enlace + '</div>' : '') + '</div></div>',
      alts: LETRAS.slice(0, n).split('').map(function (L) {
        var ok = L === it.k;
        return {
          t: '<span class="muted">Alternativa ' + L + ' del cuadernillo</span>', ok: ok,
          fb: ok ? (origen === 'DEMRE' ? 'Es la clave oficial publicada por el DEMRE.' : ecep ? 'Es la clave según el documento de corrección de la prueba.' : 'Es la clave de la prueba.')
            : 'No corresponde a la clave (' + it.k + '). Vuelve al cuadernillo, compara ' + L + ' con ' + it.k + ' y escribe qué error lleva a elegir ' + L + '.'
        };
      }),
      pasos: [],
      pista: guia ? guia.pista : otra ? GUIA_ECEP.pista : par
        ? 'En el cuadernillo, identifica el nivel (Sala Cuna, Medio o Transición), el núcleo y el objetivo de aprendizaje o concepto que se pregunta. Descarta las alternativas que no corresponden a ese nivel o que no se relacionan directamente con el objetivo.'
        : 'En el cuadernillo, subraya qué te piden y anota los datos antes de mirar las alternativas. Luego descarta las que no cumplan alguna condición.',
      ped: guia
        ? 'Pregunta real de la ' + esc(p.nombreAsig || 'PAES') + ' (' + esc(subInfo ? subInfo.dominioNombre + ' · ' + subInfo.nombre : sub) + (it.m ? ', ' + MODULO[it.m] : '') + '). ' + guia.ped
        : otra
        ? 'Pregunta real de ' + esc(p.nombre) + ' (' + esc(subInfo ? subInfo.dominioNombre + ' · ' + subInfo.nombre : sub) + '). ' + GUIA_ECEP.ped
        : par
        ? 'Pregunta real de ' + esc(p.nombre) + ' (' + esc(subInfo ? subInfo.nombre : sub) + '). ' +
          'Para el aula: relaciona la situación con las Bases Curriculares 2018 (núcleo, OA y principio pedagógico) y piensa qué práctica de la educadora representa cada distractor.'
        : 'Pregunta real de ' + (origen === 'DEMRE' ? 'la PAES ' + p.prueba : esc(p.nombre)) + ' (' + (NOMBRE_EJE[it.e] || it.e) + '). ' +
          'Para el aula: identifica qué habilidad evalúa (resolver problemas, modelar, representar o argumentar) y qué error típico representa cada distractor.'
    };
  }

  var nuevos = [];
  (window.DEMRE_PRUEBAS || []).forEach(function (p) {
    p.items.forEach(function (it) { var q = aItem(p, it, 'DEMRE'); if (q) nuevos.push(q); });
  });
  var NOMBRE_PRUEBA = { CL: 'PAES de Competencia Lectora', HCS: 'PAES de Historia y Ciencias Sociales', BIO: 'PAES de Ciencias · Biología', FIS: 'PAES de Ciencias · Física', QUI: 'PAES de Ciencias · Química', TP: 'PAES de Ciencias · Técnico Profesional' };
  (window.PAES_PRUEBAS || []).forEach(function (p) {
    p.nombreAsig = NOMBRE_PRUEBA[p.prueba] || 'PAES';
    p.items.forEach(function (it) { var q = aItem(p, it, 'DEMRE'); if (q) nuevos.push(q); });
  });
  (window.ECEP_ANTERIORES || []).concat(window.ECEP_PARVULARIA || [], window.ECEP_DISCIPLINAS || []).forEach(function (p) {
    p.items.forEach(function (it) { var q = aItem(p, it, 'ECEP'); if (q) nuevos.push(q); });
  });
  (window.Propias ? Propias.pruebas() : []).forEach(function (p) {
    p.items.forEach(function (it) { var q = aItem(p, it, 'propia'); if (q) nuevos.push(q); });
  });
  window.ECEP_BANCO = (window.ECEP_BANCO || []).concat(nuevos);

  // Botones «Abrir cuadernillo» de pruebas propias (archivo guardado en el dispositivo)
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-archivo]');
    if (!b || !window.Archivos) return;
    Archivos.abrirURL(b.dataset.archivo).then(function (u) { if (u) window.open(u, '_blank'); else if (window.U) U.toast('No se encontró el archivo en este dispositivo'); });
  });

  window.BancoOficial = { subeje: subeje };
})();
