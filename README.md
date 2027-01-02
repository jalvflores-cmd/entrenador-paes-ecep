# Entrenador Notalia

Dos entrenadores en un mismo sitio, separados por público:

- **Entrenador PAES y SIMCE**, para estudiantes: https://entrenador.notalia.cl/#/estudiantes. Aquí está la PAES; la práctica SIMCE/DIA (2° a 8° básico) vive dentro de Notalia, en la app de familias, y aquí se enlaza.
- **Entrenador ECEP** (Evaluación de Conocimientos Específicos y Pedagógicos), para profesores: https://entrenador.notalia.cl/#/profesores.

Las preguntas PAES del DEMRE solo aparecen en el entrenador de estudiantes y las ECEP solo en el de profesores. Una cuenta de profesor puede cambiar al entrenador de sus estudiantes desde «Mi cuenta». Práctica paso a paso, repaso espaciado, práctica intercalada, ensayos y simulaciones con tiempo, juegos, registro de errores, gráficos de avance y puntos a reforzar después de cada evaluación.

**Hoy disponible:** todas las pruebas de la **PAES** (Competencia Lectora, Matemática M1 y M2, Historia y Ciencias Sociales, y Ciencias con electivo de Biología, Física, Química o Técnico Profesional) con las pruebas oficiales liberadas por el DEMRE, y en la **ECEP** 40 disciplinas con temario 2026 y pruebas 2017–2024: Educación Parvularia, todas las asignaturas de Educación Básica (Generalista incluida) y de Educación Media, siete menciones de Educación Especial y Lengua Mapuzugun y Aymara. Las especialidades EMTP y la EPJA están en el catálogo como «pronto».

Cada perfil elige su asignatura tocándola en el catálogo del inicio (se guarda en el perfil, `Perfiles.asig`): el estudiante entre las PAES y el profesor/a entre las ECEP disponibles. Cada asignatura tiene su propio temario, banco, ensayo o simulación y avance. En Ciencias se puede practicar solo el módulo común o solo el electivo (o técnico profesional).

**Abrir la plataforma:** https://entrenador.notalia.cl/ (antes https://jalvflores-cmd.github.io/entrenador-paes-ecep/, que GitHub redirige solo)

Funciona en el computador y en el teléfono. Desde el navegador del teléfono se puede instalar con «Agregar a pantalla de inicio». Cada persona puede crear una cuenta (estudiante o profesor) para guardar su avance en la nube y verlo desde cualquier equipo; los profesores crean cursos y siguen el avance y los puntos débiles de sus estudiantes en el panel docente. También se puede usar un perfil sin cuenta, que guarda el avance solo en ese navegador. La configuración de la nube está en `js/config-nube.js` y `supabase/esquema.sql`.

## Cómo sumar una asignatura

El catálogo de pruebas está en `js/data/pruebas.js`. Para incorporar material de una asignatura nueva:

1. Cambiar el `estado` de la prueba a `'disponible'` en `js/data/pruebas.js`.
2. Agregar su temario y su banco de preguntas en `js/data/` (mismo formato que `temario.js`, `ecep-parvularia.js` o `paes-*.js`), con `asig`/`asigs` en los subejes, y declararla en `window.ENTRENADOR_ASIGNATURAS` (`js/data/pruebas.js`) y en la lista `ASIGS` de `js/store.js`. Las pruebas liberadas (DEMRE o CPEIP) siguen el formato de `demre-oficiales.js` y `ecep-anteriores.js`: sin copiar enunciados, con enlace al cuadernillo publicado y su clave.
3. Sumar los archivos nuevos a `index.html` y a la lista `ARCHIVOS` de `sw.js` (y subir la versión de `CACHE`).
4. Correr `node tests/validar-banco.js`.

## Fuentes

- Temario de Matemática: CPEIP, ECEP 2026 Educación Media Matemática.
- Pruebas PAES M1 y M2: DEMRE, Universidad de Chile. No se copian enunciados; cada pregunta remite al cuadernillo publicado en demre.cl y se corrige con su clave.
- Pruebas PAES de Competencia Lectora, Historia y Ciencias Sociales y Ciencias (`js/data/paes-lectora.js`, `paes-historia.js`, `paes-ciencias.js`): DEMRE, Universidad de Chile. 48 pruebas (PAES Regular 2023 a 2026 y PAES de Invierno 2024 a 2027; 3.332 preguntas, 3.327 con clave, las eliminadas no se usan). Las Regular 2025 y 2026 son «selecciones de preguntas» publicadas por el DEMRE y conservan la numeración original. La PAES Regular 2027 (diciembre de 2026) se sumará cuando el DEMRE publique sus clavijeros. Temarios: DEMRE, Admisión 2027. No se copian enunciados: cada pregunta remite al cuadernillo y se corrige con la clave oficial. En Ciencias el eje y el módulo salen de la estructura oficial de la prueba; el área temática (Ciencias), el tema (Historia) y la habilidad y tipo de texto (Lectora) son una clasificación propia y orientativa.
- Temario de Educación Parvularia: CPEIP, ECEP 2026 Educación Parvularia (`js/data/ecep-parvularia.js`, subejes `EP-…`). Las 394 preguntas cerradas 2017–2024 (2022 y 2023 son la misma prueba) están clasificadas por núcleo de forma propia y orientativa.
- ECEP de otras disciplinas (`js/data/ecep-disciplinas.js`, subejes `EBG-…`, `EBL-…`, `EBM-…`, `EML-…`, `EMH-…`, `EMI-…`): temarios CPEIP 2026 transcritos de evaluacionconocimientos.cl y 40 pruebas (2.250 preguntas cerradas con clave) de la carpeta pública de pruebas anteriores de evaluaciondocentechile.cl. Cuando dos años comparten cuadernillo y clave (2022 y 2023; en Generalista e Inglés también 2021) aparecen una sola vez. Cada pregunta se asoció a una sección del temario con un script a partir del texto del cuadernillo (OCR en 2021–2023): es una clasificación orientativa que se puede corregir editando su campo `s`. Las de Generalista respetan los bloques de la prueba (Historia, Ciencias, Matemática y Lenguaje).
- ECEP de las demás disciplinas, mismo formato y misma fuente: `js/data/ecep-basica.js` (Básica: Ciencias Naturales, Historia, Inglés, Francés, Educación Física, Artes Visuales, Música, Tecnología, Religión Católica y Evangélica; Lengua Mapuzugun y Aymara), `js/data/ecep-media.js` (Biología, Física, Química, Ciencias para la Ciudadanía, Educación Ciudadana, Filosofía, Francés, Educación Física, Artes Visuales, Música, Tecnología, Religión Católica y Evangélica) y `js/data/ecep-especial.js` (DEA, Discapacidad Intelectual, Trastorno del Lenguaje, TEA, Discapacidad Auditiva, Visual y Múltiple). Cada disciplina se declara en `ENTRENADOR_ASIGNATURAS` con `modo: 'ecep'` y el prefijo de su temario (`ECEP_TEMARIO_EBC` → subejes `EBC-…`); `store.js` y `banco-oficial.js` la toman de ahí sin listas fijas. Aquí la sección se asignó por parecido entre el texto de la pregunta y los indicadores del temario (las pedagógicas van al dominio de enseñanza): también es orientativa. Discapacidad Motora y Parvularia-TEL no tienen temario 2026 publicado y no se incluyeron.
- Pruebas ECEP anteriores (2017–2024): instrumentos del CPEIP. No se copian enunciados ni se incluyen los cuadernillos; cada pregunta remite a la página donde están publicados y se corrige con la clave de su documento de corrección.

Herramienta de estudio no oficial.
