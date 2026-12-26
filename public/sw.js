/* Modo sin conexión: primero la red (así llegan las actualizaciones); sin red, la copia guardada. La API no se guarda */
const CACHE='simulacro-v7';
const FILES=['./','styles.css','favicon.svg','manifest.webmanifest','icon-192.png','icon-512.png','questions.js','reactivos.js','reactivos-basicas.js','reactivos-fisica.js','reactivos-quimica.js','reactivos-historia.js','reactivos-dificiles.js','reactivos-dificiles-2.js','reactivos-dificiles-3.js','reactivos-dificiles-4.js','niveles.js','explicaciones.js','reactivos-refuerzo.js','reactivos-refuerzo-2.js','niveles-refuerzo.js','generadores.js','generadores-dificiles.js','temario.js','iconos.js','rutas.js','ia.js','cuenta.js','exportar.js','repaso.js','progreso.js','app.js'];
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==location.origin||url.pathname.startsWith('/api/'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})
  .catch(async()=>await caches.match(e.request,{ignoreSearch:true})||Response.error()));
});
