# Simulacro IPN (Ingeniería y Físico Matemáticas)

Preguntas originales de práctica (`public/questions.js` y `public/reactivos*.js`, formato `código|pregunta|CORRECTA|d1|d2|d3`) y generadas (`public/generadores.js`), organizadas según el temario oficial (`public/temario.js`: materia → área → subtema, área ICFM). No son reactivos del examen real. El examen completo toma 140 con un reparto estimado por materia; a la medida se eligen áreas o subtemas, hasta 200 preguntas. Hay 1,422 preguntas fijas; al practicar un solo subtema pueden repetirse.

Cloudflare Worker + D1. La página está en `public/`, la API en `src/index.js`.

## Desplegar
1. Cloudflare → Workers & Pages → Create application → GitHub → este repo.
2. Nombre del proyecto: `examen-admision` (debe coincidir con `wrangler.jsonc`).
3. Sin comando de build; comando de deploy `npx wrangler deploy`.

Cada push a `main` vuelve a desplegar.

## Local
    npx wrangler d1 execute examen-admision --local --file=schema.sql
    npx wrangler dev

## Acceso
No hay contraseña: quien tenga el enlace puede ver nombres y resultados, y escribir o borrar en cualquiera. Compartirlo solo con gente de confianza y usar apodos.

## Consultar resultados por tema
```sql
SELECT u.name, json_extract(j.value,'$.m') AS materia, json_extract(j.value,'$.g') AS tema,
       SUM(json_extract(j.value,'$.ok')) AS aciertos, COUNT(*) AS intentos
FROM attempts a JOIN users u ON u.id = a.user_id, json_each(a.answers) j
GROUP BY u.id, materia, tema ORDER BY 1.0 * aciertos / intentos;
```


En cada pregunta se pueden descartar opciones (✕); quedan en la revisión y en el `.md`.

Cada examen mezcla 30 % de preguntas fáciles, 50 % medias y 20 % difíciles (cuando los temas elegidos lo permiten). Los niveles están en `public/niveles.js`, `public/niveles-refuerzo.js` y en el sexto campo de cada línea de `reactivos*.js` (las demás explicaciones están en `public/explicaciones.js`, por `hid(materia|texto)`: si cambias el texto de una pregunta, actualiza su clave); las variantes difíciles sin límite, en `public/generadores-dificiles.js`. El resultado y el historial se exportan en Markdown (`public/exportar.js`): «Descargar datos» da solo el frontmatter YAML y todas las preguntas; «Copiar con prompt» agrega las instrucciones según el modo (auditoría, dudas o repaso). Cada pregunta lleva `question_id`, estado, duda, segundos, causa del error y veces fallada. En Historial se pueden consolidar varios exámenes en un solo archivo.

## Vueltas

Al terminar un examen (o desde el historial) se puede hacer otra vuelta solo con las preguntas falladas, sin responder o marcadas como duda, tantas veces como queden pendientes, o repetir el examen completo. Las opciones se revuelven y el tiempo es proporcional (180 min por 140 preguntas). Cada vuelta se guarda en el historial y cuenta en los puntos débiles.

La dificultad se muestra de 0 (verde, fácil) a 100 (rojo, difícil): fácil 0, media 50, difícil 100; en materias y subtemas es el promedio de sus preguntas fijas. Los iconos están en `public/iconos.js`.

El botón de usuario abre **Cuenta** (`public/cuenta.js`): winrate por materia, tema y subtema, peores temas y repaso de preguntas, calculado con el historial guardado.

**Repaso de hoy** (`public/repaso.js`) devuelve cada falla o duda a 1, 3 y 7 días. **Formulario** junta las preguntas marcadas «No me sabía la fórmula». **Cuenta** muestra el progreso por día (`public/progreso.js`). La página se puede instalar y abre sin conexión (`public/sw.js`; si agregas un archivo, súmalo a su lista).

Desde el historial se pueden borrar exámenes (uno o varios). Las no respondidas se cuentan aparte y, por defecto, no bajan el winrate de **Cuenta**.

Pruebas de CSS (encimados, desbordes, botones chicos y contraste, de 320 a 1280 px): `python3 tests/css_test.py`.
Pruebas de repaso y progreso: `python3 tests/extras_test.py`. Aviso de tiempo, filtro y guardado: `python3 tests/ux_test.py`. Pruebas de la IA: `node tests/ai_test.mjs`. Pruebas de usuarios, intentos y cuota: `node tests/api_test.mjs` (Node 22.13 o más).
Pruebas de navegación (Atrás, Adelante y recargar): `python3 tests/nav_test.py`. Las pantallas y sus direcciones están en `public/rutas.js`.

## Explicaciones con Gemini

Las conversaciones se guardan en el navegador (las 100 más recientes), no en la base de datos.

Además, la resolución de cada pregunta (sin tu respuesta) se guarda en D1, en la tabla `solutions` que se crea sola, y la reutiliza cualquiera que pida la misma pregunta. «Volver a generar» la reemplaza.
En el resultado, el historial y «Tus preguntas» se puede pedir la explicación dentro de la página y seguir preguntando. Necesita una API key:

- **Cloudflare:** Workers & Pages → examen-admision → Settings → Variables and Secrets → Add → tipo **Secret**, nombre `GEMINI_API_KEY`.
- **Local:** crea `.dev.vars` (ya está en `.gitignore`) con `GEMINI_API_KEY=tu_key`.

Las preguntas sueltas usan primero `gemini-3.5-flash-lite` y el análisis de un examen usa primero `gemini-3.8-flash` (cámbialo con `GEMINI_MODEL`); si uno está saturado o tarda, contesta el otro. Cada conexión puede pedir 60 respuestas al día y todo el sitio 400 (variables `AI_LIMIT_USER` y `AI_LIMIT_SITE`; el día cambia a medianoche UTC). Las resoluciones ya guardadas no cuentan, tampoco las peticiones que fallan porque Gemini está saturado, sin cuota o tarda, y cada una se puede regenerar una vez al día.
