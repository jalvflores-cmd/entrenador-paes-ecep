/*
 * Pantallas de la cuenta en la nube y panel docente.
 *  #/cuenta   entrar, crear cuenta, recuperar contraseña, datos de la cuenta, cursos del estudiante
 *  #/docente  cursos del profesor, código para unirse, avance y puntos débiles de cada estudiante y del curso
 * Se carga después de perfiles.js.
 */
(function () {
  var A = window.App, U = window.U, P = window.Perfiles, N = window.Nube;
  var inicio = N.iniciar();

  function recargarEn(hash) { location.hash = hash; location.reload(); }
  function fecha(ts) { return ts ? new Date(ts).toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'; }
  function hace(ts) {
    if (!ts) return 'sin actividad';
    var d = Math.floor((Date.now() - new Date(ts).getTime()) / 864e5);
    return d <= 0 ? 'hoy' : d === 1 ? 'ayer' : 'hace ' + d + ' días';
  }
  function mensaje(sel, txt, tipo) {
    var el = U.$(sel);
    if (el) el.innerHTML = txt ? '<div class="feedback ' + (tipo || 'bad') + '"><p>' + U.esc(txt) + '</p></div>' : '';
  }
  function ocupado(btn, si) { if (btn) { btn.disabled = si; btn.dataset.txt = btn.dataset.txt || btn.textContent; btn.textContent = si ? 'Un momento…' : btn.dataset.txt; } }

  /* ───────── Encabezado: estado de la nube y enlace al panel docente ───────── */
  var ICONO = { guardado: ['☁️', 'Avance guardado en la nube'], guardando: ['🔄', 'Guardando en la nube…'], pendiente: ['🔄', 'Cambios por guardar en la nube'], error: ['⚠️', 'No se pudo guardar en la nube: se reintentará. Tu avance está a salvo en este equipo.'] };
  function encabezado() {
    var p = P.activo;
    var el = U.$('#nube-estado');
    if (!el) {
      el = document.createElement('a');
      el.id = 'nube-estado'; el.className = 'nube-estado'; el.href = '#/cuenta';
      U.$('.topbar-inner').insertBefore(el, U.$('#perfil-btn') || U.$('#theme'));
    }
    var i = p && p.nube ? ICONO[N.estado] : null;
    el.style.display = i ? '' : 'none';
    if (i) { el.textContent = i[0]; el.title = i[1]; el.setAttribute('aria-label', i[1]); }
    var nav = U.$('.nav'), link = U.$('.nav a[data-r="docente"]');
    var profe = p && p.nube && p.rol === 'profesor';
    if (profe && !link && nav) {
      link = document.createElement('a'); link.href = '#/docente'; link.setAttribute('data-r', 'docente'); link.textContent = 'Docente';
      nav.insertBefore(link, nav.children[1] || null);
    } else if (!profe && link) link.remove();
  }
  N.alCambiar(encabezado);
  encabezado();

  inicio.then(function (res) {
    if (res.recargar) { recargarEn(/cuenta|access_token|code=/.test(location.hash + location.search) ? '#/cuenta' : location.hash || '#/inicio'); return; }
    encabezado();
    // Si llegó una copia más reciente desde otro equipo, se redibuja la vista (salvo en plena prueba o sesión).
    if (res.actualizado && !/sesion|simulacion|ensayo/.test(location.hash)) A.ir(location.hash || '#/inicio');
    if (res.sinSesion) U.toast('Tu sesión en la nube expiró: entra de nuevo para seguir sincronizando.');
  });

  /* ───────── #/cuenta ───────── */
  A.rutas.cuenta = function (params) {
    if (!N.configurada) {
      A.render('<div class="stack"><h1>Cuenta en la nube</h1><div class="card empty">La nube todavía no está configurada en esta versión. Puedes usar perfiles locales desde <a href="#/perfiles">Perfiles</a>.</div></div>');
      return;
    }
    var v = params.get('v');
    if (v === 'crear') return vistaCrear(params.get('rol'));
    if (v === 'recuperar') return vistaRecuperar();
    if (v === 'nueva-clave') return inicio.then(vistaNuevaClave);
    A.render('<div class="stack"><h1>Cuenta</h1><div class="card empty">Conectando con la nube…</div></div>');
    inicio.then(function () {
      if (!/^#\/cuenta/.test(location.hash) && location.hash) return;
      if (N.usuario) vistaCuenta(); else vistaEntrar();
    });
  };

  function vistaEntrar() {
    A.render('<div class="stack"><h1>Entrar con tu cuenta</h1><div class="card" style="max-width:520px">' +
      '<label class="field"><span>Correo</span><input id="c-correo" type="email" autocomplete="email" inputmode="email"></label>' +
      '<label class="field"><span>Contraseña</span><input id="c-clave" type="password" autocomplete="current-password"></label>' +
      '<div id="c-msg"></div>' +
      '<div class="row"><button class="btn primary" id="c-entrar">Entrar</button><a class="btn" href="#/cuenta?v=crear">Crear cuenta</a>' +
      '<span class="spacer"></span><a href="#/cuenta?v=recuperar">Olvidé mi contraseña</a></div></div>' +
      '<p class="muted">¿Prefieres no crear cuenta? Usa un <a href="#/perfiles">perfil solo en este equipo</a>.</p></div>');
    var go = function () {
      var b = U.$('#c-entrar'), correo = U.$('#c-correo').value.trim(), clave = U.$('#c-clave').value;
      if (!correo || !clave) { mensaje('#c-msg', 'Escribe tu correo y tu contraseña.'); return; }
      ocupado(b, true); mensaje('#c-msg', '');
      N.entrar(correo, clave).then(function () { recargarEn('#/cuenta'); })
        .catch(function (e) { ocupado(b, false); mensaje('#c-msg', e.message); });
    };
    U.$('#c-entrar').onclick = go;
    U.$('#c-clave').onkeydown = function (e) { if (e.key === 'Enter') go(); };
    U.$('#c-correo').focus();
  }

  function vistaCrear(rolPuerta) {
    var rol = rolPuerta === 'estudiante' || rolPuerta === 'profesor' ? rolPuerta : null;
    A.render('<div class="stack"><h1>Crear cuenta</h1><div class="card" style="max-width:720px">' +
      '<label class="field"><span>Nombre y apellido</span><input id="c-nombre" maxlength="80" autocomplete="name" placeholder="Así te verá tu profesor"></label>' +
      '<label class="field"><span>Soy…</span></label><div class="tipo-opc">' +
      '<button type="button" class="card" data-rol="estudiante"><div class="emoji">🎓</div><h3>Estudiante</h3><p class="muted">Entrenador PAES y SIMCE. Puedes unirte al curso de tu profesor con un código.</p></button>' +
      '<button type="button" class="card" data-rol="profesor"><div class="emoji">🧑‍🏫</div><h3>Profesor o profesora</h3><p class="muted">Entrenador ECEP, y panel docente para crear cursos y ver el avance de tus estudiantes.</p></button></div>' +
      '<label class="field" style="margin-top:1rem"><span>Correo</span><input id="c-correo" type="email" autocomplete="email" inputmode="email"></label>' +
      '<label class="field"><span>Contraseña (mínimo 8 caracteres)</span><input id="c-clave" type="password" autocomplete="new-password" minlength="8"></label>' +
      '<div id="c-msg"></div>' +
      '<div class="row"><button class="btn primary" id="c-crear">Crear cuenta</button><a class="btn" href="#/cuenta">Ya tengo cuenta</a></div>' +
      '<p class="muted" style="margin-top:.8rem">Guardamos tu nombre, tu correo y tu avance en el entrenador. Si te unes a un curso, tu profesor verá tu nombre y tu avance.</p></div></div>');
    U.$$('[data-rol]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.rol === rol); b.setAttribute('aria-pressed', b.dataset.rol === rol);
      b.onclick = function () {
        rol = b.dataset.rol;
        U.$$('[data-rol]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      };
    });
    U.$('#c-crear').onclick = function () {
      var b = this, nombre = U.$('#c-nombre').value.trim(), correo = U.$('#c-correo').value.trim(), clave = U.$('#c-clave').value;
      if (!nombre) return mensaje('#c-msg', 'Escribe tu nombre.');
      if (!rol) return mensaje('#c-msg', 'Elige si eres estudiante o profesor.');
      if (!/^\S+@\S+\.\S+$/.test(correo)) return mensaje('#c-msg', 'Revisa tu correo.');
      if (clave.length < 8) return mensaje('#c-msg', 'La contraseña debe tener al menos 8 caracteres.');
      ocupado(b, true); mensaje('#c-msg', '');
      N.registrarse({ nombre: nombre, correo: correo, clave: clave, rol: rol }).then(function (r) {
        if (!r.confirmar) { recargarEn('#/cuenta'); return; }
        A.render('<div class="stack"><h1>Revisa tu correo</h1><div class="card"><p>Te enviamos un enlace a <b>' + U.esc(correo) + '</b> para confirmar tu cuenta. Ábrelo desde este mismo equipo y entrarás automáticamente.</p>' +
          '<p class="muted">Si no llega en unos minutos, revisa la carpeta de spam.</p><a class="btn" href="#/cuenta">Ya lo confirmé: entrar</a></div></div>');
      }).catch(function (e) { ocupado(b, false); mensaje('#c-msg', e.message); });
    };
  }

  function vistaRecuperar() {
    A.render('<div class="stack"><h1>Recuperar contraseña</h1><div class="card" style="max-width:520px">' +
      '<label class="field"><span>Correo de tu cuenta</span><input id="c-correo" type="email" autocomplete="email"></label><div id="c-msg"></div>' +
      '<div class="row"><button class="btn primary" id="c-env">Enviarme un enlace</button><a class="btn" href="#/cuenta">Volver</a></div></div></div>');
    U.$('#c-env').onclick = function () {
      var b = this, correo = U.$('#c-correo').value.trim();
      if (!correo) return mensaje('#c-msg', 'Escribe tu correo.');
      ocupado(b, true);
      N.recuperar(correo).then(function () { ocupado(b, false); mensaje('#c-msg', 'Listo: si el correo tiene cuenta, te llegará un enlace para elegir una contraseña nueva.', 'ok'); })
        .catch(function (e) { ocupado(b, false); mensaje('#c-msg', e.message); });
    };
  }

  function vistaNuevaClave() {
    A.render('<div class="stack"><h1>Elige una contraseña nueva</h1><div class="card" style="max-width:520px">' +
      '<label class="field"><span>Contraseña nueva (mínimo 8 caracteres)</span><input id="c-clave" type="password" autocomplete="new-password"></label><div id="c-msg"></div>' +
      '<button class="btn primary" id="c-ok">Guardar contraseña</button></div></div>');
    U.$('#c-ok').onclick = function () {
      var b = this, clave = U.$('#c-clave').value;
      if (clave.length < 8) return mensaje('#c-msg', 'La contraseña debe tener al menos 8 caracteres.');
      ocupado(b, true);
      N.nuevaClave(clave).then(function () { U.toast('Contraseña actualizada'); recargarEn('#/cuenta'); })
        .catch(function (e) { ocupado(b, false); mensaje('#c-msg', e.message); });
    };
  }

  function vistaCuenta() {
    var c = N.cuenta || {}, profe = c.rol === 'profesor';
    var locales = P.lista.filter(function (x) { return !x.nube && Store.tieneDatos(Store.leerPerfil(x.id)); });
    A.render('<div class="stack"><h1>Mi cuenta</h1>' +
      '<div class="card"><div class="row"><div><h2 style="margin:0">' + (profe ? '🧑‍🏫 ' : '🎓 ') + U.esc(c.nombre || '') + '</h2>' +
      '<p class="muted" style="margin:0">' + U.esc(N.usuario.email || '') + ' · ' + (profe ? 'Profesor/a' : 'Estudiante') + '</p></div><span class="spacer"></span>' +
      '<span id="c-sync" class="muted"></span><button class="btn small" id="c-sincronizar">Sincronizar ahora</button></div>' +
      '<p class="muted" style="margin-top:.8rem">Tu avance se guarda en este equipo y en la nube. Puedes entrar desde cualquier computador o celular con tu correo y contraseña.</p>' +
      (profe ? '<div class="row"><a class="btn primary" href="#/docente">Ir al panel docente</a></div>' : '') + '</div>' +
      (locales.length ? '<div class="card"><h2>¿Traer el avance de este equipo?</h2><p class="muted">Estos perfiles tienen avance guardado solo en este navegador. Puedes copiar uno a tu cuenta (reemplaza lo que hay en tu cuenta).</p>' +
        locales.map(function (x) {
          var e = Store.leerPerfil(x.id);
          return '<div class="row" style="margin:.4rem 0"><span>' + U.esc(x.nombre) + ' <small class="muted">· ' + Object.keys(e.items || {}).length + ' preguntas trabajadas · ' + (e.sims || []).length + ' simulación(es)</small></span><span class="spacer"></span>' +
            '<button class="btn small" data-traer="' + x.id + '">Copiar a mi cuenta</button></div>';
        }).join('') + '<div id="c-traer"></div></div>' : '') +
      (profe ? '' : '<div class="card"><h2>Mis cursos</h2><div id="c-cursos" class="muted">Cargando…</div>' +
        '<label class="field" style="margin-top:1rem"><span>Unirme a un curso con el código que me dio mi profesor</span><div class="row"><input id="c-codigo" maxlength="8" placeholder="Ej.: 7F3A2C" style="text-transform:uppercase;max-width:12rem">' +
        '<button class="btn primary" id="c-unirme">Unirme</button></div></label><div id="c-msg"></div></div>') +
      '<div class="card"><h2>Ajustes</h2><label class="field"><span>Nombre</span><div class="row"><input id="c-nombre" maxlength="80" value="' + U.esc(c.nombre || '') + '" style="max-width:24rem"><button class="btn small" id="c-guardar-nombre">Guardar</button></div></label>' +
      '<div class="row">' + (profe ? '<a class="btn" href="#/perfiles?v=editar-tipo">Cambiar de entrenador (ECEP o el de mis estudiantes)</a>'
        : P.activo && P.activo.tipo === 'ecep' ? '<a class="btn" href="#/perfiles?v=editar-tipo">Volver al entrenador de estudiantes</a>' : '') + '<span class="spacer"></span><button class="btn ghost" id="c-salir">Cerrar sesión</button></div>' +
      '<p class="muted">Al cerrar sesión se borra la copia de este equipo; tu avance queda en la nube.</p></div></div>');

    var sync = function () { var i = ICONO[N.estado]; var el = U.$('#c-sync'); if (el) el.textContent = i ? i[0] + ' ' + i[1] : ''; };
    sync(); N.alCambiar(sync);
    U.$('#c-sincronizar').onclick = function () {
      N.sincronizar().then(function (cambio) { U.toast(cambio ? 'Se trajo tu avance más reciente' : 'Todo sincronizado'); if (cambio) A.ir('#/cuenta'); });
    };
    U.$('#c-guardar-nombre').onclick = function () {
      var n = U.$('#c-nombre').value.trim(); if (!n) return;
      N.editarNombre(n).then(function () { P.vincularNube(N.usuario.id, n, c.rol, N.usuario.email); U.toast('Nombre actualizado'); A.ir('#/cuenta'); })
        .catch(function (e) { U.toast(e.message); });
    };
    U.$('#c-salir').onclick = function () { N.salir().then(function () { recargarEn('#/perfiles'); }); };
    U.$$('[data-traer]').forEach(function (b) {
      b.onclick = function () {
        var e = Store.leerPerfil(b.dataset.traer);
        e._ts = Date.now();
        Store.reemplazar(e);
        Store.guardar();
        N.subirAhora().then(function () { U.toast('Avance copiado a tu cuenta'); A.ir('#/progreso'); });
      };
    });
    if (!profe) cursosEstudiante();
  }

  function cursosEstudiante() {
    var pintar = function () {
      N.misCursos().then(function (cs) {
        U.$('#c-cursos').innerHTML = cs.length ? '<ul class="refuerzo">' + cs.map(function (k) {
          return '<li><span class="n ok">✔</span><div class="txt"><b>' + U.esc(k.nombre) + '</b><br><small class="muted">Tu profesor ve tu avance en este curso.</small></div>' +
            '<button class="btn small ghost" data-salir-curso="' + k.id + '">Salir</button></li>';
        }).join('') + '</ul>' : 'Aún no estás en ningún curso.';
        U.$$('[data-salir-curso]').forEach(function (b) {
          b.onclick = function () { N.salirCurso(b.dataset.salirCurso).then(pintar).catch(function (e) { U.toast(e.message); }); };
        });
      }).catch(function (e) { U.$('#c-cursos').textContent = e.message; });
    };
    pintar();
    U.$('#c-unirme').onclick = function () {
      var b = this, cod = U.$('#c-codigo').value.trim().toUpperCase();
      if (!cod) return mensaje('#c-msg', 'Escribe el código del curso.');
      ocupado(b, true);
      N.unirse(cod).then(function (k) {
        ocupado(b, false); U.$('#c-codigo').value = '';
        mensaje('#c-msg', 'Te uniste a «' + (k && k.nombre) + '».', 'ok');
        N.subirAhora(); pintar();
      }).catch(function (e) { ocupado(b, false); mensaje('#c-msg', /No existe/.test(e.message) ? 'No existe un curso con ese código. Revísalo con tu profesor.' : e.message); });
    };
  }

  /* ───────── #/docente ───────── */
  A.rutas.docente = function (params) {
    A.render('<div class="stack"><h1>Panel docente</h1><div class="card empty">Cargando…</div></div>');
    inicio.then(function () {
      if (!/^#\/docente/.test(location.hash)) return;
      if (!N.usuario) { A.render('<div class="stack"><h1>Panel docente</h1><div class="card empty">Entra con tu cuenta de profesor para ver tus cursos. <a href="#/cuenta">Entrar</a></div></div>'); return; }
      if (!N.cuenta || N.cuenta.rol !== 'profesor') { A.render('<div class="stack"><h1>Panel docente</h1><div class="card empty">El panel docente es para cuentas de profesor.</div></div>'); return; }
      var cid = params.get('c'), eid = params.get('e');
      N.misCursos().then(function (cursos) {
        var curso = cursos.find(function (k) { return k.id === cid; });
        if (curso && eid) return vistaEstudiante(curso, eid);
        if (curso) return vistaCurso(curso);
        vistaCursos(cursos);
      }).catch(function (e) { A.render('<div class="stack"><h1>Panel docente</h1><div class="card empty">' + U.esc(e.message) + '</div></div>'); });
    });
  };

  function vistaCursos(cursos) {
    A.render('<div class="stack"><h1>Panel docente</h1>' +
      '<p class="muted">Crea un curso, comparte su código con tus estudiantes y sigue su avance: resultados de ensayos, actividad y los temas más débiles de cada uno y del curso.</p>' +
      (cursos.length ? '<div class="grid grid-3">' + cursos.map(function (k) {
        return '<a class="card link" href="#/docente?c=' + k.id + '"><div class="emoji">' + (k.tipo === 'ecep' ? '🧑‍🏫' : '🎓') + '</div><h3>' + U.esc(k.nombre) + '</h3>' +
          '<p class="muted">' + (k.tipo === 'ecep' ? 'ECEP' : 'PAES') + ' · código <b>' + U.esc(k.codigo) + '</b></p></a>';
      }).join('') + '</div>' : '<div class="card empty">Todavía no tienes cursos.</div>') +
      '<div class="card"><h2>Nuevo curso</h2><div class="row"><input id="d-nombre" maxlength="80" placeholder="Ej.: 4° medio A · PAES M1" style="flex:1;min-width:14rem">' +
      '<select id="d-tipo"><option value="paes">Estudiantes (PAES)</option><option value="ecep">Profesores (ECEP)</option></select>' +
      '<button class="btn primary" id="d-crear">Crear curso</button></div><div id="d-msg"></div></div></div>');
    U.$('#d-crear').onclick = function () {
      var b = this, n = U.$('#d-nombre').value.trim();
      if (!n) return mensaje('#d-msg', 'Escribe el nombre del curso.');
      ocupado(b, true);
      N.crearCurso(n, U.$('#d-tipo').value).then(function (k) { A.ir('#/docente?c=' + k.id); })
        .catch(function (e) { ocupado(b, false); mensaje('#d-msg', e.message); });
    };
  }

  /* Porcentaje de acierto de un resumen */
  function acierto(r) { return r && r.respuestas ? r.correctas / r.respuestas : null; }
  function ultimaSim(r) { return r && r.sims && r.sims.length ? r.sims[r.sims.length - 1] : null; }
  function temaMasDebil(r) {
    if (!r || !r.porSub) return null;
    var mejor = null;
    Object.keys(r.porSub).forEach(function (s) {
      var v = r.porSub[s]; if (v[1] < 3 || !A.SUBEJES[s]) return;
      var x = v[0] / v[1];
      if (!mejor || x < mejor.v) mejor = { s: s, v: x };
    });
    return mejor;
  }

  function vistaCurso(curso) {
    A.render('<div class="stack"><p><a href="#/docente">← Mis cursos</a></p><h1>' + U.esc(curso.nombre) + '</h1><div class="card empty">Cargando estudiantes…</div></div>');
    N.estudiantes(curso.id).then(function (est) {
      var conDatos = est.filter(function (x) { return x.resumen && x.resumen.respuestas; });
      var agg = {};
      conDatos.forEach(function (x) {
        Object.keys(x.resumen.porSub || {}).forEach(function (s) {
          var v = x.resumen.porSub[s]; agg[s] = agg[s] || [0, 0]; agg[s][0] += v[0]; agg[s][1] += v[1];
        });
      });
      var activos7 = est.filter(function (x) { return x.resumen && x.resumen.semana > 0; }).length;
      var accs = conDatos.map(function (x) { return acierto(x.resumen); }).filter(function (v) { return v != null; });
      var prom = accs.length ? accs.reduce(function (a, b) { return a + b; }, 0) / accs.length : null;
      var refuerzo = Object.keys(agg).length ? A.puntosReforzar(agg, null, { ajeno: true })
        .replace('<h2>Puntos a reforzar</h2>', '<h2>Temas más débiles del curso</h2>')
        .replace('en esta evaluación', 'sumando las respuestas de todo el curso') : '';
      A.render('<div class="stack"><p><a href="#/docente">← Mis cursos</a></p>' +
        '<div class="row"><h1 style="margin:0">' + U.esc(curso.nombre) + '</h1><span class="badge">' + (curso.tipo === 'ecep' ? 'ECEP' : 'PAES') + '</span></div>' +
        '<div class="card callout"><p style="margin:0">Código para unirse: <b style="font-size:1.4rem;letter-spacing:.1em">' + U.esc(curso.codigo) + '</b></p>' +
        '<p class="muted" style="margin:.3rem 0 0">Cada estudiante crea su cuenta en <b>' + U.esc(location.origin + location.pathname) + '</b>, entra a «Mi cuenta» y escribe este código en «Unirme a un curso».</p></div>' +
        '<div class="grid grid-4">' + A.kpi(est.length, 'estudiantes inscritos') + A.kpi(activos7, 'practicaron en los últimos 7 días') +
        A.kpi(U.pct(prom), 'acierto promedio') + A.kpi(conDatos.reduce(function (s, x) { return s + (x.resumen.sims || []).length; }, 0), 'ensayos y simulaciones') + '</div>' +
        refuerzo +
        '<div class="card"><div class="row"><h2 style="margin:0">Estudiantes</h2><span class="spacer"></span>' + (est.length ? '<button class="btn small" id="d-csv">⬇️ Descargar planilla (CSV)</button>' : '') + '</div>' +
        (est.length ? '<div class="table-wrap"><table class="simple"><tr><th>Nombre</th><th>Última actividad</th><th>Respuestas (7 días)</th><th>Acierto</th><th>Último ensayo</th><th>Tema más débil</th></tr>' +
          est.map(function (x) {
            var r = x.resumen, u = ultimaSim(r), t = temaMasDebil(r);
            return '<tr><td><a href="#/docente?c=' + curso.id + '&e=' + x.id + '">' + U.esc(x.nombre) + '</a></td><td>' + hace(r && r.ultima) + '</td>' +
              '<td>' + (r ? r.respuestas + ' (' + (r.semana || 0) + ')' : '—') + '</td><td>' + U.pct(acierto(r)) + '</td>' +
              '<td>' + (u ? U.pct(u.c / u.n) + ' <small class="muted">' + (u.tipo === 'ECEP' ? 'ECEP' : 'PAES ' + u.tipo) + '</small>' : '—') + '</td>' +
              '<td>' + (t ? U.esc(A.SUBEJES[t.s].nombre) + ' <small class="muted">' + U.pct(t.v) + '</small>' : '—') + '</td></tr>';
          }).join('') + '</table></div>' : '<p class="muted">Aún no se une nadie. Comparte el código de arriba.</p>') + '</div>' +
        '<details class="block"><summary>Opciones del curso</summary><div class="row" style="margin-top:.6rem"><input id="d-renombrar" value="' + U.esc(curso.nombre) + '" maxlength="80" style="flex:1;min-width:12rem"><button class="btn small" id="d-ren">Renombrar</button>' +
        '<span class="spacer"></span><button class="btn small ghost" id="d-borrar">Eliminar curso</button></div><div id="d-confirm"></div></details></div>');
      var csv = U.$('#d-csv');
      if (csv) csv.onclick = function () { descargarCSV(curso, est); };
      U.$('#d-ren').onclick = function () {
        var n = U.$('#d-renombrar').value.trim(); if (!n) return;
        N.renombrarCurso(curso.id, n).then(function () { U.toast('Curso renombrado'); A.ir('#/docente?c=' + curso.id + '&r=' + Date.now()); });
      };
      U.$('#d-borrar').onclick = function () {
        U.$('#d-confirm').innerHTML = '<div class="feedback bad"><p>¿Eliminar «' + U.esc(curso.nombre) + '»? Los estudiantes conservan su avance, pero dejarás de verlo.</p><button class="btn small" id="d-no">Cancelar</button> <button class="btn small primary" id="d-si">Sí, eliminar</button></div>';
        U.$('#d-no').onclick = function () { U.$('#d-confirm').innerHTML = ''; };
        U.$('#d-si').onclick = function () { N.borrarCurso(curso.id).then(function () { A.ir('#/docente'); }); };
      };
    }).catch(function (e) { U.toast(e.message); });
  }

  function descargarCSV(curso, est) {
    var filas = [['Nombre', 'Última actividad', 'Respuestas', 'Respuestas últimos 7 días', 'Acierto %', 'Ensayos', 'Último ensayo %', 'Tema más débil', 'Errores pendientes']];
    est.forEach(function (x) {
      var r = x.resumen || {}, u = ultimaSim(r), t = temaMasDebil(r);
      filas.push([x.nombre, r.ultima ? new Date(r.ultima).toLocaleDateString('es-CL') : '', r.respuestas || 0, r.semana || 0,
        acierto(r) == null ? '' : Math.round(acierto(r) * 100), (r.sims || []).length, u ? Math.round(u.c / u.n * 100) : '',
        t ? A.SUBEJES[t.s].nombre : '', r.errores || 0]);
    });
    var txt = '﻿' + filas.map(function (f) { return f.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(';'); }).join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' }));
    a.download = curso.nombre.normalize('NFD').replace(/[^\w]+/g, '-').toLowerCase() + '-' + Store.hoy() + '.csv';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  function vistaEstudiante(curso, eid) {
    N.estudiantes(curso.id).then(function (est) {
      var x = est.find(function (y) { return y.id === eid; });
      if (!x) { A.ir('#/docente?c=' + curso.id); return; }
      var r = x.resumen || {};
      var sims = (r.sims || []).map(function (s) { return { ts: s.ts, tipo: s.tipo, correctas: s.c, total: s.n, seg: s.seg, porSub: s.porSub }; });
      var u = sims[sims.length - 1], prev = null;
      if (u) for (var i = sims.length - 2; i >= 0; i--) if (sims[i].tipo === u.tipo) { prev = sims[i]; break; }
      var semanas = Object.keys(r.semanas || {}).sort().slice(-12);
      var html = '<div class="stack"><p><a href="#/docente?c=' + curso.id + '">← ' + U.esc(curso.nombre) + '</a></p><h1>' + U.esc(x.nombre) + '</h1>' +
        '<div class="grid grid-4">' + A.kpi(r.respuestas || 0, 'respuestas registradas') + A.kpi(U.pct(acierto(r)), 'de acierto global') +
        A.kpi(hace(r.ultima), 'última actividad') + A.kpi(r.errores || 0, 'errores por superar') + '</div>';
      if (!r.respuestas && !sims.length) html += '<div class="card empty">Este estudiante todavía no registra avance.</div>';
      if (u && u.porSub) {
        html += A.puntosReforzar(u.porSub, prev && prev.porSub, { ajeno: true })
          .replace('<h2>Puntos a reforzar</h2>', '<h2>Puntos a reforzar en su último ' + (u.tipo === 'ECEP' ? 'ECEP' : 'ensayo PAES ' + u.tipo) + ' (' + fecha(u.ts) + ')</h2>');
      }
      if (sims.length) html += '<div class="card"><h2>Resultados de sus ensayos y simulaciones</h2>' + A.graficoSims(sims) + '</div>';
      if (semanas.length) {
        var et = semanas.map(function (k) { var p = k.split('-'); return A.fechaCorta(new Date(p[0], p[1] - 1, p[2])); });
        html += '<div class="card"><h2>Acierto semanal</h2>' + Graficos.linea([{ nombre: 'Acierto', slot: 1, puntos: semanas.map(function (k, j) {
          var v = r.semanas[k]; return v && v[1] ? { x: j, y: v[0] / v[1], tip: 'Semana del ' + et[j] + '\n' + v[0] + ' de ' + v[1] + ' correctas' } : null;
        }).filter(Boolean) }], { ancho: 980, alto: 220, etiquetas: et, titulo: 'Acierto semanal' }) + '</div>';
      }
      if (r.porSub && Object.keys(r.porSub).length) {
        var filtrado = {};
        Object.keys(r.porSub).forEach(function (s) { if (r.porSub[s][1] >= 3) filtrado[s] = r.porSub[s]; });
        if (Object.keys(filtrado).length) html += A.puntosReforzar(filtrado, null, { ajeno: true }).replace('<h2>Puntos a reforzar</h2>', '<h2>Temas a reforzar (todas sus respuestas)</h2>')
          .replace('en esta evaluación', 'considerando todas sus respuestas');
      }
      html += '<div class="row"><span class="spacer"></span><button class="btn small ghost" id="d-quitar">Quitar del curso</button></div><div id="d-confirm"></div></div>';
      A.render(html);
      U.$('#d-quitar').onclick = function () {
        U.$('#d-confirm').innerHTML = '<div class="feedback bad"><p>¿Quitar a ' + U.esc(x.nombre) + ' de «' + U.esc(curso.nombre) + '»? Conserva su avance, pero dejarás de verlo.</p><button class="btn small" id="d-no">Cancelar</button> <button class="btn small primary" id="d-si">Sí, quitar</button></div>';
        U.$('#d-no').onclick = function () { U.$('#d-confirm').innerHTML = ''; };
        U.$('#d-si').onclick = function () { N.quitarEstudiante(curso.id, x.id).then(function () { A.ir('#/docente?c=' + curso.id); }); };
      };
    }).catch(function (e) { U.toast(e.message); });
  }
})();
