/*
 * Catálogo del Entrenador PAES-ECEP: todas las pruebas que el entrenador puede llegar a cubrir.
 *
 * Hoy están disponibles Matemática (PAES M1, PAES M2 y ECEP Educación Media Matemática) y ECEP Educación Parvularia.
 * Las pruebas ECEP con `asig` se pueden elegir desde el inicio del perfil de profesor/a (Perfiles.asig).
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
        { id: 'paes-cl', nombre: 'Competencia Lectora', estado: 'pronto' },
        { id: 'paes-m1', nombre: 'Competencia Matemática 1 (M1)', estado: 'disponible' }
      ] },
      { nombre: 'Electivas', pruebas: [
        { id: 'paes-m2', nombre: 'Competencia Matemática 2 (M2)', estado: 'disponible' },
        { id: 'paes-hcs', nombre: 'Historia y Ciencias Sociales', estado: 'pronto' },
        { id: 'paes-bio', nombre: 'Ciencias · Biología', estado: 'pronto' },
        { id: 'paes-fis', nombre: 'Ciencias · Física', estado: 'pronto' },
        { id: 'paes-qui', nombre: 'Ciencias · Química', estado: 'pronto' },
        { id: 'paes-tp', nombre: 'Ciencias · Técnico Profesional', estado: 'pronto' }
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
        { id: 'ecep-em-len', nombre: 'Lengua y Literatura', estado: 'pronto' },
        { id: 'ecep-em-his', nombre: 'Historia, Geografía y Ciencias Sociales', estado: 'pronto' },
        { id: 'ecep-em-bio', nombre: 'Biología', estado: 'pronto' },
        { id: 'ecep-em-fis', nombre: 'Física', estado: 'pronto' },
        { id: 'ecep-em-qui', nombre: 'Química', estado: 'pronto' },
        { id: 'ecep-em-cc', nombre: 'Ciencias para la Ciudadanía', estado: 'pronto' },
        { id: 'ecep-em-eci', nombre: 'Educación Ciudadana', estado: 'pronto' },
        { id: 'ecep-em-ing', nombre: 'Inglés', estado: 'pronto' },
        { id: 'ecep-em-edf', nombre: 'Educación Física', estado: 'pronto' }
      ] },
      { nombre: 'Educación Básica', pruebas: [
        { id: 'ecep-eb-gen', nombre: 'Generalista', estado: 'pronto' },
        { id: 'ecep-eb-len', nombre: 'Lenguaje y Comunicación', estado: 'pronto' },
        { id: 'ecep-eb-mat', nombre: 'Matemática', estado: 'pronto' },
        { id: 'ecep-eb-edf', nombre: 'Educación Física', estado: 'pronto' }
      ] },
      { nombre: 'Educación Parvularia y Educación Especial', pruebas: [
        { id: 'ecep-par', nombre: 'Educación Parvularia', estado: 'disponible', asig: 'par' },
        { id: 'ecep-esp', nombre: 'Educación Especial (todas las menciones)', estado: 'pronto' }
      ] },
      { nombre: 'Técnico Profesional', pruebas: [
        { id: 'ecep-emtp', nombre: 'Especialidades EMTP', estado: 'pronto' }
      ] }
    ]
  }
};
