/*
 * Persistencia local (localStorage) y motor de repaso espaciado (sistema Leitner).
 * Todo el progreso queda en el navegador del usuario; se puede exportar/importar en JSON.
 */
(function () {
  /*
   * Perfiles: cada persona que usa el entrenador en este dispositivo tiene su propio progreso.
   * tipo 'paes' = estudiante de enseñanza media (PAES M1/M2) · tipo 'ecep' = profesor/a (ECEP).
   * El PIN es un candado simple para separar perfiles en un equipo compartido, no una cuenta segura.
   * El primer perfil hereda el progreso guardado antes de que existieran perfiles (clave antigua).
   */
  var KEY_PERFILES = 'entrenador-perfiles-v1';
  var KEY_ANTIGUA = 'ecep-entrenador-v1';
  var KEY_DESBLOQUEO = 'entrenador-desbloqueado';

  function leerJSON(k, def) {
    try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : def; } catch (e) { return def; }
  }
  function escribirJSON(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* almacenamiento no disponible */ }
  }
  function hashPin(pin) {
    var h = 5381, s = 'entrenador:' + pin;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  var perfiles = leerJSON(KEY_PERFILES, null);
  if (!perfiles || !Array.isArray(perfiles.lista)) {
    perfiles = { activo: null, lista: [] };
    var previo = null;
    try { previo = localStorage.getItem(KEY_ANTIGUA); } catch (e) { /* sin almacenamiento */ }
    if (previo) {
      // Progreso anterior a los perfiles: pasa a un perfil docente (ECEP) que conserva la clave antigua.
      perfiles.lista.push({ id: 'p0', nombre: 'Mi perfil', tipo: 'ecep', pin: null, creado: Date.now() });
      perfiles.activo = 'p0';
      escribirJSON(KEY_PERFILES, perfiles);
    }
  }
  function perfilActivo() {
    return perfiles.lista.find(function (p) { return p.id === perfiles.activo; }) || null;
  }
  var ASIGS = { ecep: ['mat', 'par'], paes: ['mat', 'cl', 'his', 'bio', 'fis', 'qui', 'tp'] };
  // Las demás ECEP se declaran en ENTRENADOR_ASIGNATURAS (js/data/pruebas.js y js/data/ecep-*.js) con modo 'ecep'.
  Object.keys(window.ENTRENADOR_ASIGNATURAS || {}).forEach(function (a) {
    if (window.ENTRENADOR_ASIGNATURAS[a].modo === 'ecep' && ASIGS.ecep.indexOf(a) < 0) ASIGS.ecep.push(a);
  });
  function asigValida(tipo, asig) { return (ASIGS[tipo] || ASIGS.ecep).indexOf(asig) >= 0 ? asig : 'mat'; }
  function clavePerfil(id) { return id === 'p0' ? KEY_ANTIGUA : 'entrenador-progreso-' + id; }
  function desbloqueado(p) {
    if (!p || !p.pin) return true;
    try { return sessionStorage.getItem(KEY_DESBLOQUEO) === p.id; } catch (e) { return false; }
  }

  var Perfiles = {
    get lista() { return perfiles.lista; },
    get activo() { return perfilActivo(); },
    get modo() { var p = perfilActivo(); return p ? p.tipo : 'ecep'; },
    /*
     * Asignatura del perfil: 'mat' (Matemática) por defecto. Profesor/a (ECEP): 'par' (Educación Parvularia).
     * Estudiante (PAES): 'cl' (Competencia Lectora), 'his' (Historia y Ciencias Sociales), 'bio', 'fis', 'qui' o 'tp' (Ciencias).
     */
    get asig() { var p = perfilActivo(); return p ? asigValida(p.tipo, p.asig) : 'mat'; },
    listo: function () { var p = perfilActivo(); return !!p && desbloqueado(p); },
    crear: function (nombre, tipo, pin) {
      var id = 'p' + Date.now().toString(36);
      perfiles.lista.push({ id: id, nombre: nombre, tipo: tipo === 'paes' ? 'paes' : 'ecep', pin: pin ? hashPin(pin) : null, creado: Date.now() });
      perfiles.activo = id;
      escribirJSON(KEY_PERFILES, perfiles);
      try { sessionStorage.setItem(KEY_DESBLOQUEO, id); } catch (e) { /* sin almacenamiento */ }
      return id;
    },
    /* Activa un perfil; si tiene PIN, debe coincidir. Devuelve true si quedó activo. */
    entrar: function (id, pin) {
      var p = perfiles.lista.find(function (x) { return x.id === id; });
      if (!p) return false;
      if (p.pin && hashPin(pin || '') !== p.pin) return false;
      perfiles.activo = id;
      escribirJSON(KEY_PERFILES, perfiles);
      try { sessionStorage.setItem(KEY_DESBLOQUEO, id); } catch (e) { /* sin almacenamiento */ }
      return true;
    },
    salir: function () {
      try { sessionStorage.removeItem(KEY_DESBLOQUEO); } catch (e) { /* sin almacenamiento */ }
      perfiles.activo = null;
      escribirJSON(KEY_PERFILES, perfiles);
    },
    editar: function (id, cambios) {
      var p = perfiles.lista.find(function (x) { return x.id === id; });
      if (!p) return;
      if (cambios.nombre) p.nombre = cambios.nombre;
      if (cambios.tipo) { p.tipo = cambios.tipo === 'paes' ? 'paes' : 'ecep'; if (p.nube) p.tipoElegido = true; }
      if (cambios.asig) p.asig = asigValida(p.tipo, cambios.asig);
      if ('pin' in cambios) p.pin = cambios.pin ? hashPin(cambios.pin) : null;
      escribirJSON(KEY_PERFILES, perfiles);
    },
    /* Perfil local asociado a una cuenta de la nube (sin PIN: la cuenta ya pide contraseña). */
    vincularNube: function (uid, nombre, rol, correo) {
      var id = 'u' + uid.replace(/-/g, '');
      var p = perfiles.lista.find(function (x) { return x.id === id; });
      var tipo = rol === 'profesor' ? 'ecep' : 'paes';
      if (!p) { p = { id: id, nombre: nombre, tipo: tipo, pin: null, creado: Date.now(), nube: true }; perfiles.lista.push(p); }
      p.nombre = nombre || p.nombre; p.correo = correo; p.rol = rol; p.uid = uid; p.nube = true;
      if (!p.tipoElegido) p.tipo = tipo;
      var cambio = perfiles.activo !== id;
      perfiles.activo = id;
      escribirJSON(KEY_PERFILES, perfiles);
      try { sessionStorage.setItem(KEY_DESBLOQUEO, id); } catch (e) { /* sin almacenamiento */ }
      return cambio;
    },
    /* Al cerrar sesión en la nube se borra la copia local de esa cuenta (queda en la nube). */
    desvincularNube: function () {
      var p = perfilActivo();
      if (p && p.nube) Perfiles.eliminar(p.id);
    },
    eliminar: function (id) {
      perfiles.lista = perfiles.lista.filter(function (x) { return x.id !== id; });
      try { localStorage.removeItem(clavePerfil(id)); } catch (e) { /* sin almacenamiento */ }
      if (perfiles.activo === id) perfiles.activo = null;
      escribirJSON(KEY_PERFILES, perfiles);
    }
  };
  window.Perfiles = Perfiles;

  var KEY = perfiles.activo ? clavePerfil(perfiles.activo) : 'entrenador-progreso-invitado';
  // Días hasta el próximo repaso según la "caja" Leitner (0 = repasar hoy)
  var INTERVALOS = [0, 1, 3, 7, 14, 30, 60];

  function hoy(d) {
    d = d || new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function sumarDias(fechaISO, n) {
    var p = fechaISO.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() + n);
    return hoy(d);
  }

  function estadoInicial() {
    return {
      version: 1,
      items: {},        // id -> { caja, vence, intentos, aciertos, hist: [{ts, ok, conf, ms, modo}] }
      errores: [],      // { id, ts, elegida, tipo, reflexion, superado }
      sims: [],         // { ts, total, correctas, seg, segLimite, porSub: {sub: [c, n]} }
      juegos: { agilidad: { record: 0, partidas: 0 }, memoria: { mejorSeg: null, mejorMov: null, partidas: 0 } },
      dias: {},         // 'YYYY-MM-DD' -> cantidad de respuestas
      semanas: {},      // lunes 'YYYY-MM-DD' -> [correctas, respuestas] (para los gráficos de avance)
      reflexiones: [],  // { ts, texto }
      ajustes: { metaDiaria: 15 }
    };
  }

  var estado;
  function cargar() {
    try {
      var raw = localStorage.getItem(KEY);
      estado = raw ? Object.assign(estadoInicial(), JSON.parse(raw)) : estadoInicial();
    } catch (e) {
      estado = estadoInicial();
    }
    if (!Object.keys(estado.semanas).length) reconstruirSemanas();
    return estado;
  }
  var oyentes = [];
  /* Guarda en el navegador y avisa a los oyentes (p. ej. la sincronización con la nube). */
  function guardar(opts) {
    if (!(opts && opts.sinMarca)) estado._ts = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(estado)); } catch (e) { /* almacenamiento no disponible */ }
    if (!(opts && opts.silencioso)) oyentes.forEach(function (fn) { try { fn(estado); } catch (e) { /* oyente con error */ } });
  }
  function alGuardar(fn) { oyentes.push(fn); }
  /* Reemplaza el estado completo (p. ej. con la copia de la nube) sin volver a subirlo. */
  function reemplazar(data) {
    estado = Object.assign(estadoInicial(), data);
    if (!Object.keys(estado.semanas).length) reconstruirSemanas();
    guardar({ silencioso: true, sinMarca: true });
  }
  /* Lee el progreso guardado de otro perfil de este equipo (para subirlo a una cuenta). */
  function leerPerfil(id) {
    try { var r = localStorage.getItem(clavePerfil(id)); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }
  function tieneDatos(e) { return !!(e && ((e.items && Object.keys(e.items).length) || (e.sims && e.sims.length))); }

  /* Lunes de la semana de una fecha (clave de los gráficos semanales). */
  function lunes(d) {
    d = new Date(d || Date.now());
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return hoy(d);
  }
  /* Para progreso anterior a los gráficos: estima las semanas con el historial guardado de cada ítem. */
  function reconstruirSemanas() {
    Object.keys(estado.items || {}).forEach(function (id) {
      (estado.items[id].hist || []).forEach(function (h) {
        var k = lunes(h.ts);
        var s = estado.semanas[k] = estado.semanas[k] || [0, 0];
        s[1]++; if (h.ok) s[0]++;
      });
    });
  }

  function itemEstado(id) {
    if (!estado.items[id]) estado.items[id] = { caja: 0, vence: null, intentos: 0, aciertos: 0, hist: [] };
    return estado.items[id];
  }

  /*
   * Registra una respuesta y reprograma el ítem.
   * conf: 'seguro' | 'duda' | 'azar' (metacognición). Un acierto "seguro" avanza de caja;
   * un acierto con duda o al azar se mantiene; un error vuelve a la caja 0 (repaso hoy).
   */
  function registrar(id, ok, conf, ms, modo) {
    var it = itemEstado(id);
    it.intentos++;
    if (ok) it.aciertos++;
    it.hist.push({ ts: Date.now(), ok: ok, conf: conf || null, ms: ms || 0, modo: modo || 'practica' });
    if (it.hist.length > 12) it.hist = it.hist.slice(-12);
    if (!ok) it.caja = 0;
    else if (conf === 'seguro') it.caja = Math.min(it.caja + 1, INTERVALOS.length - 1);
    else it.caja = Math.max(it.caja, 1);
    var dias = ok ? INTERVALOS[it.caja] : 0;
    if (ok && conf === 'azar') dias = 1;
    it.vence = sumarDias(hoy(), dias);
    var k = hoy();
    estado.dias[k] = (estado.dias[k] || 0) + 1;
    var sem = estado.semanas[lunes()] = estado.semanas[lunes()] || [0, 0];
    sem[1]++; if (ok) sem[0]++;
    guardar();
    return it;
  }

  function vencidos(banco) {
    var h = hoy();
    return banco.filter(function (q) {
      var it = estado.items[q.id];
      return it && it.vence && it.vence <= h;
    });
  }

  /* Dominio de un subeje: promedio ponderado de las últimas respuestas (las recientes pesan más). */
  function dominioSubeje(sub, banco) {
    var respuestas = [];
    banco.forEach(function (q) {
      if (q.sub !== sub) return;
      var it = estado.items[q.id];
      if (it) it.hist.forEach(function (h) { respuestas.push(h); });
    });
    if (!respuestas.length) return null;
    respuestas.sort(function (a, b) { return a.ts - b.ts; });
    respuestas = respuestas.slice(-15);
    var num = 0, den = 0;
    respuestas.forEach(function (r, i) {
      var w = 1 + i / respuestas.length;
      num += (r.ok ? 1 : 0) * w;
      den += w;
    });
    return num / den;
  }

  function racha() {
    var n = 0;
    var d = hoy();
    if (!estado.dias[d]) d = sumarDias(d, -1); // la racha sigue viva si aún no se practica hoy
    while (estado.dias[d]) { n++; d = sumarDias(d, -1); }
    return n;
  }

  function agregarError(e) {
    estado.errores.push(Object.assign({ ts: Date.now(), superado: false }, e));
    guardar();
  }

  function exportar() { return JSON.stringify(estado, null, 2); }
  function importar(txt) {
    var data = JSON.parse(txt);
    if (!data || typeof data !== 'object' || !data.items) throw new Error('Archivo no válido');
    estado = Object.assign(estadoInicial(), data);
    if (!Object.keys(estado.semanas).length) reconstruirSemanas();
    guardar();
  }
  function reiniciar() { estado = estadoInicial(); guardar(); }

  window.Store = {
    cargar: cargar, guardar: guardar, get estado() { return estado; },
    hoy: hoy, lunes: lunes, sumarDias: sumarDias, itemEstado: itemEstado, registrar: registrar, vencidos: vencidos,
    dominioSubeje: dominioSubeje, racha: racha, agregarError: agregarError,
    exportar: exportar, importar: importar, reiniciar: reiniciar, INTERVALOS: INTERVALOS,
    alGuardar: alGuardar, reemplazar: reemplazar, leerPerfil: leerPerfil, tieneDatos: tieneDatos
  };
})();
