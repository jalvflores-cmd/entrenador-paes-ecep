/*
 * Sección «Mis pruebas y archivos» (#/archivos):
 *  1. Subir archivos (PDF, imágenes, Word…) que quedan guardados en este dispositivo.
 *  2. Crear la hoja de respuestas de una prueba (p. ej. ECEP de años anteriores) para usarla como ensayo.
 *  3. Agregar preguntas al banco desde una planilla (CSV) o JSON.
 */
(function () {
  'use strict';
  var A = window.App, U = window.U;
  var LISTA_SUBEJES = Object.keys(window.ECEP_SUBEJES);

  function tamano(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  function descargar(nombre, texto, tipo) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([texto], { type: tipo }));
    a.download = nombre; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
  }

  A.rutas.archivos = function () {
    Archivos.listar().then(dibujar, function () { dibujar(null); });
  };

  function dibujar(archivos) {
    var propias = Propias.preguntas();
    var pruebas = Propias.pruebas();
    var pdfs = (archivos || []).filter(function (f) { return f.id.indexOf('copia:') !== 0; });
    A.render('<div class="stack"><h1>Mis pruebas y archivos</h1>' +
      '<p class="muted">Todo lo que agregues aquí se guarda solo en este dispositivo y navegador. Para usarlo en otro equipo, vuelve a subirlo allí (o exporta tu progreso desde «Progreso»).</p>' +

      /* 1. Archivos */
      '<div class="card"><h2>1. 📎 Subir pruebas o documentos</h2>' +
      '<p class="muted">Sube PDF, fotos o documentos de ' + (A.ES_PAES ? 'ensayos PAES' : 'pruebas ECEP de años anteriores') + ', facsímiles o pautas. Podrás abrirlos desde aquí y asociarlos a una hoja de respuestas.</p>' +
      (archivos === null ? '<div class="feedback warn">Este navegador no permite guardar archivos (¿modo incógnito?). Puedes seguir usando la hoja de respuestas y la importación de preguntas.</div>' :
        '<label class="dropzone" id="drop"><input type="file" id="subir" multiple hidden accept=".pdf,image/*,.doc,.docx,.txt,.csv,.json,.xlsx">' +
        '<span>⬆️ <b>Elegir archivos</b> o arrastrarlos aquí</span></label>' +
        (pdfs.length ? '<div class="table-wrap" style="margin-top:1rem"><table class="simple"><tr><th>Archivo</th><th>Tamaño</th><th>Fecha</th><th></th></tr>' +
          pdfs.map(function (f) {
            return '<tr><td>' + U.esc(f.nombre) + '</td><td>' + tamano(f.tamano) + '</td><td>' + new Date(f.ts).toLocaleDateString('es-CL') + '</td>' +
              '<td class="nowrap"><button class="btn small" data-ver="' + f.id + '">Abrir</button> <button class="btn small ghost" data-borrar="' + f.id + '" aria-label="Eliminar ' + U.esc(f.nombre) + '">🗑</button></td></tr>';
          }).join('') + '</table></div>' : '<p class="muted" style="margin-top:.8rem">Aún no has subido archivos.</p>')) +
      '</div>' +

      /* 2. Hoja de respuestas */
      '<div class="card"><h2>2. 📝 Crear hoja de respuestas de una prueba</h2>' +
      '<p class="muted">Con la clave de respuestas puedes rendirla como ensayo cronometrado, y sus preguntas (si indicas el eje) se suman a la práctica, la simulación y el repaso espaciado.</p>' +
      '<div class="grid grid-2">' +
      '<label class="field"><span>Nombre</span><input id="p-nombre" placeholder="Ej.: ' + (A.ES_PAES ? 'Ensayo PAES M1 de mi colegio' : 'ECEP Media Matemática 2019') + '"></label>' +
      '<label class="field"><span>Tipo</span><select id="p-tipo">' + (A.ES_PAES ? A.opt('M1', 'PAES M1', 'M1') + A.opt('M2', 'PAES M2', '') : A.opt('ECEP', 'ECEP', 'ECEP')) + A.opt('Otra', 'Otra', '') + '</select></label>' +
      '<label class="field"><span>Archivo de la prueba (opcional)</span><select id="p-archivo">' + A.opt('', '— sin archivo —', '') +
      pdfs.map(function (f) { return A.opt(f.id, f.nombre, ''); }).join('') + '</select></label>' +
      '<label class="field"><span>Tiempo (minutos)</span><input id="p-min" type="number" min="5" max="400" value="120"></label>' +
      '<label class="field"><span>Alternativas por pregunta</span><select id="p-alts">' + A.opt(4, 'A a D', 4) + A.opt(5, 'A a E', 4) + '</select></label>' +
      '</div>' +
      '<label class="field"><span>Clave de respuestas</span><textarea id="p-claves" placeholder="Escribe las letras en orden: ABDC CADB…  o numeradas: 1:A 2:D 3:C …  (usa * para una pregunta anulada)"></textarea></label>' +
      '<label class="field"><span>Eje de cada pregunta (opcional, mismo orden). N = Números · A = Álgebra · G = Geometría · D = Datos y azar · P = Enseñanza y aprendizaje</span>' +
      '<input id="p-ejes" placeholder="Ej.: NNNAAAGGGDDPPP"></label>' +
      '<div class="row"><span id="p-info" class="muted"></span><span class="spacer"></span><button class="btn primary" id="p-guardar">Guardar prueba</button></div>' +
      (pruebas.length ? '<h3 style="margin-top:1rem">Pruebas guardadas</h3><ul>' + pruebas.map(function (p) {
        return '<li>' + U.esc(p.nombre) + ' · ' + p.items.length + ' preguntas · <a href="#/ensayo?p=' + encodeURIComponent(p.id) + '">Ensayo</a> · ' +
          '<button class="linklike" data-borrar-prueba="' + U.esc(p.id) + '">eliminar</button></li>';
      }).join('') + '</ul>' : '') + '</div>' +

      /* 3. Preguntas al banco */
      '<div class="card"><h2>3. ➕ Agregar preguntas al banco</h2>' +
      '<p class="muted">Si transcribes preguntas (con sus alternativas y, si quieres, explicaciones, pista, pasos y nota pedagógica), se mezclan con el banco del entrenador: práctica guiada, intercalada, repaso espaciado y ' + (A.ES_PAES ? 'ensayos' : 'simulación ECEP') + '.</p>' +
      '<ol class="steps"><li>Descarga la plantilla y ábrela con Excel o Google Sheets. Tiene dos filas de ejemplo.</li>' +
      '<li>Completa una fila por pregunta. Lo mínimo: <b>subeje</b>, <b>enunciado</b>, alternativas <b>A</b> y <b>B</b> (hasta E) y la letra <b>correcta</b>.</li>' +
      '<li>Guárdala como CSV y súbela aquí.</li></ol>' +
      '<details class="block"><summary>Códigos de subeje y formato de columnas</summary><ul>' +
      LISTA_SUBEJES.map(function (s) { return '<li><b>' + s + '</b>: ' + U.esc(window.ECEP_SUBEJES[s].dominioNombre) + ' · ' + U.esc(window.ECEP_SUBEJES[s].nombre) + '</li>'; }).join('') +
      '</ul><p><b>dificultad</b>: 1 básico, 2 intermedio, 3 avanzado. <b>pasos</b>: separados por <code>|</code>; dentro de cada paso puedes escribir <code>pregunta guía =&gt; respuesta</code>. ' +
      '<b>fuente</b>: de dónde viene (ej. «ECEP 2019, pregunta 14»). También se acepta un archivo JSON con el formato del banco.</p></details>' +
      '<div class="row"><button class="btn" id="plantilla">⬇️ Descargar plantilla</button>' +
      '<label class="btn primary">⬆️ Importar CSV o JSON<input type="file" id="importar" accept=".csv,.json,.txt,text/csv,application/json" hidden></label>' +
      '<span class="spacer"></span><span class="muted">' + propias.length + ' pregunta(s) propia(s) en el banco</span></div>' +
      '<div id="imp-res"></div>' +
      (propias.length ? '<div class="row" style="margin-top:.8rem"><button class="btn small" id="exp-propias">Exportar mis preguntas (JSON)</button>' +
        '<button class="btn small ghost" id="borrar-propias">Eliminar todas mis preguntas</button></div><div id="confirm-propias"></div>' : '') +
      '</div></div>');

    /* Archivos */
    var inp = U.$('#subir');
    function subir(files) {
      var l = Array.prototype.slice.call(files || []);
      if (!l.length) return;
      Promise.all(l.map(function (f) { return Archivos.guardar(f); }))
        .then(function () { U.toast(l.length + ' archivo(s) guardado(s)'); A.rutas.archivos(); })
        .catch(function () { U.toast('No se pudo guardar (¿espacio insuficiente?)'); });
    }
    if (inp) {
      inp.onchange = function () { subir(inp.files); };
      var d = U.$('#drop');
      d.ondragover = function (e) { e.preventDefault(); d.classList.add('over'); };
      d.ondragleave = function () { d.classList.remove('over'); };
      d.ondrop = function (e) { e.preventDefault(); d.classList.remove('over'); subir(e.dataTransfer.files); };
    }
    U.$$('[data-ver]').forEach(function (b) {
      b.onclick = function () { Archivos.abrirURL(b.dataset.ver).then(function (u) { if (u) window.open(u, '_blank'); }); };
    });
    U.$$('[data-borrar]').forEach(function (b) {
      b.onclick = function () {
        if (b.dataset.confirmar) { Archivos.borrar(b.dataset.borrar).then(function () { U.toast('Archivo eliminado'); A.rutas.archivos(); }); return; }
        b.dataset.confirmar = '1'; b.textContent = '¿Eliminar?'; b.classList.add('primary');
      };
    });

    /* Hoja de respuestas */
    function claves() { return Propias.leerClaves(U.$('#p-claves').value); }
    function info() {
      var k = claves(), n = Object.keys(k).length;
      U.$('#p-info').textContent = n ? n + ' pregunta(s) detectada(s)' : '';
    }
    U.$('#p-claves').oninput = info;
    U.$('#p-archivo').onchange = function () {
      var nom = U.$('#p-nombre');
      if (!nom.value) nom.value = (U.$('#p-archivo').selectedOptions[0].textContent || '').replace(/\.[^.]+$/, '');
    };
    U.$('#p-guardar').onclick = function () {
      var nombre = U.$('#p-nombre').value.trim();
      var k = claves(), nums = Object.keys(k).map(Number).sort(function (a, b) { return a - b; });
      var ejes = U.$('#p-ejes').value.toUpperCase().replace(/[^NAGDP]/g, '');
      var o = Number(U.$('#p-alts').value);
      if (!nombre) { U.toast('Escribe un nombre para la prueba'); return; }
      if (!nums.length) { U.toast('Escribe la clave de respuestas'); return; }
      var malas = nums.filter(function (n) { return k[n] && 'ABCDE'.indexOf(k[n]) >= o; });
      if (malas.length) { U.toast('La pregunta ' + malas[0] + ' tiene una letra fuera de A–' + 'ABCDE'[o - 1]); return; }
      var tipo = U.$('#p-tipo').value;
      var p = {
        id: 'propia-' + Date.now().toString(36), prueba: tipo, nombre: nombre, minutos: Math.max(5, Number(U.$('#p-min').value) || 120),
        archivo: U.$('#p-archivo').value || null,
        items: nums.map(function (n, i) {
          return { n: n, k: k[n], e: ejes[i] || 'X', t: 'pregunta ' + n + ' de ' + nombre, o: o };
        })
      };
      if (!Propias.guardarPrueba(p)) { U.toast('No hay espacio para guardar la prueba'); return; }
      U.toast('Prueba guardada. Recargando para sumarla al banco…');
      setTimeout(function () { location.reload(); }, 1200);
    };
    U.$$('[data-borrar-prueba]').forEach(function (b) {
      b.onclick = function () {
        if (b.dataset.confirmar) { Propias.borrarPrueba(b.dataset.borrarPrueba); A.rutas.archivos(); return; }
        b.dataset.confirmar = '1'; b.textContent = '¿seguro? clic otra vez para eliminar';
      };
    });

    /* Preguntas */
    U.$('#plantilla').onclick = function () { descargar('plantilla-preguntas-ecep.csv', Propias.plantillaCSV(), 'text/csv;charset=utf-8'); };
    U.$('#importar').onchange = function (ev) {
      var f = ev.target.files[0]; if (!f) return;
      f.text().then(function (t) {
        var r;
        try { r = Propias.importar(t, f.name, window.ECEP_SUBEJES); } catch (err) {
          U.$('#imp-res').innerHTML = '<div class="feedback bad">No se pudo leer el archivo: ' + U.esc(err.message) + '</div>'; return;
        }
        U.$('#imp-res').innerHTML = '<div class="feedback ' + (r.agregadas ? 'ok' : 'bad') + '"><p><b>' + r.agregadas + ' pregunta(s) agregada(s).</b>' +
          (r.agregadas ? ' Recargando para sumarlas al banco…' : '') + '</p>' +
          (r.errores.length ? '<p>Filas con problemas (no se agregaron):</p><ul>' + r.errores.slice(0, 15).map(function (e) { return '<li>' + U.esc(e) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
        if (r.agregadas) setTimeout(function () { location.reload(); }, r.errores.length ? 4000 : 1500);
      });
    };
    var ex = U.$('#exp-propias');
    if (ex) ex.onclick = function () { descargar('mis-preguntas-ecep.json', JSON.stringify(Propias.preguntas(), null, 2), 'application/json'); };
    var bp = U.$('#borrar-propias');
    if (bp) bp.onclick = function () {
      U.$('#confirm-propias').innerHTML = '<div class="feedback bad"><p>¿Eliminar tus ' + propias.length + ' preguntas propias? No se puede deshacer (exporta antes si quieres conservarlas).</p>' +
        '<button class="btn small" id="bp-no">Cancelar</button> <button class="btn small primary" id="bp-si">Sí, eliminar</button></div>';
      U.$('#bp-no').onclick = function () { U.$('#confirm-propias').innerHTML = ''; };
      U.$('#bp-si').onclick = function () { Propias.guardarPreguntas([]); location.reload(); };
    };
  }
})();
