/*
 * Ensayo con hoja de respuestas para las pruebas propias (p. ej. ECEP de años anteriores) creadas en «Mis pruebas».
 * La prueba se lee en el archivo subido y se responde aquí; la corrección usa la clave ingresada.
 * Las pruebas PAES del DEMRE no tienen sección propia: sus preguntas están en el banco (js/banco-oficial.js).
 */
(function () {
  'use strict';
  var A = window.App, U = window.U;
  var EJES = {
    N: { nombre: 'Números', color: '#2f6fde', icono: '🔢', subs: ['N1', 'N2'] },
    A: { nombre: 'Álgebra y funciones', color: '#8a4fd6', icono: '📈', subs: ['A1', 'A2'] },
    G: { nombre: 'Geometría', color: '#0e9f6e', icono: '📐', subs: ['G1', 'G2', 'G3', 'G4'] },
    D: { nombre: 'Probabilidad y estadística', color: '#d97706', icono: '🎲', subs: ['D1', 'D2'] },
    P: { nombre: 'Enseñanza y aprendizaje', color: '#db2777', icono: '🧑‍🏫', subs: ['P1', 'P2', 'P3'] },
    X: { nombre: 'Sin clasificar', color: '#8a93a6', icono: '❔', subs: [] }
  };

  function todas() {
    return (window.Propias ? Propias.pruebas() : []).map(function (p) { return Object.assign({ origen: 'propia' }, p); });
  }
  function porId(id) { return todas().find(function (p) { return p.id === id; }); }
  function itemId(p, it) { return 'OF:' + p.id + ':' + it.n; }
  function parseId(id) {
    var m = /^OF:(.+):(\d+)$/.exec(id); if (!m) return null;
    var p = porId(m[1]); if (!p) return null;
    var it = p.items.find(function (x) { return x.n === Number(m[2]); });
    return it ? { p: p, it: it } : null;
  }
  function evaluables(p) { return p.items.filter(function (it) { return it.k; }); }
  function nombreCorto(p) { return (p.origen === 'DEMRE' ? 'PAES ' + p.prueba + ' · ' : '') + p.nombre; }
  function fuente(p, it) {
    return p.origen === 'DEMRE'
      ? 'DEMRE, ' + p.nombre + ', ' + p.prueba + ' forma ' + p.forma + ', pregunta ' + it.n
      : p.nombre + ', pregunta ' + it.n;
  }
  function estadoOf() { var e = Store.estado; if (!e.oficiales) e.oficiales = []; return e.oficiales; }
  function letras(it) { return 'ABCDE'.slice(0, it.o || 4).split(''); }
  function badgeEje(e) {
    var x = EJES[e]; if (!x) return '';
    return '<span class="badge dom" style="background:' + x.color + '">' + x.icono + ' ' + U.esc(x.nombre) + '</span>';
  }

  /* Enlace al cuadernillo: copia local (IndexedDB) si existe; si no, el PDF oficial. */
  var copias = {};
  function refrescarCopias() {
    if (!window.Archivos) return Promise.resolve();
    return Archivos.listar().then(function (l) { copias = {}; l.forEach(function (f) { copias[f.id] = f; }); }).catch(function () {});
  }
  function idCopia(p) { return p.archivo || ('copia:' + p.id); }
  function tieneCopia(p) { return !!copias[idCopia(p)]; }
  function botonesCuadernillo(p, chico) {
    var cls = 'btn' + (chico ? ' small' : '');
    var h = '';
    if (tieneCopia(p)) h += '<button class="' + cls + '" data-abrir-copia="' + U.esc(p.id) + '">📄 Abrir mi copia del cuadernillo</button>';
    if (p.pdf) h += '<a class="' + cls + '" href="' + U.esc(p.pdf) + '" target="_blank" rel="noopener">📄 Cuadernillo DEMRE</a>';
    if (!p.pdf && !tieneCopia(p) && p.url) h += '<a class="' + cls + '" href="' + U.esc(p.url) + '" target="_blank" rel="noopener">📄 Abrir prueba</a>';
    return h;
  }
  function activarCuadernillo(raiz) {
    U.$$('[data-abrir-copia]', raiz).forEach(function (b) {
      b.onclick = function () {
        var p = porId(b.dataset.abrirCopia);
        Archivos.abrirURL(idCopia(p)).then(function (u) { if (u) window.open(u, '_blank'); });
      };
    });
  }

  /* ───────────── Rutas: #/ensayo?p=ID · #/ensayo/resultado?i=N ───────────── */
  A.rutas.ensayo = function (params, ruta) {
    if (ruta.split('/')[1] === 'resultado') { resultadoEnsayo(Number(params.get('i'))); return; }
    ensayo(params.get('p'));
  };

  /* ───────────── Ensayo completo con hoja de respuestas ───────────── */
  var ens = null;
  function ensayo(id) {
    var p = porId(id);
    if (!p) { A.ir('#/archivos'); return; }
    if (!ens || ens.p.id !== p.id || ens.fin) {
      ens = { p: p, resp: {}, marcas: {}, inicio: null, limite: p.minutos * 60, fin: false, visor: null };
    }
    refrescarCopias().then(function () { if (ens.inicio) dibujarEnsayo(); else previaEnsayo(); });
  }
  function previaEnsayo() {
    var p = ens.p, ev = evaluables(p);
    A.render('<div class="stack"><h1>Ensayo: ' + U.esc(nombreCorto(p)) + '</h1><div class="card">' +
      '<p>' + p.items.length + ' preguntas' + (p.forma ? ' · forma ' + p.forma : '') + ' · tiempo: <b>' + Math.round(p.minutos) + ' minutos</b>' +
      (p.seleccion ? ' (proporcional a las ' + p.items.length + ' preguntas publicadas)' : '') + '.</p>' +
      '<ol class="steps"><li>Abre el cuadernillo (en otra pestaña, o descárgalo y guárdalo aquí para verlo al lado).</li>' +
      '<li>Marca tus respuestas en la hoja. Usa 🏳️ para las que quieras revisar al final.</li>' +
      '<li>Al entregar verás tu resultado por eje, el tiempo y las preguntas falladas, que irán a tu cuaderno de errores.</li></ol>' +
      (ev.length < p.items.length ? '<p class="muted">' + (p.items.length - ev.length) + ' pregunta(s) anuladas no se corrigen.</p>' : '') +
      '<div class="row">' + botonesCuadernillo(p) + '</div>' +
      '<div class="row" style="margin-top:1rem"><a class="btn ghost" href="#/archivos">Volver</a><span class="spacer"></span><button class="btn primary" id="go">Comenzar ensayo</button></div></div></div>');
    activarCuadernillo(A.main);
    U.$('#go').onclick = function () { ens.inicio = Date.now(); dibujarEnsayo(); };
  }

  function dibujarEnsayo() {
    var p = ens.p, nResp = Object.keys(ens.resp).length;
    var conVisor = tieneCopia(p);
    A.limpiar();
    A.render('<div class="stack">' +
      '<div class="row sticky-bar"><b>' + U.esc(p.prueba) + ' · ' + U.esc(p.nombre) + '</b><span class="muted">' + nResp + '/' + p.items.length + ' respondidas</span>' +
      '<span class="spacer"></span><span id="ritmo" class="muted"></span><span id="t" class="timer"></span></div>' +
      '<div class="ensayo' + (conVisor ? ' con-visor' : '') + '">' +
      (conVisor ? '<div class="visor-wrap"><iframe id="visor" title="Cuadernillo"></iframe></div>' : '') +
      '<div class="card hoja"><div class="row" style="margin-bottom:.6rem"><b>Hoja de respuestas</b><span class="spacer"></span>' + botonesCuadernillo(p, true) + '</div>' +
      p.items.map(function (it) {
        return '<div class="sheet-row' + (ens.marcas[it.n] ? ' flag' : '') + '" id="f' + it.n + '"><span class="sheet-n">' + it.n + '</span><div class="sheet-opts">' +
          letras(it).map(function (L) { return '<button class="sheet-opt' + (ens.resp[it.n] === L ? ' sel' : '') + '" data-n="' + it.n + '" data-l="' + L + '" aria-label="Pregunta ' + it.n + ' alternativa ' + L + '">' + L + '</button>'; }).join('') +
          '</div><button class="sheet-flag" data-flag="' + it.n + '" title="Marcar para revisar" aria-label="Marcar pregunta ' + it.n + '">' + (ens.marcas[it.n] ? '🚩' : '🏳️') + '</button></div>';
      }).join('') +
      '<div class="row" style="margin-top:1rem" id="entrega"><span class="spacer"></span><button class="btn primary" id="entregar">Entregar ensayo</button></div></div></div></div>');
    if (conVisor) {
      if (ens.visor) U.$('#visor').src = ens.visor;
      else Archivos.abrirURL(idCopia(p)).then(function (u) { ens.visor = u; var v = U.$('#visor'); if (v) v.src = u; });
    }
    activarCuadernillo(A.main);
    tick(); A.cadaSegundo(tick);
    A.main.onclick = function (ev) {
      var b = ev.target.closest('[data-l]');
      if (b && b.dataset.n) {
        var n = Number(b.dataset.n);
        if (ens.resp[n] === b.dataset.l) delete ens.resp[n]; else ens.resp[n] = b.dataset.l;
        U.$$('[data-n="' + n + '"]').forEach(function (y) { y.classList.toggle('sel', ens.resp[n] === y.dataset.l); });
        U.$('.sticky-bar .muted').textContent = Object.keys(ens.resp).length + '/' + p.items.length + ' respondidas';
        return;
      }
      var f = ev.target.closest('[data-flag]');
      if (f) {
        var m = Number(f.dataset.flag); ens.marcas[m] = !ens.marcas[m];
        f.textContent = ens.marcas[m] ? '🚩' : '🏳️'; U.$('#f' + m).classList.toggle('flag', ens.marcas[m]);
        return;
      }
      if (ev.target.id === 'entregar') {
        var faltan = p.items.length - Object.keys(ens.resp).length;
        var marc = Object.keys(ens.marcas).filter(function (k) { return ens.marcas[k]; }).length;
        U.$('#entrega').innerHTML = '<span>' + (faltan ? '<b>' + faltan + ' sin responder.</b> ' : '') + (marc ? marc + ' marcadas. ' : '') + '¿Entregar ahora?</span><span class="spacer"></span>' +
          '<button class="btn small" id="seguir">Seguir</button><button class="btn small primary" id="ya">Sí, entregar</button>';
        return;
      }
      if (ev.target.id === 'seguir') { U.$('#entrega').innerHTML = '<span class="spacer"></span><button class="btn primary" id="entregar">Entregar ensayo</button>'; return; }
      if (ev.target.id === 'ya') entregar();
    };
  }
  function tick() {
    if (!ens || ens.fin) return;
    var usado = (Date.now() - ens.inicio) / 1000, resta = ens.limite - usado;
    if (resta <= 0) { entregar(); return; }
    var t = U.$('#t');
    if (t) { t.textContent = '⏳ ' + U.tiempo(resta); t.className = 'timer' + (resta < 300 ? ' bad' : resta < ens.limite * 0.15 ? ' warn' : ''); }
    var r = U.$('#ritmo');
    if (r) {
      var esperado = Math.floor(usado / (ens.limite / ens.p.items.length));
      var hechas = Object.keys(ens.resp).length;
      r.textContent = hechas >= esperado ? '✅ Buen ritmo' : '🐢 Deberías ir en la ' + Math.min(ens.p.items.length, esperado + 1);
    }
  }
  function entregar() {
    A.limpiar();
    var p = ens.p;
    ens.fin = true;
    var seg = Math.round(Math.min(ens.limite, (Date.now() - ens.inicio) / 1000));
    var segPorItem = seg / Math.max(1, Object.keys(ens.resp).length) * 1000;
    var correctas = 0, total = 0, porEje = {};
    evaluables(p).forEach(function (it) {
      if (it.np) return; // (*) no se usa para el puntaje
      var r = ens.resp[it.n], ok = r === it.k, id = itemId(p, it);
      total++; if (ok) correctas++;
      porEje[it.e] = porEje[it.e] || [0, 0]; porEje[it.e][1]++; if (ok) porEje[it.e][0]++;
      Store.registrar(id, ok, 'duda', segPorItem, 'ensayo');
      if (!ok) Store.agregarError({ id: id, elegida: r || '(sin responder)', tipo: r ? null : 'tiempo', reflexion: '', origen: 'ensayo' });
    });
    estadoOf().push({ ts: Date.now(), p: p.id, nombre: nombreCorto(p), resp: ens.resp, marcas: ens.marcas, correctas: correctas, total: total, seg: seg, limite: ens.limite, porEje: porEje });
    Store.guardar();
    A.ir('#/ensayo/resultado?i=' + (estadoOf().length - 1));
  }

  function resultadoEnsayo(i) {
    var h = estadoOf()[i];
    var p = h && porId(h.p);
    if (!p) { A.ir('#/archivos'); return; }
    var malas = evaluables(p).filter(function (it) { return !it.np && h.resp[it.n] !== it.k; });
    var temasDebiles = {};
    malas.forEach(function (it) { temasDebiles[it.e] = (temasDebiles[it.e] || 0) + 1; });
    A.render('<div class="stack"><h1>Resultado del ensayo</h1><p class="muted">' + U.esc(h.nombre) + ' · ' + new Date(h.ts).toLocaleString('es-CL') + '</p>' +
      '<div class="grid grid-4">' + A.kpi(h.correctas + ' / ' + h.total, 'correctas (preguntas con puntaje)') + A.kpi(U.pct(h.correctas / h.total), 'de logro') +
      A.kpi(U.tiempo(h.seg), 'usado de ' + U.tiempo(h.limite)) + A.kpi(Object.keys(h.resp).length + ' / ' + p.items.length, 'respondidas') + '</div>' +
      '<div class="card"><h2>Logro por eje</h2>' + Object.keys(h.porEje).map(function (e) {
        var v = h.porEje[e];
        return A.barra(EJES[e].icono + ' ' + EJES[e].nombre + ' (' + v[0] + '/' + v[1] + ')', v[0] / v[1], EJES[e].color);
      }).join('') + '</div>' +
      '<div class="card"><h2>Preguntas para revisar (' + malas.length + ')</h2>' +
      (malas.length ? '<p class="muted">Ya están en tu cuaderno de errores y volverán en el repaso espaciado.</p><div class="table-wrap"><table class="simple"><tr><th>N°</th><th>Tema</th><th>Tu resp.</th><th>Clave</th></tr>' +
        malas.map(function (it) {
          return '<tr><td>' + it.n + (h.marcas && h.marcas[it.n] ? ' 🚩' : '') + '</td><td>' + (EJES[it.e] ? EJES[it.e].icono + ' ' : '') + U.esc(it.t) + '</td><td>' + (h.resp[it.n] || '—') + '</td><td><b>' + it.k + '</b></td></tr>';
        }).join('') + '</table></div>' : '<p>🎉 ¡Sin errores!</p>') +
      '<div class="row" style="margin-top:1rem">' + botonesCuadernillo(p, true) + '</div></div>' +
      '<div class="row"><a class="btn" href="#/archivos">Volver</a><span class="spacer"></span>' +
      (malas.length ? '<a class="btn primary" href="#/errores">Trabajar las ' + malas.length + ' falladas</a>' : '') + '</div></div>');
    activarCuadernillo(A.main);
  }

  /* ───────────── Integración con el cuaderno de errores ───────────── */
  function tarjetaError(e, opt, TIPOS) {
    var x = parseId(e.id); if (!x) return '';
    return '<div class="card"><div class="q-head">' + badgeEje(x.it.e) + '<span class="badge">' + U.esc(x.p.prueba) + '</span>' +
      (e.superado ? '<span class="badge" style="color:var(--ok)">✔ superado</span>' : '') + (e.veces > 1 ? '<span class="badge">fallado ' + e.veces + ' veces</span>' : '') + '</div>' +
      '<p><b>Pregunta ' + x.it.n + '</b> · ' + U.esc(nombreCorto(x.p)) + '<br><span class="muted">Tema: ' + U.esc(x.it.t) + '</span></p>' +
      '<p><b>Elegiste:</b> ' + U.esc(e.elegida) + ' · <b>Clave:</b> ' + x.it.k + '</p>' +
      '<label class="field"><span>Tipo de error</span><select data-tipo-idx="' + e.idx + '">' + opt('', 'Sin clasificar', e.tipo || '') +
      Object.keys(TIPOS).map(function (t) { return opt(t, TIPOS[t], e.tipo || ''); }).join('') + '</select></label>' +
      '<label class="field"><span>¿Qué haré distinto?</span><textarea data-refl-idx="' + e.idx + '">' + U.esc(e.reflexion || '') + '</textarea></label>' +
      '<div class="row">' +
      (x.p.pdf ? '<a class="btn small" href="' + U.esc(x.p.pdf) + '" target="_blank" rel="noopener">📄 Cuadernillo</a>' : '') + '</div></div>';
  }
  window.Oficiales = { tarjetaError: tarjetaError, todas: todas, EJES: EJES };
})();
