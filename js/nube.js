/*
 * Cuentas en la nube (Supabase): inicio de sesión, avance sincronizado entre equipos y datos de cursos.
 * Si js/config-nube.js no tiene URL y clave, la app funciona igual que antes, solo con perfiles locales.
 *
 * Sincronización: el avance se guarda primero en el navegador (funciona sin conexión) y unos segundos
 * después se sube a la nube. Al abrir la app se compara con la copia de la nube y gana la más reciente.
 * Junto al avance se sube un resumen (aciertos por tema, ensayos, última actividad) que usa el panel docente.
 * Se carga después de store.js y antes de app.js.
 */
(function () {
  var CFG = window.ENTRENADOR_NUBE || {};
  var configurada = !!(CFG.url && CFG.clave && /^https:\/\//.test(CFG.url));
  var cliente = null, usuario = null, cuenta = null;
  var estadoSync = 'local'; // local | guardado | guardando | pendiente | error
  var oyentes = [];
  var timer = null;

  function avisar() { oyentes.forEach(function (fn) { try { fn(estadoSync); } catch (e) { /* oyente */ } }); }
  function fijar(s) { estadoSync = s; avisar(); }

  function cargarLibreria() {
    if (window.supabase && window.supabase.createClient) return Promise.resolve();
    return new Promise(function (ok, mal) {
      var s = document.createElement('script');
      s.src = 'js/vendor/supabase.js';
      s.onload = ok; s.onerror = function () { mal(new Error('No se pudo cargar la librería de la nube')); };
      document.head.appendChild(s);
    });
  }

  function crearCliente() {
    if (cliente) return Promise.resolve(cliente);
    return cargarLibreria().then(function () {
      cliente = window.supabase.createClient(CFG.url, CFG.clave, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'entrenador-sesion-nube' }
      });
      return cliente;
    });
  }

  function err(e) {
    var m = (e && (e.message || e.error_description)) || String(e);
    var tr = {
      'Invalid login credentials': 'Correo o contraseña incorrectos.',
      'Email not confirmed': 'Falta confirmar tu correo: revisa tu bandeja de entrada (y la carpeta de spam).',
      'User already registered': 'Ya existe una cuenta con ese correo. Usa «Entrar» o «Olvidé mi contraseña».',
      'Password should be at least 6 characters.': 'La contraseña debe tener al menos 6 caracteres.',
      'Failed to fetch': 'No hay conexión con la nube. Revisa tu internet e inténtalo de nuevo.'
    };
    for (var k in tr) if (m.indexOf(k) >= 0) return new Error(tr[k]);
    if (/rate limit/i.test(m)) return new Error('Demasiados intentos seguidos. Espera unos minutos e inténtalo de nuevo.');
    return new Error(m);
  }
  function r(res) { if (res.error) throw err(res.error); return res.data; }

  /* ───────── Resumen del avance (lo que ve el profesor) ───────── */
  var SUB_DE = null;
  function subDe(id) {
    if (!SUB_DE) { SUB_DE = {}; (window.ECEP_BANCO || []).forEach(function (q) { SUB_DE[q.id] = q.sub; }); }
    return SUB_DE[id];
  }
  function resumen(e) {
    var porSub = {}, total = 0, ok = 0, ultima = 0, recientes = [];
    Object.keys(e.items || {}).forEach(function (id) {
      var sub = subDe(id);
      (e.items[id].hist || []).forEach(function (h) {
        total++; if (h.ok) ok++;
        if (h.ts > ultima) ultima = h.ts;
        if (sub) { porSub[sub] = porSub[sub] || [0, 0]; porSub[sub][1]++; if (h.ok) porSub[sub][0]++; }
        recientes.push(h.ts);
      });
    });
    var sims = (e.sims || []).slice(-20).map(function (x) {
      if (x.ts > ultima) ultima = x.ts;
      return { ts: x.ts, tipo: x.tipo || 'ECEP', c: x.correctas, n: x.total, seg: x.seg, porSub: x.porSub };
    });
    var hace7 = Date.now() - 7 * 864e5;
    return {
      v: 1, modo: window.Perfiles ? Perfiles.modo : null, respuestas: total, correctas: ok, porSub: porSub, sims: sims,
      ultima: ultima || null, semana: recientes.filter(function (t) { return t >= hace7; }).length,
      racha: Store.racha(), errores: (e.errores || []).filter(function (x) { return !x.superado; }).length,
      semanas: e.semanas || {}
    };
  }

  /* ───────── Sincronización ───────── */
  function subir() {
    if (!cliente || !usuario) return Promise.resolve();
    clearTimeout(timer); timer = null;
    fijar('guardando');
    var e = Store.estado;
    return cliente.from('progreso').upsert({
      usuario: usuario.id, estado: e, resumen: resumen(e), actualizado: new Date(e._ts || Date.now()).toISOString()
    }).then(function (res) {
      if (res.error) throw res.error;
      fijar('guardado');
    }).catch(function () { fijar(navigator.onLine === false ? 'pendiente' : 'error'); });
  }
  function programarSubida() {
    if (!usuario) return;
    fijar('pendiente');
    clearTimeout(timer);
    timer = setTimeout(subir, 2500);
  }
  Store.alGuardar(function () { if (usuario && perfilEsDeLaCuenta()) programarSubida(); });
  window.addEventListener('online', function () { if (usuario && estadoSync !== 'guardado') subir(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && timer) subir(); });

  function perfilEsDeLaCuenta() {
    var p = window.Perfiles && Perfiles.activo;
    return !!(p && p.nube && usuario && p.uid === usuario.id);
  }

  /* Trae la copia de la nube y se queda con la más reciente. Devuelve true si cambió el avance local. */
  function sincronizar() {
    if (!cliente || !usuario) return Promise.resolve(false);
    return cliente.from('progreso').select('estado, actualizado').eq('usuario', usuario.id).maybeSingle().then(function (res) {
      if (res.error) throw res.error;
      var remoto = res.data && res.data.estado;
      var tsR = remoto ? (remoto._ts || Date.parse(res.data.actualizado) || 0) : 0;
      var tsL = Store.estado._ts || 0;
      if (remoto && Store.tieneDatos(remoto) && tsR > tsL) { Store.reemplazar(remoto); fijar('guardado'); return true; }
      if (Store.tieneDatos(Store.estado) && tsL > tsR) { return subir().then(function () { return false; }); }
      fijar('guardado');
      return false;
    }).catch(function () { fijar('error'); return false; });
  }

  function leerCuenta() {
    return cliente.from('cuentas').select('id, nombre, rol').eq('id', usuario.id).maybeSingle().then(function (res) {
      if (res.error) throw err(res.error);
      var meta = usuario.user_metadata || {};
      cuenta = res.data || { id: usuario.id, nombre: meta.nombre || (usuario.email || '').split('@')[0], rol: meta.rol === 'profesor' ? 'profesor' : 'estudiante' };
      return cuenta;
    });
  }

  /*
   * Al abrir la app: si hay sesión, deja activo el perfil de la cuenta y sincroniza.
   * Devuelve { recargar: bool } cuando el perfil activo cambió (hay que recargar para aplicar el modo).
   */
  function iniciar() {
    if (!configurada) return Promise.resolve({ recargar: false });
    var p = window.Perfiles && Perfiles.activo;
    // Solo se conecta si el perfil activo es de la nube o si vuelve de un enlace de correo (confirmación o nueva contraseña).
    var vieneDeCorreo = /access_token|type=recovery|code=/.test(location.hash + location.search);
    if (!(p && p.nube) && !vieneDeCorreo) return Promise.resolve({ recargar: false });
    return crearCliente().then(function () {
      cliente.auth.onAuthStateChange(function (ev) {
        if (ev === 'PASSWORD_RECOVERY') { location.hash = '#/cuenta?v=nueva-clave'; }
      });
      return cliente.auth.getSession();
    }).then(function (res) {
      usuario = res.data && res.data.session ? res.data.session.user : null;
      if (!usuario) { fijar('local'); return { recargar: false, sinSesion: !!(p && p.nube) }; }
      return leerCuenta().then(function (c) {
        var cambio = Perfiles.vincularNube(usuario.id, c.nombre, c.rol, usuario.email);
        if (cambio) return { recargar: true };
        return sincronizar().then(function (cambiado) { return { recargar: false, actualizado: cambiado }; });
      });
    }).catch(function () { fijar('error'); return { recargar: false }; });
  }

  /* ───────── Cuenta ───────── */
  function redireccion() { return location.origin + location.pathname; }

  var Nube = {
    get configurada() { return configurada; },
    get usuario() { return usuario; },
    get cuenta() { return cuenta; },
    get estado() { return estadoSync; },
    alCambiar: function (fn) { oyentes.push(fn); },
    iniciar: iniciar,
    sincronizar: sincronizar,
    subirAhora: subir,
    resumen: resumen,

    registrarse: function (d) {
      return crearCliente().then(function () {
        return cliente.auth.signUp({
          email: d.correo, password: d.clave,
          options: { data: { nombre: d.nombre, rol: d.rol === 'profesor' ? 'profesor' : 'estudiante' }, emailRedirectTo: redireccion() + '#/cuenta' }
        });
      }).then(r).then(function (data) {
        // Si el proyecto pide confirmar el correo, no hay sesión todavía.
        if (!data.session) return { confirmar: true };
        usuario = data.user;
        return leerCuenta().then(function (c) { Perfiles.vincularNube(usuario.id, c.nombre, c.rol, usuario.email); return { confirmar: false }; });
      });
    },
    entrar: function (correo, clave) {
      return crearCliente().then(function () {
        return cliente.auth.signInWithPassword({ email: correo, password: clave });
      }).then(r).then(function (data) {
        usuario = data.user;
        return leerCuenta();
      }).then(function (c) {
        Perfiles.vincularNube(usuario.id, c.nombre, c.rol, usuario.email);
        return c;
      });
    },
    salir: function () {
      var fin = function () { usuario = null; cuenta = null; Perfiles.desvincularNube(); fijar('local'); };
      if (!cliente) { fin(); return Promise.resolve(); }
      var pendiente = timer ? subir() : Promise.resolve();
      return pendiente.then(function () { return cliente.auth.signOut(); }).catch(function () { /* sin conexión */ }).then(fin);
    },
    recuperar: function (correo) {
      return crearCliente().then(function () {
        return cliente.auth.resetPasswordForEmail(correo, { redirectTo: redireccion() });
      }).then(r);
    },
    nuevaClave: function (clave) {
      return crearCliente().then(function () { return cliente.auth.updateUser({ password: clave }); }).then(r);
    },
    editarNombre: function (nombre) {
      return cliente.from('cuentas').update({ nombre: nombre }).eq('id', usuario.id).then(r).then(function () { cuenta.nombre = nombre; });
    },
    /* Primer ingreso: ¿la nube está vacía? (para ofrecer subir el avance de este equipo) */
    nubeVacia: function () {
      return cliente.from('progreso').select('usuario').eq('usuario', usuario.id).maybeSingle().then(r).then(function (d) { return !d; });
    },

    /* ───────── Cursos ───────── */
    misCursos: function () {
      // Profesor: los que creó. Estudiante: aquellos en que está inscrito.
      return cliente.from('cursos').select('id, nombre, tipo, codigo, profesor, creado').order('creado', { ascending: true }).then(r);
    },
    crearCurso: function (nombre, tipo) {
      return cliente.from('cursos').insert({ nombre: nombre, tipo: tipo }).select().single().then(r);
    },
    renombrarCurso: function (id, nombre) { return cliente.from('cursos').update({ nombre: nombre }).eq('id', id).then(r); },
    borrarCurso: function (id) { return cliente.from('cursos').delete().eq('id', id).then(r); },
    unirse: function (codigo) {
      return cliente.rpc('unirse_curso', { p_codigo: codigo }).then(r).then(function (d) { return Array.isArray(d) ? d[0] : d; });
    },
    salirCurso: function (id) { return cliente.from('inscripciones').delete().eq('curso', id).eq('estudiante', usuario.id).then(r); },
    quitarEstudiante: function (cursoId, est) { return cliente.from('inscripciones').delete().eq('curso', cursoId).eq('estudiante', est).then(r); },
    /* Estudiantes de un curso con su resumen de avance */
    estudiantes: function (cursoId) {
      return cliente.from('inscripciones').select('estudiante, creado').eq('curso', cursoId).then(r).then(function (ins) {
        var ids = ins.map(function (x) { return x.estudiante; });
        if (!ids.length) return [];
        return Promise.all([
          cliente.from('cuentas').select('id, nombre').in('id', ids).then(r),
          cliente.from('progreso').select('usuario, resumen, actualizado').in('usuario', ids).then(r)
        ]).then(function (res) {
          var nombres = {}, prog = {};
          res[0].forEach(function (c) { nombres[c.id] = c.nombre; });
          res[1].forEach(function (p) { prog[p.usuario] = p; });
          return ids.map(function (id) {
            return { id: id, nombre: nombres[id] || 'Estudiante', resumen: prog[id] ? prog[id].resumen : null, actualizado: prog[id] ? prog[id].actualizado : null };
          }).sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); });
        });
      });
    }
  };
  window.Nube = Nube;
})();
