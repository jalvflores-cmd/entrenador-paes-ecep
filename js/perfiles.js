/*
 * Perfiles de acceso: «¿Quién va a entrenar?».
 * Cada perfil elige su entrenador (PAES para estudiantes de media, ECEP para profesores) y puede tener un PIN.
 * Al cambiar de perfil se recarga la página para que el banco, el temario y el progreso sean los del perfil.
 * Se carga después de app.js.
 */
(function () {
  var A = window.App, U = window.U, P = window.Perfiles;
  var TIPOS = {
    paes: { icono: '🎓', titulo: 'Estudiante de enseñanza media', sub: 'Entrenador PAES-ECEP · todas las pruebas PAES', desc: 'Competencia Lectora, Matemática M1 y M2, Historia y Ciencias con las pruebas oficiales del DEMRE, ensayos cronometrados y temas por eje; la asignatura se elige en el inicio.' },
    ecep: { icono: '🧑‍🏫', titulo: 'Profesor o profesora', sub: 'Entrenador PAES-ECEP · ECEP de 8 disciplinas (Básica, Media y Parvularia)', desc: 'Temario ECEP 2026 completo y pruebas ECEP 2017–2024. Matemática incluye el dominio pedagógico y la PAES como banco; la asignatura se elige en el inicio.' }
  };

  /* Asignatura con la que entrena el perfil (se elige tocándola en el catálogo del inicio). */
  function nombreAsig(p) {
    var a = (window.ENTRENADOR_ASIGNATURAS || {})[p.asig];
    if (a && a.modo === p.tipo) return a.nombre;
    return p.tipo === 'ecep' ? 'ECEP Matemática Media' : 'PAES Matemática M1 y M2';
  }

  /* Encabezado: nombre del entrenador, perfil activo y nombres de las secciones según el modo. */
  function encabezado() {
    var p = P.activo, paes = P.modo === 'paes';
    var brand = U.$('.brand');
    if (brand) brand.innerHTML = '📐 <span>Entrenador</span><b class="full">&nbsp;' + 'PAES-ECEP' + '</b>';
    document.title = p ? (paes ? 'Entrenador PAES-ECEP · PAES' : 'Entrenador PAES-ECEP · ECEP') : 'Entrenador PAES-ECEP';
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
      '<div class="avatar">' + t.icono + '</div><h3>' + U.esc(p.nombre) + '</h3><p class="muted">' + 'Entrenador PAES-ECEP · ' + nombreAsig(p) + (p.nube ? ' · ☁️ cuenta en la nube' : p.pin ? ' · 🔒 con PIN' : ' · solo este equipo') + '</p>' +
      (activo ? '<span class="badge" style="color:var(--ok)">✔ en uso</span>' : '') + '</button>';
  }

  function formulario(datos) {
    datos = datos || { nombre: '', tipo: null };
    return '<label class="field"><span>Nombre</span><input id="pf-nombre" maxlength="40" placeholder="Ej.: Camila o Prof. Rojas" value="' + U.esc(datos.nombre) + '"></label>' +
      '<label class="field"><span>¿Para qué vas a entrenar?</span></label><div class="tipo-opc">' +
      Object.keys(TIPOS).map(function (k) {
        var t = TIPOS[k];
        return '<button type="button" class="card' + (datos.tipo === k ? ' on' : '') + '" data-tipo-perfil="' + k + '" aria-pressed="' + (datos.tipo === k) + '">' +
          '<div class="emoji">' + t.icono + '</div><h3>' + t.titulo + '</h3><p><b>' + t.sub + '</b></p><p class="muted">' + t.desc + '</p></button>';
      }).join('') + '</div>' +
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
    if (!estado.tipo) { U.toast('Elige si entrenarás la PAES o la ECEP'); return null; }
    if (pin && !/^\d{4}$/.test(pin)) { U.toast('El PIN debe tener 4 dígitos'); return null; }
    if (pinObligatorio && !pin) return { nombre: nombre, tipo: estado.tipo };
    return { nombre: nombre, tipo: estado.tipo, pin: pin };
  }

  A.rutas.perfiles = function (params) {
    encabezado();
    var vista = params.get('v') || (P.lista.length ? 'lista' : 'nuevo');

    if (vista === 'nuevo') {
      var est = { tipo: params.get('tipo') || null };
      A.render('<div class="stack"><h1>' + (P.lista.length ? 'Nuevo perfil' : 'Bienvenido al Entrenador PAES-ECEP') + '</h1>' +
        (P.lista.length ? '' : '<p class="muted">Crea tu perfil para comenzar. Cada perfil guarda su propio avance, sus gráficos y sus temas a reforzar.</p>') +
        '<div class="card">' + formulario(est) +
        '<div class="row"><button class="btn primary" id="pf-crear">Crear perfil y comenzar</button>' +
        (P.lista.length ? '<a class="btn" href="#/perfiles">Cancelar</a>' : '') + '</div></div>' +
        '<p class="muted">El avance se guarda solo en este navegador. Para continuar en otro equipo, exporta tu avance desde «Mi avance» e impórtalo allá.</p>' +
        (P.lista.length ? '' : '<details class="block"><summary>¿Qué pruebas tiene el Entrenador PAES-ECEP?</summary>' + A.catalogo('paes') + A.catalogo('ecep') + '</details>') + '</div>');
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
        '<p class="muted">Deja el PIN en blanco para mantener el actual. Si cambias de entrenador (PAES o ECEP), tu avance se conserva.</p>' +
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
    var hayNube = window.Nube && Nube.configurada;
    var nubeActiva = P.lista.some(function (x) { return x.nube; });
    A.render('<div class="stack"><h1>¿Quién va a entrenar?</h1>' +
      (hayNube && !nubeActiva ? '<div class="card callout"><h2>☁️ Entra con tu cuenta</h2><p>Con una cuenta tu avance se guarda en la nube: lo ves desde cualquier computador o celular, y tu profesor puede seguir tu progreso si te unes a su curso.</p>' +
        '<div class="row"><a class="btn primary" href="#/cuenta">Entrar</a><a class="btn" href="#/cuenta?v=crear">Crear cuenta</a></div></div>' : '') +
      '<p class="muted">' + (hayNube ? 'O usa un perfil sin cuenta: su avance queda solo en este equipo.' : 'Elige tu perfil. Cada uno tiene su propio avance, sus gráficos y sus temas a reforzar.') + '</p>' +
      '<div class="perfiles">' + P.lista.map(tarjetaPerfil).join('') +
      '<a class="card perfil link" href="#/perfiles?v=nuevo"><div class="avatar">➕</div><h3>Nuevo perfil</h3><p class="muted">Estudiante (PAES) o profesor (ECEP)</p></a></div>' +
      (P.activo && P.listo() ? '<div class="row">' + (P.activo.nube ? '<a class="btn" href="#/cuenta">☁️ Mi cuenta</a>' : '<a class="btn" href="#/perfiles?v=editar">✏️ Editar mi perfil</a>') + '<button class="btn ghost" id="pf-salir">Cerrar sesión</button></div>' : '') +
      '<p class="muted">Los perfiles sin cuenta y su avance se guardan solo en este navegador.</p></div>');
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
    var s = U.$('#pf-salir');
    if (s) s.onclick = function () {
      if (P.activo && P.activo.nube && window.Nube) { Nube.salir().then(function () { recargarEn('#/perfiles'); }); return; }
      P.salir(); recargarEn('#/perfiles');
    };
  };

  encabezado();
})();
