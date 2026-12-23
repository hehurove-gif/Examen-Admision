# Simulacro IPN (Ingeniería y Físico Matemáticas)

140 preguntas originales de práctica más preguntas generadas (`public/generadores.js`), con examen a la medida por tema, de hasta 200 preguntas. No son reactivos del examen real y el reparto por materia es una estimación.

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
No hay contraseña: quien tenga el enlace puede ver nombres y resultados, y escribir en cualquiera. Compartirlo solo con gente de confianza y usar apodos.

## Consultar resultados por tema
```sql
SELECT u.name, json_extract(j.value,'$.m') AS materia, json_extract(j.value,'$.g') AS tema,
       SUM(json_extract(j.value,'$.ok')) AS aciertos, COUNT(*) AS intentos
FROM attempts a JOIN users u ON u.id = a.user_id, json_each(a.answers) j
GROUP BY u.id, materia, tema ORDER BY 1.0 * aciertos / intentos;
```
