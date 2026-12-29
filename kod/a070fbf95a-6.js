{
  const AC = window.AudioContext || window.webkitAudioContext, KL = "pnw-dzwiek";
  let wl = true, c = null, ost = 0;
  try {
    wl = localStorage.getItem(KL) !== "0";
  } catch (e) {
  }
  const metal = (x, w, t, f, g, d, S) => S.forEach(([k, a, s]) => {
    const o = x.createOscillator(), v = x.createGain();
    o.frequency.value = f * k;
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(g * a, t + 4e-3);
    v.gain.exponentialRampToValueAtTime(1e-4, t + d * s);
    o.connect(v);
    v.connect(w);
    o.start(t);
    o.stop(t + d * s + 0.02);
  });
  const TR = [[1, 1, 1], [2.76, 0.45, 0.6], [4.1, 0.25, 0.4], [5.4, 0.16, 0.28]], DZ = [[1, 1, 1], [2, 0.5, 0.7], [3.01, 0.22, 0.45], [4.2, 0.12, 0.3]];
  const trab = (x, w, t, f, d, g) => {
    const o = x.createOscillator(), p = x.createOscillator(), n = x.createBiquadFilter(), v = x.createGain(), l = x.createOscillator(), lg = x.createGain();
    o.type = "sawtooth";
    p.type = "square";
    o.frequency.setValueAtTime(f * 0.975, t);
    o.frequency.linearRampToValueAtTime(f, t + 0.035);
    p.frequency.value = f * 1.002;
    n.type = "lowpass";
    n.Q.value = 1.2;
    n.frequency.setValueAtTime(f * 1.4, t);
    n.frequency.linearRampToValueAtTime(f * 4.6, t + 0.05);
    n.frequency.linearRampToValueAtTime(f * 3, t + d);
    v.gain.setValueAtTime(0, t);
    v.gain.linearRampToValueAtTime(g, t + 0.025);
    v.gain.linearRampToValueAtTime(g * 0.78, t + 0.1);
    v.gain.setValueAtTime(g * 0.78, t + Math.max(0.1, d - 0.05));
    v.gain.linearRampToValueAtTime(1e-4, t + d + 0.06);
    l.frequency.value = 5.6;
    lg.gain.setValueAtTime(0, t);
    lg.gain.linearRampToValueAtTime(d > 0.4 ? f * 9e-3 : 0, t + Math.min(d, 0.4));
    l.connect(lg);
    lg.connect(o.frequency);
    const pg = x.createGain();
    pg.gain.value = 0.22;
    o.connect(n);
    p.connect(pg);
    pg.connect(n);
    n.connect(v);
    v.connect(w);
    [o, p, l].forEach((q) => {
      q.start(t);
      q.stop(t + d + 0.1);
    });
  };
  const G = {
    cisza: () => {
    },
    stuk: (x, w, t) => metal(x, w, t, 2093, 0.028, 0.28, TR),
    kompas: (x, w, t) => {
      metal(x, w, t, 1568, 0.06, 0.8, TR);
      metal(x, w, t + 0.09, 2093, 0.05, 1, TR);
    },
    dodaj: (x, w, t) => [1047, 1319, 1568].forEach((f, i) => metal(x, w, t + i * 0.085, f, 0.075, 0.8, DZ)),
    zdejmij: (x, w, t) => [1319, 988].forEach((f, i) => metal(x, w, t + i * 0.09, f, 0.05, 0.5, DZ)),
    gotowe: (x, w, t) => {
      trab(x, w, t, 392, 0.13, 0.075);
      trab(x, w, t + 0.17, 523.25, 0.42, 0.085);
      metal(x, w, t + 0.17, 2093, 0.04, 1.2, TR);
    },
    ruszamy: (x, w, t) => {
      [[392, 0, 0.13], [523.25, 0.16, 0.13], [659.25, 0.32, 0.13], [783.99, 0.48, 0.34], [659.25, 0.86, 0.13], [783.99, 1.02, 0.85]].forEach((n) => trab(x, w, t + n[1], n[0], n[2], 0.085));
      [[523.25, 0.48, 0.34], [523.25, 0.86, 0.13], [659.25, 1.02, 0.85]].forEach((n) => trab(x, w, t + n[1], n[0], n[2], 0.045));
      [1568, 2093, 2637].forEach((f, i) => metal(x, w, t + 1.05 + i * 0.1, f, 0.035, 1.4, TR));
    },
    pieczatka: (x, w, t) => {
      const o = x.createOscillator(), v = x.createGain();
      o.frequency.setValueAtTime(170, t);
      o.frequency.exponentialRampToValueAtTime(55, t + 0.12);
      v.gain.setValueAtTime(0.3, t);
      v.gain.exponentialRampToValueAtTime(1e-4, t + 0.2);
      o.connect(v);
      v.connect(w);
      o.start(t);
      o.stop(t + 0.22);
      [1319, 1760].forEach((f, i) => metal(x, w, t + 0.16 + i * 0.1, f, 0.07, 1, DZ));
    },
    meta: (x, w, t) => {
      [784, 988, 1175, 1568, 1175, 1568].forEach((f, i) => metal(x, w, t + i * 0.12, f, 0.075, 1.1, DZ));
      trab(x, w, t + 0.72, 783.99, 0.7, 0.05);
      trab(x, w, t + 0.72, 523.25, 0.7, 0.04);
    }
  };
  const mowi = () => window.LEKTOR && !window.LEKTOR.paused || [].some.call(document.querySelectorAll("audio,video"), (a) => !a.paused && !a.ended);
  const gra = (n) => {
    if (!wl || !AC || document.hidden || mowi()) return;
    const teraz = Date.now();
    if (n === "stuk" && teraz - ost < 90) return;
    ost = teraz;
    try {
      c = c || new AC();
      if (c.state !== "running" && c.resume) c.resume();
      G[n](c, c.destination, c.currentTime + 0.01);
    } catch (e) {
    }
  };
  window.DZWIEK = { gra, G, wl: () => wl, przelacz: () => {
    wl = !wl;
    try {
      localStorage.setItem(KL, wl ? "1" : "0");
    } catch (e) {
    }
    if (wl) gra("dodaj");
    return wl;
  } };
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("button,summary");
    if (!b || b.disabled || !wl || !AC) return;
    try {
      c = c || new AC();
      if (c.state !== "running" && c.resume) c.resume();
    } catch (x) {
    }
    const p = ost;
    setTimeout(() => {
      if (ost === p) gra("stuk");
    }, 0);
  }, true);
}

;var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var _a, _b;
{
  const $ = (i) => document.getElementById(i), esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const hm = (t) => {
    t = Math.round(t);
    const d = (t % 1440 + 1440) % 1440;
    return String(d / 60 | 0).padStart(2, "0") + ":" + String(d % 60).padStart(2, "0");
  }, mn = (s) => {
    const [a, b] = s.split(":");
    return a * 60 + +b;
  };
  let S, C, M, DROGI, W = {};
  Object.values(MIASTA).forEach((c) => Object.values(c.miejsca).forEach((q) => {
    if (q.k === "r" && q.g && !q.g.some((g) => ["old", "tech", "muz", "sport"].includes(g)) && !/Zoo|AmberSky|Kolej|Dinozaur/.test(q.n[0])) q.g.push("sport");
  }));
  let okW = false;
  Object.setPrototypeOf(MIASTA, null);
  Object.values(MIASTA).forEach((c) => [c.P, c.miejsca, c.G].forEach((o) => {
    if (o) Object.setPrototypeOf(o, null);
  }));
  const NAP = (x, d) => typeof x === "string" ? x.slice(0, d || 200) : "", LIS = (x) => (Array.isArray(x) ? x : []).filter((i) => typeof i === "string" && i.length < 200).slice(0, 80), GOD = (x, d) => typeof x === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(x) ? x : d, POZ = (A) => (Array.isArray(A) ? A : []).filter((x) => x && typeof x === "object" && Number.isFinite(x.t) && Number.isFinite(x.d) && x.d > 0 && x.d <= 1440 && (typeof x.id === "string" || typeof x.name === "string")).slice(0, 60).map((x, j) => {
    const o = { u: Number.isFinite(x.u) ? x.u : j + 1, t: x.t, d: x.d };
    if (x.g) o.g = 1;
    if (typeof x.id === "string") o.id = NAP(x.id);
    if (typeof x.name === "string") o.name = NAP(x.name, 80);
    return o;
  }), CZYSTY = (o) => ({ lang: o.lang === "en" ? "en" : "pl", miasto: NAP(o.miasto, 40), rain: o.rain === true, items: POZ(o.items), from: GOD(o.from, "10:00"), to: GOD(o.to, "17:30"), pace: ["slow", "mid", "fast", "kid"].includes(o.pace) ? o.pace : "mid", lunch: o.lunch === "" ? "" : GOD(o.lunch, "13:00"), likes: LIS(o.likes), need: LIS(o.need), who: NAP(o.who, 20), ok: NAP(o.ok, 40), jak: NAP(o.jak, 10), wyb: LIS(o.wyb), sam: o.sam ? 1 : 0, prz: NAP(o.prz, 80) || null, start: NAP(o.start), date: typeof o.date === "string" && /^20\d\d-\d\d-\d\d$/.test(o.date) ? o.date : "", dz: NAP(o.dz, 80) || null, przed: o.przed && typeof o.przed === "object" ? UCZ(o.przed) : void 0 }), UCZ = (o) => {
    const c = CZYSTY(Object.assign({}, o, { przed: 0 })), w = {};
    ["from", "to", "lunch", "pace", "who", "ok", "likes", "need", "rain", "jak"].forEach((k) => {
      w[k] = c[k];
    });
    return w;
  };
  const setCity = () => {
    if (!["auto", "rower", "pieszo", "bus"].includes(S.jak)) S.jak = "auto";
    C = MIASTA[S.miasto];
    M = C.miejsca;
    DROGI = C;
    W = {};
    S.wyb = S.wyb || [];
    PRZEPISY.forEach((r) => {
      if (r.m === S.miasto) {
        Object.assign(C.G, r.G);
        wstaw(r.start);
        r.p.forEach((p) => wstaw(p[0]));
      }
    });
    for (const i in POWIAT[S.miasto] || {}) {
      const k = i.includes("/") ? "@" + i : i;
      wstaw(k);
      if (M[k]) Object.assign(M[k], POWIAT[S.miasto][i]);
    }
    if (!przep()) S.prz = null;
    [...S.wyb, ...S.items.map((x) => x.id)].forEach(wstaw);
    S.items = S.items.filter((x) => x.name || M[x.id]);
    S.wyb = S.wyb.filter((i) => M[i]);
  };
  const przep = () => PRZEPISY.find((r) => r.id === S.prz && r.m === S.miasto), krok = (i) => {
    const r = przep();
    return r && r.p.find((p) => p[0] === i);
  }, droga = (a, b) => C.G[a + "-" + b] || C.G[b + "-" + a];
  const OM = { swidnicki: "swidnik", leczynski: "leczna", krasnostawski: "krasnystaw", chelmski: "chelm", lublin: "lublin", lubelski: "lublin", tomaszowski: "tomaszow", hrubieszowski: "hrubieszow", zamojski: "zamosc", bialski: "bialapodlaska", bilgorajski: "bilgoraj", janowski: "janowlubelski", krasnicki: "krasnik", lubartowski: "lubartow", lukowski: "lukow", opolski: "opolelubelskie", parczewski: "parczew", pulawski: "pulawy", radzynski: "radzyn", rycki: "deblin", wlodawski: "wlodawa" }, IX = {}, ZP = {};
  for (const i in PARY) ZP[PARY[i]] = i;
  const XM = { dt: 30, dg: 30, dv: 5, de: 60, ds: 60, dw: 40, dz: 15, km: 60, kw: 45, kk: 120, kt: 120, al: 90, an: 180, as: 60, ab: 120, ag: 60, ap: 90, az: 90, ar: 60, aq: 180, aw: 90, aj: 180, ak: 60, jc: 75, jp: 45, jm: 45, jl: 20, jw: 20, ll: 90, lp: 60, lo: 60, lr: 60, lw: 90, lz: 90, bz: 60, bp: 45, bs: 30, bw: 30 };
  const naMapie = (i) => {
    const a = i.split("/")[0];
    if (a === "p") {
      const q = i.split("/"), la = +q[2], lo = +q[3], n = q.slice(5).join("/").slice(0, 80);
      return "orzs".indexOf(q[1]) >= 0 && q[1] && n && Math.abs(la - C.lat) < 0.9 && Math.abs(lo - C.baza[0]) < 1.4 ? [q[1], n, "", 0, 0, la, lo, n, "", "", Math.max(5, Math.min(240, +q[4] || 30))] : null;
    }
    if (a === "x") {
      const q = i.split("/"), n = q.slice(3).join("/"), z = q[2] || "", B = { k: window.KULTURA, a: window.ATRAKCJE, j: window.JEDZENIE, n: window.NOCLEGI, l: window.ZIELEN, b: window.ZABYTKI, d: window.DZIALY }[z[0]], w = q[1] === S.miasto && B && B[q[1]] && ((B[q[1]][z[1]] || []).find((w2) => w2[0] === n) || (z === "al" ? ["n", "s", "z"].reduce((a2, g) => a2 || (B[q[1]][g] || []).find((w2) => w2[0] === n), 0) : 0));
      return w ? [{ k: "o", a: "r", j: "s", n: "z", l: "z", b: "o", d: /^d[gt]/.test(z) ? "s" : "z" }[z[0]], w[0], w[1], 0, 0, w[3], w[2], window.PONAZ ? PONAZ(w[0]) : w[0], w[1], "", w[6] || XM[z] || 60, z, w[4] || ""] : null;
    }
    if (a === "moje") {
      const m = ((Y.ok || {}).moje || []).find((m2) => "moje/" + m2.id === i);
      return m && [m.k, m.n, "", 0, 0, m.la, m.lo, m.n, "", ""];
    }
    if (!OKOLICE[a]) return null;
    if (!IX[a]) {
      const o = IX[a] = {};
      OKOLICE[a].m.forEach((m) => {
        const n = a + "/" + m[1];
        o[o[n] ? n + "|" + m[2] : n] = m;
      });
    }
    return IX[a][i];
  };
  const ileMin = (m) => {
    const q = /(\d+)(?:,(\d))? km/.exec(m[1]);
    if (q) {
      const v = /rower/i.test(m[1]) ? 12 : /kajak/i.test(m[1]) ? 3 : 3.5;
      return Math.max(30, Math.min(480, Math.round(+(q[1] + "." + (q[2] || 0)) / v * 4) * 15));
    }
    return { o: 30, r: 90, z: 45, s: 50 }[m[0]];
  };
  const wstaw = (i) => {
    if (!i || i[0] !== "@" || M[i]) return;
    const m = naMapie(i.slice(1));
    if (!m) return;
    const op = OPISY[m[1] + "|" + m[2]], bez = /kaw|cafe|café|lody|lodzi|cukier|piekar|browar|ciast|sklep|serow|miód|pasiek/i.test(m[1]), wsr = /basen|pływal|lodow|aqua|trampol|wspinacz|saun|gokart|kręgl|kino/i.test(m[1]);
    const ws = m[0] === "o" && /^(Dwór|Dworek|Pałac|Kościół|Cerkiew|Kaplica|Ruiny|Synagoga|Dawna synagoga|Zamek|Wieża|Baszta|Muzeum|Młyn)/.test(m[1]) && /^[A-ZŁŚŻŹĆ]/.test(m[2]) && !m[1].includes(m[2].slice(0, Math.max(4, m[2].length - 3))) && (m[1] + m[2]).length < 40 ? ", " + m[2] : "", q = { n: [m[1] + ws, (m[7] || m[1]) + ws], d: op ? [op[0], op[1]] : [m[2], m[8] || m[2]], k: { o: "o", r: "r", z: "w", s: "z" }[m[0]], m: ileMin(m), pr: 5, mapa: 1, gdz: m[2] };
    if (op) {
      q.u = op[2];
      q.ul = ["Źródło", "Source"];
    }
    if (m[11] ? /j[cpm]/.test(m[11]) : m[0] === "s" && !bez) q.food = 1;
    if (m[11] ? /a[jrk]/.test(m[11]) || /park linow|stok|narciar|letni|odkryt/i.test(m[1]) : "rz".includes(m[0]) && !wsr) q.out = 1;
    if (m[10]) q.m = m[10];
    if (m[12] && !q.u) {
      q.u = m[12];
      q.ul = ["Strona", "Website"];
    }
    if (/kajak|kąpiel|wakepark/i.test(m[1])) q.sez = [5, 6, 7, 8, 9];
    else if (/lodowisko/i.test(m[1])) q.sez = [11, 12, 1, 2, 3];
    M[i] = q;
    C.P[i] = [Math.round((m[6] - C.baza[0]) * 1e5), Math.round((m[5] - C.baza[1]) * 1e5)];
  };
  const midy = (i) => i && i[0] === "@" ? i.slice(1) : ZP[S.miasto + "/" + i], pin = (i) => S.wyb.includes(i), wybr = (i) => {
    if (!pin(i)) S.wyb.push(i);
  }, odwybr = (i) => {
    S.wyb = S.wyb.filter((x) => x !== i);
  };
  let PL = {};
  const PK = "pnw-plany-1";
  try {
    const q = JSON.parse(localStorage.getItem(PK)) || {};
    Object.keys(q).forEach((c) => {
      const x = q[c];
      if (MIASTA[c] && x && typeof x === "object") PL[c] = { p: NAP(x.p, 3e3), d: NAP(x.d, 10), i: POZ(x.i), w: LIS(x.w), s: NAP(x.s) || null, z: NAP(x.z, 80) || null, u: x.u && typeof x.u === "object" ? UCZ(x.u) : 0, b: x.b && typeof x.b === "object" ? UCZ(x.b) : void 0, sm: x.sm ? 1 : 0 };
    });
  } catch (e) {
  }
  const podpis = () => JSON.stringify([S.date, S.from, S.to, S.pace, S.lunch, S.likes, S.need, !!S.rain, S.who, S.ok, S.jak, S.dz || ""]);
  const odloz = () => {
    PL[S.miasto] = { p: podpis(), d: S.date, i: S.items, w: S.wyb, s: S.dz ? null : S.start, z: S.prz, u: S.prz ? ust() : 0, b: S.przed, sm: S.sam };
    try {
      localStorage.setItem(PK, JSON.stringify(PL));
    } catch (e) {
    }
  };
  const UST = ["from", "to", "lunch", "pace", "who", "ok", "likes", "need", "rain", "jak"], ust = () => JSON.parse(JSON.stringify(UST.reduce((o, i) => {
    o[i] = S[i];
    return o;
  }, {})));
  const zmien = (c) => {
    if (c === S.miasto || !MIASTA[c]) return;
    odloz();
    if (S.prz && S.przed) Object.assign(S, S.przed);
    S.prz = null;
    S.dz = null;
    let q = PL[c];
    if (q && q.d < ymd(/* @__PURE__ */ new Date())) q = null;
    S.miasto = c;
    if (q && q.z && q.u && q.d === S.date) {
      S.przed = ust();
      Object.assign(S, JSON.parse(JSON.stringify(q.u)));
      S.prz = q.z;
    }
    S.wyb = q ? q.w.slice() : [];
    S.sam = q && q.sm ? 1 : 0;
    S.items = q && q.p === podpis() ? q.i.map((x) => Object.assign({}, x, { u: uid++ })) : [];
    setCity();
    if (q) wstaw(q.s);
    S.start = q && C.P[q.s] ? q.s : C.start;
    nx = { skip: [], shut: [], wet: [] };
    if (!S.items.length) build();
  };
  const G = [["muz", "Muzea", "Museums"], ["tech", "Technika i wynalazki", "Technology"], ["old", "Historia i stare miejsca", "History and old places"], ["temple", "Świątynie", "Places of worship"], ["view", "Widoki", "Views"], ["green", "Park i las", "Parks and forests"], ["water", "Woda i plaża", "Water and beach"], ["sport", "Ruch i sport", "Sport and exercise"], ["kids", "Atrakcje dla dzieci", "For kids"], ["pool", "Basen i sauny", "Pool and saunas"], ["match", "Mecz", "A match"], ["kino", "Kino", "Cinema"], ["lunch", "Obiad", "A meal"], ["cafe", "Kawa i ciastko", "Coffee and cake"], ["ice", "Lody", "Ice cream"], ["pub", "Wieczór w pubie", "Pub evening"]];
  const U0 = (from, to, pace, lunch, likes, need = []) => ({ from, to, pace, lunch, likes, need });
  const NOC = () => U0("13:00", "23:30", "mid", "17:00", ["view", "pool", "match", "tech", "lunch", "pub"]);
  const BLISCY = (from, to, pace, need) => U0(from, to, pace, "13:30", ["old", "view", "green", "muz", "lunch", "cafe"], need);
  const WHO = [
    ["fam", "Z dziećmi", "With children", [1, 1, 0.6], [
      ["zwykly", "Zwykły dzień", "Ordinary day", U0("10:00", "17:30", "kid", "13:00", ["tech", "green", "kids", "water", "lunch", "ice"])],
      ["urodziny", "Urodziny dziecka", "Child’s birthday", U0("11:00", "18:00", "kid", "13:30", ["kids", "pool", "ice", "lunch"])],
      ["odw", "U bliskich", "Visiting family or friends", U0("11:00", "17:00", "kid", "13:30", ["old", "green", "kids", "water", "lunch", "ice"])],
      ["deszcz", "Deszczowy dzień", "Rainy day", __spreadProps(__spreadValues({}, U0("10:00", "17:30", "kid", "13:00", ["kids", "muz", "tech", "pool", "kino", "lunch", "ice"])), { rain: true })],
      ["chrzciny", "Chrzciny, rodzinny obiad", "Christening, family meal", U0("12:00", "18:00", "slow", "13:00", ["lunch", "cafe", "green", "old"], ["calm"])],
      ["aktyw", "Żeby się wybiegały", "To burn off energy", U0("10:00", "17:30", "kid", "13:00", ["sport", "kids", "green", "lunch", "ice"])],
      ["maluch", "Z wózkiem", "With a pram", U0("10:00", "15:00", "kid", "12:30", ["green", "kids", "old", "view", "lunch", "ice"], ["calm", "near"])],
      ["nastol", "Z nastolatkami", "With teenagers", U0("12:00", "20:00", "mid", "15:00", ["sport", "tech", "view", "kino", "lunch", "ice"])],
      ["popo", "Po szkole", "After school", U0("15:00", "19:00", "kid", "16:00", ["kids", "sport", "green", "old", "view", "tech", "ice"])],
      ["darmo", "Dzień bez wydawania", "Day without spending", U0("10:00", "17:00", "kid", "13:00", ["green", "kids", "old", "water", "view"], ["free"])],
      ["piknik", "Piknik", "Picnic", U0("11:00", "16:00", "kid", "13:00", ["green", "water", "kids", "view", "ice"])],
      ["odkr", "Mali odkrywcy", "Little explorers", U0("10:00", "16:30", "kid", "13:00", ["tech", "muz", "old", "lunch", "ice"])],
      ["jedno", "Tylko z jednym dzieckiem", "Just one child and you", U0("11:00", "16:00", "kid", "13:30", ["kids", "view", "lunch", "ice"])],
      ["dziend", "Dzień dziecka", "Children’s Day", U0("10:00", "18:00", "kid", "13:30", ["kids", "pool", "ice", "green", "lunch"])],
      ["ferie", "Ferie i wakacje", "School holidays", U0("10:00", "18:00", "kid", "13:30", ["water", "sport", "kids", "tech", "lunch", "ice"])]
    ]],
    ["duo", "We dwoje", "Two of us", [1, 1], [
      ["zwykly", "Zwykły dzień", "Ordinary day", U0("10:00", "20:00", "mid", "13:30", ["old", "view", "green", "water", "lunch", "cafe"])],
      ["randka", "Randka", "Date", U0("14:00", "23:00", "mid", "18:00", ["old", "view", "water", "lunch", "cafe", "kino"])],
      ["pierwsza", "Pierwsza randka", "First date", U0("16:00", "20:00", "mid", "18:00", ["view", "green", "old", "cafe"])],
      ["druga", "Druga randka", "Second date", U0("15:00", "21:00", "mid", "18:00", ["view", "muz", "kino", "lunch", "cafe"])],
      ["odw", "U bliskich", "Visiting family or friends", BLISCY("11:00", "18:00", "mid")],
      ["rocznica", "Rocznica", "Anniversary", U0("12:00", "22:00", "mid", "17:00", ["old", "view", "muz", "lunch", "cafe"])],
      ["aktyw", "Aktywny dzień", "Active day", U0("10:00", "19:00", "fast", "14:00", ["sport", "green", "water", "view", "lunch"])],
      ["wieczor", "Wieczór po pracy", "Evening after work", U0("17:30", "22:30", "mid", "18:30", ["view", "old", "kino", "lunch", "cafe", "pub"])],
      ["deszcz", "Deszczowy dzień", "Rainy day", __spreadProps(__spreadValues({}, U0("11:00", "20:00", "mid", "14:00", ["muz", "tech", "kino", "pool", "lunch", "cafe"])), { rain: true })],
      ["zareczyny", "Zaręczyny", "Proposal", U0("14:00", "21:00", "slow", "18:00", ["view", "green", "old", "lunch"], ["calm"])],
      ["rodzic", "Z mamą lub tatą", "With mum or dad", U0("11:00", "18:00", "slow", "13:30", ["old", "green", "muz", "lunch", "cafe"], ["calm"])],
      ["darmo", "Dzień bez wydawania", "Day without spending", U0("10:00", "18:00", "mid", "13:30", ["old", "view", "green", "temple", "water"], ["free"])],
      ["niesp", "Niespodzianka", "Surprise", U0("13:00", "21:00", "mid", "17:00", ["view", "water", "tech", "lunch", "cafe"])],
      ["zachod", "Zachód słońca", "Sunset", U0("15:00", "20:00", "slow", "18:00", ["view", "green", "water", "old"]), 1],
      ["randka0", "Randka bez wydawania", "Date without spending", U0("14:00", "20:00", "slow", "17:00", ["view", "green", "old", "water"], ["free"])],
      ["bezdz", "Rodzice bez dzieci", "Parents’ day off", U0("12:00", "21:00", "slow", "15:00", ["old", "kino", "lunch", "cafe", "pub"], ["calm"])],
      ["sniad", "Śniadanie i spacer", "Breakfast and a walk", U0("09:00", "13:00", "slow", "12:30", ["cafe", "green", "old", "view"])]
    ]],
    ["stud", "Studenci", "Students", [1, 1, 1, 1], [
      ["zwykly", "Zwykły dzień", "Ordinary day", U0("12:00", "22:00", "mid", "15:00", ["old", "view", "tech", "sport", "lunch", "pub"])],
      ["wieczor", "Wieczorne wyjście", "Evening out", U0("17:00", "23:30", "mid", "18:30", ["view", "old", "kino", "lunch", "cafe", "pub"])],
      ["darmo", "Dzień bez wydawania", "Day without spending", U0("12:00", "19:00", "mid", "15:00", ["old", "view", "green", "water", "temple"], ["free"])],
      ["okno", "Okienko między zajęciami", "A gap between classes", U0("12:00", "15:00", "mid", "12:30", ["green", "old", "cafe", "lunch"], ["near"])],
      ["nowi", "Poznajemy nowe miasto", "New in town", U0("11:00", "19:00", "mid", "14:00", ["old", "view", "muz", "green", "lunch", "cafe"])],
      ["aktyw", "Aktywny dzień", "Active day", U0("11:00", "19:00", "fast", "14:30", ["sport", "green", "water", "view", "lunch"])],
      ["sesja", "Przerwa w sesji", "Break from exams", U0("15:00", "19:00", "slow", "16:30", ["green", "water", "view", "cafe"], ["calm"])],
      ["deszcz", "Deszczowy dzień", "Rainy day", __spreadProps(__spreadValues({}, U0("12:00", "21:00", "mid", "15:00", ["tech", "muz", "kino", "sport", "lunch", "cafe", "pub"])), { rain: true })],
      ["egz", "Po egzaminie", "After the exam", U0("14:00", "22:30", "mid", "15:30", ["view", "sport", "kino", "lunch", "pub"])],
      ["pierwt", "Pierwszy tydzień na studiach", "First week at university", U0("11:00", "20:00", "mid", "14:00", ["old", "green", "cafe", "lunch", "pub"])],
      ["rodz", "Rodzice w odwiedzinach", "Parents visiting", U0("11:00", "18:00", "slow", "13:30", ["old", "muz", "view", "lunch", "cafe"])],
      ["piknik", "Piknik", "Picnic", U0("12:00", "18:00", "slow", "14:30", ["green", "water", "view"])]
    ]],
    ["znaj", "Znajomi", "Friends", [1, 1, 1], [
      ["zwykly", "Zwykły dzień", "Ordinary day", U0("11:00", "22:00", "mid", "15:00", ["old", "tech", "view", "water", "lunch", "cafe", "pub"])],
      ["urodziny", "Urodziny", "Birthday", U0("14:00", "23:00", "mid", "17:00", ["view", "kino", "lunch", "cafe", "pub"])],
      ["odw", "Goście przyjechali", "Guests are visiting", U0("11:00", "21:00", "mid", "14:00", ["old", "view", "green", "water", "lunch", "cafe", "pub"])],
      ["kaw", "Kawalerski", "Stag party", NOC()],
      ["pan", "Panieński", "Hen party", NOC()],
      ["aktyw", "Aktywny dzień", "Active day", U0("10:00", "20:00", "fast", "15:00", ["sport", "water", "green", "view", "lunch", "pub"])],
      ["lata", "Spotkanie po latach", "Reunion after years", U0("14:00", "22:30", "slow", "16:00", ["old", "view", "lunch", "cafe", "pub"])],
      ["wieczor", "Wieczorne wyjście", "Evening out", U0("17:00", "23:30", "mid", "18:30", ["view", "old", "kino", "lunch", "cafe", "pub"])],
      ["deszcz", "Deszczowy dzień", "Rainy day", __spreadProps(__spreadValues({}, U0("11:00", "21:00", "mid", "15:00", ["sport", "tech", "muz", "kino", "temple", "pool", "lunch", "pub"])), { rain: true })],
      ["darmo", "Dzień bez wydawania", "Day without spending", U0("11:00", "19:00", "mid", "15:00", ["old", "view", "green", "water", "temple"], ["free"])],
      ["babski", "Babski dzień", "Girls’ day", U0("11:00", "21:00", "mid", "14:30", ["old", "view", "kino", "lunch", "cafe"])],
      ["meski", "Męski wypad", "Lads’ day out", U0("11:00", "22:00", "mid", "15:00", ["tech", "sport", "match", "lunch", "pub"])],
      ["kibic", "Kibicowanie", "Watching a match", U0("13:00", "22:00", "mid", "15:00", ["match", "sport", "lunch", "pub"])],
      ["piknik", "Piknik", "Picnic", U0("12:00", "18:00", "slow", "14:30", ["green", "water", "view"])],
      ["kolacja", "Kolacja w mieście", "Dinner in town", U0("17:00", "22:30", "slow", "18:30", ["lunch", "old", "view", "pub"])]
    ]],
    ["senior", "Seniorzy", "Seniors", [2, 2], [
      ["zwykly", "Spokojny dzień", "Easy day", U0("10:00", "16:30", "slow", "13:00", ["old", "green", "temple", "muz", "lunch", "cafe"], ["calm"])],
      ["wnuki", "Z wnukami", "With grandchildren", U0("10:00", "16:30", "slow", "13:00", ["kids", "green", "tech", "lunch", "ice"], ["calm"])],
      ["strony", "Powrót w rodzinne strony", "Back to my home town", U0("10:00", "16:30", "slow", "13:00", ["old", "temple", "muz", "green", "lunch", "cafe"], ["calm"])],
      ["rocznica", "Rocznica", "Anniversary", U0("11:00", "18:00", "slow", "14:00", ["old", "view", "temple", "lunch", "cafe"], ["calm"])],
      ["spacer", "Spacer na świeżym powietrzu", "Fresh air walk", U0("10:00", "14:00", "slow", "12:30", ["green", "water", "view", "old", "cafe"], ["calm"])],
      ["kawa", "Kawa i pogaduchy", "Coffee and a chat", U0("14:00", "17:30", "slow", "14:30", ["cafe", "green", "old"], ["calm", "near"])],
      ["swiat", "Śladem świątyń", "Places of worship", U0("10:00", "16:00", "slow", "13:00", ["temple", "old", "lunch", "cafe"], ["calm"])],
      ["deszcz", "Deszczowy dzień", "Rainy day", __spreadProps(__spreadValues({}, U0("10:00", "16:30", "slow", "13:00", ["muz", "temple", "tech", "lunch", "cafe"], ["calm"])), { rain: true })],
      ["dwoje", "Spacer we dwoje", "A walk for two", U0("11:00", "15:00", "slow", "13:00", ["green", "old", "view", "cafe"], ["calm"])],
      ["imien", "Imieniny", "Name day", U0("12:00", "17:00", "slow", "13:30", ["lunch", "cafe", "green"], ["calm"])],
      ["woda", "Nad wodą", "By the water", U0("10:00", "15:00", "slow", "13:00", ["water", "green", "lunch"], ["calm"])],
      ["przyj", "Dzień z przyjaciółmi", "A day with friends", U0("10:30", "16:30", "slow", "13:00", ["old", "muz", "green", "lunch", "cafe"], ["calm"])]
    ]],
    ["solo", "Solo", "On my own", [1], [
      ["zwykly", "Zwykły dzień", "Ordinary day", U0("10:00", "20:00", "mid", "13:30", ["muz", "tech", "old", "green", "lunch", "cafe"])],
      ["popo", "Wolne popołudnie", "Free afternoon", U0("15:00", "21:30", "mid", "18:00", ["old", "view", "lunch", "cafe", "pub"])],
      ["deleg", "W delegacji, po pracy", "Business trip, after work", U0("17:00", "21:00", "mid", "18:00", ["old", "view", "lunch"], ["near"])],
      ["strony", "Powrót w rodzinne strony", "Back to my home town", BLISCY("10:00", "18:00", "mid")],
      ["cisza", "Cisza i odpoczynek", "Quiet and rest", U0("10:00", "17:00", "slow", "13:30", ["green", "water", "temple", "cafe"], ["calm"])],
      ["aktyw", "Aktywny dzień", "Active day", U0("09:00", "18:00", "fast", "13:30", ["sport", "green", "water", "view", "lunch"])],
      ["foto", "Z aparatem", "With a camera", U0("10:00", "20:00", "mid", "14:00", ["view", "old", "green", "water", "temple", "cafe"])],
      ["przes", "Przesiadka, kilka godzin", "A few hours between trains", U0("11:00", "15:00", "mid", "13:00", ["old", "view", "lunch"], ["near"])],
      ["deszcz", "Deszczowy dzień", "Rainy day", __spreadProps(__spreadValues({}, U0("10:00", "19:00", "mid", "13:30", ["muz", "tech", "kino", "temple", "pool", "lunch", "cafe"])), { rain: true })],
      ["darmo", "Dzień bez wydawania", "Day without spending", U0("10:00", "18:00", "mid", "13:30", ["old", "view", "green", "temple", "water"], ["free"])],
      ["siebie", "Dzień dla siebie", "A day for myself", U0("11:00", "18:00", "slow", "14:00", ["muz", "view", "pool", "lunch", "cafe"], ["calm"])],
      ["ksiazka", "Z książką", "With a book", U0("11:00", "16:00", "slow", "13:30", ["green", "cafe", "water"], ["calm", "near"])],
      ["ranek", "Poranny spacer", "Morning walk", U0("08:00", "12:00", "slow", "11:30", ["green", "water", "view", "old"])],
      ["pierwm", "Pierwszy raz w mieście", "First time in town", U0("10:00", "19:00", "mid", "13:30", ["old", "view", "muz", "temple", "lunch", "cafe"])]
    ]],
    ["grupa", "Większa grupa", "Larger group", [0.8, 0.8, 0.8, 0.8, 0.8], [
      ["szkola", "Wycieczka szkolna", "School trip", U0("09:00", "14:00", "slow", "12:30", ["muz", "tech", "old", "green"])],
      ["zjazd", "Zjazd rodzinny", "Family reunion", U0("11:00", "18:00", "slow", "13:30", ["old", "green", "view", "lunch", "cafe"], ["calm"])],
      ["pilot", "Wycieczka z pilotem", "Guided group", U0("09:00", "17:00", "slow", "13:00", ["old", "muz", "temple", "view", "lunch"])],
      ["wesele", "Goście weselni", "Wedding guests", U0("10:00", "14:00", "slow", "12:30", ["old", "view", "green", "cafe"], ["near"])],
      ["praca", "Gra miejska w pracy", "Team game at work", U0("10:00", "15:00", "mid", "13:30", ["old", "tech", "view", "lunch"])],
      ["kolonie", "Kolonie i półkolonie", "Kids’ holiday camp", U0("09:30", "15:30", "slow", "12:30", ["sport", "kids", "green", "tech", "lunch", "ice"])],
      ["klub", "Klub seniora", "Seniors’ club", U0("10:00", "15:00", "slow", "12:30", ["old", "muz", "temple", "lunch", "cafe"], ["calm"])],
      ["zagr", "Goście z zagranicy", "Visitors from abroad", U0("10:00", "20:00", "mid", "14:00", ["old", "view", "muz", "temple", "lunch", "pub"])],
      ["druz", "Drużyna sportowa", "Sports team", U0("10:00", "17:00", "mid", "13:30", ["sport", "pool", "match", "green", "lunch"])],
      ["integ", "Wyjazd integracyjny", "Team trip", U0("10:00", "20:00", "mid", "14:00", ["sport", "green", "view", "lunch", "pub"])],
      ["absol", "Zjazd absolwentów", "Class reunion", U0("13:00", "22:00", "slow", "15:00", ["old", "view", "lunch", "cafe", "pub"])],
      ["koniec", "Koniec roku szkolnego", "End of the school year", U0("09:00", "14:00", "mid", "12:30", ["sport", "green", "kids", "ice"])],
      ["pielg", "Pielgrzymka", "Pilgrimage", U0("08:00", "16:00", "slow", "12:30", ["temple", "old", "green", "lunch"])]
    ]]
  ];
  const NEED = [["calm", "Spokojnie, z przerwami", "Take it easy, with breaks"], ["free", "Tylko darmowe miejsca", "Free places only"], ["near", "Bez dojazdów", "No rides"]];
  const who = () => WHO.find((w) => w[0] === S.who) || WHO[0], setOk = (w, o) => {
    var _a2, _b2;
    const W1 = WHO.find((x) => x[0] === w), O1 = W1[4].find((x) => x[0] === o) || W1[4][0], wet = (_b2 = (_a2 = WHO.find((x) => x[0] === S.who)) == null ? void 0 : _a2[4].find((x) => x[0] === S.ok)) == null ? void 0 : _b2[3].rain;
    Object.assign(S, { rain: wet ? false : !!S.rain }, O1[3], { who: w, ok: O1[0], likes: [...O1[3].likes], need: [...O1[3].need] });
    zach();
    if (window.NAGODZ) NAGODZ();
  }, zach = (od) => {
    const o = who()[4].find((x) => x[0] === S.ok);
    if (!o || !o[4] || S.prz) return;
    const z = sunset(), q = (x) => Math.round(x / 15) * 15;
    if (!(z > 0)) return;
    S.from = hm(q(z - 180));
    S.to = hm(q(z + 45));
    if (od && mn(od[0]) > mn(S.from)) {
      S.from = od[0];
      if (mn(S.to) - mn(S.from) < 60) S.to = od[1];
    }
  };
  const face = (h) => {
    let x = 0;
    const g = h.map((v) => {
      const k = v === 2 ? 1 : v, r = 5 * k, w = 8 * k, X = x + w;
      x += w * 2 - 3;
      const y = 34 - 24 * k;
      return '<circle cx="'.concat(X, '" cy="').concat(y - r + 4, '" r="').concat(r, '"/><path d="M').concat(X - w + 1, " 34v-").concat(8 * k, "a").concat(w - 1, " ").concat(w - 1, " 0 0 1 ").concat(2 * w - 2, " 0v").concat(8 * k, 'Z"/>').concat(v === 2 ? '<path d="M'.concat(X + w, " 34V").concat(20, 'q0-4 3-4" fill="none" stroke="currentColor" stroke-width="2"/>') : "");
    }).join("");
    return '<svg viewBox="-1 0 '.concat(x + 8, ' 35" height="34" fill="currentColor" aria-hidden="true">').concat(g, "</svg>");
  };
  let Y = { trasy: [], byl: {}, not: {} };
  const YK = "pnw-moje-1";
  try {
    const y = JSON.parse(localStorage.getItem(YK));
    if (y && y.trasy) Y = y;
  } catch (e) {
  }
  const saveY = () => {
    let ok = true;
    try {
      localStorage.setItem(YK, JSON.stringify(Y));
    } catch (e) {
      ok = false;
    }
    stanK();
    return ok;
  }, yk = (i) => S.miasto + "/" + i;
  const PACE = [["slow", 3.5, "Spokojnie", "Relaxed"], ["mid", 4.5, "Średnio", "Average"], ["fast", 5.5, "Szybko", "Fast"], ["kid", 2.8, "Z małymi dziećmi", "With small children"]];
  const T = {
    pl: {
      h1: (x) => "Dzień " + x,
      okq: "Okazja",
      okw: "Więcej okazji",
      okz0: "Zwiń",
      zad: "Zadanie:",
      pgo: "Gotowy przepis",
      pma: "Ten przepis masz w planie",
      pwe: "Weź ten przepis",
      pwr: "Wróć do zwykłego dnia",
      ptr: ["Miejsce", "Ruch", "Kuchnia"],
      pgp: "Pokaż gotowy plan",
      dnz: "zwykle zamknięte w ten dzień, zadzwoń",
      lu0: "Lubię to",
      lu1: "Polubione",
      luh: "Polubione przepisy",
      pco: "Co jest po drodze",
      pqu: "Quiz na koniec",
      pod: "Pokaż odpowiedź",
      psp: "Sprawdź przed wyjazdem",
      pni: "Tej trasy nikt od nas jeszcze nie sprawdził na miejscu. Godziny są przybliżone.",
      skh: "Skąd ten pomysł",
      sk1: "Ta aplikacja powstała z potrzeby. Często jeżdżę w miejsca, do których nikomu nie jest po drodze.",
      sk2: "Brakowało mi dobrego przewodnika, który oszczędzi mi czas. Więc go robię.",
      posez: "prawdopodobnie poza sezonem",
      nmo: "Zobacz na mapie okolicy",
      nmp: "Pokaż na mapie",
      wybr: "Twój wybór. Zostanie też, gdy ułożysz dzień od nowa.",
      nq: "Ważne dla mnie",
      likeo: "Na co mam ochotę",
      my: "Moje trasy",
      mysub: "Zapisane trasy, miejsca i notatki zostają w tej przeglądarce.",
      kh: "Kopia Twoich danych",
      ks: "Trasy, znane miejsca, pieczątki, notatki i smaki są tylko w tym telefonie. Przeglądarka może je skasować, gdy długo tu nie zajrzysz. Zdjęć w kopii nie ma.",
      kz: "Zapisz kopię do pliku",
      kw: "Wczytaj kopię z pliku",
      kt: "Kopia jako tekst",
      kma: (t, m, n) => "Teraz masz: trasy ".concat(t, ", znane i dodane miejsca ").concat(m, ", notatki ").concat(n, "."),
      kd: (d) => "Ostatnia kopia: ".concat(d, "."),
      kn: "Nie ma jeszcze żadnej kopii.",
      kok: "Kopia gotowa. Trzymaj ją w Plikach albo wyślij samemu sobie.",
      kwc: "Kopia wczytana. To, co było w telefonie, zostało.",
      ysave: "Zapisz tę trasę",
      yshare: "Kopiuj plan jako tekst",
      yback: "Zrób kopię",
      yrest: "Wczytaj kopię",
      saved: "Zapisane w Moich trasach.",
      nosave: "Ta przeglądarka nie pozwala zapisywać. Skopiuj plan jako tekst.",
      copied: "Plan skopiowany. Wklej go w wiadomości.",
      ck: "Zaznacz i skopiuj tekst z pola poniżej.",
      bcop: "Kopia jest w schowku. Wklej ją np. do notatek.",
      paste: "Wklej kopię w pole i kliknij jeszcze raz.",
      rest: "Kopia wczytana.",
      badb: "To nie wygląda na kopię z tej aplikacji.",
      newd: "Data już minęła, więc ustawiłem dzisiejszą. Sprawdź godziny.",
      home: "powrót",
      fav: "Ulubiona",
      nam: "Nazwa trasy",
      open: "Otwórz",
      del: "Usuń",
      sure: "Na pewno?",
      noy: "Nie masz jeszcze zapisanych tras.",
      been: "Byliśmy tu",
      beenb: "Byliśmy tu",
      beenon: (d) => "byliśmy tu ".concat(d),
      note: "Moja notatka",
      noteh: "Np. gdzie staje autokar, gdzie jest toaleta",
      inne: (n) => " i jeszcze ".concat(n),
      city: "Dokąd",
      whoq: "Z kim",
      moreo: "Więcej opcji",
      jkq: "Transport",
      jk: { auto: "Autem", rower: "Rowerem", pieszo: "Pieszo", bus: "Komunikacją" },
      jks: { auto: "Odcinki do 1 km przejdziesz pieszo. W czasie jazdy jest zapas na parkowanie.", rower: (z) => "Dobieramy miejsca do ".concat(z, " km od startu. Nie sprawdzamy, czy drogi są bezpieczne dla rowerów."), pieszo: "Dobieramy miejsca do 3 km od startu.", bus: "Autobus, tramwaj, metro albo pociąg: co jeździ w okolicy. Czasy jazdy to szacunek, sprawdź rozkład i ostatni kurs." },
      jpz: { auto: "autem", rower: "rowerem", pieszo: "pieszo", bus: "komunikacją" },
      jpa: "albo",
      jpn: (x) => "Ta trasa jest do zrobienia ".concat(x, ". Gdy ją weźmiesz, przełączymy sposób podróży."),
      dal: { pieszo: "daleko na spacer", rower: "daleko na rower" },
      ride: { a: (m) => "autem ok. ".concat(m, " min"), r: (m) => "rowerem ok. ".concat(m, " min"), t: (m) => "komunikacją ok. ".concat(m, " min (szacunek)") },
      sr: (w) => " Do tego ok. ".concat(w, " dojazdów."),
      nav: "Prowadź w Google Maps",
      unv: "Nikt jeszcze nie sprawdził tego miejsca na trasie.",
      ver: (k, d) => "Sprawdzone: ".concat(d, ", ").concat(k),
      date: "Kiedy",
      from: "Wychodzę o",
      to: "Chcę wrócić do",
      start: "Start i powrót",
      pace: "Tempo",
      lunch: "Obiad około",
      rain: "Pogoda",
      dry: "Sucho (plan A)",
      wet: "Pada (plan B)",
      like: "Na co masz ochotę?",
      plan: "Miejsca po kolei",
      stu: "Stuknij miejsce, żeby zmienić godzinę albo czas pobytu.",
      pie: "pieszo",
      wol: (x) => "wolne ".concat(x),
      pwt: (g, m) => "Powrót: ".concat(m),
      dmi: "Dodaj miejsce",
      undo: "Cofnij",
      again: "Ułóż od nowa",
      map: "Trasa",
      add: "Dołóż coś jeszcze",
      find: "Szukaj miejsca",
      own: "Własny klocek",
      min: "Minut",
      put: "Dodaj",
      n1: "Wersja próbna. Godziny otwarcia pochodzą z internetowych katalogów i nie są jeszcze potwierdzone z lokalami. ",
      n2: "Czas przejścia liczony po prawdziwych drogach pieszych. Średnie tempo to 4,5 km/h.",
      back: (a, b) => "Wracasz o ".concat(a, ", ").concat(b, "."),
      spare: (x) => "masz ".concat(x, " zapasu"),
      late: (x) => "".concat(x, " za późno"),
      just: "dokładnie na czas",
      sub: (km, w, l) => (km ? "".concat(km, " km pieszo, ").concat(w, " marszu. ") : "") + "Od ostatniego miejsca rusz najpóźniej o ".concat(l, "."),
      none: "Plan jest pusty. Wybierz, na co masz ochotę, albo dołóż miejsce z listy.",
      closed: "zamknięte w ten dzień",
      msz: (x) => "godziny w tym dniu: ".concat(x),
      msz0: "w tym dniu brak godzin w spisie",
      entry: (x) => "wejścia o ".concat(x),
      hours: (a, b) => "czynne ".concat(a, "–").concat(b),
      unk: "godziny do sprawdzenia",
      src: "z katalogów, do potwierdzenia",
      darkw: "będzie już ciemno",
      rainw: "na dworze, a pada",
      miss: (x) => "początek o ".concat(x, ", nie zdążysz"),
      nofit: "Nie zmieściło się",
      poza: (n) => n === 1 ? "1 miejsce nie weszło do planu" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? n + " miejsca nie weszły do planu" : n + " miejsc nie weszło do planu",
      zob: "Zobacz",
      shut: "Zamknięte w ten dzień",
      wetout: "Odpuszczone przez deszcz",
      nomatch: (d) => "W ten dzień nie ma meczu. Najbliższy przykładowy: ".concat(d, "."),
      go: "Zaplanuj ten dzień",
      hol: "To święto albo dzień przedświąteczny. Godziny otwarcia mogą być inne.",
      nofood: "Nie znam lokalu otwartego w porze obiadu. Wybierz godzinę inaczej albo dołóż lokal z listy.",
      sun: (x) => "Zachód słońca o ".concat(x, "."),
      goal: (x) => "powrót do ".concat(x),
      walk: (m, d) => "".concat(m, " min, ").concat(d, " m"),
      uw: "dojście przyjęte na 10 min",
      st: "Początek",
      du: "Ile czasu",
      rem: "Usuń z planu",
      swap: "Zamień na",
      rev: "Opinie w Google",
      tel: "Tel.",
      drag: "Przesuń",
      time: "ok.",
      bad: "Godzina powrotu musi być późniejsza niż wyjścia."
    },
    en: {
      h1: (x) => "A day " + x,
      okq: "Occasion",
      okw: "More occasions",
      okz0: "Show fewer",
      zad: "Task:",
      pgo: "Ready-made recipe",
      pma: "This recipe is in your plan",
      pwe: "Take this recipe",
      pwr: "Back to an ordinary day",
      ptr: ["Place", "Movement", "Food"],
      pgp: "Show the final plan",
      dnz: "usually closed on this day, call first",
      lu0: "Like",
      lu1: "Liked",
      luh: "Liked recipes",
      pco: "Stops along the way",
      pqu: "Quiz at the end",
      pod: "Show the answer",
      psp: "Check before you go",
      pni: "None of us has travelled this route yet. The times are approximate.",
      skh: "Where the idea came from",
      sk1: "This app came from a real need. I often travel to places that are not on anyone’s way.",
      sk2: "I couldn’t find a good guide that would save me time. So I’m making one.",
      posez: "probably out of season",
      nmo: "See it on the area map",
      nmp: "Show on the map",
      wybr: "Your pick. It stays even when you rebuild the day.",
      nq: "Important to me",
      likeo: "What I feel like",
      my: "My routes",
      mysub: "Saved routes, places and notes stay in this browser.",
      kh: "Back up your data",
      ks: "Your routes, known places, stamps, notes and tastes are only on this phone. The browser may delete them if you do not visit for a long time. Photos are not included.",
      kz: "Save backup to a file",
      kw: "Load backup from a file",
      kt: "Backup as text",
      kma: (t, m, n) => "You have now: routes ".concat(t, ", known and added places ").concat(m, ", notes ").concat(n, "."),
      kd: (d) => "Last backup: ".concat(d, "."),
      kn: "No backup yet.",
      kok: "Backup ready. Keep it in your files or send it to yourself.",
      kwc: "Backup loaded. Everything already on this phone was kept.",
      ysave: "Save this route",
      yshare: "Copy plan as text",
      yback: "Make a backup",
      yrest: "Load a backup",
      saved: "Saved in My routes.",
      nosave: "This browser does not allow saving. Copy the plan as text.",
      copied: "Plan copied. Paste it into a message.",
      ck: "Select and copy the text from the box below.",
      bcop: "The backup is on your clipboard. Paste it somewhere safe.",
      paste: "Paste the backup into the box and click again.",
      rest: "Backup loaded.",
      badb: "This does not look like a backup from this app.",
      newd: "That date has passed, so today is set. Check the times.",
      home: "back",
      fav: "Favourite",
      nam: "Route name",
      open: "Open",
      del: "Delete",
      sure: "Are you sure?",
      noy: "You have no saved routes yet.",
      been: "Been here",
      beenb: "I’ve been here",
      beenon: (d) => "visited ".concat(d),
      note: "My note",
      noteh: "E.g. where the coach stops, where the toilets are",
      inne: (n) => " and ".concat(n, " more"),
      city: "Where",
      whoq: "Who with",
      moreo: "More options",
      jkq: "Transport",
      jk: { auto: "By car", rower: "By bike", pieszo: "On foot", bus: "By public transport" },
      jks: { auto: "You walk stretches of up to 1 km. Driving times include some time to park.", rower: (z) => "We pick places within ".concat(z, " km of the start. We do not check if the roads are safe for bikes."), pieszo: "We pick places within 3 km of the start.", bus: "Bus, tram, metro or train: whatever runs nearby. Ride times are estimates, check the timetable and the last ride." },
      jpz: { auto: "by car", rower: "by bike", pieszo: "on foot", bus: "by public transport" },
      jpa: "or",
      jpn: (x) => "This route works ".concat(x, ". When you take it, we will switch how you travel."),
      dal: { pieszo: "a long way to walk", rower: "a long way to cycle" },
      ride: { a: (m) => "by car, about ".concat(m, " min"), r: (m) => "by bike, about ".concat(m, " min"), t: (m) => "by bus, about ".concat(m, " min (estimate)") },
      sr: (w) => " Plus about ".concat(w, " of rides."),
      nav: "Navigate in Google Maps",
      unv: "Nobody has checked this place on the ground yet.",
      ver: (k, d) => "Checked: ".concat(d, ", ").concat(k),
      date: "When",
      from: "Leaving at",
      to: "Back by",
      start: "Start and finish",
      pace: "Pace",
      lunch: "Lunch around",
      rain: "Weather",
      dry: "Dry (plan A)",
      wet: "Rain (plan B)",
      like: "What do you feel like?",
      plan: "Places in order",
      stu: "Tap a place to change its time or length of stay.",
      pie: "on foot",
      wol: (x) => "".concat(x, " free"),
      pwt: (g, m) => "Return: ".concat(m),
      dmi: "Add a place",
      undo: "Undo",
      again: "Plan again",
      map: "Route",
      add: "Add something else",
      find: "Find a place",
      own: "Your own block",
      min: "Minutes",
      put: "Add",
      n1: "Trial version. Opening hours come from online directories and have not been confirmed with the venues.",
      n2: "Walking times follow real footpaths. Average pace is 4.5 km/h.",
      back: (a, b) => "You’re back at ".concat(a, ", ").concat(b, "."),
      spare: (x) => "with ".concat(x, " to spare"),
      late: (x) => "".concat(x, " too late"),
      just: "right on time",
      sub: (km, w, l) => (km ? "".concat(km, " km on foot, ").concat(w, " of walking. ") : "") + "Leave the last place by ".concat(l, "."),
      none: "The plan is empty. Pick what you feel like, or add a place from the list.",
      closed: "closed that day",
      msz: (x) => "times that day: ".concat(x),
      msz0: "no times listed for this day",
      entry: (x) => "entry at ".concat(x),
      hours: (a, b) => "open ".concat(a, "–").concat(b),
      unk: "check opening hours",
      src: "from directories, unconfirmed",
      darkw: "it will be dark",
      rainw: "outdoors in the rain",
      miss: (x) => "starts at ".concat(x, ", you won’t make it"),
      nofit: "Didn’t fit",
      poza: (n) => n === 1 ? "1 place is not in the plan" : n + " places are not in the plan",
      zob: "See",
      shut: "Closed that day",
      wetout: "Skipped because of rain",
      nomatch: (d) => "No match that day. Next example match: ".concat(d, "."),
      go: "Plan that day",
      hol: "This is a public holiday or the day before one. Opening hours may differ.",
      nofood: "I know no place open around lunch. Try another time or add a place from the list.",
      sun: (x) => "Sunset at ".concat(x, "."),
      goal: (x) => "back by ".concat(x),
      walk: (m, d) => "".concat(m, " min, ").concat(d, " m"),
      uw: "walk assumed to be 10 min",
      st: "Start",
      du: "How long",
      rem: "Remove from plan",
      swap: "Swap for",
      rev: "Google reviews",
      tel: "Phone",
      drag: "Move",
      time: "about",
      bad: "The return time must be later than the start."
    }
  };
  let U = [], uid = 1, openId = null, nx = { skip: [], shut: [], wet: [] };
  const L = () => T[S.lang], I = () => S.lang === "en" ? 1 : 0, nm = (x) => x.name || M[x.id || x].n[I()], pt = (x) => x.name ? null : M[x.id].pt || x.id;
  const ymd = (d) => "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0")), day = () => /* @__PURE__ */ new Date(S.date + "T12:00");
  const du = (m) => {
    m = Math.round(m);
    const h = m / 60 | 0, r = m % 60;
    return [h && h + " h", (r || !h) && r + " min"].filter(Boolean).join(" ");
  };
  const seg = (a, b) => {
    if (!a || !b) return null;
    if (a === b) return [0, []];
    const s = DROGI.G[a + "-" + b];
    if (s) return s;
    const r = DROGI.G[b + "-" + a], o = [];
    if (!r) {
      const p = DROGI.P[a], q = DROGI.P[b];
      return p && q ? [Math.round(Math.hypot((p[0] - q[0]) * Math.cos(C.lat * Math.PI / 180), p[1] - q[1]) * 1.1132 * 1.3), [...p, ...q]] : null;
    }
    for (let i = r[1].length - 2; i >= 0; i -= 2) o.push(r[1][i], r[1][i + 1]);
    return [r[0], o];
  };
  const spd = () => {
    const r = S.prz && przep();
    return (r && r.kmh && S.pace === r.tp ? r.kmh : PACE.find((p) => p[0] === S.pace)[1]) * 1e3 / 60;
  }, dist = (a, b) => {
    const s = seg(a, b);
    return s ? s[0] : null;
  }, RIDE = 2500, far = (a, b) => dist(a, b) > RIDE, ZN = { auto: "a", rower: "r", pieszo: "p", bus: "t" }, nat = (j) => j && j.length > 2 ? j[3] === "r" ? "rower" : j[1].length > 4 ? "auto" : "bus" : "", jz = (a, b) => {
    const d = dist(a, b);
    if (!d || S.jak === "pieszo") return "p";
    if (nat(droga(a, b)) === S.jak) return d < 200 ? "p" : ZN[S.jak];
    return d > { auto: 1e3, rower: 400, bus: RIDE }[S.jak] ? ZN[S.jak] : "p";
  }, zasieg = () => ({ pieszo: 3e3, rower: kidsy() ? 8e3 : 15e3 })[S.jak] || 1e9, pi5 = (x) => Math.max(5, Math.ceil(x / 5) * 5), wt = (a, b) => {
    var _a2, _b2;
    const k = a + b + S.pace + (S.prz || "") + S.jak + (((_a2 = S.need) == null ? void 0 : _a2.includes("calm")) ? 1 : 0);
    if (k in W) return W[k];
    const d = dist(a, b), g = droga(a, b), j = jz(a, b);
    if (j !== "p" && nat(g) === S.jak) return W[k] = g[2];
    return W[k] = d === null ? 10 : (j === "a" ? pi5(7 + Math.min(d, 5e3) / 500 + Math.max(0, d - 5e3) / 1e3) : j === "r" ? Math.ceil(3 + d / (spd() * 3)) : j === "t" ? Math.round((15 + d / 300) / 5) * 5 : Math.ceil(d / spd())) + (((_b2 = S.need) == null ? void 0 : _b2.includes("calm")) && d > 0 ? 5 : 0);
  };
  const shutDay = (q) => (q.x || []).some((r) => {
    const [a, b] = r.split("/");
    return S.date >= a && S.date <= (b || a);
  });
  let HK = "", HC = {};
  const hrs = (id) => {
    if (!M[id]) return void 0;
    const k = S.miasto + S.date;
    if (k !== HK) {
      HK = k;
      HC = {};
    }
    return id in HC ? HC[id] : HC[id] = hrs0(id);
  }, hrs0 = (id) => {
    var _a2;
    const q = M[id];
    if (shutDay(q)) return null;
    const m = day().getMonth() + 1, h = ((_a2 = (q.s || []).find((e) => e[0].includes(m))) == null ? void 0 : _a2[1]) || q.h;
    if (!h) return void 0;
    const x = h[day().getDay()];
    return x && x.map((v) => v * 60);
  };
  const holiday = (d) => {
    if (C.kraj !== "PL") return false;
    const y = d.getFullYear(), a = y % 19, b = y / 100 | 0, c = y % 100, q = (19 * a + b - (b / 4 | 0) - ((b - ((b + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c / 4 | 0) - q - c % 4) % 7, m = (a + 11 * q + 22 * l) / 451 | 0, z = q + l - 7 * m + 114, e = new Date(y, (z / 31 | 0) - 1, z % 31 + 1, 12), off = Math.round((d - e) / 864e5);
    return ["1-1", "1-6", "5-1", "5-3", "8-15", "11-1", "11-11", "12-24", "12-25", "12-26", "12-31"].includes(d.getMonth() + 1 + "-" + d.getDate()) || [-1, 0, 1, 49, 60].includes(off);
  };
  const sunset = () => {
    const d = day(), n = Math.round((d - new Date(d.getFullYear(), 0, 0, 12)) / 864e5), r = Math.PI / 180, B = 2 * Math.PI * (n - 81) / 365, e = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B), c = -23.44 * r * Math.cos(2 * Math.PI / 365 * (n + 10)), f = C.lat * r, H2 = Math.acos((Math.sin(-0.833 * r) - Math.sin(f) * Math.sin(c)) / (Math.cos(f) * Math.cos(c))) / r, u = 720 - 4 * C.lon - e + 4 * H2;
    return mn(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: C.strefa }).format(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 0, Math.round(u)))));
  };
  const kidsy = () => S.who === "fam" || S.ok === "wnuki" || S.ok === "kolonie";
  const pory = (q) => q && (q.we || q.msze && q.msze[day().getDay()]), wej = (q, z) => {
    var _a2;
    const w = pory(q);
    return w && w.length ? (_a2 = w.find((x) => x >= z)) != null ? _a2 : z : z;
  };
  const ZA_DROGO = { v: 1e9, c: 1e18, at: [], end: 0 }, stale = () => {
    const D = {};
    return { od: mn(S.from), kon: mn(S.to), ob: mn(S.lunch), w: (a, b) => {
      const r = D[a] || (D[a] = {});
      return b in r ? r[b] : r[b] = wt(a, b);
    } };
  };
  const sim = (o, sun, K, lim) => {
    var _a2, _b2;
    let t = K.od, p = S.start, c = 0, v = 0, piwo = 0;
    const at = [];
    for (const id of o) {
      const q = M[id], a = q.pt || id, w = K.w(p, a), h = hrs(id);
      let s = t + w, z = s;
      if (h) z = Math.max(z, h[0]);
      if (q.min) z = Math.max(z, q.min);
      if (q.fix) z = Math.max(z, q.fix);
      if (q.food) z = Math.max(z, K.ob - 45);
      if (z > s) z = Math.ceil(z / 5) * 5;
      z = wej(q, z);
      c += w * 4 + (z - s);
      {
        const e = pory(q);
        if (e && e.length && !e.includes(z)) {
          c += 1500;
          v += 60;
        }
      }
      if (h) {
        const x = Math.max(0, z + q.m - h[1]);
        c += x * 20;
        v += x;
      }
      if (q.fix) {
        c += (z - q.fix) * 30;
        v += z - q.fix;
      }
      if (q.out && !q.fix && !q.lit) {
        const x = Math.max(0, Math.min(q.m, z + q.m - sun));
        c += x * 4;
        if (q.m >= 30) v += x;
      }
      if (!h && !q.out && !q.fix && !q.min && !q.msze && q.k !== "z") {
        const x = Math.max(0, z + q.m - 1080);
        c += x * 20;
        v += x;
      }
      if ((_a2 = q.g) == null ? void 0 : _a2.includes("pub")) piwo = 1;
      else if (piwo && ((_b2 = q.g) == null ? void 0 : _b2.includes("pool"))) {
        c += 2e3;
        v += 60;
      }
      if (q.food || q.alt) c += Math.abs(z - K.ob) * 1.5;
      if (c >= lim) return ZA_DROGO;
      at.push(z);
      t = z + q.m;
      p = a;
    }
    t += K.w(p, S.start);
    v += Math.max(0, t - K.kon);
    return { v, c: c + (t - K.od) * 0.3 + Math.max(0, t - K.kon) * 3, at, end: t };
  };
  const best = (ids, sun, quick) => {
    let B = null;
    const K = stale(), base = Object.keys(M).filter((x) => ids.includes(x)), n0 = Math.max(1, base.indexOf(S.start) + 1), rot = [...base.slice(n0), ...base.slice(0, n0)];
    for (let o of quick ? [base] : [base, [...base].reverse(), rot, [...rot].reverse()]) {
      let v = sim(o, sun, K, 1e17), go = true;
      while (go) {
        go = false;
        const n = o.length;
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) for (const k of [0, 1]) {
          let q;
          if (k) {
            if (i > j) continue;
            q = [...o.slice(0, i), ...o.slice(i, j + 1).reverse(), ...o.slice(j + 1)];
          } else {
            q = o.slice();
            q.splice(j, 0, q.splice(i, 1)[0]);
          }
          const r = sim(q, sun, K, v.c);
          if (r.c < v.c - 0.01) {
            o = q;
            v = r;
            go = true;
          }
        }
      }
      if (!B || v.c < B.v.c) B = { o, v };
    }
    return B;
  };
  const val = (i, ids) => {
    var _a2;
    return M[i].pr - (M[i].st ? 1 : 0) + glowne(i) + (DOB.length && !M[i].st && i[0] !== "@" && M[i].k !== "z" ? 2 : 0) + (kidsy() && ((_a2 = M[i].g) == null ? void 0 : _a2.includes("kids")) ? 2 : 0) + (kidsy() && M[i].o ? 1.5 : 0) + ((M[i].g || []).some((g) => S.likes.includes(g) && !ids.some((x) => {
      var _a3;
      return x !== i && ((_a3 = M[x].g) == null ? void 0 : _a3.includes(g));
    })) ? 3 : 0) - (far(S.start, M[i].pt || i) ? S.jak === "auto" ? 0.5 : mn(S.to) - mn(S.from) < 420 ? 6 : 1.5 : 0);
  };
  const wDz = (i) => !S.dz || !window.DZI || window.DZI.gdzie(S.miasto, i) === S.dz;
  const strona = (ids) => {
    const z = (i) => M[i].st && !pin(i), mam = (i) => {
      const h = hrs(i);
      return h !== null && !(S.rain && M[i].out);
    }, K = S.jak === "bus" || S.jak === "pieszo" || mn(S.to) - mn(S.from) < 300 ? [] : [...new Set(ids.filter((i) => z(i) && mam(i)).map((i) => M[i].st))].sort(), w = S.wyb.find((i) => {
      var _a2;
      return (_a2 = M[i]) == null ? void 0 : _a2.st;
    }), k = w && K.length ? M[w].st : K[Math.floor(Date.parse(S.date) / 864e5) % K.length];
    return ids.filter((i) => !z(i) || M[i].st === k);
  };
  let DOB = [];
  const doborMiasta = () => {
    if (S.dz) return [];
    const m = Object.keys(M).filter((i) => {
      var _a2;
      return i[0] !== "@" && !M[i].st && !M[i].dod && !M[i].kosc && M[i].k !== "z" && !M[i].food && !M[i].fix && !((_a2 = M[i].g) == null ? void 0 : _a2.includes("kino")) && hrs(i) !== null && !(S.rain && M[i].out);
    }), T2 = m.filter((i) => {
      var _a2;
      return (_a2 = M[i].g) == null ? void 0 : _a2.some((g) => S.likes.includes(g));
    }), sw = (i) => {
      var _a2;
      return ((_a2 = M[i].g) == null ? void 0 : _a2.includes("temple")) ? 1 : 0;
    };
    const wiz = (i) => M[i].k === "o" && M[i].pr > 2 && !sw(i), D = T2.length > 2 ? [] : m.filter((i) => !T2.includes(i) && M[i].pr > 1).sort((a, b) => sw(a) - sw(b) || M[b].pr - M[a].pr).slice(0, 3 - T2.length);
    const st = C.start;
    if (m.includes(st) && wiz(st) && !T2.includes(st) && !D.includes(st)) D.unshift(st);
    return T2.concat(D).some(wiz) ? D : D.concat(m.filter((i) => wiz(i) && !T2.includes(i) && !D.includes(i)).slice(0, 2));
  };
  const glowne = (i) => {
    var _a2;
    return i === C.start && M[i].k === "o" && !((_a2 = M[i].g) == null ? void 0 : _a2.includes("temple")) ? 4 : 0;
  };
  const build = () => {
    S.prz = null;
    nx = { skip: [], shut: [], wet: [] };
    const sun = sunset(), dw = day().getDay();
    S.items = [];
    if (mn(S.to) <= mn(S.from)) return;
    if (S.sam) {
      const W2 = S.wyb.filter((i) => M[i]);
      if (W2.length) {
        W2.forEach(wloz);
        return;
      }
      S.sam = 0;
    }
    DOB = doborMiasta();
    let ids = Object.keys(M).filter((i) => {
      var _a2;
      return pin(i) || DOB.includes(i) || (S.dz && !M[i].kosc || !M[i].dod) && wDz(i) && (S.dz && M[i].k !== "z" || ((_a2 = M[i].g) == null ? void 0 : _a2.some((g) => S.likes.includes(g))));
    });
    ids = ids.filter((i) => (!M[i].fix || dw === M[i].wd) && (pin(i) || (!M[i].sez || M[i].sez.includes(day().getMonth() + 1)) && !(kidsy() && M[i].dor) && !(S.need.includes("free") && !M[i].f && M[i].k !== "z") && !(S.need.includes("near") && far(S.start, M[i].pt || i)) && dist(S.start, M[i].pt || i) <= zasieg()));
    ids = strona(ids);
    const zost = (i) => M[i].fix || pin(i);
    ids = ids.filter((i) => {
      const h = hrs(i);
      if (h === null || h && (h[0] + M[i].m > mn(S.to) || h[1] - M[i].m < mn(S.from))) {
        nx.shut.push(i);
        return false;
      }
      if (pin(i) && !M[i].fix) return true;
      if (S.rain && M[i].out && M[i].m > 15) {
        nx.wet.push(i);
        return false;
      }
      if (M[i].fix && (M[i].fix < mn(S.from) || M[i].fix + M[i].m > mn(S.to))) {
        nx.skip.push(i);
        return false;
      }
      return true;
    });
    const L0 = mn(S.lunch), win = mn(S.to) - mn(S.from) - (S.likes.includes("lunch") ? 60 : 0), load = () => ids.reduce((a, i) => a + M[i].m + 6, 0) + (ids.some((i) => far(S.start, M[i].pt || i)) ? S.jak === "bus" ? 70 : Math.max(40, ...ids.filter((i) => M[i].st).map((i) => 2 * wt(S.start, i))) : 0);
    while (load() > win) {
      const c = ids.filter((i) => !zost(i)).sort((a, b) => val(a, ids) - val(b, ids) || M[b].m - M[a].m);
      if (!c.length) break;
      nx.skip.push(c[0]);
      ids = ids.filter((i) => i !== c[0]);
    }
    let fd = [null];
    if (S.likes.includes("lunch") && !ids.some((i) => M[i].food)) {
      fd = Object.keys(M).filter((i) => {
        const h = M[i].food && hrs(i);
        return h && h[0] <= L0 + 60 && h[1] >= L0 + M[i].m && dist(S.start, M[i].pt || i) <= zasieg();
      });
      if (S.dz && fd.some(wDz)) fd = fd.filter(wDz);
      if (!fd.length) {
        nx.food = 1;
        fd = [null];
      }
    }
    for (; ; ) {
      let B = null;
      for (const f2 of fd) {
        const r = best(f2 ? [...ids, f2] : ids, sun);
        if (!B || r.v.c < B.v.c) B = r;
      }
      if (B.v.v > 0 && ids.some((i) => !zost(i))) {
        const f2 = B.o.find((i) => M[i].food && !ids.includes(i)), c = ids.filter((i) => !zost(i)).map((i) => {
          const l = ids.filter((x) => x !== i);
          return { i, v: best(f2 ? [...l, f2] : l, sun, 1).v.v };
        });
        c.sort((a, b) => (a.v > 0) - (b.v > 0) || (a.v > 0 ? a.v - b.v : 0) || val(a.i, ids) - val(b.i, ids) || M[a.i].m - M[b.i].m);
        nx.skip.push(c[0].i);
        ids = ids.filter((i) => i !== c[0].i);
        continue;
      }
      const f = B.o.find((i) => M[i].food && !ids.includes(i));
      for (const i of [...nx.skip].filter((i2) => !M[i2].fix).sort((a, b) => val(b, ids) - val(a, ids))) {
        const l = [...ids, i], x = f ? [...l, f] : l;
        let r = best(x, sun, 1);
        if (r.v.v) r = best(x, sun);
        if (r.v.v === 0) {
          ids = l;
          B = r;
          nx.skip = nx.skip.filter((x2) => x2 !== i);
        }
      }
      S.items = B.o.map((id, k) => ({ id, u: uid++, t: B.v.at[k], d: M[id].m }));
      return;
    }
  };
  const lay = (items) => {
    let t = mn(S.from), p = S.start;
    const r = items.map((x) => {
      var _a2, _b2;
      const a = pt(x), w = wt(p, a), ds = dist(p, a), s = (((_a2 = M[x.id]) == null ? void 0 : _a2.msze) ? (z) => wej(M[x.id], z) : (z) => z)(Math.max(t + w, x.t, ((_b2 = M[x.id]) == null ? void 0 : _b2.fix) || 0)), o = { x, w, ds, j: jz(p, a), s, e: s + x.d, go: t, from: p, to: a };
      t = o.e;
      p = a;
      return o;
    });
    return { r, j: jz(p, S.start), w: wt(p, S.start), ds: dist(p, S.start), end: t + (items.length ? wt(p, S.start) : 0), last: p };
  };
  const warn = (o, sun) => {
    const w = [], q = M[o.x.id];
    if (!q) return w;
    if (o.ds > zasieg() && !(przep() && przep().j.includes(S.jak))) w.push(L().dal[S.jak]);
    const h = hrs(o.x.id);
    if (q.sez && !q.sez.includes(day().getMonth() + 1)) w.push(L().posez);
    if (h === null) w.push(L().closed);
    else if (h && (o.s < h[0] || o.e > h[1])) w.push(L().hours(hm(h[0]), hm(h[1])));
    if (q.msze && !pory(q).includes(o.s)) w.push(pory(q).length ? L().msz(pory(q).map(hm).join(", ")) : L().msz0);
    if (h !== null && q.we && !q.we.includes(o.s)) w.push(L().entry(q.we.map(hm).join(", ")));
    if (q.fix && (o.s > q.fix || day().getDay() !== q.wd)) w.push(L().miss(hm(q.fix)));
    if (q.out && !q.fix) {
      if (!q.lit && o.e > sun + 10) w.push(L().darkw);
      if (S.rain && q.m > 15) w.push(L().rainw);
    }
    return w;
  };
  const save = () => {
    try {
      localStorage.setItem("pnw-planer-2", JSON.stringify(S));
    } catch (e) {
    }
  };
  const push = () => {
    U.push(JSON.stringify(S));
    if (U.length > 40) U.shift();
  };
  const fix = () => {
    S.items = lay(S.items).r.map((o) => __spreadProps(__spreadValues({}, o.x), { t: o.s }));
  };
  const drawTl = () => {
    const A = lay(S.items), sun = sunset(), l0 = L();
    const V = (m, ds, j, wo) => {
      const a = [];
      if (m >= 2) a.push(ds === null ? l0.uw : j !== "p" ? l0.ride[j](m) : l0.pie + " " + l0.walk(m, ds));
      if (wo >= 10) a.push(l0.wol(du(wo)));
      return a.length ? '<p class="dj">'.concat(a.join(", "), "</p>") : "";
    };
    $("tl").innerHTML = A.r.map((o, i) => {
      const q = M[o.x.id], w = warn(o, sun), n = esc(nm(o.x));
      return '<div class="mi" data-u="'.concat(o.x.u, '">').concat(V(o.w, o.ds, o.j, o.s - o.go - o.w), '<div class="mr"><button type="button" class="mt"><time>').concat(hm(o.s), '</time><span class="gn ').concat(q ? q.k : "x", '">').concat(i + 1, '</span><span class="mn"><b>').concat(n, "</b><small>").concat(du(o.x.d), "</small>").concat(w.length ? "<em>".concat(esc(w.join(", ")), "</em>") : "", "</span></button>").concat((q == null ? void 0 : q.fix) ? "" : '<button type="button" class="grip" aria-label="'.concat(l0.drag, ": ").concat(n, '"><svg width="18" height="20" viewBox="0 0 18 20"><path d="M2 5h14M2 10h14M2 15h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>'), '<button type="button" class="mx" aria-label="').concat(l0.rem, ": ").concat(n, '"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M2 2l12 12M14 2L2 14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button></div></div>');
    }).join("") + (A.r.length ? '<div class="mk">'.concat(V(A.w, A.ds, A.j, 0), "<p><time>").concat(hm(A.end), "</time>").concat(l0.pwt(0, esc(M[S.start].n[I()])), "</p></div>") : "");
    $("stu").hidden = !A.r.length;
    const l = mn(S.to) - A.end, legs = [...A.r, A], tot = legs.reduce((a, o) => a + (o.j !== "p" ? 0 : o.ds || 0), 0), tw = legs.reduce((a, o) => a + (o.j !== "p" ? 0 : o.w), 0), rd = legs.reduce((a, o) => a + (o.j !== "p" ? o.w : 0), 0);
    $("sum").textContent = A.r.length ? L().back(hm(A.end), l > 0 ? L().spare(du(l)) : l < 0 ? L().late(du(-l)) : L().just) : L().none;
    $("sub").textContent = A.r.length ? L().sub(tot < 100 ? "" : (tot / 1e3).toLocaleString(S.lang, { maximumFractionDigits: 1 }), du(tw), hm(mn(S.to) - A.w)) + (rd ? L().sr(du(rd)) : "") + " " + L().sun(hm(sun)) : "";
    return { A };
  };
  const near = (l) => {
    let b = [1e9];
    for (const i in C.P) {
      const d = Math.hypot(C.P[i][0] - l[0], C.P[i][1] - l[1]);
      if (d < b[0]) b = [d, i];
    }
    return b[1];
  };
  const drawMap = () => {
    const pr = (a, b) => {
      const j = droga(a, b);
      return far(a, b) && !(j && (j[2] || S.jak === "pieszo") && j[1].length > 4);
    }, A = lay(S.items), k = Math.cos(C.lat * Math.PI / 180), ln = [], lk = (a, b) => pr(a, b) ? [...DROGI.P[a], ...DROGI.P[b]] : (seg(a, b) || [0, null])[1];
    A.r.forEach((o) => {
      const s2 = lk(o.from, o.to);
      if (s2) ln.push([s2, pr(o.from, o.to)]);
    });
    const z = A.r.length && lk(A.last, S.start);
    if (z) ln.push([z, pr(A.last, S.start)]);
    const ps = [DROGI.P[S.start]];
    A.r.forEach((o) => o.to && (przep() || !far(S.start, o.to)) && ps.push(DROGI.P[o.to]));
    ln.forEach(([l, f]) => {
      if (f || !przep() && far(S.start, near(l))) return;
      for (let i = 0; i < l.length; i += 2) ps.push([l[i], l[i + 1]]);
    });
    const xs = ps.map((p) => p[0] * k), ys = ps.map((p) => p[1]), x0 = Math.min(...xs), y1 = Math.max(...ys), dx = Math.max(...xs) - x0, dy = y1 - Math.min(...ys), W2 = 460, c = Math.min(W2 / Math.max(dx, 1), 460 / Math.max(dy, 1), 1.2), H2 = Math.max(dy * c + 60, 240), ox = (W2 - dx * c) / 2 + 30, X0 = (p) => ox + (p[0] * k - x0) * c, Y0 = (p) => 30 + (y1 - p[1]) * c, cl = (p) => {
      const x = X0(p), y = Y0(p), mx = (W2 + 60) / 2, my = H2 / 2, t = Math.min(1, (mx - 20) / Math.abs(x - mx || 1), (my - 20) / Math.abs(y - my || 1));
      return [mx + (x - mx) * t, my + (y - my) * t];
    }, X = (p) => cl(p)[0], Q = (p) => cl(p)[1];
    const seen = {};
    let h = ln.map(([l, f]) => {
      let d = "";
      for (let i = 0; i < l.length; i += 2) d += (i ? "L" : "M") + X([l[i], l[i + 1]]).toFixed(1) + " " + Q([l[i], l[i + 1]]).toFixed(1);
      return (f ? "" : '<path class="trb" d="'.concat(d, '" fill="none"/>')) + "<path".concat(f ? "" : ' class="tr"', ' d="').concat(d, '" fill="none" stroke="var(--trail)" stroke-width="').concat(f ? 3 : 5, '" stroke-dasharray="').concat(f ? "1 8" : "11 7", '" stroke-linecap="round" stroke-linejoin="round"/>');
    }).join("");
    const s = DROGI.P[S.start];
    const sk0 = S.lang === "pl" ? "Start i koniec" : "Start and finish", sx = X(s), sy = Q(s);
    h += '<circle cx="'.concat(sx, '" cy="').concat(sy, '" r="11" fill="var(--act)" stroke="var(--bg)" stroke-width="3"/>');
    const pl = [];
    A.r.forEach((o, i) => {
      if (!o.to) return;
      const p = DROGI.P[o.to];
      let x = X(p), y = Q(p);
      const bx = x, by = y;
      for (let n = 0, rr = 0; n < 60 && (pl.some((q) => Math.hypot(q[0] - x, q[1] - y) < 25) || x < 15 || x > W2 + 45 || y < 15 || y > H2 - 15); n++) {
        if (n % 10 === 0) rr += 13;
        x = bx + rr * Math.cos(n * 0.628);
        y = by + rr * Math.sin(n * 0.628);
      }
      pl.push([x, y]);
      h += '<g data-u="'.concat(o.x.u, '" style="cursor:pointer"><title>').concat(esc(nm(o.x)), '</title><circle cx="').concat(x, '" cy="').concat(y, '" r="13" fill="').concat({ o: "#1f5fa8", r: "#c42a27", z: "#f6c21c", w: "#23783b" }[M[o.x.id].k], '" stroke="var(--bg)" stroke-width="2"/><text x="').concat(x, '" y="').concat(y + 5, '" text-anchor="middle" font-size="14" font-weight="700" fill="').concat(M[o.x.id].k === "z" ? "#17301f" : "#fff", '">').concat(i + 1, "</text></g>");
    });
    if (A.r.length) {
      const zl = (l, v) => (l < 4 || l + 124 > W2 + 56 || v < 4 || v + 28 > H2 - 4 ? 9 : 0) + pl.filter(([a, b]) => a + 17 > l && a - 17 < l + 124 && b + 17 > v && b - 17 < v + 28).length * 4, q = [[sx + 17, sy - 14], [sx - 141, sy - 14], [sx - 62, sy + 17], [sx - 62, sy - 45], [sx + 4, sy + 20], [sx - 128, sy + 20], [sx + 4, sy - 46]].map((p, i) => [zl(...p) + i * 0.1, ...p]).sort((a, b) => a[0] - b[0])[0];
      h += '<g pointer-events="none"><rect x="'.concat(q[1], '" y="').concat(q[2], '" width="124" height="28" rx="8" fill="var(--act)"/><text x="').concat(q[1] + 62, '" y="').concat(q[2] + 19, '" text-anchor="middle" font-size="15" font-weight="700" fill="var(--bg)">').concat(sk0, "</text></g>");
    }
    {
      const m = $("map"), b = C.baza, p0 = (x0 + ((W2 + 60) / 2 - ox) / c) / k, p1 = y1 - (H2 / 2 - 30) / c;
      m.setAttribute("viewBox", "0 0 ".concat(W2 + 60, " ").concat(H2));
      m.setAttribute("data-tl", [b[0] + p0 / 1e5, b[1] + p1 / 1e5, c * 1e5].join(" "));
      m.setAttribute("data-tp", [S.start, ...A.r.map((o) => o.to)].filter(Boolean).map((i) => (b[0] + C.P[i][0] / 1e5).toFixed(4) + " " + (b[1] + C.P[i][1] / 1e5).toFixed(4)).join(" "));
      m.classList.remove("tl");
    }
    $("map").innerHTML = h;
  };
  const drawMsg = () => {
    const ev = S.likes.includes("match") && Object.values(M).find((q) => q.fix);
    const m = [], j = (a) => a.map((i) => M[i].n[I()]).join(", ");
    if (mn(S.to) <= mn(S.from)) m.push('<p class="bad">'.concat(L().bad, "</p>"));
    if (holiday(day())) m.push("<p>".concat(L().hol, "</p>"));
    if (ev && day().getDay() !== ev.wd) {
      const d = day();
      d.setDate(d.getDate() + (ev.wd - d.getDay() + 7) % 7);
      m.push("<p>".concat(L().nomatch(d.toLocaleDateString(S.lang, { weekday: "long", day: "numeric", month: "long" })), '<button type="button" data-go="').concat(ymd(d), '">').concat(L().go, "</button></p>"));
    }
    const sh = (nx.shut || []).filter((i) => !S.items.some((x) => x.id === i)), sk = (nx.skip || []).filter((i) => !S.items.some((x) => x.id === i)), we = (nx.wet || []).filter((i) => !S.items.some((x) => x.id === i));
    const po = [], ot = $("msg").querySelector("details");
    if (sh.length) po.push("<p>".concat(L().shut, ": ").concat(j(sh), "</p>"));
    if (we.length) po.push("<p>".concat(L().wetout, ": ").concat(j(we), "</p>"));
    sk.sort((a, b) => M[b].pr - M[a].pr);
    if (sk.length) po.push("<p>".concat(L().nofit, ": ").concat(j(sk), "</p>"));
    if (po.length) m.push("<details".concat(ot && ot.open ? " open" : "", "><summary><span>").concat(L().poza(sh.length + we.length + sk.length), "</span><b>").concat(L().zob, "</b></summary>").concat(po.join(""), "</details>"));
    if (nx.food) m.push("<p>".concat(L().nofood, "</p>"));
    $("msg").innerHTML = m.join("");
  };
  const drawY = () => {
    const t = [...Y.trasy].sort((a, b) => b.f - a.f || b.id - a.id);
    $("ylist").innerHTML = t.length ? t.map((t2) => '<div><button type="button" data-y="f" data-id="'.concat(+t2.id, '" aria-pressed="').concat(!!t2.f, '" aria-label="').concat(L().fav, '">').concat(t2.f ? "★" : "☆", '</button><input id="yn').concat(+t2.id, '" data-id="').concat(+t2.id, '" maxlength="80" aria-label="').concat(L().nam, '" value="').concat(esc(t2.n), '"><button type="button" data-y="o" data-id="').concat(+t2.id, '">').concat(L().open, '</button><button type="button" data-y="d" data-id="').concat(+t2.id, '">').concat(L().del, "</button></div>")).join("") : "<p>".concat(L().noy, "</p>");
    const B = Object.entries(Y.byl).filter(([k]) => k.startsWith(S.miasto + "/") && M[k.slice(S.miasto.length + 1)]);
    $("ybyl").textContent = B.length ? "".concat(L().been, " (").concat(C.nazwa[I()], "): ") + B.map(([k, d]) => "".concat(M[k.slice(S.miasto.length + 1)].n[I()], ", ").concat((/* @__PURE__ */ new Date(d + "T12:00")).toLocaleDateString(S.lang))).join("; ") : "";
  };
  const drawList = () => {
    const q = $("q").value.trim().toLowerCase(), dw = day().getDay();
    $("list").innerHTML = Object.keys(M).filter((i) => (i[0] !== "@" || pin(i) || M[i].st) && (!M[i].dod || q) && !S.items.some((x) => x.id === i) && (!M[i].fix || dw === M[i].wd) && (M[i].n.join() + M[i].d.join()).toLowerCase().includes(q)).map((i) => {
      const h = hrs(i);
      return "<div><p><b>".concat(M[i].n[I()], "</b><br><small>").concat(M[i].k === "z" || h !== void 0 ? (h === null ? L().closed : h ? L().hours(hm(h[0]), hm(h[1])) : L().unk) + ", " : "").concat(L().time, " ").concat(du(M[i].m)).concat(Y.byl[yk(i)] ? ", " + L().beenon((/* @__PURE__ */ new Date(Y.byl[yk(i)] + "T12:00")).toLocaleDateString(S.lang)) : "", '</small></p><button type="button" data-add="').concat(i, '">').concat(L().put, "</button></div>");
    }).join("");
  };
  const draw = () => {
    var _a2, _b2;
    document.documentElement.lang = S.lang;
    document.querySelectorAll("[data-t]").forEach((e) => e.textContent = L()[e.dataset.t]);
    $("q").placeholder = L().find;
    $("q").setAttribute("aria-label", L().find);
    $("lang").textContent = S.lang === "pl" ? "EN" : "PL";
    $("lang").setAttribute("aria-label", S.lang === "pl" ? "English" : "Polski");
    $("h1").textContent = L().h1(C.gdzie[I()]);
    $("nen").hidden = !I();
    document.title = I() ? "Recipe for Adventure" : "Przepis na wyprawę";
    $("cu").textContent = C.uwaga ? C.uwaga[I()] : "";
    $("miasto").innerHTML = Object.entries(MIASTA).map(([i, c]) => '<option value="'.concat(i, '">').concat(c.nazwa[I()], "</option>")).join("");
    $("miasto").value = S.miasto;
    $("jk").innerHTML = Object.keys(ZN).map((j) => '<button type="button" data-j="'.concat(j, '" aria-pressed="').concat(S.jak === j, '">').concat(L().jk[j], "</button>")).join("");
    $("jks").textContent = S.jak === "rower" ? L().jks.rower(zasieg() / 1e3) : L().jks[S.jak];
    $("who").innerHTML = WHO.map((w) => '<button type="button" data-w="'.concat(w[0], '" aria-pressed="').concat(S.who === w[0], '">').concat(face(w[3]), "<span>").concat(w[1 + I()], "</span></button>")).join("");
    const wO = who()[4], okA = okW;
    $("okz").innerHTML = (okA ? wO : wO.filter((o, i) => i < 2 || o[0] === S.ok)).map((o) => '<button type="button" data-o="'.concat(o[0], '" aria-pressed="').concat(S.ok === o[0], '">').concat(o[1 + I()], "</button>")).join("") + '<button type="button" class="wie" data-okw aria-expanded="'.concat(okA, '">').concat(okA ? L().okz0 : L().okw, "</button>");
    $("need").innerHTML = NEED.map((n) => '<button type="button" data-n="'.concat(n[0], '" aria-pressed="').concat(S.need.includes(n[0]), '">').concat(n[1 + I()], "</button>")).join("");
    $("ls").textContent = G.filter((g) => S.likes.includes(g[0]) && (g[0] === "lunch" || Object.values(M).some((q) => {
      var _a3;
      return (_a3 = q.g) == null ? void 0 : _a3.includes(g[0]);
    }))).map((g) => g[1 + I()]).join(", ");
    drawY();
    $("os").textContent = "".concat(S.from, "–").concat(S.to, ", ").concat(PACE.find((p) => p[0] === S.pace)[2 + I()].toLowerCase(), ", ").concat((S.rain ? L().wet : L().dry).split(" (")[0].toLowerCase());
    for (const i of ["date", "from", "to", "lunch"]) if ($(i).value !== S[i]) $(i).value = S[i];
    $("start").innerHTML = Object.keys(DROGI.P).filter((i) => M[i] && (i[0] !== "@" || i === S.start)).map((i) => '<option value="'.concat(i, '">').concat(M[i].n[I()].split(":")[0], "</option>")).join("");
    $("start").value = S.start;
    $("pace").innerHTML = PACE.map((p) => '<option value="'.concat(p[0], '">').concat(p[2 + I()], "</option>")).join("");
    $("pace").value = S.pace;
    $("rain").innerHTML = '<option value="">'.concat(L().dry, '</option><option value="1">').concat(L().wet, "</option>");
    $("rain").value = S.rain ? "1" : "";
    $("likes").innerHTML = G.filter((g) => g[0] === "lunch" || Object.values(M).some((q) => {
      var _a3;
      return (_a3 = q.g) == null ? void 0 : _a3.includes(g[0]);
    })).map((g) => '<button type="button" data-g="'.concat(g[0], '" aria-pressed="').concat(S.likes.includes(g[0]), '">').concat(g[1 + I()], "</button>")).join("");
    $("undo").disabled = !U.length;
    $("undo").style.opacity = U.length ? 1 : 0.45;
    drawTl();
    drawMap();
    drawMsg();
    drawList();
    save();
    (_a2 = window.PRZYGODA) == null ? void 0 : _a2.call(window);
    (_b2 = window.SMAKI_DRAW) == null ? void 0 : _b2.call(window);
    stanK();
    drawPrz();
    drawLub();
    $("nam").hidden = !maMape() || !S.items.length;
    zmiana();
  };
  const geo = (i) => (C.baza[1] + C.P[i][1] / 1e5).toFixed(5) + "," + (C.baza[0] + C.P[i][0] / 1e5).toFixed(5);
  const act = (f) => {
    push();
    f();
    draw();
  };
  const shut = () => {
    const g = $("dlg");
    g.close ? g.close() : g.removeAttribute("open");
  };
  const notka = (i) => {
    const m = midy(i);
    return m && ((Y.ok || {}).not || {})[m] || Y.not[yk(i)] || "";
  }, pisz = (i, v) => {
    const m = midy(i), k = yk(i);
    if (!m) {
      if (v.trim()) Y.not[k] = v;
      else delete Y.not[k];
    } else {
      const o = Y.ok = Y.ok || {};
      o.not = o.not || {};
      delete Y.not[k];
      if (v.trim()) o.not[m] = v;
      else delete o.not[m];
    }
  };
  const sheet = (u) => {
    var _a2, _b2;
    const A = lay(S.items), o = A.r.find((o2) => o2.x.u === u);
    if (!o) {
      shut();
      return;
    }
    openId = u;
    const q = M[o.x.id], h = q && hrs(o.x.id), w = warn(o, sunset()), l = L();
    $("db").innerHTML = '<h2 id="dt">'.concat(esc(nm(o.x)), "</h2>").concat(q ? "<p>".concat(q.d[I()], "</p>") : "").concat(krok(o.x.id) ? "<p><b>".concat(l.zad, "</b> ").concat(krok(o.x.id)[3][I()], "</p>") : "").concat(w.length ? "<p><b>".concat(esc(w.join(", ")), "</b></p>") : "").concat(q && (q.k === "z" || q.mapa || h !== void 0) ? "<p>".concat(h === null ? l.closed : h ? l.hours(hm(h[0]), hm(h[1])) : l.unk, " (").concat(l.src, ")</p>") : "").concat(window.PARKING ? window.PARKING(q, I()) : "").concat((q == null ? void 0 : q.t) ? "<p>".concat(l.tel, ' <a class="lnk" href="tel:+48').concat(q.t.replace(/ /g, ""), '">').concat(q.t, "</a></p>") : "", "\n").concat(q ? '<p class="att">'.concat(q.spr ? l.ver(esc(q.spr.kto), esc(q.spr.kiedy)) : l.unv, "</p>") : "", '<div class="row"><span>').concat(l.du, '</span><button type="button" data-d="-15">−15</button><strong>').concat(du(o.x.d), '</strong><button type="button" data-d="15">+15</button></div>\n').concat((q == null ? void 0 : q.fix) ? "" : '<div class="row"><label for="st">'.concat(l.st, '</label><input type="time" id="st" step="300" value="').concat(hm(o.s), '"></div>'), "\n").concat(q && (q.food || q.alt) ? "<p>".concat(l.swap, ':</p><div class="row" style="margin-top:6px">').concat(Object.keys(M).filter((i) => i[0] !== "@" && (M[i].food || M[i].alt) && !S.items.some((x) => x.id === i) && hrs(i) !== null).map((i) => '<button type="button" data-sw="'.concat(i, '">').concat(M[i].n[I()], "</button>")).join(""), "</div>") : "", '\n<div class="row">').concat(q ? '<a class="lnk" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='.concat(encodeURIComponent(q.n[0].split(":")[0] + " " + (q.gdz || C.nazwa[0])), '">').concat(l.rev, "</a>") : "").concat(q ? '<a class="lnk" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='.concat(geo(o.to), "&travelmode=").concat({ p: "walking", r: "bicycling", a: "driving", t: "transit" }[o.j]).concat(o.j === "r" && ((_b2 = (_a2 = przep()) == null ? void 0 : _a2.v) == null ? void 0 : _b2[o.x.id]) ? "&waypoints=" + encodeURIComponent(przep().v[o.x.id].join("|")) : "", '">').concat(l.nav, "</a>") : "").concat((q == null ? void 0 : q.u) ? '<a class="lnk" target="_blank" rel="noopener" href="'.concat(q.u, '">').concat(q.ul[I()], "</a>") : "", "</div>").concat(q ? '<div class="row"><button type="button" data-byl aria-pressed="'.concat(!!Y.byl[yk(o.x.id)], '">').concat(Y.byl[yk(o.x.id)] ? "✓ " + l.beenon((/* @__PURE__ */ new Date(Y.byl[yk(o.x.id)] + "T12:00")).toLocaleDateString(S.lang)) : l.beenb, '</button></div><label class="nt"><span>').concat(l.note, '</span><textarea id="nt" rows="2" maxlength="1500" placeholder="').concat(l.noteh, '">').concat(esc(notka(o.x.id)), "</textarea></label>") : "").concat(q ? ((p) => window.ZGLOS({ id: yk(o.x.id), n: nm(o.x), p: C.nazwa[I()], la: +p[0], lo: +p[1] }))(geo(o.to).split(",")) : "").concat(q && pin(o.x.id) ? '<p class="att">'.concat(l.wybr, "</p>") : "", '<div class="row">').concat(q && maMape() ? '<button type="button" data-mapa>'.concat(l.nmp, "</button>") : "", '<button type="button" class="del" data-rm>').concat(l.rem, "</button></div>");
    const g = $("dlg");
    if (!g.hasAttribute("open")) {
      if (g.showModal) g.showModal();
      else {
        g.classList.add("old");
        g.setAttribute("open", "");
      }
    }
  };
  $("db").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const i = S.items.findIndex((x) => x.u === openId);
    if (i < 0) {
      shut();
      return;
    }
    if ("mapa" in b.dataset) {
      shut();
      pokaz(openId);
      return;
    }
    if ("byl" in b.dataset) {
      const k = yk(S.items[i].id);
      if (Y.byl[k]) delete Y.byl[k];
      else Y.byl[k] = ymd(/* @__PURE__ */ new Date());
      saveY();
      zmiana();
      drawY();
      drawList();
    } else if (b.dataset.d) act(() => {
      S.items[i].d = Math.max(15, Math.min(480, S.items[i].d + +b.dataset.d));
      zwarte();
    });
    else if (b.dataset.sw) act(() => {
      odwybr(S.items[i].id);
      wybr(b.dataset.sw);
      S.items[i].id = b.dataset.sw;
      fix();
    });
    else {
      shut();
      usunM(openId);
      return;
    }
    sheet(openId);
  };
  const zwarte = () => {
    let t = mn(S.from), p = S.start;
    S.items = S.items.map((x, i) => {
      const q = M[x.id], a = pt(x), h = q && hrs(x.id), s = wej(q, Math.max(t + wt(p, a), h ? h[0] : 0, (q == null ? void 0 : q.fix) || 0, (q == null ? void 0 : q.min) || 0, x.g ? x.t : 0, i && (q == null ? void 0 : q.food) && S.likes.includes("lunch") ? Math.min(x.t, mn(S.lunch)) : 0));
      t = s + x.d;
      p = a;
      return __spreadProps(__spreadValues({}, x), { t: s });
    });
  }, usunM = (u) => {
    const i = S.items.findIndex((x) => x.u === u);
    if (i < 0) return;
    act(() => {
      odwybr(S.items[i].id);
      S.items.splice(i, 1);
      zwarte();
    });
    const r = $("tl").querySelectorAll(".mx");
    (r[Math.min(i, r.length - 1)] || $("dmi")).focus({ preventScroll: true });
  }, naPoz = (u, n) => {
    const i = S.items.findIndex((x) => x.u === u);
    if (i < 0 || n < 0 || n >= S.items.length || n === i) return;
    act(() => {
      const [x] = S.items.splice(i, 1), y = __spreadValues({}, x);
      delete y.g;
      S.items.splice(n, 0, y);
      zwarte();
    });
  };
  const moveTo = (u, t) => {
    const A = lay(S.items).r, me = A.find((o) => o.x.u === u), rest = A.filter((o) => o.x.u !== u), mid = t + me.x.d / 2;
    let i = rest.findIndex((o) => o.s + o.x.d / 2 > mid);
    if (i < 0) i = rest.length;
    const n = rest.map((o) => __spreadProps(__spreadValues({}, o.x), { t: o.s }));
    n.splice(i, 0, __spreadProps(__spreadValues({}, me.x), { t }));
    S.items = n;
  };
  $("db").oninput = (e) => {
    const q = S.items.find((x) => x.u === openId);
    if (q && e.target.id === "nt") {
      pisz(q.id, e.target.value);
      saveY();
      zmiana();
    }
  };
  $("db").onchange = (e) => {
    if (e.target.id === "st" && e.target.value) {
      act(() => {
        moveTo(openId, Math.max(mn(S.from), mn(e.target.value)));
        S.items = S.items.map((x) => x.u === openId ? __spreadProps(__spreadValues({}, x), { g: 1 }) : x);
        zwarte();
      });
      sheet(openId);
    }
  };
  $("x").onclick = () => shut();
  $("dlg").onclick = (e) => {
    if (e.target === $("dlg")) shut();
  };
  let G0 = null, sup = false;
  const przes = (e, y) => {
    const v = y ? "translateY(".concat(y, "px)") : "";
    e.style.webkitTransform = v;
    e.style.transform = v;
  };
  $("tl").addEventListener("pointerdown", (e) => {
    const g = e.target.closest(".grip"), b = e.target.closest(".mi");
    if (!g || e.button || G0) return;
    const W2 = [...$("tl").querySelectorAll(".mi")], i = W2.indexOf(b);
    sup = false;
    G0 = { id: e.pointerId, u: +b.dataset.u, W: W2, i, n: i, y: e.clientY + scrollY, cy: e.clientY, on: false, p: W2.map((x) => [x.offsetTop, x.offsetHeight]) };
  });
  const mv = () => {
    const g = G0;
    if (!g) return;
    const [t, h] = g.p[g.i], k = g.p[g.p.length - 1], d = Math.max(g.p[0][0] - t, Math.min(k[0] + k[1] - t - h, g.cy + scrollY - g.y));
    let n = g.i;
    g.p.forEach((q, j) => {
      const m = q[0] + q[1] / 2;
      if (j < g.i && t + d < m) n = Math.min(n, j);
      if (j > g.i && t + h + d > m) n = Math.max(n, j);
    });
    g.n = n;
    g.W.forEach((x, j) => przes(x, j === g.i ? d : j > g.i && j <= n ? -h : j < g.i && j >= n ? h : 0));
  };
  addEventListener("pointermove", (e) => {
    if (!G0 || e.pointerId !== G0.id) return;
    G0.cy = e.clientY;
    if (!G0.on) {
      if (Math.abs(e.clientY + scrollY - G0.y) < 5) return;
      G0.on = true;
      G0.W[G0.i].classList.add("on");
      $("tl").classList.add("cia");
      const sc = () => {
        if (!G0) return;
        const v = G0.cy < 90 ? -7 : G0.cy > innerHeight - 90 ? 7 : 0;
        if (v) {
          scrollBy(0, v);
          mv();
        }
        requestAnimationFrame(sc);
      };
      sc();
    }
    mv();
  });
  const up = (c) => {
    const g = G0;
    if (!g) return;
    G0 = null;
    if (!g.on) return;
    sup = true;
    setTimeout(() => sup = false, 50);
    g.W.forEach((x) => {
      przes(x, 0);
      x.classList.remove("on");
    });
    $("tl").classList.remove("cia");
    if (!c) naPoz(g.u, g.n);
  };
  addEventListener("pointerup", (e) => {
    if (G0 && e.pointerId === G0.id) up(false);
  });
  addEventListener("pointercancel", (e) => {
    if (G0 && e.pointerId === G0.id) up(true);
  });
  $("tl").addEventListener("click", (e) => {
    if (sup) return;
    const b = e.target.closest(".mi");
    if (!b) return;
    const u = +b.dataset.u;
    if (e.target.closest(".mx")) usunM(u);
    else if (e.target.closest(".mt")) sheet(u);
  });
  $("tl").addEventListener("keydown", (e) => {
    var _a2;
    const b = e.target.closest(".grip") && e.target.closest(".mi"), k = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!b || !k) return;
    e.preventDefault();
    const u = +b.dataset.u;
    naPoz(u, S.items.findIndex((x) => x.u === u) + k);
    (_a2 = $("tl").querySelector('[data-u="'.concat(u, '"] .grip'))) == null ? void 0 : _a2.focus();
  });
  $("dmi").onclick = () => {
    const m = $("more");
    m.scrollIntoView({ block: "start" });
    const h = m.querySelector("h2");
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
  };
  $("map").onclick = (e) => {
    const g = e.target.closest("[data-u]");
    if (g) sheet(+g.dataset.u);
  };
  $("lang").onclick = () => {
    S.lang = S.lang === "pl" ? "en" : "pl";
    draw();
  };
  for (const i of ["date", "from", "to", "lunch", "start", "rain"]) $(i).onchange = (e) => {
    if (!e.target.value && i !== "rain") {
      draw();
      return;
    }
    act(() => {
      S[i] = i === "rain" ? !!e.target.value : e.target.value;
      if (i === "date") zach();
      if (!(S.prz && (i === "date" || i === "rain"))) build();
    });
  };
  $("miasto").onchange = (e) => act(() => zmien(e.target.value));
  const doKonca = (r) => {
    S.to = hm(Math.max(mn(r.do), Math.ceil(lay(S.items).end / 30) * 30));
  };
  $("jk").onclick = (e) => {
    var _a2;
    const w = (_a2 = e.target.closest("button")) == null ? void 0 : _a2.dataset.j;
    if (!w || w === S.jak) return;
    act(() => {
      S.jak = w;
      const r = przep();
      if (r && r.j.includes(w)) doKonca(r);
      else build();
    });
    $("jk").querySelector('[data-j="'.concat(w, '"]')).focus();
  };
  $("who").onclick = (e) => {
    var _a2;
    const w = (_a2 = e.target.closest("button")) == null ? void 0 : _a2.dataset.w;
    if (w) {
      okW = false;
      act(() => {
        setOk(w);
        build();
      });
      $("who").querySelector('[data-w="'.concat(w, '"]')).focus();
    }
  };
  $("okz").onclick = (e) => {
    var _a2;
    if (e.target.closest("[data-okw]")) {
      okW = !okW;
      draw();
      $("okz").querySelector("[data-okw]").focus({ preventScroll: true });
      if (!okW) $("okz").parentNode.scrollIntoView({ block: "nearest" });
      return;
    }
    const o = (_a2 = e.target.closest("button")) == null ? void 0 : _a2.dataset.o;
    if (o) {
      okW = false;
      act(() => {
        setOk(S.who, o);
        build();
      });
      $("okz").querySelector('[data-o="'.concat(o, '"]')).focus({ preventScroll: true });
      $("okz").parentNode.scrollIntoView({ block: "nearest" });
    }
  };
  $("need").onclick = (e) => {
    var _a2;
    const n = (_a2 = e.target.closest("button")) == null ? void 0 : _a2.dataset.n;
    if (n) {
      act(() => {
        S.need = S.need.includes(n) ? S.need.filter((x) => x !== n) : [...S.need, n];
        build();
      });
      $("need").querySelector('[data-n="'.concat(n, '"]')).focus();
    }
  };
  const say2 = (t) => {
    $("ym").textContent = t;
    clearTimeout(say2.t);
    say2.t = setTimeout(() => $("ym").textContent = "", 5e3);
  };
  const copy = (t, ok, p = "yp", say = say2) => {
    const f = () => {
      $(p).value = t;
      $(p).hidden = false;
      $(p).select();
      say(L().ck);
    };
    try {
      navigator.clipboard.writeText(t).then(() => say(ok), f);
    } catch (e) {
      f();
    }
  };
  $("ysave").onclick = () => {
    const w = who(), o = w[4].find((o2) => o2[0] === S.ok) || w[4][0];
    Y.trasy.unshift({ id: Date.now(), n: "".concat(C.nazwa[I()], ": ").concat(w[1 + I()].toLowerCase(), ", ").concat(o[1 + I()].toLowerCase()), s: JSON.parse(JSON.stringify(S)), f: 0 });
    say2(saveY() ? L().saved : L().nosave);
    drawY();
  };
  $("yshare").onclick = () => {
    const A = lay(S.items);
    copy("".concat(L().h1(C.gdzie[I()]), ", ").concat(day().toLocaleDateString(S.lang), "\n") + A.r.map((o) => "".concat(hm(o.s), " ").concat(nm(o.x), " (").concat(du(o.x.d), ")")).join("\n") + "\n".concat(hm(A.end), " ").concat(L().home), L().copied);
  };
  $("ylist").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const i = Y.trasy.findIndex((t2) => t2.id === +b.dataset.id), t = Y.trasy[i];
    if (!t) return;
    const a = b.dataset.y;
    if (a === "o") {
      act(() => {
        odloz();
        const l = S.lang;
        S = norm(JSON.parse(JSON.stringify(t.s)));
        S.lang = l;
        setCity();
        wstaw(S.start);
        if (!C.P[S.start] || !M[S.start]) S.start = C.start;
        nx = { skip: [], shut: [], wet: [] };
        const d = /* @__PURE__ */ new Date();
        if (S.date < ymd(d)) {
          S.date = ymd(d);
          say2(L().newd);
        }
        uid = 1 + Math.max(0, ...S.items.map((x) => x.u));
      });
      if (window.IDZ) IDZ("r", "plan");
      dispatchEvent(new Event("pnw-gotowy"));
      return;
    }
    if (a === "f") t.f = t.f ? 0 : 1;
    if (a === "d") {
      if (b.dataset.sure) Y.trasy.splice(i, 1);
      else {
        b.dataset.sure = 1;
        b.textContent = L().sure;
        return;
      }
    }
    saveY();
    drawY();
  };
  $("ylist").onchange = (e) => {
    const t = Y.trasy.find((t2) => t2.id === +e.target.dataset.id);
    if (t && e.target.value.trim()) {
      t.n = e.target.value.trim().slice(0, 80);
      saveY();
    }
  };
  const kopia = () => {
    const p = {};
    (window.KOPIE || []).forEach((o) => {
      p[o.k] = o.daj();
    });
    return "PNW1" + JSON.stringify(Object.assign({}, Y, { pas: p }));
  }, say3 = (t) => {
    $("km").textContent = t;
  }, KD = "pnw-kopia-data", ile = (o) => Object.keys(o || {}).length;
  const stanK = () => {
    const o = Y.ok || {};
    let d = null;
    try {
      d = localStorage.getItem(KD);
    } catch (e) {
    }
    $("kst").textContent = L().kma(Y.trasy.length, ile(o.byl) + ile(Y.byl), ile(o.not) + ile(Y.not)) + " " + (d ? L().kd((/* @__PURE__ */ new Date(+d)).toLocaleDateString(S.lang)) : L().kn);
  };
  const kopOk = (t) => {
    try {
      localStorage.setItem(KD, Date.now());
    } catch (e) {
    }
    stanK();
    say3(t);
  };
  const wczytaj = (t) => {
    try {
      const v = t.trim().replace(/^\uFEFF/, "");
      if (!v.startsWith("PNW1")) throw 0;
      const y = JSON.parse(v.slice(4));
      if (!Array.isArray(y.trasy)) throw 0;
      const h = new Set(Y.trasy.map((t2) => t2.id));
      Y.trasy.push(...y.trasy.filter((t2) => !h.has(t2.id) && t2.s && MIASTA[t2.s.miasto]).map((t2) => ({ id: +t2.id, n: String(t2.n).slice(0, 80), s: t2.s, f: t2.f ? 1 : 0 })));
      Y.byl = Object.assign({}, y.byl, Y.byl);
      Y.not = Object.assign({}, y.not, Y.not);
      Y.jadl = Object.assign({}, y.jadl, Y.jadl);
      Y.lubie = Object.assign({}, y.lubie, Y.lubie);
      const hw = new Set((Y.wyp || []).map((w) => w.id));
      Y.wyp = [...Y.wyp || [], ...(Array.isArray(y.wyp) ? y.wyp : []).filter((w) => w && !hw.has(w.id) && Array.isArray(w.n) && Array.isArray(w.s) && /^\d{4}-\d\d-\d\d$/.test(w.d)).map((w) => ({ id: +w.id, d: w.d, n: w.n.slice(0, 2).map((x) => String(x).slice(0, 80)), s: w.s.slice(0, 30), km: +w.km || 0, m: +w.m || 0, p: w.p ? 1 : 0, r: PRZEPISY.some((r) => r.id === w.r) ? w.r : "", mi: Object.prototype.hasOwnProperty.call(MIASTA, String(w.mi)) ? String(w.mi) : "" }))];
      const hs = new Set((Y.smaki || []).map((s) => s.id));
      Y.smaki = [...Y.smaki || [], ...(Array.isArray(y.smaki) ? y.smaki : []).filter((s) => s && !hs.has(s.id) && MIASTA[s.c]).map((s) => ({ id: +s.id, c: s.c, n: String(s.n).slice(0, 80), g: String(s.g || "").slice(0, 80), t: String(s.t || "").slice(0, 1500), d: /^\d{4}-\d\d-\d\d$/.test(s.d) ? s.d : ymd(/* @__PURE__ */ new Date()) }))];
      if (y.ok && typeof y.ok === "object") {
        const o = Y.ok = Y.ok || {};
        o.byl = Object.assign({}, y.ok.byl, o.byl);
        o.not = o.not || {};
        for (const [i, v2] of Object.entries(y.ok.not || {})) if (!o.not[i]) o.not[i] = String(v2).slice(0, 1500);
        const h2 = new Set((o.moje || []).map((m) => m.id));
        o.moje = [...o.moje || [], ...(Array.isArray(y.ok.moje) ? y.ok.moje : []).filter((m) => m && !h2.has(m.id) && "orzs".includes(m.k) && isFinite(m.la) && isFinite(m.lo)).map((m) => ({ id: +m.id, o: String(m.o), k: String(m.k)[0], n: String(m.n).slice(0, 80), la: +m.la, lo: +m.lo }))];
      }
      if (y.pas && typeof y.pas === "object") (window.KOPIE || []).forEach((o) => {
        try {
          if (y.pas[o.k]) o.wez(y.pas[o.k]);
        } catch (e) {
        }
      });
      const ok = saveY();
      draw();
      dispatchEvent(new Event("pnw-kopia"));
      stanK();
      say3(ok ? L().kwc : L().nosave);
      return true;
    } catch (e) {
      say3(L().badb);
      return false;
    }
  };
  const naTekst = () => {
    $("kop").querySelector("details").open = true;
    copy(kopia(), L().bcop, "yt", say3);
  };
  $("kz").onclick = () => {
    const n = "przepis-na-wyprawe-kopia-".concat(ymd(/* @__PURE__ */ new Date()), ".txt");
    let f = null;
    try {
      f = new File([kopia()], n, { type: "text/plain" });
    } catch (e) {
    }
    if (f && /iPhone|iPad|iPod|Android/.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [f] })) {
      navigator.share({ files: [f] }).then(() => kopOk(L().kok), (e) => {
        if (e.name !== "AbortError") naTekst();
      });
      return;
    }
    const a = document.createElement("a");
    if (!("download" in a)) {
      naTekst();
      return;
    }
    const u = URL.createObjectURL(new Blob([kopia()], { type: "text/plain" }));
    a.href = u;
    a.download = n;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 3e4);
    kopOk(L().kok);
  };
  $("kw").onclick = () => $("kf").click();
  $("kf").onchange = (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    if (f.size > 5e6) {
      say3(L().badb);
      return;
    }
    const r = new FileReader();
    r.onload = () => wczytaj(String(r.result));
    r.onerror = () => say3(L().badb);
    r.readAsText(f);
  };
  $("yback").onclick = () => copy(kopia(), L().bcop, "yt", say3);
  $("yrest").onclick = () => {
    const b = $("yt");
    if (b.hidden || !b.value.trim()) {
      b.hidden = false;
      b.value = "";
      b.focus();
      say3(L().paste);
      return;
    }
    if (wczytaj(b.value)) b.hidden = true;
  };
  $("pace").onchange = (e) => act(() => {
    S.pace = e.target.value;
    build();
  });
  $("likes").onclick = (e) => {
    var _a2;
    const g = (_a2 = e.target.closest("button")) == null ? void 0 : _a2.dataset.g;
    if (g) {
      act(() => {
        S.likes = S.likes.includes(g) ? S.likes.filter((x) => x !== g) : [...S.likes, g];
        build();
      });
      $("likes").querySelector('[data-g="'.concat(g, '"]')).focus();
    }
  };
  $("msg").onclick = (e) => {
    const d = e.target.dataset.go;
    if (d) act(() => {
      S.date = d;
      build();
    });
  };
  $("undo").onclick = () => {
    if (U.length) {
      const l = S.lang;
      S = norm(JSON.parse(U.pop()));
      S.lang = l;
      setCity();
      nx = { skip: [], shut: [], wet: [] };
      draw();
    }
  };
  $("again").onclick = () => act(() => {
    S.sam = 0;
    build();
  });
  $("q").oninput = drawList;
  const wloz = (id) => {
    if (!M[id]) wstaw(id);
    if (!M[id]) return;
    wybr(id);
    const n = { id, u: uid++, t: 0, d: M[id].m }, a = M[id].pt || id;
    let b = [1e9, 0];
    const p = S.items.map(pt);
    for (let i = 0; i <= p.length; i++) {
      const l = i ? p[i - 1] : S.start, r = i < p.length ? p[i] : S.start, c = wt(l, a) + wt(a, r) - wt(l, r), o = S.items.slice();
      o.splice(i, 0, n);
      const y = lay(o), k = c + y.r.reduce((s, q) => s + warn(q, sunset()).length * 40, 0) + (M[id].msze ? y.end * 0.5 : 0);
      if (k < b[0]) b = [k, i];
    }
    S.items.splice(b[1], 0, n);
    fix();
  }, addPl = (id) => act(() => wloz(id));
  const zaDlugo = () => lay(S.items).end > mn(S.to);
  const dzw = (id) => {
    if (window.DZWIEK && M[id] && S.items.some((x) => x.id === id)) DZWIEK.gra(/majdan|pami[eę]ci|cmentarz|getto|zagład|obóz|mogi/i.test(M[id].n[0]) ? "cisza" : "dodaj");
  };
  const swoj = () => {
    if (S.sam || S.prz || S.wyb.length || S.items.some((x) => x.name)) return;
    S.sam = 1;
    S.items = [];
  };
  const pro = (s) => String(s).toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const idP = (q) => {
    const n = pro(q.n), x = Math.round((q.lo - C.baza[0]) * 1e5), y = Math.round((q.la - C.baza[1]) * 1e5), k = Math.cos(C.lat * Math.PI / 180);
    let b = "", bd = 250;
    for (const i in M) {
      const p = C.P[M[i].pt || i];
      if (!p || M[i].kosc) continue;
      const d = Math.hypot((p[0] - x) * k, p[1] - y) * 1.1132;
      if (d >= bd) continue;
      const m = pro(M[i].n[0]);
      if (m === n || n.length > 5 && m.length > 5 && (m.indexOf(n) >= 0 || n.indexOf(m) >= 0)) {
        b = i;
        bd = d;
      }
    }
    return b || "@p/" + q.k + "/" + q.la + "/" + q.lo + "/" + q.m + "/" + q.n;
  };
  const zPunktu = (q) => {
    let id = "";
    act(() => {
      if (q.c !== S.miasto) zmien(q.c);
      id = idP(q);
      wstaw(id);
      if (!M[id]) return;
      swoj();
      if (S.items.some((x) => x.id === id)) return;
      wloz(id);
    });
    dzw(id);
    return stanP();
  }, wPunkt = (q) => {
    if (q.c !== S.miasto || !(S.sam || S.prz || S.wyb.length)) return null;
    const id = idP(q), x = S.items.find((x2) => x2.id === id);
    return x || null;
  }, stanP = () => ({ n: S.items.length, moj: !!(S.sam || S.prz || S.wyb.length), koniec: S.items.length ? hm(lay(S.items).end) : "", pozno: zaDlugo() });
  const zMapy = (mid, a) => {
    const id = (PARY[mid] || "").split("/")[1] || "@" + mid;
    let nowy = false;
    act(() => {
      if ((OM[a] || a) !== S.miasto) zmien(OM[a] || a);
      wstaw(id);
      if (!M[id] || S.items.some((x2) => x2.id === id)) return;
      swoj();
      if (S.sam) {
        wloz(id);
        return;
      }
      if (hrs(id) === null || zaDlugo()) wybr(id);
      else wloz(id);
      if (!S.items.some((x2) => x2.id === id) || zaDlugo() && !S.prz) {
        nowy = true;
        build();
      }
    });
    dzw(id);
    const o = lay(S.items), x = o.r.find((o2) => o2.x.id === id);
    return { o: x ? hm(x.s) : null, nowy, posez: x && warn(x, 1e4).includes(L().posez), pozno: o.end > mn(S.to) ? hm(o.end) : "" };
  };
  const bezMapy = (u) => act(() => {
    const x = S.items.find((x2) => x2.u === u);
    if (x) {
      odwybr(x.id);
      S.items = S.items.filter((q) => q !== x);
      if (window.DZWIEK) DZWIEK.gra("zdejmij");
    }
  }), wyrzuc = (mid) => {
    const id = "@" + mid;
    for (const c in PL) {
      PL[c].w = PL[c].w.filter((i) => i !== id);
      PL[c].i = PL[c].i.filter((x) => x.id !== id);
    }
    odwybr(id);
    S.items = S.items.filter((x) => x.id !== id);
    U = [];
    draw();
  };
  const maMape = () => Object.values(OM).includes(S.miasto), pokaz = (u) => dispatchEvent(new CustomEvent("pnw-mapa", { detail: u })), zmiana = () => dispatchEvent(new Event("pnw-plan"));
  const wsp = (p) => [C.baza[0] + p[0] / 1e5, C.baza[1] + p[1] / 1e5];
  const dzien = () => {
    const A = lay(S.items), L1 = [], leg = (a, b) => {
      if (!a || !b || a === b) return;
      const j = droga(a, b), f = far(a, b) && !(j && (j[2] || S.jak === "pieszo") && j[1].length > 4), l = f ? [...C.P[a], ...C.P[b]] : seg(a, b)[1], o = [];
      for (let i = 0; i < l.length; i += 2) o.push(wsp([l[i], l[i + 1]]));
      L1.push([o, f]);
    };
    A.r.forEach((o) => leg(o.from, o.to));
    if (A.r.length) leg(A.last, S.start);
    return { m: S.miasto, data: day(), koniec: hm(A.end), pozno: A.end > mn(S.to), start: wsp(C.P[S.start]), linie: L1, s: A.r.map((o, i) => {
      const q = M[o.x.id], p = o.to && wsp(C.P[o.to]);
      return { nr: i + 1, u: o.x.u, mid: q && midy(o.x.id), n: nm(o.x), o: hm(o.s), ile: du(o.x.d), k: q ? { o: "o", r: "r", z: "s", w: "z" }[q.k] : "", d: q ? q.d[I()] : "", lo: p && p[0], la: p && p[1] };
    }) };
  };
  $("nam").onclick = () => pokaz();
  const JAZ = [{ pieszo: "Dojedź autem i zostaw je na parkingu. Dalej idziesz pieszo.", rower: "Dojedź autem z rowerem i zostaw auto na parkingu. Dalej jedziesz rowerem.", auto: "Między miejscami jedziesz autem, a na miejscu spacerujesz." }, { pieszo: "Drive there and leave the car in a car park. The rest is on foot.", rower: "Bring your bike by car and leave the car in a car park. The rest is by bike.", auto: "You drive from place to place and walk around at each one." }];
  const parO = (w, i) => i ? w.replace("bezpłatny", "free").replace("płatny", "paid").replace("strzeżony", "guarded").replace("wielopoziomowy", "multi-storey").replace("miejsca", "spaces").replace("miejsc", "spaces").replace("ok.", "about") : w;
  const parkiK = (r, i) => {
    const p = window.PARKI && PARKI[r.id];
    if (!p) return "";
    return "<details><summary>".concat(i ? "Where to leave the car" : "Gdzie zostawić samochód", '</summary><ul class="pprk">').concat(p.map((w) => "<li><b>".concat(esc(M[w[0]].n[i]), "</b><p>").concat(w[2] === "bez nazwy ulicy" ? i ? "Car park with no street name" : "Parking bez nazwy ulicy" : "Parking: " + esc(w[2]), ", ").concat(i ? "about " + w[1] + " m on foot" : "ok. " + w[1] + " m pieszo").concat(w[3] ? ". " + ((x) => x[0].toUpperCase() + x.slice(1))(parO(w[3], i)) : "").concat(/[.]$/.test(w[3]) ? "" : ".", ' <a href="https://www.google.com/maps/dir/?api=1&destination=').concat(w[4], ",").concat(w[5], '&travelmode=driving" target="_blank" rel="noopener">').concat(i ? "Drive there" : "Prowadź", "</a></p></li>")).join(""), "</ul><p>").concat(i ? "Check fees and signs on the spot." : "Opłaty i znaki sprawdź na miejscu.", "</p></details>");
  };
  const drawPrz = () => {
    const pas = (r) => r.j.includes(S.jak) || r.j[0] === "pieszo", R = PRZEPISY.filter((r) => r.m === S.miasto).sort((a, b) => !!b.ok - !!a.ok || pas(b) - pas(a)), zr = {}, c = $("prz"), l = L(), i = I(), lu = lub();
    c.hidden = !R.length;
    (Y.wyp || []).forEach((w) => {
      if (w.p && w.r && (!zr[w.r] || zr[w.r] < w.d)) zr[w.r] = w.d;
    });
    const k = [S.miasto, S.prz, S.jak, i, R.map((r) => zr[r.id]).join(), R.map((r) => lu[r.id]).join()].join("|");
    if (c.dataset.k === k) return;
    c.dataset.k = k;
    const sch = (t, h) => "<details><summary>".concat(t, "</summary>").concat(h, "</details>"), op = [...c.querySelectorAll(".pc")].map((x) => [x.dataset.r, [...x.querySelectorAll(":scope > details")].map((d) => d.open)]);
    const pin2 = c.querySelector(".pin"), pinO = !!(pin2 && pin2.open), nk = R.filter((r) => r.ok).length, KP = R.map((r) => {
      const ma = S.prz === r.id;
      return '<article class="pc" data-r="'.concat(r.id, '"><p class="pl">').concat(ma ? l.pma : l.pgo, "</p><h2>").concat(r.n[i], "</h2>").concat(r.ok || zr[r.id] ? '<p class="pz">'.concat(r.ok ? "<span>".concat(i ? "We walked it" : "Przeszliśmy to", "</span>") : "").concat(zr[r.id] ? '<span class="pzr">'.concat(i ? "Done" : "Zrobione", " ").concat(zr[r.id].split("-").reverse().join("."), "</span>") : "", "</p>") : "", "<p>").concat(r.s[i], "</p>").concat(ma || r.j.includes(S.jak) ? "" : '<p class="pj">'.concat(l.jpn(r.j.map((x) => l.jpz[x]).join(" " + l.jpa + " ")), "</p>")).concat(window.PARKI && PARKI[r.id] ? '<p class="pau">'.concat(JAZ[i][r.j[0]] || "", "</p>") : "", '<ul class="pt">').concat(r.t.map((x, n) => '<li class="g'.concat(n, '"><b>').concat(l.ptr[n], "</b>").concat(x[i], "</li>")).join(""), '</ul><div class="pb"><button type="button" class="').concat(ma ? "pg" : "we", '" data-pr="').concat(ma ? "go" : "we", '">').concat(ma ? l.pgp : l.pwe, '</button><button type="button" class="lu" data-pr="lu" aria-pressed="').concat(!!lu[r.id], '"><span aria-hidden="true">').concat(lu[r.id] ? "♥" : "♡", "</span> ").concat(lu[r.id] ? l.lu1 : l.lu0, "</button>").concat(ma ? '<button type="button" class="wr" data-pr="wr">'.concat(l.pwr, "</button>") : "", "</div>") + parkiK(r, i) + sch(l.pco, "<ol>".concat(r.p.map((p) => "<li><b>".concat(p[1], " ").concat(esc(M[p[0]].n[i]), "</b><p>").concat(p[3][i], "</p></li>")).join(""), "</ol>")) + sch(l.pqu, "<ul>".concat(r.q.map((q) => "<li><b>".concat(q[0][i], "</b>").concat(sch(l.pod, "<p>".concat(q[1][i], "</p>")), "</li>")).join(""), "</ul>")) + sch(l.psp, "<ul>".concat(r.u.map((u) => "<li>".concat(u[i], "</li>")).join(""), "</ul>")) + '<p class="pn">'.concat(r.ok ? r.ok[i] : l.pni, "</p></article>");
    });
    c.innerHTML = nk && nk < R.length ? KP.slice(0, nk).join("") + '<details class="pin"'.concat(pinO || R.slice(nk).some((r) => r.id === S.prz) ? " open" : "", "><summary>").concat(i ? "More ideas, not tested yet" : "Inne pomysły, jeszcze niesprawdzone", "</summary>").concat(KP.slice(nk).join(""), "</details>") : KP.join("");
    const tu = MIASTA[S.miasto].baza, TM = PRZEPISY.filter((r) => {
      const b = MIASTA[r.m].baza;
      return r.tem && r.m !== S.miasto && Math.hypot((b[0] - tu[0]) * 0.63, b[1] - tu[1]) < 0.95;
    });
    if (TM.length) c.insertAdjacentHTML("beforeend", '<div class="tem"><h2>'.concat(i ? "Themed routes nearby" : "Trasy tematyczne w okolicy", "</h2>").concat(TM.map((r) => '<button type="button" data-lu="'.concat(r.id, '">').concat(r.n[i], "<small>").concat(i ? "Start: " : "Początek: ").concat(MIASTA[r.m].nazwa[i], "</small></button>")).join(""), "</div>"));
    op.forEach(([id, o]) => {
      const x = c.querySelector('.pc[data-r="'.concat(id, '"]'));
      if (x) x.querySelectorAll(":scope > details").forEach((d, n) => {
        d.open = !!o[n];
      });
    });
  };
  const lub = () => Y.lubie || (Y.lubie = {}), drawLub = () => {
    const R = PRZEPISY.filter((r) => lub()[r.id]), c = $("ylub");
    c.hidden = !R.length;
    c.innerHTML = R.length ? "<h3>".concat(L().luh, "</h3>") + R.map((r) => '<button type="button" data-lu="'.concat(r.id, '"><span aria-hidden="true">♥</span> ').concat(r.n[I()], "<small>").concat(MIASTA[r.m].nazwa[I()], "</small></button>")).join("") : "";
  };
  const doTrasy = (e) => {
    const b = e.target.closest("[data-lu]"), r = b && PRZEPISY.find((r2) => r2.id === b.dataset.lu);
    if (!r) return;
    if (r.m !== S.miasto) act(() => zmien(r.m));
    if (window.IDZ) IDZ("r", "got");
    const kq = $("prz").querySelector('[data-r="'.concat(r.id, '"]')), sz = kq.closest(".pin");
    if (sz) sz.open = true;
    kq.scrollIntoView({ block: "start" });
  };
  $("ylub").onclick = doTrasy;
  $("prz").onclick = (e) => {
    const x = e.target.closest("[data-pr]");
    if (!x) return doTrasy(e);
    const b = x.dataset.pr, id = x.closest(".pc").dataset.r, r = PRZEPISY.find((r2) => r2.id === id);
    if (b === "go") {
      dispatchEvent(new Event("pnw-gotowy"));
      return;
    }
    if (b === "lu") {
      const u = lub();
      if (u[id]) delete u[id];
      else u[id] = 1;
      saveY();
      drawPrz();
      drawLub();
      $("prz").querySelector('[data-r="'.concat(id, '"] .lu')).focus();
      return;
    }
    if (b === "wr") {
      act(() => {
        if (S.przed) Object.assign(S, S.przed);
        S.przed = null;
        S.start = C.start;
        build();
      });
      return;
    }
    const otw = () => dispatchEvent(new Event("pnw-gotowy")), I0 = r.p.map((p) => p[0]);
    DZIEN.pytaj(I0, () => {
      act(() => {
        const p = S.prz && S.przed || ust();
        setOk("fam", "zwykly");
        if (r.tp) S.pace = r.tp;
        Object.assign(S, { przed: p, from: r.od, to: r.do, lunch: r.ob, need: [], rain: false, start: r.start, prz: r.id, jak: r.j.includes(p.jak) ? p.jak : r.j[0], items: r.p.map((p2) => ({ id: p2[0], u: uid++, t: mn(p2[1]), d: p2[2] })) });
        doKonca(r);
        nx = { skip: [], shut: [], wet: [] };
      });
      if (window.IDZ) IDZ("r", "plan");
      $("sum").scrollIntoView({ block: "center" });
      dispatchEvent(new Event("pnw-gotowy"));
    }, () => {
      window.PNW.przepis({}, I0, 1);
      otw();
    });
  };
  $("list").onclick = (e) => {
    const id = e.target.dataset.add;
    if (id) addPl(id);
  };
  const addOwn = (n, d) => act(() => {
    S.items.push({ id: "", name: n, u: uid++, t: 0, d });
    fix();
  });
  $("own").onsubmit = (e) => {
    e.preventDefault();
    const n = $("on").value.trim();
    if (!n) return;
    addOwn(n, Math.max(15, Math.min(480, +$("om").value || 60)));
    $("own").reset();
  };
  const old1 = (o) => {
    const m = { wsk: ["muz", "tech"], air: ["tech"], church: ["temple"] };
    o.likes = [...new Set((o.likes || []).flatMap((x) => m[x] || [x]))];
    o.miasto = "swidnik";
    o.who = "solo";
    return o;
  };
  const norm = (o) => {
    o = CZYSTY(o);
    if (o.who === "klasa") {
      o.who = "grupa";
      o.ok = "szkola";
    }
    if (o.who === "grupa" && o.ok === "stud") {
      o.who = "stud";
      o.ok = "zwykly";
    }
    if (!WHO.some((w) => w[0] === o.who)) o.who = "fam";
    if (!who1(o)) o.ok = WHO.find((w) => w[0] === o.who)[4][0][0];
    o.need = o.need || [];
    return o;
  }, who1 = (o) => WHO.find((w) => w[0] === o.who)[4].some((x) => x[0] === o.ok);
  const start = (d) => {
    let o = d && d.S;
    if (!o) try {
      o = JSON.parse(localStorage.getItem("pnw-planer-2") || localStorage.getItem("pnw-planer-1"));
    } catch (e) {
    }
    if (o && !o.miasto) o = old1(o);
    const t = /* @__PURE__ */ new Date();
    t.setHours(12, 0, 0, 0);
    if (o && MIASTA[o.miasto] && o.date >= ymd(t) && Array.isArray(o.items)) {
      S = norm(o);
      setCity();
      S.items = S.items.filter((x) => x.name || M[x.id]);
      wstaw(S.start);
      if (!C.P[S.start] || !M[S.start]) S.start = C.start;
      uid = 1 + Math.max(0, ...S.items.map((x) => x.u));
    } else {
      S = { lang: "pl", miasto: "swidnik", rain: false, items: [] };
      setOk("fam");
      setCity();
      S.start = C.start;
      do
        t.setDate(t.getDate() + 1);
      while ([0, 1, 6].includes(t.getDay()) || holiday(t));
      S.date = ymd(t);
      build();
    }
    draw();
  };
  const gotowy = () => {
    const A = lay(S.items), r = przep(), sun = sunset();
    return { km: (A.r.reduce((a, o) => a + (o.ds || 0), 0) + (A.ds || 0)) / 1e3, prz: !!S.prz, dt: S.date, czas: du(Math.round((A.end - mn(S.from)) / 5) * 5), jak: S.jak, r, n: r ? r.n[I()] : L().h1(C.gdzie[I()]), data: day().toLocaleDateString(S.lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" }), od: hm(mn(S.from)), koniec: hm(A.end), start: M[S.start].n[I()], pw: Math.round(A.w), pj: A.j, mapa: '<svg data-tl="'.concat($("map").getAttribute("data-tl"), '" data-tp="').concat($("map").getAttribute("data-tp"), '" viewBox="').concat($("map").getAttribute("viewBox"), '" role="img" aria-label="').concat(I() ? "Route map" : "Mapa trasy", '">').concat($("map").innerHTML, "</svg>"), s: A.r.map((o) => {
      const q = M[o.x.id], k = krok(o.x.id);
      return { o: hm(o.s), e: hm(o.e), ile: du(o.x.d), w: Math.round(o.w), j: o.j, n: nm(o.x), id: o.x.id || "", g: o.to && C.P[o.to] ? geo(o.to) : "", nz: !!(q && !q.out && hrs(o.x.id) !== null && !hrs(o.x.id)), k: q ? q.k : "x", d: q ? q.d[I()] : "", z: k ? k[3][I()] : "", t: q && q.t || "", u: warn(o, sun).concat(r && r.dn && r.dn[0] === o.x.id && !r.dn[1].includes(day().getDay()) ? [L().dnz] : []) };
    }) };
  };
  const migawka = () => {
    const r = przep(), A = lay(S.items), K = [S.start];
    A.r.forEach((o) => {
      if (o.to && C.P[o.to] && !K.includes(o.to)) K.push(o.to);
    });
    const mac = (f) => K.map((a) => K.map((b) => a === b ? 0 : f(a, b))), L0 = {}, V = {};
    K.forEach((a, x) => K.forEach((b, y) => {
      if (x !== y && droga(a, b)) L0[x + "-" + y] = seg(a, b)[1];
    }));
    if (r && r.v) {
      let p = r.start;
      [...r.p.map((q) => q[0]), r.start].forEach((q) => {
        if (r.v[q] && K.includes(p) && K.includes(q)) V[K.indexOf(p) + "-" + K.indexOf(q)] = r.v[q];
        p = q;
      });
    }
    return { m: S.miasto, lon: C.lon, jak: S.jak, kids: !!kidsy(), od: mn(S.from), kon: A.end, d: S.date, r: r ? r.id : "", n: r ? r.n : [T.pl.h1(C.gdzie[0]), T.en.h1(C.gdzie[1])], do: mn(S.to), zapas: mn(S.to) - A.end, lat: C.lat, st: M[S.start].n, p: K.map((a) => C.P[a]), geo: K.map(geo), W: mac((a, b) => Math.round(wt(a, b))), D: mac((a, b) => dist(a, b) || 0), J: mac(jz), L: L0, V, s: A.r.map((o) => {
      const x = o.x, q = M[x.id], k = krok(x.id), h = q ? hrs(x.id) : null;
      return { g: q && q.g || [], out: !!(q && (q.out || q.st && q.k !== "z")), a0: o.s, e0: o.e, k: "u" + x.u, n: x.name ? [x.name, x.name] : q.n, r: q ? q.k : "x", m: x.d, p: o.to ? K.indexOf(o.to) : null, h: h || null, t: q && q.t || "", d: q ? q.d : ["", ""], his: q && q.o ? q.o.t : null, z: (k ? [k[3]] : []).concat(q && q.z ? q.z.map((z) => [z[1], z[2]]) : []).filter((z, j, a) => a.findIndex((y) => y[0] === z[0]) === j), y: x.id && !x.name ? yk(x.id) : "" };
    }) };
  };
  const koleja = () => {
    const I2 = S.items, n = I2.length;
    if (n < 2 || n > 6) return;
    const sun = sunset(), oc = (L2) => {
      const a = lay(L2);
      return a.r.reduce((s, o) => s + o.w + warn(o, sun).length * 60, a.w);
    }, zle = lay(I2).r.some((o) => warn(o, sun).length);
    if (!zle) return;
    let b = [oc(I2), I2];
    const idz = (p, z) => {
      if (!z.length) {
        const k = oc(p);
        if (k < b[0] - 1) b = [k, p];
        return;
      }
      z.forEach((x, i) => idz(p.concat(x), z.filter((_, j) => j !== i)));
    };
    idz([], I2);
    S.items = b[1];
  };
  const dluzej = () => {
    const k = lay(S.items).end;
    if (k > mn(S.to)) S.to = hm(Math.min(1410, Math.ceil(k / 30) * 30));
  };
  window.PNW = {
    naDzis: (d, f) => {
      const s = S.date;
      S.date = d;
      try {
        return f(hrs, sunset(), holiday(day()));
      } finally {
        S.date = s;
      }
    },
    // usunięcie wyprawy z planu; oddaje funkcję, która przywraca plan sprzed usunięcia
    bezTrasy: (m, r, K) => {
      const ile2 = S.items.filter((x) => K.indexOf(x.name || M[x.id].n[0]) >= 0).length;
      if (m !== S.miasto || !(r && S.prz === r || ile2 && ile2 * 2 >= S.items.length)) return () => {
      };
      const s = JSON.stringify(S);
      act(() => {
        if (S.prz && S.przed) Object.assign(S, S.przed);
        S.prz = null;
        S.przed = null;
        S.dz = null;
        S.wyb = [];
        S.start = C.start;
        build();
      });
      return () => {
        if (S.miasto === m) {
          const q = JSON.parse(s);
          act(() => {
            for (const k in S) if (!(k in q)) delete S[k];
            Object.assign(S, q, { lang: S.lang });
          });
        }
      };
    },
    // tylko wybrane miejsca, w podanej kolejności; dol: dołóż do obecnego planu. Za długi dzień wydłużamy, niczego po cichu nie wyrzucamy
    przepis: (u, w, dol) => act(() => {
      const s0 = u.start;
      u = Object.assign({}, u);
      delete u.start;
      w.forEach(wstaw);
      const I2 = w.filter((i, k) => M[i] && w.indexOf(i) === k);
      if (dol) {
        if (!S.prz) S.sam = 1;
        I2.forEach((i) => {
          if (!S.items.some((x) => x.id === i)) wloz(i);
        });
      } else {
        if (S.prz && S.przed) Object.assign(S, S.przed);
        S.prz = null;
        S.przed = void 0;
        S.dz = null;
        Object.assign(S, u);
        S.sam = 1;
        if (s0) {
          wstaw(s0);
          if (C.P[s0] && M[s0]) S.start = s0;
        } else if (!C.P[S.start] || !M[S.start]) S.start = C.start;
        nx = { skip: [], shut: [], wet: [] };
        S.wyb = I2.slice();
        S.items = I2.map((i) => ({ id: i, u: uid++, t: 0, d: M[i].m }));
        koleja();
        fix();
      }
      dluzej();
    }),
    // zmiana dnia i godziny startu bez dobierania nowych miejsc
    kiedy: (d, od) => act(() => {
      if (d) S.date = d;
      if (od && !S.prz) {
        S.from = od;
        if (mn(S.to) <= mn(od)) S.to = "22:00";
      }
      if (!S.prz) {
        S.items = S.items.map((x) => Object.assign({}, x, { t: 0 }));
        koleja();
      }
      fix();
      dluzej();
    }),
    naTeraz: (u, w) => {
      act(() => {
        S.prz = null;
        S.dz = null;
        Object.assign(S, u);
        S.wyb = [];
        w.forEach(wstaw);
        const l = w.slice();
        for (; ; ) {
          S.wyb = l.slice();
          build();
          if (!l.length || lay(S.items).end <= mn(S.to) + 5) break;
          l.pop();
        }
        S.wyb = [];
      });
      return S.items.length > 0;
    },
    naDzien: (d, g) => act(() => {
      S.date = d;
      if (g) {
        S.from = g[0];
        S.to = g[1];
      }
      zach(g);
      if (!S.prz) build();
    }),
    zLinku: (q) => act(() => {
      zmien(q.m);
      S.prz = null;
      S.dz = null;
      S.wyb = [];
      ["date", "from", "to", "jak", "pace"].forEach((k) => {
        S[k] = q[k];
      });
      if (C.P[q.start] && M[q.start]) S.start = q.start;
      S.items = [];
      q.i.forEach((x) => {
        wstaw(x[0]);
        if (Object.prototype.hasOwnProperty.call(M, x[0])) S.items.push({ id: x[0], u: uid++, t: x[1], d: x[2] });
      });
    }),
    nocleg: (i) => {
      let ok = false;
      act(() => {
        if (!i) S.start = C.start;
        else {
          wstaw(i);
          if (!C.P[i]) return;
          S.start = i;
        }
        S.prz = null;
        S.dz = null;
        ok = true;
        build();
      });
      return ok;
    },
    dzielnica: (n, s) => act(() => {
      S.sam = 0;
      S.dz = n || null;
      S.start = n && C.P[s] ? s : C.start;
      S.wyb = S.wyb.filter((i) => !n || wDz(i));
      build();
    }),
    gotowy,
    migawka,
    okazja: (w, o) => act(() => {
      S.prz = null;
      S.wyb = [];
      setOk(w, o);
      build();
    }),
    odswiez: () => {
      drawY();
      drawList();
      drawPrz();
    },
    OM,
    PARY,
    dzien,
    zMapy,
    zPunktu,
    wPunkt,
    stanP,
    bezMapy,
    wyrzuc,
    naMiasto: (c) => {
      if (c !== S.miasto) act(() => zmien(c));
    },
    Y: () => Y,
    saveY,
    dodaj: (id) => act(() => {
      if (document.body.dataset.zk !== "plan") swoj();
      wloz(id);
      dzw(id);
    }),
    wlasny: addOwn,
    S: () => S,
    C: () => C,
    esc,
    plan: () => S.items.map((x) => ({ key: x.id || "u" + x.u, name: nm(x), q: krok(x.id) ? Object.assign({}, M[x.id], { z: [[0, ...krok(x.id)[3]], ...M[x.id].z || []] }) : M[x.id] }))
  };
  const H = (_a = window.claude) == null ? void 0 : _a.hot;
  (_b = H == null ? void 0 : H.snapshot) == null ? void 0 : _b.call(H, () => ({ S }));
  (H == null ? void 0 : H.ready) ? H.ready(start) : start(H == null ? void 0 : H.data);
}

;{
  const Z = {
    // [poziom, pl, en]
    any: [[3, "Każda osoba mówi, z czym jej się kojarzy to miejsce. Dwie takie same odpowiedzi odpadają.", "Everyone says what this place reminds them of. Matching answers are out."], [3, "Powiedzcie o tym miejscu trzy zdania, jedno fałszywe. Reszta zgaduje, które.", "Say three things about this place, one of them false. The others guess which."], [3, "Zróbcie zdjęcie, które wygląda jak okładka płyty. Wymyślcie tytuł.", "Take a photo that looks like an album cover. Make up a title."], [3, "Znajdźcie szczegół, którego nikt inny z grupy nie zauważył.", "Find a detail nobody else in the group has noticed."], [3, "Gdyby to miejsce było Wasze, co byście tu otworzyli?", "If this place were yours, what would you open here?"], [3, "Opowiedzcie historię tego miejsca tak, jakby to był zwiastun filmu.", "Tell the story of this place as if it were a film trailer."], [3, "Oszacujcie, ile osób przechodzi tędy w minutę, i policzcie. Kto był najbliżej?", "Estimate how many people pass here in a minute, then count. Who was closest?"], [0, "Znajdźcie coś okrągłego, coś kwadratowego i coś trójkątnego.", "Find something round, something square and something triangular."], [2, "Poszukajcie jakiejś daty. Ile lat temu to było?", "Look for a date. How many years ago was it?"], [1, "Znajdźcie trzy rzeczy w tym samym kolorze.", "Find three things of the same colour."], [0, "Zamknijcie oczy na pół minuty. Ile różnych dźwięków słyszycie?", "Close your eyes for half a minute. How many different sounds can you hear?"], [2, "Popatrzcie uważnie, odwróćcie się i wymieńcie z pamięci pięć szczegółów.", "Look closely, turn around and name five details from memory."], [1, "Stańcie w pozie czegoś, co tu widzicie. Reszta zgaduje, co to.", "Strike a pose of something you see here. The others guess what it is."], [2, "Ułóżcie zagadkę o tym miejscu dla kogoś, kto tu nie był.", "Make up a riddle about this place for someone who has never been here."], [1, "Pokażcie rzecz większą od taty i rzecz mniejszą od buta.", "Point to something bigger than a grown-up and something smaller than a shoe."], [0, "Co pachnie, co szumi, a co jest zimne w dotyku? Znajdźcie po jednej rzeczy.", "What smells, what hums and what feels cold? Find one of each."], [2, "Jak to miejsce wyglądało sto lat temu? Każdy mówi jedną rzecz, której wtedy nie było.", "What did this place look like a hundred years ago? Everyone names one thing that wasn’t here then."], [1, "Znajdźcie pierwszą literę imienia każdego z Was.", "Find the first letter of everyone’s name."], [2, "Oszacujcie bez mierzenia, jak wysoka jest najwyższa rzecz, którą widać. Porównajcie odpowiedzi.", "Without measuring, estimate the height of the tallest thing you can see. Compare answers."], [0, "Zróbcie zdjęcie oczami: każdy wybiera widok, który chce zapamiętać, i opisuje go reszcie.", "Take a photo with your eyes: everyone picks a view to remember and describes it."], [1, "Znajdźcie coś, co się rusza, i coś, co nigdy się nie rusza.", "Find something that moves and something that never moves."]],
    old: [[0, "Kto pierwszy znajdzie zwierzę albo twarz, wyrzeźbioną lub namalowaną?", "Who will be first to find an animal or a face, carved or painted?"], [2, "Co tu jest najstarsze? Po czym to poznajecie?", "What is the oldest thing here? How can you tell?"], [1, "Wybierzcie najładniejsze drzwi i powiedzcie, kto mógł za nimi mieszkać.", "Choose the prettiest door and say who might have lived behind it."]],
    tech: [[2, "Co się tu obraca, co się podnosi, a co trzyma wszystko razem?", "What turns here, what lifts, and what holds it all together?"], [0, "Wymyślcie jedno ulepszenie, które uczyni to jeszcze lepszym.", "Invent one improvement that would make it even better."]],
    temple: [[0, "Po cichu znajdźcie najwyższy punkt w środku i coś zrobionego z kolorowego szkła.", "Quietly find the highest point inside and something made of coloured glass."], [2, "Znajdźcie szeptem coś z drewna, z kamienia i z metalu.", "In a whisper, find something made of wood, stone and metal."]],
    green: [[0, "Znajdźcie najgrubsze drzewo. Ile osób trzeba, żeby je objąć?", "Find the thickest tree. How many people does it take to hug it?"], [1, "Zbierzcie z ziemi trzy różne liście, igły albo patyki.", "Collect three different leaves, needles or sticks from the ground."], [2, "Poszukajcie śladu zwierzęcia: piórka, dziupli, tropu albo nadgryzionej szyszki.", "Look for a trace of an animal: a feather, a hollow, a footprint or a nibbled cone."]],
    water: [[1, "Znajdźcie muszelkę, gładki kamyk i patyk wyrzucony przez wodę.", "Find a shell, a smooth pebble and a stick washed up by the water."], [0, "Ile statków i łódek widać? A ile ptaków?", "How many ships and boats can you see? And how many birds?"], [2, "Skąd wieje wiatr? Sprawdź mokrym palcem.", "Where is the wind coming from? Check with a wet finger."]],
    view: [[0, "Znajdźcie z góry miejsce, w którym już dziś byliście.", "From up here, find a place you have already visited today."]],
    muz: [[0, "Co wzięlibyście stąd do domu, gdyby było wolno? Dlaczego?", "What would you take home from here if you were allowed? Why?"], [2, "Znajdźcie przedmiot, którego nie znacie, i zgadnijcie, do czego służył.", "Find an object you don’t recognise and guess what it was for."], [1, "Znajdźcie najmniejszą i największą rzecz na wystawie.", "Find the smallest and the biggest thing on display."]],
    kids: [[0, "Każdy kończy zdanie: „Najbardziej podobało mi się…”.", "Everyone finishes the sentence: “What I liked best was…”"]],
    kino: [[0, "Wymyślcie filmowi inne zakończenie.", "Invent a different ending for the film."]],
    food: [[0, "Zgadnijcie z zamkniętymi oczami jeden składnik swojego dania.", "With your eyes closed, guess one ingredient of your meal."], [2, "Zapytaj, która potrawa jest najbardziej stąd.", "Ask which dish is the most local one."]]
  };
  const DROGA = [["Kto pierwszy zobaczy coś żółtego? Potem ta osoba wybiera następny kolor.", "Who will be first to spot something yellow? That person picks the next colour."], ["Policzcie po drodze wszystkie psy i rowery. Czego będzie więcej?", "Count all the dogs and bicycles on the way. Which will win?"], ["Opowiadajcie bajkę po jednym zdaniu: każdy dodaje swoje.", "Tell a story one sentence at a time: everyone adds their own."], ["Idźcie dziesięć kroków jak olbrzym, a potem dziesięć jak mrówka.", "Walk ten steps like a giant, then ten like an ant."], ["„Widzę coś na literę…”. Reszta zgaduje.", "“I spy with my little eye…” The others guess."], ["Zgadnijcie, ile kroków zostało do następnego miejsca, i policzcie.", "Guess how many steps it is to the next place, then count."]];
  const DRZEWA = { PL: [["Brzoza", "Birch", "Ma białą korę z czarnymi kreskami, jakby ktoś po niej rysował. Zimą poznacie ją najłatwiej ze wszystkich drzew.", "It has white bark with black lines, as if someone had drawn on it. In winter it is the easiest tree of all to recognise."], ["Dąb", "Oak", "Liście mają falisty brzeg, a pod drzewem leżą żołędzie. Dąb rośnie powoli, ale może żyć kilkaset lat.", "Its leaves have wavy edges and acorns lie underneath. An oak grows slowly but can live for several hundred years."], ["Sosna", "Pine", "Długie igły wyrastają parami, po dwie razem. Kora wysoko na pniu jest ruda, jak u lisa.", "Its long needles grow in pairs. High up the trunk the bark is orange, like a fox."], ["Świerk", "Spruce", "Igły są krótkie, kłujące i każda rośnie osobno. Długie szyszki wiszą w dół.", "Its needles are short, prickly and grow one by one. The long cones hang down."], ["Klon", "Maple", "Liść wygląda jak dłoń z rozstawionymi palcami. Nasiona kręcą się w powietrzu jak małe śmigłowce, a dzieci robią z nich noski.", "The leaf looks like a hand with spread fingers. The seeds spin through the air like tiny helicopters."], ["Kasztanowiec", "Horse chestnut", "Jeden liść składa się z kilku listków ułożonych jak wachlarz. Jesienią spadają brązowe kasztany w kolczastych łupinach.", "One leaf is made of several leaflets arranged like a fan. In autumn, brown conkers fall in their spiky shells."], ["Buk", "Beech", "Ma gładką, szarą korę, trochę jak noga słonia.", "It has smooth grey bark, a bit like an elephant’s leg."], ["Lipa", "Lime", "Liście mają kształt serca. Latem kwiaty mocno pachną i przylatuje do nich mnóstwo pszczół.", "Its leaves are heart-shaped. In summer the flowers smell sweet and draw lots of bees."]] };
  const T = {
    pl: { go: "Zaczynamy przygodę", sub: "Legendy do słuchania i zadania dla dzieci. Dorosły trzyma telefon, dzieci szukają.", st: "Zanim ruszycie", age: "Dla kogo zadania", a3: "Dorośli", sub3: "Opowieści do posłuchania i zadania na trasie. Jedna osoba prowadzi, reszta szuka.", safe3: "Jedna osoba prowadzi z telefonem, reszta rozgląda się dookoła. Uważaj na ruch uliczny.", a1: "4–7 lat", a2: "8–12 lat", tm: "Ile drużyn", v: "Głos", v0: "Czytam sam", nov: "W tym telefonie nie ma głosu do czytania po polsku. Czytajcie sami.", ok: "Ruszamy", safe: "Przy ulicy trzymajcie się razem. Telefon zostaje u dorosłego.", leg: "Legenda", his: "Prawdziwa historia", say: "Puść na głos", stop: "Zatrzymaj", zr: "Źródło", tasks: "Zadania", ok1: "Udało się", done: "Zaliczone", tr: "Karta drzew", trs: "Które z tych drzew tu rośnie? Sprawdź korę i liście.", way: (x) => "W drodze do: ".concat(x), wayh: "W drodze powrotnej", prev: "Wstecz", next: "Idziemy dalej", end: "Koniec trasy", team: (n) => "Drużyna " + n, pts: (n) => n === 1 ? "1 punkt" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? n + " punkty" : n + " punktów", of: (a, b) => "Przystanek ".concat(a, " z ").concat(b), x: "Zamknij", fin: "Wyprawa ukończona!", rk: ["Drużyna odkrywców", "Drużyna tropicieli", "Drużyna mistrzów"], again: "Zagraj od nowa", back: "Wróć do planu", tie: "Remis!", win: (x) => "Wygrywa ".concat(x, "!"), ask: "Zapytajcie na koniec: co opowiecie o tym dniu komuś, kto został w domu?" },
    en: { go: "Start the adventure", sub: "Legends to listen to and tasks for children. The grown-up holds the phone, the children search.", st: "Before you set off", age: "Who are the tasks for", a3: "Adults", sub3: "Stories to listen to and tasks along the way. One person leads, the rest look around.", safe3: "One person leads with the phone, the rest look around. Mind the traffic.", a1: "4–7 years", a2: "8–12 years", tm: "How many teams", v: "Voice", v0: "I’ll read it myself", nov: "This phone has no English reading voice. Please read aloud yourself.", ok: "Let’s go", safe: "Stay together near roads. The phone stays with the grown-up.", leg: "Legend", his: "True story", say: "Play aloud", stop: "Stop", zr: "Source", tasks: "Tasks", ok1: "We did it", done: "Done", tr: "Tree cards", trs: "Which of these trees grows here? Check the bark and leaves.", way: (x) => "On the way to: ".concat(x), wayh: "On the way back", prev: "Back", next: "Move on", end: "Finish", team: (n) => "Team " + n, pts: (n) => n === 1 ? "1 point" : n + " points", of: (a, b) => "Stop ".concat(a, " of ").concat(b), x: "Close", fin: "Adventure complete!", rk: ["Team of explorers", "Team of trackers", "Team of masters"], again: "Play again", back: "Back to the plan", tie: "It’s a tie!", win: (x) => "".concat(x, " wins!"), ask: "One last question: what will you tell someone who stayed at home?" }
  };
  const $ = (i) => document.getElementById(i), KEY = "pnw-przygoda-1", syn = window.speechSynthesis;
  let V = { on: false, i: -1, age: null, teams: null, voice: null, done: {}, sig: "" }, talk = null;
  const E = PNW.esc, I = () => PNW.S().lang === "en" ? 1 : 0, L = () => T[PNW.S().lang], tx = (a) => a[I()];
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(V));
    } catch (e) {
    }
  };
  const kids = () => {
    const s = PNW.S();
    return s.who === "fam" || s.ok === "wnuki" ? 1 : s.ok === "szkola" || s.ok === "kolonie" ? 2 : 3;
  }, age = () => V.age || kids(), teams = () => V.teams || ({ szkola: 3, kolonie: 3, druz: 2, klub: 2, praca: 4, zjazd: 2 }[PNW.S().ok] || 1);
  const voices = () => syn ? syn.getVoices().filter((v) => v.lang.toLowerCase().startsWith(PNW.S().lang)) : [];
  const voice = () => {
    const v = voices();
    return V.voice === "-" ? null : v.find((x) => x.voiceURI === V.voice) || v[0] || null;
  };
  const hush = () => {
    talk = null;
    syn == null ? void 0 : syn.cancel();
  };
  const speak = (id, t) => {
    const was = talk === id;
    hush();
    if (!was) {
      const u = new SpeechSynthesisUtterance(t), v = voice();
      u.voice = v;
      u.lang = v.lang;
      u.rate = 0.92;
      u.onend = u.onerror = () => {
        if (talk === id) {
          talk = null;
          marks();
        }
      };
      talk = id;
      syn.speak(u);
    }
    marks();
  };
  const marks = () => document.querySelectorAll("#adv [data-say]").forEach((b) => b.textContent = talk === b.dataset.say ? L().stop : L().say);
  const stops = () => PNW.plan();
  const quests = () => {
    const used = /* @__PURE__ */ new Set(), a = age(), fit = (q) => !q[0] || q[0] === a || a === 3 && q[0] === 2;
    return stops().map((s) => {
      var _a, _b;
      const out = (((_a = s.q) == null ? void 0 : _a.z) || []).filter(fit).slice(0, 2).map((q) => [q[1], q[2]]);
      const cats = !s.q ? ["any"] : s.q.k === "z" ? ["food"] : [...(s.q.g || []).filter((g) => Z[g]), "any"], lim = ((_b = s.q) == null ? void 0 : _b.k) === "z" ? 1 : 3;
      for (const c of cats) {
        if (out.length >= lim) break;
        let n = 0;
        for (const q of Z[c]) {
          if (out.length >= lim || c !== "any" && n >= 1) break;
          if (fit(q) && !used.has(q[1])) {
            used.add(q[1]);
            out.push([q[1], q[2]]);
            n++;
          }
        }
      }
      return out;
    });
  };
  const score = () => {
    const r = Array(teams()).fill(0);
    Object.values(V.done).forEach((t) => r[Math.min(t, r.length - 1)]++);
    return r;
  };
  const claim = (k) => k in V.done ? '<button type="button" class="ok" data-un="'.concat(k, '">✓ ').concat(teams() > 1 ? L().team(Math.min(V.done[k], teams() - 1) + 1) : L().done, "</button>") : Array.from({ length: teams() }, (_, t) => '<button type="button" data-k="'.concat(k, '" data-t1="').concat(t, '">').concat(teams() > 1 ? L().team(t + 1) : L().ok1, "</button>")).join("");
  const say = (id) => voice() ? '<button type="button" data-say="'.concat(id, '">').concat(L().say, "</button>") : "";
  let texts = {};
  const view = () => {
    var _a;
    const l = L(), s = stops(), n = s.length;
    texts = {};
    if (V.i > n) V.i = n;
    let h = "", r = score(), tot = r.reduce((a, b) => a + b, 0);
    const top = '<div class="at"><b>'.concat(V.i >= 0 && V.i < n ? l.of(V.i + 1, n) : "", "</b><span>").concat(V.i >= 0 ? teams() > 1 ? r.map((p, t) => "".concat(t + 1, ": ").concat(p)).join(", ") : l.pts(tot) : "", '</span><button type="button" data-x>').concat(l.x, "</button></div>");
    if (V.i < 0) {
      const vs = voices();
      h = "<h2>".concat(l.st, '</h2><div class="as"><p>').concat(l.age, '</p><div class="chips">').concat([1, 2, 3].map((a) => '<button type="button" data-age="'.concat(a, '" aria-pressed="').concat(age() === a, '">').concat(l["a" + a], "</button>")).join(""), "</div><p>").concat(l.tm, '</p><div class="chips">').concat([1, 2, 3, 4].map((t) => '<button type="button" data-tm="'.concat(t, '" aria-pressed="').concat(teams() === t, '">').concat(t, "</button>")).join(""), "</div>\n").concat(vs.length ? "<label><span>".concat(l.v, '</span><select id="avoice"><option value="-">').concat(l.v0, "</option>").concat(vs.map((v) => '<option value="'.concat(E(v.voiceURI), '"').concat(voice() === v ? " selected" : "", ">").concat(E(v.name), "</option>")).join(""), "</select></label>") : "<p>".concat(l.nov, "</p>"), '</div><p class="sf">').concat(age() < 3 ? l.safe : l.safe3, '</p><div class="an"><button type="button" class="big" data-go="0">').concat(l.ok, "</button></div>");
    } else if (V.i >= n) {
      const max = quests().reduce((a, q) => a + q.length, 0) + n, p = tot / Math.max(1, max), rk = l.rk[p >= 0.7 ? 2 : p >= 0.35 ? 1 : 0], m = Math.max(...r), w = r.filter((x) => x === m).length;
      h = '<div class="bd"><svg viewBox="-60 -60 120 120" width="170" aria-hidden="true"><circle r="56" fill="#fff"/><circle r="47" fill="#17402f"/><path d="M0-40 9-9 40 0 9 9 0 40-9 9-40 0-9-9Z" fill="#f7f1e3"/><path d="M0-40 9-9 0 0-9-9Z" fill="#8fd3a5"/></svg><h2>'.concat(l.fin, '</h2><p class="rk">').concat(rk, "</p><p>").concat(teams() > 1 ? r.map((x, t) => "".concat(l.team(t + 1), ": ").concat(l.pts(x))).join("<br>") + "<br><b>".concat(w > 1 ? l.tie : l.win(l.team(r.indexOf(m) + 1)), "</b>") : l.pts(tot), "</p><p>").concat(l.ask, '</p></div><div class="an"><button type="button" data-re>').concat(l.again, '</button><button type="button" class="big" data-x>').concat(l.back, "</button></div>");
    } else {
      const c = s[V.i], q = c.q, qs = quests()[V.i];
      h = "<h2>".concat(E(c.name), "</h2>");
      if (q == null ? void 0 : q.o) {
        texts.o = tx(q.o.t);
        h += '<div class="story"><p class="lb">'.concat(q.o.r === "legenda" ? l.leg : l.his, "</p><p>").concat(E(texts.o), "</p><p>").concat(say("o"), ' <a href="').concat(E(q.o.zr), '" target="_blank" rel="noopener">').concat(l.zr, "</a></p></div>");
      } else if (q) h += "<p>".concat(E(tx(q.d)), "</p>");
      h += "<h3>".concat(l.tasks, "</h3>") + qs.map((t, k) => '<div class="qt"><p>'.concat(E(tx(t)), "</p><div>").concat(claim(c.key + "-" + k), "</div></div>")).join("");
      if (((_a = q == null ? void 0 : q.g) == null ? void 0 : _a.includes("green")) && DRZEWA[PNW.C().kraj]) h += "<details><summary><b>".concat(l.tr, "</b></summary><p>").concat(l.trs, "</p>").concat(DRZEWA[PNW.C().kraj].map((d, k) => {
        texts["d" + k] = d[I()] + ". " + d[2 + I()];
        return '<div class="qt"><p><b>'.concat(d[I()], ".</b> ").concat(d[2 + I()], "</p><div>").concat(say("d" + k)).concat(claim(c.key + "-d" + k), "</div></div>");
      }).join(""), "</details>");
      const nx = s[V.i + 1];
      h += "<h3>".concat(nx ? E(l.way(nx.name)) : l.wayh, '</h3><div class="qt"><p>').concat(tx(DROGA[V.i % DROGA.length]), "</p><div>").concat(claim(c.key + "-w"), '</div></div><div class="an"><button type="button" data-go="').concat(V.i - 1, '">').concat(l.prev, '</button><button type="button" class="big" data-go="').concat(V.i + 1, '">').concat(nx ? l.next : l.end, "</button></div>");
    }
    $("ab").innerHTML = top + h;
    marks();
    save();
  };
  const show = () => {
    const a = $("adv");
    a.hidden = !V.on;
    document.body.style.overflow = V.on ? "hidden" : "";
    if (V.on) view();
  };
  window.PRZYGODA = () => {
    const s = PNW.S(), g = s.miasto + s.date + s.who + s.ok;
    if (V.sig !== g) {
      V.sig = g;
      V.done = {};
      V.i = -1;
      V.age = V.teams = null;
    }
    $("ago").textContent = L().go;
    $("agot").textContent = kids() < 3 ? L().sub : L().sub3;
    $("agob").hidden = !s.items.length;
    if (V.on) show();
  };
  $("ago").onclick = () => {
    V.on = true;
    show();
    $("adv").scrollTop = 0;
    $("ab").querySelector("button").focus();
  };
  $("adv").onclick = (e) => {
    var _a;
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if ("x" in d) {
      hush();
      V.on = false;
      save();
      show();
      $("ago").focus();
      return;
    }
    if (d.say) {
      speak(d.say, texts[d.say]);
      return;
    }
    const op = (_a = $("adv").querySelector("details")) == null ? void 0 : _a.open;
    if (d.go) {
      hush();
      V.i = +d.go;
      view();
      $("adv").scrollTop = 0;
      return;
    }
    if (d.k) V.done[d.k] = +d.t1;
    else if (d.un) delete V.done[d.un];
    else if (d.age) {
      V.age = +d.age;
      V.done = {};
    } else if (d.tm) V.teams = +d.tm;
    else if ("re" in d) {
      V.done = {};
      V.i = -1;
    } else return;
    view();
    const t = $("adv").querySelector("details");
    if (t && op) t.open = true;
  };
  $("adv").onchange = (e) => {
    if (e.target.id === "avoice") {
      V.voice = e.target.value;
      save();
    }
  };
  $("adv").onkeydown = (e) => {
    if (e.key === "Escape") {
      hush();
      V.on = false;
      save();
      show();
    }
  };
  if (syn) syn.onvoiceschanged = () => {
    if (V.on && V.i < 0) view();
  };
  addEventListener("pagehide", hush);
  try {
    const o = JSON.parse(localStorage.getItem(KEY));
    if (o && o.done) V = o;
  } catch (e) {
  }
  PRZYGODA();
}

;window.POGODA = (() => {
  const P = window.PNW, e = P.esc, i = () => +(P.S().lang === "en"), KP = "pnw-pogoda-1", KL = "pnw-plecak-1", cz = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k)) || d;
    } catch (x) {
      return d;
    }
  }, zp = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (x) {
    }
  };
  const T = [
    {
      h: "Co wziąć",
      pg: "Pogoda na ten dzień",
      mam: (a, b) => "Spakowane: ".concat(a, " z ").concat(b),
      bedzie: (a, b) => a === b ? "Odczuwalnie około ".concat(a, "°") : "Odczuwalnie od ".concat(a, "° do ").concat(b, "°"),
      such: "bez deszczu",
      pada: (h) => "deszcz możliwy od około ".concat(h),
      snieg: (h) => "śnieg możliwy od około ".concat(h),
      noc: "Wcześniej padało, więc w trawie i w lesie będzie mokro.",
      wdes: (n) => "Opady mogą Cię złapać tutaj: ".concat(n, "."),
      burz: "Możliwa burza. Sprawdź ostrzeżenia przed wyjazdem.",
      dal: "Prognoza pojawi się około dwóch tygodni przed wyprawą. Na razie lista jest na typową pogodę o tej porze roku.",
      brak: "Nie udało się teraz pobrać prognozy. Lista jest na typową pogodę o tej porze roku.",
      cze: "Sprawdzam prognozę…",
      st: (h) => "Prognoza pobrana ".concat(h, "."),
      teraz: (x) => "Teraz ".concat(x, "°"),
      sd: "do końca bez deszczu",
      pt: "może padać",
      po: (h) => "około ".concat(h, " może padać"),
      zr: "Pogoda"
    },
    {
      h: "What to take",
      pg: "Weather for the day",
      mam: (a, b) => "Packed: ".concat(a, " of ").concat(b),
      bedzie: (a, b) => a === b ? "Feels like about ".concat(a, "°") : "Feels like ".concat(a, "° to ").concat(b, "°"),
      such: "no rain",
      pada: (h) => "rain possible from around ".concat(h),
      snieg: (h) => "snow possible from around ".concat(h),
      noc: "It rained earlier, so grass and woods will be wet.",
      wdes: (n) => "You may get wet or snowed on here: ".concat(n, "."),
      burz: "A storm is possible. Check the warnings before you go.",
      dal: "The forecast appears about two weeks before the trip. For now the list suits typical weather for this time of year.",
      brak: "The forecast could not be loaded right now. The list suits typical weather for this time of year.",
      cze: "Checking the forecast…",
      st: (h) => "Forecast loaded ".concat(h, "."),
      teraz: (x) => "Now ".concat(x, "°"),
      sd: "dry until the end",
      pt: "it may rain",
      po: (h) => "it may rain around ".concat(h),
      zr: "Weather"
    }
  ];
  const t = () => T[i()], hm = (m) => {
    m = (Math.round(m) % 1440 + 1440) % 1440;
    return String(m / 60 | 0).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  }, doba = (d) => {
    const [a, b, c] = d.split("-").map(Number);
    return new Date(a, b - 1, c);
  }, ymd = (d) => "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0"));
  const POLA = ["temperature_2m", "apparent_temperature", "precipitation_probability", "precipitation", "weather_code", "wind_speed_10m", "uv_index"];
  let trwa = {}, padlo = {};
  const klucz = (q) => "".concat(q.lat.toFixed(1), ",").concat(q.lon.toFixed(1), ",").concat(q.d);
  const daleko = (d) => {
    const n = (doba(d) - doba(ymd(/* @__PURE__ */ new Date()))) / 864e5;
    return n > 14.5 || n < -0.5;
  };
  const dane = (q) => {
    const k = klucz(q), c = cz(KP, {})[k];
    if (daleko(q.d)) return { s: "dal" };
    if ((!c || Date.now() - c.t > 36e5) && !trwa[k] && !(Date.now() - (padlo[k] || 0) < 12e4)) {
      trwa[k] = 1;
      const w = doba(q.d);
      w.setDate(w.getDate() - 1);
      Promise.race([fetch("https://api.open-meteo.com/v1/forecast?latitude=".concat(q.lat.toFixed(1), "&longitude=").concat(q.lon.toFixed(1), "&hourly=").concat(POLA.join(","), "&timezone=auto&start_date=").concat(ymd(w), "&end_date=").concat(q.d), { credentials: "omit", referrerPolicy: "no-referrer" }).then((r) => {
        if (!r.ok) throw 0;
        return r.json();
      }), new Promise((_, z) => setTimeout(z, 9e3))]).then((j) => {
        const H = j.hourly;
        if (!H || !H.time || H.time.length < 48 || !H.temperature_2m) throw 0;
        const o = cz(KP, {});
        o[k] = { t: Date.now(), h: POLA.map((p) => (H[p] || []).slice(0, 48)) };
        const ks = Object.keys(o).sort((a, b) => o[b].t - o[a].t);
        ks.slice(6).forEach((x) => delete o[x]);
        zp(KP, o);
      }).catch(() => {
        padlo[k] = Date.now();
      }).then(() => {
        delete trwa[k];
        dispatchEvent(new Event("pnw-pogoda"));
      });
    }
    return c ? { s: "ok", h: c.h, t: c.t } : { s: trwa[k] ? "cze" : "brak" };
  };
  const L = (v) => typeof v === "number" ? v : 0, mokra = (D, x) => {
    const j = 24 + x;
    return L(D[3][j]) >= 0.2 && (D[2][j] == null || D[2][j] >= 35) || L(D[2][j]) >= 55;
  };
  const skrot = (D, a, b) => {
    const g = [];
    for (let x = Math.max(0, Math.floor(a / 60)); x <= Math.min(23, Math.floor(Math.max(a, b - 1) / 60)); x++) g.push(x);
    const f = (p) => g.map((x) => D[p][24 + x]).filter((v) => typeof v === "number"), n = (F, A, z) => A.length ? F(...A) : z, od = g.filter((x) => mokra(D, x));
    let noc = 0;
    for (let j = 18; j < 24 + g[0]; j++) noc += L(D[3][j]);
    return { g, min: Math.round(n(Math.min, f(1).length ? f(1) : f(0), 15)), max: Math.round(n(Math.max, f(1).length ? f(1) : f(0), 15)), mokre: od, snieg: od.some((x) => {
      const c = D[4][24 + x];
      return c >= 71 && c <= 77 || c === 85 || c === 86;
    }), burza: g.some((x) => D[4][24 + x] >= 95), noc: noc >= 1, wiatr: n(Math.max, f(5), 0), uv: n(Math.max, f(6), 0) };
  };
  const R = (id, pl, en, ppl, pen) => ({ id, n: [pl, en], p: [ppl, pen] });
  const lista = (q, w) => {
    const o = [], m = +q.d.slice(5, 7), cieplo = m >= 5 && m <= 9, zima = m === 12 || m <= 2, ma = (g) => q.s.find((s) => (s.g || []).includes(g) && s.st !== 2), rower = q.J && q.s.some((s) => s.st !== 2) && q.jak === "rower", z = q.s.filter((s) => s.st !== 2), las = ma("green"), min = w ? w.min : zima ? 0 : cieplo ? 16 : 7, max = w ? w.max : zima ? 4 : cieplo ? 23 : 13, deszcz = w && w.mokre.length && !w.snieg, gdz = w && w.mokre.length ? hm(w.mokre[0] * 60) : "";
    if (w && w.snieg || max <= 2) o.push(R("b", "Ciepłe, nieprzemakalne buty", "Warm waterproof boots", w && w.snieg ? "ma padać śnieg" : "będzie mroźno", w && w.snieg ? "snow is expected" : "it will be freezing"));
    else if (deszcz) o.push(R("b", "Kalosze albo buty, które nie przemokną", "Wellies or waterproof shoes", "od około ".concat(gdz, " może padać"), "it may rain from around ".concat(gdz)));
    else if (w && w.noc && z.some((s) => s.out || s.r === "r" || s.r === "w")) o.push(R("b", "Buty, które nie przemokną", "Waterproof shoes", "wcześniej padało, będzie wilgotno", "it rained earlier, so it will be damp"));
    else o.push(R("b", "Wygodne buty", "Comfortable shoes", "w planie jest sporo chodzenia", "you will be on your feet a lot"));
    if (deszcz) o.push(R("k", "Kurtka przeciwdeszczowa z kapturem", "A hooded rain jacket", "od około ".concat(gdz, " może padać"), "it may rain from around ".concat(gdz)));
    else if (!w && !zima) o.push(R("k", "Lekka kurtka od deszczu", "A light rain jacket", "na wszelki wypadek", "just in case"));
    if (min < 5) o.push(R("c", "Ciepła kurtka, czapka i rękawiczki", "A warm coat, hat and gloves", w ? "odczuwalnie ".concat(min, "°") : "o tej porze roku bywa zimno", w ? "feels like ".concat(min, "°") : "it can be cold at this time of year"));
    else if (min < 15) o.push(R("c", "Bluza albo sweter", "A jumper or fleece", w ? max - min >= 7 ? "rano ".concat(min, "°, potem do ").concat(max, "°") : "odczuwalnie ".concat(min, "°") : "na chłodniejszą chwilę", w ? max - min >= 7 ? "".concat(min, "° at the coolest, up to ").concat(max, "°") : "feels like ".concat(min, "°") : "for a cooler moment"));
    if (w && w.wiatr >= 35) o.push(R("v", "Coś od wiatru", "Something windproof", "wiatr do ".concat(Math.round(w.wiatr), " km/h"), "wind up to ".concat(Math.round(w.wiatr), " km/h")));
    if (w ? w.max >= 25 || w.uv >= 5 : m >= 6 && m <= 8) o.push(R("s", "Czapka z daszkiem i krem z filtrem", "A sun hat and sunscreen", w ? w.uv >= 5 ? "mocne słońce" : "do ".concat(max, "°") : "latem słońce mocno grzeje", w ? w.uv >= 5 ? "strong sun" : "up to ".concat(max, "°") : "summer sun is strong"));
    if (rower) {
      o.push(R("r", "Kaski", "Helmets", "na rower", "you are cycling"));
      o.push(R("l", "Lampki, pompka i zapasowa dętka", "Lights, a pump and a spare tube", "na trasę rowerową", "for the bike route"));
    }
    const ba = ma("pool") || max >= 22 && !deszcz && m >= 6 && m <= 8 && ma("water");
    if (ba) o.push(R("p", "Stroje kąpielowe i ręczniki", "Swimwear and towels", "po drodze: " + ba.n[0], "on the way: " + ba.n[1]));
    const lod = q.s.find((s) => s.st !== 2 && s.r !== "z" && /lodowisk/i.test(s.n[0]));
    if (lod) o.push(R("i", "Grube skarpety i rękawiczki", "Thick socks and gloves", "na lodowisko: " + lod.n[0], "for the ice rink: " + lod.n[1]));
    if (las && m >= 4 && m <= 10) o.push(R("t", "Coś na kleszcze i komary", "Tick and mosquito repellent", "będzie zielono: " + las.n[0], "green spaces: " + las.n[1]));
    o.push(max >= 25 ? R("w", "Dużo wody", "Plenty of water", "będzie gorąco", "it will be hot") : R("w", "Woda do picia", "Drinking water", "na cały dzień", "for the whole day"));
    if (q.kids) o.push(R("d", "Ubranie na zmianę dla dzieci i przekąski", "Spare clothes and snacks for the children", deszcz || w && w.noc && max > 2 ? "kałuże będą kusić" : "przydadzą się zawsze", deszcz || w && w.noc && max > 2 ? "puddles will be tempting" : "always useful"));
    o.push(R("f", "Naładowany telefon", "A charged phone", "masz w nim cały plan", "it holds the plan for the day"));
    o.push(R("g", "Trochę gotówki", "Some cash", "nie wszędzie zapłacisz kartą", "not every place takes cards"));
    return o;
  };
  const IK = (c) => {
    const ch = '<path d="M9 23h15a5.5 5.5 0 0 0 .6-11A8 8 0 0 0 9.300 11 6 6 0 0 0 9 23Z" fill="#9fb3a6"/>', k = (x, f) => '<path d="'.concat(x, '" stroke="').concat(f, '" stroke-width="2.4" stroke-linecap="round" fill="none"/>');
    let s = ch;
    if (c == null) s = ch;
    else if (c <= 1) s = '<circle cx="16" cy="16" r="7" fill="#e0862f"/>' + k("M16 3v3M16 26v3M3 16h3M26 16h3M7 7l2 2M23 23l2 2M25 7l-2 2M9 23l-2 2", "#e0862f");
    else if (c === 2) s = '<circle cx="21" cy="11" r="6" fill="#e0862f"/>' + ch;
    else if (c >= 95) s = ch + '<path d="M17 19l-5 7h4l-2 5 6-8h-4l2-4Z" fill="#c42a27"/>';
    else if (c >= 71 && c <= 77 || c === 85 || c === 86) s = ch + '<g fill="#1f5fa8"><circle cx="11" cy="28" r="1.700"/><circle cx="17" cy="29" r="1.700"/><circle cx="23" cy="28" r="1.700"/></g>';
    else if (c >= 51) s = ch + k("M11 26l-1 4M17 26l-1 4M23 26l-1 4", "#1f5fa8");
    return '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">'.concat(s, "</svg>");
  };
  const zn = (q) => q.d + "/" + q.m, ptak = (q) => cz(KL, {})[zn(q)] || {};
  const html = (q) => {
    const l = t(), D = dane(q), w = D.s === "ok" ? skrot(D.h, q.od, q.kon) : null, o = lista(q, w), p = ptak(q);
    let h = "";
    if (w) {
      const kr = Math.ceil(w.g.length / 7), mz = q.s.filter((s) => s.st !== 2 && s.out && s.a0 != null && w.mokre.some((x) => x * 60 < s.e0 && x * 60 + 60 > s.a0)).map((s) => s.n[i()]);
      h += "<h3>".concat(l.pg, '</h3><div class="ph">').concat(w.g.filter((x, j) => j % kr === 0).map((x) => "<span><small>".concat(x, ":00</small>").concat(IK(D.h[4][24 + x]), "<b>").concat(Math.round(L(D.h[0][24 + x])), "°</b></span>")).join(""), '</div><p class="pp"><b>').concat(l.bedzie(w.min, w.max), ", ").concat(w.mokre.length ? (w.snieg ? l.snieg : l.pada)(hm(w.mokre[0] * 60)) : l.such, ".</b>").concat(w.noc && !w.mokre.length ? " " + l.noc : "").concat(mz.length ? " " + e(l.wdes(mz.join(", "))) : "", "</p>").concat(w.burza ? '<p class="gu">'.concat(l.burz, "</p>") : "", '<p class="px">').concat(l.st(new Date(D.t).toLocaleString(P.S().lang, { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })), " ").concat(l.zr, ': <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a>, CC BY 4.0</p>');
    }
    const nb = w ? "" : '<p class="px">'.concat(l[D.s], "</p>");
    return '<div class="pk"><h3>'.concat(l.h, '</h3><p class="pi">').concat(l.mam(o.filter((x) => p[x.id]).length, o.length), "</p>").concat(nb, "<ul>").concat(o.map((x) => '<li><button type="button" data-pk="'.concat(x.id, '" aria-pressed="').concat(!!p[x.id], '"><i aria-hidden="true">').concat(p[x.id] ? "✓" : "", "</i><span><b>").concat(e(x.n[i()]), "</b><small>").concat(e(x.p[i()]), "</small></span></button></li>")).join(""), "</ul></div>").replace('<div class="pk">', '<div class="pk">' + h);
  };
  const klik = (x, q) => {
    const b = x.target.closest("[data-pk]");
    if (!b) return false;
    const a = cz(KL, {}), k = zn(q), p = a[k] || {};
    if (p[b.dataset.pk]) delete p[b.dataset.pk];
    else p[b.dataset.pk] = 1;
    delete a[k];
    a[k] = p;
    Object.keys(a).slice(0, -6).forEach((y) => delete a[y]);
    zp(KL, a);
    return b.dataset.pk;
  };
  const tekst = (q) => {
    const D = dane(q), w = D.s === "ok" ? skrot(D.h, q.od, q.kon) : null;
    return "".concat(t().h, ":\n").concat(lista(q, w).map((x) => "- ".concat(x.n[i()], " (").concat(x.p[i()], ")")).join("\n"));
  };
  const teraz = (q, kon) => {
    const D = dane(q);
    if (D.s !== "ok") return "";
    const n = /* @__PURE__ */ new Date();
    if (ymd(n) !== q.d) return "";
    const m = n.getHours() * 60 + n.getMinutes(), w = skrot(D.h, m, Math.max(m + 1, kon)), x = D.h[0][24 + n.getHours()];
    if (x == null) return "";
    return "".concat(IK(D.h[4][24 + n.getHours()]), "<span>").concat(t().teraz(Math.round(x)), ", ").concat(!w.mokre.length ? t().sd : w.mokre[0] === n.getHours() ? t().pt : t().po(hm(w.mokre[0] * 60)), "</span>");
  };
  return { html, klik, tekst, teraz };
})();

;{
  const $ = (i2) => document.getElementById(i2), P = window.PNW, T = [
    { cz: "Czas", sk: "Składniki", jk: "Ruszacie", zp: "Zamknij pasek", b: "Gotowe, ruszamy!", go: "Gotowe!", gdz: "Gdzie będziecie", kro: "Plan krok po kroku", h: "Twój przepis", tr: "Trasa", jak1: "Jak to zrobić", wyj: "Co z tego wyjdzie", kg: "Zmień dzień albo godzinę", od0: "od", cz1: { auto: "autem", rower: "rowerem", pieszo: "pieszo", bus: "komunikacją" }, wr0: (h) => "Powrót o ".concat(h, "."), odk: (n) => n + (n === 1 ? " odkrycie" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? " odkrycia" : " odkryć"), czs: ["porcja ruchu", "coś smacznego", "chwila odpoczynku"], i0: " i ", osk: "Gotowe, pokaż przepis", rpo: "Rysunek poglądowy: miejsca leżą względem siebie tak jak naprawdę, ale to nie są drogi.", ki: "Kiedy", oz: "Początek", dro: "Droga", dzg: (k) => "około ".concat(k, " km"), mc: (n) => n + (n === 1 ? " miejsce" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? " miejsca" : " miejsc"), zob: ", jest też coś do jedzenia", cza: "Pogoda i co zabrać", jec: { auto: "Autem", rower: "Rowerem", pieszo: "Pieszo", bus: "Komunikacją" }, pro: "Prowadź", za0: "Zamknięte albo nie o tej porze", za1: "Godzin nie znamy, sprawdź: ", za2: "Pogodę i godziny otwarcia tuż przed wyjazdem.", za3: "Rozkład jazdy w obie strony.", ob: "Co jeszcze w pobliżu?", ob1: "To tylko podpowiedzi. Nic nie dojdzie samo.", ob2: ["Na obiad", "Do zobaczenia", "Coś słodkiego"], od: (a, b) => "".concat(a, " od: ").concat(b), dod: "Dodaj", dd: (x) => "".concat(x, ": jest w przepisie."), pus: "Wybierz pierwsze miejsce, a przepis sam się policzy.", zmi: "Zmień", dom: "Dodaj miejsce", w: "Wyślij", d: "Drukuj", z: "Zamknij", a: "Zadania i legendy", st: "Start", ko: "Powrót", g: ["Miejsce", "Ruch", "Kuchnia"], za: "Zadanie:", uw: "Sprawdź przed wyjazdem", tel: "Tel.", ok: "Skopiowane. Wklej w wiadomości.", nie: "Nie udało się skopiować. Zrób zrzut ekranu.", nk: "Tej trasy nikt od nas jeszcze nie przejechał. Godziny są przybliżone.", dr: { p: "pieszo", a: "autem", r: "rowerem", t: "komunikacją" }, st2: (n) => n + (n === 1 ? " przystanek" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? " przystanki" : " przystanków") },
    { zp: "Close the bar", cz: "Time", sk: "Ingredients", jk: "Getting there", b: "Ready, let’s go!", go: "Ready!", gdz: "Where you will be", kro: "The plan step by step", h: "Your recipe", tr: "Route", jak1: "How to do it", wyj: "What comes out", kg: "Change the day or time", od0: "from", cz1: { auto: "by car", rower: "by bike", pieszo: "on foot", bus: "by public transport" }, wr0: (h) => "Back at ".concat(h, "."), odk: (n) => n + (n === 1 ? " discovery" : " discoveries"), czs: ["a portion of movement", "something tasty", "a moment of rest"], i0: " and ", osk: "Done, show the recipe", rpo: "A simple sketch: the places are where they really are, but the lines are not roads.", ki: "When", oz: "Start time", dro: "Distance", dzg: (k) => "about ".concat(k, " km"), mc: (n) => n + (n === 1 ? " place" : " places"), zob: ", food included", cza: "Weather and what to pack", jec: { auto: "By car", rower: "By bike", pieszo: "On foot", bus: "By public transport" }, pro: "Directions", za0: "Closed or outside opening hours", za1: "We do not know the hours, please check: ", za2: "Weather and opening hours just before you go.", za3: "Timetables both ways.", ob: "What else is nearby?", ob1: "These are only ideas. Nothing is added on its own.", ob2: ["For lunch", "To see", "Something sweet"], od: (a, b) => "".concat(a, " from: ").concat(b), dod: "Add", dd: (x) => "".concat(x, ": added to your recipe."), pus: "Pick the first place and the recipe will work itself out.", zmi: "Change", dom: "Add a place", w: "Send", d: "Print", z: "Close", a: "Tasks and legends", st: "Start", ko: "Back", g: ["Place", "Movement", "Food"], za: "Task:", uw: "Check before you go", tel: "Tel.", ok: "Copied. Paste it into a message.", nie: "Could not copy. Take a screenshot instead.", nk: "None of us has travelled this route yet. The times are approximate.", dr: { p: "on foot", a: "by car", r: "by bike", t: "by public transport" }, st2: (n) => n + (n === 1 ? " stop" : " stops") }
  ];
  const i = () => +(P.S().lang === "en"), t = () => T[i()], e = P.esc, big = (s) => s[0].toUpperCase() + s.slice(1);
  let wr = null;
  const plec = () => {
    const p = $("gpl");
    if (p) {
      const f = document.activeElement && document.activeElement.dataset.pk;
      p.innerHTML = POGODA.html(P.migawka());
      if (f && p.querySelector('[data-pk="'.concat(f, '"]'))) p.querySelector('[data-pk="'.concat(f, '"]')).focus({ preventScroll: true });
    }
  };
  const szkic = (A, opis) => {
    const k = Math.cos(A[0][1] * Math.PI / 180), X = A.map((a) => a[0] * k), Y = A.map((a) => -a[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), z = Math.min(270 / (x1 - x0 || 1e-6), 170 / (y1 - y0 || 1e-6)), Q = X.map((x, i2) => [170 + (x - (x0 + x1) / 2) * z, 115 + (Y[i2] - (y0 + y1) / 2) * z]), f = (q) => q.map((v) => v.toFixed(1)).join(" ");
    for (let t2 = 0; t2 < 40; t2++) for (let i2 = 0; i2 < Q.length; i2++) for (let j = i2 + 1; j < Q.length; j++) {
      const a = Q[i2], b = Q[j], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 0.1;
      if (d < 30) {
        const u = (30 - d) / 2, vx = (a[0] - b[0] || 0.1) / d * u, vy = (a[1] - b[1]) / d * u;
        a[0] += vx;
        a[1] += vy;
        b[0] -= vx;
        b[1] -= vy;
      }
    }
    Q.forEach((q) => {
      q[0] = Math.max(18, Math.min(322, q[0]));
      q[1] = Math.max(18, Math.min(212, q[1]));
    });
    return '<svg viewBox="0 0 340 230" role="img" aria-label="'.concat(opis, '"><rect width="340" height="230" fill="#21503d"/><path d="M').concat(Q.concat([Q[0]]).map(f).join("L"), '" fill="none" stroke="#e9573f" stroke-width="4" stroke-linejoin="round" stroke-dasharray="1 9" stroke-linecap="round"/>').concat(Q.map((q, i2) => '<g transform="translate('.concat(f(q), ')"><circle r="').concat(i2 ? 13 : 9, '" fill="').concat(i2 ? "#c42a27" : "#fffdf6", '" stroke="').concat(i2 ? "#fffdf6" : "#17402f", '" stroke-width="').concat(i2 ? 2 : 4, '"/>').concat(i2 ? '<text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">'.concat(i2, "</text>") : "", "</g>")).join(""), "</svg>");
  };
  const rys = () => {
    const g = P.gotowy(), l = t(), n = i(), r = g.r, mg = P.migawka(), mz = (N) => {
      const s = mg.s.find((s2) => s2.n[n] === N);
      return s && s.p != null && window.KOLEK ? KOLEK.mocny(s.n[0], mg.geo[s.p]) : "";
    };
    const pusty = !g.s.length, km = g.km < 10 ? Math.max(1, Math.round(g.km)) : Math.round(g.km / 5) * 5, je = g.s.some((s) => SKOKI.posilek(s.id)), wsp = g.s.map((s, k) => {
      const q = s.g && s.g.split(",");
      return q && [s.n, +q[1], +q[0]];
    }).filter(Boolean), dz = /* @__PURE__ */ new Date(), mi = new Date(dz - dz.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), TR = { auto: "driving", rower: "bicycling", pieszo: "walking", bus: "transit" }[g.jak];
    const s0 = String(mg.geo[0]).split(",").map(Number), dal = wsp.length === g.s.length && wsp.some((a) => Math.hypot((a[1] - s0[1]) * 0.63, a[2] - s0[0]) * 111.3 > 4), st = mg.geo[0], ob = SKOKI.obok(wsp.length ? wsp : [[g.start, +String(st).split(",")[1], +String(st).split(",")[0]]], g.s.map((s) => s.id), g.jak === "pieszo"), nz = g.s.filter((s) => s.nz).map((s) => s.n), zl = g.s.filter((s) => s.u.length);
    const IL = (k) => g.s.filter((s) => (s.k || "x") === k).length, cs = [IL("o") + IL("x") ? l.odk(IL("o") + IL("x")) : "", IL("r") ? l.czs[0] : "", IL("z") ? l.czs[1] : "", IL("w") ? l.czs[2] : ""].filter(Boolean), wy = cs.length > 1 ? cs.slice(0, -1).join(", ") + l.i0 + cs[cs.length - 1] : cs[0] || "";
    $("gob").innerHTML = '<div class="gbe" aria-hidden="true"'.concat(pusty ? " hidden" : "", "><i></i><span>").concat(l.go, '</span></div><p class="gl">').concat(l.h, '</p><div class="nts"><h2 id="goh">').concat(e(g.prz ? g.n : P.C().nazwa[n] + " " + l.cz1[g.jak]), '</h2><p class="gd">').concat(e(big(g.data))).concat(pusty ? "" : "<br><b>".concat(g.od, "–").concat(g.koniec, "</b>"), '</p>\n<details class="gki0"').concat(pusty ? " open" : "", "><summary>").concat(l.kg, '</summary><div class="gki"><label>').concat(l.ki, '<input type="date" id="gkd" min="').concat(mi, '" value="').concat(g.dt, '"></label>').concat(g.prz ? "" : "<label>".concat(l.oz, '<input type="time" id="gkt" step="300" value="').concat(("0" + g.od).slice(-5), '"></label>'), "</div></details>\n<h3>").concat(l.sk, '</h3><ul class="gsk">').concat(pusty ? "<li>".concat(l.pus, "</li>") : "<li>".concat(l.mc(g.s.length)).concat(je ? l.zob : "", "</li>"), "<li>").concat(l.jec[g.jak]).concat(pusty || !g.km ? "" : ", " + l.dzg(km), "</li>").concat(pusty ? "" : "<li>".concat(g.czas, "</li>"), "</ul>").concat(pusty ? "" : '<div id="gpl"></div>', '\n<div id="gkr"><h3>').concat(l.jak1, '</h3><ol class="gs"><li class="gk"><time>').concat(g.od, "</time><div>").concat(l.st, ": ").concat(e(g.start), "</div></li>").concat(g.s.map((s, k) => '<li class="gp '.concat(s.k, '"><time>').concat(s.o, '</time><details><summary><span class="gn ').concat(s.k, '">').concat(k + 1, '</span><span class="gsn"><b>').concat(e(s.n), "</b><small>").concat(s.ile, "</small>").concat(mz(s.n) ? '<small class="mzb">★ '.concat(mz(s.n), "</small>") : "").concat(s.u.length ? '<small class="gu">'.concat(e(big(s.u.join(", "))), "</small>") : "", '</span></summary><div class="gj"><span>').concat(s.w, " min ").concat(l.dr[s.j], "</span>").concat(s.g ? '<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode='.concat(TR, "&destination=").concat(s.g, '">').concat(l.pro, "</a>") : "", "</div>").concat(s.d ? "<p>".concat(e(s.d), "</p>") : "").concat(s.z ? '<p class="gz"><b>'.concat(l.za, "</b> ").concat(e(s.z), "</p>") : "").concat(s.t ? "<p>".concat(l.tel, ' <a href="tel:').concat(e(s.t.replace(/[^+\d]/g, "")), '">').concat(e(s.t), "</a></p>") : "", "</details></li>")).join("")).concat(pusty ? "" : '<li class="gk"><time>'.concat(g.koniec, "</time><div>").concat(l.ko, ": ").concat(e(g.start), "</div></li>"), "</ol></div>\n").concat(pusty ? "" : "<h3>".concat(l.wyj, "</h3>").concat(r ? '<ul class="gt">'.concat(r.t.map((x, k) => '<li class="g'.concat(k, '"><b>').concat(l.g[k], "</b>").concat(e(x[n]), "</li>")).join(""), "</ul>") : '<p class="gwy">'.concat(e(big(wy)), ".</p>"), '<p class="gwy">').concat(l.wr0(g.koniec), "</p>"), "</div>\n").concat(pusty ? "" : '<div class="nts nt2"><h3>'.concat(l.tr, '</h3><div class="gm">').concat(dal ? szkic([[s0[1], s0[0]]].concat(wsp.map((a) => [a[1], a[2]])), l.rpo) : g.mapa, "</div>").concat(dal ? '<p class="gx">'.concat(l.rpo, "</p>") : "", "</div>"), '\n<p id="gdm" role="status">').concat(e(kom), '</p><div class="nts nt2">').concat(pusty ? "" : "<section><h3>".concat(l.uw, '</h3><ul class="gc">').concat(zl.map((s) => "<li><b>".concat(e(s.n), ":</b> ").concat(e(s.u.join(", ")), "</li>")).join("")).concat(r ? r.u.map((u) => "<li>".concat(e(u[n]), "</li>")).join("") : "").concat(nz.length ? "<li>".concat(l.za1).concat(e(nz.join(", ")), ".</li>") : "", "<li>").concat(l.za2, "</li>").concat(g.jak === "bus" ? "<li>".concat(l.za3, "</li>") : "", "</ul>").concat(r ? '<p class="gx">'.concat(r.ok ? r.ok[n] : l.nk, "</p>") : "", "</section>")).concat(ob.length ? '<section class="gob2"><h3>'.concat(l.ob, '</h3><p class="gx">').concat(l.ob1, "</p><ul>").concat(ob.map((o) => "<li><div><small>".concat(l.ob2[o.typ], "</small><b>").concat(e(o.n), "</b><small>").concat(e(l.od(o.ile, o.od)), '</small></div><button type="button" data-gd="').concat(e(o.id), '" data-gn="').concat(e(o.n), '" aria-label="').concat(l.dod, ": ").concat(e(o.n), '">').concat(l.dod, "</button></li>")).join(""), "</ul></section>") : "", '<p class="gx">© OpenStreetMap contributors').concat(ob.length ? ", © Overture Maps Foundation" : "", "</p></div>");
    plec();
    $("gow").textContent = l.w;
    $("god").textContent = l.d;
    $("goz").textContent = l.z;
    $("goa").textContent = l.a;
    $("gzm").textContent = l.zmi;
    $("gdo").textContent = l.dom;
    $("gom").textContent = "";
    ["gow", "god", "goa"].forEach((x) => {
      $(x).hidden = pusty;
    });
    $("gorb").hidden = pusty;
  };
  let kom = "";
  const znow = () => {
    const D = () => [...$("gob").querySelectorAll("details")], o = D().map((d) => d.open), y = $("got").scrollTop;
    rys();
    if (o[0] && D()[0]) D()[0].open = true;
    $("got").scrollTop = y;
  };
  const otw = () => {
    if (!P.S().items.length && !P.S().sam) return;
    kom = "";
    wr = document.activeElement;
    rys();
    $("got").hidden = false;
    DZWIEK.gra("gotowe");
    document.body.style.overflow = "hidden";
    document.body.classList.add("gdr");
    $("got").scrollTop = 0;
    $("goh").tabIndex = -1;
    $("goh").focus({ preventScroll: true });
  };
  const zam = () => {
    $("got").hidden = true;
    document.body.style.overflow = "";
    document.body.classList.remove("gdr");
    if (wr && wr.isConnected) wr.focus();
    else $("gop").focus();
  };
  const tekst = () => {
    const g = P.gotowy(), l = t(), n = i(), r = g.r;
    return "".concat(g.n, "\n").concat(big(g.data), ", ").concat(g.od, "–").concat(g.koniec, " (").concat(g.czas, ")\n\n") + g.s.map((s, k) => "".concat(s.o, " ").concat(s.n, " (").concat(s.ile, ")").concat(s.z ? "\n   ".concat(l.za, " ").concat(s.z) : "")).join("\n") + "\n".concat(g.koniec, " ").concat(l.ko, "\n\n").concat(POGODA.tekst(P.migawka())) + (r ? "\n\n".concat(r.t.map((x, k) => "".concat(l.g[k], ": ").concat(x[n])).join("\n"), "\n\n").concat(l.uw, ":\n").concat(r.u.map((u) => "- " + u[n]).join("\n")) : "") + "\n\n".concat(n ? "Recipe for Adventure" : "Przepis na wyprawę", ": ").concat(window.LINKPLANU && P.S().items.length ? window.LINKPLANU() : "https://przepisnawyprawe.github.io/przepisnawyprawe/");
  };
  const kop = (x) => {
    const z = () => {
      const a = document.createElement("textarea");
      a.value = x;
      $("got").appendChild(a);
      a.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (q) {
      }
      a.remove();
      $("gom").textContent = ok ? t().ok : t().nie;
    };
    try {
      navigator.clipboard.writeText(x).then(() => {
        $("gom").textContent = t().ok;
      }, z);
    } catch (q) {
      z();
    }
  };
  $("gow").onclick = () => {
    const x = tekst();
    if (navigator.share) navigator.share({ text: x }).catch((q) => {
      if (q.name !== "AbortError") kop(x);
    });
    else kop(x);
  };
  $("god").onclick = () => print();
  addEventListener("beforeprint", () => {
    $("gob").querySelectorAll(".gs details").forEach((k) => {
      k.open = true;
    });
  });
  const naPlan = (q) => {
    zam();
    IDZ("r", "plan");
    ZMIANA(1);
    const x = $(q);
    if (!x || !x.offsetParent) return;
    if (q === "ust") scrollTo(0, 0);
    else x.scrollIntoView({ block: "start" });
  };
  $("gzm").onclick = () => naPlan("ust");
  $("gdo").onclick = () => naPlan("list");
  $("goz").onclick = zam;
  $("goa").onclick = () => {
    zam();
    $("ago").click();
    DZWIEK.gra("ruszamy");
  };
  $("gop").onclick = otw;
  window.RUSZAMY = () => {
    const d = document.querySelector("#duz [data-du=z]");
    if (d) d.click();
    otw();
  };
  $("got").onkeydown = (q) => {
    if (q.key === "Escape") zam();
    if (q.key === "Tab") {
      const f = [...$("got").querySelectorAll("a,button")], a = document.activeElement;
      if (q.shiftKey && (a === f[0] || a === $("goh"))) {
        q.preventDefault();
        f[f.length - 1].focus();
      } else if (!q.shiftKey && a === f[f.length - 1]) {
        q.preventDefault();
        f[0].focus();
      }
    }
  };
  addEventListener("pnw-gotowy", otw);
  addEventListener("pnw-pogoda", () => {
    if (!$("got").hidden) plec();
  });
  $("gob").onclick = (x) => {
    const b = x.target.closest("[data-gd]");
    if (b) {
      P.przepis({}, [b.dataset.gd], 1);
      kom = t().dd(b.dataset.gn);
      znow();
      const m = $("gdm");
      m.tabIndex = -1;
      m.focus({ preventScroll: true });
      m.scrollIntoView({ block: "center" });
      return;
    }
    if (POGODA.klik(x, P.migawka())) plec();
  };
  $("gob").onchange = (x) => {
    const q = x.target, v = q.value;
    if (q.id === "gkd") {
      if (!/^20\d\d-\d\d-\d\d$/.test(v) || v < q.min) {
        q.value = P.S().date;
        return;
      }
      P.kiedy(v, "");
    } else if (q.id === "gkt") {
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) {
        return;
      }
      P.kiedy("", v);
    } else return;
    const i2 = q.id;
    kom = "";
    znow();
    const f = $(i2);
    if (f) f.focus({ preventScroll: true });
  };
  let pas = false, byloP = null;
  const klasP = () => {
    document.body.classList.toggle("pas", pas);
    $("gox").hidden = !pas;
  };
  window.PASEK = { jest: () => pas, pokaz: () => {
    if (P.stanP().moj && P.S().items.length) {
      pas = true;
      klasP();
    }
  }, zamknij: () => {
    pas = false;
    klasP();
  } };
  $("gox").onclick = () => PASEK.zamknij();
  $("gos").onclick = otw;
  const podpis = () => {
    const n = P.S().items.length, b = $("gop"), s0 = P.S(), bp = byloP;
    byloP = { m: s0.miasto, n, z: s0.prz };
    $("gos").textContent = t().osk;
    $("gos").hidden = !n;
    $("gox").setAttribute("aria-label", t().zp);
    if (!n || !P.stanP().moj) pas = false;
    else if (bp && (bp.m === s0.miasto && n > bp.n || s0.prz && s0.prz !== bp.z)) pas = true;
    klasP();
    b.textContent = t().b;
    b.hidden = !n;
    if (n) {
      const g = P.gotowy(), s = document.createElement("small");
      s.textContent = "".concat(t().st2(g.s.length).trim(), ", ").concat(g.od, "–").concat(g.koniec);
      b.appendChild(s);
    }
    document.body.classList.toggle("gjest", !!n);
    document.body.classList.toggle("moj", !!n && P.stanP().moj);
  };
  addEventListener("pnw-plan", podpis);
  $("lang").addEventListener("click", podpis);
  podpis();
}

;{
  const $ = (i2) => document.getElementById(i2), P = window.PNW, KEY = "pnw-wyprawa-1", e = P.esc, i = () => +(P.S().lang === "en");
  const T = [
    {
      rusz: "Ruszamy!",
      pocz: "Zrób pocztówkę z tego dnia",
      zast: "Masz już wyprawę w drodze. Zacząć nową?",
      tyt: "Wyprawa",
      zwin: "Zwiń",
      wroc: (n) => "Wróć do wyprawy: " + n,
      usx: "Usuń wyprawę z planu",
      usn: "Wyprawa usunięta z planu.",
      usc: "Cofnij",
      gar: (a, b) => "".concat(a, " z ").concat(b, " ").concat(b === 1 ? "składnika" : "składników", " w garze przygody"),
      pusty: "Gar przygody czeka na pierwszy składnik",
      dr: { p: "pieszo", a: "autem", r: "rowerem", t: "komunikacją" },
      wdr: "W drodze",
      tu: "Jesteście tutaj",
      po: "Droga powrotna",
      bed: (x) => "Będziecie około ".concat(x),
      nam: "Jesteśmy na miejscu",
      prow: "Prowadź",
      rob: (x) => "Ruszacie dalej o ".concat(x),
      rpo: (x) => "Ruszacie z powrotem o ".concat(x),
      juz: "Możecie ruszać dalej, kiedy będziecie gotowi.",
      cza: (x) => "Czas na to miejsce: ".concat(x),
      otw: (x) => "Otwierają o ".concat(x, "."),
      zamk: (x) => "Uwaga, zamykają o ".concat(x, "."),
      zad: "Zadanie",
      his: "Historia tego miejsca",
      zro: "Zrobione, do gara!",
      pom: "Pomiń ten przystanek",
      cof: "Cofnij",
      pot: "Potem",
      nast: (n, h) => "".concat(n, ", około ").concat(h),
      wpo: (h) => "powrót około ".concat(h),
      map: "Mapka",
      odc: "Ten odcinek",
      cal: "Cała trasa",
      powr: (h) => "Powrót około ".concat(h, "."),
      zap: (x) => "Macie ".concat(x, " zapasu."),
      sp: (x) => "Macie ".concat(x, " mniej, niż zakładał plan"),
      sp2: "Nic nie szkodzi. Co wolicie?",
      skr: (n, m) => "Skrócić: ".concat(n, ", zostanie ").concat(m),
      skrw: "Skrócić każdy przystanek po trochu",
      omi: (n) => "Pominąć: ".concat(n),
      poz: (h) => "Wrócić później, około ".concat(h),
      ods: "Godziny liczymy od teraz.",
      pl: "Co zabrać",
      cp: "Cały przepis",
      naj: "Najpierw to",
      omin: "Pomiń",
      przy: "Przywróć",
      omn: "pominięte",
      dor: "Dorzuć swój składnik",
      dorn: "Co dorzucacie?",
      dorh: "np. lody, plac zabaw, drzemka",
      doj: "Dorzuć",
      kon: "Zakończ wyprawę",
      kon2: "Na pewno kończymy?",
      dom: "Jesteśmy z powrotem",
      start: "Start",
      got: "Danie gotowe!",
      got2: (n) => "Ugotowaliście: ".concat(n),
      ile: (n, km2, t2) => "".concat(n, " ").concat(n === 1 ? "składnik" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? "składniki" : "składników", ", ").concat(km2, ", ").concat(t2),
      qu: "Quiz przy stole",
      odp: "Pokaż odpowiedź",
      wys: "Wyślij znajomym",
      zam: "Zamknij",
      nic: "Tym razem gar został pusty. Przepis czeka na inny dzień.",
      sko: "Skopiowane. Wklej w wiadomości.",
      nie: "Nie udało się skopiować. Zrób zrzut ekranu.",
      hist: "Ugotowane wyprawy",
      nap: "Ugotowaliśmy wyprawę",
      zd: { o: "Znajdźcie szczegół, którego nikt inny nie zauważył.", r: "Kto wymyśli najśmieszniejszy sposób przejścia dziesięciu kroków?", w: "Zamknijcie oczy na pół minuty. Ile dźwięków słyszycie?", z: "Każdy opisuje smak jednym słowem. Słowa nie mogą się powtórzyć." }
    },
    {
      rusz: "Start the trip!",
      pocz: "Make a postcard from today",
      zast: "You already have a trip under way. Start a new one?",
      tyt: "Trip",
      zwin: "Minimise",
      wroc: (n) => "Back to the trip: " + n,
      usx: "Remove the trip from the plan",
      usn: "Trip removed from the plan.",
      usc: "Undo",
      gar: (a, b) => "".concat(a, " of ").concat(b, " ingredients in the adventure pot"),
      pusty: "The adventure pot is waiting for its first ingredient",
      dr: { p: "on foot", a: "by car", r: "by bike", t: "by public transport" },
      wdr: "On the way",
      tu: "You are here",
      po: "The way back",
      bed: (x) => "You will be there around ".concat(x),
      nam: "We are here",
      prow: "Directions",
      rob: (x) => "Move on at ".concat(x),
      rpo: (x) => "Head back at ".concat(x),
      juz: "Move on whenever you are ready.",
      cza: (x) => "Time for this place: ".concat(x),
      otw: (x) => "Opens at ".concat(x, "."),
      zamk: (x) => "Note: it closes at ".concat(x, "."),
      zad: "Task",
      his: "The story of this place",
      zro: "Done, into the pot!",
      pom: "Skip this stop",
      cof: "Undo",
      pot: "Next",
      nast: (n, h) => "".concat(n, ", around ").concat(h),
      wpo: (h) => "back around ".concat(h),
      map: "Map",
      odc: "This leg",
      cal: "Whole route",
      powr: (h) => "Back around ".concat(h, "."),
      zap: (x) => "You have ".concat(x, " to spare."),
      sp: (x) => "You have ".concat(x, " less than planned"),
      sp2: "No problem. What would you prefer?",
      skr: (n, m) => "Shorten: ".concat(n, ", leaving ").concat(m),
      skrw: "Shorten every stop a little",
      omi: (n) => "Skip: ".concat(n),
      poz: (h) => "Get back later, around ".concat(h),
      ods: "Times are counted from now.",
      pl: "What to take",
      cp: "The whole recipe",
      naj: "Do this first",
      omin: "Skip",
      przy: "Put back",
      omn: "skipped",
      dor: "Add your own ingredient",
      dorn: "What are you adding?",
      dorh: "e.g. ice cream, a playground, a nap",
      doj: "Add",
      kon: "End the trip",
      kon2: "Really end it?",
      dom: "We are back",
      start: "Start",
      got: "Dish ready!",
      got2: (n) => "You cooked: ".concat(n),
      ile: (n, km2, t2) => "".concat(n, " ").concat(n === 1 ? "ingredient" : "ingredients", ", ").concat(km2, ", ").concat(t2),
      qu: "Quiz at the table",
      odp: "Show the answer",
      wys: "Send to friends",
      zam: "Close",
      nic: "The pot stayed empty this time. The recipe will wait for another day.",
      sko: "Copied. Paste it into a message.",
      nie: "Could not copy. Take a screenshot instead.",
      hist: "Trips you have cooked",
      nap: "We cooked a trip",
      zd: { o: "Find a detail nobody else has noticed.", r: "Who can invent the funniest way to take ten steps?", w: "Close your eyes for half a minute. How many sounds do you hear?", z: "Everyone describes the taste in one word. No repeats." }
    }
  ];
  const t = () => T[i()];
  let Q = null, caly = false, spada = null, pewne = false, otwarte = {}, ost = "", mins = 30;
  try {
    const q = JSON.parse(localStorage.getItem(KEY));
    if (q && q.v === 1 && Array.isArray(q.s)) Q = q;
  } catch (x) {
  }
  const zapisz = () => {
    try {
      if (Q) localStorage.setItem(KEY, JSON.stringify(Q));
      else localStorage.removeItem(KEY);
    } catch (x) {
    }
  };
  const teraz = () => (Date.now() - Q.d0) / 6e4, hm = (m) => {
    m = (Math.round(m) % 1440 + 1440) % 1440;
    return String(m / 60 | 0).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  }, ok5 = (m) => hm(Math.round(m / 5) * 5), du = (m) => {
    m = Math.max(0, Math.round(m));
    const h = m / 60 | 0, r = m % 60;
    return [h && h + " h", (r || !h) && r + " min"].filter(Boolean).join(" ");
  };
  const km = (m) => (m / 1e3).toFixed(m < 9950 ? 1 : 0).replace(".", i() ? "." : ",") + " km", naz = (s) => s.n[i()], akt = () => Q.s.find((s) => s.k === Q.k), reszta = () => Q.s.filter((s) => !s.st && s.k !== Q.k);
  const W = (a, b) => b == null || a === b ? 0 : Q.W[a][b];
  const prog = (q = Q) => {
    const now = teraz(), o = {};
    let c = now, p = q.g, l = [];
    const wej = (s, x) => q.dzis && s.h && x < s.h[0] ? s.h[0] : x;
    const dod = (s) => {
      c += W(p, s.p);
      if (s.p != null) p = s.p;
      c = wej(s, c);
      o[s.k] = { a: c, e: c + s.m };
      c += s.m;
    };
    const a = q.s.find((s) => s.k === q.k);
    if (q.f === "tu") {
      const e0 = wej(a, q.t) + a.m;
      o[a.k] = { a: q.t, e: e0 };
      c = Math.max(now, e0);
      if (a.p != null) p = a.p;
    } else if (q.f === "dr") {
      c = Math.max(now, q.t + W(p, a.p));
      if (a.p != null) p = a.p;
      c = wej(a, c);
      o[a.k] = { a: c, e: c + a.m };
      c += a.m;
    } else if (q.f === "po") return { o, end: Math.max(now, q.t + W(p, 0)) };
    q.s.filter((s) => !s.st && s.k !== q.k).forEach(dod);
    return { o, end: c + W(p, 0) };
  };
  const zam = (s) => Q.dzis && s.h && s.h[1];
  const pamietaj = () => {
    const h = Q.hist || [];
    Q.hist = null;
    h.push(JSON.stringify(Q));
    Q.hist = h.slice(-12);
  };
  const zrob = (f) => {
    pamietaj();
    f();
    pewne = false;
    zapisz();
    rys(1);
  };
  const dalej = () => {
    const n = Q.s.find((s) => !s.st);
    Q.t = teraz();
    if (!n) {
      Q.k = null;
      Q.f = "po";
      return;
    }
    Q.k = n.k;
    Q.f = W(Q.g, n.p) ? "dr" : "tu";
    if (Q.f === "tu") {
      n.a = Q.t;
      dojazd(n.p);
    }
  };
  const dojazd = (p) => {
    if (p == null) return;
    Q.km += Q.D[Q.g][p] || 0;
    Q.g = p;
  };
  const KOL = { o: "#1f5fa8", r: "#c42a27", w: "#23783b", z: "#f6c21c", x: "#7d9a88" };
  const IK = { o: "M-1.500-1.500m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M1.500 1.500L5.500 5.500", r: "M-3-5.500V1.500L-5 2.500V5H5.500V3L.5 1V-5.500Z", w: "M-5 4.500C-6-3 0-6 5.500-5.500C6 1 2 6-3.500 3M-5 5.500L1.500-1.500", z: "M-3.500-5.500V-2a2 2 0 0 0 4 0V-5.500M-1.500 0V6M4-5.500C2-3 2 0 4 .5V6", x: "M0-5.500L1.700-1.700L5.800-1.500L2.600 1.200L3.700 5.200L0 3L-3.700 5.200L-2.600 1.200L-5.800-1.500L-1.700-1.700Z", g: "M-3-2.500C-6.500-3-7-5.500-6-7M3-2.500C6.500-3 7-5.500 6-7M-3-2.500H3L3.800.5L1.700 6H-1.700L-3.800.5ZM-3.500 0L-6.500 1.200M3.500 0L6.500 1.200", m: "M-4-3.500a2 2 0 1 1 2.500-1.500M4-3.500a2 2 0 1 0-2.500-1.500M0-5a5 5 0 1 1 0 10.500a5 5 0 1 1 0-10.500M-1.800-.5v.3M1.800-.5v.3M-1.500 2.800q1.500-1.300 3 0" };
  const kaw = (s, x, y, r, m) => {
    const g = /^(Koziołek|Koziołki) |Wodopój Koziołek/.test(s.n[0]) ? "g" : /^(Miś|Niedźwiad)/.test(s.n[0]) ? "m" : s.r, f = g === "g" ? "#8a5a00" : g === "m" ? "#6b4423" : KOL[s.r] || KOL.x;
    return '<g transform="translate('.concat(x.toFixed(1), " ").concat(y.toFixed(1), ") rotate(").concat(r, ") scale(").concat(m, ')"><ellipse cy="8.500" rx="11" ry="3" fill="#7a3208" opacity=".35"/><circle r="10" fill="').concat(f, '" stroke="#fff" stroke-width="2"/><path d="').concat(IK[g] || IK.x, '" fill="none" stroke="').concat(s.r === "z" && g === "z" ? "#17301f" : "#fff", '" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></g>');
  };
  const plomien = (x, y, k, c, o) => '<path class="wog" style="animation-delay:'.concat(o, 's" transform="translate(').concat(x, " ").concat(y, ") scale(").concat(k, ')" d="M0 0C-15 0-17-13-9-22C-8-16-5-15-4-18C-3-27 3-31 2-39C12-31 17-20 14-9C12-3 7 0 0 0Z" fill="').concat(c, '"/>');
  const garnek = (z, n, para) => {
    const f = n ? z.length / n : 0, cy = 92 - f * 11, rx = 64 + f * 12, ry = 9.5 + f * 4, m = z.length > 12 ? 0.95 : z.length > 7 ? 1.1 : 1.3, W1 = z.map((s, j) => {
      const a = j * 2.399 + 0.6, q = z.length < 2 ? 0 : Math.sqrt((j + 0.5) / z.length) * 0.84;
      return [s, 120 + Math.cos(a) * rx * q, cy - 3 + Math.sin(a) * ry * q * 0.9, j * 47 % 36 - 18];
    }).sort((a, b) => a[2] - b[2]), og = 0.75 + f * 0.45;
    return '<svg viewBox="0 0 240 226" aria-hidden="true"><defs><linearGradient id="wg1" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#8e1f1c"/><stop offset=".22" stop-color="#d63a34"/><stop offset=".5" stop-color="#c42a27"/><stop offset="1" stop-color="#7d1917"/></linearGradient><linearGradient id="wg2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f2a03d"/><stop offset="1" stop-color="#d9701e"/></linearGradient><clipPath id="wgk"><path d="M0 0H240V'.concat(cy, "H").concat(120 + rx, "A").concat(rx, " ").concat(ry, " 0 0 1 ").concat(120 - rx, " ").concat(cy, 'H0Z"/></clipPath></defs>\n<ellipse cx="120" cy="212" rx="96" ry="9" fill="#0b2419" opacity=".5"/><g>').concat(plomien(78, 206, og * 0.9, "#e2571f", 0)).concat(plomien(162, 206, og * 0.9, "#e2571f", 0.35)).concat(plomien(103, 206, og * 1.1, "#ee7d22", 0.2)).concat(plomien(139, 206, og * 1.05, "#ee7d22", 0.5)).concat(plomien(120, 206, og * 1.15, "#f6c21c", 0.1)).concat(plomien(91, 206, og * 0.6, "#f6c21c", 0.4)).concat(plomien(150, 206, og * 0.6, "#f6c21c", 0.25), '</g>\n<g stroke="#4a2c14" stroke-width="2"><rect x="58" y="200" width="124" height="12" rx="6" fill="#8a5a33" transform="rotate(5 120 206)"/><rect x="58" y="200" width="124" height="12" rx="6" fill="#a26c3f" transform="rotate(-5 120 206)"/></g><circle cx="61" cy="211" r="4" fill="#e2b98a"/><circle cx="179" cy="211" r="4" fill="#e2b98a"/>\n<path d="M36 104C14 100 12 128 37 128M204 104C226 100 228 128 203 128" fill="none" stroke="#2b1210" stroke-width="10" stroke-linecap="round"/><path d="M36 104C14 100 12 128 37 128M204 104C226 100 228 128 203 128" fill="none" stroke="#4b4f52" stroke-width="5.500" stroke-linecap="round"/>\n<path d="M30 84C30 124 34 158 50 176C58 184 182 184 190 176C206 158 210 124 210 84Z" fill="url(#wg1)"/><path d="M46 104C46 132 50 152 58 166" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".38"/><path d="M59 103C59 116 60 124 62 132" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3"/><path d="M50 176C58 184 182 184 190 176L186 180C178 188 62 188 54 180Z" fill="#4d0f0e"/>\n<ellipse cx="120" cy="84" rx="92" ry="22" fill="#fffdf6"/><ellipse cx="120" cy="84" rx="92" ry="22" fill="none" stroke="#2b1210" stroke-width="2.500"/><ellipse cx="120" cy="86" rx="83" ry="17" fill="#5a1513"/><clipPath id="wgw"><ellipse cx="120" cy="86" rx="83" ry="17"/></clipPath><g clip-path="url(#wgw)"><ellipse cx="120" cy="').concat(cy, '" rx="').concat(rx + 8, '" ry="').concat(ry + 3, '" fill="').concat(z.length ? "url(#wg2)" : "#9cc7dd", '"/><ellipse cx="120" cy="').concat(cy, '" rx="').concat(rx - 4, '" ry="').concat(ry - 2, '" fill="none" stroke="#fff" stroke-width="1.500" opacity=".35"/></g>\n').concat(W1.map(([s, x, y, r]) => s.k === spada ? '<g class="wsp">'.concat(kaw(s, x, y, r, m), "</g>") : kaw(s, x, y, r, m)).join(""), '\n<g transform="translate(120 137) scale(.115)"><circle r="262" fill="#fffdf6"/><use href="#emb" xlink:href="#emb"/></g>').concat(z.length ? '<g class="wpa" fill="none" stroke="#fff" stroke-width="'.concat(para ? 5 : 3.5, '" stroke-linecap="round" opacity="').concat(para ? 0.75 : 0.4, '"><path d="M88 58C80 48 96 40 88 26"/><path d="M120 52C112 40 128 32 120 16"/><path d="M152 58C144 48 160 40 152 26"/></g>') : "", "</svg>");
  };
  const podl = (x, y, k) => {
    const b = (MIASTA[Q.mi || P.S().miasto] || {}).baza;
    if (!b) return "";
    const w = (p) => (b[0] + p[0] / 1e5).toFixed(4) + " " + (b[1] + p[1] / 1e5).toFixed(4);
    return ' data-tl="'.concat(b[0] + x / Math.cos(Q.lat * Math.PI / 180) / 1e5, " ").concat(b[1] - y / 1e5, " ").concat(k * 1e5, '" data-tp="').concat(Q.p.map(w).join(" "), '"');
  };
  window.WYPGEO = () => {
    const b = Q && (MIASTA[Q.mi || P.S().miasto] || {}).baza;
    if (!b) return null;
    const w = (p) => [b[0] + p[0] / 1e5, b[1] + p[1] / 1e5], l = [], S = Q.s.filter((s) => s.st !== 2 && s.p != null);
    let a = 0;
    [...S.map((s) => s.p), 0].forEach((c) => {
      if (c === a) return;
      const g = Q.L[a + "-" + c], o = [];
      if (g && g.length > 3) for (let j = 0; j < g.length; j += 2) o.push(w([g[j], g[j + 1]]));
      else o.push(w(Q.p[a]), w(Q.p[c]));
      l.push([o, !(g && g.length > 3)]);
      a = c;
    });
    return { wyp: 1, start: w(Q.p[0]), linie: l, s: S.map((s, j) => {
      const p = w(Q.p[s.p]);
      return { lo: p[0], la: p[1], k: { z: "s", w: "z" }[s.r] || s.r, nr: j + 1, n: s.n[i()], o: "", ok: s.st === 1 };
    }) };
  };
  const mapka = () => {
    const w = 340, h = 200, S = Q.s.filter((s) => s.st !== 2 && s.p != null), c = akt(), cel = Q.f === "po" ? 0 : Q.f === "tu" ? Q.g : c && c.p, skad = Q.f === "tu" ? null : Q.g, K = Math.cos(Q.lat * Math.PI / 180), q = (p) => [p[0] * K, -p[1]], od = [];
    let a = 0;
    for (const s of S) {
      if (s.p !== a) od.push([a, s.p, s.st === 1 || s === c && Q.f === "tu"]);
      a = s.p;
    }
    if (a !== 0) od.push([a, 0, false]);
    const linia = (a2, b) => {
      const l = Q.L[a2 + "-" + b];
      if (l && l.length > 3) {
        const o = [];
        for (let j = 0; j < l.length; j += 2) o.push(q([l[j], l[j + 1]]));
        return o;
      }
      return [q(Q.p[a2]), q(Q.p[b])];
    };
    let R2 = [];
    const nb = Q.f === "tu" && cel != null ? [cel] : [skad, cel].filter((x) => x != null);
    if (!caly && nb.length > 1 && nb[0] !== nb[1]) R2 = linia(nb[0], nb[1]);
    else if (!caly && Q.f === "tu") {
      const n = reszta().find((s) => s.p != null && s.p !== cel);
      R2 = linia(cel, n ? n.p : 0);
    } else {
      od.forEach((o) => R2.push(...linia(o[0], o[1])));
      R2.push(q(Q.p[0]));
    }
    const X = R2.map((p) => p[0]), Yy = R2.map((p) => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Yy), y1 = Math.max(...Yy), k = Math.min((w - 60) / Math.max(x1 - x0, 60), (h - 56) / Math.max(y1 - y0, 60)), f = (p) => [+((p[0] - (x0 + x1) / 2) * k + w / 2).toFixed(1), +((p[1] - (y0 + y1) / 2) * k + h / 2).toFixed(1)], sc = (l) => "M" + l.map((p) => f(p).join(" ")).join("L");
    const ja = f(q(Q.p[Q.f === "tu" && cel != null ? cel : Q.g])), num = (s) => Q.s.filter((x) => x.st !== 2).indexOf(s) + 1;
    return '<svg viewBox="0 0 '.concat(w, " ").concat(h, '"').concat(podl((x0 + x1) / 2, (y0 + y1) / 2, k), ' role="img" aria-label="').concat(e(t().map), '">').concat(od.map(([a2, b, z]) => '<path class="trb" d="'.concat(sc(linia(a2, b)), '" fill="none"/>')).join("")).concat(od.map(([a2, b, z]) => '<path class="'.concat(z ? "trz" : "tr", '" d="').concat(sc(linia(a2, b)), '" fill="none" stroke="').concat(z ? "#a9c4b0" : "#6f9a7d", '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"').concat(Q.L[a2 + "-" + b] ? "" : ' stroke-dasharray="1 8"', "/>")).join("")).concat(Q.f !== "tu" && cel != null && cel !== Q.g ? '<path d="'.concat(sc(linia(Q.g, cel)), '" fill="none" stroke="#17402f" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"').concat(Q.L[Q.g + "-" + cel] ? "" : ' stroke-dasharray="1 10"', "/>") : "", "\n").concat(((p) => '<g><rect x="'.concat(p[0] - 11, '" y="').concat(p[1] - 11, '" width="22" height="22" rx="7" fill="#17402f"/><path d="M').concat(p[0] - 5, " ").concat(p[1] + 5, "V").concat(p[1] - 1, "L").concat(p[0], " ").concat(p[1] - 6, "L").concat(p[0] + 5, " ").concat(p[1] - 1, "V").concat(p[1] + 5, 'Z" fill="#fff"/></g>'))(f(q(Q.p[0])))).concat(S.map((s) => {
      const p = f(q(Q.p[s.p]));
      return '<circle cx="'.concat(p[0], '" cy="').concat(p[1], '" r="12" fill="').concat(s.st === 1 ? "#a9c4b0" : KOL[s.r], '" stroke="#fff" stroke-width="2.5"/><text x="').concat(p[0], '" y="').concat(p[1] + 4.5, '" text-anchor="middle" font-size="13" font-weight="800" fill="').concat(s.r === "z" && s.st !== 1 ? "#17301f" : "#fff", '">').concat(s.st === 1 ? "✓" : num(s), "</text>");
    }).join(""), '<circle class="wja" cx="').concat(ja[0], '" cy="').concat(ja[1], '" r="17" fill="none" stroke="#17402f" stroke-width="3"/></svg>');
  };
  const final = (z) => {
    const K = Math.cos(Q.lat * Math.PI / 180), q = (p) => [p[0] * K, -p[1]], D = z.filter((s) => s.p != null), R2 = [q(Q.p[0])], od = [];
    let a = 0;
    [...D.map((s) => s.p), 0].forEach((b) => {
      if (b !== a) {
        const l = Q.L[a + "-" + b];
        if (l && l.length > 3) for (let j = 0; j < l.length; j += 2) R2.push(q([l[j], l[j + 1]]));
        R2.push(q(Q.p[b]));
      }
      od.push(R2.length - 1);
      a = b;
    });
    if (R2.length < 2) return "";
    const X = R2.map((p) => p[0]), Y = R2.map((p) => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), w = 340, h0 = Math.round(Math.max(230, Math.min(330, (y1 - y0) / Math.max(x1 - x0, 60) * 250 + 60))), k = Math.min((w - 64) / Math.max(x1 - x0, 60), (h0 - 64) / Math.max(y1 - y0, 60)), F = R2.map((p) => [(p[0] - (x0 + x1) / 2) * k + w / 2, (p[1] - (y0 + y1) / 2) * k + h0 / 2]), c = [0];
    F.forEach((p, j) => {
      if (j) c.push(c[j - 1] + Math.hypot(p[0] - F[j - 1][0], p[1] - F[j - 1][1]));
    });
    const L = c[c.length - 1] || 1, d = "M" + F.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L"), caly2 = Q.s.every((s) => s.st);
    let h = h0, na = [w - 76, h - 76], mi = 1e9;
    [[w - 76, h - 76], [76, h - 76], [w - 76, 76], [76, 76], [w / 2, h / 2]].forEach(([x, y]) => {
      let n = 0;
      F.forEach((p, j) => {
        if (!j) return;
        const g = F[j - 1], m = Math.ceil((c[j] - c[j - 1]) / 6);
        for (let u = 0; u < m; u++) if (Math.hypot(g[0] + (p[0] - g[0]) * u / m - x, g[1] + (p[1] - g[1]) * u / m - y) < 66) n++;
      });
      [0, ...od].forEach((j) => {
        if (Math.hypot(F[j][0] - x, F[j][1] - y) < 82) n += 40;
      });
      if (n < mi) {
        mi = n;
        na = [x, y];
      }
    });
    if (caly2 && mi >= 40) {
      h += 126;
      na = [w / 2, h - 72];
    }
    const pk = F[0];
    return '<div class="wfi"><svg viewBox="0 0 '.concat(w, " ").concat(h, '"').concat(podl((x0 + x1) / 2, (y0 + y1) / 2 + (h - h0) / 2 / k, k), ' role="img" aria-label="').concat(e(t().map), '"><path class="trb" d="').concat(d, '" fill="none"/><path class="trz" d="').concat(d, '" fill="none" stroke="#c3d8c6" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path class="wft tr" d="').concat(d, '" fill="none" stroke="#23783b" stroke-width="5.500" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="').concat((L + 2).toFixed(0), '" style="--l:').concat((L + 2).toFixed(0), '"/><circle cx="').concat(pk[0].toFixed(1), '" cy="').concat(pk[1].toFixed(1), '" r="8" fill="#17402f" stroke="#fff" stroke-width="2.500"/>').concat(D.map((s, j) => {
      const p = F[od[j]];
      return '<g transform="translate('.concat(p[0].toFixed(1), " ").concat(p[1].toFixed(1), ')"><g class="wfp" style="animation-delay:').concat((0.3 + 2.2 * c[od[j]] / L).toFixed(2), 's"><g').concat(D.length > 10 ? ' transform="scale(.68)"' : "", '><circle r="13" fill="').concat(KOL[s.r], '" stroke="#fff" stroke-width="2.500"/><path d="M-5.500 .5-1.500 4.500 6-4.500" fill="none" stroke="').concat(s.r === "z" ? "#17301f" : "#fff", '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></g></g>');
    }).join(""), "</svg>").concat(caly2 && window.PIECZTRASY ? '<div class="wfs" style="left:'.concat((na[0] / w * 100).toFixed(1), "%;top:").concat((na[1] / h * 100).toFixed(1), '%"><i></i><div>').concat(PIECZTRASY(Q.mi || P.S().miasto, Q.d, i()), "</div></div>") : "", '</div><p class="wh">© OpenStreetMap contributors</p>').concat(caly2 ? '<p class="wtp">'.concat(i() ? "The stamp is in your PNW Passport." : "Pieczątka jest już w Waszym Paszporcie PNW.", "</p>") : "");
  };
  const link = (a, b) => "https://www.google.com/maps/dir/?api=1&destination=".concat(Q.geo[b], "&travelmode=").concat({ p: "walking", r: "bicycling", a: "driving", t: "transit" }[Q.J[a][b]]).concat(Q.V[a + "-" + b] ? "&waypoints=" + encodeURIComponent(Q.V[a + "-" + b].join("|")) : "");
  const wyjscia = () => {
    const g = prog(), br = g.end - Q.do;
    if (br < 10 || Q.f === "po") return null;
    const c = Math.ceil(br / 5) * 5, o = [], moz = [...Q.f === "dr" ? [akt()] : [], ...reszta()], mn = (s) => Math.max(15, Math.ceil(s.m / 2 / 5) * 5), j = moz.filter((s) => s.r !== "z" && s.m - c >= mn(s)).sort((a, b) => b.m - a.m)[0];
    if (j) o.push(["s", j.k, j.m - c, t().skr(naz(j), du(j.m - c))]);
    else if (moz.reduce((a, s) => a + s.m - mn(s), 0) >= c) o.push(["w", "", c, t().skrw]);
    const bez = (k) => {
      const q = Object.assign({}, Q, { s: Q.s.map((s) => s.k === k ? Object.assign({}, s, { st: 2 }) : s) });
      if (q.k === k) {
        const n = q.s.find((s) => !s.st);
        if (n) q.k = n.k;
        else {
          q.k = null;
          q.f = "po";
        }
      }
      return g.end - prog(q).end;
    }, P1 = moz.filter((s) => s.r !== "z").map((s) => [s, bez(s.k)]).filter((x) => x[1] > 0), st = P1.filter((x) => x[1] >= br).sort((a, b) => a[1] - b[1])[0] || P1.sort((a, b) => b[1] - a[1])[0];
    if (st) o.push(["p", st[0].k, 0, t().omi(naz(st[0]))]);
    o.push(["l", "", g.end, t().poz(ok5(g.end + 4))]);
    return { br, o };
  };
  const zadania = (s) => s.z.length ? s.z.slice(0, 2) : s.r === "x" ? [] : [[T[0].zd[s.r], T[1].zd[s.r]]];
  const pas = (s, z) => '<span class="wn" style="background:'.concat(z === 1 ? "#5f8a6e" : KOL[s.r], '">').concat(z === 1 ? "✓" : Q.s.filter((x) => x.st !== 2).indexOf(s) + 1 || "–", "</span>");
  const widok = () => {
    const l = t(), z = Q.s.filter((s) => s.st === 1), n = Q.s.filter((s) => s.st !== 2).length;
    let h = '<div class="whd"><div class="wt"><p>'.concat(e(Q.n[i()]), "</p>").concat(Q.f === "kon" ? "" : '<button type="button" data-w="zwin">'.concat(l.zwin, "</button>"), '</div><div class="wg">').concat(garnek(z, n, Q.f === "kon" || z.length >= n && n), "<p>").concat(z.length ? l.gar(z.length, n) : l.pusty, "</p></div>").concat(Q.f !== "kon" && POGODA.teraz(Q, prog().end) ? '<p class="wpg">'.concat(POGODA.teraz(Q, prog().end), "</p>") : "", '</div><div class="wmn">');
    if (Q.f === "kon") return h + koniec(z);
    const g = prog(), c = akt(), w = wyjscia(), r = reszta();
    if (w) h += '<div class="wse wu"><h3>'.concat(l.sp(du(Math.ceil(w.br / 5) * 5)), "</h3><p>").concat(l.sp2, "</p>").concat(w.o.map((o) => '<button type="button" data-w="opcja" data-o="'.concat(o[0], '" data-k="').concat(e(o[1]), '" data-m="').concat(o[2], '">').concat(e(o[3]), "</button>")).join(""), "</div>");
    if (Q.f === "tu") {
      const x = g.o[c.k], pozno = teraz() >= x.e - 0.5;
      h += '<div class="wse"><p class="wl">'.concat(l.tu, '</p><h2 tabindex="-1">').concat(e(naz(c)), "</h2>").concat(mocny(c), '<p class="wc">').concat(pozno ? l.juz : (r.length ? l.rob : l.rpo)(ok5(x.e)), '</p><p class="ws">').concat(l.cza(du(c.m))).concat(Q.dzis && c.h && teraz() < c.h[0] ? " " + l.otw(hm(c.h[0])) : "").concat(zam(c) && x.e > c.h[1] ? " " + l.zamk(hm(c.h[1])) : "", "</p>").concat(zadania(c).map((q) => '<div class="wz"><b>'.concat(l.zad, "</b><p>").concat(e(q[i()]), "</p></div>")).join("")).concat(c.his ? '<details data-d="h"'.concat(otwarte.h ? " open" : "", "><summary>").concat(l.his, "</summary><p>").concat(e(c.his[i()]), "</p></details>") : c.d[i()] ? "<p>".concat(e(c.d[i()]), "</p>") : "").concat(c.t ? '<p>Tel. <a href="tel:'.concat(e(c.t.replace(/[^+\d]/g, "")), '">').concat(e(c.t), "</a></p>") : "", '<button type="button" class="wb" data-w="zrob">').concat(l.zro, '</button><div class="wr"><button type="button" data-w="pomin" data-k="').concat(e(c.k), '">').concat(l.pom, "</button></div></div>");
    } else {
      const po = Q.f === "po", cel = po ? 0 : c.p, j = Q.J[Q.g][cel], x = po ? g.end : g.o[c.k].a;
      h += '<div class="wse"><p class="wl">'.concat(po ? l.po : l.wdr, '</p><h2 tabindex="-1">').concat(e(po ? Q.st[i()] : naz(c)), "</h2>").concat(po ? "" : mocny(c), '<p class="wc">').concat(l.bed(ok5(x)), "</p>").concat(cel != null && cel !== Q.g ? '<p class="ws">'.concat(l.dr[j], ", ").concat(du(W(Q.g, cel)), ", ").concat(km(Q.D[Q.g][cel])).concat(!po && zam(c) && g.o[c.k].e > c.h[1] ? ". " + l.zamk(hm(c.h[1])) : "", '</p><a class="wb wa" target="_blank" rel="noopener" href="').concat(link(Q.g, cel), '">').concat(l.prow, "</a>") : "", '<button type="button" class="wb" data-w="').concat(po ? "dom" : "jest", '">').concat(po ? l.dom : l.nam, "</button>").concat(po ? "" : '<div class="wr"><button type="button" data-w="pomin" data-k="'.concat(e(c.k), '">').concat(l.pom, "</button></div>"), "</div>");
    }
    if (Q.f !== "po") {
      const x = r[0];
      h += '<p class="wp"><b>'.concat(l.pot, ":</b> ").concat(x ? e(l.nast(naz(x), ok5(g.o[x.k].a))) : l.wpo(ok5(g.end)), "</p>");
    }
    h += '<div class="wse wm">'.concat(mapka(), '<div class="wq"><button type="button" data-w="map" data-c="0" aria-pressed="').concat(!caly, '">').concat(l.odc, '</button><button type="button" data-w="map" data-c="1" aria-pressed="').concat(caly, '">').concat(l.cal, '</button></div></div><p class="wh">').concat(Q.prze ? l.ods + " " : "").concat(l.powr(ok5(g.end))).concat(Q.do - g.end >= 10 ? " " + l.zap(du(Math.floor((Q.do - g.end) / 5) * 5)) : "", "</p>");
    if (Q.hist && Q.hist.length) h += '<button type="button" class="wx" data-w="cofnij">↶ '.concat(l.cof, "</button>");
    if (Q.f !== "po") h += '<details data-d="p"'.concat(otwarte.p ? " open" : "", "><summary>").concat(l.pl, "</summary>").concat(POGODA.html(Q), "</details>");
    h += '<details data-d="c"'.concat(otwarte.c ? " open" : "", "><summary>").concat(l.cp, '</summary><ol class="wo">').concat(Q.s.map((s) => '<li class="'.concat(s.st === 2 ? "wom" : "", '">').concat(pas(s, s.st), "<div><b>").concat(e(naz(s)), "</b><small>").concat(s.st === 2 ? l.omn : s.st === 1 ? "".concat(hm(s.a), "–").concat(hm(s.e)) : "".concat(ok5(g.o[s.k].a), ", ").concat(du(s.m)), "</small>").concat(s.st === 1 || s === c ? "" : "<span>".concat(s.st === 2 ? '<button type="button" data-w="wroc" data-k="'.concat(e(s.k), '">').concat(l.przy, "</button>") : "".concat(s === r[0] && Q.f === "tu" ? "" : '<button type="button" data-w="najp" data-k="'.concat(e(s.k), '">').concat(l.naj, "</button>"), '<button type="button" data-w="pomin" data-k="').concat(e(s.k), '">').concat(l.omin, "</button>"), "</span>"), "</div></li>")).join(""), "</ol></details>");
    if (Q.f !== "po") h += '<details data-d="d"'.concat(otwarte.d ? " open" : "", "><summary>").concat(l.dor, '</summary><form id="wfo"><label for="wfn">').concat(l.dorn, '</label><input id="wfn" maxlength="60" required placeholder="').concat(l.dorh, '"><div class="wq">').concat([15, 30, 60].map((m) => '<button type="button" data-w="min" data-m="'.concat(m, '" aria-pressed="').concat(m === mins, '">').concat(m, " min</button>")).join(""), '</div><button class="wb">').concat(l.doj, "</button></form></details>");
    return h + '<button type="button" class="wx" data-w="koniec">'.concat(pewne ? l.kon2 : l.kon, '</button><p class="wh">© OpenStreetMap contributors</p></div>');
  };
  const koniec = (z) => {
    const l = t(), r = PRZEPISY.find((r2) => r2.id === Q.r);
    if (!z.length) return '<div class="wse"><h2 tabindex="-1">'.concat(l.nic, '</h2><button type="button" class="wb" data-w="zamknij">').concat(l.zam, "</button></div></div>");
    return '<div class="wse"><h2 tabindex="-1">'.concat(l.got, '</h2><p class="wc">').concat(e(l.got2(Q.n[i()])), '</p><p class="ws">').concat(l.ile(z.length, km(Q.km), du(Q.t - Q.t0)), '</p><button type="button" class="wb wpc" data-w="pocz">').concat(l.pocz, "</button>").concat(final(z), '<ol class="wo">').concat(z.map((s) => "<li>".concat(pas(s, 1), "<div><b>").concat(e(naz(s)), "</b><small>").concat(hm(s.a), "–").concat(hm(s.e), "</small></div></li>")).join(""), "</ol>").concat(r ? "<h3>".concat(l.qu, "</h3>").concat(r.q.map((q, k) => '<details data-d="q'.concat(k, '"').concat(otwarte["q" + k] ? " open" : "", "><summary>").concat(e(q[0][i()]), "</summary><p>").concat(e(q[1][i()]), "</p></details>")).join("")) : "", '<button type="button" class="wb wa" data-w="wyslij">').concat(l.wys, '</button><button type="button" class="wb wa" data-w="zamknij">').concat(l.zam, '</button><p id="wko" role="status"></p></div></div>');
  };
  const pasek = () => {
    const b = $("wyb"), j = Q && Q.zw && Q.f !== "kon";
    b.hidden = $("wyx").hidden = !j;
    if (j) {
      $("wyu").hidden = true;
      $("wyx").setAttribute("aria-label", t().usx);
      b.style.transform = $("wyx").style.transform = b.style.opacity = $("wyx").style.opacity = "";
      const c = akt();
      b.textContent = t().wroc(c ? naz(c) : Q.st[i()]);
    }
  };
  const rys = (skok) => {
    const w = $("wyp"), v = Q && !Q.zw;
    w.hidden = !v;
    document.body.style.overflow = v ? "hidden" : "";
    document.body.classList.toggle("wdr", !!v);
    pasek();
    if (!v) {
      ost = "";
      return;
    }
    const h = widok();
    if (h === ost && !skok) return;
    const f = $("wfn"), x = f && f.value, fo = f && document.activeElement === f;
    if (!skok && fo) return;
    ost = h;
    $("wyi").innerHTML = h;
    if (x && !skok) $("wfn").value = x;
    if (skok) {
      w.scrollTop = 0;
      const n = w.querySelector("h2");
      if (n) n.focus({ preventScroll: true });
    }
    if (spada) setTimeout(() => {
      spada = null;
      ost = "";
    }, 1200);
  };
  const cicho = () => {
    ost = "";
    rys();
  };
  const bylo = (s, d) => {
    if (!s.y) return;
    const y = P.Y();
    if (d) {
      if (!y.byl[s.y]) {
        y.byl[s.y] = Q.d;
        s.nb = 1;
      }
    } else delete y.byl[s.y];
    P.saveY();
    P.odswiez();
  };
  const mocny = (c) => {
    const m = c.p != null && Q.geo && window.KOLEK ? KOLEK.mocny(c.n[0], Q.geo[c.p]) : "";
    return m ? '<p class="mzb">★ '.concat(m, "</p>") : "";
  };
  const start = () => {
    const m = P.migawka();
    if (!m.s.length) return;
    const d = /* @__PURE__ */ new Date(), d0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), dz = "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0"));
    Q = Object.assign(m, { v: 1, mi: P.S().miasto, d0, dzis: m.d === dz, d: dz, g: 0, km: 0, hist: [], zw: false, prze: false });
    Q.t = Q.t0 = teraz();
    const f = Q.s[0];
    Q.k = f.k;
    Q.f = W(0, f.p) ? "dr" : "tu";
    if (Q.f === "tu") {
      f.a = Q.t;
      dojazd(f.p);
    }
    const g = prog();
    if (!Q.dzis || g.end - Q.do > 45) {
      Q.dzis = Q.dzis && g.end < 1439;
      Q.prze = true;
      Q.do = prog().end + Math.min(30, Math.max(5, m.zapas));
    }
    const g2 = prog();
    Q.od = Q.t;
    Q.kon = g2.end;
    Q.s.forEach((s) => {
      s.a0 = g2.o[s.k].a;
      s.e0 = g2.o[s.k].e;
    });
    caly = false;
    otwarte = {};
    zapisz();
    rys(1);
  };
  const zakoncz = () => {
    DZWIEK.gra("meta");
    $("wyp").classList.add("fin");
    setTimeout(() => $("wyp").classList.remove("fin"), 6e3);
    Q.t = teraz();
    Q.f = "kon";
    Q.k = null;
    const z = Q.s.filter((s) => s.st === 1), y = P.Y();
    if (z.length) {
      y.wyp = Array.isArray(y.wyp) ? y.wyp : [];
      y.wyp.push({ id: Date.now(), d: Q.d, n: Q.n, s: z.map((s) => s.n), km: Math.round(Q.km), m: Math.round(Q.t - Q.t0), p: Q.s.every((s) => s.st) ? 1 : 0, r: Q.r || "", mi: Q.mi || P.S().miasto });
      y.wyp = y.wyp.slice(-200);
      P.saveY();
      hist();
      P.odswiez();
    }
    Q.hist = [];
  };
  const hist = () => {
    const y = P.Y(), w = Array.isArray(y.wyp) ? [...y.wyp].sort((a, b2) => b2.id - a.id) : [], b = $("ywyp"), g = w.filter((x) => x.p && MIASTA[x.mi]);
    if (!window.PIECZTRASY) addEventListener("load", hist, { once: true });
    else $("tra").innerHTML = g.length ? '<div class="wrap"><h2>'.concat(i() ? "Finished routes" : "Zrobione trasy", "</h2><p>").concat(i() ? "A stamp for every route you completed." : "Pieczątka za każdą trasę ukończoną od startu do mety.", '</p><ul class="trl">').concat(g.slice(0, 24).map((x) => "<li>".concat(PIECZTRASY(x.mi, x.d, i()), "<b>").concat(e(x.n[i()]), "</b><small>").concat(km(x.km), "</small></li>")).join(""), "</ul></div>") : "";
    b.hidden = !w.length;
    b.innerHTML = w.length ? "<h3>".concat(t().hist, "</h3><ul>").concat(w.slice(0, 20).map((x) => "<li><b>".concat(e(x.n[i()]), "</b> ").concat((/* @__PURE__ */ new Date(x.d + "T12:00")).toLocaleDateString(P.S().lang), ", ").concat(t().ile(x.s.length, km(x.km), du(x.m)), "</li>")).join(""), "</ul>") : "";
  };
  const kop = (x) => {
    const p = (o) => {
      $("wko").textContent = o ? t().sko : t().nie;
    }, z = () => {
      const a = document.createElement("textarea");
      a.value = x;
      $("wyp").appendChild(a);
      a.select();
      let o = false;
      try {
        o = document.execCommand("copy");
      } catch (q) {
      }
      a.remove();
      p(o);
    };
    try {
      navigator.clipboard.writeText(x).then(() => p(true), z);
    } catch (q) {
      z();
    }
  };
  const R = {
    zwin: () => {
      Q.zw = true;
      zapisz();
      rys();
      $("wyb").focus();
    },
    jest: () => zrob(() => {
      const s = akt();
      dojazd(s.p);
      Q.f = "tu";
      Q.t = s.a = teraz();
    }),
    zrob: () => {
      const s = akt();
      spada = s.k;
      zrob(() => {
        s.st = 1;
        s.e = teraz();
        if (s.a == null) s.a = Q.t;
        dalej();
      });
      bylo(s, 1);
      const kk = s.p != null && Q.geo && KOLEK.zWyprawy(s.n[0], Q.geo[s.p]);
      if (kk) s.kk = kk;
      zapisz();
    },
    pomin: (d) => zrob(() => {
      const s = Q.s.find((s2) => s2.k === d.k);
      s.st = 2;
      if (s.k === Q.k) {
        const t0 = Q.t, f = Q.f;
        dalej();
        if (f === "dr" && Q.f === "dr") Q.t = Math.max(t0, Q.t);
      }
    }),
    wroc: (d) => zrob(() => {
      const s = Q.s.find((s2) => s2.k === d.k);
      delete s.st;
      if (Q.f === "po") dalej();
    }),
    najp: (d) => zrob(() => {
      const j = Q.s.findIndex((s2) => s2.k === d.k), s = Q.s.splice(j, 1)[0];
      if (Q.f === "tu") Q.s.splice(Q.s.findIndex((s2) => s2.k === Q.k) + 1, 0, s);
      else {
        const n = Q.s.findIndex((s2) => !s2.st);
        Q.s.splice(n < 0 ? Q.s.length : n, 0, s);
        dalej();
      }
    }),
    cofnij: () => {
      const h = Q.hist, a = Q.s.filter((s) => s.nb), kk = Q.s.filter((s) => s.kk).map((s) => s.kk);
      Q = JSON.parse(h.pop());
      kk.filter((k) => !Q.s.some((s) => s.kk === k)).forEach(KOLEK.zdejmij);
      Q.hist = h;
      a.filter((s) => !Q.s.find((x) => x.k === s.k && x.nb)).forEach((s) => bylo(Q.s.find((x) => x.k === s.k) || s, 0));
      spada = null;
      zapisz();
      rys(1);
    },
    opcja: (d) => zrob(() => {
      const s = Q.s.find((s2) => s2.k === d.k);
      if (d.o === "s") s.m = +d.m;
      else if (d.o === "l") Q.do = +d.m + 5;
      else if (d.o === "w") {
        const M = [...Q.f === "dr" ? [akt()] : [], ...reszta()], mn = (s2) => Math.max(15, Math.ceil(s2.m / 2 / 5) * 5);
        let c = +d.m;
        while (c > 0) {
          const s2 = M.filter((s3) => s3.m > mn(s3)).sort((a, b) => b.m - mn(b) - (a.m - mn(a)))[0];
          if (!s2) break;
          s2.m -= 5;
          c -= 5;
        }
      } else {
        s.st = 2;
        if (s.k === Q.k) dalej();
      }
    }),
    map: (d) => {
      caly = d.c === "1";
      cicho();
    },
    min: (d) => {
      mins = +d.m;
      [...$("wfo").querySelectorAll("[data-m]")].forEach((b) => b.setAttribute("aria-pressed", +b.dataset.m === mins));
      ost = "";
    },
    koniec: () => {
      if (!pewne) {
        pewne = true;
        cicho();
        $("wyi").querySelector("[data-w=koniec]").focus();
        return;
      }
      pewne = false;
      zakoncz();
      zapisz();
      rys(1);
    },
    dom: () => {
      dojazd(0);
      zakoncz();
      zapisz();
      rys(1);
    },
    wyslij: () => {
      const z = Q.s.filter((s) => s.st === 1), x = "".concat(t().nap, ": ").concat(Q.n[i()], "\n").concat(t().ile(z.length, km(Q.km), du(Q.t - Q.t0)), "\n\n").concat(z.map((s) => "✓ " + naz(s)).join("\n"), "\n\n").concat(i() ? "Recipe for Adventure" : "Przepis na wyprawę", ": https://przepisnawyprawe.github.io/przepisnawyprawe/");
      if (navigator.share) navigator.share({ text: x }).catch((q) => {
        if (q.name !== "AbortError") kop(x);
      });
      else kop(x);
    },
    pocz: () => {
      const m = Q.mi || P.S().miasto, d = Q.d, n = Q.r ? Q.n[i()] : null;
      Q = null;
      zapisz();
      rys();
      if (P.S().miasto !== m) P.naMiasto(m);
      IDZ("k", "pam");
      KARTKA(d, n);
      LOGO(i() ? "Our postcard" : "Nasza pocztówka", 1);
    },
    zamknij: () => {
      Q = null;
      zapisz();
      rys();
      $("gop").focus();
    }
  };
  $("wyp").onclick = (x) => {
    const pk = Q && POGODA.klik(x, Q);
    if (pk) {
      cicho();
      const b2 = $("wyi").querySelector('[data-pk="'.concat(pk, '"]'));
      if (b2) b2.focus({ preventScroll: true });
      return;
    }
    const b = x.target.closest("button[data-w]");
    if (b && R[b.dataset.w]) R[b.dataset.w](b.dataset);
  };
  $("wyp").addEventListener("toggle", (x) => {
    const d = x.target.dataset && x.target.dataset.d;
    if (d) otwarte[d] = x.target.open;
  }, true);
  $("wyp").onsubmit = (x) => {
    x.preventDefault();
    const n = $("wfn").value.trim();
    if (!n) return;
    otwarte.d = false;
    zrob(() => {
      const s = { k: "w" + Date.now(), n: [n, n], r: "x", m: mins, p: null, z: [], d: ["", ""], h: null, t: "" }, j = Q.s.findIndex((s2) => s2.k === Q.k);
      if (Q.f === "dr") {
        Q.s.splice(j + 1, 0, s);
      } else Q.s.splice(j + 1, 0, s);
    });
  };
  $("wyp").onkeydown = (x) => {
    if (x.key === "Escape") {
      if (Q.f === "kon") R.zamknij();
      else R.zwin();
      return;
    }
    if (x.key === "Tab") {
      const f = [...$("wyp").querySelectorAll("a,button,summary,input")].filter((b) => b.offsetParent), a = document.activeElement;
      if (!f.length) return;
      if (x.shiftKey && (a === f[0] || a.tagName === "H2")) {
        x.preventDefault();
        f[f.length - 1].focus();
      } else if (!x.shiftKey && a === f[f.length - 1]) {
        x.preventDefault();
        f[0].focus();
      }
    }
  };
  {
    const b = $("wyb"), x = $("wyx"), u = $("wyu");
    let p = null, by = 0, zeg = 0;
    const ust = (d, j) => {
      [b, x].forEach((q) => {
        q.classList.toggle("wyj", !!j);
        q.style.transform = d ? "translateX(".concat(d, "px)") : "";
        q.style.opacity = d ? String(Math.max(0.15, 1 - Math.abs(d) / innerWidth)) : "";
      });
    };
    const usun = () => {
      const q = Q;
      if (!q) return;
      const cof = P.bezTrasy(q.mi || q.m, q.r, q.s.map((s) => s.n[0]));
      Q = null;
      zapisz();
      rys();
      ust(0);
      u.innerHTML = "<span>".concat(t().usn, '</span><button type="button">').concat(t().usc, "</button>");
      u.hidden = false;
      clearTimeout(zeg);
      zeg = setTimeout(() => {
        if (u.contains(document.activeElement)) document.activeElement.blur();
        u.hidden = true;
      }, 5e3);
      u.lastChild.onclick = () => {
        clearTimeout(zeg);
        u.hidden = true;
        if (Q) return;
        cof();
        Q = q;
        zapisz();
        rys();
        b.focus();
      };
    };
    b.onclick = () => {
      if (by) {
        by = 0;
        return;
      }
      Q.zw = false;
      zapisz();
      rys(1);
    };
    x.onclick = () => {
      usun();
      u.lastChild.focus();
    };
    b.addEventListener("pointerdown", (o) => {
      if (o.button) return;
      by = 0;
      p = { x: o.clientX, y: o.clientY, t: Date.now(), d: 0 };
    });
    b.addEventListener("pointermove", (o) => {
      if (!p) return;
      const d = o.clientX - p.x;
      if (!p.d && (Math.abs(d) < 10 || Math.abs(d) < Math.abs(o.clientY - p.y))) return;
      if (!p.d) try {
        b.setPointerCapture(o.pointerId);
      } catch (q) {
      }
      p.d = d;
      ust(d);
    });
    const kon = (o) => {
      if (!p) return;
      const d = p.d, sz = Math.abs(d) / Math.max(1, Date.now() - p.t);
      p = null;
      if (!d) return;
      by = 1;
      setTimeout(() => {
        by = 0;
      }, 350);
      if (o.type === "pointerup" && (Math.abs(d) > innerWidth * 0.3 || sz > 0.6 && Math.abs(d) > 40)) {
        ust(d < 0 ? -innerWidth : innerWidth, 1);
        setTimeout(usun, 220);
      } else ust(0, 1);
    };
    b.addEventListener("pointerup", kon);
    b.addEventListener("pointercancel", kon);
  }
  let zas = false;
  const nap = () => {
    zas = false;
    $("gor").textContent = t().rusz;
  };
  $("gor").onclick = () => {
    if (Q && Q.f !== "kon" && !zas) {
      zas = true;
      $("gor").textContent = t().zast;
      return;
    }
    nap();
    start();
    if (Q && !Q.zw) $("goz").click();
    rys(1);
    if (Q) LOGO(Q.n[i()], 1);
  };
  addEventListener("pnw-gotowy", nap);
  addEventListener("pnw-kopia", hist);
  addEventListener("pnw-pogoda", () => {
    if (Q) rys();
  });
  $("lang").addEventListener("click", () => {
    nap();
    hist();
    cicho();
  });
  setInterval(() => {
    if (Q && !Q.zw && Q.f !== "kon" && !document.hidden) rys();
  }, 15e3);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Q) rys();
  });
  if (Q && (Date.now() - Q.d0 > 16e7 || Q.f === "kon")) {
    Q = null;
    zapisz();
  }
  nap();
  hist();
  rys();
  addEventListener("DOMContentLoaded", () => {
    if (Q) rys();
  });
}

;{
  let zi = 7;
  const los = () => (zi = zi * 16807 % 2147483647) / 2147483647, W = (a, b) => a + los() * (b - a), l = (n) => +n.toFixed(1);
  const K = (x, y, r, f, s, w) => '<circle cx="'.concat(l(x), '" cy="').concat(l(y), '" r="').concat(r, '" fill="').concat(f, '"').concat(s ? ' stroke="'.concat(s, '" stroke-width="').concat(w || 1, '"') : "", "/>"), E = (x, y, a, b, f, s, w, o) => '<ellipse cx="'.concat(l(x), '" cy="').concat(l(y), '" rx="').concat(a, '" ry="').concat(b, '" fill="').concat(f, '"').concat(s ? ' stroke="'.concat(s, '" stroke-width="').concat(w || 1, '"') : "").concat(o ? ' transform="rotate('.concat(l(o), " ").concat(l(x), " ").concat(l(y), ')"') : "", "/>"), R = (x, y, a, b, r, f, s, w, o) => '<rect x="'.concat(l(x - a / 2), '" y="').concat(l(y - b / 2), '" width="').concat(a, '" height="').concat(b, '" rx="').concat(r, '" fill="').concat(f, '"').concat(s ? ' stroke="'.concat(s, '" stroke-width="').concat(w || 1, '"') : "").concat(o ? ' transform="rotate('.concat(l(o), " ").concat(l(x), " ").concat(l(y), ')"') : "", "/>"), D = (d, f, s, w, t) => '<path d="'.concat(d, '" fill="').concat(f || "none", '"').concat(s ? ' stroke="'.concat(s, '" stroke-width="').concat(w || 1, '" stroke-linecap="round" stroke-linejoin="round"') : "").concat(t ? ' transform="'.concat(t, '"') : "", "/>"), G = (t, s) => '<g transform="'.concat(t, '">').concat(s, "</g>");
  const S = (n, b, f, a, cx, cy) => {
    const P = [];
    let s = "";
    cx = cx || 70;
    cy = cy || 70;
    a = a || 0;
    for (let i = 0; i < n; i++) {
      let m = null, mo = -1;
      for (let j = 0; j < 5; j++) {
        const q = los() * 6.2832, r = Math.sqrt(a * a + los() * (b * b - a * a)), x = cx + r * Math.cos(q), y = cy + r * Math.sin(q), o = P.reduce((z, p) => Math.min(z, (p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y)), 1e9);
        if (o > mo) {
          mo = o;
          m = [x, y];
        }
      }
      P.push(m);
      s += f(m[0], m[1], i);
    }
    return s;
  };
  const ziel = (n, b) => S(n, b, (x, y) => E(x, y, 1.6, 0.9, "#3d6b2c", "", 0, W(0, 180))), mak = (n, b, a) => S(n, b, (x, y) => K(x, y, 0.95, "#2b2f3a"), a), skw = (n, b, a) => S(n, b, (x, y, i) => R(x, y, W(4, 6.5) | 0, 4, 1.2, i % 2 ? "#a85a2a" : "#c67a3e", "#7c3d18", 0.6, W(0, 180)), a), pasma = (n, b, k, o, w) => S(n, b, (x, y) => {
    const t = "translate(".concat(l(x), " ").concat(l(y), ") rotate(").concat(W(0, 360) | 0, ")"), d = "M-8 1q4-5 8-1t8-1";
    return D(d, "", o, w + 1.4, t) + D(d, "", k, w, t);
  }), kost = (n, b, f, s, a) => S(n, b, (x, y) => R(x, y, a || 8, a || 8, 1.8, f, s, 0.8, W(0, 90))), mies = (n, b) => S(n, b, (x, y, i) => R(x, y, 11, 8, 3, i % 2 ? "#a9573a" : "#bd6a49", "#7d3a22", 0.8, W(0, 180))), grz = (n, b) => S(n, b, (x, y) => G("translate(".concat(l(x), " ").concat(l(y), ") rotate(").concat(W(0, 360) | 0, ")"), D("M-7 0a7 6 0 0 1 14 0q-2 2-4.500 1.500V6h-5V1.500Q-5 2-7 0z", "#cfa77a", "#8a6239", 0.8))), cebK = (n, b) => S(n, b, (x, y) => D("M-5 2a5 4 0 0 1 10 0", "", "#fff6dc", 2.2, "translate(".concat(l(x), " ").concat(l(y), ") rotate(").concat(W(0, 360) | 0, ")"))), kielP = (x, y) => K(x, y, 8, "#8f3a24") + K(x, y, 6.6, "#c4674a") + S(7, 5, (a, b) => K(a, b, 0.9, "#efc9b0"), 0, x, y), jajko = (x, y, o) => E(x, y, 11, 8.5, "#fff", "#d9d3c3", 0.8, o) + K(x, y, 4.8, "#f5b021");
  const tal = (k, w) => K(70, 70, 67, "#c3d3dc") + K(70, 70, 65, "#f4f8fa") + K(70, 70, 59, "none", k || "#1f5fa8", 1.6) + K(70, 70, 52, w || "#e6eef2"), gli = K(70, 70, 66, "#8a4b22") + K(70, 70, 63, "#b9692f") + K(70, 70, 57, "#8a4b22"), bia = K(70, 70, 66, "#c3d3dc") + K(70, 70, 64, "#f4f8fa") + K(70, 70, 57, "#cddae1"), drew = K(70, 70, 66, "#7a5230") + K(70, 70, 63, "#c79a63") + K(70, 70, 57, "#8f6437"), desk = R(70, 70, 132, 118, 16, "#8f6437") + R(70, 69, 127, 113, 14, "#c79a63") + [30, 52, 76, 98].map((y) => D("M12 ".concat(y, "q30 5 58 0t58 0"), "", "#b48750", 1.2)).join("");
  const zupa = (m, a, b, s) => m + K(70, 70, 54, a) + K(70, 70, 51, b) + s;
  const flaki = (m) => zupa(m, "#d98a2b", "#e8a43c", S(14, 46, (x, y) => K(x, y, l(W(1.5, 4)), "#f4c25f")) + pasma(46, 43, "#fbeed0", "#cf9d55", 3.6) + S(20, 42, (x, y) => R(x, y, 12, 3.4, 1, "#e8611c", "#b9430f", 0.5, W(0, 180))) + ziel(75, 48));
  const pg = (x, y, a, k, o, c) => {
    let z = "";
    for (let i = 0; i <= 10; i++) {
      const q = Math.PI * (1 + i / 10);
      z += K(20 * Math.cos(q), 8 + 19 * Math.sin(q), 3.3, k, o, 0.9);
    }
    return G("translate(".concat(x, " ").concat(y, ") rotate(").concat(a, ")"), z + D("M-20 8a20 19 0 0 1 40 0q-3 5-20 5t-20-5z", k, o, 0.9) + D("M-12 1q5-8 13-8", "", "#fff", 2.5) + (c || ""));
  };
  const pier = (f, t, k, o) => {
    k = k || "#fbf0d3";
    o = o || "#c9a866";
    const w = E(0, 4, 13, 6.5, f[0], "#d9bf86", 0.7) + S(26, 1, (x, y, i) => K((x - 70) * 11, 4 + (y - 70) * 5, 1.2, f[1 + i % (f.length - 1)]));
    return tal() + pg(46, 42, -20, k, o) + pg(93, 44, 18, k, o) + pg(37, 75, -70, k, o) + pg(103, 78, 72, k, o) + pg(52, 103, 196, k, o) + pg(91, 103, 166, k, o) + pg(70, 71, 0, k, o, w) + (t || "");
  };
  const mieta = D("M70 58q-13-3-12-14 12 1 12 14z", "#3f8a3c", "#2a6128", 0.7) + D("M70 58q-1-13 11-15 2 11-11 15z", "#3f8a3c", "#2a6128", 0.7), smiet = (x, y) => D("M".concat(x, " ").concat(y + 9, "c-9 0-13-4-9-8 2-5 14-6 18-1 5 5 0 9-9 9z"), "#fff", "#cfd8dc", 0.8);
  const P5 = [[46, 46, -30], [94, 46, 30], [70, 70, 0], [44, 94, 30], [96, 94, -30]], klus = (k, o, a, b, s) => P5.map((p) => E(p[0], p[1], a, b, k, o, 1.2, p[2]) + E(p[0] - 4, p[1] - b * 0.45, a * 0.45, b * 0.2, "#fff", "", 0, p[2]).replace("/>", ' opacity=".6"/>')).join("") + (s || "");
  const plac = (k, o, p, s) => P5.map((q) => K(q[0], q[1], 22, o) + K(q[0], q[1], 20, k) + S(16, 17, (x, y) => K(x, y, l(W(1, 2.4)), p), 0, q[0], q[1])).join("") + (s || "");
  const bloczki = (k, o, f) => desk + [[42, 43], [98, 43], [42, 96], [98, 96]].map((q, i) => R(q[0] + 2, q[1] + 3, 47, 44, 5, "#8a6035") + R(q[0], q[1], 47, 44, 5, k, o, 1.6) + f(q[0], q[1], i)).join(""), okr = (n, x, y, f) => S(n, 1, (a, b, i) => f(x + (a - 70) * 20, y + (b - 70) * 18, i));
  const pasz = (k, o, A) => desk + R(56, 52, 86, 48, 15, o) + R(56, 50, 82, 43, 13, k) + D("M24 42q30-10 62 0", "", "#fff", 2.5).replace("/>", ' opacity=".35"/>') + [[52, 102, -6], [84, 99, 5], [108, 72, 60]].map((q) => G("translate(".concat(q[0], " ").concat(q[1], ") rotate(").concat(q[2], ")"), D("M-20 14v-18q0-10 10-10h20q10 0 10 10v18z", A[0], o, 2.4) + S(18, 1, (x, y, i) => K((x - 70) * 15, (y - 70) * 10, l(W(1.2, 2.4)), A[1 + i % (A.length - 1)])))).join("");
  const chleb = (k, o, m, s) => desk + E(62, 58, 52, 38, o) + E(62, 56, 50, 35, k) + [-24, -4, 16].map((x) => D("M".concat(62 + x, " 36q9 18 2 40"), "", "#f2dcae", 4.5)).join("") + (s || "") + G("translate(98 101) rotate(-14)", D("M-24 15v-14q-6-16 12-16h24q18 0 12 16v14z", m, o, 3) + S(24, 1, (x, y) => K((x - 70) * 19, (y - 70) * 11, l(W(0.7, 1.6)), "#fff3d8").replace("/>", ' opacity=".6"/>')));
  const zwoj = (k, o, f) => desk + [[45, 47], [96, 52], [66, 97]].map((q, i) => G("translate(".concat(q[0], " ").concat(q[1], ") rotate(").concat(i * 50, ")"), K(0, 0, 26, o) + K(0, 0, 24, k) + D("M0 0c5-5 9 3 3 7S-11 5-9-4 6-14 13-5 9 17-3 17-20 5-18-6", "", f, 5))).join("");
  const lody = (a, b, c, s) => D("M34 74h72l-12 50q-1 5-6 5H52q-5 0-6-5z", "#f4f8fa", "#b9c9d2", 2) + D("M39 92h62M43 108h54", "", "#f6c21c", 4) + K(50, 62, 23, a) + K(90, 62, 23, b) + K(70, 38, 24, c) + [[43, 53], [83, 53], [62, 28]].map((q) => D("M".concat(q[0] - 3, " ").concat(q[1] + 7, "q0-9 9-11"), "", "#fff", 3).replace("/>", ' opacity=".7"/>')).join("") + (s || "") + D("M28 72h84v6q0 4-4 4H32q-4 0-4-4z", "#fff", "#b9c9d2", 1.6);
  const sloik = (k, j, s) => R(70, 79, 86, 100, 18, "#dfeaf0", "#a9bcc7", 2) + R(70, 86, 76, 82, 13, k) + (s || "") + R(38, 82, 5, 58, 2.5, "#fff").replace("/>", ' opacity=".55"/>') + R(70, 24, 72, 19, 5, j, "#00000033", 1) + D("M36 30h68", "", "#ffffff66", 2) + R(70, 96, 50, 28, 4, "#fffdf7", "#c9a866", 1);
  const ryba = (k, o, s, w) => (w || tal()) + G("translate(70 70) rotate(-14)", D("M34 0l22-17q-5 17 0 34z", k, o, 1.6) + D("M-50 2Q-28-25 6-20q22 4 34 20Q28 18 6 22-28 25-50 2z", k, o, 1.6) + D("M-10-21q14-10 26 5z", o) + D("M-31-13q9 15 0 30", "", o, 1.6) + [-16, -4, 8, 20].map((x, i) => D("M".concat(x, " -11q6 6 0 12M").concat(x, " 3q6 6 0 11"), "", o, 1.1)).join("") + K(-38, -3, 2.8, "#fff") + K(-38, -3, 1.5, "#17301f")) + (s || "");
  const kiel = (n) => desk + (n ? "" : D("M30 100C6 60 40 22 72 24s66 40 38 78", "", "#5f1f12", 21) + D("M30 100C6 60 40 22 72 24s66 40 38 78", "", "#9c3f27", 18) + D("M27 92C12 60 42 27 72 28", "", "#d98468", 3) + D("M30 100l-7 10M110 102l8 9", "", "#f1e2c0", 3) + [[56, 78], [78, 86], [66, 101]].map((q) => kielP(q[0], q[1])).join("")) + (n ? [36, 58].map((y) => D("M24 ".concat(y, "q46-14 92 0"), "", "#5f1f12", 19) + D("M24 ".concat(y, "q46-14 92 0"), "", "#a5442a", 16) + D("M30 ".concat(y - 6, "q40-12 78 0"), "", "#e0917a", 2.6)).join("") + [[34, 96], [54, 102], [74, 95], [94, 102], [112, 94]].map((q) => kielP(q[0], q[1])).join("") : "");
  const mali = (x, y) => G("translate(".concat(l(x), " ").concat(l(y), ") rotate(").concat(W(-40, 40) | 0, ")"), [[-5, -4], [0, -6], [5, -4], [-6, 1], [0, 0], [6, 1], [-3, 6], [3, 6], [0, 10]].map((q) => K(q[0], q[1], 3.9, "#d42a55", "#8f1236", 0.7) + K(q[0] - 1, q[1] - 1, 1, "#f48aa5")).join("")), trus = (x, y) => G("translate(".concat(l(x), " ").concat(l(y), ") rotate(").concat(W(-50, 50) | 0, ")"), D("M0 14C-13 7-13-8 0-7s13 14 0 21z", "#d8232a", "#94121a", 1) + [[-5, -1], [4, -2], [0, 4], [-4, 5], [5, 4], [0, -3]].map((q) => K(q[0], q[1], 0.8, "#ffe08a")).join("") + D("M0-6l-7-2 4-1-2-5 5 4 5-4-2 5 4 1z", "#3f8a3c", "#2a6128", 0.6)), jab = (x, y, o) => G("translate(".concat(l(x), " ").concat(l(y), ") rotate(").concat(o | 0, ")"), D("M-10 3a10 10 0 0 1 20 0q-10 5-20 0z", "#fdf3cf", "#c93a2b", 1.5));
  const rog = (k, o, s) => [[45, 47, -25], [96, 52, 30], [66, 98, 5]].map((q) => G("translate(".concat(q[0], " ").concat(q[1], ") rotate(").concat(q[2], ")"), D("M-31 13C-26-24 26-24 31 13c-6 5-10 4-14-2C8-3-8-3-17 11c-4 6-8 7-14 2z", k, o, 1.8) + D("M-16-9l5 11M0-14V0M16-9l-5 11", "", o, 1.5) + (s || ""))).join("");
  const krat = (x, y) => [-14, 0, 14].map((i) => D("M".concat(x + i - 7, " ").concat(y - 20, "l14 40M").concat(x + i + 7, " ").concat(y - 20, "l-14 40"), "", "#f0cb86", 3.6)).join("");
  const RY = {
    cebularz: () => K(70, 70, 64, "#c98a3c") + K(70, 70, 61, "#e3ad5c") + K(70, 70, 57, "none", "#edc27a", 4) + K(70, 70, 49, "#f0cf8d") + S(120, 44, (x, y, i) => R(x, y, 8, 5, 2, i % 4 ? "#fff4d3" : "#dba04c", "#d9b066", 0.6, W(0, 180))) + mak(190, 46),
    obwarzanek: () => {
      let s = K(70, 70, 47, "none", "#c07a2a", 25);
      for (let i = 0; i < 15; i++) s += G("rotate(".concat(i * 24, " 70 70)"), G("rotate(56 70 22)", E(70, 22, 9.5, 21, i % 2 ? "#d08a35" : "#dd9b45", "#a5641f", 1.3) + D("M66 12q5 8 3 19", "", "#f0bd72", 2.5)));
      return s + mak(150, 58, 37);
    },
    flakip: () => flaki(gli),
    flaki: () => flaki(bia),
    piernow: () => pier(["#fffaf0", "#9a6a3c", "#9a6a3c", "#4a2338", "#4d8a3a"], D("M30 52q14-16 30-10t28-6 24 14M38 98q16 10 32 3t30 2", "", "#e39a17", 3.2) + smiet(70, 113) + mieta),
    wygnan: () => pier(["#f3e3b5", "#8a5a30", "#a87443"], skw(16, 42) + cebK(12, 42)),
    pierskrom: () => pier(["#fffaf0", "#e9b93a", "#f0c95a", "#4d8a3a"], mieta + smiet(70, 113)),
    pierolsz: () => pier(["#e9d3a5", "#8a5a30", "#6d4524"], grz(7, 44)),
    pierbob: () => pier(["#dfe6b0", "#7da23c", "#a9573a"], skw(26, 44) + ziel(14, 44)),
    ges: () => pier(["#d9b08c", "#8c4a2f", "#a9573a"], cebK(16, 44) + ziel(16, 44)),
    pieremiacze: () => pier(["#c98d62", "#8c4a2f", "#fff0cf"], ziel(18, 46), "#e2a144", "#9a5b1c"),
    cebulakz: () => desk + G("translate(70 74) scale(2.700)", D("M-20 8a20 19 0 0 1 40 0q-3 5-20 5t-20-5z", "#d9973f", "#9a5b1c", 0.7) + Array.from({ length: 12 }, (_, i) => {
      const q = Math.PI * (1 + i / 11);
      return K(20 * Math.cos(q), 8 + 19 * Math.sin(q), 2.5, "#e5aa55", "#9a5b1c", 0.5);
    }).join("") + D("M-12 1q5-8 13-8", "", "#f3cd8b", 1.6) + E(4, 6, 9, 4.2, "#fff6e0", "#c08a3e", 0.5) + [[0, 5], [4, 7], [8, 5], [3, 4]].map((q) => D("M-1.500 .500a1.500 1.200 0 0 1 3 0", "", "#e2b34c", 0.8, "translate(".concat(q[0], " ").concat(q[1], ")"))).join("")),
    parowance: () => tal() + [[45, 48], [95, 48], [45, 94], [95, 94], [70, 71]].map((q) => K(q[0], q[1], 22, "#d9c79a") + K(q[0], q[1] - 1, 20.5, "#fdf6e3") + E(q[0] - 6, q[1] - 9, 7, 3.5, "#fff")).join("") + skw(34, 46) + ziel(14, 46),
    paczkizak: () => tal("#c42a27") + [[45, 47], [95, 47], [45, 95], [95, 95], [70, 71]].map((q) => K(q[0], q[1], 23, "#7d431a") + K(q[0], q[1] - 1, 21, "#b86d2c") + K(q[0], q[1] - 2, 14, "#c98240")).join("") + S(150, 50, (x, y) => K(x, y, 1, "#fff")),
    bandzwol: () => tal() + klus("#e9dcb4", "#b59b5a", 21, 15, cebK(16, 44) + G("translate(70 70)", E(0, 0, 14, 8.5, "#cdb984", "#a58c50", 0.8) + [[-6, -1], [0, 2], [6, -1], [1, -4]].map((q) => E(q[0], q[1], 3.6, 2.3, "#fffdf5", "#c9bfa0", 0.6, 30)).join("")) + skw(12, 46)),
    pyzy: () => tal() + klus("#e6dcc2", "#b3a57f", 20, 18, skw(34, 46) + cebK(10, 44)),
    kartacze: () => tal() + klus("#ddd2b8", "#a99b76", 24, 14, skw(30, 46) + cebK(14, 44)),
    klusleon: () => tal("#c42a27") + pasma(72, 43, "#fdf3d6", "#cdb277", 5) + mak(210, 47),
    golponiat: () => tal() + D("M34 84C20 58 42 28 74 30s46 30 34 52-24 24-42 23-26-8-32-21z", "#8a3d1c", "#5d2510", 2) + D("M42 80C32 58 48 38 74 39", "", "#c9733f", 6) + D("M48 58l44-8M46 70l52-9M52 82l48-9", "", "#6b2d13", 2) + G("translate(103 90) rotate(38)", R(8, 0, 24, 9, 4, "#f6ecd6", "#b9a780", 1) + K(20, -4, 5, "#f6ecd6", "#b9a780", 1) + K(20, 4, 5, "#f6ecd6", "#b9a780", 1)) + [[36, 104], [52, 112]].map((q) => E(q[0], q[1], 8, 3, "#3f8a3c", "#2a6128", 0.7, -30)).join("") + E(98, 38, 11, 7, "#fff", "#cfd8dc", 0.8) + K(98, 38, 1.4, "#e9d8b0"),
    kielbron: () => kiel(1),
    kieldrat: () => kiel(0),
    sekaczp: () => {
      let s = E(70, 127, 56, 9, "#c3d3dc") + E(70, 125, 52, 7, "#f4f8fa");
      for (let i = 0; i < 9; i++) {
        const y = 117 - i * 11, w = 39 - i * 2.9;
        s += D("M".concat(70 - w, " ").concat(y, "q-9-2-11-8 9 1 12-1l").concat(2 * w - 2, " 0q3 2 12 1-2 6-11 8z"), i % 2 ? "#d9973f" : "#e5aa55", "#a5641f", 1.2) + D("M".concat(70 - w + 6, " ").concat(y - 3, "h").concat(2 * w - 14), "", "#f6d9a0", 2);
      }
      return s + E(70, 17, 13, 4, "#e5aa55", "#a5641f", 1.2) + E(70, 17, 4, 1.5, "#7c4a1a");
    },
    dziedziuchy: () => tal() + plac("#e6c27a", "#b07a33", "#33284f", mak(20, 46)),
    gryczakj: () => bloczki("#d2a35c", "#9a6a2c", (x, y) => okr(26, x, y, (a, b, i) => K(a, b, 1.8, ["#8a5a30", "#e9b93a", "#fff6e0"][i % 3]))),
    gryczok: () => bloczki("#ecc98a", "#b98440", (x, y) => okr(34, x, y, (a, b, i) => K(a, b, l(W(1.6, 3.2)), i % 2 ? "#f7e2b3" : "#dcae62"))),
    pierog: () => bloczki("#c08a4a", "#84541f", (x, y) => R(x, y, 38, 35, 3, "#d9ab68") + okr(32, x, y, (a, b, i) => K(a, b, 1.5, ["#7c4d26", "#fff6e0", "#8a5a30"][i % 3]))),
    golasy: () => desk + D("M14 74C32 26 104 16 128 58c-6 44-80 66-114 16z", "#4d8a3a", "#2f5f25", 2) + D("M16 74Q70 56 127 58", "", "#86b56c", 2.5) + [[46, 58], [76, 46], [104, 60], [52, 86], [84, 78]].map((q) => E(q[0], q[1], 17, 12, "#a9743f", "#6d4524", 1.2) + S(20, 1, (x, y, i) => K(q[0] + (x - 70) * 13, q[1] + (y - 70) * 8, 1.3, i % 3 ? "#7c4d26" : "#fff6e0"))).join(""),
    rejbak: () => bloczki("#cf9a4c", "#8a5a1f", (x, y) => okr(16, x, y, (a, b, i) => R(a, b, 6, 3.5, 1, i % 2 ? "#a34e2e" : "#f0d08c", "", 0, W(0, 180)))),
    szarlotj: () => bloczki("#dca04c", "#9a5f1f", (x, y) => R(x, y, 40, 37, 3, "#c97f2e") + krat(x, y).replace(/^/, "")),
    kolocz: () => bloczki("#e9c17a", "#b0772f", (x, y, i) => R(x, y, 38, 35, 3, ["#fff3c4", "#3b3548", "#e5b45a", "#fff3c4"][i]) + okr(16, x, y, (a, b) => K(a, b, 2.4, "#e9c17a", "#c08a3e", 0.5))),
    wuzetka: () => bloczki("#4a2a1a", "#2b160c", (x, y) => R(x, y, 38, 35, 3, "#5f3621") + K(x, y, 10, "#fff", "#d9d3c3", 1) + K(x, y - 1, 4, "#c42a27")),
    malinak: () => drew + K(70, 70, 54, "#6d4524") + S(30, 42, mali),
    truskpul: () => drew + K(70, 70, 54, "#6d4524") + S(22, 40, trus),
    kapkras: () => drew + K(70, 70, 54, "#d9cf9a") + pasma(90, 44, "#f6efc9", "#c9bb78", 2.6) + S(16, 42, (x, y) => R(x, y, 11, 2.4, 1, "#e8811c", "", 0, W(0, 180))),
    lodylub: () => lody("#f7e6b0", "#e7a0b4", "#8a5636"),
    lodyslaw: () => lody("#f9e9b8", "#fff6dd", "#f4d98a"),
    lodyjozef: () => lody("#b7475f", "#fbeccb", "#7b5aa0", [[44, 68], [56, 58], [74, 34]].map((q) => K(q[0], q[1], 3, "#6d1f36")).join("")),
    makowiecl: () => zwoj("#e3ad5c", "#a5641f", "#2f2a3c"),
    marchwiak: () => zwoj("#efa03c", "#b9651a", "#3a3142"),
    barszczk: () => zupa(gli, "#e3d6b0", "#f6eed6", pasma(20, 42, "#ece2b4", "#c9bb84", 2.6) + mies(9, 38) + ziel(50, 48)),
    zurz: () => zupa(gli, "#cfbd8a", "#e6d9b0", mies(8, 40) + kost(10, 40, "#fdf3cc", "#cdb26a") + S(20, 46, (x, y) => K(x, y, 1.4, "#fff")) + ziel(30, 48)),
    forszmak: () => zupa(gli, "#a8431d", "#c95f2e", mies(12, 42) + S(9, 42, (x, y) => K(x, y, 6, "#8fae4a", "#5d7d28", 1.4) + K(x, y, 3, "#b9cf7c")) + kost(9, 42, "#e79a83", "#b9604a", 6) + ziel(30, 48)),
    cebulgor: () => zupa(gli, "#d9b866", "#f0dca0", S(12, 40, (x, y) => K(x, y, 6, "none", "#fff8e0", 2) + K(x, y, 3, "none", "#e2c27a", 1.4)) + kost(9, 40, "#d9973f", "#9a5b1c") + ziel(36, 48)),
    jablkowa: () => zupa(bia, "#e3c987", "#f7e8bd", S(11, 40, (x, y) => jab(x, y, W(0, 360))) + S(70, 48, (x, y) => K(x, y, 0.8, "#8a4a1c")) + smiet(70, 66)),
    kisielica: () => zupa(gli, "#b9742c", "#d9983f", S(8, 40, (x, y) => jab(x, y, W(0, 360))) + S(16, 42, (x, y) => E(x, y, 5.5, 3.8, "#f7e8c4", "#b9905a", 0.8, W(0, 180))) + S(40, 48, (x, y) => K(x, y, 0.9, "#6d3514"))),
    kwasnica: () => zupa(gli, "#cdb56a", "#e6d392", pasma(40, 43, "#f6eec4", "#bfa95c", 2.6) + mies(8, 36) + ziel(30, 48)),
    zurek: () => zupa(bia, "#ddd0ab", "#f1e8cc", [[50, 56], [88, 84]].map((q) => jajko(q[0], q[1], 20)).join("") + [[86, 52], [52, 90], [72, 72], [104, 64]].map((q) => kielP(q[0], q[1])).join("") + ziel(50, 48)),
    zurkuj: () => zupa(gli, "#ddd0ab", "#efe5c6", [[50, 54], [90, 58], [56, 90], [88, 90]].map((q) => K(q[0], q[1], 9, "#cbb698") + K(q[0], q[1], 7.5, "#efdfc8")).join("") + jajko(71, 72, 0) + ziel(60, 48)),
    zalewajka: () => zupa(gli, "#cdbb8a", "#e6d9b2", kost(13, 42, "#f7e6a4", "#c9ab52", 10) + grz(6, 40) + skw(16, 44) + ziel(34, 48)),
    kapgroch: () => zupa(gli, "#d9cd98", "#f0e8c4", pasma(50, 43, "#fbf7dc", "#c9bd80", 3) + S(34, 44, (x, y) => K(x, y, 3.6, "#e6bd48", "#b58c22", 0.8))),
    cwikla: () => zupa(bia, "#5a0b28", "#86163f", pasma(80, 44, "#b52a5c", "#5f0d2c", 2.6) + S(26, 44, (x, y) => R(x, y, 7, 1.8, 0.8, "#fbe9dc", "", 0, W(0, 180)))),
    kulasza: () => zupa(gli, "#c9b083", "#e3d0a6", D("M28 74C34 34 104 32 112 72s-80 44-84 2z", "#ecdcb6", "#c0a673", 1.4) + D("M42 62q18-18 36-8t26 0", "", "#fff6de", 4) + skw(34, 40)),
    psiocha: () => zupa(gli, "#d2bd8c", "#ecdcae", D("M28 74C34 34 104 32 112 72s-80 44-84 2z", "#f5e8bf", "#c9ae70", 1.4) + D("M42 62q18-18 36-8t26 0", "", "#fffbea", 4) + skw(38, 40)),
    golchod: () => tal() + [[44, 42, 8], [92, 42, -6], [70, 70, 0], [44, 98, -8], [95, 98, 8]].map((q) => G("translate(".concat(q[0], " ").concat(q[1], ") rotate(").concat(q[2], ")"), R(0, 0, 46, 23, 11, "#b9bf6a", "#7f8a3a", 1.5) + D("M-20-3q18-8 40-1M-18 5q18-5 36 0M-6-11q4 11 0 22", "", "#e3e4a6", 1.6))).join("") + skw(12, 44),
    rogalkon: () => tal("#c9507a") + rog("#edc27a", "#b0772f") + S(60, 50, (x, y) => K(x, y, 1, "#fff")) + S(9, 48, (x, y) => E(x, y, 4, 2.6, "#d9527f", "#a12c57", 0.6, W(0, 180))),
    rogal: () => tal() + rog("#d9973f", "#8a4f16", D("M-24 5C-18-16 18-16 24 5", "", "#fff8e6", 5)) + S(40, 48, (x, y) => K(x, y, 1.5, "#8a5a30")),
    pasztetb: () => pasz("#a5673a", "#6d3a18", ["#d3a27c", "#b9805a", "#8a5a30", "#efd2b4"]),
    paszkarp: () => pasz("#d9a45c", "#9a6a2c", ["#f3dfbd", "#e8811c", "#4d8a3a", "#fff6e4"]),
    pasztcuk: () => pasz("#b0983f", "#6f6a24", ["#dfd58e", "#e8811c", "#6f9a3c", "#a98a5c"]),
    pirogjab: () => chleb("#b9773a", "#6d3f18", "#dfb67c", [[36, 52], [70, 46], [92, 60]].map((q) => jab(q[0], q[1], 20)).join("")),
    chlebkod: () => chleb("#6d4122", "#43230f", "#96683c"),
    chlebdeb: () => chleb("#b0733a", "#6d3f18", "#dcb980", S(70, 1, (x, y, i) => K(62 + (x - 70) * 44, 55 + (y - 70) * 29, 1.2, i % 3 ? "#2b2f3a" : "#f2dcae"))),
    karasie: () => ryba("#e0a444", "#94611c", S(7, 52, (x, y) => K(x, y, 4.5, "none", "#fff6dc", 2), 34) + grz(6, 52) + ziel(26, 50)),
    karppon: () => zupa(bia, "#e9dfc4", "#fbf5e6", "") + ryba("#d99a48", "#94611c", cebK(18, 48) + ziel(34, 48), " "),
    karpb: () => desk + ryba("#b9742c", "#6d3a10", D("M20 118q16-14 34-12M116 24q-12 10-16 22", "", "#3f8a3c", 3) + E(110, 104, 11, 8, "#f7d94a", "#c9a01c", 1.6), " "),
    sledz: () => ryba("#9fb3bf", "#5b7382", S(12, 50, (x, y) => K(x, y, 5, "none", "#fff", 2.2) + K(x, y, 5, "none", "#b98aa8", 0.7)) + ziel(20, 50)),
    piernikz: () => chleb("#5f3318", "#371a09", "#7c4a26", S(16, 1, (x, y, i) => E(62 + (x - 70) * 42, 54 + (y - 70) * 26, 3.6, 2.4, i % 2 ? "#e3b06a" : "#c98240", "#7c4a1a", 0.6, W(0, 180)))),
    miodownik: () => desk + G("rotate(-24 70 70)", R(70, 72, 118, 46, 12, "#6d3a10") + R(70, 70, 114, 42, 11, "#b56a22") + D("M24 60q44-9 90 0", "", "#f0bd72", 5) + [40, 56, 72, 88].map((x) => D("M".concat(x, " 52v38"), "", "#8a4b16", 1.4)).join("") + R(112, 70, 24, 42, 6, "#dda050", "#6d3a10", 1.6)) + S(12, 56, (x, y) => K(x, y, 1.8, "#f0c95a")),
    olejturze: () => D("M56 12h28v22c0 9 20 13 20 32v54q0 9-9 9H45q-9 0-9-9V66c0-19 20-23 20-32z", "#dfeaf0", "#a9bcc7", 2) + D("M58 42c-2 9-17 12-17 27v48q0 7 7 7h44q7 0 7-7V69c0-15-15-18-17-27z", "#e2ac1e") + D("M47 72v40", "", "#fff3b8", 4) + R(70, 11, 32, 14, 4, "#7a5230") + R(74, 92, 42, 32, 4, "#fffdf7", "#c9a866", 1) + [[66, 88], [74, 96], [82, 88], [74, 84]].map((q) => E(q[0], q[1], 2, 3.8, "#8a5a30", "", 0, 20)).join(""),
    miodgod: () => sloik("#8a4310", "#f6c21c", D("M38 58q30 10 64 0", "", "#c9782c", 4) + S(12, 30, (x, y) => K(x, y + 14, 1.4, "#d98a3a"))),
    gruszkisl: () => sloik("#5b1f45", "#c42a27", S(14, 31, (x, y) => D("M-8 5q0-11 8-11t8 11q-8 4-16 0z", "#f4e2a4", "#b99a4a", 0.8, "translate(".concat(l(x), " ").concat(l(y + 14), ") rotate(").concat(W(0, 360) | 0, ")")))),
    konfroz: () => sloik("#c22f68", "#fbe3ec", S(20, 31, (x, y) => E(x, y + 14, 7, 4.5, "#e2628f", "#96184a", 0.8, W(0, 180)))),
    bezaostr: () => {
      let s = E(70, 76, 64, 44, "#c3d3dc") + E(70, 74, 62, 41, "#f4f8fa");
      for (let i = 0; i < 14; i++) {
        const q = i / 14 * 6.2832;
        s += K(70 + 44 * Math.cos(q), 70 + 25 * Math.sin(q), 13, "#f3e2c2", "#d3b98a", 1);
      }
      return s + E(70, 69, 45, 26, "#fbf1dc") + D("M36 66q18-14 34-4t34-4M44 80q16-9 28-2t26-3", "", "#e2cba0", 2.4) + D("M50 54q14-7 30-4", "", "#fff", 4);
    },
    pasztecg: () => desk + [[42, 42], [98, 42], [42, 98], [98, 98], [70, 70]].map((q, i) => G("translate(".concat(q[0], " ").concat(q[1], ") rotate(").concat(i * 17 - 20, ")"), R(0, 0, 40, 31, 5, "#d9973f", "#94591a", 1.6) + D("M-14-9l28 18M-14 9l28-18", "", "#f3cd8b", 2.4) + K(0, 0, 4.5, "#6d4a2c") + S(9, 1, (x, y) => R((x - 70) * 15, (y - 70) * 11, 4, 2, 1, "#ffe79a", "", 0, W(0, 180))))).join(""),
    plackisocz: () => tal() + plac("#c98240", "#7c4514", "#8f5120", ziel(22, 46) + smiet(70, 64)),
    moskole: () => tal() + plac("#ecd6a4", "#b08a4c", "#a5743a", R(70, 70, 15, 13, 2.5, "#fbe58a", "#cfae3c", 1, 14) + ziel(16, 40)),
    plince: () => tal() + plac("#d9a04a", "#94611c", "#b0762c", smiet(70, 62) + smiet(76, 72)),
    proziaki: () => desk + plac("#f0dcb0", "#b9935a", "#a87443", R(70, 70, 15, 13, 2.5, "#fbe58a", "#cfae3c", 1, 14)),
    ruchanki: () => tal("#c42a27") + plac("#dfa24a", "#94611c", "#c07f30", S(120, 48, (x, y) => K(x, y, 1, "#fff"))),
    kaczkaz: () => K(70, 70, 67, "#c3d3dc") + K(70, 70, 65, "#f4f8fa") + S(9, 56, (x, y, i) => i % 2 ? K(x, y, 7, "#4a2347", "#2c1029", 1) : jab(x, y, W(0, 360)), 48) + E(72, 74, 42, 30, "#7c3a12") + E(72, 72, 40, 28, "#b9662a") + D("M46 62q22-18 50-5", "", "#e6a765", 6) + G("translate(38 88) rotate(34)", E(0, 0, 19, 10, "#a5561f", "#6d2f0c", 1.5) + R(-23, 0, 14, 5, 2.5, "#f6ecd6", "#b9a780", 0.8)) + G("translate(108 88) rotate(-34)", E(0, 0, 19, 10, "#a5561f", "#6d2f0c", 1.5) + R(23, 0, 14, 5, 2.5, "#f6ecd6", "#b9a780", 0.8)) + D("M60 80q12 8 26 0", "", "#7c3a12", 2),
    kogutkaz: () => {
      const o = "#8a4f16", a = "#d18a35", j = "#e3a650", s = "#f8d596";
      const pas = (d, w) => '<path d="'.concat(d, '" fill="none" stroke="').concat(o, '" stroke-width="').concat(w + 2.6, '" stroke-linecap="round"/><path d="').concat(d, '" fill="none" stroke="').concat(a, '" stroke-width="').concat(w, '" stroke-linecap="round"/><path d="').concat(d, '" fill="none" stroke="').concat(j, '" stroke-width="').concat(w * 0.55, '" stroke-linecap="round"/>'), bl = (d, w) => '<path d="'.concat(d, '" fill="none" stroke="').concat(s, '" stroke-width="').concat(w || 2.4, '" stroke-linecap="round"/>');
      const K2 = ["M52 82C34 84 20 98 18 112", "M50 76C30 72 14 80 9 92", "M50 70C32 58 16 58 8 66", "M54 64C40 44 26 38 15 42", "M60 60C54 38 44 26 32 22"];
      return '<rect x="4" y="13" width="132" height="118" rx="16" fill="#8f6437"/><rect x="6.500" y="12.500" width="127" height="113" rx="14" fill="#c79a63"/><path d="M12 34q30 5 58 0t58 0M12 104q30 5 58 0t58 0" fill="none" stroke="#b48750" stroke-width="1.200"/><g transform="translate(9 11) scale(.88)">' + K2.map((d) => pas(d, 13)).join("") + ["M42 85q-12 6-17 16", "M38 75q-13 0-21 8", "M37 63q-11-5-20-2", "M43 54q-7-9-17-11", "M52 45q-5-10-13-16"].map((d) => bl(d)).join("") + pas("M66 106v11q0 5 8 5", 10) + pas("M85 105v12q0 5 8 5", 10) + '<path d="M39 78c0-18 17-23 31-23 10 0 13-8 15-18 2-12 11-19 22-18 11 1 17 10 16 20-1 14-2 25-5 37-6 21-22 36-44 36-20 0-35-15-35-34z" fill="'.concat(a, '" stroke="').concat(o, '" stroke-width="2.200"/><path d="M46 79c1-13 14-17 26-17 13 0 17-10 19-22 2-10 8-14 15-14 8 0 12 7 11 14-1 13-3 23-6 34-5 18-18 29-36 29-16 0-29-10-29-24z" fill="').concat(j, '"/>') + [[93, 20], [102, 13], [112, 14], [120, 21]].map((q) => '<circle cx="'.concat(q[0], '" cy="').concat(q[1], '" r="6.500" fill="').concat(a, '" stroke="').concat(o, '" stroke-width="1.800"/><circle cx="').concat(q[0] - 1, '" cy="').concat(q[1] - 1.5, '" r="3" fill="').concat(s, '"/>')).join("") + '<path d="M121 33q10 1 12 5-3 5-12 6z" fill="'.concat(a, '" stroke="').concat(o, '" stroke-width="1.800" stroke-linejoin="round"/><path d="M118 47q9 2 8 11-3 7-9 3-3-7 1-14z" fill="').concat(a, '" stroke="').concat(o, '" stroke-width="1.600"/><circle cx="109" cy="35" r="3" fill="#4a2338"/><circle cx="108" cy="34" r=".9" fill="#fff"/>') + '<path d="M54 78c9-10 28-11 39-2-3 15-16 22-28 19-8-2-12-9-11-17z" fill="'.concat(a, '" stroke="').concat(o, '" stroke-width="1.800"/><path d="M64 77q5 7 4 16M74 74q5 9 3 19M84 74q3 8-1 15" fill="none" stroke="').concat(o, '" stroke-width="1.500" stroke-linecap="round"/>') + bl("M98 44q-2 14-9 22", 3) + bl("M56 72q8-6 18-6", 2.6) + "</g>";
    },
    oscypek: () => desk + G("rotate(-28 70 66)", D("M12 66q8-7 16-7 12-17 42-17t42 17q8 0 16 7-8 7-16 7-12 17-42 17T28 73q-8 0-16-7z", "#d99a3c", "#8a5516", 2) + D("M50 44v44M70 42v48M90 44v44", "", "#a86a20", 2) + D("M55 55l10 11-10 11M85 55L75 66l10 11", "", "#a86a20", 2) + D("M34 58q20-13 50-11", "", "#f6d28c", 4)),
    pyry: () => tal() + [[44, 52, 10], [52, 92, -20], [92, 96, 20]].map((q) => E(q[0], q[1], 20, 15, "#c9a05a", "#8a6226", 1.4, q[2]) + E(q[0] + 2, q[1] - 1, 13, 8, "#fbeeb8", "", 0, q[2])).join("") + K(94, 54, 23, "#fff", "#d9d3c3", 1.2) + S(20, 18, (x, y) => R(x, y, 4, 1.8, 0.8, "#4d8a3a", "", 0, W(0, 180)), 0, 94, 54),
    piernik: () => desk + [[44, 46, -12], [98, 50, 14], [68, 98, 0]].map((q) => G("translate(".concat(q[0], " ").concat(q[1], ") rotate(").concat(q[2], ")"), D("M0 25C-34 2-24-22-9-20q7 1 9 8 2-7 9-8C24-22 34 2 0 25z", "#8a4b22", "#5a2c10", 2) + D("M0 18C-24 1-18-15-9-14q6 1 9 8 3-7 9-8C18-15 24 1 0 18z", "", "#fff", 1.8) + K(0, 2, 2.6, "#e3372f"))).join(""),
    niebo: () => tal() + [[44, 48, -20], [52, 66, -10]].map((q) => R(q[0], q[1], 42, 15, 6, "#b5563a", "#7a2f1c", 1.4, q[2]) + R(q[0], q[1] - 4, 34, 3, 1.5, "#f3cdb8", "", 0, q[2])).join("") + [[92, 50], [102, 72], [84, 72]].map((q) => K(q[0], q[1], 12, "#f1e6c6", "#b9a877", 1.2)).join("") + [[50, 94], [66, 102], [84, 98]].map((q, i) => E(q[0], q[1], 9, 6.5, ["#4a2347", "#e08a2c", "#4a2347"][i], "#3a1a2c", 1, 20)).join(""),
    rolada: () => tal() + D("M80 30c22 0 36 16 34 36-14 8-34 4-38-10s-4-22 4-26z", "#7a2a5c", "#4d1539", 1.4) + pasma(10, 14, "#a8508a", "#4d1539", 2).replace(/^/, "") + [[42, 46], [58, 34], [40, 68]].map((q) => K(q[0], q[1], 12, "#f3e8c4", "#b9a877", 1.2) + K(q[0], q[1], 4, "#c98240")).join("") + [[56, 96], [86, 92]].map((q) => K(q[0], q[1], 17, "#5f2c14") + K(q[0], q[1], 15, "#9a5030") + D("M0 0c4-4 7 2 2 5s-10-2-7-7 11-3 10 5", "", "#f0d0a0", 2.4, "translate(".concat(q[0], " ").concat(q[1], ")")) + K(q[0] + 1, q[1], 2.4, "#7d9a3c")).join(""),
    pasztecik: () => tal("#c42a27") + [[46, 48, -24], [94, 54, 20], [66, 96, -6]].map((q) => G("translate(".concat(q[0], " ").concat(q[1], ") rotate(").concat(q[2], ")"), R(0, 0, 54, 25, 12, "#c98232", "#84501a", 1.6) + D("M-19-5q18-6 36-1", "", "#f3cd8b", 3.4) + E(23, 0, 4, 8, "#7c4524"))).join(""),
    paprykarz: () => sloik("#c4502a", "#1f5fa8", S(60, 31, (x, y, i) => E(x, y + 14, 2.8, 1.5, i % 4 ? "#fbeed8" : "#8a2a14", "", 0, W(0, 180)))),
    maczanka: () => tal() + K(70, 68, 43, "#8a5020") + D("M30 84q40 30 80 0v10q-40 30-80 0z", "#7c3a16") + D("M27 74q6-9 14-2t14 0 14 0 14 0 14 0 16 2q-1 12-12 16-30 12-62 0-11-4-12-16z", "#a9573a", "#6d2f18", 1.4) + D("M27 68C28 34 112 34 113 68q-43 14-86 0z", "#dfa24a", "#94611c", 1.6) + D("M42 54q16-13 38-11", "", "#f7d79a", 5) + S(16, 1, (x, y) => E(70 + (x - 70) * 28, 55 + (y - 70) * 10, 1.6, 0.9, "#6d4524", "", 0, W(0, 180))),
    paczost: () => tal("#c42a27") + [[45, 47], [95, 47], [45, 95], [70, 71]].map((q) => K(q[0], q[1], 23, "#7d431a") + K(q[0], q[1] - 1, 21, "#c07a35") + K(q[0], q[1] - 2, 14, "#d69349")).join("") + G("translate(97 97) rotate(-20)", E(0, 0, 24, 20, "#7d431a") + E(0, 0, 22, 18, "#f7e3b0") + E(0, 1, 11, 8, "#8f1230") + E(-3, -1, 4, 2.5, "#d2405f")) + S(110, 50, (x, y) => K(x, y, 1, "#fff")),
    kisowies: () => zupa(gli, "#a9a08d", "#c9c1ae", D("M38 62q14-14 32-6t32-4M40 84q16-12 32-4t28-6", "", "#e4ddcc", 4) + S(26, 44, (x, y) => E(x, y, 2.6, 1.5, "#8e8470", "", 0, W(0, 180)))),
    piergrz: () => pier(["#ecdcae", "#6d4524", "#c9b46a", "#8a5a30"], grz(5, 42) + pasma(9, 44, "#f1e6b8", "#bda55f", 2.4)),
    racumak: () => tal("#c42a27") + [[45, 45, -25], [95, 45, 25], [44, 92, 25], [70, 69, 0]].map((q) => E(q[0], q[1], 25, 15, "#9c5a22", "", 0, q[2]) + E(q[0], q[1] - 1.5, 23.5, 13.5, "#dfa14e", "", 0, q[2]) + E(q[0] - 3, q[1] - 5, 11, 3, "#f3cd8b", "", 0, q[2])).join("") + G("translate(96 94) rotate(-20)", E(0, 0, 25, 15, "#9c5a22") + E(0, 0, 23, 13, "#f7e6bd") + E(0, 0, 15, 7, "#2f2a3c") + S(18, 1, (x, y) => K((x - 70) * 13, (y - 70) * 5, 0.8, "#6a6480"))) + S(110, 50, (x, y) => K(x, y, 0.9, "#fff")),
    zawijok: () => tal() + [[42, 44, -12], [96, 44, 10], [42, 97, 10], [96, 97, -10]].map((q) => G("translate(".concat(q[0], " ").concat(q[1], ") rotate(").concat(q[2], ")"), R(0, 0, 42, 19, 9, "#c9a558", "#8a6a2b", 1.5) + D("M-17-3q16-6 34-1M-16 4q16-4 32 0", "", "#e6cc8d", 1.6) + D("M-6-9q4 9 0 18", "", "#a88238", 1.2))).join("") + G("translate(70 71)", R(0, 0, 44, 21, 10, "#c9a558", "#8a6a2b", 1.5) + E(14, 0, 8.5, 9.5, "#f3e3a6", "#8a6a2b", 1.2) + S(14, 1, (x, y, i) => K(14 + (x - 70) * 6, (y - 70) * 7, 1.1, i % 2 ? "#e0b93e" : "#fffbe8"))) + ziel(16, 46),
    korowaj: () => drew + K(70, 72, 50, "#7a4318") + K(70, 70, 49, "#c98038") + K(70, 70, 41, "#dc9a4c") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((i) => {
      const a = i * 22.5;
      return G("translate(70 70) rotate(".concat(a, ") translate(0 -44)"), D("M-9 0q9-9 18 0-9 6-18 0z", "#efbe72", "#9a5a20", 1));
    }).join("") + [0, 1, 2, 3, 4, 5].map((i) => {
      const a = i * 60 * Math.PI / 180, x = 70 + 27 * Math.cos(a), y = 70 + 27 * Math.sin(a);
      return i % 2 ? G("translate(".concat(l(x), " ").concat(l(y), ")"), E(0, 2, 8, 5.5, "#f4cd88", "#9a5a20", 1) + K(6, -4, 3.8, "#f4cd88", "#9a5a20", 1) + D("M9.500-4.500l4 1-4 1.500z", "#9a5a20") + K(6.8, -5, 0.8, "#4a2a10")) : K(x, y, 8.5, "#f4cd88", "#9a5a20", 1.1) + D("M".concat(l(x), " ").concat(l(y), "c3-3 5 2 1 4s-8-2-5-6 9-2 9 3"), "", "#9a5a20", 1.2);
    }).join("") + K(70, 70, 11, "#f7d798", "#9a5a20", 1.2) + [0, 72, 144, 216, 288].map((a) => G("translate(70 70) rotate(".concat(a, ")"), D("M-4-3q4-9 8 0", "#efbe72", "#9a5a20", 1))).join("") + K(70, 70, 3, "#9a5a20"),
    kolaczj: () => desk + G("translate(66 50)", D("M-46 20C-40-32 40-32 46 20c-9 8-15 5-20-3C16 0-16 0-26 17c-5 8-11 11-20 3z", "#a8642a", "#6d3a14", 2) + D("M-34 0C-22-18 20-18 34-1", "", "#d9994f", 5) + [-26, -9, 9, 26].map((x) => D("M".concat(x, " ").concat(l(-13 + Math.abs(x) * 0.28), "l").concat(x < 0 ? 5 : -5, " 12"), "", "#f2d199", 3.4)).join("")) + G("translate(82 100) rotate(-6)", E(0, 0, 31, 18, "#7c4419") + E(0, 0, 28, 15.5, "#f0d6a0") + E(0, 1, 20, 9.5, "#fbf3d6") + S(44, 1, (x, y, i) => K((x - 70) * 18, 1 + (y - 70) * 8, 1.2, i % 2 ? "#e9b93a" : "#f4cf62")) + E(-6, 1, 4.5, 3, "#4a2140") + E(8, 2, 4.5, 3, "#4a2140")),
    pierjag: () => bloczki("#e6b45c", "#9a5f1e", (x, y) => R(x, y + 2, 40, 20, 3, "#fbefc2") + S(30, 1, (a, b, i) => K(x + (a - 70) * 18, y + 2 + (b - 70) * 8, 1.3, i % 5 ? "#eec04a" : "#4d8a3a"))),
    napojz: () => E(70, 128, 40, 5, "#c3d3dc") + D("M40 26h60l-7 96q-.5 5-6 5H53q-5.500 0-6-5z", "#f4f8fa", "#a9bcc7", 2) + D("M43 44h54l-5.500 75q-.5 4-5 4h-33q-4.500 0-5-4z", "#dcc66a") + E(70, 44, 27, 5, "#ecdc92") + [[56, 70, 20], [80, 86, -25], [62, 102, 60]].map((q) => R(q[0], q[1], 20, 8, 2.5, "#d8637a", "#a63a52", 1, q[2]) + R(q[0], q[1], 16, 2, 1, "#f2a9b5", "", 0, q[2])).join("") + G("translate(24 -18)", mieta) + G("translate(-14 -30) scale(.9)", D("M72 90V40", "", "#3f8a3c", 3) + mieta) + D("M50 54l4 56", "", "#fff", 3).replace("/>", ' opacity=".6"/>'),
    gubinka: () => tal() + klus("#f3e6c4", "#b9a877", 20, 18, G("translate(70 70)", K(0, 0, 11, "#5b2a6b", "#371343", 1.4) + E(0, 0, 4, 6, "#a5743a")) + S(50, 46, (x, y) => K(x, y, 1.1, "#c98240")))
  };
  const go = {};
  window.RYSUNEK = (k) => {
    if (!RY[k]) return "";
    if (!go[k]) {
      zi = 7;
      go[k] = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 140">' + RY[k]() + "</svg>");
    }
    return go[k];
  };
}

;(() => {
  const $ = (i) => document.getElementById(i), I = () => PNW.S().lang === "en" ? 1 : 0, esc = PNW.esc;
  const T = [
    { h: "Smaki", sub: "Czego spróbować na miejscu i jak zrobić to potem w domu.", cnt: (a, b) => "Spróbowane: ".concat(a, " z ").concat(b), his: "Skąd to się wzięło", where: "Gdzie zjeść", rec: "Zrób to w domu", ing: "Składniki", tip: "Wskazówka", al: "Alergeny", ask: "Zawsze zapytaj w lokalu.", wege: "wege", sez: "poza sezonem", ate: "Zaznacz: spróbowane", aten: (d) => "Spróbowane ".concat(d), plan: "Dodaj do planu", inp: "Jest w planie", map: "Sprawdź w Google Maps", find: "Poszukaj na mapie", none: "Nie mam jeszcze pewnego lokalu. Znasz dobry? Dopisz go niżej.", unv: "Lokale znalezione w internecie. Zadzwoń, czy danie jest dziś w karcie.", ph: "Dodaj zdjęcie", src: "Źródło", own: "Dodaj własny smak", on: "Co to za danie?", ow: "Gdzie to podają?", onn: "Notatka, przepis albo rada", oadd: "Dodaj", mine: "Mój smak", del: "Usuń", sure: "Na pewno?", priv: "Zdjęcia i własne smaki widzisz tylko Ty. Zostają w tym urządzeniu.", nost: "Ta przeglądarka nie zapisze zdjęcia na stałe. Zniknie po zamknięciu strony.", bad: "Nie udało się otworzyć tego zdjęcia.", max: "Przy jednym daniu mieszczą się 4 zdjęcia.", big: "Zdjęcie" },
    { h: "Local flavours", sub: "What to try here, and how to make it later at home.", cnt: (a, b) => "Tried: ".concat(a, " of ").concat(b), his: "Where it comes from", where: "Where to eat it", rec: "Make it at home", ing: "Ingredients", tip: "Tip", al: "Allergens", ask: "Always ask the venue.", wege: "vegetarian", sez: "out of season", ate: "I’ve tried it", aten: (d) => "Tried on ".concat(d), plan: "Add to plan", inp: "In your plan", map: "Check in Google Maps", find: "Search on the map", none: "No confirmed place yet. Know a good one? Add it below.", unv: "Places found online. Call to check the dish is on today.", ph: "Add a photo", src: "Source", own: "Add your own flavour", on: "What is the dish?", ow: "Where do they serve it?", onn: "Note, recipe or tip", oadd: "Add", mine: "My flavour", del: "Delete", sure: "Are you sure?", priv: "Only you can see your photos and flavours. They stay on this device.", nost: "This browser cannot keep the photo. It will disappear when you close the page.", bad: "This photo could not be opened.", max: "Each dish can hold 4 photos.", big: "Photo" }
  ], L = () => T[I()];
  const KJ = { cebularz: { d: "lublin", r: 2014 }, obwarzanek: { d: "krakow", r: 2010 }, flakip: { d: "swidnik", r: 2016, l: 1 }, piernow: { d: "lubartow", r: 2008, l: 1 }, golponiat: { r: 2026, l: 1 }, wygnan: { r: 2026, l: 1 }, bandzwol: { r: 2024, l: 1 }, kielbron: { r: 2015, l: 1 }, pierog: { d: "bilgoraj" }, ges: { d: "chelm" }, oscypek: { r: 2008 }, kolocz: { r: 2011 } };
  const MI = {};
  "golponiat:Poniatowa,klusleon:Leonin,wygnan:Wygnanka,bandzwol:Żyrzyn,kielbron:Bronice,kogutkaz:Kazimierz Dolny,pieremiacze:Terespol,sekaczp:Huszcza,dziedziuchy:Dokudów,gryczakj:Janów Lubelski,gryczok:Godziszów,malinak:Kraśnik,kapkras:Rzeczyca Ziemiańska,lodylub:Lubartów,makowiecl:Lubartów,pierskrom:Wola Skromowska,barszczk:Karczmiska,golchod:Chodel,rogalkon:Końskowola,pasztetb:Bronice,parowance:Żakowola,pierolsz:Olszewnica,paszkarp:Sierskowola,pirogjab:Ułęż,karasie:Zabrodzie,piernikz:Włodawa,olejturze:Turze Rogi,chlebkod:Kodeń,lodyslaw:Sławatycze,cebulgor:Goraj,lodyjozef:Józefów,miodgod:Godziszów,gruszkisl:Kraśnik,bezaostr:Ostrów Lubelski,pasztecg:Lubartów,marchwiak:Kąkolewnica,paczkizak:Żakowola,szarlotj:Józefów nad Wisłą,karppon:Poniatowa,truskpul:Puławy,konfroz:Końskowola,pasztcuk:Swaty,chlebdeb:Urszulin,flakip:Piaski,cebulakz:Żuków,zurz:Żuków,golasy:Izbica,pierbob:Dobryniów,kapgroch:Gorzków,jablkowa:Stefankowice,plackisocz:Werbkowice,cwikla:Werbkowice,miodownik:Jaszczów,kieldrat:Dratów,kaczkaz:Zamość,kisielica:Skierbieszów,karpb:Bełżec,kulasza:Księżpol,cebularz:Lublin,forszmak:Lublin,pierog:Biłgoraj,ges:Chełm,piernow:Nowodwór".split(",").forEach((x) => {
    const q = x.split(":");
    MI[q[0]] = q[1];
  });
  const GD = {};
  Object.keys(SMAKI).forEach((m) => Object.keys(SMAKI[m]).forEach((k) => (GD[k] = GD[k] || []).push(m)));
  const LUB = GD.cebularz, odl = (m) => {
    const a = MIASTA[c()], b = MIASTA[m];
    return Math.hypot((a.lon - b.lon) * 0.63, a.lat - b.lat) * 111.3;
  }, dal = (k) => GD[k].reduce((z, m) => Math.min(z, odl(m)), 1e9);
  const dorosli = () => {
    const S = PNW.S();
    return !(S.who === "fam" || S.ok === "wnuki" || S.ok === "szkola" || S.ok === "kolonie");
  };
  const kolej = (a, b) => (KJ[b] && KJ[b].d === c() ? 1 : 0) - (KJ[a] && KJ[a].d === c() ? 1 : 0) || GD[a].length - GD[b].length;
  const MISKA = '<i class="smi"><svg viewBox="0 0 24 24" width="46" height="46" aria-hidden="true" fill="none" stroke="#17301f" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"><path d="M3.500 12h17a8.500 6.500 0 0 1-5.500 7H9a8.500 6.500 0 0 1-5.500-7zM9.500 9c-1.500-1.500 1-2.500 0-4.500M14 9c-1.500-1.500 1-2.500 0-4.500"/></svg></i>';
  const KI = { s: ["M5 9h14l-1.500 10h-11zM8 9l3-5M16 9l-3-5M10 12.500v3.500M14 12.500v3.500", "Składniki", "Ingredients"], p: ["M6 3.500h12v17H6zM9 8h6M9 12h6M9 16h4", "Przepis", "Recipe"], k: ["M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0", "Gdzie kupić", "Where to buy"], z: ["M9 14.500l6-6M10.500 7l2-2a4 4 0 0 1 5.700 5.700l-2 2M13.500 17l-2 2a4 4 0 0 1-5.700-5.700l2-2", "Źródło", "Source"] };
  const his = (k, i) => {
    const h = POTRAWY[k].h[i];
    return KJ[k] && KJ[k].r ? h.replace(/ ?[^.!?]*(Liście Produktów|Listę Produktów|w Unii|całej Unii|traditional products|the EU)[^.!?]*20\d\d[^.!?]*[.!]/g, "").trim() : h;
  };
  const glowaK = (k, p, i) => {
    const w = (q) => '<i><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="#17301f" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="'.concat(KI[q][0], '"/></svg></i>').concat(KI[q][1 + i]), u = RYSUNEK(k), j = KJ[k] || {};
    return '<div class="kkr"><div class="kkp">'.concat((p.k ? ["s", "p", "k"] : ["k"]).map((q) => '<button type="button" class="skq" data-kj="'.concat(q, '">').concat(w(q), "</button>")).join(""), '<a class="skq" href="').concat(p.zr, '" target="_blank" rel="noopener">').concat(w("z"), "</a></div>").concat(u ? '<img class="kkh" src="'.concat(u, '" alt="" width="240" height="240">') : MISKA.replace("smi", "smi smd"), '</div><div class="kkd">').concat(j.r ? "<small>".concat(j.l ? i ? "On the national list of traditional products since" : "Na Liście Produktów Tradycyjnych od" : i ? "Name protected in the EU since" : "Nazwa chroniona w Unii od", "</small><b>").concat(j.r, "</b>") : "", "<p>").concat(esc(his(k, i)), "</p></div>");
  };
  const Y = () => {
    const y = PNW.Y();
    y.jadl = y.jadl || {};
    y.smaki = y.smaki || [];
    return y;
  }, c = () => PNW.S().miasto, today = () => {
    const d = /* @__PURE__ */ new Date();
    return "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0"));
  }, dt = (d) => (/* @__PURE__ */ new Date(d + "T12:00")).toLocaleDateString(PNW.S().lang);
  let db = null, F = {}, stale = true;
  const ready = new Promise((r) => {
    try {
      const q = indexedDB.open("pnw-zdjecia", 1);
      q.onupgradeneeded = () => q.result.createObjectStore("z", { keyPath: "id" });
      q.onsuccess = () => {
        db = q.result;
        const g = db.transaction("z").objectStore("z").getAll();
        g.onsuccess = () => {
          g.result.forEach((z) => (F[z.k] = F[z.k] || []).push(z));
          r();
        };
        g.onerror = () => r();
      };
      q.onerror = q.onblocked = () => r();
    } catch (e) {
      r();
    }
  });
  const put = (z) => new Promise((r) => {
    if (!db) return r(false);
    try {
      const t = db.transaction("z", "readwrite");
      t.objectStore("z").put(z);
      t.oncomplete = () => r(true);
      t.onerror = t.onabort = () => r(false);
    } catch (e) {
      r(false);
    }
  }), rm = (id) => {
    try {
      db && db.transaction("z", "readwrite").objectStore("z").delete(id);
    } catch (e) {
    }
  };
  const shrink = (f) => new Promise((ok, no) => {
    const u = URL.createObjectURL(f), i = new Image();
    i.onload = () => {
      const k = Math.min(1, 1200 / Math.max(i.naturalWidth, i.naturalHeight)), v = document.createElement("canvas");
      v.width = Math.round(i.naturalWidth * k);
      v.height = Math.round(i.naturalHeight * k);
      v.getContext("2d").drawImage(i, 0, 0, v.width, v.height);
      URL.revokeObjectURL(u);
      const d = v.toDataURL("image/jpeg", 0.8);
      d.length > 200 ? ok(d) : no();
    };
    i.onerror = () => {
      URL.revokeObjectURL(u);
      no();
    };
    i.src = u;
  });
  window.FOTY = { gotowe: ready, daj: (k) => F[k] || [], dodaj: (k, f) => shrink(f).then((d) => {
    const z = { id: "f" + Date.now() + Math.random().toString(36).slice(2, 6), k, d };
    return put(z).then((ok) => {
      if (ok) (F[k] = F[k] || []).push(z);
      return ok;
    });
  }), usun: (k, id) => {
    F[k] = (F[k] || []).filter((z) => z.id !== id);
    rm(id);
  } };
  const say = (t) => {
    $("sm").textContent = t;
    clearTimeout(say.t);
    say.t = setTimeout(() => $("sm").textContent = "", 6e3);
  };
  let big = null;
  const maps = (q) => "https://www.google.com/maps/search/?api=1&query=".concat(encodeURIComponent(q));
  const photos = (k) => '<div class="sph">'.concat((F[k] || []).map((z, i) => '<button type="button" data-big="'.concat(esc(z.id), '" data-k="').concat(esc(k), '" aria-label="').concat(L().big, " ").concat(i + 1, '"><img src="').concat(z.d, '" alt=""></button>')).join(""), '<label class="sadd">').concat(L().ph, '<input type="file" accept="image/*" data-ph="').concat(esc(k), '"></label></div>');
  const ateBtn = (k) => {
    const d = Y().jadl[k];
    return '<button type="button" data-ate="'.concat(esc(k), '" aria-pressed="').concat(!!d, '">').concat(d ? "✓ " + L().aten(dt(d)) : L().ate, "</button>");
  };
  let wid = "";
  const wl = (k) => k[0] === "w" && Y().smaki.filter((s) => "w" + s.id === k)[0] || null, jestK = (k) => !!(k && k !== "*" && (GD[k] || wl(k)));
  const kaf = (k, n, m, ok, u) => '<button type="button" class="smk" data-sm="'.concat(esc(k), '">').concat(ok ? '<em aria-hidden="true">✓</em>' : "").concat(u ? '<img src="'.concat(u, '" alt="" width="118" height="118">') : MISKA, "<b>").concat(esc(n), "</b>").concat(m ? "<span>".concat(esc(m), "</span>") : "").concat(ok ? '<span class="smo">'.concat(I() ? "Tried" : "Spróbowane", "</span>") : "", "</button>");
  const karta = (k) => {
    const l = L(), i = I(), s = wl(k);
    if (s) return '<article class="skj" data-s="'.concat(k, '"><h2>').concat(esc(s.n), '</h2><p class="kkf">').concat(esc([l.mine, s.g, dt(s.d)].filter(Boolean).join(", ")), "</p>").concat(photos(k)).concat(s.t ? '<p class="pre">'.concat(esc(s.t), "</p>") : "").concat(s.g ? '<p><a href="'.concat(maps(s.g + " " + PNW.C().nazwa[0]), '" target="_blank" rel="noopener">').concat(l.map, "</a></p>") : "", '<div class="bar"><button type="button" data-od="').concat(+s.id, '">').concat(l.del, "</button></div></article>");
    const p = POTRAWY[k], tu = SMAKI[c()] && SMAKI[c()][k] ? c() : GD[k].slice().sort((a, b) => odl(a) - odl(b))[0], C = MIASTA[tu], moje = tu === c(), plan = PNW.plan(), mon = (/* @__PURE__ */ new Date(PNW.S().date + "T12:00")).getMonth() + 1, off = p.sez && !p.sez.includes(mon);
    const W = SMAKI[tu][k].map((x, j) => {
      const own = Array.isArray(x), q0 = own ? null : C.miejsca && C.miejsca[x];
      if (!own && !q0) return "";
      const nm = own ? x[0] : q0.n[i], q = own ? x.join(" ") : q0.n[0] + " " + C.nazwa[0], inn = plan.some((o) => own ? o.name === nm : moje && o.key === x);
      return '<div class="sw"><p><b>'.concat(esc(nm), "</b>").concat(own || q0.adr ? "<br><small>".concat(esc(own ? x[1] : q0.adr), "</small>") : "", "</p>").concat(own || moje ? '<button type="button" data-pl="'.concat(k, '" data-t="').concat(tu, '" data-j="').concat(j, '"').concat(inn ? " disabled" : "", ">").concat(inn ? l.inp : l.plan, "</button>") : "<span></span>", '<a href="').concat(maps(q), '" target="_blank" rel="noopener">').concat(l.map, "</a></div>");
    }).join("");
    return '<article class="skj" data-s="'.concat(k, '"><h2>').concat(esc(p.n[i]), '</h2><p class="kkf">').concat(esc(p.d[i]), "</p>").concat(MI[k] || p.wege || off ? '<p class="kkf"><b>'.concat(esc([MI[k], p.wege && l.wege, off && l.sez].filter(Boolean).join(", ")), "</b></p>") : "").concat(glowaK(k, p, i), '<h3 data-cz="k">').concat(i ? "Where to try it" : "Gdzie spróbować", "</h3>").concat(W || "<p>".concat(p.br ? esc(p.br[i]).replace("Dopisz go niżej", "Dopisz go w Lokalnych smakach").replace("Dopisz je niżej", "Dopisz je w Lokalnych smakach").replace("Add it below", "Add it in Local flavours") : l.none.replace("Dopisz go niżej", "Dopisz go w Lokalnych smakach").replace("Add it below", "Add it in Local flavours"), "</p>")).concat(W ? '<p class="sn">'.concat(p.gd ? esc(p.gd[i]) + " " : "").concat(l.unv, "</p>") : "", '<p><a href="').concat(maps(p.n[0] + " " + (p.m || C.nazwa[0])), '" target="_blank" rel="noopener">').concat(l.find, "</a>").concat(window.SKOKI && window.JESTT && JESTT("z", "jed") ? ' <button type="button" class="nmp" data-sk="z|jed||">'.concat(i ? "Places to eat nearby" : "Lokale w okolicy", "</button>") : "", "</p>\n").concat(p.k ? '<h3 data-cz="s">'.concat(l.ing, "</h3><p>").concat(esc(p.s[i]), '.</p><h3 data-cz="p">').concat(l.rec, "</h3><ol>").concat(p.k[i].map((x) => "<li>".concat(esc(x), "</li>")).join(""), "</ol>") : "").concat(p.w ? '<p class="st"><b>'.concat(l.tip, ":</b> ").concat(esc(p.w[i]), "</p>") : "", '<p class="sn">').concat(l.al, ": ").concat(esc(p.al[i]), ". ").concat(l.ask, "</p>").concat(photos(k), '<div class="bar">').concat(ateBtn(k), "</div></article>");
  };
  const draw = () => {
    const l = L(), i = I(), J = Y().jadl, D = Object.keys(SMAKI[c()] || {}).filter((k2) => dorosli() || !POTRAWY[k2].dor).sort(kolej), lub = LUB.indexOf(c()) >= 0;
    if (wid && wid !== "*" && !jestK(wid) || wid === "*" && !lub) wid = "";
    const k = jestK(wid) ? wid : "", mine = Y().smaki.filter((s) => wid === "*" || s.c === c()), A = wid === "*" ? Object.keys(GD).filter((k2) => GD[k2].some((m) => LUB.indexOf(m) >= 0)).map((k2) => [Math.round(dal(k2)), k2]).sort((a, b) => a[0] - b[0] || kolej(a[1], b[1])).map((q) => q[1]) : D;
    $("smaki").classList.toggle("sm1", !!k);
    $("sh").textContent = l.h;
    $("spriv").textContent = l.priv;
    $("ssub").innerHTML = !k && lub ? '<span class="lsw">'.concat([["", i ? "From here" : "Stąd"], ["*", i ? "All Lubelskie" : "Całe Lubelskie"]].map((q) => '<button type="button" data-ls="'.concat(q[0], '" aria-pressed="').concat(wid === q[0], '">').concat(q[1], "</button>")).join(""), "</span>") : "";
    $("scnt").textContent = !k && A.length + mine.length ? l.cnt(A.filter((k2) => J[k2]).length + mine.length, A.length + mine.length) + (wid === "*" ? i ? ". Closest first." : ". Najbliższe na górze." : "") : "";
    $("slist").innerHTML = k ? karta(k) : A.map((k2) => kaf(k2, POTRAWY[k2].n[i], MI[k2], J[k2], RYSUNEK(k2))).join("") + mine.map((s) => kaf("w" + s.id, s.n, l.mine, 1, (F["w" + s.id] || [{}])[0].d)).join("");
    for (const [a, b] of [["sot", "own"], ["sonl", "on"], ["sowl", "ow"], ["sotl", "onn"], ["soa", "oadd"]]) $(a).textContent = l[b];
  };
  window.SMAKI_EKRAN = (w) => {
    if (wid !== w) {
      wid = w;
      draw();
    }
  };
  window.SMAKI_NAZWA = (k) => jestK(k) ? wl(k) ? wl(k).n : POTRAWY[k].n[I()] : "";
  $("ssub").onclick = (e) => {
    const b = e.target.closest("[data-ls]");
    if (!b) return;
    window.SMAK(b.dataset.ls);
    const x = $("ssub").querySelector("[aria-pressed=true]");
    x && x.focus({ preventScroll: true });
  };
  $("slist").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset, back = (q) => {
      const x = $("slist").querySelector(q);
      x && x.focus({ preventScroll: true });
    };
    if (d.sm) window.SMAK(d.sm);
    else if (d.kj) b.closest("article").querySelector('[data-cz="'.concat(d.kj, '"]')).scrollIntoView({ behavior: "smooth", block: "start" });
    else if (d.ate) {
      const y = Y();
      if (y.jadl[d.ate]) delete y.jadl[d.ate];
      else y.jadl[d.ate] = today();
      PNW.saveY();
      draw();
      back('[data-ate="'.concat(d.ate, '"]'));
    } else if (d.pl) {
      const x = SMAKI[d.t][d.pl][+d.j];
      Array.isArray(x) ? PNW.wlasny(x[0], 60) : PNW.dodaj(x);
    } else if (d.od) {
      if (!d.sure) {
        d.sure = 1;
        b.textContent = L().sure;
        return;
      }
      const k = "w" + d.od;
      (F[k] || []).forEach((z) => rm(z.id));
      delete F[k];
      const y = Y();
      y.smaki = y.smaki.filter((s) => s.id !== +d.od);
      PNW.saveY();
      window.SMAK("");
    } else if (d.big) {
      const z = F[d.k].find((z2) => z2.id === d.big);
      big = z;
      $("bigi").src = z.d;
      $("bigx").textContent = I() ? "Close" : "Zamknij";
      $("bigd").textContent = L().del;
      delete $("bigd").dataset.sure;
      $("big").hidden = false;
      $("bigx").focus();
    }
  };
  const shutBig = () => {
    $("big").hidden = true;
    $("bigi").removeAttribute("src");
    big = null;
  };
  $("bigx").onclick = shutBig;
  $("big").onclick = (e) => {
    if (e.target === $("big")) shutBig();
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && big) shutBig();
  });
  $("bigd").onclick = (e) => {
    if (!e.target.dataset.sure) {
      e.target.dataset.sure = 1;
      e.target.textContent = L().sure;
      return;
    }
    rm(big.id);
    F[big.k] = F[big.k].filter((z) => z.id !== big.id);
    shutBig();
    draw();
  };
  $("slist").onchange = async (e) => {
    const k = e.target.dataset.ph, f = e.target.files && e.target.files[0];
    if (!k || !f) return;
    if ((F[k] || []).length >= 4) {
      say(L().max);
      e.target.value = "";
      return;
    }
    await ready;
    let d;
    try {
      d = await shrink(f);
    } catch (x) {
      say(L().bad);
      return;
    }
    const z = { id: Date.now() + "-" + Math.random().toString(36).slice(2, 7), k, d };
    (F[k] = F[k] || []).push(z);
    if (!await put(z)) say(L().nost);
    draw();
  };
  $("sown").onsubmit = (e) => {
    e.preventDefault();
    const n = $("son").value.trim();
    if (!n) return;
    const id = Date.now();
    Y().smaki.push({ id, c: c(), n: n.slice(0, 80), g: $("sow").value.trim().slice(0, 80), t: $("sotx").value.trim().slice(0, 1500), d: today() });
    PNW.saveY();
    $("sown").reset();
    $("sod").open = false;
    draw();
    window.SMAK("w" + id);
  };
  window.SMAKI_DRAW = draw;
  draw();
  ready.then(draw);
})();

;{
  const P = window.PNW, $ = (i) => document.getElementById(i), en = () => +(P.S().lang === "en"), B = document.body, KG = "pnw-plan-godz";
  const T = [{ z: "Wróć do wyboru", o: "Zobacz", g: "Gotowe, pokaż przepis", m: "Twój przepis", d: ["Dziś", "Jutro"] }, { z: "Back to choices", o: "See it", g: "Done, show the recipe", m: "Your recipe", d: ["Today", "Tomorrow"] }], w = $("setup").querySelector(".wrap"), f = w.querySelector(".f"), karta = (i, k) => {
    const d = document.createElement("div");
    d.id = k;
    d.hidden = true;
    d.innerHTML = '<button type="button" id="'.concat(i, '" class="ustk"><span><b></b><span></span></span><i></i></button>');
    w.insertBefore(d, f);
    return d.firstChild;
  }, b = karta("ust", "zmpo"), r = karta("upr", "uprk"), g = document.createElement("button");
  g.id = "usg";
  g.type = "button";
  w.appendChild(g);
  $("h1").tabIndex = -1;
  const D = $("date"), dl = D.parentNode, dp = document.createElement("span"), ds = document.createElement("div");
  dl.className = "dat";
  dp.className = "dap";
  dp.setAttribute("aria-hidden", "true");
  dl.insertBefore(dp, D);
  ds.className = "das";
  ds.innerHTML = '<button type="button" data-dj="0"></button><button type="button" data-dj="1"></button>';
  f.appendChild(ds);
  D.addEventListener("click", () => {
    try {
      if (D.showPicker) D.showPicker();
    } catch (e) {
    }
  });
  const ymd = (d) => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10), za = (n) => {
    const d = /* @__PURE__ */ new Date();
    return ymd(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12));
  }, hm = (m) => ("0" + (m / 60 | 0)).slice(-2) + ":" + ("0" + m % 60).slice(-2), mn = (s) => +s.split(":")[0] * 60 + +s.split(":")[1];
  let godz = null;
  try {
    godz = JSON.parse(localStorage.getItem(KG));
  } catch (e) {
  }
  const pg = (x) => {
    godz = x;
    try {
      if (x) localStorage.setItem(KG, JSON.stringify(x));
      else localStorage.removeItem(KG);
    } catch (e) {
    }
  };
  const dobra = (x) => typeof x === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(x);
  const godziny = (d) => {
    const s = P.S();
    if (s.prz) return null;
    if (d === za(0)) {
      const n = /* @__PURE__ */ new Date(), t = Math.ceil((n.getHours() * 60 + n.getMinutes() + 1) / 15) * 15;
      if (t <= mn(s.from)) return null;
      pg({ f: s.from, t: s.to, a: hm(t) });
      return [hm(t), mn(s.to) - t < 180 ? hm(Math.min(1410, t + 240)) : s.to];
    }
    if (godz && godz.a === s.from && dobra(godz.f) && dobra(godz.t)) {
      const q = [godz.f, godz.t];
      pg(null);
      return q;
    }
    return null;
  };
  window.NAGODZ = () => {
    pg(null);
    const s = P.S(), q = godziny(s.date);
    if (q) {
      s.from = q[0];
      s.to = q[1];
    }
  };
  const pozno = () => (/* @__PURE__ */ new Date()).getHours() >= 21;
  ds.onclick = (e) => {
    const x = e.target.closest("[data-dj]");
    if (!x) return;
    const d = za(+x.dataset.dj);
    if (d !== P.S().date) P.naDzien(d, godziny(d));
  };
  D.addEventListener("change", (e) => {
    const d = D.value;
    if (!d || d === P.S().date || d < za(0)) return;
    const q = godziny(d);
    if (q) {
      e.stopImmediatePropagation();
      P.naDzien(d, q);
    }
  }, true);
  const wyb = (i) => {
    const q = $(i).querySelector("[aria-pressed=true]");
    return q ? q.textContent.trim() : "";
  }, mala = (s) => s.charAt(0).toLowerCase() + s.slice(1), jez = () => en() ? "en-GB" : "pl-PL";
  const doba = (x) => {
    const p = x.split("-");
    return new Date(+p[0], p[1] - 1, +p[2]);
  };
  const kiedy = (s) => {
    for (const n of [0, 1]) if (s.date === za(n)) return T[en()].d[n];
    const x = doba(s.date).toLocaleDateString(jez(), { weekday: "long", day: "numeric", month: "long" });
    return x.charAt(0).toUpperCase() + x.slice(1);
  };
  const opis = (x, a, c, d) => {
    const q = x.querySelectorAll("span span")[0];
    x.querySelector("b").textContent = a;
    q.textContent = c;
    x.querySelector("i").textContent = d;
  };
  let zm = false;
  const rys = () => {
    const s = P.S(), l = T[en()], moj = P.stanP().moj && s.items.length > 0;
    if (B.dataset.zk !== "plan") zm = false;
    B.classList.toggle("zmp", zm);
    w.classList.toggle("zwin", zm);
    if ($("zmpo").hidden !== !zm) $("zmpo").hidden = !zm;
    $("uprk").hidden = zm || !moj;
    g.hidden = zm;
    g.textContent = l.g;
    const o = [kiedy(s), mala(wyb("jk")), mala(wyb("who"))].filter(Boolean).join(", ");
    opis(b, o, [wyb("okz"), s.from + "–" + s.to].filter(Boolean).join(", "), l.z);
    if (moj) {
      const q = P.gotowy();
      opis(r, l.m, kiedy(s) + ", " + q.od + "–" + q.koniec, l.o);
    }
    const dn = (m) => doba(s.date).toLocaleDateString(jez(), { weekday: "short", day: "numeric", month: m });
    let y = dn("long");
    if (y.length > 16 || innerWidth <= 360) y = dn("short");
    if (dp.textContent !== y) dp.textContent = y;
    ds.querySelectorAll("button").forEach((x, n) => {
      if (x.textContent !== l.d[n]) x.textContent = l.d[n];
      x.setAttribute("aria-pressed", s.date === za(n));
      if (!n) x.disabled = pozno();
    });
  };
  window.ZMIANA = (x) => {
    zm = !!x && B.dataset.zk === "plan";
    rys();
  };
  b.onclick = () => {
    ZMIANA(false);
    scrollTo(0, 0);
    $("h1").focus({ preventScroll: true });
  };
  r.onclick = g.onclick = () => dispatchEvent(new Event("pnw-gotowy"));
  addEventListener("pnw-plan", rys);
  let cz = 0;
  new MutationObserver(() => {
    if (!cz) cz = requestAnimationFrame(() => {
      cz = 0;
      rys();
    });
  }).observe(w, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-pressed"] });
  rys();
}

;var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var _a, _b, _c;
window.KAFLE = /* @__PURE__ */ ((ik) => {
  const F = [["r", "r", ["Ruszaj", "Move"]], ["o", "o", ["Odkrywaj", "Discover"]], ["s", "z", ["Smakuj", "Taste"]], ["z", "w", ["Odpoczywaj", "Rest"]]];
  return { ik, rysuj: (n, q) => F.map((f) => {
    const x = q(f[0], f[2][n]);
    return '<button type="button" class="fkf fkf-'.concat(f[0]).concat(x.on ? " on" : "", '" ').concat(x.a, '><svg viewBox="0 0 24 24" width="27" height="27" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round">').concat(ik[f[1]], "</svg>").concat(f[2][n]).concat(x.ile ? '<b aria-hidden="true">'.concat(x.ile, "</b>") : "", "</button>");
  }).join("") };
})({ o: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>', r: '<circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="5.5" r="2.5"/><path d="M8 18.5h7.5a3.4 3.4 0 0 0 0-6.8h-7a3.4 3.4 0 0 1 0-6.2H16" stroke-dasharray="3.2 2.6"/>', w: '<path d="M12 21v-7M12 3c-3 0-4.6 2-4.4 4.2C5.600 7.800 4.500 9.300 4.500 11c0 2.200 1.700 3.800 4 3.800h7c2.300 0 4-1.600 4-3.800 0-1.700-1.100-3.200-3.100-3.800C16.600 5 15 3 12 3zM8 21h8"/>', z: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-8M17 3c-2 0-3.200 2.300-3.200 5S15 13 17 13s3.200-2.300 3.200-5S19 3 17 3z"/>' });
{
  let rysuj2 = function() {
    const o = O(), d = Math.min(2.5, window.devicePixelRatio || 1), now = performance.now();
    if (cel) {
      const q2 = Math.min(1, (now - cel.t) / cel.ms), e = 1 - (1 - q2) ** 3, s = Math.exp(Math.log(cel.a.s) * (1 - e) + Math.log(cel.b.s) * e), u = Math.abs(cel.b.s - cel.a.s) < 1e-6 ? e : (s - cel.a.s) / (cel.b.s - cel.a.s), mx = [cel.a, cel.b].map((c) => [(W / 2 - c.x) / c.s, (H / 2 - c.y) / c.s]);
      cam = lim({ s, x: W / 2 - (mx[0][0] + (mx[1][0] - mx[0][0]) * e) * s, y: H / 2 - (mx[0][1] + (mx[1][1] - mx[0][1]) * e) * s });
      if (q2 >= 1) cel = null;
      dirty = true;
    }
    if (rzut) {
      const q2 = now - rzut.t, f = Math.exp(-q2 / 320);
      cam.x = rzut.x + rzut.vx * 320 * (1 - f);
      cam.y = rzut.y + rzut.vy * 320 * (1 - f);
      const a = cam.x, b = cam.y;
      lim(cam);
      if (f < 0.02 || a !== cam.x && b !== cam.y) rzut = null;
      dirty = true;
    }
    cv.style.touchAction = cam.s <= sm * 1.02 ? "pan-y" : "none";
    g.setTransform(d, 0, 0, d, 0, 0);
    const dz = DZ();
    g.fillStyle = "#e3e8df";
    g.fillRect(0, 0, W, H);
    const M = wsz(), X = (x) => cam.x + x * cam.s, Y = (y) => cam.y + y * cam.s, K1 = obr(k), pic = (i) => {
      if (i.ok) g.drawImage(i, cam.x, cam.y, o.W * cam.s, o.H * cam.s);
      if (cam.s * d > 1.7) kafle(X, Y, d);
    };
    pic(K1);
    if (!K1.ok) {
      g.fillStyle = "#17402f";
      g.font = '700 17px "Alegreya Sans",sans-serif';
      g.textAlign = "center";
      g.fillText("...", W / 2, H / 2);
    }
    const SZ1 = SZLAKI[k];
    if (SZ1 && !dz) {
      g.lineCap = g.lineJoin = "round";
      for (const w of [0, 1]) SZ1.l.forEach((l) => {
        g.beginPath();
        l.forEach((p, i) => {
          const [a, b] = wsp(p[0], p[1]);
          i ? g.lineTo(X(a), Y(b)) : g.moveTo(X(a), Y(b));
        });
        g.strokeStyle = w ? "#e2620e" : "rgba(255,255,255,.9)";
        g.lineWidth = w ? 3 : 6.5;
        g.stroke();
      });
    }
    const U = uklad(), R = rp(), ID = {};
    M.forEach((m) => {
      ID[m.id] = m;
    });
    g.lineJoin = "round";
    g.textAlign = "center";
    const wPl = {};
    D.s.forEach((q2) => {
      if (q2.mid) wPl[q2.mid] = 1;
    });
    const znak = (x, y) => {
      g.beginPath();
      g.arc(x, y, 7.5, 0, 7);
      g.fillStyle = "#fff";
      g.fill();
      g.beginPath();
      g.arc(x, y, 5.5, 0, 7);
      g.fillStyle = "#1c9a45";
      g.fill();
    };
    if (dz) {
      g.lineCap = "round";
      for (const w of [0, 1]) D.linie.forEach(([l, f]) => {
        g.beginPath();
        l.forEach((p, i) => {
          const [a2, b2] = wsp(p[1], p[0]);
          i ? g.lineTo(X(a2), Y(b2)) : g.moveTo(X(a2), Y(b2));
        });
        g.strokeStyle = w ? "#17713a" : "rgba(255,255,255,.95)";
        g.lineWidth = w ? 4 : 8;
        g.setLineDash(f && w ? [1, 9] : []);
        g.stroke();
      });
      g.setLineDash([]);
      const [a, b] = wsp(D.start[1], D.start[0]), x = X(a), y = Y(b);
      g.beginPath();
      g.arc(x, y, 8, 0, 7);
      g.fillStyle = "#17402f";
      g.fill();
      g.strokeStyle = "#fff";
      g.lineWidth = 3;
      g.stroke();
    }
    const pin = (m, r, x = X(m.x), y = Y(m.y)) => {
      if (x < -30 || y < -30 || x > W + 30 || y > H + 30) return;
      g.beginPath();
      g.arc(x, y, r + 2.5, 0, 7);
      g.fillStyle = "#fff";
      g.fill();
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fillStyle = K[m.k][0];
      if (m.moje) {
        g.fillStyle = "#fff";
        g.fill();
        g.strokeStyle = K[m.k][0];
        g.lineWidth = 3;
        g.stroke();
        g.fillStyle = K[m.k][0];
      } else {
        g.fill();
        g.fillStyle = m.k === "s" ? "#17301f" : "#fff";
      }
      if (byl(m) && !m.moje && !dz) {
        g.strokeStyle = g.fillStyle;
        g.lineWidth = r * 0.22;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(x - r * 0.42, y + r * 0.02);
        g.lineTo(x - r * 0.1, y + r * 0.34);
        g.lineTo(x + r * 0.45, y - r * 0.32);
        g.stroke();
      } else {
        g.font = "800 ".concat(r * 1.15, 'px "Alegreya Sans",sans-serif');
        g.fillText(m.nr, x, y + r * 0.4);
      }
      if (!dz && wPl[m.id]) znak(x + r * 0.8, y - r * 0.8);
    };
    const grupa = (q2) => {
      const x = X(q2.x), y = Y(q2.y);
      if (x < -40 || y < -40 || x > W + 40 || y > H + 40) return;
      const L = q2.m.map((i) => ID[i]).filter((m) => m && m.id !== sel).sort((a, b) => byl(b) - byl(a) || KK2.indexOf(a.k) - KK2.indexOf(b.k)), n = L.length;
      if (!n) return;
      if (n === 1) {
        pin(L[0], R, x, y);
        return;
      }
      g.beginPath();
      g.arc(x, y, q2.r + 2, 0, 7);
      g.fillStyle = "#fff";
      g.fill();
      g.lineCap = "butt";
      g.lineWidth = 4.5;
      L.forEach((m, i) => {
        g.beginPath();
        g.arc(x, y, q2.r - 1.5, -Math.PI / 2 + i / n * Math.PI * 2, -Math.PI / 2 + (i + 1) / n * Math.PI * 2 + 0.02);
        g.strokeStyle = K[m.k][0];
        g.stroke();
      });
      g.fillStyle = "#17402f";
      g.font = CZ(800, q2.r * 0.98);
      g.fillText(n, x, y + q2.r * 0.34);
      if (L.some((m) => wPl[m.id])) znak(x + q2.r * 0.75, y - q2.r * 0.75);
    };
    U.N.forEach((q2) => {
      const x = X(q2.x), y = Y(q2.y);
      if (x < -q2.b || y < -20 || x > W + q2.b || y > H + 20) return;
      if (q2.tar) {
        const D2 = q2.r === "D";
        g.beginPath();
        const a = q2.b, h = 9.5;
        if (g.roundRect) g.roundRect(x - a, y - h, 2 * a, 2 * h, 4);
        else g.rect(x - a, y - h, 2 * a, 2 * h);
        g.fillStyle = D2 ? "#d0312d" : "#f7f7f1";
        g.fill();
        g.lineWidth = 1.5;
        g.strokeStyle = D2 ? "#fff" : "#59605c";
        g.stroke();
        g.fillStyle = D2 ? "#fff" : "#2f3b35";
        g.font = CZ(800, q2.z);
        g.fillText(q2.n, x, y + q2.z * 0.34);
        return;
      }
      if (!q2.sp || q2.sd !== d) {
        const c = document.createElement("canvas"), m = Math.ceil(q2.b + 6), n = Math.ceil(q2.z * 0.9 + 3);
        c.width = 2 * m * d;
        c.height = 2 * n * d;
        const e = c.getContext("2d");
        e.scale(d, d);
        e.textAlign = "center";
        e.lineJoin = "round";
        e.font = CZ(q2.gr, q2.z, q2.i);
        e.strokeStyle = "rgba(255,253,247,.92)";
        e.lineWidth = q2.z * 0.27;
        e.strokeText(q2.n, m, n + q2.z * 0.32);
        e.fillStyle = q2.i ? "#1f5f80" : q2.r === 5 ? "#66736b" : q2.r === 3 ? "#36493f" : "#17402f";
        e.fillText(q2.n, m, n + q2.z * 0.32);
        q2.sp = c;
        q2.sd = d;
        q2.sm = m;
        q2.sn = n;
      }
      g.drawImage(q2.sp, Math.round((x - q2.sm) * d) / d, Math.round((y - q2.sn) * d) / d, 2 * q2.sm, 2 * q2.sn);
    });
    U.G.forEach((q2) => {
      if (q2.m.length > 1) grupa(q2);
      else if (q2.m[0] !== sel && ID[q2.m[0]]) pin(ID[q2.m[0]], R, X(q2.x), Y(q2.y));
    });
    if (dz && D.s.length) {
      const [a, b] = wsp(D.start[1], D.start[0]), x = X(a), y = Y(b), n = en() ? "Start and finish" : "Start i koniec";
      g.beginPath();
      g.arc(x, y, 8, 0, 7);
      g.fillStyle = "#17402f";
      g.fill();
      g.strokeStyle = "#fff";
      g.lineWidth = 3;
      g.stroke();
      g.font = CZ(800, 15);
      const w = g.measureText(n).width + 18, zaj = (l2, v2) => (l2 < 4 || l2 + w > W - 4 ? 9 : 0) + (l2 + w > W - 64 && v2 < 172 ? 5 : 0) + U.G.filter((q2) => {
        const a2 = X(q2.x), b2 = Y(q2.y), c = R + 5;
        return a2 + c > l2 && a2 - c < l2 + w && b2 + c > v2 && b2 - c < v2 + 26;
      }).length * 4, gd = [[x + 14, y - 13], [x - 14 - w, y - 13], [x - w / 2, y + 15], [x - w / 2, y - 41], [x + 12, y + 12], [x - 12 - w, y + 12], [x - w + 30, y + 15], [x + 12, y - 38]].map((p, i) => [zaj(...p) + i * 0.1, ...p]).sort((a2, b2) => a2[0] - b2[0])[0], l = gd[1], v = gd[2];
      g.beginPath();
      if (g.roundRect) g.roundRect(l, v, w, 26, 8);
      else g.rect(l, v, w, 26);
      g.fillStyle = "#17402f";
      g.fill();
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = "#fff";
      g.fillText(n, l + w / 2, v + 18);
    }
    const q = ID[sel];
    if (q) {
      const w = U.G.find((a) => a.m.length === 1 && a.m[0] === sel) || q, x = X(w.x), y = Y(w.y);
      g.beginPath();
      g.arc(x, y, R + 13, 0, 7);
      g.fillStyle = "#fffdf7bb";
      g.fill();
      pin(q, R + 5, x, y);
    }
    if (ja) {
      const [a, b] = wsp(ja.la, ja.lo), x = X(a), y = Y(b), r = Math.min(400, ja.ac / 111320 * o.g[3] * cam.s);
      if (r > 14) {
        g.beginPath();
        g.arc(x, y, r, 0, 7);
        g.fillStyle = "rgba(10,122,255,.16)";
        g.fill();
      }
      g.beginPath();
      g.arc(x, y, 11, 0, 7);
      g.fillStyle = "#fff";
      g.fill();
      g.beginPath();
      g.arc(x, y, 7.5, 0, 7);
      g.fillStyle = "#0a7aff";
      g.fill();
      g.font = '800 15px "Alegreya Sans",sans-serif';
      g.strokeStyle = "#fff";
      g.lineWidth = 5;
      g.lineJoin = "round";
      g.strokeText(t().tu, x, y + 27);
      g.fillStyle = "#0a4fa8";
      g.fillText(t().tu, x, y + 27);
    }
    if (dodaj && dodaj.la) {
      const [x, y] = wsp(dodaj.la, dodaj.lo);
      g.beginPath();
      g.arc(X(x), Y(y), 15, 0, 7);
      g.fillStyle = "#fff";
      g.fill();
      g.strokeStyle = "#17402f";
      g.lineWidth = 4;
      g.stroke();
      g.fillStyle = "#17402f";
      g.font = '800 22px "Alegreya Sans",sans-serif';
      g.fillText("+", X(x), Y(y) + 7);
    }
  }, karta2 = function() {
    const m = wsz().find((q) => q.id === sel), l = t(), c = $("ok");
    c.hidden = !m;
    dirty = true;
    pasek2();
    if (!m) return;
    const n = YO().not[m.id] || P.Y().not[kp(m)] || "", w = m.dz || wPlanie(m.id), pl = '<button type="button" class="op'.concat(w ? " jest" : "", '" data-a="p">').concat(w ? l.wpl(w.o) : l.dpl, "</button>").concat(w && P.stanP().moj ? '<button type="button" class="gok" data-a="g">'.concat(en() ? "Ready, let’s go!" : "Gotowe, ruszamy!", "</button>") : "");
    c.innerHTML = '<button type="button" class="ox" data-a="x" aria-label="'.concat(l.zam, '">×</button><p class="ot" style="--c:var(--k').concat(m.k, ')">').concat(K[m.k][1 + en()], "</p><h3>").concat(esc(m.n), '</h3><p class="os">').concat(m.moje ? l.tw : esc(m.p), "</p>").concat(ja ? '<p class="os"><b>'.concat(l.stad(km(odl(ja, m))), "</b></p>") : "").concat((m.c || "").includes("n") ? '<p class="os">'.concat(l.przy, "</p>") : "").concat(m.op ? '<p class="oo">'.concat(esc(m.op[en() ? 1 : 0])).concat(m.op[2] ? ' <a target="_blank" rel="noopener" href="'.concat(esc(m.op[2]), '">').concat(l.zr, "</a>") : "", "</p>") : "").concat(pl, '<div class="ob">').concat(m.tylko ? "" : '<button type="button" class="og" data-a="b" aria-pressed="'.concat(byl(m), '">').concat(byl(m) ? l.byl2 : l.byl, "</button>"), '<a class="oa" target="_blank" rel="noopener" href="').concat(nawi(m), '">').concat(l.dr, "</a></div>").concat(m.tylko ? "" : '<label class="on"><span>'.concat(l.not, '</span><textarea id="okn" rows="2" maxlength="1500" placeholder="').concat(l.notp, '">').concat(esc(n), '</textarea></label><div class="ob"><button type="button" data-a="n">').concat(l.zap, "</button>").concat(m.moje ? '<button type="button" data-a="u">'.concat(potw ? l.us2 : l.us, "</button>") : "", "</div>").concat(m.moje ? "" : window.ZGLOS({ id: m.id, n: m.n, p: m.p, la: m.la, lo: m.lo })));
  }, form2 = function() {
    var _a2;
    const l = t(), f = $("od");
    f.hidden = !dodaj;
    $("odb").hidden = !!dodaj;
    if (!dodaj) return;
    const v = ((_a2 = $("odn")) == null ? void 0 : _a2.value) || "";
    f.innerHTML = dodaj.la ? "<label><span>".concat(l.naz, '</span><input id="odn" maxlength="80" required></label><p>').concat(l.rodz, '</p><div class="chips">').concat(Object.entries(K).map(([i, q]) => '<button type="button" data-k="'.concat(i, '" aria-pressed="').concat(dodaj.k === i, '">').concat(q[1 + en()], "</button>")).join(""), '</div><div class="ob"><button class="og">').concat(l.ok, '</button><button type="button" data-k="x">').concat(l.anu, "</button></div>") : "<p><b>".concat(l.gdzie, '</b></p><button type="button" data-k="x">').concat(l.anu, "</button>");
    if (dodaj.la) $("odn").value = v;
  }, lista2 = function() {
    const l = t(), M = bl && ja && !DZ() ? najblizsze() : wsz(), bez = bl && ja && !DZ();
    if (DZ() && ja) M.forEach((m) => m.d = odl(ja, m));
    else if (ja && !bez) {
      M.forEach((m) => m.d = odl(ja, m));
      M.sort((a, b) => a.d - b.d);
    } else if (!ja) M.sort((a, b) => !!b.moje - !!a.moje);
    const Lm = M.filter(wid), kr = bez ? Lm.length > ile : !cala2 && Lm.length > 20;
    $("olh").textContent = DZ() ? l.lpl : bez ? l.naj : l.lista;
    $("oll").innerHTML = (kr ? Lm.slice(0, bez ? ile : 15) : Lm).map((m) => '<button type="button" data-i="'.concat(esc(m.id), '" data-o="').concat(m.a, '"><i style="background:').concat(K[m.k][0]).concat(m.k === "s" ? ";color:#17301f" : "", '">').concat(byl(m) && !m.dz ? "✓" : m.nr, "</i><span><b>").concat(esc(m.n), "</b><small>").concat(m.dz ? "<strong>".concat(m.dz.o, "</strong>, ").concat(m.dz.ile, " · ") : "").concat(ja ? "<strong>".concat(km(m.d), "</strong> · ") : "").concat(!m.dz && wPlanie(m.id) ? "<strong>".concat(wPlanie(m.id).o, "</strong> · ") : "").concat(m.moje ? l.tw : esc(m.tylko && m.p.length > 70 ? m.p.slice(0, 68).replace(/\s+\S*$/, "") + "..." : m.p), "</small></span></button>")).join("") + (kr ? '<button type="button" data-wie="1"><span><b>'.concat(bez ? l.wie2 : l.wie(Lm.length), "</b></span></button>") : "");
    $("obl").textContent = szuka ? l.bls : ja ? l.blr : l.bl;
    $("obl").disabled = szuka;
    $("obw").textContent = l.blw;
    $("obw").hidden = !ja;
    const p = bez && Lm[0];
    $("obt").textContent = blad ? l[blad] : ja ? [bez ? p ? p.d > 4e4 ? l.dal(km(p.d)) : l.bli(p.n, km(p.d)) : l.pusto : "", ja.ac > 1500 ? l.okl2(km(ja.ac)) : "", l.pry].filter(Boolean).join(" ") : "";
  }, opis2 = function() {
    $("osz").hidden = !SZLAKI[k] || DZ();
    if (SZLAKI[k]) $("osz").textContent = t().szl(SZLAKI[k].n);
    const l = t(), M = miejsca(), n = M.filter(byl).length;
    $("nm").textContent = l.mapa;
    $("nd").textContent = l.dzien;
    $("ohh").textContent = l.h;
    $("ohs").textContent = l.sub;
    $("ohs").hidden = DZ();
    $("oip").textContent = l.ip;
    $("okp").innerHTML = KK.map((i) => '<button type="button" data-p="'.concat(i, '" aria-pressed="').concat(i === k, '">').concat(OKOLICE[i].n[+en()], "</button>")).join("");
    $("okf").innerHTML = "<div>".concat(KAFLE.rysuj(+en(), (x) => {
      const on = !DZ() && fil.includes(x);
      return { on, a: 'data-f="'.concat(x, '" aria-pressed="').concat(on, '"') };
    }), "</div>");
    $("okdz").hidden = !D.s.length;
    $("okdz").textContent = l.md(D.s.length);
    $("okdz").setAttribute("aria-pressed", DZ());
    $("okm").textContent = n === M.length ? l.kon : l.zn(n, M.length);
    $("okb").style.width = 100 * n / M.length + "%";
    $("okl").textContent = l.los;
    $("okl").hidden = n === M.length;
    $("oz1").setAttribute("aria-label", l.plus);
    $("oz2").setAttribute("aria-label", l.minus);
    $("oz3").setAttribute("aria-label", l.cala);
    $("odb").textContent = l.dod;
    $("ouw").textContent = l.uw + " © OpenStreetMap contributors, Overture Maps Foundation (ODbL).";
    cv.setAttribute("aria-label", "".concat(O().n[+en()], ". ").concat(l.lista, ": ").concat(M.length));
    lista2();
    form2();
    dirty = true;
  }, pasek2 = function() {
    const l = t(), c = $("opd"), sz = $("oksz"), km2 = window.PLANM && ({ lublin: "lu", lubelski: "lb", swidnicki: "sw", hrubieszowski: "hr", leczynski: "lc", zamojski: "zj", chelmski: "cl", krasnostawski: "kr", tomaszowski: "to", bilgorajski: "bi", janowski: "ja", krasnicki: "kk", lubartowski: "lt", pulawski: "pu", opolski: "op", rycki: "ry", lukowski: "lk", radzynski: "ra", parczewski: "pa", wlodawski: "wl", bialski: "bl" }[k] || "");
    sz.hidden = !km2;
    if (km2) {
      if (window.FILARY && document.body.dataset.w === "mapa" && cv.getClientRects().length) PLANM.przygotuj(km2);
      sz.dataset.szm = km2;
      sz.innerHTML = en() ? "<b>".concat({ lu: "Detailed map of Lublin", sw: "Detailed map of the Świdnik county", hr: "Detailed map of the Hrubieszów county", lc: "Detailed map of the Łęczna county", lb: "Detailed map of the Lublin county", zj: "Detailed map of the Zamość county", cl: "Detailed map of the Chełm county", kr: "Detailed map of the Krasnystaw county", to: "Detailed map of the Tomaszów county", bi: "Detailed map of the Biłgoraj county", ja: "Detailed map of the Janów county", kk: "Detailed map of the Kraśnik county", lt: "Detailed map of the Lubartów county", pu: "Detailed map of the Puławy county", op: "Detailed map of the Opole Lubelskie county", ry: "Detailed map of the Ryki county", lk: "Detailed map of the Łuków county", ra: "Detailed map of the Radzyń county", pa: "Detailed map of the Parczew county", wl: "Detailed map of the Włodawa county", bl: "Detailed map of the Biała Podlaska county" }[km2], "</b><small>").concat(km2 === "lu" ? "little goats, murals, " : "", "sights, food, streets and addresses</small>") : "<b>".concat({ lu: "Szczegółowa mapa Lublina", sw: "Szczegółowa mapa powiatu świdnickiego", hr: "Szczegółowa mapa powiatu hrubieszowskiego", lc: "Szczegółowa mapa powiatu łęczyńskiego", lb: "Szczegółowa mapa powiatu lubelskiego", zj: "Szczegółowa mapa powiatu zamojskiego", cl: "Szczegółowa mapa powiatu chełmskiego", kr: "Szczegółowa mapa powiatu krasnostawskiego", to: "Szczegółowa mapa powiatu tomaszowskiego", bi: "Szczegółowa mapa powiatu biłgorajskiego", ja: "Szczegółowa mapa powiatu janowskiego", kk: "Szczegółowa mapa powiatu kraśnickiego", lt: "Szczegółowa mapa powiatu lubartowskiego", pu: "Szczegółowa mapa powiatu puławskiego", op: "Szczegółowa mapa powiatu opolskiego", ry: "Szczegółowa mapa powiatu ryckiego", lk: "Szczegółowa mapa powiatu łukowskiego", ra: "Szczegółowa mapa powiatu radzyńskiego", pa: "Szczegółowa mapa powiatu parczewskiego", wl: "Szczegółowa mapa powiatu włodawskiego", bl: "Szczegółowa mapa powiatu bialskiego" }[km2], "</b><small>").concat(km2 === "lu" ? "koziołki, murale, " : "", "zabytki, jedzenie, ulice i adresy</small>");
    }
    c.hidden = !D.s.length && !info;
    if (c.hidden) return;
    $("opt2").textContent = info || l.opl(D.data.toLocaleDateString(en() ? "en" : "pl", { day: "numeric", month: "long" }), D.s.length, D.koniec);
    $("opz").textContent = l.zpl;
  };
  var rysuj = rysuj2, karta = karta2, form = form2, lista = lista2, opis = opis2, pasek = pasek2;
  const $ = (i) => document.getElementById(i), P = window.PNW, esc = P.esc, en = () => P.S().lang === "en", YO = () => {
    const y = P.Y();
    y.ok = y.ok || {};
    const o = y.ok;
    o.byl = o.byl || {};
    o.not = o.not || {};
    o.moje = Array.isArray(o.moje) ? o.moje : [];
    return o;
  };
  const T = {
    pl: { szl: (n) => "Szlak rowerowy " + n, mapa: "Okolica", dzien: "Plan dnia", h: "Znasz? No to sprawdź.", ip: "Inne powiaty", sub: "Stuknij miejsce albo przybliż, a zobaczysz ulice i szczegóły.", zn: (a, b) => "Znasz ".concat(a, " z ").concat(b), byl: "Znam to miejsce", byl2: "Znasz. Cofnij", dr: "Prowadź", bl: "Co mam blisko?", blr: "Odśwież: co mam blisko?", bls: "Szukam Cię...", blw: "Wyłącz położenie", tu: "Tu jesteś", naj: "Najbliżej Ciebie", stad: (d) => "".concat(d, " stąd w linii prostej"), bli: (n, d) => "Najbliżej: ".concat(n, ", ").concat(d, ". Reszta na liście pod mapą."), dal: (d) => "Do najbliższego miejsca na naszych mapach masz ".concat(d, "."), pusto: "Nie ma jeszcze takich miejsc.", pry: "Twoje położenie zostaje w telefonie.", okl2: (d) => "Telefon zna Twoje położenie tylko z dokładnością do ".concat(d, ", więc odległości są orientacyjne."), e1: "Telefon nie dał zgody na położenie. Pozwól na nie tej stronie w ustawieniach przeglądarki i spróbuj jeszcze raz.", e2: "Nie udało się ustalić położenia. Wyjdź na otwartą przestrzeń i spróbuj jeszcze raz.", e0: "Ta przeglądarka nie podaje położenia.", wie2: "Pokaż kolejne", not: "Co wiesz o tym miejscu?", notp: "Historia, dojazd, gdzie zjeść...", zap: "Zapisz notatkę", zapd: "Zapisane w tym telefonie.", lista: "Miejsca na mapie", dod: "Dodaj miejsce, którego brakuje", gdzie: "Stuknij na mapie, gdzie to jest.", naz: "Jak się nazywa?", rodz: "Co się tam robi?", ok: "Dodaj na mapę", anu: "Anuluj", tw: "Twoje miejsce, na razie widzisz je tylko Ty", us: "Usuń to miejsce", us2: "Na pewno usunąć?", zr: "Źródło", uw: "Miejsc nie sprawdzaliśmy jeszcze na żywo. Przed wyjazdem upewnij się, czy można wejść.", przy: "Pinezka przybliżona, dokładnego miejsca poszukaj w okolicy.", wie: (n) => "Pokaż wszystkie (".concat(n, ")"), zam: "Zamknij", plus: "Przybliż", minus: "Oddal", cala: "Cała mapa", nos: "Ta przeglądarka nie pozwala zapisywać.", kon: "Znasz już wszystko! Teraz dodaj coś, czego tu brakuje.", los: "Pokaż mi coś, czego nie znam", md: (n) => "Mój dzień (".concat(n, ")"), dpl: "Dodaj do planu dnia", wpl: (o) => "W planie na ".concat(o, ". Usuń z planu"), opl: (d, n, k2) => "Twój dzień, ".concat(d, ". Przystanki: ").concat(n, ", powrót o ").concat(k2, "."), zpl: "Zobacz plan dnia", dod1: (o) => "Dodane na ".concat(o, "."), dod2: " Dzień ułożył się od nowa, żeby wszystko się zmieściło.", poz: (k2) => " Uwaga, wracasz o ".concat(k2, ", później niż chcesz."), niez: "Tego dnia jest zamknięte. Zmień datę w planie dnia, a miejsce samo do niego wskoczy.", posez: " O tej porze roku pewnie nieczynne, zadzwoń przed wyjazdem.", start: "Start", lpl: "Twój dzień po kolei" },
    en: { szl: (n) => n + " cycling route", mapa: "The area", dzien: "Day plan", h: "Think you know it? Check.", ip: "Other counties", sub: "Tap a place, or zoom in to see streets and details.", zn: (a, b) => "You know ".concat(a, " of ").concat(b), byl: "I know this place", byl2: "You know it. Undo", dr: "Navigate", bl: "What is near me?", blr: "Refresh: what is near me?", bls: "Finding you...", blw: "Turn location off", tu: "You are here", naj: "Nearest to you", stad: (d) => "".concat(d, " away in a straight line"), bli: (n, d) => "Nearest: ".concat(n, ", ").concat(d, ". More on the list below the map."), dal: (d) => "The nearest place on our maps is ".concat(d, " away."), pusto: "No places like that yet.", pry: "Your location stays on your phone.", okl2: (d) => "Your phone only knows your location to within ".concat(d, ", so distances are rough."), e1: "Your phone did not allow access to your location. Allow it for this page in the browser settings and try again.", e2: "Could not find your location. Move to an open space and try again.", e0: "This browser does not share location.", wie2: "Show more", not: "What do you know about this place?", notp: "A story, how to get there, where to eat...", zap: "Save note", zapd: "Saved on this phone.", lista: "Places on the map", dod: "Add a missing place", gdzie: "Tap the map where it is.", naz: "What is it called?", rodz: "What do you do there?", ok: "Add to the map", anu: "Cancel", tw: "Your place, only you can see it for now", us: "Delete this place", us2: "Really delete?", zr: "Source", uw: "We have not checked these places in person yet. Before you go, make sure you can get in.", przy: "Approximate pin, look around for the exact spot.", wie: (n) => "Show all (".concat(n, ")"), zam: "Close", wsz: "All", plus: "Zoom in", minus: "Zoom out", cala: "Whole map", nos: "This browser does not allow saving.", kon: "You know them all! Now add something that is missing.", los: "Show me something I don’t know", md: (n) => "My day (".concat(n, ")"), dpl: "Add to day plan", wpl: (o) => "In your plan at ".concat(o, ". Remove"), opl: (d, n, k2) => "Your day, ".concat(d, ". Stops: ").concat(n, ", back at ").concat(k2, "."), zpl: "See the day plan", dod1: (o) => "Added at ".concat(o, "."), dod2: " The day was rebuilt so that everything fits.", poz: (k2) => " Note: you get back at ".concat(k2, ", later than you wanted."), niez: "Closed that day. Change the date in the day plan and this place will join it.", posez: " Probably closed at this time of year, call before you go.", start: "Start", lpl: "Your day, stop by stop" }
  };
  const t = () => T[en() ? "en" : "pl"], K = { o: ["#1f5fa8", "Odkrywaj", "Discover"], r: ["#c42a27", "Ruszaj", "Move"], z: ["#23783b", "Odpoczywaj", "Rest"], s: ["#f6c21c", "Smakuj", "Taste"] }, KK = Object.keys(OKOLICE), KK2 = ["o", "r", "z", "s"];
  let D = { s: [], linie: [] }, stary = false, info = "", k = KK[0], fil = "rosz", filP = "rosz", sel = null, dodaj = null, cam = { x: 0, y: 0, s: 0.2 }, cel = null, anim = {}, dirty = true, W = 0, H = 0, sm = 0.1, potw = false, cala2 = false, ja = null, bl = false, szuka = false, blad = "", str = null, ile = 15;
  try {
    const z = JSON.parse(localStorage.getItem("pnw-okolica-1"));
    if (z) {
      if (OKOLICE[z.k]) k = z.k;
    }
  } catch (e) {
  }
  const pam = () => {
    try {
      localStorage.setItem("pnw-okolica-1", JSON.stringify({ k, w: document.body.dataset.w }));
    } catch (e) {
    }
  };
  const cv = $("omk"), g = cv.getContext("2d");
  let IM = null;
  const obr = (n) => {
    if (!IM || IM.n !== n) {
      if (IM) IM.src = "";
      const i = new Image();
      i.n = n;
      i.onload = () => {
        i.ok = 1;
        dirty = true;
      };
      i.src = OBRAZY[n] || "mapy/".concat(n, ".jpg");
      IM = i;
    }
    return IM;
  };
  const O = () => OKOLICE[k], id = (m, i, a) => a + "/" + m[1] + (OKOLICE[a].m.findIndex((q) => q[1] === m[1]) === i ? "" : "|" + m[2]), wsp = (la, lo, a = k) => {
    const q = OKOLICE[a].g;
    return [(lo - q[0]) * q[2], (q[1] - la) * q[3]];
  };
  const miejsca = (a = k) => [...OKOLICE[a].m.map((m, i) => ({ a, id: id(m, i, a), c: m[9] || "", k: m[0], n: en() ? m[7] || m[1] : m[1], p: en() ? m[8] || m[2] : m[2], x: m[3], y: m[4], la: m[5], lo: m[6], op: OPISY[m[1] + "|" + m[2]], nr: i + 1 })), ...YO().moje.filter((m) => m.o === a && K[m.k]).map((m) => {
    const [x, y] = wsp(m.la, m.lo, a);
    return { a, id: "moje/" + m.id, k: m.k, n: m.n, p: "", x, y, la: m.la, lo: m.lo, moje: m, nr: "+" };
  })];
  const kp = (m) => P.PARY[m.id] || P.OM[m.a] + "/@" + m.id, byl = (m) => !!YO().byl[m.id] || !!P.Y().byl[kp(m)];
  const DZ = () => fil === "dz", wPlanie = (i) => D.s.find((q) => q.mid === i), wsz = () => {
    const M = miejsca();
    if (!DZ()) return M;
    return D.s.filter((q) => q.k && q.la).map((q) => {
      const m = q.mid && M.find((m2) => m2.id === q.mid), x = m || { a: k, id: "plan/" + q.u, c: "", k: q.k, n: q.n, p: q.d, la: q.la, lo: q.lo, tylko: 1 };
      if (!m) [x.x, x.y] = wsp(q.la, q.lo);
      x.nr = q.nr;
      x.dz = q;
      return x;
    });
  };
  const wid = (m) => DZ() || fil.includes(m.k) || fil.includes("z") && !!m.c && m.c.includes("p"), save = () => {
    if (!P.saveY()) $("okm").textContent = t().nos;
  };
  const odl = (a, b) => {
    const r = Math.PI / 180, h = Math.sin((b.la - a.la) * r / 2) ** 2 + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin((b.lo - a.lo) * r / 2) ** 2;
    return 12742e3 * Math.asin(Math.sqrt(h));
  };
  const km = (d) => d < 975 ? Math.max(50, Math.round(d / 50) * 50) + " m" : (d < 9950 ? (d / 1e3).toFixed(1).replace(/\.0$/, "") : String(Math.round(d / 1e3))).replace(".", en() ? "." : ",") + " km";
  const najblizsze = () => {
    const w = [];
    KK.forEach((a) => miejsca(a).forEach((m) => {
      m.d = odl(ja, m);
      w.push(m);
    }));
    w.sort((p, q) => p.d - q.d);
    return w.filter((m, i) => !w.slice(Math.max(0, i - 6), i).some((q) => q.n === m.n && !q.moje && !m.moje && odl(q, m) < 300));
  };
  const MAX = 3.2, lim = (c) => {
    const o = O(), a = o.W * c.s, b = o.H * c.s, z = c.s > sm * 1.1 ? 56 : 0;
    c.x = a < W ? (W - a) / 2 : Math.min(z, Math.max(W - a - z, c.x));
    c.y = b < H ? (H - b) / 2 : Math.min(z, Math.max(H - b - z, c.y));
    return c;
  };
  const cala = () => {
    const o = O();
    sm = Math.min(W / o.W, H / o.H);
    return lim({ s: sm, x: 0, y: 0 });
  };
  const doP = (m, s) => lim({ s, x: W / 2 - m.x * s, y: H / 2 - m.y * s });
  const ruch = matchMedia("(prefers-reduced-motion:reduce)");
  const jedz = (c, ms = 550) => {
    rzut = null;
    if (ruch.matches) {
      cam = c;
      cel = null;
    } else cel = { a: __spreadValues({}, cam), b: c, t: performance.now(), ms };
    dirty = true;
  };
  const zoom = (f, x = W / 2, y = H / 2, c = cam) => {
    const s = Math.max(sm, Math.min(MAX, c.s * f)), q = s / c.s;
    return lim({ s, x: x - (x - c.x) * q, y: y - (y - c.y) * q });
  }, krok = (f) => {
    const c = zoom(f, W / 2, H / 2, cel ? cel.b : cam);
    if (f > 1 && gleb(c)) return;
    jedz(c, 320);
  };
  const zS = (s) => Math.log2(O().g[2] * s * 360 / 256), prog = () => DZ() ? 13.25 : Math.min(13.25, zS(sm) + 0.35), srod = (c) => {
    const q = O().g;
    return [q[0] + (W / 2 - c.x) / c.s / q[2], q[1] - (H / 2 - c.y) / c.s / q[3]];
  }, widokO = () => {
    const r = cv.getBoundingClientRect(), q = srod(cam);
    return document.body.dataset.w === "mapa" && r.width && r.bottom > 80 && r.top < innerHeight - 80 ? { lo: q[0], la: q[1], z: zS(cam.s), r } : null;
  }, gleb = (c) => {
    const zz = zS(c.s), v = zz >= prog() && !dodaj && window.PLANM && widokO();
    if (!v) return false;
    const q = srod(c);
    if (!PLANM.wejdz(v, q[0], q[1], Math.min(16.5, zz + 0.5))) return false;
    pal.clear();
    st = null;
    cel = null;
    return true;
  };
  window.OGOLNA = { widok: widokO, dno: () => DZ() ? 0 : zS(sm), tu: (lo, la) => {
    const [x, y] = wsp(la, lo), o = O();
    return x > 0 && y > 0 && x < o.W && y < o.H;
  }, ustaw: (n, lo, la, z) => {
    if (document.body.dataset.w !== "mapa") return null;
    const a = { lu: "lublin", lb: "lubelski", sw: "swidnicki", hr: "hrubieszowski", lc: "leczynski", za: "zamojski", zj: "zamojski", ch: "chelmski", cl: "chelmski", kr: "krasnostawski", to: "tomaszowski", bi: "bilgorajski", ja: "janowski", kk: "krasnicki", lt: "lubartowski", pu: "pulawski", op: "opolski", ry: "rycki", lk: "lukowski", ra: "radzynski", pa: "parczewski", wl: "wlodawski", bl: "bialski", bp: "bialski" }[n];
    if (a && a !== k && P.OM[a] === P.OM[k]) {
      k = a;
      sel = null;
      pam();
      opis2();
      karta2();
    }
    miara();
    cel = null;
    rzut = null;
    const [x, y] = wsp(la, lo), o = O();
    cam = x > 0 && y > 0 && x < o.W && y < o.H ? doP({ x, y }, Math.max(sm, Math.min(MAX, 2 ** Math.min(z, prog() - 0.3) * 256 / 360 / o.g[2]))) : cala();
    dirty = true;
    return widokO();
  } };
  const rp = (s = cam.s) => Math.max(12.5, Math.min(17, 11 + s * 6));
  const KAF = /* @__PURE__ */ new Map();
  let kmap = "";
  const kafle = (X, Y, d) => {
    const q = O().d;
    if (!q || OBRAZY[k]) return;
    if (kmap !== k) {
      KAF.forEach((t2) => {
        t2.src = "";
      });
      KAF.clear();
      kmap = k;
    }
    const [u, nx, ny, bit] = q, now = performance.now(), r = (v) => Math.round(v * d) / d;
    for (let j = Math.max(0, Math.floor(-cam.y / cam.s / u)); j < ny && j * u * cam.s + cam.y < H; j++) for (let i = Math.max(0, Math.floor(-cam.x / cam.s / u)); i < nx && i * u * cam.s + cam.x < W; i++) {
      if (bit[j * nx + i] !== "1") continue;
      const n = i + "-" + j;
      let t2 = KAF.get(n);
      if (t2 && t2.zle && now - t2.zle > 15e3) {
        KAF.delete(n);
        t2 = null;
      }
      if (!t2) {
        t2 = new Image();
        const o = t2;
        t2.onload = () => {
          o.ok = 1;
          dirty = true;
        };
        t2.onerror = () => {
          o.zle = performance.now();
        };
        t2.src = "mapy/d/".concat(k, "/").concat(n, ".png");
      } else KAF.delete(n);
      KAF.set(n, t2);
      if (t2.ok) {
        const x = r(X(i * u)), y = r(Y(j * u));
        g.drawImage(t2, x, y, r(X((i + 1) * u)) - x, r(Y((j + 1) * u)) - y);
      }
    }
    for (const [n, t2] of KAF) {
      if (KAF.size <= 56) break;
      t2.src = "";
      KAF.delete(n);
    }
  };
  const CZ = (z, s, i) => "".concat(i ? "italic " : "").concat(z, " ").concat(s, 'px "Alegreya Sans",sans-serif'), SZ = {};
  let UK = null;
  const szer = (n, z, i) => {
    const q = n + z + i;
    if (!SZ[q]) {
      g.font = CZ(z, 20, i);
      SZ[q] = g.measureText(n).width / 20;
    }
    return SZ[q];
  };
  const RG = { 0: [19, 800, 0], 1: [16.5, 800, 0.9], 2: [14.5, 700, 1.55], 3: [13.5, 500, 2.5], 4: [13.5, 500, 1.7], 5: [13, 500, 2], D: [12.5, 800, 1.3], d: [12.5, 800, 1.7] };
  const uklad = () => {
    const lv = Math.round(Math.log2(cam.s) * 4) / 4, kl = [k, fil, lv, sm.toFixed(3), YO().moje.length, DZ() ? D.s.map((q) => q.u + ":" + q.mid).join() : ""].join();
    if (UK && (UK.kl === kl || pal.size > 1 && UK.k === k && UK.fil === fil && Math.abs(UK.lv - lv) < 0.5)) return UK;
    const S = 2 ** lv, R = rp(S), M = wsz().filter(wid), G = [], osob = DZ() || S >= MAX * 0.7;
    if (osob) {
      const P2 = M.map((m) => ({ x: m.x * S, y: m.y * S, m: [m.id] }));
      for (let q = 0; q < 40; q++) {
        let r = 0;
        for (let i = 0; i < P2.length; i++) for (let j = i + 1; j < P2.length; j++) {
          const a = P2[i], b = P2[j];
          let x = b.x - a.x, y = b.y - a.y, d = Math.hypot(x, y);
          if (d >= R * 2.3) continue;
          if (d < 0.5) {
            x = Math.cos(i + j);
            y = Math.sin(i + j);
            d = 1;
          }
          const f = (R * 2.35 - Math.min(d, R * 2.3)) / 2 / d;
          a.x -= x * f;
          a.y -= y * f;
          b.x += x * f;
          b.y += y * f;
          r = 1;
        }
        if (!r) break;
      }
      G.push(...P2);
    } else {
      M.forEach((m) => G.push({ x: m.x * S, y: m.y * S, m: [m.id] }));
      for (let r = 1; r; ) {
        r = 0;
        for (let i = 0; i < G.length; i++) for (let j = G.length - 1; j > i; j--) {
          const a = G[i], b = G[j], n = a.m.length, l = b.m.length;
          if (Math.hypot(a.x - b.x, a.y - b.y) < R * 2.05 + (n > 1 ? 3 : 0) + (l > 1 ? 3 : 0)) {
            a.x = (a.x * n + b.x * l) / (n + l);
            a.y = (a.y * n + b.y * l) / (n + l);
            a.m.push(...b.m);
            G.splice(j, 1);
            r = 1;
          }
        }
      }
    }
    const siat = /* @__PURE__ */ new Map(), kom = (b, f) => {
      for (let x = Math.floor(b[0] / 90); x <= Math.floor(b[2] / 90); x++) for (let y = Math.floor(b[1] / 90); y <= Math.floor(b[3] / 90); y++) if (f(x + "," + y)) return true;
      return false;
    }, daj = (b) => kom(b, (q) => {
      const l = siat.get(q);
      if (l) l.push(b);
      else siat.set(q, [b]);
    }), zaj = (b) => kom(b, (q) => (siat.get(q) || []).some((c) => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]));
    G.forEach((q) => {
      q.r = q.m.length > 1 ? R + 3 + Math.min(6, Math.log2(q.m.length) * 1.4) : R;
      daj([q.x - q.r - 2, q.y - q.r - 2, q.x + q.r + 2, q.y + q.r + 2]);
    });
    const N = [], w = S / sm, ros = 1 + 0.22 * Math.min(1, Math.log2(Math.max(1, w)) / 4);
    o: for (const [n, x, y, r] of O().t) {
      const [z0, gr, od] = RG[r] || RG[0];
      if (w < od * 0.97 && !(k === "lublin" && r === 2)) continue;
      const tar = r === "d" || r === "D", z = z0 * (tar ? 1 : ros), i = r === 4 ? 1 : 0, b = szer(n, gr, i) * z / 2 + (tar ? 6 : 0), h = z * 0.62, pad = w < 3 ? 5 : 2.5, x0 = x * S, y0 = y * S, ob = R + h + 3, og = R + h + 13, dal = r === 0 || r === 1 || r === 0.5 ? [[0, og], [0, -og], [b + R + 15, 0], [-b - R - 15, 0], [0, og + 16], [0, -og - 16], [b * 0.7 + R, og], [-b * 0.7 - R, og], [b * 0.7 + R, -og], [-b * 0.7 - R, -og]] : [];
      if (r === 0) for (const p of [24, 40, 56, 74]) for (let a = 0; a < 12; a++) dal.push([Math.cos(a * Math.PI / 6) * (b * 0.75 + p), Math.sin(a * Math.PI / 6) * (h + p)]);
      for (const [dx, dy] of tar || i ? [[0, 0]] : [[0, 0], [0, ob], [0, -ob], [b + R + 5, 0], [-b - R - 5, 0], ...dal]) {
        const q = [x0 + dx - b - pad, y0 + dy - h - pad * 0.6, x0 + dx + b + pad, y0 + dy + h + pad * 0.6];
        if (zaj(q)) continue;
        daj(q);
        N.push({ n, x: (x0 + dx) / S, y: (y0 + dy) / S, r, z, gr, i, b, h, tar });
        continue o;
      }
    }
    G.forEach((q) => {
      q.x /= S;
      q.y /= S;
    });
    return UK = { kl, k, fil, lv, G, N, R };
  };
  let mierz = "";
  const petla = () => {
    if (dirty && window.FILARY && document.body.dataset.w === "mapa" && W && cv.getClientRects().length) {
      if (mierz !== k) miara();
      dirty = false;
      rysuj2();
    }
    requestAnimationFrame(petla);
  };
  const miara = () => {
    const w02 = cv.clientWidth;
    if (w02) mierz = k;
    if (w02) $("omw").style.setProperty("--omh", Math.round(Math.max(300, w02 * O().H / O().W)) + "px");
    const r = { width: cv.clientWidth, height: cv.clientHeight };
    if (!r.width) return;
    const pel = !W || cam.s <= sm * 1.02, d = Math.min(2.5, window.devicePixelRatio || 1);
    W = r.width;
    H = r.height;
    cv.width = W * d;
    cv.height = H * d;
    if (pel) cam = cala();
    else {
      sm = Math.min(W / O().W, H / O().H);
      lim(cam);
    }
    dirty = true;
  };
  if (window.ResizeObserver) {
    let rR = 0;
    const zrobRozmiar = new ResizeObserver(() => {
      if (!rR) rR = requestAnimationFrame(() => {
        rR = 0;
        miara();
      });
    });
    zrobRozmiar.observe(cv);
  } else addEventListener("resize", miara);
  const pal = /* @__PURE__ */ new Map();
  let st = null;
  let rzut = null, slad = [], ost = null;
  cv.onpointerdown = (e) => {
    cv.setPointerCapture(e.pointerId);
    pal.set(e.pointerId, [e.offsetX, e.offsetY]);
    cel = null;
    rzut = null;
    slad = [];
    st = pal.size === 1 ? { x: e.offsetX, y: e.offsetY, d: 0 } : null;
  };
  cv.onpointermove = (e) => {
    const a = pal.get(e.pointerId);
    if (!a) return;
    const b = [e.offsetX, e.offsetY];
    if (pal.size === 1) {
      cam.x += b[0] - a[0];
      cam.y += b[1] - a[1];
      lim(cam);
      slad.push([e.timeStamp, ...b]);
      if (slad.length > 8) slad.shift();
      if (st) st.d = Math.max(st.d, Math.hypot(b[0] - st.x, b[1] - st.y));
    } else if (pal.size === 2) {
      const c = [...pal].find((p) => p[0] !== e.pointerId)[1], l = Math.max(12, Math.hypot(a[0] - c[0], a[1] - c[1])), n = Math.max(12, Math.hypot(b[0] - c[0], b[1] - c[1])), m0 = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], m1 = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2], s = Math.max(sm, Math.min(MAX, cam.s * n / l)), q = s / cam.s;
      cam = lim({ s, x: m1[0] - (m0[0] - cam.x) * q, y: m1[1] - (m0[1] - cam.y) * q });
      if (n > l && gleb(cam)) return;
    }
    pal.set(e.pointerId, b);
    dirty = true;
  };
  cv.onpointercancel = (e) => {
    pal.delete(e.pointerId);
    st = null;
  };
  const cialo = (q) => {
    const M = wsz().filter((m) => q.m.includes(m.id)), x = M.map((m) => m.x), y = M.map((m) => m.y), a = Math.min(...x), b = Math.max(...x), c = Math.min(...y), d = Math.max(...y), s = Math.max(cam.s * 1.7, Math.min(MAX, (W - 110) / Math.max(1, b - a), (H - 110) / Math.max(1, d - c)));
    jedz(doP({ x: (a + b) / 2, y: (c + d) / 2 }, Math.min(MAX, s)));
  };
  cv.onpointerup = (e) => {
    pal.delete(e.pointerId);
    dirty = true;
    if (!st || st.d > 9) {
      if (st && slad.length > 2 && !ruch.matches) {
        const a = slad[0], b = slad[slad.length - 1], t2 = b[0] - a[0];
        if (t2 > 0 && e.timeStamp - b[0] < 60) {
          const vx = (b[1] - a[1]) / t2, vy = (b[2] - a[2]) / t2;
          if (Math.hypot(vx, vy) > 0.15) {
            rzut = { x: cam.x, y: cam.y, vx, vy, t: performance.now() };
            dirty = true;
          }
        }
      }
      st = null;
      return;
    }
    const px = e.offsetX, py = e.offsetY, x = (px - cam.x) / cam.s, y = (py - cam.y) / cam.s;
    st = null;
    if (dodaj) {
      dodaj.lo = O().g[0] + x / O().g[2];
      dodaj.la = O().g[1] - y / O().g[3];
      form2();
      dirty = true;
      return;
    }
    if (ost && e.timeStamp - ost.t < 320 && Math.hypot(px - ost.x, py - ost.y) < 34) {
      ost = null;
      const c = zoom(2.4, px, py);
      if (!gleb(c)) jedz(c, 320);
      return;
    }
    const n = uklad().G.map((q) => [Math.hypot(q.x - x, q.y - y) * cam.s - q.r, q]).sort((a, b) => a[0] - b[0])[0];
    if (!n || n[0] > 12) {
      ost = { t: e.timeStamp, x: px, y: py };
      if (sel) {
        sel = null;
        karta2();
      }
      return;
    }
    if (n[1].m.length > 1) cialo(n[1]);
    else wybierz(n[1].m[0]);
  };
  cv.addEventListener("wheel", (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    cel = null;
    cam = zoom(Math.exp(-e.deltaY * 0.01), e.offsetX, e.offsetY);
    dirty = true;
    if (e.deltaY < 0) gleb(cam);
  }, { passive: false });
  const miasto = () => setTimeout(() => P.naMiasto(P.OM[k]), 60);
  const wSrodku = () => {
    const x = $("okp").querySelector("[aria-pressed=true]");
    if (x) $("okp").scrollLeft = x.offsetLeft - $("okp").offsetLeft - ($("okp").clientWidth - x.offsetWidth) / 2;
  }, naGore = () => $("omw").scrollIntoView({ behavior: ruch.matches ? "auto" : "smooth", block: "start" });
  const naMape = (a) => {
    if (a === k) return;
    k = a;
    info = "";
    miasto();
    cel = null;
    miara();
    cam = cala();
    pam();
    opis2();
    wSrodku();
  };
  const wybierz = (i, skok, a) => {
    if (a) naMape(a);
    sel = i;
    potw = false;
    const m = wsz().find((q) => q.id === i);
    info = "";
    if (m) jedz(doP(m, Math.max(cam.s, 1)));
    karta2();
    if (skok) $("omw").scrollIntoView({ behavior: ruch.matches ? "auto" : "smooth", block: "start" });
  };
  const jabl = /iPhone|iPad|iPod/.test(navigator.userAgent), nawi = (m) => (jabl ? "https://maps.apple.com/?daddr=" : "https://www.google.com/maps/dir/?api=1&destination=") + m.la.toFixed(5) + "," + m.lo.toFixed(5);
  $("ok").onclick = (e) => {
    var _a2;
    const a = e.target.dataset.a, m = wsz().find((q) => q.id === sel);
    if (!a || !m) return;
    const y = YO();
    if (a === "x") {
      sel = null;
      karta2();
      return;
    }
    if (a === "g") {
      RUSZAMY();
      return;
    }
    if (a === "p") {
      const w = m.dz || wPlanie(m.id), l = t();
      if (w) {
        P.bezMapy(w.u);
        if (DZ()) sel = null;
        info = "";
      } else {
        const r = P.zMapy(m.id, m.a);
        if (r.o) PASEK.pokaz();
        info = r.o ? l.dod1(r.o) + (r.nowy ? l.dod2 : "") + (r.posez ? l.posez : "") + (r.pozno ? l.poz(r.pozno) : "") : l.niez;
      }
      odswiez();
      const f2 = $("ok").querySelector("[data-a=p]");
      if (f2) f2.focus({ preventScroll: true });
      return;
    }
    if (a === "b") {
      if (byl(m)) {
        delete y.byl[m.id];
        delete P.Y().byl[kp(m)];
      } else {
        y.byl[m.id] = 1;
        anim[m.id] = performance.now();
      }
      save();
    }
    if (a === "n") {
      const v2 = $("okn").value.trim();
      delete P.Y().not[kp(m)];
      if (v2) y.not[m.id] = v2;
      else delete y.not[m.id];
      const ok = P.saveY();
      e.target.textContent = ok ? t().zapd : t().nos;
      return;
    }
    if (a === "u") {
      if (!potw) {
        potw = true;
        e.target.textContent = t().us2;
        return;
      }
      y.moje = y.moje.filter((q) => "moje/" + q.id !== m.id);
      delete y.byl[m.id];
      delete y.not[m.id];
      save();
      sel = null;
      P.wyrzuc(m.id);
    }
    const v = (_a2 = $("okn")) == null ? void 0 : _a2.value;
    opis2();
    karta2();
    if (sel && v !== void 0) $("okn").value = v;
    const f = $("ok").querySelector("[data-a=".concat(a, "]"));
    if (f) f.focus({ preventScroll: true });
  };
  $("odb").onclick = () => {
    dodaj = { k: "o" };
    sel = null;
    karta2();
    form2();
    $("omw").scrollIntoView({ behavior: ruch.matches ? "auto" : "smooth", block: "start" });
  };
  $("od").onclick = (e) => {
    const q = e.target.dataset.k;
    if (!q) return;
    if (q === "x") dodaj = null;
    else dodaj.k = q;
    form2();
    dirty = true;
  };
  $("od").onsubmit = (e) => {
    e.preventDefault();
    const n = $("odn").value.trim();
    if (!n) return;
    const m = { id: Date.now(), o: k, k: dodaj.k, n, la: dodaj.la, lo: dodaj.lo };
    YO().moje.push(m);
    YO().byl["moje/" + m.id] = 1;
    anim["moje/" + m.id] = performance.now();
    save();
    dodaj = null;
    form2();
    opis2();
    wybierz("moje/" + m.id);
  };
  const stop = () => {
    if (str !== null) navigator.geolocation.clearWatch(str);
    str = null;
  };
  const sledz = () => {
    stop();
    str = navigator.geolocation.watchPosition((p) => {
      const n = { la: p.coords.latitude, lo: p.coords.longitude, ac: p.coords.accuracy || 0 }, nowe = szuka;
      dispatchEvent(new CustomEvent("pnw-ja", { detail: { la: n.la, lo: n.lo } }));
      blad = "";
      szuka = false;
      if (nowe || !ja) {
        ja = Object.assign({ od: n }, n);
        bl = true;
        ile = 15;
        const b = najblizsze()[0];
        sel = null;
        karta2();
        if (b) naMape(b.a);
        lista2();
        const [x, y] = wsp(n.la, n.lo), q = O();
        if (x > 0 && y > 0 && x < q.W && y < q.H) jedz(doP({ x, y }, Math.max(cam.s, 1)));
        else jedz(cala());
      } else {
        const od = ja.od, duzo = odl(od, n) > 200 || n.ac < od.ac / 2;
        ja = __spreadProps(__spreadValues({}, n), { od: duzo && !sel ? n : od });
        if (duzo && !sel) lista2();
      }
      dirty = true;
    }, (e) => {
      if (ja && !szuka && e.code !== 1) return;
      stop();
      szuka = false;
      ja = null;
      bl = false;
      blad = e.code === 1 ? "e1" : "e2";
      lista2();
      if (sel) karta2();
      dirty = true;
    }, { enableHighAccuracy: true, maximumAge: 2e4, timeout: 2e4 });
  };
  $("obl").onclick = () => {
    if (!navigator.geolocation) {
      blad = "e0";
      lista2();
      return;
    }
    blad = "";
    szuka = true;
    lista2();
    sledz();
  };
  $("obw").onclick = () => {
    stop();
    ja = null;
    bl = false;
    blad = "";
    lista2();
    if (sel) karta2();
    dirty = true;
    $("obl").focus({ preventScroll: true });
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (!szuka) stop();
    } else if (ja && str === null) sledz();
  });
  $("okp").onclick = (e) => {
    const q = e.target.closest("[data-p]");
    if (!q) return;
    k = q.dataset.p;
    info = "";
    miasto();
    bl = false;
    sel = null;
    dodaj = null;
    cel = null;
    miara();
    cam = cala();
    pam();
    opis2();
    karta2();
    wSrodku();
    naGore();
  };
  $("okdz").onclick = $("okf").onclick = (e) => {
    const q = e.target.closest("[data-f]");
    if (q) {
      const p = fil, f = q.dataset.f;
      if (f === "dz") {
        if (DZ()) fil = filP;
        else {
          filP = fil;
          fil = "dz";
        }
      } else if (DZ()) fil = filP.includes(f) ? filP : filP + f;
      else fil = fil.includes(f) ? fil.replace(f, "") : fil + f;
      if (DZ() || p === "dz") {
        sel = null;
        karta2();
      }
      opis2();
      if (DZ()) calyDzien();
      const n = f === "dz" ? $("okdz") : $("okf").querySelector('[data-f="'.concat(f, '"]'));
      if (n) n.focus({ preventScroll: true });
    }
  };
  $("oll").onclick = (e) => {
    if (e.target.closest("[data-wie]")) {
      if (bl && ja) ile += 15;
      else cala2 = true;
      lista2();
      return;
    }
    const q = e.target.closest("[data-i]");
    if (q) wybierz(q.dataset.i, true, q.dataset.o);
  };
  $("oz1").onclick = () => krok(2);
  $("oz2").onclick = () => krok(0.5);
  $("oz3").onclick = () => jedz(cala());
  $("okl").onclick = () => {
    const q = miejsca().filter((m) => !byl(m) && wid(m) && m.id !== sel);
    if (q.length) wybierz(q[Math.floor(Math.random() * q.length)].id, true);
  };
  $("opz").onclick = () => {
    widok("plan", 1);
    $("sum").scrollIntoView({ block: "center" });
  };
  const odswiez = () => {
    var _a2;
    stary = false;
    D = P.dzien();
    const A = KK.filter((a) => P.OM[a] === D.m);
    if (!A.length) D = { s: [], linie: [] };
    else if (!A.includes(k)) {
      k = A[0];
      sel = null;
      cel = null;
      if (W) cam = cala();
      pam();
    }
    if (DZ() && !D.s.length) fil = "";
    const v = (_a2 = $("okn")) == null ? void 0 : _a2.value, s0 = sel;
    opis2();
    karta2();
    if ($("okn") && v !== void 0 && s0 === sel) $("okn").value = v;
  };
  const calyDzien = () => {
    if (!W) return;
    const wM = (a2) => {
      const o = OKOLICE[a2];
      return D.s.every((q) => {
        if (!q.la) return true;
        const [x2, y2] = wsp(q.la, q.lo, a2);
        return x2 > 0 && y2 > 0 && x2 < o.W && y2 < o.H;
      });
    };
    if (!wM(k)) {
      const a2 = KK.find((a3) => P.OM[a3] === D.m && wM(a3));
      if (a2) {
        k = a2;
        cam = cala();
        pam();
        opis2();
      }
    }
    const M = wsz();
    if (!M.length) return;
    const p = wsp(D.start[1], D.start[0]), x = [p[0], ...M.map((m) => m.x)], y = [p[1], ...M.map((m) => m.y)], a = Math.min(...x), b = Math.max(...x), c = Math.min(...y), d = Math.max(...y);
    jedz(doP({ x: (a + b) / 2, y: (c + d) / 2 }, Math.max(sm, Math.min(1.6, (W - 90) / Math.max(1, b - a), (H - 90) / Math.max(1, d - c)))));
  };
  addEventListener("pnw-plan", () => {
    if (document.body.dataset.w !== "mapa") stary = true;
    else odswiez();
  });
  addEventListener("pnw-widok", (e) => {
    const d = e.detail;
    if (d.m) P.naMiasto(d.m);
    if (d.k && d.k !== k) {
      k = d.k;
      sel = null;
      cel = null;
      bl = false;
      if (W) cam = cala();
      pam();
    }
    stary = true;
    widok(d.w, 1);
    if (d.k) {
      jedz(cala());
      wSrodku();
    }
  });
  addEventListener("pnw-mapa", (e) => {
    if (!DZ()) filP = fil;
    fil = "dz";
    sel = null;
    widok("mapa", 1);
    odswiez();
    calyDzien();
    const q = e.detail && D.s.find((q2) => q2.u === e.detail);
    if (q) {
      const m = wsz().find((m2) => m2.dz === q);
      if (m) wybierz(m.id);
    }
    $("omw").scrollIntoView({ block: "start" });
  });
  const widok = (w, z) => {
    document.body.dataset.w = w;
    if (window.FILARY) window.FILARY(w);
    $("nm").setAttribute("aria-pressed", w === "mapa");
    $("nd").setAttribute("aria-pressed", w === "plan");
    if (z) pam();
    if (w === "mapa") {
      miara();
      if (stary) odswiez();
      wSrodku();
    }
  };
  $("nm").onclick = () => widok("mapa", 1);
  $("nd").onclick = () => widok("plan", 1);
  let w0 = "mapa";
  try {
    w0 = ((_a = JSON.parse(localStorage.getItem("pnw-okolica-1"))) == null ? void 0 : _a.w) === "plan" ? "plan" : "mapa";
  } catch (e) {
  }
  $("lang").addEventListener("click", () => {
    var _a2;
    const v = (_a2 = $("okn")) == null ? void 0 : _a2.value;
    opis2();
    karta2();
    if ($("okn") && v !== void 0) $("okn").value = v;
  });
  addEventListener("pnw-kopia", () => {
    opis2();
    karta2();
  });
  widok(w0);
  odswiez();
  (_c = (_b = document.fonts) == null ? void 0 : _b.ready) == null ? void 0 : _c.then(() => {
    for (const i in SZ) delete SZ[i];
    UK = null;
    dirty = true;
  });
  requestAnimationFrame(petla);
}

;{
  const P = window.PNW, en = () => P.S().lang === "en", H = document.documentElement;
  const T = () => en() ? { z: "Close", o: "Rotate", d: "Big map", m: "Map on full screen", f: "Film on full screen", a: "© OpenStreetMap contributors" } : { z: "Zamknij", o: "Obróć", d: "Duża mapa", m: "Mapa na cały ekran", f: "Film na cały ekran", a: "© OpenStreetMap contributors" };
  let w = null, ram, sce, obr = false, pow = null, kon = null, L = [], skad = null;
  const uloz = () => {
    if (!w) return;
    const a = w.clientWidth, b = w.clientHeight, s = ram.style;
    if (obr) {
      s.width = b + "px";
      s.height = a + "px";
      s.transform = "translateX(".concat(a, "px) rotate(90deg)");
    } else {
      s.width = a + "px";
      s.height = b + "px";
      s.transform = "none";
    }
    w.classList.toggle("sz", (obr ? b : a) > (obr ? a : b));
    w.classList.toggle("dobr", obr);
    if (pow) pow();
  };
  const zamknij = () => {
    if (!w) return;
    const q = w, s = skad;
    w = null;
    if (kon) kon();
    L.forEach(([el, zn]) => {
      if (zn.parentNode) zn.parentNode.replaceChild(el, zn);
      else el.remove();
    });
    L = [];
    pow = kon = null;
    q.remove();
    H.classList.remove("duz");
    removeEventListener("resize", uloz);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {
    });
    if (s && s.isConnected) s.focus({ preventScroll: true });
  };
  const otworz = (el, nazwa, typ, z) => {
    zamknij();
    skad = z || null;
    obr = false;
    const t = T();
    w = document.createElement("div");
    w.id = "duz";
    w.className = typ;
    w.setAttribute("role", "dialog");
    w.setAttribute("aria-modal", "true");
    w.setAttribute("aria-label", nazwa);
    w.innerHTML = '<div class="dur"><div class="dus"></div><div class="dub"><button type="button" data-du="z">'.concat(t.z, '</button><button type="button" data-du="o">').concat(t.o, "</button></div>").concat(typ === "film" ? "" : '<p class="dua">'.concat(t.a, "</p>"), "</div>");
    ram = w.firstChild;
    sce = ram.firstChild;
    (typ === "pow" ? document.getElementById("oko") : document.body).appendChild(w);
    H.classList.add("duz");
    el.forEach((x) => {
      if (x.parentNode) {
        const zn = document.createComment("duz");
        x.parentNode.replaceChild(zn, x);
        L.push([x, zn]);
      }
      sce.appendChild(x);
    });
    w.onclick = (e) => {
      const b = e.target.closest("[data-du]");
      if (!b) return;
      if (b.dataset.du === "z") zamknij();
      else {
        obr = !obr;
        b.setAttribute("aria-pressed", obr);
        uloz();
      }
    };
    addEventListener("resize", uloz);
    uloz();
    if (typ !== "film" && w.requestFullscreen) w.requestFullscreen().catch(() => {
    });
    w.querySelector("[data-du=z]").focus({ preventScroll: true });
  };
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && w && !w.classList.contains("film")) zamknij();
  });
  addEventListener("keydown", (e) => {
    if (!w) return;
    if (e.key === "Escape") {
      zamknij();
      return;
    }
    if (e.key === "Tab") {
      const F = [...w.querySelectorAll("button,a[href],textarea,video")].filter((x) => x.offsetWidth), a = F[0], b = F[F.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        b.focus();
      } else if (!e.shiftKey && document.activeElement === b) {
        e.preventDefault();
        a.focus();
      }
    }
  });
  addEventListener("popstate", () => {
    if (w) {
      window.NAKRYTE = 1;
      zamknij();
    }
  });
  addEventListener("pnw-widok", zamknij);
  const rysunek = (svg, z) => {
    const stary = svg.getAttribute("viewBox"), b = stary.split(/[ ,]+/).map(Number);
    let v = b.slice();
    const pal = /* @__PURE__ */ new Map();
    svg.setAttribute("data-v", stary);
    svg.setAttribute("data-d", "1");
    otworz([svg], T().m, "rys", z);
    const pok = () => svg.setAttribute("viewBox", v.map((x) => +x.toFixed(2)).join(" ")), dopas = () => {
      const a = sce.clientWidth, h = sce.clientHeight, s = Math.max(b[2] / a, b[3] / h) * 1.04;
      v = [b[0] + b[2] / 2 - a * s / 2, b[1] + b[3] / 2 - h * s / 2, a * s, h * s];
      pok();
    };
    const lok = (e) => obr ? [e.clientY, w.clientWidth - e.clientX] : [e.clientX, e.clientY], zoom = (f, x, y) => {
      const a = sce.clientWidth, h = sce.clientHeight, m = Math.max(b[2] / a, b[3] / h) * 1.04, s = v[2] / a, n = Math.min(m, Math.max(m / 6, s / f));
      v = [v[0] + x * (s - n), v[1] + y * (s - n), a * n, h * n];
    }, gran = () => {
      v[0] = Math.min(b[0] + b[2] - v[2] * 0.2, Math.max(b[0] - v[2] * 0.8, v[0]));
      v[1] = Math.min(b[1] + b[3] - v[3] * 0.2, Math.max(b[1] - v[3] * 0.8, v[1]));
    };
    const dn = (e) => {
      pal.set(e.pointerId, lok(e));
      try {
        sce.setPointerCapture(e.pointerId);
      } catch (x) {
      }
    }, up = (e) => pal.delete(e.pointerId), mv = (e) => {
      const a = pal.get(e.pointerId);
      if (!a) return;
      const c = lok(e), s = v[2] / sce.clientWidth;
      if (pal.size === 1) {
        v[0] -= (c[0] - a[0]) * s;
        v[1] -= (c[1] - a[1]) * s;
      } else {
        const o = [...pal].find((p) => p[0] !== e.pointerId)[1], l = Math.max(12, Math.hypot(a[0] - o[0], a[1] - o[1])), n = Math.max(12, Math.hypot(c[0] - o[0], c[1] - o[1]));
        zoom(n / l, (c[0] + o[0]) / 2, (c[1] + o[1]) / 2);
      }
      gran();
      pok();
      pal.set(e.pointerId, c);
    };
    let ost = 0;
    const klik = (e) => {
      if (e.timeStamp - ost < 320) {
        const q = lok(e);
        zoom(2.2, q[0], q[1]);
        gran();
        pok();
        ost = 0;
      } else ost = e.timeStamp;
    }, kol = (e) => {
      e.preventDefault();
      const q = lok(e);
      zoom(Math.exp(-e.deltaY * 3e-3), q[0], q[1]);
      gran();
      pok();
    };
    sce.addEventListener("pointerdown", dn);
    sce.addEventListener("pointermove", mv);
    sce.addEventListener("pointerup", up);
    sce.addEventListener("pointercancel", up);
    sce.addEventListener("click", klik);
    sce.addEventListener("wheel", kol, { passive: false });
    pow = dopas;
    kon = () => {
      svg.setAttribute("viewBox", stary);
      svg.removeAttribute("data-v");
      svg.removeAttribute("data-d");
      svg.classList.remove("tld");
      svg.querySelectorAll(".tlw").forEach((x) => x.remove());
    };
    dopas();
  };
  const om = document.getElementById("omw"), ok = document.getElementById("ok"), bd = document.createElement("button");
  bd.type = "button";
  bd.id = "oz4";
  om.appendChild(bd);
  bd.onclick = () => otworz([om, ok], T().m, "pow", bd);
  const MAP = "#map,.wfi>svg,.wm>svg,.gm>svg", guz = () => {
    if (w) return;
    document.querySelectorAll(MAP).forEach((s) => {
      const o = s.id === "map" ? s : s.parentNode, n = o.nextElementSibling;
      if (n && n.classList.contains("dum")) {
        n.hidden = !s.childNodes.length;
        return;
      }
      if (!s.childNodes.length || !s.getAttribute("viewBox")) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "dum";
      b.textContent = T().d;
      b.onclick = () => {
        const q = o.isConnected && (s.isConnected ? s : o.querySelector("svg"));
        if (q && !(window.PLANM && PLANM.trasa && PLANM.trasa(q))) rysunek(q, b);
      };
      o.insertAdjacentElement("afterend", b);
    });
  };
  let cz = 0;
  new MutationObserver(() => {
    if (!cz) cz = requestAnimationFrame(() => {
      cz = 0;
      guz();
    });
  }).observe(document.body, { childList: true, subtree: true });
  guz();
  const nap = () => {
    bd.textContent = T().d;
    document.querySelectorAll(".dum").forEach((b) => b.textContent = T().d);
  };
  nap();
  document.getElementById("lang").addEventListener("click", () => setTimeout(nap, 0));
  const film = (src, nazwa, z) => {
    const v = document.createElement("video");
    v.controls = true;
    v.setAttribute("playsinline", "");
    v.preload = "auto";
    v.src = src;
    const n = document.createElement("p");
    n.className = "duk";
    n.hidden = true;
    n.setAttribute("role", "status");
    n.textContent = en() ? "The film needs the internet. Check your connection and try again." : "Do filmu potrzebny jest internet. Sprawdź połączenie i spróbuj jeszcze raz.";
    v.onerror = () => {
      if (w) {
        n.hidden = false;
        v.hidden = true;
      }
    };
    otworz([v, n], nazwa, "film", z);
    kon = () => {
      v.onerror = null;
      v.pause();
      v.removeAttribute("src");
      v.load();
    };
    const g = v.play();
    if (g) g.catch(() => {
    });
  };
  window.DUZE = { film, zamknij };
}

;{
  const F = [
    ["aplikacja", 54, "Co potrafi aplikacja", "What the app can do", "Cztery strony kompasu, plan dnia i pamiątka na koniec.", "Four sides of the compass, a day plan and a keepsake at the end."],
    ["trasa", 40, "Trasa krok po kroku", "A route, step by step", "Od wyboru trasy, przez pakowanie, aż do pieczątki.", "From picking a route, through packing, to the stamp."],
    ["promo", 31, "Koniec z planowaniem na kartkach", "No more planning on scraps of paper", "Stół pełen papierów zamienia się w jeden plan w telefonie.", "A table full of papers turns into one plan on your phone."],
    ["gar", 33, "Gar przygody", "A pot of adventure", "Przepis na dobre popołudnie, składnik po składniku.", "A recipe for a good afternoon, one ingredient at a time."]
  ];
  const e = (s) => window.PNW.esc(s);
  window.FILMY = () => {
    const n = window.PNW.S().lang === "en";
    return '<div class="wrap"><p>'.concat(n ? "Tap a film. It opens on the full screen, and you can rotate it. The films are in Polish." : "Stuknij film. Otworzy się na cały ekran i możesz go obrócić.", '</p><ul class="fmy">').concat(F.map((f) => '<li><button type="button" data-film="'.concat(f[0], '"><span class="fmo"><img src="filmy/').concat(f[0], '.jpg" alt="" loading="lazy"><i aria-hidden="true"></i></span><span><b>').concat(e(f[2 + n]), "</b><small>").concat(e(f[4 + n]), "</small><small>").concat(f[1], " ").concat(n ? "seconds" : "sek.", "</small></span></button></li>")).join(""), '</ul><p class="sn">').concat(n ? "Films need the internet." : "Do filmów potrzebny jest internet.", "</p></div>");
  };
  document.addEventListener("click", (q) => {
    const b = q.target.closest && q.target.closest("[data-film]");
    if (!b) return;
    q.stopPropagation();
    const f = F.find((x) => x[0] === b.dataset.film);
    if (f) window.DUZE.film("filmy/" + f[0] + ".mp4", f[2 + (window.PNW.S().lang === "en")], b);
  }, true);
}

;const SWIAT = [["ID", "Indonezja", "Indonesia", "az", 1, [[1176, 42, 2, -5, -8, -1, 4, -2, -1, -2, 8, -9, -3, -3, 12, -10, -6, -2, -5, 3, 1, -3, -5, -7, 1, -9, -6, -4, -3, 2, 1, -4, -6, -4, 3, -1, -2, -3, 3, 0, -6, -14, -13, -6, -3, 10, -8, -3, -6, 6, -4, -5, -7, -2, -1, 9, -2, -3, -13, 0, -4, 12, 2, 5, -3, 4, -5, 0, 2, 2, -5, 5, 3, 2, -4, 3, 0, 9, 4, 7, 3, 2, 1, -5, 9, -7, 12, 1, 7, 6, 11, -4, 9, 2, 13, 30, 18, -2], [1009, 18, -1, 4, 3, 1, 13, -15, 6, -1, 1, -3, -6, -2, 9, 3, 3, -2, 1, -3, -5, -3, 3, -1, -3, -3, 5, -4, 6, 1, 1, -9, 4, -2, -4, -7, 4, 5, 7, -1, 4, -6, -3, -29, -4, 5, -1, -4, -6, 3, 0, -4, -23, 19, -14, 17, -12, 23, -6, 3, -3, 14, -11, 6, -8, 14, -15, 11, -2, 7, 2, 2, 10, -5, 11, 0, 8, -8, -1, -3, 16, -9, 11, -14], [1410, -26, 0, -65, -10, 9, 2, 3, -8, -3, -2, 2, -3, -3, 2, 7, -4, 4, 5, 0, -6, 3, 6, -1, -5, 3, -6, 13, -29, 10, -6, 3, 4, 2, -10, 0, -4, 4, 3, 6, -4, -10, -6, -2, -1, 8, -8, 5, 7, 0, 5, 4, 5, -3, 2, 6, -16, -2, -3, 8, -11, 1, 3, 6, 12, 4, 16, -3, 3, -7, -1, -10, 11, -10, 11, 12, 8, 1, -1, 3, 7, 3, 32, -11], [1198, -9, -2, 9, 2, -1, 2, 8, 3, 3, 3, -2, 2, 5, 31, -5, 13, 9, -9, -13, -38, 1, -4, -3, 0, -8, 6, -8, 4, 0, 5, 6, 5, -1, 10, 3, 4, -2, -2, -3, -5, 2, -11, -10, -4, 1, 12, -14, -3, -4, 7, -5, -1, -3, -11, -4, -2, 2, 1, 5, -7, 6, 1, 8, -8, -3, 3, -26, -11, 0, 2, 16, -1, 5, -6, -1, -1, 5, 5, 11, 0, 8, 4, 6, 1, -3], [1099, -78, -20, 1, -15, 3, 1, 4, -13, 2, 6, 3, 3, 6, 23, -3, 5, -6, 15, -2, 6, 6, 1, -3, 15, -2, 2, -6, 3, -2, 13, -1, 2, -9, -14, 4, -22, 0, -11, 5], [1277, -2, -3, 14, 6, 10, 0, -9, -4, -4, 3, -1, 3, 6, 5, 2, 0, -5, -5, -3, 7, -6, -10, 2, 5, -13, -7, 7], [1309, -36, -1, -3, -9, 6, -10, 1, -4, -3, -3, 4, -3, -5, -1, 4, 4, 3, 13, 1, 9, -2, 5, -6], [1192, -86, -25, -4, 5, 6, 11, -2, -6, 4, 2, 1, 13, -5], [1230, -83, -12, -6, -20, 2, 1, 3, 5, 2, 19, -4, 6, 5, 1, -2], [1245, -92, 6, 2, -1, -7, -6, -5, -9, -2, 3, 3, -1, 5, 8, 4], [1389, -75, 0, -6, -13, -3, 5, 8, 8, 1], [1068, -26, -3, -5, -5, 3, -2, 6, -7, 2, 5, 5, 2, -3, 1, 3, 4, -9, 5, -2], [1208, -100, -4, -3, -15, 7, 11, 3, 8, -7], [1272, -35, -5, -4, -7, 7, 8, 1, 4, -4], [1156, -83, -5, -6, -7, 8, 12, -2], [1166, -83, 0, -6, -8, 1, 5, 6, 3, -1], [1083, -28, -2, -4, -5, 0, 1, 6, 6, -2], [1140, -69, -5, -3, -8, 1, 13, 2], [1231, -52, -3, -5, -2, 2, 4, 11, 1, -8], [979, 10, -2, -4, -6, 8, 3, 1, 5, -5], [1348, -62, -2, -2, -3, 3, -1, 4, 3, 3, 3, -8], [993, -16, -4, -1, -2, 7, 2, 1, 4, -7], [1317, -72, -6, -8, 1, 5, 5, 3], [1313, -2, -7, 1, 3, -3, -1, 0, -6, 2, 6, 2, 5, -2]]], ["MY", "Malezja", "Malaysia", "az", 1, [[1151, 49, 5, 2, -2, 3, 4, 2, 10, 14, 0, -4, 4, 4, 5, -5, -2, -6, 5, 2, 0, -4, 4, 1, 9, -6, -11, -2, 4, -6, -6, -2, -22, 2, -13, -30, -9, -2, -11, 4, -7, -6, -12, -1, -9, 7, -1, 5, 3, -4, 15, -3, -4, 2, 3, 0, 2, 11, 15, 5, 10, 14, 6, -6, 4, 9, 3, -6, -2, 6], [1021, 63, 13, -15, 0, -19, 9, -15, -3, 2, -5, -3, -16, 11, -12, 15, -5, 28, 9, -5, 0, -6, 5, 3, 2, -2, 3, 6]]], ["CL", "Chile", "Chile", "ap", 1, [[-695, -175, 4, -5, 1, -9, 6, -5, -4, -10, 6, -9, 3, -15, 9, -2, -4, -10, -12, -8, 2, -3, -2, -14, 3, -5, -5, -1, -9, -13, -3, -9, 2, -9, -7, -10, 4, -20, 3, -2, 0, -8, -8, -11, 2, -8, -8, -7, 4, -18, -6, -3, -3, -7, -3, -11, 3, -14, -4, -5, 0, -4, 4, -2, -2, -12, 8, -1, -10, -3, 8, -5, -5, -3, 1, -11, -3, -1, 1, -4, -5, -3, -1, -4, 2, -4, -3, -5, -10, -7, 4, -12, 9, 1, -2, -10, 5, -4, 36, -3, -8, 1, -17, -5, -1, -11, -3, -1, -12, 5, 6, 2, 1, -3, 7, 6, -3, 2, -6, -4, -6, 0, 4, -1, -4, -1, 2, -2, -9, 3, 6, -1, -3, 5, 14, 2, -13, 1, -1, -2, 3, 0, -5, -4, -4, 3, 7, 3, -8, -2, 2, 2, -2, 5, 8, -3, 1, 4, 3, -3, -4, -2, 4, 0, 0, 6, -8, 3, 8, -2, -8, 1, 4, -3, -3, -2, -2, 4, 1, -5, -3, 4, 2, -2, -1, 3, -4, 1, 0, 2, 3, -2, -1, 5, -6, 2, 5, -1, 2, 6, -4, -4, -3, 3, 4, 0, -1, 1, -7, 2, 8, -1, -5, 3, 5, -1, -4, 3, 2, 3, 4, -3, -4, 4, 3, 4, -4, -5, -3, 5, 4, 3, -3, 1, 5, 2, -7, 4, 10, -2, 3, 1, -4, 2, 5, -1, -5, 5, -2, -3, -8, 1, 7, 1, -5, 2, 5, 1, -1, 5, -9, 0, 1, 4, -8, -4, 3, -1, -3, 2, 13, 9, 4, -3, -5, -1, 7, -1, -1, 2, -1, -5, 3, 1, 4, 5, -4, -3, 0, 3, 5, 3, -4, -1, 1, 3, 7, 1, -6, 1, 0, 3, 8, 5, -7, 3, 5, 4, -3, 5, 4, 2, -1, 6, 3, -1, -3, 3, 4, -1, -1, 4, -4, 1, 6, 5, -1, -3, -6, 2, -5, -3, -4, 8, 2, 10, 3, 1, 2, 5, -5, 21, 5, 1, 16, 37, -2, 4, 4, 7, -3, 18, 4, 7, -2, 10, 9, 26, 2, 27, -2, 4, 5, 18, -3, 31, 4, 0, 5, 8], [-686, -548, -22, 0, 3, 2, -5, -2, -10, 3, 12, 2, 0, -3, 7, 1, -8, 4, 11, -5, -1, 3, 4, 0, 3, -2, -2, -2, 4, 2, -12, 7, 8, 4, -11, 1, 4, 4, -3, 1, 5, 0, 5, 3, 8, -1, 0, -22], [-743, -433, 2, 15, 5, 0, 2, -5, -4, -2, 3, -6, -3, -3, -5, 1], [-752, -498, -3, 5, 6, -1, -2, 6, 6, 1, 0, -12, -4, 0, 3, 6, -4, -2, 0, -4, -2, 1], [-680, -556, -9, 1, 1, 3, -6, 0, 2, -3, -8, 4, 16, 2, -7, -2, 9, -2, -5, 0, 7, -3], [-725, -541, -5, 0, 2, 3, -5, -2, 1, 3, -4, 1, 6, -1, -4, 2, 4, 1, 1, -3, 0, 2, 4, -1, 4, -2, -4, -3], [-679, -552, -4, 3, 12, -2, -8, -1]]], ["BO", "Boliwia", "Bolivia", "ap", 1, [[-695, -175, -1, 3, 8, 9, -6, 7, 3, 4, -3, 4, 5, 6, -2, 5, 4, 12, -9, 15, 10, -1, 20, 12, 12, 2, 0, -16, 4, -7, 7, -5, 12, -2, 13, -8, 8, 0, 5, -3, 2, -13, -3, 0, 4, -12, 19, 0, -1, -9, 6, -3, 3, -7, -6, -15, 2, -3, -3, -2, 0, 4, -9, 5, -27, -3, -9, -26, -12, 2, -4, -9, -3, 7, -16, 4, -10, -10, -6, -1, -10, 25, 4, 10, -6, 5, -1, 9, -4, 5]]], ["PE", "Peru", "Peru", "ap", 1, [[-695, -175, -5, -8, -4, 0, -10, 6, -1, 4, -35, 18, -9, 9, -5, 7, 2, 5, -14, 21, -14, 31, -10, 15, -11, 7, 2, 3, -4, 12, 5, 8, 5, 3, 1, -5, -3, -1, 0, -4, 8, 0, 6, -6, 7, 16, 18, 9, 10, 10, 4, 5, -4, 9, 8, -1, 5, -8, 7, -3, 7, -11, 19, 2, 9, -5, -6, -11, 4, 0, 3, -5, -6, 2, -23, -10, -2, -14, -7, -4, -2, -6, 10, -15, -2, -4, 9, -1, 1, -5, 9, 0, 8, 6, -1, -16, 10, 0, 9, -15, -4, -12, 2, -5, -5, -6, 3, -4, -3, -4, 6, -7, -8, -9, 1, -3]]], ["AR", "Argentyna", "Argentina", "ap", 1, [[-672, -228, 10, 10, 16, -4, 3, -7, 4, 9, 11, 0, 18, -18, 32, -14, 2, -4, -10, -17, 28, -1, 10, 8, 2, 10, 7, 0, 2, -7, -1, -9, -20, -10, -21, -24, -7, -37, 14, -9, -2, -8, 7, -6, -9, -15, -22, -7, -26, 0, 4, -6, -3, 1, 2, -5, -4, -5, 3, -3, -5, -4, -11, -2, -13, 4, 1, -13, 6, -3, 6, 3, 2, -7, -13, 1, 6, -3, -10, -7, 1, -7, -5, -4, 2, -1, -14, -4, -7, -7, 2, -6, 6, -4, 11, -2, -1, -5, -6, -2, 6, 0, -18, -11, -3, -10, -4, -1, -4, 4, 1, -2, -4, -1, 7, -1, -6, -2, -5, -8, 2, 1, 2, -6, -6, 0, 6, 0, 6, -8, -16, 4, -20, 0, -5, 4, 2, 10, -9, -1, -4, 8, 13, 16, -2, 4, 8, 12, -1, 11, 5, 3, -8, 5, 10, 3, -8, 1, 2, 12, -4, 2, 0, 4, 4, 5, -3, 14, 3, 11, 3, 7, 6, 3, -4, 18, 8, 7, -2, 8, 8, 11, 0, 8, -3, 2, -5, 19, 8, 11, -2, 9, 3, 9, 9, 13, 5, 1, -3, 5, 2, 14, -2, 3, 13, 8, 3, 10, -2, 2], [-686, -548, 0, 22, 4, -5, -4, -1, 10, -7, 11, -6, 14, -1, -3, -3, -11, -2, -21, 3]]], ["ESB", "Dhekelia", "Dhekelia Cantonment", "az", 0, [[337, 349, 2, 0, 0, 2, -2, 0, 0, -2]]], ["CY", "Cypr", "Cyprus", "az", 1, [[339, 351, -9, -5, -7, 5, 23, 6, -7, -4, 2, -3, -2, 1]]], ["IN", "Indie", "India", "az", 1, [[778, 355, 2, 0, 3, -9, 7, -3, -2, -8, 7, -2, 1, -5, -7, -5, -5, 2, 3, -12, 4, 1, 19, -12, -6, -4, -4, -10, 28, -13, 13, 0, 17, -9, 22, -2, 1, 15, 5, 2, 3, -2, -2, -7, 4, -4, 28, 0, 2, 5, -5, 6, 10, -1, 20, 15, 8, -3, 7, 4, 5, -6, -3, -4, 8, 0, 3, -4, -5, -4, 2, -5, -10, 2, -10, -7, 1, -6, -6, -6, 1, -4, -6, -11, -8, 2, 1, -10, -5, -11, -3, 0, -3, 17, -4, 0, -3, -8, -5, 7, 14, 13, -27, 4, -1, 9, -4, -2, -9, 6, 1, -2, -4, -6, 9, -5, -6, -1, -4, -6, 7, -3, -2, -7, 5, -4, 1, -16, -4, 0, 0, 6, -1, -6, -1, 4, -2, -4, -4, 8, 3, -3, -13, -8, 1, -6, -6, -7, -11, -2, -2, -3, 5, 2, -15, -14, -17, -12, -1, -5, -10, -3, -3, -5, -1, 2, -1, -3, -5, 0, -3, -15, 3, -8, -2, 2, 2, -4, -6, -19, 2, -10, -6, 0, -4, -8, 6, -3, -11, -1, -3, -7, -6, -3, -10, 8, -3, 13, -14, 26, -4, 17, -10, 16, -5, 26, 2, 3, -3, -1, 0, 4, 2, -1, -4, 7, 3, 9, -3, 6, 5, 4, -5, -1, 1, 3, -2, 0, 4, 3, -8, 0, 0, -11, -14, -5, -18, 16, 13, 3, 3, 5, -9, -3, -12, 6, 4, 5, -7, -3, 2, 3, 4, 1, 0, 3, 13, -1, 11, 2, -4, 13, -5, 0, 0, 8, -7, 2, 0, 4, 8, 9, 5, -3, 11, 3, 28, 31, -1, 7, 8, 5, -7, 2, 0, 3, -4, 0, -3, 4, 0, 5, 3, 3, -4, 1, 0, 5, 19, -1, 12, 5, -2, 6, 10, -1], [931, 133, -4, -18, -2, 4, 3, 14, 2, 3, 1, -3]]], ["CN", "Chińska Republika Ludowa", "People's Republic of China", "az", 1, [[789, 334, -2, 6, 3, 3, -7, 3, -3, 9, -18, 3, -4, 8, -14, 5, 8, 3, -3, 2, -1, 9, -10, 1, -2, 8, 4, 6, 8, 5, 8, 1, 1, -3, 6, 0, 6, 7, 12, 0, 6, 5, 15, 5, -1, 6, 7, 5, -5, 10, 2, 6, -6, 2, 18, 4, 8, -2, 1, 3, -3, 1, 7, 17, 17, -4, 8, 3, 2, 13, 9, 1, 3, 6, 9, 1, 2, -6, 23, -9, 7, -11, -3, -11, 2, -3, 26, -2, 19, -7, -1, -3, 11, -13, 51, -2, 5, -3, 30, -6, 18, 7, 36, 5, 15, 9, -5, 7, 6, 7, 16, -4, 9, 7, 12, 1, 9, 8, 8, 3, 25, 1, -2, 5, -12, 8, -26, -3, -4, 4, 12, 17, 11, -3, 15, 6, -2, 3, 17, 17, -1, 4, -7, 3, 9, 5, 27, 3, 20, -5, 10, -10, 10, -19, -1, -4, 32, -9, 0, -8, 3, -4, 15, 0, 6, 4, 16, 2, 1, -6, -6, -4, -3, -10, -8, -12, -12, 2, -10, -5, 4, -14, -2, -5, -7, -2, 1, -2, -6, 5, -2, -6, -17, -4, 1, -6, -14, 3, -7, -8, -19, -11, -8, 0, -21, -11, -1, 2, 8, 5, -7, 1, 11, 10, -4, 5, -9, -2, -21, -17, -12, 0, 0, -7, 13, -3, 3, -4, -3, -1, 1, -4, 7, 0, 9, 6, 9, -4, 11, 0, -2, -5, -17, -3, 1, -1, -3, -4, -5, 1, 2, -2, -11, -10, 0, -3, 11, -4, 5, -16, 11, -9, -18, 1, -5, 5, 4, -4, 8, 0, 12, -10, -19, -8, 5, 2, 2, -3, 5, 2, 8, -4, -7, -4, 6, 1, -1, -4, -5, 0, 2, -5, -5, 1, 6, -5, -4, -2, -1, 3, -2, -4, -4, 1, 3, -2, -4, -7, -3, 1, 2, -2, -4, -2, 1, -3, -5, 1, 1, -4, 2, 1, -4, -4, -4, 1, 6, -1, -3, -3, 3, -3, -4, 2, -2, -2, 2, -2, -4, 0, 1, -2, -4, -1, 0, -4, -8, 0, 3, -2, -5, -6, -2, 2, -1, -3, -8, -2, 3, -2, -3, 0, 0, -3, -26, -4, -4, 5, 3, 1, -4, 0, -2, -2, 4, -3, -1, -4, -3, 4, 2, -4, -5, -3, -3, -1, -2, 3, -1, -4, -4, 2, -3, -4, -12, -3, 0, 2, -2, -6, 3, -3, -2, -2, -4, -1, -2, 7, 2, 6, -3, 2, -5, -3, -5, 6, -1, -4, -12, 0, -6, 4, -2, 4, 3, 4, -9, 1, -6, 5, -13, -9, -4, 3, -6, -4, -5, 4, -3, -4, -5, 1, 1, -14, -6, 1, -1, 6, -9, -4, -3, 6, -8, 2, 4, 7, -6, 3, -2, 8, 2, 1, -14, -2, 3, 13, 9, 7, 0, 17, -4, -1, -6, 10, -4, -3, -10, 2, 3, 4, -4, 1, 2, 4, -3, 1, -7, -4, -8, 3, -19, -14, -7, -2, -18, 7, -6, -3, -6, -8, -4, 8, -12, -3, -12, 4, -2, -3, -3, 4, -6, 0, 1, 3, -7, 1, -4, 6, -6, -1, -14, 11, -7, 1, -3, -4, -20, 14, -4, -1, -3, 12, 5, -2, 7, 4, -1, 6, -6, 1], [1110, 197, -5, -5, 0, -4, -8, -6, -10, 3, -1, 8, 7, 6, 13, 0, 1, 3, 3, -5]]], ["IL", "Izrael", "Israel", "az", 1, [[342, 312, 9, 19, 6, 1, -1, -8, -4, 1, -2, -3, 3, -5, -4, -3, 6, 1, -5, -20, -8, 17]]], ["PS", "Palestyna", "Palestine", "az", 1, [[350, 320, 1, 5, 5, -1, -1, -9, -6, -1, 4, 3, -3, 3]]], ["LB", "Liban", "Lebanon", "az", 1, [[351, 331, 6, 12, 7, 3, 2, -4, -2, -4, -13, -7]]], ["ET", "Etiopia", "Ethiopia", "af", 1, [[341, 95, 2, 11, 3, 3, 2, -2, 3, 11, 6, 9, 4, 0, 4, 16, 8, 2, 3, -4, 3, 8, 5, -5, 6, 3, 18, -6, 16, -16, -6, -8, 0, -7, 11, 0, -3, -4, 2, -4, 12, -12, 30, -10, 10, 0, -31, -31, -14, -1, -17, -9, -6, 0, -4, 4, -13, -9, -14, 2, -11, 8, -11, 1, -1, 8, -5, 1, -6, 13, -10, 10, -7, 2, 2, 6, 9, 1, 0, 9]]], ["SS", "Sudan Południowy", "South Sudan", "af", 1, [[359, 46, -7, 4, -8, -4, -9, -9, -5, 2, -8, -4, -4, 3, -12, -2, -11, 11, -3, -4, -4, 3, -4, -3, -6, 3, -7, 12, -7, 3, 0, 6, -12, 8, 0, 4, -10, 4, 0, 4, 4, 2, 5, 14, 7, 1, 8, -9, 13, 1, 1, -3, 8, 0, 12, 10, 12, -5, 12, 13, -3, 9, 11, 2, -1, -15, 8, -5, 2, -16, -9, -1, -2, -6, 7, -2, 10, -10, 6, -13, 5, -1, 1, -7]]], ["SO", "Somalia", "Somalia", "af", 1, [[465, 65, 15, 15, -10, 0, -30, 10, -14, 16, 7, 9, 13, -11, 12, 5, 6, -2, 10, 5, 27, 3, 7, 5, 5, -2, -3, -14, 4, 0, -5, -1, -1, -9, -29, -49, -19, -20, -23, -17, -17, -17, -5, -8, -5, 8, 0, 37, 11, 14, 18, 7, 10, 0, 16, 16]]], ["MW", "Malawi", "Malawi", "af", 1, [[350, -116, -4, 0, -2, -6, 1, -11, 14, -16, -1, -11, -7, -5, 1, -6, -10, 12, 4, 6, -1, 7, -9, 0, -9, 10, 3, 10, 5, 2, -2, 3, -1, 12, 5, 3, -8, 12, 14, -3, 7, -19]]], ["TZ", "Tanzania", "Tanzania", "af", 1, [[329, -94, -19, 8, -15, 23, -1, 19, 6, 1, 8, 11, -4, 3, 5, 8, -4, 10, 35, 1, 36, -20, 0, -5, 16, -12, -4, -14, 8, -9, -3, -8, 4, -22, 7, -3, 0, -2, -19, -9, -6, 1, -4, -4, -13, 0, -4, 3, -8, -2, -7, 19, -14, 3]]], ["SY", "Syria", "Syria", "az", 1, [[358, 327, 1, 10, 7, 5, -2, 4, -4, 0, -3, 10, 10, 6, -1, 6, 26, -1, 31, 5, -10, -8, -3, -20, -42, -21, -10, 4]]], ["FR", "Francja", "France", "eu", 1, [[25, 511, 3, -4, 3, 1, 6, -5, 5, 0, -1, -3, 5, 0, 2, 2, 0, -4, 7, -3, 9, 0, 3, -3, 15, -2, -6, -9, 0, -5, -2, -2, -4, 1, -1, -1, 1, -1, -6, -4, -4, -7, 8, 2, 0, -2, 2, -3, -2, -2, 4, -3, -1, -2, -5, -1, 4, -3, -1, -4, 8, -3, -2, -3, -8, -4, 0, -2, -5, -2, -12, 3, 2, 2, -2, 1, -1, -3, -2, 3, 1, -3, -8, 2, -9, -4, 1, -7, -5, -1, -7, 0, -3, 3, -9, 2, -8, -1, -15, 3, 1, 2, -4, 2, 3, 2, 2, 10, 3, 1, -2, 1, -1, -2, 2, 9, 6, -5, -3, 5, -4, 2, 2, 0, -2, 2, 1, 4, -7, 2, -3, 3, 1, 2, -2, 1, 0, 2, 5, -1, -8, 1, 1, 2, -4, 0, 1, 1, -4, -1, 0, 2, -2, 1, -8, 1, -3, -1, -3, 2, 4, 1, -3, 1, 1, 1, 3, 0, -6, 0, 0, 2, 16, 4, 5, -4, 4, 2, 3, -2, 1, 2, 5, -1, -2, 1, 1, 5, -4, 5, 6, 0, 2, -4, 9, 0, 6, 2, -3, 0, 1, 2, 15, 5, -1, 7, 9, 2], [-541, 21, -5, 2, 4, 6, 2, 6, -4, 7, -1, 7, 6, 8, 10, -3, 6, -5, 0, -2, 1, 2, 2, -2, 0, -4, 2, 3, 2, -4, -11, -18, -3, -2, -8, 2, -3, -3], [86, 422, 1, 4, 6, 1, 2, 3, 1, -9, -4, -7, -4, 2, 1, 1, -2, 0, 1, 2, -2, 0, 1, 2, -1, 1], [558, -211, 0, -2, -2, -1, -4, 4, 4, 1, 2, -2], [-608, 145, -3, 0, -1, 3, 3, 0, 1, -3], [-616, 163, -1, -4, -1, 4, 2, 0], [-615, 163, 0, 2, 3, -2, -3, 0]]], ["SR", "Surinam", "Suriname", "ap", 1, [[-541, 33, -4, -10, -5, 3, -10, -1, 0, -6, -7, 1, -6, 14, -3, 0, -4, 6, 1, 8, 6, 2, 3, 10, 11, -3, 1, 3, 18, -2, -5, -9, 4, -16]]], ["GY", "Gujana", "Guyana", "ap", 1, [[-565, 19, -8, 1, -15, -8, -10, 7, -2, 8, 5, 12, -2, 5, -5, 1, 1, 7, -6, 0, -7, 7, 3, 8, 8, 4, -4, 4, 9, 7, -2, 4, 15, -12, -2, -10, 4, 5, 11, -8, 0, -9, -7, -3, -2, -7, 16, -23]]], ["KR", "Korea Południowa", "South Korea", "az", 1, [[1284, 386, 10, -15, 1, -16, -5, -5, -13, 0, -4, -6, -1, 4, -7, -5, -2, 5, 4, 0, -4, 3, 5, 8, -3, 1, 4, 1, -4, 0, 0, 6, -4, 1, 9, 2, -3, 1, 2, 2, -4, 5, 3, -2, -1, 3, 4, 4, 9, 0, 4, 3]]], ["KP", "Korea Północna", "North Korea", "az", 1, [[1284, 386, -4, -3, -9, 0, -5, -5, -10, 2, -3, -3, 2, 2, -5, 0, 3, 2, -6, 0, 4, 6, 6, -1, -6, 2, 4, 8, -9, 0, -2, 5, 16, 8, 7, 8, 14, -3, -1, 6, 9, 0, 12, 10, 6, -7, -10, -7, 0, -8, -22, -11, -1, -5, 10, -6]]], ["MA", "Maroko", "Morocco", "af", 1, [[-170, 214, 11, 24, 10, 9, 4, 15, 9, 5, 6, 12, 15, 4, 13, 10, 5, 8, -1, 13, 5, 12, 8, 7, 17, 7, 9, 18, 5, 1, 3, -5, 7, -2, 14, 2, 1, -3, 11, -4, 1, -15, 7, -7, -2, -4, -17, 0, 1, -3, -9, -2, 1, -9, -8, -2, -11, -10, -21, -1, -11, -7, 0, -27, -33, 0, 0, -25, -12, -7, 2, -15, -40, 0, -1, -5, 1, 6]]], ["CR", "Kostaryka", "Costa Rica", "an", 1, [[-837, 109, 11, -14, -3, 0, 2, -6, -4, -6, 2, -3, -3, 6, -3, 1, 2, -3, -4, 2, 1, 4, -10, 6, -1, 4, -6, 3, 4, -5, -2, -2, -7, 6, 2, 4, -3, 3, 3, 3, 17, -5, 2, 2]]], ["NI", "Nikaragua", "Nicaragua", "an", 1, [[-857, 111, -20, 19, 7, 0, 3, 3, -1, 4, 7, 3, 4, -2, 8, 10, 4, -2, 14, 4, -3, -2, 2, -5, -4, -9, 1, -10, -1, 4, -2, -3, 1, -17, -20, 3]]], ["CG", "Kongo", "Republic of the Congo", "af", 1, [[186, 35, -5, -13, -4, -27, -15, -17, 0, -11, -3, -6, -12, -10, -3, 0, 0, 6, -7, -2, -3, -4, -6, 5, -8, -6, -9, 11, 4, 4, 4, -1, -3, 13, 9, 0, 1, 5, 4, -6, 5, 0, 2, 3, 4, -4, 3, 8, 1, 11, -7, 4, 7, 11, -4, 5, -9, -1, 1, 9, 13, 0, 15, -5, 5, 18, 9, 2, 11, -2]]], ["CD", "Demokratyczna Republika Konga", "Democratic Republic of the Congo", "af", 1, [[186, 35, -1, 8, 9, 8, 12, -7, 17, -3, 6, 7, 5, -2, 10, 5, 9, -1, 2, 4, 18, -3, 11, -8, 12, 3, 13, -11, -2, -11, 6, -3, -14, -13, -3, -22, -7, -11, 3, -5, 3, -33, 13, -19, -19, -3, -5, -8, 3, -5, -3, -17, 6, -9, 5, -1, 3, 3, 0, -13, -2, 3, -6, -2, -6, 9, -8, 2, -4, 7, -5, -4, -7, 1, -7, 3, 0, 4, -10, -2, 1, 3, -4, 2, -18, -3, 1, 8, -5, 10, 0, 21, -13, 0, 1, 4, -11, -1, -1, -10, -18, -1, -7, 9, -3, 13, -37, 1, -5, -3, -2, 3, 3, 1, -1, 6, 7, 5, 3, -3, 3, 4, 7, 2, 0, -6, 3, 0, 12, 10, 3, 6, 0, 11, 15, 17, 4, 27, 5, 13]]], ["BT", "Bhutan", "Bhutan", "az", 1, [[905, 281, 11, -2, 5, -10, -23, -2, -9, 2, -1, 3, 8, 9, 6, 3, 3, -3]]], ["UA", "Ukraina", "Ukraine", "eu", 1, [[318, 521, 4, 0, 2, 2, 14, 1, 6, -6, -3, -1, 2, -4, -1, -1, 9, 0, 3, -2, 0, -4, 2, -2, 5, 0, 5, -2, 8, 2, 6, -5, 3, 2, 18, -5, 0, -4, -4, -2, 4, -1, -5, -3, 2, 0, 0, -3, 2, 0, -3, -5, -9, 0, -5, -2, -2, -6, -6, 1, -7, -5, -1, 2, -8, -1, -9, -6, 3, 2, -1, 2, -4, -3, 2, -5, 5, -4, 3, 2, 8, -1, -2, -3, -9, 0, -14, -7, -5, 0, -2, 2, 2, 0, -1, 5, -10, 3, 13, 5, -6, 3, -7, -1, -7, 2, 3, 1, -6, 2, 8, -1, 3, 1, -6, 0, -3, 7, 3, -4, -1, -3, -4, 0, 1, 2, -2, 0, 0, -2, -6, 0, -3, -5, -6, -4, -3, 1, 1, -6, -4, 2, -7, -2, -4, 3, 3, 0, 2, 5, 3, 0, -1, 5, 12, -1, -2, 1, 0, 3, -3, 1, 0, 4, -4, 1, -1, 6, -15, 5, -27, -8, -4, 2, -14, 2, -2, -2, -8, 5, 4, 7, 4, -1, -2, 2, 0, 4, 14, 9, -1, 3, 1, 1, -5, 4, 0, 3, 4, 0, 4, 3, 14, 0, 14, -1, 5, -3, 5, 2, 5, -3, 4, 2, 2, -2, 8, 1, 4, -3, 0, 4, 4, 5, 9, 0]]], ["BY", "Białoruś", "Belarus", "eu", 1, [[236, 515, 0, 6, -4, 2, 7, 4, -4, 12, 9, 0, 11, 4, 3, -1, -3, 1, 3, 6, 10, 4, -3, 0, 1, 4, 10, 1, 5, 4, 13, -3, 1, -2, 7, 2, 7, -3, -1, -3, 2, -3, -2, -2, 4, -2, -1, -1, 2, -3, 5, -1, -1, -3, 7, -1, 3, -3, -6, -3, -7, 1, -2, -2, 4, -2, 0, -5, 2, -2, -9, 0, -4, -5, 1, -4, -5, 3, -8, -1, -2, 2, -4, -2, -5, 3, -5, -2, -5, 3, -14, 1, -14, 0, -8, -4]]], ["NA", "Namibia", "Namibia", "af", 1, [[165, -286, -12, 13, -8, 32, 0, 16, -25, 40, -2, 12, 14, 3, 8, -4, 45, 0, 4, -4, 19, -2, 42, 4, 3, -2, -17, -7, -3, 5, -23, -3, 0, -37, -10, 0, 0, -64, -9, -6, -9, 1, -8, 2, -3, 7, -6, -6]]], ["ZA", "Południowa Afryka", "South Africa", "af", 1, [[200, -248, 7, -7, 0, -14, 10, 0, 8, 7, 5, 9, 17, -5, 8, 1, 4, 10, 5, 1, 7, 11, 19, 13, 22, -1, 8, -21, 0, -12, -1, -4, -5, 3, -3, -2, -3, -9, 7, -5, 5, 0, 0, 5, 9, -2, -5, -15, -10, -8, -13, -19, -30, -23, -23, -7, -22, 2, -29, -8, -6, 5, -3, -1, 0, 3, -3, -2, -2, 1, 2, 4, -7, 10, 5, 2, 0, 7, -18, 33, 6, 6, 3, -7, 8, -2, 9, -1, 9, 6, 0, 36]]], ["MF", "Saint-Martin", "Saint Martin", "an", 0, [[-631, 179, 2, 0, 0, 2, -2, 0, 0, -2]]], ["SX", "Sint Maarten", "Sint Maarten", "an", 1, [[-632, 180, 2, 0, 0, 2, -2, 0, 0, -2]]], ["OM", "Oman", "Oman", "az", 1, [[564, 250, 8, -10, 16, -5, 10, -13, -13, -18, -3, 2, -3, -3, -1, -13, -10, -3, -4, -8, -10, -1, -4, -8, -19, -4, -11, 24, 30, 10, 6, 20, -4, 7, 3, 13, 5, 1, -2, 1, 0, 7, 3, -2, 3, 3]]], ["UZ", "Uzbekistan", "Uzbekistan", "az", 1, [[710, 402, -6, 2, 4, 3, -4, 3, -7, -4, -3, 2, -1, -6, -7, 0, 4, -1, -5, -6, -11, 0, 0, -3, 7, -2, 3, -8, -6, -10, -13, 2, 1, 6, -29, 12, -12, 8, -6, 11, -18, 3, -1, 8, -14, 6, -5, -2, 4, -3, -5, 2, -10, -6, 0, -6, -10, 0, 0, 37, 26, 6, 24, -12, 10, -9, 29, 2, 9, -8, 3, 1, -1, -10, 5, 0, 2, -8, 12, 0, 1, -4, 5, -2, 5, 8, 21, 9, -9, -8, 10, -4, 5, 4, 5, -5, 9, -2, -14, -7, -7, 1]]], ["KZ", "Kazachstan", "Kazakhstan", "az", 1, [[873, 491, -4, 0, -3, -6, -9, -1, -2, -13, -8, -3, -17, 4, -7, -17, 3, -1, -1, -3, -8, 2, -18, -4, 6, -2, -2, -6, 5, -10, -6, -3, 0, -6, -11, 6, -35, 0, -14, 5, -6, -3, -1, -6, -23, 3, -6, -7, -16, -6, -5, -8, -5, 2, -1, 4, -12, 0, -2, 8, -5, 0, 1, 10, -3, -1, -9, 8, -29, -2, -10, 9, -24, 12, -26, -6, 0, -37, -5, 0, -14, 10, -17, -6, 3, 10, -14, 5, -5, 10, -6, 4, 14, -1, -6, 4, 4, 5, 19, -1, -6, 3, 4, 5, 0, 8, -19, 2, -19, -5, -1, -3, -7, 4, 5, 1, -8, 9, -8, 0, -3, 6, -6, 1, 5, 7, -2, 2, 5, 10, 3, 2, 6, -6, 6, 0, -2, 7, 17, 7, 5, 5, 5, -3, 10, 3, 2, -3, 9, 0, 11, -6, 0, -4, 1, 5, 11, -5, 8, 6, 10, -2, 8, 3, 12, -7, 5, 4, 14, -1, 3, 5, -2, 1, -15, 6, 10, 3, -3, 4, 3, 3, 11, 0, -9, 3, 4, 2, -7, 1, 3, 2, -2, 1, 15, 0, 7, 3, 20, 1, 2, 3, 28, 4, 7, 4, 13, -3, 6, 2, 5, -6, -3, -4, 2, -2, 10, 0, -2, 3, 5, -3, -1, -2, 13, 2, -5, -4, 2, -3, 10, 1, 4, 3, 21, 7, -4, -5, 14, -7, 21, -25, 7, 5, 8, -6, 19, 3, 8, -7, 8, -2, 2, -5, 10, -1, 5, 3, -1, -2, 7, -5]]], ["TJ", "Tadżykistan", "Tajikistan", "az", 1, [[710, 402, -5, -3, -10, 2, -2, -6, 22, 1, 7, -4, 14, 3, 2, -9, 10, -1, 1, -9, 3, -2, -15, -2, 1, 2, -5, 1, -16, -8, -3, 4, 2, 8, -3, 0, 1, 4, -4, 2, -8, -6, 0, -4, -7, 1, -2, -5, -4, 2, -9, -4, -2, 6, 6, 7, -3, 8, -7, 2, 0, 3, 11, 0, 5, 6, -4, 1, 7, 0, 1, 6, 3, -2, 7, 4, 4, -3, -4, -3, 6, -2]]], ["LT", "Litwa", "Lithuania", "eu", 1, [[266, 557, -1, -4, 3, 0, -10, -4, -3, -6, 3, -1, -3, 1, -7, -2, 0, -1, -12, -1, -2, 3, -7, 2, 1, 4, -2, 3, -13, 1, -2, 9, 10, 3, 20, -1, 8, 1, 2, -2, 6, -1, 9, -4]]], ["BR", "Brazylia", "Brazil", "ap", 1, [[-576, -302, 18, 20, 20, 10, 1, 9, -2, 7, -7, 0, 4, 15, -4, 3, -8, -2, -5, 17, -21, 2, 2, 11, -4, 8, 3, 2, -2, 3, 6, 15, -3, 7, -6, 3, 1, 9, -19, 0, -4, 12, 3, 0, -2, 13, -5, 3, -8, 0, -13, 8, -12, 2, -7, 5, -4, 7, 0, 16, -12, -2, -20, -12, -20, 1, 1, 16, -8, -6, -9, 0, -1, 5, -9, 1, 2, 4, -10, 15, 2, 6, 7, 4, 2, 14, 23, 10, 6, -2, 6, 31, -7, 10, 0, 8, 10, 1, -2, 3, -6, 1, 0, 6, 17, 0, 0, 3, 3, -3, 5, 4, 3, -9, 8, -5, 7, 3, 1, -3, 21, 16, -6, 2, -2, 11, -6, 7, 8, -4, 6, 1, 5, -4, 1, 4, 18, 5, 4, 4, -1, 3, 5, 1, 2, -2, -2, -6, 5, -1, 2, -5, -5, -10, 2, -10, 10, -7, 15, 8, 13, -1, 0, 6, 10, 1, 9, -5, 3, 3, 8, -2, 14, 20, 2, -3, -1, 5, 3, -8, 1, 3, 3, -18, 8, -4, 1, -4, -2, -1, 2, 0, -14, -13, -6, -12, -8, -3, 5, -1, 14, 8, 0, -11, 8, 2, 2, -3, 4, 3, -3, -9, 7, 11, 0, -2, 3, 4, 3, -3, 4, 10, 12, 0, 1, -3, 5, 1, -1, -3, 9, -1, -1, -2, 2, 2, 0, -4, 4, 3, 1, -4, 2, 1, 1, -3, -3, -3, 4, 0, -4, -10, 5, 8, 3, 1, -2, -5, 8, 6, 22, -7, 12, 2, 15, -9, 13, -12, 17, -2, 7, -21, -5, -20, -7, -4, -4, -9, -9, -5, -10, -19, -2, -1, -2, 4, -2, -1, 2, -2, -4, -8, 2, -22, -2, -18, -6, -6, -1, -13, -13, -19, 1, -5, -10, -5, 0, -5, -10, 0, -1, 3, -5, -4, -8, 2, -3, -2, 2, -2, -9, -5, -10, -1, -17, -11, -1, -5, -1, 3, -4, -2, 3, -2, -4, -3, 2, -3, -2, 1, 3, -11, -3, -13, -10, -9, -9, -16, -14, -12, 0, 4, 9, 3, 6, 10, -7, 5, 0, -8, -9, -9, 1, -5, -5, -9, -8, -6, -1, 5, 4, 5, -7, 6, -18, 13, -2, -2, -10, 9, -8, -1], [-485, -6, -5, -7, 2, -1, -4, 0, 0, -2, -10, -2, -1, 3, -1, -3, -4, 4, 0, 3, 3, 1, -3, 0, 1, 6, 3, 3, 20, -2, -1, -3], [-512, -6, -1, -4, -6, -5, 4, 9, 3, 0]]], ["UY", "Urugwaj", "Uruguay", "ap", 1, [[-576, -302, 8, 1, 8, -10, 4, 3, 25, -19, -4, -4, 1, -6, -4, -7, -11, -6, -13, 1, -20, 8, -2, 4, 4, 8, -2, 10, 6, 17]]], ["MN", "Mongolia", "Mongolia", "az", 1, [[1167, 498, -11, -19, 18, -2, 4, 3, 7, 0, 12, -8, 2, -5, -25, -1, -8, -3, -9, -8, -12, -1, -9, -7, -16, 4, -6, -7, 5, -7, -15, -9, -36, -5, -18, -7, -30, 6, -5, 3, -51, 2, -11, 13, 1, 3, -19, 7, -26, 2, -2, 3, 3, 11, -7, 11, -17, 5, -9, 7, 5, 5, 10, 1, 32, 14, 19, -3, 3, -6, 27, -3, 10, 6, -5, 7, 11, 11, 32, -7, 2, -8, 10, -4, 20, 3, 14, -2, 12, -4, 6, -6, 22, -2, 21, 4, 15, 8, 24, -5]]], ["RU", "Rosja", "Russia", "eu", 1, [[878, 492, -4, -1, -4, 1, -4, 4, 1, 2, -5, -3, -10, 1, -2, 5, -8, 2, -2, 5, -6, 2, -9, -3, -10, 0, -1, 3, -3, 0, 1, 2, -5, 1, -7, -5, -21, 25, -14, 7, -1, 2, 3, -1, 2, 4, -21, -7, -4, -3, -5, 1, -5, -2, -2, 3, 5, 4, -3, -2, -8, 2, -1, 0, 2, -1, -3, -1, 1, 2, -5, 3, 2, -3, -4, 1, -6, -1, -2, 2, 2, 0, 1, 4, -3, 1, -2, 5, -6, -2, -13, 3, 1, -1, -8, -1, 1, -1, -1, -1, -28, -4, -2, -1, 0, -2, -20, -1, -6, -1, -1, -2, -1, 1, -14, -1, 2, -1, -3, -2, 7, -1, -4, 0, 0, -2, 9, -3, -11, 0, -3, -3, 3, -4, -10, -3, 5, -2, -1, -1, 11, -3, 2, -1, -3, -5, -7, -1, -7, 2, -5, -4, -8, 3, -4, 4, -5, -1, -1, -2, -2, 0, -3, 2, -7, 0, -8, -6, -11, 5, -1, -1, 2, -3, -2, -1, 0, 4, -11, 6, -9, 0, -2, 3, -6, -3, -4, 0, 1, 1, -6, 2, 0, -2, -2, 0, -3, -3, -9, -2, 0, -3, -8, -2, 3, -5, -1, -2, -6, 0, -4, 4, -3, 1, -2, -4, -4, -2, -1, -5, 2, -1, -5, -8, 6, -1, 0, -5, 3, -1, 0, 1, 8, -1, 8, -9, -5, -1, 8, -4, -7, -2, 1, -3, -1, 2, -8, -4, -2, 2, 1, -2, -3, 2, 2, -2, -2, -4, -7, -7, 5, -3, 3, -4, -1, -3, 3, 4, -2, -9, 11, -12, -7, -6, -6, 1, -6, 6, -8, 1, -3, 2, 1, 3, -6, 2, -6, 1, -6, -2, -11, 6, -12, 0, -14, 4, -2, -2, -12, 9, -6, 1, -4, 3, -3, 0, -3, 3, -6, 2, 4, 1, -3, 0, 1, 1, 3, -2, 6, 1, -1, 3, 3, 4, 2, 1, -1, -3, 2, 3, 4, -1, -9, 7, 9, 0, -2, 0, 0, 1, 10, 3, -3, 2, -6, -2, 3, 2, -6, -2, 0, 2, 1, 3, 5, 2, 10, 0, 2, 5, -2, 0, 0, 3, -2, 0, 5, 3, -4, 1, 4, 2, 0, 4, -18, 5, -3, -2, -6, 5, -8, -2, -5, 2, -5, 0, -2, 2, 0, 4, -3, 2, -9, 0, 1, 1, -2, 4, 3, 1, -6, 6, -14, -1, -2, -2, -4, 0, -2, 2, 0, 5, -4, 2, 2, 2, 8, -1, 5, 4, -3, 2, -7, 1, 1, 3, -5, 1, -2, 3, 1, 1, -4, 2, 2, 2, -2, 3, 1, 3, -7, 3, -7, -2, -1, 3, -12, 1, -1, 4, -2, 3, -3, 0, 2, 5, -5, 3, 5, 3, -3, 3, -1, 6, 5, 5, 3, 1, -2, 4, 4, -1, 1, 2, 3, -1, 4, 2, 10, 0, -16, 4, -2, 2, 3, -1, 0, 2, -9, -1, 31, 17, 7, 6, -16, 8, 6, 3, 0, 2, -6, 2, 1, 4, -5, 1, 3, 2, -3, 1, 2, 4, -1, 0, 4, 1, -10, 12, 9, 8, -7, 4, -6, 1, -3, 3, 4, 3, -4, 1, 16, 5, 2, 1, -1, 1, 8, -1, -1, 3, 6, -1, -1, -1, 5, 1, 0, 2, 3, -1, -1, 2, 11, -3, -2, -1, -9, 1, 5, -2, -3, -1, 9, 1, -3, -2, 7, 1, -3, -1, 3, -1, -5, -2, 7, 3, 23, -1, 50, -15, 1, -4, 3, -2, -2, -3, -11, -5, -15, -2, -41, 4, -1, 1, 1, 1, -4, 1, -10, 1, -3, 1, 1, 1, -10, 1, 14, -5, -4, -1, 6, -1, -6, 0, 7, 0, 1, -1, -2, 0, 2, 0, -4, -1, 8, -1, 8, -3, 1, -2, -3, 1, 0, -3, -4, -1, 5, -3, -1, -1, 2, -1, -1, -1, 2, -1, -3, -1, 27, -8, 7, 2, -2, 2, 1, 1, -9, 1, -5, 3, -2, 2, 4, 1, 0, 1, 16, -3, -4, -2, 4, 2, 12, -3, 3, 2, 6, -2, 0, 3, -8, 6, 0, 2, 19, 6, 6, 3, 11, -1, 4, -2, -3, -2, 4, 2, 4, -3, -1, 4, 5, 4, -2, 1, 1, 1, -7, 4, 3, 4, 0, 2, 2, 0, -2, 1, 3, 1, -2, -1, 0, 3, -9, 4, 23, -2, 9, -4, 2, -3, -13, -1, -5, -3, 11, -6, 6, 1, -2, -2, 12, 2, 3, 5, -1, 2, 13, 0, -5, 3, 5, 0, 17, 5, 14, 2, -1, -1, 3, 0, -3, -1, 3, -1, 3, 2, -2, 1, 1, 1, -3, -1, 16, 4, 7, 0, -10, -1, 4, -1, -3, -1, 2, -3, -6, -2, 12, 1, 3, -1, 1, 2, 5, 2, 19, 0, 9, 3, 2, -2, -1, 2, 6, 1, 3, 0, -3, -1, 5, -1, -3, -2, 0, -2, 6, -1, 3, 2, -2, 2, 12, 2, -1, 2, -3, 0, -5, 5, 8, 3, 32, -3, 9, -3, -2, -2, 3, 2, 20, -4, 10, -5, 2, -2, 4, 1, 4, 6, -1, 0, 2, 1, -7, 0, -5, 3, 1, 2, -11, 2, -2, -1, 1, 4, 4, 1, -2, 1, 2, 6, -6, 0, -1, 1, 3, 2, -3, 0, 3, 2, 14, 4, 7, 10, 4, 3, 22, -1, 12, -2, 1, -4, -6, -6, -5, -2, 8, -4, 2, -2, 0, -5, -4, -1, 3, -5, -2, -2, 1, -7, 10, -4, -5, -3, 0, -5, -5, -1, -2, -3, -4, 0, 2, -1, -5, -3, -4, 1, 3, -3, -9, -2, -4, 1, 4, 2, -17, 0, 2, -2, 7, -2, 22, -2, 2, 1, 1, 2, -1, 0, 2, 1, 14, 4, 0, 3, 8, 4, 0, 5, -4, 2, 3, 4, 20, 2, 1, -2, 6, -3, -1, -2, 2, -1, -2, -2, 1, -1, -2, -1, 6, -3, 14, 1, -16, 2, 0, 3, 7, 2, -4, 2, -2, 4, -16, 3, -22, 0, 1, 2, -4, 3, 2, 5, 6, 5, -7, 6, -6, 1, 5, 4, 15, 3, 1, 5, -3, 2, 5, 0, 4, -2, -1, -1, 1, -2, -4, -4, 2, -4, -2, -1, 16, -3, 7, 1, 8, -3, 7, 1, -7, -1, 2, 1, -4, 1, 1, 2, -20, 3, -3, 3, 9, 2, 7, -3, 5, 1, 1, 1, -2, 1, -6, 0, 7, 3, 13, 0, 23, -7, 16, 0, -3, -3, -7, -1, -1, -3, 2, -2, -3, -2, 2, -4, -1, 4, 7, 4, 2, -2, -1, -4, -4, -2, 5, -1, -1, 2, 8, 2, -4, 5, -3, 1, 5, 5, -2, 2, -12, 3, 0, 2, -15, 2, 1, 5, -6, 2, 4, 0, -3, 1, 4, 2, -2, 1, 49, 1, 14, 2, 2, -1, -12, -3, 10, -5, -9, 3, 0, 2, 13, 1, 5, 3, -4, -1, -4, 2, 5, 0, -15, 3, 6, 2, 5, -2, 3, 1, -8, 1, 3, 1, -11, 0, 4, 2, 9, -2, -2, 1, 6, 2, -2, 1, 6, 0, -8, 2, 10, -1, 12, 4, 49, 4, -12, 0, 2, 2, 9, 0, -3, 0, 22, 0, 3, 0, -6, -2, 9, 1, 2, 0, -2, -1, 23, 4, 10, -3, -4, -2, 2, 0, 3, 1, 0, 2, -11, 4, 34, -1, -13, 2, 3, 2, -3, 0, 0, 2, 23, 7, 11, 0, 20, -3, -22, -3, 18, 0, -4, -1, 20, -1, -11, -4, 14, 0, 1, 2, 32, 1, 11, -3, -4, -2, 9, 0, -2, -1, 4, -1, -3, -1, 7, 1, -4, 2, 4, 0, 2, -3, 0, -1, 4, 0, -3, -4, 0, 2, -13, 1, 6, -1, -1, -1, 8, -1, 0, -2, -18, -6, -22, -4, 4, 0, -1, -1, -18, -6, -10, 0, -20, -8, 9, 2, 11, -1, -9, 1, 1, 2, 20, 0, 11, 2, -2, 2, 5, -1, 12, 2, -12, 0, -2, 1, 5, 2, 10, -1, 5, 2, -3, -1, 1, -1, 11, -2, 5, 1, -1, 2, 6, -4, -3, -2, 4, -1, 0, -3, -4, -1, 1, -2, 9, -1, -9, 2, 3, 2, 1, 3, 4, 0, -5, 2, 6, 1, 44, 0, 5, -1, -5, 0, -1, -3, 13, -2, 30, -2, -4, 2, 7, -1, -5, 1, 7, -1, 2, 3, 3, 0, -5, 2, 2, 0, -2, 1, 2, 2, 6, -1, -1, 2, 5, 0, 7, -1, 1, -1, 5, -1, -1, -1, 7, 2, 1, -1, -2, -1, 4, -2, 0, 2, 5, 1, 9, 0, 0, -2, 4, 1, -2, -1, 8, -1, -2, -1, 6, -1, -13, -2, 11, -1, -13, 0, 14, -2, 3, -3, -4, -1, 3, 0, -6, 0, -12, 3, 12, -7, 3, 1, -2, 2, 5, -3, -7, 0, 4, -2, 5, -3, -1, -1, 10, -2, 2, 1, 2, -3, 5, 2, 4, 3, 3, 0, -3, 1, 2, 2, 6, 4, 6, 0, -6, -1, 5, -2, 14, -2, 1, -1, 1, 2, 8, 1, 12, -1, 10, -4, 3, 1, -4, 0, 7, 1, -6, 1, 3, 2, 19, -1, -3, 2, 1, 2, -5, 0, 9, 3, -11, 0, 4, 3, 16, 1, -4, 3, 62, -5, -20, 0, -4, -2, -4, 1, 28, 0, -9, -4, 0, 1, 3, 1, -7, 1, 2, -3, -8, 1, 2, -2, -3, -1, 11, 1, 12, 5, 24, -2, 5, -2, -7, 0, -6, -1, 2, 0, -2, -1, 12, 0, 1, -1, -2, -1, 7, 0, -6, -3, 7, 2, 9, -1, 5, -3, -4, 0, 8, -2, 34, 3, 33, -3, 9, -5, -4, -2, 2, 0, -2, -2, 1, -1, 12, -2, 0, -5, 4, -1, -6, -5, 8, 4, -2, 4, 3, 2, 6, 2, 17, 1, 8, -2, 21, -1, 9, 3, 5, -3, 0, -3, 11, -1, 2, -3, 10, -1, -2, 2, 8, 1, -6, 6, -4, 0, 4, 2, -1, 3, 22, -1, 5, -2, 3, 0, -2, 1, 27, -1, 1, 0, -3, 1, 3, 0, 27, -5, 3, -1, -4, 0, 13, -3, 0, -39, -14, -5, 2, 1, -12, 0, -7, 4, -6, 0, 7, -1, 2, -2, -12, 2, -16, -3, 17, 2, 3, -2, -3, -2, 14, 3, 0, -4, 7, -2, 0, 2, 4, -4, -2, 0, 2, 0, 2, -4, -5, 0, 4, 0, 0, -2, 1, 2, 2, -3, -2, 1, 6, -2, -2, -2, 3, -2, 1, -2, -5, -1, 0, -2, -18, 3, 2, 2, -3, -1, -2, 2, -1, -2, 3, -1, -19, -4, -15, -6, -3, 1, -4, -3, -4, 0, 3, -1, -7, -1, 0, -1, 2, 0, -1, -1, -4, 1, 2, -1, -2, -1, -15, -4, 2, -2, -4, -4, -11, 7, -22, -2, -8, -6, -1, 1, 3, 6, -14, -4, 2, -1, -4, -2, -3, 3, -3, -2, -2, 0, 2, 1, -6, 0, 2, 0, -6, -4, 1, -3, -2, -1, 2, -1, -4, 0, 2, -1, -7, -3, -4, -6, 1, -2, 4, -1, -1, -1, 3, 3, 6, -3, -5, -4, 0, -5, 4, -1, 2, -5, -3, -2, -5, 2, 4, 3, -6, -1, 2, -1, -5, -2, -3, -5, 3, -8, -4, -3, -10, 0, -6, -3, -3, -5, 2, -2, -2, 0, 3, -4, -3, 2, -11, -4, -3, 1, 2, -1, -2, -2, 2, -4, -3, -3, -16, -11, 1, 2, -3, 2, -2, 12, 1, 0, -3, 4, -5, 24, 3, 13, 11, 8, -3, 3, 8, 1, 1, 2, 7, 0, -1, 1, 10, 4, 13, 11, 14, 6, 0, 2, 19, 5, -3, 1, 5, 3, -2, 1, 2, 3, 1, 6, 4, 2, 8, -2, -2, 2, 6, 0, -13, 2, -10, -1, -2, -2, 2, -1, -3, -1, 1, -1, -2, -3, 3, -1, -3, -2, -2, 2, -4, 0, -16, -10, -6, -1, 0, 2, 2, 2, -6, -1, 2, 2, -2, 1, 5, 4, 0, 3, -7, -2, 0, 1, -5, 1, -21, -2, -3, -2, 0, -3, -8, -3, 0, -2, -9, -3, -5, -5, 1, 2, -2, 0, 1, -2, -3, 0, 2, -3, -2, 1, -1, -2, 9, 0, 2, -3, -8, 0, -4, -1, -6, 1, -5, -3, -5, 2, -10, -3, -3, 3, 12, 1, -6, 1, -3, 3, -6, -2, -3, 1, 3, 1, -14, 2, -4, -2, 2, -1, -5, 0, 3, -1, -1, -2, -7, 2, -7, -2, -10, 3, -2, -1, 0, -2, -2, -1, -3, 1, 2, 2, -28, 0, -9, -3, -14, -7, -4, -6, -20, -10, -4, -2, 1, -2, -30, -16, 6, -2, 10, 0, -1, -7, 1, -1, 4, 1, 1, 1, -2, 1, 6, 2, -4, -2, 6, -1, -7, -4, 1, -1, 9, 2, 4, 3, -4, -5, 2, 0, 4, 5, -2, 3, 12, 0, 8, -7, 8, -3, -2, -3, -5, 1, 6, -2, -2, -5, 5, -2, -9, -9, -3, -8, 3, -4, -3, -2, 2, -3, -4, -6, 2, 0, -2, -5, -9, -7, -13, -16, -22, -18, -7, -9, -19, -8, -4, 2, -5, -1, 0, 5, -4, -2, 2, 2, -3, 0, -6, -7, -5, 1, 2, -2, -2, -2, -3, 4, 7, 2, 2, 5, 0, 7, -4, 7, 5, 2, 5, 3, 12, -2, 1, 4, 3, 1, 4, 7, 3, 10, 6, 4, -2, 3, 1, 3, -3, 1, -13, -3, -6, -4, -15, 0, -3, 4, 1, 4, -3, 1, 2, 3, -5, 0, -7, 5, -16, 2, -4, 2, 1, 4, -3, 1, 0, 5, -4, 3, 1, 2, -2, 0, 1, 1, -5, 6, 2, 1, -6, 5, 1, 2, -5, 1, 0, 2, -7, 0, -13, 5, -27, -3, -9, -5, 1, -2, 6, -1, 0, -5, -6, -3, -10, -13, 3, -1, -1, -2, -7, -1, -7, -5, -17, 5, -8, -1, -11, 4, -15, -8, -21, -4, -22, 2, -6, 4, 0, 2, -7, 1, -5, 3, -14, 2, -12, -4, -8, 1, -10, 4, -2, 8, -22, 3, -10, 4, -9, -6, -2, -5, 5, -5, 0, -2, -10, -6, -12, 3, -6, -1, -9, 1, -3, 6, -12, 0, -7, 3, -27, -10, 0, -2, -3, -1, -12, -1, -4, -3], [-1800, 651, 0, 39, 12, -2, 3, -2, -2, 1, 0, -2, 7, -1, -1, -1, 4, 0, -7, 3, 9, -3, -3, 0, 2, -1, 17, -3, -4, -2, 1, -1, 5, 0, -3, 1, 2, 1, 5, -1, 2, -2, -3, -1, 4, 0, -1, 1, 3, -2, -1, -3, 2, -3, -3, 0, 6, -2, -1, -2, 5, 2, 0, -3, 3, 2, -6, 2, 4, 1, -1, 3, -6, 1, 10, 0, 5, -1, -2, 1, 2, -1, -2, -2, 2, 2, 7, -1, -6, 1, 13, 0, 13, -7, -2, -1, 10, -1, -10, -2, 0, -3, -9, 2, 5, -2, 0, -1, -19, 2, 5, -1, 0, -2, 3, 1, -1, -3, -5, 0, 6, -1, -11, -3, 4, 0, -2, -2, 8, -2, -7, 1, -1, 0, 2, -2, -3, -1, -3, 1, 1, 1, -1, 2, 0, -2, -2, -1, -11, 4, 0, 2, -7, -1, -5, 2, 2, 1, -3, 4, -10, 1, -4, -2, -11, 1, 1, 2, -6, 3, 3, 0, 2, 4, -3, -2, -4, 2, -2, -1, 1, -2, -4, 1, -1, -4, 5, -3, -7, -4], [570, 747, -12, 1, 9, 1, -8, 1, -1, 2, 6, -1, 6, 3, 7, -1, -2, 2, 7, 1, -2, 1, 23, 3, -3, 1, 3, 0, 5, 0, -3, -1, 2, 0, 4, 1, -2, 1, 2, 1, 30, 0, 19, 2, -2, 2, 1, 0, 17, 3, 9, 0, 5, -3, -7, -4, -47, -6, -21, -5, -2, 1, -6, -3, -8, 0, 8, -1, -5, 0, 1, -2, -8, 1, 4, -1, -1, -1, -7, 1, 2, -1, -2, 0, 1, 0, -1, -2, -9, 2, 5, -4, -4, 0, 2, -1, -3, 1, -1, -2, -7, 2, 1, -1, -2, 0, 6, -2, -2, -2, -11, 2, 10, -2, -9, 0, 6, -2, -6, -3, -8, 2, 0, -1, -10, 1, -6, -1, -3, 1, 4, 1, -2, 0, 11, 2, -10, -1, -7, 2, 12, 2, -2, 0, 4, 2, 9, -1, -8, 2, 6, 0, -4, 1, 1, 0, 9, 1, -8, 2, 15, 0], [1425, 543, 2, 1, 3, -3, -1, -2, 5, -10, -3, -6, 1, -8, 2, 1, 0, -1, 4, -12, 10, -17, -7, 7, -8, 1, 4, -1, -7, -2, -5, -13, 5, -5, 2, -6, 3, 1, 1, -4, -2, -4, 0, 6, -8, 1, -5, -8, -3, 6, 3, 6, -1, 5, 2, 4, -3, 8, 2, 7, -1, 11, 3, 5, -6, 6, 1, 0, -2, 2, 0, 4, 3, 7, -1, 4, 4, 1, 3, -1, 2, 1, -2, 2, 3, 0, -1, 1, -1, -1, 1, 2, -4, 4, 2, 0], [514, 718, 2, 3, 8, 0, 0, 2, 5, 0, -2, 2, 4, 1, -3, 0, 4, 0, -8, 1, 10, 2, -3, 1, 3, 0, -3, 1, 2, 1, 16, 2, 15, -2, 2, -1, -8, 0, 6, -1, -8, 0, 7, 0, -1, -2, -7, 0, 4, -1, -8, -2, 4, -1, -1, -1, 2, -1, -4, -3, 3, 0, 6, -6, 15, -6, -9, 0, 6, -1, -11, 1, 3, -2, -11, 3, -2, -2, -7, 2, 3, -2, -13, 2, -2, 1, 4, -1, -2, 3, 7, 0, -7, 2, 5, 2, -6, -2, -1, 2, 1, 0, -5, -1, -4, 2, -1, -1, -6, 0, -4, 3], [1454, 755, -7, -1, 2, -1, -9, -3, -11, 1, -4, 3, 5, 3, -7, 0, -3, -1, 4, -4, 13, -3, -36, -1, -4, 2, -6, -3, -12, 1, -10, 6, 5, 0, -3, 0, 2, 2, -2, 1, 6, 0, -3, 3, 16, 2, 15, -4, 0, -2, 6, 1, -2, 0, 1, 3, 6, 0, -3, 2, 12, -3, 14, -1, 15, -3], [999, 790, -5, -2, -20, 0, -26, 3, -5, 1, 0, 3, -6, 0, 3, 0, -3, 0, 2, 1, -7, -2, -3, 2, 18, 2, -5, 1, 8, 2, 26, 1, 5, -1, -9, -4, 12, 2, 2, 2, 14, -3, -2, -1, -1, -4, -7, 0, 9, -3], [977, 807, -6, 0, -1, -2, 4, -2, -2, -1, -35, -2, -16, 2, 11, 1, -18, 0, 12, 1, -7, 1, 9, 0, 5, 3, -8, 0, 6, 2, 20, 3, 7, 0, 19, -6], [1054, 786, -6, -3, -36, -1, -13, -2, -6, 0, 7, 3, 4, 5, 8, 0, -4, 0, 1, 2, 7, 0, -6, 1, 2, 1, 6, 2, 4, -2, -1, 2, 2, 0, 9, -1, -8, -5, 12, 4, 9, -2, -1, -1, 2, -1, 6, 0, 2, -2], [1508, 752, -2, -3, -14, -1, -31, 4, 3, 4, 4, -2, 16, 0, 2, -2, 22, 0], [228, 544, -32, 1, 4, 5, 5, 0, 4, 3, -4, -3, 6, -1, 3, 4, 6, -3, 6, 1, 2, -3, 0, -4], [1435, 733, 0, -1, -3, 0, -34, 2, 7, 1, 6, 4, 9, 0, 14, -4, 1, -2], [517, 807, -29, -3, -2, -1, 5, -1, -7, -1, -18, 2, 15, 0, -5, 1, 5, 1, -7, 0, 18, 0, 5, 2, -7, 1, 12, 1, 8, 0, -7, -2, 14, 0], [-1800, 710, 0, 5, 3, 1, 13, -1, 10, -3, -5, -2, -21, 0], [503, 692, -11, -4, -6, -1, -4, 2, 1, 4, 6, 2, 14, -3], [622, 808, -1, -2, -11, -2, -14, 0, -4, 3, 5, 1, 25, 0], [628, 809, 19, 3, 8, -3, -24, -2, -6, 1, 3, 1], [605, 698, -9, -1, -12, 6, 4, -1, -3, 1, 5, 2, 15, -7], [1800, 715, 0, -5, -2, -1, -10, -1, -2, 2, 14, 5], [936, 799, -5, -2, -12, 0, 4, 1, -12, 1, 2, 0, -4, 2, 27, -2], [467, 805, -18, 1, 22, 2, 17, -1, -11, 1, -10, -3], [1134, 744, -6, -3, -13, 2, 6, 3, 13, -2], [717, 732, 0, -2, -3, 2, -15, -2, 2, 2, -1, 2, 5, 1, 7, 0, -2, -2, 7, -1], [1694, 698, -2, -2, -3, 0, -11, 2, 5, 2, 11, -2], [575, 801, -6, 4, 24, -2, -18, -2], [546, 810, -2, 0, 3, 1, 13, -1, 17, -2, -6, -1, -25, 3], [1488, 454, -11, -4, -8, -6, 10, 10, 2, -1, 6, 2, 1, -1], [557, 801, 4, 3, 9, 0, 2, -2, -15, -1], [783, 726, -5, -3, -9, 0, 7, 3, 7, 0], [1647, 590, -13, -5, 5, 5, -2, 0, 9, 2, 1, -2], [1411, 741, -6, -2, -3, 2, 1, 2, 8, -2], [1561, 506, -2, -3, -7, -2, 0, 2, 5, 1, 3, 4, 1, -2], [1380, 551, 2, -1, -5, -4, -2, 3, -3, -1, 4, 4, 4, -1], [556, 812, -1, 1, 11, 0, -3, 1, 16, -1, -23, -1], [796, 728, -10, 0, 6, 3, 4, -3], [526, 802, -4, 1, 7, 1, 10, -1, -13, -1], [603, 810, 14, 1, -7, -2, -7, 1], [573, 809, -12, 2, 22, -2, -10, 0], [1360, 755, -5, -1, 2, 5, 5, -3, -2, -1], [573, 814, -6, 1, 2, 0, 9, 1, 8, -2, -13, 0], [1465, 444, -9, -6, 0, -1, -2, 0, 7, 8, 4, -1], [532, 712, -2, -2, -8, 3, 5, 1, 5, -2], [798, 810, 5, -1, -13, -1, 8, 2], [1503, 462, 3, 0, -4, -3, -8, -3, 9, 6], [583, 817, -4, 0, 2, 1, -1, 0, 14, 0, -11, -1], [1667, 548, -10, 5, 6, 0, 4, -5], [590, 800, 5, 1, 4, -1, -9, 0], [966, 763, -4, -1, 1, -1, -10, 1, 13, 1], [965, 772, -3, -2, -10, 0, 13, 2], [701, 666, -2, -1, -8, 3, 9, -1, 1, -1], [1615, 690, -1, -1, -3, 2, 0, 4, 3, 0, 1, -5], [747, 731, 3, 0, -3, 0, 0, -2, -6, 1, 6, 1], [513, 800, -13, 0, 10, 1, 3, -1], [822, 754, -2, -2, -5, 2, 7, 1, -2, -1, 2, 0], [1379, 716, -2, -2, -7, 1, 9, 1], [897, 773, 0, -1, -6, 0, 6, 1], [501, 801, -6, 1, 7, 0, -1, -1], [1288, 727, 2, -1, -3, -1, -6, 1, 7, 1], [538, 805, 1, 1, 6, -1, -7, 0], [833, 708, 2, -1, -2, -3, -2, 0, 2, 4], [870, 750, -3, -1, 2, -1, -7, 1, 8, 1], [1565, 509, -1, -3, -2, 1, 3, 2], [1548, 497, 0, -4, -2, 0, 2, 4], [1372, 551, -1, -2, -4, 0, 5, 2], [-1722, 648, 2, 0, -6, -1, 4, 1]]], ["CZ", "Czechy", "Czech Republic", "eu", 1, [[148, 509, 3, 1, 3, -2, 9, -2, -1, -2, 5, -3, 3, 1, -1, 2, 8, -1, -1, -2, 10, -2, 2, -4, -3, 0, -8, -6, -5, 0, -3, -3, -19, 4, -3, -4, -7, 0, -14, 8, -2, 3, 1, 2, -4, 4, 2, -1, 2, 2, 18, 5, 0, 1, 5, -1]]], ["DE", "Niemcy", "Germany", "eu", 1, [[138, 488, -1, -3, -2, 1, -1, -2, -7, -3, 4, -4, -1, -2, -8, 2, -10, -3, -8, 2, -2, -3, -3, 2, -13, 3, -2, -1, 2, -1, -10, 0, 0, 5, 6, 9, -15, 2, -4, 3, 2, 3, -4, 2, 3, 3, -5, 7, 3, 4, -3, 4, 8, 1, 0, 2, 3, 1, 0, 3, -3, 0, 3, 1, 2, 6, 2, 1, -4, 1, 2, 3, 8, 0, 2, -3, 1, 2, 3, -1, -1, -1, 1, 5, 6, 0, 6, -4, -9, 4, -1, 1, 2, 1, -2, 1, 2, 1, -4, 0, 4, 2, -3, 4, 12, -1, 1, -2, -2, -1, 3, 0, 0, -2, 10, 1, -3, -3, 1, -1, 12, 1, 4, 4, 4, -1, -5, -1, 6, 1, 5, -3, 2, 1, 1, -3, 5, -1, 1, -5, -3, -4, 5, -3, -1, -2, 3, -3, -2, -3, 4, -4, 0, -3, -2, -3, -5, 2, 0, -1, -18, -5, -2, -2, -2, 1, 4, -4, -1, -2, 2, -3, 12, -6], [137, 544, -3, -2, -3, 1, 2, 1, -2, 1, 4, 0, -2, 1, 1, 1, 3, -3], [142, 539, -4, 0, 3, 1, -3, 2, 4, -3]]], ["EE", "Estonia", "Estonia", "eu", 1, [[243, 579, 3, 4, -9, 0, -2, 4, 4, 1, -5, 0, 2, 2, -2, 0, 1, 2, 13, 4, 6, -1, 1, 2, 27, -3, -8, -6, 1, -6, 3, -3, -3, -1, -1, -3, -9, 0, -12, 6, -10, -2], [232, 585, -9, -3, -3, -3, 2, 2, -4, 2, 2, 1, -2, 1, 3, -1, 5, 2, 6, -1], [223, 589, -2, 1, 5, 1, 4, -3, -4, -1, -3, 2]]], ["LV", "Łotwa", "Latvia", "eu", 1, [[274, 575, 4, -2, -2, -5, 3, 0, 3, -5, -6, -5, -11, -1, -8, 4, -6, 1, -2, 2, -8, -1, -20, 1, -10, -3, -1, 1, 1, 6, 3, 2, 0, 3, 3, 3, 8, 1, 6, -3, 2, -3, 4, -1, 7, 3, -1, 6, 8, 2, 9, -3, 5, -3, 9, 0]]], ["NO", "Norwegia", "Norway", "eu", 1, [[206, 690, -5, 0, 3, -2, -4, -3, 2, 0, -2, -1, -16, 2, -2, -1, 0, -3, -3, -2, -6, 1, -5, -2, -7, -5, 3, -3, -10, -6, 1, -2, -10, -2, 0, -8, -9, -7, 5, -1, 0, -3, -1, -2, -10, 1, -8, -5, -2, -3, 2, -3, -1, -4, 2, -3, -1, -6, 7, -4, -2, -3, -4, 0, 3, -6, -1, -3, -7, -2, 1, -2, -2, -1, 1, -4, -1, -3, -10, 3, -1, 5, 1, 2, 0, -2, 0, 2, -2, 0, 0, -4, -3, 2, 3, -4, -2, -2, -5, -1, -3, 1, 2, -1, -4, -1, 1, -1, -13, -7, -1, 1, -4, -2, -6, 0, 1, 1, -4, 1, 1, -1, -2, 0, 2, 2, -8, 1, -5, 4, 1, 2, 6, -2, -1, 2, 5, 1, -6, -2, -1, 2, 6, 2, -5, 1, 5, 2, -3, -1, 1, 1, -4, -2, 3, 1, -4, 0, -2, -1, 3, 0, -4, -1, -3, 2, 11, 3, -7, 1, 7, 2, -2, 1, 3, 2, 2, 0, -1, -3, 2, 3, 4, 1, -9, 0, -5, -5, 1, 2, -3, 0, 2, 2, -3, -3, -3, 3, 2, 1, 4, -1, 0, 3, -5, -1, -3, 2, 5, -2, -2, 2, 3, 1, -4, -1, -1, 2, 14, 0, 2, 2, 5, -3, -1, 2, 7, 1, -4, 1, 3, 2, -3, -1, 0, -2, -7, 0, 1, 2, -3, -3, -12, 0, -2, 2, 6, 1, -7, 0, 9, 1, -6, 0, 2, 1, -4, 1, 4, 2, 5, -2, 9, 2, -16, 0, 2, 1, -3, 2, 4, -2, 1, 1, -1, 1, 9, -1, -5, 1, 4, 2, 2, -3, -1, 3, 3, 1, 3, -2, 0, -2, 2, 0, -2, 0, 0, 2, 4, 0, -12, 2, 5, 0, -4, 1, 12, -1, 3, 1, -3, 1, 6, 0, -11, 0, 2, 1, -3, 1, 11, 1, 5, -3, -6, 3, 2, 1, 6, -3, -3, 2, 3, 0, -5, 1, 7, 1, -4, 1, 2, 1, 3, 1, 1, -2, 4, 1, -3, 1, 5, 1, 3, -2, -2, -1, 11, 2, -2, 1, 8, 2, -4, 1, 4, 1, -2, 0, 1, 1, -8, -3, 3, 1, 2, -1, -2, -1, -8, -2, -3, 2, 3, 1, -6, 0, 7, 1, -3, 0, 2, 1, -2, 0, 1, 1, 6, 3, -1, 0, 4, 0, -2, 1, 3, 1, 3, -2, -1, -1, 5, 2, -2, 0, 3, 1, -4, 1, 8, 2, -9, -2, 4, 2, -4, 0, 16, 4, -7, -1, 6, 3, -4, 1, 4, 0, -2, 2, 1, 1, 5, 0, -3, 1, 1, 1, -3, 0, 11, 0, -2, 1, 5, 1, -11, -1, 5, 1, -5, 0, 2, 2, -2, 0, 7, 1, -5, -1, 2, 1, -2, 1, 3, -1, -3, 1, 8, 1, -5, 1, 11, 1, -3, 1, 4, 0, -1, 1, 11, 0, -14, 0, 8, 4, -3, -1, 6, 0, 3, -2, -2, 2, 4, 1, -7, -1, 3, 1, -3, 0, 1, 1, 5, 0, -4, 2, -6, -3, 3, 1, -3, 1, 11, 1, 2, 1, -2, 1, -6, -1, 7, 3, 0, -3, 5, -2, -3, 2, 3, -1, -1, 2, 3, 0, -6, 2, 7, -2, -6, 3, 9, 0, 2, -2, -1, 2, 7, 0, -14, 1, 5, 2, 7, 0, -5, 1, 6, -1, -3, 1, 3, 1, -4, 0, 3, 2, 5, 1, -2, 0, 2, 3, 3, -3, 1, 2, 4, -1, -5, 2, 4, 1, 6, -4, -5, 3, 2, 1, -3, 0, 9, 2, -3, -4, 2, 2, 4, 0, -3, 1, 5, 3, 1, -4, -5, -3, 6, 3, 4, -1, -4, 3, 6, 1, -2, 0, 3, -1, 1, 2, 8, -3, -2, 2, 2, 1, -3, 0, 3, 1, -9, 1, 4, 1, 3, -2, 1, 2, 3, 0, 0, -2, 7, 1, -7, -2, 7, 1, 1, -1, 2, -1, 2, 1, -3, 1, 3, 3, 9, 1, -3, 0, 3, 2, 3, -1, -5, 2, 4, 0, 0, 2, 6, -2, 2, 2, 5, -1, -8, -4, 2, 0, -4, -4, 3, 0, 14, 8, 1, -2, -4, -1, 4, 0, -2, -2, 6, 1, -1, 1, 3, 0, -2, 1, 5, 1, -5, 2, 5, 0, 1, 1, 8, -1, -7, -2, 3, -1, -4, -1, 6, 1, -5, -2, 5, 0, -3, -4, 8, 8, 21, -4, 2, -2, -9, -2, -16, 1, 11, -2, -3, -1, 3, 0, -2, -2, 7, 0, 1, 2, 1, -2, 4, 1, 1, -3, -8, 1, 0, -2, -11, -4, -1, 2, 4, 3, -2, 2, -12, 4, -14, -2, -5, -2, -2, -7, -9, -4, -10, 2, -7, -2, -8, 1, -8, 6, -10, -3], [202, 786, -12, -1, 1, -3, -2, 0, 2, -1, -7, -1, -1, -5, -7, -1, -3, -4, -2, 1, 2, -1, -4, -2, 3, -1, -9, -1, -8, 3, 10, 1, -21, 2, -5, 3, 23, -1, -15, 3, 24, 1, -3, 1, 2, 0, -30, -2, -3, 0, -1, 4, 7, -1, -1, 1, 16, 2, 15, 1, -10, 1, 5, 1, -2, 1, -12, -2, -2, 1, 3, 1, -1, 2, -4, -3, -6, 1, 2, -1, -2, -1, 3, -1, -17, -2, -6, 3, 8, 0, -13, 1, -3, 1, 3, 1, -6, 2, 12, -1, -8, 2, 4, 2, -5, 0, 1, -1, -5, -1, -5, 4, 8, 1, -3, 2, 6, 0, 5, -1, -1, 1, 16, 1, 1, -2, -14, -1, 10, 0, -2, -1, 7, -2, 2, 0, -3, 2, 6, 3, 8, -2, 5, -4, -1, -1, 7, -2, -8, 9, 9, 2, 16, -3, -5, -2, 2, 0, -1, -1, 6, 2, 6, -2, -3, -1, 3, -1, 26, -4, -1, -1, -12, -1], [272, 801, 0, -2, -14, -3, 2, -1, -2, -1, -17, -2, -12, 0, -3, 1, 3, 1, -21, 0, -11, 2, 15, 0, -7, 1, 18, 1, -35, -1, -7, 2, 8, 2, -11, 0, 15, 0, 3, 1, -6, 1, 9, -1, -2, 0, 2, 2, -4, 0, 2, 1, 12, -3, 9, 1, -2, -2, 7, -1, 2, 0, -2, 1, 3, 2, -3, 1, 5, -1, 0, 2, 6, -1, -3, 0, 3, -1, -3, -1, 0, -1, 12, 3, 29, -3], [244, 778, -12, -5, -8, 0, 0, 1, 4, 2, -20, -1, 9, 4, -8, 2, 8, 1, 13, 1, 5, -1, -4, -2, 13, -2], [210, 782, -4, 0, 2, 1, -3, 0, 2, 1, -5, 1, 10, 1, 9, 0, 2, -3, -13, -1], [165, 687, 0, -1, -6, -2, 0, 1, -6, -2, 3, 2, -6, -2, 4, 2, -2, 1, 4, 0, -2, 1, 3, 0, -2, 1, 1, 2, 3, 0, -1, -3, 2, 1, -3, -3, 6, 4, 2, -2], [181, 694, -2, -2, 1, 0, -12, -1, 4, 1, -3, 0, 2, 1, -2, 1, 7, 1, -1, 1, 6, -2], [121, 782, -10, 2, -6, 5, 5, -1, 3, -3, 8, -3], [144, 687, 8, 1, -1, 2, 3, -1, 0, -2, -3, -1, -3, 0, 4, 2, -8, -1], [224, 705, -2, 0, 1, 1, -3, 1, 7, -1, 0, 1, 8, 1, -11, -3], [190, 698, -2, -2, -8, 0, 6, 1, -2, 1, 4, -1, -1, 2, 3, -1], [196, 700, -5, -2, -4, 1, 9, 1], [237, 705, -5, -2, -3, 1, 6, 1, -1, 1, 3, -1], [-80, 712, 0, -2, -11, -1, 11, 3], [150, 684, -8, -2, 3, 1, -1, 1, 6, 0], [155, 689, 1, 2, 5, 2, -6, -4], [261, 710, -8, 0, 4, 1, 0, 1, 4, -2], [140, 683, -5, -2, 1, 2, 4, 0], [241, 707, -3, -2, -2, 2, 5, 0], [208, 701, -4, 0, 3, 1, 1, -1], [125, 654, -4, -2, 2, 4, 2, -2], [192, 745, 1, -1, -2, -1, -3, 2, 4, 0]]], ["SE", "Szwecja", "Sweden", "eu", 1, [[206, 690, 15, -5, 7, -1, 9, -4, -2, -1, -1, -4, 4, -1, -2, -2, 4, -4, -3, -5, 5, -5, -11, -1, -4, 2, 0, -1, -5, 0, 2, -3, -6, 2, 4, -2, -7, -1, 1, -2, -3, 2, 3, -3, -6, -3, 6, -3, -6, -4, -3, -3, -10, -4, -3, 2, 1, -2, -2, 1, -2, -3, -3, 1, -6, -3, 4, 0, -4, -2, -5, 2, 4, -4, -8, -1, 4, -3, -4, -3, 2, -3, -4, 1, 1, -1, -1, 0, 2, -3, -2, 0, 2, -5, -1, -1, 5, -2, 3, 1, 11, -7, -4, -1, 4, -1, -11, -3, 6, -1, -3, 0, 1, -2, -5, -2, -2, 3, -1, -3, -2, -1, -12, -2, 7, -1, -5, 0, 4, -2, 0, -2, -2, 1, 2, -3, -3, 0, 2, -1, -3, 1, 3, -2, -2, -1, 2, -1, -2, -2, 0, -5, -6, -7, -12, 1, 1, -2, -6, -1, 2, -4, -2, -1, -14, 0, 3, 3, -6, 6, 3, -1, -2, 2, 3, 1, -5, 4, -3, 6, -2, -1, 0, 3, -2, 1, 2, 5, -4, -1, 2, 2, -1, 1, -2, -2, 0, 1, -2, -1, -1, 7, 2, 1, 4, -2, 1, 3, -1, 4, 2, 1, -1, 2, 7, 2, 1, 3, -3, 6, 4, 0, 2, 3, -7, 4, 1, 6, -2, 3, 1, 4, -2, 3, 8, 7, 12, 0, 1, 2, 0, 3, -5, 1, 9, 7, 0, 8, 10, 2, -1, 2, 10, 5, -2, 5, 11, 6, 6, -1, 3, 2, 0, 3, 18, -1, 2, 1, -2, 0, 4, 3, -3, 2, 5, 0], [190, 579, -2, -3, 1, -2, -8, -5, 2, 2, -2, 2, 0, 2, 6, 4, 3, 0], [171, 573, -7, -11, 0, 4, 7, 7]]], ["FI", "Finlandia", "Finland", "eu", 1, [[290, 690, -6, -1, 4, -1, -4, -3, 3, -3, 13, -5, -9, -8, 10, -12, -4, -1, 1, 0, -2, -4, 3, -1, -3, -2, 5, -1, -1, -4, 6, -2, 0, -2, -6, -3, 16, -8, -4, -4, -35, -20, -5, 1, -6, -2, 1, 3, -4, -3, -4, 1, 2, -2, -3, 1, 1, -2, -2, 2, -11, -2, -2, -2, -10, 0, 1, 1, -6, -3, 4, 2, -2, -1, 2, 1, -4, 1, 2, 3, -6, -2, 1, 2, -12, 2, -1, 5, 2, 0, 1, 3, -2, 1, 3, 0, -5, 5, 2, 3, -3, 3, 3, 4, 3, 0, -2, 2, 8, 1, 0, 2, 13, 5, 9, 8, 9, 2, -2, 1, 1, 4, -6, 1, -1, 2, 1, 1, -5, -1, -5, 5, 0, 2, 3, 3, -4, 4, 2, 2, -4, 1, 1, 4, 2, 1, -9, 4, -7, 1, -15, 5, 10, 3, 8, -6, 8, -1, 7, 2, 10, -2, 9, 4, -1, 2, 3, 5, 5, 2, 14, 2, 12, -4, 2, -2, -4, -3, 1, -2], [228, 602, -1, -2, -2, 0, 1, 1, -2, 1, 4, 0]]], ["VN", "Wietnam", "Vietnam", "az", 1, [[1075, 147, 2, 6, -6, 5, 3, 3, -7, 3, -16, 23, -13, 6, 2, 4, 6, -1, 3, 4, -5, 4, 2, 2, -5, 4, -4, -3, -6, 2, -3, 4, 1, 4, -2, 0, -6, 7, 3, 4, 6, -4, 6, 4, 4, -3, 13, 9, 6, -5, 9, -1, -3, -4, 2, -4, 13, -5, -8, -6, -6, 1, 2, -3, -8, -8, -4, -9, 8, -9, 1, -4, -2, 1, 19, -18, 1, 2, 7, -9, 5, -24, -5, -16, -17, -9, -6, 3, 1, -4, -4, 0, 4, -1, -2, -2, -3, 3, 4, -5, -6, 4, 4, -6, -7, 4, 4, -6, -15, -8, 4, 14, -6, 4, 6, 5, 11, -1, -4, 8, 6, 1, 0, 3, 11, 3, 0, 24]]], ["KH", "Kambodża", "Cambodia", "az", 1, [[1075, 147, -2, -6, 3, -6, -1, -11, -11, -4, 0, -3, -6, -1, 4, -8, -11, 1, -6, -5, -6, 3, -3, -2, -1, 7, -4, -3, 0, 8, -8, 16, 6, 9, 19, 2, 13, -5, -1, 5, 5, 2, 4, -3, 6, 4]]], ["LU", "Luksemburg", "Luxembourg", "eu", 1, [[61, 501, 4, -3, -2, -3, -5, 0, -1, 4, 4, 2]]], ["AE", "Zjednoczone Emiraty Arabskie", "United Arab Emirates", "az", 1, [[563, 256, 1, -6, -3, -3, -3, 2, 2, -8, -5, -1, -4, -14, -25, 3, -10, 12, 0, 3, 3, -4, 7, 2, 13, -1, 5, 2, 17, 18, 2, -5]]], ["BE", "Belgia", "Belgium", "eu", 1, [[25, 511, 8, 3, 6, -2, 5, 3, 6, 0, 2, -2, 6, -1, -2, -4, 6, -2, 2, -3, -7, -4, 1, -3, -3, -1, -7, 3, 1, 3, -8, -1, 1, 3, -5, 0, -6, 5, -3, -1, -3, 4]]], ["GE", "Gruzja", "Georgia", "az", 1, [[416, 424, -2, 3, -14, 7, 2, 2, 26, -4, 11, -6, 10, 2, 8, -3, -1, -3, 8, -3, -2, -3, 5, -3, -2, -3, -12, 5, -18, -4, -7, 5, -10, -2, -3, 1, 3, 3, -2, 6]]], ["MK", "Macedonia Północna", "North Macedonia", "eu", 1, [[206, 419, 5, 3, 2, -1, 10, 3, 7, -7, -3, -6, -7, 1, -4, -3, -6, -1, -5, 4, 1, 7]]], ["AL", "Albania", "Albania", "eu", 1, [[206, 419, -1, -7, 5, -6, -4, -5, -3, -1, 1, -2, -2, -2, -9, 8, 2, -1, -2, 4, 2, 2, -1, 7, 2, 0, -3, 6, 4, 5, 8, -5, 1, -3]]], ["AZ", "Azerbejdżan", "Azerbaijan", "az", 1, [[450, 413, 5, 1, 10, -4, 2, 3, -5, 4, 2, 2, 14, -7, 8, 6, 9, -11, 9, -5, -9, 0, -1, -9, -3, -3, -1, 2, -1, -8, -3, 0, -6, 5, 3, 5, -3, 3, -15, -8, 0, 7, -9, 4, 4, 2, -10, 11], [461, 389, -7, 1, -6, 7, 10, -2, 3, -6]]], ["XK", "Kosowo", "Kosovo", "eu", 1, [[201, 425, -1, 3, 5, 1, 3, 4, 6, -6, 4, -1, -2, -4, -8, -1, -1, -3, -6, 7]]], ["TR", "Turcja", "Turkey", "az", 1, [[434, 411, 3, -10, 11, -5, -8, -2, 5, -11, -3, -4, 4, -2, 2, -6, -5, -1, -2, 3, -13, 1, -36, -7, -26, 1, 1, -6, -6, -4, -3, 5, 4, 3, -2, 3, -7, -4, -6, 3, -7, -6, -12, -2, -21, 9, -3, -7, -7, -1, -12, 8, -5, -3, 1, 2, -7, -1, 9, 3, -10, 0, 3, 3, -6, 4, 2, 3, -10, 3, 2, 4, 3, -4, 5, 1, -5, 3, 4, 2, -5, 4, 3, 3, -8, -1, 1, 5, 5, 4, 24, 0, -3, 1, 2, 1, 9, 1, -6, 1, -1, 4, 20, -1, 21, 9, 17, 1, 14, -8, 19, -4, 18, 0, 14, 6, 12, 1, 7, -5], [280, 420, 2, -5, 9, -3, -1, -2, -15, 0, -13, -9, 6, 5, -7, 1, 5, 7, -3, 4, 7, 3, 10, -1]]], ["ES", "Hiszpania", "Spain", "eu", 1, [[-18, 434, 4, -2, -1, -2, 9, -2, 9, -1, 5, 1, 5, -1, 1, -3, 6, -1, 12, 1, 1, -1, -2, -1, 1, -3, -25, -11, 2, -1, -3, -1, -9, -11, 1, -5, 4, -3, -7, -4, -4, -6, 2, -1, -10, -2, -4, -7, -23, 0, -8, -3, -4, -4, -4, 2, -4, 4, 2, 3, -2, -1, -5, 5, -5, -1, -1, 4, 6, 6, -5, 2, 4, 6, -6, 7, 6, 0, 1, 3, -1, 2, 2, 2, -1, 6, 7, 6, -3, 1, -1, 3, -16, -2, 0, 4, -7, -3, 0, 2, 3, 2, -3, 0, 2, 1, -2, 1, 2, 2, -3, -2, 1, 3, -4, 1, 1, 3, 4, 1, 6, 0, -1, 3, 6, 2, 7, -3, 11, 2, 14, -3, 9, 1, 6, -2, 12, 1], [34, 398, 1, -1, -4, -4, -7, 3, 8, 4, -1, -2, 3, 0], [-164, 281, -3, -1, -2, 4, 8, 2, -3, -5], [-140, 287, 2, 0, -1, -5, -6, -1, 3, 1, 2, 5], [-154, 280, -2, -3, -2, 2, 1, 3, 3, 0, 0, -2], [-135, 292, 0, -2, -4, -1, 4, 3], [-178, 288, 0, -3, -2, 3, 2, 0], [16, 391, -2, -3, -2, 1, 4, 2]]], ["LA", "Laos", "Laos", "az", 1, [[1021, 224, 6, -7, 2, 0, -1, -4, 3, -4, 6, -2, 4, 3, 5, -4, -2, -2, 5, -4, -3, -4, -6, 1, -2, -4, 13, -6, 16, -23, 7, -3, -3, -3, 6, -5, -3, -8, -6, -2, -6, 2, -2, -1, 1, -5, -8, 3, 3, 15, -8, 8, 0, 9, -8, 9, -7, 1, -6, -6, -6, 4, -10, -7, -2, 1, 4, 19, -8, 0, 0, 7, -4, 2, 11, 12, 1, -4, 5, 0, -3, 10, 6, 2]]], ["KG", "Kirgistan", "Kyrgyzstan", "az", 1, [[802, 422, -21, -12, -12, 0, -6, -7, -15, 2, -8, -5, -2, -5, -16, -3, -7, 4, -7, -2, -15, 1, -1, 3, 3, 3, 10, -2, 26, 9, -9, 2, -5, 5, -5, -4, -10, 4, 10, 7, -3, 1, 5, 5, 21, -4, 1, 6, 6, 3, 14, -5, 35, 0, 11, -6]]], ["AM", "Armenia", "Armenia", "az", 1, [[450, 413, 10, -11, -4, -2, 9, -4, 0, -7, -4, 0, -3, 7, -21, 5, -3, 10, 16, 2]]], ["DK", "Dania", "Denmark", "eu", 1, [[87, 549, 0, 2, -2, 0, 2, 0, -1, 3, -5, 1, 0, 5, 1, -2, 2, 1, -3, 1, 1, 7, 5, -2, 0, 1, 4, 2, 0, -2, 2, -1, -1, 4, 7, 2, -12, -1, -3, -3, 2, -1, -4, 2, 4, 3, 8, 1, 6, 4, 6, 1, -2, -1, 1, -4, -2, -2, -4, 1, 4, -1, 0, -3, -5, -1, 5, 1, -1, -2, 6, 0, 1, -2, -4, -2, -1, 2, -2, -5, -3, 1, 1, -2, -4, 0, 3, -1, -4, -1, 2, -3, -3, -2, 3, 0, 0, -2, -10, 1], [120, 549, 2, -1, -3, -2, -2, 3, 2, 1, -3, 1, 2, 0, -5, 1, -2, 4, -2, 1, 2, 0, -2, 0, 5, 1, 1, 1, -2, 1, 5, 0, -2, -2, 2, -1, 1, 2, 2, -2, -2, 0, 2, 0, -1, 2, -1, 1, 7, 0, 0, -3, -4, -2, 3, -2, -5, -1, 2, -1, -3, -1, 1, -1], [107, 551, -6, 0, -4, 4, 6, 1, 2, -2, 1, 2, 1, -1, -1, -1, 2, -1, -1, -2], [118, 547, -3, -1, -5, 2, 2, 2, 6, -3], [152, 551, -1, -1, -4, 1, 1, 2, 4, -2], [88, 567, -3, 0, 4, 3, -1, -3]]], ["LY", "Libia", "Libya", "af", 1, [[115, 332, 37, -8, 6, -10, 20, -5, 13, -6, 10, 6, 0, 13, 15, 7, 15, -3, 2, -4, 17, -3, -3, -18, 3, -9, 0, -92, -10, 0, 0, -5, -80, 39, -18, -8, -7, 6, -15, 3, -5, 8, -12, 3, -9, 16, 5, 3, 0, 14, -1, 12, -5, 10, 9, 6, 1, 10, 12, 7, 0, 8]]], ["TN", "Tunezja", "Tunisia", "af", 1, [[115, 332, 0, -8, -12, -7, 0, -9, -8, -6, -5, 19, -7, 4, -8, 14, 7, 7, 2, 6, -2, 13, 4, 4, 11, 4, 6, -1, 1, -5, 7, 4, -6, -10, 7, -9, -12, -10, 3, -5, 7, -1, 2, -4, 3, 0]]], ["RO", "Rumunia", "Romania", "eu", 1, [[229, 479, 2, 2, 14, -2, 4, -2, 13, 3, 1, 2, 6, 0, 13, -15, -1, -11, 6, -4, 9, 2, 0, -5, -6, -2, 1, 3, -2, -1, 0, -1, -1, -2, 2, 1, -2, -1, 0, -1, 1, 1, -3, -3, 0, -6, -16, 5, -16, -5, -25, 1, 1, 3, -5, 4, 3, 1, -4, 1, -3, -2, -7, 3, 1, 3, -7, 4, 0, 3, -6, 3, 9, 2, 9, 12, 9, 4]]], ["HU", "Węgry", "Hungary", "eu", 1, [[229, 479, -9, -4, -9, -13, -16, 0, -11, -5, -11, 3, -12, 9, 4, 1, -1, 4, 3, 1, -3, 2, 7, 0, 1, 3, 6, -2, 9, 0, 1, 2, 8, 2, 3, -1, 6, 4, 9, 1, 4, -3, 5, 1, 6, -5]]], ["SK", "Słowacja", "Slovakia", "eu", 1, [[225, 491, -4, -7, -16, 1, -6, -4, -3, 1, -8, -2, -1, -2, -10, 0, -6, 2, -3, 4, 4, 5, 5, 0, 8, 6, 6, -1, 3, 2, 4, -4, 15, 2, 12, -3]]], ["PL", "Polska", "Poland", "eu", 1, [[188, 495, -2, 4, -10, 2, 1, 2, -8, 1, 1, -2, -3, -1, -5, 3, 1, 2, -9, 2, -3, 2, -3, -1, 2, 4, -4, 5, 2, 3, -3, 3, 1, 2, -5, 3, 3, 4, -1, 4, 3, -1, 0, 3, -4, 0, 40, 9, 6, -1, -4, 0, 2, -3, 3, 0, 39, 0, 6, -2, 5, -15, -7, -4, 4, -2, -1, -5, 6, -7, -1, -1, 1, -3, -14, -9, 2, -6, -13, 4, -13, 0, -2, -2, -3, 0, 0, 2, -3, 2, -4, -2, -3, 1]]], ["IE", "Irlandia", "Ireland", "eu", 1, [[-72, 551, -3, -4, -4, 0, 2, -1, -5, -1, 9, -4, 3, 3, 4, -4, 5, 0, -3, -1, 3, -3, -1, -3, 2, -3, -5, -6, 2, -2, -6, -1, -1, 2, 0, -2, -6, 0, -4, -3, -4, 1, 1, -1, -2, -2, -7, -1, -6, -1, 3, 3, -1, 1, -6, -2, 6, 3, -7, -1, 0, 2, 5, 2, -7, 0, 8, 0, -2, 2, 3, 2, 8, 1, -1, 1, -10, -2, 4, 2, 2, 3, 4, 1, -13, 2, 2, 1, -2, 1, 5, 0, -2, 2, 3, 1, -3, 0, 1, 0, 0, 2, -3, 0, 0, 1, 16, 0, -2, 2, 6, 2, -7, 1, 5, 1, -2, 2, 2, 2, 5, 1, 1, -2, 1, 2, 1, -2, -2, -1, 2, 1, 0, 2, 2, 0, -1, 1, 5, -2, -3, -1]]], ["GB", "Wielka Brytania", "United Kingdom", "eu", 1, [[-27, 516, -8, -2, -3, 2, -5, 0, 2, 1, -3, 1, -5, -2, -2, 1, 3, 1, -4, -1, 1, 2, -2, 0, 10, 3, 4, 3, -2, 1, 0, 3, -7, -1, 6, 4, 15, 2, -4, 2, 3, 6, -3, -1, -5, 4, 2, 4, 4, 1, -6, 0, -4, -2, -4, 1, 0, -2, -5, 2, 0, -3, -3, 3, 6, 6, -3, 2, 0, 2, 4, 0, -4, 1, 1, 2, -2, -3, -1, 1, -2, -1, 0, 1, 4, 3, -5, -3, 1, -2, -2, -4, -3, -1, 3, 5, -2, 0, 1, 2, -1, -1, 1, 4, 5, 3, -4, -1, 2, 2, 3, 0, -2, 0, 1, 1, -6, -3, -3, 1, 5, 1, -7, 0, 4, 1, 1, 1, -2, 0, 1, 1, 3, 0, -3, 1, 4, 0, -3, 1, 3, 1, -3, 0, 3, 1, -4, 0, 0, 2, 3, -1, -3, 1, 1, 1, -1, 1, 7, 0, -3, 3, 2, 0, -2, 2, 5, -1, -3, 2, 2, 2, 5, -2, 15, 2, -1, -2, -10, -4, 1, -1, -4, 0, 6, 0, -6, -3, 4, 1, -2, -2, 8, 2, 16, -1, 0, -1, -7, -9, -8, -2, 4, 1, 3, -2, -7, -3, -5, 1, 17, -2, 5, -3, 4, -10, 6, -1, 5, -4, -1, -1, 3, -4, -8, 1, 4, 0, 5, -3, 2, -3, -4, -2, 4, -1, 2, 2, 7, -1, 4, -3, -1, -5, -4, -1, 1, -2, -9, -3, 10, -1, 0, -2, -11, -5, -11, 0, -7, 2, 2, -1, -12, -3, -4, 2, -6, 0, -2, -5, -5, 3, 0, -2, -9, -1, -1, -2, -5, 1, 9, 4, 6, 7, 12, 0, 6, 6, -3, -2], [-72, 551, 11, 1, 4, -4, -2, -2, 3, 1, 2, -2, -1, -2, -2, 3, 1, -3, -4, -3, -6, 0, -4, 4, -3, -3, -5, 1, -4, 3, 5, 1, -2, 1, 4, 0, 3, 4], [-70, 577, -1, 1, 3, 1, -3, 1, 2, 1, -2, 1, 2, -1, 2, 1, -1, 1, 6, 2, 0, -2, -2, -1, 2, 0, -4, -1, 2, -1, -1, -1, -2, 2, 0, -2, -3, -2], [-66, 573, -2, 2, 2, -1, 0, 2, 3, -1, 0, 2, 1, -4, 6, 0, -4, -3, 2, 2, -5, 0, -3, 1], [-11, 604, -2, -5, 0, 3, -4, 1, 4, 1, -3, 1, 3, 1, -1, -2, 3, 0], [-57, 564, -7, -1, 4, 1, -3, 2, 1, 1, 5, -3], [-41, 533, -3, -2, -2, 3, 5, -1], [-60, 557, -3, -1, 1, 2, -3, -1, 4, 2, 1, -2], [-27, 590, -7, 0, 2, 1, 5, -1], [-51, 555, -2, 0, -1, 1, 2, 1, 1, -2]]], ["GR", "Grecja", "Greece", "eu", 1, [[210, 408, 32, 8, 11, -4, 8, 2, -1, 3, 2, 0, 4, -1, 0, -2, -3, -2, 1, -2, -3, -3, -10, 3, -14, -2, 2, -4, 5, -2, -7, 2, 3, -4, -6, 3, 0, -1, 3, -3, -3, 1, -1, 2, -4, 2, 0, 2, -3, -1, 0, -4, 7, -9, -2, -1, 1, 1, -3, 2, -1, -2, 3, -2, -6, -1, 8, -2, 8, -5, -1, -5, -4, 3, -6, -1, 5, -5, -3, -1, -5, 3, 5, -12, -5, 4, -2, -4, -3, 6, -3, 0, 0, -3, -2, 1, -1, 3, 1, 3, -6, 5, 3, 3, 2, 0, 2, 1, 11, -4, 3, 3, -8, 3, -9, -2, -2, 2, -1, -2, -5, 5, 1, 2, 3, -1, 1, 1, -4, 1, -1, -1, -7, 7, 2, 0, 2, 1, -1, 2, 3, 1, 4, 5, 0, 2], [263, 353, -2, -3, -11, -1, -15, 4, 2, 4, 1, -2, 4, 1, -1, -1, 2, -2, 15, 0, 0, -2, 5, 2], [246, 382, -2, -2, -4, 4, -4, 0, -4, 4, -4, 0, 5, 2, 3, -2, 6, -1, 1, -5, 3, 0], [266, 390, -4, 0, 1, 2, -2, -1, -3, 1, 6, 2, 2, -4], [282, 364, -1, -3, -4, -2, 0, 3, 5, 2], [262, 385, -1, -3, -2, 0, -1, 4, 4, -1], [207, 381, -4, 1, 2, 3, 2, -4], [201, 394, -5, 3, 3, 1, -1, -1, 3, -3], [254, 400, -1, -2, -3, 0, 0, 2, 4, 0]]], ["ZM", "Zambia", "Zambia", "af", 1, [[329, -94, 8, -12, -5, -3, 1, -12, 2, -3, -5, -2, -3, -10, 5, -4, -30, -10, 2, -6, -15, -4, -1, -5, -10, -5, -11, -11, -20, 6, -13, -1, -13, 11, -1, 35, 20, 0, 0, 21, 4, -6, 9, 3, 0, -4, 7, -3, 7, -1, 5, 4, 4, -7, 8, -2, 6, -9, 6, 2, 2, -3, 0, 13, -3, -3, -5, 1, -6, 9, 3, 17, -3, 5, 5, 8, 19, 3, 2, -4, 19, -8]]], ["SL", "Sierra Leone", "Sierra Leone", "af", 1, [[-103, 85, -12, -16, -14, 10, -4, 6, 3, -1, 1, 3, -3, -2, 0, 3, 2, 1, -3, 1, 8, 9, 13, 1, 6, -9, -1, -8, 4, 2]]], ["GN", "Gwinea", "Guinea", "af", 1, [[-133, 90, -2, 6, -2, -1, 0, 4, -10, 6, 2, 4, -2, -3, 0, 5, -4, -2, 4, 6, 10, 2, -3, 5, 3, 5, 13, -4, 9, 1, 2, -4, 3, 2, 3, -3, 4, 3, 6, -2, 4, 5, 9, -11, -3, -4, 4, 0, 3, -7, -2, -8, 3, -1, -1, -6, 3, -4, -5, 1, 2, -5, -2, -4, -5, 1, -4, -5, -4, 2, 1, 3, -4, 9, -9, -3, 2, 4, -7, 13, -13, -1, -8, -9]]], ["LR", "Liberia", "Liberia", "af", 1, [[-115, 69, 12, 16, 5, 1, 4, -9, -1, -3, 6, -1, 3, 4, 3, -7, -3, -5, 12, -7, -1, -14, -16, 6, -24, 19]]], ["CF", "Republika Środkowoafrykańska", "Central African Republic", "af", 1, [[229, 109, 7, -10, -1, -12, 7, 0, 0, -4, 10, -4, 0, -4, 12, -8, 0, -6, 7, -3, 3, -7, -19, 3, -2, -4, -9, 1, -10, -5, -5, 2, -6, -7, -17, 3, -12, 7, -9, -8, 1, -8, -11, 2, -9, -2, -4, -13, -1, 7, -10, 10, -6, 14, -1, 7, 8, 12, 13, 7, 3, -4, 18, 5, 5, 7, -1, 3, 14, 1, 13, 12, 0, 3, 12, 3]]], ["SD", "Sudan", "Sudan", "af", 1, [[229, 109, -5, 17, -6, 2, 5, 5, -2, 5, 4, 3, -1, 4, 6, 7, -1, 3, 11, 2, 0, 43, 10, 0, 0, 20, 62, 0, 2, 2, 0, -2, 18, 0, 4, -3, 5, 3, 28, 0, 4, -9, -2, -1, 3, -21, 12, -9, -12, -10, -4, 1, -9, -44, -4, 0, -6, -9, -3, -11, -2, 2, -3, -3, -2, -11, -2, 7, -8, 5, 1, 15, -11, -2, 3, -9, -12, -13, -12, 5, -10, -7, 0, 6, -12, 0, 1, -6, -13, -1, -8, 9, -7, -1, -5, -14, -5, -2, -6, 0, 1, 12, -7, 10]]], ["DJ", "Dżibuti", "Djibouti", "af", 1, [[432, 115, -3, -5, -11, 0, 0, 7, 6, 8, 3, -1, 4, 3, 2, -2, 1, -5, -9, -4, 7, -1]]], ["ER", "Erytrea", "Eritrea", "af", 1, [[431, 127, -7, -2, -16, 16, -7, 4, -11, 2, -6, -3, -5, 5, -3, -8, -3, 4, -8, -2, -1, 8, 6, 20, 4, -1, 12, 10, 11, -29, 2, 4, 3, -5, 10, -4, 19, -19]]], ["AT", "Austria", "Austria", "eu", 1, [[169, 486, -1, -2, 3, -4, 0, -3, -7, 0, 3, -2, -3, -1, 1, -4, -5, -2, 0, -1, -9, -1, -6, -2, -21, 3, -3, 2, 1, 2, -10, -1, -2, -2, -6, 2, -3, -2, -5, 3, -1, 2, 0, 2, 3, 1, 4, -3, 2, 3, 8, -2, 10, 3, 8, -2, 1, 2, -4, 4, 7, 3, 1, 2, 2, -1, 1, 3, 9, -2, 3, 4, 19, -4]]], ["IQ", "Irak", "Iraq", "az", 1, [[448, 371, 5, -11, 10, -2, -3, -1, 2, -6, -7, -5, -1, -6, 8, -7, -1, -3, 13, -6, 4, -6, -1, -8, 3, 0, 0, -5, 6, -6, -14, 1, -7, -9, -18, 1, -26, 19, -17, 8, -13, 2, -3, 13, 22, 10, 3, 20, 14, 10, 14, -1, 2, -3, 5, 1]]], ["IT", "Włochy", "Italy", "eu", 1, [[70, 459, 8, 0, 6, 6, 0, -3, 6, -4, 3, 7, 8, -3, -1, 3, 4, 0, 1, 4, 5, -1, 2, 2, 10, 1, -1, -2, 3, -2, 13, -2, -3, -2, 2, -1, -1, -2, 3, -4, -2, 2, -5, 0, -9, -5, 3, -3, -2, -2, 1, -5, 12, -7, 5, -10, 6, -5, 14, -2, -1, -4, 20, -8, 5, -6, -1, -3, -3, 1, -2, 4, -9, 2, -5, -7, 7, -4, 0, -4, -6, -2, 0, -4, -5, -5, -4, 1, 1, 6, 4, 3, -6, 12, -3, -1, -4, 2, 1, 2, -2, 3, -5, -1, 2, 1, -5, 1, -3, 5, -7, -1, -13, 11, -6, 1, 1, 2, -7, 3, 0, 3, -4, 8, -13, 4, -7, -5, -6, -1, 2, 4, -7, 0, -2, 3, 2, 3, -4, 3, 5, 2, 1, 1, -4, 4, 2, 1], [155, 383, 1, 0, -5, -8, 2, -5, -2, -3, -24, 9, -3, 2, 3, 4, 2, -2, 4, 2, 5, -2, 17, 3], [98, 406, -2, -15, -6, 2, 0, -3, -4, -1, -2, 3, 2, 7, -2, 0, 0, 6, -3, 1, 1, 4, 3, -2, 7, 5, 5, -3, -2, -1, 2, -1, 1, -2]]], ["CH", "Szwajcaria", "Switzerland", "eu", 1, [[105, 469, -1, -4, -4, 0, 1, -3, -8, 3, -3, -7, -6, 4, 0, 3, -6, -6, -7, 0, -5, 6, -6, -4, 1, 5, 9, 7, -1, 1, 1, 1, 16, 1, -2, 1, 2, 1, 11, -3, -2, -4, 10, -2]]], ["IR", "Iran", "Iran", "az", 1, [[448, 396, 6, -6, 7, -1, 19, 8, 3, -3, -3, -5, 9, -5, 2, -8, 28, -10, 21, 2, -1, 5, 8, 1, 4, 6, 21, 3, 2, -3, 19, -5, 10, -9, 9, 0, 1, -11, -6, -10, 2, -2, -4, -2, 0, -5, 4, -1, -3, -4, 2, -16, 9, -1, 1, -4, -10, -11, 11, -14, 9, -3, -1, -9, 6, -2, -1, -5, -14, -4, -4, -11, -9, 3, -24, 2, -8, 2, -5, 13, -7, 1, -13, -7, -11, 2, -12, 9, -11, 3, -13, 23, -6, -2, -5, 5, -1, -5, -4, 0, -5, 5, 0, 5, -3, 0, 1, 8, -4, 6, -13, 6, 1, 3, -8, 7, 1, 6, 7, 5, -2, 6, 3, 1, -10, 2, -7, 17, -4, 2, 3, 4, -5, 11, 8, 2]]], ["NL", "Holandia", "Netherlands", "eu", 1, [[72, 532, -2, -6, -3, -1, 3, -1, -3, -3, 1, -1, -9, -2, 3, -3, -1, -3, -2, -2, 2, -1, -1, -2, -4, 1, 2, 4, -6, 1, -2, 2, -6, -1, -9, 1, 8, -1, -4, 4, 6, 5, 2, 7, 4, 0, 9, 4, 8, 1, 4, -3], [33, 514, 9, 0, -4, -2, -5, 2]]], ["LI", "Liechtenstein", "Liechtenstein", "eu", 1, [[94, 472, 2, 0, 0, 2, -2, 0, 0, -2]]], ["CI", "Wybrzeże Kości Słoniowej", "Ivory Coast", "af", 1, [[-80, 102, 5, 3, 5, -4, 7, 6, 1, -4, 11, 0, 4, -6, 15, 2, 5, -4, 2, -13, -8, -16, 5, -14, -25, 0, 3, -1, -26, -7, 2, 14, -12, 7, 3, 5, -2, 6, 5, 4, -3, 4, 6, 0, -3, 4, 1, 6, -3, 1, 2, 7]]], ["RS", "Serbia", "Serbia", "eu", 1, [[202, 461, 6, -3, 0, -3, 7, -4, -1, -3, 7, -3, 3, 2, 4, -1, -3, -1, 2, -3, -4, -4, 7, -6, -6, -4, 0, -5, -8, -1, 2, 5, -4, 0, -6, 6, -5, -5, -11, 7, 3, 1, -3, 4, 4, 0, -5, 3, 3, 6, -4, 0, 0, 2, 4, 1, -4, 2, 1, 1, -2, 1, 0, 3, 6, 3, 7, -1]]], ["ML", "Mali", "Mali", "af", 1, [[-123, 148, 5, 1, 3, 7, 6, -5, 2, 3, 13, 0, 0, 3, 1, -2, 38, 0, 1, 8, -2, 2, -10, 85, 18, 0, 59, -39, 1, -4, 6, -4, 14, -5, 1, -8, 9, 1, 0, -27, -7, -10, -22, -1, -6, -4, -14, 2, -13, -6, 0, -3, -6, 0, -3, -5, -4, 0, -1, -5, -6, 3, -4, -4, 0, -8, -10, -5, 2, -4, -3, -9, -5, -3, -3, 5, -7, -6, -5, 4, -5, -3, -3, 8, -4, 0, 3, 4, -4, 3, -3, 8, -6, -5, -16, 0, -1, 10, -7, 7, -2, 11]]], ["SN", "Senegal", "Senegal", "af", 1, [[-123, 148, 2, -11, 5, -3, 2, -9, -10, -2, -13, 4, -30, -4, 1, 3, 10, -1, 2, 3, -2, -2, -10, 2, -2, -2, 1, 6, 9, 0, 7, 4, 7, -4, 6, 2, -13, 4, -15, -2, 1, 4, -2, 0, 3, 2, -4, -4, -2, 6, -5, 4, 6, 4, 6, 13, 13, 2, 15, -5, 12, -14]]], ["NG", "Nigeria", "Nigeria", "af", 1, [[36, 117, 5, 18, 14, 4, 9, -3, 5, -6, 9, 3, 18, -5, 11, 6, 18, -3, 11, 6, 6, -13, 5, -2, -1, -7, -8, -5, -24, -45, -8, 6, -1, -2, -4, 1, -12, -12, -4, -11, -3, 3, 1, -5, -10, 0, -2, 3, -1, -4, -3, 4, 2, -4, -2, 2, 0, -3, -5, 2, -1, -2, -6, 5, -2, 5, 3, 2, -4, 0, 3, 1, -4, 0, 2, 3, -3, -1, -6, 6, -10, 0, 4, 2, -11, -2, 1, 27, 3, 0, 7, 15, -2, 11]]], ["BJ", "Benin", "Benin", "af", 1, [[36, 117, 2, -11, -7, -15, -3, 0, -1, -27, -11, -2, 0, 28, -8, 17, 6, 8, 9, 2, 2, 6, 3, 1, 8, -7]]], ["AO", "Angola", "Angola", "af", 1, [[240, -109, 0, -21, -20, 0, 0, -32, 14, -14, -26, -4, -19, 2, -4, 4, -45, 0, -8, 4, -14, -2, -1, 13, 8, 25, 11, 12, 2, 11, -8, 20, 4, 8, -11, 22, 42, 2, 11, -22, 18, 1, 1, 10, 11, 1, -1, -4, 13, 0, 0, -21, 5, -10, -1, -8, 18, 3], [131, -46, -7, -5, 1, -6, -3, -1, 0, 10, 6, 4, 3, -2]]], ["HR", "Chorwacja", "Croatia", "eu", 1, [[165, 465, 14, -7, 10, 1, 0, -3, 2, -1, -1, -1, 4, -2, -3, 0, 0, -2, -2, -1, -7, 3, -4, -1, -9, 2, -6, -3, -5, 2, -1, -4, 19, -18, -7, 4, -9, 1, 0, 2, -9, 5, 4, 1, -5, 3, -1, 5, -3, 2, -3, 0, -4, -5, -3, 3, -1, 4, 9, 0, 2, 2, 2, -2, 5, 0, 0, 2, 4, 1, -1, 4, 9, 3], [184, 426, -14, 5, 8, -2, 6, -3]]], ["SI", "Słowenia", "Slovenia", "eu", 1, [[136, 455, 3, 1, -4, 4, 1, 2, -2, 1, 3, 2, 8, -1, 6, 2, 9, 1, 1, 2, 2, -1, 2, -3, -9, -3, 1, -4, -4, -1, 0, -2, -5, 0, -2, 2, -2, -2, -8, 0]]], ["QA", "Katar", "Qatar", "az", 1, [[508, 247, 0, 9, 5, 6, 3, -3, 0, -9, -3, -4, -5, 1]]], ["SA", "Arabia Saudyjska", "Saudi Arabia", "az", 1, [[508, 247, 7, -1, -2, -3, 13, -14, 26, -2, 4, -7, -6, -20, -30, -10, -30, -4, -8, -5, -10, -12, -5, 4, -33, 2, -2, -8, -4, -3, -21, 34, -15, 13, -3, 9, 2, 4, -6, 14, -11, 6, -2, 8, -20, 29, -6, 0, 3, 13, 12, -2, 19, 13, -10, 10, 22, 6, 12, -2, 43, -27, 27, -2, 3, -5, 8, 0, 3, -9, 14, -9, -2, -7, 8, -13]]], ["BW", "Botswana", "Botswana", "af", 1, [[253, -178, 9, -17, 10, -6, 1, -4, 4, 0, 3, -11, 10, -2, 4, -4, -23, -13, -3, -8, -9, -4, -4, -10, -8, -1, -17, 5, -9, -13, -14, -3, 0, 14, -7, 7, 0, 28, 10, 0, 0, 37, 23, 3, 3, -5, 17, 7]]], ["ZW", "Zimbabwe", "Zimbabwe", "af", 1, [[253, -178, 17, -2, 8, 10, 10, 5, 1, 5, 15, 4, 0, -4, 26, -7, 0, -17, -3, -6, 3, -10, -5, -6, -1, -7, -11, -11, -19, 2, -4, 4, -10, 2, -3, 11, -4, 0, -1, 4, -10, 6, -9, 17]]], ["PK", "Pakistan", "Pakistan", "az", 1, [[760, 364, -1, -4, 7, -1, 4, -9, -12, -5, -15, 3, -5, -4, 5, -4, -3, -3, 0, -5, 3, -4, 4, 0, 0, -3, 7, -2, -9, -5, 2, -7, -28, -31, -11, -3, -5, 3, -8, -9, 0, -4, 7, -2, 0, -8, 5, 0, 4, -13, -11, -2, -13, 1, 0, -3, -11, -2, -3, 9, -6, 1, -3, 8, -3, -1, 4, -1, -18, -2, -7, 3, -23, -5, 1, 12, 13, 4, 2, 5, -6, 2, 1, 9, -9, 3, -11, 14, 17, -5, 16, 0, 21, 4, 2, 11, 3, 3, 11, 1, -2, 2, 5, 3, 7, -2, 5, 3, 2, 11, 8, 3, -4, 7, 12, 1, -1, 4, 6, 7, -4, 8, 4, 5, 31, 6, 13, -7]]], ["BG", "Bułgaria", "Bulgaria", "eu", 1, [[263, 417, -2, 0, 1, -3, -3, -1, -7, -1, -7, 4, -16, -3, 1, 4, -7, 6, 2, 2, -1, 3, 6, 4, -5, 3, -1, 5, 3, 2, 3, -1, -1, -3, 25, -1, 16, 5, 16, -5, 0, -2, -5, -1, -2, -2, 0, -5, -4, -2, 2, -1, 3, -4, -5, -1, -5, 2, -7, -4]]], ["TH", "Tajlandia", "Thailand", "az", 1, [[1029, 116, -8, 10, -12, 1, 1, 8, -7, 0, -3, -2, 0, -11, -8, -18, 1, -12, 6, 1, 4, -10, 3, -11, -3, 6, -1, -3, 7, -6, 7, -1, 5, -5, -3, -6, -2, 2, -5, -3, 0, 6, -8, 5, -2, -3, -14, 20, -4, -2, 5, 25, 8, 11, -5, 12, 0, 9, -9, 12, 4, 3, -1, 6, 4, 4, -2, -1, -13, 23, 3, 0, 3, 12, 9, -1, 6, 5, -1, 2, 9, 0, 2, -9, 8, 0, -4, -19, 12, 6, 6, -4, 7, 6, 6, -1, 8, -9, 0, -9, 8, -8, -1, -11, -5, -4, -2, 2, -17, -1, -8, -7, 6, -20]]], ["SM", "San Marino", "San Marino", "eu", 1, [[123, 438, 2, 0, 0, 2, -2, 0, 0, -2]]], ["HT", "Haiti", "Haiti", "an", 1, [[-718, 197, 1, -9, -3, -2, 2, -6, -18, 3, -3, -3, -6, 4, 2, 3, 19, -2, -4, 6, 1, 3, -7, 4, 16, -1]]], ["DO", "Dominikana", "Dominican Republic", "an", 1, [[-718, 197, 8, 2, 11, -2, 1, -4, 6, 0, -4, -2, 9, -1, 4, -4, -4, -4, -12, 3, -7, -3, -1, 2, -4, -1, -3, -7, -6, 10, 3, 2, -1, 9]]], ["TD", "Czad", "Chad", "af", 1, [[141, 131, -7, 13, 21, 25, 5, 34, -8, 12, -2, 15, 10, 4, 80, -39, 0, -38, -11, -2, 1, -3, -6, -7, 1, -4, -4, -3, 2, -5, -5, -5, 6, -2, 1, -10, 4, -5, -12, -5, 0, -3, -13, -12, -14, -1, 1, -3, -5, -7, -18, -5, -3, 4, -10, -4, -3, 10, -13, 11, 3, 4, 15, 0, -6, 5, -3, 21, -7, 5]]], ["KW", "Kuwejt", "Kuwait", "az", 1, [[479, 300, 3, -5, -5, -1, 4, -1, 3, -8, -7, 0, -3, 5, -9, 1, 6, 9, 8, 0]]], ["SV", "Salwador", "El Salvador", "an", 1, [[-901, 137, 7, 7, 9, -5, 8, -1, -2, -6, -22, 5]]], ["GT", "Gwatemala", "Guatemala", "an", 1, [[-894, 144, -7, -7, -12, 3, -9, 5, 5, 16, 13, 0, 0, 3, -10, 8, 4, 1, 0, 5, 18, 0, 0, -19, 10, -2, -10, -6, -2, -7]]], ["TL", "Timor Wschodni", "East Timor", "az", 1, [[1249, -90, 5, 4, 19, 2, -22, -11, 1, 4, -3, 1]]], ["BN", "Brunei", "Brunei", "az", 1, [[1150, 49, -4, -9, -6, 6, 10, 3]]], ["MC", "Monako", "Monaco", "eu", 1, [[73, 436, 2, 0, 0, 2, -2, 0, 0, -2]]], ["DZ", "Algieria", "Algeria", "af", 1, [[-48, 250, -39, 23, 0, 14, 11, 7, 21, 1, 11, 10, 8, 2, -1, 9, 9, 2, -1, 3, 17, 0, 2, 4, -7, 7, -1, 15, -4, 4, 35, 14, 26, 4, 14, -3, 11, 5, 22, -2, -4, -4, 2, -13, -2, -6, -7, -7, 2, -7, 13, -11, 5, -19, -2, -1, 5, -10, 1, -24, -5, -5, 8, -16, 13, -3, 5, -8, -45, -26, -17, -15, -25, -4, -2, 1, 1, 7, -14, 5, -6, 4, -1, 4, -59, 39]]], ["MZ", "Mozambik", "Mozambique", "af", 1, [[321, -268, -1, 24, -7, 20, 11, 11, 1, 7, 5, 6, -3, 10, 3, 6, 0, 17, -26, 7, -2, 10, 30, 10, 4, -6, 7, 2, 3, -9, -4, -6, 11, -12, -2, 6, 7, 5, 1, 11, -14, 16, -1, 11, 2, 6, 12, 2, 4, -3, 13, 0, 4, 4, 6, -1, 20, 9, -2, -8, 3, -15, -2, -1, 4, -18, -2, -8, -15, -15, -23, -9, 2, -1, -6, -8, -13, -9, -2, -2, -3, 3, 7, -28, 3, 2, -1, -19, -4, -5, -22, -9, -4, -5, 3, -3, 2, 2, -1, -7, -8, 0]]], ["SZ", "Eswatini", "Eswatini", "af", 1, [[319, -260, 1, -13, -9, 1, -3, 5, 3, 8, 8, -1]]], ["BI", "Burundi", "Burundi", "af", 1, [[306, -24, -2, -5, 4, -3, -8, -11, -6, -1, -4, 18, 7, -2, 2, 5, 7, -1]]], ["RW", "Rwanda", "Rwanda", "af", 1, [[290, -27, -1, 3, 4, 9, 12, 4, 3, -5, 0, -7, -9, 0, -2, -5, -7, 1]]], ["MM", "Mjanma", "Myanmar", "az", 1, [[926, 220, 6, 3, 1, 18, 8, -2, 6, 11, -1, 4, 6, 6, -1, 6, 10, 7, 10, -2, -2, 5, 4, 3, 2, 6, 6, -4, 2, -6, 4, 1, 0, -17, -9, -7, -3, -13, 14, 2, -2, -1, 2, -8, 6, -3, -4, -7, 8, -2, 3, -6, 10, 2, -11, -13, -7, 1, 1, -2, -6, -5, -9, 1, -3, -12, -3, 0, 13, -23, 2, 1, -4, -4, 1, -6, -4, -3, 9, -12, 0, -9, 5, -12, -11, -18, 0, 7, 4, 10, -4, 2, 1, 13, -4, 9, -1, -6, -3, 14, -1, 17, -3, -1, -5, 10, -2, -9, -5, 2, 1, -4, -6, -2, -3, -5, 0, 4, -2, -3, -1, 3, -3, -3, 2, 5, -4, -4, 1, 6, -5, -5, 3, 21, -4, 13, -2, -5, -4, 4, 5, 1, -4, 3, 1, 2, -6, 2, 1, -3, -1, 8, -2, -5, -1, 4, -2, 2, 1, -4, -3, 4, -2, 6, 4, 0, 0, 7]]], ["BD", "Bangladesz", "Bangladesh", "az", 1, [[926, 220, 0, -7, -4, 0, 1, -6, -4, 17, -1, -2, -3, 7, -6, -3, -3, 10, -4, -1, 4, -3, -2, -4, 2, -6, -6, -3, 2, 3, -3, -2, 1, 5, -4, -8, -1, 6, -3, -6, -2, 15, -5, 4, 2, 7, -7, 3, 4, 6, 6, 1, -9, 5, 4, 6, -1, 2, 9, -6, 4, 2, 1, -9, 27, -4, -14, -12, 5, -8, 3, 8, 4, 0, 3, -17]]], ["AD", "Andora", "Andorra", "eu", 1, [[17, 425, -3, 0, 1, 1, 2, -1]]], ["AF", "Afganistan", "Afghanistan", "az", 1, [[745, 370, -23, -3, -10, -6, 4, -9, -6, -7, 1, -4, -12, -1, 4, -7, -8, -3, -2, -11, -5, -3, -7, 2, -5, -3, 2, -2, -11, -1, -3, -3, -2, -11, -21, -4, -16, 0, -17, 5, 10, 11, -1, 4, -9, 1, -2, 16, 3, 4, -4, 1, 0, 5, 4, 2, -2, 2, 6, 11, 10, -5, 4, 1, 4, 2, 0, 5, 14, 4, 3, 8, 10, 5, 19, -4, 3, -3, 9, 4, 4, -2, 2, 5, 7, -1, 0, 4, 8, 6, 4, -2, -1, -4, 3, 0, -2, -8, 3, -4, 16, 8, 5, -1, -1, -2, 10, 2, 2, -2, -5, 0, 1, -2]]], ["ME", "Czarnogóra", "Montenegro", "eu", 1, [[185, 424, -1, 6, 4, 3, 3, 0, -1, 2, 14, -6, -4, -2, 0, -2, -4, 1, -3, -4, 1, -3, -8, 5, 1, 1, -2, -1]]], ["BA", "Bośnia i Hercegowina", "Bosnia and Herzegovina", "eu", 1, [[177, 429, -4, 6, -10, 6, -3, 5, -3, 2, 1, 4, 5, -2, 6, 3, 25, -4, -3, -5, 5, -3, -4, -1, 3, -4, -6, -1, 2, -2, -3, 0, -3, -3, 0, -4, -8, 3]]], ["UG", "Uganda", "Uganda", "af", 1, [[305, -11, -6, -4, -3, 1, 0, 5, 3, 17, 14, 13, -6, 3, 2, 13, 9, 1, 4, -3, 8, 4, 5, -2, 5, 5, 10, -23, -11, -18, 0, -11, -34, -1]]], ["USG", "Naval Station Guantanamo Bay", "Guantanamo Bay Naval Base", "an", 0, [[-752, 198, 2, 0, 0, 2, -2, 0, 0, -2]]], ["CU", "Kuba", "Cuba", "an", 1, [[-751, 199, -26, -1, 6, 6, -1, 2, -9, 1, -6, 9, -13, 1, -5, 5, -13, 0, -4, 2, 5, 1, -2, 2, -9, 0, -12, -8, -9, 0, 6, 1, 1, 6, 10, 4, 26, 2, 13, -8, 6, 0, 13, -8, -2, 3, 7, -6, 12, -2, 0, -4, 15, -4, -1, -2, -8, -2]]], ["HN", "Honduras", "Honduras", "an", 1, [[-894, 144, 2, 7, 16, 8, 26, 1, 19, -10, -14, -4, -4, 2, -8, -10, -3, 3, -8, -4, 1, -4, -3, -3, -3, 0, -1, 4, -4, 0, 0, 5, -7, 0, -9, 5]]], ["EC", "Ekwador", "Ecuador", "ap", 1, [[-788, 14, 14, -10, 8, -2, 3, 3, 10, -6, -3, 0, 4, -9, -9, -11, -23, -13, -7, -16, -6, 6, -8, 0, 0, 4, 3, 1, -1, 5, 6, 8, -1, 6, -5, -7, -7, 5, 3, 2, -2, 10, 6, 3, -2, 3, 4, 5, 0, 7, 11, 3, 2, 3], [-908, -7, -6, -3, 3, 4, -4, 7, 7, -8]]], ["CO", "Kolumbia", "Colombia", "ap", 1, [[-788, 14, -2, 2, 4, 2, 0, 6, 8, 2, 8, 13, -4, 1, 1, 26, -6, 6, 1, 5, 2, -2, 4, 4, -2, 7, 6, -7, -1, 6, 13, 10, -1, 6, 4, 7, 5, 3, 5, -1, -3, -1, 2, -2, 2, 6, 9, 0, 10, 6, 2, 4, 8, 0, 2, -3, -9, -4, -7, -7, -7, -17, 6, -1, 5, -10, -2, -6, 5, -5, 19, 0, 9, -9, 18, 1, -5, -17, 6, -11, -6, -6, 7, -4, 3, -11, -2, -1, -3, 9, -5, -4, -3, 3, 0, -3, -17, 0, 0, -6, 6, -1, 2, -3, -10, -1, 0, -8, 7, -10, -6, -30, -7, 4, 6, 12, -16, 5, -12, -3, -7, 11, -7, 3, -5, 8, -15, 7, -3, -3, -8, 2, -14, 10]]], ["PY", "Paragwaj", "Paraguay", "ap", 1, [[-627, -222, 9, 26, 27, 3, 9, -5, 4, -12, -2, -11, 21, -2, 5, -17, 8, 2, 4, -3, -6, -25, -10, -8, -3, 1, -3, -3, -22, 3, 10, 17, -2, 4, -32, 14, -17, 16]]], ["BR", "Isla Brasilera", "Brazilian Island", "ap", 0, [[-577, -303, 2, 0, 0, 2, -2, 0, 0, -2]]], ["PT", "Portugalia", "Portugal", "eu", 1, [[-71, 388, -3, -4, 5, -2, -6, -6, 1, -4, -4, -2, -12, 0, 2, 7, -1, 8, 3, -1, -2, 2, -4, -2, -1, 3, 4, 1, -1, 1, 2, 2, -3, -4, -4, 1, 1, 6, 3, 2, 5, 12, -2, -1, 2, 5, -2, 5, 1, 0, -2, 0, 3, 4, 4, 1, 1, -4, 15, 2, 1, -3, 3, -1, -7, -6, 1, -6, -2, -2, 1, -2, -1, -3, -6, 0, 6, -6, -1, -3], [-252, 379, -3, -2, -4, 2, 7, 0]]], ["MD", "Mołdawia", "Moldova", "eu", 1, [[266, 483, 10, 2, 9, -4, 6, -1, 1, -6, 4, -1, 0, -4, 3, -1, 0, -3, 2, -1, -12, 1, 1, -5, -3, 0, -2, -5, -3, 0, -1, 1, 1, 10, -1, 4, -11, 11, -4, 2]]], ["TM", "Turkmenistan", "Turkmenistan", "az", 1, [[613, 356, -1, 10, -9, 0, -10, 9, -19, 5, -2, 3, -18, -2, -7, -7, -8, -1, 1, 16, -4, 5, -4, -2, 1, 5, 4, -2, -3, 1, 2, 4, -7, 0, 1, -2, -3, 7, 2, 6, 8, -5, 7, 1, -1, 2, 5, 1, -7, 5, -3, 6, -8, -1, -1, -9, -5, 6, 17, 6, 14, -10, 15, 0, 0, 6, 10, 6, 5, -2, -4, 3, 5, 2, 14, -6, 1, -8, 18, -3, 6, -11, 12, -8, 29, -12, -1, -6, -7, 2, -10, -5, -3, -8, -14, -4, 0, -5, -4, -2, -4, -1, -10, 5]]], ["JO", "Jordania", "Jordan", "az", 1, [[356, 327, 12, -4, 20, 11, 2, -11, 3, -1, -23, -7, 10, -10, -20, -13, -11, 2, 7, 33]]], ["NP", "Nepal", "Nepal", "az", 1, [[881, 279, -1, -15, -13, 0, -15, 4, -11, 7, -13, 0, -28, 14, 4, 9, 12, 6, 19, -12, 6, 1, 4, -6, 7, -1, -1, -3, 6, 0, 3, -4, 2, 3, 2, -3, 3, 2, 14, -2]]], ["LS", "Lesotho", "Lesotho", "af", 1, [[290, -289, 4, -4, -3, -6, -7, -2, -3, -6, -7, 4, -4, 6, 7, 8, 9, 3, 4, -3]]], ["CM", "Kamerun", "Cameroon", "af", 1, [[113, 22, -15, 1, 1, 10, -4, 5, 3, 3, -5, -2, -3, 2, -2, 5, -3, -1, 3, 13, 13, 12, 4, -1, 1, 2, 7, -7, 6, 7, 3, 13, 6, 4, 10, 22, 8, 5, 1, 7, -5, 2, -1, 7, 3, 0, 6, -10, 1, -16, 6, -5, -15, 0, -3, -3, 17, -19, -12, -18, 7, -21, 10, -10, 1, -12, -16, 5, -33, 0]]], ["GA", "Gabon", "Gabon", "af", 1, [[133, 22, -1, -9, 9, 1, 4, -5, -7, -11, 7, -4, -1, -13, -3, -6, -4, 4, -2, -3, -5, 0, -4, 6, -1, -5, -9, 0, 3, -13, -4, 1, -4, -4, -14, 14, 4, 0, -5, 1, -6, 12, 3, -5, 3, 1, -6, 3, -3, 7, 3, -3, 3, 13, 2, -3, 5, 1, -7, 3, 3, 0, 0, 5, 17, 0, 1, 13, 19, -1]]], ["NE", "Niger", "Niger", "af", 1, [[36, 117, -8, 7, -4, -2, 0, -3, -3, 8, -5, -1, -6, 4, 0, 4, 3, -1, -7, 4, -4, 8, 0, 5, 33, 4, 3, 3, 4, 7, 0, 27, 16, 3, 17, 15, 45, 26, 15, -3, 7, -6, 8, 4, 2, -15, 8, -12, -5, -34, -21, -25, 2, -7, -11, -6, -18, 3, -11, -6, -18, 5, -9, -3, -6, 7, -15, 1, -7, -3, -5, -18]]], ["BF", "Burkina Faso", "Burkina Faso", "af", 1, [[24, 119, -14, -9, -38, 0, 0, -16, -4, 5, -15, -2, -8, 7, 3, 10, -2, 4, 10, 5, 1, 9, 3, 3, 6, -3, 1, 5, 4, 0, 3, 5, 6, 0, 0, 3, 13, 6, 9, -2, 4, -12, 7, -4, -3, 1, 0, -4, 6, -4, 5, 1, 3, -8]]], ["TG", "Togo", "Togo", "af", 1, [[-2, 111, 11, -1, -1, -6, 5, -4, 3, -38, -4, -1, -7, 7, 2, 15, -3, 5, 1, 6, -3, 0, 2, 9, -5, 3, -1, 5]]], ["GH", "Ghana", "Ghana", "af", 1, [[-2, 111, 1, -5, 5, -3, -2, -9, 3, 0, -1, -6, 3, -5, -2, -15, 7, -7, -32, -13, -11, 3, 4, 3, -5, 14, 7, 14, -3, 28, 22, -1, 4, 2]]], ["GW", "Gwinea Bissau", "Guinea-Bissau", "af", 1, [[-137, 127, -3, -5, 3, -5, -10, -2, -4, -6, 1, 3, -2, -2, -1, 4, -2, 0, 5, 2, -6, 1, 7, 1, -1, 2, -10, -3, 3, 3, -7, 1, 3, 3, -6, -1, 30, 4]]], ["GI", "Gibraltar", "Gibraltar", "eu", 0, [[-55, 360, 2, 0, 0, 2, -2, 0, 0, -2]]], ["US", "Stany Zjednoczone", "United States of America", "an", 1, [[-1228, 490, 276, 0, 0, 4, 4, -1, 2, -6, 16, -1, 14, -6, 7, 2, 15, -2, 10, 3, 35, -14, 3, -4, 5, 0, 1, -4, 5, -1, -1, -2, 11, -5, 4, -17, -4, -10, -7, -6, 5, -3, 37, 11, -2, 7, 4, 1, 20, 0, 19, 14, 40, 2, 17, 23, 14, -4, 0, -14, 8, -9, -11, -5, -4, 2, 0, -3, -3, 4, -4, -6, -4, -2, 0, 2, -2, -2, 0, 3, 0, -4, -5, 0, -6, -9, 3, -2, -4, -3, 7, -6, 3, 1, -1, 3, 2, -4, -13, -2, 1, 3, -3, 0, -1, -4, -14, -1, -10, -5, -1, 5, -3, -8, 3, -1, -1, -6, -3, -4, -6, -5, 1, 3, -7, 4, 6, 4, -6, -4, 6, -12, -9, -13, 3, 9, -3, 0, 1, 4, -5, 1, 3, 1, -3, 1, 2, 2, -3, -1, 6, 8, -8, -3, 2, -9, -3, 1, 4, -5, -10, 4, 2, 5, -2, -6, 11, -4, -3, -2, -6, 5, 8, -6, -2, -4, -3, 3, 5, -4, -10, 2, 6, -1, 2, -3, 5, 0, 5, -11, -4, 9, 1, -6, -4, 2, 1, -1, -5, -2, -1, 3, 0, -4, 7, 1, 0, -3, 3, 1, -5, -5, -9, 2, 6, -2, -3, -3, -3, 2, 2, -2, 6, -1, -10, -3, -1, 2, -5, -9, -1, 3, 0, -3, -8, -1, -6, -8, -13, -5, 1, -2, -3, 2, 2, -3, -8, -8, 2, -1, -2, -4, 2, -10, 13, -31, -4, -16, -7, -1, 2, 1, -4, 6, -4, 1, -3, 6, 2, 2, -2, -2, 0, 5, -3, -2, -4, 7, 3, 4, -4, -1, 2, 11, -11, 10, -5, 2, -11, -4, -3, 6, -16, 1, 3, 0, -1, 2, -10, -4, 2, 1, -2, 4, -1, -4, -23, -1, 7, 0, 0, -3, 3, 1, -4, -4, 8, -4, -4, -3, 1, 3, -5, 3, -4, 1, 0, -5, -2, 3, -5, -3, -9, 7, -5, -3, -15, 2, -1, 3, 0, -3, -9, -3, 3, 2, -6, 1, 3, -3, -4, -4, -10, -5, 2, 1, -7, 1, 3, -3, -4, 1, -4, -7, -3, 1, 2, -2, -1, -4, -4, 2, 4, -2, -2, -5, 5, -8, -3, -2, -17, 6, -4, 12, -19, 22, -9, 1, -11, -9, -11, 7, -4, 9, -15, 11, -18, 1, 0, -5, -29, 0, -37, 12, 1, 2, -24, -2, -4, 8, -10, 7, -21, 6, 0, 5, -13, 12, 1, 5, -7, 7, 1, 3, 4, -3, -4, 5, 10, 0, -16, 0, 0, 2, 2, -1, -9, 8, -2, 9, -5, 6, 3, 11, -5, 13, 5, 9, 1, 25, 8, 0, -9, 1, 0, 4, 1, -3, 2, 3, -3, 2, 3, 1, -4, -1, -5, 15, 19, -3, 2, -2, -6, -5, 7, 5, -1, -6, -5, -2, 4, 0, 4, 3, 1, 6, -5, 4, 3, 2, -4, 4], [-1410, 697, 0, -94, 19, 0, -1, -2, 16, -9, 1, -3, 9, 3, 3, 4, 12, 0, 17, -12, 16, -18, 17, -5, 1, -8, -7, -5, -3, 2, 5, 3, -6, -2, 5, 2, -6, 7, 2, 1, -12, -5, 2, 6, 5, 0, -10, 4, 1, 2, -4, 3, -8, 1, 6, 2, -4, -1, 1, 3, -3, 1, 6, -2, -6, 4, 5, 0, -10, 2, 3, 4, -4, -3, -6, 2, -5, 11, -3, -2, 3, -2, -3, 1, 5, -10, -8, 2, -2, 4, 3, 1, -4, 1, 0, -2, -8, 3, -1, -3, 10, -3, -6, -3, -17, 10, -15, 3, 4, 5, 2, -4, 0, 2, 4, 0, -6, 3, -8, -4, -12, 2, 1, 2, -28, -1, -7, 3, 3, 4, -7, -3, -6, 1, 3, 2, -11, 0, 6, 1, -6, 1, 4, 2, -11, -2, -2, 3, -2, -4, -3, 2, 4, 3, -10, -5, 5, -2, -5, -1, 8, 0, -5, -5, -9, -1, -1, 2, -1, -4, -2, 3, 0, -3, -3, 1, -10, -6, -9, 0, 9, 6, -9, -1, 6, 7, -1, 3, 10, 3, 14, -1, -11, 3, 7, 3, -22, -5, -10, -8, -5, 1, 5, -2, -1, -2, -8, -1, -8, -7, 10, -2, -8, -4, -1, -4, -23, -8, 2, 0, -2, -3, -19, -6, -2, -1, 5, -1, -3, -2, -2, 2, -1, -2, -8, -1, -1, -3, -2, 3, -15, -5, -2, 1, 4, 0, -5, 1, -4, -5, -6, 2, 0, -3, -6, 1, 2, -2, -3, -1, 0, 3, 15, 8, 16, -1, -4, 2, 4, 4, 16, 4, 3, 5, 9, 2, -3, 2, 1, 4, 5, 1, -5, 2, 8, 8, -14, -6, -3, 4, 5, -1, -5, 3, -4, -8, -15, 7, -18, -5, 5, 2, -2, 2, 3, 1, -4, 0, 3, 4, -8, 8, 6, 4, -8, -4, 2, -3, -16, -2, -9, 7, -4, 1, 5, 3, 6, -1, -1, -2, 4, 2, 3, -2, 3, 2, -5, 1, 3, 0, -16, 0, 4, 2, -6, 1, 7, 4, -7, -5, -8, 5, 4, 1, -3, 1, 5, 1, -1, 2, 6, 4, 5, -1, -3, 2, 4, 1, -4, 1, 6, 2, -1, 2, 13, -1, 8, 4, 12, 1, 3, 2, -2, 5, -5, 1, 7, 3, -10, 1, -10, -5, -3, 4, -3, -1, 2, -2, -30, 2, -8, 6, 10, 0, -21, 5, 38, 9, 7, 0, -6, -4, 4, -1, 27, 0, -2, 3, -6, -1, -6, 7, 9, -5, 14, -1, -1, 3, -12, -2, -4, 2, 4, 3, -9, 2, -13, -1, -5, 5, -26, 8, 5, 0, 1, 5, 26, 2, 17, 12, 20, 3, -3, -1, 4, -3, 0, 3, 5, 0, -8, 1, 4, 2, 18, 1, 14, 5, 9, -2, -6, -3, 2, -1, 9, 4, 9, -4, 19, 1, -2, -2, 4, -1, -5, 0, 6, -2, 25, 1, 46, -5, 17, 1, 22, -4], [-1522, 576, -8, -1, 3, -2, -5, 1, 2, -1, -10, -6, 3, 4, -8, 0, 4, 0, -2, -2, -5, 4, 6, 4, 6, -4, -3, 3, 3, 0, -3, 2, 7, -1, -1, 3, 11, -4], [-1320, 548, -3, -1, -3, 6, -6, 0, 4, 1, -3, 1, 2, 1, -5, 0, 3, 3, -5, 5, 11, -6, 4, -3, -6, 0, 7, -2, -2, -3, 2, -2], [-1549, 196, -8, -7, -2, 1, 0, 13, 10, -7], [-1687, 633, -10, -4, -7, 5, -15, 1, 2, 3, 14, -1, 16, -4], [-1358, 574, -6, 4, 4, 0, -4, 4, 15, -2, -3, -1, 2, -1, -9, 2, 11, -5, -10, 3, 3, -3, -3, -1], [-1656, 600, -6, -2, -13, 4, 13, 2, 5, -1, 1, -3], [-1344, 571, -2, -1, 3, 4, -7, 10, 8, -2, 4, -6, -5, 5, 5, -6, -6, -4], [-1346, 567, -2, -5, -3, 3, 3, 2, -3, -1, -3, 2, 2, 2, -5, 4, 7, 0, 4, -7], [-1631, 547, -16, -3, -3, 2, 12, 5, 7, -4], [-1310, 556, -2, -4, -3, 1, 1, 3, -1, -3, -3, 2, 5, 5, 3, -4], [-1339, 571, 8, -1, 2, -4, -4, 2, 2, -3, -5, -1, -3, 7], [-719, 411, -21, -5, 5, 3, 16, 2], [-1663, 537, -16, -4, 11, 3, -2, 4, 6, 0, -2, -3, 3, 0], [-1520, 583, -8, -3, -4, 2, 5, 3, 7, -2], [-1339, 565, -2, -5, -2, 4, 3, 1, -4, 4, 7, -1, -2, -3]]], ["CA", "Kanada", "Canada", "an", 1, [[-952, 494, 0, -4, -279, 0, -1, 3, 3, 1, -4, -1, 1, 4, -3, -3, -6, 2, 6, 1, -4, 1, 1, 4, -5, -5, -5, 4, 4, 4, -7, -2, 3, 6, -3, -5, -5, 1, 1, 2, -2, -3, -6, 2, 6, 1, 1, 4, 0, -3, -6, -1, -3, 4, -5, -3, -8, 4, 7, 1, -7, 0, 3, 3, 9, 1, -8, 0, 0, 2, -3, -4, -2, 2, 7, 6, 5, -3, -1, 4, -4, 1, 2, 3, -6, -5, -4, 0, 1, 3, -5, -3, 4, 6, -4, -1, -6, 8, 11, -4, -9, 4, 2, 4, -7, -6, -8, 5, 6, 4, -10, 1, 1, 2, 4, -3, -4, 4, 5, -1, -3, 2, 6, 2, -4, 0, 5, 5, -3, 1, -3, -6, 0, 11, -17, 5, -16, 18, -16, 12, -5, 2, -8, -2, -3, -4, -9, -3, -1, 3, -16, 9, 1, 2, -19, 0, 0, 94, 59, -10, -9, 2, 5, 1, -5, 2, 6, -1, -4, 2, 13, 1, 0, 3, 7, -1, -5, -4, 46, 11, 3, -2, -2, -1, -32, -7, -7, -5, 6, -1, -5, 1, 9, 0, -4, 3, 10, 3, 6, 1, -1, -2, 3, 3, 2, -5, 5, 6, 15, 3, -3, -2, 3, -1, 6, 4, 8, 1, -7, 2, 2, 2, 26, -13, 3, 2, -5, -1, 5, 1, -3, 2, 6, 0, -5, 1, 7, 2, -6, 0, 8, 2, -1, -5, 5, 0, -4, -3, 24, 4, 48, -9, 22, 0, 11, -5, -13, -2, 1, -2, -4, -1, 4, -1, 32, -1, 18, 3, 10, -3, 3, -3, 2, 2, 6, -3, 1, -3, -7, 2, 14, -9, -6, 5, 2, 3, 5, -3, -9, 9, 3, 2, -2, 2, 15, 1, 8, 4, -10, -1, 0, -2, -12, 0, 2, -1, -12, 1, 5, 3, 21, 3, 17, -9, 11, 2, 12, -5, 33, 0, 5, 1, -2, 3, 14, -5, 0, 3, -9, -1, -6, 6, 23, -1, -4, -3, 9, 3, -6, -8, 4, 0, 0, -3, 5, 2, -2, -2, 5, -2, -12, 1, 9, -4, -5, 2, 9, 1, -1, 6, -4, 1, 2, 4, 7, -1, 14, 6, -4, 0, 2, 2, -2, 3, -8, -3, 6, 4, -3, 1, 8, 1, -3, -2, 3, 3, -23, 2, -7, 4, 3, 5, 4, -1, -8, 3, 1, 5, 10, 0, 1, 2, -5, 1, 13, 3, -6, 0, 15, -1, 7, -5, 0, -4, 15, -7, -9, 0, -2, -1, 7, -1, -10, -3, 26, -2, -11, -1, 10, -5, -2, -5, 3, -2, 10, 10, 13, -4, 2, -5, -6, 0, 0, -3, 10, -7, -1, -2, 10, 3, 8, 13, 9, 0, -3, 2, 6, 1, -10, 3, 2, 5, -3, 1, 33, -3, -10, -1, 20, -4, -8, -2, 8, -3, -14, -2, 15, -9, -3, -5, -21, -7, -4, 3, 1, 3, -4, -2, -6, 4, 3, -1, -6, -1, 6, 0, 9, -7, -31, 3, 9, -3, -15, -9, -23, 6, -18, 0, 46, -8, -12, -10, -20, 0, 3, -2, -5, 1, 3, -2, -2, -2, -36, 6, 2, -3, 15, -2, -4, -2, 7, 2, 10, -3, 2, -3, -19, -3, 6, -2, -7, 0, -2, -2, 3, -2, -8, 2, 5, -2, -8, -2, 3, -3, -7, -2, 0, -4, -8, -6, 1, -11, -3, -3, 8, -3, -2, -6, 2, 6, 10, -1, 8, -13, -5, -5, 23, 3, 17, -3, 13, -9, 19, -4, 6, -3, -3, -3, 3, 3, 28, -1, 0, -22, 8, -7, -4, -1, 13, -5, 2, -3, -6, -4, 9, 3, 8, -6, -4, 7, 4, 3, 5, -5, 1, 3, -3, 3, 6, 4, -6, 8, -2, 7, 3, 1, -4, 3, 3, 1, -8, 5, 20, 6, 13, 11, -4, 14, -17, 8, 0, 4, 9, 4, -2, 0, 1, 3, 5, -1, -2, 1, 3, 4, -4, 0, 2, 0, -3, 3, 3, 1, -4, 1, 3, 2, -7, 0, 7, 7, -5, 2, -2, 6, 7, 3, 29, -5, 9, 4, 11, -4, -2, -3, 6, 1, 2, -2, -3, -1, 7, 0, -3, -2, 3, -2, 22, -3, -4, -4, 2, -3, -2, -2, -12, 1, 14, -2, -2, -6, 6, -1, -3, 0, 0, -3, -4, 2, 1, -3, -5, 0, 19, 0, 1, -7, -11, -3, 10, 2, 4, 6, 1, -3, -2, -2, 4, 4, 0, -6, 13, 10, 5, -3, -2, -3, 1, 6, 7, 1, -4, 2, 3, 1, -2, 2, 6, -1, -5, 4, 5, 0, -2, 1, 3, 5, 5, -2, -4, -2, 4, 1, -1, -2, 3, 1, -1, -2, 4, -1, -2, -2, 4, 0, -4, -1, 7, -1, -6, -3, 9, 1, -2, -2, 5, -2, -8, -4, 10, 2, -3, -3, 3, 0, -7, -2, 8, 2, 2, -2, -4, -1, 6, 1, 2, -4, -6, -1, 11, -4, -5, -3, 2, -2, -9, 2, 9, -2, -4, -1, 5, -2, -5, 0, 8, -1, -2, -2, 9, -2, -1, -2, 4, 2, -2, -4, 3, 0, -5, -4, 9, 3, -2, -2, 6, 0, -5, -4, 7, 5, -2, -2, 4, 2, 1, -4, 15, -2, -22, -5, 12, 1, -17, -4, 0, -3, -8, 2, 8, -2, -3, -1, 3, -1, 13, 6, 10, 2, -6, 1, 9, 0, 4, -4, -4, -2, 1, -2, 9, 4, -2, -1, 7, -2, -3, 1, 6, -5, -5, -1, 4, -2, -4, 0, 4, -2, -7, 0, 9, -2, -6, 0, 5, -3, -13, -7, -16, -1, -4, -5, -11, -6, -64, 1, -9, -10, -10, -1, -13, -11, -14, 3, 14, -3, -5, -6, -38, -20, -4, 1, 4, -2, -13, -5, -15, -13, -20, 0, -4, -1, 2, -7, -35, -11, -7, 3, 7, 6, 4, 10, -4, 17, -11, 5, 1, 2, -5, 1, -1, 4, -5, 0, -3, 4, -34, 14, -11, -3, -15, 2, -7, -2, -14, 6, -16, 1, -2, 6, -4, 1], [-729, 667, 7, 6, -8, 9, -8, 1, 0, 4, -4, -2, -8, 3, 3, 1, -3, 0, 2, 2, -18, -4, 0, 3, 10, 2, -10, 3, 4, 2, -10, -1, 4, 1, -5, 1, 3, 1, -6, -2, -1, 5, -7, 0, -7, 3, 3, 1, -8, -2, 7, -1, 1, -4, -29, 2, 7, -4, -20, 6, 13, -3, -4, -2, -37, 2, -7, 2, 1, 3, -15, -3, -10, 3, -7, 6, 26, -1, -29, 3, -1, 3, 2, 2, -3, 1, 5, 3, -3, 2, 12, 10, 16, 4, 20, 0, 2, -1, -18, -10, 5, -3, -2, -4, 16, -7, -20, -3, 18, 2, -1, -1, 3, -2, 2, 8, -15, 3, 6, 3, 13, -3, -7, 3, 5, 1, -11, 1, -2, 4, 17, -1, -15, 3, 19, -1, -15, 3, 36, 4, 13, -10, -12, -5, 9, 3, -5, -3, 4, -1, -4, 0, 2, -1, -2, -1, 8, 4, 5, -2, -5, 2, 4, 2, 0, -3, 8, 1, -2, -3, 7, -1, -3, 3, 11, -4, -11, 5, 18, -2, -16, 4, 17, 2, 20, -4, -12, -2, -3, -2, 12, 2, -9, -4, 10, 4, 9, -1, -12, -3, 8, 0, -5, -2, 4, -1, -4, -2, 6, 5, 8, 1, -6, -4, 3, 0, -2, -2, 6, 4, 2, -2, -5, -3, 6, 2, 3, 0, -4, -3, 9, 7, 14, -4, -17, -5, 6, 0, -4, -2, 20, 5, -2, -4, -12, -3, 8, 1, -3, -5, 5, 6, 11, 3, -6, -4, 10, 3, 11, -2, -21, -8, 18, 4, -13, -6, 19, 7, 10, -6, -29, -2, 28, 0, 5, -3, -23, 2, 9, -2, -9, 0, 5, 0, -5, -2, 6, 2, 7, -2, -8, -1, 7, -1, -16, 0, 14, -1, -9, -1, 9, -2, 13, 0, -12, -1, 16, -2, -4, -2, 3, -1, 5, 4, -1, -6, 2, 4, 3, 0, -1, -2, 2, -2, 0, 3, 7, 1, -5, -4, 7, 2, 5, -3, -4, 0, 5, -2, -9, 1, 8, -1, -7, -3, 11, 2, -2, -2, 6, 3, 2, -1, -2, -2, -6, -2, 9, 2, 0, -4, 8, 5, 8, -4, -9, -1, 6, -3, -13, 0, 9, -3, -11, 1, 8, -3, -6, 1, 2, -3, -8, 3, 2, -2, -4, 0, 4, -3, -4, 1, 4, -3, -2, -3, -3, 3, -5, -1, 1, 3, -5, -2, -2, 1, 5, 2, -9, 1, 5, 1, -7, 1, 11, 6, -15, -4, 4, 4, -5, -3, -11, 5, -6, 0, 6, -3, -9, 2, 8, -6, -16, 3, 8, -1, -3, -1, 5, -2, -2, -3, 7, 1, -2, -1, 4, -1, -3, 0, 5, -2, -2, -1, 4, 1, 0, -4, 0, 2, 5, -3, 5, 1, 0, -3, 6, 0, -6, -2, 11, -3, -4, -2, 5, -1, 0, -4, -8, 5, 7, -9, -7, 1, 4, -4, -8, 5, -7, -1, -2, 4, -1, -4, -12, 8, 2, -4, -13, 4, 31, -16, -3, -1, 2, -2, -3, 0, -54, 13, -4, 2, 9, 2, -15, 3, -7, 4, 1, 4, -8, -4, 1, 4, -4, -1, -2, 3, -4, -1, 5, -2, -2, -2, -11, 2, 1, -2, -10, -2, -13, 2, -3, 3, 10, 5, -1, 3, 16, -3, 4, -5, -2, 2, 4, 2, -7, 2, 24, 2, -10, 6, 16, 6], [-611, 823, -33, -6, -49, 0, 27, -2, -34, -4, 53, 3, -50, -10, -11, 2, 6, -4, -22, 0, 19, -1, -9, -2, 3, -1, -31, 1, -6, 0, 14, -1, 1, -3, -48, -1, 36, -2, -44, -1, 12, -1, -5, -2, 24, 2, -7, -2, 17, 0, 2, -2, -21, -1, 17, -2, -19, -1, 13, -1, -3, -1, -23, 0, -2, -1, 7, -3, -10, -3, -19, 0, -13, 4, 7, -4, -10, 0, 3, -1, 25, 0, 4, -1, -4, -2, 17, -1, -7, -3, -27, -4, 3, 3, -19, 4, 6, -2, -2, -2, -11, 4, 2, -4, -11, 3, 1, -3, -9, 1, 7, -2, -8, 0, -14, 3, 3, -1, -4, -2, -9, 3, 2, -3, -10, 1, -1, 4, -1, -4, -6, 0, -5, 2, 2, 3, 29, 3, -11, 2, -5, 5, 17, -1, 7, -4, 13, -1, 10, 0, -3, 2, 15, 6, -16, -6, -14, 2, 10, 2, -14, 0, 17, 3, -10, 0, 4, 2, -3, 0, 3, 2, -9, -5, -8, 0, 4, 3, -16, -3, 4, 1, -4, 2, 9, 4, 16, 1, 27, -3, -10, 2, 18, 2, -33, 0, 14, 1, -31, 7, 12, 1, -12, 1, 0, 3, 27, 0, 20, -7, 12, 0, 8, 1, -17, 0, -2, 2, 3, 0, -18, 4, 51, 3, -19, 0, 35, 3, -24, 0, 22, 5, -28, -2, 3, -2, -17, -3, -22, -2, 13, 3, -15, 0, -18, -3, -16, 1, 9, 3, 34, 3, -53, -6, -17, 3, 47, 4, -51, -3, -5, 2, 14, 0, -10, 1, 26, 2, -31, -1, -4, 1, 12, 1, -24, 1, 39, 4, 35, -2, -23, 3, 22, 3, 16, -4, 12, -1, -11, 3, 38, -5, -35, 6, 12, 1, -9, 1, 39, 1, -19, 2, 11, 1, 22, -1, 12, -3, -3, -1, 8, 1, -17, 4, 45, -3, -11, 2, 7, 2, 22, -2, -7, 1, 4, 1, 14, 0, 34, -2, -23, -3, 39, 3, 13, -1, -5, -1, 10, -1, -5, -2, 23, -1], [-1009, 698, -26, -1, 5, -2, -2, -4, 9, 4, 4, -1, -3, -2, 4, 0, -12, -4, -21, 1, 2, 2, -15, 1, -2, 3, -7, -5, -17, -3, -42, -2, -5, 3, 2, 4, -25, 1, -14, 7, 59, 4, -25, 3, -36, -1, -8, 4, 33, 5, -31, -1, 5, 3, -14, 1, 10, 4, -5, 2, 4, 2, 36, 8, 6, -3, 0, -3, -6, -2, 17, 4, 17, -3, -7, -3, 1, -2, 11, 4, 9, -2, -5, 3, 5, 0, -9, 3, 11, -1, 10, -3, 4, -9, 5, -1, 4, 3, -5, 2, -5, 10, 14, 2, 15, -5, 10, -12, -2, -5, 10, -5, 26, -4, 1, -4], [-672, 452, -6, 5, 0, 14, -14, 4, -17, -23, -38, -2, 12, 4, 3, 6, 10, 5, 17, 5, 17, 14, 32, 9, 10, -2, 4, -6, -11, -5, -6, 2, -9, -2, 10, -1, 2, -3, 8, 2, -6, -7, 6, 0, 2, -9, 19, -6, 8, 3, 7, -4, -3, -1, 5, -1, -27, -6, 1, -3, -3, 3, -4, -1, 0, -3, -12, -8, -6, 2, -1, 5, 4, 4, -4, -2, 17, 9, 3, -3, 8, 4, -15, -1, 6, 5, -4, 3, -1, -5, -10, -4, -2, 3, -4, -4, -8, 1], [-1153, 735, -39, -9, -1, -3, -10, 0, -3, -8, -22, -4, -22, 9, -9, 0, 21, 18, -10, 5, 32, 3, 21, -4, -3, -2, 7, 2, -1, -2, 18, 2, 21, -7], [-966, 800, 22, 0, -4, 1, 7, 1, -26, 1, 29, 2, -17, 4, 23, 2, -12, 2, 11, 1, 15, -2, 11, -6, 16, -1, -1, -2, 7, -2, 4, 0, -5, 3, 9, 0, 1, -2, -5, -1, 11, -2, -5, -4, 18, 1, 8, -3, -21, -2, -6, -5, -4, 2, 3, 3, -5, -1, -2, -3, 5, -1, -9, 0, 3, -2, -3, -2, -12, 4, 5, -4, -25, 0, -10, 3, 14, 1, -17, 0, -5, 2, 8, 0, -13, 2, 39, 2, -22, 0, 15, 2, -20, 1, -21, -2, -5, 2, 14, 3, -16, -1, -7, 3], [-796, 750, -8, -1, 3, -1, -1, -2, -16, -1, -17, 4, 0, -3, -8, -1, -42, 0, 2, 3, -2, 1, -9, -3, -16, 1, 2, 2, -7, -3, -10, 6, 5, 4, -1, 3, -10, 4, -23, -1, 6, 1, -12, 1, 4, 2, -14, 1, 12, 4, 21, -2, 5, -2, -4, -3, 27, 2, 4, -1, -9, 0, 22, -3, -24, 1, 14, -2, -9, -3, 11, 2, 8, -2, -6, -2, 9, -2, 2, 3, 21, -3, 26, 4, 29, 0, 15, -3, 1, -3, -9, -2, 8, 0], [-1054, 757, -6, -6, -28, 0, -36, -7, -20, 3, 34, 6, -29, -2, 6, 3, -8, 1, -10, -5, -26, 3, 27, 4, -22, -1, 24, 3, -19, 0, 5, 3, 15, 0, -12, 1, 10, 2, 25, -3, 7, -3, -5, -1, 7, 0, 2, -3, 24, 0, 1, 2, -13, 2, 8, 2, -11, 3, 16, 5, 3, -2, -2, -1, 1, -2, 5, -1, -4, -3, 8, 0, -3, -2, 9, 1, 2, -3, 3, 2, -3, 2, 6, 1, 9, -4], [-526, 475, -5, -8, -5, -1, 0, 6, -6, -4, 4, 6, -3, 5, -12, -10, -4, 0, -3, 1, 13, 7, -4, -1, 2, 2, -7, -4, -6, 1, 6, 2, -3, 0, 1, 3, -10, -5, -15, 3, -8, -2, -3, 3, 11, 6, -10, 0, 5, 3, -2, -2, 3, 0, 3, 5, 5, -1, -3, 4, 5, 1, -2, 2, 7, 9, -2, 1, 15, 9, 5, 0, -7, -2, 4, -3, -5, -2, -7, -14, 8, 7, -1, -3, 7, 1, -6, -6, 8, -1, 2, 2, -3, -5, 9, 5, 0, -2, 5, 2, 5, -2, -7, -5, 6, -1, -6, -3, 12, 2, -9, -4, 3, -1, -3, -2, 3, -4, 7, 7, -4, -6, 5, 2, 2, -3], [-963, 725, -6, -2, 4, -1, -4, -2, 4, 0, -3, -1, 2, -1, -11, -2, -6, 3, -2, -2, 5, -2, -7, -2, -41, 15, 5, 3, 12, -4, 8, 1, -1, 2, 3, -1, -5, 3, 8, 0, -18, 3, 12, -1, -7, 3, 2, 1, 31, 1, 9, -2, -7, -2, 4, -1, -12, -5, 11, 1, 1, -4, 7, 2, 2, -3], [-802, 638, -9, -3, -14, 2, 1, 2, -7, 1, 0, 2, -22, -11, -3, 1, -1, 6, -15, -1, 10, 4, -2, 5, 2, 8, 7, 5, 6, -7, 3, 3, 28, -10, 2, -4, -4, -1, 11, 1, 7, -3], [-903, 739, -18, -12, -22, 1, 8, -3, -6, -5, -11, 0, 4, 2, -4, 0, 1, 3, -6, 5, 2, 1, -2, 6, 11, 0, -7, 2, 6, 2, 44, -2], [-1193, 762, -4, 1, 2, -3, -9, -2, -5, 4, -4, -3, -17, 2, 38, 12, 22, 0, 6, 3, 10, -3, -10, -2, 7, -2, -7, 0, 5, -2, -11, -1, -1, -3, -10, 1, 2, 4, -14, -6], [-974, 755, -6, 0, 4, -4, -5, 1, 1, -2, -16, 0, -8, 0, -1, 2, 5, 0, -7, 2, 18, 3, -40, -1, 20, 2, -7, 1, 3, 1, -6, 1, 5, 2, -7, -1, 1, 2, 21, -5, 5, 1, -8, 1, 8, 1, -16, 3, 14, 1, 5, -2, 6, 3, 8, -2, 1, -6, -3, -2, 5, -2], [-1056, 791, 1, 2, 18, 1, 8, -2, 3, -3, 10, 2, 20, -5, -2, -3, 9, -2, -10, -3, -12, 4, -34, 1, -5, 2, 15, 0, -5, 1, 7, 1, -9, 3, -8, -2, 3, 2, -9, 1], [-1233, 485, -4, -2, -14, 4, 3, 5, -8, -2, -3, 4, -7, 0, 5, 3, -10, 2, 0, 3, -8, -1, 0, 4, 5, -1, 0, 2, -7, -1, -3, 3, 29, -5, 7, -8, 8, -3, 7, -7], [-809, 736, 28, 1, 20, -8, -35, -1, -13, 5, 0, 3], [-952, 689, -13, -5, -31, 6, 12, 3, -1, 3, 5, -2, -4, 2, 5, 3, 17, -6, 4, -4, 6, 0], [-934, 749, -1, -2, -12, -1, -19, 4, 8, 4, -4, 0, 13, 2, 12, -2, 3, -5], [-969, 778, -9, 2, 9, 1, -10, 1, -5, 3, 4, 1, -4, 2, 36, -4, -6, -2, 5, -1, -2, -1, -18, -2], [-750, 682, -1, -6, -5, -3, -14, -1, -3, 5, 6, 6, 17, -1], [-1096, 781, -13, -2, 8, -1, -1, -3, -18, -2, -12, 2, -1, 3, 37, 3], [-1047, 736, 1, -3, -7, -4, -17, 6, 23, 1], [-601, 458, -12, -3, -3, 5, 12, 10, 0, -7, -7, -6, 4, 0, 4, 6, 5, -1, -3, -4], [-1093, 785, -40, -2, 26, 5, 14, -3], [-822, 630, 3, -1, 0, -2, -12, -5, -6, -1, -2, 3, 5, 5, 12, 1], [-643, 498, 12, 0, 14, -6, -14, 0, -12, 6], [-1326, 532, -1, 2, 3, -1, -6, 3, -1, 6, 9, -2, -5, -3, 2, -1, 3, 1, 0, 3, 5, 2, -3, -9, -6, -1], [-933, 776, -5, -2, -25, 2, 30, 0], [-620, 465, -8, -5, -2, 3, -6, -1, -8, 5, 4, 4, 1, -6, 19, 0], [-793, 623, -5, -7, -5, 3, 4, 5, 6, -1], [-1178, 759, -8, -4, -8, 1, 16, 5, 3, 0, -3, -2], [-897, 774, -7, -2, -8, 4, 15, -2], [-1044, 772, -8, 0, -9, 5, 17, -5], [-1002, 800, 11, 1, 4, -3, -15, 2], [-808, 529, 1, -2, -14, 3, 9, 2, 4, -3], [-1311, 522, -15, 9, 8, 2, 2, -3, -4, 1, 4, -2, -4, 0, 9, -7], [-1038, 760, -6, 1, 2, 1, 17, 0, -13, -2], [-1036, 752, -13, -1, 5, 3, 8, -2], [-1044, 765, -3, 1, 7, 1, 10, -3, -14, 1], [-734, 678, -14, 2, 5, 2, 9, -4], [-1288, 527, -3, 1, 2, 3, -3, -2, 1, 4, 6, -3, -1, -4, -1, 4, -1, -3], [-795, 560, -5, -1, 8, 8, 3, -4, -3, -4, 2, 5, -3, -5, 2, 3, -4, -2], [-775, 633, -4, -2, -6, 3, 10, -1], [-791, 689, -3, 0, 7, 4, 5, 0, -9, -4]]], ["MX", "Meksyk", "Mexico", "an", 1, [[-971, 260, -8, -34, 7, -20, 13, -19, 7, 0, 7, -6, 21, 6, 9, -3, 3, 3, -2, 1, 2, 2, -3, -2, 8, 5, 5, 18, 21, 5, 11, 0, 3, -4, -10, -15, 3, -1, -4, -14, -2, 7, -9, -10, -21, -1, 0, -5, -4, -1, 10, -8, 0, -3, -13, 0, -5, -8, 0, -8, -17, 16, -10, 3, -2, -1, 3, -1, -14, -5, -16, 3, -33, 13, -9, 7, -14, 3, -16, 10, -7, 11, 5, 2, -3, 2, 3, 6, -5, 11, -21, 20, 3, 0, -5, 1, -3, 5, 3, -1, -11, 5, 3, 3, -6, -2, 3, 7, -14, 10, 0, 6, -6, 0, -11, 11, -10, 23, -18, 7, 3, -18, 19, -18, 0, -5, 10, -13, -1, 3, 3, -2, 10, -24, 4, 0, 7, -7, 0, -5, -5, -2, -3, 6, -18, 13, -1, 12, -10, 7, 1, 3, -5, -3, -14, 10, 10, 0, -3, 2, 2, 6, -16, 13, -14, 27, 24, 2, -1, -2, 38, -12, 28, 0, 0, 5, 18, 0, 15, -12, 4, -9, 11, -7, 11, 9, 9, -1, 19, -22, 4, -12, 20, -4]]], ["BZ", "Belize", "Belize", "an", 1, [[-892, 164, 0, 15, 9, 6, 2, -3, -2, -17, -7, -6, -2, 0, 0, 5]]], ["PA", "Panama", "Panama", "an", 1, [[-826, 96, 4, -6, 4, -1, -1, 3, 6, -4, 17, 8, 6, 0, 11, -5, 7, -12, -4, -4, -2, 2, -1, -5, -5, 9, 3, 3, 4, -3, -4, 5, -3, -2, -7, 7, -14, -9, 5, -7, -9, -3, -2, 7, -3, -2, -8, 6, -6, 0, -1, -3, -2, 3, 4, 6, -2, 6, 3, 1]]], ["VE", "Wenezuela", "Venezuela", "ap", 1, [[-600, 86, 2, -4, -9, -7, 4, -4, -8, -4, -3, -8, 8, -10, -10, -7, -11, -2, -2, -4, -5, 4, -6, -1, -8, 4, 6, -7, 2, -11, 6, -2, -21, -17, -1, 4, -7, -3, -6, 5, -3, 12, -7, 4, 6, 6, -6, 11, 5, 17, -18, -1, -9, 9, -19, 0, -5, 5, 2, 6, -5, 10, -6, 1, 9, 19, 11, 8, -6, -3, 4, -9, -5, -9, 4, -7, 5, 1, 2, 5, -6, 11, 14, 8, 4, -2, -5, 5, 3, 3, 4, -7, 12, -3, 3, -7, 18, 2, 12, -7, 14, 5, -6, 2, 25, 0, -11, -2, -1, -2, 4, -2, -4, 0, 4, 1, 4, -6, 0, 4, 5, -4, 1, 3, 7, -4, -3, -9, -4, 0, 16, 0]]], ["PG", "Papua-Nowa Gwinea", "Papua New Guinea", "oc", 1, [[1410, -26, 35, -12, 13, -10, 0, -7, 17, -5, 4, -7, -9, 0, 2, -8, 9, -5, 5, -11, 7, 1, -1, -5, 8, -2, -3, -1, 2, -2, 10, -2, -5, -1, 3, -3, -5, -1, -5, 4, -20, 2, -16, 20, -16, 6, 0, -3, -3, 0, -6, 4, 4, -6, -6, 1, 2, -3, -15, 0, 13, -6, -7, -5, -17, 2, 0, 65], [1524, -43, -1, -6, -3, -1, 1, -5, -6, 0, -10, -8, -14, 1, -8, 5, 1, 3, 15, -1, 2, 5, 1, -5, 7, 0, 8, 6, -2, 7, 9, -1], [1559, -66, -2, -3, -4, 2, -6, 13, 12, -12], [1531, -43, -2, -5, -6, 12, -15, 8, 0, 2, 23, -17]]], ["EG", "Egipt", "Egypt", "af", 1, [[342, 312, 7, -17, -6, -18, -11, 9, -6, 14, -3, -4, 13, -17, 15, -34, 7, -6, -3, 0, 1, -8, -4, -3, 4, 3, 13, -11, -55, 0, 0, 2, -2, -2, -62, 0, 0, 72, -3, 10, 4, 14, 22, -2, 17, -6, 21, 8, 8, -1, 3, -2, -3, 2, -1, -2, 3, -2, 1, 2, 7, -1, -2, -2, 15, 2]]], ["YE", "Jemen", "Yemen", "az", 1, [[520, 190, 11, -24, -8, -3, -1, -7, -28, -10, -7, -6, -30, -7, -6, -5, -16, -1, -6, 22, -3, 3, 7, 23, 34, -2, 5, -4, 10, 12, 8, 5, 30, 4], [545, 125, -8, -2, -4, 2, 12, 0]]], ["MR", "Mauretania", "Mauritania", "af", 1, [[-87, 273, 39, -23, -18, 0, 10, -85, 2, -2, -1, -8, -38, 0, -1, 2, 0, -3, -13, 0, -2, -3, -6, 5, -6, -9, -23, 20, -19, -2, -2, -7, 5, 23, -5, 13, 3, 8, -7, 10, -2, -4, 1, 5, 40, 0, -2, 15, 12, 7, 0, 25, 33, 0, 0, 13]]], ["KE", "Kenia", "Kenya", "af", 1, [[340, 42, 4, 4, 15, 0, 11, -2, 11, -8, 14, -2, 13, 9, 4, -4, 7, 1, -9, -12, 0, -37, 5, -8, -13, -10, -8, -19, -18, 11, 0, 5, -37, 20, 0, 11, 11, 18, -10, 23]]], ["GQ", "Gwinea Równikowa", "Equatorial Guinea", "af", 1, [[98, 23, 15, -1, 0, -12, -19, 1, 4, 12]]], ["GM", "Gambia", "The Gambia", "af", 1, [[-168, 131, 1, 4, 3, -3, 11, 3, -11, -2, -2, 3, 15, 2, 13, -4, -6, -2, -7, 4, -17, -5]]], ["HK", "Hongkong", "Hong Kong", "az", 1, [[1142, 226, 1, -3, -4, 1, 3, 2]]], ["VA", "Watykan", "Vatican City", "eu", 1, [[124, 418, 2, 0, 0, 2, -2, 0, 0, -2]]], ["WSB", "Akrotiri", "Akrotiri Sovereign Base Area", "az", 0, [[329, 345, 2, 0, 0, 2, -2, 0, 0, -2]]], ["BRT", "Bir Tawil", "Bir Tawil", "af", 0, [[332, 220, 9, 0, -5, -3, -4, 3]]], ["AQ", "Antarktyda", "Antarctica", "x", 0, [[-517, -821, 54, 2, 4, -2, -8, -3, 12, -1, 15, 1, 24, 11, 28, 4, 16, -2, 18, 5, 129, 7, -82, 3, 12, 3, -10, 0, 6, 2, -3, 1, -26, -2, -35, 3, -1, 3, 4, 4, 15, 3, -3, 2, 5, 2, 54, 11, 47, 6, 59, 3, -6, 3, 11, 4, -2, 2, 4, 2, 24, 0, 8, 5, -21, 0, 7, 1, -8, 1, 1, 2, 9, 4, 17, 0, -5, 4, 10, -1, 20, 4, 6, 6, -14, 2, -1, 2, 15, -2, 8, 5, -5, 1, 4, 1, 10, -3, 4, -5, 11, 1, 0, 4, -3, 4, 19, 1, 4, -1, -5, -6, 22, 1, 4, -2, 2, 2, 12, -2, 10, 2, 6, -5, 30, 9, 52, 4, -2, 3, 9, -3, 7, 1, -2, 2, 4, 1, 26, -7, 11, 6, -6, 1, 6, 1, 8, -3, 28, 2, -1, -4, 16, 0, 8, 3, 4, -2, -4, -3, 7, -2, 16, 1, 5, 6, 9, -3, -8, -2, 5, -1, 10, 0, 8, 4, 9, -5, 23, -1, 25, 7, 29, 3, 3, 5, -5, 6, 7, 2, 11, 0, -7, -4, 15, -2, 1, -4, 26, 0, 11, -5, -1, 2, 4, 3, 6, 1, 1, 8, 26, 4, 3, 3, 20, 1, -2, 1, 4, 2, 14, 0, 2, 1, -4, 2, 3, 1, 9, -1, -5, -1, 7, -2, -2, -1, 11, 1, -3, -2, 2, -1, 3, 3, -1, 2, 8, 3, -10, 2, 8, 2, 7, -3, -2, -2, 12, 1, -5, 2, 4, 2, -6, 1, 2, 4, 34, 5, 34, -7, -12, -1, 7, -3, -9, -3, 4, -2, 14, 4, 13, -2, -3, -1, 9, -3, 10, 2, 91, -4, 0, -3, 6, -4, -9, -3, 6, -1, -6, -1, 4, -3, -10, -1, 7, -2, -5, -1, 3, -1, -2, -1, -8, 2, -10, -6, 21, -1, -4, -6, -16, -11, -3, -8, -7, -2, 9, -2, 8, 2, -1, 4, 4, 2, 13, 0, 11, 6, -3, 1, 11, 2, -3, 1, 5, 7, 12, 4, -3, 2, 8, 4, 20, -1, 5, 1, -1, 3, 20, 4, 2, 3, 7, 1, -2, 2, 2, 2, 49, 7, -2, 2, 11, 3, 75, 6, 17, -2, 48, 3, 6, -1, -4, -1, 1, -3, 17, 4, 8, 6, 14, 0, 51, -7, -1, -2, 5, 2, 7, -4, 18, 3, -2, 4, 4, 2, 23, 3, 12, -4, -1, -3, 15, -3, -22, -7, 33, 6, 20, -3, 15, 3, -17, -4, 3, -1, 50, 8, 7, -2, 12, 5, 10, -1, -3, -3, 5, -4, 3, 2, 17, -3, 6, 8, 10, 3, 31, 0, 6, -2, -3, -2, 3, 0, 9, 4, 14, -4, 8, 2, 23, -5, 47, -2, -6, -9, 21, 3, 9, -3, -3, -3, 5, 2, -4, -3, 4, -1, 39, 1, 0, -5, 6, -1, 3, 2, 19, -1, 1, 5, 17, -8, 42, -4, 5, -3, -4, -2, 9, -1, 7, -6, -1, -2, 9, -2, -3, 7, 6, 1, 13, -5, 3, 3, 35, -3, -5, -2, 30, -7, 1, 4, 7, -5, -7, 0, -5, -4, 5, -1, 0, -3, -20, 2, 16, -3, -7, -6, -29, 4, 5, -5, 11, 0, -18, -1, -3, -1, 5, -1, -6, -2, -5, 0, -2, 5, 4, 1, -9, 0, 4, -2, 0, -4, 4, -1, -9, 1, 10, -7, -17, 0, -2, 3, -11, -5, 4, -2, -2, -2, -20, -2, 16, 0, -2, -2, 9, -2, -8, -4, 8, -2, -5, -2, 6, -2, -7, -2, 15, -4, -4, -3, 8, -1, -5, -1, 8, 0, -7, -3, 17, 2, -2, -2, 4, -2, 15, -3, -28, 1, -18, -3, -10, 4, -3, -1, 2, -2, 6, -3, -11, 2, -6, -3, 6, -3, -14, 0, 12, -1, -13, -2, 20, -1, -33, -5, 26, 0, -9, -2, 14, -2, -18, 0, 14, -1, -4, -2, 6, -1, -10, 0, 5, -1, -3, -1, 12, 0, -5, -1, 29, -7, -31, -3, 39, 2, 27, -7, 12, 0, 2, -2, -7, 0, 3, -1, -14, 1, 10, -2, 120, -10, 0, -56, -3600, 0, 0, 56, 245, -7, -21, 2, 20, 1, -108, 4, 34, 0, -22, 3, 13, 1, -42, 2, -62, 10, 47, -5, 45, 1, 5, -3, 15, 2, 39, -2, 23, 3, -16, 1, 29, 1, 31, 5, -23, 6, 10, 2, -33, 4, 96, 4, -35, 5, 10, 0, -7, 1, 6, 1, -3, 1, 28, 0, -14, 2, 19, 0, -52, 6, 6, 2, -33, 1, -15, 3, 27, 5, -34, -1, -11, 3, -3, 2, 5, 2, -1, 5, 12, -3, 11, 3, 24, -2, -4, -1, 15, 1, 24, -5, 22, 3, -12, 2, 2, 2, 33, -4, -5, 3, 8, 0, -12, 2, 11, -1, -7, 2, 5, 1, -41, 5, 14, 2, 28, -3, -11, 3, 3, 2, 37, 5, 19, -4, -7, 3, 17, 4, 33, -1, -7, 2, 2, 2, 14, 2, 15, -3, 121, 1, 29, 2, 3, 1, -5, 1, 11, 1, 2, -2, 29, 0, -2, 4, 9, 2, 2, 0, -2, -2, 8, 0, -5, -2, 1, -2, 6, 1, -12, -3, 6, 0, -3, -4, 26, 3, -4, 2, 6, 1, -6, 2, 3, 1, 15, -3, -15, -6, 3, -1, 47, -2, 48, 3, 7, -3, 23, 1, 4, 2, -21, 2, 7, 4, -16, 0, -2, 5, -12, 1, -2, 3, 41, 0, -40, 3, -5, 5, 4, 1, 9, -1, -6, -2, 7, -1, 109, -2, 19, 2, 1, 2, -2, 3, 11, -1, -5, -4, 3, -2, 27, 1, 36, -7, 9, 2, 0, 5, 10, -2, -5, 3, 2, 1, 17, -3, 0, -3, 20, 1, -3, -4, 83, 8, 13, 3, 7, 7, -8, 7, 2, 4, -14, 16, 14, -1, 6, 4, -7, 3, 5, 1, -2, 2, 3, 1, -3, 1, 6, 1, -7, 2, 8, 5, -11, 0, 1, 4, 5, 2, 0, -4, 5, 0, 0, 6, 8, 0, 0, 6, 19, 5, -3, 2, 2, 4, 8, -2, -1, 3, 8, 0, -3, 1, 2, 2, 9, -1, 6, 6, 37, 9, 5, -4, -6, 2, -7, -3, -10, -5, 3, -1, 0, -2, -12, 1, -22, -9, 5, -2, -7, -3, 4, -3, 15, 1, -5, -1, 0, -2, -17, 1, 1, -5, -12, 5, 2, -2, -5, -2, 3, -3, -8, 1, -4, -1, 3, -2, -4, -1, 4, -1, -9, -1, 3, -3, -4, -2, 4, -1, -5, -2, 10, 1, -7, -2, 5, -1, -2, -2, 12, -2, -3, 2, 14, 2, -9, -2, 6, -2, -7, -2, 15, -5, -1, -4, 6, -3, -5, -2, 10, -2, -7, -1, 1, -2, 7, 0, 4, -3, -12, -4, 10, 1, 3, -3, -16, -1, 1, -2, 16, 1, -4, -2, 5, -2, -9, 0, 3, -2, -2, 0, 8, -1, -2, -4, 9, 2, -1, -4, -7, -1, -14, 3, 5, -2, -4, 1, 4, -2, -3, 0, 2, -1, 9, -1, -3, -1, 4, 0, -3, -3, -8, 1, 7, -3, -9, 0, 13, 0, -3, -3, -14, 1, 5, -5, -6, -1, -2, 3, -6, 0, 2, -2, -10, -1, 11, -1, -14, -2, 12, -1, -69, -10, 4, -1, -3, -2, -77, 2, 22, -10, 28, -1, -14, -5, -67, 4, -8, -2, 42, -5, -3, -3, -26, -1, -35, 8, 9, -5, -10, 1, 34, -12, 1, 3, 43, -1, 0, -3, -5, -2, -31, -1, 34, -1, 9, -4, -3, -1, 8, -2, -7, -1, 30, -1, 18, 4, 8, -4, 78, -6, -35, -1, 22, -1, -28, -1, 7, -1, -5, -3, 57, 1, -24, -3, 9, -5, -3, 0, 11, 1, -8, -5, 9, -1, 15, 0, 52, 13, 26, 1], [-525, -802, 22, 7, -4, 2, 5, 5, -2, 1, 13, 6, 19, 3, 34, -4, -1, -4, -15, -2, 17, 0, 8, -7, -2, -5, -8, 0, 4, -2, -63, -6, -44, -1, -2, 3, 10, 5, 9, -1], [-715, -726, -17, 2, 30, 1, -19, 1, 12, 4, -9, -1, -5, 3, -6, -3, -10, 0, 4, -1, -6, -2, -13, 3, 2, 1, -2, 1, 32, 3, -9, 2, 3, 1, 30, -1, 0, 3, -15, 2, 17, 3, -22, 4, -1, 3, 3, 2, -6, 4, 18, 3, 21, -20, 1, -10, -3, -1, 1, -3, -8, -3, -23, -1], [-593, -802, -5, -1, 0, -2, 3, 0, -3, -2, -9, -3, -61, 7, 50, -1, 6, 1, -6, 2, 5, 1, -2, 1, 14, 2, -4, 0, 7, -1, 2, -1, -4, -2, 7, -1], [-1598, -793, 8, -5, -17, -1, -36, 6, 11, 6, 34, -6], [-955, -723, -6, -3, -25, 0, -37, 5, 22, 3, -4, -2, 18, -1, -5, 2, 7, 1, 5, -1, -4, -3, 8, 3, 2, -3, 4, 4, 6, 0, 3, -2, -9, -2, 13, 2, -7, -3, 9, 0], [-667, -784, -26, -8, -5, -3, 2, -1, -22, 1, 12, 6, 39, 5], [-1275, -735, 4, 2, 10, 0, 9, -3, -7, -2, 14, 1, 7, -4, -10, -1, -27, 7], [-1203, -739, -8, -4, -11, -1, -8, 2, 7, 3, -10, 1, 30, -1], [1693, -775, -26, -4, 2, 2, -4, 0, 4, 0, -7, 2, 5, 3, 26, -3], [-748, -729, 6, -1, -6, -3, 4, -2, -1, -1, -16, 4, 13, 3], [-749, -710, -16, 0, 25, 5, 4, -2, -13, -3], [-691, -676, 7, 8, 7, 2, -3, -3, 3, -2, -6, -3, 3, -1, -11, -1], [-661, -796, -6, -1, 12, -3, -7, -1, -16, 5, 17, 0], [-204, -744, -16, 3, 14, 5, -1, -5, 3, -3], [-755, -701, -3, 1, 4, 2, 10, -2, -11, -1], [-909, -728, 0, -3, -6, -1, 2, 3, -4, 3, 8, 0, 0, -2], [-575, -643, -7, -1, 2, 2, -5, 1, 7, 3, -1, -3, 8, -1, -4, -1], [-629, -645, -8, -4, -6, 2, 7, 4, 7, -2], [-1623, -829, 7, -1, -8, -1, -14, 3, 15, -1], [-27, -708, 6, 0, -7, -4, 1, 2, -9, 3, 9, -1], [268, -702, 0, -2, -9, 1, 9, 1]]], ["AU", "Australia", "Australia", "oc", 1, [[1315, -316, -23, -1, -19, -6, -13, 0, -18, -7, -7, -9, -35, 0, -21, -12, -19, 3, -10, 6, 0, 7, 4, -1, 3, 3, 0, 15, -6, 13, -3, 14, -16, 29, 1, 2, 1, -4, 0, 4, 2, -6, 3, 1, -4, 10, 2, -7, 2, 3, 1, -5, 2, 1, 1, 5, -9, 14, 5, 24, 3, 2, -1, -7, 2, 0, 3, 7, 22, 13, 9, -2, 14, 7, 5, -1, 15, 6, 12, 14, -1, 8, 7, 9, 7, -12, 0, 6, 3, -2, 1, 4, -5, 1, 1, 5, 3, -2, 0, 2, 10, -2, -5, 1, 3, 5, -2, -2, -1, 5, 3, 2, 5, -2, -4, 4, 6, 0, -3, 4, 5, 5, 0, -4, 1, 2, 2, -2, 2, 7, 2, -3, 2, 3, 1, -3, 3, 5, 5, -2, 8, -8, -2, -8, 5, 7, 6, -1, 1, -3, 0, 4, 5, -4, -1, 4, 4, 1, -2, -1, 0, 3, -4, 2, 5, 9, 4, 1, -2, 4, 6, 2, -1, 3, 3, -2, 4, 6, 11, -4, 4, 3, -3, 6, -7, 2, 2, 2, 32, -12, 7, 5, -2, -4, 4, 1, -1, -4, 6, 6, 4, -4, -5, -5, 0, -4, -2, 2, -4, -3, 2, -4, -6, -12, 12, -10, 23, -10, 3, -4, 12, -3, 9, 15, 2, 31, 4, 3, -4, 2, 4, 5, 2, 10, 3, 3, 4, -11, 3, -2, -1, -3, 4, -5, 3, -16, 7, 2, 8, -7, 1, -15, 4, -6, 2, 1, 3, -21, 25, -12, 1, -3, -2, -1, 8, -9, 2, -10, 3, -1, 1, 5, 5, -5, 1, 2, 1, -11, 10, -5, 14, -19, -2, -13, 6, -15, -5, -24, -6, -13, -13, -11, -4, -16, -6, -6, -2, -18, -22, -5, -10, -7, -6, 0, 2, -4, -10, 6, 1, 3, -6, -3, -2, 2, 4, 1, -2, 3, -14, -10, -10, 5, -11, 0, -16, 11, -1, 9, -8, 8, 8, -6, -7, 6, 3, -1, 1, 3, -13, -2, 5, 8, -5, 7, -4, -10, -9, -2, 2, 4, 4, 0, 1, 7, 4, 6, -1, 11, 0, -5, -6, -7, -13, -8, 1, -5, -9, 4, 4, 0, -2, 6, -6, 8, -6, 3, 0, 4, -26, 9], [1480, -432, -7, 4, -4, -8, -9, 0, 2, 3, -4, 0, -5, 7, -1, 4, 4, -1, -9, 9, 0, 7, 19, -5, 16, 4, 2, -14, -2, 3, -3, -6, 1, -7], [1315, -114, -5, -5, -6, 7, 11, -2], [1381, -358, -6, -3, -10, 2, 8, 3, 8, -2]]], ["GL", "Grenlandia", "Greenland", "an", 1, [[-409, 651, -2, -1, 7, -6, -12, -1, 10, -2, -2, -1, 3, -3, -10, 2, 8, -4, -9, 0, 5, -2, -8, 2, 5, -4, -8, 0, 4, -3, -14, 0, 10, -4, -8, 1, 7, -2, -2, -3, 4, 0, -8, -2, 6, -1, -1, -1, -7, 0, 7, -2, -8, -1, 6, -2, -10, 0, 9, 0, -8, -2, 7, -1, -7, 0, 8, -1, -5, -2, -10, 1, 10, -2, 1, -3, -11, 1, 1, 2, -5, -4, -6, 1, 7, 5, -7, -5, 6, 6, -13, -2, 6, 4, -9, -2, 9, 4, -7, -2, 3, 4, -12, -5, -13, 0, 5, 2, -7, 0, 6, 0, -4, 2, 3, 1, -5, -2, -2, 1, 3, 2, -8, 0, 8, 2, -10, 0, 7, 0, -5, 1, 3, 3, -6, -2, 6, 3, -8, -1, 3, 3, -10, 2, 4, 4, -3, 0, 5, 2, -7, -3, 3, 2, -5, 1, 5, 1, -10, 1, 8, 1, -9, 0, 7, 3, -11, 0, 7, 2, -7, 1, 16, 2, -18, 0, 16, 2, -7, 2, 4, 1, 9, -4, -5, 2, 1, 4, -6, -1, -1, 4, -3, 0, 4, -4, -16, -5, 1, 4, 9, 3, -10, -2, 2, 5, -6, 0, 9, 4, 11, 0, -8, 1, -11, -4, 0, 3, -3, -1, 1, 2, -6, 0, 16, 3, -18, -1, 22, 8, 13, 2, -12, -1, -23, -8, 4, 2, -5, 0, 0, 2, 12, 1, -11, 0, 13, 2, -18, 3, 18, 3, 19, -2, -9, -1, -3, 3, 4, 0, -27, -2, 10, 6, 26, -3, -7, 1, 10, 1, -11, -1, 7, 2, -9, 0, -2, 1, 4, 1, -12, -2, 6, 2, -21, -5, 0, 3, 8, 2, -3, 0, 11, 0, -12, 2, 32, -3, -13, 3, 4, 0, -4, 1, 6, 2, -16, -3, -10, 1, 25, 3, 2, 2, -6, -1, 2, 4, 9, -1, -5, 1, 5, 1, -2, 1, -7, -1, 9, 3, -7, 0, 7, 3, -4, 1, 4, 1, -21, 1, -23, 6, 18, 1, 22, -5, 1, 2, -8, 1, 6, 1, -7, 0, 6, 2, -12, 1, 11, 0, -13, 1, 6, 3, -10, -2, 12, 3, -16, -1, 13, 3, -16, 0, 6, 3, -7, -2, -4, 5, 2, 1, -3, 0, 5, -6, -7, -1, 2, -2, -16, -1, -4, 3, 15, 5, -9, -3, -3, 1, 9, 4, -10, 1, 14, 0, -7, 0, 5, 3, -4, 0, 3, 0, -2, 2, -9, 1, 6, 3, -10, 3, 5, 0, -8, 4, 3, 2, -12, -2, 12, 4, -26, 8, 5, 1, -2, 3, -50, 7, -20, -4, -16, 3, -3, -1, 8, -3, -19, 2, -12, 3, 16, 3, -34, 4, 50, 0, -27, 2, 29, 0, -5, 1, 5, 2, -30, -1, -11, 1, 8, 2, -12, -1, 6, 2, -12, -1, -18, 4, 6, 1, -4, 0, 3, 2, 68, 6, 10, 4, -2, 5, 12, 2, -33, -1, -4, 2, 38, 8, 9, -3, -5, 3, 2, 1, 20, -1, -2, 3, 5, 1, -7, 2, 10, 2, 40, -6, -30, 7, 51, 4, 8, -3, -2, -5, 3, -1, 6, 5, 33, -4, -15, 3, 17, 0, -17, 6, 64, -7, 5, 0, -7, 2, 5, 1, -4, 1, 2, 1, 23, -1, -34, 6, 37, 0, 4, -3, -3, 2, 3, 0, 18, -3, -5, 3, -63, 2, 32, 0, -20, 3, 27, 1, 41, -6, -5, 3, 22, 2, -20, 1, 10, 2, 54, 1, 69, -3, -78, -1, 9, -2, -31, -2, 104, 4, 4, -2, -11, -2, 20, 1, 26, -3, -26, -3, -77, -1, 17, -1, -29, -3, 82, 2, -21, -5, 3, -1, 51, 7, 3, -3, -3, -3, -26, -9, 42, 11, 7, -1, -5, -2, 24, 0, 18, 4, 39, -3, -40, -9, -54, 0, 50, -2, -37, -1, -9, -5, 12, -1, -4, -5, 7, 0, -21, -4, -2, -2, 4, 0, -12, -9, 4, -1, 7, 4, 18, -3, -18, -2, 24, -2, 2, -2, -2, -4, -20, 2, -22, -2, 9, -1, -7, -1, 9, -1, -1, -2, 20, -1, -23, -1, 27, -3, -3, 0, 3, -3, -3, -3, -27, 6, 9, -2, -11, 0, 20, -4, -19, 1, 17, -1, 1, -4, -5, 0, 21, -2, -6, -3, -25, 4, 3, -2, -7, -1, 5, 0, -5, -2, 5, -1, 2, -3, 0, 4, 15, -2, -2, -5, -18, -1, -17, 4, 18, -1, -19, 2, -4, -3, -12, 5, 10, -5, -15, -3, -11, 3, 9, -3, -13, -1, 2, -2, 11, 3, 13, -1, -23, -3, 10, 0, -4, -1, 5, 0, -2, -1, 12, 2, 7, -2, -13, -2, 6, 0, -2, -3, 10, 3, 20, -5, -6, -3, 12, 1, -6, -1, 0, -3, 7, 2, 2, -2, -4, 0, 3, -2, -6, 0, 6, 0, -2, -3, 4, -3, -9, -1, -1, 5, -1, -5, -7, 0, -8, 3, -5, 7, -22, 1, -18, 6, 13, -4, -12, -1, 31, -3, -14, -4, -11, 2, 3, -1, -8, 0, 5, -1, -3, -3, -10, -2, 27, 1, -21, -4, 11, -1, 22, 4, 31, -3, -17, -3, 3, -2, -8, 0, 3, -2, -11, -1, 1, -2, -12, -4, -31, -5, -5, 2, -4, -1, 2, -2, -15, 0, -9, 5, 5, -7, -12, -2, -3, -6, -12, -8, -11, 1, 2, -3, -14, -3, -1, 3, -1, -3, -7, 1, 7, 4, -7, 1, -2, 0, 4, -1, -3, -1, 0, -3, -5, 1, 3, -4, -15, 1, -5, -2, 4, -1, -1, -3, -10, 0], [-529, 693, -9, 0, -4, 1, 9, 2, -17, 1, 8, 2, -5, 4, 12, -1, 17, -6, -11, -3], [-445, 824, -5, -3, -27, 5, 32, -2], [-253, 707, -28, -2, 24, 6, 4, -4], [-219, 724, -9, 0, 8, -1, -5, -2, -16, 3, -4, 4, 14, 0, 12, -4], [-245, 730, -12, 2, 5, 2, 23, -2, -16, -2], [-188, 800, 15, 0, -12, -3, -9, 1, 6, 2], [-219, 727, -27, 3, 14, 1, 13, -4], [-204, 743, -16, -1, 8, 3, 8, -2], [-173, 751, -16, -1, 0, 3, 16, -2]]], ["FJ", "Fidżi", "Fiji", "oc", 1, [[1787, -180, -8, -3, -6, 3, 2, 5, 7, 2, 5, -7], [1800, -161, -5, -6, 4, 2, 0, -3, -6, 1, -6, -3, -2, 2, 15, 7]]], ["NZ", "Nowa Zelandia", "New Zealand", "oc", 1, [[1727, -433, 0, -3, 4, -3, -7, 2, -11, -6, -7, -16, 2, 0, -11, -6, -13, -1, -8, 4, -8, 0, 2, 3, -4, -2, 1, 2, -2, -1, 5, 3, -2, 0, 3, 2, -4, -1, 1, 3, 4, -2, -2, 4, 9, 4, 5, 7, 25, 12, 17, 23, 4, 0, -3, -1, 3, -2, 1, -5, 12, 3, -4, -3, 4, 1, -2, -2, 2, -4, -16, -15], [1770, -396, -10, -16, -8, -4, -6, 3, 5, 6, 1, 6, -14, 8, 8, 5, 4, 11, -4, 6, 3, 0, -4, 1, -3, 5, 2, -2, -1, 4, 2, 1, -6, 3, 2, -5, -7, 8, 3, 3, -3, -2, -7, 11, 4, 0, -2, -1, 4, -5, 1, 2, 8, -6, 2, 2, 2, -6, -2, 0, 5, -6, -2, -5, 9, -4, -1, 8, 4, -2, 1, -9, 11, -4, 9, 5, 6, -2, -7, -16, -5, 2, -4, -5]]], ["NC", "Nowa Kaledonia", "New Caledonia", "oc", 0, [[1670, -222, -6, -1, -14, 9, -10, 13, 30, -21]]], ["MG", "Madagaskar", "Madagascar", "af", 1, [[443, -204, 2, 9, -6, 20, 5, 13, 17, 5, 4, -3, -2, 4, 6, 4, 1, -3, 2, 1, -1, 2, 3, 5, 0, -4, 4, 5, 2, -2, -3, 4, 2, 3, 1, -2, -1, 7, 4, -2, 2, 4, 3, 0, 2, 6, -3, 4, 6, 5, 6, -11, 6, -24, -3, -6, -3, 6, -3, -1, 2, -13, -4, -5, 0, -9, -23, -67, -19, -7, -12, 6, -8, 27, 3, 10, 8, 9]]], ["PH", "Filipiny", "Philippines", "az", 1, [[1223, 184, -2, -7, 4, -6, -11, -18, 5, -13, 3, -1, 0, 3, 5, 2, 4, -7, 2, 4, 6, -3, -4, -2, 2, -5, 5, 0, -1, -6, -3, 3, 2, 2, -7, 0, -8, 10, 1, -8, -9, 8, -4, -4, -7, 2, 3, 9, -3, 2, -2, -4, -5, 9, -1, 10, 6, -2, 2, 23, 17, -1], [1266, 73, -3, -5, -1, 1, 0, -6, -3, 10, -2, 0, -3, -6, 3, -7, -3, -4, -1, 5, -3, -2, -8, 3, -2, 6, 2, 6, -5, 4, -3, 0, 0, -4, -8, 4, -4, -9, -3, 2, 4, 9, 6, 2, 5, 5, 4, -2, -1, -5, 7, 6, 4, -1, 0, 5, 7, 0, 0, 8, 7, -5, -1, -7, 3, -1, 2, -12], [1236, 108, -4, -9, 1, -6, -3, -3, -6, 8, 5, 3, 1, 8, 6, -1], [1257, 111, -7, 2, 0, 5, -7, 8, 10, -1, 4, -14], [1232, 115, -5, -7, -8, -4, 2, 13, -2, 2, 13, -4], [1197, 106, -25, -23, 21, 22, -1, 4, 3, -2, 0, 7, 2, -8], [1215, 127, -4, -4, -8, 12, 9, -1, 3, -7], [1253, 103, -3, 1, 0, -4, -2, 2, 0, 6, -4, 1, -1, 6, 7, -1, 3, -11], [1240, 108, -7, -14, 7, 18, 0, -4], [1246, 99, -3, -3, -5, 2, 4, 4, 4, -3], [1241, 118, -6, 4, -3, -3, 0, 7, 9, -8]]], ["LK", "Sri Lanka", "Sri Lanka", "az", 1, [[819, 71, -6, -9, -7, -3, -5, 2, -4, 21, 4, 14, 5, -2, -6, 4, 8, -5, 11, -22]]], ["CW", "Curaçao", "Curaçao", "an", 1, [[-689, 120, 2, 0, 0, 2, -2, 0, 0, -2]]], ["AW", "Aruba", "Aruba", "an", 1, [[-701, 125, 2, 0, 0, 2, -2, 0, 0, -2]]], ["BS", "Bahamy", "The Bahamas", "an", 1, [[-784, 247, 4, 5, 3, -7, -3, -2, -4, 4]]], ["TC", "Turks i Caicos", "Turks and Caicos Islands", "an", 0, [[-719, 217, 2, 0, 0, 2, -2, 0, 0, -2]]], ["TW", "Republika Chińska", "Taiwan", "az", 1, [[1219, 250, -12, -31, -6, 11, 1, 8, 9, 13, 5, 2, 3, -3]]], ["JP", "Japonia", "Japan", "az", 1, [[1334, 344, -11, -1, -3, -5, -3, 3, -8, -2, 0, 5, 5, 0, 17, 12, 30, 1, -1, 3, 7, 7, 0, 7, 6, 1, -4, -4, 4, -3, 21, 13, 6, 14, -3, 5, 3, 2, -1, 4, 4, 2, 0, 5, 4, -4, 4, 0, 1, 4, -4, -2, 1, 4, 6, -1, -1, -7, 7, -12, -6, -8, 0, -4, -5, -1, 0, -11, -4, -8, 3, -6, -5, -5, -6, -2, 3, 6, -3, 1, -1, -6, -5, 2, -4, -7, 0, 5, -6, -5, -12, 0, 3, 1, -4, 0, -1, 4, -3, -4, 4, -4, -6, -1, -5, -8, -7, 5, 3, 8, -9, 1, -11, -4], [1458, 434, -19, -6, -7, -9, -14, 7, -8, -3, -5, 3, -2, -3, 9, -5, -5, 0, -5, -4, -4, 9, 7, 7, -1, 3, 10, 0, 4, 13, -2, 7, 3, 2, 18, -14, 10, -2, 6, 4, -2, -5, 2, -5, 5, 1], [1317, 325, -4, -11, -6, -4, 1, 7, -2, -5, -5, 2, 5, 14, -4, 4, -1, -3, 3, -2, -7, -1, 0, 5, 3, -3, -4, 6, 14, 6, 1, -4, 6, 1, -2, -4, 6, -4, -4, -4], [1347, 338, -5, -6, -5, 3, -4, -1, -3, -7, -6, 3, 0, 4, -4, -1, 9, 8, 6, -1, 4, 4, 7, -2, 1, -4]]], ["PM", "Saint-Pierre i Miquelon", "Saint Pierre and Miquelon", "an", 0, [[-564, 468, 2, 0, 0, 2, -2, 0, 0, -2]]], ["IS", "Islandia", "Iceland", "eu", 1, [[-146, 664, -6, -3, 6, -1, -2, -3, 5, 1, -3, -3, 4, 2, 6, -2, -4, -2, 4, 0, -4, -1, 5, 0, -1, -2, -6, 0, 5, -1, -4, 0, 3, -1, -7, 0, 2, -1, -6, -4, -6, 1, 1, -1, -14, -5, -2, 1, -7, -1, -3, -3, -7, -1, -15, 1, -4, 2, 3, 0, -1, 1, -2, -1, -4, 2, -17, -1, 0, 3, 7, 0, 3, 1, -2, 0, 1, 1, 4, 1, -7, -1, 6, 4, -7, -2, -2, 2, 2, 0, -2, 0, 0, 1, -14, -1, -3, 2, 23, 1, 0, 2, -8, 0, 9, 3, -6, -1, -1, 1, 3, 1, -4, 0, -14, -2, -6, 1, 2, 1, 5, -1, -3, 3, 8, -1, -2, 0, 3, 1, -7, 1, 7, -1, -6, 2, 4, 0, -3, 1, 3, 0, -2, 0, 1, 1, 11, -4, 0, 3, -6, 1, 6, 1, -7, 0, 1, 2, 6, 0, 11, -5, -3, 0, 3, -1, -2, -1, 2, -1, -5, 1, 5, -2, -2, -2, 3, 0, 1, -2, 2, 4, 2, 1, 2, -2, 2, 2, -1, 4, 3, 0, 6, -4, 1, 4, 6, 1, 7, -6, -2, 6, 8, -3, 4, 3, 7, -1, -1, 4, 5, 0, 6, -4, 8, 3]]], ["PN", "Pitcairn", "Pitcairn Islands", "oc", 0, [[-1284, -244, 2, 0, 0, 2, -2, 0, 0, -2]]], ["PF", "Polinezja Francuska", "French Polynesia", "oc", 0, [[-1493, -178, 2, 0, 0, 2, -2, 0, 0, -2]]], ["TF", "Francuskie Terytoria Południowe i Antarktyczne", "French Southern and Antarctic Lands", "af", 0, [[705, -492, 0, -2, -8, 0, 5, -3, -14, 0, 2, 10, 0, -4, 6, 1, -2, -3, 11, 1]]], ["SC", "Seszele", "Seychelles", "af", 1, [[553, -48, 2, 0, 0, 2, -2, 0, 0, -2]]], ["KI", "Kiribati", "Kiribati", "oc", 1, [[-1573, 17, 2, 0, 0, 2, -2, 0, 0, -2]]], ["MH", "Wyspy Marshalla", "Marshall Islands", "oc", 1, [[1713, 70, 2, 0, 0, 2, -2, 0, 0, -2]]], ["TT", "Trynidad i Tobago", "Trinidad and Tobago", "an", 1, [[-610, 107, 0, -6, -9, 0, 4, 2, -2, 4, 7, 0]]], ["GD", "Grenada", "Grenada", "an", 1, [[-617, 121, 2, 0, 0, 2, -2, 0, 0, -2]]], ["VC", "Saint Vincent i Grenadyny", "Saint Vincent and the Grenadines", "an", 1, [[-613, 130, 2, 0, 0, 2, -2, 0, 0, -2]]], ["BB", "Barbados", "Barbados", "an", 1, [[-595, 131, 2, 0, 0, 2, -2, 0, 0, -2]]], ["LC", "Saint Lucia", "Saint Lucia", "an", 1, [[-610, 139, 2, 0, 0, 2, -2, 0, 0, -2]]], ["DM", "Dominika", "Dominica", "an", 1, [[-615, 151, 2, 0, 0, 2, -2, 0, 0, -2]]], ["UM", "Dalekie Wyspy Mniejsze Stanów Zjednoczonych", "United States Minor Outlying Islands", "an", 0, [[-1622, 58, 2, 0, 0, 2, -2, 0, 0, -2]]], ["MS", "Montserrat", "Montserrat", "an", 0, [[-622, 166, 2, 0, 0, 2, -2, 0, 0, -2]]], ["AG", "Antigua i Barbuda", "Antigua and Barbuda", "an", 1, [[-620, 169, 2, 0, 0, 2, -2, 0, 0, -2]]], ["KN", "Saint Kitts i Nevis", "Saint Kitts and Nevis", "an", 1, [[-628, 172, 2, 0, 0, 2, -2, 0, 0, -2]]], ["VI", "Wyspy Dziewicze Stanów Zjednoczonych", "United States Virgin Islands", "an", 0, [[-647, 177, 2, 0, 0, 2, -2, 0, 0, -2]]], ["BL", "Saint-Barthélemy", "Saint Barthélemy", "an", 0, [[-629, 178, 2, 0, 0, 2, -2, 0, 0, -2]]], ["PR", "Portoryko", "Puerto Rico", "an", 0, [[-656, 183, -3, -3, -13, -1, -1, 5, 17, -1]]], ["AI", "Anguilla", "Anguilla", "an", 0, [[-631, 182, 2, 0, 0, 2, -2, 0, 0, -2]]], ["VG", "Brytyjskie Wyspy Dziewicze", "British Virgin Islands", "an", 0, [[-647, 183, 2, 0, 0, 2, -2, 0, 0, -2]]], ["JM", "Jamajka", "Jamaica", "an", 1, [[-763, 180, -9, -3, -12, 6, 11, 2, 10, -5]]], ["KY", "Kajmany", "Cayman Islands", "an", 0, [[-812, 193, 2, 0, 0, 2, -2, 0, 0, -2]]], ["BM", "Bermudy", "Bermuda", "an", 0, [[-648, 323, 2, 0, 0, 2, -2, 0, 0, -2]]], ["HM", "Wyspy Heard i McDonalda", "Heard Island and McDonald Islands", "af", 0, [[736, -532, 2, 0, 0, 2, -2, 0, 0, -2]]], ["SH", "Wyspa Świętej Heleny", "Saint Helena", "af", 0, [[-58, -160, 2, 0, 0, 2, -2, 0, 0, -2]]], ["MU", "Mauritius", "Mauritius", "af", 1, [[578, -202, -5, -2, 3, 4, 2, -2]]], ["KM", "Komory", "Comoros", "af", 1, [[435, -118, -3, 0, 1, 4, 2, -4]]], ["ST", "Wyspy Świętego Tomasza i Książęca", "São Tomé and Príncipe", "af", 1, [[66, 3, 2, 0, 0, 2, -2, 0, 0, -2]]], ["CV", "Republika Zielonego Przylądka", "Cape Verde", "af", 1, [[-235, 150, -2, 0, -1, 3, 3, -3]]], ["MT", "Malta", "Malta", "eu", 1, [[144, 358, 2, 0, 0, 2, -2, 0, 0, -2]]], ["JE", "Jersey", "Jersey", "eu", 1, [[-22, 492, 2, 0, 0, 2, -2, 0, 0, -2]]], ["GG", "Guernsey", "Guernsey", "eu", 1, [[-27, 494, 2, 0, 0, 2, -2, 0, 0, -2]]], ["IM", "Wyspa Man", "Isle of Man", "eu", 1, [[-46, 541, -2, 0, 1, 1, 3, 2, -2, -3]]], ["AX", "Wyspy Alandzkie", "Åland", "eu", 1, [[202, 602, -2, 1, -1, -3, -3, 3, 2, -1, 1, 2, 3, -2]]], ["FO", "Wyspy Owcze", "Faroe Islands", "eu", 0, [[-72, 622, 1, 1, 4, -4, -5, 3]]], ["AU", "Australijskie Terytorium Oceanu Indyjskiego", "Australian Indian Ocean Territories", "az", 0, [[1056, -105, 2, 0, 0, 2, -2, 0, 0, -2]]], ["IO", "Brytyjskie Terytorium Oceanu Indyjskiego", "British Indian Ocean Territory", "af", 0, [[724, -75, 2, 0, 0, 2, -2, 0, 0, -2]]], ["SG", "Singapur", "Singapore", "az", 1, [[1039, 13, 2, 0, 0, 2, -2, 0, 0, -2]]], ["NF", "Norfolk", "Norfolk Island", "oc", 0, [[1679, -291, 2, 0, 0, 2, -2, 0, 0, -2]]], ["CK", "Wyspy Cooka", "Cook Islands", "oc", 0, [[-1599, -213, 2, 0, 0, 2, -2, 0, 0, -2]]], ["TO", "Tonga", "Tonga", "oc", 1, [[-1752, -212, 2, 0, 0, 2, -2, 0, 0, -2]]], ["WF", "Wallis i Futuna", "Wallis and Futuna", "oc", 0, [[-1763, -133, 2, 0, 0, 2, -2, 0, 0, -2]]], ["WS", "Samoa", "Samoa", "oc", 1, [[-1722, -136, -3, -2, -3, 3, 6, -1]]], ["SB", "Wyspy Salomona", "Solomon Islands", "oc", 1, [[1608, -98, -10, 0, -2, 5, 8, -1, 4, -4], [1624, -108, -6, 1, -5, 5, 11, -6]]], ["TV", "Tuvalu", "Tuvalu", "oc", 1, [[1791, -86, 2, 0, 0, 2, -2, 0, 0, -2]]], ["MV", "Malediwy", "Maldives", "az", 1, [[734, 41, 2, 0, 0, 2, -2, 0, 0, -2]]], ["NR", "Nauru", "Nauru", "oc", 1, [[1668, -6, 2, 0, 0, 2, -2, 0, 0, -2]]], ["FM", "Mikronezja", "Federated States of Micronesia", "oc", 1, [[1582, 68, 2, 0, 0, 2, -2, 0, 0, -2]]], ["GS", "Georgia Południowa i Sandwich Południowy", "South Georgia and the South Sandwich Islands", "an", 0, [[-359, -547, -2, -2, -11, 8, -8, 1, 13, -1, 8, -6]]], ["FK", "Falklandy", "Falkland Islands", "ap", 0, [[-578, -517, -11, -1, 3, -3, -7, 1, 3, -2, -5, 1, 2, -2, -4, 2, 7, 3, 0, 6, 6, -1, 2, -4, -1, 3, 4, 0, 1, -1, -3, 0, 3, -2], [-596, -517, -10, -5, -4, 2, 8, 2, -4, 1, 5, 0, -5, 3, 13, 0, -3, -3]]], ["VU", "Vanuatu", "Vanuatu", "oc", 1, [[1671, -155, -3, -1, -2, 10, 2, -6, 3, 3, 0, -6]]], ["NU", "Niue", "Niue", "oc", 0, [[-1700, -191, 2, 0, 0, 2, -2, 0, 0, -2]]], ["AS", "Samoa Amerykańskie", "American Samoa", "oc", 0, [[-1707, -144, 2, 0, 0, 2, -2, 0, 0, -2]]], ["PW", "Palau", "Palau", "oc", 1, [[1345, 76, 2, 0, 0, 2, -2, 0, 0, -2]]], ["GU", "Guam", "Guam", "oc", 0, [[1448, 135, 2, 0, 0, 2, -2, 0, 0, -2]]], ["MP", "Mariany Północne", "Northern Mariana Islands", "oc", 0, [[1457, 152, 2, 0, 0, 2, -2, 0, 0, -2]]], ["BH", "Bahrajn", "Bahrain", "az", 1, [[505, 261, 2, 0, 0, 2, -2, 0, 0, -2]]], ["AU", "Wyspy Morza Koralowego", "Coral Sea Islands", "oc", 0, [[1543, -211, 2, 0, 0, 2, -2, 0, 0, -2]]], ["PGA", "Wake", "Wake Island", "az", 0, [[1157, 106, 2, 0, 0, 2, -2, 0, 0, -2]]], ["FR", "Wyspa Clippertona", "Clipperton Island", "an", 0, [[-1093, 102, 2, 0, 0, 2, -2, 0, 0, -2]]], ["MO", "Makau", "Macau", "az", 1, [[1135, 221, 2, 0, 0, 2, -2, 0, 0, -2]]], ["AU", "Wyspy Ashmore i Cartiera", "Ashmore and Cartier Islands", "oc", 0, [[1235, -125, 2, 0, 0, 2, -2, 0, 0, -2]]], ["SCR", "Huangyan Dao", "Scarborough Shoal", "az", 0, [[1177, 151, 2, 0, 0, 2, -2, 0, 0, -2]]]];
const WOJ = [["PL-DS", "dolnośląskie", "Lower Silesian Voivodeship", [[1511, 5098, -11, 4, -4, -3, 4, -3, -2, -10, -17, 0, 15, 20, 6, 18, 0, 3, -6, 6, -1, 7, 18, 6, 12, -4, 8, 8, 7, 2, 14, -5, 7, 1, 12, 9, 9, 12, 9, 4, 3, 4, 16, -2, 2, -2, 1, -3, 5, -4, 8, 1, 11, 8, 13, 0, 11, -4, 2, -5, 5, -5, 15, -7, 11, -3, 21, 3, 4, 5, 4, 0, 23, -1, 10, -4, -3, -6, -3, -3, 2, -8, 12, 0, 8, -3, -3, -4, 2, -15, -16, -4, -9, -17, -8, -5, -12, -13, -13, -18, -11, -3, -8, -13, -7, 0, 6, -10, 6, -4, 2, -7, -5, 2, 0, -2, -14, -2, -12, -10, -4, 0, -8, 4, -4, 8, -10, 9, -7, 2, -3, 5, -8, -1, -3, 4, -3, 1, -1, 1, 3, 2, -1, 1, 8, 4, 6, 0, 4, 3, 0, 4, 4, 1, -10, 7, -10, 2, -5, -4, -9, 3, -11, -5, 2, 4, -3, 4, -12, 0, -6, 6, -11, -1, -24, 7, -8, -2, -2, 5, -7, 5, -2, 3, 2, 4, -2, 2, -8, 1, -3, 3, -3, -3]]], ["PL-KP", "kujawsko-pomorskie", "Kuyavian-Pomeranian Voivodeship", [[1975, 5309, -10, -3, 1, -7, -1, -6, -6, 2, -8, -6, -5, 1, 1, -8, -3, -3, 6, -9, 0, -3, -5, -1, -9, -15, 0, -4, 2, -3, -7, -7, -1, -4, -10, -3, -13, 0, -3, -2, -9, 4, -18, -3, -3, 4, -19, 10, -6, 1, -7, -1, -3, 5, -4, 1, -9, -5, -10, 1, -6, 4, -11, 2, -10, 6, -22, 5, -5, 5, -10, -2, -7, 7, 0, 2, 7, 3, 2, 7, -5, 6, -16, 6, 5, 6, 1, 6, -4, 8, 9, 5, -5, 6, -8, 4, -1, 3, 13, 10, 8, 12, 17, -2, 7, 2, 1, 5, 10, 3, 6, 6, 13, -2, 21, 1, 6, -4, 18, -1, 8, -3, 10, 2, 8, 0, 20, -9, 17, 2, 16, -20, 39, -10, 5, -8, 2, -9]]], ["PL-LU", "lubelskie", "Lublin Voivodeship", [[2318, 5229, 1, -2, 0, -3, 2, -1, 19, -3, -1, -2, 10, 0, 2, -6, 7, 0, 6, -4, 4, -9, -5, -4, -1, -7, -3, -4, 4, -3, -7, -6, -1, -6, 1, -2, -3, -1, 1, -7, 3, -3, -1, 0, 4, -3, 1, -3, 5, -2, -1, -3, 5, -5, -2, -1, 0, -2, -5, -3, 1, -4, 5, -1, 5, -7, 12, -7, 1, -1, -2, -2, 5, -6, 1, -5, 5, -3, 2, -4, 16, -8, -1, -2, -14, 0, -3, -3, 1, -3, 6, -1, -2, -3, 2, -1, 5, -2, -1, -2, 4, -6, -2, -3, 2, -6, -10, -5, -3, -9, -27, -2, -3, -1, -2, -4, -20, 9, -7, 1, -8, -1, -15, -10, -8, -1, -22, 1, -14, 2, -1, 2, 5, 1, -3, 1, -14, -2, -3, 1, -3, 5, 4, 4, 9, 2, -5, 9, -16, 5, -23, 4, -2, 2, 6, 8, -10, 4, -11, -3, -7, 0, -14, 6, -4, 10, 1, 6, -2, 4, 3, 1, -5, 11, 3, 10, 4, 2, 1, 8, -4, 3, 0, 2, 5, 4, 0, 4, -3, 0, 2, 2, -3, 6, -12, 1, -5, 4, 1, 3, 14, -1, 10, 3, 0, 2, -5, 5, 10, 5, -6, 7, -5, 11, 15, 4, 33, 1, 13, 6, 15, -1, 10, 8, 16, -5, 4, 1, 19, 19, 9, 0]]], ["PL-LB", "lubuskie", "Lubusz Voivodeship", [[1495, 5140, 1, 4, -3, 2, -22, 7, 0, 4, 3, 4, -1, 5, -8, 6, -2, 5, -4, 3, 1, 4, 9, 7, 1, 8, 6, 9, -7, 4, 2, 12, -13, 5, 1, 2, -4, 7, -1, 4, 9, 8, -2, 2, 3, 6, -3, 2, 2, 5, 2, 2, 14, 2, 14, 15, 10, 4, 22, -3, 10, 8, -5, 2, 23, 4, 20, 0, 20, 12, 10, -1, 3, -5, -4, -10, 0, -6, -10, -8, 4, -2, 2, -5, -3, -2, -12, -3, 0, -10, 5, -13, 0, -3, -4, -1, 6, -7, 0, -6, -5, -12, 1, -7, 10, -5, 8, -8, 7, 0, -1, -8, 1, -3, 9, -2, 7, 3, 7, -5, 3, -7, -11, -8, -8, -1, -5, 4, -1, 3, -2, 2, -16, 2, -3, -4, -9, -4, -9, -12, -12, -9, -7, -1, -14, 5, -7, -2, -8, -8, -12, 4, -18, -6]]], ["PL-MZ", "mazowieckie", "Masovian Voivodeship", [[2152, 5344, 6, -10, 2, -12, 6, -8, 3, -4, 16, -5, -2, -4, 9, -6, 6, -9, 7, -2, 7, 1, 5, 3, 5, -2, -1, -6, 5, -3, 12, 2, 3, -19, 11, -7, 0, -5, 2, -1, 0, -4, 2, -3, 8, -2, 31, -1, 3, -4, 3, 1, 4, -3, -1, -2, 5, 0, -19, -19, -4, -1, -16, 5, -10, -8, -15, 1, -13, -6, -33, -1, -15, -4, 5, -11, 6, -7, -10, -5, 5, -5, 0, -2, -10, -3, -14, 1, -1, -3, 5, -4, 12, -1, 3, -6, -2, -2, 3, 0, 0, -4, -5, -4, 0, -2, 4, -3, -1, -8, -4, -2, -3, -10, 5, -9, -32, -5, -25, 4, -7, 3, -4, 8, -3, 1, -10, -6, -14, -1, -12, 2, -7, 5, -16, 6, -3, 5, -6, 1, 1, 6, 7, 3, 1, 6, -5, 2, -5, 13, 3, 5, 21, -2, 1, 4, -7, 9, 1, 5, -13, 8, -6, 2, -15, 0, 0, 3, -6, 7, 3, 1, 1, 5, -15, 4, -4, 9, -9, 3, -5, 5, -28, -5, -9, 5, -16, 2, -9, 4, 1, 4, 7, 7, -2, 3, 0, 4, 9, 15, 5, 1, 0, 3, -6, 9, 3, 3, -1, 8, 5, -1, 8, 6, 6, -2, 1, 6, -1, 7, 13, 4, 6, 4, 4, 1, 4, -2, 32, -3, 8, 1, 10, 7, 7, 1, 21, 9, 40, 5, 7, 5, 14, 0, 9, 6, 12, 0]]], ["PL-MA", "małopolskie", "Lesser Poland Voivodeship", [[1971, 4939, -8, 1, 0, 4, -7, 1, -5, 11, -10, 8, 3, 7, -14, 4, -4, 5, -5, 2, -3, 3, 0, 3, -7, 4, 6, 8, 24, 18, -10, 7, 3, 2, 6, -1, 10, 10, 8, -2, 12, 5, 14, 0, 13, 5, -1, 4, 9, 0, 23, -8, 15, -20, 7, -2, 13, -1, 15, 13, 4, -3, 14, 4, 9, 1, 7, 3, 6, -1, 7, 6, 5, 1, -2, -8, -6, -9, 2, -21, -1, -8, 4, -4, 6, -2, 2, -3, -12, -7, 14, -5, 6, -4, 3, -7, 2, -14, 3, -7, -8, -1, -17, 4, -7, -5, -7, 2, -5, 0, -4, -2, 4, -2, 0, -2, -5, -1, -10, -6, -14, 4, -9, 7, -8, 0, -7, -3, -10, 3, -2, -2, -10, 1, -4, -5, -14, -3, -9, -14, -11, 6, -11, -4, -7, 0, -1, 3, 6, 5, -3, 2, -1, 10, -6, 0]]], ["PL-OP", "opolskie", "Opole Voivodeship", [[1696, 5041, -1, 2, 7, 12, 11, 3, 13, 18, 12, 13, 8, 5, 4, 8, 8, 11, 17, 2, 3, -1, 2, -5, 5, -2, 7, 0, 23, 7, 5, -4, 23, -4, 7, 0, 3, 2, 13, -8, -6, -11, 2, -4, -1, -3, -7, -4, -7, -13, 2, -4, 9, -6, 1, -4, -18, 0, 0, -6, -4, -1, -1, -2, 1, -13, -1, -8, -15, -6, -13, -1, -6, -10, -2, 1, 3, -5, -19, -3, -8, 6, -4, 5, 1, 1, -10, 2, -5, 4, 1, 1, 15, 4, 1, 2, -3, 3, 1, 4, -2, 2, -3, 0, -5, -5, -16, 1, -4, -3, -4, 3, -5, -1, -2, 5, 2, 0, -13, 3, -2, 4, -23, 3]]], ["PL-PK", "podkarpackie", "Podkarpackie Voivodeship", [[2167, 4940, -7, 3, -9, -1, -3, 7, -2, 14, -3, 7, -6, 4, -14, 5, 12, 7, -2, 3, -6, 2, -4, 4, 1, 8, -2, 21, 6, 9, 2, 8, 6, 4, 7, 0, 2, 2, -1, 2, 17, 4, 13, 14, 7, 2, 3, 5, 0, 9, 14, -6, 7, 0, 7, 3, 8, -1, 6, -3, -6, -8, 2, -2, 23, -4, 16, -5, 5, -9, -9, -2, -4, -4, 3, -5, 3, -1, 14, 2, 3, -1, -5, -1, 1, -2, 14, -2, 22, -1, 8, 1, 15, 10, 8, 1, 7, -1, 20, -9, -56, -37, -27, -26, -6, -3, -13, -14, 4, -11, 4, -4, 2, -10, -6, -12, 3, 1, 14, -9, -1, -4, 3, -3, -1, -2, -10, 5, -12, 0, -8, 5, -2, -2, -15, 2, -5, 4, -12, 1, -2, 3, -16, 3, -3, 1, -2, 7, -6, 5, -11, 5, -6, -3, -7, 5, -2, 0]]], ["PL-PD", "podlaskie", "Podlaskie Voivodeship", [[2284, 5440, 12, -2, 3, -3, 5, -1, -1, -3, 2, -2, 7, 1, 20, -6, 13, -9, 5, -11, -4, -6, 3, -3, 0, -4, 4, -13, 3, -4, 3, -13, 21, -37, 9, -9, -3, -8, 5, -6, 1, -6, -2, -3, 2, -18, -1, -4, -17, -9, -17, -2, -18, -8, -18, -16, -4, -7, -13, 1, 1, 2, -4, 3, -3, -1, -3, 4, -31, 1, -8, 2, -2, 3, 0, 4, -2, 1, 0, 5, -11, 7, -3, 19, -12, -2, -5, 3, 1, 6, -5, 2, -5, -3, -7, -1, -7, 2, -6, 9, -9, 6, 2, 4, -16, 5, -3, 4, -6, 8, -2, 12, -6, 10, 8, 2, 14, 0, 20, 4, 17, 7, 10, 7, 33, 13, 8, 11, 0, 4, -15, 12, -2, 6, -10, 8, 9, 8, 23, 2, 6, 2, 6, 4, 2, 5, 3, 1]]], ["PL-PM", "pomorskie", "Pomeranian Voivodeship", [[1961, 5446, 15, -3, -2, 0, 1, -2, -4, -2, -25, -8, -9, -8, 2, 5, -12, 0, -2, -1, -1, -4, 6, -8, -9, -8, 2, -6, 3, -3, 13, -4, -2, -4, 18, -2, 0, -3, -6, -8, -14, -1, -7, -4, -15, -16, -17, -2, -20, 9, -8, 0, -10, -2, -8, 3, -18, 1, -6, 4, -21, -1, -13, 2, -6, -6, -10, -3, -1, -5, -7, -2, -17, 2, -8, -12, -3, -1, -10, 5, -20, 1, -6, 2, -9, 8, -2, 11, 7, 5, -5, 7, 11, 1, -11, 10, -7, 4, -1, 11, -6, 11, 16, 3, -4, 6, 5, 6, -1, 5, -18, 19, 15, 3, 10, 6, 30, 8, 55, 7, 43, 2, 43, -15, 7, -6, 2, -3, -2, 0, -11, 10, -25, 9, -3, -1, -1, -3, -1, -2, 6, -4, 1, -5, 4, 1, 0, -2, 5, -8, 0, -10, 15, -7, 28, -4, 38, 4, 15, 3, 8, 5]]], ["PL-WN", "warmińsko-mazurskie", "Warmian-Masurian Voivodeship", [[2277, 5436, 4, 3, -2, -5, -6, -4, -6, -2, -23, -2, -9, -8, 10, -8, 2, -6, 15, -12, 0, -4, -8, -11, -5, -3, -28, -10, -10, -7, -17, -7, -20, -4, -14, 0, -20, -2, -9, -6, -14, 0, -7, -5, -40, -5, -21, -9, -7, -1, -10, -7, -8, -1, -32, 3, -4, 2, -13, -6, -2, 9, -5, 8, -39, 10, -16, 20, 15, 16, 7, 4, 14, 1, 6, 8, 0, 3, -18, 2, 2, 4, -13, 4, -3, 3, -2, 6, 9, 8, -6, 8, 1, 4, 2, 1, 12, 0, -2, -5, 9, 8, 25, 8, 4, 2, -1, 2, 296, -9, 7, 2]]], ["PL-WP", "wielkopolskie", "Greater Poland Voivodeship", [[1904, 5228, 0, -3, 4, -4, -16, -6, -2, -9, -5, -4, -14, -1, -2, -7, 3, -9, -5, -6, -16, 1, -8, -4, -7, -13, 1, -18, -3, -4, -5, -3, -5, 2, -5, -1, -5, -6, -7, -1, -1, -5, 7, -6, 2, -7, -23, -7, -7, 0, -5, 2, -2, 5, -7, 1, -2, 15, 3, 4, -8, 3, -12, 0, -2, 8, 3, 3, 3, 6, -21, 5, -16, 0, -4, -5, -21, -3, -11, 3, -15, 7, -5, 5, -2, 5, -15, 5, -9, -1, -3, 7, -7, 5, -7, -3, -9, 2, -1, 3, 1, 8, -7, 0, -8, 8, -10, 5, -1, 7, 5, 12, 0, 6, -6, 7, 4, 1, 0, 3, -5, 13, 0, 6, 1, 5, 11, 2, 3, 2, -2, 5, -4, 2, 10, 8, 2, 12, 12, -4, 12, 2, 10, 6, 8, 7, 24, 9, 6, 4, -1, 3, -20, 9, -2, 7, 2, 2, 22, 0, 7, 13, 7, 1, 4, -1, 9, -8, 6, -2, 20, -1, 10, -5, -10, -9, 1, -3, 8, -4, 5, -6, -9, -5, 4, -8, -1, -6, -5, -6, 16, -6, 5, -6, -2, -7, -7, -3, 0, -2, 7, -7, 10, 2, 5, -5, 22, -5, 10, -6, 11, -2, 6, -4, 10, -1, 9, 5, 4, -1, 3, -5, 7, 1, 6, -1, 19, -10, 3, -4, 18, 3, 9, -4]]], ["PL-ZP", "zachodniopomorskie", "West Pomeranian Voivodeship", [[1461, 5260, -18, 9, -5, 5, -26, 11, 4, 5, -2, 6, 20, 9, 5, 8, -1, 6, 6, 6, -4, 3, -4, 16, -6, 9, 0, 7, -4, 6, 0, 4, 4, 1, -1, 3, 12, -6, 12, -2, 6, -6, 3, 4, 0, 1, -4, 1, -4, 4, 4, 7, 4, 0, 1, 8, -4, -4, -2, 1, 2, 2, -1, 1, -14, 2, -1, 1, 0, 3, -7, -3, 6, -1, -1, -3, -9, -2, -12, 6, -2, 3, 3, 3, 20, -2, 37, 11, 89, 17, 19, 5, 27, 3, -6, -2, 11, 0, -1, 2, 5, 0, 0, 2, -8, -1, 14, 7, -5, -4, 9, 3, 2, 1, -2, 1, -4, -1, 4, 4, 12, 9, 0, -2, 3, 1, 0, 2, -2, -1, 2, 2, 10, 5, 22, 2, 18, -19, 1, -5, -5, -6, 4, -6, -16, -3, 6, -11, 1, -11, 7, -4, 11, -10, -11, -1, 5, -7, -7, -5, 2, -11, -11, 0, -7, -13, -22, 0, -2, -2, 2, -7, 20, -9, 1, -3, -6, -4, -24, -9, -8, -7, -16, -7, -6, -1, -12, 4, 2, 4, -3, 5, -10, 1, -20, -12, -20, 0, -23, -4, 5, -2, -10, -8, -22, 3, -10, -4, -14, -15, -14, -2, -4, -7]]], ["PL-LD", "łódzkie", "Łódź Voivodeship", [[1930, 5233, 9, -4, 16, -2, 9, -5, 28, 5, 5, -5, 9, -3, 4, -9, 15, -4, -1, -5, -3, -1, 6, -7, 0, -3, 15, 0, 6, -2, 13, -8, -1, -5, 7, -9, -1, -4, -21, 2, -3, -5, 5, -13, 5, -2, -1, -6, -7, -3, -1, -6, -6, -7, -10, -2, -7, -4, -17, -1, -5, -8, 7, -6, 0, -6, -2, -2, -13, 6, -4, 0, -2, -13, -9, -6, -11, 4, -13, 0, -16, 13, -24, 0, -20, 7, -6, -3, -19, -1, -13, 8, -3, -2, -7, 0, -26, 5, -4, 10, -5, 3, -3, 6, 2, 2, 7, 1, 5, 6, 5, 1, 5, -2, 5, 3, 3, 4, -1, 18, 7, 13, 8, 4, 15, -1, 6, 6, -3, 9, 2, 7, 14, 1, 5, 4, 2, 9, 16, 6, -4, 4, 2, 5, 14, 0, 10, 3]]], ["PL-SL", "śląskie", "Silesian Voivodeship", [[1945, 4960, -11, -7, -11, -2, -6, -11, -21, -1, 0, 10, -13, 2, -4, 16, -6, 0, -11, 4, -5, 9, 0, 3, 2, 2, -2, 1, -1, 5, -8, -1, -11, 3, -8, -2, -3, 4, -16, 4, -1, 3, -7, 2, 6, 10, 13, 1, 15, 6, 1, 8, -1, 13, 1, 2, 4, 1, 0, 6, 18, 0, -1, 4, -9, 6, -2, 4, 7, 13, 7, 4, 1, 3, -2, 4, 6, 11, 19, 1, 6, 3, 20, -7, 24, 0, 16, -13, 13, 0, 21, -5, 0, -3, -7, -1, -4, -4, 14, -6, 7, -7, -4, -1, -8, -6, 13, -3, 1, -4, -13, -5, -14, 0, -9, -5, -11, 2, -10, -10, -6, 1, -3, -2, 10, -7, -24, -18, -6, -8, 7, -4, 0, -3, 3, -3, 5, -2, 4, -5, 14, -4, -3, -7, 4, -4]]], ["PL-SK", "świętokrzyskie", "Świętokrzyskie Voivodeship", [[2043, 5129, 6, -1, 3, -5, 16, -6, 7, -5, 12, -2, 14, 1, 10, 6, 3, -1, 4, -8, 7, -3, 25, -4, 32, 5, -3, -4, 2, -3, -1, -5, 5, -12, -1, -8, -3, -5, -7, -2, -7, -6, -6, -8, -17, -4, 1, -2, -2, -2, -7, 0, -11, -5, -7, -6, -6, 1, -7, -3, -9, -1, -14, -4, -4, 3, -15, -13, -13, 1, -7, 2, -15, 20, -23, 8, -22, 3, 8, 6, 4, 1, -7, 7, -14, 6, 4, 4, 7, 2, 0, 2, -10, 1, 9, 6, 2, 13, 4, 0, 13, -6, 2, 2, 0, 6, -7, 6, 2, 6, 6, 3, 14, 0, 7, 4, 10, 2, 6, 7]]]];
const LAD = [[-596, -800, -3, -5, -3, -5, -21, 1, -22, 0, -12, 3, 0, 1, -6, 2, 23, 0, 21, -1, 8, 4, 5, 4, 10, -4], [-1592, -795, -19, -1, -13, 3, -6, 4, -1, 0, -6, 3, 6, 4, 19, -2, 10, -3, 7, -3, 3, -5], [-452, -780, 13, -5, 4, -6, 1, -4, 1, -5, -16, -3, -16, -3, -19, -2, -21, -2, -24, 0, -13, 4, 2, 4, 21, 3, 9, 3, 6, 4, 5, 4, 6, 3, 6, 5, 5, 0, 15, 2, 15, -2], [-1212, -735, 13, -2, 12, 2, -6, -3, -9, -3, -14, 1, -10, 3, 2, 4, 12, -2], [-1256, -735, 16, -4, -6, 1, -13, 1, -14, 2, 7, 3, 10, -3], [-990, -719, 11, -2, 11, 1, 6, -5, -8, 1, -12, -1, -12, 1, -14, -1, -10, 2, -5, 4, 6, 2, 13, -2, 14, 0], [-685, -710, 2, -4, -2, -4, -3, -4, -12, -1, -11, -2, -13, 0, 5, 4, -12, -1, -11, -2, -8, 3, 0, 4, 11, 4, 7, 1, 11, 0, 3, 5, 1, 4, 0, 8, 5, 5, 9, 1, 6, -4, 2, -3, 4, -5, 4, -4, 2, -5], [-586, -642, -4, -2, -8, 2, -8, -1, -7, -2, -7, -3, -5, -3, -1, -4, 0, -4, 5, -3, -7, -2, -9, -1, -6, -3, -6, -4, -6, -4, -2, -4, 4, -4, 5, -3, 8, -2, 8, -3, 4, -4, 2, -4, 3, -4, 5, -3, 3, -4, 1, -9, 3, -4, 1, -4, 3, -4, -1, -5, -6, -4, -6, -3, -13, -2, -4, -3, -7, -4, -15, -3, -13, -2, -12, -2, -14, -2, -8, -4, -16, -1, -18, 1, -16, -1, -16, 0, 3, -4, 15, -2, 11, -3, 6, -3, -11, -3, -17, 1, -14, -3, -1, -4, 0, -4, 12, -3, 2, -4, 12, -4, 22, -1, 18, -3, 14, -3, 18, -3, 25, -2, 24, -2, 17, -3, 19, -4, 10, -4, 5, -4, 12, 3, 16, 3, 18, 3, 21, 3, 17, 3, 25, 0, 25, -1, 20, -3, 6, 4, 14, 3, 26, 1, 19, 2, 19, 2, 21, 1, 22, 2, 16, 3, -8, 3, -4, 4, 0, 3, -19, 0, -21, -2, -19, 0, -3, 4, 1, 8, 5, 2, 14, 2, 17, 2, 12, 3, 12, 3, 9, 4, 14, 2, 13, 1, 7, 1, 16, 1, 14, 1, 13, 2, 12, 2, 11, 3, 14, 3, 9, 3, 9, 3, 3, 4, -11, 2, 4, 4, 7, 4, 10, 1, 11, 3, 10, 3, 8, 4, 5, 5, 7, 2, 12, 0, 5, -4, 12, 0, 0, 4, 5, 4, 11, -1, 3, -4, 12, -1, 13, 2, 12, 1, 11, 0, 5, -4, 11, 3, 10, 2, 11, 1, 11, 1, 11, 3, 11, 1, 8, 3, 6, 3, 8, -2, 10, 1, 7, -5, 6, -3, 12, 2, 4, 4, 10, 2, 13, 0, 4, -4, 8, 4, 11, 1, 12, 0, 11, 0, 11, -1, 11, -1, 4, -3, 7, -3, 11, 2, 11, 0, 12, 0, 11, 0, 10, 2, 11, 1, 8, 3, 10, 1, 10, 1, 8, 3, 5, 6, 6, 3, 10, -2, 4, -3, 9, -2, 10, 0, 7, -3, 7, -3, 11, 3, 3, 4, 9, 2, 11, 3, 9, 1, 12, 2, 8, 2, 8, 3, 8, 2, 9, -1, 9, 3, 7, 3, 9, 0, 9, 2, 1, 4, 9, 3, 8, 1, 10, 2, 9, 1, 9, -1, 10, -1, 8, -2, 1, -5, 8, -3, 6, -3, 12, -1, 7, -3, 8, -3, 10, 0, 8, 2, 9, 4, 9, -2, 10, -1, 9, -2, 10, 0, 10, 0, 8, -11, 0, -2, -1, -5, -10, -2, -8, -4, 1, -4, 12, 0, -2, -4, -5, -3, -5, -5, 8, -3, 12, -1, 11, 2, 6, 4, 3, 4, 6, 3, 6, 3, 2, 3, 6, 5, 6, 1, 11, 1, 10, 1, 10, 1, 5, 4, 3, 4, 7, 4, 10, 2, 8, 2, 6, 4, 6, 1, 7, 2, 10, -1, 9, 1, 10, 1, 11, -1, 7, 3, 5, 7, 4, -3, 4, -5, 9, -2, 9, 0, 10, 1, 10, -1, 9, 0, 7, 1, 8, -1, 8, -2, 9, 2, 11, 0, 9, 1, 10, -1, 7, 3, 5, 3, 7, 3, 12, 7, 7, -1, 7, -3, 7, -3, 13, -6, 10, -1, 9, 0, 11, 2, 10, 1, 9, 3, 6, 3, 12, 0, 7, 2, 8, -2, 5, -3, 7, -3, 11, 0, 7, -2, 12, -3, 12, -1, 11, 1, 8, 3, 6, 3, 9, 1, 9, -1, 11, -1, 9, 1, 9, 0, 9, -1, 9, -1, 9, 2, 11, 2, 10, 0, 11, 0, 10, 1, 9, 1, 2, 5, 1, 4, 6, -3, 2, -4, 3, -4, 4, -4, 9, -2, 11, 1, 13, 0, 9, 1, 13, 0, 10, 0, 13, 0, 11, -1, 7, -3, -2, -4, 6, -3, 11, -2, 11, -3, 13, -2, 14, -1, 10, -2, 11, 0, 7, 3, 9, -2, 7, -3, 9, -3, 12, -1, 12, -1, 5, -4, 11, -2, 8, -4, 11, -1, 11, 0, 11, -1, 12, 0, 12, 0, 11, -2, 11, -2, 10, -2, 7, -3, -1, -4, -5, -3, -5, -5, -3, -3, -5, -5, -13, -1, -6, -4, -13, -2, -5, -4, -6, -3, -8, -4, -4, -4, -2, -3, -1, -5, 0, -4, 6, -4, 2, -3, 4, -4, 19, -1, 4, -5, -18, -1, -15, -2, -19, -1, -9, -5, -2, -5, -4, -4, -5, -3, 13, -4, 5, -4, 9, -4, 12, -3, 14, -3, 15, -3, 23, -3, 5, -5, 29, -2, 2, -1, 7, -3, 28, 2, 23, -3, 17, -2, 0, -53, -3600, 0, 0, 53, 1, 0, 8, 6, 18, -4, 2, 1, 2, 1, 4, 1, 3, 1, 1, 0, 2, 0, 1, 0, 14, -4, 13, 4, 2, 0, 29, 2, 10, -2, 5, -1, 15, -4, 28, -2, 23, -3, 38, -3, 29, 3, 43, -2, 24, -3, 26, 3, 28, 3, 2, 4, -39, 1, -33, 2, -8, 4, -27, 2, 2, 5, 4, 4, 3, 3, -2, 5, -16, 2, -8, 4, -15, 3, 24, -1, 23, 2, 15, -3, 17, 3, 17, 3, 8, 4, -4, 4, -13, 2, -14, 3, -21, 1, -18, 1, -19, 1, -7, 4, -13, 3, -8, 4, -3, 11, 5, -1, 9, -3, 17, 1, 16, 1, 8, -4, 16, 1, 13, 2, 13, 3, 11, 3, 15, 1, 0, 4, -4, 4, 3, 3, 13, 2, 6, -3, 15, 2, 12, 2, 14, 0, 13, 1, 14, 3, 11, 2, 12, 2, 8, -1, 7, 0, 14, 1, 14, -2, 13, 0, 14, 2, 13, -1, 15, -1, 14, 0, 14, 0, 15, 0, 14, 0, 10, 3, 12, 2, 13, -2, 12, 1, 11, 4, 6, -3, 4, -4, 6, -3, 10, 3, 12, -4, 14, -1, 11, -3, 15, 1, 12, 2, 15, -1, 14, -1, 14, -2, 5, 4, -7, 4, -5, 3, -12, 1, -6, 4, -2, 3, -4, 8, 8, -2, 13, 0, 13, 0, 12, -1, 10, -3, 4, -4, 14, 0, 13, 1, 13, 2, 13, 1, 10, -2, 13, 1, 9, 7, 8, -4, 11, -2, 13, 1, 8, -4, 13, 0, 12, -1, 12, -3, 8, 4, 4, 4, 10, -4, 14, 1, 10, -2, 7, -4, 13, 1, 10, 2, 11, 3, 12, 1, 14, 2, 13, 1, 9, 2, 6, 3, 3, 5, -2, 4, -3, 4, -3, 3, -3, 4, -3, 4, 0, 4, 1, 4, 4, 3, 4, 5, 2, 4, -2, 4, -1, 4, 4, 4, 6, 3, 6, 4, 7, 3, 8, 3, 4, 4, 6, 3, 6, 3, 10, 0, 6, 3, 7, 2, 8, 1, 7, 3, 6, 3, 8, 1, 6, -2, -4, -4, -10, -3], [-678, -538, 14, -6, 14, -3, -5, -5, -9, 0, -6, 3, -3, -4, -8, -3, -11, 1, -8, 3, -10, 1, -13, 6, -10, 5, -14, 12, 9, -2, 14, -7, 13, -4, 5, 5, 3, 7, 10, 4, 7, -1, 4, -5, 4, -7], [-586, -511, 8, -5, -2, -3, -14, -3, -4, 4, -9, -5, -5, 5, 12, 6, 8, -3, 6, 4], [703, -497, -16, -1, 0, 6, 2, 4, 0, 2, 7, -3, 9, -2, 1, -2, -3, -4], [1454, -408, 10, -3, 5, 1, 8, 2, 6, -1, 1, -12, -4, -3, -1, -8, -3, 3, -7, -7, -2, 0, -7, 1, -6, 8, -1, 7, -6, 8, 0, 5, 7, -1], [1730, -409, 2, -4, 8, 4, 2, -4, 0, -5, -3, -4, -7, -8, -5, -4, 4, -5, -8, 0, -8, -3, -3, -7, -6, -10, -8, -5, -5, -2, -9, 0, -6, 3, -11, 1, -2, 3, 5, 8, 13, 10, 6, 2, 8, 3, 8, 6, 6, 5, 5, 7, 3, 3, 2, 5, 7, 5, 2, -4], [1746, -362, 7, -10, 1, 7, 4, -3, 2, -8, 8, -3, 6, -1, 6, 4, 5, -1, -2, -9, -3, -6, -8, 1, -3, -3, 1, -5, -1, -2, -4, -5, -5, -7, -8, -4, -1, 3, -4, 1, 5, 8, -3, 6, -11, 4, 1, 4, 7, 3, 1, 8, 0, 6, -4, 7, 0, 2, -5, 4, -7, 9, -5, 7, 4, 0, 6, -5, 7, -3, 3, -9], [1671, -222, -4, -2, -5, 3, -7, 4, -7, 6, -6, 7, -2, 3, 5, 0, 5, -4, 5, -3, 3, -3, 8, -6, 5, -5], [1784, -173, 3, -3, -1, -6, -7, -1, -5, 1, -1, 5, 4, 3, 4, -1, 3, 2], [1794, -168, -7, -2, -1, 4, 5, 2, 3, 0, 6, 3, 0, -5, -6, -2], [-1799, -165, -1, -1, 0, 5, 2, 1, -1, -5], [1678, -165, -3, -1, -3, 4, 0, 3, 6, -6], [1671, -149, 2, -8, -3, 1, -2, -1, -2, 3, 0, 8, 5, -3], [501, -136, 1, -12, 3, -4, -1, -5, -2, -3, -3, 6, -2, -3, 2, -8, -1, -4, -3, -2, -1, -9, -4, -11, -5, -14, -6, -19, -4, -14, -4, -11, -8, -3, -9, -4, -6, 3, -8, 3, -2, 5, -1, 9, -4, 8, 0, 7, 1, 8, 5, 1, 0, 4, 5, 7, 1, 7, -3, 4, -2, 7, 0, 9, 3, 5, 1, 7, 5, 0, 6, 2, 4, 2, 4, 0, 6, 6, 8, 6, 3, 5, -1, 4, 4, -1, 5, 7, 1, 6, 3, 5, 3, -5, 3, -4, 3, -7], [1436, -138, 3, -7, 7, 3, 3, -4, 5, -4, -1, -4, 2, -9, 1, -5, 3, -1, 3, -9, -1, -5, 3, -7, 11, -5, 7, -5, 6, -4, -1, -2, 6, -7, 4, -10, 4, 2, 4, -5, 2, 2, 2, -11, 7, -6, 5, -4, 8, -8, 2, -8, 1, -5, -1, -7, 5, -8, -1, -9, -2, -5, -2, -9, 0, -5, -2, -7, -4, -10, -8, -4, -4, -8, -3, -5, -3, -9, -4, -5, -2, -7, -2, -7, 1, -3, -6, -4, -11, 0, -9, -4, -5, -4, -6, -4, -8, 4, -6, 2, 1, 5, -5, -2, -9, -7, -9, 3, -5, 1, -6, 1, -10, 3, -6, 6, -2, 8, -2, 5, -5, 4, -10, 1, 3, 5, -2, 7, -5, -7, -9, -2, 6, 6, 1, 6, 4, 5, -1, 7, -8, -9, -6, -3, -4, -8, -8, 4, 0, 6, -6, 7, -5, 4, 2, 2, -13, 6, -7, 0, -10, 5, -18, -1, -13, -3, -11, -4, -10, 1, -10, -5, -9, -3, -2, -5, -3, -4, -9, 0, -6, -1, -9, 2, -7, -1, -7, -1, -6, -5, -3, 0, -5, -2, -5, -4, -7, 1, -7, 0, -10, 6, -6, 2, 0, 6, 5, 1, 2, 2, 0, 4, 1, 7, -1, 6, -5, 10, -2, 6, 0, 5, -4, 7, 0, 3, -4, 4, -2, 8, -5, 8, -2, 4, 5, -4, -4, 9, 5, -3, 3, -4, 0, 5, -5, 8, -1, 3, -2, 3, 1, 6, 2, 2, 1, 5, -1, 6, 4, 7, 1, -7, 4, 7, 9, 3, 4, 4, 8, 4, 5, 1, 2, -1, 8, 3, 6, 1, 2, 3, 3, 0, 5, 0, 11, 3, 5, 5, 3, 5, 5, 5, 1, 4, 0, 5, 7, 9, 4, -9, 5, 2, -4, 5, 3, 5, 5, -2, 1, 7, 5, 5, 3, 4, 5, 2, 0, 3, 4, -1, 0, 2, 5, 1, 5, 2, 7, -5, 6, -6, 6, 0, 6, -1, -2, 6, 5, 8, 4, 2, -1, 3, 4, 6, 6, 3, 5, -1, 9, 2, 0, 5, -8, 3, 6, 2, 6, -3, 6, -4, 8, -2, 3, 1, 6, -3, 6, 2, 4, 0, 2, 1, 5, -5, -3, -5, -4, -4, -3, 0, 1, -4, -3, -5, -4, -5, 1, -3, 8, -6, 8, -3, 5, -3, 7, -6, 3, 0, 5, -3, 2, -3, 9, -3, 7, 3, 2, 6, 2, 4, 1, 6, 3, 8, -1, 4, 0, 3, -1, 6, 2, 8, 1, 2, -1, 3, 2, 5, 2, 6, 0, 3, 4, 3, 3, -5, 1, -6, 2, -1, 1, -4, 3, -5, 1, -6, 0, -4], [1621, -105, 3, -3, -7, 0, -4, 6, 6, -2, 2, -1], [1207, -102, -4, -1, -13, 7, 9, 2, 5, -3, 4, -3, -1, -2], [1609, -99, -4, 0, -7, 1, -2, 2, 1, 4, 7, -2, 3, -2, 2, -3], [1617, -96, -2, -2, -7, 9, -2, 6, 3, 0, 4, -8, 4, -5], [1244, -101, -8, -3, -1, 2, 1, 3, 4, 6, 10, 4, 1, 2, 8, 3, 7, 0, 4, 1, 3, -1, -3, -3, -11, -4, -8, -3, -7, -7], [1179, -81, 4, -3, 6, 1, 2, -4, -11, -2, -7, -1, -6, 0, 4, 5, 5, 1, 3, 3], [1229, -81, -1, -5, -15, -3, -14, 1, 0, 4, 8, 2, 6, -3, 7, 0, 9, 4], [1599, -83, 0, -2, -8, 4, -5, 3, -4, 4, 2, 1, 4, -3, 8, -4, 3, -3], [1575, -73, -2, -1, -4, 2, -4, 4, 0, 2, 6, -4, 4, -3], [1086, -68, 19, -1, 3, 4, 18, -4, 4, -7, 15, -2, 12, -6, -11, -4, -11, 5, -9, -1, -11, 1, -9, 2, -12, 4, -7, 1, -4, -2, -18, 4, -2, 5, -9, 0, 7, 10, 12, -1, 8, -3, 4, -1, 1, -4], [1347, -62, -5, -7, -1, 8, 2, 3, 2, 4, 2, -3, 0, -5], [1559, -68, -3, -1, -4, 4, -5, 6, -2, 8, 2, 1, 1, -3, 3, -3, 4, -6, 5, -3, -1, -3], [1520, -55, -5, -1, -2, -2, -5, -3, -6, -2, -5, 0, -8, 3, -6, 3, 1, 3, 9, -2, 5, 1, 2, 5, 1, 0, 1, -5, 6, 0, 3, 4, 5, 3, -1, 6, 6, 1, 2, -2, 0, -6, -3, -6], [1272, -35, -3, -3, -7, 2, -2, 4, 10, 1, 2, -4], [1305, -31, 3, -8, -8, 5, -8, 0, -6, 0, -7, 0, 2, 6, 13, 0, 11, -3], [1531, -45, -3, -3, -2, 6, -2, 4, -4, 3, -6, 5, -7, 3, 2, 2, 6, -3, 3, -2, 4, -2, 4, -5, 4, -3, 1, -5], [1341, -12, 3, -16, 11, -6, 8, 11, 11, 6, 9, 0, 9, -4, 7, -3, 11, -2, 17, -7, 19, -6, 7, -5, 5, -5, 2, -6, 16, -6, 3, -5, -9, -1, 2, -7, 9, -6, 6, -11, 6, 0, 0, -4, 7, -2, -3, -2, 11, -4, -1, -3, -7, -1, -2, 3, -9, 1, -10, 2, -8, 6, -5, 6, -6, 8, -13, 5, -8, -3, -6, -3, 1, -8, -8, -3, -5, 1, -11, 1, -9, 8, -10, 2, -2, -3, -13, 0, 4, 8, 7, 3, -3, 11, -5, 8, -19, 9, -8, 0, -15, 10, -3, -5, -4, -1, -2, 4, 0, 4, -8, 5, 11, 3, 7, 0, -1, 3, -15, 0, -4, 6, -9, 2, -4, 5, 14, 2, 5, 3, 16, -4, 1, -4], [1252, 14, -8, -10, -7, -2, -10, 2, -16, 0, -9, -2, -2, -7, 9, -9, 6, 4, 18, 4, 0, -5, -5, 2, -4, -6, -9, -4, 10, -13, -2, -3, 9, -12, 0, -6, -6, -3, -4, 3, 5, 8, -10, -4, -2, 3, 1, 4, -7, 6, 1, 10, -7, -3, 1, -12, 0, -14, -6, -2, -4, 3, 3, 9, -2, 10, -4, 0, -3, 7, 4, 7, 1, 7, 5, 16, 2, 4, 9, 7, 8, -3, 12, -1, 12, 0, 10, 7, 1, -2], [1287, 11, -1, -8, -5, 1, -1, -7, 4, -5, -3, -1, -4, 6, -3, 13, 2, 8, 3, 4, 1, -6, 6, -1, 1, -4], [1058, -59, -11, 0, -8, 9, -13, 8, -4, 6, -8, 8, -5, 7, -8, 14, -8, 9, -3, 8, -4, 8, -9, 7, -5, 8, -8, 6, -10, 11, -1, 5, 6, -1, 16, -2, 9, -9, 7, -7, 6, -4, 9, -11, 11, 0, 8, -7, 6, -8, 7, -5, -4, -8, 6, -4, 4, 0, 1, -7, 4, -5, 7, -1, 5, -7, -2, -12, -1, -16], [1179, 18, 11, -9, -12, -1, -3, -7, 0, -9, -9, -7, -1, -10, -4, -15, -1, 3, -11, -4, -4, 6, -7, 1, -5, 3, -12, -4, -4, 5, -7, 0, -8, 1, -1, 13, -5, 3, -5, 8, -1, 9, 1, 9, 6, 7, 7, -3, 8, 2, 2, 8, 4, 2, 12, 2, 7, 8, 5, 6, 4, 4, 9, 5, 7, 7, 5, 8, 4, 0, 5, -5, 1, -4, 6, -3, 9, -3, -1, -4, -7, 0, 2, -5, -7, -4, -6, -9, 7, -9, -1, -5], [1264, 84, 1, -6, 0, -6, -3, -9, -4, 10, -4, -5, 3, -8, -3, -4, -12, 6, -3, 7, 3, 5, -6, 4, -3, -4, -5, 1, -7, -6, -2, 3, 4, 8, 6, 3, 6, 4, 3, -5, 8, 3, 2, 5, 7, 0, -1, 8, 8, -5, 1, -5, 1, -4], [812, 62, -9, -2, -4, 8, -2, 14, 4, 16, 7, -5, 5, -7, 5, -11, -2, -10, -4, -3], [-609, 101, -9, -1, -2, 1, 3, 3, 0, 4, 6, 1, 2, 0, 0, -8], [1240, 103, -4, -3, -3, -7, -3, -3, -6, 7, 2, 3, 2, 3, 1, 6, 6, 0, -2, -6, 8, 9, -1, -9], [1185, 93, -13, -9, 5, 7, 7, 6, 6, 7, 5, 10, 2, -8, -7, -6, -5, -7], [1219, 119, 6, -3, 6, 0, 0, -4, -5, -5, -6, -3, 0, 5, 0, 5, -1, 5], [1255, 122, 3, -12, -8, 3, 0, -3, 3, -6, -5, -3, 0, 7, -3, 1, -2, 6, 6, -1, 0, 4, -6, 8, 9, -1, 3, -3], [1215, 131, -2, -9, -5, 5, -5, 8, 9, -1, 3, -3], [1213, 185, 6, -3, 3, 3, 1, -3, -1, -4, 3, -7, -2, -8, -6, -4, -2, -8, 2, -8, 6, -1, 4, 1, 13, -5, -1, -6, 3, -2, -1, -5, -8, 5, -4, 6, -2, -4, -7, 6, -9, -2, -5, 3, 1, 4, 3, 2, -3, 3, -1, -4, -5, 6, -2, 4, 0, 10, 4, -4, 1, 16, 3, 9, 6, 0], [-656, 182, -2, -2, -8, 0, -6, -1, 0, 5, 1, 1, 8, 0, 5, -1, 2, -2], [-769, 179, -3, -2, -6, 2, -5, 3, 1, 3, 4, 0, 2, 0, 7, -1, 5, -2, 2, -3, -7, 0], [-726, 199, 9, -2, 1, 2, 8, 0, 6, -3, 2, 0, 2, -3, 6, 0, -1, -3, 5, 0, 5, -4, -4, -4, -5, 2, -4, 0, -4, 0, -1, -2, -4, 0, -2, 2, -3, -1, -4, -7, -3, 2, 0, 2, -7, 2, -4, -1, -7, 1, -4, -2, -6, 3, 1, 4, 10, -2, 7, -1, 4, 3, -5, 4, 0, 4, -6, 1, 2, 3, 6, 0], [1103, 187, -8, -5, -8, 3, -1, 9, 5, 4, 11, 3, 6, 0, 2, -4, -4, -4, -3, -6], [-1555, 191, -2, -2, -2, 2, 0, 2, -2, 4, 1, 1, 1, 2, 0, 2, 0, 1, 1, -1, 4, -1, 2, -1, 1, -1, 3, -4, -4, -3, -3, -1], [-1561, 206, -3, 0, -2, 2, -1, 1, 1, 1, 3, -1, 3, -1, -1, -2], [-1568, 212, 0, -1, -5, 0, 0, 1, 5, 0], [-1577, 213, -1, 0, -3, 0, -2, 2, 0, 1, 3, 1, 1, 0, 2, -4], [-1593, 220, -2, -1, -3, 2, 1, 0, 1, 1, 2, 0, 1, -2], [-797, 228, 4, -4, 10, 1, 3, -2, 9, -6, 6, -5, 3, 0, 6, -2, -1, -3, 8, 0, 7, -4, -1, -2, -7, -2, -6, 0, -7, 1, -15, -1, 7, 5, -4, 3, -6, 0, -4, 3, -2, 6, -6, 0, -9, 2, -3, 2, -13, 2, -4, 2, 4, 2, -10, 1, -7, -5, -4, 0, -2, -3, -4, -1, -5, 1, 6, 3, 2, 4, 4, 2, 5, 2, 8, 1, 2, 1, 9, -1, 8, 0, 9, -3], [-775, 238, -3, -1, -2, 6, -4, 3, 2, 6, 3, 0, 4, -9, 0, -5], [1212, 228, -5, -8, -5, 8, -1, 8, 6, 9, 8, 8, 5, -3, -2, -6, -6, -16], [-778, 266, -11, -2, -1, 4, 5, 1, 7, -1, 0, -2], [-770, 266, -2, -7, -2, 1, 1, 5, -5, 4, 0, 1, 8, -4], [1346, 341, 2, -3, -6, -6, -4, 3, -5, -2, -3, -6, -6, 3, 0, 5, 5, 6, 6, -2, 4, 5, 7, -3], [346, 357, -7, -5, 1, -1, 0, -1, -10, -4, -5, 1, -2, 4, 4, 0, 1, 0, 1, 3, 8, 0, 9, 3], [237, 357, 5, -3, 8, 0, 8, 0, -1, -2, 6, 1, -1, -3, -15, -1, 0, 2, -12, 2, 2, 4], [155, 382, -3, -8, 1, -3, -2, -5, -8, 4, -5, 1, -14, 5, 2, 5, 11, -1, 11, 1, 7, 1], [92, 412, 6, -7, -1, -13, -5, 0, -4, -3, -4, 3, 0, 12, -2, 6, 5, -1, 5, 3], [1410, 371, -4, -8, 2, -5, -5, -7, -13, -4, -18, -1, -14, -11, -7, 3, 0, 8, -18, -2, -11, -5, -12, 0, 10, -8, -7, -16, -6, -5, -5, 4, 2, 9, -6, 3, -4, 7, 10, 3, 5, 6, 10, 5, 7, 7, 20, 3, 11, -2, 10, 18, 7, -5, 15, 10, 5, 4, 7, 12, -2, 12, 4, 6, 11, 2, 5, -14, 0, -8, -9, -10, 0, -11], [96, 422, -4, -8, -4, 2, -3, 7, 2, 3, 7, 4, 2, -8], [1439, 442, 7, -2, 7, 4, 2, -11, -14, -3, -9, -10, -16, 7, -5, -11, -11, 0, -2, 10, 5, 7, 11, 1, 3, 14, 3, 8, 11, -11, 8, -3], [-637, 466, 8, -2, 9, 0, -5, -4, -4, 0, -12, 4, -3, 3, 4, 3, 3, -4], [-618, 491, -5, 0, -13, 3, -9, 5, 3, 1, 13, -3, 11, -4, 0, -2], [-1235, 485, -5, -1, -17, 4, -3, 4, -9, 3, -1, 3, -11, 2, -3, 5, 0, 3, 11, -2, 6, -2, 9, -1, 4, -3, 5, -5, 10, -4, 4, -6], [-561, 507, -7, -9, 7, 4, 6, -3, -3, -3, 9, -3, 4, 3, 10, -4, -3, -7, 7, 2, 1, -5, 4, -7, -5, -8, -4, -1, -7, 2, 2, 8, -2, 2, -12, -9, -6, 0, 7, 5, -10, 2, -10, 0, -20, 0, -1, 3, 6, 4, -4, 2, 8, 6, 10, 16, 7, 6, 8, 3, 5, 0, -2, -3, -5, -6], [-1327, 540, 10, 1, -3, -11, 8, -8, -4, 0, -6, 4, -3, 5, -6, 3, -1, 5, 0, 3, 5, -2], [1436, 507, 11, -17, -15, 3, -6, -14, 9, -11, 0, -7, -8, 6, -6, -7, -2, 8, 1, 10, -1, 11, 2, 7, 1, 14, -6, 9, 1, 14, 9, 5, -4, 4, 5, 2, 2, -7, 4, -10, -1, -9, 4, -11], [-68, 523, -18, -6, -14, 1, 8, 11, -5, 10, 14, 8, 7, 4, 9, 1, 10, -6, -5, -7, 2, -7, -8, -9], [127, 556, -6, -8, -11, 6, -1, 4, 15, 3, 3, -5], [-1530, 571, -10, -4, -5, 3, -2, 5, 9, 3, 6, 2, 6, -1, 5, -3, -9, -5], [-30, 586, -11, -10, 10, 1, 11, 0, -2, -8, -9, -9, 10, -1, 10, -13, 7, -1, 6, -12, 3, -4, 12, -2, -1, -6, -5, -3, 3, -5, -8, -5, -14, 0, -17, -3, -5, 2, -6, -5, -9, 1, -7, -3, -6, 2, 15, 10, 9, 2, -16, 2, -3, 4, 11, 3, -6, 5, 2, 7, 15, -1, 2, 6, -7, 6, -12, 2, -3, 3, 4, 4, -3, 3, -6, -5, 0, 10, -5, 5, 3, 10, 8, 8, 8, 0, 12, 0], [-1656, 599, -6, -1, -6, 1, -7, 3, 10, 2, 8, -1, 1, -4], [-793, 622, -4, -6, -4, 1, -3, 3, 1, 1, 4, 3, 4, 0, 2, -2], [-819, 627, -12, -5, -7, 0, -2, 3, 7, 4, 14, 0, 0, -2], [-1717, 638, 6, -2, 6, 1, 8, -3, 10, -1, -1, -1, -7, -2, -8, 2, -4, 2, -9, -1, -2, 1, 1, 4], [-852, 657, 2, -5, 5, 2, 6, -3, 11, -3, 12, -3, 0, -5, 8, 1, 7, -4, -9, -3, -15, 3, -6, 4, -10, -5, -14, -5, -4, 5, -13, -1, 8, 5, 2, 8, 3, 9, 7, 0], [-145, 665, -2, -7, 11, -7, -13, -7, -29, -7, -9, -2, -13, 1, -28, 4, 10, 4, -22, 5, 18, 2, 0, 3, -21, 2, 6, 7, 16, 1, 15, -7, 15, 6, 13, -3, 16, 5, 17, 0], [-759, 671, -11, 0, -2, 5, 4, 5, 9, 2, 8, -3, 0, -4, -1, -2, -7, -3], [-1750, 666, 7, -3, -3, 8, 27, -2, 20, -9, -10, -5, -16, -1, -1, -9, -4, -2, -9, 0, -8, 3, -13, 3, -2, 5, -10, 1, -12, -1, -5, 3, 2, 4, -12, -2, 5, -5, -6, -4, 0, 40, 24, -8, 27, -10, -1, -6], [-956, 691, -7, -3, -13, 3, -8, -1, -14, 4, 9, 3, 7, 4, 10, -2, 6, -2, 3, -2, 7, -4], [1800, 708, -11, 0, -2, 3, 13, 4, 0, -7], [-1787, 709, -13, -1, 0, 7, 1, 1, 9, 0, 14, -3, -1, -2, -10, -2], [-905, 695, -1, -10, 14, 8, 12, -7, -3, -7, 9, -7, 11, 7, 7, 9, 1, 11, 14, -1, 15, -1, 13, -5, 1, -5, -8, -6, 7, -5, -1, -5, -19, -7, -14, -1, -11, 3, -3, -5, -9, -9, -3, -4, -12, -7, -14, -1, -8, -4, -1, -6, -11, -2, -13, -8, -10, -11, -4, -8, -1, -12, 15, -1, 4, -10, 5, -7, 14, 2, 19, -4, 10, -4, 7, -5, 12, -3, 11, -4, 16, -1, 11, -1, -1, -8, 3, -10, 7, -11, 15, -10, 8, 3, 5, 11, -5, 15, -7, 6, 16, 4, 11, 7, 6, 7, -1, 7, -7, 9, -12, 7, 12, 11, -5, 9, -3, 15, 7, 3, 17, -3, 10, -1, 9, 2, 9, -3, 12, -6, 3, -4, 18, 0, 0, -9, 3, -12, 9, -2, 8, -6, 14, 6, 10, 11, 6, 4, 8, -9, 13, -12, 11, -12, -4, -7, 13, -5, 9, -6, 16, -3, 7, -3, 4, -8, 7, -2, 4, -3, 1, -12, -7, -3, -7, -4, -17, -3, -12, -9, -17, -1, -22, 2, -15, 0, -10, -1, -8, -7, -13, -4, -15, -14, -11, -9, 8, 2, 16, 13, 21, 8, 15, 1, 9, -5, -9, -6, 3, -11, 3, -8, 13, -5, 17, 2, 10, 11, 1, -7, 6, -4, -12, -6, -23, -6, -9, -4, -12, -8, -7, 1, -1, 9, 18, 8, -16, 0, -11, -2, 1, -3, -10, -5, -11, -3, -10, -3, -6, -7, -1, -1, 0, -6, 3, -5, 4, 0, -1, 3, 3, -2, -1, -3, -6, -1, -5, 0, -8, -2, -4, 0, -6, -1, -8, -3, 15, 2, 3, -2, -14, -3, -7, 0, 0, 2, -3, -3, 3, -1, -2, -7, -7, -8, -1, 3, -2, 0, -3, 3, 2, -5, 2, -2, 0, -4, -3, -4, -5, -8, -1, 1, 3, 6, -5, 4, -1, 9, -2, -5, 2, -6, -7, 1, 7, -3, 0, -9, 3, -1, 1, -3, 2, -10, -7, -8, -10, -3, -7, -6, -5, 0, -5, -4, -1, -3, -11, -7, -6, -5, -4, -6, -2, -7, 2, -7, 3, -8, 5, -7, 0, -5, 4, -11, 0, -7, 0, -4, -3, -6, -3, -1, -5, 1, -1, 4, -4, 3, -5, 8, -5, 8, -2, 4, 2, 7, -2, 5, -8, 8, -4, 2, -10, -5, -2, 1, -5, 5, -6, 2, -11, -1, -9, 1, -8, -1, -4, -1, 2, -3, 0, -4, 2, -2, -2, -1, -4, 1, -4, -2, -7, 0, -7, 6, -9, -1, -7, 2, -6, -1, -9, -2, -9, -8, -10, -4, -5, -5, -3, -4, 0, -7, 1, -5, 2, -3, -4, -9, -2, -7, -1, -14, -1, -5, 2, -5, 3, -5, 2, -8, 7, -7, 2, -6, 4, -5, 11, -2, 4, -5, 9, 3, 7, 1, 8, 2, 6, 2, 6, 4, 3, 6, 0, 8, 2, 3, 7, 3, 11, 2, 8, 0, 6, 0, 3, -2, 0, -5, -6, -5, -2, -7, 2, -1, -2, -5, -2, -7, -3, 2, -2, 0, 0, -1, 2, -1, 0, -2, -2, -5, 1, -1, -1, -4, 1, -1, -2, -5, -2, -2, -1, -1, -2, -3, 3, -2, 1, 2, 3, -2, 1, 0, 2, 2, 3, 0, 1, -1, 1, 0, 5, 0, 5, 0, 3, 1, 1, 1, 3, 0, 3, -1, 2, 0, 2, 1, 5, -1, 1, -1, 3, -2, 3, -2, 4, -1, 3, -3, -1, -1, -1, -2, 1, -4, -2, -3, -1, -4, -1, -5, 1, -2, 0, -5, -1, -1, -1, -4, 0, -3, -2, -2, 1, -3, 1, -2, 3, -5, 4, -4, 5, -4, 3, -4, 0, -2, 4, 0, 1, 0, 3, -2, 5, 1, 4, 2, 6, 2, 3, 3, 6, 0, -1, -1, 6, -1, 4, -2, 4, -3, 3, -2, 6, -1, 7, 7, 4, 1, 0, 4, 2, 8, 6, 5, 6, 0, 1, 2, 8, -1, 8, 5, 4, 3, 4, 4, 4, 0, 3, -3, -2, -3, -1, -3, -5, -1, 3, -4, 0, -6, -5, -5, 4, -8, 4, 0, 3, 8, -4, 3, 0, 8, 12, 4, -1, 4, 4, 4, 3, -7, 7, -1, 7, -5, 0, -3, 9, -1, 11, 1, 5, -4, 8, -1, 6, 3, 0, 2, 12, 1, 12, 0, -8, -3, 3, -5, 8, 0, 8, -5, 1, -8, 5, 0, 4, -2, 7, -4, 6, -7, 0, -5, 4, 0, 6, -5, 4, -3, 12, -2, 1, 2, 8, 0, 10, -2, 4, -2, 7, -2, 11, -8, 1, -4, 4, 0, 2, -5, 6, -18, 5, -2, 1, -7, -8, -8, 3, -3, 18, -1, 0, -10, 8, 6, 12, -3, 17, -7, 5, -5, -2, -6, 12, 3, 19, -5, 15, 0, 15, -8, 13, -11, 7, -3, 9, 0, 4, -4, 3, -12, 2, -6, -4, -17, -5, -6, -14, -14, -7, -12, -7, -8, -3, -1, -3, -7, 1, -19, -3, -15, -1, -7, -3, -4, -2, -13, -10, -13, -1, -10, -9, -5, -2, -6, -11, 0, -15, -4, -8, -4, -11, -3, -11, -8, -9, -10, -1, -7, 1, -6, -2, -10, -2, -5, -7, -5, -11, -18, -9, -8, -7, -4, -4, -10, -7, -6, -4, -6, -11, -6, -8, 2, -5, -1, -9, 5, -7, -1, -6, 6, -1, -5, 13, -9, -2, -7, 7, -4, -1, -5, -9, -13, -15, -5, -20, -2, -11, 1, 2, -6, -2, -8, 2, -5, -6, -3, -11, -2, -9, 4, -4, -3, 1, -10, 7, -3, 5, 4, 3, -6, -9, -3, -8, -6, -1, -10, -3, -5, -9, 0, -8, -6, -3, -7, 10, -7, 10, -2, -4, -9, -12, -6, -6, -12, -9, -4, -4, -4, 3, -11, 6, -5, -4, 0, -9, 0, -4, -2, -9, -4, -2, -9, -4, -1, -12, 4, -11, 7, -12, 5, -4, 7, 3, 6, -5, 6, -1, 17, 4, 10, 11, 8, -15, 3, 9, 8, 3, 17, 12, -4, 5, 21, -7, 3, -3, -13, -6, 2, 3, 14, 3, 19, 5, 6, -3, 10, -1, 11, 4, 1, 6, 16, 7, 16, 5, 15, -3, 15, 3, 8, -1, 12, 6, 13, 2, 19, 3, 21, 3, 22, -1, 16, -2, 15, -10, 5, -1, 4, -19, 10, -18, 11, -8, 7, -4, 8, 1, 3, -8, 13, -10, 18, -9, 20, -4, 5, -4, 7, -7, 7, -7, 4, 3, 4, -5, 10, 3, 7, 8, 6, 5, 7, -2, 5, -4, -5, -6, 5, 2, 2, -1, 9, 3, 2, 2, 6, 4, 7, -1, 4, 6, 2, 6, 4, -1, 3, 4, 1, -1, 5, 3, 3, 5, 1, 4, 6, 4, 5, -4, 3, 2, 6, -2, 9, 2, 2, -2, 9, -4, 5, -3, 3, -2, 6, 2, 2, -2, 1, -2, 3, -5, 3, -5, -1, -2, -3, -4, -3, -2, 0, -1, -2, 5, -6, -3, -1, -1, -1, -5, -1, -2, 6, -1, -2, -3, 1, -2, 4, -4, 1, -3, 1, -4, 0, -1, -2, -1, 1, -5, 2, -2, 3, 1, 1, 0, 3, -3, 2, -4, 2, -3, 1, -1, 3, -3, 2, 1, -3, -2, -2, -2, 2, -4, 1, -1, 2, 0, 3, 1, 4, -2, 1, 2, 2, -4, 3, -4, 4, -2, 3, -5, 4, -5, 4, 1, 2, 2, -2, 1, 1, -2, 3, -3, 1, -1, -3, -6, 1, -3, 1, -5, 2, -5, 0, -3, 2, -5, 2, -6, 0, -5, 2, -5, 4, -12, 11, -5, 3, -8, 3, -6, -1, -8, -3, -5, -1, -7, 2, -7, 2, -9, 5, -8, 1, -11, 5, -9, 4, -2, 3, -6, 1, -10, 3, -4, 4, -11, 6, -5, 6, -2, 5, 3, 1, -1, 3, 2, 3, 0, 3, -3, 5, -1, 4, -3, 5, -9, 10, -10, 7, -5, 7, -9, 4, -1, 2, 1, 6, -5, 3, -6, 5, -2, 7, -6, 0, -6, 6, -4, 5, -1, 3, -5, 7, -4, 8, 1, 4, -8, 4, -3, -1, -6, 3, -1, -4, 1, -5, 1, -7, 4, -4, 7, -7, 2, -3, 1, 0, 2, -4, 1, 0, 2, -6, 3, -3, 3, -3, 6, -5, 3, -10, 3, -4, 3, -5, 0, -5, 5, 0, 4, -5, 4, -4, 0, -2, -5, -4, -1, 0, -3, 6, -6, 6, -8, 5, -5, 2, 1, 8, -2, 5, -5, 3, -7, 5, -1, -2, -2, 3, -7, 2, -6, 6, 1, 1, 4, -1, 4, 4, 0, 5, -7, 7, -6, 3, -4, 6, -4, 6, -4, 8, -4, 9, -2, 5, -6, 6, -5, 1, -1, 3, -6, 1, -3, 2, -10, 1, -2, 2, -1, 6, -10, 10, -8, 14, 0, 2, -5, 3, -7, 9, -2, 8, -5, 5, 2, 8, 0, 9, -3, 8, 4, 9, 2, 18, -2, 14, -3, 8, -3, 5, 1, 2, 15, -4, 5, -9, 3, 3, -2, 8, -3, 8, -2, 0, -19, 10, -7, 4, -18, 4, -6, 9, 1, 6, -12, 5, -2, 8, -12, 7, 0, 5, -6, 4, -9, 3, -2, 9, -13, 8, -6, 9, -9, 1, -16, 0, -12, 3, -21, 10, -9, 2, -18, 4, -14, -1, -19, 5, -12, 4, -11, -2, 2, -7, -6, -1, -11, -2, -9, -3, -11, -2, -2, 5, 5, 10, 11, 3, -3, 3, -13, -6, -7, -6, -14, -7, 7, -5, -9, -8, -11, -4, -10, -3, -3, -4, -15, -5, -3, -5, -12, -4, -7, 0, -9, -2, -10, -4, -9, -3, -17, -3, -1, 2, 11, 4, 9, 3, 11, 6, 12, 1, 5, 4, 14, 6, 2, 2, 8, 4, 1, 7, 6, 6, -12, -3, -3, 2, -6, -4, -6, 5, -3, -3, -4, 5, -10, -4, -6, 0, -1, 6, 2, 3, -6, 4, -13, -2, -9, 5, -6, 2, -1, 6, -7, 4, 4, 6, 8, 5, 3, 5, 8, 1, 7, -1, 8, 4, 8, 0, 7, 3, -2, 4, -5, 2, 7, 4, -6, 0, -11, -2, -3, -3, -7, 3, -15, -2, -14, 3, -4, 4, -13, 6, 14, 4, 22, 5, 8, 0, -1, -5, 21, 0, -8, 6, -12, 4, -7, 5, -10, 4, -14, 4, 6, 5, 18, 0, 12, 5, 3, 5, 10, 4, 10, 1, 19, 5, 9, -1, 15, 6, 15, -3, 8, -4, 4, 2, 17, -1, -1, -2, 16, -2, 10, 1, 21, -3, 19, -1, 8, -1, 13, 2, 15, -3, 11, -2, 19, -2, 16, -5, 10, -1, 9, 4, 12, 3, 15, -1, 15, 4, 16, 3, 7, -4, 7, 2, 3, 5, 7, -1, 16, -9, 14, 7, 1, -8, 12, 2, 4, 3, 12, -1, 16, -4, 23, -4, 14, -2, 10, 1, 13, -5, -14, -5, 18, -2, 27, 1, 9, 2, 10, -6, 11, 5, -10, 4, 6, 4, 12, 0, 8, 1, 9, -2, 10, -6, 11, 1, 17, -5, 16, 2, 15, 0, -2, 6, 9, 2, 16, -4, 0, -9, 6, 8, 8, 0, 5, 10, -11, 6, -12, 4, 1, 11, 12, 7, 13, -1, 10, -5, 14, -11, -9, -5, 19, -2], [-1142, 731, -5, -4, 23, 3, 13, -5, 12, 5, 9, -4, 8, -9, 5, 4, -7, 10, 9, 1, 10, -1, 11, -4, 6, -10, 3, -7, 17, -5, 18, -5, -1, -4, -16, -1, 6, -4, -3, -3, -18, 1, -18, 3, -11, -1, -19, -3, -30, -2, -13, -1, -6, 5, -13, 3, -9, -1, -12, 8, 6, 1, 16, 1, 14, 0, 13, 2, -20, 2, -21, -1, -14, 0, -5, 4, 23, 4, -16, 0, -17, 3, 8, 7, 7, 4, 27, 6, 10, -2], [-1045, 734, -9, -6, -15, 7, 3, 1, 13, 0, 8, -2], [-763, 731, 0, -3, -10, 1, -11, 0, -11, -2, -3, 1, -11, 5, 1, 4, 4, 1, 23, -1, 18, -6], [-866, 732, 8, -7, 9, 8, 26, 5, 17, -11, -1, -6, 19, 3, 10, 3, 22, -5, 14, -4, 1, -5, 19, 3, 10, -7, 24, -4, 9, -4, 9, -9, -18, -5, 24, -6, 15, -3, 15, -9, 15, 0, -3, -7, -17, -12, -12, 4, -16, 10, -13, -1, -1, -6, 10, -6, 14, -5, 4, -2, 6, -10, -3, -7, -13, 2, -25, 8, 14, -8, 11, -6, 1, -4, -27, 4, -21, 6, -12, 5, 3, 3, -15, 5, -14, 5, 0, -3, -29, -2, -9, 4, 7, 7, 19, 0, 20, 2, -3, 3, 4, 5, 12, 10, -2, 4, -4, 4, -15, 5, -21, 3, 7, 2, -11, 7, -9, 0, -8, 4, -5, -3, -18, -2, -36, 3, -22, 3, -16, 1, -8, 4, 10, 4, -14, 0, -3, 10, 8, 9, 10, 4, 26, 3, -8, -6], [-1004, 738, 12, -2, 18, 2, 3, -3, -10, -5, 16, -4, -2, -9, -17, -4, -9, 1, -7, 3, -25, 8, 0, 3, 21, -1, -11, 7, 11, 4], [1436, 732, -15, 0, -21, 1, -1, 1, 9, 4, 13, 1, 14, -4, 1, -3], [-932, 728, -11, -8, -11, 1, -6, 8, 0, 5, 5, 5, 10, 2, 21, 0, 19, -2, -15, -9, -12, -2], [-1205, 714, -26, -5, -5, 4, -23, 6, 3, 3, 8, 8, 9, 7, -10, 6, 34, 1, 14, -2, 25, 0, 10, -3, 11, -4, -13, -3, -24, -7, -13, -7, 0, -4], [1507, 751, -11, -4, -16, 1, -19, 4, 3, 3, 18, -2, 25, -2], [-936, 750, -6, -4, -14, 1, -12, 2, 5, 5, 14, 2, 9, -3, 4, -3], [1451, 756, -8, -8, -37, 0, -16, -2, -20, 7, 5, 6, 13, 2, 27, 0, 36, -5], [-985, 767, 8, -4, 0, -6, -5, -7, -16, -1, -11, 2, 0, 5, -16, 0, -1, 7, 11, 0, 15, 3, 14, 0, 1, 1], [-1082, 762, 4, -4, 9, 2, 10, 0, 2, -5, -6, -5, -34, -2, -25, -4, -15, 0, -2, 3, 21, 5, -45, -2, -14, 2, 14, 10, 9, 3, 28, -4, 18, -6, 17, 0, -14, 9, 9, 4, 11, -1, 3, -5], [575, 707, -6, -1, -32, 2, -3, 4, -18, 3, -1, 5, 10, 2, -1, 6, 20, 8, -9, 1, 24, 9, -3, 5, 23, 5, 33, 7, 33, 1, 17, 4, 20, 1, 7, -4, -7, -3, -36, -5, -30, -4, -31, -10, -15, -10, -16, -9, 2, -9, 19, -8], [-947, 771, 11, -3, 20, 0, 9, -4, -3, -3, 12, -3, 6, -2, 14, 0, 14, -1, 16, 2, 20, 1, 17, -1, 10, -4, 3, -4, -7, -2, -14, -3, -13, 2, -29, -2, -21, 0, -16, 1, -26, 3, -4, 6, -1, 5, -10, 4, -21, 1, -11, 4, 4, 4, 20, -1], [-1162, 776, -1, -7, -8, -4, -9, 0, -19, -4, -16, -2, -14, 2, 17, 8, 21, 6, 15, 0, 14, 1], [1070, 770, 2, -5, 10, 2, 29, 0, 22, -5, 8, -4, -2, -5, -11, -3, -26, -5, -8, -3, 12, -2, 15, -2, 9, 2, 5, -7, 5, 3, 16, 2, 32, -2, 2, -5, 42, -1, 1, 7, 21, -1, 16, 0, 16, -6, 5, -6, -6, -4, 12, -8, 16, -4, 10, 10, 16, -4, 17, 3, 19, -4, 7, 3, 17, -1, -8, 9, 14, 4, 90, -6, 9, -6, 26, -8, 40, 2, 20, -1, 8, -4, -1, -8, 12, -3, 14, 2, 18, 1, 18, -2, 19, 1, 18, -9, 12, 3, -8, 7, 5, 4, 31, -3, 21, 1, 29, -5, 14, -4, 0, -40, -13, -5, -13, 1, 9, -5, 6, -8, 5, -3, 1, -4, -3, -3, -18, 2, -28, -7, -9, -1, -15, -7, -15, -7, -4, -4, -14, 7, -26, -8, -5, 4, -9, -5, -14, 2, -3, -7, -12, -10, 1, -4, 11, -2, -1, -14, -10, -1, -4, -8, 4, -4, -17, -6, -4, -11, -15, -2, -3, -11, -14, -9, -4, 7, -4, 15, -6, 22, 5, 14, 9, 6, 0, 4, 16, 3, 18, 12, 17, 10, 18, 8, 8, 15, -12, -1, -6, -9, -26, -11, -8, 13, -26, -4, -25, -16, 8, -7, -22, -2, -15, -1, 0, 7, -15, 2, -13, -5, -30, 1, -33, -3, -32, -19, -39, -24, 16, -1, 5, -6, 10, -2, 6, 5, 11, -1, 14, -11, 1, -9, -8, -10, -1, -12, -4, -16, -15, -14, -4, -7, -13, -12, -14, -11, -6, -6, -14, -6, -6, 0, -6, 5, -14, -7, -1, -4, -4, 1, -4, -4, -3, -3, 0, -7, -5, -2, -2, -2, -4, -3, -6, -2, -5, -2, 0, -5, -1, -1, 4, -1, 5, -5, 9, -12, 3, -6, 0, -12, -4, -5, -9, -2, -8, -4, -9, -1, -1, 5, 2, 8, -5, 10, 8, 2, -7, 8, -5, 2, -1, -1, -3, -1, -1, 2, -2, 0, -3, 2, 3, 4, 2, 2, -1, 1, 3, 6, -1, 2, -6, 1, -4, 2, -14, -3, -8, -4, -10, -3, 5, 5, -2, 4, 8, 6, -6, 5, -8, -3, -12, -7, -6, -6, -10, -1, -5, -5, 6, -6, 8, -2, 0, -5, 8, -2, 11, 7, 9, -4, 7, 0, 1, -6, -14, -2, -5, -6, -9, -5, -5, -7, 10, -5, 4, -10, 6, -9, 7, -8, 0, -8, -6, -2, 2, -6, 6, -3, -2, -8, -2, -8, -6, -1, -7, -10, -8, -14, -9, -12, -14, -9, -14, -8, -11, -1, -6, -5, -4, 3, -6, -4, -14, -5, -10, -2, -4, -11, -5, 0, -3, 7, 3, 4, -14, 3, -4, -1, -14, -9, -8, -9, -2, -7, 7, -11, 10, -13, 9, -6, 6, -8, 4, -19, -1, -17, -8, -7, -12, -6, -8, -9, -12, -9, -4, 6, 3, 7, -8, 6, -8, 1, -4, 6, -5, 10, -9, 4, -9, 0, 2, 8, -9, 0, -1, -11, -5, -15, -3, -8, 0, -8, 7, 0, 4, -9, 2, -9, 5, -5, 6, -2, 5, -5, 3, -1, 6, -6, 4, -6, 0, -7, -1, -5, 1, -3, 1, -6, 4, -3, 3, -9, 0, -3, -7, -1, -9, 8, -12, 8, -1, 5, -6, 6, -1, 9, -4, 5, 1, 7, -2, 5, -4, 3, -2, 5, -5, 6, -5, 5, -2, -6, -1, 6, 1, 6, 3, 9, -1, 8, 3, 7, -4, 6, 1, 11, -4, 5, -3, 12, -2, 13, -4, 8, -7, -5, -11, -7, -6, 1, -6, 2, 3, 13, -2, 9, -8, 12, 2, 3, -6, 2, -7, 8, -3, 5, -1, 5, -2, 5, -4, 6, -9, 0, 1, -4, -3, -6, -5, 2, -1, -1, -3, 1, -4, 1, -1, -4, -7, 0, -12, -2, 0, -8, -5, -5, -14, -7, -12, -12, -7, -6, -10, -7, 0, -4, -5, -3, -9, -3, -5, -1, -3, -8, 2, -13, 1, -8, -4, -9, 0, -17, -6, -1, -4, -8, 3, -3, -9, -3, -4, -6, -4, -3, -9, 9, -5, 14, -4, 10, -3, 5, -5, 9, -3, 13, -2, 6, -9, 14, -4, 19, -3, 13, 0, 12, -2, 10, -14, -6, -7, 1, -13, 12, 4, 4, -3, 3, -11, 9, -8, 2, -3, 8, -7, 7, -19, -2, -16, 0, -14, -1, -19, 3, -11, 2, -11, 1, -4, 13, -5, 1, -8, -1, -10, -5, -12, 3, -10, 8, -10, 3, -6, 9, -8, 13, -5, -1, -7, 3, -3, -4, -6, 1, 2, -5, -1, -2, 3, -7, 4, -9, 5, -2, 2, -4, 7, -4, 0, -4, -1, -4, 1, -3, 3, -3, 2, -3, 1, -2, -1, 7, 3, 5, 3, 1, 3, -3, 0, -6, -2, -6, 2, -4, 2, 1, 0, -3, 8, 2, 8, 0, 6, -1, 7, 7, 7, 6, 7, 7, 3, 3, 1, -1, -1, -4, -1, -2, 1, -8, 4, -7, 6, -3, 7, -2, 6, -1, 5, -6, 3, -3, 3, -2, 0, -2, -4, -6, -1, -3, -4, -3, -4, -7, -5, 1, -2, -3, -1, -5, 1, -6, -1, -2, -5, 0, -6, -3, -1, -5, -2, -2, -6, 0, -4, -3, 0, -4, -5, -2, -6, 0, -6, -3, -5, 0, -7, -3, -2, -5, 0, -3, -10, -4, -16, -5, -9, -7, -5, -1, -3, 1, -5, -4, -7, -2, -8, -1, -3, 0, -2, -3, -3, 0, -1, -3, -5, 0, -3, -1, -7, 0, -3, 6, 1, 6, -2, 3, -2, 7, -3, 4, 2, 1, -1, 4, 1, 2, 0, 4, -2, 5, -3, 3, 0, 4, -5, 3, -6, 9, -3, 8, -7, 7, -4, 1, -7, 10, -1, 7, 1, 6, -6, 11, -5, 4, -5, 2, -3, 6, 0, 2, -3, 5, -3, 2, -4, 8, -6, 8, -5, 7, -5, 0, 2, 5, 0, 4, 2, 4, -1, 1, -3, -4, -2, -8, -2, -5, -3, -2, -3, 4, -5, 4, -7, 15, -1, -1, 4, -11, 6, -10, 8, -16, 4, -5, 3, -6, 9, -11, -2, -1, 0, -7, 12, -9, 2, -2, 3, -10, -2, -2, 1, -10, 4, -12, 4, -2, 5, -4, 6, -12, 3, -9, 5, -5, 14, -9, 5, -6, 6, -6, 3, -3, 5, -3, 2, -3, 0, -4, -6, -3, 4, -2, 4, -2, 2, -4, 4, -5, 5, 0, 10, 3, 10, 1, 9, 3, 5, 1, 4, 2, 5, 0, 4, 0, 4, 2, 6, 1, 4, 3, 4, 0, 0, -3, -1, -5, 0, -6, -2, -3, -2, -11, -5, -11, -6, -13, -9, -15, -9, -11, -11, -13, -10, -9, -15, -9, -10, -8, -11, -12, -2, -5, -2, -3, -7, -4, -3, -4, -3, -1, -2, -7, -3, -4, -2, -6, -4, -4, -5, -12, 1, -6, 6, -3, 1, -3, -3, -6, 1, -3, -1, -5, 3, -6, 4, -10, 4, -2, 2, -5, -1, -10, 2, -8, 0, -16, 2, -5, -3, -7, -4, -7, -6, -6, -10, -4, -11, -5, -11, -11, -4, -1, -7, -8, -4, -2, -1, -7, 5, -8, 2, -5, 0, -3, 2, 0, -1, -10, -1, -4, 2, -2, -1, -4, -5, -4, -8, -3, -12, -6, -4, -3, 1, -4, 2, -1, -1, -5, -2, -8, -1, -8, -3, -5, -7, -5, -2, -1, -4, -5, -3, -5, -5, -7, -12, -11, -7, -6, -7, -4, -11, -4, -5, -1, -1, -2, -6, 1, -5, -2, -11, 2, -6, -1, -4, 0, -11, -4, -8, -1, -6, -4, -5, 0, -4, 3, -3, 1, -5, 4, 0, -1, -2, 2, 1, 6, -4, 7, 3, 2, 0, 7, -6, 10, -5, 8, -8, 13, -7, 8, -4, 7, -2, 10, -3, 7, -3, 15, 0, 12, -1, 6, -4, 4, -5, 8, -6, 12, -2, 7, -8, 9, -1, 8, -1, 6, 2, 9, 3, 9, 1, 5, 3, 9, 2, 4, 6, 6, 3, 5, 1, 7, 0, 6, -3, 3, -3, 6, -2, 6, 0, 2, 3, 4, -3, 10, -2, 7, -5, 6, 1, 2, -1, 3, -3, 8, -8, 10, -10, 10, -7, 9, -6, 10, 0, 3, 2, 3, 3, 8, 2, 7, -2, 2, 3, 11, 2, 8, -4, 6, -5, 2, -2, 5, -2, 1, 0, 3, -10, -4, -4, 1, -4, -3, -8, 1, -5, 6, -4, 7, -7, 7, -7, 0, -9, 0, -8, -2, -8, -2, -16, -6, -6, -3, -9, -3, -9, 3, -4, 0, -7, 2, -6, 0, -12, -2, -7, -3, -10, -4, -2, 1, -3, 0, -10, 4, -9, 8, -9, 5, -6, 7, -3, 1, -7, 4, -5, 5, -2, 4, -1, 7, -5, 6, -4, 4, -2, 1, -3, 2, -1, 5, -1, 2, -3, 1, -6, 5, -4, 0, -2, 3, 0, 2, -3, 2, -1, 2, -1, 8, 1, 4, -4, 8, -5, 3, 4, 2, 5, 7, 2, 5, 0, 6, 2, 5, 2, 9, -2, 10, -1, 5, 1, 5, -2, 5, -6, 4, 1, 4, 0, 5, 4, 3, 3, 5, 0, 3, 3, 7, 6, 7, 3, 1, 3, 6, 0, 5, 4, 7, 6, 3, 7, 10, 5, 4, 9, 1, 8, 7, 5, 3, 8, 8, -2, 13, 4, 8, 1, 6, 6, 6, 10, 5, 8, 4, 7, 10, 3, 7, 7, 0, 6, -5, 10, 1, 10, -2, 4, 0, 10, 5, 11, 2, 6, 4, 10, 3, 17, 2, 16, 1, 5, -2, 10, 4, 10, 0, 4, -2, 7, 0, 11, 5, 7, -2, 0, -5, 8, 4, 1, -2, -5, -5, 0, -5, 3, -2, -1, -9, -7, -5, 2, -5, 6, 0, 2, -5, 4, -2, 12, -3, 4, 1, 8, -2, 13, -4, 5, -9, 9, -2, 14, -4, 11, -5, 5, 2, 5, 5, -3, 8, 3, 4, 8, 5, 6, 1, 14, -2, 3, -4, 4, 0, 3, -2, 10, -1, 3, -3, 13, 0, 10, -3, 10, -3, 4, -1, 8, 3, 4, 3, 9, 1, 7, -2, 3, -5, 2, 4, 8, -3, 8, 0, 5, 2, 3, 3, -1, 1, 3, 5, 2, 7, 1, 3, 4, 8, 5, 7, -1, 8, 2, 4, -3, 5, 4, 4, -6, -1, -9, 2, -7, -6, -15, -1, -8, 5, -11, 1, -2, -4, -7, -2, -10, 6, -11, 0, -6, 10, -7, 5, 5, 8, -6, 5, 11, 9, 15, 1, 4, 7, 19, -1, 12, 6, 12, 3, 17, 0, 17, -7, 14, -4, 12, 2, 9, -1, 12, 5, 1, 5, -2, 6, -6, 4, -6, 1, -3, 3, -13, 9, -12, 4, -8, 5, 7, 2, 8, 8, -5, 4, 14, 4, 0, 3, -9, -2, -8, -1, -6, -3, -10, -1, -8, -3, 0, -6, 5, -3, 10, 1, -2, -4, -11, -2, -13, -5, -6, 2, 2, 4, -10, 3, 1, 2, 10, 4, -3, 2, -16, 2, 0, 4, -10, -1, -3, -6, -8, -7, 0, -3, -5, -2, -3, 1, -2, -12, -6, -4, -3, -7, 3, -6, 1, -4, 9, -3, -2, -2, -12, -1, -4, -3, -8, -5, -4, 4, 1, 2, -7, 1, -5, 0, -12, -2, 7, -6, -5, -1, -6, 0, -5, 5, -2, -2, 2, -6, 6, -5, -4, -2, 5, -5, 5, -3, 0, -5, -9, 2, 3, -5, -6, -1, 4, -9, -7, 0, -8, 4, -4, 8, -2, 7, -4, 5, -5, 5, 0, 3, -2, 1, 0, 2, -6, 4, -1, 4, 1, 7, 1, 3, -1, 2, -2, 1, -3, 3, -4, 2, -10, 4, -6, 3, -9, 3, -8, 7, 2, 1, -5, 4, 0, 4, -6, 1, -3, -4, -3, 3, 0, 4, 2, 1, -8, 1, -8, -3, 1, -5, -1, -3, 3, -5, 9, -5, 5, -8, 11, -8, 8, 0, 3, -3, -3, -2, 9, -3, 7, -3, 9, -5, 1, -2, -2, -4, -6, 5, -8, 1, -5, -6, 8, -4, -1, -5, -5, -1, -5, -8, -4, -1, 0, 3, 2, 6, 2, 2, -4, 5, -3, 5, -4, 2, -3, 4, -6, 2, -5, 4, -7, 1, -8, 4, -9, 7, -7, 5, -3, 10, -5, 1, -8, 4, -5, -2, -5, -4, -5, -1, -9, -6, -19, 3, -15, -3, -1, -6, 0, -6, -9, -7, -13, -2, -1, -3, -6, -6, -4, -8, 4, -6, -6, -4, -2, -7, -7, -2, -7, -7, -13, 0, -10, 0, -6, -4, -4, -4, -5, 1, -3, 4, -3, 5, -10, 2, -4, -3, -5, 2, -5, -1, 2, 8, -1, 6, -5, 1, -2, 3, 1, 7, 4, 4, 0, 4, 2, 6, 0, 4, -2, 3, 0, 4, 0, 7, -4, 4, 14, 7, 12, -1, 14, 0, 11, -2, 8, 1, 16, -1, 5, 6, 2, 20, -10, 11, -8, 5, -15, 4, -1, 7, 13, 2, 17, -3, -3, 12, 9, -5, 23, 8, 3, 8, 9, 2, 8, 2, 5, 3, 9, 15, 14, 4, 8, 0, 2, 2, 8, 0, 2, -2, 7, 5, -2, 4, -1, 6, -4, 5, 0, 10, 2, 3, 2, 3, 9, 1, 4, 2, 8, 3, -1, -5, -2, -3, 1, -3, 5, -1, -2, -4, -3, 1, -7, -7, 2, -5, 0, -4, 11, -2, -1, -4, 11, 2, 5, 3, 11, -4, 5, -3, 7, 3, 16, 4, 12, 4, 10, -2, 1, -3, 10, 0, 2, 5, 14, 3, -2, 8, 0, 8, 5, 6, 9, 4, 8, -8, 8, 0, 2, 8, 1, 6, -3, -1, -7, 3, -1, 6, 13, 3, 13, 1, 10, -2, 11, 1, 11, 5, -10, 5, -18, -1, -18, -3, -16, -3, -6, 6, -10, 3, 2, 10, -4, 9, 4, 6, 9, 6, 23, 11, 7, 2, -1, 4, -14, 5, -17, -3, -10, -7, 2, -6, -16, -8, -20, -9, -7, -14, 7, -7, 10, -5, -9, -11, -11, -3, -4, -17, -5, -9, -12, 1, -6, -8, -12, 0, -3, 9, -8, 11, -8, 15, -6, 6, -20, -12, -14, -2, -13, 5, -4, 11, -3, 23, 9, 6, 27, 9, 19, 10, 19, 14, 24, 19, 16, 8, 28, 12, 22, 5, 16, -1, 15, 8, 19, 0, 18, 2, 31, -7, -13, -3, 11, -6, 10, 3, 17, -6, 27, -2, 38, -12, 8, -4, 0, -7, -11, -5, -16, -3, -45, 8, -7, -2, 16, -7, 1, -15, 13, -3, 8, -3, 1, 5, -6, 5, 7, 3, 24, -6, 8, 3, -6, 7, 23, 10, 9, -1, 9, -3, 6, 7, -8, 6, 5, 6, -7, 6, 28, -3, 5, -6, -12, -1, 0, -6, 7, -3, 16, 2, 2, 6, 21, 5, 35, 9, 8, -1, -10, -6, 12, -1, 7, 3, 19, 1, 15, 4, 11, -6, 12, 6, -11, 6, 6, 4, 29, -4, 14, -3, 36, -11, 7, 5, -10, 5, -1, 3, -12, 1, 4, 4, -6, 8, 0, 3, 18, 9, 7, 9, 7, 2, 27, -2, 2, -6, -10, -8, 7, -3, 3, -7, -2, -14, 11, -6, -5, -7, -19, -14, 11, -1, 4, 3, 11, 3, 3, 5, 9, 5, -6, 5, 4, 7, -11, 1, -2, 5, 8, 10, -13, 8, 18, 7, -2, 7, 5, 1, 5, -6, -4, -10, 11, -1, -5, 7, 17, 4, 21, 0, 18, -5, -9, 8, -1, 10, 18, 3, 24, -1, 21, 1, -8, 6, 12, 6, 11, 0, 20, 5, 26, 2, 3, 2, 27, 1, 8, -2, 22, 5, 19, 0, 2, 5, 10, 4, 24, 4, 17, -3, -14, -3, 23, -1], [-938, 775, -5, 0, -19, 1, -2, 2, 20, 0, 7, -2, -1, -1], [-1102, 777, -19, -3, -14, 3, 8, 4, 14, 1, 14, -2, -3, -3], [247, 779, -22, -5, -18, 3, 7, 2, -6, 4, 21, 2, 4, -4, 14, -2], [-1097, 786, -12, -2, -16, 0, 0, 2, 10, 2, 5, 0, 13, -2], [-958, 781, -15, -2, -8, 2, -5, 4, 0, 4, 13, -1, 5, 0, 12, -4, -2, -3], [-1001, 783, 4, -4, -16, 1, -16, 3, -23, 1, 10, 3, -12, 2, -1, 4, 20, -1, 27, -4, 7, -5], [1051, 783, -57, -4, 19, 13, 8, 1, 7, 0, 26, -6, -3, -4], [183, 797, 32, -7, -25, -4, -5, -8, -9, -2, -5, -8, -12, 0, -21, 6, 9, 3, -15, 3, -20, 9, -8, 8, 28, 3, 5, -3, 14, 0, 4, 3, 15, 1, 13, -4], [254, 804, 20, -3, -15, -6, -29, -1, -29, 2, -2, 2, -14, 1, -11, 4, 31, 3, 14, -2, 10, 3, 25, -3], [511, 805, -13, -1, -9, -1, -1, -1, -12, -2, -11, 2, 6, 4, -23, 0, 20, 2, 15, 0, 2, -3, 6, 3, 9, 1, 15, -2, -4, -2], [999, 789, -21, -1, -28, 2, -17, 4, -8, 7, -13, 2, 26, 7, 21, 3, 20, -6, 23, -9, -3, -9], [-870, 797, 12, -4, -14, -3, -18, -7, -18, -1, -21, 1, -11, 5, 1, 3, 8, 3, -19, 0, -11, 3, -6, 5, 7, 4, 7, 3, 10, 1, -4, 2, 23, 1, 13, -6, 17, -2, 16, -2, 8, -6], [-685, 831, 27, -1, 21, -1, 19, -3, -1, -2, -24, -5, -25, -2, -9, -2, 22, 0, -23, -6, -17, -3, -17, -8, -20, -2, -7, -2, -30, -1, 14, -1, -7, -2, 8, -5, -9, -3, -16, -3, -5, -4, -14, -3, 2, -2, 17, 0, 0, -2, -27, -6, -26, 3, -29, -2, -15, 1, -19, 1, -1, 5, 18, 2, -5, 7, 7, 1, 26, -5, -13, 7, -17, 2, 8, 4, 18, 2, 3, 3, -14, 4, -4, 6, 27, -1, 8, -1, 16, 4, -23, 1, -35, -1, -18, 4, -8, 4, -12, 3, -2, 3, 15, 2, 12, 0, 19, 2, 15, 4, 12, -1, 11, -3, 8, 6, 13, 1, 18, 1, 31, 1, 5, -1, 29, 1, 21, 0, 22, -1], [-271, 835, 63, -8, -19, -4, -38, 0, -54, -1, 5, -2, 35, 1, 31, -3, 19, 3, 8, -4, -11, -5, 26, 3, 48, 4, 30, -2, 6, -4, -41, -7, -5, -2, -32, -2, 23, -1, -12, -7, -8, -6, 0, -12, 12, -6, -15, -1, -17, -3, 19, -5, 2, -9, -11, 0, 13, -9, -22, -1, 12, -4, -4, -3, -14, -2, -14, 0, 13, -7, 0, -4, -20, 4, -5, -3, 14, -2, 13, -6, 3, -8, -17, -2, -8, 4, -12, 5, 3, -6, -12, -6, 27, 0, 14, -1, -27, -8, -27, -8, -30, -4, -11, 0, -10, -4, -14, -10, -22, -7, -6, -1, -14, -2, -14, -2, -9, -7, 0, -7, -5, -6, -16, -8, 4, -8, -5, -8, -5, -10, -14, -1, -15, 9, -20, 0, -9, 5, -7, 10, -17, 12, -5, 7, -2, 9, -14, 9, 4, 7, -7, 4, 10, 12, 15, 3, 4, 4, 2, 8, -11, -3, -6, -2, -9, -1, -12, 3, -1, 7, 4, 5, 10, 0, 20, -2, -17, 6, -9, 3, -10, -1, -8, 3, 11, 9, -6, 4, -8, 6, -12, 11, -13, 4, 0, 4, -27, 6, -21, 1, -27, -1, -24, 0, -12, 3, -17, 6, 26, 3, 20, 1, -42, 2, -23, 4, 1, 4, 38, 5, 37, 5, 4, 4, -27, 3, 8, 4, 35, 7, 15, 1, -5, 5, 24, 2, 31, 2, 31, 0, 11, -3, 26, 5, 24, -3, 14, -1, 21, -3, -24, 5, 1, 4, 34, 6, 35, 0, 13, 3, 35, 1, 80, -1]];

;const POLSPIS = { "PL-DS": ["02", [["Powiat Bolesławiecki", "Bolesławiec", "Nowogrodziec"], ["Powiat Dzierżoniowski", "Dzierżoniów", "Bielawa", "Pieszyce", "Piława Górna", "Niemcza"], ["Powiat Górowski", "Góra", "Wąsosz"], ["Powiat Głogowski", "Głogów"], ["Powiat Jaworski", "Jawor", "Bolków"], ["Powiat Kamiennogórski", "Kamienna Góra", "Lubawka"], ["Powiat Karkonoski", "Kowary", "Szklarska Poręba", "Piechowice", "Karpacz"], ["Powiat Kłodzki", "Kłodzko", "Nowa Ruda", "Bystrzyca Kłodzka", "Kudowa-Zdrój", "Radków", "Lądek-Zdrój", "Stronie Śląskie", "Szczytna", "Międzylesie"], ["Powiat Legnicki", "Chojnów", "Prochowice"], ["Powiat Lubański", "Lubań", "Leśna", "Olszyna", "Świeradów-Zdrój"], ["Powiat Lubiński", "Lubin", "Ścinawa"], ["Powiat Lwówecki", "Lwówek Śląski", "Gryfów Śląski", "Mirsk", "Lubomierz", "Wleń"], ["Powiat Milicki", "Milicz"], ["Powiat Oleśnicki", "Oleśnica", "Syców", "Twardogóra", "Bierutów", "Międzybórz"], ["Powiat Oławski", "Oława", "Jelcz-Laskowice"], ["Powiat Polkowicki", "Polkowice", "Chocianów", "Przemków"], ["Powiat Strzeliński", "Strzelin", "Wiązów"], ["Powiat Trzebnicki", "Trzebnica", "Oborniki Śląskie", "Żmigród", "Prusice"], ["Powiat Wałbrzyski", "Boguszów-Gorce", "Głuszyca", "Mieroszów", "Szczawno-Zdrój", "Jedlina-Zdrój"], ["Powiat Wołowski", "Wołów", "Brzeg Dolny"], ["Powiat Wrocławski", "Kąty Wrocławskie", "Siechnice", "Sobótka"], ["Powiat Zgorzelecki", "Zgorzelec", "Bogatynia", "Pieńsk", "Węgliniec", "Zawidów"], ["Powiat Ząbkowicki", "Ząbkowice Śląskie", "Ziębice", "Kamieniec Ząbkowicki", "Bardo", "Złoty Stok"], ["Powiat Złotoryjski", "Złotoryja", "Świerzawa", "Wojcieszów"], ["Powiat Średzki", "Środa Śląska", "Miękinia"], ["Powiat Świdnicki", "Świdnica", "Strzegom", "Świebodzice", "Żarów", "Jaworzyna Śląska"], ["Jelenia Góra"], ["Legnica"], ["Wałbrzych"], ["Wrocław"]]], "PL-KP": ["04", [["Powiat Aleksandrowski", "Aleksandrów Kujawski", "Ciechocinek", "Nieszawa"], ["Powiat Brodnicki", "Brodnica", "Jabłonowo Pomorskie", "Górzno"], ["Powiat Bydgoski", "Koronowo", "Solec Kujawski"], ["Powiat Chełmiński", "Chełmno"], ["Powiat Golubsko-dobrzyński", "Golub-Dobrzyń", "Kowalewo Pomorskie"], ["Powiat Grudziądzki", "Łasin", "Radzyń Chełmiński"], ["Powiat Inowrocławski", "Inowrocław", "Kruszwica", "Gniewkowo", "Janikowo", "Pakość"], ["Powiat Lipnowski", "Lipno", "Dobrzyń nad Wisłą", "Skępe", "Kikół", "Bobrowniki"], ["Powiat Mogileński", "Mogilno", "Strzelno"], ["Powiat Nakielski", "Nakło nad Notecią", "Szubin", "Kcynia", "Mrocza"], ["Powiat Radziejowski", "Piotrków Kujawski", "Radziejów"], ["Powiat Rypiński", "Rypin"], ["Powiat Sępoleński", "Sępólno Krajeńskie", "Więcbork", "Kamień Krajeński"], ["Powiat Toruński", "Chełmża"], ["Powiat Tucholski", "Tuchola"], ["Powiat Wąbrzeski", "Wąbrzeźno"], ["Powiat Włocławski", "Brześć Kujawski", "Lubraniec", "Izbica Kujawska", "Lubień Kujawski", "Chodecz", "Kowal"], ["Powiat Świecki", "Świecie", "Nowe", "Pruszcz"], ["Powiat Żniński", "Żnin", "Barcin", "Łabiszyn", "Janowiec Wielkopolski", "Gąsawa"], ["Bydgoszcz"], ["Grudziądz"], ["Toruń"], ["Włocławek"]]], "PL-LU": ["06", [["Powiat Bialski", "Międzyrzec Podlaski", "Piszczac", "Terespol", "Janów Podlaski"], ["Powiat Biłgorajski", "Biłgoraj", "Józefów", "Tarnogród", "Frampol", "Turobin", "Goraj"], ["Powiat Chełmski", "Siedliszcze", "Rejowiec", "Rejowiec Fabryczny"], ["Powiat Hrubieszowski", "Hrubieszów"], ["Powiat Janowski", "Janów Lubelski", "Modliborzyce"], ["Powiat Krasnostawski", "Krasnystaw", "Izbica"], ["Powiat Kraśnicki", "Kraśnik", "Annopol", "Urzędów"], ["Powiat Lubartowski", "Lubartów", "Kamionka", "Kock", "Ostrów Lubelski"], ["Powiat Lubelski", "Bełżyce", "Bychawa"], ["Powiat Opolski", "Opole Lubelskie", "Poniatowa", "Józefów nad Wisłą"], ["Powiat Parczewski", "Parczew"], ["Powiat Puławski", "Puławy", "Nałęczów", "Końskowola", "Kurów", "Kazimierz Dolny", "Wąwolnica"], ["Powiat Radzyński", "Radzyń Podlaski", "Czemierniki"], ["Powiat Rycki", "Ryki", "Dęblin"], ["Powiat Tomaszowski", "Tomaszów Lubelski", "Lubycza Królewska", "Łaszczów", "Tyszowce"], ["Powiat Włodawski", "Włodawa"], ["Powiat Zamojski", "Szczebrzeszyn", "Krasnobród", "Zwierzyniec"], ["Powiat Łukowski", "Łuków", "Stoczek Łukowski"], ["Powiat Łęczyński", "Łęczna"], ["Powiat Świdnicki", "Świdnik", "Piaski"], ["Biała Podlaska"], ["Chełm"], ["Lublin"], ["Zamość"]]], "PL-LB": ["08", [["Powiat Gorzowski", "Kostrzyn nad Odrą", "Witnica"], ["Powiat Krośnieński", "Krosno Odrzańskie", "Gubin"], ["Powiat Międzyrzecki", "Międzyrzecz", "Skwierzyna", "Trzciel"], ["Powiat Nowosolski", "Nowa Sól", "Kożuchów", "Otyń", "Bytom Odrzański", "Nowe Miasteczko"], ["Powiat Strzelecko-drezdenecki", "Drezdenko", "Strzelce Krajeńskie", "Dobiegniew"], ["Powiat Sulęciński", "Sulęcin", "Torzym", "Lubniewice"], ["Powiat Słubicki", "Słubice", "Rzepin", "Cybinka", "Ośno Lubuskie"], ["Powiat Wschowski", "Wschowa", "Sława", "Szlichtyngowa"], ["Powiat Zielonogórski", "Sulechów", "Czerwieńsk", "Nowogród Bobrzański", "Babimost", "Kargowa"], ["Powiat Świebodziński", "Świebodzin", "Zbąszynek"], ["Powiat Żagański", "Żagań", "Szprotawa", "Iłowa", "Małomice", "Gozdnica"], ["Powiat Żarski", "Żary", "Lubsko", "Jasień", "Brody", "Łęknica"], ["Gorzów Wielkopolski"], ["Zielona Góra"]]], "PL-LD": ["10", [["Powiat Bełchatowski", "Bełchatów", "Zelów"], ["Powiat Brzeziński", "Brzeziny", "Jeżów"], ["Powiat Kutnowski", "Kutno", "Żychlin", "Krośniewice", "Dąbrowice"], ["Powiat Opoczyński", "Opoczno", "Drzewica", "Żarnów", "Białaczów"], ["Powiat Pabianicki", "Pabianice", "Konstantynów Łódzki", "Lutomiersk"], ["Powiat Pajęczański", "Działoszyn", "Pajęczno"], ["Powiat Piotrkowski", "Sulejów", "Rozprza", "Wolbórz"], ["Powiat Poddębicki", "Poddębice", "Uniejów"], ["Powiat Radomszczański", "Radomsko", "Przedbórz", "Kamieńsk"], ["Powiat Rawski", "Rawa Mazowiecka", "Biała Rawska"], ["Powiat Sieradzki", "Sieradz", "Błaszki", "Warta", "Złoczew"], ["Powiat Skierniewicki", "Bolimów"], ["Powiat Tomaszowski", "Tomaszów Mazowiecki", "Ujazd", "Inowłódz"], ["Powiat Wieluński", "Wieluń", "Osjaków"], ["Powiat Wieruszowski", "Wieruszów", "Lututów", "Bolesławiec"], ["Powiat Zduńskowolski", "Zduńska Wola", "Szadek"], ["Powiat Zgierski", "Zgierz", "Aleksandrów Łódzki", "Ozorków", "Głowno", "Stryków", "Parzęczew"], ["Powiat Łaski", "Łask"], ["Powiat Łowicki", "Łowicz", "Kiernozia"], ["Powiat Łódzki Wschodni", "Koluszki", "Tuszyn", "Rzgów"], ["Powiat Łęczycki", "Łęczyca", "Piątek", "Grabów"], ["Piotrków Trybunalski"], ["Skierniewice"], ["Łódź"]]], "PL-MA": ["12", [["Powiat Bocheński", "Bochnia", "Nowy Wiśnicz"], ["Powiat Brzeski", "Brzesko", "Czchów"], ["Powiat Chrzanowski", "Chrzanów", "Trzebinia", "Libiąż", "Alwernia"], ["Powiat Dąbrowski", "Dąbrowa Tarnowska", "Szczucin"], ["Powiat Gorlicki", "Gorlice", "Biecz", "Bobowa"], ["Powiat Krakowski", "Skawina", "Krzeszowice", "Słomniki", "Skała", "Świątniki Górne"], ["Powiat Limanowski", "Limanowa", "Mszana Dolna"], ["Powiat Miechowski", "Miechów", "Książ Wielki"], ["Powiat Myślenicki", "Myślenice", "Dobczyce", "Sułkowice"], ["Powiat Nowosądecki", "Stary Sącz", "Krynica-Zdrój", "Muszyna", "Piwniczna-Zdrój", "Grybów"], ["Powiat Nowotarski", "Nowy Targ", "Czarny Dunajec", "Rabka-Zdrój", "Szczawnica"], ["Powiat Olkuski", "Olkusz", "Wolbrom", "Bukowno"], ["Powiat Oświęcimski", "Oświęcim", "Kęty", "Brzeszcze", "Chełmek", "Zator"], ["Powiat Proszowicki", "Proszowice", "Nowe Brzesko", "Koszyce"], ["Powiat Suski", "Maków Podhalański", "Sucha Beskidzka", "Jordanów"], ["Powiat Tarnowski", "Żabno", "Tuchów", "Wojnicz", "Zakliczyn", "Ryglice", "Ciężkowice", "Radłów"], ["Powiat Tatrzański", "Zakopane"], ["Powiat Wadowicki", "Andrychów", "Wadowice", "Kalwaria Zebrzydowska"], ["Powiat Wielicki", "Wieliczka", "Niepołomice"], ["Kraków"], ["Nowy Sącz"], ["Tarnów"]]], "PL-MZ": ["14", [["Powiat Białobrzeski", "Białobrzegi", "Wyśmierzyce"], ["Powiat Ciechanowski", "Ciechanów", "Glinojeck"], ["Powiat Garwoliński", "Garwolin", "Pilawa", "Żelechów", "Maciejowice", "Łaskarzew"], ["Powiat Gostyniński", "Gostynin", "Sanniki"], ["Powiat Grodziski", "Grodzisk Mazowiecki", "Milanówek", "Podkowa Leśna"], ["Powiat Grójecki", "Grójec", "Warka", "Mogielnica", "Nowe Miasto nad Pilicą"], ["Powiat Kozienicki", "Kozienice", "Głowaczów", "Magnuszew"], ["Powiat Legionowski", "Legionowo", "Serock"], ["Powiat Lipski", "Lipsko", "Sienno", "Ciepielów", "Solec nad Wisłą"], ["Powiat Makowski", "Maków Mazowiecki", "Różan"], ["Powiat Miński", "Mińsk Mazowiecki", "Sulejówek", "Halinów", "Mrozy", "Siennica", "Stanisławów", "Cegłów", "Dobre", "Kałuszyn"], ["Powiat Mławski", "Mława"], ["Powiat Nowodworski", "Nowy Dwór Mazowiecki", "Nasielsk", "Zakroczym"], ["Powiat Ostrowski", "Ostrów Mazowiecka", "Małkinia Górna", "Brok"], ["Powiat Ostrołęcki", "Myszyniec"], ["Powiat Otwocki", "Otwock", "Józefów", "Karczew", "Osieck"], ["Powiat Piaseczyński", "Piaseczno", "Góra Kalwaria", "Konstancin-Jeziorna", "Tarczyn"], ["Powiat Pruszkowski", "Pruszków", "Brwinów", "Piastów"], ["Powiat Przasnyski", "Przasnysz", "Chorzele"], ["Powiat Przysuski", "Przysucha", "Gielniów", "Odrzywół"], ["Powiat Pułtuski", "Pułtusk"], ["Powiat Płocki", "Gąbin", "Bodzanów", "Drobin", "Staroźreby", "Wyszogród"], ["Powiat Płoński", "Płońsk", "Czerwińsk nad Wisłą", "Sochocin", "Nowe Miasto", "Raciąż"], ["Powiat Radomski", "Pionki", "Skaryszew", "Iłża", "Jedlnia-Letnisko", "Przytyk"], ["Powiat Siedlecki", "Mordy"], ["Powiat Sierpecki", "Sierpc"], ["Powiat Sochaczewski", "Sochaczew"], ["Powiat Sokołowski", "Sokołów Podlaski", "Kosów Lacki"], ["Powiat Szydłowiecki", "Szydłowiec", "Jastrząb"], ["Powiat Warszawski Zachodni", "Łomianki", "Ożarów Mazowiecki", "Błonie"], ["Powiat Wołomiński", "Wołomin", "Ząbki", "Marki", "Radzymin", "Kobyłka", "Tłuszcz", "Zielonka", "Jadów"], ["Powiat Wyszkowski", "Wyszków"], ["Powiat Węgrowski", "Łochów", "Węgrów"], ["Powiat Zwoleński", "Zwoleń", "Kazanów"], ["Powiat Łosicki", "Łosice"], ["Powiat Żuromiński", "Żuromin", "Lubowidz", "Bieżuń"], ["Powiat Żyrardowski", "Żyrardów", "Mszczonów", "Wiskitki"], ["Ostrołęka"], ["Płock"], ["Radom"], ["Siedlce"], ["Warszawa"]]], "PL-OP": ["16", [["Powiat Brzeski", "Brzeg", "Grodków", "Lewin Brzeski"], ["Powiat Głubczycki", "Głubczyce", "Kietrz", "Branice", "Baborów"], ["Powiat Kluczborski", "Kluczbork", "Wołczyn", "Byczyna"], ["Powiat Krapkowicki", "Krapkowice", "Zdzieszowice", "Gogolin", "Strzeleczki"], ["Powiat Kędzierzyńsko-kozielski", "Kędzierzyn-Koźle"], ["Powiat Namysłowski", "Namysłów"], ["Powiat Nyski", "Nysa", "Głuchołazy", "Otmuchów", "Paczków", "Korfantów"], ["Powiat Oleski", "Olesno", "Praszka", "Dobrodzień", "Gorzów Śląski"], ["Powiat Opolski", "Ozimek", "Niemodlin", "Prószków", "Tułowice"], ["Powiat Prudnicki", "Prudnik", "Głogówek", "Biała"], ["Powiat Strzelecki", "Strzelce Opolskie", "Zawadzkie", "Leśnica", "Ujazd", "Kolonowskie"], ["Opole"]]], "PL-PK": ["18", [["Powiat Bieszczadzki", "Ustrzyki Dolne"], ["Powiat Brzozowski", "Brzozów"], ["Powiat Dębicki", "Dębica", "Pilzno", "Brzostek"], ["Powiat Jarosławski", "Jarosław", "Pruchnik", "Radymno"], ["Powiat Jasielski", "Jasło", "Kołaczyce"], ["Powiat Kolbuszowski", "Kolbuszowa"], ["Powiat Krośnieński", "Rymanów", "Jedlicze", "Dukla", "Iwonicz-Zdrój"], ["Powiat Leski", "Lesko"], ["Powiat Leżajski", "Nowa Sarzyna", "Leżajsk"], ["Powiat Lubaczowski", "Lubaczów", "Narol", "Cieszanów", "Oleszyce"], ["Powiat Mielecki", "Mielec", "Radomyśl Wielki", "Przecław"], ["Powiat Niżański", "Nisko", "Rudnik nad Sanem", "Ulanów"], ["Powiat Przemyski", "Dubiecko", "Bircza"], ["Powiat Przeworski", "Przeworsk", "Kańczuga", "Sieniawa", "Jawornik Polski"], ["Powiat Ropczycko-sędziszowski", "Ropczyce", "Sędziszów Małopolski"], ["Powiat Rzeszowski", "Boguchwała", "Głogów Małopolski", "Sokołów Małopolski", "Błażowa", "Tyczyn", "Dynów"], ["Powiat Sanocki", "Sanok", "Zagórz"], ["Powiat Stalowowolski", "Stalowa Wola", "Zaklików"], ["Powiat Strzyżowski", "Strzyżów"], ["Powiat Tarnobrzeski", "Nowa Dęba", "Baranów Sandomierski"], ["Powiat Łańcucki", "Łańcut"], ["Krosno"], ["Przemyśl"], ["Rzeszów"], ["Tarnobrzeg"]]], "PL-PD": ["20", [["Powiat Augustowski", "Augustów", "Lipsk"], ["Powiat Białostocki", "Łapy", "Wasilków", "Supraśl", "Choroszcz", "Czarna Białostocka", "Zabłudów", "Michałowo", "Tykocin", "Suraż"], ["Powiat Bielski", "Bielsk Podlaski", "Brańsk"], ["Powiat Grajewski", "Grajewo", "Szczuczyn", "Rajgród"], ["Powiat Hajnowski", "Hajnówka", "Kleszczele"], ["Powiat Kolneński", "Kolno", "Stawiski"], ["Powiat Moniecki", "Mońki", "Goniądz", "Knyszyn"], ["Powiat Sejneński", "Sejny"], ["Powiat Siemiatycki", "Siemiatycze", "Drohiczyn"], ["Powiat Sokólski", "Sokółka", "Dąbrowa Białostocka", "Suchowola", "Krynki"], ["Powiat Suwalski", "Kropiwne Stare", "Raczki", "Filipów"], ["Powiat Wysokomazowiecki", "Wysokie Mazowieckie", "Ciechanowiec", "Szepietowo", "Czyżew"], ["Powiat Zambrowski", "Zambrów"], ["Powiat Łomżyński", "Jedwabne", "Nowogród"], ["Białystok"], ["Suwałki"], ["Łomża"]]], "PL-PM": ["22", [["Powiat Bytowski", "Bytów", "Miastko"], ["Powiat Chojnicki", "Chojnice", "Czersk", "Brusy"], ["Powiat Człuchowski", "Człuchów", "Czarne", "Debrzno"], ["Powiat Gdański", "Pruszcz Gdański"], ["Powiat Kartuski", "Żukowo", "Kartuzy"], ["Powiat Kościerski", "Kościerzyna"], ["Powiat Kwidzyński", "Kwidzyn", "Prabuty"], ["Powiat Lęborski", "Lębork", "Łeba"], ["Powiat Malborski", "Malbork", "Nowy Staw"], ["Powiat Nowodworski", "Nowy Dwór Gdański", "Krynica Morska"], ["Powiat Pucki", "Władysławowo", "Puck", "Jastarnia", "Hel"], ["Powiat Starogardzki", "Starogard Gdański", "Skarszewy", "Skórcz", "Czarna Woda"], ["Powiat Sztumski", "Sztum", "Dzierzgoń"], ["Powiat Słupski", "Ustka", "Kobylnica", "Kępice"], ["Powiat Tczewski", "Tczew", "Pelplin", "Gniew"], ["Powiat Wejherowski", "Rumia", "Wejherowo", "Reda"], ["Gdańsk"], ["Gdynia"], ["Sopot"], ["Słupsk"]]], "PL-SL": ["24", [["Powiat Bielski", "Czechowice-Dziedzice", "Wilamowice", "Szczyrk"], ["Powiat Bieruńsko-lędziński", "Bieruń", "Lędziny", "Imielin"], ["Powiat Będziński", "Będzin", "Czeladź", "Siewierz", "Wojkowice", "Sławków"], ["Powiat Cieszyński", "Cieszyn", "Skoczów", "Ustroń", "Strumień", "Wisła"], ["Powiat Częstochowski", "Blachownia", "Koniecpol", "Olsztyn", "Janów", "Przyrów"], ["Powiat Gliwicki", "Knurów", "Pyskowice", "Toszek", "Sośnicowice"], ["Powiat Kłobucki", "Kłobuck", "Krzepice"], ["Powiat Lubliniecki", "Lubliniec", "Woźniki"], ["Powiat Mikołowski", "Mikołów", "Łaziska Górne", "Orzesze"], ["Powiat Myszkowski", "Myszków", "Koziegłowy", "Żarki"], ["Powiat Pszczyński", "Pszczyna"], ["Powiat Raciborski", "Racibórz", "Kuźnia Raciborska", "Krzanowice"], ["Powiat Rybnicki", "Czerwionka-Leszczyny"], ["Powiat Tarnogórski", "Tarnowskie Góry", "Radzionków", "Kalety", "Miasteczko Śląskie"], ["Powiat Wodzisławski", "Wodzisław Śląski", "Rydułtowy", "Radlin", "Pszów"], ["Powiat Zawierciański", "Zawiercie", "Łazy", "Ogrodzieniec", "Pilica", "Poręba", "Szczekociny", "Włodowice"], ["Powiat Żywiecki", "Żywiec"], ["Bielsko-Biała"], ["Bytom"], ["Chorzów"], ["Częstochowa"], ["Dąbrowa Górnicza"], ["Gliwice"], ["Jastrzębie-Zdrój"], ["Jaworzno"], ["Katowice"], ["Mysłowice"], ["Piekary Śląskie"], ["Ruda Śląska"], ["Rybnik"], ["Siemianowice Śląskie"], ["Sosnowiec"], ["Tychy"], ["Zabrze"], ["Świętochłowice"], ["Żory"]]], "PL-SK": ["26", [["Powiat Buski", "Busko-Zdrój", "Stopnica", "Pacanów", "Nowy Korczyn", "Wiślica"], ["Powiat Jędrzejowski", "Jędrzejów", "Sędziszów", "Małogoszcz", "Sobków", "Wodzisław"], ["Powiat Kazimierski", "Kazimierza Wielka", "Skalbmierz", "Opatowiec"], ["Powiat Kielecki", "Morawica", "Piekoszów", "Daleszyce", "Chęciny", "Bodzentyn", "Chmielnik", "Nowa Słupia", "Łopuszno", "Łagów"], ["Powiat Konecki", "Końskie", "Stąporków", "Radoszyce", "Gowarczów"], ["Powiat Opatowski", "Opatów", "Ożarów", "Iwaniska"], ["Powiat Ostrowiecki", "Ostrowiec Świętokrzyski", "Kunów", "Ćmielów"], ["Powiat Pińczowski", "Pińczów", "Działoszyce"], ["Powiat Sandomierski", "Sandomierz", "Klimontów", "Koprzywnica", "Zawichost"], ["Powiat Skarżyski", "Skarżysko-Kamienna", "Suchedniów"], ["Powiat Starachowicki", "Starachowice", "Wąchock"], ["Powiat Staszowski", "Staszów", "Połaniec", "Bogoria", "Osiek", "Szydłów", "Oleśnica"], ["Powiat Włoszczowski", "Włoszczowa"], ["Kielce"]]], "PL-WN": ["28", [["Powiat Bartoszycki", "Bartoszyce", "Bisztynek", "Sępopol", "Górowo Iławeckie"], ["Powiat Braniewski", "Braniewo", "Pieniężno", "Frombork"], ["Powiat Działdowski", "Działdowo", "Lidzbark"], ["Powiat Elbląski", "Pasłęk", "Tolkmicko", "Młynary"], ["Powiat Ełcki", "Ełk"], ["Powiat Giżycki", "Giżycko", "Ryn"], ["Powiat Gołdapski", "Gołdap"], ["Powiat Iławski", "Iława", "Susz", "Lubawa", "Zalewo", "Kisielice"], ["Powiat Kętrzyński", "Kętrzyn", "Korsze", "Reszel"], ["Powiat Lidzbarski", "Lidzbark Warmiński", "Orneta"], ["Powiat Mrągowski", "Mrągowo", "Mikołajki"], ["Powiat Nidzicki", "Nidzica"], ["Powiat Nowomiejski", "Nowe Miasto Lubawskie"], ["Powiat Olecki", "Olecko"], ["Powiat Olsztyński", "Biskupiec", "Barczewo", "Dobre Miasto", "Olsztynek", "Jeziorany"], ["Powiat Ostródzki", "Ostróda", "Morąg", "Miłakowo", "Miłomłyn"], ["Powiat Piski", "Pisz", "Biała Piska", "Orzysz", "Ruciane-Nida"], ["Powiat Szczycieński", "Szczytno", "Wielbark", "Pasym"], ["Powiat Węgorzewski", "Węgorzewo"], ["Elbląg"], ["Olsztyn"]]], "PL-WP": ["30", [["Powiat Chodzieski", "Chodzież", "Budzyń", "Szamocin", "Margonin"], ["Powiat Czarnkowsko-trzcianecki", "Trzcianka", "Wieleń", "Czarnków", "Krzyż Wielkopolski"], ["Powiat Gnieźnieński", "Gniezno", "Trzemeszno", "Witkowo", "Kłecko", "Czerniejewo"], ["Powiat Gostyński", "Gostyń", "Krobia", "Poniec", "Borek Wielkopolski", "Pogorzela"], ["Powiat Grodziski", "Grodzisk Wielkopolski", "Rakoniewice", "Wielichowo"], ["Powiat Jarociński", "Jarocin", "Żerków", "Jaraczewo"], ["Powiat Kaliski", "Opatówek", "Koźminek", "Stawiszyn"], ["Powiat Kolski", "Koło", "Kłodawa", "Dąbie", "Przedecz"], ["Powiat Koniński", "Ślesin", "Golina", "Sompolno", "Kleczew", "Rychwał"], ["Powiat Kościański", "Kościan", "Śmigiel", "Czempiń", "Krzywiń"], ["Powiat Krotoszyński", "Krotoszyn", "Koźmin Wielkopolski", "Kobylin", "Zduny", "Sulmierzyce"], ["Powiat Kępiński", "Kępno", "Rychtal"], ["Powiat Leszczyński", "Rydzyna", "Osieczna"], ["Powiat Międzychodzki", "Międzychód", "Sieraków"], ["Powiat Nowotomyski", "Nowy Tomyśl", "Opalenica", "Zbąszyń", "Lwówek"], ["Powiat Obornicki", "Oborniki", "Rogoźno"], ["Powiat Ostrowski", "Ostrów Wielkopolski", "Nowe Skalmierzyce", "Odolanów", "Raszków"], ["Powiat Ostrzeszowski", "Ostrzeszów", "Grabów nad Prosną", "Mikstat"], ["Powiat Pilski", "Piła", "Wyrzysk", "Łobżenica", "Ujście", "Kaczory", "Wysoka", "Miasteczko Krajeńskie"], ["Powiat Pleszewski", "Pleszew", "Dobrzyca", "Chocz"], ["Powiat Poznański", "Swarzędz", "Mosina", "Luboń", "Kórnik", "Pobiedziska", "Kostrzyn", "Murowana Goślina", "Stęszew", "Buk"], ["Powiat Rawicki", "Rawicz", "Miejska Górka", "Bojanowo", "Jutrosin"], ["Powiat Szamotulski", "Szamotuły", "Wronki", "Pniewy", "Ostroróg", "Obrzycko"], ["Powiat Słupecki", "Słupca", "Zagórów"], ["Powiat Turecki", "Turek", "Tuliszków", "Dobra"], ["Powiat Wolsztyński", "Wolsztyn"], ["Powiat Wrzesiński", "Września", "Miłosław", "Nekla", "Pyzdry"], ["Powiat Wągrowiecki", "Wągrowiec", "Skoki", "Gołańcz", "Mieścisko"], ["Powiat Złotowski", "Złotów", "Jastrowie", "Okonek", "Krajenka"], ["Powiat Średzki", "Środa Wielkopolska", "Zaniemyśl"], ["Powiat Śremski", "Śrem", "Książ Wielkopolski", "Dolsk"], ["Kalisz"], ["Konin"], ["Leszno"], ["Poznań"]]], "PL-ZP": ["32", [["Powiat Białogardzki", "Białogard", "Karlino", "Tychowo"], ["Powiat Choszczeński", "Choszczno", "Pełczyce", "Recz", "Drawno"], ["Powiat Drawski", "Drawsko Pomorskie", "Złocieniec", "Czaplinek", "Kalisz Pomorski"], ["Powiat Goleniowski", "Goleniów", "Nowogard", "Maszewo", "Stepnica"], ["Powiat Gryficki", "Gryfice", "Trzebiatów", "Płoty"], ["Powiat Gryfiński", "Gryfino", "Chojna", "Mieszkowice", "Trzcińsko-Zdrój", "Moryń", "Cedynia"], ["Powiat Kamieński", "Kamień Pomorski", "Wolin", "Międzyzdroje", "Golczewo", "Dziwnów"], ["Powiat Koszaliński", "Sianów", "Bobolice", "Polanów", "Mielno"], ["Powiat Kołobrzeski", "Kołobrzeg", "Gościno"], ["Powiat Myśliborski", "Dębno", "Myślibórz", "Barlinek"], ["Powiat Policki", "Police", "Nowe Warpno"], ["Powiat Pyrzycki", "Pyrzyce", "Lipiany"], ["Powiat Stargardzki", "Stargard", "Chociwel", "Dobrzany", "Suchań", "Ińsko"], ["Powiat Szczecinecki", "Szczecinek", "Borne Sulinowo", "Barwice", "Biały Bór"], ["Powiat Sławieński", "Darłowo", "Sławno"], ["Powiat Wałecki", "Wałcz", "Mirosławiec", "Człopa", "Tuczno"], ["Powiat Łobeski", "Łobez", "Resko", "Węgorzyno", "Dobra"], ["Powiat Świdwiński", "Świdwin", "Połczyn-Zdrój"], ["Koszalin"], ["Szczecin"], ["Świnoujście"]]] };

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, esc = P.esc, en = () => +(P.S().lang === "en"), KL = "pnw-kolekcje-1";
  const T = [
    { h: "Wyzwania specjalne", s: "Zbieraj pieczątki w kształcie miejsc. Na miejscu przybijesz ją w kolorze, a po „Odwiedzone” dostaniesz sam kontur.", ss: " Za komplet w powiecie jest okrągły stempel.", tu: "Jestem tu, przybij", by: "Odwiedzone", ma: "Na mapie", mz: "Perła Lubelszczyzny", kr: "To kontur. Jesteście na miejscu? Przybijcie w kolorze.", za: "Zamknij", co: "Cofnij", cz: "Sprawdzam, gdzie jesteś…", da: (m) => "Jeszcze ".concat(m >= 1e3 ? (m / 1e3).toFixed(1).replace(".", ",") + " km" : m + " m", ". Podejdź bliżej i spróbuj znowu."), ni: "Nie udało się ustalić położenia. Sprawdź zgodę na lokalizację albo stuknij „Odwiedzone”.", pr: "Położenie sprawdza sam telefon. Nigdzie go nie wysyłamy.", no: "Masz pieczątkę!", ko: "Komplet! Wyzwanie zaliczone.", il: (a, b) => "".concat(a, " z ").concat(b), kn: "kontur", ws: "Pokaż wszystkie", mn: "Pokaż mniej", po: (n) => "Do następnego progu: ".concat(n), st: "Stempel", ds: (n) => "Do stempla: ".concat(n), sp: "Komplet! Stempel przybity.", bl: "Mapa się nie wczytała. Potrzebny jest internet." },
    { h: "Special challenges", s: "Collect stamps shaped like the places. On the spot you get it in colour, after “Visited” you get an outline.", ss: " A full county set earns a round postmark.", tu: "I am here, stamp it", by: "Visited", ma: "On the map", mz: "Gem of the Lublin region", kr: "This is an outline. Are you there? Stamp it in colour.", za: "Close", co: "Undo", cz: "Checking where you are…", da: (m) => "".concat(m >= 1e3 ? (m / 1e3).toFixed(1) + " km" : m + " m", " to go. Get closer and try again."), ni: "We could not find your location. Check the permission or tap “Visited”.", pr: "Only your phone checks the location. We never send it anywhere.", no: "You got a stamp!", ko: "All done! Challenge complete.", il: (a, b) => "".concat(a, " of ").concat(b), kn: "outline", ws: "Show all", mn: "Show fewer", po: (n) => "To the next level: ".concat(n), st: "Postmark", ds: (n) => "To the postmark: ".concat(n), sp: "All done! Postmark earned.", bl: "The map did not load. You need an internet connection." }
  ], t = () => T[en()];
  const r = (x, y, w, h) => "M".concat(x, " ").concat(y, "h").concat(w, "v").concat(h, "h").concat(-w, "z"), luk = (x, y, w, h) => "M".concat(x, " ").concat(y + h, "v").concat(-(h - w / 2), "a").concat(w / 2, " ").concat(w / 2, " 0 0 1 ").concat(w, " 0v").concat(h - w / 2, "z"), ost = (x, y, w, h) => "M".concat(x, " ").concat(y + h, "v").concat(-(h - w * 0.8), "q0 ").concat(-w * 0.5, " ").concat(w / 2, " ").concat(-w * 0.8, "q").concat(w / 2, " ").concat(w * 0.3, " ").concat(w / 2, " ").concat(w * 0.8, "v").concat(h - w * 0.8, "z"), zeb = (x, y, w, n, h) => {
    const k = w / (2 * n - 1);
    let d = "M".concat(x, " ").concat(y + h);
    for (let i = 0; i < n; i++) d += "L".concat((x + 2 * i * k).toFixed(1), " ").concat(y + h, "V").concat(y, "h").concat(k.toFixed(1), "V").concat(y + h);
    return d + "z";
  };
  const RY = {
    krakowska: [["#4d8b74", "M58.800 13L60 1L61.200 13z"], ["#4d8b74", "M60 9a3.500 3.500 0 1 0 .1 0z"], ["#4d8b74", "M52 26q0-7 8-11q8 4 8 11z"], ["#e9d9b4", r(54, 26, 12, 9)], [0, r(56, 28, 3, 7) + r(61, 28, 3, 7)], ["#4d8b74", "M36 52q1-6 7-8q8-2 9-9h16q1 7 9 9q6 2 7 8z"], ["#e9d9b4", "M38 54h44v25H38z"], ["#cdb98c", "M38 54h8v25h-8zM74 54h8v25h-8z"], ["#8f3626", r(35, 51, 50, 4) + r(33, 78, 54, 5)], ["#fffdf6", "M60 57a9.500 9.500 0 1 0 .1 0z"], ["#1e1e1e", "M59.300 66.500L59.500 59.500h1L60.700 66.500z", "wsk"], ["#1e1e1e", "M59.500 66h5.500v1.200h-5.500z"], ["#b14a34", r(32, 83, 56, 64)], ["#8f3626", "M32 97l14-14h5L32 102zM32 113l30-30h5L32 118zM88 87l-26 26h5l21-21zM88 103l-12 12h5l7-7z"], ["#5b2016", luk(39, 90, 7, 14) + luk(56.5, 88, 7, 14) + luk(74, 90, 7, 14)], ["#b14a34", "M20 116h80v31H20z"], ["#8f3626", r(17, 112, 86, 5)], ["#2a1510", luk(46, 119, 28, 28)], ["#5b2016", luk(26, 124, 8, 13) + luk(86, 124, 8, 13)]],
    grodzka: [["#8c7a52", "M27 34q-4 5 0 9h6q4-4 0-9zM87 34q-4 5 0 9h6q4-4 0-9z"], ["#c9a24a", "M60 15L99 45H21z"], ["#f0dfb0", "M60 21L88 42H32z"], ["#e8b400", "M60 26a7.500 7.500 0 1 0 .1 0z", "blk"], ["#17402f", "M57 30h6v1.400h-4.400v1.700H63v4.400h-6v-1.400h4.400v-1.600H57z"], ["#8c7a52", r(17, 44, 86, 5)], ["#e6cd8f", r(21, 49, 78, 98)], ["#d2b46d", r(21, 49, 6, 98) + r(93, 49, 6, 98) + r(41, 49, 4, 55) + r(75, 49, 4, 55)], ["#8c7a52", r(19, 75, 82, 3) + r(19, 102, 82, 4)], ["#5d4a26", r(31, 54, 7, 15) + r(56, 54, 8, 15) + r(82, 54, 7, 15) + r(31, 82, 7, 15) + r(56, 82, 8, 15) + r(82, 82, 7, 15)], ["#fffdf6", r(34, 54, 1, 15) + r(59.5, 54, 1, 15) + r(85, 54, 1, 15) + r(34, 82, 1, 15) + r(59.5, 82, 1, 15) + r(85, 82, 1, 15)], ["#2f2412", luk(45, 109, 30, 38)], ["#7a5a2a", "M45 124a15 15 0 0 1 15-15v38H45z", "drl"], ["#7a5a2a", "M75 124a15 15 0 0 0-15-15v38h15z", "drp"], ["#5d4a26", luk(29, 118, 8, 16) + luk(83, 118, 8, 16)]],
    trynitarska: [["#c9921e", "M52 3q3 5 7 4q3 0 4-5l3 1l3 2l-3 1q0 6-5 8h-3q-6-2-6-11z", "kog"], ["#6b6f73", "M59.300 13h1.400v7h-1.400z"], ["#6b6f73", "M60 17L69 40H51z"], ["#6b6f73", "M44 30l3 10h-6zM76 30l3 10h-6z"], ["#d9b98c", r(41, 40, 38, 70)], ["#b98f5c", r(41, 40, 5, 70) + r(74, 40, 5, 70)], ["#8e6a3c", r(38, 38, 44, 4) + r(38, 63, 44, 3) + r(38, 88, 44, 3) + r(34, 109, 52, 5)], ["#4a3216", ost(52, 44, 6, 17) + ost(62, 44, 6, 17) + ost(54.5, 69, 11, 17) + ost(54.5, 94, 11, 14)], ["#d9b98c", r(36, 114, 48, 33)], ["#b98f5c", "M36 114h7v33h-7zM77 114h7v33h-7z"], ["#2f1f0c", ost(49, 118, 22, 29)]],
    zamek: [["#7c9a62", "M2 147q14-24 40-24h44q24 2 32 24z"], ["#a8623f", r(84, 52, 24, 76)], ["#a8623f", zeb(82, 45, 28, 4, 8)], ["#6d3a22", luk(93, 60, 5, 11) + luk(93, 80, 5, 11) + luk(93, 100, 5, 11)], ["#c42a27", "M97 28q5-3 9 0t9 0v9q-5 3-9 0t-9 0z", "fla"], ["#6b6f73", r(95.5, 27, 1.5, 19)], ["#efe6d0", r(6, 82, 84, 46)], ["#efe6d0", zeb(5, 75, 86, 11, 8)], ["#efe6d0", r(34, 66, 30, 62)], ["#efe6d0", zeb(33, 59, 32, 5, 8)], ["#c9b993", r(6, 103, 84, 2.5) + r(34, 66, 2.5, 62) + r(61.5, 66, 2.5, 62)], ["#4a4335", ost(43, 72, 12, 22)], ["#4a4335", luk(11, 88, 5, 11) + luk(21, 88, 5, 11) + luk(69, 88, 5, 11) + luk(79, 88, 5, 11) + luk(11, 109, 5, 11) + luk(21, 109, 5, 11) + luk(69, 109, 5, 11) + luk(79, 109, 5, 11)], ["#2b2419", ost(42, 102, 14, 26)], ["#d8cdb2", "M44 128h10l8 19H36z"], ["#a99c7c", "M42.500 132h13v1.200h-13zM41 137h16v1.200H41zM39 142h20v1.200H39z"]]
  };
  Object.assign(RY, {
    sm1: [["#7c9a62", "M12 147q26-9 48-9t38 9z"], ["#9aa7b0", "M19.6 70.3L39.7 78.0L38.9 80.2L18.8 72.4zM40.4 78.7L46.6 97.3L44.4 98.1L38.2 79.5zM46.7 97.6L49.5 136.4L47.2 136.5L44.4 97.8zM64.9 61.7L59.0 77.9L56.8 77.2L62.7 60.9zM59.1 77.4L63.7 106.8L61.4 107.2L56.8 77.7zM63.7 106.8L68.4 136.3L66.1 136.6L61.4 107.2zM22.6 68.8L41.2 74.3L40.6 76.2L22.0 70.8zM40.4 74.3L62.1 62.7L63.1 64.5L41.4 76.1z"], ["#9aa7b0", "M44.9 104.9L58.0 88.6L59.4 89.7L46.2 106.0zM47.6 106.3L64.7 120.3L63.6 121.6L46.5 107.7zM48.5 125.5L64.7 122.4L65.1 124.1L48.8 127.2zM44.0 89.1L59.5 89.1L59.5 90.8L44.0 90.8z"], ["#9aa7b0", "M18.5 62.6L20.6 71.1L19.0 71.6L16.8 63.0zM37.2 60.5L37.2 66.7L35.3 66.7L35.3 60.5z"], ["#1e1e1e", "M36.2 62.8a3.9 3.9 0 1 0 .1 0zM19.8 70.3a2.6 2.6 0 1 0 .1 0z"], ["#e3eaf0", "M6.5 52.0L16.1 40.4Q22.3 38.0 28.5 38.5L33.1 31.8L52.5 31.8L111.4 25.2L117.3 13.7L120.5 15.2L113.3 28.3L66.0 40.4Q68.5 49.6 62.6 55.1Q48.6 62.8 22.3 64.4Q11.4 63.6 6.5 55.1z"], ["#2450b8", "M33.1 32.9L33.9 26.4Q35.5 22.5 40.1 22.5L45.5 22.5Q48.9 24.1 52.8 32.9z"], ["#2450b8", "M21.5 59.3Q33.1 56.6 52.0 36.6L111.4 27.3L66.0 40.4L66.6 44.4Q48.6 48.9 39.3 56.2Q30.0 59.6 21.5 59.3z"], ["#d8322a", "M9.8 55.9L26.8 53.8L27.0 55.4L10.0 57.4zM26.5 54.0L51.3 34.8L52.2 36.0L27.4 55.2zM51.6 34.6L111.3 25.6L111.5 27.2L51.8 36.2zM110.7 26.0L117.7 14.2L119.0 15.0L112.1 26.8zM38.5 35.5L51.7 34.7L51.8 36.1L38.6 36.9zM49.8 57.6L58.8 43.0L60.1 43.9L51.1 58.4zM59.3 42.7L66.2 41.4L66.4 43.0L59.6 44.2z"], ["#2450b8", "M54.5 55.9L61.5 46.9L63.1 48.1L56.1 57.1zM61.8 46.6L65.9 44.7L66.7 46.5L62.7 48.4z"], ["#2450b8", "M6.5 51.7L25.7 50.0L25.7 53.4L6.8 55.2z"], ["#1e1e1e", "M6.9 56.5L21.0 54.9Q22.6 59.7 16.1 61.4Q9.1 61.3 6.9 56.5z"], ["#5d7f92", "M14.2 48.4L17.6 40.4L24.6 39.7L24.6 47.8zM26.9 41.9L33.4 41.4L34.7 49.3L27.2 50.3zM34.4 39.4L38.7 39.4L40.3 44.1L35.9 45.8z"], ["#9aa7b0", "M58.7 38.6L73.4 59.2L71.9 60.3L57.2 39.7zM58.9 57.3L72.8 60.2L72.5 62.0L58.5 59.1z"], ["#1e1e1e", "M73.7 56.1a5.0 5.0 0 1 0 .1 0z"], ["#c9ccd0", "M73.7 59.1a2.0 2.0 0 1 0 .1 0zM36.2 65.3a1.4 1.4 0 1 0 .1 0z"], ["#6b6f73", "M38.1 23.0L38.7 14.8L45.2 14.8L45.8 23.0z"], ["#59626a", "M41.6 16.8L10.3 29.7L9.5 27.8L40.8 14.9zM10.4 29.6L-0.5 35.8L-1.5 34.1L9.4 27.9zM42.1 14.6L98.2 13.4L98.2 15.2L42.1 16.5z", "smi"], ["#d8322a", "M3.4 33.7L-0.4 35.9L-1.5 34.0L2.4 31.8zM93.5 13.5L98.2 13.3L98.3 15.3L93.6 15.5z", "smi"], ["#1e1e1e", "M117.2 15.2L110.6 4.9L112.2 3.8L118.9 14.1zM119.0 14.2L121.8 20.1L119.9 20.9L117.2 15.1z", "ogs"]],
    zbor: [["#7c9a62", "M0 147q12-26 36-27h48q26 1 36 27z"], ["#b9a184", "M18 124V52l6-7 5 5 6-8 7 5v-9l8-8 6 9 8-6 5 9 7-4 6 10 6-3 5 8 7 1v70z"], ["#a08767", "M18 124V52l6-7v79zM94 54l6-1v71h-6z"], ["#8f5a3c", "M26 60h9v3h-9zM44 46h10v3H44zM72 52h9v3h-9zM29 100h8v3h-8zM84 96h9v3h-9zM54 113h8v3h-8z"], ["#e9f3f6", luk(34, 66, 12, 30) + luk(54, 60, 12, 36) + luk(74, 66, 12, 30)], ["#4a3a28", luk(52, 102, 16, 22)], ["#5d8a45", "M28 45q-4-8 2-13q7 4 3 12zM86 48q-2-9 6-11q5 7 0 13z", "lis"], ["#5d8a45", "M14 124q3-9 9-6q3 0 4 6zM92 124q4-10 10-5q3 1 4 5z"]],
    melgiew: [["#5f8f80", "M60 6L70 47H50z", "wie"], ["#e8b400", "M59.200 0h1.600v3h2.200v1.500h-2.200V8h-1.600V4.500H57V3h2.200z"], ["#5f8f80", "M46 40l3 12h-6zM74 40l3 12h-6z"], ["#a8452f", "M48 52l6-9 6 9 6-9 6 9v4H48z"], ["#a8452f", r(43, 52, 34, 95)], ["#a8452f", "M16 92l27-14v69H16zM104 92L77 78v69h27z"], ["#5b6f7a", "M12 93l31-18v6L14 97zM108 93L77 75v6l29 16z"], ["#e8d6b8", r(43, 72, 34, 2.5) + r(43, 98, 34, 2.5) + r(16, 118, 88, 2)], ["#7c2c1c", r(43, 52, 4, 95) + r(73, 52, 4, 95) + r(16, 97, 4, 50) + r(100, 97, 4, 50)], ["#2b1712", ost(51, 55, 7, 14) + ost(62, 55, 7, 14) + ost(54, 78, 12, 18) + ost(26, 99, 8, 17) + ost(86, 99, 8, 17)], ["#fffdf6", "M60 102a6 6 0 1 0 .1 0z"], ["#2b1712", ost(51, 120, 18, 27)]],
    gardzienice: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#a8553a", "M34 78l8-20h62l10 20z"], ["#7d3c28", r(56, 52, 5, 10) + r(90, 52, 5, 10)], ["#f0e3c4", r(38, 78, 74, 64)], ["#e4d2a6", "M8 142V72q0-8 6-9q0-9 7-9q0-8 5-8t5 8q7 0 7 9q6 1 6 9v70z"], ["#b59a64", "M8 72h36v3H8zM14 62h24v2.500H14z"], ["#b59a64", r(38, 108, 74, 2.5) + r(36, 76, 78, 3.5)], ["#fffdf6", r(68, 78, 18, 64)], ["#d8b46a", "M65 79l12-10 12 10z"], ["#4a4335", r(50, 86, 8, 14) + r(73, 86, 8, 14) + r(94, 86, 8, 14) + r(50, 117, 8, 14) + r(94, 117, 8, 14) + r(20, 84, 11, 15) + r(20, 113, 11, 15)], ["#6b3f20", luk(72, 118, 10, 24), "drl"], ["#4a4335", "M25.500 58a3 3 0 1 0 .1 0z"]],
    podzamcze: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#e3d0a4", "M100 64h14v78h-14z"], ["#6d4a3a", "M98 64l9-18 9 18z"], ["#8a4a38", "M12 82l16-32h64l16 32z"], ["#f3e6c8", "M34 72v-9l6-6 6 6v9zM74 72v-9l6-6 6 6v9z"], ["#4a4335", "M37.500 71v-7h5v7zM77.500 71v-7h5v7z"], ["#f0e2c0", r(12, 82, 96, 60)], ["#e3d0a4", r(12, 82, 18, 60) + r(90, 82, 18, 60)], ["#b89c68", r(9, 79, 102, 4) + r(12, 110, 96, 2.5)], ["#fff8e6", "M44 142V80q0-4 4-4h24q4 0 4 4v62z"], ["#b89c68", r(46, 66, 28, 3)], ["#fff8e6", r(47, 69, 26, 9)], ["#dcc796", r(46, 80, 5, 62) + r(69, 80, 5, 62)], ["#4a4335", r(17, 89, 8, 15) + r(33, 89, 8, 15) + r(56, 87, 8, 17) + r(79, 89, 8, 15) + r(95, 89, 8, 15) + r(17, 118, 8, 15) + r(33, 118, 8, 15) + r(79, 118, 8, 15) + r(95, 118, 8, 15) + r(105, 92, 5, 9)], ["#6b3f20", luk(55, 117, 10, 25), "drl"]]
  });
  Object.assign(RY, {
    cerkiewhr: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#fffdf6", "M8 98h104v44h-104zM27 82h66v60h-66zM38 62h44v80h-44z"], ["#fffdf6", "M53.55 37h12.9v30h-12.9zM37.7 53h8.6v16h-8.6zM73.7 53h8.6v16h-8.6zM46.56 51h6.88v16h-6.88zM66.56 51h6.88v16h-6.88zM27.3 71h7.31v16h-7.31zM85.3 71h7.31v16h-7.31zM10.56 87h6.88v16h-6.88zM21.2 85h5.59v16h-5.59zM93.2 85h5.59v16h-5.59zM102.56 87h6.88v16h-6.88zM37.99 75h6.02v16h-6.02zM75.99 75h6.02v16h-6.02z"], ["#2f6f8f", "M52.5 38q-4.5 -9 7.5 -19.5q12 10.5 7.5 19.5zM37 54q-3 -6 5 -13q8 7 5 13zM73 54q-3 -6 5 -13q8 7 5 13zM46 52q-2.4 -4.8 4 -10.4q6.4 5.6 4 10.4zM66 52q-2.4 -4.8 4 -10.4q6.4 5.6 4 10.4zM26.75 72q-2.55 -5.1 4.25 -11q6.8 5.95 4.25 11zM84.75 72q-2.55 -5.1 4.25 -11q6.8 5.95 4.25 11zM10 88q-2.4 -4.8 4 -10.4q6.4 5.6 4 10.4zM20.75 86q-2 -3.9 3.25 -8.5q5.2 4.55 3.25 8.5zM92.75 86q-2 -3.9 3.25 -8.5q5.2 4.55 3.25 8.5zM102 88q-2.4 -4.8 4 -10.4q6.4 5.6 4 10.4zM37.5 76q-2.1 -4.2 3.5 -9.1q5.6 4.9 3.5 9.1zM75.5 76q-2.1 -4.2 3.5 -9.1q5.6 4.9 3.5 9.1z"], ["#c9a24a", "M59.3 10.5h1.4v9h-1.4zM57.5 13h5v1.2h-5zM41.3 33h1.4v9h-1.4zM39.5 35.5h5v1.2h-5zM77.3 33h1.4v9h-1.4zM75.5 35.5h5v1.2h-5zM49.3 33.6h1.4v9h-1.4zM47.5 36.1h5v1.2h-5zM69.3 33.6h1.4v9h-1.4zM67.5 36.1h5v1.2h-5zM30.3 52.95h1.4v9h-1.4zM28.5 55.45h5v1.2h-5zM88.3 52.95h1.4v9h-1.4zM86.5 55.45h5v1.2h-5zM13.3 69.6h1.4v9h-1.4zM11.5 72.1h5v1.2h-5zM23.3 69.55h1.4v9h-1.4zM21.5 72.05h5v1.2h-5zM95.3 69.55h1.4v9h-1.4zM93.5 72.05h5v1.2h-5zM105.3 69.6h1.4v9h-1.4zM103.5 72.1h5v1.2h-5zM40.3 58.9h1.4v9h-1.4zM38.5 61.4h5v1.2h-5zM78.3 58.9h1.4v9h-1.4zM76.5 61.4h5v1.2h-5z"], ["#cfc3a6", "M38 84h44v2.5h-44zM8 98h19v2h-19zM93 98h19v2h-19zM8 136h104v3h-104z"], ["#4a4335", "M57.5 56v-9.5a2.5 2.5 0 0 1 5 0v9.5zM44 110v-16a4 4 0 0 1 8 0v16zM68 110v-16a4 4 0 0 1 8 0v16zM56 108v-16a4 4 0 0 1 8 0v16zM29 122v-14.5a3.5 3.5 0 0 1 7 0v14.5zM84 122v-14.5a3.5 3.5 0 0 1 7 0v14.5zM13 124v-12.5a3.5 3.5 0 0 1 7 0v12.5zM100 124v-12.5a3.5 3.5 0 0 1 7 0v12.5z"], ["#6b3f20", "M52 142v-18a8 8 0 0 1 16 0v18z", "drl"]],
    goci: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#6f5a2e", "M30 56h60l3 5H27z"], ["#c9a65a", "M32 58h56l26 50H6z"], ["#a88640", "M44 58h2l-9 50h-3zM59 58h2v50h-2zM74 58h2l10 50h-3zM6 108l2-5h104l2 5z"], ["#c08a52", "M16 108h88v34h-88z"], ["#8a5a2c", "M16 108h5v34h-5zM99 108h5v34h-5zM40 108h4v34h-4zM76 108h4v34h-4zM16 124h28v2h-28zM76 124h28v2h-28z"], ["#4a2c14", "M51 112h18v30h-18z", "drl"], ["#6f5a2e", "M26 60L20 46h3l7 13zM94 60l6-14h-3l-7 13z"]],
    duchateau: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#7d3c28", "M38 34h7v14h-7zM75 34h7v14h-7z"], ["#8a4a38", "M28 44h64l6 16H22z"], ["#a4563f", "M20 60h80l12 26H8z"], ["#fbf1d8", "M12 86h96v54h-96z"], ["#8a4a38", "M36 86l24-22 24 22z"], ["#fffdf6", "M42 85l18-16 18 16z"], ["#8a4a38", "M56.8 79a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0z"], ["#fffdf6", "M38 86h44v5h-44zM39 91h5v49h-5zM51 91h4v49h-4zM65 91h4v49h-4zM76 91h5v49h-5z"], ["#c9b080", "M12 134h24v6h-24zM84 134h24v6h-24zM34 137h52v5h-52z"], ["#4a4335", "M17 98h9v18h-9zM28 98h7v18h-7zM85 98h7v18h-7zM94 98h9v18h-9z"], ["#fffdf6", "M21 98h1v18h-1zM98 98h1v18h-1zM17 106h9v1h-9zM94 106h9v1h-9z"], ["#6b3f20", "M56 104h8v33h-8z", "drl"]],
    turkowice: [["#8a5a2c", "M24 34q0-6 6-8q14-3 30-17q16 14 30 17q6 2 6 8v104H24z"], ["#e0b64a", "M30 38h60v94H30z"], ["#f3d98a", "M34 42h52v86H34z"], ["#e0b64a", "M37 66a19 19 0 1 0 38 0a19 19 0 1 0 -38 0zM63 86a11 11 0 1 0 22 0a11 11 0 1 0 -22 0z"], ["#7a1f2b", "M36 128q-1-34 6-50q0-24 14-26q15 1 15 24q9 16 13 52z"], ["#e9c199", "M56 58q8 0 8 10t-8 13q-8-3-8-13t8-10z"], ["#e9c199", "M74 80q5 0 5 6t-5 7q-5-1-5-7t5-6z"], ["#e0a03a", "M67 95q6-5 14 0l4 33H64z"], ["#e9c199", "M48 110q10-8 20-3l-1 4q-9-2-17 4z"], ["#c9a24a", "M59.2 0h1.6v10h-1.6zM56.5 3h7v1.5h-7z"], ["#4a4335", "M52 67h2.5v1.2h-2.5zM58 67h2.5v1.2h-2.5zM71.5 86h1.5v1h-1.5zM75.5 86h1.5v1h-1.5z"]],
    grodek: [["#9fc3d6", "M0 132q30-6 60 0t60 0v15H0z"], ["#7c9a62", "M0 134q8-30 30-34q32-5 60 2q22 6 30 32q-30 6-60 0t-60 0z"], ["#5f7d49", "M10 122q20-12 50-11t50 13q-20-6-50-6t-50 4z"], ["#a9743f", "M44 30h32v5H44z"], ["#7d5228", "M40 30l20-18 20 18z"], ["#a9743f", "M45 35h4l-7 72h-5zM71 35h4l8 72h-5z"], ["#a9743f", "M42 52h36v4h-36zM40 78h41v4h-41z"], ["#7d5228", "M43 42h34v2h-34zM43 46h34v2h-34zM46 42h2v10h-2zM54 42h2v10h-2zM63 42h2v10h-2zM72 42h2v10h-2z"], ["#8a5a2c", "M46 56l31 20-1 3-31-20zM75 82L42 104l1 3 34-22zM45 82l33 22-1 3-34-22z"], ["#c42a27", "M60.7 2q6-3 12 0v7q-6 3-12 0z", "fla"], ["#6b6f73", "M59.3 1h1.4v12h-1.4z"]],
    ratusz: [["#4d8b74", "M59.3 0h1.4v9h-1.4z"], ["#4d8b74", "M55 20q-1-7 5-12q6 5 5 12z"], ["#f6d9b0", "M55.5 20h9v8h-9z"], ["#4d8b74", "M48 38q0-8 7-10h10q7 2 7 10z"], ["#f3c9a0", "M48 38h24v34h-24z"], ["#fffdf6", "M46 37h28v3h-28zM46 54h28v2.5h-28zM48 38h2.5v34h-2.5zM69.5 38h2.5v34h-2.5z"], ["#fffdf6", "M54.5 47a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0z"], ["#1e1e1e", "M59.5 43h1v5h-1zM60 47h3v1h-3z"], ["#4a4335", "M57 71v-9a3 3 0 0 1 6 0v9z"], ["#f0bd90", "M18 78h84v62h-84z"], ["#e3a97c", "M18 78v-5h4v-5h4v5h5v-7h4v7h6v-9h4v9h5v-7h20v7h5v-9h4v9h6v-7h4v7h5v-5h4v5h4v5z"], ["#fffdf6", "M16 77h88v3h-88zM16 96h88v2.5h-88zM16 116h88v2.5h-88zM18 78h3v62h-3zM99 78h3v62h-3zM38 78h2.5v62h-2.5zM79.5 78h2.5v62h-2.5z"], ["#4a4335", "M25 94v-8.5a3.5 3.5 0 0 1 7 0v8.5zM44 94v-8.5a3.5 3.5 0 0 1 7 0v8.5zM56.5 94v-8.5a3.5 3.5 0 0 1 7 0v8.5zM69 94v-8.5a3.5 3.5 0 0 1 7 0v8.5zM88 94v-8.5a3.5 3.5 0 0 1 7 0v8.5zM25 114v-9.5a3.5 3.5 0 0 1 7 0v9.5zM44 114v-9.5a3.5 3.5 0 0 1 7 0v9.5zM69 114v-9.5a3.5 3.5 0 0 1 7 0v9.5zM88 114v-9.5a3.5 3.5 0 0 1 7 0v9.5z"], ["#6b3f20", "M55.5 117v-12.5a4.5 4.5 0 0 1 9 0v12.5z"], ["#d8cdb2", "M50 116h20q8 14 42 24v5H8v-5q34-10 42-24z"], ["#a99c7c", "M47.5 121h25v1.3h-25zM42 126h36v1.3H42zM34 131h52v1.3H34zM22 136h76v1.3H22zM10 141h100v1.3H10z"]],
    ormianskie: [["#cfc3a6", "M0 141h120v6h-120z"], ["#c8483c", "M4 50h35v92h-35z"], ["#f3d2a2", "M4 50V36h3v-6h5v6h4v-9h5v9h1v-14h-1l2-4 2 4h-1v14h2v-9h5v9h4v-6h4v6h0v14z"], ["#f3d2a2", "M3 48h37v3h-37zM3 76h37v2.5h-37zM3 103h37v3h-37zM4 50h2.5v54h-2.5zM36.5 50h2.5v54h-2.5z"], ["#4a4335", "M10 47v-5.5a2.5 2.5 0 0 1 5 0v5.5zM19 47v-5.5a2.5 2.5 0 0 1 5 0v5.5zM28 47v-5.5a2.5 2.5 0 0 1 5 0v5.5zM10 55h6v16h-6zM19 55h6v16h-6zM28 55h6v16h-6zM10 82h6v16h-6zM19 82h6v16h-6zM28 82h6v16h-6z"], ["#2f2412", "M8 142v-24a6 6 0 0 1 12 0v24zM23.5 142v-24a6 6 0 0 1 12 0v24z"], ["#e3b23c", "M41 50h35v92h-35z"], ["#8f3626", "M41 50V36h3v-6h5v6h4v-9h5v9h1v-14h-1l2-4 2 4h-1v14h2v-9h5v9h4v-6h4v6h0v14z"], ["#8f3626", "M40 48h37v3h-37zM40 76h37v2.5h-37zM40 103h37v3h-37zM41 50h2.5v54h-2.5zM73.5 50h2.5v54h-2.5z"], ["#4a4335", "M47 47v-5.5a2.5 2.5 0 0 1 5 0v5.5zM56 47v-5.5a2.5 2.5 0 0 1 5 0v5.5zM65 47v-5.5a2.5 2.5 0 0 1 5 0v5.5zM47 55h6v16h-6zM56 55h6v16h-6zM65 55h6v16h-6zM47 82h6v16h-6zM56 82h6v16h-6zM65 82h6v16h-6z"], ["#2f2412", "M45 142v-24a6 6 0 0 1 12 0v24zM60.5 142v-24a6 6 0 0 1 12 0v24z"], ["#4b8a66", "M78 50h35v92h-35z"], ["#f6e7c0", "M78 50V36h3v-6h5v6h4v-9h5v9h1v-14h-1l2-4 2 4h-1v14h2v-9h5v9h4v-6h4v6h0v14z"], ["#f6e7c0", "M77 48h37v3h-37zM77 76h37v2.5h-37zM77 103h37v3h-37zM78 50h2.5v54h-2.5zM110.5 50h2.5v54h-2.5z"], ["#4a4335", "M84 47v-5.5a2.5 2.5 0 0 1 5 0v5.5zM93 47v-5.5a2.5 2.5 0 0 1 5 0v5.5zM102 47v-5.5a2.5 2.5 0 0 1 5 0v5.5zM84 55h6v16h-6zM93 55h6v16h-6zM102 55h6v16h-6zM84 82h6v16h-6zM93 82h6v16h-6zM102 82h6v16h-6z"], ["#2f2412", "M82 142v-24a6 6 0 0 1 12 0v24zM97.5 142v-24a6 6 0 0 1 12 0v24z"]],
    katedraz: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#6b6f73", "M20 64L60 34l40 30z"], ["#f7ecd2", "M30 60h60v81h-60zM10 96h100v45h-100z"], ["#f7ecd2", "M10 97l20-17v17zM110 97L90 80v17z"], ["#fffdf6", "M28 62l32-24 32 24z"], ["#cbb58a", "M28 62l32-24 32 24h-6L60 43 34 62z"], ["#cbb58a", "M26 61h68v4h-68zM8 96h22v3h-22zM90 96h22v3h-22zM30 96h60v3h-60z"], ["#e6d5ab", "M33 65h5v76h-5zM45 65h5v76h-5zM70 65h5v76h-5zM82 65h5v76h-5z"], ["#4a4335", "M55 90v-13a5 5 0 0 1 10 0v13zM15 124v-13.5a4.5 4.5 0 0 1 9 0v13.5zM96 124v-13.5a4.5 4.5 0 0 1 9 0v13.5zM56.5 54a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0z"], ["#cbb58a", "M49 112l11-9 11 9z"], ["#6b3f20", "M53 141v-20a7 7 0 0 1 14 0v20z", "drl"], ["#c9a24a", "M59 20h2v18h-2zM55 25h10v2H55z"]],
    synagogaz: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#8a4a38", "M30 48l10-26h40l10 26z"], ["#6b3f20", "M38 20h44v3h-44z"], ["#f4e3bd", "M18 46h84v95h-84z"], ["#ead09c", "M18 66V46h2l3-12 3 12h8l3-9 3 9h8l3-9 3 9h2l4-14 4 14h2l3-9 3 9h8l3-9 3 9h8l3-12 3 12h2v20z"], ["#c98a5a", "M16 64h88v4h-88zM18 137h84v4h-84z"], ["#c98a5a", "M22 63v-7.5a4.5 4.5 0 0 1 9 0v7.5zM34 63v-7.5a4.5 4.5 0 0 1 9 0v7.5zM46 63v-7.5a4.5 4.5 0 0 1 9 0v7.5zM65 63v-7.5a4.5 4.5 0 0 1 9 0v7.5zM77 63v-7.5a4.5 4.5 0 0 1 9 0v7.5zM89 63v-7.5a4.5 4.5 0 0 1 9 0v7.5z"], ["#e2c793", "M18 68h7v69h-7zM56.5 68h7v69h-7zM95 68h7v69h-7z"], ["#4a4335", "M33 118v-28.5a7.5 7.5 0 0 1 15 0v28.5zM72 118v-28.5a7.5 7.5 0 0 1 15 0v28.5z"], ["#fffdf6", "M40 82h1.2v36h-1.2zM79 82h1.2v36h-1.2zM33 98h15v1.2h-15zM72 98h15v1.2h-15z"]],
    lwowska: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#e9d3a3", "M8 58h104v83h-104z"], ["#f6e8c6", "M30 44h60v97h-60z"], ["#c9a86c", "M27 41h66v4h-66zM30 60h60v3h-60zM5 56h25v4h-25zM90 56h25v4h-25z"], ["#d8bd84", "M8 72h22v1.5h-22zM8 84h22v1.5h-22zM8 96h22v1.5h-22zM8 108h22v1.5h-22zM8 120h22v1.5h-22zM90 72h22v1.5h-22zM90 84h22v1.5h-22zM90 96h22v1.5h-22zM90 108h22v1.5h-22zM90 120h22v1.5h-22z"], ["#d8bd84", "M33 63h7v78h-7zM80 63h7v78h-7z"], ["#c9a86c", "M41 141v-46a19 19 0 0 1 38 0v46z"], ["#2f2412", "M45 141v-45a15 15 0 0 1 30 0v45z"], ["#7a5a2a", "M45 141V96a15 15 0 0 1 6-12v57zM75 141V96a15 15 0 0 0-6-12v57z"], ["#4a4335", "M15 122v-20a4 4 0 0 1 8 0v20zM97 122v-20a4 4 0 0 1 8 0v20z"], ["#c9a86c", "M44 49h32v8h-32z"], ["#7c9a62", "M8 58q8-10 19-10v8H8zM112 58q-8-10-19-10v8h19z", "lis"]],
    nawodzie: [["#8fbdd3", "M0 126q30-5 60 0t60 0v21H0z"], ["#7c9a62", "M8 128q12-10 52-10t52 10q-26 7-52 7t-52-7z"], ["#4d8b74", "M27 48q-2-9 8-15q10 6 8 15zM77 48q-2-9 8-15q10 6 8 15z"], ["#c9a24a", "M34.3 24h1.4v9h-1.4zM32.5 26.5h5v1.2h-5zM84.3 24h1.4v9h-1.4zM82.5 26.5h5v1.2h-5z"], ["#8a4a38", "M43 70l17-22 17 22z"], ["#fffdf6", "M27 48h16v76h-16zM77 48h16v76h-16zM43 68h34v56h-34z"], ["#f1e6c8", "M43 70q2-8 8-9q2-8 9-10q7 2 9 10q6 1 8 9z"], ["#d9c9a0", "M25 47h20v3h-20zM75 47h20v3h-20zM25 70h20v3h-20zM75 70h20v3h-20zM43 86h34v3h-34zM27 120h66v4h-66z"], ["#4a4335", "M31.5 67v-9.5a3.5 3.5 0 0 1 7 0v9.5zM81.5 67v-9.5a3.5 3.5 0 0 1 7 0v9.5zM31.5 93v-11.5a3.5 3.5 0 0 1 7 0v11.5zM81.5 93v-11.5a3.5 3.5 0 0 1 7 0v11.5zM55 83v-10a5 5 0 0 1 10 0v10zM32 102h6v11h-6zM82 102h6v11h-6z"], ["#6b3f20", "M54 124v-19a6 6 0 0 1 12 0v19z", "drl"], ["#5d8a45", "M1 104a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM96 102a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM10 114a8 8 0 1 0 16 0a8 8 0 1 0 -16 0zM94 114a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z", "lis"], ["#e6f2f7", "M30 133h18v1.5h-18zM70 138h22v1.5h-22zM46 142h14v1.5h-14z"]],
    chrzaszcz: [["#b9b09a", "M26 147l5-10h58l5 10z"], ["#7c9a62", "M10 140q-3-50 4-92l2 1q-5 40-2 91zM110 140q4-56-4-98l-2 1q7 44 3 97z"], ["#8a5a2c", "M13 22q6 12 3 28q-6-2-6-12t3-16zM105 14q6 14 3 30q-6-3-6-13t3-17z", "lis"], ["#5a3d1c", "M52 18Q44 2 24 4l0-1.8Q46-1 54.5 17zM61 17Q64 1 84 1l0 1.8Q67 4 63 18z"], ["#6e4c22", "M50 92L30 66l4-3 24 24zM30 64l5 2-9 66-4 0zM22 131h13v5H20z"], ["#6e4c22", "M66 92L92 70l3 4-25 25zM91 70l5 1 0 61-4 0zM88 131h13v5H87z"], ["#8a6230", "M47 46q12-7 23 0q7 24 2 50q-4 24-14 36q-10-12-13-36q-4-26 2-50z"], ["#a97b3e", "M52 50q7-3 13 0q3 24 0 44q-2 16-7 28q-5-12-6-28q-3-22 0-44z"], ["#6e4c22", "M51 62q7 3 15 0v2q-8 3-15 0zM51 73q7 3 15 0v2q-8 3-15 0zM51 84q7 3 15 0v2q-8 3-15 0zM52 95q6 3 13 0v2q-7 3-13 0zM53 106q5 2 10 0v2q-5 2-10 0z"], ["#5a3d1c", "M47 46q-12 30-3 74q7-34 6-74zM70 46q12 30 4 74q-8-34-6-74z"], ["#8a6230", "M58 12q13 0 13 13q-1 17-13 23q-12-6-13-23q0-13 13-13z"], ["#fffdf6", "M47.3 24a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0zM60.3 24a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0z"], ["#1e1e1e", "M50.3 24.6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM63.3 24.6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z"], ["#5a3d1c", "M52 37q6 4 12 0l.6 1.4q-6.6 4.6-13.2 0z"], ["#b5522a", "M68 44q7-6 12 0q2 4 0 7q5-1 8 4q3 8-5 11q-8 2-11-5q-1-4 1-6q-4 1-6-2q-3-5 1-9z"], ["#3a2412", "M83 58l22 13-1.5 3-22-13zM103 70l5 1-2 5-4-2z"], ["#1e1e1e", "M75.5 53a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0z"], ["#8a6230", "M69 54l19 22 10-7 2 3-13 9-21-23z"], ["#8a6230", "M48 54L30 48l20-14 2 3-14 10 13 4z"], ["#3a2412", "M48 32l46 25-.8 1.5-46-25z"]],
    krasnobrod: [["#5d8a45", "M-2 78a16 16 0 1 0 32 0a16 16 0 1 0 -32 0zM88 74a18 18 0 1 0 36 0a18 18 0 1 0 -36 0zM12 60a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM85 54a13 13 0 1 0 26 0a13 13 0 1 0 -26 0z", "lis"], ["#8a5a2c", "M12 90h4v34h-4zM104 90h4v34h-4z"], ["#8fbdd3", "M0 128q30-5 60 0t60 0v19H0z"], ["#7d5228", "M26 118h4v16h-4zM44 118h4v18h-4zM72 118h4v18h-4zM90 118h4v16h-4z"], ["#6b4a2a", "M60 22l12 14H48z"], ["#c08a52", "M52 36h16v12h-16z"], ["#6b4a2a", "M44 48h32l24 28H20z"], ["#c9a24a", "M59.3 14h1.4v9h-1.4zM57.5 16.5h5v1.2h-5z"], ["#c08a52", "M26 76h68v43h-68z"], ["#a9743f", "M26 84h68v1.3h-68zM26 92h68v1.3h-68zM26 100h68v1.3h-68zM26 108h68v1.3h-68z"], ["#8a5a2c", "M24 74h72v3h-72zM22 117h76v4h-76zM26 77h4v41h-4zM90 77h4v41h-4zM47 77h3v41h-3zM70 77h3v41h-3z"], ["#4a4335", "M34 100v-12a4 4 0 0 1 8 0v12zM78 100v-12a4 4 0 0 1 8 0v12zM57 39h6v6h-6z"], ["#4a2c14", "M53 118v-25a7 7 0 0 1 14 0v25z", "drl"], ["#e6f2f7", "M18 137h20v1.5h-20zM62 139h26v1.5h-26zM40 143h14v1.5h-14z"]],
    guciow: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M90 70a14 14 0 1 0 28 0a14 14 0 1 0 -28 0zM102 84a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z", "lis"], ["#8a5a2c", "M102 82h4v52h-4z"], ["#c9a65a", "M28 52h56l22 46H4z"], ["#a88640", "M26 52h60l2 5H24zM4 98l2-5h98l2 5z"], ["#a88640", "M42 57h2l-8 36h-3zM55 57h2v36h-2zM69 57h2l7 36h-3z"], ["#7d3c28", "M62 38h9v15h-9z"], ["#a9743f", "M12 98h86v42h-86z"], ["#7d5228", "M12 106h86v1.8h-86zM12 114h86v1.8h-86zM12 122h86v1.8h-86zM12 130h86v1.8h-86zM8 137h94v4h-94z"], ["#8a5a2c", "M10 98h4v42h-4zM96 98h4v42h-4z"], ["#fffdf6", "M20 105h15v17h-15zM73 105h15v17h-15z"], ["#4a4335", "M22 107h5v6h-5zM28 107h5v6h-5zM22 114h5v6h-5zM28 114h5v6h-5zM75 107h5v6h-5zM81 107h5v6h-5zM75 114h5v6h-5zM81 114h5v6h-5z"], ["#4a2c14", "M46 104h16v34h-16z", "drl"], ["#c42a27", "M21 125a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM26 126a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM31 125a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM74 125a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM79 126a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM84 125a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z"]],
    radecznica: [["#7c9a62", "M0 147q6-36 40-42h40q34 6 40 42z"], ["#6b6f73", "M22 28q-1-9 9-15q10 6 9 15zM80 28q-1-9 9-15q10 6 9 15z"], ["#c9a24a", "M30.3 4h1.4v9h-1.4zM28.5 6.5h5v1.2h-5zM88.3 4h1.4v9h-1.4zM86.5 6.5h5v1.2h-5zM59.3 23h1.4v9h-1.4zM57.5 25.5h5v1.2h-5z"], ["#f7ecd2", "M21 28h20v82h-20zM79 28h20v82h-20zM41 52h38v58h-38z"], ["#f7ecd2", "M41 53q4-3 6-10q6-10 13-11q7 1 13 11q2 7 6 10z"], ["#cbb58a", "M19 27h24v3h-24zM77 27h24v3h-24zM19 52h82v3h-82zM19 80h82v3h-82zM19 107h82v4h-82z"], ["#e6d5ab", "M21 30h3v77h-3zM38 30h3v77h-3zM79 30h3v77h-3zM96 30h3v77h-3zM50 55h3v52h-3zM67 55h3v52h-3z"], ["#4a4335", "M27.5 49v-10.5a3.5 3.5 0 0 1 7 0v10.5zM85.5 49v-10.5a3.5 3.5 0 0 1 7 0v10.5zM27.5 74v-10.5a3.5 3.5 0 0 1 7 0v10.5zM85.5 74v-10.5a3.5 3.5 0 0 1 7 0v10.5zM55.5 75v-11.5a4.5 4.5 0 0 1 9 0v11.5zM42.5 74v-9a3 3 0 0 1 6 0v9zM71.5 74v-9a3 3 0 0 1 6 0v9zM27.5 102v-10.5a3.5 3.5 0 0 1 7 0v10.5zM85.5 102v-10.5a3.5 3.5 0 0 1 7 0v10.5zM56.5 43a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0z"], ["#6b3f20", "M54 108v-15a6 6 0 0 1 12 0v15z", "drl"], ["#d8cdb2", "M52 111h16l8 36H44z"], ["#a99c7c", "M51.12 115h17.76v1.3h-17.76zM50.02 120h19.96v1.3h-19.96zM48.92 125h22.16v1.3h-22.16zM47.82 130h24.36v1.3h-24.36zM46.72 135h26.6v1.3h-26.6zM45.62 140h28.8v1.3h-28.8z"]]
  });
  Object.assign(RY, {
    podziemia: [["#d9d4c4", "M4 147V62Q6 12 60 8q54 4 56 54v85z"], ["#fffdf6", "M12 147V64Q14 20 60 16q46 4 48 48v83z"], ["#e9e5d8", "M12 64q8-34 48-48q-30 20-34 52v79H12zM108 64q-8-34-48-48q30 20 34 52v79h14z"], ["#cfc9b6", "M16 78l9 3v1.6l-9-2.8zM15 102l10 1v1.6l-10-.8zM104 78l-9 3v1.6l9-2.8zM105 102l-10 1v1.6l10-.8zM40 28l8 6-1 1.3-8-6zM80 28l-8 6 1 1.3 8-6z"], ["#6b6454", "M34 147V74q2-28 26-30q24 2 26 30v73z"], ["#3a352b", "M42 147V78q2-20 18-22q16 2 18 22v69z"], ["#d9d4c4", "M34 147l8-14h36l8 14z"], ["#fffdf6", "M46 134q-3-30 3-44q3-11 11-11t11 11q6 14 3 44q-4-5-7 0q-3.5-5-7 0q-3.5-5-7 0q-3-5-7 0z"], ["#dfe8ea", "M66 82q6 4 6.5 14q2 18 0 34l1.5 4q3-30-3-44q-1.5-6-5-8z"], ["#1e1e1e", "M53.6 93a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0zM62.6 93a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0z"], ["#c42a27", "M55 99q5 5.5 10 0q-1 8-5 8t-5-8z"], ["#fffdf6", "M71 104q8-2 10-8l3 2q-2 9-12 12z"], ["#6b4a2a", "M82.3 88h1.6v9h-1.6z"], ["#8a5a00", "M78.5 97h9v2h-9zM78.5 109h9v2h-9z"], ["#f4c84a", "M79.5 99h7v10h-7z"]],
    bazylikach: [["#7c9a62", "M0 147q10-22 38-26h44q28 4 38 26z"], ["#5d8a45", "M1 122a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM101 122a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM13 129a7 7 0 1 0 14 0a7 7 0 1 0 -14 0zM93 129a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z", "lis"], ["#4d8b74", "M24 34q-1-6 5-9q2-6 4-11q2 5 4 11q6 3 5 9zM78 34q-1-6 5-9q2-6 4-11q2 5 4 11q6 3 5 9z"], ["#c9a24a", "M32.3 7h1.4v9h-1.4zM30.5 9.5h5v1.2h-5zM86.3 7h1.4v9h-1.4zM84.5 9.5h5v1.2h-5zM59.3 31h1.4v9h-1.4zM57.5 33.5h5v1.2h-5z"], ["#f3ead2", "M23 34h20v90h-20zM77 34h20v90h-20zM43 62h34v62h-34z"], ["#f3ead2", "M43 63q5-3 6-11q5-8 11-12q6 4 11 12q1 8 6 11z"], ["#d9cba6", "M21 33h24v3h-24zM75 33h24v3h-24zM21 62h78v3h-78zM21 92h78v3h-78zM21 121h78v4h-78z"], ["#fffdf6", "M23 36h3v85h-3zM40 36h3v85h-3zM77 36h3v85h-3zM94 36h3v85h-3zM47 65h3v56h-3zM70 65h3v56h-3z"], ["#4a4335", "M29.5 57v-11.5a3.5 3.5 0 0 1 7 0v11.5zM83.5 57v-11.5a3.5 3.5 0 0 1 7 0v11.5zM29.5 86v-11.5a3.5 3.5 0 0 1 7 0v11.5zM83.5 86v-11.5a3.5 3.5 0 0 1 7 0v11.5zM55.5 87v-12.5a4.5 4.5 0 0 1 9 0v12.5zM29.5 115v-10.5a3.5 3.5 0 0 1 7 0v10.5zM83.5 115v-10.5a3.5 3.5 0 0 1 7 0v10.5zM56.8 54a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0z"], ["#6b3f20", "M53.5 122v-16.5a6.5 6.5 0 0 1 13 0v16.5z", "drl"]],
    stolpie: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M1 120a13 13 0 1 0 26 0a13 13 0 1 0 -26 0zM92 116a15 15 0 1 0 30 0a15 15 0 1 0 -30 0zM16 128a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z", "lis"], ["#8a5a2c", "M30 40l30-18 30 18z"], ["#6b4326", "M28 39h64v3.5H28z"], ["#b9ad95", "M36 42h48l2 98H34z"], ["#b5653f", "M36 42h48v8h-48z"], ["#8d4a2c", "M36 45.5h48v0.9h-48zM42 42h0.8v3.5h-0.8zM52 42h0.8v3.5h-0.8zM62 42h0.8v3.5h-0.8zM72 42h0.8v3.5h-0.8zM47 46h0.8v4h-0.8zM57 46h0.8v4h-0.8zM67 46h0.8v4h-0.8zM77 46h0.8v4h-0.8z"], ["#a39779", "M44 50h7q1.5 0 1.5 1.5v3.5h-8.5zM55 50h7q1.5 0 1.5 1.5v3.5h-8.5zM66 50h7q1.5 0 1.5 1.5v3.5h-8.5zM39 59h7q1.5 0 1.5 1.5v3.5h-8.5zM50 59h7q1.5 0 1.5 1.5v3.5h-8.5zM61 59h7q1.5 0 1.5 1.5v3.5h-8.5zM44 68h7q1.5 0 1.5 1.5v3.5h-8.5zM55 68h7q1.5 0 1.5 1.5v3.5h-8.5zM66 68h7q1.5 0 1.5 1.5v3.5h-8.5zM39 77h7q1.5 0 1.5 1.5v3.5h-8.5zM50 77h7q1.5 0 1.5 1.5v3.5h-8.5zM61 77h7q1.5 0 1.5 1.5v3.5h-8.5zM44 86h7q1.5 0 1.5 1.5v3.5h-8.5zM55 86h7q1.5 0 1.5 1.5v3.5h-8.5zM66 86h7q1.5 0 1.5 1.5v3.5h-8.5zM39 95h7q1.5 0 1.5 1.5v3.5h-8.5zM50 95h7q1.5 0 1.5 1.5v3.5h-8.5zM61 95h7q1.5 0 1.5 1.5v3.5h-8.5zM44 104h7q1.5 0 1.5 1.5v3.5h-8.5zM55 104h7q1.5 0 1.5 1.5v3.5h-8.5zM66 104h7q1.5 0 1.5 1.5v3.5h-8.5zM39 113h7q1.5 0 1.5 1.5v3.5h-8.5zM50 113h7q1.5 0 1.5 1.5v3.5h-8.5zM61 113h7q1.5 0 1.5 1.5v3.5h-8.5zM44 122h7q1.5 0 1.5 1.5v3.5h-8.5zM55 122h7q1.5 0 1.5 1.5v3.5h-8.5zM66 122h7q1.5 0 1.5 1.5v3.5h-8.5zM39 131h7q1.5 0 1.5 1.5v3.5h-8.5zM50 131h7q1.5 0 1.5 1.5v3.5h-8.5zM61 131h7q1.5 0 1.5 1.5v3.5h-8.5z"], ["#cabfa8", "M84 42l2 98h-9l-1-98z"], ["#4a4335", "M56 74v-12a4 4 0 0 1 8 0v12zM58 88h4v9h-4zM58 108h4v9h-4z"], ["#7c9a62", "M34 140q6-9 12-3q6-6 13 0q8-6 14 0q8-6 13 3z"]],
    podcienia: [["#cfc3a6", "M0 134h120v13H0z"], ["#b8ab8b", "M0 138h120v1h-120zM0 143h120v1h-120z"], ["#8a4a38", "M29 38h5v14h-5z"], ["#6d3d24", "M0 82L21 40L42 82z"], ["#c98f55", "M6 81L21 50L36 81z"], ["#6b4326", "M11 71h20v1h-20zM8 76h26v1h-26zM15 63h12v1h-12z"], ["#fffdf6", "M16 64h10v11h-10z"], ["#4a4335", "M17.2 65.2h3.4v8.6h-3.4zM21.6 65.2h3.4v8.6h-3.4z"], ["#4a3826", "M2 82h38v52h-38z"], ["#c98f55", "M6 88h30v46h-30z"], ["#fffdf6", "M8 94h9v15h-9z"], ["#4a4335", "M9.2 95.2h3v12.6h-3zM13 95.2h3v12.6h-3z"], ["#5b3318", "M22 95h11v39h-11z"], ["#6d3d24", "M1 81h40v5h-40zM2 86h3.5v49h-3.5zM19 86h3v49h-3zM36.5 86h3.5v49h-3.5z"], ["#6d3d24", "M5.5 86h6l-6 7zM19 86h-6l6 7zM22 86h6l-6 7zM36.5 86h-6l6 7z"], ["#8a4a38", "M68 38h5v14h-5z"], ["#7d4a2a", "M39 82L60 40L81 82z"], ["#e2c27a", "M45 81L60 50L75 81z"], ["#6b4326", "M50 71h20v1h-20zM47 76h26v1h-26zM54 63h12v1h-12z"], ["#fffdf6", "M55 64h10v11h-10z"], ["#4a4335", "M56.2 65.2h3.4v8.6h-3.4zM60.6 65.2h3.4v8.6h-3.4z"], ["#4a3826", "M41 82h38v52h-38z"], ["#e2c27a", "M45 88h30v46h-30z"], ["#fffdf6", "M47 94h9v15h-9z"], ["#4a4335", "M48.2 95.2h3v12.6h-3zM52 95.2h3v12.6h-3z"], ["#5b3318", "M61 95h11v39h-11z"], ["#7d4a2a", "M40 81h40v5h-40zM41 86h3.5v49h-3.5zM58 86h3v49h-3zM75.5 86h3.5v49h-3.5z"], ["#7d4a2a", "M44.5 86h6l-6 7zM58 86h-6l6 7zM61 86h6l-6 7zM75.5 86h-6l6 7z"], ["#8a4a38", "M107 38h5v14h-5z"], ["#5c3522", "M78 82L99 40L120 82z"], ["#b9774a", "M84 81L99 50L114 81z"], ["#6b4326", "M89 71h20v1h-20zM86 76h26v1h-26zM93 63h12v1h-12z"], ["#fffdf6", "M94 64h10v11h-10z"], ["#4a4335", "M95.2 65.2h3.4v8.6h-3.4zM99.6 65.2h3.4v8.6h-3.4z"], ["#4a3826", "M80 82h38v52h-38z"], ["#b9774a", "M84 88h30v46h-30z"], ["#fffdf6", "M86 94h9v15h-9z"], ["#4a4335", "M87.2 95.2h3v12.6h-3zM91 95.2h3v12.6h-3z"], ["#5b3318", "M100 95h11v39h-11z"], ["#5c3522", "M79 81h40v5h-40zM80 86h3.5v49h-3.5zM97 86h3v49h-3zM114.5 86h3.5v49h-3.5z"], ["#5c3522", "M83.5 86h6l-6 7zM97 86h-6l6 7zM100 86h6l-6 7zM114.5 86h-6l6 7z"]],
    dorohusk: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-8 104a14 14 0 1 0 28 0a14 14 0 1 0 -28 0zM101 104a14 14 0 1 0 28 0a14 14 0 1 0 -28 0z", "lis"], ["#7d3c28", "M28 48h7v14h-7zM85 48h7v14h-7z"], ["#8a4a38", "M22 62h76l6 14H16z"], ["#a4563f", "M16 76h88l10 18H6z"], ["#fbf1d8", "M10 94h100v46h-100z"], ["#fffdf6", "M40 78h40v62h-40z"], ["#8a4a38", "M37 79l23-19 23 19z"], ["#fffdf6", "M43 77l17-14 17 14z"], ["#c9a24a", "M57 72a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z"], ["#d8c493", "M8 93h102v3h-102zM38 92h44v3h-44zM10 135h100v5h-100z"], ["#efe0b8", "M10 96h3v39h-3zM107 96h3v39h-3zM41 80h3v55h-3zM76 80h3v55h-3zM50 96h2.5v39h-2.5zM67.5 96h2.5v39h-2.5z"], ["#4a4335", "M17 122v-16.5a3.5 3.5 0 0 1 7 0v16.5zM29 122v-16.5a3.5 3.5 0 0 1 7 0v16.5zM84 122v-16.5a3.5 3.5 0 0 1 7 0v16.5zM96 122v-16.5a3.5 3.5 0 0 1 7 0v16.5zM56 91v-6a4 4 0 0 1 8 0v6zM45 103h4v17h-4zM71 103h4v17h-4z"], ["#6b3f20", "M54 137v-25a6 6 0 0 1 12 0v25z", "drl"], ["#cbb58a", "M50 137h20v3h-20zM47 140h26v3h-26z"]],
    krupe: [["#9fc3d6", "M0 136q30-5 60 0t60 0v11H0z"], ["#7c9a62", "M0 134q20-7 60-7t60 7q-20 8-60 8t-60-8z"], ["#c9b48f", "M4 130V62l5-4 2 6 5-9 6 4 4-7 6 5v73z"], ["#b8a27a", "M32 130V84l6-3 5 5 7-10 6 6 8-4 5 8 7-2 6 3v43z"], ["#c9b48f", "M82 130V50l5 4 4-8 7 5 5-6 6 8 6-2v79z"], ["#a98f66", "M4 96h28v2H4zM82 86h33v2H82zM32 104h50v2H32z"], ["#a5563a", "M12 74h9v3h-9zM90 62h10v3H90zM99 110h9v3h-9zM10 112h8v3h-8zM60 92h9v3h-9z"], ["#8fb6c9", "M12 93v-9.5a5.5 5.5 0 0 1 11 0v9.5zM91 83v-11a6 6 0 0 1 12 0v11z"], ["#4a4335", "M12 120v-11.5a4.5 4.5 0 0 1 9 0v11.5zM92 114v-12.5a5.5 5.5 0 0 1 11 0v12.5zM38 125v-10.5a4.5 4.5 0 0 1 9 0v10.5zM66 125v-10.5a4.5 4.5 0 0 1 9 0v10.5z"], ["#6d5a3a", "M50 129v-20.5a6.5 6.5 0 0 1 13 0v20.5z"], ["#5d8a45", "M27 128a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM74 128a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM17 57a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM105 49a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM109 126a7 7 0 1 0 14 0a7 7 0 1 0 -14 0zM-3 127a6 6 0 1 0 12 0a6 6 0 1 0 -12 0z", "lis"]],
    piramida: [["#4f7d45", "M10 132L22 70l12 62zM88 132l12-66 14 66z"], ["#7c9a62", "M0 147q12-20 60-22q48 2 60 22z"], ["#3f6a3a", "M-2 136L8 88l11 48zM102 136l10-46 10 46z"], ["#c4b596", "M60 8l22 72H38z"], ["#a99a7a", "M60 8l22 72H68z"], ["#8f8163", "M52 36h15v1.2H52zM48 48h23v1.2H48zM45 59h29v1.2H45zM41 70h37v1.2H41z"], ["#d8cbb0", "M34 80h52v52h-52z"], ["#b8a988", "M76 80h10v52h-10z"], ["#a99a7a", "M31 77h58v5h-58zM31 128h58v5h-58z"], ["#b8a988", "M37 92h9v1.2h-9zM39 104h8v1.2h-8zM36 116h9v1.2h-9zM66 90h8v1.2h-8zM66 113h9v1.2h-9zM50 88h9v1.2h-9z"], ["#4a3a28", "M53 129v-18a7 7 0 0 1 14 0v18z"], ["#e8dcc0", "M50 128v-18a10 10 0 0 1 20 0v18h-3v-17a7 7 0 0 0-14 0v17z"]],
    jezuici: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#6b6f73", "M44 40q0-14 16-18q16 4 16 18z"], ["#c9a24a", "M59.3 13h1.4v9h-1.4zM57.5 15.5h5v1.2h-5zM24.3 10h1.4v9h-1.4zM22.5 12.5h5v1.2h-5zM94.3 10h1.4v9h-1.4zM92.5 12.5h5v1.2h-5z"], ["#5b7f86", "M15 38q0-6 5-9q3-5 5-10q2 5 5 10q5 3 5 9zM85 38q0-6 5-9q3-5 5-10q2 5 5 10q5 3 5 9z"], ["#f3dfae", "M14 38h22v102h-22zM84 38h22v102h-22zM36 62h48v78h-48z"], ["#f3dfae", "M36 63q7-2 8-12q8-7 16-9q8 2 16 9q1 10 8 12z"], ["#fffdf6", "M12 37h26v3h-26zM82 37h26v3h-26zM12 64h96v3.5h-96zM12 98h96v3.5h-96zM14 40h3v24h-3zM33 40h3v24h-3zM84 40h3v24h-3zM103 40h3v24h-3zM40 67h4v31h-4zM50 67h4v31h-4zM66 67h4v31h-4zM76 67h4v31h-4zM40 101h4v38h-4zM76 101h4v38h-4z"], ["#c9ad72", "M12 136h96v4h-96z"], ["#4a4335", "M21.5 60v-11.5a3.5 3.5 0 0 1 7 0v11.5zM91.5 60v-11.5a3.5 3.5 0 0 1 7 0v11.5zM21.5 91v-12.5a3.5 3.5 0 0 1 7 0v12.5zM91.5 91v-12.5a3.5 3.5 0 0 1 7 0v12.5zM55.5 91v-15.5a4.5 4.5 0 0 1 9 0v15.5zM21.5 124v-11.5a3.5 3.5 0 0 1 7 0v11.5zM91.5 124v-11.5a3.5 3.5 0 0 1 7 0v11.5zM56.5 54a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0z"], ["#fffdf6", "M50 110l10-8 10 8z"], ["#6b3f20", "M53 137v-18a7 7 0 0 1 14 0v18z", "drl"]],
    kickich: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-13 96a17 17 0 1 0 34 0a17 17 0 1 0 -34 0zM99 96a17 17 0 1 0 34 0a17 17 0 1 0 -34 0zM1 114a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM97 114a11 11 0 1 0 22 0a11 11 0 1 0 -22 0z", "lis"], ["#8a4a38", "M18 70h84l-8-10H26z"], ["#7d3c28", "M32 52h6v10h-6zM82 52h6v10h-6z"], ["#f6e7c4", "M16 70h88v70h-88z"], ["#fffdf6", "M42 64h36v76h-36z"], ["#8a4a38", "M39 65l21-13 21 13z"], ["#fffdf6", "M45 63.5l15-9 15 9z"], ["#d3bd8a", "M14 69h28v3.5h-28zM78 69h28v3.5h-28zM16 103h88v3h-88zM16 135h88v5h-88z"], ["#e6d5a8", "M45 68h3.5v35h-3.5zM54.5 68h3v35h-3zM62.5 68h3v35h-3zM71.5 68h3.5v35h-3.5z"], ["#4a4335", "M21 79h7v16h-7zM33 79h6v16h-6zM81 79h6v16h-6zM92 79h7v16h-7zM49.5 94v-15.75a2.25 2.25 0 0 1 4.5 0v15.75zM57.8 94v-15.75a2.25 2.25 0 0 1 4.5 0v15.75zM66 94v-15.75a2.25 2.25 0 0 1 4.5 0v15.75zM21 113h7v16h-7zM33 113h6v16h-6zM81 113h6v16h-6zM92 113h7v16h-7z"], ["#d3bd8a", "M43 102h34v4h-34z"], ["#6b3f20", "M54.5 137v-20.5a5.5 5.5 0 0 1 11 0v20.5z", "drl"], ["#c9a24a", "M44 99h32v1h-32zM47 99h1v4h-1zM53 99h1v4h-1zM59.5 99h1v4h-1zM66 99h1v4h-1zM72 99h1v4h-1z"]],
    dworsztuki: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-5 104a13 13 0 1 0 26 0a13 13 0 1 0 -26 0zM101 106a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#7d3c28", "M36 42h7v14h-7zM78 42h7v14h-7z"], ["#8a4a38", "M30 52h60l22 34H8z"], ["#6d3020", "M8 85h104v3h-104z"], ["#f6e6bf", "M13 88h94v50h-94z"], ["#d8cdb2", "M13 132h94v6h-94z"], ["#8a4a38", "M38 88l22-20 22 20z"], ["#fffdf6", "M44 86l16-14.5L76 86z"], ["#fff8e6", "M39 88h42v50h-42z"], ["#cfc3a6", "M41 90h4v46h-4zM51 90h3.5v46h-3.5zM65.5 90h3.5v46h-3.5zM75 90h4v46h-4zM38 87h44v3h-44z"], ["#4a4335", "M18 98h7v18h-7zM29 98h7v18h-7zM84 98h7v18h-7zM95 98h7v18h-7z"], ["#fffdf6", "M21 98h1v18h-1zM32 98h1v18h-1zM87 98h1v18h-1zM98 98h1v18h-1zM18 106h18v1h-18zM84 106h18v1h-18z"], ["#6b3f20", "M55.5 136v-29.5a4.5 4.5 0 0 1 9 0v29.5z", "drl"], ["#c9a24a", "M6 6h44v32H6zM10 10v24h36V10z"], ["#bfe0ea", "M10 10h36v24h-36z"], ["#7c9a62", "M10 34v-7l9-9 8 8 7-5 12 8v5z"], ["#e8b400", "M34.5 16a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0z"], ["#3f6a3a", "M95 14l1.6 0 3 27-1.6 0zM97 27q8-6 12-3q-3 7-11 6z"], ["#c42a27", "M87 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z"], ["#f0a29c", "M95 6.5a5.5 5.5 0 0 1 5 7q-2-3.5-5-3.2a2.5 2.5 0 1 0 2 3.9q1 3-2.5 3.3a5.5 5.5 0 0 1 .5-11z"]]
  });
  Object.assign(RY, {
    modrzew: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-4 118a13 13 0 1 0 26 0a13 13 0 1 0 -26 0zM98 118a13 13 0 1 0 26 0a13 13 0 1 0 -26 0z", "lis"], ["#5b6f73", "M20 42q0-6 5-10q4-5 6-11q2 6 6 11q5 4 5 10zM78 42q0-6 5-10q4-5 6-11q2 6 6 11q5 4 5 10z"], ["#c9a24a", "M30.3 13h1.4v9h-1.4zM28.5 15.5h5v1.2h-5zM88.3 13h1.4v9h-1.4zM86.5 15.5h5v1.2h-5zM59.3 37h1.4v9h-1.4zM57.5 39.5h5v1.2h-5z"], ["#9a6a3c", "M21 42h20v98h-20zM79 42h20v98h-20zM41 78h38v62h-38z"], ["#9a6a3c", "M41 79L60 46L79 79z"], ["#7a4f2a", "M25 44h0.8v96h-0.8zM29 44h0.8v96h-0.8zM33 44h0.8v96h-0.8zM37 44h0.8v96h-0.8zM83 44h0.8v96h-0.8zM87 44h0.8v96h-0.8zM91 44h0.8v96h-0.8zM95 44h0.8v96h-0.8zM45 80h0.8v60h-0.8zM49 80h0.8v60h-0.8zM53 80h0.8v60h-0.8zM57 80h0.8v60h-0.8zM61 80h0.8v60h-0.8zM65 80h0.8v60h-0.8zM69 80h0.8v60h-0.8zM73 80h0.8v60h-0.8zM77 80h0.8v60h-0.8z"], ["#6b4326", "M18 40h26v4h-26zM76 40h26v4h-26zM18 76h84v4h-84zM18 108h84v3h-84zM18 136h84v5h-84z"], ["#4a4335", "M27 68v-12a4 4 0 0 1 8 0v12zM85 68v-12a4 4 0 0 1 8 0v12zM27 101v-11a4 4 0 0 1 8 0v11zM85 101v-11a4 4 0 0 1 8 0v11zM56 101v-11a4 4 0 0 1 8 0v11zM56 66a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z"], ["#fffdf6", "M30.5 52h1v16h-1zM88.5 52h1v16h-1zM30.5 86h1v15h-1zM88.5 86h1v15h-1zM59.5 86h1v15h-1z"], ["#4f2e16", "M52 137v-15a8 8 0 0 1 16 0v15z"]],
    szumy: [["#cfe3ea", "M0 0h120v70h-120z"], ["#3f6a3a", "M-6 78L10 14l16 64zM18 78L32 26l14 52zM76 78L90 22l14 56zM96 78L112 12l14 66z"], ["#4f7d45", "M34 80L48 36l14 44zM58 80L70 32l14 48z"], ["#7c9a62", "M0 74q60-10 120 0v73H0z"], ["#5fa3c4", "M44 72q14-3 30 0q-4 12 8 22q22 18 24 53H12q4-34 24-52q12-11 8-23z"], ["#eef8fb", "M43 84q17-5 33 0l3 5q-19-5-38 0zM34 99q26-6 53 0l5 5q-31-6-63 0zM22 117q38-7 76 0l3 6q-41-7-82 0zM14 136q46-7 92 0l1 6q-47-7-94 0z"], ["#a8d3e4", "M50 92q10-2 20 0v3q-10-2-20 0zM44 109q16-3 32 0v3q-16-3-32 0zM36 128q24-4 48 0v3q-24-4-48 0z"], ["#a9a08c", "M18 104a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM92 108a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM5 128a7 7 0 1 0 14 0a7 7 0 1 0 -14 0zM103 130a7 7 0 1 0 14 0a7 7 0 1 0 -14 0zM34 86a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM80 88a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z"]],
    czartowe: [["#3f6a3a", "M-8 96L10 20l18 76zM92 96L110 16l18 80z"], ["#4f7d45", "M14 96L30 34l16 62zM74 96L90 30l16 66z"], ["#7c9a62", "M0 94q60-10 120 0v53H0z"], ["#c9b48f", "M26 112V66l6-5 5 6 7-12 8 7 6-4 6 9 8-6 6 8 7-3 5 7v39z"], ["#a98f66", "M26 84h64v2h-64zM30 74h8v2h-8zM72 76h9v2h-9zM44 100h8v2h-8zM76 98h8v2h-8z"], ["#3a5a34", "M34 110v-15a5 5 0 0 1 10 0v15zM74 110v-15a5 5 0 0 1 10 0v15z"], ["#6d5a3a", "M51 112v-22a8 8 0 0 1 16 0v22z"], ["#5d8a45", "M21 112a7 7 0 1 0 14 0a7 7 0 1 0 -14 0zM83 112a7 7 0 1 0 14 0a7 7 0 1 0 -14 0zM45 62a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM77 64a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z"], ["#5fa3c4", "M0 116q30-8 60 0t60 0v31H0z"], ["#eef8fb", "M6 122q24-6 48 0v3q-24-6-48 0zM60 128q26-6 54 0v3q-27-6-54 0zM10 137q24-6 50 0v3q-25-6-50 0z"]],
    hrebenne: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-8 116a14 14 0 1 0 28 0a14 14 0 1 0 -28 0zM100 116a14 14 0 1 0 28 0a14 14 0 1 0 -28 0z", "lis"], ["#c9a24a", "M26.3 35h1.4v9h-1.4zM24.5 37.5h5v1.2h-5zM59.3 15h1.4v9h-1.4zM57.5 17.5h5v1.2h-5zM92.3 35h1.4v9h-1.4zM90.5 37.5h5v1.2h-5z"], ["#56676b", "M15 64q-3 -10.8 6.6000000000000005 -15q4.199999999999999 -4.800000000000001 5.4 -9q1.2000000000000002 4.199999999999999 5.4 9q9.600000000000001 4.199999999999999 6.6000000000000005 15zM44 54q-4 -14.4 8.8 -20q5.6 -6.4 7.2 -12q1.6 5.6 7.2 12q12.8 5.6 8.8 20zM81 64q-3 -10.8 6.6000000000000005 -15q4.199999999999999 -4.800000000000001 5.4 -9q1.2000000000000002 4.199999999999999 5.4 9q9.600000000000001 4.199999999999999 6.6000000000000005 15z"], ["#a5733f", "M17 64h20v16h-20zM46 54h28v20h-28zM83 64h20v16h-20z"], ["#6b4326", "M15 62h24v3h-24zM44 52h32v3h-32zM81 62h24v3h-24z"], ["#7d5230", "M10 96l7-17h20l5 17zM38 92l8-18h28l8 18zM78 96l5-17h20l7 17z"], ["#a5733f", "M13 96h28v42h-28zM79 96h28v42h-28zM39 90h42v48h-42z"], ["#7a4f2a", "M17 98h0.8v40h-0.8zM21 98h0.8v40h-0.8zM25 98h0.8v40h-0.8zM29 98h0.8v40h-0.8zM33 98h0.8v40h-0.8zM37 98h0.8v40h-0.8zM43 92h0.8v46h-0.8zM47 92h0.8v46h-0.8zM51 92h0.8v46h-0.8zM55 92h0.8v46h-0.8zM59 92h0.8v46h-0.8zM63 92h0.8v46h-0.8zM67 92h0.8v46h-0.8zM71 92h0.8v46h-0.8zM75 92h0.8v46h-0.8zM79 92h0.8v46h-0.8zM83 98h0.8v40h-0.8zM87 98h0.8v40h-0.8zM91 98h0.8v40h-0.8zM95 98h0.8v40h-0.8zM99 98h0.8v40h-0.8zM103 98h0.8v40h-0.8z"], ["#6b4326", "M8 94h34v4h-34zM78 94h34v4h-34zM36 90h48v4h-48zM10 134h100v5h-100z"], ["#4a4335", "M23 118v-10a4 4 0 0 1 8 0v10zM89 118v-10a4 4 0 0 1 8 0v10zM56 70v-8a4 4 0 0 1 8 0v8z"], ["#4f2e16", "M52 135v-19a8 8 0 0 1 16 0v19z"]],
    skamien: [["#e9dcc0", "M0 124h120v23H0z"], ["#d6c49c", "M0 124h120v3H0z"], ["#8c7b66", "M38 30l62 10q8 2 8 14l-2 56q-2 14-12 14l-52 4z"], ["#a4937b", "M46 34l54 9v5l-54-8zM52 54l54 6v5l-54-5zM52 78l54 3v5l-54-2zM50 100l56 0v5l-56 1z"], ["#6f5f4d", "M52 44l55 7v2l-55-6zM54 67l53 5v2l-53-4zM54 90l53 2v2l-53-1zM48 112l56-2v2l-57 3z"], ["#7a6754", "M36 28q28 4 28 50t-28 50q-28-4-28-50t28-50z"], ["#cdb48a", "M36 34q22 5 22 44t-22 44q-22-5-22-44t22-44z"], ["#b0703f", "M36 43q17 5 17 35t-17 35q-17-5-17-35t17-35z"], ["#e3cfa6", "M36 52q12 4 12 26t-12 26q-12-4-12-26t12-26z"], ["#94512c", "M36 61q7.5 3 7.500 17t-7.500 17q-7.500-3-7.500-17t7.500-17z"], ["#f0e2c2", "M36 70q3.500 2 3.500 8t-3.500 8q-3.500-2-3.500-8t3.500-8z"], ["#fffdf6", "M86 18l1.500 5 5 1.500-5 1.500-1.500 5-1.500-5-5-1.500 5-1.500zM106 24l1 3.500 3.500 1-3.500 1-1 3.500-1-3.500-3.500-1 3.500-1z"], ["#7c9a62", "M4 147q4-14 8-2q6-12 9 2zM92 147q5-14 9-2q6-11 10 2z"]]
  });
  Object.assign(RY, {
    wolpa: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#6b4326", "M36 44L60 22l24 22zM28 66l8-18h48l8 18zM18 92l10-22h64l10 22z"], ["#8a5a34", "M38 43h44v6h-44zM31 65h58v6h-58z"], ["#a5733f", "M22 92h76v46h-76z"], ["#8f6236", "M6 98h24v40h-24zM90 98h24v40h-24z"], ["#6b4326", "M2 99l16-15 16 15zM86 99l16-15 16 15z"], ["#7a4f2a", "M22 98h76v0.9h-76zM22 104h76v0.9h-76zM22 110h76v0.9h-76zM22 116h76v0.9h-76zM22 122h76v0.9h-76zM22 128h76v0.9h-76zM22 134h76v0.9h-76z"], ["#6b4326", "M6 134h108v5h-108zM20 90h80v3h-80z"], ["#4a4335", "M40 116v-12a4 4 0 0 1 8 0v12zM56 116v-12a4 4 0 0 1 8 0v12zM72 116v-12a4 4 0 0 1 8 0v12zM14 108h8v12h-8zM98 108h8v12h-8z"], ["#fffdf6", "M43.5 100h1v16h-1zM59.5 100h1v16h-1zM75.5 100h1v16h-1zM17.5 108h1v12h-1zM101.5 108h1v12h-1z"], ["#4f2e16", "M54 135v-10a6 6 0 0 1 12 0v10z"]],
    sitarska: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M94 104a14 14 0 1 0 28 0a14 14 0 1 0 -28 0zM-4 108a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#8a7a5c", "M20 58h80l14 32H6z"], ["#75664a", "M16 67h88v1.2H16zM12 76h96v1.200H12zM9 84h102v1.200H9z"], ["#a5563a", "M72 46h8v14h-8z"], ["#a5733f", "M13 90h94v46h-94z"], ["#7a4f2a", "M13 97h94v0.9h-94zM13 104h94v0.9h-94zM13 111h94v0.9h-94zM13 118h94v0.9h-94zM13 125h94v0.9h-94zM13 132h94v0.9h-94z"], ["#fffdf6", "M22 99h17v18h-17zM80 99h17v18h-17z"], ["#4a4335", "M24 101h6v14h-6zM31.5 101h6v14h-6zM82 101h6v14h-6zM89.5 101h6v14h-6z"], ["#4f2e16", "M52 99h16v37h-16z"], ["#d9a95c", "M24 130a14 14 0 1 0 28 0a14 14 0 1 0 -28 0z"], ["#f6ecd2", "M27 130a11 11 0 1 0 22 0a11 11 0 1 0 -22 0z"], ["#a98f66", "M29.700000000000003 122.45016556472925h0.7v15.0996688705415h-0.7zM30.45016556472925 121.69999999999999h15.0996688705415v0.7h-15.0996688705415zM33.7 119.7530492340404h0.7v20.493901531919196h-0.7zM27.753049234040404 125.69999999999999h20.493901531919196v0.7h-20.493901531919196zM37.7 119h0.7v22h-0.7zM27 129.7h22v0.7h-22zM41.7 119.7530492340404h0.7v20.493901531919196h-0.7zM27.753049234040404 133.7h20.493901531919196v0.7h-20.493901531919196zM45.7 122.45016556472925h0.7v15.0996688705415h-0.7zM30.45016556472925 137.7h15.0996688705415v0.7h-15.0996688705415z"]],
    gorecko: [["#4f7d45", "M-4 48a20 20 0 1 0 40 0a20 20 0 1 0 -40 0zM16 30a18 18 0 1 0 36 0a18 18 0 1 0 -36 0zM-10 24a18 18 0 1 0 36 0a18 18 0 1 0 -36 0zM86 44a18 18 0 1 0 36 0a18 18 0 1 0 -36 0zM100 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0z", "lis"], ["#6b4326", "M14 50h9q0 34 5 52H8q6-20 6-52z"], ["#7c9a62", "M0 96q60-8 120 0v24H0z"], ["#5fa3c4", "M0 114q60-10 120 0v33H0z"], ["#c9a24a", "M61.3 25h1.4v9h-1.4zM59.5 27.5h5v1.2h-5z"], ["#6d3d24", "M38 62L62 33l24 29z"], ["#c98f55", "M43 62h38v42h-38z"], ["#a5733f", "M43 68h38v0.9h-38zM43 74h38v0.9h-38zM43 80h38v0.9h-38zM43 86h38v0.9h-38zM43 92h38v0.9h-38zM43 98h38v0.9h-38z"], ["#6b4326", "M38 102h48v5h-48zM42 107h4v20h-4zM60 107h4v20h-4zM78 107h4v20h-4zM86 102h28v3h-28zM100 105h3v14h-3z"], ["#4f2e16", "M55 103v-22a7 7 0 0 1 14 0v22z"], ["#fffdf6", "M47 72h5v9h-5zM72 72h5v9h-5z"], ["#eef8fb", "M6 126q16-5 32 0v2q-16-5-32 0zM50 134q18-5 36 0v2q-18-5-36 0zM88 124q14-4 28 0v2q-14-4-28 0zM12 140q14-4 28 0v2q-14-4-28 0z"]],
    rocha: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#3f6a3a", "M-8 128L10 66l18 62zM92 128l18-58 18 58z"], ["#c9a24a", "M59.3 21h1.4v9h-1.4zM57.5 23.5h5v1.2h-5zM59.3 57h1.4v9h-1.4zM57.5 59.5h5v1.2h-5z"], ["#56676b", "M54 42q-2-6 6-12q8 6 6 12z"], ["#a5733f", "M54 42h12v10h-12z"], ["#6b4326", "M30 84l16-32h28l16 32z"], ["#8a5a34", "M26 86L60 58l34 28z"], ["#c98f55", "M34 86L60 65l26 21z"], ["#c98f55", "M28 86h64v52h-64z"], ["#a5733f", "M34 86h0.9v52h-0.9zM40 86h0.9v52h-0.9zM46 86h0.9v52h-0.9zM52 86h0.9v52h-0.9zM58 86h0.9v52h-0.9zM64 86h0.9v52h-0.9zM70 86h0.9v52h-0.9zM76 86h0.9v52h-0.9zM82 86h0.9v52h-0.9zM88 86h0.9v52h-0.9z"], ["#6b4326", "M24 84h72v4h-72zM26 134h68v5h-68z"], ["#4a4335", "M34 113v-13a4 4 0 0 1 8 0v13zM78 113v-13a4 4 0 0 1 8 0v13zM56 77a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z"], ["#fffdf6", "M37.5 96h1v17h-1zM81.5 96h1v17h-1z"], ["#4f2e16", "M52 135v-19a8 8 0 0 1 16 0v19z"]],
    turobin: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M97 120a13 13 0 1 0 26 0a13 13 0 1 0 -26 0zM-3 124a11 11 0 1 0 22 0a11 11 0 1 0 -22 0z", "lis"], ["#c9a24a", "M29.3 15h1.4v9h-1.4zM27.5 17.5h5v1.2h-5z"], ["#56676b", "M18 46q0-6 7-11q3-5 5-12q2 7 5 12q7 5 7 11z"], ["#a5563a", "M40 86l12-32h46l12 32z"], ["#8a4a38", "M40 84h70v3.500H40z"], ["#f3ead2", "M17 46h26v92h-26zM43 87h64v51h-64z"], ["#d9cba6", "M15 45h30v3.5h-30zM15 78h30v3h-30zM15 106h30v3h-30zM17 134h90v4h-90z"], ["#e2d3ab", "M54 87h5v50h-7zM74 87h5v50h-7zM95 87h5l2 50h-7z"], ["#4a4335", "M26 70v-12a4 4 0 0 1 8 0v12zM26 100v-10a4 4 0 0 1 8 0v10zM62 120v-20a4 4 0 0 1 8 0v20zM82 120v-20a4 4 0 0 1 8 0v20z"], ["#6b3f20", "M24 136v-14a6 6 0 0 1 12 0v14z"]],
    janow: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-6 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM102 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#c9a24a", "M59.3 9h1.4v9h-1.4zM57.5 11.5h5v1.2h-5z"], ["#4d7f6d", "M54 34q-1-6 4-9l2-7 2 7q5 3 4 9z"], ["#f6e7c4", "M52 34h16v14h-16z"], ["#a5563a", "M18 92l8-14h68l8 14z"], ["#f6e7c4", "M34 78q12-4 14-18q2-10 12-14q10 4 12 14q2 14 14 18z"], ["#f6e7c4", "M32 78h56v60h-56zM16 92h16v46h-16zM88 92h16v46h-16z"], ["#fffdf6", "M30 76h60v3.5h-60zM30 104h60v3h-60zM36 80h4v24h-4zM52 80h3v24h-3zM65 80h3v24h-3zM80 80h4v24h-4zM36 107h4v30h-4zM80 107h4v30h-4zM14 91h18v3h-18zM88 91h18v3h-18z"], ["#d3bd8a", "M14 134h92v4h-92z"], ["#4a4335", "M56 99v-13a4 4 0 0 1 8 0v13zM42 98v-10.5a3.5 3.5 0 0 1 7 0v10.5zM71 98v-10.5a3.5 3.5 0 0 1 7 0v10.5zM55.5 60a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0zM20 119v-13.5a3.5 3.5 0 0 1 7 0v13.5zM93 119v-13.5a3.5 3.5 0 0 1 7 0v13.5zM57.5 46v-6.5a2.5 2.5 0 0 1 5 0v6.5z"], ["#6b3f20", "M52 136v-15a8 8 0 0 1 16 0v15z"]],
    konik: [["#3f6a3a", "M-4 92L12 30l16 62zM92 92l16-64 16 64z"], ["#4f7d45", "M18 92L34 44l14 48zM74 92l14-46 14 46z"], ["#7c9a62", "M0 90q60-8 120 0v57H0z"], ["#8d8a86", "M30 76q4-10 20-10h22q6-2 9-10l5-14q4-8 11-8l3-5 3 7q7 6 9 16q0 5-5 6l-9-2q-3 12-6 20q-2 10-6 14l1 36h-7l-3-30q-14 4-26 0l-4 30h-7l0-32q-8-6-9-18z"], ["#4b4845", "M31 74q-9 4-9 20q0 14 5 24q6-12 5-24q0-10 3-15zM81 58q1-14 12-25q3-3 7-4l1 6q-9 5-12 14q-2 8-9 13zM36 122h7v8h-7zM51 122h7v8h-7zM79 122h7v8h-7z"], ["#6f6c68", "M46 67h28v2.500H46z"], ["#1e1e1e", "M101.5 44a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0z"], ["#a5733f", "M0 112h120v5h-120zM0 126h120v5h-120zM8 104h6v40h-6zM58 104h6v40h-6zM106 104h6v40h-6z"], ["#7a4f2a", "M0 116h120v1h-120zM0 130h120v1h-120z"]],
    garncarz: [["#a5733f", "M6 126h108v8h-108z"], ["#7a4f2a", "M6 133h108v3h-108zM16 136h8v11h-8zM96 136h8v11h-8z"], ["#c9794a", "M46 26h28v6q0 10 6 18q18 14 18 38q0 26-20 38H42q-20-12-20-38q0-24 18-38q6-8 6-18z"], ["#b06538", "M74 32q0 10 6 18q18 14 18 38q0 26-20 38h-8q18-14 18-38q0-22-16-38q-6-8-6-18z"], ["#e0a070", "M43 24h34v5H43z"], ["#fffdf6", "M40 50h40l3 3H37zM26 104q34 9 68 0l-1.500 4q-32 8-65 0z"], ["#c42a27", "M69 60q1-5 4-3q3-3 4 1q3 0 1 5l-4 3z"], ["#fffdf6", "M44 76q8 6 15 0q7-6 9-13q5-3 8 1l4 3-4 2q0 12-8 19q-6 5-13 4q-10-1-11-16z"], ["#17402f", "M46 78q-9-2-10-12q-1-6 4-8q-2 7 5 10q-3-8 3-11q0 10 6 19z"], ["#e8b400", "M56 91h1.500v7H56zM63 90h1.500v8H63zM53 97h6v1.500h-6zM61 97h6v1.500h-6z"], ["#1e1e1e", "M72.8 65a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0z"]],
    momoty: [["#3f6a3a", "M-10 126L10 34l20 92zM90 126l20-96 20 96z"], ["#4f7d45", "M14 120L30 56l16 64zM74 120l16-68 16 68z"], ["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#c9a24a", "M59.3 21h1.4v9h-1.4zM57.5 23.5h5v1.2h-5z"], ["#7d3c28", "M50 50L60 29l10 21z"], ["#b98552", "M51 50h18v34h-18z"], ["#8a4a38", "M24 100L60 66l36 34z"], ["#b98552", "M32 100L60 74l28 26z"], ["#b98552", "M30 100h60v38h-60z"], ["#8f6236", "M30 105h60v0.9h-60zM30 110h60v0.9h-60zM30 115h60v0.9h-60zM30 120h60v0.9h-60zM30 125h60v0.9h-60zM30 130h60v0.9h-60zM30 135h60v0.9h-60zM51 55h18v0.9h-18zM51 60h18v0.9h-18zM51 65h18v0.9h-18z"], ["#6b4326", "M26 98h68v4h-68zM28 134h64v5h-64z"], ["#4a4335", "M56 65v-8a4 4 0 0 1 8 0v8zM37 123v-11a4 4 0 0 1 8 0v11zM75 123v-11a4 4 0 0 1 8 0v11zM55.5 87a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0z"], ["#4f2e16", "M52 135v-17a8 8 0 0 1 16 0v17z"]],
    kolejka: [["#4f7d45", "M-6 100L10 40l16 60zM20 100L34 52l14 48zM88 100l14-54 16 54z"], ["#7c9a62", "M0 98q60-6 120 0v49H0z"], ["#d8d6d0", "M26 34a8 8 0 1 0 16 0a8 8 0 1 0 -16 0zM36 24a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM54 17a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z"], ["#1e1e1e", "M26 46h9v22h-9zM23 43h15v5h-15z"], ["#2c5f49", "M16 66h48v28h-48z"], ["#17402f", "M62 46h34v48h-34z"], ["#c42a27", "M58 41h42v6h-42zM12 94h88v6h-88z"], ["#fffdf6", "M68 53h10v14h-10zM82 53h9v14h-9z"], ["#e8b400", "M28 66h2.5v28h-2.5zM46 66h2.5v28h-2.5zM10 76a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z"], ["#1e1e1e", "M45 64a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM17 110a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM43 110a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM71 110a11 11 0 1 0 22 0a11 11 0 1 0 -22 0z"], ["#c42a27", "M21 110a7 7 0 1 0 14 0a7 7 0 1 0 -14 0zM47 110a7 7 0 1 0 14 0a7 7 0 1 0 -14 0zM75 110a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z"], ["#1e1e1e", "M26 110a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM52 110a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM80 110a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM26 109h58v2h-58z"], ["#8a8a86", "M0 121h120v3h-120z"], ["#6b4326", "M4 124h10v5h-10zM20 124h10v5h-10zM36 124h10v5h-10zM52 124h10v5h-10zM68 124h10v5h-10zM84 124h10v5h-10zM100 124h10v5h-10z"]]
  });
  Object.assign(RY, {
    leczsyn: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#8a4a38", "M38 44h44l9 15H29z"], ["#a8553a", "M27 59h66l15 22H12z"], ["#6d3020", "M27 58h66v2.500H27z"], ["#ecdcb4", "M16 81h88v63h-88z"], ["#d6c08c", "M10 144l5-58h9v58zM96 86h9l5 58H96zM44 144V88h7v56zM69 144V88h7v56z"], ["#b89c68", "M12 79h96v4h-96z"], ["#4a4335", "M28 116v-18.5a5.5 5.5 0 0 1 11 0v18.5zM54.5 116v-18.5a5.5 5.5 0 0 1 11 0v18.5zM81 116v-18.5a5.5 5.5 0 0 1 11 0v18.5z"], ["#b89c68", "M28 104h11v1.200H28zM33 92h1.200v24H33zM54.500 104h11v1.200h-11zM59.500 92h1.200v24h-1.200zM81 104h11v1.200H81zM86 92h1.200v24H86z"], ["#6b3f20", "M55 144v-15a5 5 0 0 1 10 0v15z"]],
    zawieprz: [["#f3d9a0", "M72 34a16 16 0 1 0 32 0a16 16 0 1 0 -32 0z"], ["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-6 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM106 126a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z", "lis"], ["#c9b48f", "M12 140V74l6-6 6 5 5-11 8 7 6-4v28l8 4 7-6 8 6 7-4 6 5 6-6V58l7-5 5 7 7-8 6 7v81z"], ["#a98f66", "M12 108h98v2.5h-98zM18 84h9v2.5h-9zM94 82h10v2.5h-10zM56 120h9v2.5h-9z"], ["#6d5a3a", "M26 100v-12.5a5.5 5.5 0 0 1 11 0v12.5zM90 106v-10.5a5.5 5.5 0 0 1 11 0v10.5zM20 134v-13a5 5 0 0 1 10 0v13zM94 132v-13a5 5 0 0 1 10 0v13z"], ["#4a3a28", "M50 140v-19.5a8.5 8.5 0 0 1 17 0v19.5z"], ["#8e211e", "M56 90q-8-20 4-32q-1-5-4-8q6 1 8 5h5q2-4 8-5q-3 3-4 8q10 14 4 32q-10 4-21 0z"], ["#c42a27", "M57.5 64a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z"], ["#fffdf6", "M60.8 63a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM67.8 63a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0z"], ["#1e1e1e", "M62.4 63.4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM69.4 63.4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0z"], ["#fffdf6", "M61.500 68.500q5 4.500 10 0q-1 3.500-5 3.500t-5-3.500z"], ["#8e211e", "M76 86q12 2 12-10l-3 1 4-7 4 7-3-1q0 14-14 13z"]],
    kijany: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-5 118a13 13 0 1 0 26 0a13 13 0 1 0 -26 0zM99 118a13 13 0 1 0 26 0a13 13 0 1 0 -26 0z", "lis"], ["#c9a24a", "M59.3 13h1.4v9h-1.4zM57.5 15.5h5v1.2h-5zM27.3 41h1.4v9h-1.4zM25.5 43.5h5v1.2h-5zM91.3 41h1.4v9h-1.4zM89.5 43.5h5v1.2h-5z"], ["#56676b", "M20 62q0-5 4-7l4-6 4 6q4 2 4 7zM84 62q0-5 4-7l4-6 4 6q4 2 4 7z"], ["#f6e7c4", "M20 62h16v76h-16zM84 62h16v76h-16zM36 72h48v66h-48z"], ["#f6e7c4", "M36 73q10-6 11-24q3-22 13-27q10 5 13 27q1 18 11 24z"], ["#fffdf6", "M18 61h20v3h-20zM82 61h20v3h-20zM18 98h84v3.5h-84zM36 71h48v3h-48zM40 75h4v23h-4zM76 75h4v23h-4zM40 102h4v34h-4zM76 102h4v34h-4z"], ["#d3bd8a", "M16 134h88v5h-88z"], ["#4a4335", "M24 88v-14a4 4 0 0 1 8 0v14zM88 88v-14a4 4 0 0 1 8 0v14zM54 95v-13a6 6 0 0 1 12 0v13zM24 124v-13a4 4 0 0 1 8 0v13zM88 124v-13a4 4 0 0 1 8 0v13zM55 54a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z"], ["#6b3f20", "M52 135v-15a8 8 0 0 1 16 0v15z"]],
    lancuchow: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 112a13 13 0 1 0 26 0a13 13 0 1 0 -26 0zM104 112a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#7d3c28", "M28 36h7v20h-7zM88 40h7v18h-7z"], ["#6b4326", "M6 88L30 46h62l22 42z"], ["#8a5a34", "M30 90L58 34l28 56z"], ["#d9a95c", "M37 88L58 46l21 42z"], ["#8a5a34", "M43 76h30v1.2h-30zM47 68h22v1.2h-22zM51 60h14v1.2h-14z"], ["#e9d9b0", "M14 88h92v32h-92z"], ["#a39a86", "M12 118h96v20h-96z"], ["#877e6b", "M16 122h9v5h-9zM30 129h10v5H30zM44 122h8v5h-8zM70 130h9v4h-9zM84 122h10v5H84zM96 130h8v5h-8zM18 131h7v4h-7z"], ["#6b4326", "M8 86h104v3.5h-104zM36 90h4v48h-4zM76 90h4v48h-4zM40 90h7l-7 8zM76 90h-7l7 8z"], ["#4a4335", "M20 96h10v15h-10zM86 96h10v15h-10zM53 79h10v8h-10z"], ["#fffdf6", "M24.5 96h1v15h-1zM90.5 96h1v15h-1zM20 103h10v1h-10zM86 103h10v1h-10z"], ["#5b3318", "M50 138v-26a8 8 0 0 1 16 0v26z"]],
    ciechanki: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-8 112a14 14 0 1 0 28 0a14 14 0 1 0 -28 0zM100 112a14 14 0 1 0 28 0a14 14 0 1 0 -28 0z", "lis"], ["#7d3c28", "M34 54h7v14h-7zM80 54h7v14h-7z"], ["#8a4a38", "M12 90l16-28h64l16 28z"], ["#fbf1d8", "M16 90h88v48h-88z"], ["#fffdf6", "M42 86h36v52h-36zM40 87l20-15 20 15z"], ["#8a4a38", "M37 88l23-18 23 18h-4L60 73 41 88z"], ["#d8c493", "M14 89h28v3h-28zM78 89h28v3h-28zM16 133h88v5h-88zM45 90h4v44h-4zM71 90h4v44h-4z"], ["#4a4335", "M21 100h8v17h-8zM32 100h6v17h-6zM82 100h6v17h-6zM91 100h8v17h-8z"], ["#fffdf6", "M21 107h17v1h-17zM82 107h17v1h-17z"], ["#6b3f20", "M53 134v-21a7 7 0 0 1 14 0v21z"], ["#e8b400", "M20 18l70 16-1.600 7-70-16z"], ["#c99700", "M19.200 21.500l70 16-.8 3.500-70-16z"], ["#e9d3a8", "M90 34l12 6.500-13.600.5z"], ["#1e1e1e", "M98 38.300l4 2.200-4.500.2z"], ["#c42a27", "M20 18l-6-1.400-1.600 7 6 1.400z"]],
    bychawa: [["#7c9a62", "M0 104q60-8 120 0v20H0z"], ["#5d8a45", "M-6 92a14 14 0 1 0 28 0a14 14 0 1 0 -28 0zM101 94a13 13 0 1 0 26 0a13 13 0 1 0 -26 0z", "lis"], ["#d8c7a2", "M16 116V56l7-4 5 6 6-8 7 5v17l8-4 9 5 8-7 9 6 8-3V48l6-5 6 7 6-4 5 6v64z"], ["#b8a27a", "M16 84h90v2.5h-90zM20 70h9v2h-9zM88 66h10v2h-10zM54 100h10v2h-10z"], ["#8fb6c9", "M24 77v-12a5 5 0 0 1 10 0v12zM90 74v-13a5 5 0 0 1 10 0v13z"], ["#4a4335", "M24 110v-13a5 5 0 0 1 10 0v13zM90 110v-13a5 5 0 0 1 10 0v13zM42 108v-11.5a4.5 4.5 0 0 1 9 0v11.5zM70 108v-11.5a4.5 4.5 0 0 1 9 0v11.5z"], ["#6d5a3a", "M54 116v-17.5a6.5 6.5 0 0 1 13 0v17.5z"], ["#5fa3c4", "M0 116q60-6 120 0v31H0z"], ["#eef8fb", "M8 124q14-4 28 0v2q-14-4-28 0zM76 122q16-4 32 0v2q-16-4-32 0zM18 140q18-4 36 0v2q-18-4-36 0zM80 140q14-4 28 0v2q-14-4-28 0z"], ["#fffdf6", "M62 110v20H48zM64 114l10 16H64z"], ["#8a4a38", "M46 132h32l-5 7H51z"]],
    wojciech: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#8a4a38", "M26 48L48 18h24l22 30z"], ["#6d3020", "M47 16h26v3h-26z"], ["#c98f62", "M30 48h60v95h-60z"], ["#b57a4e", "M30 48h7v95h-7zM83 48h7v95h-7z"], ["#8f5a36", "M27 47h66v4h-66zM30 78h60v2.5h-60zM30 108h60v2.5h-60z"], ["#fff8e6", "M42 57h11v15h-11zM67 57h11v15h-11zM42 86h11v16h-11zM67 86h11v16h-11z"], ["#4a3a28", "M44 59h7v11h-7zM69 59h7v11h-7zM44 88h7v12h-7zM69 88h7v12h-7zM41 118h7v9h-7zM72 118h7v9h-7z"], ["#6b3f20", "M53 143v-20a7 7 0 0 1 14 0v20z"]],
    garbow: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5f8f80", "M30 4L41 50H19zM90 4L101 50H79z"], ["#e8b400", "M29.300 0h1.400v5h-1.400zM89.300 0h1.400v5h-1.400z"], ["#5f8f80", "M19 38l3 13h-6zM41 38l3 13h-6zM79 38l3 13h-6zM101 38l3 13h-6z"], ["#a8452f", "M17 50h26v94h-26zM77 50h26v94h-26z"], ["#b8523a", "M43 144V84l17-26 17 26v60z"], ["#7c2c1c", "M17 50h4v94h-4zM39 50h4v94h-4zM77 50h4v94h-4zM99 50h4v94h-4z"], ["#e8d6b8", "M17 79h26v2h-26zM77 79h26v2h-26zM17 110h86v2h-86z"], ["#2b1712", "M24 74v-14q0 -2.5 2.5 -4q2.5 1.5 2.5 4v14zM31 74v-14q0 -2.5 2.5 -4q2.5 1.5 2.5 4v14zM84 74v-14q0 -2.5 2.5 -4q2.5 1.5 2.5 4v14zM91 74v-14q0 -2.5 2.5 -4q2.5 1.5 2.5 4v14zM26 105v-11.6q0 -4 4 -6.4q4 2.4 4 6.4v11.6zM86 105v-11.6q0 -4 4 -6.4q4 2.4 4 6.4v11.6zM26 133v-7.6q0 -4 4 -6.4q4 2.4 4 6.4v7.6zM86 133v-7.6q0 -4 4 -6.4q4 2.4 4 6.4v7.6z"], ["#fffdf6", "M60 84a9 9 0 1 0 .1 0z"], ["#2b1712", "M60 86.500a6.500 6.500 0 1 0 .1 0z"], ["#e8d6b8", "M59.400 86h1.200v14h-1.200zM53 92.400h14v1.200H53z"], ["#2b1712", "M51 144v-11.6q0 -9 9 -14.4q9 5.3999999999999995 9 14.4v11.6z"]],
    dabrowica: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#3f6a3a", "M-8 132L8 74l16 58zM98 132l14-62 14 62z"], ["#5d8a45", "M15 126a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM88 126a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z", "lis"], ["#c9a24a", "M59.3 14h1.4v12h-1.4zM60.700 14l9 3-9 3z"], ["#8a4a38", "M32 58L60 24l28 34z"], ["#7d3c28", "M60 24l28 34H70z"], ["#c98a62", "M36 58h48v82h-48z"], ["#b87650", "M70 58h14v82H70z"], ["#d9a27c", "M36 58h12v82H36z"], ["#8a5a3c", "M33 56h54v4h-54zM35 84h50v2.5h-50zM35 110h50v2.5h-50z"], ["#4a4335", "M55 79v-10a5 5 0 0 1 10 0v10zM39 77v-8.5a2.5 2.5 0 0 1 5 0v8.5zM75 77v-8.5a2.5 2.5 0 0 1 5 0v8.5zM55 105v-10a5 5 0 0 1 10 0v10zM75 103v-8.5a2.5 2.5 0 0 1 5 0v8.5z"], ["#5b3318", "M53 139v-15a7 7 0 0 1 14 0v15z"]],
    kurhany: [["#dfe9d8", "M0 0h120v96h-120z"], ["#f0c95a", "M82 28a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z"], ["#4f7d45", "M-4 96L10 34l14 62zM18 96L30 46l12 50zM78 96l12-46 12 46zM98 96l12-60 14 60z"], ["#6b4326", "M8.5 92h3v10h-3zM28.5 92h3v10h-3zM88.5 92h3v10h-3zM109 92h3v10h-3z"], ["#7c9a62", "M0 98q60-8 120 0v49H0z"], ["#5d8a45", "M24 106q22-42 46 0zM74 110q18-30 38 0zM2 116q14-24 30 0z"], ["#6f8f55", "M10 140q34-52 76 0z"], ["#fffdf6", "M92 124h1.500v10H92zM100 128h1.500v8H100zM14 128h1.500v8H14z"], ["#c42a27", "M90.2 123a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0zM12.2 127a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0z"], ["#e8b400", "M98.2 127a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0z"]]
  });
  Object.assign(RY, {
    czartor: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM103 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#f1e2bd", "M6 84h108v54h-108z"], ["#fbf1d8", "M38 72h44v66h-44z"], ["#d3bd8a", "M4 81h34v4h-34zM82 81h34v4h-34zM36 68h48v4.5h-48zM6 109h32v2h-32zM82 109h32v2h-32z"], ["#fffdf6", "M9 75h2.5v6h-2.5zM85 75h2.5v6h-2.5zM15 75h2.5v6h-2.5zM91 75h2.5v6h-2.5zM21 75h2.5v6h-2.5zM97 75h2.5v6h-2.5zM27 75h2.5v6h-2.5zM103 75h2.5v6h-2.5zM33 75h2.5v6h-2.5zM109 75h2.5v6h-2.5zM6 73.5h32v2h-32zM82 73.5h32v2h-32zM41 74h4.5v38h-4.5zM51 74h4.5v38h-4.5zM64.5 74h4.5v38h-4.5zM74.5 74h4.5v38h-4.5z"], ["#c9a24a", "M60 48l9 7v13H51V55z"], ["#8e211e", "M55 56h10v7q-1 3-5 4q-4-1-5-4z"], ["#4a4335", "M12 103v-11a3 3 0 0 1 6 0v11zM24 103v-11a3 3 0 0 1 6 0v11zM90 103v-11a3 3 0 0 1 6 0v11zM102 103v-11a3 3 0 0 1 6 0v11zM46.5 100v-16.1a1.9 1.9 0 0 1 3.8 0v16.1zM57 100v-15a3 3 0 0 1 6 0v15zM69.7 100v-16.1a1.9 1.9 0 0 1 3.8 0v16.1zM12 116h6v11h-6zM24 116h6v11h-6zM90 116h6v11h-6zM102 116h6v11h-6z"], ["#6b3f20", "M54 130v-10a6 6 0 0 1 12 0v10z"], ["#d3bd8a", "M44 130h32l6 8H38z"], ["#fffdf6", "M43 132h34v1h-34zM41 135h38v1h-38z"]],
    sybilla: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-10 108a14 14 0 1 0 28 0a14 14 0 1 0 -28 0zM102 108a14 14 0 1 0 28 0a14 14 0 1 0 -28 0z", "lis"], ["#7f9c95", "M24 58q4-28 36-30q32 2 36 30z"], ["#9db8b0", "M36 58q4-24 24-30q-10 10-10 30z"], ["#c9a24a", "M56.5 25a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0z"], ["#efe6cf", "M20 58h80v8h-80zM24 66h72v46h-72z"], ["#cdbf9b", "M18 65h84v2.5h-84z"], ["#6d6248", "M52 112v-26a8 8 0 0 1 16 0v26z"], ["#fffdf6", "M22 70h4.2v40h-4.2zM21 67.5h6.2v3h-6.2zM21 109h6.2v3h-6.2zM33 70h4.2v40h-4.2zM32 67.5h6.2v3h-6.2zM32 109h6.2v3h-6.2zM44 70h4.2v40h-4.2zM43 67.5h6.2v3h-6.2zM43 109h6.2v3h-6.2zM71.8 70h4.2v40h-4.2zM70.8 67.5h6.2v3h-6.2zM70.8 109h6.2v3h-6.2zM82.8 70h4.2v40h-4.2zM81.8 67.5h6.2v3h-6.2zM81.8 109h6.2v3h-6.2zM93.8 70h4.2v40h-4.2zM92.8 67.5h6.2v3h-6.2zM92.8 109h6.2v3h-6.2z"], ["#d8cba8", "M16 112h88v10h-88zM10 122h100v16h-100z"], ["#fffdf6", "M44 112h32v26h-32z"], ["#cdbf9b", "M44 115h32v1.2h-32zM44 119h32v1.2h-32zM44 123h32v1.2h-32zM44 127h32v1.2h-32zM44 131h32v1.2h-32zM44 135h32v1.2h-32z"], ["#b39a68", "M20 137v-9q1-6 7-6q1-6 6-6q6 0 6 6q0 3-2 4v11zM100 137v-9q-1-6-7-6q-1-6-6-6q-6 0-6 6q0 3 2 4v11z"], ["#4a3a28", "M33.1 121a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0zM85.1 121a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0z"]],
    przybylo: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#efdcae", "M12 60h46v78h-46z"], ["#e3c98c", "M12 60V42q5-8 9 0q0-12 7-15q7-10 7-10q0 0 7 10q7 3 7 15q4-8 9 0v18z"], ["#f3e4c2", "M62 60h46v78h-46z"], ["#e8d3a0", "M62 60V42q5-8 9 0q0-12 7-15q7-10 7-10q0 0 7 10q7 3 7 15q4-8 9 0v18z"], ["#a98a4e", "M10 58h50v3.5h-50zM60 58h50v3.5h-50zM10 82h50v2.5h-50zM60 82h50v2.5h-50zM10 106h50v2.5h-50zM60 106h50v2.5h-50zM31 34a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM81 34a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM18.5 51a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0zM32.5 51a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0zM46.5 51a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0zM68.5 51a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0zM82.5 51a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0zM96.5 51a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0z"], ["#4a4335", "M17 65h7v13h-7zM31.5 65h7v13h-7zM46 65h7v13h-7zM67 65h7v13h-7zM81.5 65h7v13h-7zM96 65h7v13h-7zM17 89h7v13h-7zM46 89h7v13h-7zM67 89h7v13h-7zM96 89h7v13h-7z"], ["#a98a4e", "M32.7 87.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0zM82.7 87.5a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0zM31.500 104l1-7-2.500-1v-4q5-3 10 0v4l-2.500 1 1 7zM81.500 104l1-7-2.500-1v-4q5-3 10 0v4l-2.500 1 1 7zM26 65h2.500v14H26zM41.500 65H44v14h-2.500zM76 65h2.500v14H76zM91.500 65H94v14h-2.500z"], ["#4a3a28", "M15 138v-18.5a5.5 5.5 0 0 1 11 0v18.5zM29.5 138v-18.5a5.5 5.5 0 0 1 11 0v18.5zM44 138v-18.5a5.5 5.5 0 0 1 11 0v18.5zM65 138v-18.5a5.5 5.5 0 0 1 11 0v18.5zM79.5 138v-18.5a5.5 5.5 0 0 1 11 0v18.5zM94 138v-18.5a5.5 5.5 0 0 1 11 0v18.5z"]],
    baszta: [["#7c9a62", "M0 147v-13q16-18 40-20q40-4 80 16v17z"], ["#5d8a45", "M-3 130a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM102 132a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z", "lis"], ["#d9cdb0", "M56 128V96l6-5 7 6 6-7 8 7 7-5 6 6v32z"], ["#b8a985", "M56 110h40v2h-40zM70 98h9v1.5h-9z"], ["#4a4335", "M65 126v-9.5a3.5 3.5 0 0 1 7 0v9.5zM82 126v-9.5a3.5 3.5 0 0 1 7 0v9.5z"], ["#efe6cf", "M20 130V44h32v86z"], ["#cdbf9b", "M42 44h10v86H42z"], ["#b8a985", "M18 41h36v4.5h-36zM20 66h32v1.5h-32zM20 92h32v1.5h-32zM22 36h4v5.5h-4zM28.5 36h4v5.5h-4zM35 36h4v5.5h-4zM41.5 36h4v5.5h-4zM48 36h4v5.5h-4zM24 54h7v1.2h-7zM33 78h8v1.2h-8zM24 104h8v1.2h-8zM38 116h7v1.2h-7z"], ["#4a4335", "M31 52h4v9h-4zM31 80h4v9h-4zM30 108v-8a3 3 0 0 1 6 0v8z"], ["#8a6a3a", "M35.3 18h1.4v18h-1.4z"], ["#c42a27", "M36.700 18l13 4-13 4.500z"], ["#8fb6c9", "M60 147q18-13 60-12v12z"]],
    janowiec: [["#7c9a62", "M0 147q14-16 60-17t60 17z"], ["#5d8a45", "M-5 128a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM103 128a11 11 0 1 0 22 0a11 11 0 1 0 -22 0z", "lis"], ["#f6efdf", "M14 134V58l5-6 6 5 5-7 6 6v26l8-5 9 6 8-7 9 6 8-5V48l6-5 6 7 7-5 7 6v83z"], ["#c0533a", "M14 64h22v5h-22zM14 76h22v5h-22zM14 100h90v5h-90zM14 112h90v5h-90zM78 56h26v5h-26zM78 68h26v5h-26zM78 80h26v5h-26zM14 88h90v5h-90z"], ["#6d5a3a", "M20 73v-10.5a4.5 4.5 0 0 1 9 0v10.5zM86 74v-11a5 5 0 0 1 10 0v11zM20 109v-10.5a4.5 4.5 0 0 1 9 0v10.5zM86 109v-10a5 5 0 0 1 10 0v10z"], ["#4a4335", "M40 109v-12a5 5 0 0 1 10 0v12zM66 109v-12a5 5 0 0 1 10 0v12z"], ["#4a3a28", "M50 134v-17.5a8.5 8.5 0 0 1 17 0v17.5z"], ["#d3bd8a", "M10 132h98v4h-98z"]],
    kozlowka: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#8a4a38", "M8 84l8-16h88l8 16z"], ["#8a4a38", "M2 92l5-9h12v9zM118 92l-5-9h-12v9z"], ["#f3e6c8", "M10 84h100v58h-100z"], ["#f3e6c8", "M2 92h16v50h-16zM102 92h16v50h-16z"], ["#fff8e6", "M42 66h36v76h-36z"], ["#f3e6c8", "M38 67L60 50l22 17z"], ["#b89c68", "M38 66h44v3h-44zM8 82h34v3h-34zM78 82h34v3h-34zM10 112h100v2h-100z"], ["#e8b400", "M60 55a4 4 0 1 0 .1 0z"], ["#4a4335", "M47 88v-11a3 3 0 0 1 6 0v11zM57 88v-11a3 3 0 0 1 6 0v11zM67 88v-11a3 3 0 0 1 6 0v11zM22 90h6v14h-6zM32 90h6v14h-6zM82 90h6v14h-6zM92 90h6v14h-6zM22 120h6v13h-6zM32 120h6v13h-6zM82 120h6v13h-6zM92 120h6v13h-6zM6 99h6v12h-6zM108 99h6v12h-6z"], ["#6b3f20", "M54 142v-18a6 6 0 0 1 12 0v18z"], ["#b89c68", "M44 115h4v27h-4zM72 115h4v27h-4zM42 112h36v3h-36z"]],
    sangusz: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM103 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#8a4a38", "M8 86l6-16h92l6 16z"], ["#7d3c28", "M16 70l6-10h76l6 10z"], ["#f1e2bd", "M10 86h100v48h-100z"], ["#fbf1d8", "M42 66h36v68h-36zM42 67q0-7 8-8q2-11 10-13q8 2 10 13q8 1 8 8z"], ["#c9a24a", "M56 58a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z"], ["#fffdf6", "M40 65h40v3h-40zM8 84h34v3h-34zM78 84h34v3h-34zM43 70h3.5v62h-3.5zM53 70h2.5v34h-2.5zM64.5 70h2.5v34h-2.5zM73.5 70h3.5v62h-3.5zM10 108h32v2h-32zM78 108h32v2h-32z"], ["#4a4335", "M47.5 95v-14.75a2.25 2.25 0 0 1 4.5 0v14.75zM57 95v-14a3 3 0 0 1 6 0v14zM68 95v-14.75a2.25 2.25 0 0 1 4.5 0v14.75zM15 91h6v12h-6zM28 91h6v12h-6zM86 91h6v12h-6zM99 91h6v12h-6zM15 115h6v10h-6zM28 115h6v10h-6zM86 115h6v10h-6zM99 115h6v10h-6z"], ["#6b3f20", "M54 134v-18a6 6 0 0 1 12 0v18z"], ["#5fa3c4", "M8 140q52-10 104 0q-20 8-52 8t-52-8z"], ["#eef8fb", "M30 141q10-3 20 0v1.500q-10-3-20 0zM68 143q10-3 20 0v1.500q-10-3-20 0z"]],
    bazylika: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM103 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#c9a24a", "M25.3 19h1.4v9h-1.4zM23.5 21.5h5v1.2h-5zM93.3 19h1.4v9h-1.4zM91.5 21.5h5v1.2h-5zM59.3 37h1.4v9h-1.4zM57.5 39.5h5v1.2h-5z"], ["#5f8f80", "M14 54q0-7 7-8q-1-9 5-18q6 9 5 18q7 1 7 8zM82 54q0-7 7-8q-1-9 5-18q6 9 5 18q7 1 7 8z"], ["#f6e7c4", "M14 54h24v84h-24zM82 54h24v84h-24zM38 78h44v60h-44z"], ["#fbf1d8", "M38 79q8-5 9-17q2-13 13-16q11 3 13 16q1 12 9 17z"], ["#d3bd8a", "M12 52h28v3h-28zM80 52h28v3h-28zM12 78h28v3h-28zM80 78h28v3h-28zM36 77h48v3h-48zM12 104h96v3h-96zM12 134h96v4h-96z"], ["#fffdf6", "M41 81h3.5v22h-3.5zM75.5 81h3.5v22h-3.5zM41 108h3.5v26h-3.5zM75.5 108h3.5v26h-3.5zM15 82h2.5v21h-2.5zM34.5 82h2.5v21h-2.5zM83 82h2.5v21h-2.5zM102.5 82h2.5v21h-2.5z"], ["#4a4335", "M22 74v-11a4 4 0 0 1 8 0v11zM90 74v-11a4 4 0 0 1 8 0v11zM22 99v-11a4 4 0 0 1 8 0v11zM90 99v-11a4 4 0 0 1 8 0v11zM54 101v-12a6 6 0 0 1 12 0v12zM55.5 64a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0zM22 127v-12a4 4 0 0 1 8 0v12zM90 127v-12a4 4 0 0 1 8 0v12z"], ["#6b3f20", "M52 136v-17a8 8 0 0 1 16 0v17z"]],
    kock: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM103 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#8a4a38", "M8 92l8-12h88l8 12z"], ["#fbf1d8", "M10 92h100v44h-100z"], ["#fffdf6", "M34 82h52v54h-52z"], ["#efe0b8", "M30 80l30-22 30 22z"], ["#d3bd8a", "M26 81l34-25 34 25h-6L60 61 32 81zM30 80h60v4h-60zM8 90h24v3h-24zM88 90h24v3h-24zM8 133h104v5h-104z"], ["#c9a24a", "M55.5 72a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0z"], ["#4a4335", "M14 99h6v12h-6zM25 99h6v12h-6zM89 99h6v12h-6zM100 99h6v12h-6zM14 118h6v10h-6zM25 118h6v10h-6zM89 118h6v10h-6zM100 118h6v10h-6zM43.5 109v-12a3 3 0 0 1 6 0v12zM70.5 109v-12a3 3 0 0 1 6 0v12z"], ["#6b3f20", "M56.2 134v-22.2a3.8 3.8 0 0 1 7.6 0v22.2z"], ["#d3bd8a", "M36.5 86h5.6v48h-5.6zM50.3 86h5.6v48h-5.6zM64.1 86h5.6v48h-5.6zM77.9 86h5.6v48h-5.6z"], ["#fffdf6", "M37.3 88h2.6v44h-2.6zM35.5 84h7.6v3h-7.6zM35.5 131h7.6v3h-7.6zM51.099999999999994 88h2.6v44h-2.6zM49.3 84h7.6v3h-7.6zM49.3 131h7.6v3h-7.6zM64.9 88h2.6v44h-2.6zM63.1 84h7.6v3h-7.6zM63.1 131h7.6v3h-7.6zM78.7 88h2.6v44h-2.6zM76.9 84h7.6v3h-7.6zM76.9 131h7.6v3h-7.6z"]],
    kamionka: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 116a13 13 0 1 0 26 0a13 13 0 1 0 -26 0zM101 116a13 13 0 1 0 26 0a13 13 0 1 0 -26 0z", "lis"], ["#c9a24a", "M59.3 19h1.4v9h-1.4zM57.5 21.5h5v1.2h-5z"], ["#b0573c", "M22 82h76v56h-76z"], ["#8a3e2a", "M22 82h76l-4-10H26z"], ["#c4694a", "M32 138V72h6v-9h6v-9h6v-9h6v-9l4-8 4 8v9h6v9h6v9h6v9h6v66z"], ["#f3e6cf", "M42 86v-13a3 3 0 0 1 6 0v13zM72 86v-13a3 3 0 0 1 6 0v13zM57 68v-13a3 3 0 0 1 6 0v13zM51 90v-15a3 3 0 0 1 6 0v15zM63 90v-15a3 3 0 0 1 6 0v15z"], ["#8a3e2a", "M22 138V92l-6 8v38zM98 138V92l6 8v38zM30 94h60v2.5h-60zM32 60h0v0h0z"], ["#4a4335", "M55 113v-11q1-5 5-8q4 3 5 8v11z"], ["#5b3318", "M51 138v-14q2-7 9-10q7 3 9 10v14z"], ["#4a4335", "M25 120v-15.75a2.25 2.25 0 0 1 4.5 0v15.75zM90.5 120v-15.75a2.25 2.25 0 0 1 4.5 0v15.75z"]]
  });
  Object.assign(RY, {
    opolekos: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM103 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#c9a24a", "M59.3 21h1.4v9h-1.4zM57.5 23.5h5v1.2h-5zM59.3 53h1.4v9h-1.4zM57.5 55.5h5v1.2h-5z"], ["#5f8f80", "M54 44q0-5 4-6l2-8 2 8q4 1 4 6z"], ["#fbf1d8", "M55 44h10v14h-10z"], ["#8a4a38", "M22 92l38-38 38 38z"], ["#f6e7c4", "M28 92q14-2 17-14q2-12 15-16q13 4 15 16q3 12 17 14z"], ["#f6e7c4", "M22 92h76v46h-76zM8 108h14v30h-14zM98 108h14v30h-14z"], ["#8a4a38", "M8 108l14-10v10zM112 108l-14-10v10z"], ["#d3bd8a", "M20 90h80v3.5h-80zM42 76h36v2h-36zM8 134h104v4h-104z"], ["#fffdf6", "M26 95h4v39h-4zM43 95h4v39h-4zM73 95h4v39h-4zM90 95h4v39h-4z"], ["#4a4335", "M55 89v-10a5 5 0 0 1 10 0v10zM33 117v-13.5a3.5 3.5 0 0 1 7 0v13.5zM80 117v-13.5a3.5 3.5 0 0 1 7 0v13.5zM55 109v-8a5 5 0 0 1 10 0v8zM12 127v-9a3 3 0 0 1 6 0v9zM102 127v-9a3 3 0 0 1 6 0v9z"], ["#6b3f20", "M53 134v-13a7 7 0 0 1 14 0v13z"]],
    ufo: [["#cfe6ee", "M0 0h120v124H0z"], ["#f0c95a", "M93 18a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z"], ["#fffdf6", "M7 28a7 7 0 1 0 14 0a7 7 0 1 0 -14 0zM15 24a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM28 29a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM94 84a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM101 81a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z"], ["#f6ecb4", "M44 66L22 128h76L76 66z"], ["#5b7fa3", "M60 24a20 20 0 0 1 20 20H40a20 20 0 0 1 20-20z"], ["#9cc3dd", "M56 27q-11 4-12 15h5q0-9 7-15z"], ["#6fae5c", "M54 38a6 6 0 1 0 12 0a6 6 0 1 0 -12 0zM55 44h10v3H55z"], ["#1e1e1e", "M55.500 36q3 0 3.500 3q-3.500 0-3.500-3zM64.500 36q-3 0-3.500 3q3.500 0 3.500-3z"], ["#c9ced2", "M14 56q8-12 46-12t46 12q-8 13-46 13T14 56z"], ["#8d969c", "M14 56q8 13 46 13t46-13q-10 7-46 7T14 56z"], ["#e8b400", "M27 56a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM57 58a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM87 56a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z"], ["#c42a27", "M42 57.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM72 57.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z"], ["#4f7d45", "M0 124q60-12 120 0v23H0z"], ["#e8b400", "M20 147v-17l2 0v17zM30 147v-20h2v20zM88 147v-20h2v20zM98 147v-17h2v17zM18.8 128a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM28.8 125a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM86.8 125a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0zM96.8 128a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0z"], ["#8a5a34", "M57 132h6l2 13H55z"], ["#e9c39a", "M56 127a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z"], ["#8a6a3a", "M53 125h14v2H53zM56 120h8v5h-8z"]],
    waskotor: [["#dfe9d8", "M0 60h120v60h-120z"], ["#5d8a45", "M-6 92a16 16 0 1 0 32 0a16 16 0 1 0 -32 0zM21 96a13 13 0 1 0 26 0a13 13 0 1 0 -26 0zM91 90a17 17 0 1 0 34 0a17 17 0 1 0 -34 0zM72 96a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#c9c4b6", "M25 34a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM37 24a11 11 0 1 0 22 0a11 11 0 1 0 -22 0zM57 18a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM76 20a6 6 0 1 0 12 0a6 6 0 1 0 -12 0z"], ["#7c9a62", "M0 118h120v29h-120z"], ["#1e1e1e", "M27 46h14l-3 6v16h-8V52z"], ["#23573f", "M18 68h56v28h-56zM70 48h36v48h-36z"], ["#17402f", "M14 64h8v36h-8zM66 44h44v5h-44zM14 96h94v7h-94z"], ["#c9a24a", "M34 68h3v28h-3zM52 68h3v28h-3zM44 68q0-9 7-9t7 9zM12 74a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z"], ["#fbf1d8", "M76 56h11v16h-11zM91 56h11v16h-11z"], ["#c42a27", "M10 98h8v6h-8z"], ["#1e1e1e", "M22 110a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM46 110a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM76 108a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z"], ["#c9a24a", "M28 110a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM52 110a4 4 0 1 0 8 0a4 4 0 1 0 -8 0zM83 108a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z"], ["#c42a27", "M32 108.5h56v3h-56z"], ["#6b4326", "M4 122h7v9h-7zM17.5 122h7v9h-7zM31 122h7v9h-7zM44.5 122h7v9h-7zM58 122h7v9h-7zM71.5 122h7v9h-7zM85 122h7v9h-7zM98.5 122h7v9h-7zM112 122h7v9h-7z"], ["#8d969c", "M0 120h120v2.5h-120zM0 129h120v2.5h-120z"]],
    slowianie: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#3f6a3a", "M-6 118l14-48 14 48zM98 118l14-52 14 52z"], ["#b98d4a", "M62 90l24-34 24 34z"], ["#9a7338", "M86 56l24 34h-8L83 60z"], ["#8a5a34", "M67 90h38v24h-38z"], ["#6b4326", "M67 96h38v1.2h-38zM67 102h38v1.2h-38zM67 108h38v1.2h-38zM80 52l3-1 7 11-3 1zM92 52l-3-1-7 11 3 1z"], ["#3d2712", "M80 98h11v16h-11z"], ["#8a5a34", "M8 138V98l3-7 3 7v40zM15 138V96l3-7 3 7v42zM22 138V98l3-7 3 7v40zM29 138V96l3-7 3 7v42zM36 138V98l3-7 3 7v40zM43 138V96l3-7 3 7v42zM50 138V98l3-7 3 7v40zM57 138V96l3-7 3 7v42zM64 138V98l3-7 3 7v40zM78 138V108l3-7 3 7v30zM85 138V106l3-7 3 7v32zM92 138V108l3-7 3 7v30zM99 138V106l3-7 3 7v32zM106 138V108l3-7 3 7v30zM113 138V106l3-7 3 7v32z"], ["#6b4326", "M6 108h66v3h-66zM6 124h66v3h-66zM76 116h44v3h-44zM76 128h44v3h-44z"], ["#a9743f", "M22 82h34v56h-34z"], ["#b98d4a", "M16 84l23-24 23 24z"], ["#6b4326", "M39 60l23 24h-6L39 66 22 84h-6zM22 96h34v2h-34z"], ["#3d2712", "M31 108h16v30h-16zM34 87h10v7h-10z"], ["#c42a27", "M38.200 40h1.500v20h-1.500zM39.700 40l12 4-12 4.500z"]],
    kluczk: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#3f6a3a", "M-8 128L6 72l14 56zM100 128l14-60 14 60z"], ["#5d8a45", "M11 126a9 9 0 1 0 18 0a9 9 0 1 0 -18 0zM93 126a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z", "lis"], ["#56676b", "M20 88l8-16h44l6 16zM74 60l12-24 12 24z"], ["#c9a24a", "M85.3 26h1.4v11h-1.4z"], ["#f1e2bd", "M20 88h56v50h-56z"], ["#fbf1d8", "M76 60h20v78h-20zM36 78h22v60h-22zM34 79l13-13 13 13z"], ["#d3bd8a", "M18 86h18v3h-18zM58 86h18v3h-18zM74 58h24v3.5h-24zM74 84h24v2h-24zM20 111h56v2h-56zM74 110h24v2h-24zM18 134h80v4h-80z"], ["#4a4335", "M25 94h6v12h-6zM63 94h6v12h-6zM25 117h6v10h-6zM63 117h6v10h-6zM40 101v-12.25a2.75 2.75 0 0 1 5.5 0v12.25zM48.5 101v-12.25a2.75 2.75 0 0 1 5.5 0v12.25zM82 79v-10a4 4 0 0 1 8 0v10zM82 104v-10a4 4 0 0 1 8 0v10zM82 128v-9a4 4 0 0 1 8 0v9z"], ["#6b3f20", "M42 134v-14a5 5 0 0 1 10 0v14z"]],
    kraszsyn: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM103 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#a9543a", "M10 78l12-22h48l10 22z"], ["#8a4a38", "M22 56l6-10h36l6 10z"], ["#f1e2bd", "M12 78h66v60h-66z"], ["#8a4a38", "M74 102l8-14h24l8 14z"], ["#fbf1d8", "M78 102h34v36h-34z"], ["#d3bd8a", "M9 76h72v4h-72zM76 100h38v3h-38zM12 134h100v4h-100zM12 138l-5 0 5-46zM43 90h4v44h-4zM26 90h3v44h-3zM61 90h3v44h-3z"], ["#4a4335", "M16 112v-20a4 4 0 0 1 8 0v20zM32 112v-20a4 4 0 0 1 8 0v20zM50 112v-20a4 4 0 0 1 8 0v20zM67 112v-20a4 4 0 0 1 8 0v20zM83 121v-10a3 3 0 0 1 6 0v10zM101 121v-10a3 3 0 0 1 6 0v10z"], ["#fffdf6", "M19.5 88h1v24h-1zM35.5 88h1v24h-1zM53.5 88h1v24h-1zM70.5 88h1v24h-1z"], ["#6b3f20", "M32 134v-13a4 4 0 0 1 8 0v13zM92 134v-15.5a3.5 3.5 0 0 1 7 0v15.5z"]],
    kraskos: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM103 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#c9a24a", "M59.3 26h1.4v9h-1.4zM57.5 28.5h5v1.2h-5zM23.3 41h1.4v9h-1.4zM21.5 43.5h5v1.2h-5z"], ["#a94f38", "M36 82L60 38l24 44z"], ["#c9785a", "M34 82h52v56h-52z"], ["#c9785a", "M36 82L60 34l24 48z"], ["#f3e6cf", "M33 80h54v3h-54zM52 72v-13.5a2.5 2.5 0 0 1 5 0v13.5zM63 72v-13.5a2.5 2.5 0 0 1 5 0v13.5zM44 79v-9a2 2 0 0 1 4 0v9zM72 79v-9a2 2 0 0 1 4 0v9z"], ["#c9785a", "M14 72h20v66h-20z"], ["#5f8f80", "M12 72q0-8 7-9q0-8 5-13q5 5 5 13q7 1 7 9z"], ["#f3e6cf", "M12 70h24v3h-24zM14 96h20v2h-20z"], ["#a94f38", "M86 100l22 12v26H86zM86 88l22 24H86z"], ["#8a3e2a", "M33 84h5v54h-5zM82 84h5v54h-5z"], ["#4a4335", "M21 91v-10a3 3 0 0 1 6 0v10zM21 118v-11a3 3 0 0 1 6 0v11zM55 110V98q1-6 5-8q4 2 5 8v12zM94 118h6v12h-6zM43 114v-15.5a2.5 2.5 0 0 1 5 0v15.5zM72 114v-15.5a2.5 2.5 0 0 1 5 0v15.5z"], ["#5b3318", "M51 138v-13q2-7 9-9q7 2 9 9v13z"]],
    annopol: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM103 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#c9a24a", "M59.3 19h1.4v9h-1.4zM57.5 21.5h5v1.2h-5zM23.3 57h1.4v9h-1.4zM21.5 59.5h5v1.2h-5z"], ["#4a4a44", "M55 42q0-5 3-6l2-8 2 8q3 1 3 6z"], ["#8a5a34", "M56 42h8v10h-8z"], ["#5a4632", "M12 88l12-22h20l16-18 16 18h20l12 22z"], ["#6d563e", "M34 90l26-38 26 38z"], ["#a9743f", "M18 88h84v50h-84z"], ["#b98650", "M38 88h44v50h-44zM40 89l20-28 20 28z"], ["#8a5a34", "M18 95h84v1.2h-84zM18 102h84v1.2h-84zM18 109h84v1.2h-84zM18 116h84v1.2h-84zM18 123h84v1.2h-84zM18 130h84v1.2h-84zM36 86h48v3h-48zM46 80h28v1.2h-28zM51 72h18v1.2h-18z"], ["#6b4326", "M18 134h84v4h-84zM36 88h3v50h-3zM81 88h3v50h-3z"], ["#4a4335", "M24 114v-11a4 4 0 0 1 8 0v11zM88 114v-11a4 4 0 0 1 8 0v11zM56 84v-8a4 4 0 0 1 8 0v8zM43 112v-10a3 3 0 0 1 6 0v10zM71 112v-10a3 3 0 0 1 6 0v10z"], ["#4a2c14", "M53 138v-23a7 7 0 0 1 14 0v23z"]],
    wilkolaz: [["#7c9a62", "M0 147q20-9 60-9t60 9z"], ["#5d8a45", "M-7 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0zM103 122a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z", "lis"], ["#c9a24a", "M59.3 15h1.4v9h-1.4zM57.5 17.5h5v1.2h-5z"], ["#56676b", "M47 46q0-6 7-8q1-8 6-14q5 6 6 14q7 2 7 8z"], ["#fbf1d8", "M48 46h24v92h-24z"], ["#8a4a38", "M22 96l12-16h14v16zM98 96L86 80H72v16z"], ["#f6e7c4", "M22 96h26v42h-26zM72 96h26v42h-26z"], ["#d3bd8a", "M46 44h28v3h-28zM46 70h28v3h-28zM46 96h28v3h-28zM20 94h26v3h-26zM74 94h26v3h-26zM20 134h80v4h-80z"], ["#fffdf6", "M49.5 47h2.5v23h-2.5zM68 47h2.5v23h-2.5zM49.5 73h2.5v23h-2.5zM68 73h2.5v23h-2.5z"], ["#4a4335", "M56 66v-11a4 4 0 0 1 8 0v11zM56 92v-11a4 4 0 0 1 8 0v11zM31 122v-14a4 4 0 0 1 8 0v14zM81 122v-14a4 4 0 0 1 8 0v14z"], ["#6b3f20", "M53.5 134v-15.5a6.5 6.5 0 0 1 13 0v15.5z"]],
    doly: [["#dfe9d8", "M0 0h120v110h-120z"], ["#f0c95a", "M50 30a10 10 0 1 0 20 0a10 10 0 1 0 -20 0z"], ["#4f7d45", "M-6 44a18 18 0 1 0 36 0a18 18 0 1 0 -36 0zM22 34a14 14 0 1 0 28 0a14 14 0 1 0 -28 0zM89 42a19 19 0 1 0 38 0a19 19 0 1 0 -38 0zM71 32a13 13 0 1 0 26 0a13 13 0 1 0 -26 0z", "lis"], ["#6b4326", "M10 56h5v40h-5zM34 44h4v36h-4zM106 56h5v40h-5zM83 42h4v38h-4z"], ["#d9b36a", "M0 82q26-14 44-2q8 20 6 67H0zM120 82q-26-14-44-2q-8 20-6 67h50z"], ["#c39a50", "M44 80q8 20 6 67H38q4-40 6-67zM76 80q-8 20-6 67h12q-4-40-6-67z"], ["#5d8a45", "M0 82q26-14 44-2l-1 5q-20-8-43 4zM120 82q-26-14-44-2l1 5q20-8 43 4z"], ["#8a5a34", "M8 95q8 12 4 26l3 0q4-14-4-26zM18 93q12 10 14 24l2-1q-1-15-13-24zM104 95q-10 10-8 28l3 0q-2-16 8-28z"], ["#a9743f", "M50 147q3-30 6-52h8q3 22 6 52z"]]
  });
  const KOZ = [["K", "M34 78q14-8 34-4q16 1 20 8q4 10-3 20l-8 4H45q-12-3-14-15z"], ["K", "M31 88L25 57l-11 3l-5-9l14-12h13l9 11l8 28z"], ["D", "M30 41C32 20 50 17 59 29q-14-6-20 14z"], ["D", "M25 41q-1-15 13-22q-7 9-6 21z"], ["D", "M16 59l7 0l-5 17z", "bro"], ["K", "M43 102l-5 40h8l5-38zM55 104l1 38h8l0-38zM74 104l-4 38h8l5-38zM82 100l7 42h8l-6-46z"], ["D", "M37 137h10l-1 8h-9zM55 137h10v8H55zM69 137h10l-1 8h-9zM88 137h10l0 8h-9z"], ["K", "M85 80q9-4 11-16q6 4 4 13t-10 14z", "ogo"], [0, "M25 47a2.600 2.600 0 1 0 .1 0z"]], KK = [["#c42a27", "#6d1412"], ["#1f5fa8", "#0f3563"], ["#23783b", "#10421e"], ["#8a4a20", "#4a2409"], ["#5f4596", "#33215a"], ["#00707a", "#003f45"], ["#b78300", "#6b4c00"], ["#1e1e1e", "#6d6d6d"]];
  const KOZL = [["koziolek-maciej", "Koziołek Maciej", 22.56259, 51.24937], ["koziolek-marianna", "Koziołek Marianna", 22.56324, 51.25064], ["koziolek-stas", "Koziołek Staś", 22.56337, 51.25024], ["wodopoj-koziolek", "Wodopój Koziołek", 22.56375, 51.24757], ["koziolek-onufry", "Koziołek Onufry", 22.56553, 51.24758], ["koziolek-jan", "Koziołek Jan", 22.56515, 51.24743], ["koziolek-wladek", "Koziołek Władek", 22.56507, 51.24675], ["koziolek-wiktoria", "Koziołek Wiktoria", 22.56155, 51.24623], ["koziolek-stefan", "Koziołek Stefan", 22.55521, 51.2413], ["koziolek-w-jeansach", "Koziołek w Jeansach", 22.55844, 51.24495], ["koziolek-lucek", "Koziołek LuCeK", 22.54964, 51.2473], ["koziolek-stach", "Koziołek Stach", 22.54836, 51.23584], ["koziolek-z-gitara", "Koziołek z gitarą", 22.57808, 51.24234], ["koziolki-janek-i-jurek", "Koziołki Janek i Jurek", 22.53455, 51.25057], ["koziolek-vetek", "Koziołek Vetek", 22.52343, 51.22577], ["koziolek-jadzia", "Koziołek Jadzia", 22.56777, 51.24909], ["koziolek-leslaw", "Koziołek Lesław", 22.56938, 51.24893], ["koziolek-esterka", "Koziołek Esterka", 22.56868, 51.24977], ["koziolek-czesio", "Koziołek Czesio", 22.56768, 51.24975], ["koziolek-jedrek", "Koziołek Jędrek", 22.57127, 51.25069], ["koziolek-swiatlowid", "Koziołek Światłowid", 22.56859, 51.24864], ["koziolek-mikolaj", "Koziołek Mikołaj", 22.56947, 51.24822], ["koziolek-tereska", "Koziołek Tereska", 22.56903, 51.24795], ["koziolek-kazik", "Koziołek Kazik", 22.56654, 51.24763], ["koziolek-marian", "Koziołek Marian", 22.56704, 51.24784], ["koziolek-kryspin", "Koziołek Kryspin", 22.56825, 51.24657], ["koziolek-felicja", "Koziołek Felicja", 22.568, 51.24712], ["koziolek-lukasz", "Koziołek Łukasz", 22.56928, 51.24722], ["koziolek-lutek", "Koziołek Lutek", 22.5664, 51.2475]];
  const MISIE = [["mis-parasol", "Miś z parasolem", 23.47118, 51.13395, "Siedzi przy fontannie na placu Gdańskim.", "It sits by the fountain on Gdański Square."], ["mis-teczka", "Miś z teczką", 23.46946, 51.13396, "Elegancki, w garniturze. Pilnuje Urzędu Miasta.", "Smart, in a suit. It guards the City Hall."], ["mis-duch", "Miś Bieluch", 23.47128, 51.13303, "Przebrany za ducha Bielucha przy wejściu do Podziemi Kredowych.", "Dressed as the ghost Bieluch at the entrance to the Chalk Tunnels."], ["mis-serce", "Miś Chełmiś", 23.47398, 51.1326, "Stoi na placu Łuczkowskiego i trzyma serce.", "It stands on Łuczkowskiego Square and holds a heart."], ["mis-artysta", "Miś Artysta", 23.47053, 51.13322, "Stoi przy Muzeum Ziemi Chełmskiej.", "It stands by the Chełm Land Museum."], ["mis-straganiarz", "Miś Straganiarz", 23.4709, 51.1314, "Z koszem warzyw i w słomkowym kapeluszu, na placu Kupieckim.", "With a basket of vegetables and a straw hat, on Kupiecki Square."], ["mis-ksiazka", "Miś z książką", 23.47637, 51.12884, "Czyta przed biblioteką.", "It reads in front of the library."], ["mis-para", "Młoda Para", 23.47961, 51.13038, "Dwa niedźwiadki w strojach ślubnych, przy Pocztowej 50.", "Two bears in wedding clothes, at Pocztowa 50."], ["mis-rowerzysta", "Miś Rowerzysta", 23.4603, 51.13615, "Przy bulwarze nad Uherką.", "By the Uherka riverside path."], ["mis-podroznik", "Miś Podróżnik", 23.46, 51.13828, "Z walizką, niedaleko stacji Chełm Miasto.", "With a suitcase, near Chełm Miasto station."], ["mis-konduktor", "Miś Konduktor", 23.4942, 51.14131, "Z gwizdkiem, na placu Dworcowym.", "With a whistle, on the station square."], ["mis-plywak", "Miś z kołem", 23.45436, 51.13997, "Z kołem ratunkowym przy Chełmskim Parku Wodnym.", "With a lifebuoy by the Chełm Water Park."], ["mis-medycy", "Misie z noszami", 23.4582, 51.15019, "Dwa niedźwiadki przy szpitalu, na cześć medyków. Zachowaj ciszę.", "Two bears by the hospital, honouring medics. Please keep quiet."], ["mis-lawka", "Niedźwiedź z ławką", 23.45929, 51.13594, "Z piaskowca, stoi nad Uherką.", "Made of sandstone, by the Uherka river."], ["mis-bulwar", "Niedźwiedź z bulwaru", 23.46481, 51.1352, "Z piaskowca, z 2011 roku.", "Made of sandstone in 2011."], ["mis-stojacy", "Niedźwiedź stojący", 23.45476, 51.12881, "Duży, z piaskowca, dalej na bulwarze.", "A big sandstone bear, further along the riverside path."], ["mis-mama", "Niedźwiedzica z małym", 23.45671, 51.12148, "Mama i niedźwiedziątko z piaskowca.", "A mother and her cub in sandstone."], ["mis-lezacy", "Niedźwiedź leżący", 23.45673, 51.11471, "Odpoczywa najdalej od centrum, w stronę zalewu.", "It rests furthest from the centre, towards the reservoir."]];
  const MISF = [["D", "M31 26a11 11 0 1 1 18-9zM89 26a11 11 0 1 0-18-9z"], ["K", "M60 14a32 29 0 1 1-.1 0z"], ["K", "M36 66Q22 88 25 116q2 16 12 20h46q10-4 12-20q3-28-11-50z"], ["K", "M35 72Q14 82 13 102q1 9 9 8q7-1 8-9l9-14zM85 72q21 10 22 30q-1 9-9 8q-7-1-8-9l-9-14z", "ogo"], ["D", "M27 128h27v15q-13 5-29 0q-4-9 2-15zM93 128H66v15q13 5 29 0q4-9-2-15z"], [0, "M60 45a15 12.500 0 1 1-.1 0zM60 78a19 25 0 1 1-.1 0z"], ["D", "M60 48q7 0 6 4q-1 4-6 5q-5-1-6-5q-1-4 6-4zM59 56h2v6h-2z"], ["D", "M46 34a3.500 3.500 0 1 1-.1 0zM74 34a3.500 3.500 0 1 1-.1 0z"]];
  const KO = [
    { id: "lublin", mi: "lublin", mz: 1, n: ["Perły Lublina", "Gems of Lublin"], o: ["Dwie bramy, wieża i zamek. Naprawdę warto je zobaczyć.", "Two gates, a tower and a castle. Truly worth seeing."], pr: [4], zas: 150, m: [["krakowska", "Brama Krakowska", 22.56646, 51.24756, ["Ma ośmioboczną górę, miedziany hełm i zegar.", "It has an eight-sided top, a copper dome and a clock."]], ["grodzka", "Brama Grodzka", 22.56987, 51.24965, ["Na górze monogram króla Stanisława Augusta i wazy.", "The monogram of King Stanisław August and vases at the top."]], ["trynitarska", "Wieża Trynitarska", 22.56811, 51.24706, ["Neogotycka dzwonnica z blaszanym kogutem na szczycie.", "A neo-Gothic bell tower with a tin rooster on top."]], ["zamek", "Zamek Lubelski", 22.572, 51.25039, ["Neogotycki zamek, a obok okrągły donżon, dużo starszy od reszty.", "A neo-Gothic castle with a round keep, far older than the rest."]]] },
    { id: "swidnicki", mi: "swidnik", mp: "sw", mz: 1, n: ["Perły powiatu świdnickiego", "Gems of Świdnik county"], o: ["Śmigłowiec, ruiny, kościół i dwa pałace. Naprawdę warto je zobaczyć.", "A helicopter, ruins, a church and two palaces. Truly worth seeing."], pr: [5], zas: 150, m: [["sm1", "Śmigłowiec SM-1", 22.69149, 51.21729, ["Stoi przy rondzie. Pierwszy śmigłowiec budowany w Świdniku seryjnie.", "It stands by the roundabout. The first helicopter mass-produced in Świdnik."]], ["zbor", "Ruiny zboru w Piaskach", 22.84863, 51.14443, ["Ruiny świątyni kalwinów na wzgórzu. Oglądaj z zewnątrz.", "The ruins of a Calvinist church on a hill. See it from outside."]], ["melgiew", "Kościół w Mełgwi", 22.77952, 51.22781, ["Kościół św. Wita, neogotycki, z wieżą i smukłym hełmem.", "St Vitus Church, neo-Gothic, with a tower and a slender spire."]], ["gardzienice", "Pałac w Gardzienicach", 22.85338, 51.10159, ["Pałac z XVII wieku, dziś siedziba teatru.", "A 17th-century palace, now home to a theatre."]], ["podzamcze", "Pałac w Podzamczu", 22.78827, 51.20586, ["Dawny pałac Stoińskich i Rulikowskich koło Mełgwi. Oglądaj z zewnątrz.", "The former palace of the Stoiński and Rulikowski families near Mełgiew. See it from outside."]]] },
    { "id": "hrubieszowski", "mi": "hrubieszow", "mp": "hr", "mz": 1, "n": ["Perły powiatu hrubieszowskiego", "Gems of Hrubieszów county"], "o": ["Trzynaście kopuł, chaty Gotów, dworek, klasztor i dawny gród. Naprawdę warto je zobaczyć.", "Thirteen domes, huts of the Goths, a manor, a convent and an old stronghold. Truly worth seeing."], "pr": [5], "zas": 150, "m": [["cerkiewhr", "Cerkiew, 13 kopuł", 23.8895, 50.805, ["Prawosławna cerkiew z XIX wieku w Hrubieszowie. Policz kopuły, jest ich trzynaście.", "A 19th-century Orthodox church. Count the domes: there are thirteen."]], ["goci", "Wioska Gotów", 23.9061, 50.7295, ["Odtworzone chaty w Masłomęczu. Czynna od maja do października.", "Rebuilt huts in Masłomęcz. Open from May to October."]], ["duchateau", "Dworek Du Château", 23.8876, 50.8042, ["Dworek z końca XVIII wieku, a w nim muzeum.", "A late 18th-century manor with a museum inside."]], ["turkowice", "Monaster Turkowice", 23.7252, 50.6543, ["Prawosławny klasztor sióstr, znany z ikony Matki Bożej. Zachowaj ciszę.", "An Orthodox convent known for its icon of the Mother of God. Please be quiet."]], ["grodek", "Grodzisko Wołyń", 23.9483, 50.7991, ["Dawny gród w Gródku nad Bugiem, jeden z Grodów Czerwieńskich, i wieża widokowa.", "An old stronghold above the Bug, one of the Cherven Towns, with a viewing tower."]]] },
    { "id": "zamosc", "mi": "zamosc", "mp": "za", "mz": 1, "n": ["Perły Zamościa", "Gems of Zamość"], "o": ["Ratusz, kamienice, katedra, synagoga i brama. Wszystkie obejdziesz pieszo.", "The town hall, colourful houses, cathedral, synagogue and a gate. All within walking distance."], "pr": [5], "zas": 100, "m": [["ratusz", "Ratusz", 23.25242, 50.71755, ["Wieża ma 52 metry, a schody rozkładają się jak wachlarz.", "The tower is 52 metres tall and the stairs open like a fan."]], ["ormianskie", "Kamienice ormiańskie", 23.25291, 50.71763, ["Kolorowe domy przy Rynku Wielkim. W środku Muzeum Zamojskie.", "Colourful houses on the Great Market Square, with the Zamość Museum inside."]], ["katedraz", "Katedra", 23.25039, 50.71656, ["Zaprojektował ją Bernardo Morando, ten sam co całe miasto.", "Designed by Bernardo Morando, who also planned the whole town."]], ["synagogaz", "Synagoga", 23.25418, 50.71803, ["Renesansowa, z początku XVII wieku, z ozdobną attyką.", "A Renaissance synagogue from the early 17th century with an ornate parapet."]], ["lwowska", "Nowa Brama Lwowska", 23.25547, 50.71557, ["Brama twierdzy z lat 1820–1821, podobna do łuku triumfalnego.", "A fortress gate from 1820–1821, shaped like a triumphal arch."]]] },
    { "id": "zamojski", "mi": "zamosc", "mp": "zj", "mz": 1, "n": ["Perły powiatu zamojskiego", "Gems of Zamość county"], "o": ["Kościół na wyspie, chrząszcz, kaplica nad źródłem, stara zagroda i klasztor na górze.", "A church on an island, a beetle, a chapel over a spring, an old farmstead and a hilltop monastery."], "pr": [5], "zas": 150, "m": [["nawodzie", "Kościół na Wodzie", 22.9679, 50.6091, ["Barokowy kościół z 1741 roku na wyspie w Zwierzyńcu.", "A Baroque church from 1741 on an island in Zwierzyniec."]], ["chrzaszcz", "Grający Chrząszcz", 22.9788, 50.6948, ["Gra przed ratuszem w Szczebrzeszynie od 2011 roku. Ten z wiersza, co brzmi w trzcinie.", "It has played in front of the town hall since 2011. The beetle from the famous tongue twister."]], ["krasnobrod", "Kaplica na Wodzie", 23.2383, 50.5427, ["Drewniana kaplica nad źródłem w Krasnobrodzie.", "A wooden chapel over a spring in Krasnobród."]], ["guciow", "Zagroda Guciów", 23.0751, 50.583, ["Stare drewniane chaty z wystawą o życiu wsi i przyrodzie.", "Old wooden cottages with an exhibition on village life and nature."]], ["radecznica", "Klasztor Radecznica", 22.8271, 50.7517, ["Klasztor na Łysej Górze. Prowadzą do niego długie schody.", "A monastery on Łysa Góra. A long flight of steps leads up to it."]]] },
    { "id": "chelmski", "mi": "chelm", "mp": "cl", "mz": 1, "n": ["Perły Chełma i powiatu", "Gems of Chełm and its county"], "o": ["Kredowe podziemia, bazylika na górze, wieża, domy z podcieniami i pałac przy granicy.", "Chalk tunnels, a hilltop basilica, a tower, arcaded houses and a palace by the border."], "pr": [5], "zas": 150, "m": [["podziemia", "Podziemia Kredowe", 23.47131, 51.13305, ["Korytarze wykute w białej kredzie. Mieszka tu Bieluch, duch przyjazny dzieciom.", "Passages carved in white chalk. Bieluch, a ghost who likes children, lives here."]], ["bazylikach", "Bazylika w Chełmie", 23.4805, 51.1314, ["Stoi na wzgórzu, dawna katedra unicka.", "It stands on a hill and was once a Uniate cathedral."]], ["stolpie", "Wieża w Stołpiu", 23.34816, 51.16779, ["Kamienna, z przełomu XII i XIII wieku. Od 2020 roku ma drewniany dach.", "Built of stone around 1200. It has had a wooden roof since 2020."]], ["podcienia", "Domy z podcieniami", 23.5494, 50.919, ["Rząd domów przy rynku w Wojsławicach, z dachem nad chodnikiem.", "A row of houses in Wojsławice with a roof over the pavement."]], ["dorohusk", "Pałac Dorohusk", 23.8047, 51.16525, ["Barokowy pałac Suchodolskich z połowy XVIII wieku.", "A Baroque palace of the Suchodolski family from the mid-18th century."]]] },
    { "id": "krasnostawski", "mi": "krasnystaw", "mp": "kr", "mz": 1, "n": ["Perły powiatu krasnostawskiego", "Gems of Krasnystaw county"], "o": ["Ruiny zamku, piramida w lesie, kościół jezuitów, pałac i dwór pełen sztuki.", "Castle ruins, a pyramid in the forest, a Jesuit church, a palace and a manor full of art."], "pr": [5], "zas": 150, "m": [["krupe", "Zamek w Krupem", 23.2206, 51.02889, ["Ruiny zamku z końca XV wieku. Bywają ogrodzone, więc oglądaj je z zewnątrz.", "Ruins of a late 15th-century castle. They may be fenced off, so look from outside."]], ["piramida", "Piramida w lesie", 23.24597, 51.06353, ["Kamienny grobowiec w Krynicy. Podobno leży tu Paweł Orzechowski, arianin.", "A stone tomb in Krynica, said to be that of Paweł Orzechowski."]], ["jezuici", "Kościół jezuitów", 23.17126, 50.98249, ["Barokowy kościół w Krasnymstawie z lat 1695–1723. Obok jest muzeum.", "A Baroque church in Krasnystaw from 1695–1723, with a museum next door."]], ["kickich", "Pałac Kickich", 23.23057, 50.89857, ["Pałac z 1842 roku w Orłowie Murowanym, w starym parku.", "A palace from 1842 in an old park in Orłów Murowany."]], ["dworsztuki", "Dwór Sztuki", 23.29806, 51.00003, ["Dwór w Siennicy Różanej z galerią sztuki. W XVI wieku mieszkał tu Mikołaj Rej.", "A manor in Siennica Różana with an art gallery. The poet Mikołaj Rej lived here in the 16th century."]]] },
    { "id": "tomaszowski", "mi": "tomaszow", "mp": "to", "mz": 1, "n": ["Perły powiatu tomaszowskiego", "Gems of Tomaszów county"], "o": ["Drewniany kościół, szumiąca rzeka, ruiny papierni, cerkiew i kamienne drzewa.", "A wooden church, a humming river, paper mill ruins, a Greek Catholic church and stone trees."], "pr": [5], "zas": 150, "m": [["modrzew", "Kościół drewniany", 23.4225, 50.452, ["Zbudowany w 1727 roku z drewna modrzewiowego. Ufundowali go Zamoyscy.", "Built of larch wood in 1727 and funded by the Zamoyski family."]], ["szumy", "Szumy na Tanwi", 23.1964, 50.3942, ["Tanew spada tu po niskich skalnych progach i szumi. Stąd nazwa.", "The Tanew drops over low rock steps here and hums, hence the name."]], ["czartowe", "Czartowe Pole", 23.1105, 50.4413, ["Rezerwat nad Sopotem. Przy ścieżce stoją ruiny dawnej papierni.", "A reserve on the Sopot. The ruins of an old paper mill stand by the path."]], ["hrebenne", "Cerkiew Hrebenne", 23.5825, 50.2811, ["Drewniana cerkiew z XVII wieku. Obok stoi dzwonnica.", "A wooden church from the 17th century, with a bell tower beside it."]], ["skamien", "Kamienne drzewa", 23.5548, 50.2655, ["Drzewa sprzed milionów lat, dziś z kamienia. Zadzwoń przed przyjazdem.", "Trees from millions of years ago, now turned to stone. Call before you come."]]] },
    { "id": "bilgorajski", "mi": "bilgoraj", "mp": "bi", "mz": 1, "n": ["Perły powiatu biłgorajskiego", "Gems of Biłgoraj county"], "o": ["Synagoga z drewna, zagroda sitarzy, kaplica na wodzie i dwa stare kościoły.", "A wooden synagogue, a sieve makers’ yard, a chapel on water and two old churches."], "pr": [5], "zas": 150, "m": [["wolpa", "Drewniana synagoga", 22.71712, 50.53104, ["Wierna rekonstrukcja synagogi z Wołpy. Oryginał zniszczyli Niemcy.", "A faithful rebuild of the synagogue of Wołpa. The Germans destroyed the original."]], ["sitarska", "Zagroda Sitarska", 22.71881, 50.53922, ["Drewniany dom z 1810 roku. Mieszkała tu rodzina, która robiła sita.", "A wooden house from 1810. A family of sieve makers lived here."]], ["gorecko", "Kaplica na wodzie", 22.96691, 50.50003, ["Kapliczka nad rzeką Szum w Górecku Kościelnym. Obok rosną pomnikowe dęby.", "A little chapel over the river Szum in Górecko Kościelne, with ancient oaks nearby."]], ["rocha", "Kościół św. Rocha", 22.73978, 50.35501, ["Drewniany kościół w Tarnogrodzie, z XVII wieku. Zbudowano go jako prośbę o ochronę przed zarazą.", "A wooden church in Tarnogród from the 17th century, built as a plea for protection from the plague."]], ["turobin", "Kościół w Turobinie", 22.74166, 50.82147, ["Najstarsza część jest z około 1530 roku.", "Its oldest part dates from around 1530."]]] },
    { "id": "janowski", "mi": "janowlubelski", "mp": "ja", "mz": 1, "n": ["Perły powiatu janowskiego", "Gems of Janów county"], "o": ["Sanktuarium, leśne koniki, garncarze, kościół w lesie i dawna kolejka.", "A sanctuary, forest ponies, potters, a church in the woods and an old railway."], "pr": [5], "zas": 150, "m": [["janow", "Kościół w Janowie", 22.40949, 50.70771, ["Dawny kościół i klasztor dominikanów, budowane od 1694 do 1769 roku.", "A former Dominican church and monastery, built from 1694 to 1769."]], ["konik", "Konik z lasu", 22.39753, 50.64348, ["Leśna hodowla rodzimych koników. Oglądaj zza ogrodzenia i nie dokarmiaj.", "A forest reserve of native ponies. Watch from behind the fence and do not feed them."]], ["garncarz", "Łążek Garncarski", 22.2683, 50.635, ["Garnki robi się tu od XVIII wieku. Zadzwoń, zanim odwiedzisz pracownię.", "Pots have been made here since the 18th century. Call before visiting a workshop."]], ["momoty", "Kościół w Momotach", 22.41261, 50.59867, ["Kościół wśród lasów. Wnętrze ozdobił ksiądz, rzeźbiarz samouk.", "A church in the forest, decorated inside by its priest, a self-taught sculptor."]], ["kolejka", "Leśna kolejka", 22.41897, 50.69068, ["Wąskotorówka woziła drewno z Lasów Janowskich od 1941 do 1984 roku.", "The narrow-gauge railway carried timber from the Janów Forests from 1941 to 1984."]]] },
    { "id": "leczynski", "mi": "leczna", "mp": "lc", "mz": 1, "n": ["Perły powiatu łęczyńskiego", "Gems of Łęczna county"], "o": ["Stara synagoga, ruiny z legendą o diabłach, kościół i dwa niezwykłe dwory.", "An old synagogue, ruins with a legend of devils, a church and two unusual manors."], "pr": [5], "zas": 150, "m": [["leczsyn", "Synagoga w Łęcznej", 22.88322, 51.30702, ["Z połowy XVII wieku, jedna z najlepiej zachowanych w województwie.", "From the mid-17th century, one of the best preserved in the region."]], ["zawieprz", "Ruiny Zawieprzyc", 22.75772, 51.35665, ["Legenda mówi, że diabły porwały stąd właściciela prosto do piekła.", "Legend says devils carried the owner straight from here to hell."]], ["kijany", "Kościół w Kijanach", 22.77725, 51.33457, ["Barokowy kościół z lat 1723–1738.", "A Baroque church from 1723–1738."]], ["lancuchow", "Dwór Łańcuchów", 22.9316, 51.26557, ["Styl zakopiański daleko od gór. Zaprojektował go Stanisław Witkiewicz.", "The Zakopane style far from the mountains, designed by Stanisław Witkiewicz."]], ["ciechanki", "Dwór Ciechanki", 22.97228, 51.27732, ["Zaprojektował go syn właścicieli, architekt Bohdan Lachert.", "Designed by the owners’ son, the architect Bohdan Lachert."]]] },
    { "id": "lubelski", "mi": "lublin", "mp": "lb", "mz": 1, "n": ["Perły powiatu lubelskiego", "Gems of Lublin county"], "o": ["Ruiny nad wodą, wieża, wysoki kościół, baszta i bardzo stare kurhany.", "Ruins by the water, a tower house, a tall church, a keep and very old burial mounds."], "pr": [5], "zas": 150, "m": [["bychawa", "Ruiny w Bychawie", 22.524, 51.0238, ["Zaczęło się od zamku z XVI wieku. Odnowione ruiny otwarto w 2026 roku.", "It began as a 16th-century castle. The restored ruins opened in 2026."]], ["wojciech", "Wieża Ariańska", 22.24249, 51.23644, ["Wieża mieszkalna z lat 1520–1530 w Wojciechowie.", "A tower house from 1520–1530 in Wojciechów."]], ["garbow", "Kościół w Garbowie", 22.34514, 51.35044, ["Neogotycki, z lat 1908–1912. Wieże mają ponad 70 metrów.", "Neo-Gothic, from 1908–1912. Its towers are over 70 metres tall."]], ["dabrowica", "Baszta Firlejów", 22.46268, 51.26771, ["Tyle zostało z siedziby Firlejów. Mieszkali tu od 1409 roku.", "What is left of the Firlej family seat. They lived here from 1409."]], ["kurhany", "Szwedzkie mogiły", 22.7146, 51.0113, ["Mówiono, że leżą tu Szwedzi. To słowiańskie groby sprzed około tysiąca lat.", "People said Swedes were buried here. They are Slavic graves, about a thousand years old."]]] },
    { "id": "pulawski", "mi": "pulawy", "mp": "pu", "mz": 1, "n": ["Perły powiatu puławskiego", "Gems of Puławy county"], "o": ["Pałac, świątynia z lwami, rzeźbione kamienice, baszta i zamek w ruinie.", "A palace, a temple with lions, carved houses, a tower and a ruined castle."], "pr": [5], "zas": 150, "m": [["czartor", "Pałac w Puławach", 21.95967, 51.41262, ["Zbudowany w latach 1676–1679, później kilka razy zmieniany.", "Built in 1676–1679 and changed several times since."]], ["sybilla", "Świątynia Sybilli", 21.96278, 51.4106, ["Tu działało pierwsze polskie muzeum. Schodów pilnują kamienne lwy.", "Home of the first Polish museum. Stone lions guard the steps."]], ["przybylo", "Kamienice Przybyłów", 21.9474, 51.3218, ["Bogato rzeźbione domy kupców, z około 1615 roku.", "Richly carved merchants’ houses, from around 1615."]], ["baszta", "Baszta w Kazimierzu", 21.95259, 51.32473, ["Z przełomu XIII i XIV wieku. Z góry widać Wisłę.", "From around 1300. You can see the Vistula from the top."]], ["janowiec", "Zamek w Janowcu", 21.89399, 51.3245, ["Firlejowie budowali go od 1508 roku. Dziś to ruiny z muzeum.", "The Firlej family built it from 1508. Today it is a ruin with a museum."]]] },
    { "id": "lubartowski", "mi": "lubartow", "mp": "lt", "mz": 1, "n": ["Perły powiatu lubartowskiego", "Gems of Lubartów county"], "o": ["Trzy pałace, bazylika z hejnałem i gotycki kościół.", "Three palaces, a basilica with a bugle call and a Gothic church."], "pr": [5], "zas": 150, "m": [["kozlowka", "Pałac w Kozłówce", 22.4887, 51.4601, ["Z lat 1736–1742. Od 1799 do 1944 roku należał do Zamoyskich.", "From 1736–1742. The Zamoyski family owned it from 1799 to 1944."]], ["sangusz", "Pałac w Lubartowie", 22.6084, 51.46539, ["Pałac z XVIII wieku z parkiem i stawem. Oglądaj z zewnątrz.", "An 18th-century palace with a park and a pond. See it from outside."]], ["bazylika", "Bazylika św. Anny", 22.60868, 51.46428, ["Barokowy kościół. Z wieży codziennie grają hejnał.", "A Baroque church. A bugle call is played from its tower every day."]], ["kock", "Pałac w Kocku", 22.4449, 51.63698, ["Dawna siedziba księżnej Anny Jabłonowskiej.", "The former home of Duchess Anna Jabłonowska."]], ["kamionka", "Kościół w Kamionce", 22.45958, 51.47001, ["Murowany gotyk z 1459 roku.", "Brick Gothic from 1459."]]] },
    { "id": "opolski", "mi": "opolelubelskie", "mp": "op", "mz": 1, "n": ["Perły powiatu opolskiego", "Gems of Opole Lubelskie county"], "o": ["Kościół, opowieść o UFO, wąskotorówka, dawni Słowianie i pałac w lesie.", "A church, a UFO story, a narrow-gauge train, the early Slavs and a palace by the forest."], "pr": [5], "zas": 150, "m": [["opolekos", "Kościół w Opolu", 21.96842, 51.14653, ["Z lat 1664–1675. Malowidła dodano w XVIII wieku.", "From 1664–1675. The paintings were added in the 18th century."]], ["ufo", "UFO w Emilcinie", 22.0386, 51.1341, ["Rolnik opowiadał, że w maju 1978 roku spotkał tu przybyszów z kosmosu.", "A farmer said he met visitors from space here in May 1978."]], ["waskotor", "Kolejka wąskotorowa", 21.99748, 51.21591, ["Główna stacja w Karczmiskach. Początki kolejki sięgają 1892 roku.", "The main station in Karczmiska. The railway goes back to 1892."]], ["slowianie", "Dawni Słowianie", 21.90016, 51.21853, ["Skansen przy słowiańskim grodzisku. Zadzwoń przed przyjazdem.", "An open-air museum by a Slavic stronghold. Call before you come."]], ["kluczk", "Pałac Kluczkowice", 21.89696, 51.08133, ["Pałac z końca XIX wieku w parku, który przechodzi w las.", "A late 19th-century palace in a park that turns into a forest."]]] },
    { "id": "krasnicki", "mi": "krasnik", "mp": "kk", "mz": 1, "n": ["Perły powiatu kraśnickiego", "Gems of Kraśnik county"], "o": ["Dawne synagogi, trzy stare kościoły i las na lessowych wzgórzach.", "Old synagogues, three old churches and a forest on loess hills."], "pr": [5], "zas": 150, "m": [["kraszsyn", "Synagogi w Kraśniku", 22.2216, 50.9207, ["Duża i Mała Synagoga z 1654 roku. Zachowały się resztki malowideł.", "The Great and Small Synagogues from 1654. Traces of paintings survive."]], ["kraskos", "Kościół w Kraśniku", 22.21937, 50.92201, ["Późnogotycki, z około 1469 roku, później przebudowany.", "Late Gothic, from around 1469, later rebuilt."]], ["annopol", "Kościół w Annopolu", 21.85801, 50.88382, ["Drewniany, z 1740 roku. Ufundował go Jan Tomasz Morsztyn.", "Wooden, from 1740, funded by Jan Tomasz Morsztyn."]], ["wilkolaz", "Kościół w Wilkołazie", 22.33717, 51.00491, ["Barokowy, z lat 1650–1653.", "Baroque, from 1650–1653."]], ["doly", "Doły Szczeckie", 22.02812, 50.81969, ["Ponad 200 hektarów lasu na lessowych wzgórzach. Rezerwat od 1997 roku.", "Over 200 hectares of forest on loess hills. A reserve since 1997."], 700]] },
    { id: "koziolki", mi: "lublin", n: ["Lubelskie koziołki", "The Lublin goats"], o: ["Figurki koziołków w całym mieście. Położenie z otwartej mapy: jeśli któregoś nie ma, napisz do nas.", "Little goat figures all over the city. Positions come from an open map: if one is gone, tell us."], pr: [5, 15, KOZL.length], zas: 80, koz: 1, m: KOZL.map((q) => [q[0], q[1], q[2], q[3], ["Figurka koziołka.", "A little goat figure."]]) },
    { id: "niedzwiadki", mi: "chelm", mp: "ch", n: ["Chełmskie niedźwiadki", "The Chełm bears"], o: ["Małe misie z brązu i duże niedźwiedzie nad rzeką. W mieście jest ich więcej: tu są te, których miejsce udało nam się potwierdzić. Położenie może być przybliżone.", "Small bronze bears and big ones by the river. The town has more: these are the ones whose place we could confirm. Positions may be approximate."], pr: [5, 10, MISIE.length], zas: 150, koz: 1, fig: MISF, m: MISIE.map((q) => [q[0], q[1], q[2], q[3], [q[4], q[5]]]) }
  ];
  const RX = { krakowska: /Brama Krakowska/, grodzka: /Brama Grodzka/, trynitarska: /Trynitarsk/, zamek: /^Zamek/, sm1: /SM-1/, zbor: /zboru/, melgiew: /św\. Wita/, gardzienice: /Pałac/, podzamcze: /Pałac/, cerkiewhr: /[Cc]erkiew/, goci: /Got[óo]w/, duchateau: /Staszica|Ch[aâ]teau/, turkowice: /[Mm]onaster/, grodek: /Grodzisko/, ratusz: /[Rr]atusz|^Rynek Wielki/, ormianskie: /Muzeum Zamojskie|ormiańskie/, katedraz: /Katedra/, synagogaz: /Synagoga/, lwowska: /Brama Lwowska/, nawodzie: /na Wodzie/, chrzaszcz: /[Cc]hrząszcz/, krasnobrod: /na Wodzie/, guciow: /Guciów/, radecznica: /Antoniego/, podziemia: /Podziemia Kredowe/, bazylikach: /^Bazylika na/, stolpie: /Średniowieczna wieża/, podcienia: /[Pp]odcieniowe/, dorohusk: /Suchodolskich/, krupe: /zamku w Krupem/, piramida: /piramida/, jezuici: /pojezuicki/, kickich: /Kickich/, dworsztuki: /Dwór Sztuki/, modrzew: /Modrzewiowy kościół/, szumy: /^Szumy na Tanwi/, czartowe: /Czartowe Pole/, hrebenne: /Mikołaja/, skamien: /Skamieniałych/, wolpa: /Synagoga w Mieście/, sitarska: /Zagroda Sitarska/, gorecko: /Kaplica na wodzie/, rocha: /Rocha/, turobin: /Dominika/, janow: /Sanktuarium Matki/, konik: /konika biłg/, garncarz: /garncarzy/, momoty: /proboszcza|Momotach/, kolejka: /Kolei Leśnej/, leczsyn: /Duża Synagoga/, zawieprz: /Ruiny pałacu/, kijany: /św\. Anny/, lancuchow: /Dwór (i park|Łańc)/, ciechanki: /Lachertów/, bychawa: /uiny pałacu nad/, wojciech: /Wieża Ariańska/, garbow: /neogotycki|Przemienienia/, dabrowica: /Baszta Firlej/, kurhany: /Szwedzkie/, czartor: /Pałac Czartoryskich/, sybilla: /Sybilli/, przybylo: /Przybyłów/, baszta: /^Baszta/, janowiec: /^Zamek/, kozlowka: /Zamoyskich|Kozłówce/, sangusz: /Sanguszków/, bazylika: /^Bazylika/, kock: /^Pałac/, kamionka: /1459|Kamionce/, opolekos: /Wniebowzięcia|Opolu/, ufo: /UFO/, waskotor: /Wąskotorowa/, slowianie: /Dawnych Słowian/, kluczk: /Kleniewskich|Kluczkow/, kraszsyn: /synagogi/, kraskos: /Wniebowzięcia/, annopol: /^Drewniany kościół/, wilkolaz: /Jana Chrzciciela|Wilkołazie/, doly: /Doły Szczeckie/ };
  let Z = {};
  const ma = (k) => Object.prototype.hasOwnProperty.call(Z, k), kl = (k, m) => k.id + "/" + m[0], ZNA = {};
  KO.forEach((k) => k.m.forEach((m, i) => {
    ZNA[kl(k, m)] = [k, m, i];
  }));
  const wez = (q) => {
    if (q && typeof q === "object") {
      for (const k in q) if (Object.prototype.hasOwnProperty.call(ZNA, k) && Array.isArray(q[k]) && /^20\d\d-(0[1-9]|1[0-2])-([0-2]\d|3[01])$/.test(q[k][0])) Z[k] = [q[k][0], q[k][1] === 1 || ma(k) && Z[k][1] === 1 ? 1 : 0];
    }
  }, zap = () => {
    try {
      localStorage.setItem(KL, JSON.stringify(Z));
    } catch (e) {
    }
  };
  try {
    wez(JSON.parse(localStorage.getItem(KL)));
  } catch (e) {
  }
  (window.KOPIE = window.KOPIE || []).push({ k: "kolekcje", daj: () => Z, wez: (q) => {
    wez(q);
    zap();
    rys();
  } });
  const stan = (k) => ma(k) ? Z[k][1] ? 2 : 1 : 0, svg = (k, s, ruch) => {
    const [g, m, i] = ZNA[k];
    if (FIG[m[0]] && FIG[m[0]][0]) return rysFig(k, s);
    const L = g.koz ? g.fig || KOZ : RY[m[0]], c = KK[i % KK.length], kol = (x) => x === 0 ? "#fffdf6" : x === "K" ? c[0] : x === "D" ? c[1] : x, li = g.koz ? c[1] : "#17402f";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 128 158" aria-hidden="true"'.concat(ruch ? ' class="rus"' : "", ">").concat(s === 2 ? '<g fill="#fffdf6" stroke="#fffdf6" stroke-width="7" stroke-linejoin="round">'.concat(L.map((q) => '<path d="'.concat(q[1], '"/>')).join(""), "</g>") : "").concat(L.map((q) => "<path".concat(q[2] ? ' class="r-'.concat(q[2], '"') : "", ' d="').concat(q[1], '" ').concat(s === 2 ? 'fill="'.concat(kol(q[0]), '"') : s === 1 ? 'fill="#fffdf6" stroke="'.concat(li, '" stroke-width="1.500" stroke-linejoin="round"') : 'fill="#e4e0d0" stroke="#a5a08a" stroke-width="1" stroke-linejoin="round"', "/>")).join(""), "</svg>");
  };
  const STEMPLE = 1;
  const SMI = "data:image/webp;base64,UklGRkhPAABXRUJQVlA4WAoAAAAQAAAAnwEA4wAAQUxQSLMyAAARb6CobRs4NAS3f4uIiOW4c5MPzfr/202jSza5AdlQPfYByBRsA6kZYBlCjQJIBlJ94mDZkD69HCQbalQBJJnMuoIlOT3rHawletpvvJb2vAspV9Cpm1n/v2zwofY0ov8OJElqm8W2AiArwMXVB2J/ZyWRyUuKUsrGY/82FCFdrOgWse3dyX8LkMgUJUW3XOLYdqOUTf7tg7dvudQjxK5rhmY1FuJ/9y2ONMv1qGeb9Z2KpnW83Ym/9Rbbqo7Gt2XWq0rpqK5Z9OTV37bsyeSlim7bhNhGXdOqqqbptqkba/G/7emqGi5lbcs261pVUfgeQrxmtTDx96wWciJvTxhjbQP2GoYFrTSt/Pes+ITckW5TxgixbVMz6mrLJYy3X8sm43/PklRWLUKD0HdMgxfbhi2jWi78PWs8YZvv8ahPCPXMuqZbNmHErpemh9ZeyOTymUwiPr4tKrrLAp96tu06NhTTqFflwvCOLaxWNE0rj6k1I6QlOHbogaIzeX+XMuLUStnEMAVAsaIblmloSlnMZ8frsEI6L6lI+rC2bVt8LyzRbB3mxc+rBpr5vDimAYdNjJEohWMzQohLmoZhu4xX1iN7hohDF0aYYYKaMQ00Y8T8OAjnRK4oqZZLA58Qx4YdBNrLhczQr/jew6gqqlZVDQtNIDTURt4CsVzmERddpkUDn3mNEdEK25pm4GaGUdcNw3VsPHlKYj6TjI+qBQKilBAQPi7fIjaxTU0pZRMj5H66jHnY+IQty3EJ+DzV0nRiFL/zEt9DmWfzYtkgSR1zp5AcoSvkj0kGk9Mm0B4dwnbRCDSNapl3T8RHzN9Fti5ljo2vzkDCLz562nRVUmAHyDkHDXnLhtFCnHq5kEmM0HRVWnBp+NjITjTLhdGdTaKsqLphucS2XRukrEU94jmmpshoDo+I4U7D0ONA+to268qI66VEOo+kN4Nn1wQfziIEXTG64KFP11t0QcwDvUAC32tWS9n4OLg/kqIaUO2gmezYhHkwMPEcTg5zusK0CRjsoFBlVEv5cbHsEukMkrWE+R51kMniEjTHhtY9XaxYLg19D2wQGoSh7yD7Y7wCCEWpohlwPBghCPBPfAVJ2oEb7ppFGahqQj38PMriODq7QiYnVcDSDj3HJS6abbyKmPXq87unM8+YCGnxgu+JmIdQ4ZnVaPuxXBFlRbPgsMRzERgoYL5SeE73VFGSZXk63kelIlHKIu2JbcIpJ0boxlx79HJy0KeayBUrSNaiv0UWC0Eyvlzoay4fmIahWce9risqSj04WxYGzKmOnHd36gdfZodjg1dUZF7CKi7UgzBj78OmLkxNq7aaMxEvJA8WCAtC+OCY8SjFIaKm0j5l3pthydqcpGgg6kPGiBf5F4+YWg+z5Z1RluTShYWuKzGP9AID+QU7wKPKjpDBJhQnMZY7jL4fpjkuVVCUhDDGgjAIw5CB2YJdgMQBX+p13d3L5PNi6cgicGI+8wkjJrTPjJLw2dKXImPxM3u6mhi6mtctpLsY/GK5BGZL8cJ2GZxJU9UNu2kgVcnbexAiGjXHNHVLjyciFSy4mxnyEINZrGhguDAWwpP3bOoTUwOLE5QbsUG3gBS2Td02NEUujZ5e2LSt+k/RisBbGhV3w3Ip+po69WnbZY5hEeTcuI6F/DZjRyr38KdGa3nTLF28iVR8C9kvIxMTqsCAdp26ajuG2XIaiu7apg6uqKLb1DO1Hak0mhGQ5dZe8nQvjjD31X/6dXTsy0ROlG/takXfkcqyUhYvbKeu1qtKWTxqPfkNta7IopgfwRjpO3sxtlmbjGhy/+nDxEj5n+dOXVHLlbKsVpVbl5i6bWqaolr0EU7B0HhRlLJcwjc0mYiPBMzZ2Jw6G2lI6d1PI2WKnVH+0XQY2ij/ZVPPdmywXxw3osMZ0uJwUxVZzGYSI7BhLPLx8HPkprrUeT0yLlomL4q3jDUt23WMDuHFASBrlzCPhj1K4FPmQVW9qsglNPQTiSE2udjN5j6/j1TcM7IxGmsJZOMSytANe7Qpg7SEgSJFMB5CH5qGIdKFcArMQ/eXEBTfKQ01wHNgatXW5atoBT0ZhRBEUZKBl4DuE8SHDYuYVR10ngmBD4hcG/WqohkGjH4W+MiADEOGdkCUsa4pZVksZIcipZYt23SdaAV7upocso8Z8ZqRgR+gOFR9Tbw11zKHHeKShtZplkVRksV8MpETxYqK7Bg8QngdhC0cG501JWDRlEuDNyhTN55L3GgFocO0TBIZsEogtYJGMjjK6Okm5+8bk7Gtjke9XfF2j8/KNH7ciUQmL0qKBnE3FAFBQ55gb4cSEokuIn0yyCFyxojXPYlUtJizNMwYrmYRD60RCi5u9JnO3e/FYwcuo94b4fDNsyIhKLyDTGg4rE1slM20XIcwRrDYrSrl0qDE7j4MqrupqC/pbgzJUSmKfM3F0pI5IPZL+WQ8KuuWYrkbQoi3Ed9feu5cz4uyrIB9iTSKE41cuegciI3i9RqvGoTqX25xOEvRCnoyMYzQkKSikUoo81ngO/WqmE30Ti5Opy5A17GTyc2llz0ObEYjKxqOaxqRBERk0FDPscGtEbMv0vnCDeOfX6Km8NPd1KD94jySJsjv8BlB+TYx388iXC1tW8R1XNpcP38bf/kIk9AAMSycCnCgnYmHCyEQgkY75FI+++wHfsqYF7WvljtB+/VA++e2VQPHywhhIQM3Kv8ca31Vtdy2BQKz2dqbGIzeTMPTMVAujWHVoWm6AXY0it8zlGeZei42u75H21icpu5D9vPA9Bv0V3Q0AkEo2tC/9EwPN31k4VAae+wOZhr1kLkVFc9kw8LVOO3qoBCJd/xszD2EfPUtvjsf2dP7QfWXkCiE6YiiXGb9RX7Ulgbn6MFkiNoJA+yKwjxI+XjEgcMbGtxd1l5/9hUI1yHzote3T+iHiQHYhKg/KDisfsFah/4vIWNUVZvYMBvo+/gwLNCiKCmqBv9pgQpBc9rYycaeXQ6efC8qfpYtevXShpDeQAkbF/X3Pcd8efZpReXAl9/tjUGPEBSRQyIWjNBn0iF7+cMsIn5SN7Q58yKph/vbhHqwRRCBZwAZlQPbaBHHRLiaHl4MSUCXLcqKomjV0osGb+oz36QR/X1GydJLLA/VAimKsxkwj6oRbf1SnDIcroWDOVV5evheQ+LFBsrvgKuJaMXGc9Mz2BjCxXZw/wHFUoVzGylkTdN0ECTVmdiol30KB52NVryPP4tiqerY3oEdFLTCIMNCc2q1JEolURbFCkgTd/SppnMPIaERfZe6cI97zwkBW+u64RKPEDRYTaOuyKVsYnDu8VF9LZvLZ9KZJJKR4o39euRzLtchi0pwYbVS6o3ViooidYglYBOPOObgKA8CVo62a65lcoVegy39+f3obwY+oZeT0Wnec0M4tCMWaISeUi2X8gORjGBWYPuvrkHwvFLtKdh/v5oci8327PNk7jUNfNhjgzukDWyyChkctyBOvTzNh/ehbpGeOad39uzIb/4ReoRtPO+MtlTdMFAoAcRoNjGQwR3tb2iRjIVwRtzgUy/zIHW/MQadGXn6Nf7METsvVjStWspnEoPiAGswzx2jWuoxhoSPnvv06adeJ/fxfXz0N33yghBMIpPP5wczvsG70LCKU/rM7gPbcHtuxP5xOfIVwseA0buh69f0ke5SD5GJ+rqt8xVNXYz3wn92Rr4ittn1aXtp2PnFiqrBVI1MbhxcFeKRRG0fnsmmO/oVqRvGyJvIsYb1JDpOfS2bSPTITxcgrPTMiHFi69uH+OgvOh7Zi8MTLE7HhzPzb01NUaZ7G5rAcRWgS//Hk8jdNxfjI1997tLLhcy2Uq5Up4eCU/I2d2H1jrKkJLk0GYtgTpELiZ6Lzug3jq1Y1GsoLad6S/YmhjFP7i8L2y16OdXzyeSL+YkeigiIwWIPfzN97exOjPrPoctY2+q2q7du86chYJ8szd2H/Ykg8T6uF7HN6kJEe8w/fJkd9eVDyCgj9FLRWvabYRg2d1Pv/gzDx2edMWpzirIWmM2WxI+tMTXayzPKPBI8mnW93mIbg8dy533iI2STngOhWJjgmht+EEXIqa9NIIOUbYx0l9RnnxASfCpfuM2HcAj4h/M69RUe/c/PiSlp2loyto+8NsJ4cRrlfBIGYnNmpPH1Xwlh3l72jDp/Pg5+Sgmff3u1SRkLn/ME5lqMtZe4GvIpInGiEGRjIRGLHXQ/TIwy7kOPBXfTELcIPkwMYzt+GjAW9EUizu9WGPgnk2CYQpIAgX/WsrHUjbMUH+3dweP6hHAW+M3FYWzPxj6GHKwPhFxSuGaEUO916t4nNIRUAexkvrOTjK38c6T9yZUWC08mY/P34eN6fBi9J4U/QuYHfp8mQmaCywOHBOEvwh8AFvqI/URDv1meFM6cl15iOj7UzeugzcfDYdfnDsVQtlOfAY9v+m5ExsOH5MeQoiQ6sL5QUtdbn0jdvzApNFcZrqD6GJ5M8LkUfJoeio31JjYHPfnPM+Tbd0JZcDV5ipK5lKHEISMEplPiwH5ZGmrTej1MzN9DqmarE1xNDMMJ/fJTbO7ep8+C8Pk76NOr6QiCMEQrhNDwcjL1+WWLU2+o+MjegnE+lKOkz0HgwwYLnkPT+fgDnc/MgYvoGyGGTxw3eFyK8cVLpMHNUL3NlU5zKiYcdnx2t5YcuENA2QayMxgju/GYkOiD/afvQehfLmy3GPU9TO+E/cR2g5MJ4Y+rVy8Ybnp9aojH+gy6e+6eMsbuZgd8xtst6i1BAErTjepCPJGICxEXCwgOydUWcVlzJy9+5iA48R4gUqv7xEfRvr30ghpjZ2J4OIDgsnDoeoQFg+642XEsczbG716mWMpmMlm+mp/E6XZRlErZVVW3d5IrC9chY4Dgx3fUnfDyhk+P5y+EbX09Prwjf4Wo3EqLNi3KBsyWTl2YOxVjVsjEY+niQnIefEchnYlDJjSfzeSL0+mcJE/HVtZAz3voB+HRJoQCv8N59iJVUZeGaJS4fMKlzrts78hlNBwo9WHfWU+u6m+EfDI2X1lMbKs6iP50MpbKo3BMGsYJmFtvz0IW+BTtQzC6HiSl574+W/At7xwND8vfwODZMrre67kHRgfKLhbOG6XCdmsjlc9ktpXp1FFZvm3MxISkkMkkIqYWnki7Z4yhvj7aFzzarkc/8Ms9a5eBFvSMdNy72tGweiKDNMaXNrl8JXz26UA359T1s4ba2Uhn08Xz3Yk5ZSG+AtSGxErUGpgvxBH2zrDOe6QMWgahZxN6xbHc8WyzXi71z/1u1aSZofVBZLst3YX79zvHIJPf72ry/WPd2khNp8WLt8K5uTYhXPMwgbA61QNo2G/untMQgQTIMuEViK4U5xYlojRoVWCBA38VD6ijamlyeBbJLAgUC0VR9vmSP6/BYe/wyW+0fk5NpyT1NX/E9ZnYpvtzLNUjArM6HROK0/Hl6kU3ZBy4C3gsLgH2SDy2adcRLQKzTYBxkOU75pTK2pB6CtjhXtE7yMlY7nC0ZwfXcvcsfKy33swtzFe02X3m2bsTy9/ec8QjyE0K23pterOudsOoFkcLRtH18Tt2uwuZEFU3cKlrVaW8cLh7uJsdTkx1CyySWOrI6CIjKfU59OgAAxebux/Dptp6s7y2qtZnfved7qepuYcP8R4QMhPLbuDv8dn9LcQlgiB8xBCuNyJKP1+UK4gZRIhjbRw0y6XCEAisqXtvKQbLaP75d5hUH+KDw3V4qXQ2VtaKF/WFj77955ef5v75YSIlvooicRaE4d19U+lgkyTauQdi+3vxPrSuiqJphrVx6uh1Dc3mCOF9MHdUOOtCljt1aLnObDTnyXjSa2DYueH49uvKWu6oxmF+u5viWmciJUVOPDU5fw++cPeu8oD2YaCCNuKIq93vWEIivarunDuWbUeS3yi/WhjIiwlz/0TxxBXVck8merBUgsFVbNbO6WWl88t8KX+kLXz87lh7E5vdqwlheyEi5KaWOz5hHr2TI/DDEKOHfFhuNSrlklhA6i/y8Je1sixLsoz4QpGiIWJkAQ2Rl/Q5mYB63UX2zuAr3tWOOo0KP5BUktTF38N2fSFxACzYlbVkgpd0cepd1yceebqS78PeJfA5HIT5WxuKCek3WcyjMbLfkGd6ULsQUcFywUj3MB0un33ujuX/92UG17uI/hStCAZWsVytWE3dfQNJJ/3NgdssZ3Ofvbfx2HyllMkkkpl89gC9SxB8kr72gc84UOQvXZTLFUXVVIUXYBHDNL2+rCwlEj2GPSbhab1FryLLkencs881O+ZL4dCyyUa8R0ptkBVzimY5LnkTm78wrI352/pC7qLLzbR46qhWyGQyuWzuGh4n/fGb9BAG/YDpv8J2eTouJBJwlnnYU6mqVdVqqDWxkM8me94mAbhdoow4JXAxiO/bJzm+/3Q3jQaa5bZnepIGaPD4enBmfYdBQlE41Fp7mW1FvnC93YlYPLYqy/CIC8UWoxzhh+JDyHqvcQRXk0AV7cGIiHQVRVGqrElldOaFPJC+cYGJAzdbqiiKhrnUpoFEL4ylbDJ946zDchtoCRO9crg+ZQOrEK4dlzGwm+fl29pUSrrthjhXAyOlqijlC9dzOYJf5r+GDBaoH9R6EFMQis9kuQmJxLwoyjImpSmapsDALuV7jWo+RkSpAl1dQjzEY107x2GduQuj05t9u08pGZjpKJybqm7sJEHBFUuTQvHWdSLmkbAKk7F6S5Fz0p6de/ge9t1w1uPpIk6vPW9HJpPPFwtFEd1QWcbzNFLQWMnn4ZTg8jSjrteranUyhpddeBOk1yaaUgPC4U6+GCXSJZJ8MNQXe4za9GpF03SKpuvJq9748Z3Ds3f4dnJAl5dIJGFaw7xGY0XVa8hmwbpdyGTyxYqilNG9mleNDvu5L0uFDihGJazeNsoVpYx0UVyIx4RcIdmH4C5XdNt2ibkYS91g0i5xMMke8ymFeGyAJYGmNWoqyWjgI5MFl6JYkrAjsKXb3X7xrdPAI3QwFfMqZkma9Sp6reFZl52TFF4WQLdqKpC361WlHNFuwy2b0CSiL426wrsUcvlsHEwsww3e99Nm3UdzIInidPECUVBQwVK0xwsAiXQGPy6pAijBCVQVpK5EcQhr6UxkBMV7ICWCgamoGhSkMEsiIinNqxbtqxVSn7+UL8zZl//FkW3X1/gtSSQwQVfVMIsjDaMRhiKaYJqmarwdOIqqppTQuIwI/UQvxF96hXyGry7EY6uIwpDK9pzPaRj54BComrKY5Niy3LC/33h6NbXSevFmrqJpQJDu+WqAhIQfOhJopkipKgqW9nBShegsw6WQj5RCvo9+62fDb2n6euLs+JVwvousjvX4cyZ0DmgWcAO2rOcQbN6ZM6mb4/gLj3Hj1J4xE4R0XpIVra4ZWnT8Vcpyqcf9QhI+j264ounYYtJ73G0VRqscuds9B07qpnFzkv3jy0+pf/7GsfLATd3Ms+WxkJFaz3k1Z671VjhrTL3QIDGqz6OSI2p2SUSlz5BOxNFtQacAYh0Y6X2KYYAlrBt1HYsCbJYUs+nJ1P3J9mKGR46Xv/32Khab40hV1vA1oVmWTCTTGaxHJEVz2Ul/5qZwfTKxoi+9MHazlxwyMa6i8VLXMYcc+Va2Y/cvpmGsby1xZOKpG3tpswPqOXV9PDHXMsFYQQfG80rVVB0ZKS7zHW2nL7P2H5+mUjcbL4vdgPEuJAYdIekpFberMHiQsOoRsbBt0wAQ2+7BL7f3zvkQNctTfCCub1u16XQ2ccBhOUbkPZc6mjC6geeNZWJbUl2L96mwX6dexv49C+7WkkKukBls8/mIqY0cidpk1PAFXqiMXRUoBiqWbeGdu+dvY8sttjFf0ZSKVhWPdl69O36VujWsfrOkrmrV6LyXFZX7sv0Oujf/9f3LaJTObnYVHFURvO9BYWUxitXb+kK8r8JHelLM50VUkFMsl+XKwupMLC21jiHyVKvsiOe1V+9qr4QiiLJowfdPkSW5hE9atfq/D3TavLBesnuftt2T/A1jHnHs+lp2UJ/ltXgP7+blNDV0WgkowoSQn1g2dqTSzYm0U9hem+CAMxNA5yWiZV6S4e6LaKl3+7OS9gl9iWGS+vxou3tbnRAl/YlZLUesxXQmj0Tds0cTIsijqMLuJDrLHiWdTPQozxAHqaOZTWNHLv3xYas6nc7E+YaQzyIkEUDnHoFdj9/NgMnfX4fN3b+IZPGue3drLp7CHsdG0YQGmpLCtqohoyr53CZZjC0LnWbqSI2qeawfcSlhBdNDmQvx1OfLm2Oxsvjx183aFFx249WcdZyPTomimD8yLAqZLEYZISz0nZ1njIGD3ZeMxI9e7fYkf+07NnFcjjD0jqfAylcUBc2fUuGZuZdEHDcy11DsxyKoOHBQ3s7AosdEslKrRmzR6dVZ4bCuLqaLU5uv8cia45Xddl1DkhT5xRZxn/7yCU4xELtezj5nLE++LOtWvt9Y6TAO6lEG5+9DFlvdyeezOVGu6PWZl/zPBR6E+90eOVyGUwPReKAf+CxkqBByef8hLmyXJyHzOBFLYtsjvk+D0Een6xPS7ASe3Q092yY0DNu1hWR80C6Ce3JkLB1QDznYhPEdAeTelqulYiGbA1f2Yr3H4EbGQ69WOUmtTsdRhA4KRTcLja0Q+5l//fUd+oWR8uXbbxORbBw2etH4voG6AE6Sw+mEbcOF8yeBb5YL8cHTNtpLp5eFax/a2i5hjPke+NH7b1NSWRTFbCK+fzzRi6amYYssGs1Y4yMOp5uQ0nZAexuWy9BOzPPwAxQYxPGNy2nom80VS5JcUQ1QjTZFgwYF323bbDHHoj5cfTgUfi8nXxTO91YffMcijmmhS/IoF8yHr5ctE26bPLNSncJYbhHi2vW1ici3olcLiZgQF05pQ7VgkkIPB0yMLoo24cEfoOHP23mEtmtlWa5UVd3QDctFU50FPsMl8B1CeDOXhvBTfwbJoVdy8iW936/e8m1SVw2zbtEQOnGkpJl/wJMMWXC3cDgbMdgCdHdQ0BdlT+qlTDqXzxfvvbfbHJpmwT5i1uT76AyO/J0PaMNzogzJByghwyX0WYSGxFgkT/Kl3rl8LsU7dbH0IvzuvT2oFa5Zo1SsqIZFPVO3CG3/u7ny5O9odAbh49LWUq8gL2U+O5nAEZ+6WhWRQdFqlM5d4miaYRqoY1W1mM/hUxYBBdhw1ugOo3YY6ASCXhFrQrxm5658f/LcWkFaTMRf1HvhemOlRd4m07kjyyWNNalF6N1Py28THxkhyIZ9u/8mGkMkxCaEtn9Cf9hYO3cM27EhSrdtUdY2DK0syZXbbtjePerCQ/ZgBodwQ9FUJIyRyOD2HJtgqUVhb4AlFyOOUb21d88bpetfhhMA6Z5s60ubLqTPE6uKbu6IHE9Xr969Sd17xNF0w6IbPYEJuG/QEXay146BTPf64qHdZY5t10BxS6pFmuX7kAUcAQD9KTTDto9LKCMYFG2EDOdF6xCVzW61Ng7s9Y/vh4JTb2m/OXPq7SaRc1+pitKFRZ4+TLx7s9zxaLNc0W677w8i/CYOxmF2NvjssWtTwnVTQe6WuXNudzybejVZlguZzGorODmnSA0iagTaRRhvCjLHc1Ek16EBowGa2T6QrqvRSG3qj/cH3fcf38djw+j9qfDxZPW+vRjnEOaltSKE9p4+xLdeL7vEromV8kUfENsyq/cbia1WozQh3HAYOm9VuzV1QmgT3C5NKeWlb58qrSA6GcMewPWMwQT1GLbtDB2GQ+/E2unJ9sPJ9ckwsPyN936zSbkIQ4FYaWFbs2yL/iJsz74jpLFQhFj5L/u9YNdVrXyxW7wBrmqKQzeMesszrYbmMrJ3iDSNwwMtbO8MpmuPzFToR1R9CN2RpPWIY9YVuZDtn859Z+7cHN8M5ecfvHdj5tQ/ziYT6WRsRS4dGYZp0Y2UNL1PnJooqQrf2Izg1LfrVUUrH1UrVmM6xmGqEJi4JY7d1Lu+s3NBmWdT1pje/HZySHkE+sdfIevdPIgczzbrGpiS+eyzHAceNjo3W8P4Ef74snD9Pv35cReHQLYUWa3rtuu9mVvLnBF7V6xodevp1631eOS2m5rCUdEMcz3OcVFXNaUsX7iO67kUktiM1CotSjYyn+8q3/7iCD0SRPEd/oZ5Dk4wJRMvESd3F3Z3GOAkgO3Wz8ud9mIaMH+kqDpHtz27vJ4+t+tlsaLqdi/skzr2W9V6eRJlIAFy6cL1qE9YeHnR9epr+SPdbS6ctWu3BIJLym0AqYKQofyLpqEo8nMym/02bRuE4eDxjmyctmf3aQMcuhg/kKIZgLupd0tztyZEV6RbfkHb6xMR3hfEtJWyeLGehGF17tQq1TKAoXJ5w5qlbCa3fc/2DtzjYlkuZJLxgyc4dmQ0wPMajHwMWfBfhoDfv5Sur/LXXq2QyCRi6W2lAs6PzcMem9xqBB1W2G4xjjWMTbteKSNA0CJ91PFqFQhuHXWQiPGOb9gxCseeP30otvYSWL4cUA8UWqkw0AD7acCCIfyk/u9vxdbGcseplbLpZGK1AhPSsu3u+/jm7L6zmy/2xTurAUHnslSZjQGzL3ysVcoc2w+McLRr9956hn+SB3/ela43osxeepIdPCFluevTk8HjHddo5uw+g1BFrpA/qnLolmO7G0Jx5rS9k+c/Rx0WXG2XJyN2/TGCrMzCehA+1hWA1MKoPrQXc3wju8VFwSmCkBNvyNuhKGSfDuHn1Fu/vsr+T7+hVktSuaLXgWfR8VzndUosfGyvQZD5wiXBb1IEc3pNklGTWeHcDXz62FBkKPcAdqf881OhWMis8tHkLB3sxVH2p3YznFd4TtnT1cCR+pdPlYdf01+/O1ajLJcvjCoosY5HmrNzpfxNsySWpIpquU+fpPIUxu2uiLG+3QlAITfKCC2fBn5wp3SuADlRuidvD4/zeQjaHX8ezgsiyxbvNvjtD9fs57lvIWNOVeHNFAhNWYReTS0vrraOi1IZqcGnT7IcgbpTRCEj1YCwGuNA38qDzzg+KQ+XkMTIFaVbenLeUFTDJnbt8xAEPpLZg0f6mptCzanUkaZDIKih1TnAV+UTZnnxwF7PSbIE6F6VpKlIYndHRLhwn5DL5x9LMtodgC34SWldQn4ylxdv6OWFoVuEkEb5669D43cOGMLhn4/r2xAYSKxeWG4ATpNmGC4hT7/G5xZOmws5qSSBWncvF4pTEb++JvF9lfINsmURyrJUEu+DkONObvGzhaxU8YaeSLphOWZ97bDz83DwrnsyOdh16eHHvzbUHbGQzWSKYkU3LGLbtgWxv19iucIZf8KieKQbNkdhdQZ9NX0HYe06QC+1BBFst5A1WCvdOIvpPITXbuzd3IWmVGUxe+a8HhI9utP8abDrXW78eI5t47iykNm+pSHzXGJ26M9CPn++mymWxCPDJY57OQ0QDi1T25FQgP6cIgOdsYaMDvQA/vmlVDpzltL5XD45f2vOpo7W8tlEXPiIXycZhg3ovR7kd7vz4zvY1yTwiVkvi/lspqhAxMJ33PbrVGFVXc9VyhLvzQhgFhqZVXVXrMgVZeGAMlyaKOF31AlZ6C2trB1ae5lMOpNcaR1PCtuLQhxsbfSu0HA038ZA6a1h6KEcHsNBH2cnGxPS21YQek93U3MzK9raKhCybJcQejW9Ncv/wt7Nnx+LYCrPROCHX3Yk/nNBQz/gsYGadN9cSCbSmcPORlzYxjy8r7/Gh/WuUTBAx2u1xTyzClavTbln9Ndfoe9UxWwiLamWzfXn8uyytriqVHV0q5+usluLwpFVn4kfNCq6BV49QhAGvgnMAYvx8p6fVeHQrhWyOenWWYoltgDC1sMvsSFhP7iaGtwQCh9rhXxRklXD7eHheY2FeCxVVN33ccBaUVZajmnYJPiQOVxcsSC79M5oEcY8sxVx1Rnz8ODyg8fXqZvLqdS9Uy1XdD41hMzWIkfiwH0zLLzrDq7ioNuuyiVJ0TTLpkEPH8+rl7JxIVeZjS3Ppm5rkqJZtm251FviIuXQBL7XgQtRVM+hkWOxwI+ewcmrZavxClgNdd0w1pNCfIVDyHx0hvfCxH34fmJQEsvfzR/pFsWRRPwJUHQHnHchHtucFa6bKgqAE0I5i6tcuoD0xfznAEW0It8Q7cGnzZ/hgb07gcSVUS9PRjKHicwfz7GyBuirtAcUNz+jlyXp1kX9v4eRO4G7PtYWJkDq/hTb1A2XQGuzupA53ClK/KCrFx2Az2A4BGGfcvlKuEFh+7QoS6VkXEign8Tq1w/x4b2g88CapWRsIGTqte0WZSw6QsPexeEXnxInQcvhvNguvFqwm8nEY3P3cLIeDWFP9BMZWP7PQJCe4kMnn4zH4HD5LO8mJLc6z2s5uPnI2oNos08vxYhj3qMtimcxaOc3pnBKdh4oacgzL6rGYjwemz/vhvhkfQpzAtDjOdz9hLdTF9VSoSgWxIpSPlrkNWfkzRCRurDsAUD43/9n/dwlBJmxQS+eJo4GM+DszqGUuYBzrentlrkDPW4ofGk0eEdYL/zwNxDVBIShTzA7xaldLMXSmev2TGyIJb0tTw0idPlJuqcs2qcHIqM2/Nc3seXF3pdya+xMQ5jcRWvR8dSnwuODaQW2hbMgZJ6JUrULh+uJdPErJzsNsyQy8QFss5NzEIw+63FPWIARoC6veyNdsWxYT908+YQyGkC0mEYnR2TfI2TWD9y9idhcC5KzEHHJJOPLO5nM9rdfY6NePvq1+/AZxUePGgo3BpajmkrIHVl2FQKwR50QwKAfuneM4Z2B75jVQhw41kuQjma0vRahUy7vZDNn9OdRR+pfHvXuj79Q+RHhBiNlhjMoDpCtl2ciyF1Ydg1U4SGSW0ieejRkcKYUGVrffadaSCKh3pzhNq/v9Qpvbe5mMx+92VHH3NdPFasPQU7T1GoPuo4s8tu2giGgLzzz7RZFyg4ixlh+Rf4BWCyYl3PgHr+KLXd86kXkqJA42M3mPn+aHHk8XOUlGRUJkUayECntQzwTtjBWVcuuzyAvANkiwSNKl6PjYTi1QiQymULBsNOeFHNu3O8mt779Gh91LHfeA/UQ709g0m2vkkRY/Qn1g/WFCbQeMo/CRGChHzWxiG1USz144SsP3ItN3fuU7cUjDAkOpPVGHm4/wSDkKlF2nGkYO5MIU3BnVJv3iON1BogW9IeeWe7NVjwg/P7tU+/py2wPwsfZ29znLzNjgL1MpgfvCt74wIw/HXMZl2DMFqch/miZiLGxev8UQg/qEbzTZ5RAyiMb7+35OLP8ICFjkWBQOpfNHa2vAtV29DcaihIhXIn5yfSRVkYnIcuV8oWFYlPz8kJauo2sz99jm9f3HBuAAwOlbL/kxGbnmCs93vpxKbLM5fNH6wf0l9jowzL1eoT1rCglSSljwrYoS7Jqda8KOVHSyrLOvwX4XnSRTmSMObrLmE+IWYbp2m+ynIH5fEB9djkZpexxlG+816OPuZZjRBivqOxkM6ghMC11w21CLNM2LP6d4d+5G2TBIDvsTrVIEDrPI7/M3Z9MolyRF13mAdrDp8kxwH0Tc5ojDNndLCZXyeWKbpmWY2D3hPeYQMYirAeh59KgrbvENiGolniGQ2G/RakVFvGBIfZXEC8s+j4++kh9vpMrQGfGy9ZxdrVUyBd5fcUiDoZLcI8UrKNGjuUSB+gNBV6XKiQReROR2JPoWpozKPXlmYsIGYDUouOwzU2hu0Imn4/yKi9q+WKpkNuGfTaHXVctw6iX+VfIXbgBtiV9z3Yds6qUkCxdKaOXJCJvRySirb+G7KpShYGdygOOOsE4bMdiv3+a6i0Qa4WimM9JZenWdmy+sbOtKJiIuwKB2qjKc+xeem6rrqjINgOzDGK6Z8gEDvzg/RaiL88X8vli4ZwG72PjgH946z0zwct1zKgvAe/Utt3mYjqXzeDkQBdMfazyzGoZWkSwk+/xGksmk+Ci4HIKWof+Xu7zCQwoEU7shrukY4F33bsycA4SGAZEzGRRukB0K3oXsSPSRy0aRt16Ypajeg6bLX1bk7dxfjlh+Fif4a808NaFoihKD+Fvk2OBuQffrFcV/MJN9tCqlznkSgvWPOIsAp00V6zAF9uHTr0sTsZjPdHz9kRag00S+pc3bzftN9Ca46gbbsTHAsIf8LgjlGbDAGtWlCuGTSiDUDokZnXLJegv/wrDR3OnLz1RKPbDJjjEy9++/3hc+v2q8Pm/JDN5tA0m5HiU017BFxgIdTBOIDNIw/DRgZvrYsPdI8xzjCrM137I9YFw7Szii7ma2reXfv8yky6KaBvy/GNSwaKFMtaGjC1klywQO+QpDL//4HQfhghk2hqyD1+IlQ7YJF/DwN+L8xzGpvsmVZTk0sUTNyHHBKn7MOJu+Iyjpmq67TL4QQE95hEbT2xRhFcMXgzh3FmPIxr7Fz7l/7gS7z9kirIo3YeQlRijzQg86jV0mxCXIfaVR32nXpbFfA92zwCw0uFHFviRw5NsJnPobnDuTrFUOPrzX9/GxgbL3yJA3q5j2MTDYscj9LFWyGQwUWlASJ/DkTf5lbSBYbP69dcDupfny+BufJYg030WDV8Gvm3bBP4g8B07IgsHia3O5UzEgczm8rns9Z38z9/y4sWf/2cpNkZlsxv2CPPxZDTAIzBEXJ6sHAheRZFYvbV5/cq3MGivc+SzB/buH3elo453PDlOEP6ABeJcBz/+8h2bIPVACA3fxwfzEwmq54q3dm2SLwM/uAJfVMzytMyhXbsPwZ8cq0Un9HEMAvntFJx4FxR5+znbQiYz0WetKJfyIgq1KapuriWFLV7v7WJbUnr4JN63W5EXOMapOgDQIGzrFkHRVRclOiJBrnisB01O2FaUmd5yVEFhKBwKNes72QyQOMIrsQio6K63/tGHDPCYlZUWDZEobZYrKuTUCO/KWHM2loARnOEHTCfTQGNMHWlaT5EibGlVRdVQlaYbWlWu6F1+FL5EkQLTcPfOyO5EbOzKVidEVLnLUja3rVo2oRzNtSTE63LZVbmQyfN+YjY+pyhqhIULwc/0kbZWFGVRlOSSKAFxyyYk8C/5Uq5oFmnu3F8d6Uux8UMK+I6hT5tr+WxOkiuKZhj1nUIyg3zd7Wopl88e1Nd4U7UqL2QyiQwuOUkp5QEiAI8Q3SINuaKoFsryPnxZu94YQ8SE8y7Aq8mlfCGTySCvPeIfZg5533zm1FnPF7b1WiEfLdlcEcaDrJRx7KOKomzyrW1qhmHR0Dc1vetvnJ6MXU2EdOZCNK9aQjcIhRqKoohyA0d1YAFfezvFkqRWC/kiSJmiWMhLCopJ2yZuaBoaFAu9zUMxdafeeX/QmIqN5Sp48oHfWEN5DjQVRbkklcAor+s1Ufr6uFtETrMIgK7ihU16pBN9hl+4AX+GglkQeDahlzMHDfn2zTgCEZ196rfrSkVBsWa+H/4FvGSt1RArHY5IgAIVJGq0uoZL5AwMw7Rcx+brAV+a2trEsv72bA8LrvEDxPY9x6xzRHJRSlmUKmuS0rqULjreMbSPNipKlXKpkAeeOpZLeRwBleRbQ1NbDHCcjXOr59fTk2QMUR/iY1bRIoS2NR2mIH7aVRUUmQK6sKnohDYVXipKpGhGvSpLsoiKLMtlOWKcWLZh6PUWYeR4GiJxl0fabEwoqlq1NDlONWeUEDc4mVxVuyHyg3HeE1IEmmY5WscnbTiTSFbUJYR5Ni6EEIaDH7ZNKBigXq0ktWjYXOM3btPY4Qdd6QSB77wdn1UUCWLUWeL/WTFc6qM0NGXEJo7tOm7b6OBTIa4DMWbCkF/Tq3iYyME8CNiqlqEpiu569s4kemtoL3dDPYIsnfEpZ2CKHE/ALc1stxgBsAB7ZBC67ASe27bxqtmDn4fTz45paKpFUX6wWkgm0kcd1iyLt/THFwjKXFa0Fm1rmkXDDxNjZDsqulGdibq3MBjqSjWS8tBu3aZmNFpNnGuHOEQ0GMXRrCoViHYQx6xH4k7pIx3xrF3GbeBlo3pLHxua4Qbhl3FaJDLZZA/PxdCtxjTKS2d4Sc7/y6eSVDo/nuzlqgWAwKch28tmchXDdcwdsUfcSZi/oX5DrljB1ZRw3bwP7xQLbOvgl9h4ln1Td/v4fh+9qiiem7NRfO4BxhpgwitKucdahFaAxHPH2c0e2B2/cet61GfBf5kYT5w5RrdPzniz265W9G7UT577Gt3HPNq2IM+W7C8y04cd1t456nhvV1tBW3OZY1E/+PLTmJoohtHpY72mbiAI3R8MJA/1MPe9X8GHsA3NsHeLX8M7PXisiaobPi6NJeYUVbvtF7afv3WJbaxHkLqHDZ+iv3p8+2wLSpi/6D7WKory8L358OPTTCx3H7KNscTWjqTcvu13T1YriixmYxFApPLHI7hW5GXpy9yFbepVpeM3O+GHSaBFBu/Hcvtit1hRXzYghT8AXxQd/Kv27MscVJc1VNezabiXKM6stIIP8XHEzW5Rab0wMPwRoapquhvc/fRCc9SyLeq5gb+Rqiymb4KrifH8kVT3hWmvU777h28q1RYNPr3QTRS2Oix87Ib+xryykDwLrqbG0ulvVPTOxgsVI1J7nm277KW2EyZRPtLQezsvSjOncNfHsJw6Wv2lG8sQm/aRmRW8H4SJ7dGwvZ7IHL49/f/jiU2I4tXyRTEbf1G2KsTl8c0AHgvCWi5//vZgTH9SN6amm0B+mnrBvelh2H8agKWxH3B8Wduu3r49eLobV1R1lzLm7U68KFvlo1ziycQgwFj4ZfHArC+eBeOJudu6otPQf5FfIVxjNzLghtMgEPjhl5lNu1a4fmbqZzzYeB2USPNf8H8rFhzBH0xG6T/TwA/as/xA8/fBh4mxdFMIyH+vrljB1eTzFwddWG3ODCx1770V0vFlN3gfH8sDeUY39NtG9fbPlziyKeT7DiYFs9yBKXEyGU+cUTaeQfSPbZ3DcZvKtxdNSyEnFvoFvl6oVNprydUW896MJf54NGjIvKcvykP4shcdEolBcnmCx3r5lgRfZscTvovwv6oP4cZozJsA0V484j19mhpPhISFrG1dVrojgs0uX0AcjrHxbBn7PQTiw11l8ezJ/3k09OjX74wRxigjb8Y0rBSEzA/vyuLnwH8zIkHsyJs84eXUeOJdFwKuj9WLbjgi5Ezg4QECf2PctnuGJSDgarFwVOSGcO6iVFtjJhYb0030sgffPyphBswZD3zE5xjTxU0XOb7hCKndXEXTqmvJ2NiW+VsU0xsp9p+QAR7IGJfVCiQIDT4w/80oQrpYKS/8jX5jAFZQOCBuHAAAkG8AnQEqoAHkAD61VKRNJyS/oiOzPDvwFolN2WwqTUj5kDjqMoAFy/maiAPwAVB9jMcC6Tg/2Q9QPknxOkGXTvZWeH8R3yf8p+/nuM/qu6d/ufoU88r06/6TfPvQA85r1cP8l/6/St9QD/27/B6A/2Hb//u8lSJD9P3y8DC9T42UB/k3CFx+d5T+R19f3H7CfSc9Dz9yCm/94FEMcTaJsTy4ix9n8XzeuFAjfPd2mTl5s3nTvx91oYWAP77/+gPxvbK+L3tlCvR7GlKFn9gFO8qfAYRQ7M/d9K6eDIenhDtjlzY3bkeTVmorkK8DKom9cl7xKqrhRwBrwl//82uNgSUurrHi4ctUhRiWcUPyCyOx+QFtwAr6QsoyCwoF0W9El/cXG4lO6EVlN1GUJKrfLFcpVxFY/m3ZS/n8C/OkG6VxsAyfL1drlD/9+tPqJvJJN6PRG48/5Kdb3HtM3ROoPHQPxeNWORi7+wkSGG8xh2NQFNjmwyoOuynPQiMFnc0xJgqmBe6pviuNP0uvOQITYkeVzBmoo7Ld9plQajg6ozHYAjI0BOXxSYjt6TQI8cpi9rV+LZWNj0dGtcNzqjhdtg6C/ppWlgO0A6u0OnpD1sJGSPbzEdDJiBPi9+ix+vYLieKP98/Ru1yB2AWl6nYyRBJQ2cW2+8MI8/rtr/Gvm/aNcho5OxHVQIyj3BdAB+Zx0+JVHSZCSQ8r+WWm+1ESE6D3FJ6iMBrYBwYy7p8EfFAKCsDd5/I1wUPPvu4gD2+MHsByGVNxASg0ZKm40rtn90gMzEHuDzgXXk1s+S+6y7t4/3x7qlXw/v8S6XwwfnTeLZhLOZ31SMjTwqggDnL5gc9wYIMrBFbLuM09zfBPmDTKQWI8xDsM9FGas6mTFCI8u5uJl93NKRPqA8I4BrlmHdvn2XzaDA6BGJ4GQESxMfG/cnrW4cfJAUavFKe/NFflfV/+Z1jUzCxLta7Q+KIGwX94/7mxOvO41rGDUGFNYT+u+b1w94kW69LxhHUXykflT46kdLBwA2x4j+irKNP//BHCLeNvzNpmqqTUOnwjfDSTd/Q+zfIPcPYX1YYDzESZdHOKwOj+FBGpKh/c8W64hALFUbG9QqSCKL5vXCiiOJvRNJriSvFT53m2INkCOLAqkTRnlWkpYdPhG+RvkWKPFmY5nrCLoJ196dV88s5gk4Rvkb5EgAD+39CqIgmSHkrZFRW7hXWOJ5ldQgtCZ0eOHgrN819ewduKYPsI8FDJZCNcjqys/+uCubIjr36Kg6sJVJ/DVhFf/DaRGDqBR+So9e3IhNqwtXB0wsGg+MTYKdZHwy+kWLYXPRtXDnc85z8dpkiPb6Br1cJpXAB7Mk21VHhvrIgFoeSwN6ekcj9SE7MM3OQTCHopwDU2xuyDppZjGDUgyk9648xooaZCRemDJETTqOVnJGoTnXjEfQPBGUTQTvUAPMv84aR7eq8Da7cGKSXxicH711XhyFEVMkhlC3cWD10QdErPwdGFfRPQrhISrmXLAKVXSOHfEi0xl5ffYuVR0IhCLPP9+JMWdFiw2IF6sLvA0uxtXkUgXLsvt7wmYLhJnHGZY9T1dPwu+dxSQrIzatEfLMvu9bpZpZfvXMyNtOsd7Sojl2lIi5AB3Yy6iUa0yjhPXqeyY/oCSIn7qjOCip9sNo6lNR/zNwbz1IlmRkPOa1IAaenWcFws+SKWiJzKKfcJBil+G/V5aPj4xPpweNqCYFDsPKZGv0ISKsyhSEobaIZDxkz191wtAUVdoJsJbGwNOkhZZeOUn27yIX7qOM+8k9sFMsw8DL0jFWgOJ8E8EHPjB2POvF5YCKIEBrxvIiVll1QpoXZI2OddaOrBl2I0cRN17GbRd+lrJY4q7cwHVmOAY1X8dzS4IRlwlQXVNN+PBRZrJ1IqMNYUBE3kgULOsT/Ee8YvyzbnO5AjYoxNMwb/Kc7b2lbZBCYARu+mja895wFytu1nlWOa0BifgxIkmfgiWbsonB82DxIopY0wA4CPuQVKXQ7tQrDxSRBSMEFwMNLizN96VcIVe7KGIxEUVYaTSdNNIG3eyStZFqx09bMbUprVzRDlnjfL3sHJ0teboru+y3b7ou5UpZwUZ/GsxllhEZ5V59pLB/9Byt3/OCMGiIgJ0Q0ID1gmQ00l4gWFn90aPfOUBA+kSLWOXJLvoE7LSOuwtcEXjCuWdqgCxYFq7xuAKSEeLsZYVSVBzRRFPinO8JVYyZ9zplBo9aNq7TtkSkeznjvn1xoNZcpojdWT9QOHQC4OQFHBsSEBCGld0oBQU1ERYYNMxpe9mek5XK5JlXtw9gGv6bT7w+qCelhlDusPajfm8zZLWuUQT1RyqAMGFNS0+vI+8j5P1UkqXp2w9EYYOryhrRj+rybsx6e/reQiECozatWvhae2kWfcbai5auOnO7V5+sF64PWP/gPWiCeW2aXNabVV9BSqMlyBVtxqME/tBvTdnJo1MA7FlPm+acLE95o0wfYYvfbPSNM9RyR4jjfT8X1WIxUZhO6IQtKMrOrkanPS56ra61iTL8wta5yXVk+HkyQ45hmsrHnAEswUIIRVx8hOrboBm5AG2sQzit285RhISCYyOwI7shLpTNFH8CrbLldUMLjXMZpNJXkH45DuXCzdNnhXOu2/S1Ir2EZC0yyppQTThAG2OgUwm7GlTe3nM35jeTn7DrgUFB6OYAcRe49nKYKt/bF372Uuod2ASKHkWDbdOEOA3ZlWnW+Kcu0KgHY73iDkybmkuzF4Jh01jFhT7BpE8aHim/QeZNSxRdOOS1K7auNOheObAZHWl8WC7k3dFyFb8h7AVj+C72N0Ff3o47auEl+r3XCSfLYKSTsTwWLmC7trw/QieBh/b88pOjuBL4X3mL6NMSOsdjjT2Rdk8aPBBAlluOrVBZvL6SGs27g5RdUfT98WxactmS8EGZ0TUNMFkjY/sEMlUG2DxOXL+8ftAWd5JDQpD90w/L+eWBYL9sxhbFQ5/eu+lqBHTksap/mPF6Fz52OE5+y8CghsyC4xqOQ4dpW+Swjhu0vyNTvdqx3PyUBpo0RITfuld5NI3teWneAtfwGWL1MCoxEHCGlHe/79qETNOFrthdip2rWeVfZPwAye9R7dqg8lRhto9dkwDvTwRyhbBqqNRoOKoQSDHcX7/uANJ0F7LkoJsuIBi15IcNy6Y1vu7Sfzemzf9LPhvp1s0DNQ7DbI6x5ye5UGcCVHuyMGl6ajPIxyycYGIHTOAbJtt638eNwjezcFqTh1FLtF5BWAm5V1W3mhKrQHTZkAycngEHFi4WLe1Yaqz/LcfiZ55M2uQnQKLNPMD6TVkv60RHMjTv++72drN92Gf3rG0XjLqRxRgMBBKiXgBsY+cGw98QFGvN09uSwd5RNZtLAGSDeqZ5Kjv23FYwnHAORmV7UqKS+u1EHWwDFdyCa9Sdu/dIvMAiVFq2Aezu6wbaDxRWKI2ynDukryqWIDZ97IiXaKeXrUqTCwhrH3RinXPCT5PIxqvkvySQcUUIWME93gviAku6uEasN/yURde9SZw1PWiq/DqWpW9/WuAD1fsgrqtKLE5VGThkVG0V1iEQ28kPxQ8YYQZawE3lSC7aiiOPMoCfBXcsybGMjehna8kwOc/69fzjhPMEH6VxKiz2RuAkzeUzSMg0HKE/0Z/sOnkHOBpn5oZPGp3I6eIDc0Yyb5WtiCJYzEl5DG2eP97i6VMAmdQKmRwb9wwCC598I86GxSiIDg2MM8mQKb52ocUSVXChAZPZvMOMfLras8IdOakbrDefw4MYOZfji6aYFRQaF5AinJSQCjbXQ4dV4qQMI7nVosyGRdJsu2o9WUQDqOsYO3P5Fh9HLPQiSGwmeM/vZWUx/F5u3Tw9kdl/hFa0I5r8/exnlVxAAIZn2sXcXDXjWj0etY2ZnfUPRRurH68GYsj7LITbhcU8vujdPD/j05Sg90QYbwYjWJPBwdUcYpQUknzQHVLE+0lejg0Wlpay+tVO5C8MPJsFhiCeCN6/mYvqdtDFW2Dw66g3HJwzhVr42QXEBw8sPQqOiZmzwW1henCqFZ8W09VyeQ/TVyOpTcdYKRaFIgLDObS0MZ75f1cxs0Znft7QvPvWLdCxaAjHQUMTB5DbuKXalBWBcvjCpNIhQeZBJOF/qATIfANM9RnN0SHGhpzR9jkFPqLXjNz+ACwC3OINHDs6tZjMgW1Hz/FInrSo+MZmPpasJuHdU89XYoasuX44FEW8ltG1SW33QH8apq+hAMaaJJrsm7nwqEa2fOER/EnmVa6qDmJ8bGXg6Oxc1fQMEBh9cYCdj0Vo+9mQ069hLz8PbGpkdL84QM64pZULd7ISZxCNt/NW73nfh0RShib/bjJN5CfXKkKOY2vAT7rbnE6vT5iIa5Kdq9KQbmxErKaS0RahuRN4l10sous3uikIRrRAwVR9QQxkOAAZa9CI8NQ/IC60Q9THlKQUhN7SX9Z1RcTftkrSbCXLGEmSkWylKli+/KOB1jwNQv9ilCFNgOUKGE5fc63u2bVBAl+coGQZiT+QTt5riboCvBwXQRGaHTjtUtbw+I07q9xmhh1ZnqX/5XY/abnPhUBTNQRPk09ciuCeS5nxDcVNgSoHVVKoGu6m2UadrNIwej1Q6cBsgyvfo/I4gvSk7QMor34kfcsgtw0FtJAMkv6Dy1DqyuctBg9FXvYkcdyHe/BOGno8iF0KQoV1wjyqsmYiXffvX+ALpXGbzvq/7Wt/oPGVmnSldiGftyVn+TyA1F24GH4plutoI3yPQs9zl9brVCh6F+gNZ5SY3qA8HlFyyRr6sq5N4MjujZHphfZZreHqgEssg+3D0EpRySy+YcwQOejN9hL+Lu1ZO1XJ0TX0Mq/DWXthg6jNwB4SbUNG92UiGbSXFOFdx7EvqBRGx47n0y5sZR/4iaYZNoAYzzrTT1i49Y8UtvxHv5MgQy4x34M+r5j6EZBxvSUjM2LafwulhN1VF1eQNvZFZHjSZYPaiyYgwDWTgEKiwD8RymBr8J9KXhwazFDC/iKHv7cUz6eyjyy9I4N4s+pQtFUAsjZwVzKzJxZpxOq0r1TZH0lecmWuhoh5dD7Iv2HeYZLrlUdEx4S56Mczy5CXLEVwRlELd4lJWjOCkvL0pEkHvANUM7qluqvt93akF6w9v6UVIYDKl4R1bqXU8H4f16y26Zr8YAHqSK/LodpnTmrcQ2rr1vVhAIGRZz6Iy9KHPUQYajzNl/7yO8iDHJYHtWKENWUilpGRuAOpndqaNJXWeVn6XTujr5u6gUgZsrGLSAeB23jva5bODcAG6FIjYmsZCxaF9896wWeUXmBLk2+sb9zDeCZ755Tzpuxd3+ZO9QrIjw177f7AHRLOLDVKMw7x6QAmS5jgHGgogumi+qJ40xxSy9bwNWkHoaWIsGfz61c0oaX/1Dqr7RF+YD+BuWbGqto2y8k//3V/xna59G0kHIcsElNNPZtVUjUIaSrc464Pe6rdwMeFk6vHrKf+mNQWAz3UWrvntXp0lCiqxWLDIZXhy2TIZeqp62v0HywpEjgMlHDqWCyhf3dk4Awy0t4Mz1FvELkk8M/mKGfxoY+aVpc1GdEh1WdVE8TV67+oryOu6Y9TcHRwLh7Q/2tsSOArvYsRrLl+1oupROoadu1k//4ILAzu7ToKj1to1rEnwwy3i5NuArBZkVYZhA2/SKLnh8nONXbBAleCgEPPIGtDQSjGjX9Jz9iFL0tNfnEbe9gjRRwE3wbnTJn3eC1ON7pfqxhVEJpz36QR1Zx+Y4Nq0k3/dVzpkiUNsxzDHU2FYfzxz0bvIfHGmxZW1aBYClhI1FylYgiFxcb/Ons8JR9ucfIBp5j+IOcpYgQKbi6/z7gtu1AKxf42I6xAdh7I6uH4UjpRU61tYiZGaY3FNUuODzO9Dl2Eb1CF9PqYliu+TAqNkKAucnQQXt/r6+obBYUKyTNlkFaBidcaOCV1vuduAJRsys5NtJnt1X/7yxHceyvs+en5NYzcLt3a1DUD4w6uXqJ+9wx0WdzTGqg7duzLBwhJsGbV47/RVT+YhitnUaODSMleJAPCGw9h/ct0M5JK6kFTO5cD8WL9K1PYBVEI7Ufv+jiq0CpN4EggwNf51LpIQVZJYEwwfImsYOZS3pbECDQm1hR0V1XwYZIN0qdiyDy2ZusD5GLF0WkjVPakFlNtVjtcI1qWPGlmybIMXXMzarwqmK8LcWXJFsHOOGtGYJXQgR+LTfHtkXPPuNopeptuBN6/InG0PlDre1wzsT2LyGpflK6SuAxbYp2wxiHNE7IfsHscYxcce/0kAcNbRFUNnIzD1Fqw5wlNVIXX6Y/KLOLXVdiUhjsJZIJKqMxQMXu+6mYAxj5+Z0FW3hTX1zwdINBSfTMddpb27EFq5ZGAH1UySCIWElgCZ5h8o/JAPThFmn/Lb6OC8UJVwthG399QbuCCQ0Hklr9BzyahrOvn/D/AuI5eInx7Ejf9UcbSCLgu/H29ludb45Sg5shgbdMr7gnMZvVnYwoVpFwfxfx5wE4gfmIDN/9Jorf6SF4KaC/2YS5FtEzmmePwcypekv+QqUNCzZsVyNOR5t7Q/ykr6d3D522opsw8oAvVPEhrIsmB4aZbX+vMYUJJZ1zTom6YvD5CPNTQw+oxA/ewDRNff9DoucboRx/BgNasNiZDdIpJDZISU2iAKZB+k/l60SmOImXWmG4veON8DAMCOGgJ/pnq6spplYY3yohfeDfMrtW+SpcbwszN/C6jFQi9gVkHAUkWWrwjwY+EVeU9AaxsU7LAJ2d5/BFnB1af2FCNx7XcmPxkF/j+RPA6PRVXk+MZi8irDk3VWJ9zqhLKd8PwVQuqJBHYWMM2PtwdFlqppdUrwIIJGJP3Rees1OF2p5SzenxRfHuJMSaARt+7G2hOybr7l4vSXAxesEQdx9fhtFX6U7VNwQ9cKOAijt5z2D23K8v8bCeF3Hd+W8tzLxiyfiAibcvMP6cHtB8YiKH5uJ5RYo4A6EBcNJHGRor5SqTUJKLS6jpm/v9+3kVZVaRNgDGm9CLhPfTFmsCsLVv66nRIbffTzeJEwUIFT/nwNX5wjixU/REA1d08QuRHBzkzn0bZUN4HkUTrnQDfgqJCwlf28ICLlHK4aVGKUJajAnwOvjGaY1LsPxiKzwXWP0gOgzmYiTMxsDRhWf7bGToIAMJNuKxzyVd9LSJ07xGg/jLbkiwnm1l8gSTPTHkdtMX9LVEAAvzHFP4pNopFVvzB4UHznNWLY8Z3oXjufMbHNnhOO36l+YJ0SNHJashSbOQFwwii/wU0EYNlUHRpR2Xir38o7A0ehYTtIQXiLQDQPq0U1SDwWlNVBCXGgKXMqyQrz6tNv4OybY3Rr1pkuxbySTLe8t6LQiQ8vdyx3Qcq+3qkFrOtI+5VLVgpTSKu0JdPmi0umr9XolhKRBqZqYmkEtRHUnBAkeZLUoafxssdMdlJGQ2HwqSdqwBYgXJWswII/FrgBZ6NPwg7L/tYgAaNcD+n+M6hlF+VMLE4reWQjM7TkqSuPBH+VUdmoWYumfW/K4xW/pyNzQQNgD2rs74V81ewun5fsmxbO5QW/hiOMM62iXsKo+a7dadcujW1poON++XZ/hks/jo7SGzH7/nrxS01Vqk1TVGyB/e7p2FIy1q3r6FKOXzrojnuHIxer7NBDJ8+Iqdi+Y9ValNGQL6Pc3crKoXLANxqRIx+pU7jZKFMuW1IAJLt1eZBs1VZOoW0QoCCh/92SAAhQJsd4Xt4aZM8NkTWOmciVEOtwbq9tKzQTO/0DKNAhhMeV88VMtYGQHtjtKG1fOaM9kAEB95Y7tOSKT8oJUspJqL4ug+g1vPIwNaCyZDwmf0TSVgyfm/YHiATvhp9zzstOekqZwELH7FW9jXEMREkMQPKSsxQ5bpuOlj125X8Mj0mf18jKyeESxxKVOLcq/XW46SLhmO2dAA4xM4bxw6itwHm/gRnSx9eRB8+oSL1/Bdgylz0W4gBRMHznp1U9yxXMPpJy5Tjcvln0KGtQPVgWkHlGs6HJep5NcqHqMt5EK+mzFhE3VAlAHCe186lMRc3b3FO4OtcL8JBUatyeiTlssNrvtxu714nfeOLFfawF8TgYArC/4/4Zujrhi6RueLu1Eo+OO9FjgAxxqTtzlxWhvQt//xCT012HfbaYJTIVq4wWzJZBR7YykARHkXuu3X39Xnkf/vYIjSg4zEYqLS8ukV0jJU0tQuPhhQe7gN2cwajogQjCgH6CMnb7qgbSUxKMWBM38cUcdGMQbgnuPIR0CUKgwb6oxTkREadnR24YM12yiPrXLHddmMc6bwLkaUSUn2BTbeDPOxM0tR8ZgC0+2NJOL3/NiWZgB+z8c9fZS/VME8AAAAAEgQeLKoMDOyFt+I+PZRBT7VbPcI6ScxcQQygcGFRZPWxgmj4N31mNIgS/qQS6YKDp4Wfw554s4275dujXBHYOnmOzyko4J7lFdWFgh3bYkmXwWoY67NOo328boPu0xFhAqipcyivCF5zVsy4WkPsO4uAs4GZQToTrSq7jWSX7xJBcsi922+RZXAUwAmV8ejr000Tmxw8Niq57i84tb6jsKpLyJxLs+OfzBG9bmUXNCa8gaHP3/nPchfE6iQAvE5ekTejsuooXN3vg4q29GLYBpxN5KFkf1P96C9OKBZLD2BQzCKIjvQUhvn/mQAdD/SAmooIQXijvSLp2s17bnoW8cRX29ofdpp2DlTjwmSQ7c5PXv4UNr4y5d7sW/gkYHzZhMNOZIxRjZ4iVYCuSxk2sd9NMnfBuAAABN5OhG5x3hlqEaQ3XGg+vKUGUVfNHigsHwNcZSGF6w82T/BoIEoKJ0+xSX5qcP7wno6aZSGB5TxKgkx+CwCdSqWODlbgW8fPTFwneCTx6Wv38/Rr1rRQ+k/dMizjMkClHVZP67h8NscM/mOXrjZDdfGLWPwB8dWduJmn3MJPRdoH4i9O61I0p66yBEX+8w+yswP7cyM0o0I6fI+gBjyOEnDdldQTB9LJZONJzPcYkbmibjRsJs35TTNaZLRlSr1z+qxxtkFW7finkLN44saFlY78p1ZOXSX1hzeO3YCOM7tySGlFkaQuhOPQty/3r1ieu5P/SWn3DTE1LXmoime4ieysISp7Hd4GCcPyQOABBFGq19bY++g6JsBqYCKhreeAEppqv5Yr+KqelgBDnX4D2d/R6IdLogd2noWnBftwCp7evqDTyyiXz0lt+s/NsvczGI5muWOtmhK2KAAAAW2M0VGaZdiC0IKVDVH52Pciqw54tOnpZKQWu3H0ryctUmLn8x7BbO6xVFRKeDhoggoHlB+hyZ//jr6Hn8keaFYd8vKLavLd+5XniO6qMyzmBRHIJEJTsCZqwZZbzj9XCihWmSImGmEqYNfLxXzqzd6nC3mCgle3EC3nwKm2TqFnkz11HM3U3FLx2a1qzRzaszgaxBKlesbE1mXZ2FRdWXIb+MjeJUC/JUjfZbajOE6yeYFaQa4If+z8UNSR+EaTN4mkbDXuUQjK0CA/r8uNgcB7Mh38CH0PuOj09dMG4kOcLub5s2ZDQBf3iEiGYAAAVBBIwfhPwrwmYBWOizvLtDZkctO/Qx0fMeJD/BOA+lW/vCPsAAAAAapN//bd47CYJ65NDPYb7I56jcmfjhQc2CXtLHFwztEFy/t3XSgAAAAAAA";
  const ST = { lublin: ["zamek", "Zamek Lubelski", "Lublin"], swidnicki: ["sm1", "Śmigłowiec SM-1", "Świdnik"], hrubieszowski: ["cerkiewhr", "Cerkiew, 13 kopuł", "Hrubieszów"], zamosc: ["ratusz", "Ratusz", "Zamość"], zamojski: ["chrzaszcz", "Grający Chrząszcz", "Powiat zamojski"], chelmski: ["mis", "Chełmski Niedźwiadek", "Chełm"], krasnostawski: ["krupe", "Zamek w Krupem", "Krasnystaw"], tomaszowski: ["szumy", "Szumy na Tanwi", "Tomaszów Lubelski"], bilgorajski: ["sitarska", "Zagroda Sitarska", "Biłgoraj"], janowski: ["lasy", "Lasy Janowskie", "Janów Lubelski"], leczynski: ["zawieprz", "Ruiny Zawieprzyc", "Łęczna"], lubelski: ["wojciech", "Wieża Ariańska", "Powiat lubelski"], pulawski: ["sybilla", "Świątynia Sybilli", "Puławy"], lubartowski: ["kozlowka", "Pałac w Kozłówce", "Lubartów"], opolski: ["ufo", "UFO w Emilcinie", "Opole Lubelskie"], krasnicki: ["kraszsyn", "Synagogi w Kraśniku", "Kraśnik"] };
  if (!STEMPLE) for (const k in ST) delete ST[k];
  const RD = { mis: MISF.map((q) => [q[0] === "K" ? "#4a2f1a" : q[0] === "D" ? "#a5794f" : 0, q[1]]), lasy: [["#5f9a62", "M-4 118q34-16 66-8t62-4v40H-4z"], ["#2f5a34", "M22 122v-14H6l10-18H9l9-17h-5L26 48l13 25h-5l9 17h-7l10 18H30v14z"], ["#4f7d45", "M56 116v-16H36l13-22h-8l11-21h-6L60 26l14 31h-6l11 21h-8l13 22H64v16z"], ["#2f5a34", "M92 122v-14H76l10-18h-7l9-17h-5L96 48l13 25h-5l9 17h-7l10 18h-16v14z"], [0, "M46 146q22-8 12-16t8-14l6 1q-10 6 0 13t-8 16z"], ["#5b3a1e", "M84 140v-9l-3-5q-4 0-5-3l5-2v-6l2 4l2-4v6l4 5h11l3 3v11h-2.500v-8h-10v8z"]] };
  let nst = 0;
  const pelny = (g) => g.m.every((m) => ma(kl(g, m))), dzienst = (g) => g.m.map((m) => Z[kl(g, m)][0]).sort().pop();
  const stempel = (g) => {
    const [k, a, b] = ST[g.id], ok = pelny(g), i = "st" + ++nst, c = ok ? "#24487a" : "#a5a08a", tlo = ok ? "#f3ecdc" : "#e9e4d5", r2 = (q, w) => '<circle cx="525" cy="525" r="'.concat(q, '" fill="none" stroke="').concat(c, '" stroke-width="').concat(w, '"/>'), na = (s, h) => '<text fill="'.concat(c, '" font-size="').concat(s.length > 17 ? 80 : 90, '" text-anchor="middle"><textPath href="#').concat(h).concat(i, '" xlink:href="#').concat(h).concat(i, '" startOffset="50%">').concat(esc(s), "</textPath></text>");
    const rys2 = k === "sm1" ? '<image href="'.concat(SMI, '" xlink:href="').concat(SMI, '" x="253" y="338" width="624" height="342"').concat(ok ? "" : ' opacity=".4" style="filter:grayscale(1)"', '/><path d="M860 525A335 335 0 1 1 827 380" fill="none" stroke="').concat(c, '" stroke-width="9"/><path d="M842 525A317 317 0 1 1 811 388" fill="none" stroke="').concat(c, '" stroke-width="5"/>') : r2(335, 9) + r2(317, 5) + '<g clip-path="url(#c'.concat(i, ')"><g transform="translate(345 233) scale(3)">').concat((RD[k] || RY[k]).filter((q) => !/^M0 0h120v|^M0 0H120V/.test(q[1])).map(([f, d]) => {
      const h = f === 0 ? [255, 255, 255] : [1, 3, 5].map((n) => parseInt(f.substr(n, 2), 16)), L = (0.3 * h[0] + 0.59 * h[1] + 0.11 * h[2]) / 255;
      return '<path d="'.concat(d, '" fill="').concat(ok && L < 0.4 ? c : tlo, '" stroke="').concat(c, '" stroke-width="1.100" stroke-linejoin="round"/>') + (ok && L >= 0.4 && L < 0.62 ? '<path d="'.concat(d, '" fill="url(#h').concat(i, ')"/>') : "");
    }).join(""), "</g></g>");
    return '<svg class="stp" viewBox="28 28 994 994" role="img" aria-label="'.concat(esc(t().st), ": ").concat(esc(b), '"><defs><pattern id="h').concat(i, '" width="2.600" height="2.600" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v2.600" stroke="').concat(c, '" stroke-width="1.100"/></pattern><clipPath id="c').concat(i, '"><circle cx="525" cy="525" r="312"/></clipPath><path id="g').concat(i, '" d="M162 525a363 363 0 0 1 726 0"/><path id="d').concat(i, '" d="M101 525a424 424 0 0 0 848 0"/></defs>').concat(r2(480, 12)).concat(r2(455, 12)).concat(rys2).concat(na(a, "g")).concat(na(b, "d")).concat(ok ? '<text x="525" y="782" font-size="60" text-anchor="middle" fill="'.concat(c, '">').concat(dzienst(g).split("-").reverse().join("."), "</text>") : "", "</svg>");
  };
  let otw = "", info = "";
  const wsz = {}, brk = {};
  const ile = (k) => k.m.filter((m) => ma(kl(k, m))).length;
  const guz = (k) => {
    const l = t(), s = stan(k);
    return '<div class="kog">'.concat(s < 2 ? '<button type="button" data-kt="'.concat(k, '">').concat(l.tu, "</button>") : "").concat(s < 1 ? '<button type="button" class="kob2" data-kb="'.concat(k, '">').concat(l.by, "</button>") : '<button type="button" class="kob2" data-kc="'.concat(k, '">').concat(l.co, "</button>"), "</div>");
  };
  const ADR = { "Koziołek Onufry": "pl. Łokietka 1 (ratusz)", "Koziołek Kazik": "Bramowa (przy Bramie Krakowskiej)", "Koziołek Staś": "Staszica 11 (USK nr 1)", "Koziołek LuCeK": "Grottgera 2 (LCK)", "Koziołek Vetek": "Szmaragdowa 4a (klinika weterynaryjna)", "Koziołek Światłowid": "Grodzka 14", "Koziołek Marianna": "Staszica 16 (USK nr 1)", "Koziołek Łukasz": "Jezuicka 17 (Teatr Stary)", "Koziołek Maciej": "Staszica 3a (Pałac Potockich)", "Koziołki Janek i Jurek": "al. Racławickie 23 (szpital wojskowy)", "Koziołek Jan": "Krakowskie Przedmieście 6", "Koziołek Stach": "Nadbystrzycka 40", "Koziołek Marian": "Bramowa 2", "Koziołek Felicja": "Jezuicka 11", "Koziołek Wiktoria": "Narutowicza 6", "Koziołek Kryspin": "Królewska 10", "Koziołek Mikołaj": "Archidiakońska 5", "Koziołek Jadzia": "pl. Rybny", "Koziołek Tereska": "Złota 4", "Koziołek Jędrek": "Zamkowa 9", "Koziołek Lesław": "Grodzka 11 / pl. Po Farze", "Koziołek Czesio": "Kowalska 3", "Koziołek Esterka": "Furmańska 1", "Koziołek Lutek": "pl. Łokietka 3" };
  const FIG = { "koziolek-jan": ["", "Kupiec w surducie i binoklach, czyta „Lalkę”. Przypomina Jana Mincla, którego sklep w tej kamienicy podsunął Prusowi pomysł do powieści.", "A merchant in a frock coat and pince-nez, reading “The Doll”. He recalls Jan Mincel, whose shop in this house gave Prus an idea for the novel."], "koziolek-onufry": ["", "Pilnuje placu przed ratuszem. Stąd blisko do Bramy Krakowskiej i na Stare Miasto.", "He keeps watch by the town hall, a short walk from the Kraków Gate and the Old Town."], "koziolek-kazik": ["", "Imię ma po królu Kazimierzu Wielkim, a w kopytkach poziomicę. Sprawdza, czy Brama Krakowska stoi prosto, bo jest lekko przechylona.", "Named after King Casimir the Great, he holds a spirit level to check the Kraków Gate, which leans slightly."], "koziolek-stas": ["", "Lekarz. Przypomina, że przy ulicy Staszica działa najstarszy lubelski szpital kliniczny.", "A doctor. He recalls that Staszica Street is home to the oldest clinical hospital in Lublin."], "koziolek-marianna": ["", "Szarytka. Siostry od ponad 200 lat są związane z lubelskim szpitalem.", "A Grey Sister. The sisters have been linked with the Lublin hospital for over 200 years."], "koziolek-maciej": ["", "Stoi przy Pałacu Potockich i symbolizuje zabytkową architekturę miasta. W Lublinie jest od 14 marca 2024 roku.", "He stands by the Potocki Palace and stands for the city’s historic architecture. In Lublin since 14 March 2024."], "koziolek-lucek": ["", "Zapracowany człowiek interesu. Czyta pocztę i pije kawę w Lubelskim Centrum Konferencyjnym.", "A busy businessman. He reads his mail over a coffee at the Lublin Conference Centre."], "koziolek-vetek": ["", "Weterynarz. Przypomina, jak ważna jest opieka nad zwierzętami.", "A vet. He reminds us how important it is to care for animals."], "koziolek-swiatlowid": ["", "Trzyma światłowód. Upamiętnia udział Lublina w rozwoju tej technologii.", "He holds an optical fibre and marks Lublin’s part in developing this technology."], "koziolek-lukasz": ["", "Imię ma po Łukaszu Rodakiewiczu, architekcie, który zbudował lubelski Teatr Stary.", "Named after Łukasz Rodakiewicz, the architect who built the Old Theatre in Lublin."], "koziolki-janek-i-jurek": ["", "Dwaj koledzy z noszami przed szpitalem wojskowym. Przypominają młodych ludzi, którzy walczyli o swoje miasto.", "Two friends with a stretcher outside the military hospital. They recall the young people who fought for their city."], "koziolek-stach": ["", "Stoi przy Politechnice Lubelskiej. Upamiętnia Stanisława Podkowę, pierwszego rektora, i konstruktora Stanisława Matyaszewskiego.", "He stands by the Lublin University of Technology and honours Stanisław Podkowa, its first rector, and the engineer Stanisław Matyaszewski."], "koziolek-marian": ["", "Czeka tuż przy Bramie Krakowskiej, u wejścia na Stare Miasto.", "He waits right by the Kraków Gate, at the entrance to the Old Town."], "koziolek-stefan": ["", "Jeden z lubelskich koziołków. Jego historię jeszcze sprawdzamy.", "One of the Lublin goats. We are still checking his story."], "koziolek-wladek": ["", "Jeden z lubelskich koziołków. Jego historię jeszcze sprawdzamy.", "One of the Lublin goats. We are still checking his story."], "koziolek-w-jeansach": ["", "Poznasz go po dżinsach.", "You will know him by his jeans."], "koziolek-z-gitara": ["", "Gra na gitarze. Może akurat trafisz na koncert.", "He plays the guitar. You may just catch a concert."], "wodopoj-koziolek": ["", "Koziołek przy wodopoju.", "A goat by the drinking place."], "koziolek-felicja": ["", "Trzyma kamień szczęścia. Ma odczarować słynny lubelski kamień nieszczęścia.", "She holds the stone of luck, meant to undo the spell of Lublin’s famous stone of misfortune."], "koziolek-wiktoria": ["", "Jej imię znaczy zwycięstwo i właśnie zwycięstwo symbolizuje na Szlaku Legend.", "Her name means victory, and that is what she stands for on the Trail of Legends."], "koziolek-kryspin": ["", "Obrońca miejskich murów. Na Szlaku Legend pilnuje dawnych granic miasta.", "The defender of the city walls. On the Trail of Legends he guards the old edge of town."], "koziolek-mikolaj": ["", "Według legendy to malarz z Krakowa, który miał namalować herb. Zamiast godnego znaku przywiózł kozła objadającego się winogronami.", "Legend says he was a Kraków painter asked to paint the coat of arms. He delivered a billy goat feasting on grapes."], "koziolek-jadzia": ["", "Mieszczka z patelnią naleśników. Według legendy to od jej smażenia zaczął się wielki pożar Lublina.", "A townswoman with a pan of pancakes. Legend says her frying started the great fire of Lublin."], "koziolek-tereska": ["", "Piękna złotniczanka z legendy. Stoi oczywiście przy ulicy Złotej.", "The beautiful goldsmith’s girl from the legend. She stands, of course, on Złota (Golden) Street."], "koziolek-jedrek": ["", "Malarz. Opowiada o freskach w Kaplicy Trójcy Świętej na lubelskim zamku.", "A painter. He tells the story of the frescoes in the Holy Trinity Chapel at Lublin Castle."], "koziolek-leslaw": ["", "Śpi na schodach przy placu Po Farze. Śni jak książę z legendy, któremu we śnie ukazał się Michał Archanioł.", "He sleeps on the steps by Po Farze Square, dreaming like the prince of legend to whom the Archangel Michael appeared."], "koziolek-czesio": ["", "Rybak, który złowił szczupaka i lina. Według legendy od tych dwóch ryb Lublin wziął swoją nazwę.", "A fisherman who caught a pike (szczupak) and a tench (lin). Legend says the two fish gave Lublin its name."], "koziolek-esterka": ["", "Według legendy przyjęła niespodziewanie króla Kazimierza Wielkiego. Miała tylko mąkę, cebulę i mak, i tak powstał cebularz.", "Legend says she had to feed King Casimir the Great with only flour, onion and poppy seeds. That is how the cebularz was born."], "koziolek-lutek": ["", "Zegarmistrz z legendy, pan Lutowski, który miał zrobić zegar na Bramie Krakowskiej.", "The clockmaker of legend, Mr Lutowski, said to have made the clock on the Kraków Gate."] };
  const TF = [{ pi: ["Pieczątki Lublina", "Pieczątki Chełma"], se: ["Seria: Koziołki", "Seria: Niedźwiadki"], ad: "Adres", ws: "Współrzędne", prw: "Prowadź", mo: "Moje zdjęcia", do: "Dodaj zdjęcie", zo: "Zdjęcia są tylko w tym telefonie.", bl: "Nie udało się zapisać zdjęcia.", ok: "Zdjęcie zapisane.", za: "Zamknij", us: "Usuń", na: "Na pewno usunąć?", duz: "Powiększ zdjęcie", od: "Dodawanie zdjęć do kart włączone.", wy: "Dodawanie zdjęć do kart wyłączone." }, { pi: ["Stamps of Lublin", "Stamps of Chełm"], se: ["Series: Little goats", "Series: Little bears"], ad: "Address", ws: "Coordinates", prw: "Directions", mo: "My photos", do: "Add a photo", zo: "Photos stay only on this phone.", bl: "The photo could not be saved.", ok: "Photo saved.", za: "Close", us: "Delete", na: "Really delete?", duz: "Enlarge photo", od: "Adding photos to cards is on.", wy: "Adding photos to cards is off." }], tf = () => TF[en()];
  let fotOt = false, foInfo = "";
  const foWl = () => {
    try {
      return localStorage.getItem("pnw-foto") === "1";
    } catch (e) {
      return false;
    }
  }, FK = (k) => "fig:" + k;
  const zdjecia = (k) => {
    const L = FOTY.daj(FK(k)), l = tf();
    return foWl() || L.length ? '<details class="foz"'.concat(fotOt ? " open" : "", "><summary>").concat(l.mo).concat(L.length ? " (" + L.length + ")" : "", '</summary><div class="fom">').concat(L.map((z, i) => '<button type="button" data-fo="'.concat(esc(z.id), '" data-fk="').concat(k, '" aria-label="').concat(l.duz, " ").concat(i + 1, '"><img src="').concat(z.d, '" alt=""></button>')).join("")).concat(foWl() ? '<label class="fod"><span>+</span>'.concat(l.do, '<input type="file" accept="image/*" multiple data-fd="').concat(k, '"></label>') : "", '</div><p role="status">').concat(esc(foInfo), "</p><small>").concat(l.zo, "</small></details>") : "";
  };
  const rysFig = (k, s) => {
    let q = FIG[ZNA[k][1][0]][0];
    if (s !== 2) q = q.replace(/(fill|stroke)="#([0-9a-f]{6})"/g, (z, a, h) => h === "2f1d0e" ? s ? z : a + '="#a5a08a"' : a === "stroke" ? s ? z : 'stroke="#a5a08a"' : 'fill="' + (s ? "#fffdf6" : "#e4e0d0") + '"');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="9 20 342 418" aria-hidden="true">' + q + "</svg>";
  };
  const figura = (k) => {
    const [g, m] = ZNA[k], l = t(), f = tf(), n = en(), x = g.fig ? 1 : 0, F = FIG[m[0]], a = ADR[m[1]];
    return '<div class="kod kaf" id="kod" tabindex="-1"><div class="fkr"><h4>'.concat(f.pi[x], '</h4><p class="kas">').concat(f.se[x], '</p><div class="kag"><div class="kor">').concat(svg(k, stan(k) || 2, 1), "</div><p>").concat(F ? F[1 + n] : m[4][n], "</p></div><h3>").concat(esc(m[1]), "</h3><dl>").concat(a ? "<div><dt>".concat(f.ad, "</dt><dd>").concat(esc(a), ", Lublin</dd></div>") : "", "<div><dt>").concat(f.ws, "</dt><dd>").concat(m[3], ", ").concat(m[2], '</dd></div></dl><div class="kog"><button type="button" data-km="').concat(k, '">').concat(l.ma, '</button><a class="kob2" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&amp;destination=').concat(m[3], ",").concat(m[2], '">').concat(f.prw, "</a></div>").concat(guz(k), '<p class="koi2" role="status">').concat(esc(info), "</p>").concat(zdjecia(k), "<small>").concat(l.pr, "</small></div></div>");
  };
  const karta = (k) => {
    if (ZNA[k][0].koz) return figura(k);
    const [g, m] = ZNA[k], l = t();
    return '<div class="kod" id="kod" tabindex="-1"><div class="kor">'.concat(svg(k, stan(k) || 2, 1), "</div><div><h4>").concat(esc(m[1]), "</h4><p>").concat(m[4][en()], "</p>").concat(guz(k), '<button type="button" class="kob2" data-km="').concat(k, '">').concat(l.ma, '</button><p class="koi2" role="status">').concat(esc(info), "</p><small>").concat(l.pr, "</small></div></div>");
  };
  let tr = "oko";
  const roz = {};
  const swoje = () => {
    const c = P.S().miasto, m = window.PLANM ? PLANM.dla(c) : "";
    const L = KO.filter((k) => !k.koz);
    return L.filter((k) => k.mi === c).concat(L.filter((k) => m && k.mp === m)).slice(0, 1);
  };
  const rozd = (k, L) => {
    const l = t(), n = en(), a = ile(k), d = k.pr.find((p) => p > a);
    return '<div class="kok">'.concat(k.mz ? '<p class="mzb">★ '.concat(n ? "Gems of the Lublin region" : "Perły Lubelszczyzny", "</p>") : "", '<div class="koh"><h3>').concat(k.n[n], "</h3><b>").concat(l.il(a, k.m.length), "</b></div><p>").concat(k.o[n], '</p><div class="kop"><i style="width:').concat(a / k.m.length * 100, '%"></i></div><p><small>').concat(ST[k.id] ? pelny(k) ? l.sp : l.ds(k.m.length - a) : d ? l.po(d - a) : l.ko, "</small></p>").concat(k.koz ? '<div class="kof"><button type="button" class="kob2" data-kf="'.concat(k.id, '" aria-pressed="').concat(!!brk[k.id], '">').concat(n ? "Only missing" : "Tylko brakujące", '</button><button type="button" class="kob2" data-szm="').concat(k.mp || "lu", '">').concat(l.ma, "</button></div>") : "", '<div class="kos2">').concat(L.map((m) => {
      const x = kl(k, m), s = stan(x);
      return '<button type="button" data-kz="'.concat(x, '" aria-expanded="').concat(otw === x, '">').concat(svg(x, s), "<span>").concat(esc(m[1].replace(/^(Koziołek|Miś) /, "")).replace(/(Gardzieni|wąsko|podcie|Kluczko)(?=cach|torowa|niami|wice)/, "$1&shy;"), "</span>").concat(s === 1 ? "<small>".concat(l.kn, "</small>") : "", "</button>");
    }).join(""), "</div>").concat(otw && ZNA[otw][0] === k ? karta(otw) : "").concat(ST[k.id] ? stempel(k) : "").concat(k.koz && k.m.length > 8 ? '<button type="button" class="kob2" data-kw="'.concat(k.id, '">').concat(wsz[k.id] ? l.mn : l.ws + " (" + k.m.length + ")", "</button>") : "", "</div>");
  };
  const wn = (k) => en() ? k.n[1].replace(/^Gems of (the )?/, "").replace(/^./, (x) => x.toUpperCase()) : k.n[0].replace("Perły powiatu", "Powiat").replace(/kiego$/, "ki").replace("Perły Lublina", "Lublin").replace("Perły Zamościa", "Zamość").replace("Perły Chełma i powiatu", "Chełm i powiat");
  const wiersz = (k) => '<button type="button" class="kor1" data-ks="'.concat(k.id, '" aria-expanded="').concat(!!roz[k.id], '"><span>').concat(wn(k), "</span><b>").concat(t().il(ile(k), k.m.length), ' <i aria-hidden="true">').concat(roz[k.id] ? "−" : "›", "</i></b></button>").concat(roz[k.id] ? rozd(k, k.m) : "");
  const rys = () => {
    const E = $("kolk"), F = $("figu");
    if (!E || !F) return;
    const l = t(), n = en(), MZ = KO.filter((k) => !k.koz), S = swoje(), C = P.C(), od = (k) => Math.hypot((k.m[0][2] - C.lon) * 0.63, k.m[0][3] - C.lat);
    const inne = tr === "oko" ? MZ.filter((k) => S.indexOf(k) < 0).sort((a, b) => od(a) - od(b)).slice(0, 5) : MZ;
    E.innerHTML = '<div class="wrap"><p>'.concat(l.s).concat(ST.lublin ? l.ss : "", "</p>").concat(tr === "oko" ? S.map((k) => rozd(k, k.m)).join("") + "<h2>".concat(n ? "Nearby counties" : "Powiaty obok", "</h2>") : "").concat(inne.map(wiersz).join(""), "</div>");
    const c = P.S().miasto, FI = KO.filter((k) => k.koz).sort((a, b) => (b.mi === c) - (a.mi === c));
    F.innerHTML = '<div class="wrap"><p>'.concat(n ? "Little figures from town streets. Find them, stamp them and keep them here." : "Małe figurki z ulic miast. Znajdźcie je, przybijcie i miejcie tutaj.", "</p>").concat(FI.map((k) => {
      let L = k.m;
      if (brk[k.id]) L = L.filter((m) => stan(kl(k, m)) !== 2);
      if (!wsz[k.id]) L = L.slice(0, k.mi === c ? 8 : 4);
      if (otw && ZNA[otw][0] === k && L.indexOf(ZNA[otw][1]) < 0) L = L.concat([ZNA[otw][1]]);
      return rozd(k, L);
    }).join(""), "</div>");
  };
  const O = document.createElement("div");
  O.id = "kob";
  O.hidden = true;
  O.setAttribute("role", "status");
  document.body.appendChild(O);
  let zeg = 0;
  const zam = () => {
    clearTimeout(zeg);
    O.hidden = true;
    O.innerHTML = "";
  };
  O.onclick = (e) => {
    const b = e.target.closest("[data-kk]");
    if (!b) return zam();
    e.stopPropagation();
    clearTimeout(zeg);
    const x = $("kobs");
    sprawdz(b.dataset.kk, (s) => {
      if (x) x.textContent = s;
      clearTimeout(zeg);
      zeg = setTimeout(zam, s === t().cz ? 15e3 : 6e3);
    });
  };
  const LG = '<div class="kol2" aria-hidden="true"><svg viewBox="-290 -290 580 580"><use href="#emb" xlink:href="#emb"/></svg><img alt="" src="' + document.querySelector("#dok img").src + '"></div>';
  const przybij = (k, z, wyp) => {
    const s = stan(k);
    if (s === 2 || s === 1 && !z) return;
    const d = /* @__PURE__ */ new Date();
    DZWIEK.gra("pieczatka");
    Z[k] = ["".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0")), z];
    zap();
    info = "";
    const [g, m] = ZNA[k], l = t(), a = ile(g);
    O.innerHTML = '<div class="kow">'.concat(svg(k, z ? 2 : 1, 1), "</div><b>").concat(esc(m[1]), "</b><span>").concat(a === g.m.length ? ST[g.id] ? l.sp : l.ko : l.no, " ").concat(l.il(a, g.m.length), "</span>").concat(a === g.m.length && ST[g.id] ? '<div class="kow kst">'.concat(stempel(g), "</div>") : "").concat(z || !wyp ? "" : '<button type="button" data-kk="'.concat(k, '">').concat(l.tu, '</button><span id="kobs">').concat(l.kr, "</span>")).concat(LG);
    O.hidden = false;
    clearTimeout(zeg);
    zeg = setTimeout(zam, z || !wyp ? 4200 : 8e3);
    po();
  };
  const po = () => {
    rys();
    if (window.PLANM.odswiez) window.PLANM.odswiez();
  }, powiedz = (s, k) => {
    info = s;
    otw = otw || k;
    rys();
    const x = $("koi3");
    if (x) x.textContent = s;
  };
  const sprawdz = (k, mow, czy) => {
    const l = t(), powie = mow || ((s) => powiedz(s, k));
    if (!navigator.geolocation) return powie(l.ni);
    powie(l.cz);
    navigator.geolocation.getCurrentPosition((p) => {
      const [g, m] = ZNA[k], c = p.coords, o = Math.hypot((c.longitude - m[2]) * Math.cos(m[3] / 57.3), c.latitude - m[3]) * 111320, b = Math.min(100, c.accuracy || 0);
      const zs = m[5] || g.zas;
      if (o - b <= zs) {
        if (czy && !czy()) return;
        if (!mow) powiedz("", k);
        przybij(k, 1);
      } else powie(l.da(Math.max(10, Math.round((o - b - zs) / 10) * 10)));
    }, () => powie(l.ni), { enableHighAccuracy: true, timeout: 12e3, maximumAge: 1e4 });
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-kt],[data-kb],[data-kc],[data-km],[data-kz],[data-kw],[data-kf],[data-ks]");
    if (!b) return;
    const d = b.dataset, k = d.kt || d.kb || d.kc || d.km || d.kz;
    if (k && !Object.prototype.hasOwnProperty.call(ZNA, k)) return;
    if (d.kt) sprawdz(k);
    else if (d.kb) przybij(k, 0);
    else if (d.kc) {
      delete Z[k];
      info = "";
      zap();
      po();
    } else if (d.km) {
      const m = ZNA[k][1];
      window.PLANM.miejsce(ZNA[k][0].mp || "lu", m[3], m[2], m[1]);
    } else if (d.kw || d.kf || d.ks) {
      const w = d.kw ? "kw" : d.kf ? "kf" : "ks", i = d[w], G = w === "kw" ? wsz : w === "kf" ? brk : roz;
      G[i] = !G[i];
      rys();
      const x = document.querySelector("[data-".concat(w, '="').concat(i, '"]'));
      if (x) x.focus({ preventScroll: true });
    } else if (d.kz) {
      otw = otw === k ? "" : k;
      info = foInfo = "";
      fotOt = false;
      rys();
      const x = $("kod");
      if (x) x.scrollIntoView({ block: "nearest" });
    }
  });
  const FO = document.createElement("div");
  FO.id = "fov";
  FO.hidden = true;
  FO.setAttribute("role", "dialog");
  FO.setAttribute("aria-modal", "true");
  document.body.appendChild(FO);
  let foW = null;
  const foZ = () => {
    if (FO.hidden) return;
    FO.hidden = true;
    FO.innerHTML = "";
    const k = foW && document.querySelector('[data-fo="' + foW[1] + '"]');
    foW = null;
    if (k) k.focus();
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-fo]");
    if (!b) return;
    const k = b.dataset.fk, z = FOTY.daj(FK(k)).find((q) => q.id === b.dataset.fo), l = tf();
    if (!z) return;
    foW = [k, z.id];
    FO.setAttribute("aria-label", l.mo);
    FO.innerHTML = '<img src="'.concat(z.d, '" alt="').concat(esc(ZNA[k][1][1]), '"><div><button type="button" data-foz>').concat(l.za, '</button><button type="button" class="kob2" data-fou>').concat(l.us, "</button></div>");
    FO.hidden = false;
    FO.querySelector("[data-foz]").focus();
  });
  FO.onclick = (e) => {
    const u = e.target.closest("[data-fou]");
    if (!u) return foZ();
    if (u.dataset.fou !== "1") {
      u.dataset.fou = "1";
      u.textContent = tf().na;
      return;
    }
    FOTY.usun(FK(foW[0]), foW[1]);
    foZ();
    rys();
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") foZ();
  });
  document.addEventListener("toggle", (e) => {
    if (e.target.classList && e.target.classList.contains("foz")) fotOt = e.target.open;
  }, true);
  document.addEventListener("change", (e) => {
    const i = e.target;
    if (!i.dataset || !i.dataset.fd) return;
    const k = i.dataset.fd, P2 = [...i.files].slice(0, 10);
    fotOt = true;
    FOTY.gotowe.then(() => P2.reduce((p, f) => p.then((w) => FOTY.dodaj(FK(k), f).then((o) => w && o, () => false)), Promise.resolve(true))).then((w) => {
      foInfo = w ? tf().ok : tf().bl;
      rys();
    });
  });
  const foPrz = (w) => {
    try {
      localStorage.setItem("pnw-foto", w ? "1" : "0");
    } catch (e) {
    }
    rys();
    O.innerHTML = "<b>".concat(w ? tf().od : tf().wy, "</b>").concat(LG);
    O.hidden = false;
    clearTimeout(zeg);
    zeg = setTimeout(zam, 3500);
  };
  let foS = 0, foT = 0;
  document.addEventListener("pointerup", (e) => {
    const h = e.target.closest && e.target.closest("h2");
    if (!h || !/^(Skąd ten pomysł|Where the idea came from)/.test(h.textContent)) return;
    foS = e.timeStamp - foT < 900 ? foS + 1 : 1;
    foT = e.timeStamp;
    if (foS === 5) {
      foS = 0;
      setTimeout(() => foPrz(!foWl()), 400);
    }
  });
  if (location.hash === "#foto") {
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch (e) {
    }
    setTimeout(() => foPrz(true), 900);
  }
  if (window.FOTY) FOTY.gotowe.then(() => rys());
  $("lang").addEventListener("click", () => setTimeout(rys, 0));
  const OB = {};
  window.KOLEK = {
    tu: () => swoje().length > 0,
    tryb: (x) => {
      if (x === "oko" || x === "lub") tr = x;
      rys();
    },
    perly: (la, lo, r2) => Object.keys(ZNA).filter((k) => !ZNA[k][0].koz).map((k) => [k, ZNA[k][1], Math.hypot((ZNA[k][1][2] - lo) * Math.cos(la / 57.3), ZNA[k][1][3] - la) * 111.3]).filter((x) => x[2] < r2 && x[1][4]),
    svg,
    misie: () => MISIE,
    zna: (la, lo) => Object.keys(ZNA).find((k) => ZNA[k][1][3] === la && ZNA[k][1][2] === lo) || "",
    karta: (k) => k ? "".concat(ZNA[k][0].mz ? '<p class="mzb">★ '.concat(t().mz, "</p>") : "", '<div class="kom2"><div class="kor">').concat(svg(k, stan(k), 1), "</div><div>").concat(guz(k), '<p id="koi3" role="status"></p></div></div>') : "",
    obraz: (k, go) => {
      if (ZNA[k][0].koz) return null;
      if (!OB[k]) {
        const o = new Image();
        OB[k] = o;
        o.onload = go;
        o.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(k, 2).replace("<svg ", '<svg width="256" height="316" '));
      }
      return OB[k].complete && OB[k].naturalWidth ? OB[k] : null;
    },
    ma,
    rys,
    // wyprawa: zaliczony przystanek, który ma własną pieczątkę, dostaje kontur; kolor dopiero po sprawdzeniu miejsca
    szuk: (n, q) => {
      const g = q && String(q).split(",").map(Number).reverse();
      return g && Object.keys(ZNA).find((k) => {
        const [c, m] = ZNA[k], r2 = RX[m[0]];
        return Math.hypot((m[2] - g[0]) * Math.cos(m[3] / 57.3), m[3] - g[1]) * 111320 < 400 && (c.koz ? n === m[1] : r2 && r2.test(n));
      }) || "";
    },
    mocny: (n, q) => {
      const k = KOLEK.szuk(n, q);
      return k && ZNA[k][0].mz ? t().mz : "";
    },
    zWyprawy: (n, q) => {
      const k = KOLEK.szuk(n, q);
      if (!k || ma(k)) return "";
      const z = () => {
        if (!ma(k)) przybij(k, 0, 1);
      };
      if (!navigator.geolocation || !navigator.permissions || !navigator.permissions.query) z();
      else navigator.permissions.query({ name: "geolocation" }).then((p) => {
        if (p.state !== "granted") return z();
        const d = /* @__PURE__ */ new Date();
        Z[k] = ["".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0")), 0];
        zap();
        let n2 = 0, kon = 0;
        const kontur = () => {
          if (kon) return;
          kon = 1;
          if (Z[k] && !Z[k][1]) {
            delete Z[k];
            przybij(k, 0, 1);
          }
        };
        setTimeout(kontur, 4e3);
        sprawdz(k, () => {
          if (n2++) kontur();
        }, () => !kon && Z[k] && (kon = 1));
      }).catch(z);
      return k;
    },
    zdejmij: (k) => {
      if (ma(k) && !Z[k][1]) {
        delete Z[k];
        zap();
        po();
      }
    },
    zDnia: (c, d) => Object.keys(ZNA).filter((k) => ma(k) && ZNA[k][0].mi === c && (d === "*" || Z[k][0] === d)).map((k) => ({ i: "k" + k, k, n: ZNA[k][1][1] })),
    dni: (c) => Object.keys(ZNA).filter((k) => ma(k) && ZNA[k][0].mi === c).map((k) => Z[k][0]),
    rysunek: (k) => new Promise((ok) => {
      const o = new Image();
      o.onload = () => ok(o);
      o.onerror = () => ok(null);
      o.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(k, stan(k)).replace("<svg ", '<svg width="512" height="632" '));
    })
  };
  rys();
}

;{
  let otworz2 = function(n, o) {
    if (o.woda) {
      tym = o.woda;
      wl = zest([MODW[o.woda]]);
    } else if (tym) {
      tym = null;
      wl = wlZ;
    }
    $("plu").hidden = true;
    pf = "";
    $("plwz").setAttribute("aria-label", t().cz);
    if (o.tr || B.hidden) TR = o.tr || null;
    const l = t(), og0 = window.OGOLNA, bylaO = !B.hidden, v = o.woda ? null : o.skad || (!bylaO && !o.la && og0 ? og0.widok() : null);
    if (!bylaO) {
      bylo = document.activeElement;
      byly = scrollY;
      zM = !!v;
      zP = v && o.do ? og0.dno() : 0;
    }
    clearTimeout(zeg);
    delete B.dataset.zn;
    B.style.transition = B.style.clipPath = B.style.webkitClipPath = B.style.opacity = "";
    pod = 0;
    k = n;
    wyb = null;
    ja = null;
    B.hidden = false;
    if (!v || bezR()) document.body.classList.add("plo");
    B.setAttribute("aria-label", l.ma);
    $("plz").textContent = l.za;
    $("pls").value = "";
    $("pls").placeholder = l.sz;
    $("pls").setAttribute("aria-label", l.sz);
    $("plw").innerHTML = "";
    $("plp").setAttribute("aria-label", l.pl);
    $("plo").setAttribute("aria-label", l.mi);
    $("plgx").setAttribute("aria-label", l.za);
    $("plj").setAttribute("aria-label", l.ja);
    $("plca").setAttribute("aria-label", l.ca);
    cv.setAttribute("aria-label", l.ma);
    $("plr").innerHTML = '<span class="embz">' + EMB + "</span>" + esc(l.zr);
    filtry(1);
    karta("");
    pasekP();
    info(l.wcz);
    wczW();
    wczKr();
    $("plz").focus({ preventScroll: true });
    if (v && !bezR()) {
      info("");
      cancelAnimationFrame(ani);
      miara();
      [cx, cy, z] = wRam(v);
      maluj();
      anim(ram(v.r), "inset(0px 0px 0px 0px round 0px)", 0, 1, 430, () => {
        if (!B.hidden) document.body.classList.add("plo");
      });
    }
    Promise.all([wezS(n), wezM(n)]).then(([s, D]) => {
      if (k !== n && !v) return;
      S(n);
      if (o.woda) {
        const M = MODU(o.woda), u = () => {
          if (tym !== o.woda || B.hidden) return;
          miara();
          cancelAnimationFrame(ani);
          [cx, cy, z] = naR(M.cala(o.woda), 14.5);
          if (z < MINZ) z = MINZ;
          gran();
          maluj();
        };
        u();
        return M.wczytaj().then(() => {
          u();
          info(M.t()["p" + o.woda]);
        });
      }
      const st2 = o.g && o.g !== "@" ? D.d[o.g] : null;
      let p;
      if (o.ob) {
        miara();
        const b = o.ob, ko1 = Math.cos((b[1] + b[3]) / 2 * Math.PI / 180), u = Math.min((W - 70) / Math.max(b[2] - b[0], 15e-4), (H - 150) * ko1 / Math.max(b[3] - b[1], 1e-3));
        p = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2, Math.max(9, Math.min(17, Math.log2(u * 360 / 256)))];
      } else if (o.la) p = [o.lo, o.la, o.zz || 16.6];
      else if (st2) {
        let L = [];
        for (const c in st2) if (c !== "x" && c !== "o") L = L.concat(st2[c]);
        if (!L.length) for (const c in st2) L = L.concat(st2[c]);
        const me = (i) => L.map((w) => w[i]).sort((a, b) => a - b)[L.length >> 1];
        p = L.length ? [me(2), me(3), n === "lu" ? 16 : 15.2] : [(s.b[0] + s.b[2]) / 2, (s.b[1] + s.b[3]) / 2, 11.5];
      } else p = n === "lu" ? [22.5655, 51.2478, 16] : n === "za" ? [23.2527, 50.7171, 16] : n === "ch" ? [23.4745, 51.1325, 15.4] : n === "bp" ? [23.1166, 52.0324, 15.4] : [(s.b[0] + s.b[2]) / 2, (s.b[1] + s.b[3]) / 2, n === "sw" ? 11 : 9.9];
      if (o.do) p = o.do;
      info("");
      miara();
      if (v) lot(p[0], p[1], p[2], o.do ? 520 : 950);
      else {
        cancelAnimationFrame(ani);
        [cx, cy, z] = p;
      }
      maluj();
      if (o.w) kartaM(o.w[0], o.w[1]);
      if (o.top) kartaT(o.top);
      if (o.pkt !== void 0) kartaP(o.pkt, o.la, o.lo);
    }).catch(() => info(l.bl));
  };
  var otworz = otworz2;
  const U8 = (b) => new Uint8Array(b);
  const czyt = (buf, x0, y0, u) => {
    const b = U8(buf), L = b[0] | b[1] << 8 | b[2] << 16 | b[3] << 24, N = L ? new TextDecoder().decode(b.subarray(4, 4 + L)).split("\n") : [];
    let p = 4 + L;
    const v = () => {
      let r = 0, m = 1, c;
      do {
        c = b[p++];
        r += (c & 127) * m;
        m *= 128;
      } while (c & 128);
      return r;
    }, s = () => {
      const i = v();
      return i & 1 ? -(i + 1) / 2 : i / 2;
    }, nap = () => {
      const i = v();
      return i ? N[i - 1] : "";
    };
    const pkt = () => {
      const n2 = v(), o2 = new Float64Array(n2 * 2);
      let x2 = 0, y2 = 0;
      for (let i = 0; i < n2; i++) {
        x2 += s();
        y2 += s();
        o2[i * 2] = x0 + x2 * u;
        o2[i * 2 + 1] = y0 + y2 * u;
      }
      return o2;
    }, lic = (n2, f) => {
      const o2 = [];
      for (let i = 0; i < n2; i++) o2.push(f());
      return o2;
    };
    const o = lic(v(), () => [v(), pkt()]), l = lic(v(), () => [v(), nap(), pkt()]), d = lic(v(), () => [v(), nap(), pkt()]);
    let x = 0, y = 0;
    const n = lic(v(), () => {
      const m = nap(), w = nap();
      x += s();
      y += s();
      return [m, w, x0 + x * u, y0 + y * u];
    });
    return { o, l, d, n };
  };
  const KO = { 1: "#c9dfbd", 2: "#dcebcf", 3: "#d3dfcb", 4: "#a9d2e6", 5: "#e4e6ea", 6: "#c5e0c0", 7: "#efe9dc", 8: "#e3eebb" };
  const KB = { 0: "#e0d6c6", 1: "#e6dccb", 2: "#dcc6a8", 3: "#c79f97", 4: "#d5cbdc", 5: "#e9e3d8", 6: "#d3d4d6", 9: "#f5f2ea" };
  const KR = { 10: ["#8fc1da", 0, 3, 1, 13], 7: ["#c9b48c", 0, 2, 0.8, 14.5], 5: ["#cbbfae", 0, 1.6, 0.8, 15.6], 9: ["#b5a48e", 0, 2, 1, 16.4], 4: ["#ffffff", "#d5cdbf", 4, 0.8, 15.2], 8: ["#8d8d92", 0, 2, 1, 11], 3: ["#ffffff", "#cfc6b6", 7, 1.2, 13.6], 2: ["#fff6d2", "#cdbb83", 10, 1.4, 9.8], 1: ["#fbe08e", "#c4a548", 13, 2.4, 8], 6: ["#c4552d", "#ffffff", 2.6, 2, 11.5] };
  const KOL = [10, 7, 5, 9, 4, 8, 3, 2, 1, 6];
  let ROW = null;
  const rys = (c, W2, H2, cx2, cy2, z2, D, op) => {
    const ko2 = Math.cos(cy2 * Math.PI / 180), pd = 256 * Math.pow(2, z2) / 360, py = pd / ko2, X = (x) => (x - cx2) * pd + W2 / 2, Y = (y) => H2 / 2 - (y - cy2) * py, mp = py / 111320;
    if (!op.bez) {
      c.fillStyle = "#f5f2ea";
      c.fillRect(0, 0, W2, H2);
    }
    c.lineJoin = "round";
    c.lineCap = "round";
    const sc = (o, zam) => {
      for (let i = 0; i < o.length; i += 2) i ? c.lineTo(X(o[i]), Y(o[i + 1])) : c.moveTo(X(o[0]), Y(o[1]));
      if (zam) c.closePath();
    };
    const wid = (o) => {
      let a = 1e9, b = -1e9, e = 1e9, f = -1e9;
      for (let i = 0; i < o.length; i += 2) {
        const x = X(o[i]), y = Y(o[i + 1]);
        if (x < a) a = x;
        if (x > b) b = x;
        if (y < e) e = y;
        if (y > f) f = y;
      }
      return b > -20 && a < W2 + 20 && f > -20 && e < H2 + 20 && (b - a > 1 || f - e > 1);
    };
    for (const k2 of [1, 2, 3, 8, 7, 6, 4, 5]) {
      if (k2 === 5 && z2 < 15) continue;
      c.fillStyle = KO[k2];
      c.beginPath();
      for (const d of D) for (const q of d.o) if (q[0] === k2 && wid(q[1])) sc(q[1], 1);
      c.fill();
    }
    const lin = (k2, ob) => {
      const s = KR[k2];
      if (z2 < s[4] || ob && !s[1]) return;
      const w = Math.max(k2 === 6 && z2 >= 15 ? 3 : s[3], s[2] * mp);
      c.beginPath();
      for (const d of D) for (const q of d.l) if (q[0] === k2 && wid(q[2])) sc(q[2]);
      c.strokeStyle = ob ? s[1] : s[0];
      c.lineWidth = ob ? w + (z2 > 15 ? 2 : 1.2) : w;
      c.setLineDash(k2 === 9 ? [2, 2] : k2 === 5 || k2 === 7 ? [4, 3] : k2 === 8 ? [7, 3] : []);
      c.stroke();
      c.setLineDash([]);
    };
    if (op.pod) {
      c.save();
      op.pod(c, X, Y);
      c.restore();
    }
    const lk = KOL.filter((k2) => k2 !== 6);
    lk.forEach((k2) => lin(k2, 1));
    lk.forEach((k2) => lin(k2, 0));
    if (z2 >= 14.2) {
      for (const k2 of [5, 6, 0, 1, 4, 2, 3, 9]) {
        if (k2 === 5 && z2 < 15.6) continue;
        c.fillStyle = KB[k2];
        c.beginPath();
        for (const d of D) for (const q of d.d) if (q[0] === k2 && wid(q[2])) sc(q[2], 1);
        c.fill();
        if (z2 >= 15.8) {
          c.strokeStyle = k2 === 3 ? "#96665c" : "#b3a48b";
          c.lineWidth = z2 > 17 ? 1.1 : 0.6;
          c.stroke();
        }
      }
    }
    if (op.rower !== 0) {
      lin(6, 1);
      lin(6, 0);
      const w = Math.max(z2 >= 15 ? 3 : 2, 2.6 * mp);
      if (z2 >= 15) {
        c.beginPath();
        for (const d of D) for (const q of d.l) if (q[0] === 6 && wid(q[2])) sc(q[2]);
        c.strokeStyle = "#fff";
        c.lineWidth = Math.max(0.9, w * 0.24);
        c.lineCap = "butt";
        c.setLineDash([6, 6]);
        c.stroke();
        c.setLineDash([]);
        c.lineCap = "round";
      }
    }
    const zaj = [], wol = (x, y, w, h) => {
      for (const q of zaj) if (x < q[0] + q[2] && x + w > q[0] && y < q[1] + q[3] && y + h > q[1]) return false;
      zaj.push([x, y, w, h]);
      return true;
    }, nap = (t2, x, y, r, kol, gr) => {
      c.font = "".concat(gr || 600, " ").concat(r, 'px "Radio Canada Big",system-ui,sans-serif');
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.lineWidth = 3.4;
      c.strokeStyle = "#fffdf6";
      c.strokeText(t2, x, y);
      c.fillStyle = kol;
      c.fillText(t2, x, y);
    };
    if (op.pin) op.pin(c, X, Y, z2, wol, nap);
    if (op.rower !== 0 && z2 >= 12.4) {
      const zr = [], r = z2 < 14 ? 8 : 10, od = z2 < 14 ? 150 : 190;
      for (const d of D) for (const q of d.l) {
        if (q[0] !== 6 || !wid(q[2])) continue;
        const o = q[2];
        let s = 0;
        for (let i = 2; i < o.length; i += 2) {
          const a = X(o[i - 2]), b = Y(o[i - 1]), e = X(o[i]), f = Y(o[i + 1]), l = Math.hypot(e - a, f - b);
          for (let v = Math.max(0, 34 - s); v <= l; v += 24) {
            const x = a + (e - a) * v / (l || 1), y = b + (f - b) * v / (l || 1);
            if (x < 16 || y < 16 || x > W2 - 16 || y > H2 - 16 || zr.some((p) => Math.hypot(p[0] - x, p[1] - y) < od) || !wol(x - r - 2, y - r - 2, 2 * r + 4, 2 * r + 4)) continue;
            zr.push([x, y]);
          }
          s += l;
        }
      }
      zr.forEach(([x, y]) => {
        c.beginPath();
        c.arc(x, y, r, 0, 7);
        c.fillStyle = "#c4552d";
        c.fill();
        c.lineWidth = 1.6;
        c.strokeStyle = "#fff";
        c.stroke();
        const k2 = r * 1.5 / 24;
        c.save();
        c.translate(x - 12 * k2, y - 12.5 * k2);
        c.scale(k2, k2);
        c.lineWidth = 2.1;
        c.stroke(ROW = ROW || new Path2D("M6 12.500a4 4 0 1 0 .1 0M18 12.500a4 4 0 1 0 .1 0M6 16.500l3.500-7.500h6l2.500 7.500M9.500 9l3 7.500l3-7.500M8 7h3M15.500 9l-.8-2.700h2.300"));
        c.restore();
      });
    }
    if (z2 >= 17.1) for (const d of D) for (const n of d.n) {
      const x = X(n[2]), y = Y(n[3]);
      if (x < 0 || y < 0 || x > W2 || y > H2) continue;
      const r = z2 > 18 ? 13 : 11, w = n[0].length * r * 0.62;
      if (wol(x - w / 2, y - r / 2, w, r)) nap(n[0], x, y, r, "#5b4a33", 600);
    }
    if (z2 >= 14.8) {
      const by = {};
      for (const d of D) for (const q of d.l) if (q[1] && (q[0] < (z2 > 16 ? 6 : z2 > 15.6 ? 4 : 3) || q[0] === 10 && z2 > 14)) {
        const o = q[2];
        for (let i = 2; i < o.length; i += 2) {
          const a = X(o[i - 2]), b = Y(o[i - 1]), e = X(o[i]), f = Y(o[i + 1]);
          if ((a + e) / 2 < 30 || (a + e) / 2 > W2 - 30 || (b + f) / 2 < 30 || (b + f) / 2 > H2 - 30) continue;
          const l = Math.hypot(e - a, f - b);
          if (!by[q[1]] || by[q[1]].l < l) by[q[1]] = { l, a, b, e, f, k: q[0] };
        }
      }
      Object.entries(by).sort((a, b) => a[1].k - b[1].k || b[1].l - a[1].l).forEach(([n, q]) => {
        const r = z2 > 17 ? 14 : 12.5;
        c.font = "600 ".concat(r, 'px "Radio Canada Big",system-ui,sans-serif');
        const w = c.measureText(n).width;
        if (q.l < w * 0.45 && q.l < 70) return;
        let k2 = Math.atan2(q.f - q.b, q.e - q.a);
        if (k2 > Math.PI / 2) k2 -= Math.PI;
        if (k2 < -Math.PI / 2) k2 += Math.PI;
        const x = (q.a + q.e) / 2, y = (q.b + q.f) / 2, bw = Math.abs(Math.cos(k2)) * w + r, bh = Math.abs(Math.sin(k2)) * w + r;
        if (!wol(x - bw / 2, y - bh / 2, bw, bh)) return;
        c.save();
        c.translate(x, y);
        c.rotate(k2);
        nap(n, 0, 0, r, q.k === 10 ? "#2b6f8f" : "#3a4a3f", 600);
        c.restore();
      });
    }
    return { X, Y, pd, py };
  };
  window.PLANRYS = { czyt, rys };
  const $ = (i) => document.getElementById(i), P = window.PNW, en = () => +(P.S().lang === "en"), esc = P.esc;
  const T = [
    { dop: "Dodaj do planu", usp: "W planie. Usuń", got: "Gotowe, ruszamy!", gotn: (n, k2, p) => n + (n === 1 ? " przystanek" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? " przystanki" : " przystanków") + ", powrót " + k2 + (p ? ", później niż w planie" : ""), ot: "Otwórz dokładną mapę", ot2: "budynki, ulice, trasy rowerowe", za: "Zamknij", msc: "miejscowość", sz: "Szukaj ulicy, adresu lub miejsca", ja: "Gdzie jestem", pl: "Przybliż", mi: "Oddal", pr: "Prowadź", st: "Strona", na: "Na mapie", wi: (n) => "Pokaż więcej (".concat(n, ")"), wcz: "Wczytujemy mapę…", bl: "Mapa się nie wczytała. Potrzebny jest internet.", top: "Zobacz koniecznie", gas: (n) => n ? "Miejsc z jedzeniem w okolicy: ".concat(n) : "Dawne zakłady tytoniowe, Wrotkowska 2", nic: "Nic nie znaleźliśmy.", nn: (n, l) => "Nie mamy numeru ".concat(n, ". Są: ").concat(l, "."), gp: "Nie udało się ustalić położenia. Sprawdź zgodę na lokalizację.", poza: "Jesteś poza obszarem tej mapy.", uw: "Listy pochodzą z otwartych map. Przed wyjściem potwierdź godziny u źródła.", bez: "Najbliższy adres", zr: "Mapa: © OpenStreetMap contributors, Overture Maps", ma: "Mapa", wc: "Co jest w okolicy", wa: "Włączone warstwy", ogo: "Tu mamy na razie ogólną mapę. Miejsca są w Lubelskiem.", wlw: "Pokaż tę grupę na mapie", mia: "miasto", wjw: "województwo", woj: "Dokładną mapę tego województwa zbudujemy później.", ca: "Całe Lubelskie albo powrót", od: "od Ciebie", cz: "Co to znaczy", gw: "Gotowe", ws: "Wszystko", nc: "Nic", pk: "Parkingi: opis z otwartej mapy, na miejscu decydują znaki." },
    { dop: "Add to the plan", usp: "In the plan. Remove", got: "Ready, let’s go!", gotn: (n, k2, p) => n + (n === 1 ? " stop" : " stops") + ", back at " + k2 + (p ? ", later than planned" : ""), ot: "Open the detailed map", ot2: "buildings, streets, cycle paths", za: "Close", msc: "town or village", sz: "Search a street, address or place", ja: "Where am I", pl: "Zoom in", mi: "Zoom out", pr: "Directions", st: "Website", na: "On the map", wi: (n) => "Show more (".concat(n, ")"), wcz: "Loading the map…", bl: "The map did not load. You need an internet connection.", top: "Must see", gas: (n) => n ? "".concat(n, " places to eat nearby") : "Former tobacco works, 2 Wrotkowska St", nic: "Nothing found.", nn: (n, l) => "We do not have number ".concat(n, ". There is: ").concat(l, "."), gp: "We could not find your location. Check the location permission.", poza: "You are outside this map.", uw: "The lists come from open maps. Check opening hours at the source before you go.", bez: "Nearest address", zr: "Map: © OpenStreetMap contributors, Overture Maps", ma: "Map", wc: "What is nearby", wa: "Layers on", ogo: "We only have a general map here for now. The places are in the Lublin Region.", wlw: "Show this group on the map", mia: "town", wjw: "region", woj: "We will build the detailed map of this region later.", ca: "Whole Lubelskie or back", od: "from you", cz: "What it means", gw: "Done", ws: "All", nc: "None", pk: "Car parks: details come from an open map; follow the signs on site." }
  ], t = () => T[en()];
  const RO = { g: ["Karczmy i kuchnia polska", "Inns and Polish food", "#f6c21c", "j"], r: ["Restauracje", "Restaurants", "#f6c21c", "j"], p: ["Pizzerie", "Pizza places", "#f6c21c", "j"], f: ["Szybkie jedzenie", "Quick bites", "#f6c21c", "j"], l: ["Lody", "Ice cream", "#f6c21c", "l"], k: ["Kawiarnie i cukiernie", "Cafés and pastry shops", "#f6c21c", "k"], i: ["Piekarnie", "Bakeries", "#f6c21c", "k"], z: ["Zabytki i widoki", "Monuments and views", "#1f5fa8", "z"], m: ["Muzea i galerie", "Museums and galleries", "#1f5fa8", "m"], s: ["Koziołki, murale i rzeźby", "Little goats, murals and sculptures", "#1f5fa8", "s"], c: ["Kościoły i świątynie", "Churches and temples", "#1f5fa8", "c"], q: ["Kina, teatry i kultura", "Cinemas, theatres and culture", "#1f5fa8", "te"], t: ["Atrakcje i aktywnie", "Attractions and activities", "#c42a27", "t"], o: ["Parki i zieleń", "Parks and green areas", "#23783b", "o"], h: ["Hotele", "Hotels", "#23783b", "h"], n: ["Noclegi", "Rooms and hostels", "#23783b", "h"], a: ["Agroturystyka i camping", "Farm stays and camping", "#23783b", "h"], x: ["Parkingi", "Car parks", "#c42a27", "x"] };
  const DP = { g: ["s", 60], r: ["s", 60], p: ["s", 50], f: ["s", 30], l: ["s", 20], k: ["s", 40], i: ["s", 15], z: ["o", 20], m: ["o", 60], s: ["o", 10], c: ["o", 20], q: ["o", 60], t: ["r", 60], o: ["z", 45] }, MI = { lublin: "lu", swidnik: "sw", hrubieszow: "hr", leczna: "lc", zamosc: "za", chelm: "ch", krasnystaw: "kr", tomaszow: "to", bilgoraj: "bi", janowlubelski: "ja", krasnik: "kk", lubartow: "lt", pulawy: "pu", kazimierz: "pu", opolelubelskie: "op", deblin: "ry", lukow: "lk", radzyn: "ra", parczew: "pa", wlodawa: "wl", bialapodlaska: "bp" }, MM = { lu: "lublin", sw: "swidnik", hr: "hrubieszow", lc: "leczna", lb: "lublin", za: "zamosc", zj: "zamosc", ch: "chelm", cl: "chelm", kr: "krasnystaw", to: "tomaszow", bi: "bilgoraj", ja: "janowlubelski", kk: "krasnik", lt: "lubartow", pu: "pulawy", op: "opolelubelskie", ry: "deblin", lk: "lukow", ra: "radzyn", pa: "parczew", wl: "wlodawa", bp: "bialapodlaska", bl: "bialapodlaska" }, MK = (n) => MM[n];
  const blM = () => {
    const s = P.stanP();
    if (!s.moj || !s.n) return "";
    const a = P.dzien().start;
    return Math.hypot((a[0] - cx) * 0.63, a[1] - cy) < 0.6 ? P.S().miasto : "";
  };
  const dop = (c, w, n) => DP[c] ? { c: blM() || MK(n), n: w[0], la: w[3], lo: w[2], k: DP[c][0], m: DP[c][1] } : null;
  const guzP = (q) => {
    if (!q || TR && TR.wyp) return "";
    const x = P.wPunkt(q);
    return '<button type="button" class="pld'.concat(x ? " jest" : "", '" data-pl="').concat(x ? "0" : "1", '">').concat(x ? t().usp : t().dop, "</button>");
  };
  const KOLR = "grpflkizmscqtohnax".split("");
  const WAR = [
    ["r", "#c42a27", ["Ruszaj", "Move"], [["kl", "Kluby, stadiony i hale", "Clubs, stadiums and halls", "pi"], ["or", "Orliki", "Pitches", "pi"], ["at", "Atrakcje i aktywnie", "Attractions and activities", "t", "t"], ["pa", "Parkingi", "Car parks", "x", "x"]]],
    ["o", "#1f5fa8", ["Odkrywaj", "Discover"], [["top", "Zobacz koniecznie", "Must see", "gw"], ["zz", "Zabytki i widoki", "Monuments and views", "z", "z"], ["mu", "Muzea i galerie", "Museums and galleries", "m", "m"], ["ko", "Kościoły i świątynie", "Churches and temples", "c", "c"], ["kz", "Koziołki i niedźwiadki", "Little goats and bears", "g", "s"], ["rz", "Rzeźby i murale", "Sculptures and murals", "s", "s"], ["ki", "Kina, teatry, kultura", "Cinemas, theatres, culture", "te", "q"], ["le", "Legendy", "Legends", "le"]]],
    ["s", "#f6c21c", ["Smakuj", "Taste"], [["ka", "Karczmy i kuchnia polska", "Inns and Polish food", "j", "g"], ["re", "Restauracje", "Restaurants", "j", "r"], ["pz", "Pizza i szybkie jedzenie", "Pizza and quick bites", "j", "pf"], ["kw", "Kawiarnie i piekarnie", "Cafés and bakeries", "k", "ki"], ["lo", "Lody", "Ice cream", "l", "l"]]],
    ["z", "#23783b", ["Odpoczywaj", "Rest"], [["zi", "Parki i zieleń", "Parks and green areas", "o", "o"], ["ho", "Hotele i pokoje", "Hotels and rooms", "h", "hn"], ["ag", "Agroturystyka i camping", "Farm stays and camping", "h", "a"]]],
    // piąta grupa, schowana pod przyciskiem na mapie: to, co jest linią albo wodą
    ["l", "#17402f", ["Szlaki i woda", "Trails and water"], [["qc", "Szlaki czerwone", "Red trails", "qc", 0, "#d3221f"], ["qn", "Szlaki niebieskie", "Blue trails", "qn", 0, "#1766c2"], ["qz", "Szlaki zielone", "Green trails", "qz", 0, "#1f8a3b"], ["qy", "Szlaki żółte", "Yellow trails", "qy", 0, "#f2b705"], ["qk", "Szlaki czarne", "Black trails", "qk", 0, "#222222"], ["qx", "Ścieżki przyrodnicze i spacerowe", "Nature and walking paths", "qx", 0, "#7b3fa0"], ["ro", "Trasy rowerowe", "Cycle paths", "ro", 0, "#c4552d"], ["rr", "Rzeki", "Rivers", "wo", 0, "#2f7499"], ["jj", "Jeziora i zalewy", "Lakes", "wo", 0, "#2f7499"], ["mo", "Mokradła", "Wetlands", "wo", 0, "#2f7499"]]]
  ];
  const WSZ = [].concat(...WAR.map((w) => w[3].map((q) => q[0]))), TYP = {};
  WAR.forEach((w) => w[3].forEach((q) => {
    if (q[4]) for (const c of q[4]) TYP[c] = c === "s" ? "" : q[0];
  }));
  const JEDZ = WAR[2][3].map((q) => q[0]);
  const warst = (c, w) => c === "s" ? FG[w[1]] ? "kz" : "rz" : TYP[c];
  const MODW = { e: "le", k: "kl", h: "kl", o: "or", r: "rr", j: "jj", m: "mo" }, MODU = (w) => w === "e" ? LEGENDY : "kho".indexOf(w) >= 0 ? SPORT : w[0] === "q" ? SZL : WODA, SZK = "xkznyc".split(""), WOD = [["mo", "m"], ["jj", "j"], ["rr", "r"]];
  const EMB = '<svg viewBox="-290 -290 580 580" aria-hidden="true"><use href="#emb" xlink:href="#emb"/></svg>';
  const PO = { "Lublin": "lu", "świdnicki": "sw", "hrubieszowski": "hr", "łęczyński": "lc", "lubelski": "lb", "Zamość": "za", "zamojski": "zj", "Chełm": "ch", "chełmski": "cl", "krasnostawski": "kr", "tomaszowski": "to", "biłgorajski": "bi", "janowski": "ja", "kraśnicki": "kk", "lubartowski": "lt", "puławski": "pu", "opolski": "op", "rycki": "ry", "łukowski": "lk", "radzyński": "ra", "parczewski": "pa", "włodawski": "wl", "bialski": "bl", "Biała Podlaska": "bp" }, NA = { lu: ["Lublin", "Lublin"], lb: ["Powiat lubelski", "Lublin county"], lc: ["Powiat łęczyński", "Łęczna county"], sw: ["Powiat świdnicki", "Świdnik county"], hr: ["Powiat hrubieszowski", "Hrubieszów county"], za: ["Zamość", "Zamość"], zj: ["Powiat zamojski", "Zamość county"], ch: ["Chełm", "Chełm"], cl: ["Powiat chełmski", "Chełm county"], kr: ["Powiat krasnostawski", "Krasnystaw county"], to: ["Powiat tomaszowski", "Tomaszów county"], bi: ["Powiat biłgorajski", "Biłgoraj county"], ja: ["Powiat janowski", "Janów county"], kk: ["Powiat kraśnicki", "Kraśnik county"], lt: ["Powiat lubartowski", "Lubartów county"], pu: ["Powiat puławski", "Puławy county"], op: ["Powiat opolski", "Opole Lubelskie county"], ry: ["Powiat rycki", "Ryki county"], lk: ["Powiat łukowski", "Łuków county"], ra: ["Powiat radzyński", "Radzyń county"], pa: ["Powiat parczewski", "Parczew county"], wl: ["Powiat włodawski", "Włodawa county"], bl: ["Powiat bialski", "Biała Podlaska county"], bp: ["Biała Podlaska", "Biała Podlaska"] }, DM = {}, SI = {}, AD = {}, OG = {}, KAF = /* @__PURE__ */ new Map();
  const BN = { lu: [22.454, 51.14, 22.674, 51.297], bp: [23.065, 51.996, 23.211, 52.062], za: [23.19, 50.692, 23.307, 50.75], ch: [23.42, 51.103, 23.572, 51.168], lb: [22.12, 50.838, 22.813, 51.43], sw: [22.639, 50.965, 23.069, 51.285], lc: [22.665, 51.174, 23.269, 51.435], hr: [23.58, 50.412, 24.145, 51.003], zj: [22.754, 50.474, 23.671, 50.909], cl: [23.037, 50.87, 23.944, 51.374], kr: [22.757, 50.804, 23.48, 51.123], to: [23.048, 50.252, 23.994, 50.704], bi: [22.403, 50.287, 23.188, 50.884], ja: [22.142, 50.576, 22.681, 50.916], kk: [21.813, 50.772, 22.48, 51.059], lt: [22.187, 51.356, 23.024, 51.714], pu: [21.761, 51.252, 22.314, 51.584], op: [21.783, 50.949, 22.236, 51.309], ry: [21.616, 51.529, 22.243, 51.795], lk: [21.845, 51.638, 22.636, 52.07], ra: [22.353, 51.591, 23.062, 51.974], pa: [22.669, 51.409, 23.323, 51.791], wl: [23.056, 51.265, 23.709, 51.781], bl: [22.618, 51.657, 23.689, 52.288] }, wBN = (n, x, y, m) => {
    const b = BN[n];
    return x > b[0] - m && x < b[2] + m && y > b[1] - m && y < b[3] + m;
  };
  const pob = (o, k2, u) => o[k2] || (o[k2] = fetch(u).then((r) => {
    if (!r.ok) throw 0;
    return r.json();
  }).then((d) => {
    o[k2 + "!"] = d;
    return d;
  }).catch((e) => {
    delete o[k2];
    throw e;
  }));
  const FG = { "koziołek": ["#8a5a00", "g"], "niedźwiadek": ["#6b4423", "mi"] };
  const misie = (d) => {
    const g = Object.keys(d.d)[0], L = KOLEK.misie();
    if (!d.mi && g) {
      d.mi = 1;
      d.d[g].s = (d.d[g].s || []).filter((w) => !/iedźwi/.test(w[0]) || !L.some((m) => Math.hypot((m[2] - w[2]) * 0.63, m[3] - w[3]) * 111320 < 130)).concat(L.map((m) => [m[1], "niedźwiadek", m[2], m[3]]));
    }
    return d;
  };
  const wezM = (k2) => {
    const p = pob(DM, k2, "plan/m-" + k2 + ".json");
    return k2 === "ch" ? p.then(misie) : p;
  }, wezS = (k2) => pob(SI, k2, "plan/" + k2 + ".json");
  const prow = (la, lo) => "https://www.google.com/maps/dir/?api=1&destination=".concat(la, ",").concat(lo);
  const opisX = (w) => en() ? String(w).replace("dla klientów", "for customers").replace("bezpłatny", "free").replace("płatny", "paid").replace("strzeżony", "guarded").replace("wielopoziomowy", "multi-storey").replace("podziemny", "underground").replace(/ok\. (\d+) miejsc/, "about $1 spaces") : w;
  const opisS = (w) => en() ? { "koziołek": "little goat", "niedźwiadek": "little bear", "rzeźba": "sculpture", "figura lub pomnik": "statue", "popiersie": "bust", "instalacja": "installation", "mozaika": "mosaic", "pomnik": "monument", "prawdziwa maszyna": "real aircraft", "sztuka uliczna": "street art", "ławeczka": "bench", "fontanna": "fountain", "dzwon": "bell" }[w] || w : w;
  const nazM = (k2, w) => k2 === "x" ? w[0] === "bez nazwy ulicy" ? en() ? "Car park" : "Parking" : (en() ? "Car park, " : "Parking, ") + w[0] : w[0], podM = (k2, w) => k2 === "x" ? opisX(w[1]) : k2 === "s" ? opisS(w[1]) : w[1];
  const linki = (w, la, lo) => '<a target="_blank" rel="noopener" href="'.concat(prow(la, lo), '">').concat(t().pr, "</a>").concat(w[4] ? '<a target="_blank" rel="noopener" href="'.concat(esc(w[4]), '">').concat(t().st, "</a>") : "").concat(w[5] ? '<a href="tel:+48'.concat(esc(w[5]), '">').concat(esc(w[5].replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3")), "</a>") : "");
  let kat = "", ile = 8, gdzie = "";
  const lista = (pw, g) => {
    const k2 = PO[pw];
    if (!k2) return "";
    const l = t(), n = en();
    if (gdzie !== pw + g) {
      gdzie = pw + g;
      kat = "";
      ile = 8;
    }
    let h = '<button type="button" class="ma pu" data-pm="'.concat(k2, '"><b>').concat(l.ot, "</b><small>").concat(l.ot2, "</small></button>");
    if (!g) return h;
    const D = DM[k2 + "!"];
    if (!D) return h + '<p class="pu">'.concat(l.wcz, "</p>");
    const R = D.d[g];
    if (!R) return h;
    const K = KOLR.filter((c) => R[c] && R[c].length), W2 = D.t.filter((q) => q[1] === g);
    if (!K.length) return h;
    if (!R[kat]) kat = K[0];
    if (W2.length) h += '<h2 class="pu">'.concat(l.top, '</h2><ul class="mg">') + W2.map((q, i) => '<li class="mgt"><h3><i class="gwi" aria-hidden="true">★</i>'.concat(esc(q[0]), "</h3><p>").concat(esc(q[4 + n]), '</p><button type="button" data-pt="').concat(D.t.indexOf(q), '">').concat(l.na, '</button><a target="_blank" rel="noopener" href="').concat(prow(q[3], q[2]), '">').concat(l.pr, "</a></li>")).join("") + "</ul>";
    h += '<h2 class="pu">'.concat(l.wc, '</h2><div class="pu plk">') + K.map((c) => '<button type="button" data-pk="'.concat(c, '" aria-pressed="').concat(c === kat, '"><i style="background:').concat(RO[c][2], '"></i>').concat(RO[c][n], " (").concat(R[c].length, ")</button>")).join("") + "</div>";
    const L = R[kat];
    h += '<ul class="mg">' + L.slice(0, ile).map((w, i) => '<li><h3><i class="krk" style="background:'.concat(RO[kat][2], '"></i>').concat(esc(nazM(kat, w)), "</h3><small>").concat(esc(podM(kat, w)), '</small><button type="button" data-pw="').concat(i, '">').concat(l.na, "</button>").concat(linki(w, w[3], w[2]), "</li>")).join("") + "</ul>" + (L.length > ile ? '<button type="button" class="ma" data-pwi="1"><b>'.concat(l.wi(L.length - ile), "</b></button>") : "") + '<p class="pu"><small>'.concat(kat === "x" ? l.pk : l.uw, "</small></p>");
    return h;
  };
  const klik = (d, pw, g, rysuj) => {
    const k2 = PO[pw], D = DM[k2 + "!"];
    if (d.pm) {
      otworz2(k2, g ? { g } : {});
      return true;
    }
    if (d.pk) {
      kat = d.pk;
      ile = 8;
      rysuj();
      const x = document.querySelector('#swl [data-pk="'.concat(kat, '"]'));
      if (x) x.focus({ preventScroll: true });
      return true;
    }
    if (d.pwi) {
      ile += 12;
      rysuj();
      return true;
    }
    if (d.pw) {
      const w = D.d[g][kat][+d.pw];
      otworz2(k2, { la: w[3], lo: w[2], w: [kat, w] });
      return true;
    }
    if (d.pt) {
      const q = D.t[+d.pt];
      otworz2(k2, { la: q[3], lo: q[2], top: q });
      return true;
    }
    return false;
  };
  const B = document.createElement("div");
  B.id = "plm";
  B.hidden = true;
  B.setAttribute("role", "dialog");
  B.setAttribute("aria-modal", "true");
  B.innerHTML = '<div class="plt"><button type="button" id="plz"></button><input id="pls" type="search" autocomplete="off" maxlength="60"></div><div id="plf"></div><div id="plw"></div><div id="plc"><canvas id="plv" role="img" tabindex="0"></canvas><div class="plb"><button type="button" id="plp">+</button><button type="button" id="plo">−</button><button type="button" id="plca"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" id="plj"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M12 7a5 5 0 1 0 0 10a5 5 0 0 0 0-10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div><div id="plsk" aria-hidden="true"></div><div class="plwg"><button type="button" id="plwl" data-g="l"></button><button type="button" id="plwz">?</button></div><p id="pli" role="status"></p><div id="plu" role="region" hidden></div></div><div id="plk" aria-live="polite" hidden></div><div id="plgw"><button type="button" id="plg" hidden></button><button type="button" id="plgx" hidden>×</button></div><small id="plr"></small>';
  document.body.appendChild(B);
  const cv = $("plv"), g2 = cv.getContext("2d");
  let MINZ = 5, LZ = 7;
  const STA = ["top", "zz", "mu", "kz", "le", "ka", "re", "ro"], zest = (L) => {
    const o = {};
    L.forEach((x) => {
      if (WSZ.indexOf(x) >= 0) o[x] = 1;
    });
    return o;
  };
  let wl = zest(STA), tym = null;
  try {
    const q = JSON.parse(localStorage.getItem("pnw-warstwy"));
    if (Array.isArray(q)) wl = zest(q);
  } catch (e) {
  }
  let wlZ = wl;
  const zapisz = () => {
    if (tym) return;
    wlZ = wl;
    try {
      localStorage.setItem("pnw-warstwy", JSON.stringify(WSZ.filter((x) => wl[x])));
    } catch (e) {
    }
  };
  let k = "", cx = 0, cy = 0, z = 16, W = 0, H = 0, VK = [], wyb = null, ja = null, pk = [], wr = null, czeka = 0, bylo = null, byly = 0, zM = false, pod = 0;
  const S = (n = k) => {
    const s = SI[n + "!"];
    if (s && !s.z) s.z = new Set(s.k);
    return s;
  }, maxZ = () => [SI["lu!"] && SI["lu!"].c, [22.21, 50.91, 22.235, 50.935], [22.59, 51.452, 22.625, 51.472], [21.945, 51.4, 21.985, 51.425], [21.935, 51.314, 21.96, 51.33], [22.2, 51.28, 22.225, 51.295], [21.955, 51.14, 21.985, 51.156], [21.83, 51.55, 21.875, 51.575], [22.365, 51.92, 22.395, 51.94], [22.605, 51.772, 22.64, 51.79], [22.885, 51.63, 22.92, 51.648], [23.54, 51.537, 23.57, 51.555], [23.1, 52.02, 23.135, 52.042], [22.765, 51.975, 22.805, 51.995], [23.238, 50.708, 23.27, 50.726], [23.455, 51.12, 23.495, 51.145], [23.155, 50.972, 23.185, 50.992], [23.4, 50.437, 23.432, 50.462], [22.705, 50.525, 22.74, 50.557], [22.395, 50.69, 22.43, 50.717]].some((c) => c && cx > c[0] && cx < c[2] && cy > c[1] && cy < c[3]) ? 18.6 : 16.9;
  const wezO = (n) => OG[n] || (OG[n] = Promise.all([wezS(n), fetch("plan/" + n + "/o.bin").then((r) => {
    if (!r.ok) throw 0;
    return r.arrayBuffer();
  })]).then(([s, b]) => {
    OG[n + "!"] = czyt(b, s.o[0], s.o[1], s.o[2]);
    maluj();
  }).catch((e) => {
    delete OG[n];
    throw e;
  }));
  const naM = (n, x, y) => {
    const s = S(n);
    if (!s || !wBN(n, x, y, 0)) return false;
    if (!s.a) s.a = s.g.map((l) => {
      const o = [];
      let a = 0, b = 0;
      for (let i = 0; i < l.length; i += 2) {
        a += l[i];
        b += l[i + 1];
        o.push(a / 1e4, b / 1e4);
      }
      return o;
    });
    return s.a.filter((o) => wsr(o, x, y)).length % 2 === 1;
  }, ktora = (x, y, q = z) => {
    const n = Object.keys(BN).find((n2) => naM(n2, x, y)) || "";
    return q < 11.6 && { lu: "lb", za: "zj", ch: "cl", bp: "bl" }[n] || n;
  };
  const zmK = () => {
    const n = ktora(cx, cy);
    if (!n || n === k || pal.size && !st) return;
    k = n;
  };
  const pdd = () => 256 * Math.pow(2, z) / 360, ko = () => Math.cos(cy * Math.PI / 180);
  const info = (s) => {
    $("pli").textContent = s || "";
  };
  const ZN = { te: "M4 5q8 3 16 0v7q0 7-8 9q-8-2-8-9zM8.500 10.500h1.500M14 10.500h1.500M8.500 14.500q3.500 3 7 0", wo: "M3 9q3-3 6 0t6 0t6 0M3 15q3-3 6 0t6 0t6 0", ro: "M6 12.500a4 4 0 1 0 .1 0M18 12.500a4 4 0 1 0 .1 0M6 16.500l3.500-7.500h6l2.500 7.500M9.500 9l3 7.500l3-7.500", mi: "M6 9a3 3 0 1 1 3.500-4M18 9a3 3 0 1 0-3.500-4M12 4.500a7.500 7.500 0 1 1 0 15a7.500 7.500 0 1 1 0-15M9 10.500v.500M15 10.500v.500M10 15q2-2.500 4 0q-2 2.500-4 0", g: "M9 9C5 8 4 5 5 2M15 9c4-1 5-4 4-7M9 9h6l1 4-2.500 7h-3L8 13zM8.500 11L4 13M15.500 11l4.500 2M10.500 20l1.500 2l1.500-2", j: "M8 11v10M4.500 3v5a3.500 3.500 0 0 0 7 0V3M8 3v5M18 21V3c-3 2-4 6-3 10h3", k: "M5 8h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 9h2a2 2 0 0 1 0 5h-2M8 5V3M12 5V3", l: "M7 10a5 5 0 0 1 10 0zM8 12l4 9l4-9", z: "M5 20V9h3v2h2V9h4v2h2V9h3v11zM10 20v-4h4v4M5 9V6M19 9V6", m: "M4 9l8-5l8 5zM6 11v7M10 11v7M14 11v7M18 11v7M4 20h16", s: "M12 3l2.6 5.6l6 .7l-4.500 4.100l1.200 6L12 16.400l-5.300 3l1.200-6L3.400 9.300l6-.7z", c: "M12 3v18M7 8h10", t: "M5 19L10 8l4 6l2-3l4 8zM16 6a1.500 1.500 0 1 0 .1 0", o: "M12 21v-6M12 3l6 12H6z", h: "M4 6v13M4 15h16v4M20 15v-2a3 3 0 0 0-3-3h-7v5M7 11a1.500 1.500 0 1 0 .1 0", x: "M8 20V5h5a4 4 0 0 1 0 9H8" };
  const PD = {};
  const znak = (c, x, y, r, kol, zn, wy2) => {
    c.beginPath();
    c.arc(x, y, r + (wy2 ? 3 : 0), 0, 7);
    c.fillStyle = kol;
    c.fill();
    c.lineWidth = wy2 ? 3 : 1.6;
    c.strokeStyle = "#fff";
    c.stroke();
    const s = r * 1.45 / 24;
    c.save();
    c.translate(x - 12 * s, y - 12 * s);
    c.scale(s, s);
    c.lineWidth = 2.5;
    c.strokeStyle = kol === "#f6c21c" ? "#17301f" : "#fff";
    c.stroke(PD[zn] = PD[zn] || new Path2D(ZN[zn]));
    c.restore();
  };
  let TR = null;
  const trasaR = () => TR && TR.wyp ? TR : P.stanP().moj && P.S().items.length ? P.dzien() : null;
  const etyk = (c, X, Y, zz, wol, nap, nar) => {
    if (zz < 15.4) [].concat(...VK.map((n) => S(n) && S(n).n || [])).sort((a, b) => a[3] - b[3]).filter((q, i, L) => L.findIndex((w) => w[0] === q[0] && Math.abs(w[1] - q[1]) < 0.05 && Math.abs(w[2] - q[2]) < 0.04) === i).forEach((q) => {
      if (q[3] > 1 && zz < (q[3] > 2 ? 13.6 : 12.2)) return;
      const x = X(q[1]), y = Y(q[2]);
      if (!nar(x, y, 30)) return;
      const f = q[3] === 0 ? 16 : q[3] === 1 ? 14 : 12.5;
      c.font = "".concat(q[3] < 2 ? 700 : 600, " ").concat(f, 'px "Radio Canada Big",system-ui,sans-serif');
      const w = c.measureText(q[0]).width;
      const d = (q[3] < 2 ? [0, 20, -20, 34] : [0]).find((d2) => wol(x - w / 2 - 2, y + d2 - f / 2 - 2, w + 4, f + 4));
      if (d !== void 0) nap(q[0], x, y + d, f, "#17402f", q[3] < 2 ? 700 : 600);
    });
  };
  const ODS = [[0, 0]];
  [24, 40, 56, 72].forEach((o) => {
    for (let k2 = 0; k2 < 8; k2++) ODS.push([Math.round(o * Math.cos(k2 * Math.PI / 4)), Math.round(o * Math.sin(k2 * Math.PI / 4))]);
  });
  const GRP = {};
  const grupy = (DD, zz) => {
    const q = Math.floor(zz * 2) / 2, kl = q + DD.map((d) => d[1]).join() + WSZ.filter((x) => wl[x]).join();
    if (GRP.k === kl) return GRP.v;
    const G = {}, W2 = /* @__PURE__ */ new Set(), L = [], TY = [], px = 256 * Math.pow(2, q) / 360, kb = Math.cos(cy * Math.PI / 180);
    DD.forEach(([D, m]) => {
      for (const g in D.d) for (const c1 in D.d[g]) for (const w of D.d[g][c1]) {
        const u = warst(c1, w);
        if (!u || !wl[u] || w[2] === void 0) continue;
        const n = JEDZ.indexOf(u) >= 0 ? "je" : u;
        if (n !== "je" && zz >= 14.6) break;
        (G[n] = G[n] || []).push([w[2], w[3], w, c1, m]);
      }
      if (wl.ka || wl.re) D.g.forEach((w) => {
        if (!w[4]) TY.push([w[2], w[3], 9, "je", 0]);
      });
    });
    for (const n in G) {
      const je = n === "je", R = (zz < 10.6 ? 34 : je ? 56 : 40) / px, mn = zz < 14.6 ? 1 : 3, od = (zz < 10.6 ? 38 : je ? 72 : 46) / px, M = [], S1 = G[n].sort((a, b) => a[0] - b[0]), bl = (a, b) => Math.hypot(a[0] - b[0], (a[1] - b[1]) / kb) < R;
      if (je) TY.forEach((x) => M.push(x));
      const N = S1.map((a, i) => {
        const o = [];
        for (let j = i; j >= 0 && a[0] - S1[j][0] < R; j--) if (bl(a, S1[j])) o.push(S1[j]);
        for (let j = i + 1; j < S1.length && S1[j][0] - a[0] < R; j++) if (bl(a, S1[j])) o.push(S1[j]);
        return o;
      }).sort((a, b) => b.length - a.length);
      N.forEach((o) => {
        const m = o.filter((w) => !W2.has(w[2]));
        if (m.length < mn) return;
        m.forEach((w) => W2.add(w[2]));
        M.push([m.reduce((s, w) => s + w[0], 0) / m.length, m.reduce((s, w) => s + w[1], 0) / m.length, m.length, n, m.length === 1 ? m[0] : 0, m[0]]);
      });
      for (let zm = 1; zm; ) {
        zm = 0;
        for (let i = 0; i < M.length && !zm; i++) for (let j = i + 1; j < M.length; j++) {
          const a = M[i], b = M[j];
          if (Math.hypot(a[0] - b[0], (a[1] - b[1]) / kb) < od) {
            const s = a[2] + b[2];
            M[i] = [(a[0] * a[2] + b[0] * b[2]) / s, (a[1] * a[2] + b[1] * b[2]) / s, s, n, 0, a[5] || b[5]];
            M.splice(j, 1);
            zm = 1;
            break;
          }
        }
      }
      M.sort((a, b) => b[2] - a[2]).forEach((x) => L.push(x));
    }
    const J1 = JEDZ.filter((x) => wl[x]);
    L.jz = J1.length === 1 ? { kw: "k", lo: "l" }[J1[0]] || "j" : "j";
    GRP.k = kl;
    return GRP.v = { L, W: W2 };
  };
  const duze = (c, X, Y, zz, wol, nar, L, jz) => L.forEach((q) => {
    const x = X(q[0]), y = Y(q[1]), je = q[3] === "je", w = q[4] && q[4][2], R = q[5] ? RO[q[5][3]] : RO.r, ko2 = q[5] && FG[q[5][2][1]], n = q[2], r0 = je ? n < 3 ? 10 : Math.min(24, 15 + Math.sqrt(n) * 1.1) : n < 2 ? ko2 ? 11 : 9 : Math.min(20, 11 + Math.sqrt(n) * 1.1), r = zz < 10.6 ? Math.min(13, r0) : r0;
    if (!nar(x, y, 30)) return;
    if (w && wyb && wyb.la === w[3] && wyb.lo === w[2]) return;
    const d = (je && n > 2 ? ODS : n > 1 ? ODS.slice(0, 17) : ODS.slice(0, 1)).slice(0, zz < 10.6 ? 9 : 99).find((d2) => wol(x + d2[0] - r - 2, y + d2[1] - r - 2, 2 * r + 4, 2 * r + 4)) || (je && n > 2 && zz > 12 ? [0, 0] : 0);
    if (!d) return;
    const a = x + d[0], b = y + d[1];
    znak(c, a, b, r, ko2 ? ko2[0] : R[2], ko2 ? ko2[1] : je && n > 1 ? jz : R[3]);
    pk.push([a, b, r + 5, () => {
      if (w) return kartaM(q[4][3], w, q[4][4]);
      karta("");
      idz(q[0], q[1], Math.min(16.8, z + (zz < 12 ? 2 : 1.5)));
    }]);
  });
  const wlasne = (c, X, Y, zz, wol, nap) => {
    if (wl.le) pk = pk.concat(LEGENDY.rysuj("e", c, X, Y, zz, W, H, wol, nap, (q) => kartaW("e", q)));
    if (wl.kl) pk = pk.concat(SPORT.rysuj("w", c, X, Y, zz, W, H, wol, nap, (q) => kartaW("k", q)));
    if (wl.or) pk = pk.concat(SPORT.rysuj("o", c, X, Y, zz, W, H, wol, nap, (q) => kartaW("o", q)));
  };
  const miastaP = (c, X, Y, wol, nap) => {
    if (typeof MIASTA === "undefined") return;
    for (const m in MIASTA) if (MI[m] && m !== "kazimierz") {
      const q = MIASTA[m], x = X(q.lon), y = Y(q.lat);
      if (x < 0 || y < 0 || x > W || y > H) continue;
      const n = q.nazwa[en()];
      c.beginPath();
      c.arc(x, y, 2.6, 0, 7);
      c.fillStyle = "#17402f";
      c.fill();
      c.font = '700 12px "Radio Canada Big",system-ui,sans-serif';
      const w = c.measureText(n).width, d = [[0, -11], [0, 12], [w / 2 + 8, 0], [-w / 2 - 8, 0]].find((d2) => x + d2[0] - w / 2 > 2 && x + d2[0] + w / 2 < W - 2 && wol(x + d2[0] - w / 2 - 1, y + d2[1] - 7, w + 2, 14));
      if (d) nap(n, x + d[0], y + d[1], 12, "#17402f", 700);
    }
  };
  const pin = (c, X, Y, zz, wol, nap) => {
    const DZ = trasaR();
    pk = [];
    if (zz < LZ) return krajN(c, X, Y, wol, nap);
    const DD = VK.filter((n2) => DM[n2 + "!"]).map((n2) => [DM[n2 + "!"], n2]), n = en();
    const nar = (x, y, r2) => x > -r2 && y > -r2 && x < W + r2 && y < H + r2;
    if (DZ) {
      const L = DZ.linie || [];
      [["#fffdf6", 9], ["#c42a27", 5]].forEach(([k1, w1]) => {
        c.strokeStyle = k1;
        c.lineWidth = w1;
        L.forEach(([o, f]) => {
          if (f) return;
          c.beginPath();
          o.forEach((q, i) => i ? c.lineTo(X(q[0]), Y(q[1])) : c.moveTo(X(q[0]), Y(q[1])));
          c.stroke();
        });
      });
    }
    if (wyb && wyb.la !== void 0) {
      const x = X(wyb.lo), y = Y(wyb.la);
      wol(x - 15, y - 15, 30, 30);
      znak(c, x, y, 14, wyb.kol || "#17402f", wyb.zn || "z", 1);
      if (nar(x, y, 20)) pk.push([x, y, 20, wyb.f]);
    }
    if (DZ && DZ.start && DZ.s.length) {
      const x = X(DZ.start[0]), y = Y(DZ.start[1]);
      if (nar(x, y, 20)) {
        wol(x - 14, y - 14, 28, 28);
        c.beginPath();
        c.arc(x, y, 11, 0, 7);
        c.fillStyle = "#17402f";
        c.fill();
        c.lineWidth = 3;
        c.strokeStyle = "#fff";
        c.stroke();
        c.beginPath();
        c.arc(x, y, 4, 0, 7);
        c.fillStyle = "#fff";
        c.fill();
      }
    }
    if (DZ) DZ.s.forEach((q) => {
      if (!q.la) return;
      const x = X(q.lo), y = Y(q.la);
      if (!nar(x, y, 20)) return;
      wol(x - 16, y - 16, 32, 32);
      c.beginPath();
      c.arc(x, y, 15, 0, 7);
      c.fillStyle = "#fff";
      c.fill();
      c.beginPath();
      c.arc(x, y, 12.5, 0, 7);
      c.fillStyle = q.ok ? "#6f9a7d" : { o: "#1f5fa8", r: "#c42a27", s: "#f6c21c", z: "#23783b" }[q.k] || "#17402f";
      c.fill();
      c.fillStyle = q.k === "s" && !q.ok ? "#17301f" : "#fff";
      c.font = '800 15px "Alegreya Sans",sans-serif';
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(q.ok ? "✓" : q.nr, x, y + 1);
      pk.push([x, y, 20, () => kartaP(q.n, q.la, q.lo, q.o)]);
    });
    if (ja) wol(X(ja[0]) - 11, Y(ja[1]) - 11, 22, 22);
    if (zz < 10.6) miastaP(c, X, Y, wol, nap);
    const GR = zz < 16.6 ? grupy(DD, zz) : null, da = zz < 10.6, jedz = () => {
      wlasne(c, X, Y, zz, wol, nap);
      if (GR) duze(c, X, Y, zz, wol, nar, GR.L.filter((q) => q[3] === "je"), GR.L.jz);
    };
    if (da) jedz();
    if (wl.top) DD.forEach(([D, m]) => D.t.forEach((q) => {
      const x = X(q[2]), y = Y(q[3]);
      if (!nar(x, y, 20) || wyb && wyb.la === q[3] && wyb.lo === q[2]) return;
      const kk = zz > 14.4 && KOLEK.zna(q[3], q[2]), ob = kk && KOLEK.obraz(kk, maluj);
      if (ob) {
        const h = zz > 16 ? 64 : 50, w = h * 128 / 158;
        if (!wol(x - w / 2, y - h + 8, w, h)) return;
        c.drawImage(ob, x - w / 2, y - h + 8, w, h);
        if (KOLEK.ma(kk)) {
          c.beginPath();
          c.arc(x + w / 2 - 4, y - h + 16, 8, 0, 7);
          c.fillStyle = "#23783b";
          c.fill();
          c.lineWidth = 2;
          c.strokeStyle = "#fff";
          c.stroke();
          c.beginPath();
          c.moveTo(x + w / 2 - 8, y - h + 16);
          c.lineTo(x + w / 2 - 5, y - h + 19);
          c.lineTo(x + w / 2, y - h + 13);
          c.stroke();
        }
        pk.push([x, y - h / 2 + 8, w / 2 + 4, () => kartaT(q, m), h / 2 + 4]);
        c.font = '700 13.500px "Radio Canada Big",system-ui,sans-serif';
        const s = c.measureText(q[0]).width;
        if (wol(x - s / 2, y + 9, s, 16)) nap(q[0], x, y + 17, 13.5, "#17402f", 700);
        return;
      }
      const r2 = zz < 10.6 ? 7 : zz < 13 ? 10 : 15;
      if (!wol(x - r2, y - r2, 2 * r2, 2 * r2)) return;
      c.beginPath();
      c.arc(x, y, r2, 0, 7);
      c.fillStyle = "#1f5fa8";
      c.fill();
      c.lineWidth = 2.4;
      c.strokeStyle = "#fff";
      c.stroke();
      c.fillStyle = "#ffd34d";
      c.font = "800 ".concat(r2 * 1.35, "px system-ui,sans-serif");
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("★", x, y + 0.5);
      pk.push([x, y, r2 + 6, () => kartaT(q, m)]);
      if (zz > 13.4) {
        c.font = '700 13.5px "Radio Canada Big",system-ui,sans-serif';
        const w = c.measureText(q[0]).width;
        if (wol(x - w / 2, y + r2 + 2, w, 16)) nap(q[0], x, y + r2 + 10, 13.5, "#17402f", 700);
      }
    }));
    if (!da && zz < 13) etyk(c, X, Y, zz, wol, nap, nar);
    if (!da) jedz();
    if (zz >= 13) etyk(c, X, Y, zz, wol, nap, nar);
    if (GR) duze(c, X, Y, zz, wol, nar, GR.L.filter((q) => q[3] !== "je"), "j");
    miastaK(c, X, Y, zz, wol, nap);
    WOD.forEach(([u, w]) => {
      if (wl[u]) pk = pk.concat(WODA.rysuj(w, c, X, Y, zz, W, H, wol, nap, (q) => kartaW(w, q)));
    });
    SZK.forEach((x) => {
      if (wl["q" + x]) pk = pk.concat(SZL.rysuj(x, c, X, Y, zz, W, H, wol, nap, (q) => kartaW("q" + x, q)));
    });
    if (zz < 14.6) return;
    const r = zz < 15.6 ? 7 : zz < 16.8 ? 10 : 12, pp = [];
    for (const c1 of "szmcqthnaogrpflkix") for (const [D, m] of DD) for (const g in D.d) {
      const L = D.d[g][c1];
      if (L) for (const w of L) {
        if (!wl[warst(c1, w)] || GR && GR.W.has(w)) continue;
        const x = X(w[2]), y = Y(w[3]);
        if (nar(x, y, 12)) pp.push([x, y, c1, w, m]);
      }
    }
    pp.sort((a, b) => !!FG[b[3][1]] - !!FG[a[3][1]]);
    const od = zz < 15.6 ? 5 : 2;
    pp.filter((q) => !(wyb && wyb.la === q[3][3] && wyb.lo === q[3][2]) && !(DZ && DZ.s.some((s) => s.la && Math.abs(s.la - q[3][3]) < 12e-5 && Math.abs(s.lo - q[3][2]) < 18e-5)) && wol(q[0] - r - od, q[1] - r - od, 2 * (r + od), 2 * (r + od))).forEach((q) => {
      const R = RO[q[2]], ko2 = FG[q[3][1]];
      znak(c, q[0], q[1], ko2 ? r + 3 : r, ko2 ? ko2[0] : R[2], ko2 ? ko2[1] : R[3]);
      q.k = 1;
      pk.push([q[0], q[1], r + 7, () => kartaM(q[2], q[3], q[4])]);
    });
    if (zz > 16.2) pp.forEach((q) => {
      if (!q.k || q[2] === "x") return;
      const s = nazM(q[2], q[3]).slice(0, 26);
      c.font = '600 12px "Radio Canada Big",system-ui,sans-serif';
      const w = c.measureText(s).width;
      if (wol(q[0] - w / 2, q[1] + r + 1, w, 14)) nap(s, q[0], q[1] + r + 8, 12, RO[q[2]][2] === "#f6c21c" ? "#2b2b2b" : RO[q[2]][2], 600);
    });
  };
  const naP = (n, cale) => {
    const q = NA[PO[n] || PO[n.charAt(0).toLowerCase() + n.slice(1)]];
    return q ? cale ? q[en()].replace(/^Powiat/, "powiat") : q[en()].replace(/^Powiat /, "") : n;
  };
  const naR = (b, mx) => {
    const kb = Math.cos((b[1] + b[3]) / 2 * Math.PI / 180), u = Math.min((W - 50) / Math.max(b[2] - b[0], 2e-3), (H - 50) * kb / Math.max(b[3] - b[1], 2e-3));
    return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2, Math.max(5, Math.min(mx || 14.5, Math.log2(u * 360 / 256)))];
  };
  const kartaW = (m, q, lec) => {
    if (!q) return karta("");
    info("");
    const M = MODU(m), r = M.karta(q, naP);
    karta(r.h.replace("__GUZ__", guzP(r.q)));
    B.classList.add("plwo");
    wyb = { q: r.q, f: () => kartaW(m, q) };
    M.wyb(q);
    if (lec) lot(...naR(q.b), 500);
    maluj();
  };
  const zdejm = () => {
    if (window.WODA) {
      WODA.wyb(null);
      SPORT.wyb(null);
      LEGENDY.wyb(null);
      SZL.wyb(null);
    }
    B.classList.remove("plwo");
  };
  const wczW = () => {
    if (SZK.some((x) => wl["q" + x]) && !SZL.jest()) SZL.wczytaj().then(maluj, () => info(t().bl));
    if (!WOD.some((q) => wl[q[0]]) || WODA.jest()) return;
    WODA.wczytaj().then(() => {
      maluj();
      if (!$("plu").hidden) panel();
    }, () => info(t().bl));
  };
  const zmien = () => {
    zapisz();
    wczW();
    maluj();
  }, wlacz = (u) => {
    if (wl[u]) return;
    wl = Object.assign({}, wl, { [u]: 1 });
    zmien();
    filtry();
  };
  const kaf = (k2, x, y) => {
    const n = k2 + "/" + x + "-" + y, s = S(k2);
    let q = KAF.get(n);
    if (q) {
      KAF.delete(n);
      KAF.set(n, q);
      return q.d;
    }
    q = { d: null };
    KAF.set(n, q);
    if (KAF.size > 90) KAF.delete(KAF.keys().next().value);
    czeka++;
    fetch("plan/" + n + ".bin").then((r) => {
      if (!r.ok) throw 0;
      return r.arrayBuffer();
    }).then((b) => {
      q.d = czyt(b, x * s.x * s.u, y * s.y * s.u, s.u);
      if ($("pli").textContent === t().bl) info("");
    }).catch(() => {
      KAF.delete(n);
      info(t().bl);
    }).then(() => {
      czeka--;
      maluj();
    });
    return null;
  };
  const LUBB = [21.63, 50.27, 24.13, 52.28], POLB = [14.1, 49, 24.16, 54.85], rozw = (l) => {
    const o = new Float64Array(l.length);
    let a = 0, b = 0;
    for (let i = 0; i < l.length; i += 2) {
      a += l[i];
      b += l[i + 1];
      o[i] = a / 1e4;
      o[i + 1] = b / 1e4;
    }
    return o;
  };
  const KRJ = { v: null }, wczKr = () => {
    if (!KRJ.p) KRJ.p = fetch("plan/kraj.json").then((r) => {
      if (!r.ok) throw 0;
      return r.json();
    }).then((s) => {
      KRJ.o = s.o;
      KRJ.w = s.w.map((q) => ({ k: q[0], n: [q[1], q[2]], x: q[3], y: q[4], a: q[5].map(rozw) }));
      KRJ.k = s.k.map(rozw);
      KRJ.m = s.m;
      const i = new Image();
      i.onload = () => {
        KRJ.v = i;
        maluj();
      };
      i.src = "plan/kraj.webp";
      maluj();
    }).catch(() => {
      KRJ.p = null;
    });
  }, wczKd = () => KRJ.q || (KRJ.q = fetch("plan/kraj.bin").then((r) => {
    if (!r.ok) throw 0;
    return r.arrayBuffer();
  }).then((b) => {
    KRJ.d = czyt(b, KRJ.o[0], KRJ.o[1], KRJ.o[2]);
    maluj();
  }).catch(() => {
    setTimeout(() => {
      KRJ.q = null;
    }, 8e3);
  })), zaGr = () => {
    const l = KRJ.w.find((q) => q.k === "06").a, a = W / 2 / pdd(), b = H / 2 / pdd() * ko();
    for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) if (!l.some((o) => wsr(o, cx + a * i / 2, cy + b * j / 2))) return true;
    return false;
  };
  const sciK = (c, X, Y, L) => {
    c.beginPath();
    L.forEach((o) => {
      for (let i = 0; i < o.length; i += 2) i ? c.lineTo(X(o[i]), Y(o[i + 1])) : c.moveTo(X(o[0]), Y(o[1]));
      c.closePath();
    });
  };
  const ziemia = (c, w, h, X, Y) => {
    c.fillStyle = KRJ.k ? "#e9e7df" : "#f5f2ea";
    c.fillRect(0, 0, w, h);
    if (KRJ.k) {
      sciK(c, X, Y, KRJ.k);
      c.fillStyle = "#f5f2ea";
      c.fill();
    }
  };
  const KG = [13.5, 48.85, 24.95, 55.75], krajO = () => {
    const zk = 8.2, pd = 256 * Math.pow(2, zk) / 360, la = (KG[1] + KG[3]) / 2, kr = Math.cos(la * Math.PI / 180), w = Math.round((KG[2] - KG[0]) * pd), h = Math.round((KG[3] - KG[1]) * pd / kr), v = document.createElement("canvas");
    v.width = w;
    v.height = h;
    const g = v.getContext("2d"), X = (x) => (x - KG[0]) * pd, Y = (y) => (KG[3] - y) * pd / kr;
    ziemia(g, w, h, X, Y);
    rys(g, w, h, (KG[0] + KG[2]) / 2, la, zk, [KRJ.d], { rower: 0, bez: 1 });
    [[0, Y(54.99), 0, Y(54.85)], [X(14), 0, X(14.35), 0], [X(20.7), 0, X(20.3), 0]].forEach((q) => {
      const e = g.createLinearGradient(...q);
      e.addColorStop(0, "rgba(233,231,223,1)");
      e.addColorStop(1, "rgba(233,231,223,0)");
      g.fillStyle = e;
      if (q[1] !== q[3]) g.fillRect(0, 0, w, q[3]);
      else if (q[0] < q[2]) g.fillRect(0, 0, q[2], Y(53.95));
      else g.fillRect(q[2], 0, w - q[2], Y(54.46));
    });
    return v;
  }, krajR = (c) => {
    const p = pdd(), py = p / ko();
    c.fillStyle = KRJ.k ? "#e9e7df" : "#f5f2ea";
    c.fillRect(0, 0, W, H);
    if (KRJ.v) c.drawImage(KRJ.v, (KG[0] - cx) * p + W / 2, H / 2 - (KG[3] - cy) * py, (KG[2] - KG[0]) * p, (KG[3] - KG[1]) * py);
  };
  const wojT = (x, y) => KRJ.w && KRJ.w.find((q) => q.a.some((o) => wsr(o, x, y)));
  const kartaR = (q) => {
    karta("<h3>".concat(q.n[en()], "</h3><p>").concat(t().woj, "</p>"));
    wyb = { f: () => kartaR(q) };
  }, doLub = () => lot(...naR(LUBB), 650);
  const miastaK = (c, X, Y, zz, wol, nap) => {
    if (!KRJ.w) return;
    if (zz < 10.6) KRJ.w.forEach((q) => {
      const x = X(q.x), y = Y(q.y);
      if (q.k === "06" || x < 40 || y < 14 || x > W - 40 || y > H - 14) return;
      c.font = '700 13px "Radio Canada Big",system-ui,sans-serif';
      const w = c.measureText(q.n[en()]).width;
      if (wol(x - w / 2 - 3, y - 9, w + 6, 18)) {
        nap(q.n[en()], x, y, 13, "#5b6f63", 700);
        pk.push([x, y, w / 2 + 4, () => kartaR(q), 14]);
      }
    });
    const mn = zz < 8 ? 15e4 : zz < 9 ? 6e4 : zz < 10.6 ? 2e4 : zz < 12 ? 6e3 : 0;
    KRJ.m.forEach((q) => {
      if (q[3] < mn) return;
      const x = X(q[1]), y = Y(q[2]);
      if (x < 0 || y < 0 || x > W || y > H) return;
      const f = q[3] > 15e4 ? 14 : 12;
      c.font = "700 ".concat(f, 'px "Radio Canada Big",system-ui,sans-serif');
      const w = c.measureText(q[0]).width, dd = zz < 12.5 ? [[0, -11], [0, 12], [w / 2 + 8, 0], [-w / 2 - 8, 0]] : [[0, 0]], d = dd.find((d2) => x + d2[0] - w / 2 > 2 && x + d2[0] + w / 2 < W - 2 && wol(x + d2[0] - w / 2 - 1, y + d2[1] - 8, w + 2, 16));
      if (!d) return;
      if (zz < 12.5) {
        c.beginPath();
        c.arc(x, y, 2.6, 0, 7);
        c.fillStyle = "#4d6054";
        c.fill();
      }
      nap(q[0], x + d[0], y + d[1], f, "#33483c", 700);
    });
  };
  const krajN = (c, X, Y, wol, nap) => {
    if (!KRJ.w) return;
    const l = KRJ.w.find((q) => q.k === "06"), n = l.n[en()];
    c.font = '700 14px "Radio Canada Big",system-ui,sans-serif';
    const w = c.measureText(n).width + 20, x = Math.min(W - w / 2 - 4, X(l.x)), y = Y(l.y);
    wol(x - w / 2, y - 15, w, 30);
    c.beginPath();
    if (c.roundRect) c.roundRect(x - w / 2, y - 14, w, 28, 14);
    else c.rect(x - w / 2, y - 14, w, 28);
    c.fillStyle = "#17402f";
    c.fill();
    c.lineWidth = 2;
    c.strokeStyle = "#fff";
    c.stroke();
    c.fillStyle = "#fff";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(n, x, y);
    pk.push([x, y, w / 2 + 4, doLub, 20]);
    KRJ.w.forEach((q) => {
      if (q === l) return;
      const s = q.n[en()].replace(/([- ])/g, "$1|").split("|");
      let x2 = X(q.x);
      const y2 = Y(q.y), f = 12;
      c.font = "700 ".concat(f, 'px "Radio Canada Big",system-ui,sans-serif');
      const w2 = Math.max(...s.map((a) => c.measureText(a).width)), h = s.length * 13;
      if (x2 < -20 || x2 > W + 20 || y2 < -20 || y2 > H + 20) return;
      x2 = Math.max(w2 / 2 + 4, Math.min(W - w2 / 2 - 4, x2));
      const d = [[0, 0], [0, -12], [0, 12], [0, -24], [0, 24]].find((d2) => wol(x2 - w2 / 2 - 1, y2 + d2[1] - h / 2, w2 + 2, h));
      if (!d) return;
      s.forEach((a, i) => nap(a.trim(), x2, y2 + d[1] + (i - (s.length - 1) / 2) * 13, f, "#33483c", 700));
      pk.push([x2, y2 + d[1], Math.max(22, w2 / 2 + 4), () => kartaR(q), 22]);
    });
  };
  const ZR = 9, RG = [21.5, 50.2, 24.25, 52.35], REG = { v: null, m: {} }, krokR = () => {
    REG.c = 0;
    if (B.hidden || z >= ZR + 0.4) return;
    const n = Object.keys(BN).find((n2) => OG[n2 + "!"] && !REG.m[n2]);
    if (!n) return maluj();
    const pd = 256 * Math.pow(2, ZR) / 360, kr = Math.cos((RG[1] + RG[3]) / 2 * Math.PI / 180), w = Math.round((RG[2] - RG[0]) * pd), h = Math.round((RG[3] - RG[1]) * pd / kr), sk = 1.6;
    if (!REG.v) {
      REG.v = document.createElement("canvas");
      REG.v.width = w * sk;
      REG.v.height = h * sk;
      REG.kr = kr;
    }
    const g = REG.v.getContext("2d");
    g.setTransform(sk, 0, 0, sk, 0, 0);
    rys(g, w, h, (RG[0] + RG[2]) / 2, (RG[1] + RG[3]) / 2, ZR, [OG[n + "!"]], { rower: 0, bez: 1 });
    REG.m[n] = 1;
    maluj();
    REG.c = setTimeout(krokR, 30);
  };
  const regR = (c) => {
    if (!REG.c && Object.keys(BN).some((n) => OG[n + "!"] && !REG.m[n])) REG.c = setTimeout(krokR, 30);
    krajR(c);
    if (!REG.v) return;
    const p = pdd(), py = p / ko();
    c.drawImage(REG.v, (RG[0] - cx) * p + W / 2, H / 2 - (RG[3] - cy) * py, (RG[2] - RG[0]) * p, (RG[3] - RG[1]) * py);
  };
  const OBR = { v: null, ms: 0, t: 0 }, pelny = () => {
    OBR.c = 0;
    wr = null;
    if (B.hidden || !W) return;
    const a = performance.now();
    caly();
    OBR.ms = performance.now() - a;
    OBR.x = cx;
    OBR.y = cy;
    OBR.z = z;
    OBR.W = W;
    OBR.H = H;
    if (OBR.ms > 24) {
      const v = OBR.v || (OBR.v = document.createElement("canvas"));
      v.width = cv.width;
      v.height = cv.height;
      v.getContext("2d").drawImage(cv, 0, 0);
    }
  };
  const teraz = () => {
    wr = null;
    if (B.hidden || !W) return;
    const ruch = OBR.x !== cx || OBR.y !== cy || OBR.z !== z;
    if (!(ruch && OBR.ms > 24 && OBR.v && OBR.W === W && OBR.H === H && Math.abs(OBR.z - z) < 2.5)) {
      clearTimeout(OBR.c);
      OBR.c = 0;
      return pelny();
    }
    const d = cv.width / W, p = pdd(), k1 = Math.pow(2, z - OBR.z), w = W * k1, h = H * k1;
    g2.setTransform(d, 0, 0, d, 0, 0);
    if (z < ZR + 1.4) regR(g2);
    else {
      g2.fillStyle = "#f5f2ea";
      g2.fillRect(0, 0, W, H);
    }
    g2.drawImage(OBR.v, W / 2 - (cx - OBR.x) * p - w / 2, H / 2 + (cy - OBR.y) * p / ko() - h / 2, w, h);
    podz();
    const mi = cx + "|" + cy + "|" + z;
    if (OBR.c && OBR.mi === mi) return;
    OBR.mi = mi;
    clearTimeout(OBR.c);
    OBR.c = setTimeout(pelny, pal.size ? 170 : 110);
  };
  const granP = () => {
    if (KRJ.w && z < 15.5) {
      const p = pdd(), py = p / ko();
      sciK(g2, (x) => (x - cx) * p + W / 2, (y) => H / 2 - (y - cy) * py, [].concat(...KRJ.w.map((q) => q.a)));
      g2.strokeStyle = "rgba(91,72,120,.6)";
      g2.lineWidth = z < LZ ? 1.2 : z < 10.6 ? 1.8 : 2.6;
      g2.stroke();
    }
    if (z < 15.5 && z >= LZ) {
      const p = pdd(), py = p / ko();
      g2.beginPath();
      [].concat(...VK.map((n) => S(n) ? S(n).g : [])).forEach((l) => {
        let x = 0, y = 0;
        for (let i = 0; i < l.length; i += 2) {
          x += l[i];
          y += l[i + 1];
          const X = (x / 1e4 - cx) * p + W / 2, Y = H / 2 - (y / 1e4 - cy) * py;
          i ? g2.lineTo(X, Y) : g2.moveTo(X, Y);
        }
      });
      g2.strokeStyle = z < 10.6 ? "rgba(23,64,47,.32)" : "#17402f";
      g2.lineWidth = z < 10.6 ? 1.2 : 2;
      g2.setLineDash(z < 10.6 ? [5, 4] : [8, 5]);
      g2.stroke();
      g2.setLineDash([]);
    }
  };
  const caly = () => {
    const d = Math.min(2, window.devicePixelRatio || 1);
    g2.setTransform(d, 0, 0, d, 0, 0);
    const D = [], pw = W / 2 / pdd(), ph = H / 2 / pdd() * ko();
    VK = Object.keys(BN).filter((n) => {
      const b = BN[n];
      return n === k || b[0] < cx + pw && b[2] > cx - pw && b[1] < cy + ph && b[3] > cy - ph;
    });
    VK.forEach((n) => {
      const s = S(n), og = OG[n + "!"];
      if (!s || !DM[n + "!"] || !og) {
        if (!ZLE[n]) {
          ZLE[n] = 1;
          Promise.all([wezS(n), wezM(n), wezO(n)]).then(() => {
            delete ZLE[n];
            zmK();
            maluj();
          }, () => {
            setTimeout(() => {
              delete ZLE[n];
            }, 8e3);
            if (n === k) info(t().bl);
          });
        }
        if (!s) return;
      }
      if (z < ZR + 0.4) return;
      if (z < 14.2) {
        if (og) D.push(og);
        return;
      }
      const D0 = D.length;
      {
        const w = s.x * s.u, h = s.y * s.u, a = W / 2 / pdd(), b = H / 2 / pdd() * ko();
        for (let x = Math.floor((cx - a) / w); x <= Math.floor((cx + a) / w); x++) for (let y = Math.floor((cy - b) / h); y <= Math.floor((cy + b) / h); y++) if (s.z.has(x + "-" + y)) {
          const q = kaf(n, x, y);
          if (q) D.push(q);
        }
      }
      if (D.length === D0 && og) D.push(og);
    });
    const DR = z < ZR + 0.4;
    if (DR) regR(g2);
    else {
      const p = pdd(), py = p / ko();
      ziemia(g2, W, H, (x) => (x - cx) * p + W / 2, (y) => H / 2 - (y - cy) * py);
      if (KRJ.d) D.unshift(KRJ.d);
      else if (KRJ.w && zaGr()) wczKd();
    }
    rys(g2, W, H, cx, cy, z, D, { bez: 1, rower: wl.ro ? 1 : 0, pin, pod: (c, X, Y) => {
      granP();
      WOD.forEach(([u, w]) => {
        if (wl[u]) WODA.rysuj(w, c, X, Y, z, W, H, 0, 0, 0, 1);
      });
      SZK.forEach((x) => {
        if (wl["q" + x]) SZL.rysuj(x, c, X, Y, z, W, H, 0, 0, 0, 1);
      });
    } });
    jaKr();
    podz();
  };
  const jaKr = () => {
    if (!ja) return;
    const p = pdd(), x = (ja[0] - cx) * p + W / 2, y = H / 2 - (ja[1] - cy) * p / ko();
    g2.beginPath();
    g2.arc(x, y, 20, 0, 7);
    g2.fillStyle = "rgba(26,115,232,.2)";
    g2.fill();
    g2.beginPath();
    g2.arc(x, y, 9, 0, 7);
    g2.fillStyle = "#1a73e8";
    g2.fill();
    g2.lineWidth = 3;
    g2.strokeStyle = "#fff";
    g2.stroke();
  };
  const podz = () => {
    const m = 111320 * ko() / pdd(), L = [20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4, 5e4, 1e5, 2e5], q = L.filter((x) => x / m <= 96).pop() || 20, e = $("plsk");
    e.style.width = Math.round(q / m) + "px";
    const s = q < 1e3 ? q + " m" : q / 1e3 + " km";
    if (e.textContent !== s) e.textContent = s;
  };
  const ZLE = {};
  const maluj = () => {
    if (!wr) wr = requestAnimationFrame(teraz);
  };
  const gran = () => {
    LZ = naR(LUBB)[2] - 0.35;
    MINZ = KRJ.w ? naR(POLB)[2] - 0.05 : LZ + 0.2;
    if (z < MINZ) z = MINZ;
    if (KRJ.w) {
      const sr = (v, a, b, h) => a + h > b - h ? (a + b) / 2 : Math.max(a + h, Math.min(b - h, v));
      cx = sr(cx, POLB[0], POLB[2], W / pdd() * 0.36);
      cy = sr(cy, POLB[1], POLB[3], H / pdd() * ko() * 0.36);
    } else if (!Object.keys(BN).some((n) => wBN(n, cx, cy, 0.01))) {
      const b = BN[k];
      cx = Math.max(b[0] - 0.01, Math.min(b[2] + 0.01, cx));
      cy = Math.max(b[1] - 0.01, Math.min(b[3] + 0.01, cy));
    }
    zmK();
  };
  let ani = null;
  const idz = (x, y, n) => {
    const a = [cx, cy, z];
    cx = x;
    cy = y;
    const mz = maxZ();
    n = Math.min(n || z, mz);
    if (matchMedia("(prefers-reduced-motion:reduce)").matches || Math.abs(x - a[0]) + Math.abs(y - a[1]) > 0.05) {
      z = n;
      return maluj();
    }
    const t0 = performance.now();
    cancelAnimationFrame(ani);
    const f = (q) => {
      const e = Math.max(0, Math.min(1, (q - t0) / 350)), u = e * (2 - e);
      cx = a[0] + (x - a[0]) * u;
      cy = a[1] + (y - a[1]) * u;
      z = a[2] + (n - a[2]) * u;
      maluj();
      if (e < 1) ani = requestAnimationFrame(f);
    };
    ani = requestAnimationFrame(f);
  };
  const lot = (x, y, n, ms) => {
    cancelAnimationFrame(ani);
    const a = [cx, cy, z], t0 = performance.now();
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
      [cx, cy, z] = [x, y, n];
      zmK();
      return maluj();
    }
    const f = (q) => {
      const e = Math.max(0, Math.min(1, (q - t0) / ms)), u = e < 0.5 ? 2 * e * e : 1 - 2 * (1 - e) * (1 - e);
      z = a[2] + (n - a[2]) * u;
      const w = n >= a[2] ? 1 - Math.pow(2, a[2] - z) * (1 - u) : Math.pow(2, n - z) * u;
      cx = a[0] + (x - a[0]) * w;
      cy = a[1] + (y - a[1]) * w;
      maluj();
      if (e < 1) ani = requestAnimationFrame(f);
      else zmK();
    };
    ani = requestAnimationFrame(f);
  };
  let zP = 0;
  const zoom = (d, px, py) => {
    if (d < 0 && zP && z + d < zP - 0.1) {
      zP = 0;
      return zamknij(2);
    }
    if (d < 0 && z <= MINZ + 0.01) {
      pod -= d;
      if (pod > 0.3 && zM) return zamknij();
    } else pod = 0;
    cancelAnimationFrame(ani);
    px = px === void 0 ? W / 2 : px;
    py = py === void 0 ? H / 2 : py;
    const lo = cx + (px - W / 2) / pdd(), la = cy - (py - H / 2) / pdd() * ko();
    z = Math.max(MINZ, Math.min(Math.max(maxZ(), d > 0 ? 0 : z), z + d));
    cx = lo - (px - W / 2) / pdd();
    cy = la + (py - H / 2) / pdd() * ko();
    gran();
    maluj();
  };
  const miara = () => {
    const r = cv.getBoundingClientRect();
    if (!r.width) return;
    W = r.width;
    H = r.height;
    const d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * d);
    cv.height = Math.round(H * d);
    maluj();
  };
  const odC = (la, lo) => {
    if (!ja) return "";
    const m = Math.hypot((lo - ja[0]) * Math.cos(la * Math.PI / 180), la - ja[1]) * 111320;
    return "<p>".concat(m < 950 ? Math.round(m / 10) * 10 + " m" : (m < 9500 ? (m / 1e3).toFixed(1).replace(".", en() ? "." : ",") : Math.round(m / 1e3)) + " km", " ").concat(t().od, "</p>");
  };
  const karta = (h) => {
    const q = $("plk");
    q.innerHTML = h ? '<button type="button" class="plx" aria-label="'.concat(t().za, '">×</button>') + h : "";
    q.hidden = !h;
    zdejm();
    if (!h) wyb = null;
    miara();
  };
  const kartaT = (q, m = k) => {
    wyb = { la: q[3], lo: q[2], kol: "#1f5fa8", zn: "z", f: () => kartaT(q, m), q: dop("z", q, m) };
    karta("<h3>★ ".concat(esc(q[0]), "</h3><p>").concat(esc(q[4 + en()]), "</p>").concat(odC(q[3], q[2])).concat(guzP(wyb.q)).concat(KOLEK.karta(KOLEK.zna(q[3], q[2])), "<p>").concat(linki([0, 0, 0, 0, q[6]], q[3], q[2]), "</p>"));
  };
  const kartaM = (c, w, m = k) => {
    const R = RO[c];
    wyb = { la: w[3], lo: w[2], kol: (FG[w[1]] || R.slice(2))[0], zn: (FG[w[1]] || R.slice(2))[1], f: () => kartaM(c, w, m), q: dop(c, w, m) };
    karta("<h3>".concat(esc(nazM(c, w)), "</h3><p>").concat(FG[w[1]] ? esc(podM(c, w)) : esc(R[en()]) + (podM(c, w) ? ", " + esc(podM(c, w)) : ""), "</p>").concat(odC(w[3], w[2])).concat(guzP(wyb.q)).concat(KOLEK.karta(KOLEK.zna(w[3], w[2])), "<p>").concat(linki(w, w[3], w[2]), "</p>"));
  };
  const kartaA = (n, la, lo, d) => {
    wyb = { la, lo, kol: "#17402f", zn: "o", f: () => kartaA(n, la, lo, d) };
    wyb.zn = "h";
    karta("<h3>".concat(esc(n), "</h3>").concat(d ? "<p>".concat(esc(d), "</p>") : "", '<p><a target="_blank" rel="noopener" href="').concat(prow(la, lo), '">').concat(t().pr, "</a></p>"));
  };
  const wsr = (o, x, y) => {
    let q = false;
    for (let i = 0, j = o.length - 2; i < o.length; j = i, i += 2) if (o[i + 1] > y !== o[j + 1] > y && x < (o[j] - o[i]) * (y - o[i + 1]) / (o[j + 1] - o[i + 1]) + o[i]) q = !q;
    return q;
  };
  const stuk = (px, py) => {
    let b = null, m = 1e9;
    pk.forEach((q) => {
      const dx = Math.abs(px - q[0]), dy = Math.abs(py - q[1]), h = q[4] || q[2];
      if (dx < q[2] && dy < h && dx + dy < m) {
        m = dx + dy;
        b = q;
      }
    });
    if (b) return b[3]();
    const x = cx + (px - W / 2) / pdd(), y = cy - (py - H / 2) / pdd() * ko(), sz = SZL.traf(SZK.filter((x2) => wl["q" + x2]).join(""), x, y, 16 / pdd() * 70);
    if (sz) return kartaW("q" + sz.t, sz);
    const wod = () => {
      for (const [u, w, r] of [["jj", "j", 10], ["rr", "r", 24], ["mo", "m", 12]]) if (wl[u]) {
        const q2 = WODA.traf(w, x, y, r / pdd() * 70);
        if (q2) return kartaW(w, q2, w === "r");
      }
      const q = wojT(x, y);
      if (q && q.k !== "06") return kartaR(q);
      if (q && z < LZ) return doLub();
      karta("");
    };
    if (z < 15.2) return wod();
    let bu = null;
    const D = [...KAF].filter((q) => q[1].d).map((q) => q[1].d);
    for (const d of D) for (const q of d.d) if (q[0] !== 9 && wsr(q[2], x, y)) {
      bu = q;
      break;
    }
    if (!bu) return wod();
    let na = null, md = 1e9, wn = 0;
    for (const d of D) for (const n of d.n) {
      const w = wsr(bu[2], n[2], n[3]), dd = Math.hypot((n[2] - x) * ko(), n[3] - y) * 111320;
      if (w && !wn || w === !!wn && dd < md) {
        na = n;
        md = dd;
        wn = w ? 1 : 0;
      }
    }
    if (na && (wn || md < 45)) kartaA((na[1] ? na[1] + " " : "") + na[0], na[3], na[2], (bu[1] || "") + (wn ? "" : (bu[1] ? ", " : "") + t().bez));
    else if (bu[1]) kartaA(bu[1], y, x, "");
    else karta("");
  };
  const ROZ = { x: 0, y: 0, t: 0 }, pal = /* @__PURE__ */ new Map();
  let st = null, ost = 0;
  cv.onpointerdown = (e) => {
    cv.setPointerCapture(e.pointerId);
    cancelAnimationFrame(ani);
    ROZ.x = ROZ.y = ROZ.t = 0;
    pal.set(e.pointerId, [e.offsetX, e.offsetY]);
    st = pal.size === 1 ? { x: e.offsetX, y: e.offsetY, d: 0 } : null;
  };
  cv.onpointermove = (e) => {
    const a = pal.get(e.pointerId);
    if (!a) return;
    const b = [e.offsetX, e.offsetY];
    if (pal.size === 1) {
      cx -= (b[0] - a[0]) / pdd();
      cy += (b[1] - a[1]) / pdd() * ko();
      gran();
      const te = performance.now();
      if (ROZ.t) {
        const q = Math.max(8, te - ROZ.t);
        ROZ.x = 0.6 * ROZ.x + 0.4 * (b[0] - a[0]) / q;
        ROZ.y = 0.6 * ROZ.y + 0.4 * (b[1] - a[1]) / q;
      }
      ROZ.t = te;
      if (st) st.d = Math.max(st.d, Math.hypot(b[0] - st.x, b[1] - st.y));
      maluj();
    } else if (pal.size === 2) {
      const c = [...pal].find((q) => q[0] !== e.pointerId)[1], n = Math.hypot(b[0] - c[0], b[1] - c[1]), o = Math.hypot(a[0] - c[0], a[1] - c[1]);
      if (o > 8 && n > 8) zoom(Math.log(n / o) / Math.LN2, (b[0] + c[0]) / 2, (b[1] + c[1]) / 2);
    }
    pal.set(e.pointerId, b);
  };
  cv.onpointercancel = (e) => {
    pal.delete(e.pointerId);
    st = null;
  };
  cv.onpointerup = (e) => {
    pal.delete(e.pointerId);
    const s = st;
    st = null;
    if (s && s.d > 8 && !pal.size && performance.now() - ROZ.t < 60 && Math.hypot(ROZ.x, ROZ.y) > 0.25 && !bezR()) {
      let vx = ROZ.x, vy = ROZ.y, p0 = performance.now();
      const f = (q) => {
        const dt = Math.min(40, Math.max(0, q - p0));
        p0 = q;
        cx -= vx * dt / pdd();
        cy += vy * dt / pdd() * ko();
        gran();
        const h = Math.pow(0.995, dt);
        vx *= h;
        vy *= h;
        maluj();
        if (Math.hypot(vx, vy) > 0.03) ani = requestAnimationFrame(f);
      };
      ani = requestAnimationFrame(f);
    }
    if (!s || s.d > 8) return;
    const n = Date.now();
    if (n - ost < 300) {
      ost = 0;
      return zoom(1, e.offsetX, e.offsetY);
    }
    ost = n;
    stuk(e.offsetX, e.offsetY);
  };
  cv.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoom(-e.deltaY / 300, e.offsetX, e.offsetY);
  }, { passive: false });
  cv.addEventListener("keydown", (e) => {
    const q = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] }[e.key];
    if (q) {
      e.preventDefault();
      cx += q[0] / pdd();
      cy -= q[1] / pdd() * ko();
      gran();
      maluj();
    } else if (e.key === "+" || e.key === "=") zoom(0.5);
    else if (e.key === "-") zoom(-0.5);
  });
  let wroc = null;
  $("plca").onclick = () => {
    info("");
    if (z >= LZ && z < 8.6 && wroc) {
      const w = wroc;
      wroc = null;
      return lot(w[0], w[1], w[2], 650);
    }
    if (z >= 8.6) wroc = [cx, cy, z];
    doLub();
  };
  $("plp").onclick = () => zoom(0.7);
  $("plo").onclick = () => zoom(-0.7);
  $("plj").onclick = () => {
    if (!navigator.geolocation) return info(t().gp);
    navigator.geolocation.getCurrentPosition((p) => {
      const o = p.coords;
      ja = [o.longitude, o.latitude];
      if (!Object.keys(BN).some((n) => wBN(n, ja[0], ja[1], 0))) {
        if (KRJ.k && KRJ.k.some((o2) => wsr(o2, ja[0], ja[1]))) {
          idz(ja[0], ja[1], 11);
          return info(t().ogo);
        }
        return info(t().poza);
      }
      info("");
      idz(ja[0], ja[1], Math.max(z, 16.3));
    }, () => info(t().gp), { enableHighAccuracy: true, timeout: 12e3, maximumAge: 3e4 });
  };
  const filtry = () => {
    const n = en(), h = $("plu").hidden, ws = WAR[4], il = ws[3].filter((q) => wl[q[0]]).length, pl = $("plwl");
    pl.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-8M12 5V3M5 5h12l3 4-3 4H5z"/></svg>'.concat(ws[2][n]).concat(il ? '<b aria-hidden="true">'.concat(il, "</b>") : "");
    pl.setAttribute("aria-expanded", !h && pf === "l");
    pl.setAttribute("aria-label", "".concat(ws[2][n], ". ").concat(t().wa, ": ").concat(il));
    $("plwz").setAttribute("aria-expanded", !h && pf === "?");
    $("plf").innerHTML = KAFLE.rysuj(n, (x, a) => {
      const ile2 = WAR.find((w) => w[0] === x)[3].filter((q) => wl[q[0]]).length, o = !h && pf === x;
      return { on: ile2, ile: ile2, a: 'data-g="'.concat(x, '" aria-expanded="').concat(o, '" aria-label="').concat(a, ". ").concat(t().wa, ": ").concat(ile2, '"') };
    });
  };
  $("plf").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) listaW(b.dataset.g === pf && !$("plu").hidden ? "" : b.dataset.g);
  };
  let pf = "";
  const RKM = 1050, ileW = () => {
    const o = { ro: 0, le: LEGENDY.wszystkie.length, kl: SPORT.ile("w"), or: SPORT.ile("o") }, w = WODA.ile();
    if (w) Object.assign(o, w);
    Object.assign(o, SZL.ile());
    if (!Object.keys(BN).every((n) => DM[n + "!"])) return o;
    for (const n in BN) {
      const D = DM[n + "!"];
      o.top = (o.top || 0) + D.t.length;
      for (const g in D.d) for (const c in D.d[g]) D.d[g][c].forEach((x) => {
        const u = warst(c, x);
        if (u) o[u] = (o[u] || 0) + 1;
      });
    }
    return o;
  };
  const zna = (kol, z1, r) => '<svg viewBox="0 0 34 34" width="'.concat(r || 32, '" height="').concat(r || 32, '" aria-hidden="true"><circle cx="17" cy="17" r="15.500" fill="').concat(kol, '" stroke="#fff" stroke-width="2"/>').concat(z1 === "gw" ? '<path d="M17 6.500l3.200 6.700l7.300.9l-5.400 5l1.400 7.300L17 22.800l-6.500 3.600l1.400-7.300l-5.400-5l7.300-.9z" fill="#ffd34d"/>' : '<g transform="translate(5.600 5.600) scale(.95)" fill="none" stroke="'.concat(kol === "#f6c21c" ? "#17301f" : "#fff", '" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round">').concat(z1 === "pi" ? SPORT.ikona : z1 === "le" ? LEGENDY.ikona : '<path d="'.concat(ZN[z1], '"/>'), "</g>"), "</svg>");
  const kro = (kol, s, b) => '<svg viewBox="0 0 34 34" width="32" height="32" aria-hidden="true"><circle cx="17" cy="17" r="14" fill="'.concat(kol, '" stroke="#fff" stroke-width="3"/>').concat(s ? '<text x="17" y="23" text-anchor="middle" font-weight="800" font-size="17" fill="'.concat(b, '">').concat(s, "</text>") : "", "</svg>"), lini = (kol, g, d, o) => '<svg viewBox="0 0 56 16" width="56" height="16" aria-hidden="true">'.concat(o ? '<path d="M5 8H51" stroke="'.concat(o, '" stroke-width="').concat(g + 3, '" stroke-linecap="round"/>') : "", '<path d="M5 8H51" stroke="').concat(kol, '" stroke-width="').concat(g, '" stroke-linecap="').concat(d ? "butt" : "round", '"').concat(d ? ' stroke-dasharray="'.concat(d, '"') : "", "/></svg>"), polw = (kol, o) => '<svg viewBox="0 0 44 26" width="44" height="26" aria-hidden="true"><rect x="1" y="1" width="42" height="24" rx="5" fill="'.concat(kol, '" stroke="').concat(o || "#0003", '"/></svg>');
  const OBJ = (n) => {
    const w = (z1, a, b) => "<li><span>".concat(z1, "</span>").concat(n ? b : a, "</li>"), h = (a, b) => "<h3>".concat(n ? b : a, "</h3>");
    return h("Znaki", "Signs") + "<ul>" + w(zna("#1f5fa8", "gw"), "Zobacz koniecznie", "Must see") + w(zna("#f6c21c", "j", 44), "Większy znak: kilka miejsc blisko siebie. Stuknij albo przybliż, a się rozdzielą", "A bigger sign: several places close together. Tap or zoom in and they separate") + w(zna("#8a5a00", "g", 36), "Lubelski koziołek", "Lublin little goat") + w(zna("#6b4423", "mi", 36), "Chełmski niedźwiadek", "Chełm little bear") + w(kro("#c42a27", "2", "#fff"), "Przystanek Twojego planu, po kolei", "A stop in your plan, in order") + w(kro("#6f9a7d", "✓", "#fff"), "Przystanek już zaliczony", "A stop already done") + w(kro("#1a73e8"), "Tu jesteś", "You are here") + "</ul>" + h("Linie", "Lines") + "<ul>" + w(lini("#c42a27", 5), "Trasa Twojego planu", "The route of your plan") + w(lini("#c4552d", 4), "Trasa rowerowa", "Cycle path") + w(lini("#d3221f", 4), "Szlak pieszy w swoim kolorze: czerwony, niebieski, zielony, żółty, czarny", "Walking trail in its own colour: red, blue, green, yellow, black") + w(lini("#7b3fa0", 4, "10 5"), "Ścieżka przyrodnicza lub spacerowa", "Nature or walking path") + w(lini("#fbe08e", 7, 0, "#c4a548"), "Główna droga", "Main road") + w(lini("#ffffff", 6, 0, "#cfc6b6"), "Ulica", "Street") + w(lini("#b9a98f", 2.5, "6 4"), "Ścieżka piesza", "Footpath") + w(lini("#8d8d92", 3, "9 4"), "Tory kolejowe", "Railway") + w(lini("#8fc1da", 3.5), "Rzeka lub strumień", "River or stream") + w(lini("#17402f", 2.5, "9 5"), "Granica powiatu", "County border") + w(lini("#8c7fa0", 3), "Granica województwa", "Region border") + "</ul>" + h("Kolory", "Colours") + "<ul>" + w(polw("#c9dfbd"), "Las", "Forest") + w(polw("#a9d2e6"), "Woda", "Water") + w(polw("#dcc6a8", "#b3a48b"), "Bloki", "Blocks of flats") + w(polw("#c79f97", "#96665c"), "Kościół lub świątynia", "Church or temple") + w(polw("#d5cbdc", "#b3a48b"), "Szkoła, urząd, sklep, usługi", "School, office, shop, services") + "</ul>";
  };
  const panel = () => {
    const fo = document.activeElement, fs = $("plu").contains(fo) && (fo.id === "plug" ? "#plug" : ["fw", "u"].filter((k2) => k2 in fo.dataset).map((k2) => "[data-".concat(k2, '="').concat(fo.dataset[k2], '"]'))[0]), n = en(), l = t(), I = ileW(), f = (x) => n ? String(x).replace(/\B(?=(\d{3})+$)/g, ",") : String(x).replace(/\B(?=(\d{3})+$)/g, " "), q = $("plu"), y = q.scrollTop, w = WAR.find((w2) => w2[0] === pf);
    q.setAttribute("aria-label", w ? w[2][n] : l.cz);
    q.style.borderTopColor = w ? w[1] : "#17402f";
    q.innerHTML = (w ? w[3].map((x) => '<button type="button" class="pluw" role="switch" data-u="'.concat(x[0], '" aria-checked="').concat(!!wl[x[0]], '">').concat(x[0][0] === "q" ? SZL.znak(x[0][1]) : zna(x[5] || w[1], x[3]), "<span>").concat(x[1 + n], "</span><small>").concat(x[0] === "ro" ? (n ? "about " : "ok. ") + f(RKM) + " km" : I[x[0]] ? f(I[x[0]]) : "", '</small><b style="background:').concat(wl[x[0]] ? x[5] || w[1] : "#a9b3a8", '"></b></button>')).join("") : OBJ(n)) + '<div class="plut">'.concat(w ? '<button type="button" data-fw="1">'.concat(l.ws, '</button><button type="button" data-fw="0">').concat(l.nc, "</button>") : "", '<button type="button" id="plug">').concat(l.gw, "</button></div>");
    q.scrollTop = y;
    const fn = fs && q.querySelector(fs);
    if (fn) fn.focus({ preventScroll: true });
  };
  const listaW = (f, c) => {
    const q = $("plu"), s = pf;
    pf = f;
    q.hidden = !f;
    filtry();
    if (f) {
      karta("");
      panel();
      q.scrollTop = 0;
      Promise.all(Object.keys(BN).map(wezM)).then(() => {
        if (!q.hidden && pf !== "?") panel();
      }, () => {
      });
    }
    if (!c) {
      const x = (f || s) === "?" ? $("plwz") : B.querySelector('[data-g="'.concat(f || s, '"]'));
      if (x) x.focus({ preventScroll: true });
    }
  };
  $("plwz").onclick = () => listaW(pf === "?" ? "" : "?");
  $("plwl").onclick = () => listaW(pf === "l" ? "" : "l");
  for (const z2 of ["touchstart", "mousedown"]) $("plv").addEventListener(z2, () => {
    if (!$("plu").hidden) listaW("", 1);
  }, { passive: true });
  $("plu").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (b.id === "plug") return listaW("");
    wl = Object.assign({}, wl);
    if ("u" in d) {
      if (wl[d.u]) delete wl[d.u];
      else wl[d.u] = 1;
    } else WAR.find((w) => w[0] === pf)[3].forEach((x) => {
      if (d.fw === "1") wl[x[0]] = 1;
      else delete wl[x[0]];
    });
    info("");
    zmien();
    panel();
    filtry();
  };
  const bo = (s) => s.toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  let wy = [], wszP = null;
  const szukaj = () => {
    const q = bo($("pls").value).replace(/^(ul|ulica|al|aleja|plac|pl) /, ""), A = AD[k + "!"], D = DM[k + "!"], o = $("plw");
    wy = [];
    if (q.length < 2) {
      o.innerHTML = "";
      return;
    }
    const m = /^(.*?)\s+(\d+\s*[a-z]?)$/.exec(q), u = m ? m[1] : q, nr = m ? m[2].replace(/\s/g, "") : "";
    if (A) for (const a in A) {
      const n = a.split("|"), b = bo(n[0]), wn = b.split(" ");
      if (!(b.startsWith(u) || wn.some((w, i2) => wn.slice(i2).join(" ").startsWith(u)))) continue;
      const L = A[a], pt = (i2) => [L[i2 + 1] / 1e5 + 20, L[i2 + 2] / 1e5 + 50];
      let i = 0, uw = "";
      if (nr) {
        i = -1;
        for (let j = 0; j < L.length; j += 3) if (bo(L[j]).replace(/\s/g, "") === nr) {
          i = j;
          break;
        }
        if (i < 0) {
          const x = parseInt(nr, 10), c = [];
          for (let j = 0; j < L.length; j += 3) c.push([Math.abs(parseInt(L[j], 10) - x), j]);
          c.sort((a2, b2) => a2[0] - b2[0]);
          i = c[0][1];
          uw = t().nn(nr.toUpperCase(), c.slice(0, 4).sort((a2, b2) => a2[1] - b2[1]).map((c2) => L[c2[1]]).join(", "));
        }
      } else i = Math.floor(L.length / 6) * 3;
      const p = pt(i);
      wy.push({ o: (b === u ? 0 : b.startsWith(u) ? 1 : 2) + (uw ? 0.5 : 0), n: n[0] + (nr && !uw ? " " + L[i] : ""), d: uw || n[1], f: () => {
        idz(p[0], p[1], nr ? maxZ() : 16);
        if (nr && !uw) kartaA(n[0] + " " + L[i], p[1], p[0], n[1]);
        else info(uw);
      } });
    }
    if (D) {
      D.g.forEach((w) => {
        if (bo(w[0]).includes(q) || bo(w[1]).includes(q)) wy.push({ o: -0.5, n: w[en()], d: t().gas(w[4]), f: () => {
          idz(w[2], w[3], 16.4);
          info("");
        } });
      });
      D.t.forEach((w) => {
        if (bo(w[0]).includes(q)) wy.push({ o: -1, n: "★ " + w[0], d: t().top, f: () => {
          idz(w[2], w[3], 16.6);
          kartaT(w);
        } });
      });
      for (const g in D.d) for (const c in D.d[g]) if (c !== "x") D.d[g][c].forEach((w) => {
        if (bo(w[0]).includes(q)) wy.push({ o: 1.2, n: w[0], d: RO[c][en()] + ", " + g.replace("@m", ""), f: () => {
          idz(w[2], w[3], 16.8);
          kartaM(c, w);
        } });
      });
    }
    const wsN = (n, c) => {
      const s = SI[n + "!"];
      if (s) s.n.forEach((w) => {
        const b = bo(w[0]);
        if (!b.startsWith(q)) return;
        const x = w[1], y = w[2], Z = w[3] < 1 ? 14 : 15;
        wy.push({ o: (b === q ? -0.7 : 0.9) + c + w[3] * 0.02, n: w[0], d: t().msc + (c ? ", " + NA[n][en()] : ""), f: () => {
          if (c) otworz2(n, { la: y, lo: x, zz: Z });
          else {
            idz(x, y, Z);
            karta("");
          }
        } });
      });
    };
    if (k !== "lu" && k !== "za" && k !== "ch") wsN(k, 0);
    if (q.length > 2) {
      for (const n in BN) if (n !== k) {
        if ("luzachbp".indexOf(n) < 0) wsN(n, 0.05);
        const X = DM[n + "!"];
        if (!X) continue;
        const jest = {};
        X.t.forEach((w) => {
          jest[w[0]] = 1;
          if (bo(w[0]).includes(q)) wy.push({ o: 1.3, n: "★ " + w[0], d: t().top + ", " + NA[n][en()], f: () => otworz2(n, { la: w[3], lo: w[2], top: w }) });
        });
        for (const g in X.d) for (const c in X.d[g]) if (c !== "x") X.d[g][c].forEach((w) => {
          if (!jest[w[0]] && bo(w[0]).includes(q)) wy.push({ o: 1.5, n: w[0], d: RO[c][en()] + ", " + g.replace("@m", ""), f: () => otworz2(n, { la: w[3], lo: w[2], w: [c, w] }) });
        });
      }
      if (!wszP) wszP = Promise.all(Object.keys(BN).map((n) => Promise.all([wezM(n), "luzachbp".indexOf(n) < 0 ? wezS(n) : 0]).catch(() => {
        wszP = null;
      }))).then(() => {
        if (!B.hidden && document.activeElement === $("pls")) szukaj();
      });
    }
    const po = (w) => tym && MODU(tym) === MODU(w);
    LEGENDY.szukaj(q, bo).forEach(([w, x, n, d], i) => wy.push({ o: (po(w) ? -3 : 0.3) + i * 0.01, n, d, f: () => {
      wlacz("le");
      kartaW(w, x, 1);
    } }));
    SPORT.szukaj(q, bo).forEach(([w, x, n, d], i) => wy.push({ o: (po(w) ? -2 : 0.2) + i * 0.01, n, d, f: () => {
      wlacz(MODW[w]);
      kartaW(w, x, 1);
    } }));
    SZL.szukaj(q, bo).forEach(([w, x, n, d], i) => wy.push({ o: 0.6 + i * 0.01, n, d, f: () => {
      wlacz(w);
      kartaW(w, x, 1);
    } }));
    if (!SZL.jest()) SZL.wczytaj().then(() => {
      if (!B.hidden && document.activeElement === $("pls")) szukaj();
    }, () => {
    });
    if (window.WODA) WODA.szukaj(q, bo).forEach(([w, x], i) => wy.push({ o: (po(w) ? -2 : bo(x.n) === q ? -0.6 : 1.1) + i * 0.01, n: x.n, d: WODA.t()[w === "r" ? "cz" : "zb"] + (w === "j" && x.pw ? ", " + naP(x.pw, 1) : ""), f: () => {
      wlacz(MODW[w]);
      kartaW(w, x, 1);
    } }));
    if (q.length > 2) WAR.forEach((w) => w[3].forEach((x) => {
      const n = x[1 + en()], b = bo(n), i = b.split(" ").findIndex((a) => a.length > 2 && (a.startsWith(q) || q.length > 4 && a.slice(0, -1) === q.slice(0, -1)));
      if (i >= 0) wy.push({ o: -1.5 + i * 0.1, n, d: t().wlw, f: () => {
        wlacz(x[0]);
        filtry();
        info("");
        maluj();
      } });
    }));
    if (KRJ.w) {
      let ile2 = 0;
      KRJ.w.forEach((v) => {
        if (v.k !== "06" && v.n.some((n) => bo(n).startsWith(q))) wy.push({ o: v.n.some((n) => bo(n) === q) ? -4 : 0.4, n: v.n[en()], d: t().wjw, f: () => {
          let b = [1e9, 1e9, -1e9, -1e9];
          v.a[0].forEach((p, i) => {
            const j = i % 2;
            b[j] = Math.min(b[j], p);
            b[j + 2] = Math.max(b[j + 2], p);
          });
          kartaR(v);
          lot(...naR(b), 650);
        } });
      });
      for (const v of KRJ.m) {
        if (ile2 > 2) break;
        const b = bo(v[0]);
        if (!b.startsWith(q)) continue;
        ile2++;
        wy.push({ o: (b === q && v[3] > 3e4 ? -4 : b === q ? 0.5 : v[3] > 3e4 ? 0.6 : 1.3) + ile2 * 0.01, n: v[0], get d() {
          const r = wojT(v[1], v[2]);
          return t().mia + (r ? ", " + r.n[en()] : "");
        }, f: () => {
          const r = wojT(v[1], v[2]);
          if (r) kartaR(r);
          lot(v[1], v[2], 11.4, 650);
        } });
      }
    }
    wy.sort((a, b) => a.o - b.o || a.n.localeCompare(b.n, "pl"));
    wy = wy.slice(0, 8);
    o.innerHTML = wy.length ? wy.map((w, i) => '<button type="button" data-i="'.concat(i, '"><b>').concat(esc(w.n), "</b><small>").concat(esc(w.d), "</small></button>")).join("") : "<p>".concat(A ? t().nic : t().wcz, "</p>");
  };
  new MutationObserver(() => miara()).observe($("plw"), { childList: true });
  $("pls").addEventListener("input", szukaj);
  $("pls").addEventListener("focus", () => {
    const n = k;
    pob(AD, n, "plan/adr-" + n + ".json").then(() => {
      if (k === n) szukaj();
    }, () => info(t().bl));
  });
  $("pls").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && wy.length) {
      e.preventDefault();
      wyn(0);
    }
  });
  const wyn = (i) => {
    const w = wy[i];
    $("plw").innerHTML = "";
    $("pls").blur();
    $("pls").value = w.n.replace("★ ", "");
    info("");
    w.f();
  };
  $("plw").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) wyn(+b.dataset.i);
  };
  $("plk").onclick = (e) => {
    if (e.target.classList.contains("plx")) return karta("");
    const d = e.target.dataset.pl;
    if (!d || !wyb || !wyb.q) return;
    const p = P;
    if (d === "1") {
      p.zPunktu(wyb.q);
      PASEK.pokaz();
    } else {
      const x = p.wPunkt(wyb.q);
      if (x) p.bezMapy(x.u);
    }
    wyb.f();
    pasekP();
    const b = $("plk").querySelector(".pld");
    if (b) b.focus({ preventScroll: true });
  };
  const pasekP = () => {
    const s = P.stanP(), b = $("plg"), m = !TR && PASEK.jest() && s.moj && s.n;
    b.hidden = $("plgx").hidden = !m;
    if (m) b.innerHTML = "".concat(esc(t().got), "<small>").concat(esc(t().gotn(s.n, s.koniec, s.pozno)), "</small>");
    miara();
  };
  $("plg").onclick = () => {
    zamknij(1);
    RUSZAMY();
  };
  $("plgx").onclick = () => {
    PASEK.zamknij();
    pasekP();
    $("plz").focus({ preventScroll: true });
  };
  const bezR = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  let zeg = 0;
  const ram = (r) => "inset(".concat(Math.max(0, r.top), "px ").concat(Math.max(0, innerWidth - r.right), "px ").concat(Math.max(0, innerHeight - r.bottom), "px ").concat(Math.max(0, r.left), "px round 16px)"), anim = (a, b, oa, ob, ms, po) => {
    clearTimeout(zeg);
    const s = B.style;
    s.transition = "none";
    s.clipPath = s.webkitClipPath = a;
    s.opacity = oa;
    B.getBoundingClientRect();
    s.transition = "clip-path ".concat(ms, "ms ease,-webkit-clip-path ").concat(ms, "ms ease,opacity ").concat(Math.round(ms * 0.55), "ms ease ").concat(ob < oa ? Math.round(ms * 0.45) : 0, "ms");
    s.clipPath = s.webkitClipPath = b;
    s.opacity = ob;
    zeg = setTimeout(() => {
      s.transition = s.clipPath = s.webkitClipPath = s.opacity = "";
      po();
    }, ms + 30);
  };
  const wRam = (v) => {
    const c = cv.getBoundingClientRect();
    return [v.lo - (v.r.left + v.r.width / 2 - c.left - c.width / 2) / (256 * Math.pow(2, v.z) / 360), v.la + (v.r.top + v.r.height / 2 - c.top - c.height / 2) / (256 * Math.pow(2, v.z) / 360) * Math.cos(v.la * Math.PI / 180), v.z];
  };
  const zamknij = (szybko) => {
    if (B.hidden || B.dataset.zn) return;
    const og = window.OGOLNA, kon = () => {
      delete B.dataset.zn;
      B.hidden = true;
      wyb = null;
      if (bylo && bylo.isConnected) bylo.focus({ preventScroll: true });
    };
    cancelAnimationFrame(ani);
    document.body.classList.remove("plo");
    scrollTo(0, byly);
    const v = zM && szybko !== 1 && og && og.ustaw(szybko === 2 && og.tu(cx, cy) ? "" : ktora(cx, cy) || k, cx, cy, z);
    if (!v || bezR()) return kon();
    B.dataset.zn = 1;
    const q = wRam(v);
    lot(q[0], q[1], q[2], 330);
    anim("inset(0px 0px 0px 0px round 0px)", ram(v.r), 1, 0, 400, kon);
  };
  $("plz").onclick = () => zamknij();
  B.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      if (!$("plu").hidden) listaW("");
      else zamknij();
    } else if (e.key === "Tab") {
      const L = [...B.querySelectorAll("button,input,a,canvas")].filter((x) => x.offsetParent), a = L[0], b = L[L.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        b.focus();
      } else if (!e.shiftKey && document.activeElement === b) {
        e.preventDefault();
        a.focus();
      }
    }
  });
  addEventListener("resize", () => {
    if (!B.hidden) miara();
  });
  const kartaP = (nz, la, lo, op) => {
    for (const m in BN) {
      const D = DM[m + "!"];
      if (!D || !wBN(m, lo, la, 0.01)) continue;
      const T2 = D.t.find((w) => Math.hypot(w[3] - la, w[2] - lo) < 3e-4);
      if (T2) return kartaT(T2, m);
      for (const g in D.d) for (const r in D.d[g]) if (DP[r] || r === "h" || r === "n" || r === "a") {
        for (const w of D.d[g][r]) if (Math.hypot(w[3] - la, w[2] - lo) < 3e-5) return kartaM(r, w, m);
      }
    }
    kartaA(nz || t().na, la, lo, op);
  };
  const TLA = {}, kafT = (n, x, y) => {
    const s = S(n), u = n + "/" + x + "-" + y, q = KAF.get(u);
    return q && q.d ? Promise.resolve(q.d) : fetch("plan/" + u + ".bin").then((r) => {
      if (!r.ok) throw 0;
      return r.arrayBuffer();
    }).then((b) => czyt(b, x * s.x * s.u, y * s.y * s.u, s.u));
  };
  const podklad = (kl, lo, la, ks, vw, vh, pk2, du) => TLA[kl] || (TLA[kl] = (() => {
    const b = (x, y) => Object.keys(BN).filter((n) => {
      const q = BN[n];
      return x >= q[0] && x <= q[2] && y >= q[1] && y <= q[3];
    }), N = /* @__PURE__ */ new Set();
    for (let i = 0; i < pk2.length; i += 2) b(pk2[i], pk2[i + 1]).forEach((n) => N.add(n));
    const ko2 = Math.cos(la * Math.PI / 180), sk = 0.8, w = Math.max(vw, vh * 1.8) * sk, h = Math.max(vh, vw * (du ? 2.4 : 0.5)) * sk, zz = Math.log2(ks / sk * ko2 * 360 / 256), pd = 256 * Math.pow(2, zz) / 360, a = w / 2 / pd, c = h / 2 / pd * ko2;
    if (!N.size || zz < 8 || zz > 18.5) return Promise.reject();
    return Promise.all([...N].map(wezS)).then(() => {
      for (let i = 0; i < pk2.length; i += 2) if (![...N].some((n) => naM(n, pk2[i], pk2[i + 1]))) throw 0;
      Object.keys(BN).forEach((n) => {
        const q = BN[n];
        if (q[0] < lo + a && q[2] > lo - a && q[1] < la + c && q[3] > la - c) N.add(n);
      });
      return Promise.all([...N].map(wezS));
    }).then(() => {
      const D = [];
      [...N].forEach((n) => {
        const s = S(n);
        if (zz < 14.2) {
          D.push(wezO(n).then(() => OG[n + "!"]));
          return;
        }
        const W1 = s.x * s.u, H1 = s.y * s.u;
        for (let x = Math.floor((lo - a) / W1); x <= Math.floor((lo + a) / W1); x++) for (let y = Math.floor((la - c) / H1); y <= Math.floor((la + c) / H1); y++) if (s.z.has(x + "-" + y)) D.push(kafT(n, x, y));
      });
      return Promise.all(D);
    }).then((D) => {
      const v = document.createElement("canvas"), d = 2.5;
      v.width = Math.round(w * d);
      v.height = Math.round(h * d);
      const g = v.getContext("2d");
      g.scale(d, d);
      rys(g, w, h, lo, la, zz, D, { rower: 0, pin: (c2, X, Y, z1, wol, nap) => {
        if (zz >= 14.6) return;
        for (let i = 0; i < pk2.length; i += 2) wol(X(pk2[i]) - 12, Y(pk2[i + 1]) - 12, 24, 24);
        const B1 = [].concat(...[...N].map((n) => S(n).n || [])).sort((p, q) => p[3] - q[3]), J = [];
        B1.forEach((q) => {
          if (zz < (q[3] > 2 ? 13.4 : q[3] > 1 ? 11.8 : q[3] ? 10 : 0) || J.some((j) => j[0] === q[0] && Math.abs(j[1] - q[1]) < 0.05 && Math.abs(j[2] - q[2]) < 0.04)) return;
          const x = X(q[1]), y = Y(q[2]);
          if (x < 30 || x > w - 30 || y < 14 || y > h - 14) return;
          const f = q[3] === 0 ? 15 : q[3] === 1 ? 13 : 12;
          c2.font = "".concat(q[3] < 2 ? 700 : 600, " ").concat(f, 'px "Radio Canada Big",system-ui,sans-serif');
          const s1 = c2.measureText(q[0]).width, d2 = [0, 22, -22].find((d3) => wol(x - s1 / 2 - 2, y + d3 - f / 2 - 2, s1 + 4, f + 4));
          if (d2 !== void 0) {
            J.push(q);
            nap(q[0], x, y + d2, f, "#17402f", q[3] < 2 ? 700 : 600);
          }
        });
      } });
      return new Promise((ok, no) => v.toBlob((q) => {
        v.width = v.height = 0;
        q ? ok({ u: URL.createObjectURL(q), w: w / sk, h: h / sk }) : no();
      }, "image/jpeg", 0.86));
    });
  })().catch((e) => {
    setTimeout(() => {
      delete TLA[kl];
    }, 15e3);
    return null;
  }));
  const tla = () => document.querySelectorAll("svg[data-tl]:not(.tl),svg[data-d]:not(.tld)").forEach((s) => {
    const du = s.hasAttribute("data-d"), kls = du ? "tld" : "tl";
    if (!s.hasAttribute("data-tl")) return;
    if (!s.getClientRects().length || !s.childNodes.length) return;
    const kl = s.getAttribute("data-tl"), v = (s.getAttribute("data-v") || s.getAttribute("viewBox")).split(" ").map(Number), q = kl.split(" ").map(Number);
    if (q.some((x) => !isFinite(x))) return;
    const kk = kl + "/" + v.join() + (du ? "/d" : "");
    if (s.getAttribute("data-tw") === kk) return;
    s.setAttribute("data-tw", kk);
    podklad(kk, q[0], q[1], q[2], v[2], v[3], s.getAttribute("data-tp").split(" ").map(Number), du).then((r) => {
      if (s.getAttribute("data-tw") === kk) s.removeAttribute("data-tw");
      if (!r || s.getAttribute("data-tl") !== kl || s.classList.contains(kls) || du && !s.hasAttribute("data-d")) return;
      const i = document.createElementNS("http://www.w3.org/2000/svg", "image");
      i.setAttribute("class", du ? "tli tlw" : "tli");
      i.setAttribute("href", r.u);
      i.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", r.u);
      [["x", v[2] / 2 - r.w / 2], ["y", v[3] / 2 - r.h / 2], ["width", r.w], ["height", r.h]].forEach((a) => i.setAttribute(a[0], a[1]));
      s.querySelectorAll(du ? ".tlw" : ".tli:not(.tlw)").forEach((x) => x.remove());
      s.insertBefore(i, s.firstChild);
      s.classList.add(kls);
      s.classList.add("tl");
    });
  });
  let tlc = 0;
  const tlap = () => {
    if (!tlc) tlc = setTimeout(() => {
      tlc = 0;
      tla();
    }, 60);
  };
  new MutationObserver(tlap).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "data-w", "data-tl", "data-d"] });
  tlap();
  const gdzieM = (la, lo, f) => {
    const K = Object.keys(BN).filter((n) => wBN(n, lo, la, 0));
    if (!K.length) return;
    const g = () => {
      const n = K.find((n2) => naM(n2, lo, la));
      if (n) f(n);
    };
    if (K.every((n) => SI[n + "!"])) g();
    else Promise.all(K.map(wezS)).then(g, () => {
    });
  };
  const geoW = () => document.getElementById("wyp") && !document.getElementById("wyp").hidden && window.WYPGEO ? window.WYPGEO() : null;
  const naMape = () => document.querySelectorAll('a[href*="destination="]:not([data-nmk])').forEach((a) => {
    a.setAttribute("data-nmk", "");
    const m = /destination=(-?\d+\.\d+)(?:,|%2C)(-?\d+\.\d+)/.exec(a.href);
    if (!m || /[?&]origin=/.test(a.href) || a.closest("#plm,#kod") || a.parentNode.querySelector("[data-pw],[data-pt],[data-km]")) return;
    gdzieM(+m[1], +m[2], () => {
      if (!a.parentNode) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = a.classList.contains("wb") ? "wb wa" : "nmp";
      b.setAttribute("data-nm", m[1] + "," + m[2]);
      b.textContent = t().na;
      a.parentNode.insertBefore(b, a);
    });
  });
  new MutationObserver(naMape).observe(document.body, { childList: true, subtree: true });
  naMape();
  $("lang").addEventListener("click", () => setTimeout(() => document.querySelectorAll("[data-nm]").forEach((b) => {
    b.textContent = t().na;
  }), 0));
  document.addEventListener("click", (e) => {
    const x = e.target;
    if (!x.closest) return;
    const b = x.closest("[data-nm]");
    if (b) {
      const [la, lo] = b.dataset.nm.split(",").map(Number), r = b.closest("li,.wse,#ok,.kar,article") || b.parentNode, h = r.querySelector("h2,h3,h4,b"), G = geoW();
      gdzieM(la, lo, (n) => otworz2(n, { la, lo, pkt: h ? h.textContent.trim() : "", tr: G }));
      return;
    }
    const s = x.closest(".gm>svg,.wm>svg,.wfi>svg");
    if (s) PLANM.trasa(s);
  });
  window.PLANM = {
    woda: (w) => otworz2(MI[P.S().miasto] || "lu", { woda: w }),
    // narysowana trasa na dokładnej mapie; false, gdy tej okolicy nie mamy
    trasa: (s) => {
      if (!s.classList.contains("tl")) return false;
      const G = s.closest("#wyp") ? geoW() : P.dzien();
      if (!G || !G.s.length) return false;
      let b = [1e9, 1e9, -1e9, -1e9];
      const d = (x, y) => {
        b = [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)];
      };
      G.s.forEach((q2) => {
        if (q2.la) d(q2.lo, q2.la);
      });
      G.linie.forEach(([o, f]) => {
        if (!f) o.forEach((q2) => d(q2[0], q2[1]));
      });
      if (b[0] > 1e8) return false;
      const q = G.s.find((q2) => q2.la), n = Object.keys(BN).find((n2) => naM(n2, q.lo, q.la));
      if (!n) return false;
      otworz2(n, { ob: b, tr: G });
      return true;
    },
    // z mapy ogólnej: czy pod środkiem jest nasza szczegółowa mapa, i wejście w to samo miejsce
    przygotuj: (n) => {
      [n, ...{ lu: ["lb"], lb: ["lu"], zj: ["za"], cl: ["ch"] }[n] || []].forEach((q) => {
        Promise.all([wezS(q), wezM(q), wezO(q)]).catch(() => {
        });
      });
    },
    obrazKraju: () => {
      wczKr();
      return KRJ.p.then(wczKd).then(krajO);
    },
    wejdz: (v, x, y, zz) => {
      if (!B.hidden) return false;
      const n = ktora(x, y, zz);
      if (!n || !OG[n + "!"]) return false;
      otworz2(n, { skad: v, do: [x, y, zz] });
      return true;
    },
    odswiez: () => {
      if (!B.hidden && wyb && wyb.f) wyb.f();
    },
    miejsce: (n, la, lo, na) => {
      if (n === "cl") return wezM("ch").then((D) => PLANM.miejsce(D.t.some((q) => q[3] === la && q[2] === lo) ? "ch" : "cl ", la, lo, na), () => otworz2(n, { la, lo }));
      n = n.trim();
      wezM(n).then((D) => {
        const q = D.t.find((q2) => q2[3] === la && q2[2] === lo);
        let w = null;
        for (const g in D.d) (D.d[g].s || []).forEach((x) => {
          if (x[3] === la && x[2] === lo) w = x;
        });
        otworz2(n, q ? { la, lo, top: q } : w ? { la, lo, w: ["s", w] } : { la, lo });
      }, () => otworz2(n, { la, lo }));
    },
    ma: (pw) => !!PO[pw],
    wez: (pw) => wezM(PO[pw]),
    jest: (pw) => !!DM[PO[pw] + "!"],
    lista,
    klik,
    otworz: otworz2,
    // szczegółowa mapa dla miasta, jeśli ją mamy
    dla: (m) => MI[m] || "",
    // z linku przyjmujemy tylko punkty, które naprawdę są na naszej mapie
    sprawdz: (m, I) => !I.length ? Promise.resolve([]) : !MI[m] ? Promise.resolve(I) : Promise.all(Object.keys(MM).map(wezM)).then((DD) => {
      const Z = {};
      DD.forEach((D) => {
        D.t.forEach((w) => {
          Z[w[3] + "/" + w[2] + "/" + w[0]] = 1;
        });
        for (const g in D.d) for (const r in D.d[g]) D.d[g][r].forEach((w) => {
          Z[w[3] + "/" + w[2] + "/" + w[0]] = 1;
        });
      });
      if (window.SZTUKA) Object.assign(Z, SZTUKA.punkty());
      if (window.WODA) WODA.punkty(Z);
      LEGENDY.punkty(Z);
      SPORT.punkty(Z);
      return I.filter((i) => {
        const q = i.split("/");
        return !Z[q[2] + "/" + q[3] + "/" + q.slice(5).join("/")];
      });
    }, () => I)
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-szm]");
    if (b) otworz2(b.dataset.szm, {});
  });
}

;window.PNWK=7;
