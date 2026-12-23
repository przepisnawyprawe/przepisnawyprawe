const W = "6f462c4ca1", PLIKI = ["manifest.webmanifest", "czcionki/alegreya-400-latin-ext.woff2", "czcionki/alegreya-400-latin.woff2", "czcionki/alegreya-500-latin-ext.woff2", "czcionki/alegreya-500-latin.woff2", "czcionki/alegreya-700-latin-ext.woff2", "czcionki/alegreya-700-latin.woff2", "czcionki/alegreya-800-latin-ext.woff2", "czcionki/alegreya-800-latin.woff2", "ikony/ikona-180.png", "ikony/ikona-192.png", "ikony/ikona-32.png", "ikony/ikona-512.png", "ikony/ikona-maska-512.png"], MAPY = { "swidnicki": "48ea60863c", "leczynski": "1a43107f78", "krasnostawski": "1e7c84d552", "lublin": "9213b9a261", "lubelski": "9b4f698ac6" }, C = "pnw-strona-" + W, CM = "pnw-mapy";
self.addEventListener("install", (e) => e.waitUntil((async () => {
  const c = await caches.open(C);
  const r = await fetch("./?w=" + W, { cache: "reload" });
  if (!r.ok) throw new Error("strona " + r.status);
  if (!(await r.clone().text()).includes('name="wersja" content="' + W + '"')) throw new Error("serwer ma jeszcze inną wersję");
  await c.put("./", r);
  await Promise.all(PLIKI.map(async (p) => {
    const q = await fetch(p, { cache: "reload" });
    if (!q.ok) throw new Error(p + " " + q.status);
    await c.put(p, q);
  }));
})()));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith("pnw-strona-") && n !== C) await caches.delete(n);
  const c = await caches.open(CM), ok = Object.keys(MAPY).map(klucz);
  for (const q of await c.keys()) if (!ok.includes(q.url)) await c.delete(q);
  await self.clients.claim();
})()));
self.addEventListener("message", (e) => {
  if (e.data === "nowa") self.skipWaiting();
});
const klucz = (n) => new URL("mapy/" + n + ".jpg?w=" + MAPY[n], self.registration.scope).href;
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url), s = self.registration.scope;
  if (e.request.method !== "GET" || !u.href.startsWith(s)) return;
  const p = u.origin + u.pathname;
  if (e.request.mode === "navigate") {
    if (p === s || p === s + "index.html") e.respondWith(caches.open(C).then((c) => c.match("./")).then((r) => r || fetch(e.request)));
    return;
  }
  const m = /^mapy\/(\w+)\.jpg$/.exec(p.slice(s.length));
  if (m && MAPY[m[1]]) {
    e.respondWith((async () => {
      const c = await caches.open(CM), k = klucz(m[1]), r = await c.match(k);
      if (r) return r;
      const n = await fetch(k);
      if (n.ok) e.waitUntil(c.put(k, n.clone()).catch(() => {
      }));
      return n;
    })());
    return;
  }
  if (PLIKI.includes(p.slice(s.length))) e.respondWith(caches.open(C).then((c) => c.match(p)).then((r) => r || fetch(e.request)));
});
