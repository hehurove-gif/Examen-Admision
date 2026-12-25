// Pruebas de /api/ai con Gemini simulado. Uso: node tests/ai_test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const code = readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
const { default: worker } = await import('data:text/javascript,' + encodeURIComponent(code));
let sent, reply;
globalThis.fetch = async (url, init) => { sent = { url, ...init }; return Response.json(reply.body, { status: reply.status }); };
console.error = () => {};

const call = async (env, messages, deep) => {
  const r = await worker.fetch(new Request('https://x/api/ai', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages, deep }),
  }), env);
  return { status: r.status, ...(await r.json()) };
};
const env = { GEMINI_API_KEY: 'clave-de-prueba' };
const hello = [{ role: 'user', text: 'hola' }];

assert.equal((await call({}, hello)).status, 503);
assert.equal((await call(env, [])).status, 400);
assert.equal((await call(env, [{ role: 'system', text: 'x' }])).status, 400);

reply = { status: 200, body: { candidates: [{ content: { parts: [{ text: 'pensando', thought: true }, { text: 'Respuesta' }] } }] } };
assert.deepEqual(await call(env, hello), { status: 200, text: 'Respuesta' });
assert.match(sent.url, /models\/gemini-3\.5-flash-lite:generateContent$/);
await call(env, hello, true);
assert.match(sent.url, /models\/gemini-3\.8-flash:generateContent$/);
assert.equal(sent.headers['x-goog-api-key'], 'clave-de-prueba');
assert.equal(JSON.parse(sent.body).contents[0].parts[0].text, 'hola');

assert.equal(JSON.parse(sent.body).generationConfig.thinkingConfig.thinkingLevel, 'low');

await call({ GEMINI_API_KEY: ' clave-de-prueba\n', GEMINI_MODEL: ' otro\n' }, hello, true);
assert.equal(sent.headers['x-goog-api-key'], 'clave-de-prueba');
assert.equal(JSON.parse(sent.body).generationConfig, undefined);
assert.match(sent.url, /models\/otro:/);
reply = { status: 429, body: {} };
assert.equal((await call(env, hello)).status, 429);
reply = { status: 400, body: { error: { message: 'API key not valid' } } };
assert.match((await call(env, hello)).error, /API key not valid/);
const urls = [];
const answer = (text) => Response.json({ candidates: [{ content: { parts: [{ text }] } }] });
// cada modo cae en el otro modelo cuando el suyo está saturado o tarda
for (const [deep, down] of [[false, 'lite'], [true, '3.8']]) {
  urls.length = 0;
  globalThis.fetch = async (url) => { urls.push(url); return url.includes(down) ? Response.json({}, { status: 503 }) : answer('respaldo'); };
  assert.equal((await call(env, hello, deep)).text, 'respaldo');
  assert.equal(urls.length, 3);
  urls.length = 0;
  globalThis.fetch = async (url) => { urls.push(url); if (url.includes(down)) throw new DOMException('x', 'TimeoutError'); return answer('rápido'); };
  assert.equal((await call(env, hello, deep)).text, 'rápido');
  assert.equal(urls.length, 2);
}
globalThis.fetch = async () => Response.json({}, { status: 503 });
assert.match((await call(env, hello)).error, /saturado/);
globalThis.fetch = async () => { throw new TypeError('header inválido: clave-de-prueba'); };
const broken = await call(env, hello);
assert.equal(broken.status, 502);
assert.ok(broken.error.includes('[key]') && !broken.error.includes('clave-de-prueba'));
globalThis.fetch = async () => { throw new DOMException('x', 'TimeoutError'); };
assert.equal((await call(env, hello)).status, 504);
console.log('api/ai correcta');
