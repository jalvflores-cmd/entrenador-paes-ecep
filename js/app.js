/*
 * Entrenador Notalia (PAES y SIMCE para estudiantes, ECEP para profesores) — aplicación principal (SPA sin dependencias).
 * Asignaturas: Matemática (PAES M1/M2 y ECEP Media), ECEP Educación Parvularia, otras ECEP (Básica y Media) y las PAES de Competencia Lectora, Historia y Ciencias (js/data/pruebas.js).
 * Rutas: #/inicio · #/practica · #/sesion · #/simulacion · #/juegos · #/errores · #/progreso · #/curriculo
 */
(function () {
  'use strict';

  /*
   * Modo según el perfil activo: 'paes' (estudiante de media) usa solo contenidos PAES M1/M2;
   * 'ecep' (profesor/a) usa todo el temario ECEP, incluido el dominio pedagógico.
   */
  var MODO = window.Perfiles ? Perfiles.modo : 'ecep';
  var ES_PAES = MODO === 'paes';
  var NOMBRE_APP = window.ENTRENADORES[MODO].nombre;
  /*
   * Asignatura del perfil (Perfiles.asig, catálogo en js/data/pruebas.js): 'mat' (Matemática, por defecto),
   * 'par' (ECEP Educación Parvularia), otras ECEP ('ebg', 'eml', 'eed'… declaradas en js/data/ecep-*.js) o, en la PAES, 'cl', 'his', 'bio', 'fis', 'qui', 'tp'.
   * Cada asignatura tiene su temario, su banco y su avance: los subejes de las otras asignaturas llevan
   * `asig: 'par'` o `asigs: [...]` y las preguntas su `asig`.
   */
  var ASIGNATURAS = window.ENTRENADOR_ASIGNATURAS || {};
  var ASIG = window.Perfiles ? Perfiles.asig : 'mat';
  if (ASIG !== 'mat' && (!ASIGNATURAS[ASIG] || ASIGNATURAS[ASIG].modo !== MODO)) ASIG = 'mat';
  var INFO_ASIG = ASIGNATURAS[ASIG] || null;
  var ES_MAT = ASIG === 'mat';
  var ES_PAR = ASIG === 'par';
  /* ECEP de otras disciplinas (js/data/ecep-disciplinas.js): Básica Generalista, Lenguaje, Matemática; Media Lengua, Historia, Inglés. */
  var ES_OTRA = !ES_MAT && !ES_PAES && !ES_PAR;
  var ES_CIE = !!(INFO_ASIG && INFO_ASIG.ciencias);
  var NOMBRE_ASIG = INFO_ASIG ? INFO_ASIG.nombre : ES_PAES ? 'PAES Matemática M1 y M2' : 'ECEP Matemática Media';
  /* Prueba de la asignatura para ensayos y gráficos: 'ECEP', 'M1'/'M2' (Matemática) o el código PAES ('CL', 'HCS', 'BIO'…). */
  var PRUEBA_ASIG = INFO_ASIG ? INFO_ASIG.prueba : null;
  function asigsSub(k) { var s = window.ECEP_SUBEJES[k]; return s.asigs || (s.asig ? [s.asig] : ['mat']); }
  function esPar(sub) { return String(sub).indexOf('EP-') === 0; }
  var BANCO = window.ECEP_BANCO.filter(function (q) {
    if (!ES_MAT) return q.asig === ASIG;
    if (q.asig && q.asig !== 'mat') return false;
    if (esPar(q.sub)) return false;
    // Cada público con lo suyo: la ECEP no usa las preguntas PAES del DEMRE ni la PAES el dominio pedagógico.
    return ES_PAES ? q.sub.charAt(0) !== 'P' && (q.paes || q.propia) : !q.oficial;
  });
  var TEMARIO = INFO_ASIG ? window[INFO_ASIG.temario]
    : window.ECEP_TEMARIO.filter(function (d) { return !ES_PAES || d.id !== 'P'; });
  var SUBEJES = {};
  Object.keys(window.ECEP_SUBEJES).forEach(function (k) {
    if (ES_MAT ? asigsSub(k).indexOf('mat') >= 0 && (!ES_PAES || k.charAt(0) !== 'P') : asigsSub(k).indexOf(ASIG) >= 0) SUBEJES[k] = window.ECEP_SUBEJES[k];
  });
  var LETRAS = 'ABCDE';
  var META_SEG = 150; // tiempo de referencia por pregunta (2,5 min)
  var CONF = { seguro: 'Seguro', duda: 'Dudo', azar: 'Adiviné' };
  var TIPOS_ERROR = {
    concepto: 'Conceptual (no entendía la idea)',
    procedimiento: 'Procedimiento o cálculo',
    lectura: 'Lectura del enunciado',
    tiempo: 'Apuro o distracción'
  };

  Store.cargar();

  /* ───────────── Utilidades ───────────── */
  var U = {
    $: function (s, r) { return (r || document).querySelector(s); },
    $$: function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); },
    esc: function (s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    },
    barajar: function (a) {
      a = a.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    },
    tiempo: function (seg) {
      seg = Math.max(0, Math.round(seg));
      var m = Math.floor(seg / 60), s = seg % 60;
      return m + ':' + String(s).padStart(2, '0');
    },
    pct: function (x) { return x == null ? '—' : Math.round(x * 100) + '%'; },
    toast: function (msg) {
      var t = document.createElement('div');
      t.className = 'toast'; t.textContent = msg; t.setAttribute('role', 'status');
      document.body.appendChild(t);
      setTimeout(function () { t.remove(); }, 2200);
    },
    textoPlano: function (html) {
      var d = document.createElement('div'); d.innerHTML = html; return d.textContent;
    }
  };
  window.U = U;

  var main = U.$('#app');
  var intervalos = [];
  function cadaSegundo(fn) { var id = setInterval(fn, 1000); intervalos.push(id); return id; }
  function limpiar() { intervalos.forEach(clearInterval); intervalos = []; main.onclick = null; }
  function render(html) { main.innerHTML = html; window.scrollTo(0, 0); }

  function badgeSub(sub) {
    var s = SUBEJES[sub];
    return '<span class="badge dom" style="background:' + s.color + '">' + s.icono + ' ' + U.esc(s.dominioNombre) + '</span>' +
      '<span class="badge">' + U.esc(s.nombre) + '</span>';
  }
  function badgesItem(q) {
    var dif = ['', 'Básico', 'Intermedio', 'Avanzado'][q.dif];
    return badgeSub(q.sub) + '<span class="badge">' + dif + '</span>' +
      (q.paes && ES_PAES ? '<span class="badge">PAES ' + q.paes + '</span>' : '') +
      (q.sub.charAt(0) === 'P' ? '<span class="badge">Situación pedagógica</span>' : '') +
      (q.fuente ? '<span class="badge">📎 ' + U.esc(q.fuente) + '</span>' : '');
  }

  /* ───────────── Selección de ítems (intercalado + repaso espaciado) ───────────── */
  function filtrar(opts) {
    return BANCO.filter(function (q) {
      if (opts.subs && opts.subs.length && opts.subs.indexOf(q.sub) < 0) return false;
      if (opts.paes === 'M1' && q.paes !== 'M1') return false;
      if (opts.paes === 'M2' && q.paes !== 'M2') return false;
      if (opts.modulo === 'MC' && q.modulo !== 'MC') return false;
      if (opts.modulo === 'esp' && (!q.modulo || q.modulo === 'MC')) return false;
      if (opts.origen === 'entrenador' && (q.oficial || q.ecep || q.propia)) return false;
      if (opts.origen === 'ecep' && !q.ecep) return false;
      if (opts.origen === 'oficial' && !q.oficial) return false;
      if (opts.origen === 'propia' && !q.propia) return false;
      return true;
    });
  }

  /* Reordena para que dos ítems consecutivos no sean del mismo subeje (intercalado). */
  function intercalar(lista) {
    var resto = lista.slice(), out = [];
    while (resto.length) {
      var ult = out.length ? out[out.length - 1].sub : null;
      var idx = resto.findIndex(function (q) { return q.sub !== ult; });
      if (idx < 0) idx = 0;
      out.push(resto.splice(idx, 1)[0]);
    }
    return out;
  }

  function seleccionar(opts) {
    var pool = filtrar(opts);
    var hoy = Store.hoy();
    var dominios = {};
    pool.forEach(function (q) {
      if (!(q.sub in dominios)) dominios[q.sub] = Store.dominioSubeje(q.sub, BANCO);
    });
    var puntuados = pool.map(function (q) {
      var it = Store.estado.items[q.id];
      var p;
      if (it && it.vence && it.vence <= hoy) p = 0;          // vencido: repaso espaciado
      else if (!it) p = 1;                                   // nuevo
      else p = 2 + (dominios[q.sub] == null ? 0.5 : dominios[q.sub]); // más débil primero
      return { q: q, p: p + Math.random() * 0.6 };
    });
    puntuados.sort(function (a, b) { return a.p - b.p; });
    var elegidos = puntuados.slice(0, opts.n).map(function (x) { return x.q; });
    return intercalar(U.barajar(elegidos));
  }

  /* ───────────── Navegación ───────────── */
  var rutas = {};
  function ir(hash) { if (location.hash === hash) enrutar(); else location.hash = hash; }
  function enrutar() {
    limpiar();
    var h = location.hash.replace(/^#\/?/, '') || 'inicio';
    var partes = h.split('?');
    var ruta = partes[0];
    var params = new URLSearchParams(partes[1] || '');
    var base = ruta.split('/')[0];
    if (window.Perfiles && !Perfiles.listo() && ['perfiles', 'cuenta', 'estudiantes', 'profesores'].indexOf(base) < 0) { ruta = base = 'perfiles'; }
    U.$$('.nav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-r') === base); });
    (rutas[ruta] || rutas[base] || rutas.inicio)(params, ruta);
  }
  window.addEventListener('hashchange', enrutar);

  /* ───────────── Inicio ───────────── */
  rutas.inicio = function () {
    var e = Store.estado;
    var hoyN = e.dias[Store.hoy()] || 0;
    var meta = e.ajustes.metaDiaria;
    var venc = Store.vencidos(BANCO).length;
    var vistos = BANCO.filter(function (q) { return e.items[q.id]; }).length;
    var debiles = Object.keys(SUBEJES).map(function (s) {
      return { s: s, d: Store.dominioSubeje(s, BANCO) };
    }).sort(function (a, b) { return (a.d == null ? -1 : a.d) - (b.d == null ? -1 : b.d); }).slice(0, 3);

    render(
      '<div class="stack">' +
      '<div class="hero"><div><h1>' + NOMBRE_APP + ' <small class="muted">· ' + U.esc(NOMBRE_ASIG) + '</small>' + '</h1>' +
      '<p class="muted">' + (INFO_ASIG && INFO_ASIG.desc ? INFO_ASIG.desc + ' Con repaso espaciado, práctica intercalada y ensayos cronometrados.'
        : ES_PAES
        ? 'Prepara la PAES de Competencia Matemática (M1 y M2) con preguntas reales del DEMRE, práctica paso a paso, repaso espaciado y ensayos cronometrados.'
        : ES_PAR ? 'Prepara la Evaluación de Conocimientos Específicos y Pedagógicos de Educación Parvularia con las pruebas 2017–2024 del CPEIP, repaso espaciado y simulaciones por dominio del temario 2026.'
        : 'Prepara la Evaluación de Conocimientos Específicos y Pedagógicos con práctica paso a paso, repaso espaciado y simulaciones.') + '</p></div></div>' +

      '<div class="grid grid-4">' +
      kpi('🔥 ' + Store.racha(), 'días seguidos practicando') +
      kpi(hoyN + ' / ' + meta, 'respuestas hoy (meta diaria)') +
      kpi(venc, 'ítems para repasar hoy') +
      kpi(vistos + ' / ' + BANCO.length, 'ítems del banco trabajados') +
      '</div>' +

      '<div class="card"><h2>Tu plan de hoy</h2>' +
      '<div class="progress" aria-label="Meta diaria"><div style="width:' + Math.min(100, hoyN / meta * 100) + '%"></div></div>' +
      '<ol class="steps" style="margin-top:1rem">' +
      '<li><span class="p">Recuperación activa de lo que vence hoy.</span> ' +
      (venc ? venc + ' ítem(s) programados por el repaso espaciado. <button class="btn small primary" data-act="repaso">Repasar ahora</button>'
        : 'No tienes repasos pendientes. ¡Bien! ') + '</li>' +
      '<li><span class="p">Práctica intercalada en tus temas más débiles:</span> ' +
      debiles.map(function (x) { return U.esc(SUBEJES[x.s].nombre) + ' (' + (x.d == null ? 'sin datos' : U.pct(x.d)) + ')'; }).join(', ') +
      '. <button class="btn small" data-act="debiles">Practicar 10 preguntas</button></li>' +
      (!ES_MAT ? '<li><span class="p">' + (ES_PAES ? 'Ensayo' : 'Simulación') + ':</span> una prueba con tiempo, para medir tu avance por ' + (ES_PAES ? 'eje' : 'dominio') + '. <a class="btn small" href="#/simulacion">' + (ES_PAES ? 'Hacer un ensayo' : 'Simular') + '</a></li>'
        : '<li><span class="p">Agilidad:</span> 60 segundos de cálculo relámpago. <a class="btn small" href="#/juegos/agilidad">Jugar</a></li>') +
      '</ol></div>' +

      '<div class="grid grid-3">' +
      (!ES_MAT ? '' : modo('#/practica?modo=guiada', '🪜', 'Práctica guiada paso a paso', 'Resuelve problemas complejos respondiendo cada paso antes de ver la resolución.')) +
      modo('#/practica?modo=intercalada', '🔀', 'Práctica intercalada', ES_PAR ? 'Preguntas reales de las ECEP 2017–2024 mezcladas por núcleo, corregidas con su clave.' : ES_OTRA ? 'Preguntas reales de las ECEP 2017–2024 mezcladas por sección del temario, corregidas con su clave.' : !ES_MAT ? 'Preguntas reales de las PAES del DEMRE mezcladas por tema, corregidas con la clave oficial.' : 'Mezcla temas y dominios, con retroalimentación por alternativa.') +
      (ES_PAES ? modo('#/simulacion', '⏱️', ES_MAT ? 'Ensayo PAES M1 / M2' : 'Ensayo ' + NOMBRE_ASIG, 'Prueba cronometrada con navegación, marcas, resultados por eje y puntos a reforzar.')
        : modo('#/simulacion', '⏱️', 'Simulación ECEP', 'Prueba cronometrada con navegación, marcas, resultados por dominio y puntos a reforzar.')) +
      modo('#/progreso', '📊', 'Mi avance', 'Gráficos de tus resultados en el tiempo y los temas más débiles para reforzar.') +
      modo('#/archivos', '📂', 'Mis pruebas y archivos', 'Sube ' + (ES_PAES ? 'ensayos o facsímiles' : 'pruebas ECEP de años anteriores') + ', crea su hoja de respuestas o agrega preguntas al banco.') +
      (!ES_MAT ? '' : modo('#/juegos', '🎮', 'Juegos', 'Cálculo relámpago contra el reloj y memoria de fórmulas.')) +
      modo('#/errores', '📓', 'Cuaderno de errores', 'Revisa, clasifica y reintenta lo que fallaste.') +
      modo('#/curriculo', '🗺️', 'Temario y currículum', !ES_MAT && ES_PAES ? 'Los ejes y temas del temario DEMRE de ' + INFO_ASIG.corto + ', con las preguntas de cada uno.' : ES_PAES ? 'Los ejes de la PAES M1 y M2 vinculados a las Bases Curriculares.' : ES_PAR ? 'Los 5 dominios del temario ECEP 2026 de Educación Parvularia, por núcleo.' : ES_OTRA ? 'Los ' + TEMARIO.length + ' dominios del temario ECEP 2026 de ' + INFO_ASIG.corto + ', con las preguntas de cada sección.' : 'Los 5 dominios de la ECEP vinculados a las Bases Curriculares.') +
      '</div>' +

      catalogo(ES_PAES ? 'paes' : 'ecep') + (ES_PAES ? tarjetaSimce() : '') +

      '<details class="block"><summary>¿Cómo está diseñado este entrenador?</summary>' +
      '<ul class="principles">' +
      '<li><b>Razonamiento paso a paso:</b> cada ítem trae una resolución en pasos; en modo guiado debes responder cada paso antes de verlo.</li>' +
      '<li><b>Retroalimentación detallada:</b> se explica por qué cada alternativa es correcta o incorrecta y qué error suele haber detrás.</li>' +
      '<li><b>Recuperación activa:</b> respondes antes de ver la solución; la pista es opcional.</li>' +
      '<li><b>Práctica espaciada:</b> cada ítem vuelve en 1, 3, 7, 14, 30 o 60 días según tus aciertos (sistema Leitner).</li>' +
      '<li><b>Intercalado:</b> las sesiones evitan dos preguntas seguidas del mismo tema.</li>' +
      '<li><b>Metacognición:</b> antes de confirmar indicas tu seguridad; la app mide tu calibración (¿aciertas cuando dices estar seguro?).</li>' +
      '<li><b>Aprendizaje basado en errores:</b> los errores van a tu cuaderno, los clasificas y escribes qué harás distinto.</li>' +
      '<li><b>Gestión del tiempo:</b> cronómetro por pregunta (referencia 2:30) y simulaciones con indicador de ritmo.</li>' +
      (ES_PAES || !ES_MAT ? '' : '<li><b>Conocimiento pedagógico del contenido:</b> cada ítem disciplinar incluye una nota didáctica, y el dominio 5 trabaja situaciones de aula.</li>') +
      '</ul></details>' +
      '</div>'
    );
    main.onclick = function (ev) {
      var a = ev.target.closest('[data-asig]');
      if (a && Perfiles.activo) { Perfiles.editar(Perfiles.activo.id, { asig: a.dataset.asig }); location.hash = '#/inicio'; location.reload(); return; }
      var b = ev.target.closest('[data-act]');
      if (!b) return;
      if (b.dataset.act === 'repaso') iniciarSesion(Store.vencidos(BANCO), 'repaso');
      if (b.dataset.act === 'debiles') iniciarSesion(seleccionar({ n: 10, subs: debiles.map(function (x) { return x.s; }) }), 'intercalada');
    };
  };
  /* Práctica SIMCE/DIA: vive en Notalia (app de familias); aquí se presenta y se enlaza. */
  function tarjetaSimce() {
    var s = window.ENTRENADOR_SIMCE;
    return '<div class="card"><h2>' + U.esc(s.nombre) + '</h2><p class="muted">' + U.esc(s.para) + '. ' + U.esc(s.desc) + '</p>' +
      '<a class="btn" href="' + s.url + '" target="_blank" rel="noopener">Conocer la práctica SIMCE</a></div>';
  }
  /* Pruebas de cada entrenador (js/data/pruebas.js): disponibles y en preparación. */
  function catalogo(tipo) {
    var c = window.ENTRENADOR_PRUEBAS && window.ENTRENADOR_PRUEBAS[tipo];
    if (!c) return '';
    return '<div class="card"><h2>Pruebas ' + c.nombre + ' del entrenador</h2>' +
      '<p class="muted">' + U.esc(c.para) + '. ' + (tipo === 'ecep' ? 'Hoy están disponibles todas las disciplinas de Educación Parvularia, Básica, Media, Especial y Lenguas indígenas con temario 2026 y pruebas anteriores; faltan las especialidades EMTP y la EPJA.' : 'Hoy están disponibles todas las pruebas PAES, con las pruebas oficiales liberadas por el DEMRE.') +
      (Perfiles.listo() && (tipo === 'paes') === ES_PAES ? ' Toca una asignatura disponible para entrenar con ella: cada una tiene su propio temario, banco y avance.' : '') + '</p>' +
      c.grupos.map(function (g) {
        return '<p style="margin:.8rem 0 .3rem"><b>' + U.esc(g.nombre) + '</b></p><div class="chips">' + g.pruebas.map(function (p) {
          var ok = p.estado === 'disponible';
          var elegible = ok && p.asig && (tipo === 'paes') === ES_PAES && Perfiles.listo();
          var actual = elegible && p.asig === ASIG;
          var estilo = ok ? ' style="background:var(--primary);color:var(--primary-ink)' + (elegible && !actual ? ';opacity:.75' : '') + '"' : '';
          var txt = (actual ? '● ' : ok ? '✔ ' : '') + U.esc(p.nombre) + (ok ? '' : ' · pronto') + (actual ? ' · en uso' : '');
          return elegible && !actual
            ? '<button type="button" class="badge" data-asig="' + p.asig + '"' + estilo + ' title="Entrenar con ' + U.esc(p.nombre) + '">' + txt + '</button>'
            : '<span class="badge"' + estilo + '>' + txt + '</span>';
        }).join('') + '</div>';
      }).join('') +
      '<p class="muted" style="margin-top:.8rem">Fuente de las pruebas: ' + U.esc(c.fuente) + '. Herramienta de estudio no oficial.</p></div>';
  }
  function kpi(v, l) { return '<div class="card tight kpi"><div class="v">' + v + '</div><div class="l">' + l + '</div></div>'; }
  function modo(href, emoji, t, d) {
    return '<a class="card link" href="' + href + '"><div class="emoji">' + emoji + '</div><h3>' + t + '</h3><p class="muted">' + d + '</p></a>';
  }

  /* ───────────── Configuración de práctica ───────────── */
  rutas.practica = function (params) {
    var cfg = {
      modo: !ES_MAT ? 'intercalada' : params.get('modo') || 'intercalada',
      subs: params.get('sub') ? [params.get('sub')] : [],
      paes: 'todo',
      modulo: 'todo',
      origen: 'todo',
      n: 10
    };
    function dibujar() {
      var disponibles = filtrar({ subs: cfg.subs, paes: cfg.paes, modulo: cfg.modulo, origen: cfg.origen }).length;
      render(
        '<div class="stack"><h1>Práctica</h1>' +
        '<div class="card">' +
        '<label class="field"><span>Modo</span><div class="chips">' +
        chip('modo', 'intercalada', '🔀 Intercalada', cfg.modo === 'intercalada') +
        (!ES_MAT ? '' : chip('modo', 'guiada', '🪜 Guiada paso a paso', cfg.modo === 'guiada')) +
        '</div></label>' +
        '<p class="muted">' + (cfg.modo === 'guiada'
          ? 'Antes de elegir la alternativa, responderás cada paso del razonamiento y lo compararás con la resolución modelo.'
          : 'Preguntas de distintos temas mezcladas. Primero las que vencen hoy, luego las nuevas y las de tus temas más débiles.') + '</p>' +
        '<label class="field"><span>Temas (sin selección = todo el temario)</span><div class="chips">' +
        Object.keys(SUBEJES).map(function (s) {
          return chip('sub', s, SUBEJES[s].icono + ' ' + SUBEJES[s].nombre, cfg.subs.indexOf(s) >= 0);
        }).join('') + '</div></label>' +
        (ES_CIE ? moduloSelect(cfg.modulo) : '') +
        (!ES_MAT || !ES_PAES ? '' : '<label class="field"><span>Enfoque</span><select id="paes">' +
        opt('todo', 'Todo (M1 y M2)', cfg.paes) +
        opt('M1', 'Contenidos estilo PAES M1 (7° básico a 2° medio)', cfg.paes) +
        opt('M2', 'Contenidos estilo PAES M2 (3° y 4° medio)', cfg.paes) +
        '</select></label>') +
        origenSelect(cfg.origen) +
        '<label class="field"><span>Cantidad de preguntas</span><select id="n">' +
        [5, 10, 15, 20].map(function (n) { return opt(n, n + ' preguntas', cfg.n); }).join('') +
        '</select></label>' +
        '<div class="row"><button class="btn primary" id="go"' + (disponibles ? '' : ' disabled') + '>Comenzar</button>' +
        '<span class="muted">' + disponibles + ' ítems disponibles con estos filtros</span></div>' +
        '</div>' +
        '</div>'
      );
      U.$$('[data-chip]').forEach(function (b) {
        b.onclick = function () {
          var k = b.dataset.chip, v = b.dataset.v;
          if (k === 'modo') cfg.modo = v;
          else { var i = cfg.subs.indexOf(v); if (i >= 0) cfg.subs.splice(i, 1); else cfg.subs.push(v); }
          dibujar();
        };
      });
      if (U.$('#paes')) U.$('#paes').onchange = function (e) { cfg.paes = e.target.value; dibujar(); };
      if (U.$('#modulo')) U.$('#modulo').onchange = function (e) { cfg.modulo = e.target.value; dibujar(); };
      U.$('#origen').onchange = function (e) { cfg.origen = e.target.value; dibujar(); };
      U.$('#n').onchange = function (e) { cfg.n = Number(e.target.value); };
      U.$('#go').onclick = function () {
        iniciarSesion(seleccionar({ n: cfg.n, subs: cfg.subs, paes: cfg.paes, modulo: cfg.modulo, origen: cfg.origen }), cfg.modo);
      };
    }
    dibujar();
  };
  /* Ciencias: módulo común (las tres disciplinas) o módulo electivo / técnico profesional de la prueba. */
  function moduloSelect(cur) {
    var esp = ASIG === 'tp' ? 'módulo técnico profesional' : 'módulo electivo de ' + ({ bio: 'Biología', fis: 'Física', qui: 'Química' })[ASIG];
    var n = function (m) { return BANCO.filter(function (q) { return m === 'MC' ? q.modulo === 'MC' : q.modulo && q.modulo !== 'MC'; }).length; };
    return '<label class="field"><span>Módulo</span><select id="modulo">' +
      opt('todo', 'Prueba completa (módulo común y ' + (ASIG === 'tp' ? 'técnico profesional' : 'electivo') + ')', cur) +
      opt('MC', 'Solo módulo común: Biología, Física y Química (' + n('MC') + ')', cur) +
      opt('esp', 'Solo ' + esp + ' (' + n('esp') + ')', cur) + '</select></label>';
  }
  /* Origen de las preguntas: banco del entrenador, preguntas reales PAES (DEMRE) o las pruebas propias del usuario. */
  function origenSelect(cur) {
    var nOf = BANCO.filter(function (q) { return q.oficial; }).length;
    var nPr = BANCO.filter(function (q) { return q.propia; }).length;
    var nEc = BANCO.filter(function (q) { return q.ecep; }).length;
    var nEn = BANCO.filter(function (q) { return !q.oficial && !q.ecep && !q.propia; }).length;
    return '<label class="field"><span>Preguntas</span><select id="origen">' +
      opt('todo', 'Todas', cur) +
      (nEn ? opt('entrenador', 'Solo del entrenador (con resolución paso a paso)', cur) : '') +
      (nEc ? opt('ecep', 'Solo preguntas de ECEP anteriores 2017–2024 (' + nEc + ')', cur) : '') +
      (nOf ? opt('oficial', 'Solo preguntas reales PAES del DEMRE (' + nOf + ')', cur) : '') +
      (nPr ? opt('propia', 'Solo mis preguntas y pruebas (' + nPr + ')', cur) : '') +
      '</select></label>';
  }
  function chip(k, v, t, on) {
    return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-chip="' + k + '" data-v="' + v + '" aria-pressed="' + !!on + '">' + U.esc(t) + '</button>';
  }
  function opt(v, t, cur) { return '<option value="' + v + '"' + (String(v) === String(cur) ? ' selected' : '') + '>' + U.esc(t) + '</option>'; }

  /* Las preguntas de pruebas reales mantienen el orden del cuadernillo; las demás se barajan. */
  function ordenAlts(q) {
    var idx = q.alts.map(function (_, k) { return k; });
    return q.fijo ? idx : U.barajar(idx);
  }

  /* ───────────── Sesión de práctica ───────────── */
  var sesion = null;
  function iniciarSesion(items, modoSesion) {
    if (!items.length) { U.toast('No hay ítems para esta selección.'); return; }
    sesion = { items: items, i: 0, modo: modoSesion, res: [], inicio: Date.now() };
    nuevoItem();
    ir('#/sesion');
  }
  function nuevoItem() {
    var q = sesion.items[sesion.i];
    sesion.cur = {
      q: q,
      orden: ordenAlts(q),
      elegida: null, conf: null,
      fase: sesion.modo === 'guiada' && q.pasos.length ? 'pasos' : 'responder',
      paso: 0, revelado: false, autoeval: [],
      t0: Date.now(), seg: 0, pista: false, errorIdx: null
    };
  }

  rutas.sesion = function () {
    if (!sesion) { ir('#/practica'); return; }
    if (sesion.i >= sesion.items.length) { resumenSesion(); return; }
    dibujarItem();
    cadaSegundo(function () {
      var c = sesion && sesion.cur;
      if (!c || c.fase === 'feedback') return;
      var t = U.$('#timer'); if (!t) return;
      var s = (Date.now() - c.t0) / 1000;
      t.textContent = '⏱ ' + U.tiempo(s);
      t.className = 'timer' + (s > META_SEG * 1.5 ? ' bad' : s > META_SEG ? ' warn' : '');
    });
  };

  function dibujarItem() {
    var c = sesion.cur, q = c.q;
    var n = sesion.items.length;
    var nombreModo = { guiada: 'Guiada paso a paso', intercalada: 'Intercalada', repaso: 'Repaso espaciado', errores: 'Reintento de errores' }[sesion.modo];
    var html =
      '<div class="stack">' +
      '<div class="row"><b>' + nombreModo + '</b><span class="muted">Pregunta ' + (sesion.i + 1) + ' de ' + n + '</span>' +
      '<span class="spacer"></span><span id="timer" class="timer">⏱ ' + U.tiempo((Date.now() - c.t0) / 1000) + '</span>' +
      '<span class="muted" title="Tiempo de referencia por pregunta">meta ' + U.tiempo(META_SEG) + '</span>' +
      '<button class="btn small ghost" id="salir">Terminar</button></div>' +
      '<div class="progress"><div style="width:' + (sesion.i / n * 100) + '%"></div></div>' +
      '<div class="card"><div class="q-head">' + badgesItem(q) + '</div>' +
      '<div class="q-enun">' + q.enun + '</div>';

    if (c.fase === 'pasos') {
      html += '<div class="callout">🪜 Resuelve paso a paso. Escribe tu idea para cada paso <b>antes</b> de compararla con la resolución.</div>';
      for (var k = 0; k <= c.paso && k < q.pasos.length; k++) {
        var st = q.pasos[k];
        var hecho = k < c.paso;
        html += '<div class="guided-step' + (hecho ? ' done' : '') + '"><div><b>Paso ' + (k + 1) + ' de ' + q.pasos.length + ':</b> ' + st.p + '</div>';
        if (hecho) {
          html += '<div class="reveal">✔ ' + st.r + ' <small class="muted">(' + ({ si: 'lo tenía', parcial: 'parcialmente', no: 'no lo tenía' }[c.autoeval[k]]) + ')</small></div>';
        } else {
          html += '<textarea id="mi-paso" placeholder="Escribe aquí tu razonamiento…" aria-label="Tu respuesta al paso"></textarea>';
          if (!c.revelado) {
            html += '<div class="row" style="margin-top:.5rem"><button class="btn primary small" id="comparar">Comparar con la resolución</button>' +
              '<button class="btn small ghost" id="ver-pista">💡 Pista</button></div>';
          } else {
            html += '<div class="reveal">' + st.r + '</div><p style="margin-bottom:.3rem"><b>¿Tu razonamiento coincidía?</b></p><div class="chips">' +
              '<button class="chip" data-auto="si">Lo tenía</button><button class="chip" data-auto="parcial">Parcialmente</button><button class="chip" data-auto="no">No lo tenía</button></div>';
          }
        }
        html += '</div>';
      }
      if (c.pista) html += '<div class="feedback warn">💡 ' + q.pista + '</div>';
      html += '</div></div>';
      render(html);
      var ta = U.$('#mi-paso');
      if (ta && c.borrador) ta.value = c.borrador;
      if (ta) ta.oninput = function () { c.borrador = ta.value; };
      var bc = U.$('#comparar'); if (bc) bc.onclick = function () { c.revelado = true; dibujarItem(); };
      var bp = U.$('#ver-pista'); if (bp) bp.onclick = function () { c.pista = true; dibujarItem(); };
      U.$$('[data-auto]').forEach(function (b) {
        b.onclick = function () {
          c.autoeval[c.paso] = b.dataset.auto; c.paso++; c.revelado = false; c.borrador = '';
          if (c.paso >= q.pasos.length) c.fase = 'responder';
          dibujarItem();
        };
      });
      U.$('#salir').onclick = function () { sesion.items = sesion.items.slice(0, sesion.i); ir('#/sesion'); };
      return;
    }

    if (sesion.modo === 'guiada') {
      html += '<details class="block"><summary>Tus pasos (' + c.autoeval.filter(function (a) { return a === 'si'; }).length + ' de ' + q.pasos.length + ' logrados)</summary><ol class="steps">' +
        q.pasos.map(function (st) { return '<li><span class="p">' + st.p + '</span><br>' + st.r + '</li>'; }).join('') + '</ol></details>' +
        (c.fase === 'responder' ? '<p><b>Ahora elige la alternativa correcta.</b></p>' : '');
    }

    var fb = c.fase === 'feedback';
    html += '<div class="alts" role="group" aria-label="Alternativas">' + c.orden.map(function (k, pos) {
      var a = q.alts[k];
      var cls = 'alt';
      if (fb) { if (a.ok) cls += ' ok'; else if (k === c.elegida) cls += ' bad'; }
      else if (k === c.elegida) cls += ' sel';
      return '<button class="' + cls + '" data-alt="' + k + '"' + (fb ? ' disabled' : '') + '><span class="letter">' + LETRAS[pos] + '</span><span>' + a.t + '</span></button>';
    }).join('') + '</div>';

    if (!fb) {
      if (!c.pista && sesion.modo !== 'guiada') html += '<div class="row" style="margin-top:.8rem"><button class="btn small ghost" id="ver-pista">💡 Ver pista</button></div>';
      if (c.pista && sesion.modo !== 'guiada') html += '<div class="feedback warn">💡 ' + q.pista + '</div>';
      if (c.elegida != null) {
        html += '<div class="confidence"><b>Antes de confirmar: ¿qué tan seguro estás?</b>' +
          '<div class="chips"><button class="chip" data-conf="seguro">😎 Seguro</button><button class="chip" data-conf="duda">🤔 Dudo</button><button class="chip" data-conf="azar">🎲 Adiviné</button></div></div>';
      }
    } else {
      html += retroalimentacion(c);
    }
    html += '</div></div>';
    render(html);

    U.$('#salir').onclick = function () { sesion.items = sesion.items.slice(0, sesion.i + (fb ? 1 : 0)); if (fb) sesion.i++; ir('#/sesion'); };
    if (!fb) {
      U.$$('[data-alt]').forEach(function (b) { b.onclick = function () { c.elegida = Number(b.dataset.alt); dibujarItem(); }; });
      var p = U.$('#ver-pista'); if (p) p.onclick = function () { c.pista = true; dibujarItem(); };
      U.$$('[data-conf]').forEach(function (b) { b.onclick = function () { confirmar(b.dataset.conf); }; });
    } else {
      U.$('#sig').onclick = function () { sesion.i++; if (sesion.i < sesion.items.length) nuevoItem(); ir('#/sesion'); };
      U.$$('[data-tipo]').forEach(function (b) {
        b.onclick = function () {
          var e = Store.estado.errores[c.errorIdx]; e.tipo = b.dataset.tipo; Store.guardar();
          U.$$('[data-tipo]').forEach(function (x) { x.classList.toggle('on', x === b); });
        };
      });
      var r = U.$('#reflexion');
      if (r) r.onchange = function () { Store.estado.errores[c.errorIdx].reflexion = r.value; Store.guardar(); U.toast('Guardado en tu cuaderno de errores'); };
    }
  }

  function confirmar(conf) {
    var c = sesion.cur, q = c.q;
    c.conf = conf;
    c.seg = (Date.now() - c.t0) / 1000;
    var ok = !!q.alts[c.elegida].ok;
    Store.registrar(q.id, ok, conf, c.seg * 1000, sesion.modo);
    if (!ok) {
      Store.agregarError({ id: q.id, elegida: U.textoPlano(q.alts[c.elegida].t), tipo: null, reflexion: '' });
      c.errorIdx = Store.estado.errores.length - 1;
    } else if (conf !== 'azar') {
      Store.estado.errores.forEach(function (e) { if (e.id === q.id) e.superado = true; });
      Store.guardar();
    }
    sesion.res.push({ id: q.id, ok: ok, conf: conf, seg: c.seg, pista: c.pista });
    c.fase = 'feedback';
    dibujarItem();
  }

  function mensajeMeta(ok, conf) {
    if (ok && conf === 'seguro') return '';
    if (ok && conf === 'duda') return '<p>🤔 Acertaste con dudas. Volverá pronto para consolidarlo.</p>';
    if (ok && conf === 'azar') return '<p>🎲 Acertaste adivinando: no cuenta como dominado y volverá mañana.</p>';
    if (!ok && conf === 'seguro') return '<p>⚠️ <b>Error con alta seguridad.</b> Suele indicar una idea errónea, no un descuido. Lee con atención por qué tu alternativa es incorrecta.</p>';
    if (!ok && conf === 'duda') return '<p>🤔 Tu duda era fundada. Identifica qué paso te generó incertidumbre.</p>';
    return '<p>🎲 Reconociste que no sabías: buen diagnóstico. Revisa la resolución paso a paso.</p>';
  }

  function analisisAlternativas(q, orden, elegida) {
    return '<div class="analysis"><h3>Análisis de alternativas</h3>' + orden.map(function (k, pos) {
      var a = q.alts[k];
      return '<div class="analysis-item"><span class="mark ' + (a.ok ? 'ok' : 'bad') + '">' + (a.ok ? '✓' : '✗') + '</span><div><b>' + LETRAS[pos] + ')</b> ' + a.t +
        (k === elegida ? ' <span class="badge">tu respuesta</span>' : '') + '<br><span class="muted">' + a.fb + '</span></div></div>';
    }).join('') + '</div>';
  }
  function bloqueResolucion(q, abierto) {
    return (q.pasos.length ? '<details class="block"' + (abierto ? ' open' : '') + '><summary>🪜 Resolución paso a paso</summary><ol class="steps">' +
      q.pasos.map(function (st) { return '<li><span class="p">' + st.p + '</span><br>' + st.r + '</li>'; }).join('') + '</ol></details>' : '') +
      (ES_PAES && !(Perfiles.activo && Perfiles.activo.rol === 'profesor') ? '' : '<details class="block"><summary>🧑‍🏫 Conocimiento pedagógico del contenido</summary><p>' + q.ped + '</p></details>');
  }

  function retroalimentacion(c) {
    var q = c.q, a = q.alts[c.elegida], ok = !!a.ok;
    var h = '<div class="feedback ' + (ok ? 'ok' : 'bad') + '"><h3>' + (ok ? '✅ ¡Correcto!' : '❌ Incorrecto') + '</h3>' +
      '<p>' + a.fb + '</p>' + mensajeMeta(ok, c.conf) +
      '<small>Tiempo: ' + U.tiempo(c.seg) + (c.seg > META_SEG ? ' (sobre la meta de ' + U.tiempo(META_SEG) + ')' : '') + (c.pista ? ' · usaste pista' : '') + '</small></div>';
    if (!ok) {
      h += '<div class="card tight" style="margin-top:1rem;box-shadow:none"><b>📓 Aprende de este error</b><p class="muted">¿Qué tipo de error fue?</p><div class="chips">' +
        Object.keys(TIPOS_ERROR).map(function (t) { return '<button class="chip" data-tipo="' + t + '">' + TIPOS_ERROR[t] + '</button>'; }).join('') +
        '</div><label class="field" style="margin-top:.8rem"><span>¿Qué harás distinto la próxima vez?</span>' +
        '<textarea id="reflexion" placeholder="Ej.: verificar el dominio antes de dar la respuesta"></textarea></label></div>';
    }
    h += analisisAlternativas(q, c.orden, c.elegida) + bloqueResolucion(q, !ok && sesion.modo !== 'guiada');
    h += '<div class="row" style="margin-top:1rem"><span class="spacer"></span><button class="btn primary" id="sig">' +
      (sesion.i + 1 < sesion.items.length ? 'Siguiente →' : 'Ver resumen') + '</button></div>';
    return h;
  }

  function resumenSesion() {
    var r = sesion.res;
    if (!r.length) { sesion = null; ir('#/inicio'); return; }
    var ok = r.filter(function (x) { return x.ok; }).length;
    var seg = r.reduce(function (s, x) { return s + x.seg; }, 0);
    var cal = calibracion(r);
    render(
      '<div class="stack"><h1>Resumen de la sesión</h1>' +
      '<div class="grid grid-4">' + kpi(ok + ' / ' + r.length, 'respuestas correctas') + kpi(U.pct(ok / r.length), 'de logro') +
      kpi(U.tiempo(seg / r.length), 'promedio por pregunta') + kpi(U.tiempo(seg), 'tiempo total') + '</div>' +
      '<div class="card"><h2>Calibración (metacognición)</h2>' + tablaCalibracion(cal) + '</div>' +
      puntosReforzar(sesionPorSub(r)) +
      '<div class="card"><h2>Preguntas</h2><div class="table-wrap"><table class="simple"><tr><th></th><th>Tema</th><th>Seguridad</th><th>Tiempo</th></tr>' +
      r.map(function (x) {
        var q = BANCO.find(function (b) { return b.id === x.id; });
        if (!q) return '';
        return '<tr><td>' + (x.ok ? '✅' : '❌') + '</td><td>' + U.esc(SUBEJES[q.sub].nombre) + '</td><td>' + CONF[x.conf] + '</td><td>' + U.tiempo(x.seg) + '</td></tr>';
      }).join('') + '</table></div></div>' +
      '<div class="card"><h2>Reflexión final</h2><p class="muted">Escribir lo aprendido consolida la memoria y te ayuda a planificar.</p>' +
      '<label class="field"><span>¿Qué aprendí hoy y qué estrategia usaré la próxima vez?</span><textarea id="refl"></textarea></label>' +
      '<div class="row"><button class="btn" id="guardar-refl">Guardar reflexión</button><span class="spacer"></span>' +
      '<a class="btn" href="#/errores">Cuaderno de errores</a><a class="btn primary" href="#/practica">Nueva sesión</a></div></div></div>'
    );
    U.$('#guardar-refl').onclick = function () {
      var t = U.$('#refl').value.trim();
      if (!t) return;
      Store.estado.reflexiones.push({ ts: Date.now(), texto: t });
      Store.guardar();
      U.toast('Reflexión guardada');
    };
    activarReforzar();
  }
  function sesionPorSub(lista) {
    var o = {};
    lista.forEach(function (x) {
      var q = BANCO.find(function (b) { return b.id === x.id; });
      if (!q) return;
      o[q.sub] = o[q.sub] || [0, 0];
      o[q.sub][1]++; if (x.ok) o[q.sub][0]++;
    });
    return o;
  }

  function calibracion(respuestas) {
    var c = { seguro: [0, 0], duda: [0, 0], azar: [0, 0] };
    respuestas.forEach(function (r) { if (c[r.conf]) { c[r.conf][1]++; if (r.ok) c[r.conf][0]++; } });
    return c;
  }
  function tablaCalibracion(c) {
    var filas = Object.keys(CONF).map(function (k) {
      var n = c[k][1];
      return '<tr><td>' + CONF[k] + '</td><td>' + n + '</td><td>' + (n ? U.pct(c[k][0] / n) : '—') + '</td></tr>';
    }).join('');
    var s = c.seguro, consejo = '';
    if (s[1] >= 3 && s[0] / s[1] < 0.7) consejo = '⚠️ Cuando dices estar seguro aciertas menos del 70%: hay ideas que crees dominar y conviene revisar (sobreconfianza).';
    else if (c.duda[1] >= 3 && c.duda[0] / c.duda[1] > 0.85) consejo = '💪 Aciertas mucho incluso cuando dudas: sabes más de lo que crees (subconfianza).';
    else if (s[1] >= 3) consejo = '👍 Tu seguridad coincide con tus resultados: buena calibración.';
    else consejo = 'Responde más preguntas para estimar tu calibración.';
    return '<div class="table-wrap"><table class="simple"><tr><th>Dijiste</th><th>Respuestas</th><th>% de acierto</th></tr>' + filas + '</table></div><p>' + consejo + '</p>';
  }

  /* ───────────── Puntos a reforzar (después de cada evaluación) ───────────── */
  /*
   * porSub: { subeje: [correctas, total] } de una evaluación. prev: lo mismo de la evaluación anterior (opcional).
   * Ordena los temas del más débil al más fuerte y propone qué repasar, con el indicador del temario y
   * el tipo de error que más se repite en ese tema.
   */
  function nivelLogro(v) { return v < 0.6 ? 'bad' : v < 0.8 ? 'warn' : 'ok'; }
  function tipoErrorFrecuente(sub) {
    var c = {};
    Store.estado.errores.forEach(function (e) {
      var q = BANCO.find(function (b) { return b.id === e.id; });
      if (q && q.sub === sub && e.tipo) c[e.tipo] = (c[e.tipo] || 0) + 1;
    });
    var t = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; })[0];
    return t ? TIPOS_ERROR[t] : null;
  }
  /* opts.ajeno: datos de otra persona (panel docente): sin dominio acumulado propio ni botones de práctica. */
  function puntosReforzar(porSub, prev, opts) {
    opts = opts || {};
    var lista = Object.keys(porSub).filter(function (s) { return SUBEJES[s]; }).map(function (s) {
      return { s: s, c: porSub[s][0], n: porSub[s][1], v: porSub[s][0] / porSub[s][1] };
    }).sort(function (a, b) { return a.v - b.v || b.n - a.n; });
    if (!lista.length) return '';
    var debiles = lista.filter(function (x) { return x.v < 0.6; });
    var medios = lista.filter(function (x) { return x.v >= 0.6 && x.v < 0.8; });
    var fuertes = lista.filter(function (x) { return x.v >= 0.8; });
    function fila(x) {
      var sb = SUBEJES[x.s], tend = '';
      if (prev && prev[x.s] && prev[x.s][1]) {
        var dif = Math.round((x.v - prev[x.s][0] / prev[x.s][1]) * 100);
        tend = dif ? ' <span class="tendencia ' + (dif > 0 ? 'up' : 'down') + '">' + (dif > 0 ? '▲ +' : '▼ ') + dif + ' pts vs. la anterior</span>' : ' <span class="tendencia muted">= igual que la anterior</span>';
      }
      var hist = opts.ajeno ? null : Store.dominioSubeje(x.s, BANCO);
      var err = !opts.ajeno && x.v < 0.8 ? tipoErrorFrecuente(x.s) : null;
      return '<li><span class="n ' + nivelLogro(x.v) + '">' + Math.round(x.v * 100) + '</span><div class="txt"><b>' + sb.icono + ' ' + U.esc(sb.nombre) + '</b> · ' + x.c + ' de ' + x.n + ' correctas' + tend +
        (opts.ajeno ? '' : '<br><small class="muted">Tu dominio acumulado en este tema: ' + U.pct(hist) + (err ? ' · Error más frecuente: ' + U.esc(err) : '') + '</small>') +
        (x.v < 0.8 && sb.indicadores && sb.indicadores.length ? '<br><small><b>Qué repasar:</b> ' + U.esc(sb.indicadores[0]) + '</small>' : '') + '</div></li>';
    }
    var subsDebiles = debiles.concat(medios).slice(0, 4).map(function (x) { return x.s; });
    return '<div class="card"><h2>Puntos a reforzar</h2>' +
      '<p class="muted">Temas ordenados del más débil al más fuerte en esta evaluación (rojo: menos de 60 %, ámbar: 60 a 79 %, verde: 80 % o más). El número es el porcentaje de logro.</p>' +
      (debiles.length || medios.length ? '<ul class="refuerzo">' + debiles.concat(medios).map(fila).join('') + '</ul>' : '<p>🎉 Lograste 80 % o más en todos los temas evaluados.</p>') +
      (subsDebiles.length && !opts.ajeno ? '<div class="row" style="margin-top:.6rem">' + (!ES_MAT ? '' : '<button class="btn primary" data-reforzar="' + subsDebiles.join(',') + '" data-modo="guiada">🪜 Reforzar paso a paso (10 preguntas)</button>') +
        '<button class="btn" data-reforzar="' + subsDebiles.join(',') + '" data-modo="intercalada">🔀 Práctica intercalada en estos temas</button></div>' : '') +
      (fuertes.length ? '<details class="block"><summary>Fortalezas (' + fuertes.length + ')</summary><ul class="refuerzo">' + fuertes.map(fila).join('') + '</ul></details>' : '') +
      '</div>';
  }
  /* Activa los botones «Reforzar» de puntosReforzar dentro de la vista actual. */
  function activarReforzar() {
    U.$$('[data-reforzar]').forEach(function (b) {
      b.onclick = function () {
        var subs = b.dataset.reforzar.split(',');
        iniciarSesion(seleccionar({ n: 10, subs: subs }), b.dataset.modo || (!ES_MAT ? 'intercalada' : 'guiada'));
      };
    });
  }

  /* ───────────── Simulación ECEP / PAES ───────────── */
  var sim = null;
  rutas.simulacion = function () {
    if (sim && !sim.fin) { dibujarSim(); return; }
    if (sim && sim.fin) { resultadosSim(); return; }
    var OF = INFO_ASIG && INFO_ASIG.oficial;
    var cfg = {
      tipo: PRUEBA_ASIG || (ES_PAES ? 'M1' : 'ECEP'), n: OF ? OF.preguntas : 30, modulo: 'todo', origen: 'todo',
      min: OF ? Math.round(OF.minutos / OF.preguntas * 100) / 100 : ES_PAES ? 2 : 2.5
    };
    function dibujar() {
      var pool = filtrar({ paes: ES_MAT && cfg.tipo !== 'ECEP' ? cfg.tipo : 'todo', modulo: cfg.modulo, origen: cfg.origen });
      var n = Math.min(cfg.n, pool.length);
      render(
        '<div class="stack"><h1>Simulación</h1>' +
        '<div class="card"><p>Responde como en la prueba real: sin retroalimentación hasta el final, con tiempo límite, navegación libre y marcas para revisar.</p>' +
        '<label class="field"><span>Tipo de simulación</span><select id="tipo">' +
        (ES_PAES || !ES_MAT ? '' : opt('ECEP', 'ECEP Media Matemática (5 dominios, incluye pedagogía)', cfg.tipo)) +
        (ES_PAR ? opt('ECEP', 'ECEP Educación Parvularia (5 dominios del temario 2026)', cfg.tipo) : '') +
        (ES_OTRA ? opt('ECEP', NOMBRE_ASIG + ' (' + TEMARIO.length + ' dominios del temario 2026)', cfg.tipo) : '') +
        (!ES_MAT && ES_PAES ? opt(PRUEBA_ASIG, NOMBRE_ASIG + ' (todos los ejes del temario)', cfg.tipo) : '') +
        (!ES_MAT || !ES_PAES ? '' : opt('M1', 'PAES M1 (contenidos M1)', cfg.tipo) +
        opt('M2', 'PAES M2 (contenidos M2)', cfg.tipo)) + '</select></label>' +
        (ES_CIE ? moduloSelect(cfg.modulo) : '') +
        origenSelect(cfg.origen) +
        '<label class="field"><span>Cantidad de preguntas (máx. ' + pool.length + ' disponibles)</span><select id="n">' +
        [10, 15, 20, 30, 45, 60].concat(OF ? [OF.preguntas] : []).sort(function (a, b) { return a - b; }).filter(function (x) { return x <= pool.length; }).concat(pool.length).filter(function (x, i, a) { return a.indexOf(x) === i; })
          .map(function (x) { return opt(x, x + ' preguntas', n); }).join('') + '</select></label>' +
        '<label class="field"><span>Minutos por pregunta</span><select id="min">' +
        [1.5, 2, 2.5, 3].concat(OF ? [Math.round(OF.minutos / OF.preguntas * 100) / 100] : []).sort(function (a, b) { return a - b; }).filter(function (x, i, l) { return l.indexOf(x) === i; })
          .map(function (x) { return opt(x, String(x).replace('.', ',') + ' min' + (OF && x === Math.round(OF.minutos / OF.preguntas * 100) / 100 ? ' (ritmo de la prueba oficial)' : ''), cfg.min); }).join('') + '</select></label>' +
        '<p class="callout">⏱ Tiempo total: <b>' + U.tiempo(n * cfg.min * 60) + '</b>. ' +
        (OF ? 'La ' + U.esc(NOMBRE_ASIG) + ' oficial tiene ' + OF.preguntas + ' preguntas y ' + OF.minutos + ' minutos (temario DEMRE, Admisión 2027): elige ' + OF.preguntas + ' preguntas para simularla completa.</p>'
          : 'La cantidad de preguntas y el tiempo oficiales los informa ' + (ES_PAES ? 'el DEMRE' : 'el CPEIP') + ' en cada convocatoria; ajusta estos valores a la información vigente.</p>') +
        '<button class="btn primary" id="go">Comenzar simulación</button></div>' +
        (Store.estado.sims.length ? '<div class="card"><h2>Simulaciones anteriores</h2>' + historialSims() + '</div>' : '') +
        '</div>'
      );
      U.$('#tipo').onchange = function (e) { cfg.tipo = e.target.value; dibujar(); };
      U.$('#origen').onchange = function (e) { cfg.origen = e.target.value; dibujar(); };
      if (U.$('#modulo')) U.$('#modulo').onchange = function (e) { cfg.modulo = e.target.value; dibujar(); };
      U.$('#n').onchange = function (e) { cfg.n = Number(e.target.value); dibujar(); };
      U.$('#min').onchange = function (e) { cfg.min = Number(e.target.value); dibujar(); };
      U.$('#go').onclick = function () { iniciarSim(pool, n, cfg); };
    }
    dibujar();
  };

  function iniciarSim(pool, n, cfg) {
    // Distribución proporcional por dominio
    var porDom = {};
    U.barajar(pool).forEach(function (q) { var d = SUBEJES[q.sub] ? SUBEJES[q.sub].dominio : q.sub.charAt(0); (porDom[d] = porDom[d] || []).push(q); });
    var doms = Object.keys(porDom), items = [], k = 0;
    while (items.length < n) {
      var d = doms[k % doms.length];
      if (porDom[d].length) items.push(porDom[d].shift());
      k++;
    }
    items = intercalar(U.barajar(items));
    sim = {
      tipo: cfg.tipo, items: items, limite: Math.round(n * cfg.min * 60), inicio: Date.now(), i: 0,
      resp: items.map(function () { return null; }), marcas: items.map(function () { return false; }),
      seg: items.map(function () { return 0; }), ordenes: items.map(ordenAlts),
      tVista: Date.now(), fin: false, confirmando: false
    };
    ir('#/simulacion');
  }

  function acumularTiempoSim() {
    var now = Date.now();
    sim.seg[sim.i] += (now - sim.tVista) / 1000;
    sim.tVista = now;
  }

  function dibujarSim() {
    var q = sim.items[sim.i], orden = sim.ordenes[sim.i];
    var resp = sim.resp.filter(function (x) { return x != null; }).length;
    render(
      '<div class="stack">' +
      '<div class="row"><b>' + (ES_PAES ? 'Ensayo ' : 'Simulación ') + U.esc(NOMBRE_TIPO[sim.tipo] || 'PAES ' + sim.tipo) + '</b>' +
      '<span class="muted">' + resp + ' de ' + sim.items.length + ' respondidas</span><span class="spacer"></span>' +
      '<span id="ritmo" class="muted"></span><span id="sim-timer" class="timer"></span></div>' +
      '<div class="card"><div class="q-head"><b>Pregunta ' + (sim.i + 1) + '</b>' + badgeSub(q.sub) + '</div>' +
      '<div class="q-enun">' + q.enun + '</div><div class="alts">' +
      orden.map(function (k, pos) {
        return '<button class="alt' + (sim.resp[sim.i] === k ? ' sel' : '') + '" data-alt="' + k + '"><span class="letter">' + LETRAS[pos] + '</span><span>' + q.alts[k].t + '</span></button>';
      }).join('') + '</div>' +
      '<div class="row" style="margin-top:1rem"><button class="btn small" id="prev"' + (sim.i ? '' : ' disabled') + '>← Anterior</button>' +
      '<button class="btn small" id="marca">' + (sim.marcas[sim.i] ? '🚩 Quitar marca' : '🏳️ Marcar para revisar') + '</button>' +
      (sim.resp[sim.i] != null ? '<button class="btn small ghost" id="borrar">Borrar respuesta</button>' : '') +
      '<span class="spacer"></span><button class="btn small primary" id="next">' + (sim.i + 1 < sim.items.length ? 'Siguiente →' : 'Ir a entregar') + '</button></div></div>' +
      '<div class="card"><div class="row" style="margin-bottom:.6rem"><b>Navegación</b><span class="muted">🟡 = marcada para revisar</span></div><div class="sim-grid">' +
      sim.items.map(function (_, j) {
        return '<button class="sim-cell' + (sim.resp[j] != null ? ' answered' : '') + (j === sim.i ? ' current' : '') + (sim.marcas[j] ? ' flag' : '') + '" data-go="' + j + '" aria-label="Pregunta ' + (j + 1) + '">' + (j + 1) + '</button>';
      }).join('') + '</div>' +
      '<div class="row" style="margin-top:1rem"><span class="spacer"></span>' +
      (sim.confirmando
        ? '<span>' + (sim.items.length - resp ? '<b>Tienes ' + (sim.items.length - resp) + ' sin responder.</b> ' : '') + '¿Entregar ahora?</span><button class="btn small" id="cancelar">Seguir respondiendo</button><button class="btn small primary" id="entregar-ya">Sí, entregar</button>'
        : '<button class="btn primary" id="entregar">Entregar simulación</button>') +
      '</div></div></div>'
    );
    tickSim();
    cadaSegundo(tickSim);
    function moverA(j) { acumularTiempoSim(); sim.i = j; sim.confirmando = false; dibujarSim(); }
    U.$$('[data-alt]').forEach(function (b) { b.onclick = function () { sim.resp[sim.i] = Number(b.dataset.alt); dibujarSimKeep(); }; });
    U.$$('[data-go]').forEach(function (b) { b.onclick = function () { moverA(Number(b.dataset.go)); }; });
    U.$('#prev').onclick = function () { moverA(sim.i - 1); };
    U.$('#next').onclick = function () { if (sim.i + 1 < sim.items.length) moverA(sim.i + 1); else { sim.confirmando = true; dibujarSimKeep(); } };
    U.$('#marca').onclick = function () { sim.marcas[sim.i] = !sim.marcas[sim.i]; dibujarSimKeep(); };
    var bb = U.$('#borrar'); if (bb) bb.onclick = function () { sim.resp[sim.i] = null; dibujarSimKeep(); };
    var be = U.$('#entregar'); if (be) be.onclick = function () { sim.confirmando = true; dibujarSimKeep(); };
    var bc = U.$('#cancelar'); if (bc) bc.onclick = function () { sim.confirmando = false; dibujarSimKeep(); };
    var by = U.$('#entregar-ya'); if (by) by.onclick = entregarSim;
  }
  function dibujarSimKeep() { var y = window.scrollY; limpiar(); dibujarSim(); window.scrollTo(0, y); }

  function tickSim() {
    if (!sim || sim.fin) return;
    var usado = (Date.now() - sim.inicio) / 1000;
    var resta = sim.limite - usado;
    var t = U.$('#sim-timer');
    if (resta <= 0) { entregarSim(); return; }
    if (t) {
      t.textContent = '⏳ ' + U.tiempo(resta);
      t.className = 'timer' + (resta < 60 ? ' bad' : resta < sim.limite * 0.15 ? ' warn' : '');
    }
    var r = U.$('#ritmo');
    if (r) {
      var porPreg = sim.limite / sim.items.length;
      var esperado = Math.min(sim.items.length, Math.floor(usado / porPreg) + 1);
      var hechas = sim.resp.filter(function (x) { return x != null; }).length;
      r.textContent = hechas + 1 >= esperado ? '✅ Buen ritmo' : '🐢 Ritmo: deberías ir en la ' + esperado;
    }
  }

  function entregarSim() {
    limpiar();
    acumularTiempoSim();
    sim.fin = true;
    sim.usado = Math.min(sim.limite, (Date.now() - sim.inicio) / 1000);
    var porSub = {}, correctas = 0;
    sim.items.forEach(function (q, j) {
      var k = sim.resp[j];
      var ok = k != null && !!q.alts[k].ok;
      if (ok) correctas++;
      porSub[q.sub] = porSub[q.sub] || [0, 0];
      porSub[q.sub][1]++; if (ok) porSub[q.sub][0]++;
      Store.registrar(q.id, ok, 'duda', sim.seg[j] * 1000, 'simulacion');
      if (!ok) Store.agregarError({ id: q.id, elegida: k == null ? '(sin responder)' : U.textoPlano(q.alts[k].t), tipo: k == null ? 'tiempo' : null, reflexion: '', origen: 'simulación' });
    });
    sim.correctas = correctas;
    Store.estado.sims.push({ ts: Date.now(), tipo: sim.tipo, total: sim.items.length, correctas: correctas, seg: Math.round(sim.usado), segLimite: sim.limite, porSub: porSub });
    Store.guardar();
    ir('#/simulacion');
  }

  function resultadosSim() {
    var total = sim.items.length;
    var porDom = {};
    sim.items.forEach(function (q, j) {
      var d = SUBEJES[q.sub].dominio;
      porDom[d] = porDom[d] || [0, 0];
      porDom[d][1]++;
      if (sim.resp[j] != null && q.alts[sim.resp[j]].ok) porDom[d][0]++;
    });
    render(
      '<div class="stack"><h1>' + (ES_PAES ? 'Resultados del ensayo' : 'Resultados de la simulación') + '</h1>' +
      '<div class="grid grid-4">' + kpi(sim.correctas + ' / ' + total, 'correctas') + kpi(U.pct(sim.correctas / total), 'de logro') +
      kpi(U.tiempo(sim.usado), 'tiempo usado de ' + U.tiempo(sim.limite)) + kpi(U.tiempo(sim.usado / total), 'promedio por pregunta') + '</div>' +
      '<div class="card"><h2>' + (ES_PAES ? 'Logro por eje' : 'Logro por dominio') + '</h2>' +
      TEMARIO.filter(function (d) { return porDom[d.id]; }).map(function (d) {
        var v = porDom[d.id];
        return barra(d.icono + ' ' + d.nombre + ' (' + v[0] + '/' + v[1] + ')', v[0] / v[1], d.color);
      }).join('') + '</div>' +
      puntosReforzar(simPorSub(sim), simAnteriorPorSub()) +
      '<div class="card"><h2>Revisión pregunta a pregunta</h2><p class="muted">Abre cada pregunta para ver el análisis de alternativas y la resolución. Los errores ya están en tu cuaderno.</p>' +
      sim.items.map(function (q, j) {
        var k = sim.resp[j], ok = k != null && q.alts[k].ok;
        return '<details class="block"><summary>' + (ok ? '✅' : k == null ? '⬜' : '❌') + ' Pregunta ' + (j + 1) + ' · ' + U.esc(SUBEJES[q.sub].nombre) +
          ' · ' + U.tiempo(sim.seg[j]) + (sim.marcas[j] ? ' · 🚩' : '') + '</summary><div class="q-enun">' + q.enun + '</div>' +
          analisisAlternativas(q, sim.ordenes[j], k) + bloqueResolucion(q, false) + '</details>';
      }).join('') + '</div>' +
      '<div class="card"><h2>Gestión del tiempo</h2>' + analisisTiempo() + '</div>' +
      '<div class="row"><button class="btn" id="nueva">' + (ES_PAES ? 'Nuevo ensayo' : 'Nueva simulación') + '</button><a class="btn primary" href="#/errores">Trabajar mis errores</a></div></div>'
    );
    U.$('#nueva').onclick = function () { sim = null; ir('#/simulacion'); };
    activarReforzar();
  }
  function simPorSub(s) {
    var o = {};
    s.items.forEach(function (q, j) {
      o[q.sub] = o[q.sub] || [0, 0];
      o[q.sub][1]++;
      if (s.resp[j] != null && q.alts[s.resp[j]].ok) o[q.sub][0]++;
    });
    return o;
  }
  /* porSub de la simulación anterior del mismo tipo (la recién entregada es la última guardada). */
  function simAnteriorPorSub() {
    var mismas = Store.estado.sims.filter(function (x) { return (x.tipo || 'ECEP') === sim.tipo; });
    return mismas.length >= 2 ? mismas[mismas.length - 2].porSub : null;
  }

  function analisisTiempo() {
    var porPreg = sim.limite / sim.items.length;
    var lentas = sim.items.map(function (q, j) { return { j: j, s: sim.seg[j], q: q }; })
      .filter(function (x) { return x.s > porPreg * 1.5; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 5);
    var sinResp = sim.resp.filter(function (x) { return x == null; }).length;
    var h = '<p>Tiempo de referencia por pregunta: <b>' + U.tiempo(porPreg) + '</b>.</p>';
    if (lentas.length) {
      h += '<p>Preguntas donde invertiste más del 150% del tiempo de referencia:</p><ul>' + lentas.map(function (x) {
        return '<li>Pregunta ' + (x.j + 1) + ' (' + U.esc(SUBEJES[x.q.sub].nombre) + '): ' + U.tiempo(x.s) + (sim.resp[x.j] != null && x.q.alts[sim.resp[x.j]].ok ? ' ✅' : ' ❌') + '</li>';
      }).join('') + '</ul><p class="muted">Estrategia: si una pregunta supera el tiempo de referencia, márcala, avanza y vuelve al final.</p>';
    } else h += '<p>✅ No hubo preguntas que consumieran demasiado tiempo.</p>';
    if (sinResp) h += '<p>⚠️ Quedaron ' + sinResp + ' sin responder. En pruebas sin descuento por error conviene responder todas.</p>';
    return h;
  }

  function historialSims() {
    return '<div class="table-wrap"><table class="simple"><tr><th>Fecha</th><th>Tipo</th><th>Resultado</th><th>Tiempo</th></tr>' +
      Store.estado.sims.slice().reverse().slice(0, 10).map(function (s) {
        return '<tr><td>' + new Date(s.ts).toLocaleDateString('es-CL') + '</td><td>' + (s.tipo === 'ECEP' || !s.tipo ? 'ECEP' : U.esc(NOMBRE_TIPO[s.tipo] || 'PAES ' + s.tipo)) + '</td><td>' + s.correctas + '/' + s.total +
          ' (' + U.pct(s.correctas / s.total) + ')</td><td>' + U.tiempo(s.seg) + ' / ' + U.tiempo(s.segLimite) + '</td></tr>';
      }).join('') + '</table></div>';
  }

  function barra(nombre, v, color, extra) {
    return '<div class="bar-row"><span class="name">' + nombre + '</span><div class="bar" role="img" aria-label="' + U.esc(U.textoPlano(nombre)) + ': ' + U.pct(v) + '"><div style="width:' + (v == null ? 0 : v * 100) + '%;background:' + color + '"></div></div><span class="val">' + U.pct(v) + (extra || '') + '</span></div>';
  }

  /* ───────────── Cuaderno de errores ───────────── */
  rutas.errores = function (params) {
    var verTodos = params.get('ver') === 'todos';
    var errs = Store.estado.errores;
    // Último error por ítem
    var ultimo = {};
    errs.forEach(function (e, idx) { ultimo[e.id] = Object.assign({ idx: idx, veces: (ultimo[e.id] ? ultimo[e.id].veces : 0) + 1 }, e); });
    var lista = Object.keys(ultimo).map(function (k) { return ultimo[k]; })
      .filter(function (e) { return verTodos || !e.superado; })
      .sort(function (a, b) { return b.ts - a.ts; });
    var pendientes = Object.keys(ultimo).filter(function (k) { return !ultimo[k].superado; });
    var porTipo = {};
    errs.forEach(function (e) { var t = e.tipo || 'sin'; porTipo[t] = (porTipo[t] || 0) + 1; });

    render(
      '<div class="stack"><h1>Cuaderno de errores</h1>' +
      '<p class="muted">Cada error es información. Clasifícalo, escribe qué harás distinto y reintenta. Un ítem se marca como superado cuando lo respondes bien sin adivinar.</p>' +
      '<div class="row"><button class="btn primary" id="reintentar"' + (pendientes.length ? '' : ' disabled') + '>Reintentar ' + pendientes.length + ' pendiente(s)</button>' +
      '<a class="btn" href="#/errores' + (verTodos ? '' : '?ver=todos') + '">' + (verTodos ? 'Ver solo pendientes' : 'Ver también superados') + '</a></div>' +
      (errs.length ? '<div class="card"><h2>¿Qué tipo de errores cometes?</h2>' +
        Object.keys(TIPOS_ERROR).concat('sin').map(function (t) {
          var n = porTipo[t] || 0;
          return barra(t === 'sin' ? 'Sin clasificar' : TIPOS_ERROR[t], errs.length ? n / errs.length : 0, t === 'sin' ? '#8a93a6' : 'var(--bad)');
        }).join('') + '</div>' : '') +
      (lista.length ? lista.map(function (e) {
        var q = BANCO.find(function (b) { return b.id === e.id; });
        if (!q && window.Oficiales) return Oficiales.tarjetaError(e, opt, TIPOS_ERROR);
        if (!q) return '';
        return '<div class="card"><div class="q-head">' + badgeSub(q.sub) + (e.superado ? '<span class="badge" style="color:var(--ok)">✔ superado</span>' : '') +
          (e.veces > 1 ? '<span class="badge">fallado ' + e.veces + ' veces</span>' : '') + '</div>' +
          '<div>' + q.enun + '</div><p><b>Elegiste:</b> ' + U.esc(e.elegida) + '</p>' +
          '<label class="field"><span>Tipo de error</span><select data-tipo-idx="' + e.idx + '">' + opt('', 'Sin clasificar', e.tipo || '') +
          Object.keys(TIPOS_ERROR).map(function (t) { return opt(t, TIPOS_ERROR[t], e.tipo || ''); }).join('') + '</select></label>' +
          '<label class="field"><span>¿Qué haré distinto?</span><textarea data-refl-idx="' + e.idx + '">' + U.esc(e.reflexion || '') + '</textarea></label>' +
          '<div class="row"><button class="btn small primary" data-retry="' + q.id + '">Reintentar</button></div></div>';
      }).join('') : '<div class="card empty">' + (errs.length ? '🎉 No tienes errores pendientes.' : 'Aún no hay errores registrados. ¡A practicar!') + '</div>') +
      '</div>'
    );
    U.$$('[data-tipo-idx]').forEach(function (s) { s.onchange = function () { errs[Number(s.dataset.tipoIdx)].tipo = s.value || null; Store.guardar(); U.toast('Clasificación guardada'); }; });
    U.$$('[data-refl-idx]').forEach(function (t) { t.onchange = function () { errs[Number(t.dataset.reflIdx)].reflexion = t.value; Store.guardar(); U.toast('Reflexión guardada'); }; });
    U.$$('[data-retry]').forEach(function (b) { b.onclick = function () { iniciarSesion(BANCO.filter(function (q) { return q.id === b.dataset.retry; }), 'errores'); }; });
    U.$('#reintentar').onclick = function () {
      iniciarSesion(intercalar(U.barajar(BANCO.filter(function (q) { return pendientes.indexOf(q.id) >= 0; }))), 'errores');
    };
  };

  /* ───────────── Progreso ───────────── */
  rutas.progreso = function () {
    var e = Store.estado;
    var todas = [];
    Object.keys(e.items).forEach(function (id) { e.items[id].hist.forEach(function (h) { todas.push(h); }); });
    var ok = todas.filter(function (h) { return h.ok; }).length;
    var cajas = [0, 0, 0, 0, 0, 0, 0];
    Object.keys(e.items).forEach(function (id) { cajas[e.items[id].caja]++; });

    var heat = '';
    for (var i = 27; i >= 0; i--) {
      var d = Store.sumarDias(Store.hoy(), -i), n = e.dias[d] || 0;
      heat += '<div class="' + (n >= 15 ? 'l3' : n >= 6 ? 'l2' : n > 0 ? 'l1' : '') + '" title="' + d + ': ' + n + ' respuestas"></div>';
    }

    render(
      '<div class="stack"><h1>Mi avance</h1>' +
      '<div class="grid grid-4">' + kpi(todas.length, 'respuestas registradas') + kpi(U.pct(todas.length ? ok / todas.length : null), 'de acierto global') +
      kpi('🔥 ' + Store.racha(), 'días de racha') + kpi(e.sims.length, ES_PAES ? 'ensayos realizados' : 'simulaciones realizadas') + '</div>' +
      graficosAvance() +
      temasAReforzar() +
      '<div class="card"><h2>Dominio por tema</h2><p class="muted">Promedio ponderado de tus últimas respuestas en cada subeje (las más recientes pesan más).</p>' +
      TEMARIO.map(function (d) {
        return '<h3 style="margin-top:1rem">' + d.icono + ' ' + d.nombre + '</h3>' + d.subejes.map(function (s) {
          var v = Store.dominioSubeje(s.id, BANCO);
          var total = BANCO.filter(function (q) { return q.sub === s.id; }).length;
          var vistos = BANCO.filter(function (q) { return q.sub === s.id && e.items[q.id]; }).length;
          return barra('<a href="#/practica?sub=' + s.id + '">' + U.esc(s.nombre) + '</a> <small class="muted">' + vistos + '/' + total + '</small>', v, d.color);
        }).join('');
      }).join('') + '</div>' +
      '<div class="grid grid-2">' +
      '<div class="card"><h2>Calibración global</h2>' + tablaCalibracion(calibracion(todas)) + '</div>' +
      '<div class="card"><h2>Práctica espaciada</h2><p class="muted">Actividad de las últimas 4 semanas</p><div class="heat">' + heat + '</div>' +
      '<p style="margin-top:1rem" class="muted">Ítems por caja de repaso (más alta = más consolidado):</p>' +
      cajas.map(function (n, k) { return barra('Caja ' + k + (k ? ' · cada ' + Store.INTERVALOS[k] + ' d' : ' · repasar hoy'), Object.keys(e.items).length ? n / Object.keys(e.items).length : 0, 'var(--ok)', ' <small>(' + n + ')</small>'); }).join('') +
      '</div></div>' +
      
      (e.reflexiones.length ? '<div class="card"><h2>Mis reflexiones</h2>' + e.reflexiones.slice().reverse().slice(0, 8).map(function (r) {
        return '<p><small class="muted">' + new Date(r.ts).toLocaleDateString('es-CL') + '</small><br>' + U.esc(r.texto) + '</p>';
      }).join('') + '</div>' : '') +
      '<div class="card"><h2>Ajustes y respaldo</h2>' +
      '<label class="field"><span>Meta diaria de respuestas</span><input type="number" id="meta" min="5" max="100" value="' + e.ajustes.metaDiaria + '"></label>' +
      '<p class="muted">Tu progreso se guarda solo en este navegador. Exporta un respaldo para moverlo a otro equipo.</p>' +
      '<div class="row"><button class="btn" id="exp">⬇️ Exportar progreso</button><label class="btn">⬆️ Importar<input type="file" id="imp" accept="application/json" hidden></label>' +
      '<span class="spacer"></span><button class="btn ghost" id="reset">Reiniciar todo</button></div><div id="reset-confirm"></div></div>' +
      '</div>'
    );
    U.$('#meta').onchange = function (ev) { e.ajustes.metaDiaria = Math.max(5, Number(ev.target.value) || 15); Store.guardar(); U.toast('Meta actualizada'); };
    U.$('#exp').onclick = function () {
      var blob = new Blob([Store.exportar()], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'avance-' + ((window.Perfiles && Perfiles.activo ? Perfiles.activo.nombre : 'entrenador').normalize('NFD').replace(/[^\w]+/g, '-').toLowerCase()) + '-' + Store.hoy() + '.json'; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    };
    U.$('#imp').onchange = function (ev) {
      var f = ev.target.files[0]; if (!f) return;
      f.text().then(function (t) {
        try { Store.importar(t); U.toast('Progreso importado'); rutas.progreso(); } catch (err) { U.toast('No se pudo importar: archivo no válido'); }
      });
    };
    U.$('#reset').onclick = function () {
      U.$('#reset-confirm').innerHTML = '<div class="feedback bad"><p>¿Borrar todo tu progreso? Esta acción no se puede deshacer.</p><button class="btn small" id="reset-no">Cancelar</button> <button class="btn small primary" id="reset-si">Sí, borrar</button></div>';
      U.$('#reset-no').onclick = function () { U.$('#reset-confirm').innerHTML = ''; };
      U.$('#reset-si').onclick = function () { Store.reiniciar(); sesion = null; sim = null; U.toast('Progreso reiniciado'); rutas.progreso(); };
    };
    activarReforzar();
  };

  /* ───────────── Gráficos de avance ───────────── */
  var SLOT_TIPO = { ECEP: 1, M1: 2, M2: 3, CL: 4, HCS: 5, BIO: 6, FIS: 7, QUI: 8, TP: 9 };
  var NOMBRE_TIPO = { ECEP: 'ECEP', M1: 'PAES M1', M2: 'PAES M2', CL: 'PAES Competencia Lectora', HCS: 'PAES Historia', BIO: 'PAES Ciencias Biología', FIS: 'PAES Ciencias Física', QUI: 'PAES Ciencias Química', TP: 'PAES Ciencias TP' };
  function fechaCorta(ts) { return new Date(ts).toLocaleDateString('es-CL', { day: 'numeric', month: 'short' }); }

  /* Gráfico de logro por simulación/ensayo. sims: [{ ts, tipo, correctas, total, seg }] */
  function graficoSims(sims) {
    var tipos = [];
    sims.forEach(function (x) { var t = x.tipo || 'ECEP'; if (tipos.indexOf(t) < 0) tipos.push(t); });
    tipos.sort(function (a, b) { return (SLOT_TIPO[a] || 9) - (SLOT_TIPO[b] || 9); });
    var series = tipos.map(function (t) {
      return {
        nombre: NOMBRE_TIPO[t] || t, slot: SLOT_TIPO[t] || 1,
        puntos: sims.map(function (x, i) {
          if ((x.tipo || 'ECEP') !== t) return null;
          return { x: i, y: x.correctas / x.total, tip: (NOMBRE_TIPO[t] || t) + ' · ' + new Date(x.ts).toLocaleDateString('es-CL') + '\n' + x.correctas + ' de ' + x.total + ' correctas (' + U.pct(x.correctas / x.total) + ')' + (x.seg != null ? '\nTiempo: ' + U.tiempo(x.seg) : '') };
        }).filter(Boolean)
      };
    });
    var mejor = sims.reduce(function (m, x) { return Math.max(m, x.correctas / x.total); }, 0);
    var ult = sims[sims.length - 1], primero = sims[0];
    var cambio = sims.length > 1 ? Math.round((ult.correctas / ult.total - primero.correctas / primero.total) * 100) : null;
    return '<p class="muted">Porcentaje de logro en cada una (últimas ' + sims.length + '). Mejor resultado: <b>' + U.pct(mejor) + '</b>' +
      (cambio != null ? ' · Desde la primera: <span class="tendencia ' + (cambio > 0 ? 'up' : cambio < 0 ? 'down' : '') + '">' + (cambio > 0 ? '▲ +' : cambio < 0 ? '▼ ' : '= ') + cambio + ' pts</span>' : '') + '</p>' +
      Graficos.leyenda(series) +
      Graficos.linea(series, { ancho: 980, alto: 260, etiquetas: sims.map(function (x) { return fechaCorta(x.ts); }), titulo: 'Logro por simulación', rotular: series.length > 1 });
  }

  function graficosAvance() {
    var e = Store.estado;
    var h = '';
    // 1. Resultado de cada simulación o ensayo, una línea por tipo de prueba
    var sims = e.sims.filter(function (x) { return x.total; }).slice(-20);
    if (sims.length) {
      h += '<div class="card"><h2>' + (ES_PAES ? 'Resultados de tus ensayos' : 'Resultados de tus simulaciones') + '</h2>' + graficoSims(sims) +
        '<details class="block"><summary>Ver como tabla</summary>' + historialSims() + '</details></div>';
    }
    // 2. Acierto y volumen semanal (últimas 12 semanas)
    var semanas = [];
    for (var i = 11; i >= 0; i--) semanas.push(Store.sumarDias(Store.lunes(), -7 * i));
    var primeraConDatos = semanas.findIndex(function (k) { return e.semanas[k] && e.semanas[k][1]; });
    if (primeraConDatos >= 0) {
      semanas = semanas.slice(Math.min(primeraConDatos, semanas.length - 2));
      var et = semanas.map(function (k) { var p = k.split('-'); return fechaCorta(new Date(p[0], p[1] - 1, p[2])); });
      var pts = semanas.map(function (k, j) {
        var v = e.semanas[k];
        return v && v[1] ? { x: j, y: v[0] / v[1], tip: 'Semana del ' + et[j] + '\n' + v[0] + ' de ' + v[1] + ' correctas (' + U.pct(v[0] / v[1]) + ')' } : null;
      }).filter(Boolean);
      h += '<div class="grid grid-2">' +
        '<div class="card"><h2>Acierto semanal</h2><p class="muted">Porcentaje de respuestas correctas cada semana (práctica y ensayos o simulaciones).</p>' +
        Graficos.linea([{ nombre: 'Acierto', slot: 1, puntos: pts }], { ancho: 460, alto: 220, etiquetas: et, titulo: 'Acierto semanal' }) + '</div>' +
        '<div class="card"><h2>Respuestas por semana</h2><p class="muted">Constancia: cuántas preguntas respondiste cada semana.</p>' +
        Graficos.columnas(semanas.map(function (k, j) {
          var v = e.semanas[k] || [0, 0];
          return { et: et[j], v: v[1], tip: 'Semana del ' + et[j] + ': ' + v[1] + ' respuestas' };
        }), { ancho: 460, alto: 220, titulo: 'Respuestas por semana' }) + '</div></div>';
    }
    if (!h) h = '<div class="card empty">📊 Aquí verás tus gráficos de avance cuando respondas preguntas o hagas tu primera ' + (ES_PAES ? 'prueba de ensayo' : 'simulación') + '.</div>';
    return h;
  }

  /* Temas más débiles según todo lo respondido (mínimo 3 respuestas en el tema). */
  function temasAReforzar() {
    var e = Store.estado, porSub = {};
    Object.keys(e.items).forEach(function (id) {
      var q = BANCO.find(function (b) { return b.id === id; });
      if (!q) return;
      e.items[id].hist.forEach(function (h) {
        porSub[q.sub] = porSub[q.sub] || [0, 0];
        porSub[q.sub][1]++; if (h.ok) porSub[q.sub][0]++;
      });
    });
    Object.keys(porSub).forEach(function (s) { if (porSub[s][1] < 3) delete porSub[s]; });
    if (!Object.keys(porSub).length) return '';
    return puntosReforzar(porSub).replace('<h2>Puntos a reforzar</h2>', '<h2>Temas a reforzar</h2>')
      .replace('en esta evaluación', 'considerando todas tus respuestas recientes');
  }

  /* ───────────── Temario y currículum ───────────── */
  rutas.curriculo = function () {
    render(
      '<div class="stack"><h1>' + (!ES_MAT && ES_PAES ? 'Temario ' + U.esc(NOMBRE_ASIG) : ES_PAES ? 'Ejes PAES y currículum nacional' : ES_PAR ? 'Temario ECEP Educación Parvularia' : ES_OTRA ? 'Temario ' + U.esc(NOMBRE_ASIG) : 'Temario ECEP y currículum nacional') + '</h1>' +
      (ES_PAR ? '<p>Temario oficial de la ECEP 2026 de Educación Parvularia (CPEIP). Los núcleos Identidad y Autonomía y Corporalidad y Movimiento (3.1), y Lenguaje Verbal y Lenguajes Artísticos (4.1), se muestran por separado para practicar y medir cada uno.</p>' +
        '<div class="callout">Cada pregunta de las ECEP 2017–2024 está asociada a un núcleo o tema del temario 2026. Es una clasificación propia y orientativa. Revisa los Objetivos de Aprendizaje en las <a href="https://parvularia.mineduc.cl/" target="_blank" rel="noopener">Bases Curriculares de la Educación Parvularia 2018</a>.</div>' : '') +
      (ES_OTRA ? '<p>Temario oficial de la ECEP 2026 de ' + U.esc(INFO_ASIG.corto) + ' (CPEIP): dominios, secciones e indicadores transcritos del documento del CPEIP.</p>' +
        '<div class="callout">Cada pregunta de las ECEP 2017–2024 está asociada a una sección del temario 2026. Es una clasificación propia y orientativa, hecha a partir del texto de cada pregunta. Revisa los Objetivos de Aprendizaje en <a href="https://www.curriculumnacional.cl" target="_blank" rel="noopener">curriculumnacional.cl</a>.</div>' : '') +
      (!ES_MAT && ES_PAES ? '<p>Temario oficial del DEMRE para la ' + U.esc(NOMBRE_ASIG) + ' (Admisión 2027), con las preguntas de las pruebas oficiales liberadas de 2023 a 2027.</p>' +
        '<div class="callout">Cada pregunta oficial está asociada a un tema del temario. ' + (ES_CIE ? 'El eje (Biología, Física o Química) y el módulo salen de la estructura oficial del cuadernillo; el área temática es una clasificación propia y orientativa.' : ASIG === 'his' ? 'El eje sale de la sección del cuadernillo; el tema dentro del eje es una clasificación propia y orientativa.' : 'La habilidad y el tipo de texto son una clasificación propia y orientativa.') +
        ' Las claves son las oficiales del DEMRE. Revisa los Objetivos de Aprendizaje en <a href="https://www.curriculumnacional.cl" target="_blank" rel="noopener">curriculumnacional.cl</a>.</div>' : '') +
      (!ES_MAT ? '' : ES_PAES ? '<p>Los ejes de Números, Álgebra y funciones, Geometría, y Probabilidad y estadística, organizados por tema y vinculados a los niveles de las Bases Curriculares y a las pruebas PAES M1 y M2.</p>'
        : '<p>Temario oficial de la ECEP 2026 para Educación Media Matemática (CPEIP), vinculado a los niveles de las Bases Curriculares.</p>') +
      (!ES_MAT ? '' : '<div class="callout">' + (ES_PAES ? '<b>PAES M1</b> evalúa contenidos de 7° básico a 2° medio; <b>PAES M2</b> agrega contenidos de 3° y 4° medio de Formación General. ' : '') +
      'La vinculación con niveles es orientativa: verifica los Objetivos de Aprendizaje en <a href="https://www.curriculumnacional.cl" target="_blank" rel="noopener">curriculumnacional.cl</a>.</div>') +
      TEMARIO.map(function (d, i) {
        return '<div class="card"><h2>' + d.icono + (ES_PAES ? ' Eje ' : ' Dominio ') + (i + 1) + ': ' + d.nombre + '</h2>' + d.subejes.map(function (s) {
          var n = BANCO.filter(function (q) { return q.sub === s.id; }).length;
          var v = Store.dominioSubeje(s.id, BANCO);
          return '<details class="block"><summary>' + U.esc(s.nombre) + ' <small class="muted">· ' + n + ' ítems · dominio ' + U.pct(v) + '</small></summary>' +
            '<p><b>' + (ES_PAES ? 'Lo que deberías dominar:' : 'Indicadores del temario:') + '</b></p><ul>' + s.indicadores.map(function (x) { return '<li>' + U.esc(x) + '</li>'; }).join('') + '</ul>' +
            '<p><b>' + (ES_PAR || ES_OTRA ? 'Niveles' : 'Currículum') + ':</b> ' + U.esc(s.curriculo.niveles) + '<br><b>' + (ES_PAR || ES_OTRA ? 'Temario' : 'Eje') + ':</b> ' + U.esc(s.curriculo.eje) +
            (s.curriculo.paes && ES_PAES ? '<br><b>PAES:</b> ' + U.esc(s.curriculo.paes) : '') + (s.curriculo.ref && !ES_OTRA ? '<br><b>Contenidos frecuentes:</b> ' + U.esc(s.curriculo.ref) : '') + '</p>' +
            '<div class="row">' + (!ES_MAT ? '' : '<a class="btn small primary" href="#/practica?modo=guiada&sub=' + s.id + '">Práctica guiada</a>') +
            '<a class="btn small" href="#/practica?modo=intercalada&sub=' + s.id + '">Práctica</a></div></details>';
        }).join('') + '</div>';
      }).join('') + '</div>'
    );
  };

  /* ───────────── Juegos ───────────── */
  rutas.juegos = function (params, ruta) {
    var sub = ruta.split('/')[1];
    if (sub === 'agilidad') { Juegos.agilidad(main, cadaSegundo, limpiar); return; }
    if (sub === 'memoria') { Juegos.memoria(main, cadaSegundo); return; }
    var j = Store.estado.juegos;
    render(
      '<div class="stack"><h1>Juegos</h1><p class="muted">Práctica lúdica para ganar agilidad y memoria. Cada error se explica al final.</p><div class="grid grid-2">' +
      '<a class="card link" href="#/juegos/agilidad"><div class="emoji">⚡</div><h3>Cálculo relámpago</h3><p class="muted">60 segundos: potencias, raíces, logaritmos, complejos, fracciones, porcentajes y ángulos. Los distractores son errores típicos.</p>' +
      '<p><b>Récord:</b> ' + j.agilidad.record + ' puntos · ' + j.agilidad.partidas + ' partidas</p></a>' +
      '<a class="card link" href="#/juegos/memoria"><div class="emoji">🧠</div><h3>Memoria de fórmulas</h3><p class="muted">Encuentra los pares concepto ↔ fórmula del temario.</p>' +
      '<p><b>Mejor marca:</b> ' + (j.memoria.mejorSeg != null ? U.tiempo(j.memoria.mejorSeg) + ' · ' + j.memoria.mejorMov + ' movimientos' : 'sin partidas') + '</p></a>' +
      '</div></div>'
    );
  };

  /* ───────────── Tema claro/oscuro ───────────── */
  var tb = U.$('#theme');
  function aplicarTema(t) {
    if (t) document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme');
  }
  try { aplicarTema(localStorage.getItem('ecep-tema')); } catch (e) { /* sin almacenamiento */ }
  tb.onclick = function () {
    var oscuro = document.documentElement.getAttribute('data-theme') === 'dark' ||
      (!document.documentElement.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    var nuevo = oscuro ? 'light' : 'dark';
    aplicarTema(nuevo);
    try { localStorage.setItem('ecep-tema', nuevo); } catch (e) { /* sin almacenamiento */ }
  };

  window.App = {
    barra: barra, kpi: kpi, opt: opt, chip: chip, render: render, ir: ir, limpiar: limpiar, cadaSegundo: cadaSegundo,
    rutas: rutas, main: main, calibracion: calibracion, tablaCalibracion: tablaCalibracion, mensajeMeta: mensajeMeta,
    TIPOS_ERROR: TIPOS_ERROR, CONF: CONF, LETRAS: LETRAS,
    puntosReforzar: puntosReforzar, activarReforzar: activarReforzar, graficoSims: graficoSims, fechaCorta: fechaCorta,
    SUBEJES: SUBEJES, TEMARIO: TEMARIO, ES_PAES: ES_PAES, ES_PAR: ES_PAR, ES_MAT: ES_MAT, ASIG: ASIG, NOMBRE_ASIG: NOMBRE_ASIG, NOMBRE_APP: NOMBRE_APP, catalogo: catalogo, tarjetaSimce: tarjetaSimce
  };
  // Los módulos cargados después (pruebas oficiales, archivos) registran sus rutas antes de enrutar.
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enrutar); else setTimeout(enrutar, 0);
})();
