// API del simulacro. Los archivos de public/ se sirven solos; aquí solo llega /api/*.
const MAX_USERS = 50;
const MAX_BODY = 200_000;
const MAX_ATTEMPTS = 3000;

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

  const find = () => env.DB.prepare('SELECT id, name FROM users WHERE name = ?').bind(name).first();
  const existing = await find();
  if (existing) return fail('Ese nombre ya existe: elígelo de la lista o usa otro.', 409);

  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first();
  if (n >= MAX_USERS) return fail('Se llegó al límite de nombres.', 403);

  await env.DB.prepare('INSERT OR IGNORE INTO users (name) VALUES (?)').bind(name).run();
  return json({ user: await find() }, 201);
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

  const { n } = await env.DB.prepare('SELECT COUNT(*) AS n FROM attempts WHERE user_id = ?').bind(a.userId).first();
  if (n >= MAX_ATTEMPTS) return fail('Se llegó al límite de intentos.', 403);

  const answers = a.r.map((x) => ({
    k: x.k.slice(0, 300), m: x.m.slice(0, 40), g: x.g.slice(0, 40),
    ok: x.ok ? 1 : 0, resp: typeof x.resp === 'string' ? x.resp.slice(0, 200) : null,
    c: typeof x.c === 'string' ? x.c.slice(0, 200) : undefined,
    o: Array.isArray(x.o) ? x.o.slice(0, 4).map((o) => String(o).slice(0, 200)) : undefined,
    e: typeof x.e === 'string' ? x.e.slice(0, 500) : undefined,
    d: x.d ? 1 : undefined,
  }));
  const correct = answers.reduce((sum, x) => sum + x.ok, 0);

  // OR IGNORE: reenviar un intento pendiente no lo duplica
  await env.DB.prepare(
    'INSERT OR IGNORE INTO attempts (uid, user_id, at, name, correct, answered, total, done, answers) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).bind(a.uid, a.userId, a.at, a.name, correct, answers.length, a.total, a.done ? 1 : 0, JSON.stringify(answers)).run();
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
      if (route === 'DELETE /api/attempts') return await deleteAttempts(request, env);
      return fail('No encontrado.', 404);
    } catch (error) {
      console.error(error);
      return fail('Error del servidor.', 500);
    }
  },
};
