/*
 * Contenido propio del usuario, guardado solo en este navegador:
 *  - Preguntas propias (importadas desde CSV o JSON) que se suman al banco y aparecen en práctica y simulación.
 *  - Pruebas propias (p. ej. ECEP de años anteriores): un archivo PDF + su clave de respuestas.
 *  - Archivos (PDF, imágenes, etc.) en IndexedDB.
 * Se carga después del banco y antes de app.js.
 */
(function () {
  var K_BANCO = 'ecep-banco-propio';
  var K_PRUEBAS = 'ecep-pruebas-propias';

  function leer(k, def) {
    try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : def; } catch (e) { return def; }
  }
  function escribir(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function html(s) { return esc(String(s || '').trim()).replace(/\r?\n/g, '<br>'); }

  /* ───────── Preguntas propias ───────── */
  // Formato guardado (simple): { id, sub, dif, enun, alts: [texto], ok: índice, fb: [texto], pista, pasos: [texto], ped, fuente }
  function aItemBanco(p) {
    var n = p.alts.length;
    var pasos = (p.pasos || []).filter(Boolean).map(function (x, i) {
      var partes = String(x).split('=>');
      return partes.length > 1 ? { p: html(partes[0]), r: html(partes.slice(1).join('=>')) } : { p: 'Paso ' + (i + 1), r: html(x) };
    });
    return {
      id: p.id, sub: p.sub, dif: p.dif || 2, paes: null, propia: true, fuente: p.fuente || 'Pregunta propia',
      enun: html(p.enun),
      alts: p.alts.map(function (t, i) {
        var fb = p.fb && p.fb[i] ? html(p.fb[i]) : (i === p.ok
          ? 'Es la alternativa correcta según la clave de tu archivo.'
          : 'Esta alternativa no coincide con la clave. Compárala con la correcta y escribe qué error lleva a elegirla.');
        return { t: html(t), ok: i === p.ok, fb: fb };
      }).slice(0, Math.max(2, n)),
      pasos: pasos,
      pista: p.pista ? html(p.pista) : 'Relee el enunciado: ¿qué se pide exactamente y qué datos tienes?',
      ped: p.ped ? html(p.ped) : 'Sin nota pedagógica. Puedes agregarla en la columna «nota_pedagogica» de tu archivo.'
    };
  }

  function preguntas() { return leer(K_BANCO, []); }
  function guardarPreguntas(lista) { return escribir(K_BANCO, lista); }

  /* CSV con separador ; o , y comillas dobles (formato de Excel). */
  function parseCSV(texto) {
    texto = texto.replace(/^﻿/, '');
    var primera = texto.split(/\r?\n/)[0] || '';
    var sep = (primera.split(';').length >= primera.split(',').length) ? ';' : ',';
    var filas = [], fila = [], campo = '', comillas = false;
    for (var i = 0; i < texto.length; i++) {
      var c = texto[i];
      if (comillas) {
        if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
        else if (c === '"') comillas = false;
        else campo += c;
      } else if (c === '"') comillas = true;
      else if (c === sep) { fila.push(campo); campo = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && texto[i + 1] === '\n') i++;
        fila.push(campo); campo = '';
        if (fila.some(function (x) { return x.trim() !== ''; })) filas.push(fila);
        fila = [];
      } else campo += c;
    }
    fila.push(campo);
    if (fila.some(function (x) { return x.trim() !== ''; })) filas.push(fila);
    return filas;
  }

  var COLUMNAS = ['subeje', 'dificultad', 'enunciado', 'A', 'B', 'C', 'D', 'E', 'correcta', 'explicacion_A', 'explicacion_B',
    'explicacion_C', 'explicacion_D', 'explicacion_E', 'pista', 'pasos', 'nota_pedagogica', 'fuente'];

  function plantillaCSV() {
    var ej = [
      ['A2', '2', 'Un docente pide resolver 2(x − 3) = x + 5. ¿Cuál es el valor de x?', '8', '11', '2', '−1', '', 'B',
        'Error típico: distribuir solo el primer término (2x − 3).', 'Correcto: 2x − 6 = x + 5, x = 11.', 'Revisa la transposición de términos.', 'Revisa los signos.', '',
        'Primero elimina el paréntesis.', 'Distribuye el 2 => 2x − 6 = x + 5 | Despeja x => x = 11',
        'Pedir a los estudiantes que verifiquen reemplazando x en la ecuación original.', 'ECEP 2019, pregunta 14'],
      ['P2', '2', 'Un estudiante afirma que 0,25 > 0,3 porque 25 > 3. ¿Qué intervención es más adecuada?',
        'Repetir la regla de comparación', 'Usar una recta numérica o cuadrícula de 100 para comparar', 'Pasar al siguiente tema', 'Pedirle que memorice ejemplos', '', 'B',
        '', '', '', '', '', '', '', 'Error frecuente: tratar la parte decimal como un número natural.', 'Mi facsímil 2022']
    ];
    var linea = function (arr) { return arr.map(function (x) { return /[;"\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }).join(';'); };
    return '﻿' + [linea(COLUMNAS)].concat(ej.map(linea)).join('\r\n') + '\r\n';
  }

  function normalizarFila(obj, subejes) {
    var get = function (k) { return obj[k] != null ? String(obj[k]).trim() : ''; };
    var alts = [], fb = [];
    ['A', 'B', 'C', 'D', 'E'].forEach(function (L) {
      if (get(L)) { alts.push(get(L)); fb.push(get('explicacion_' + L)); }
    });
    var sub = get('subeje').toUpperCase();
    var correcta = get('correcta').toUpperCase();
    var ok = 'ABCDE'.indexOf(correcta);
    var err = [];
    if (!subejes[sub]) err.push('subeje «' + get('subeje') + '» no existe (usa ' + Object.keys(subejes).join(', ') + ')');
    if (!get('enunciado')) err.push('falta el enunciado');
    if (alts.length < 2) err.push('necesita al menos 2 alternativas');
    if (ok < 0 || ok >= alts.length) err.push('la columna «correcta» debe ser una letra con alternativa (A–E)');
    var dif = Number(get('dificultad')) || 2;
    return {
      err: err,
      p: {
        sub: sub, dif: Math.min(3, Math.max(1, dif)), enun: get('enunciado'), alts: alts, ok: ok, fb: fb,
        pista: get('pista'), pasos: get('pasos') ? get('pasos').split('|').map(function (x) { return x.trim(); }) : [],
        ped: get('nota_pedagogica'), fuente: get('fuente')
      }
    };
  }

  /* Devuelve { agregadas, errores: [texto] } */
  function importar(texto, nombreArchivo, subejes) {
    var filas = [];
    var t = texto.trim();
    if (/\.json$/i.test(nombreArchivo) || t.charAt(0) === '[' || t.charAt(0) === '{') {
      var data = JSON.parse(t);
      if (!Array.isArray(data)) data = data.preguntas || [data];
      filas = data.map(function (o) {
        // admite también el formato interno del banco ({ sub, enun, alts: [{t, ok, fb}] })
        if (o.alts && o.alts.length && typeof o.alts[0] === 'object') {
          var r = { subeje: o.sub, dificultad: o.dif, enunciado: o.enun, pista: o.pista, nota_pedagogica: o.ped, fuente: o.fuente };
          o.alts.forEach(function (a, i) { r['ABCDE'[i]] = a.t; r['explicacion_' + 'ABCDE'[i]] = a.fb; if (a.ok) r.correcta = 'ABCDE'[i]; });
          if (o.pasos) r.pasos = o.pasos.map(function (s) { return typeof s === 'string' ? s : s.p + ' => ' + s.r; }).join(' | ');
          return r;
        }
        return o;
      });
    } else {
      var rows = parseCSV(texto);
      if (rows.length < 2) throw new Error('El archivo no tiene filas de preguntas.');
      var cab = rows[0].map(function (h) { return h.trim(); });
      var cabNorm = cab.map(function (h) { return h.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); });
      filas = rows.slice(1).map(function (r) {
        var o = {};
        COLUMNAS.forEach(function (c) {
          var i = cab.indexOf(c);
          if (i < 0) i = cabNorm.indexOf(c.toLowerCase());
          if (i >= 0) o[c] = r[i];
        });
        return o;
      });
    }
    var lista = preguntas(), errores = [], agregadas = 0, base = Date.now().toString(36);
    filas.forEach(function (o, i) {
      var n = normalizarFila(o, subejes);
      if (n.err.length) { errores.push('Fila ' + (i + 2) + ': ' + n.err.join('; ')); return; }
      n.p.id = n.p.sub + '-PROP-' + base + '-' + i;
      if (!n.p.fuente) n.p.fuente = nombreArchivo.replace(/\.[^.]+$/, '');
      lista.push(n.p);
      agregadas++;
    });
    if (agregadas && !guardarPreguntas(lista)) throw new Error('No hay espacio en el navegador para guardar las preguntas.');
    return { agregadas: agregadas, errores: errores };
  }

  // Sumar las preguntas propias al banco
  window.ECEP_BANCO = (window.ECEP_BANCO || []).concat(preguntas().map(aItemBanco));

  /* ───────── Pruebas propias (hoja de respuestas) ─────────
   * { id, prueba: 'ECEP' | 'M1' | 'M2' | 'Otra', nombre, minutos, archivo: id en IndexedDB | null, url,
   *   items: [{ n, k, e, t, o }] }  — mismo formato que las pruebas DEMRE. */
  function pruebas() { return leer(K_PRUEBAS, []); }
  function guardarPrueba(p) {
    var l = pruebas().filter(function (x) { return x.id !== p.id; });
    l.push(p);
    return escribir(K_PRUEBAS, l);
  }
  function borrarPrueba(id) { escribir(K_PRUEBAS, pruebas().filter(function (x) { return x.id !== id; })); }

  /* Lee claves en formatos «ABCD…», «A B C D», «1:A 2:B», «1-A, 2-B» o una por línea. */
  function leerClaves(texto) {
    texto = String(texto || '').toUpperCase();
    var pares = texto.match(/\d+\s*[:\-.)=]\s*[A-E*]/g);
    var out = {};
    if (pares && pares.length) {
      pares.forEach(function (x) { var m = x.match(/(\d+)\s*[:\-.)=]\s*([A-E*])/); out[Number(m[1])] = m[2] === '*' ? null : m[2]; });
    } else {
      (texto.match(/[A-E*]/g) || []).forEach(function (L, i) { out[i + 1] = L === '*' ? null : L; });
    }
    return out;
  }

  /* ───────── Archivos en IndexedDB ───────── */
  var dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      if (!window.indexedDB) { rej(new Error('Este navegador no permite guardar archivos.')); return; }
      var r = indexedDB.open('ecep-archivos', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('archivos', { keyPath: 'id' }); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return dbp;
  }
  function tx(modo, fn) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction('archivos', modo), st = t.objectStore('archivos');
        var req = fn(st);
        t.oncomplete = function () { res(req && req.result); };
        t.onerror = function () { rej(t.error); };
      });
    });
  }
  var Archivos = {
    guardar: function (file, id) {
      var reg = { id: id || 'f-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nombre: file.name, tipo: file.type, tamano: file.size, ts: Date.now(), blob: file };
      return tx('readwrite', function (st) { return st.put(reg); }).then(function () { return reg; });
    },
    obtener: function (id) { return tx('readonly', function (st) { return st.get(id); }); },
    listar: function () {
      return tx('readonly', function (st) { return st.getAll(); }).then(function (l) {
        return (l || []).map(function (x) { return { id: x.id, nombre: x.nombre, tipo: x.tipo, tamano: x.tamano, ts: x.ts }; })
          .sort(function (a, b) { return b.ts - a.ts; });
      });
    },
    borrar: function (id) { return tx('readwrite', function (st) { return st.delete(id); }); },
    abrirURL: function (id) { return Archivos.obtener(id).then(function (r) { return r ? URL.createObjectURL(r.blob) : null; }); }
  };

  window.Propias = {
    preguntas: preguntas, guardarPreguntas: guardarPreguntas, importar: importar, plantillaCSV: plantillaCSV, COLUMNAS: COLUMNAS,
    pruebas: pruebas, guardarPrueba: guardarPrueba, borrarPrueba: borrarPrueba, leerClaves: leerClaves, aItemBanco: aItemBanco
  };
  window.Archivos = Archivos;
})();
