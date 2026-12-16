/*
 * Juegos: "Cálculo relámpago" (agilidad contra el reloj) y "Memoria de fórmulas".
 * En el cálculo relámpago, los distractores se generan a partir de errores típicos,
 * y al final se explica cada error cometido (aprendizaje basado en errores).
 */
(function () {
  'use strict';

  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function mcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
  function frac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    var g = mcd(n, d); n /= g; d /= g;
    return { s: d === 1 ? fmt(n) : fmt(n) + '/' + d, v: n / d };
  }
  function fmt(n) { return n < 0 ? '−' + Math.abs(n) : String(n); }
  function num(n) { return { s: fmt(n), v: n }; }

  /* Cada generador devuelve { q, ok: {s, v}, dis: [{s, v, por}], exp } */
  var GENERADORES = [
    function potencia() {
      var b = rnd([2, 3, 4, 5, 10]);
      var e = rnd([-3, -2, -1, 0, 2, 3]);
      if (Math.pow(b, Math.abs(e)) > 1000) e = e < 0 ? -2 : 2;
      var p = Math.pow(b, Math.abs(e));
      var q = b + '<sup>' + fmt(e) + '</sup>';
      if (e < 0) return {
        q: q, ok: frac(1, p),
        dis: [{ s: '−' + p, v: -p, por: 'exponente negativo ≠ resultado negativo' }, num(b * e), frac(1, b * Math.abs(e))],
        exp: b + '<sup>' + fmt(e) + '</sup> = 1/' + b + '<sup>' + Math.abs(e) + '</sup> = 1/' + p + '. El exponente negativo indica recíproco, no signo negativo.'
      };
      if (e === 0) return { q: q, ok: num(1), dis: [num(0), num(b), frac(1, b)], exp: 'Toda potencia de base distinta de 0 y exponente 0 vale 1 (' + b + '<sup>1</sup>/' + b + '<sup>1</sup> = ' + b + '<sup>0</sup>).' };
      return { q: q, ok: num(p), dis: [num(b * e), num(Math.pow(b, e - 1)), num(Math.pow(e, b))], exp: b + '<sup>' + e + '</sup> = ' + b + ' multiplicado ' + e + ' veces = ' + p + ' (no ' + b + '·' + e + ').' };
    },
    function raiz() {
      if (Math.random() < 0.7) {
        var n = 2 + Math.floor(Math.random() * 14);
        return { q: '√' + n * n, ok: num(n), dis: [num(n * n / 2), num(n + 1), num(n - 1)], exp: n + '² = ' + n * n + ', por lo tanto √' + n * n + ' = ' + n + '.' };
      }
      var m = 2 + Math.floor(Math.random() * 4);
      return { q: '∛' + m * m * m, ok: num(m), dis: [num(m * m * m / 3), num(m * m), num(m + 1)], exp: m + '³ = ' + m * m * m + ', por lo tanto ∛' + m * m * m + ' = ' + m + '.' };
    },
    function logaritmo() {
      var b = rnd([2, 3, 5, 10]);
      var e = rnd([-2, -1, 0, 1, 2, 3]);
      var X = e >= 0 ? String(Math.pow(b, e)) : '1/' + Math.pow(b, -e);
      var base = b === 10 ? 'log ' : 'log<sub>' + b + '</sub> ';
      return {
        q: base + X, ok: num(e),
        dis: [num(-e), num(e + 1), num(e === 0 ? b : e * b)],
        exp: b + '<sup>' + fmt(e) + '</sup> = ' + X + ', entonces ' + base + X + ' = ' + fmt(e) + '. El logaritmo es un exponente.'
      };
    },
    function potenciaI() {
      var n = 5 + Math.floor(Math.random() * 40);
      var vals = ['1', 'i', '−1', '−i'];
      var r = n % 4;
      return {
        q: 'i<sup>' + n + '</sup>', ok: { s: vals[r], v: r },
        dis: vals.filter(function (_, k) { return k !== r; }).map(function (s, k) { return { s: s, v: 10 + k }; }),
        exp: 'Las potencias de i se repiten cada 4: ' + n + ' = 4·' + Math.floor(n / 4) + ' + ' + r + ', así que i<sup>' + n + '</sup> = i<sup>' + r + '</sup> = ' + vals[r] + '.'
      };
    },
    function porcentaje() {
      var casos = [[5, 80], [10, 350], [15, 200], [20, 450], [25, 360], [30, 250], [40, 150], [12, 50], [75, 120], [60, 85], [35, 200], [5, 640]];
      var c = rnd(casos), p = c[0], N = c[1], a = p * N / 100;
      return {
        q: p + '% de ' + N, ok: num(a),
        dis: [num(N - a), num(a * 10), num(Math.round(N / p))],
        exp: p + '% de ' + N + ' = ' + p + '/100 · ' + N + ' = ' + a + '.'
      };
    },
    function fracciones() {
      var b = 2 + Math.floor(Math.random() * 5), d;
      do { d = 2 + Math.floor(Math.random() * 5); } while (d === b);
      var a = 1 + Math.floor(Math.random() * (b - 1)), c = 1 + Math.floor(Math.random() * (d - 1));
      var ok = frac(a * d + c * b, b * d);
      return {
        q: a + '/' + b + ' + ' + c + '/' + d, ok: ok,
        dis: [{ s: (a + c) + '/' + (b + d), v: (a + c) / (b + d) }, { s: (a + c) + '/' + (b * d), v: (a + c) / (b * d) }, frac(a * c, b * d)],
        exp: 'Se iguala el denominador: (' + a + '·' + d + ' + ' + c + '·' + b + ')/' + (b * d) + ' = ' + ok.s + '. Error frecuente: sumar numeradores y denominadores.'
      };
    },
    function moduloComplejo() {
      var t = rnd([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]);
      var s = Math.random() < 0.5 ? '−' : '+';
      return {
        q: '|' + t[0] + ' ' + s + ' ' + t[1] + 'i|', ok: num(t[2]),
        dis: [num(t[0] + t[1]), num(t[0] * t[0] + t[1] * t[1]), num(Math.abs(t[1] - t[0]))],
        exp: '|a + bi| = √(a² + b²) = √(' + t[0] * t[0] + ' + ' + t[1] * t[1] + ') = ' + t[2] + '.'
      };
    },
    function anguloInscrito() {
      var th = rnd([40, 60, 80, 100, 120, 140, 160]);
      return {
        q: '<small>Ángulo del centro ' + th + '°.<br>¿Ángulo inscrito (mismo arco)?</small>', ok: num(th / 2),
        dis: [num(th), num(2 * th), num(180 - th)],
        exp: 'El ángulo inscrito mide la mitad del ángulo del centro que subtiende el mismo arco: ' + th + '°/2 = ' + th / 2 + '°.'
      };
    },
    function vertice() {
      var b = rnd([-8, -6, -4, -2, 2, 4, 6, 8]), c = rnd([-5, -3, 1, 2, 7]);
      return {
        q: '<small>Abscisa del vértice de<br>y = x² ' + (b < 0 ? '− ' + -b : '+ ' + b) + 'x ' + (c < 0 ? '− ' + -c : '+ ' + c) + '</small>', ok: num(-b / 2),
        dis: [num(b / 2), num(-b), num(c)],
        exp: 'x<sub>v</sub> = −b/(2a) = ' + fmt(-b) + '/2 = ' + fmt(-b / 2) + '.'
      };
    }
  ];

  function generar() {
    var g = rnd(GENERADORES)();
    var vistos = [g.ok.v], opciones = [g.ok];
    g.dis.forEach(function (d) {
      if (opciones.length < 4 && isFinite(d.v) && vistos.every(function (v) { return Math.abs(v - d.v) > 1e-9; })) { opciones.push(d); vistos.push(d.v); }
    });
    var k = 2;
    while (opciones.length < 4) { // completar con valores cercanos si hubo repetidos
      var v = g.ok.v + k; k = k > 0 ? -k : -k + 1;
      if (vistos.every(function (x) { return Math.abs(x - v) > 1e-9; })) { opciones.push(num(Math.round(v * 100) / 100)); vistos.push(v); }
    }
    g.opciones = U.barajar(opciones);
    return g;
  }

  /* ───────────── Cálculo relámpago ───────────── */
  function agilidad(main, cadaSegundo, limpiar) {
    var est = Store.estado.juegos.agilidad;
    var DURACION = 60;
    var juego;

    function inicio() {
      main.innerHTML = '<div class="stack"><a href="#/juegos">← Juegos</a><div class="card" style="text-align:center"><div class="emoji">⚡</div><h1>Cálculo relámpago</h1>' +
        '<p>Tienes <b>' + DURACION + ' segundos</b>. Cada acierto suma 1 punto y cada racha de 5 aciertos suma 1 punto extra. Puedes usar las teclas 1 a 4.</p>' +
        '<p class="muted">Récord actual: <b>' + est.record + '</b></p><button class="btn primary" id="start">¡Comenzar!</button></div></div>';
      document.getElementById('start').onclick = comenzar;
    }

    function comenzar() {
      juego = { puntos: 0, aciertos: 0, total: 0, racha: 0, errores: [], fin: Date.now() + DURACION * 1000 };
      siguiente();
      cadaSegundo(tick);
      document.addEventListener('keydown', teclas);
    }
    function teclas(e) {
      if (!juego || !document.getElementById('game-opts')) { document.removeEventListener('keydown', teclas); return; }
      var n = Number(e.key);
      if (n >= 1 && n <= 4) responder(n - 1);
    }
    function tick() {
      var t = document.getElementById('g-timer');
      var resta = Math.ceil((juego.fin - Date.now()) / 1000);
      if (resta <= 0) { terminar(); return; }
      if (t) { t.textContent = '⏳ ' + resta + ' s'; t.className = 'timer' + (resta <= 10 ? ' bad' : ''); }
    }
    function siguiente() {
      juego.actual = generar();
      var g = juego.actual;
      main.innerHTML = '<div class="stack"><div class="row"><b>⚡ Cálculo relámpago</b><span class="spacer"></span><span>Puntos: <b>' + juego.puntos + '</b></span>' +
        (juego.racha >= 2 ? '<span class="badge">🔥 racha ' + juego.racha + '</span>' : '') +
        '<span id="g-timer" class="timer">⏳ ' + Math.max(0, Math.ceil((juego.fin - Date.now()) / 1000)) + ' s</span></div>' +
        '<div class="card" id="g-card"><div class="game-q">' + g.q + '</div><div class="game-opts" id="game-opts">' +
        g.opciones.map(function (o, k) { return '<button class="btn" data-k="' + k + '"><small class="muted">' + (k + 1) + '</small>&nbsp;' + o.s + '</button>'; }).join('') +
        '</div></div></div>';
      Array.prototype.forEach.call(main.querySelectorAll('[data-k]'), function (b) { b.onclick = function () { responder(Number(b.dataset.k)); }; });
    }
    function responder(k) {
      if (Date.now() >= juego.fin) { terminar(); return; }
      var g = juego.actual, o = g.opciones[k];
      juego.total++;
      var ok = Math.abs(o.v - g.ok.v) < 1e-9;
      if (ok) {
        juego.aciertos++; juego.racha++; juego.puntos++;
        if (juego.racha % 5 === 0) juego.puntos++;
      } else {
        juego.racha = 0;
        juego.errores.push({ q: g.q, ok: g.ok.s, elegida: o.s, por: o.por, exp: g.exp });
      }
      siguiente();
      var card = document.getElementById('g-card');
      if (card) card.classList.add(ok ? 'flash-ok' : 'flash-bad');
    }
    function terminar() {
      limpiar();
      document.removeEventListener('keydown', teclas);
      var nuevoRecord = juego.puntos > est.record;
      est.partidas++;
      if (nuevoRecord) est.record = juego.puntos;
      var k = Store.hoy(); Store.estado.dias[k] = (Store.estado.dias[k] || 0) + juego.total; // cuenta como práctica del día
      Store.guardar();
      main.innerHTML = '<div class="stack"><a href="#/juegos">← Juegos</a><div class="card" style="text-align:center"><h1>' + (nuevoRecord ? '🏆 ¡Nuevo récord!' : '⏱ ¡Tiempo!') + '</h1>' +
        '<p style="font-size:1.4rem"><b>' + juego.puntos + '</b> puntos · ' + juego.aciertos + ' de ' + juego.total + ' correctas</p>' +
        '<p class="muted">Récord: ' + est.record + '</p><button class="btn primary" id="otra">Jugar otra vez</button></div>' +
        (juego.errores.length ? '<div class="card"><h2>Aprende de tus errores</h2>' + juego.errores.map(function (e) {
          return '<div class="analysis-item"><span class="mark bad">✗</span><div><b>' + e.q.replace(/<br>/g, ' ') + '</b> → elegiste ' + e.elegida + ', la respuesta es <b>' + e.ok + '</b>' +
            (e.por ? ' <span class="badge">' + e.por + '</span>' : '') + '<br><span class="muted">' + e.exp + '</span></div></div>';
        }).join('') + '</div>' : '') + '</div>';
      document.getElementById('otra').onclick = comenzar;
    }
    inicio();
  }

  /* ───────────── Memoria de fórmulas ───────────── */
  var PARES = [
    ['Volumen del cono', '(1/3)·π·r²·h'],
    ['Volumen de la esfera', '(4/3)·π·r³'],
    ['Área de la esfera', '4·π·r²'],
    ['Área de sector circular', '(α/360°)·π·r²'],
    ['Discriminante', 'b² − 4ac'],
    ['Abscisa del vértice', '−b / (2a)'],
    ['logₐ(x·y)', 'logₐx + logₐy'],
    ['Cambio de base logₐb', 'log b / log a'],
    ['Euclides: altura', 'h² = p·q'],
    ['Euclides: cateto', 'a² = c·p'],
    ['i²', '−1'],
    ['Módulo de a + bi', '√(a² + b²)'],
    ['P(A | B)', 'P(A∩B) / P(B)'],
    ['A y B independientes', 'P(A∩B) = P(A)·P(B)'],
    ['Binomial P(X = k)', 'C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ'],
    ['Estandarización Z', '(x − μ) / σ'],
    ['Área bajo homotecia de razón k', 'k² · área original'],
    ['Homotecia de centro C', 'P′ = C + k·(P − C)'],
    ['a⁻ⁿ', '1 / aⁿ'],
    ['Ángulo inscrito', 'mitad del ángulo del centro']
  ];

  function memoria(main, cadaSegundo) {
    var est = Store.estado.juegos.memoria;
    var elegidos = U.barajar(PARES).slice(0, 6);
    var cartas = [];
    elegidos.forEach(function (p, i) { cartas.push({ par: i, t: p[0] }); cartas.push({ par: i, t: p[1] }); });
    cartas = U.barajar(cartas);
    var arriba = [], hechos = 0, movs = 0, t0 = null, bloqueado = false;

    function seg() { return t0 ? (Date.now() - t0) / 1000 : 0; }
    function dibujar() {
      main.innerHTML = '<div class="stack"><a href="#/juegos">← Juegos</a><div class="row"><h1 style="margin:0">🧠 Memoria de fórmulas</h1><span class="spacer"></span>' +
        '<span>Movimientos: <b>' + movs + '</b></span><span id="m-timer" class="timer">⏱ ' + U.tiempo(seg()) + '</span></div>' +
        '<p class="muted">Une cada concepto con su fórmula. Antes de voltear, intenta recordar dónde estaba cada carta.</p>' +
        '<div class="mem-grid">' + cartas.map(function (c, i) {
          var visible = c.hecho || arriba.indexOf(i) >= 0;
          return '<button class="mem-card' + (c.hecho ? ' done' : visible ? ' up' : '') + '" data-i="' + i + '" aria-label="' + (visible ? U.esc(c.t) : 'Carta ' + (i + 1) + ' boca abajo') + '">' + (visible ? U.esc(c.t) : '?') + '</button>';
        }).join('') + '</div></div>';
      Array.prototype.forEach.call(main.querySelectorAll('[data-i]'), function (b) { b.onclick = function () { voltear(Number(b.dataset.i)); }; });
    }
    function voltear(i) {
      if (bloqueado || cartas[i].hecho || arriba.indexOf(i) >= 0) return;
      if (!t0) { t0 = Date.now(); cadaSegundo(function () { var t = document.getElementById('m-timer'); if (t) t.textContent = '⏱ ' + U.tiempo(seg()); }); }
      arriba.push(i);
      if (arriba.length === 2) {
        movs++;
        var a = cartas[arriba[0]], b = cartas[arriba[1]];
        if (a.par === b.par) {
          a.hecho = b.hecho = true; hechos++; arriba = [];
          if (hechos === elegidos.length) { fin(); return; }
        } else {
          bloqueado = true;
          setTimeout(function () { arriba = []; bloqueado = false; if (location.hash.indexOf('memoria') >= 0) dibujar(); }, 1000);
        }
      }
      dibujar();
    }
    function fin() {
      var s = Math.round(seg());
      est.partidas++;
      var record = est.mejorSeg == null || s < est.mejorSeg || (s === est.mejorSeg && movs < est.mejorMov);
      if (record) { est.mejorSeg = s; est.mejorMov = movs; }
      Store.guardar();
      main.innerHTML = '<div class="stack"><a href="#/juegos">← Juegos</a><div class="card" style="text-align:center"><h1>' + (record ? '🏆 ¡Mejor marca!' : '🎉 ¡Completado!') + '</h1>' +
        '<p style="font-size:1.3rem">' + U.tiempo(s) + ' · ' + movs + ' movimientos</p><p class="muted">Mínimo posible: ' + elegidos.length + ' movimientos</p>' +
        '<button class="btn primary" id="otra">Jugar otra vez</button></div>' +
        '<div class="card"><h2>Repasa los pares</h2><p class="muted">Cubre la columna derecha e intenta recordarla (recuperación activa).</p><div class="table-wrap"><table class="simple">' +
        elegidos.map(function (p) { return '<tr><td>' + U.esc(p[0]) + '</td><td><b>' + U.esc(p[1]) + '</b></td></tr>'; }).join('') + '</table></div></div></div>';
      document.getElementById('otra').onclick = function () { memoria(main, cadaSegundo); };
    }
    dibujar();
  }

  window.Juegos = { agilidad: agilidad, memoria: memoria, generar: generar, GENERADORES: GENERADORES };
})();
