/*
 * Convierte las preguntas de pruebas reales en ítems del banco del entrenador:
 *  - Pruebas oficiales PAES M1/M2 del DEMRE (js/data/demre-oficiales.js).
 *  - Pruebas ECEP anteriores de Matemática Media 2017–2024 (js/data/ecep-anteriores.js), instrumentos del CPEIP.
 *  - Pruebas ECEP anteriores de Educación Parvularia 2017–2024 (js/data/ecep-parvularia.js), instrumentos del CPEIP.
 *  - Pruebas propias con clave (p. ej. ECEP de años anteriores) creadas en «Mis pruebas».
 * Así se usan en la práctica (guiada, intercalada, repaso espaciado), la simulación y el progreso por subeje,
 * sin una sección aparte. El enunciado no se copia: el ítem remite al cuadernillo oficial (PDF) y
 * la corrección usa la clave publicada. Las alternativas conservan el orden del cuadernillo (fijo: true).
 * Se carga después de propias.js y antes de app.js.
 */
(function () {
  var LETRAS = 'ABCDE';
  var PUBLICO = /\.github\.io$/.test(location.hostname);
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

  function aItem(p, it, origen) {
    var sub = it.s || subeje(it.e, it.t);
    var ecep = origen === 'ECEP';
    var par = p.asig === 'par';
    var subInfo = (window.ECEP_SUBEJES || {})[sub];
    if (!sub || !it.k) return null; // sin eje del temario o pregunta eliminada
    var n = it.o || 4;
    var nombre = origen === 'DEMRE' ? 'PAES ' + p.prueba + ' · ' + p.nombre + ' · forma ' + p.forma : p.nombre;
    var fuente = origen === 'DEMRE' ? 'DEMRE ' + p.prueba + ' ' + p.nombre.replace(/ \(.*\)$/, '').replace('PAES ', '') + ', p. ' + it.n
      : (ecep ? p.nombre.replace(/ \(.*\)$/, '') + ' (CPEIP), p. ' + it.n : p.nombre + ', p. ' + it.n);
    // En la versión pública (GitHub Pages) los cuadernillos ECEP no se redistribuyen: se abre la página donde están publicados.
    var pdf = p.web && PUBLICO ? p.web : p.pdf;
    var enlace = pdf
      ? '<a class="btn small" href="' + esc(pdf) + '" target="_blank" rel="noopener">📄 ' + (pdf === p.web ? 'Ver cuadernillo (sitio externo)' : 'Abrir cuadernillo') + '</a>'
      : (p.archivo ? '<button class="btn small" data-archivo="' + esc(p.archivo) + '">📄 Abrir cuadernillo</button>' : '');
    return {
      id: 'OF:' + p.id + ':' + it.n,
      sub: sub, dif: 2, asig: par ? 'par' : 'mat', paes: origen === 'DEMRE' ? p.prueba : null,
      oficial: origen === 'DEMRE', ecep: ecep, propia: origen === 'propia', fijo: true, fuente: fuente,
      enun: '<div class="of-ref"><div><span class="of-n">' + it.n + '</span></div><div><b>Responde la pregunta ' + it.n + ' del cuadernillo</b><br>' +
        '<span class="muted">' + esc(nombre) + '</span><br><span class="muted">Tema: ' + esc(it.t) + (it.f ? ' · 📊 incluye figura, tabla o gráfico' : '') + '</span>' +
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
      pista: par
        ? 'En el cuadernillo, identifica el nivel (Sala Cuna, Medio o Transición), el núcleo y el objetivo de aprendizaje o concepto que se pregunta. Descarta las alternativas que no corresponden a ese nivel o que no se relacionan directamente con el objetivo.'
        : 'En el cuadernillo, subraya qué te piden y anota los datos antes de mirar las alternativas. Luego descarta las que no cumplan alguna condición.',
      ped: par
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
  (window.ECEP_ANTERIORES || []).concat(window.ECEP_PARVULARIA || []).forEach(function (p) {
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
