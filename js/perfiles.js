/*
 * Perfiles de acceso: «¿Quién va a entrenar?».
 * Cada perfil elige su entrenador (PAES y SIMCE para estudiantes, ECEP para profesores) y puede tener un PIN.
 * Al cambiar de perfil se recarga la página para que el banco, el temario y el progreso sean los del perfil.
 * Se carga después de app.js.
 */
(function () {
  var A = window.App, U = window.U, P = window.Perfiles;
  var E = window.ENTRENADORES;
  var TIPOS = {
    paes: { icono: '🎓', titulo: 'Soy estudiante', sub: E.paes.nombre, desc: 'PAES completa para enseñanza media, con las pruebas oficiales del DEMRE y ensayos cronometrados. SIMCE y DIA de 2° a 8° básico, dentro de Notalia.' },
    ecep: { icono: '🧑‍🏫', titulo: 'Soy profesor o profesora', sub: E.ecep.nombre, desc: 'Evaluación de Conocimientos Específicos y Pedagógicos: 40 disciplinas con el temario 2026 y las pruebas 2017–2024 del CPEIP. La disciplina se elige en el inicio.' }
  };

  /* Asignatura con la que entrena el perfil (se elige tocándola en el catálogo del inicio). */
  function nombreAsig(p) {
    var a = (window.ENTRENADOR_ASIGNATURAS || {})[p.asig];
    if (a && a.modo === p.tipo) return a.nombre;
    return p.tipo === 'ecep' ? 'ECEP Matemática Media' : 'PAES Matemática M1 y M2';
  }

  /* Puerta por la que se entró (#/estudiantes o #/profesores) cuando todavía no hay perfil en uso. */
  var puerta = null;

  /* Encabezado: nombre del entrenador, perfil activo y nombres de las secciones según el modo. */
  function encabezado() {
    var p = P.activo, paes = P.modo === 'paes';
    var tipo = p && P.listo() ? p.tipo : puerta;
    var brand = U.$('.brand');
    if (brand) brand.innerHTML = '📐 <span>Entrenador</span><b class="full">&nbsp;' + (tipo ? E[tipo].marca : 'Notalia') + '</b>';
    document.title = tipo ? E[tipo].nombre : E.sitio;
    var sim = U.$('.nav a[data-r="simulacion"]'); if (sim) sim.textContent = paes ? 'Ensayo' : 'Simulación';
    var prog = U.$('.nav a[data-r="progreso"]'); if (prog) prog.textContent = 'Mi avance';
    var tem = U.$('.nav a[data-r="curriculo"]'); if (tem) tem.textContent = paes ? 'Ejes' : 'Temario';
    var jue = U.$('.nav a[data-r="juegos"]'); if (jue) jue.style.display = A && A.ES_MAT === false ? 'none' : ''; // los juegos son de Matemática
    var nav = U.$('.nav'); if (nav) nav.style.visibility = P.listo() ? '' : 'hidden';
    var btn = U.$('#perfil-btn');
    if (!btn) {
      btn = document.createElement('a');
      btn.id = 'perfil-btn'; btn.className = 'perfil-btn'; btn.href = '#/perfiles';
      U.$('.topbar-inner').insertBefore(btn, U.$('#theme'));
    }
    btn.innerHTML = p && P.listo() ? TIPOS[p.tipo].icono + '<span class="nm"> ' + U.esc(p.nombre) + '</span>' : '👤<span class="nm"> Perfiles</span>';
    btn.title = 'Cambiar de perfil';
  }

  function recargarEn(hash) {
    location.hash = hash;
    location.reload();
  }

  function tarjetaPerfil(p) {
    var t = TIPOS[p.tipo];
    var activo = P.activo && P.activo.id === p.id && P.listo();
    return '<button type="button" class="card perfil' + (activo ? ' activo' : '') + '" data-entrar="' + p.id + '">' +
      '<div class="avatar">' + t.icono + '</div><h3>' + U.esc(p.nombre) + '</h3><p class="muted">' + nombreAsig(p) + (p.nube ? ' · ☁️ cuenta en la nube' : p.pin ? ' · 🔒 con PIN' : ' · solo este equipo') + '</p>' +
      (activo ? '<span class="badge" style="color:var(--ok)">✔ en uso</span>' : '') + '</button>';
  }

  /* fijo: el tipo viene de la puerta (estudiantes o profesores) y no se vuelve a preguntar. */
  function formulario(datos, fijo) {
    datos = datos || { nombre: '', tipo: null };
    return '<label class="field"><span>Nombre</span><input id="pf-nombre" maxlength="40" placeholder="Ej.: Camila o Prof. Rojas" value="' + U.esc(datos.nombre) + '"></label>' +
      (fijo ? '' : '<label class="field"><span>¿Quién eres?</span></label><div class="tipo-opc">' +
      Object.keys(TIPOS).map(function (k) {
        var t = TIPOS[k];
        return '<button type="button" class="card' + (datos.tipo === k ? ' on' : '') + '" data-tipo-perfil="' + k + '" aria-pressed="' + (datos.tipo === k) + '">' +
          '<div class="emoji">' + t.icono + '</div><h3>' + t.titulo + '</h3><p><b>' + t.sub + '</b></p><p class="muted">' + t.desc + '</p></button>';
      }).join('') + '</div>') +
      '<label class="field" style="margin-top:1rem"><span>PIN de 4 dígitos (opcional)</span><input id="pf-pin" class="pin-input" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" autocomplete="off" placeholder="····"></label>' +
      '<p class="muted">El PIN evita que otra persona que usa este mismo equipo entre a tu perfil. No es una contraseña segura: no lo reutilices de otra cuenta.</p>';
  }

  function activarFormulario(estado) {
    U.$$('[data-tipo-perfil]').forEach(function (b) {
      b.onclick = function () {
        estado.tipo = b.dataset.tipoPerfil;
        U.$$('[data-tipo-perfil]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      };
    });
  }
  function leerFormulario(estado, pinObligatorio) {
    var nombre = U.$('#pf-nombre').value.trim();
    var pin = U.$('#pf-pin').value.trim();
    if (!nombre) { U.toast('Escribe un nombre para el perfil'); return null; }
    if (!estado.tipo) { U.toast('Elige si eres estudiante o profesor(a)'); return null; }
    if (pin && !/^\d{4}$/.test(pin)) { U.toast('El PIN debe tener 4 dígitos'); return null; }
    if (pinObligatorio && !pin) return { nombre: nombre, tipo: estado.tipo };
    return { nombre: nombre, tipo: estado.tipo, pin: pin };
  }

  function hayCuentas() { return window.Nube && Nube.configurada; }
  function activarTarjetas() {
    U.$$('[data-entrar]').forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.entrar, p = P.lista.find(function (x) { return x.id === id; });
        if (P.activo && P.activo.id === id && P.listo()) { A.ir('#/inicio'); return; }
        if (p.nube) { P.entrar(id); recargarEn('#/cuenta'); return; }
        if (p.pin) { A.ir('#/perfiles?v=pin&id=' + id); return; }
        P.entrar(id);
        recargarEn('#/inicio');
      };
    });
  }

  /* Portada sin perfil: dos puertas, una por público. */
  function vistaPuertas() {
    A.render('<div class="stack"><h1>' + (P.lista.length ? '¿Para quién es el perfil nuevo?' : 'Bienvenido al ' + E.sitio) + '</h1>' +
      '<p class="muted">Hay un entrenador para estudiantes y otro para profesores. Cada uno tiene sus propias pruebas.</p><div class="tipo-opc">' +
      ['paes', 'ecep'].map(function (k) {
        var t = TIPOS[k];
        return '<a class="card link" href="#/' + E[k].ruta + '"><div class="emoji">' + t.icono + '</div><h3>' + t.titulo + '</h3><p><b>' + t.sub + '</b></p><p class="muted">' + t.desc + '</p></a>';
      }).join('') + '</div>' +
      (P.lista.length ? '<div class="row"><a class="btn" href="#/perfiles">Volver</a></div>' : hayCuentas() ? '<p class="muted">¿Ya tienes cuenta? <a href="#/cuenta">Entrar</a></p>' : '') + '</div>');
  }

  /* #/estudiantes y #/profesores: entrada directa a cada entrenador (sirven como enlace para compartir). */
  function vistaPuerta(tipo) {
    if (P.activo && P.listo() && P.activo.tipo === tipo) { A.ir('#/inicio'); return; }
    puerta = tipo;
    encabezado();
    var mios = P.lista.filter(function (p) { return p.tipo === tipo; });
    var otro = tipo === 'paes' ? 'ecep' : 'paes', rol = tipo === 'paes' ? 'estudiante' : 'profesor';
    A.render('<div class="stack"><h1>' + E[tipo].nombre + '</h1><p class="muted">' + TIPOS[tipo].desc + '</p>' +
      (mios.length ? '<div class="perfiles">' + mios.map(tarjetaPerfil).join('') + '</div>' : '') +
      '<div class="card"><h2>' + (mios.length ? '¿Eres otra persona?' : 'Comenzar') + '</h2>' +
      (hayCuentas() ? '<p>Con una cuenta tu avance se guarda en la nube y lo ves desde cualquier equipo. ' + (tipo === 'paes' ? 'Tu profesor puede seguir tu progreso si te unes a su curso.' : 'También puedes crear cursos y seguir el avance de tus estudiantes.') + '</p>' +
        '<div class="row"><a class="btn primary" href="#/cuenta?v=crear&rol=' + rol + '">Crear cuenta</a><a class="btn" href="#/cuenta">Ya tengo cuenta</a><a class="btn ghost" href="#/perfiles?v=nuevo&tipo=' + tipo + '">Usar sin cuenta</a></div>'
        : '<div class="row"><a class="btn primary" href="#/perfiles?v=nuevo&tipo=' + tipo + '">Crear perfil</a></div>') + '</div>' +
      A.catalogo(tipo) + (tipo === 'paes' ? A.tarjetaSimce() : '') +
      '<p class="muted">' + (tipo === 'paes' ? '¿Eres profesor o profesora?' : '¿Eres estudiante?') + ' <a href="#/' + E[otro].ruta + '">Ir al ' + E[otro].nombre + '</a></p></div>');
    activarTarjetas();
  }
  A.rutas.estudiantes = function () { vistaPuerta('paes'); };
  A.rutas.profesores = function () { vistaPuerta('ecep'); };

  A.rutas.perfiles = function (params) {
    var vista = params.get('v') || (P.lista.length ? 'lista' : 'nuevo');
    var tipoNuevo = params.get('tipo') === 'paes' || params.get('tipo') === 'ecep' ? params.get('tipo') : null;
    puerta = vista === 'nuevo' ? tipoNuevo : null;
    encabezado();
    if (vista === 'nuevo' && !tipoNuevo) { vistaPuertas(); return; }

    if (vista === 'nuevo') {
      var est = { nombre: '', tipo: tipoNuevo };
      A.render('<div class="stack"><h1>' + E[tipoNuevo].icono + ' ' + E[tipoNuevo].nombre + '</h1>' +
        '<p class="muted">Crea tu perfil para comenzar. Cada perfil guarda su propio avance, sus gráficos y sus temas a reforzar.</p>' +
        '<div class="card">' + formulario(est, true) +
        '<div class="row"><button class="btn primary" id="pf-crear">Crear perfil y comenzar</button>' +
        '<a class="btn" href="#/' + E[tipoNuevo].ruta + '">Volver</a></div></div>' +
        '<p class="muted">El avance se guarda solo en este navegador. Para continuar en otro equipo, exporta tu avance desde «Mi avance» e impórtalo allá.</p></div>');
      activarFormulario(est);
      U.$('#pf-crear').onclick = function () {
        var d = leerFormulario(est);
        if (!d) return;
        P.crear(d.nombre, d.tipo, d.pin);
        recargarEn('#/inicio');
      };
      return;
    }

    if (vista === 'pin') {
      var id = params.get('id');
      var p = P.lista.find(function (x) { return x.id === id; });
      if (!p) { A.ir('#/perfiles'); return; }
      A.render('<div class="stack"><h1>' + TIPOS[p.tipo].icono + ' ' + U.esc(p.nombre) + '</h1><div class="card">' +
        '<label class="field"><span>Ingresa tu PIN</span><input id="pf-pin" class="pin-input" inputmode="numeric" maxlength="4" autocomplete="off" autofocus></label>' +
        '<p id="pf-error" class="muted"></p>' +
        '<div class="row"><button class="btn primary" id="pf-ok">Entrar</button><a class="btn" href="#/perfiles">Volver</a></div></div></div>');
      var entrar = function () {
        if (P.entrar(id, U.$('#pf-pin').value.trim())) recargarEn('#/inicio');
        else { U.$('#pf-error').textContent = 'PIN incorrecto. Inténtalo de nuevo.'; U.$('#pf-pin').value = ''; U.$('#pf-pin').focus(); }
      };
      U.$('#pf-ok').onclick = entrar;
      U.$('#pf-pin').onkeydown = function (e) { if (e.key === 'Enter') entrar(); };
      U.$('#pf-pin').focus();
      return;
    }

    // Las cuentas de estudiante se quedan en su entrenador; los profesores pueden mirar el de sus estudiantes.
    if (vista === 'editar-tipo' && P.activo && P.activo.rol === 'estudiante' && P.activo.tipo === 'paes') { A.ir('#/cuenta'); return; }
    if (vista === 'editar-tipo' && P.activo && P.listo()) {
      var actual = P.activo;
      A.render('<div class="stack"><h1>¿Qué quieres entrenar?</h1><p class="muted">Tu avance se conserva al cambiar.</p><div class="tipo-opc">' +
        Object.keys(TIPOS).map(function (k) {
          var t = TIPOS[k];
          return '<button type="button" class="card' + (actual.tipo === k ? ' on' : '') + '" data-tipo-perfil="' + k + '"><div class="emoji">' + t.icono + '</div><h3>' + t.sub + '</h3><p class="muted">' + t.desc + '</p></button>';
        }).join('') + '</div><a class="btn" href="' + (actual.nube ? '#/cuenta' : '#/perfiles') + '">Volver</a></div>');
      U.$$('[data-tipo-perfil]').forEach(function (b) {
        b.onclick = function () { P.editar(actual.id, { tipo: b.dataset.tipoPerfil }); recargarEn('#/inicio'); };
      });
      return;
    }
    if (vista === 'editar' && P.activo && P.activo.nube) { A.ir('#/cuenta'); return; }
    if (vista === 'editar' && P.activo && P.listo()) {
      var act = P.activo, ed = { nombre: act.nombre, tipo: act.tipo };
      A.render('<div class="stack"><h1>Editar perfil</h1><div class="card">' + formulario(ed) +
        '<label class="field"><span><input type="checkbox" id="pf-quitar-pin"> Quitar el PIN</span></label>' +
        '<p class="muted">Deja el PIN en blanco para mantener el actual. Si cambias de entrenador, tu avance se conserva.</p>' +
        '<div class="row"><button class="btn primary" id="pf-guardar">Guardar</button><a class="btn" href="#/perfiles">Cancelar</a>' +
        '<span class="spacer"></span><button class="btn ghost" id="pf-borrar">Eliminar perfil</button></div><div id="pf-confirm"></div></div></div>');
      activarFormulario(ed);
      U.$('#pf-guardar').onclick = function () {
        var d = leerFormulario(ed, true);
        if (!d) return;
        if (U.$('#pf-quitar-pin').checked) d.pin = null;
        else if (!d.pin) delete d.pin;
        var recargar = d.tipo !== act.tipo;
        P.editar(act.id, d);
        if (recargar) recargarEn('#/inicio'); else { U.toast('Perfil actualizado'); encabezado(); A.ir('#/perfiles'); }
      };
      U.$('#pf-borrar').onclick = function () {
        U.$('#pf-confirm').innerHTML = '<div class="feedback bad"><p>¿Eliminar el perfil «' + U.esc(act.nombre) + '» y todo su avance? Esta acción no se puede deshacer. Si quieres conservarlo, primero exporta tu avance desde «Mi avance».</p>' +
          '<button class="btn small" id="pf-no">Cancelar</button> <button class="btn small primary" id="pf-si">Sí, eliminar</button></div>';
        U.$('#pf-no').onclick = function () { U.$('#pf-confirm').innerHTML = ''; };
        U.$('#pf-si').onclick = function () { P.eliminar(act.id); recargarEn('#/perfiles'); };
      };
      return;
    }

    // Lista de perfiles
    var hayNube = hayCuentas();
    var nubeActiva = P.lista.some(function (x) { return x.nube; });
    A.render('<div class="stack"><h1>¿Quién va a entrenar?</h1>' +
      (hayNube && !nubeActiva ? '<div class="card callout"><h2>☁️ Entra con tu cuenta</h2><p>Con una cuenta tu avance se guarda en la nube: lo ves desde cualquier computador o celular, y tu profesor puede seguir tu progreso si te unes a su curso.</p>' +
        '<div class="row"><a class="btn primary" href="#/cuenta">Entrar</a><a class="btn" href="#/cuenta?v=crear">Crear cuenta</a></div></div>' : '') +
      '<p class="muted">' + (hayNube ? 'O usa un perfil sin cuenta: su avance queda solo en este equipo.' : 'Elige tu perfil. Cada uno tiene su propio avance, sus gráficos y sus temas a reforzar.') + '</p>' +
      ['paes', 'ecep'].map(function (k) {
        var l = P.lista.filter(function (p) { return p.tipo === k; });
        return l.length ? '<h2>' + E[k].publico + ' <small class="muted">· ' + E[k].nombre + '</small></h2><div class="perfiles">' + l.map(tarjetaPerfil).join('') + '</div>' : '';
      }).join('') +
      '<div class="row"><a class="btn" href="#/perfiles?v=nuevo">➕ Nuevo perfil</a></div>' +
      (P.activo && P.listo() ? '<div class="row">' + (P.activo.nube ? '<a class="btn" href="#/cuenta">☁️ Mi cuenta</a>' : '<a class="btn" href="#/perfiles?v=editar">✏️ Editar mi perfil</a>') + '<button class="btn ghost" id="pf-salir">Cerrar sesión</button></div>' : '') +
      '<p class="muted">Los perfiles sin cuenta y su avance se guardan solo en este navegador.</p></div>');
    activarTarjetas();
    var s = U.$('#pf-salir');
    if (s) s.onclick = function () {
      if (P.activo && P.activo.nube && window.Nube) { Nube.salir().then(function () { recargarEn('#/perfiles'); }); return; }
      P.salir(); recargarEn('#/perfiles');
    };
  };

  encabezado();
})();
