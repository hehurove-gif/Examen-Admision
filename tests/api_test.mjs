// Pruebas de usuarios, intentos y contadores de uso sobre SQLite real. Uso: node tests/api_test.mjs (Node 22.13+)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const { default: worker } = await import('data:text/javascript,' + encodeURIComponent(read('../src/index.js')));
console.error = () => {};

// lo mínimo de la interfaz de D1 sobre node:sqlite
const sqlite = new DatabaseSync(':memory:');
sqlite.exec(read('../schema.sql'));
const statement = (sql, args = []) => ({
  bind: (...values) => statement(sql, values),
  first: async () => sqlite.prepare(sql).get(...args) ?? null,
  all: async () => ({ results: sqlite.prepare(sql).all(...args) }),
  run: async () => ({ meta: { changes: Number(sqlite.prepare(sql).run(...args).changes) } }),
});
const env = { DB: { prepare: statement }, GEMINI_API_KEY: 'clave-de-prueba' };

const call = async (method, path, data) => {
  const r = await worker.fetch(new Request('https://x' + path, {
    method, ...(data && { headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) }),
  }), env);
  return { status: r.status, ...(await r.json()) };
};

// usuarios
const created = await call('POST', '/api/users', { name: '  Ana   Ruiz ' });
assert.equal(created.status, 201);
assert.equal(created.user.name, 'Ana Ruiz');
const { id } = created.user;
assert.equal((await call('POST', '/api/users', { name: 'ana ruiz' })).status, 409);
assert.equal((await call('POST', '/api/users', { name: '' })).status, 400);
assert.equal((await call('POST', '/api/users', { name: 'Ángel' })).status, 201);
assert.equal((await call('POST', '/api/users', { name: 'ángel' })).status, 409);
assert.equal((await call('GET', '/api/users')).users.length, 2);

// intentos: guardar, reenviar sin duplicar, etiquetar y borrar
const attempt = {
  userId: id, uid: 'a1', at: '2026-01-02T10:00:00Z', name: 'Diario', total: 2, done: true,
  r: [{ k: 'uno', m: 'Física', g: '1.1.1', ok: 1 }, { k: 'dos', m: 'Física', g: '1.1.1', ok: 0, resp: 'x' }],
};
assert.equal((await call('POST', '/api/attempts', attempt)).status, 201);
assert.equal((await call('POST', '/api/attempts', attempt)).status, 201);
assert.equal((await call('POST', '/api/attempts', { ...attempt, userId: 999 })).status, 404);
assert.equal((await call('POST', '/api/attempts', { ...attempt, total: 1 })).status, 400);
let list = (await call('GET', `/api/attempts?user=${id}`)).attempts;
assert.equal(list.length, 1);
assert.deepEqual([list[0].n, list[0].x, list[0].done], [1, 2, true]);
// la fecha se guarda en un solo formato para que el orden sea correcto
assert.equal(list[0].at, '2026-01-02T10:00:00.000Z');
assert.equal((await call('GET', '/api/attempts')).status, 400);

assert.equal((await call('PATCH', '/api/attempts', { userId: id, uid: 'a1', i: 1, why: 'calculo', rep: true })).status, 200);
list = (await call('GET', `/api/attempts?user=${id}`)).attempts;
assert.deepEqual([list[0].r[1].why, list[0].r[1].rep], ['calculo', 1]);
assert.equal((await call('PATCH', '/api/attempts', { userId: id, uid: 'a1', i: 5, why: null })).status, 404);
// nadie borra intentos con el id de otro usuario
await call('DELETE', '/api/attempts', { userId: id + 1, uids: ['a1'] });
assert.equal((await call('GET', `/api/attempts?user=${id}`)).attempts.length, 1);
assert.equal((await call('DELETE', '/api/attempts', { userId: id, uids: ['a1'] })).status, 200);
assert.equal((await call('GET', `/api/attempts?user=${id}`)).attempts.length, 0);

// uso de la IA: se borran los días viejos y las fallas de Gemini no gastan cuota
sqlite.prepare('INSERT INTO usage (day, who, n) VALUES (?, ?, ?)').run('2000-01-01', 'site', 9);
const site = () => sqlite.prepare("SELECT n FROM usage WHERE who = 'site' AND day >= date('now')").get()?.n ?? 0;
let status = 200;
globalThis.fetch = async () => Response.json({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] }, { status });
const ask = () => call('POST', '/api/ai', { messages: [{ role: 'user', text: 'hola' }] });
assert.equal((await ask()).status, 200);
assert.equal(site(), 1);
assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM usage WHERE day = '2000-01-01'").get().n, 0);
for (status of [429, 500, 503]) await ask();
assert.equal(site(), 1);
globalThis.fetch = async () => { throw new DOMException('x', 'TimeoutError'); };
assert.equal((await ask()).status, 504);
assert.equal(site(), 1);
// una solicitud que Gemini rechaza sí cuenta
globalThis.fetch = async () => Response.json({ error: { message: 'no' } }, { status: 400 });
await ask();
assert.equal(site(), 2);
// al llegar al tope el contador no sigue subiendo
env.AI_LIMIT_SITE = '2';
assert.equal((await ask()).status, 429);
assert.equal((await ask()).status, 429);
assert.equal(site(), 2);
console.log('api correcta');
