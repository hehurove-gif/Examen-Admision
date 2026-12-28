// API del simulacro. Los archivos de public/ se sirven solos; aquí solo llega /api/*.
const MAX_USERS = 50;
const MAX_BODY = 500_000;
const MAX_ATTEMPTS = 3000;
const CAUSES = ['nada', 'formula', 'concepto', 'calculo', 'lectura', 'duda', 'adivine', 'tiempo', 'mala'];

const json = (data, status = 200) =>
  Response.json(data, { status, headers: { 'cache-control': 'no-store' } });
const fail = (error, status = 400) => json({ error }, status);

async function body(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return null;
  const text = await request.text();
  if (text.length > MAX_BODY) return null;
  try { return JSON.parse(text); } catch { return null; }
}

async function createUser(request, env) {
  const data = await body(request);
  const name = typeof data?.name === 'string' ? data.name.trim().replace(/\s+/g, ' ') : '';
  if (!name || name.length > 30) return fail('Escribe un nombre de 1 a 30 caracteres.');

  const taken = () => fail('Ese nombre ya existe: elígelo de la lista o usa otro.', 409);
  // NOCASE de SQLite no iguala «Ángel» y «ángel»; como son pocos nombres, se comparan aquí
  const same = (x) => x.normalize('NFC').toLocaleLowerCase('es');
  const { results } = await env.DB.prepare('SELECT name FROM users').all();
  if (results.some((u) => same(u.name) === same(name))) return taken();
  if (results.length >= MAX_USERS) return fail('Se llegó al límite de nombres.', 403);

  // si otra petición lo creó entre tanto, no se entrega el usuario de esa persona
  const added = await env.DB.prepare('INSERT OR IGNORE INTO users (name) VALUES (?)').bind(name).run();
  if (!added.meta.changes) return taken();
  return json({ user: await env.DB.prepare('SELECT id, name FROM users WHERE name = ?').bind(name).first() }, 201);
}

async function saveAttempt(request, env) {
  const a = await body(request);
  const valid =
    a && Number.isInteger(a.userId) &&
    typeof a.uid === 'string' && a.uid.length <= 60 &&
    typeof a.at === 'string' && !Number.isNaN(Date.parse(a.at)) &&
    typeof a.name === 'string' && a.name.length <= 40 &&
    Array.isArray(a.r) && a.r.length > 0 && a.r.length <= 200 &&
    Number.isInteger(a.total) && a.total >= a.r.length && a.total <= 200 &&
    a.r.every((x) => typeof x?.k === 'string' && typeof x.m === 'string' && typeof x.g === 'string');
  if (!valid) return fail('Intento no válido.');

  const user = await env.DB.prepare('SELECT id FROM users WHERE id = ?').bind(a.userId).first();
  if (!user) return fail('Ese usuario no existe.', 404);

  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM attempts WHERE user_id = ? AND uid <> ?').bind(a.userId, a.uid).first();
  if (n >= MAX_ATTEMPTS) return fail('Se llegó al límite de intentos.', 403);

  const answers = a.r.map((x) => ({
    k: x.k.slice(0, 300), m: x.m.slice(0, 40), g: x.g.slice(0, 40),
    ok: x.ok ? 1 : 0, resp: typeof x.resp === 'string' ? x.resp.slice(0, 200) : null,
    c: typeof x.c === 'string' ? x.c.slice(0, 200) : undefined,
    o: Array.isArray(x.o) ? x.o.slice(0, 4).map((o) => String(o).slice(0, 200)) : undefined,
    e: typeof x.e === 'string' ? x.e.slice(0, 500) : undefined,
    d: x.d ? 1 : undefined,
    s: Number.isInteger(x.s) && x.s >= 0 ? Math.min(x.s, 86_400) : undefined,
    why: CAUSES.includes(x.why) ? x.why : undefined,
    rep: x.rep ? 1 : undefined,
    no: Array.isArray(x.no) ? x.no.slice(0, 4).map((o) => String(o).slice(0, 200)) : undefined,
    bv: typeof x.bv === 'string' ? x.bv.slice(0, 20) : undefined,
  }));
  const correct = answers.reduce((sum, x) => sum + x.ok, 0);

  // OR IGNORE: reenviar un intento pendiente no lo duplica
  await env.DB.prepare(
    'INSERT OR IGNORE INTO attempts (uid, user_id, at, name, correct, answered, total, done, answers) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).bind(a.uid, a.userId, new Date(a.at).toISOString(), a.name, correct, answers.length, a.total, a.done ? 1 : 0, JSON.stringify(answers)).run();
  return json({ ok: true }, 201);
}

async function listAttempts(url, env) {
  const userId = Number(url.searchParams.get('user'));
  if (!Number.isInteger(userId) || userId < 1) return fail('Falta el usuario.');
  const { results } = await env.DB.prepare(
    'SELECT uid, at, name, correct, answered, total, done, answers FROM attempts WHERE user_id = ? ORDER BY at DESC LIMIT ?'
  ).bind(userId, MAX_ATTEMPTS).all();
  return json({
    attempts: results.map((r) => ({
      uid: r.uid, at: r.at, name: r.name, n: r.correct, x: r.answered,
      total: r.total, done: !!r.done, r: JSON.parse(r.answers),
    })),
  });
}

// Etiqueta una respuesta guardada: causa del error y reporte del reactivo
async function markAnswer(request, env) {
  const data = await body(request);
  const valid = Number.isInteger(data?.userId) && typeof data.uid === 'string' && data.uid.length <= 60 &&
    Number.isInteger(data.i) && data.i >= 0 && data.i < 200 && (data.why === null || CAUSES.includes(data.why));
  if (!valid) return fail('Etiqueta no válida.');
  const path = `$[${data.i}]`;
  const result = await env.DB.prepare(
    'UPDATE attempts SET answers = json_set(answers, ?, ?, ?, ?) WHERE user_id = ? AND uid = ? AND json_array_length(answers) > ?'
  ).bind(`${path}.why`, data.why, `${path}.rep`, data.rep ? 1 : 0, data.userId, data.uid, data.i).run();
  if (!result.meta.changes) return fail('Ese intento no existe.', 404);
  return json({ ok: true });
}

// Borra intentos de un usuario; D1 admite hasta 100 parámetros por consulta
async function deleteAttempts(request, env) {
  const data = await body(request);
  const uids = data?.uids;
  const valid = Number.isInteger(data?.userId) && Array.isArray(uids) && uids.length > 0 && uids.length <= 90 &&
    uids.every((x) => typeof x === 'string' && x.length <= 60);
  if (!valid) return fail('Borrado no válido.');
  const marks = uids.map(() => '?').join(',');
  await env.DB.prepare(`DELETE FROM attempts WHERE user_id = ? AND uid IN (${marks})`).bind(data.userId, ...uids).run();
  return json({ ok: true });
}

// Explicaciones con Gemini. La key es el secreto GEMINI_API_KEY; GEMINI_MODEL es opcional
// Preguntas sueltas: primero el ligero. Análisis de exámenes (deep): primero el pesado. El otro queda de respaldo
const MODEL = 'gemini-3.8-flash';
const LITE = 'gemini-3.5-flash-lite';
const SYSTEM = 'Eres un tutor para el examen de admisión del IPN. Responde en español y ve directo al grano: ' +
  'sin saludos, felicitaciones, ánimos ni despedidas. Empieza por la solución y usa como máximo unas 150 palabras por pregunta, salvo que pidan más detalle. ' +
  'Escribe las fórmulas en texto plano con símbolos Unicode, sin LaTeX, tablas ni encabezados.';

/* La resolución de una pregunta no depende de quién la pide: se genera una vez y se guarda.
   El servidor arma el texto, así que la copia guardada siempre corresponde a esa pregunta */
const SOLVE = 'Explica cómo se resuelve esta pregunta y por qué esa respuesta es la correcta. No hables de lo que contestó el alumno ' +
  'ni nombres las opciones por letra. Si la respuesta marcada está mal, dilo.';
const short = (x, max) => typeof x === 'string' && x.length <= max;

function solvePrompt(q) {
  const valid = q && short(q.t, 2000) && q.t.trim() && short(q.p ?? '', 6000) && short(q.m, 60) &&
    Array.isArray(q.o) && q.o.length >= 2 && q.o.length <= 6 && q.o.every((o) => short(o, 500)) && q.o.includes(q.c);
  if (!valid) return null;
  // las opciones llegan revueltas: se ordenan para que la misma pregunta dé la misma clave
  return [SOLVE, '', `Materia: ${q.m}`, ...(q.p ? [`Texto base: ${q.p}`] : []), `Pregunta: ${q.t}`,
    `Opciones: ${[...q.o].sort().join(' · ')}`, `Respuesta correcta según el simulador: ${q.c}`].join('\n');
}

/* Las tablas de la IA se crean solas una vez por instancia (no en cada petición); de paso se borran
   los contadores de días pasados. Si la base falla, se vuelve a intentar en la siguiente */
const prepared = new WeakMap();
function database(env) {
  const db = env.DB;
  if (!db) throw new Error('Sin base de datos.');
  if (!prepared.has(db)) {
    const setup = async () => {
      await db.prepare('CREATE TABLE IF NOT EXISTS solutions (key TEXT PRIMARY KEY, text TEXT NOT NULL)').run();
      await db.prepare('CREATE TABLE IF NOT EXISTS usage (day TEXT NOT NULL, who TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, who))').run();
      await db.prepare("DELETE FROM usage WHERE day < date('now')").run();
      return db;
    };
    prepared.set(db, setup().catch((error) => { prepared.delete(db); throw error; }));
  }
  return prepared.get(db);
}
async function hashOf(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function readSolution(env, key) {
  try {
    return (await (await database(env)).prepare('SELECT text FROM solutions WHERE key = ?').bind(key).first())?.text;
  } catch (error) {
    console.error(error);
  }
}
async function saveSolution(env, key, text) {
  try {
    await (await database(env)).prepare('INSERT OR REPLACE INTO solutions (key, text) VALUES (?, ?)').bind(key, text).run();
  } catch (error) {
    console.error(error);
  }
}

/* Sin contraseñas, lo que protege la cuota es un tope diario (UTC) por conexión y otro para todo el sitio.
   Las resoluciones guardadas no gastan cuota. Si la base falla, se deja pasar */
const PER_USER = 60;
const PER_SITE = 400;
const today = () => new Date().toISOString().slice(0, 10);
async function count(env, who) {
  try {
    const row = await (await database(env)).prepare('INSERT INTO usage (day, who, n) VALUES (?, ?, 1) ON CONFLICT (day, who) DO UPDATE SET n = n + 1 RETURNING n')
      .bind(today(), who).first();
    return row?.n ?? 0;
  } catch (error) {
    console.error(error);
    return 0;
  }
}
/* El uso se aparta antes de llamar a Gemini (así dos peticiones a la vez no rebasan el tope)
   y se devuelve si no hubo respuesta por una falla que no es de quien pregunta */
async function refund(env, taken) {
  try {
    const db = await database(env);
    for (const who of taken) {
      await db.prepare('UPDATE usage SET n = n - 1 WHERE day = ? AND who = ? AND n > 0').bind(today(), who).run();
    }
  } catch (error) {
    console.error(error);
  }
}
async function reserve(request, env) {
  const ip = 'ip:' + await hashOf(request.headers.get('cf-connecting-ip') || 'local');
  if (await count(env, ip) > (Number(env.AI_LIMIT_USER) || PER_USER)) {
    await refund(env, [ip]);
    return { error: 'Llegaste al límite de explicaciones de hoy.' };
  }
  if (await count(env, 'site') > (Number(env.AI_LIMIT_SITE) || PER_SITE)) {
    await refund(env, [ip, 'site']);
    return { error: 'El sitio llegó al límite de explicaciones de hoy.' };
  }
  return { taken: [ip, 'site'] };
}

async function explain(request, env) {
  if (!env.GEMINI_API_KEY) return fail('Falta configurar la variable GEMINI_API_KEY en el servidor.', 503);
  const data = await body(request);
  const prompt = data?.solve ? solvePrompt(data.solve) : null;
  if (data?.solve && !prompt) return fail('La pregunta no es válida.');
  const cacheKey = prompt && await hashOf(prompt);
  const saved = cacheKey && await readSolution(env, cacheKey);
  if (saved && data.fresh !== true) return json({ text: saved, cached: true });
  const messages = prompt ? [{ role: 'user', text: prompt }] : data?.messages;
  const valid = Array.isArray(messages) && messages.length > 0 && messages.length <= 40 &&
    messages.every((m) => ['user', 'model'].includes(m?.role) && typeof m.text === 'string' && m.text.trim()) &&
    messages.at(-1).role === 'user';
  if (!valid) return fail('La conversación no es válida o ya es demasiado larga.');

  const { error: limit, taken } = await reserve(request, env);
  if (limit) return fail(limit, 429);
  // la copia compartida solo se puede rehacer una vez al día por pregunta
  if (saved) {
    const fresh = 'fresh:' + cacheKey;
    if (await count(env, fresh) > 1) {
      await refund(env, [...taken, fresh]);
      return json({ text: saved + '\n\n(Esta explicación ya se regeneró hoy; se muestra la guardada.)', cached: true });
    }
    taken.push(fresh);
  }

  // al pegar la key o el modelo es fácil que se cuelen espacios o saltos de línea
  const key = env.GEMINI_API_KEY.trim();
  const heavy = env.GEMINI_MODEL?.trim() || MODEL;
  const deep = data.deep === true;
  const [name, backup] = deep ? [heavy, LITE] : [LITE, heavy];
  // saturado (500 o 503): se repite una vez y después se prueba el modelo de respaldo
  const tries = [name, name, backup];
  let response;
  try {
    for (let n = 0; n < tries.length; n++) {
      const model = tries[n], last = n === tries.length - 1;
      try {
        response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM }] },
            contents: messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
            // los modelos 3.x razonan de más por defecto y tardan; «low» responde antes
            ...(model.startsWith('gemini-3') && { generationConfig: { thinkingConfig: { thinkingLevel: 'low' } } }),
          }),
          signal: AbortSignal.timeout(last ? 60_000 : deep ? 90_000 : 20_000),
        });
      } catch (error) {
        if (error.name !== 'TimeoutError' || last) throw error;
        n = tries.length - 2; // lento: directo al respaldo
        continue;
      }
      if (![500, 503].includes(response.status) || last) break;
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  } catch (error) {
    console.error(error);
    await refund(env, taken);
    if (error.name === 'TimeoutError') return fail('Gemini tardó demasiado. Inténtalo de nuevo.', 504);
    // el detalle puede citar la key si tiene un carácter inválido: se oculta antes de mostrarlo
    const detail = String(error.message).split(key).join('[key]');
    return fail(`No se pudo conectar con Gemini: ${detail}`, 502);
  }
  const result = await response.json().catch(() => null);
  if (!response.ok) {
    console.error('Gemini', response.status, result?.error?.message);
    // saturación o cuota de Gemini: no cuenta. Una solicitud rechazada sí, para que no se repita sin tope
    if (response.status === 429 || response.status >= 500) await refund(env, taken);
    if (response.status === 429) return fail('Se agotó la cuota de Gemini por ahora. Inténtalo más tarde.', 429);
    if ([500, 503].includes(response.status)) return fail('Gemini está saturado en este momento. Inténtalo en unos minutos.', 503);
    return fail(`Gemini rechazó la solicitud (${response.status}): ${result?.error?.message || 'sin detalle'}`, 502);
  }
  const candidate = result?.candidates?.[0];
  const text = (candidate?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || '').join('').trim();
  if (!text) return fail('Gemini no devolvió texto. Inténtalo de nuevo.', 502);
  // una respuesta cortada no se guarda
  if (cacheKey && (candidate.finishReason ?? 'STOP') === 'STOP') await saveSolution(env, cacheKey, text);
  return json({ text: candidate.finishReason === 'MAX_TOKENS' ? text + '\n\n(Respuesta cortada: pídele que continúe.)' : text });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const route = `${request.method} ${url.pathname}`;
    try {
      if (route === 'GET /api/users') {
        const { results } = await env.DB.prepare('SELECT id, name FROM users ORDER BY name').all();
        return json({ users: results });
      }
      if (route === 'POST /api/users') return await createUser(request, env);
      if (route === 'GET /api/attempts') return await listAttempts(url, env);
      if (route === 'POST /api/attempts') return await saveAttempt(request, env);
      if (route === 'PATCH /api/attempts') return await markAnswer(request, env);
      if (route === 'DELETE /api/attempts') return await deleteAttempts(request, env);
      if (route === 'POST /api/ai') return await explain(request, env);
      return fail('No encontrado.', 404);
    } catch (error) {
      console.error(error);
      return fail('Error del servidor.', 500);
    }
  },
};
