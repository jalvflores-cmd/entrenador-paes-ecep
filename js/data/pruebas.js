/*
 * Dos entrenadores en un mismo sitio, separados por público (02-01-2027):
 *   paes → «Entrenador PAES y SIMCE», para estudiantes.
 *   ecep → «Entrenador ECEP», para profesores.
 * La clave interna ('paes' / 'ecep') es la misma de los perfiles guardados y de la nube: no se cambia.
 * La práctica SIMCE/DIA (Lectura y Matemática, 2° a 8° básico) vive en Notalia, en la app de familias: aquí solo se enlaza.
 */
window.ENTRENADORES = {
  sitio: 'Entrenador Notalia',
  paes: { nombre: 'Entrenador PAES y SIMCE', marca: 'PAES y SIMCE', icono: '🎓', publico: 'Estudiantes', ruta: 'estudiantes' },
  ecep: { nombre: 'Entrenador ECEP', marca: 'ECEP', icono: '🧑‍🏫', publico: 'Profesores', ruta: 'profesores' }
};
window.ENTRENADOR_SIMCE = {
  nombre: 'SIMCE y DIA · Lectura y Matemática',
  para: 'Estudiantes de 2° a 8° básico',
  desc: 'Textos y desafíos por nivel, con sesiones cortas, estrellas y límite de pantalla. Está dentro de Notalia: se entra por la app de familias, con la cuenta que entrega el colegio.',
  url: 'https://www.notalia.cl/#lector'
};

/*
 * Catálogo: todas las pruebas que los entrenadores pueden llegar a cubrir.
 *
 * Hoy están disponibles todas las pruebas PAES (Competencia Lectora, M1, M2, Historia y Ciencias Sociales y las cuatro
 * de Ciencias) y, en la ECEP, todas las disciplinas de Educación Parvularia, Básica, Media, Especial y Lenguas indígenas que tienen
 * temario 2026 y pruebas anteriores publicadas (faltan EMTP y EPJA).
 * Las pruebas con `asig` se eligen tocándolas en el catálogo del inicio (Perfiles.asig): el estudiante entre las PAES
 * y el profesor/a entre las ECEP disponibles. Cada asignatura tiene su temario, su banco y su avance.
 * Para sumar una asignatura nueva:
 *   1. Cambiar su `estado` a 'disponible' (o 'en preparación' mientras se carga material).
 *   2. Agregar su temario y su banco de preguntas en js/data/ (mismo formato que temario.js y preguntas-*.js).
 *   3. Agregar los archivos al index.html y a la lista ARCHIVOS de sw.js.
 *   4. Correr `node tests/validar-banco.js`.
 *
 * Fuentes: DEMRE (pruebas PAES, Admisión 2027) y CPEIP (temarios ECEP 2026, evaluacionconocimientos.cl).
 * La lista ECEP es orientativa: hay más temarios (especialidades EMTP y otras disciplinas) en el sitio del CPEIP.
 */
window.ENTRENADOR_PRUEBAS = {
  paes: {
    nombre: 'PAES',
    para: 'Estudiantes de enseñanza media',
    fuente: 'DEMRE, Universidad de Chile',
    grupos: [
      { nombre: 'Obligatorias', pruebas: [
        { id: 'paes-cl', nombre: 'Competencia Lectora', estado: 'disponible', asig: 'cl' },
        { id: 'paes-m1', nombre: 'Competencia Matemática 1 (M1)', estado: 'disponible', asig: 'mat' }
      ] },
      { nombre: 'Electivas', pruebas: [
        { id: 'paes-m2', nombre: 'Competencia Matemática 2 (M2)', estado: 'disponible', asig: 'mat' },
        { id: 'paes-hcs', nombre: 'Historia y Ciencias Sociales', estado: 'disponible', asig: 'his' },
        { id: 'paes-bio', nombre: 'Ciencias · Biología', estado: 'disponible', asig: 'bio' },
        { id: 'paes-fis', nombre: 'Ciencias · Física', estado: 'disponible', asig: 'fis' },
        { id: 'paes-qui', nombre: 'Ciencias · Química', estado: 'disponible', asig: 'qui' },
        { id: 'paes-tp', nombre: 'Ciencias · Técnico Profesional', estado: 'disponible', asig: 'tp' }
      ] }
    ]
  },
  ecep: {
    nombre: 'ECEP',
    para: 'Profesores que rinden la Evaluación de Conocimientos Específicos y Pedagógicos',
    fuente: 'CPEIP, Mineduc',
    grupos: [
      { nombre: 'Educación Media', pruebas: [
        { id: 'ecep-em-mat', nombre: 'Matemática', estado: 'disponible', asig: 'mat' },
        { id: 'ecep-em-len', nombre: 'Lengua y Literatura', estado: 'disponible', asig: 'eml' },
        { id: 'ecep-em-his', nombre: 'Historia, Geografía y Ciencias Sociales', estado: 'disponible', asig: 'emh' },
        { id: 'ecep-em-bio', nombre: 'Biología', estado: 'disponible', asig: 'emb' },
        { id: 'ecep-em-fis', nombre: 'Física', estado: 'disponible', asig: 'emf' },
        { id: 'ecep-em-qui', nombre: 'Química', estado: 'disponible', asig: 'emq' },
        { id: 'ecep-em-cc', nombre: 'Ciencias para la Ciudadanía', estado: 'disponible', asig: 'emc' },
        { id: 'ecep-em-eci', nombre: 'Educación Ciudadana', estado: 'disponible', asig: 'emd' },
        { id: 'ecep-em-fil', nombre: 'Filosofía', estado: 'disponible', asig: 'emo' },
        { id: 'ecep-em-ing', nombre: 'Inglés', estado: 'disponible', asig: 'emi' },
        { id: 'ecep-em-fra', nombre: 'Francés', estado: 'disponible', asig: 'emx' },
        { id: 'ecep-em-edf', nombre: 'Educación Física y Salud', estado: 'disponible', asig: 'emp' },
        { id: 'ecep-em-art', nombre: 'Artes Visuales', estado: 'disponible', asig: 'ema' },
        { id: 'ecep-em-mus', nombre: 'Música', estado: 'disponible', asig: 'emu' },
        { id: 'ecep-em-tec', nombre: 'Tecnología', estado: 'disponible', asig: 'emt' },
        { id: 'ecep-em-rel', nombre: 'Religión Católica', estado: 'disponible', asig: 'emr' },
        { id: 'ecep-em-rev', nombre: 'Religión Evangélica', estado: 'disponible', asig: 'eme' }
      ] },
      { nombre: 'Educación Básica', pruebas: [
        { id: 'ecep-eb-gen', nombre: 'Generalista', estado: 'disponible', asig: 'ebg' },
        { id: 'ecep-eb-len', nombre: 'Lenguaje y Comunicación', estado: 'disponible', asig: 'ebl' },
        { id: 'ecep-eb-mat', nombre: 'Matemática', estado: 'disponible', asig: 'ebm' },
        { id: 'ecep-eb-cn', nombre: 'Ciencias Naturales', estado: 'disponible', asig: 'ebc' },
        { id: 'ecep-eb-his', nombre: 'Historia, Geografía y Ciencias Sociales', estado: 'disponible', asig: 'ebh' },
        { id: 'ecep-eb-ing', nombre: 'Inglés', estado: 'disponible', asig: 'ebi' },
        { id: 'ecep-eb-fra', nombre: 'Francés', estado: 'disponible', asig: 'ebx' },
        { id: 'ecep-eb-edf', nombre: 'Educación Física y Salud', estado: 'disponible', asig: 'ebf' },
        { id: 'ecep-eb-art', nombre: 'Artes Visuales', estado: 'disponible', asig: 'eba' },
        { id: 'ecep-eb-mus', nombre: 'Música', estado: 'disponible', asig: 'ebu' },
        { id: 'ecep-eb-tec', nombre: 'Tecnología', estado: 'disponible', asig: 'ebt' },
        { id: 'ecep-eb-rel', nombre: 'Religión Católica', estado: 'disponible', asig: 'ebr' },
        { id: 'ecep-eb-rev', nombre: 'Religión Evangélica', estado: 'disponible', asig: 'ebe' }
      ] },
      { nombre: 'Lenguas indígenas (Educación Básica)', pruebas: [
        { id: 'ecep-li-map', nombre: 'Lengua Mapuzugun', estado: 'disponible', asig: 'eim' },
        { id: 'ecep-li-aym', nombre: 'Lengua Aymara', estado: 'disponible', asig: 'eia' }
      ] },
      { nombre: 'Educación Parvularia y Educación Especial', pruebas: [
        { id: 'ecep-par', nombre: 'Educación Parvularia', estado: 'disponible', asig: 'par' },
        { id: 'ecep-ee-dea', nombre: 'Especial · Dificultades Específicas del Aprendizaje', estado: 'disponible', asig: 'eed' },
        { id: 'ecep-ee-di', nombre: 'Especial · Discapacidad Intelectual', estado: 'disponible', asig: 'eei' },
        { id: 'ecep-ee-tel', nombre: 'Especial · Trastorno del Lenguaje', estado: 'disponible', asig: 'eel' },
        { id: 'ecep-ee-tea', nombre: 'Especial · Trastorno del Espectro Autista', estado: 'disponible', asig: 'eea' },
        { id: 'ecep-ee-da', nombre: 'Especial · Discapacidad Auditiva', estado: 'disponible', asig: 'eeu' },
        { id: 'ecep-ee-dv', nombre: 'Especial · Discapacidad Visual', estado: 'disponible', asig: 'eev' },
        { id: 'ecep-ee-dm', nombre: 'Especial · Discapacidad Múltiple', estado: 'disponible', asig: 'eem' }
      ] },
      { nombre: 'Técnico Profesional', pruebas: [
        { id: 'ecep-emtp', nombre: 'Especialidades EMTP', estado: 'pronto' },
        { id: 'ecep-epja', nombre: 'Educación de Personas Jóvenes y Adultas (EPJA)', estado: 'pronto' }
      ] }
    ]
  }
};

/*
 * Asignaturas del entrenador distintas de Matemática (la de Matemática usa js/data/temario.js y los bancos propios).
 * modo: 'paes' (estudiante) o 'ecep' (profesor/a) · temario: nombre de la variable global con los dominios
 * prueba: código de la prueba en el banco · oficial: preguntas y minutos de la prueba completa (DEMRE).
 */
window.ENTRENADOR_ASIGNATURAS = {
  par: { modo: 'ecep', nombre: 'ECEP Educación Parvularia', corto: 'Educación Parvularia', temario: 'ECEP_TEMARIO_PARVULARIA', prueba: 'ECEP' },
  ebg: { modo: 'ecep', nombre: 'ECEP Educación Básica Generalista', corto: 'Básica Generalista', temario: 'ECEP_TEMARIO_EBG', prueba: 'ECEP',
    desc: 'Prepara la ECEP de Educación Básica Generalista (primer ciclo) con las pruebas 2017–2024 del CPEIP: Lenguaje, Matemática, Historia y Ciencias Naturales, en conocimientos y en enseñanza.' },
  ebl: { modo: 'ecep', nombre: 'ECEP Educación Básica Lenguaje y Comunicación', corto: 'Básica Lenguaje', temario: 'ECEP_TEMARIO_EBL', prueba: 'ECEP',
    desc: 'Prepara la ECEP de Educación Básica Lenguaje y Comunicación con las pruebas 2017–2024 del CPEIP: lectura, escritura y comunicación oral, y enseñanza-aprendizaje.' },
  ebm: { modo: 'ecep', nombre: 'ECEP Educación Básica Matemática', corto: 'Básica Matemática', temario: 'ECEP_TEMARIO_EBM', prueba: 'ECEP',
    desc: 'Prepara la ECEP de Educación Básica Matemática con las pruebas 2017–2024 del CPEIP: números, álgebra, geometría, datos y azar, y enseñanza-aprendizaje.' },
  eml: { modo: 'ecep', nombre: 'ECEP Educación Media Lengua y Literatura', corto: 'Media Lengua y Literatura', temario: 'ECEP_TEMARIO_EML', prueba: 'ECEP',
    desc: 'Prepara la ECEP de Educación Media Lengua y Literatura con las pruebas 2017–2024 del CPEIP: lectura literaria y no literaria, escritura y comunicación oral, y enseñanza-aprendizaje.' },
  emh: { modo: 'ecep', nombre: 'ECEP Educación Media Historia, Geografía y Ciencias Sociales', corto: 'Media Historia', temario: 'ECEP_TEMARIO_EMH', prueba: 'ECEP',
    desc: 'Prepara la ECEP de Educación Media Historia, Geografía y Ciencias Sociales con las pruebas 2017–2024 del CPEIP: pensamiento geográfico e histórico, formación ciudadana y enseñanza-aprendizaje.' },
  emi: { modo: 'ecep', nombre: 'ECEP Educación Media Inglés', corto: 'Media Inglés', temario: 'ECEP_TEMARIO_EMI', prueba: 'ECEP',
    desc: 'Prepara la ECEP de Educación Media Inglés con las pruebas 2017–2024 del CPEIP: comprensión lectora y auditiva, conocimiento del idioma y enseñanza-aprendizaje.' },
  cl: { modo: 'paes', nombre: 'PAES Competencia Lectora', corto: 'Competencia Lectora', temario: 'PAES_TEMARIO_CL', prueba: 'CL', oficial: { preguntas: 65, minutos: 150 },
    desc: 'Prepara la PAES de Competencia Lectora con las pruebas oficiales del DEMRE (2023 a 2027): localizar, interpretar y evaluar en textos literarios y no literarios.' },
  his: { modo: 'paes', nombre: 'PAES Historia y Ciencias Sociales', corto: 'Historia y Ciencias Sociales', temario: 'PAES_TEMARIO_HCS', prueba: 'HCS', oficial: { preguntas: 65, minutos: 120 },
    desc: 'Prepara la PAES de Historia y Ciencias Sociales con las pruebas oficiales del DEMRE (2023 a 2027), por eje: Historia, Formación ciudadana y Sistema económico.' },
  bio: { modo: 'paes', nombre: 'PAES Ciencias · Biología', corto: 'Ciencias · Biología', temario: 'PAES_TEMARIO_CIE', prueba: 'BIO', ciencias: true, oficial: { preguntas: 80, minutos: 160 },
    desc: 'Prepara la PAES de Ciencias con módulo electivo de Biología: el módulo común (Biología, Física y Química) y el electivo, con las pruebas oficiales del DEMRE (2023 a 2027).' },
  fis: { modo: 'paes', nombre: 'PAES Ciencias · Física', corto: 'Ciencias · Física', temario: 'PAES_TEMARIO_CIE', prueba: 'FIS', ciencias: true, oficial: { preguntas: 80, minutos: 160 },
    desc: 'Prepara la PAES de Ciencias con módulo electivo de Física: el módulo común (Biología, Física y Química) y el electivo, con las pruebas oficiales del DEMRE (2023 a 2027).' },
  qui: { modo: 'paes', nombre: 'PAES Ciencias · Química', corto: 'Ciencias · Química', temario: 'PAES_TEMARIO_CIE', prueba: 'QUI', ciencias: true, oficial: { preguntas: 80, minutos: 160 },
    desc: 'Prepara la PAES de Ciencias con módulo electivo de Química: el módulo común (Biología, Física y Química) y el electivo, con las pruebas oficiales del DEMRE (2023 a 2027).' },
  tp: { modo: 'paes', nombre: 'PAES Ciencias · Técnico Profesional', corto: 'Ciencias · Técnico Profesional', temario: 'PAES_TEMARIO_CIE', prueba: 'TP', ciencias: true, oficial: { preguntas: 80, minutos: 160 },
    desc: 'Prepara la PAES de Ciencias Técnico Profesional: el módulo común y el módulo técnico profesional, con las pruebas oficiales del DEMRE (2023 a 2027).' }
};
