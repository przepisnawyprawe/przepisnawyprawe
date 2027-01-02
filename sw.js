const W = "34cb7bb4c5", PLIKI = ["kod/34cb7bb4c5-0.js", "kod/34cb7bb4c5-1.js", "kod/34cb7bb4c5-2.js", "kod/34cb7bb4c5-3.js", "kod/34cb7bb4c5-4.js", "kod/34cb7bb4c5-5.js", "kod/34cb7bb4c5-6.js", "kod/34cb7bb4c5-7.js", "manifest.webmanifest", "czcionki/alegreya-400-latin-ext.woff2", "czcionki/alegreya-400-latin.woff2", "czcionki/alegreya-500-latin-ext.woff2", "czcionki/alegreya-500-latin.woff2", "czcionki/alegreya-700-latin-ext.woff2", "czcionki/alegreya-700-latin.woff2", "czcionki/alegreya-800-latin-ext.woff2", "czcionki/alegreya-800-latin.woff2", "czcionki/sriracha-400-latin-ext.woff2", "czcionki/sriracha-400-latin.woff2", "ikony/ikona-180.png", "ikony/ikona-192.png", "ikony/ikona-32.png", "ikony/ikona-512.png", "ikony/ikona-maska-512.png", "ksiega/al-latin-500-normal.woff2", "ksiega/al-latin-700-italic.woff2", "ksiega/al-latin-700-normal.woff2", "ksiega/al-latin-ext-500-normal.woff2", "ksiega/al-latin-ext-700-italic.woff2", "ksiega/al-latin-ext-700-normal.woff2", "ksiega/lapa1.jpg", "ksiega/lapa2.jpg", "ksiega/lapa3.jpg", "ksiega/okladka.jpg", "ksiega/papier.jpg", "ksiega/popiel1.jpg", "ksiega/popiel2.jpg", "ksiega/popiel3.jpg", "ksiega/smok1.jpg", "ksiega/smok2.jpg", "ksiega/smok3.jpg"], C = "pnw-strona-" + W, CG = "pnw-glos-9911e69e42", CP = "pnw-plan-2853cbcea9";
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
  for (const n of await caches.keys()) if (n.startsWith("pnw-strona-") && n !== C || n === "pnw-mapy" || n.startsWith("pnw-kafle-") || n.startsWith("pnw-glos-") && n !== CG || n.startsWith("pnw-plan-") && n !== CP) await caches.delete(n);
  await self.clients.claim();
})()));
self.addEventListener("message", (e) => {
  if (e.data === "nowa") self.skipWaiting();
});
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url), s = self.registration.scope;
  if (e.request.method !== "GET" || !u.href.startsWith(s)) return;
  const p = u.origin + u.pathname;
  if (e.request.mode === "navigate") {
    if (p === s || p === s + "index.html") e.respondWith(caches.open(C).then((c) => c.match("./")).then((r) => r || fetch(e.request)));
    return;
  }
  if (/^pl\/PL-\d\d\.json$/.test(p.slice(s.length))) {
    e.respondWith((async () => {
      const c = await caches.open(C), r = await c.match(p);
      if (r) return r;
      const n = await fetch(p + "?w=" + W);
      if (n.ok) e.waitUntil(c.put(p, n.clone()).catch(() => {
      }));
      return n;
    })());
    return;
  }
  if (/^(plan\/[\w/-]+\.(json|bin|webp)|gminy\/[\w-]+\.json)$/.test(p.slice(s.length))) {
    e.respondWith((async () => {
      const c = await caches.open(CP), r = await c.match(p);
      if (r) return r;
      const n = await fetch(p, { cache: "no-cache" });
      if (n.ok) e.waitUntil(c.put(p, n.clone()).catch(() => {
      }));
      return n;
    })());
    return;
  }
  if (/^ksiega\/[\w-]+\.m4a$/.test(p.slice(s.length)) && !e.request.headers.get("range")) {
    e.respondWith((async () => {
      const c = await caches.open(CG), r = await c.match(p);
      if (r) return r;
      const n = await fetch(p);
      if (n.ok) e.waitUntil(c.put(p, n.clone()).catch(() => {
      }));
      return n;
    })());
    return;
  }
  if (PLIKI.includes(p.slice(s.length))) e.respondWith(caches.open(C).then((c) => c.match(p)).then((r) => r || fetch(e.request)));
});
