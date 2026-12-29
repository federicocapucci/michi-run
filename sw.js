// Michi Run: guarda el juego para poder jugar sin conexión.
importScripts('js/version.js');
const cacheName = 'michi-run-v' + MICHI_VERSION.replaceAll('.', '-');
const assets = ['./', 'index.html', 'michi.ttf', 'familia.webp', 'manifest.webmanifest', 'privacidad.html', 'michi-leap-192.png', 'michi-leap-512.png', 'michi-leap-mask.png', 'michi-leap-180.png', 'favicon.ico', 'favicon-leap-16.png', 'favicon-leap-32.png', 'favicon-leap-48.png',
  'js/version.js', 'js/00-core.js', 'js/20-pets.js', 'js/25-words.js', 'js/30-build.js', 'js/40-things.js', 'js/45-haz.js', 'js/74-viajes.js', 'js/50-souvenirs.js', 'js/50-cities.js', 'js/52-cities2.js', 'js/53-themes2.js', 'js/54-themes3.js', 'js/55-landmarks.js', 'js/56-landmarks2.js', 'js/57-secrets2.js', 'js/58-identidad.js', 'js/59-secretos.js', 'js/60-world.js', 'js/65-game.js', 'js/66-techos.js', 'js/66-techos2.js', 'js/66-techos3.js', 'js/66-techos4.js', 'js/66-techos5.js', 'js/66-rutas.js', 'js/66-escenas.js', 'js/67-boss.js', 'js/68-boss-art.js', 'js/69-atlas.js', 'js/69-collection.js', 'js/69-trivia.js', 'js/70-ui.js', 'js/72-musica.js', 'js/74-barrios.js', 'js/73-polish.js', 'js/75-i18n.js', 'js/75-textos.js', 'js/75-fichas.js', 'js/76-calidad.js', 'js/77-kioto.js', 'js/78-paris.js', 'js/79-mundo.js', 'js/80-ciudades.js', 'js/81-ciudades2.js', 'js/82-ciudades3.js', 'js/83-ciudades4.js', 'js/84-mascotas.js', 'js/84-tarjetas.js', 'js/84-companeros.js', 'js/68-boss-arte2.js', 'js/68-boss-partes.js', 'js/68-jefes-cuatro.js', 'js/68-jefes-dos.js', 'js/68-jefes-aves.js', 'js/68-jefes-ruedas.js', 'js/68-jefes-gente.js', 'js/68-jefes-otros.js', 'js/85-paisajes.js', 'js/85-paisajes2.js', 'js/85-paisajes3.js', 'js/86-noche.js', 'js/87-secretos.js', 'js/88-secretos2.js', 'js/89-secretos3.js', 'js/90-venecia.js', 'js/91-emblemas.js', 'js/92-emblemas2.js', 'js/93-emblemas3.js', 'js/94-emblemas4.js', 'js/95-emblemas5.js', 'js/96-autos.js', 'js/97-bichos.js', 'js/97-ataques.js', 'js/98-lejos.js', 'js/99-plaza.js', 'js/99-losangeles.js', 'js/99-gente.js', 'js/99-teclado.js', 'js/99-perfiles.js', 'js/99-racha.js', 'js/99-carrusel.js', 'js/99-paseo.js', 'js/99-estudio-sets.js', 'js/99-estudio.js', 'js/99-caminos.js', 'js/99-mecanicas.js', 'js/99-camino-rio.js', 'js/99-camino-sf.js', 'js/99-camino-lis.js', 'js/99-camino-san.js', 'js/99-camino-cuz.js', 'js/99-camino-cdc.js', 'js/99-camino-ber.js', 'js/99-camino-stg.js', 'js/99-camino-cba.js', 'js/99-camino-dal.js', 'js/99-camino-dub.js', 'js/99-camino-mia.js', 'js/99-camino-seu.js', 'js/99-camino-mad.js', 'js/99-camino-mum.js', 'js/99-camino-akl.js', 'js/99-camino-syd.js', 'js/99-camino-haw.js', 'js/99-secreto-cas.js', 'js/99-secreto-orb.js', 'js/99-secreto-isl.js', 'js/99-secreto-man.js', 'js/99-secreto-bah.js', 'js/99-secreto-hie.js', 'js/99-secreto-tre.js', 'js/99-secreto-dino.js', 'js/99-secreto-dul.js', 'js/99-joystick.js', 'js/99-modos.js', 'js/99-menu.js', 'js/99-botones.js', 'js/99-app.js'];
self.addEventListener('install', event => event.waitUntil((async () => {
  const store = await caches.open(cacheName);
  await store.addAll(assets.map(path => new Request(new URL(path, self.registration.scope), { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith('michi-run-') && key !== cacheName) await caches.delete(key);
  await self.clients.claim();
})()));
// primero la red (para recibir versiones nuevas); si falla, la copia guardada
self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const store = await caches.open(cacheName);
    try {
      const res = await fetch(req).catch(async e => { if (req.mode === 'navigate' || await store.match(req)) throw e; return fetch(req); }); // si no hay copia guardada, un segundo intento
      if (res.status >= 500) { const saved = (await store.match(req)) || (req.mode === 'navigate' ? await store.match(new URL('index.html', self.registration.scope).href) : null); if (saved) return saved; }
      if (res.ok && !res.redirected && !url.search) { try { await store.put(req, res.clone()); } catch (e) { } }
      return res;
    } catch (err) {
      const saved = (await store.match(req)) || (req.mode === 'navigate' ? await store.match(new URL('index.html', self.registration.scope).href) : null);
      if (saved) return saved;
      throw err;
    }
  })());
});
