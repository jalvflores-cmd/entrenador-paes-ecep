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

// ECEP de otras disciplinas: temarios 2026, pruebas 2017–2024, catálogo y paso al banco
const ctxO = { window: {}, console };
vm.createContext(ctxO);
['data/pruebas.js', 'data/temario.js', 'data/ecep-disciplinas.js', 'data/ecep-basica.js', 'data/ecep-media.js', 'data/ecep-especial.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctxO, { filename: f }));
const erroresO = [];
const PREFO = {};
Object.entries(ctxO.window.ENTRENADOR_ASIGNATURAS).forEach(([a, x]) => {
  if (x.modo === 'ecep' && a !== 'mat' && a !== 'par') PREFO[a] = (x.temario || '').replace('ECEP_TEMARIO_', '');
});
if (Object.keys(PREFO).length < 38) erroresO.push(`solo ${Object.keys(PREFO).length} ECEP de otras disciplinas declaradas`);
['ecep-disciplinas', 'ecep-basica', 'ecep-media', 'ecep-especial'].forEach((f) => {
  if (!fs.readFileSync(path.join(raiz, '..', 'index.html'), 'utf8').includes(`js/data/${f}.js`)) erroresO.push(`${f}.js falta en index.html`);
  if (!fs.readFileSync(path.join(raiz, '..', 'sw.js'), 'utf8').includes(`./js/data/${f}.js`)) erroresO.push(`${f}.js falta en sw.js`);
});
const storeTxt = fs.readFileSync(path.join(raiz, 'store.js'), 'utf8');
const subsO = {};
if (!/ENTRENADOR_ASIGNATURAS\[a\]\.modo === 'ecep'/.test(storeTxt)) erroresO.push('store.js no suma a ASIGS las ECEP declaradas');
Object.entries(PREFO).forEach(([a, P]) => {
  const info = ctxO.window.ENTRENADOR_ASIGNATURAS[a];
  if (!info || info.modo !== 'ecep') { erroresO.push(`${a}: no está declarada en ENTRENADOR_ASIGNATURAS`); return; }
  const enCat = ctxO.window.ENTRENADOR_PRUEBAS.ecep.grupos.some((g) => g.pruebas.some((x) => x.asig === a && x.estado === 'disponible'));
  if (!enCat) erroresO.push(`${a}: no está disponible en el catálogo ECEP`);
  const T = ctxO.window[info.temario];
  if (!T || !T.length) { erroresO.push(`${a}: falta el temario ${info.temario}`); return; }
  subsO[a] = new Set();
  T.forEach((d) => d.subejes.forEach((s) => {
    if (!s.id.startsWith(P + '-')) erroresO.push(`subeje ${s.id}: debe empezar con ${P}-`);
    if (!s.indicadores.length) erroresO.push(`subeje ${s.id}: sin indicadores`);
    if (!ctxO.window.ECEP_SUBEJES[s.id] || ctxO.window.ECEP_SUBEJES[s.id].asig !== a) erroresO.push(`subeje ${s.id}: no quedó en ECEP_SUBEJES con asig ${a}`);
    subsO[a].add(s.id);
  }));
});
const usoO = {};
let nO = 0;
const idsO = new Set();
ctxO.window.ECEP_DISCIPLINAS.forEach((p) => {
  if (idsO.has(p.id)) erroresO.push(`${p.id}: id repetido`);
  idsO.add(p.id);
  if (!subsO[p.asig]) { erroresO.push(`${p.id}: asignatura ${p.asig} desconocida`); return; }
  if (!/^https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/view$/.test(p.web)) erroresO.push(`${p.id}: falta el enlace al cuadernillo`);
  if (p.prueba !== 'ECEP' || !p.forma || !p.minutos) erroresO.push(`${p.id}: falta prueba, forma o minutos`);
  p.items.forEach((it, i) => {
    nO++;
    if (it.n !== i + 1) erroresO.push(`${p.id} #${it.n}: numeración no correlativa`);
    if (!'ABCD'.includes(it.k) || it.k.length !== 1) erroresO.push(`${p.id} #${it.n}: clave ${it.k} inválida`);
    if (!subsO[p.asig].has(it.s)) erroresO.push(`${p.id} #${it.n}: subeje ${it.s}`);
    if (!it.t) erroresO.push(`${p.id} #${it.n}: sin tema`);
    usoO[p.asig] = (usoO[p.asig] || 0) + 1;
  });
});
const ctxOB = { window: Object.assign({}, ctxO.window, { ECEP_BANCO: [], ECEP_ANTERIORES: [] }), location: { hostname: 'localhost' }, document: { addEventListener() {} }, console };
vm.createContext(ctxOB);
vm.runInContext(fs.readFileSync(path.join(raiz, 'banco-oficial.js'), 'utf8'), ctxOB, { filename: 'banco-oficial.js' });
const bancoO = ctxOB.window.ECEP_BANCO.filter((q) => PREFO[q.asig]);
if (bancoO.length !== nO) erroresO.push(`al banco pasaron ${bancoO.length} de ${nO} preguntas`);
bancoO.forEach((q) => {
  if (q.alts.filter((x) => x.ok).length !== 1 || !q.sub.startsWith(PREFO[q.asig] + '-')) erroresO.push(`${q.id}: ítem del banco inválido`);
  if (!/drive\.google\.com/.test(q.enun)) erroresO.push(`${q.id}: sin enlace al cuadernillo`);
});
console.log(`Pruebas ECEP de otras disciplinas: ${Object.keys(PREFO).length} disciplinas, ${ctxO.window.ECEP_DISCIPLINAS.length} pruebas (${nO} preguntas)`, JSON.stringify(usoO));
Object.keys(PREFO).forEach((a) => { if (!usoO[a]) erroresO.push(`${a}: sin preguntas`); });
if (erroresO.length) { console.error(erroresO.slice(0, 40).join('\n')); process.exit(1); }
console.log('✔ ECEP de otras disciplinas válida');

// PAES Competencia Lectora, Historia y Ciencias (DEMRE): enlaces oficiales, claves, subejes del temario y paso al banco
const ctxA = { window: {}, console };
vm.createContext(ctxA);
['data/pruebas.js', 'data/temario.js', 'data/paes-lectora.js', 'data/paes-historia.js', 'data/paes-ciencias.js']
  .forEach((f) => vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctxA, { filename: f }));
const erroresA = [];
const ASIG_PRUEBA = { CL: 'cl', HCS: 'his', BIO: 'bio', FIS: 'fis', QUI: 'qui', TP: 'tp' };
const usoA = {};
let nA = 0, nValidas = 0;
const idsA = new Set();
ctxA.window.PAES_PRUEBAS.forEach((p) => {
  if (idsA.has(p.id)) erroresA.push(`${p.id}: id repetido`);
  idsA.add(p.id);
  if (ASIG_PRUEBA[p.prueba] !== p.asig) erroresA.push(`${p.id}: asignatura ${p.asig} no corresponde a ${p.prueba}`);
  if (!ctxA.window.ENTRENADOR_ASIGNATURAS[p.asig]) erroresA.push(`${p.id}: asignatura ${p.asig} no declarada`);
  ['pdf', 'clavijero', 'pagina'].forEach((k) => { if (!/^https:\/\/(historico\.)?demre\.cl\//.test(p[k])) erroresA.push(`${p.id}: enlace ${k} no oficial`); });
  if (!p.forma || !p.minutos) erroresA.push(`${p.id}: falta forma o minutos`);
  const total = { CL: 65, HCS: 65 }[p.prueba] || 80;
  if (!p.seleccion && p.items.length !== total) erroresA.push(`${p.id}: tiene ${p.items.length} preguntas, se esperaban ${total}`);
  let ult = 0;
  p.items.forEach((it) => {
    nA++;
    if (it.n <= ult) erroresA.push(`${p.id} #${it.n}: numeración no creciente`);
    ult = it.n;
    const letras = 'ABCDE'.slice(0, it.o || 4);
    if (it.k !== null && !letras.includes(it.k)) erroresA.push(`${p.id} #${it.n}: clave ${it.k} inválida`);
    if (it.k) nValidas++;
    const sub = ctxA.window.ECEP_SUBEJES[it.s];
    if (!sub || !(sub.asigs || []).includes(p.asig)) erroresA.push(`${p.id} #${it.n}: subeje ${it.s} no es de ${p.asig}`);
    if (!it.t) erroresA.push(`${p.id} #${it.n}: sin tema`);
    if (ctxA.window.ENTRENADOR_ASIGNATURAS[p.asig].ciencias && !['MC', 'ME', 'MTP'].includes(it.m)) erroresA.push(`${p.id} #${it.n}: módulo ${it.m}`);
    usoA[p.asig + ':' + it.s] = (usoA[p.asig + ':' + it.s] || 0) + 1;
  });
});
Object.keys(ctxA.window.ENTRENADOR_ASIGNATURAS).filter((a) => ctxA.window.ENTRENADOR_ASIGNATURAS[a].modo === 'paes').forEach((a) => {
  const tem = ctxA.window[ctxA.window.ENTRENADOR_ASIGNATURAS[a].temario];
  if (!tem) { erroresA.push(`${a}: falta el temario`); return; }
  tem.forEach((d) => d.subejes.forEach((s) => {
    if (!s.indicadores.length) erroresA.push(`subeje ${s.id}: sin indicadores`);
    if (!usoA[a + ':' + s.id]) erroresA.push(`${a}: subeje ${s.id} sin preguntas`);
  }));
});
const ctxAB = { window: Object.assign({}, ctxA.window, { ECEP_BANCO: [], ECEP_ANTERIORES: [], DEMRE_PRUEBAS: [] }), location: { hostname: 'localhost' }, document: { addEventListener() {} }, console };
vm.createContext(ctxAB);
vm.runInContext(fs.readFileSync(path.join(raiz, 'banco-oficial.js'), 'utf8'), ctxAB, { filename: 'banco-oficial.js' });
const bancoA = ctxAB.window.ECEP_BANCO.filter((q) => ASIG_PRUEBA[q.paes]);
if (bancoA.length !== nValidas) erroresA.push(`al banco pasaron ${bancoA.length} de ${nValidas} preguntas con clave`);
bancoA.forEach((q) => { if (q.alts.filter((a) => a.ok).length !== 1 || q.asig !== ASIG_PRUEBA[q.paes]) erroresA.push(`${q.id}: ítem del banco inválido`); });
const porAsig = {};
bancoA.forEach((q) => { porAsig[q.asig] = (porAsig[q.asig] || 0) + 1; });
console.log(`Pruebas PAES Lectora, Historia y Ciencias: ${ctxA.window.PAES_PRUEBAS.length} (${nA} preguntas, ${nValidas} con clave)`, JSON.stringify(porAsig));
if (erroresA.length) { console.error([...new Set(erroresA)].slice(0, 40).join('\n')); process.exit(1); }
console.log('✔ Pruebas PAES de Lectora, Historia y Ciencias válidas');
