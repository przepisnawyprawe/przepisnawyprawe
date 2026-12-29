const W = "ce25260d76", PLIKI = ["kod/ce25260d76-0.js", "kod/ce25260d76-1.js", "kod/ce25260d76-2.js", "kod/ce25260d76-3.js", "kod/ce25260d76-4.js", "kod/ce25260d76-5.js", "kod/ce25260d76-6.js", "kod/ce25260d76-7.js", "manifest.webmanifest", "czcionki/alegreya-400-latin-ext.woff2", "czcionki/alegreya-400-latin.woff2", "czcionki/alegreya-500-latin-ext.woff2", "czcionki/alegreya-500-latin.woff2", "czcionki/alegreya-700-latin-ext.woff2", "czcionki/alegreya-700-latin.woff2", "czcionki/alegreya-800-latin-ext.woff2", "czcionki/alegreya-800-latin.woff2", "czcionki/sriracha-400-latin-ext.woff2", "czcionki/sriracha-400-latin.woff2", "ikony/ikona-180.png", "ikony/ikona-192.png", "ikony/ikona-32.png", "ikony/ikona-512.png", "ikony/ikona-maska-512.png", "ksiega/al-latin-500-normal.woff2", "ksiega/al-latin-700-italic.woff2", "ksiega/al-latin-700-normal.woff2", "ksiega/al-latin-ext-500-normal.woff2", "ksiega/al-latin-ext-700-italic.woff2", "ksiega/al-latin-ext-700-normal.woff2", "ksiega/lapa1.jpg", "ksiega/lapa2.jpg", "ksiega/lapa3.jpg", "ksiega/okladka.jpg", "ksiega/papier.jpg", "ksiega/popiel1.jpg", "ksiega/popiel2.jpg", "ksiega/popiel3.jpg", "ksiega/smok1.jpg", "ksiega/smok2.jpg", "ksiega/smok3.jpg"], MAPY = { "swidnicki": "dd7083952e", "leczynski": "5c27b2b1d3", "krasnostawski": "5e1a50a138", "chelmski": "3bcc1c8fdb", "lublin": "6e5f0d7a8f", "lubelski": "8129fda6a8", "tomaszowski": "8c9cbf0df2", "hrubieszowski": "b03ab2c60e", "zamojski": "9791fe5b8a", "bialski": "c37c5cdb49", "bilgorajski": "444c7d6e88", "janowski": "ad22d48703", "krasnicki": "01050b8ab5", "lubartowski": "9c611ffc40", "lukowski": "5c9ea37702", "opolski": "eea19cd135", "parczewski": "d9bfa6e927", "pulawski": "c471eed5c8", "radzynski": "497f1ed49e", "rycki": "3db660984e", "wlodawski": "8e176f5423" }, C = "pnw-strona-" + W, CM = "pnw-mapy", CK = "pnw-kafle-06dbb7c29a", CG = "pnw-glos-9911e69e42", CP = "pnw-plan-1a39e66cf0";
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
  for (const n of await caches.keys()) if (n.startsWith("pnw-strona-") && n !== C || n.startsWith("pnw-kafle-") && n !== CK || n.startsWith("pnw-glos-") && n !== CG || n.startsWith("pnw-plan-") && n !== CP) await caches.delete(n);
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
  if (/^mapy\/d\/\w+\/\d+-\d+\.png$/.test(p.slice(s.length))) {
    e.respondWith((async () => {
      const c = await caches.open(CK), r = await c.match(p);
      if (r) return r;
      const n = await fetch(e.request);
      if (n.ok) e.waitUntil(c.put(p, n.clone()).catch(() => {
      }));
      return n;
    })());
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
  if (/^(plan\/[\w/-]+\.(json|bin)|gminy\/[\w-]+\.json)$/.test(p.slice(s.length))) {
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
