/*
 * Gráficos de avance en SVG (sin dependencias).
 *  - linea(series, opts): una o más series de porcentaje (0–1) en un eje de 0 a 100 %.
 *  - columnas(datos, opts): cantidades por categoría (p. ej. respuestas por semana).
 * Cada punto o columna muestra un recuadro con el detalle al pasar el mouse o tocarlo.
 * Los colores de serie siguen un orden fijo y validado (azul, naranjo, aguamarina) y cada serie
 * lleva su nombre al final de la línea, de modo que la identidad no depende solo del color.
 */
(function () {
  var H = 240, M = { t: 16, r: 92, b: 34, l: 44 };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pct(v) { return Math.round(v * 100) + '%'; }

  /* Etiquetas del eje X: como máximo ~8 visibles para que no se encimen. */
  function cadaCuanto(n) { return Math.max(1, Math.ceil(n / 8)); }

  /*
   * series: [{ nombre, slot (1–3), puntos: [{ x: índice 0..n-1, y: 0..1, tip: 'texto' }] }]
   * opts: { etiquetas: ['ene 3', ...] (largo n), alto, meta (0..1 opcional, línea de referencia) }
   */
  function linea(series, opts) {
    opts = opts || {};
    var W = Math.min(opts.ancho || 640, Math.max(340, (window.innerWidth || 1200) - 60));
    var n = opts.etiquetas.length;
    var mr = series.length > 1 || opts.rotular || opts.meta != null ? M.r : 24;
    var w = W - M.l - mr, h = (opts.alto || H) - M.t - M.b;
    function X(i) { return M.l + (n <= 1 ? w / 2 : i * w / (n - 1)); }
    function Y(v) { return M.t + (1 - v) * h; }
    var svg = '<svg class="viz" viewBox="0 0 ' + W + ' ' + (opts.alto || H) + '" role="img" aria-label="' + esc(opts.titulo || 'Gráfico de avance') + '">';
    [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
      svg += '<line class="viz-grid' + (v === 0 ? ' base' : '') + '" x1="' + M.l + '" x2="' + (M.l + w) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/>' +
        '<text class="viz-ax" x="' + (M.l - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + pct(v) + '</text>';
    });
    if (opts.meta != null) {
      svg += '<line class="viz-meta" x1="' + M.l + '" x2="' + (M.l + w) + '" y1="' + Y(opts.meta) + '" y2="' + Y(opts.meta) + '"/>' +
        '<text class="viz-ax" x="' + (M.l + w + 6) + '" y="' + (Y(opts.meta) + 4) + '">meta ' + pct(opts.meta) + '</text>';
    }
    var paso = cadaCuanto(n);
    opts.etiquetas.forEach(function (et, i) {
      if (i % paso && i !== n - 1) return;
      svg += '<text class="viz-ax" x="' + X(i) + '" y="' + (M.t + h + 20) + '" text-anchor="middle">' + esc(et) + '</text>';
    });
    // Nombres al final de cada línea, separados si quedan muy cerca
    var finales = series.filter(function (s) { return s.puntos.length; }).map(function (s) {
      var u = s.puntos[s.puntos.length - 1];
      return { s: s, x: X(u.x), y: Y(u.y) };
    }).sort(function (a, b) { return a.y - b.y; });
    for (var k = 1; k < finales.length; k++) if (finales[k].y - finales[k - 1].y < 14) finales[k].y = finales[k - 1].y + 14;

    series.forEach(function (s) {
      if (!s.puntos.length) return;
      var d = s.puntos.map(function (p, j) { return (j ? 'L' : 'M') + X(p.x).toFixed(1) + ' ' + Y(p.y).toFixed(1); }).join(' ');
      svg += '<path class="viz-line s' + s.slot + '" d="' + d + '"/>';
      s.puntos.forEach(function (p) {
        svg += '<g class="viz-pt" tabindex="0" data-tip="' + esc(p.tip) + '"><circle class="hit" cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="14"/>' +
          '<circle class="dot s' + s.slot + '" cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="4.5"/></g>';
      });
    });
    if (series.length > 1 || opts.rotular) {
      finales.forEach(function (f) {
        svg += '<text class="viz-lab" x="' + (f.x + 10) + '" y="' + (f.y + 4) + '">' + esc(f.s.nombre) + '</text>';
      });
    }
    return svg + '</svg>';
  }

  /* datos: [{ et: 'etiqueta', v: número, tip: 'texto' }] */
  function columnas(datos, opts) {
    opts = opts || {};
    var W = Math.min(opts.ancho || 640, Math.max(340, (window.innerWidth || 1200) - 60));
    var alto = opts.alto || 200;
    var w = W - M.l - 20, h = alto - M.t - M.b;
    var max = Math.max(1, Math.max.apply(null, datos.map(function (d) { return d.v; })));
    var paso = Math.pow(10, Math.floor(Math.log10(max)));
    var tope = Math.ceil(max / paso) * paso;
    function Y(v) { return M.t + (1 - v / tope) * h; }
    var bw = w / datos.length;
    var svg = '<svg class="viz" viewBox="0 0 ' + W + ' ' + alto + '" role="img" aria-label="' + esc(opts.titulo || 'Gráfico de columnas') + '">';
    [0, 0.5, 1].forEach(function (f) {
      var v = tope * f;
      svg += '<line class="viz-grid' + (f === 0 ? ' base' : '') + '" x1="' + M.l + '" x2="' + (M.l + w) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/>' +
        '<text class="viz-ax" x="' + (M.l - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + Math.round(v) + '</text>';
    });
    var cada = cadaCuanto(datos.length);
    datos.forEach(function (d, i) {
      var x = M.l + i * bw, ancho = Math.max(4, bw - 6), y = Y(d.v), alt = M.t + h - y;
      var r = Math.min(4, alt / 2, ancho / 2);
      // Columna con extremo superior redondeado, apoyada en la base
      var path = alt > 0 ? 'M' + (x + 3) + ' ' + (M.t + h) + ' V' + (y + r) + ' Q' + (x + 3) + ' ' + y + ' ' + (x + 3 + r) + ' ' + y +
        ' H' + (x + 3 + ancho - r) + ' Q' + (x + 3 + ancho) + ' ' + y + ' ' + (x + 3 + ancho) + ' ' + (y + r) + ' V' + (M.t + h) + ' Z' : '';
      svg += '<g class="viz-pt" tabindex="0" data-tip="' + esc(d.tip) + '"><rect class="hit" x="' + x + '" y="' + M.t + '" width="' + bw + '" height="' + h + '"/>' +
        (path ? '<path class="col s1" d="' + path + '"/>' : '') + '</g>';
      if (i % cada === 0 || i === datos.length - 1) svg += '<text class="viz-ax" x="' + (x + bw / 2) + '" y="' + (M.t + h + 20) + '" text-anchor="middle">' + esc(d.et) + '</text>';
    });
    return svg + '</svg>';
  }

  function leyenda(items) {
    return '<div class="viz-legend">' + items.map(function (it) {
      return '<span><i class="s' + it.slot + '"></i>' + esc(it.nombre) + '</span>';
    }).join('') + '</div>';
  }

  /* Recuadro flotante compartido por todos los gráficos */
  var tip = null;
  function mostrar(g) {
    if (!tip) { tip = document.createElement('div'); tip.className = 'viz-tip'; tip.setAttribute('role', 'status'); document.body.appendChild(tip); }
    tip.textContent = g.getAttribute('data-tip');
    var r = g.getBoundingClientRect();
    tip.style.display = 'block';
    var tw = tip.offsetWidth;
    var left = Math.min(window.innerWidth - tw - 8, Math.max(8, r.left + r.width / 2 - tw / 2));
    tip.style.left = left + 'px';
    tip.style.top = (window.scrollY + r.top - tip.offsetHeight - 8) + 'px';
  }
  function ocultar() { if (tip) tip.style.display = 'none'; }
  ['mouseover', 'focusin', 'click'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var g = e.target.closest && e.target.closest('.viz-pt');
      if (g) mostrar(g); else if (ev !== 'mouseover') ocultar();
    });
  });
  document.addEventListener('mouseout', function (e) { if (e.target.closest && e.target.closest('.viz-pt')) ocultar(); });
  window.addEventListener('hashchange', ocultar);

  window.Graficos = { linea: linea, columnas: columnas, leyenda: leyenda };
})();
