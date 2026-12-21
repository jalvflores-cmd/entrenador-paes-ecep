# Entrenador PAES-ECEP

Entrenador web con dos rutas: **PAES** para estudiantes de enseñanza media y **ECEP** (Evaluación de Conocimientos Específicos y Pedagógicos) para profesores. Práctica paso a paso, repaso espaciado, práctica intercalada, ensayos y simulaciones con tiempo, juegos, registro de errores, gráficos de avance y puntos a reforzar después de cada evaluación.

**Hoy disponible:** Matemática (PAES M1 y M2, ECEP Educación Media Matemática) y ECEP Educación Parvularia (temario 2026 y pruebas 2017–2024). Las demás asignaturas de la PAES (Competencia Lectora, Historia y Ciencias Sociales, Ciencias) y de la ECEP (Educación Media, Básica, Especial y EMTP) ya están declaradas en el catálogo como «pronto».

El perfil de profesor/a elige su asignatura ECEP tocándola en el catálogo del inicio (se guarda en el perfil, `Perfiles.asig`). Cada asignatura tiene su propio temario, banco, simulación y avance.

**Abrir la plataforma:** https://jalvflores-cmd.github.io/entrenador-paes-ecep/

Funciona en el computador y en el teléfono. Desde el navegador del teléfono se puede instalar con «Agregar a pantalla de inicio». Cada persona puede crear una cuenta (estudiante o profesor) para guardar su avance en la nube y verlo desde cualquier equipo; los profesores crean cursos y siguen el avance y los puntos débiles de sus estudiantes en el panel docente. También se puede usar un perfil sin cuenta, que guarda el avance solo en ese navegador. La configuración de la nube está en `js/config-nube.js` y `supabase/esquema.sql`.

## Cómo sumar una asignatura

El catálogo de pruebas está en `js/data/pruebas.js`. Para incorporar material de una asignatura nueva:

1. Cambiar el `estado` de la prueba a `'disponible'` en `js/data/pruebas.js`.
2. Agregar su temario y su banco de preguntas en `js/data/` (mismo formato que `temario.js` y `preguntas-*.js`). Las pruebas liberadas (DEMRE o CPEIP) siguen el formato de `demre-oficiales.js` y `ecep-anteriores.js`: sin copiar enunciados, con enlace al cuadernillo publicado y su clave.
3. Sumar los archivos nuevos a `index.html` y a la lista `ARCHIVOS` de `sw.js` (y subir la versión de `CACHE`).
4. Correr `node tests/validar-banco.js`.

## Fuentes

- Temario de Matemática: CPEIP, ECEP 2026 Educación Media Matemática.
- Pruebas PAES M1 y M2: DEMRE, Universidad de Chile. No se copian enunciados; cada pregunta remite al cuadernillo publicado en demre.cl y se corrige con su clave.
- Temario de Educación Parvularia: CPEIP, ECEP 2026 Educación Parvularia (`js/data/ecep-parvularia.js`, subejes `EP-…`). Las 394 preguntas cerradas 2017–2024 (2022 y 2023 son la misma prueba) están clasificadas por núcleo de forma propia y orientativa.
- Pruebas ECEP anteriores (2017–2024): instrumentos del CPEIP. No se copian enunciados ni se incluyen los cuadernillos; cada pregunta remite a la página donde están publicados y se corrige con la clave de su documento de corrección.

Herramienta de estudio no oficial.
