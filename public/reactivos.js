// Más reactivos originales, al menos uno por subtema. Una línea: clave|pregunta|CORRECTA|distractor|distractor|distractor (\n = salto de línea)
// Un sexto campo es la explicación y marca la pregunta como avanzada (X[materia][índice])
const X = {};
const addBank = (m, text) => text.trim().split('\n').forEach((line) => {
  const [g, ...row] = line.split('|').map((x) => x.replace(/\\n/g, '\n').replace(/¦/g, '|'));
  if (row[0].startsWith('@')) { const [ref, ...rest] = row[0].slice(1).split(' '); row[0] = ref + '|' + rest.join(' '); }
  if (row.length > 5) (X[m] ||= {})[B[m].length] = row.pop();
  B[m].push(row); G[m].push(g);
});
