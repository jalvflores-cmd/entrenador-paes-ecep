/*
 * Valida la estructura del banco de preguntas y los generadores de juegos.
 * Uso: node tests/validar-banco.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ctx = { window: {}, console };
vm.createContext(ctx);
const raiz = path.join(__dirname, '..', 'js');
['data/temario.js', 'data/preguntas-numeros-algebra.js', 'data/preguntas-geometria-datos.js', 'data/preguntas-pedagogia.js']
  .forEach((f) => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f }));

const { ECEP_BANCO: banco, ECEP_SUBEJES: subejes } = ctx.window;
const errores = [];
const ids = new Set();
const porSub = {};

banco.forEach((q) => {
  const e = (m) => errores.push(`${q.id}: ${m}`);
  if (ids.has(q.id)) e('id duplicado');
  ids.add(q.id);
  if (!subejes[q.sub]) e(`subeje desconocido ${q.sub}`);
  if (!q.id.startsWith(q.sub)) e('el id no coincide con el subeje');
  if (![1, 2, 3].includes(q.dif)) e('dificultad inválida');
  if (![null, 'M1', 'M2'].includes(q.paes)) e('etiqueta PAES inválida');
  if (q.sub.startsWith('P') && q.paes) e('los ítems pedagógicos no llevan etiqueta PAES');
  if (!q.enun || !q.pista || !q.ped) e('faltan enunciado, pista o nota pedagógica');
  if (!Array.isArray(q.alts) || q.alts.length !== 4) e('debe tener 4 alternativas');
  else {
    const correctas = q.alts.filter((a) => a.ok).length;
    if (correctas !== 1) e(`debe tener exactamente 1 alternativa correcta (tiene ${correctas})`);
    q.alts.forEach((a, i) => {
      if (!a.t || !a.fb) e(`alternativa ${i + 1} sin texto o retroalimentación`);
      if (a.fb && a.fb.length < 25) e(`retroalimentación demasiado breve en alternativa ${i + 1}`);
    });
    const textos = q.alts.map((a) => a.t);
    if (new Set(textos).size !== textos.length) e('alternativas repetidas');
  }
  if (!Array.isArray(q.pasos) || q.pasos.length < 2) e('debe tener al menos 2 pasos de resolución');
  else q.pasos.forEach((p, i) => { if (!p.p || !p.r) e(`paso ${i + 1} incompleto`); });
  porSub[q.sub] = (porSub[q.sub] || 0) + 1;
});

Object.keys(subejes).forEach((s) => { if (!porSub[s]) errores.push(`subeje ${s} sin preguntas`); });

// Generadores de juegos: 4 opciones distintas y una sola correcta
const ctxJ = { window: { U: { barajar: (a) => a.slice() } }, console };
ctxJ.U = ctxJ.window.U;
vm.createContext(ctxJ);
vm.runInContext(fs.readFileSync(path.join(raiz, 'juegos.js'), 'utf8'), ctxJ, { filename: 'juegos.js' });
for (let i = 0; i < 3000; i++) {
  const g = ctxJ.window.Juegos.generar();
  const vals = g.opciones.map((o) => o.v);
  if (g.opciones.length !== 4) errores.push(`juego: ${g.q} no tiene 4 opciones`);
  if (new Set(vals.map((v) => v.toFixed(9))).size !== 4) errores.push(`juego: ${g.q} tiene opciones repetidas ${g.opciones.map((o) => o.s)}`);
  if (vals.filter((v) => Math.abs(v - g.ok.v) < 1e-9).length !== 1) errores.push(`juego: ${g.q} no tiene exactamente una correcta`);
}

console.log(`Ítems: ${banco.length}`);
console.log('Por subeje:', JSON.stringify(porSub));
if (errores.length) {
  console.error(`\n${errores.length} problema(s):\n- ` + [...new Set(errores)].slice(0, 40).join('\n- '));
  process.exit(1);
}
console.log('✔ Banco y generadores válidos');

// Pruebas oficiales DEMRE: claves válidas, numeración sin repetir, ejes conocidos
const ctxD = { window: {}, console };
vm.createContext(ctxD);
vm.runInContext(fs.readFileSync(path.join(raiz, 'data/demre-oficiales.js'), 'utf8'), ctxD);
const erroresD = [];
let nD = 0;
ctxD.window.DEMRE_PRUEBAS.forEach((p) => {
  const vistos = new Set();
  if (!/^https:\/\/demre\.cl\//.test(p.pdf) || !/^https:\/\/(portal)?demre\.cl\//.test(p.clavijero)) erroresD.push(`${p.id}: enlaces no oficiales`);
  p.items.forEach((it) => {
    nD++;
    if (vistos.has(it.n)) erroresD.push(`${p.id} #${it.n}: número repetido`);
    vistos.add(it.n);
    const letras = 'ABCDE'.slice(0, it.o || 4);
    if (it.k !== null && !letras.includes(it.k)) erroresD.push(`${p.id} #${it.n}: clave ${it.k} inválida`);
    if (!'NAGD'.includes(it.e)) erroresD.push(`${p.id} #${it.n}: eje ${it.e}`);
    if (!it.t) erroresD.push(`${p.id} #${it.n}: sin tema`);
  });
});
console.log(`Pruebas DEMRE: ${ctxD.window.DEMRE_PRUEBAS.length} (${nD} preguntas)`);
if (erroresD.length) { console.error(erroresD.join('\n')); process.exit(1); }
console.log('✔ Pruebas oficiales válidas');

// Pruebas ECEP anteriores (CPEIP): clave para cada pregunta, numeración correlativa, subeje del temario, PDF existente o enlace
const ctxE = { window: {} };
vm.createContext(ctxE);
vm.runInContext(fs.readFileSync(path.join(raiz, 'data/ecep-anteriores.js'), 'utf8'), ctxE);
const SUBS = new Set(['N1', 'N2', 'A1', 'A2', 'G1', 'G2', 'G3', 'G4', 'D1', 'D2', 'P1', 'P2', 'P3']);
const erroresE = [];
let nE = 0;
ctxE.window.ECEP_ANTERIORES.forEach((p) => {
  if (/^https?:/.test(p.pdf) ? !/^https:\/\//.test(p.pdf) : !(fs.existsSync(path.join(raiz, '..', p.pdf)) || /^https:\/\//.test(p.web))) erroresE.push(`${p.id}: falta el cuadernillo ${p.pdf}`);
  p.items.forEach((it, i) => {
    nE++;
    if (it.n !== i + 1) erroresE.push(`${p.id} #${it.n}: numeración no correlativa`);
    if (!'ABCD'.includes(it.k) || it.k.length !== 1) erroresE.push(`${p.id} #${it.n}: clave ${it.k} inválida`);
    if (!SUBS.has(it.s)) erroresE.push(`${p.id} #${it.n}: subeje ${it.s}`);
    if (!it.t) erroresE.push(`${p.id} #${it.n}: sin tema`);
  });
});
console.log(`Pruebas ECEP anteriores: ${ctxE.window.ECEP_ANTERIORES.length} (${nE} preguntas)`);
if (erroresE.length) { console.error(erroresE.join('\n')); process.exit(1); }
console.log('✔ Pruebas ECEP anteriores válidas');

// ECEP Educación Parvularia: temario 2026, pruebas 2017–2024 y su paso al banco
const ctxP = { window: {}, console };
vm.createContext(ctxP);
['data/temario.js', 'data/ecep-parvularia.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctxP, { filename: f }));
const erroresP = [];
const subsPar = new Set();
ctxP.window.ECEP_TEMARIO_PARVULARIA.forEach((d) => d.subejes.forEach((s) => {
  if (!/^EP-/.test(s.id)) erroresP.push(`subeje ${s.id}: debe empezar con EP-`);
  if (!s.indicadores.length) erroresP.push(`subeje ${s.id}: sin indicadores`);
  subsPar.add(s.id);
}));
const usoPar = {};
let nP = 0;
ctxP.window.ECEP_PARVULARIA.forEach((p) => {
  if (p.asig !== 'par') erroresP.push(`${p.id}: falta asig 'par'`);
  if (!/^https:\/\//.test(p.web)) erroresP.push(`${p.id}: falta el enlace al cuadernillo`);
  p.items.forEach((it, i) => {
    nP++;
    if (it.n !== i + 1) erroresP.push(`${p.id} #${it.n}: numeración no correlativa`);
    if (!'ABCD'.includes(it.k) || it.k.length !== 1) erroresP.push(`${p.id} #${it.n}: clave ${it.k} inválida`);
    if (!subsPar.has(it.s)) erroresP.push(`${p.id} #${it.n}: subeje ${it.s}`);
    if (!it.t) erroresP.push(`${p.id} #${it.n}: sin tema`);
    usoPar[it.s] = (usoPar[it.s] || 0) + 1;
  });
});
subsPar.forEach((s) => { if (!usoPar[s]) erroresP.push(`subeje ${s} sin preguntas`); });
if (Object.keys(ctxP.window.ECEP_SUBEJES).filter((k) => /^EP-/.test(k)).length !== subsPar.size) erroresP.push('los subejes de Parvularia no quedaron en ECEP_SUBEJES');
// Las preguntas pasan al banco con la asignatura marcada
const ctxB = { window: Object.assign({}, ctxP.window, { ECEP_BANCO: [], ECEP_ANTERIORES: [] }), location: { hostname: 'localhost' }, document: { addEventListener() {} }, console };
vm.createContext(ctxB);
vm.runInContext(fs.readFileSync(path.join(raiz, 'banco-oficial.js'), 'utf8'), ctxB, { filename: 'banco-oficial.js' });
const bancoPar = ctxB.window.ECEP_BANCO.filter((q) => q.asig === 'par');
if (bancoPar.length !== nP) erroresP.push(`al banco pasaron ${bancoPar.length} de ${nP} preguntas`);
bancoPar.forEach((q) => { if (q.alts.filter((a) => a.ok).length !== 1 || !/^EP-/.test(q.sub)) erroresP.push(`${q.id}: ítem del banco inválido`); });
console.log(`Pruebas ECEP Educación Parvularia: ${ctxP.window.ECEP_PARVULARIA.length} (${nP} preguntas)`, JSON.stringify(usoPar));
if (erroresP.length) { console.error(erroresP.join('\n')); process.exit(1); }
console.log('✔ ECEP Educación Parvularia válida');
