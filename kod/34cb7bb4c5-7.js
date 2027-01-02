const POLSKA={};
{
  const P = window.PNW, esc = P.esc, en = () => +(P.S().lang === "en"), G = { o: ["muz", "zam", "sak"], r: ["akt", "wid"], w: ["prz", "wod", "par"], z: ["jed"] }, GG = {};
  for (const f in G) G[f].forEach((g) => {
    GG[g] = f;
  });
  const KOL = { o: "#1f5fa8", r: "#c42a27", w: "#23783b", z: "#f6c21c" };
  const T = [
    {
      n: { o: "Odkrywaj", r: "Ruszaj", w: "Odpoczywaj", z: "Smakuj" },
      g: { muz: "Muzeum", zam: "Zabytek", sak: "Świątynia", akt: "Ruch i zabawa", wid: "Widoki i skały", prz: "Przyroda", wod: "Woda", par: "Park", jed: "Jedzenie" },
      wsz: "Wszystko",
      il: (n) => n === 1 ? "1 miejsce" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? n + " miejsca" : n + " miejsc",
      ul: "Ułóż mi dzień",
      ul2: "Ułóż inaczej",
      dz: "Przepis na dzień",
      dzs: "To tylko podpowiedź. Decydujesz Ty: zmień albo wyrzuć, co chcesz.",
      zm: "Zmień",
      us: "Wyrzuć",
      dal: "W tym powiecie to wszystko, co tu pasuje.",
      km: (d) => "".concat(d, " km w linii prostej od poprzedniego"),
      pr: "Prowadź",
      st: "Strona",
      by: "Znam to miejsce",
      by2: "Znasz. Cofnij",
      zna: (a, b) => "Znasz ".concat(a, " z ").concat(b),
      uw: "To szkic powiatu z otwartych map. Nie byliśmy jeszcze na miejscu. Sprawdź godziny, zanim ruszysz.",
      zr: "Dane: © autorzy OpenStreetMap, Overture Maps",
      cz: "Wczytuję powiat...",
      bl: "Nie udało się wczytać. Sprawdź internet i spróbuj jeszcze raz.",
      jr: "Jeszcze raz",
      wy: "Wyślij znajomym",
      sk: "Skopiowane. Wklej w wiadomości.",
      ma: "Mapa powiatu, kropki to miejsca",
      po: "Wszystkie powiaty",
      pl: "Znajdź powiat albo miasto",
      ni: "Nie mam takiej nazwy. Wpisz powiat albo miasto.",
      ws: "Pokaż resztę",
      pus: "Nic tu jeszcze nie mam.",
      ks: (n) => "Jedziemy? ".concat(n),
      ma2: "Mało tu jeszcze mamy. Znasz dobre miejsce? Daj nam znać."
    },
    {
      n: { o: "Discover", r: "Move", w: "Rest", z: "Taste" },
      g: { muz: "Museum", zam: "Landmark", sak: "Place of worship", akt: "Activity", wid: "Views and rocks", prz: "Nature", wod: "Water", par: "Park", jed: "Food" },
      wsz: "All",
      il: (n) => n === 1 ? "1 place" : n + " places",
      ul: "Make me a day",
      ul2: "Try another mix",
      dz: "Recipe for the day",
      dzs: "This is only a hint. You decide: change or drop anything you like.",
      zm: "Change",
      us: "Drop",
      dal: "That is everything that fits here in this county.",
      km: (d) => "".concat(d, " km from the previous stop in a straight line"),
      pr: "Navigate",
      st: "Website",
      by: "I know this place",
      by2: "You know it. Undo",
      zna: (a, b) => "You know ".concat(a, " of ").concat(b),
      uw: "This is a sketch of the county from open maps. We have not been there yet. Check opening hours before you go.",
      zr: "Data: © OpenStreetMap contributors, Overture Maps",
      cz: "Loading the county...",
      bl: "Could not load. Check your internet connection and try again.",
      jr: "Try again",
      wy: "Send to friends",
      sk: "Copied. Paste it into a message.",
      ma: "County map, dots are places",
      po: "All counties",
      pl: "Find a county or a town",
      ni: "No such name here. Type a county or a town.",
      ws: "Show the rest",
      pus: "Nothing here yet.",
      ks: (n) => "Shall we go? ".concat(n),
      ma2: "We do not have much here yet. Know a good place? Let us know."
    }
  ];
  const t = () => T[en()], ma = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  let ZN = {};
  try {
    const z = JSON.parse(localStorage.getItem("pnw-polska-1"));
    if (z && Array.isArray(z.b)) z.b.slice(0, 5e3).forEach((k) => {
      if (typeof k === "string" && k.length < 90) ZN["." + k] = 1;
    });
  } catch (e) {
  }
  const pam = () => {
    try {
      localStorage.setItem("pnw-polska-1", JSON.stringify({ b: Object.keys(ZN).map((k) => k.slice(1)) }));
    } catch (e) {
    }
  };
  const klu = (m) => m.n + "@" + m.lo.toFixed(3) + "," + m.la.toFixed(3);
  const nazwa = (n) => /^Powiat /.test(n) ? en() ? n.slice(7) + " county" : "Powiat " + n.slice(7).toLowerCase() : en() ? n + " (city)" : "Powiat m. " + n;
  const wez = (reg2) => {
    const f = "PL-" + POLSPIS[reg2][0];
    if (ma(POLSKA, f)) return Promise.resolve(POLSKA[f]);
    return fetch("pl/" + f + ".json").then((r) => {
      if (!r.ok) throw 0;
      return r.json();
    }).then((d) => POLSKA[f] = d);
  };
  const odl = (a, b) => Math.hypot((a.lo - b.lo) * Math.cos(a.la / 57.3), a.la - b.la) * 111.2;
  let el = null, reg = "", pow = "", D = null, M = [], fil = "", dz = null, ile = 20, blad = 0, wyb = -1, nr = 0, info = "";
  const lista = (d) => {
    const o = [];
    for (const f in G) G[f].forEach((g) => (d[g] || []).forEach((q) => o.push({ g, f, n: String(q[0]), m: String(q[1]), lo: +q[2], la: +q[3], u: /^https?:\/\/[^\s"'<>]+$/.test(q[4] || "") ? q[4] : "" })));
    o.forEach((m, i) => {
      m.i = i;
    });
    return o;
  };
  const pora = (m) => {
    const k = new Date(P.S().date ? P.S().date + "T12:00" : Date.now()).getMonth() + 1, l = k > 4 && k < 10, z = k === 12 || k < 4;
    return /kajak|plaż|kąpiel|linow|wake|labirynt w|tor saneczk/i.test(m.n) ? l : /wyciąg|narciar|narty/i.test(m.n) ? z : true;
  };
  const los = (L) => L[Math.floor(Math.random() * L.length)];
  const uloz = () => {
    const A = M.filter(pora), b = dz ? dz.map((m) => m.i) : [], po = A.filter((m) => m.f === "o"), st = po.length ? po : A.filter((m) => m.f !== "z");
    if (!st.length) return [];
    const n0 = st.filter((m) => !b.includes(m.i)), a = los(n0.length ? n0 : st), o = [a];
    [["w"], ["z"], ["r"]].forEach(([f]) => {
      const L = A.filter((m) => m.f === f && !o.includes(m) && odl(o[0], m) > 0.15).sort((p, q) => odl(a, p) - odl(a, q)).slice(0, 4);
      if (L.length) o.push(los(L));
    });
    const r = [o.shift()];
    while (o.length) {
      const p = r[r.length - 1];
      o.sort((x, y) => odl(p, x) - odl(p, y));
      const k = r.length === 1 && o.length > 1 && o[0].f === "z" ? 1 : 0;
      r.push(o.splice(k, 1)[0]);
    }
    return r;
  };
  const zmien = (i) => {
    const m = dz[i], a = dz[i ? 0 : Math.min(1, dz.length - 1)], L = M.filter((q) => q.f === m.f && pora(q)).sort((p, q) => odl(a, p) - odl(a, q)), k = L.indexOf(m);
    for (let j = 1; j <= L.length; j++) {
      const q = L[(k + j) % L.length];
      if (!dz.includes(q)) {
        dz[i] = q;
        return true;
      }
    }
    return false;
  };
  const mapka = () => {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    const R = D.g.map((l) => {
      const o = [];
      let x = 0, y = 0;
      for (let i = 0; i < l.length; i += 2) {
        x += l[i];
        y += l[i + 1];
        o.push([x / 1e3, y / 1e3]);
        x0 = Math.min(x0, x / 1e3);
        x1 = Math.max(x1, x / 1e3);
        y0 = Math.min(y0, y / 1e3);
        y1 = Math.max(y1, y / 1e3);
      }
      return o;
    }), k = Math.cos((y0 + y1) / 114.6), w = Math.max((x1 - x0) * k, (y1 - y0) * 0.95), s = 320 / w, W = 360, H = Math.round((y1 - y0) * s + 44), ox = (W - (x1 - x0) * k * s) / 2, X = (x) => ((x - x0) * k * s + ox).toFixed(1), Y = (y) => ((y1 - y) * s + 22).toFixed(1);
    const zaj = [], nap = (D.m || []).map((m) => {
      const x = +X(m[1]), y = +Y(m[2]), n = String(m[0]), b = n.length * 3.7 + 4, kot = x < b + 4 ? "start" : x > W - b - 4 ? "end" : "middle", l = kot === "middle" ? x - b : kot === "start" ? x : x - 2 * b, q = [l, y - 20, l + 2 * b, y - 4];
      if (zaj.some((z) => q[0] < z[2] && q[2] > z[0] && q[1] < z[3] && q[3] > z[1])) return "";
      zaj.push(q);
      return '<circle cx="'.concat(x, '" cy="').concat(y, '" r="2.6" fill="#17402f"/><text x="').concat(x, '" y="').concat(y - 7, '" text-anchor="').concat(kot, '">').concat(esc(n), "</text>");
    }).join("");
    const L = dz || M.filter((m) => !fil || m.f === fil);
    return '<svg id="polm" viewBox="0 0 '.concat(W, " ").concat(H, '" role="img" aria-label="').concat(t().ma, '"><path d="').concat(R.map((l) => "M" + l.map((p) => X(p[0]) + " " + Y(p[1])).join("L") + "Z").join(""), '" fill="#e7f2e4" fill-rule="evenodd" stroke="#17402f" stroke-width="2.5" stroke-linejoin="round"/>').concat(dz && dz.length > 1 ? '<path d="M'.concat(dz.map((m) => X(m.lo) + " " + Y(m.la)).join("L"), '" fill="none" stroke="#17402f" stroke-width="2" stroke-dasharray="5 4"/>') : "").concat(dz ? nap : "").concat(L.map((m, i) => dz ? '<g data-k="'.concat(m.i, '"><circle cx="').concat(X(m.lo), '" cy="').concat(Y(m.la), '" r="11" fill="').concat(KOL[m.f], '" stroke="#fff" stroke-width="2"/><text class="nu" x="').concat(X(m.lo), '" y="').concat(+Y(m.la) + 4.5, '" text-anchor="middle"').concat(m.f === "z" ? ' style="fill:#17301f"' : "", ">").concat(i + 1, "</text></g>") : '<circle data-k="'.concat(m.i, '" cx="').concat(X(m.lo), '" cy="').concat(Y(m.la), '" r="').concat(m.i === wyb ? 9 : 6, '" fill="').concat(KOL[m.f], '" stroke="#fff" stroke-width="1.6"/>')).join("")).concat(dz ? "" : nap, "</svg>");
  };
  const jedz = (m) => "https://www.google.com/maps/dir/?api=1&destination=".concat(m.la, ",").concat(m.lo);
  const karta = (m, i) => {
    const l = t(), z = !!ZN["." + klu(m)], p = dz && i ? odl(dz[i - 1], m) : 0;
    return '<li id="po'.concat(m.i, '" class="').concat(m.i === wyb ? "wy" : "", '"><span class="kr" style="background:').concat(KOL[m.f]).concat(m.f === "z" ? ";color:#17301f" : "", '">').concat(dz ? i + 1 : "", "</span><div><b>").concat(esc(m.n), "</b><small>").concat(l.g[m.g]).concat(m.m ? ", " + esc(m.m) : "", "</small>").concat(p ? "<small>".concat(l.km(String(p < 10 ? p.toFixed(1) : Math.round(p)).replace(".", en() ? "." : ",")), "</small>") : "", '<p><a href="').concat(jedz(m), '" target="_blank" rel="noopener">').concat(l.pr, "</a>").concat(m.u ? '<a href="'.concat(esc(m.u), '" target="_blank" rel="noopener">').concat(l.st, "</a>") : "").concat(dz ? '<button type="button" data-zm="'.concat(i, '">').concat(l.zm, '</button><button type="button" data-us="').concat(i, '">').concat(l.us, "</button>") : '<button type="button" data-by="'.concat(m.i, '" aria-pressed="').concat(z, '">').concat(z ? l.by2 : l.by, "</button>"), "</p></div></li>");
  };
  const rys = () => {
    if (!el) return;
    const l = t();
    if (!D) {
      el.innerHTML = '<p role="status">'.concat(blad ? l.bl : l.cz, "</p>").concat(blad ? '<button type="button" data-jr>'.concat(l.jr, "</button>") : "");
      return;
    }
    const L = dz || M.filter((m) => !fil || m.f === fil), zn = M.filter((m) => ZN["." + klu(m)]).length;
    el.innerHTML = '<h2 tabindex="-1">'.concat(esc(nazwa(pow)), "</h2><p>").concat(l.il(M.length)).concat(zn ? ". " + l.zna(zn, M.length) : "", "</p>").concat(mapka(), '<div class="pob"><button type="button" class="ma" data-ul>').concat(dz ? l.ul2 : l.ul, "</button>").concat(dz ? '<button type="button" data-wy>'.concat(l.wy, "</button>") : "", "</div>").concat(dz ? "<h3>".concat(l.dz, "</h3><p>").concat(l.dzs, "</p>") : "", '<div class="pof">').concat([""].concat(Object.keys(G)).map((f) => '<button type="button" data-f="'.concat(f, '" aria-pressed="').concat(!dz && fil === f, '">').concat(f ? '<i style="background:'.concat(KOL[f], '"></i>') : "").concat(f ? l.n[f] : l.wsz, "</button>")).join(""), '</div><p class="poi" role="status">').concat(esc(info), "</p>").concat(L.length ? '<ul class="pol">'.concat(L.slice(0, dz ? 9 : ile).map(karta).join(""), "</ul>") : "<p>".concat(l.pus, "</p>")).concat(!dz && L.length > ile ? '<button type="button" data-ws>'.concat(l.ws, " (").concat(L.length - ile, ")</button>") : "").concat(M.length < 12 ? "<p>".concat(l.ma2, "</p>") : "", '<p class="pou">').concat(l.uw, '</p><p class="pou">').concat(l.zr, "</p>");
  };
  const wczytaj = () => {
    const n = ++nr;
    blad = 0;
    D = null;
    rys();
    wez(reg).then((d) => {
      if (n !== nr) return;
      if (!ma(d, pow)) throw 0;
      D = d[pow];
      M = lista(D);
      rys();
    }).catch(() => {
      if (n === nr) {
        blad = 1;
        rys();
      }
    });
  };
  const klik = (e) => {
    const b = e.target.closest("button,[data-k]");
    if (!b) return;
    const d = b.dataset;
    info = "";
    if ("jr" in d) return wczytaj();
    if ("ul" in d) {
      dz = uloz();
      if (!dz.length) dz = null;
      wyb = -1;
    } else if ("ws" in d) ile += 40;
    else if ("f" in d) {
      fil = ma(G, d.f) ? d.f : "";
      dz = null;
      ile = 20;
      wyb = -1;
    } else if ("by" in d) {
      const m = M[+d.by], k = "." + klu(m);
      if (ZN[k]) delete ZN[k];
      else ZN[k] = 1;
      pam();
    } else if ("zm" in d) {
      if (!zmien(+d.zm)) info = t().dal;
    } else if ("us" in d) {
      dz.splice(+d.us, 1);
      if (!dz.length) dz = null;
    } else if ("k" in d) {
      const m = M[+d.k];
      if (!m) return;
      if (!dz) {
        const L = M.filter((q) => !fil || q.f === fil);
        ile = Math.max(ile, L.indexOf(m) + 1);
        wyb = m.i;
      }
      rys();
      const x = document.getElementById("po" + m.i);
      if (x) x.scrollIntoView({ block: "center" });
      return;
    } else if ("wy" in d) {
      const s = t().ks(nazwa(pow)) + "\n" + dz.map((m, i) => "".concat(i + 1, ". ").concat(m.n).concat(m.m ? ", " + m.m : "", "\n").concat(jedz(m))).join("\n");
      const kop = () => navigator.clipboard.writeText(s).then(() => {
        info = t().sk;
        rys();
      }).catch(() => {
      });
      if (navigator.share) navigator.share({ text: s }).catch(() => {
      });
      else if (navigator.clipboard) kop();
      return;
    }
    const y = scrollY;
    rys();
    scrollTo(0, y);
  };
  const bez = (s) => String(s).toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/^powiat /, "");
  window.POLSKAUI = {
    dane: (r) => {
      const f = "PL-" + POLSPIS[r][0];
      if (ma(POLSKA, f)) return POLSKA[f];
      return null;
    },
    wez,
    t: () => ({ po: t().po, pl: t().pl, ni: t().ni }),
    nazwa,
    ma: (r, n) => ma(POLSPIS, r) && POLSPIS[r][1].some((q) => q[0] === n),
    lista: (r) => ma(POLSPIS, r) ? POLSPIS[r][1].map((q) => [q[0], q.slice(1, 4).join(", ")]) : [],
    szukaj: (s) => {
      const q = bez(s).trim();
      if (q.length < 2) return null;
      const o = [];
      for (const r in POLSPIS) POLSPIS[r][1].forEach((p) => {
        let w = 9, co = "";
        p.forEach((n, i) => {
          const b = bez(n), k = b === q ? 0 : b.indexOf(q) === 0 ? 1 : b.indexOf(q) > 0 && q.length > 3 ? 3 : 9;
          if (k < w) {
            w = k;
            co = i ? n : "";
          }
        });
        if (w < 9) o.push([w, r, p[0], co]);
      });
      return o.sort((a, b) => a[0] - b[0]).slice(0, 8);
    },
    pokaz: (e, r, n) => {
      if (el !== e) {
        el = e;
        e.onclick = klik;
      }
      if (r !== reg || n !== pow || !D && blad) {
        reg = r;
        pow = n;
        fil = "";
        dz = null;
        ile = 20;
        wyb = -1;
        info = "";
        wczytaj();
      } else rys();
    }
  };
}

;const POWIATOWE = { "PL-DS": ["Bolesławiec", "Dzierżoniów", "Głogów", "Góra", "Jawor", "Jelenia Góra", "Kamienna Góra", "Kłodzko", "Legnica", "Lubań", "Lubin", "Lwówek Śląski", "Milicz", "Oleśnica", "Oława", "Polkowice", "Strzelin", "Środa Śląska", "Świdnica", "Trzebnica", "Wałbrzych", "Wołów", "Wrocław", "Ząbkowice Śląskie", "Zgorzelec", "Złotoryja"], "PL-KP": ["Aleksandrów Kujawski", "Brodnica", "Bydgoszcz", "Chełmno", "Golub-Dobrzyń", "Grudziądz", "Inowrocław", "Lipno", "Mogilno", "Nakło nad Notecią", "Radziejów", "Rypin", "Sępólno Krajeńskie", "Świecie", "Toruń", "Tuchola", "Wąbrzeźno", "Włocławek", "Żnin"], "PL-LB": ["Gorzów Wielkopolski", "Krosno Odrzańskie", "Międzyrzecz", "Nowa Sól", "Słubice", "Strzelce Krajeńskie", "Sulęcin", "Świebodzin", "Wschowa", "Zielona Góra", "Żagań", "Żary"], "PL-LD": ["Bełchatów", "Brzeziny", "Kutno", "Łask", "Łęczyca", "Łowicz", "Łódź", "Opoczno", "Pabianice", "Pajęczno", "Piotrków Trybunalski", "Poddębice", "Radomsko", "Rawa Mazowiecka", "Sieradz", "Skierniewice", "Tomaszów Mazowiecki", "Wieluń", "Wieruszów", "Zduńska Wola", "Zgierz"], "PL-LU": ["Biała Podlaska", "Biłgoraj", "Chełm", "Hrubieszów", "Janów Lubelski", "Krasnystaw", "Kraśnik", "Lubartów", "Lublin", "Łęczna", "Łuków", "Opole Lubelskie", "Parczew", "Puławy", "Radzyń Podlaski", "Ryki", "Świdnik", "Tomaszów Lubelski", "Włodawa", "Zamość"], "PL-MA": ["Bochnia", "Brzesko", "Chrzanów", "Dąbrowa Tarnowska", "Gorlice", "Kraków", "Limanowa", "Miechów", "Myślenice", "Nowy Sącz", "Nowy Targ", "Olkusz", "Oświęcim", "Proszowice", "Sucha Beskidzka", "Tarnów", "Wadowice", "Wieliczka", "Zakopane"], "PL-MZ": ["Białobrzegi", "Ciechanów", "Garwolin", "Gostynin", "Grodzisk Mazowiecki", "Grójec", "Kozienice", "Legionowo", "Lipsko", "Łosice", "Maków Mazowiecki", "Mińsk Mazowiecki", "Mława", "Nowy Dwór Mazowiecki", "Ostrołęka", "Ostrów Mazowiecka", "Otwock", "Ożarów Mazowiecki", "Piaseczno", "Płock", "Płońsk", "Pruszków", "Przasnysz", "Przysucha", "Pułtusk", "Radom", "Siedlce", "Sierpc", "Sochaczew", "Sokołów Podlaski", "Szydłowiec", "Warszawa", "Węgrów", "Wołomin", "Wyszków", "Zwoleń", "Żuromin", "Żyrardów"], "PL-OP": ["Brzeg", "Głubczyce", "Kędzierzyn-Koźle", "Kluczbork", "Krapkowice", "Namysłów", "Nysa", "Olesno", "Opole", "Prudnik", "Strzelce Opolskie"], "PL-PD": ["Augustów", "Białystok", "Bielsk Podlaski", "Grajewo", "Hajnówka", "Kolno", "Łomża", "Mońki", "Sejny", "Siemiatycze", "Sokółka", "Suwałki", "Wysokie Mazowieckie", "Zambrów"], "PL-PK": ["Brzozów", "Dębica", "Jarosław", "Jasło", "Kolbuszowa", "Krosno", "Lesko", "Leżajsk", "Lubaczów", "Łańcut", "Mielec", "Nisko", "Przemyśl", "Przeworsk", "Ropczyce", "Rzeszów", "Sanok", "Stalowa Wola", "Strzyżów", "Tarnobrzeg", "Ustrzyki Dolne"], "PL-PM": ["Bytów", "Chojnice", "Człuchów", "Gdańsk", "Gdynia", "Kartuzy", "Kościerzyna", "Kwidzyn", "Lębork", "Malbork", "Nowy Dwór Gdański", "Pruszcz Gdański", "Puck", "Słupsk", "Sopot", "Starogard Gdański", "Sztum", "Tczew", "Wejherowo"], "PL-SK": ["Busko-Zdrój", "Jędrzejów", "Kazimierza Wielka", "Kielce", "Końskie", "Opatów", "Ostrowiec Świętokrzyski", "Pińczów", "Sandomierz", "Skarżysko-Kamienna", "Starachowice", "Staszów", "Włoszczowa"], "PL-SL": ["Będzin", "Bielsko-Biała", "Bieruń", "Bytom", "Chorzów", "Cieszyn", "Częstochowa", "Dąbrowa Górnicza", "Gliwice", "Jastrzębie-Zdrój", "Jaworzno", "Katowice", "Kłobuck", "Lubliniec", "Mikołów", "Mysłowice", "Myszków", "Piekary Śląskie", "Pszczyna", "Racibórz", "Ruda Śląska", "Rybnik", "Siemianowice Śląskie", "Sosnowiec", "Świętochłowice", "Tarnowskie Góry", "Tychy", "Wodzisław Śląski", "Zabrze", "Zawiercie", "Żory", "Żywiec"], "PL-WN": ["Bartoszyce", "Braniewo", "Działdowo", "Elbląg", "Ełk", "Giżycko", "Gołdap", "Iława", "Kętrzyn", "Lidzbark Warmiński", "Mrągowo", "Nidzica", "Nowe Miasto Lubawskie", "Olecko", "Olsztyn", "Ostróda", "Pisz", "Szczytno", "Węgorzewo"], "PL-WP": ["Chodzież", "Czarnków", "Gniezno", "Gostyń", "Grodzisk Wielkopolski", "Jarocin", "Kalisz", "Kępno", "Koło", "Konin", "Kościan", "Krotoszyn", "Leszno", "Międzychód", "Nowy Tomyśl", "Oborniki", "Ostrów Wielkopolski", "Ostrzeszów", "Piła", "Pleszew", "Poznań", "Rawicz", "Słupca", "Szamotuły", "Śrem", "Środa Wielkopolska", "Turek", "Wągrowiec", "Wolsztyn", "Września", "Złotów"], "PL-ZP": ["Białogard", "Choszczno", "Drawsko Pomorskie", "Goleniów", "Gryfice", "Gryfino", "Kamień Pomorski", "Kołobrzeg", "Koszalin", "Łobez", "Myślibórz", "Police", "Pyrzyce", "Sławno", "Stargard", "Szczecin", "Szczecinek", "Świdwin", "Świnoujście", "Wałcz"] };

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, esc = P.esc, en = () => +(P.S().lang === "en");
  const T = [{ zm: "Zmień miejsce", h: "Dokąd ruszamy?", za: "Zamknij", sz: "Wpisz miasto powiatowe", jn: "jeszcze nie ma", got: (a, b) => "gotowe ".concat(a, " z ").concat(b), ku: "Wybierz na kuli ziemskiej", os: "Ostatnio oglądane", tu: "Tu jesteś", in: "Reszta Polski: szkic powiatu", ni: "Nie mam takiego miasta powiatowego." }, { zm: "Change place", h: "Where to?", za: "Close", sz: "Type a county town", jn: "not yet", got: (a, b) => "".concat(a, " of ").concat(b, " ready"), ku: "Pick on the globe", os: "Recently viewed", tu: "You are here", in: "The rest of Poland: a county sketch", ni: "No such county town here." }], t = () => T[en()];
  const bo = (s) => String(s).toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/^powiat /, "");
  const D = document.createElement("div");
  D.id = "gdz";
  D.hidden = true;
  D.setAttribute("role", "dialog");
  D.setAttribute("aria-modal", "true");
  D.setAttribute("aria-labelledby", "gdh");
  D.innerHTML = '<div class="gdt"><h2 id="gdh"></h2><button type="button" id="gdx"></button></div><input id="gds" type="search" autocomplete="off" maxlength="40"><div id="gdl"></div>';
  document.body.appendChild(D);
  let skad = null, ost = [], L = [], I = [];
  const teraz = () => {
    const c = P.S().miasto;
    let k = "";
    try {
      k = document.querySelector("#okp [aria-pressed=true]").dataset.p;
    } catch (e) {
    }
    const A = [].concat(...L.map((g) => g.q)).filter((q) => q.c === c);
    return A.find((q) => q.m && q.k === k) || A[0];
  };
  const guz = (q, s, a) => {
    I.push(q);
    return '<button type="button" data-i="'.concat(I.length - 1, '"').concat(a ? ' aria-current="true"' : "", "><b>").concat(esc(q.n), "</b>").concat(s ? "<small>".concat(esc(s), "</small>") : "", "</button>");
  };
  const SIED = {}, INNE = { deblin: "Dęblin" }, miasto = (q) => MIASTA[q.c] && MIASTA[q.c].nazwa[0];
  const spis = () => L.map((g) => {
    const N = (POWIATOWE[g.r] || []).map((n) => {
      const w = g.q.filter((q2) => (SIED[q2.c] || miasto(q2)) === n), q = w.find((q2) => q2.k === q2.c) || w[0];
      return { n, q: q ? Object.assign({}, q, { n: en() && !SIED[q.c] ? MIASTA[q.c].nazwa[1] : n }) : null };
    });
    return { r: g.r, n: g.n, q: N, ma: N.filter((x) => x.q).length };
  });
  const kaf = (x, te) => {
    const l = t();
    if (!x.q) return '<button type="button" disabled><b>'.concat(esc(x.n), "</b><small>").concat(l.jn, "</small></button>");
    const a = !!te && x.q.c === te.c;
    return guz(x.q, a ? l.tu : SIED[x.q.c] ? miasto(x.q) : "", a);
  };
  const siatka = (N, te) => '<div class="gdg">'.concat(N.filter((x) => x.q).concat(N.filter((x) => !x.q)).map((x) => kaf(x, te)).join(""), "</div>");
  const rys = () => {
    const l = t(), x = bo($("gds").value).trim(), te = teraz(), S = spis();
    I = [];
    let h = "";
    if (x.length < 2) {
      const G = te ? S.slice().sort((a, b) => b.q.some((w) => w.q && w.q.c === te.c) - a.q.some((w) => w.q && w.q.c === te.c)) : S, o = ost.filter((q) => !te || q.c !== te.c).slice(0, 4);
      if (o.length) h += "<h3>".concat(l.os, '</h3><div class="gdg">').concat(o.map((q) => guz(q)).join(""), "</div>");
      h += G.map((g, i) => i ? "<details><summary>".concat(esc(g.n), " <small>").concat(l.got(g.ma, g.q.length), "</small></summary>").concat(siatka(g.q, te), "</details>") : "<h3>".concat(esc(g.n), " <small>").concat(l.got(g.ma, g.q.length), "</small></h3>").concat(siatka(g.q, te))).join("") + '<button type="button" id="gdk">'.concat(l.ku, "</button>");
    } else {
      const pas = (n) => bo(n).split(/[ -]/).concat(bo(n)).some((w) => w.indexOf(x) === 0), A = [].concat(...S.map((g) => g.q.filter((w) => pas(w.n) || w.q && (pas(w.q.n) || INNE[w.q.c] && pas(INNE[w.q.c]))))), B = [].concat(...L.map((g) => g.q.filter((q) => pas(q.n) && !A.some((a) => a.q && a.q.k === q.k))));
      if (A.length || B.length) h = '<div class="gdg">'.concat(A.filter((a) => a.q).map((a) => kaf(a, te)).join("")).concat(B.map((q) => guz(q)).join("")).concat(A.filter((a) => !a.q).map((a) => kaf(a, te)).join(""), "</div>");
      else h = '<p role="status">'.concat(l.ni, "</p>");
    }
    $("gdl").innerHTML = h;
  };
  const zamknij = () => {
    if (D.hidden) return;
    D.hidden = true;
    document.body.classList.remove("plo");
    if (skad && skad.isConnected) skad.focus({ preventScroll: true });
  };
  const otworz = (z) => {
    skad = z;
    L = window.MIEJSCA.L();
    const l = t(), te = teraz();
    if (te && !ost.some((q) => q.c === te.c)) ost.unshift(Object.assign({}, te, { n: MIASTA[te.c].nazwa[en()] }));
    $("gdh").textContent = l.h;
    $("gdx").textContent = l.za;
    $("gds").value = "";
    $("gds").placeholder = l.sz;
    $("gds").setAttribute("aria-label", l.sz);
    D.hidden = false;
    document.body.classList.add("plo");
    rys();
    D.scrollTop = 0;
    $("gdx").focus({ preventScroll: true });
  };
  $("gds").addEventListener("input", rys);
  $("gdx").onclick = zamknij;
  $("gdl").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "gdk") {
      zamknij();
      window.MIEJSCA.kula();
      return;
    }
    const q = I[+b.dataset.i];
    if (!q) return;
    zamknij();
    if (q.p) {
      window.MIEJSCA.powiat(q.r, q.p);
      return;
    }
    ost = [q].concat(ost.filter((o) => o.c !== q.c)).slice(0, 5);
    window.ZMIENM(q);
    LOGO(q.n);
    const x = document.querySelector(document.body.dataset.f === "dom" ? "#dom .gdb" : "#fig");
    if (x) x.focus({ preventScroll: true });
  };
  D.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      zamknij();
    } else if (e.key === "Tab") {
      const A = [...D.querySelectorAll("button:not([disabled]),input,summary")].filter((x) => x.offsetParent), a = A[0], b = A[A.length - 1];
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
    if (!D.hidden) {
      window.NAKRYTE = 1;
      zamknij();
    }
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-gdz]");
    if (b) {
      e.preventDefault();
      e.stopPropagation();
      otworz(b);
    }
  }, true);
  window.GDZIE = { t, otworz, dz: '<svg class="gdd" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7l7-7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>', pi: '<svg class="gdp" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c-4-5.500-7-9-7-12.500a7 7 0 0 1 14 0C19 13 16 16.500 12 22z" fill="none" stroke="currentColor" stroke-width="2.200"/><circle cx="12" cy="9.500" r="2.400" fill="currentColor"/></svg>' };
  const W = $("wst"), cicho = matchMedia("(prefers-reduced-motion:reduce)");
  let zeg = 0;
  const schowaj = () => {
    clearTimeout(zeg);
    W.className = "";
    W.hidden = true;
  };
  window.LOGO = (n, krot) => {
    if (cicho.matches) return schowaj();
    clearTimeout(zeg);
    $("wsn").textContent = n || "";
    W.hidden = false;
    W.className = "";
    void W.offsetWidth;
    W.className = krot ? "pisz krot" : "pisz";
    zeg = setTimeout(schowaj, krot ? 950 : n ? 1350 : 1600);
  };
  W.onclick = schowaj;
  let byl = false;
  try {
    byl = !!sessionStorage.getItem("pnw-logo");
    sessionStorage.setItem("pnw-logo", "1");
  } catch (e) {
  }
  if (byl) schowaj();
  else {
    const go = () => requestAnimationFrame(() => setTimeout(() => LOGO(""), 30));
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
    else go();
  }
  const src = document.querySelector("#wst img").src;
  document.querySelectorAll(".pod").forEach((p) => {
    p.innerHTML = '<button type="button" class="pog"><svg viewBox="-290 -290 580 580" aria-hidden="true"><use href="#emb" xlink:href="#emb"/></svg><img alt="Przepis na wyprawę"></button>';
    p.querySelector("img").src = src;
  });
}

;var __defProp = Object.defineProperty;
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
var _a, _b;
{
  let pokaz2 = function() {
    const l = t(), i = en();
    $("swh").textContent = l.h;
    const gg = gma();
    $("sws").textContent = pusty ? "" : gg ? poz === 3 ? tryb === "k" ? l.s3k : l.s3 : poz === 4 && GM.g.filter((q) => q[2] === pI(pwt)).length > 1 ? mDz(pI(pwt)) ? l.s4d : l.s4 : "" : poz > 3 ? "" : l.s[poz];
    $("swh").hidden = poz > 3;
    {
      const p = cv.style.display;
      cv.style.display = poz > 3 && !gg ? "none" : "";
      if (p && !cv.style.display) miara();
    }
    $("pow").hidden = poz !== 4;
    $("swp").textContent = l.zm;
    $("swp").setAttribute("aria-label", l.zm);
    cv.setAttribute("aria-label", l.kula);
    const S = P.S(), ost2 = Object.values(P.OM).includes(S.miasto) ? null : [S.miasto, 0];
    $("swd").textContent = l.dalej(ost2 ? nazwaO(ost2) : nazwaO([$("okp").querySelector("[aria-pressed=true]").dataset.p, 1]));
    $("swd").hidden = poz > 0 || !zna;
    {
      const q = $("swf");
      q.hidden = poz > 0;
      q.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#17301f"/><path fill="#f6c21c" d="M9.500 7.200v9.600l7.600-4.800z"/></svg><span><b>' + (i ? "See what the app can do" : "Sprawdź, co potrafi aplikacja") + "</b><small>" + (i ? "Short films" : "Krótkie filmy") + "</small></span>";
    }
    const ok = [[0, l.sw]];
    if (poz > 0) ok.push([1, KN[kon][i]]);
    if (poz > 1) ok.push([2, i ? "Poland" : "Polska"]);
    if (poz > 2) ok.push([3, wielk(WOJ.find((w) => w[0] === reg)[1 + i])]);
    if (poz > 3) ok.push([4, PU().nazwa(pwt)]);
    if (poz > 4) ok.push([5, gN(GM.g[gmi])]);
    $("swo").innerHTML = poz ? ok.map((o, n) => n === ok.length - 1 ? '<button type="button" class="gdb" data-gdz aria-label="'.concat(esc(o[1]), ". ").concat(l.zm, '"><b>').concat(esc(o[1]), "</b>").concat(GDZIE.dz, "</button>") : '<button type="button" data-n="'.concat(o[0], '">').concat(esc(o[1]), "</button>")).join('<span aria-hidden="true">›</span>') : "";
    const b = (d, n, m, s) => '<button type="button" '.concat(d, ' class="').concat(m ? "ma" : "", '"><b>').concat(esc(n), "</b>").concat(s ? "<small>".concat(esc(s), "</small>") : "", "</button>");
    const kb = (m, l2, g2) => {
      const c = g2 === "Kazimierz Dolny" ? "kazimierz" : P.OM[RE[reg][m][0]], n = WYBOR.ile(c), w = WYBOR.t(n);
      return '<button type="button" data-a="'.concat(g2 === "Kazimierz Dolny" ? RE[reg].findIndex((x) => x[0] === c) : m, '" class="kpd"><svg viewBox="-290 -290 580 580" aria-hidden="true"><use href="#emb" xlink:href="#emb"/></svg><span><b>').concat(l2.mp, "</b><small>").concat(l2.mps, "</small></span></button>") + (n ? '<button type="button" data-wt="'.concat(c, '" class="trd"><b>').concat(w[0], "</b><small>").concat(w[1], "</small></button>") : "");
    };
    let h = "";
    if (poz === 0) h = Object.keys(KN).map((k) => b('data-k="'.concat(k, '"'), KN[k][i], k === "eu", k === "eu" ? l.ma : "")).join("");
    else if (poz === 1) {
      const L = SWIAT.filter((w) => w[3] === kon && w[4] && w[0] !== "PL").sort((a, b2) => a[1 + i].localeCompare(b2[1 + i], i ? "en" : "pl"));
      if (pusty) {
        const w = SWIAT.find((q) => q[0] === pusty);
        h = '<div class="pu"><p><b>'.concat(esc(l.nie(w[1 + i])), "</b></p><p>").concat(l.nie2, "</p>").concat(b('data-c="PL"', l.pl, 1), "</div>");
      }
      if (kon === "eu" && !pusty) h += b('data-c="PL"', i ? "Poland" : "Polska", 1, l.ma);
      h += wszyst ? L.map((w) => b('data-c="'.concat(w[0], '"'), w[1 + i], 0)).join("") : b('data-w="1"', l.res(L.length + (kon === "eu" ? 1 : 0)), 0);
    } else if (poz === 2) h = '<div class="pu"><input id="swz" type="search" autocomplete="off" maxlength="40" value="'.concat(esc(szk), '" placeholder="').concat(PU().t().pl, '" aria-label="').concat(PU().t().pl, '"><div id="swzl"></div></div>') + [...WOJ].sort((a, b2) => !!RE[b2[0]] - !!RE[a[0]]).map((w) => b('data-r="'.concat(w[0], '"').concat(RE[w[0]] ? "" : " disabled"), wielk(w[1 + i]), RE[w[0]], RE[w[0]] ? RE[w[0]].map(nazwaO).join(", ") : "")).join("");
    else if (poz === 3 && gg) {
      h = '<div class="trb">'.concat(b('data-t="p" aria-pressed="' + (tryb === "p") + '"', l.tp, 0)).concat(b('data-t="k" aria-pressed="' + (tryb === "k") + '"', l.tk, 0), "</div>");
      if (tryb === "p") h += GM.p.map((p, i2) => ({ i: i2, m: mapaP(i2) })).sort((a, b2) => (b2.m >= 0) - (a.m >= 0) || GM.p[a.i][0].localeCompare(GM.p[b2.i][0], "pl")).map((o) => {
        const n = GM.g.filter((q) => q[2] === o.i).length;
        return b('data-p="'.concat(esc(pN(o.i)), '"'), PU().nazwa(pN(o.i)), o.m >= 0, (o.m >= 0 ? l.mapa + (n > 1 ? ", " : "") : "") + (n > 1 ? "".concat((mDz(o.i) ? l.dz : l.gm).toLowerCase(), ": ").concat(n) : ""));
      }).join("") + RE[reg].map((q, n) => q[1] ? "" : b('data-a="'.concat(n, '"'), nazwaO(q), 1, l.plan)).join("");
      else {
        h += GM.k.map((q, i2) => b('data-kn="'.concat(i2, '" aria-pressed="').concat(i2 === krn, '"'), kN(i2), 1, i2 === krn ? "" : "".concat(l.gm.toLowerCase(), ": ").concat(GM.g.filter((w) => w[3] === i2).length))).join("");
        if (krn >= 0) {
          const o = KRAINY.o[GM.k[krn][0]], Z = trasyK(krn), M = [].concat(...miejscaG().filter((x, i2) => GM.g[i2][3] === krn)).sort((a, b2) => !!b2.op - !!a.op);
          h = h.replace("</div>", '</div><div class="pu" id="kro" tabindex="-1"><h2>'.concat(esc(kN(krn)), "</h2><p>").concat(esc(o[1 + i]), "</p></div>") + (Z.length ? '<h2 class="pu">'.concat(l.tr, "</h2>") + Z.map((r) => b('data-tr="'.concat(r.id, '"'), r.n[i], 1, MIASTA[r.m].nazwa[i])).join("") : "") + '<h2 class="pu">'.concat(l.wk, "</h2>") + lisM(M) + '<h2 class="pu">'.concat(l.tk, "</h2>"));
        }
        h += '<p class="pu"><small>'.concat(l.prz, "</small></p>");
      }
    } else if (poz === 5) {
      const q = GM.g[gmi];
      wezP(GM.p[q[2]][0]);
      h = '<div class="pu"><h2>'.concat(esc(gN(q)), "</h2><p>").concat(esc(PU().nazwa(pwt)), ". ").concat(esc(kN(q[3])), ".</p></div>") + (mapaP(q[2]) >= 0 ? kb(mapaP(q[2]), l, q[0]) : "") + PM.lista(GM.p[q[2]][0], q[0] + (q[1] && !mDz(q[2]) ? "@m" : "")) + (PM.ma(GM.p[q[2]][0]) && !miejscaG()[gmi].length ? "" : '<h2 class="pu">'.concat(mDz(q[2]) ? l.wd : l.wg, "</h2>") + lisM(miejscaG()[gmi])) + '<h2 class="pu">'.concat(mDz(q[2]) ? l.sd : l.sg, "</h2>") + [...sasG()[gmi]].sort((a, b2) => GM.g[a][0].localeCompare(GM.g[b2][0], "pl")).map((j) => b('data-g="'.concat(j, '"'), gN(GM.g[j]), 0, GM.g[j][2] === q[2] ? "" : PU().nazwa(pN(GM.g[j][2])))).join("");
    } else if (poz === 4 && gg) {
      const ip = pI(pwt), m = mapaP(ip), L = GM.g.map((q, i2) => i2).filter((i2) => GM.g[i2][2] === ip);
      h = (m >= 0 ? kb(m, l) : "") + PM.lista(GM.p[ip][0], "") + (L.length > 1 ? '<h2 class="pu">'.concat(mDz(ip) ? l.dz : l.gm, " (").concat(L.length, ")</h2>") + L.map((i2) => b('data-g="'.concat(i2, '"'), gN(GM.g[i2]), 0, "")).join("") : "") + '<h2 class="pu">'.concat(l.sp, "</h2>") + sasP(ip).sort((a, b2) => GM.p[a][0].localeCompare(GM.p[b2][0], "pl")).map((j) => b('data-p="'.concat(esc(pN(j)), '"'), PU().nazwa(pN(j)), 0, "")).join("");
      PU().pokaz($("pow"), reg, pwt);
    } else if (poz === 3) h = (reg === GMR ? '<p class="pu">'.concat(gmBl ? l.bl : l.lad, "</p>") : "") + RE[reg].map((q, n) => b('data-a="'.concat(n, '"'), nazwaO(q), 1, q[1] ? l.mapa : l.plan)).join("") + '<h2 class="pu">'.concat(PU().t().po, "</h2>") + PU().lista(reg).map((q) => b('data-p="'.concat(esc(q[0]), '"'), PU().nazwa(q[0]), 0, q[1])).join("");
    else PU().pokaz($("pow"), reg, pwt);
    $("swl").innerHTML = h;
    brud = true;
    if (poz === 2 && szk) wyn();
  };
  var pokaz = pokaz2;
  const $ = (i) => document.getElementById(i), P = window.PNW, en = () => +(P.S().lang === "en"), esc = P.esc;
  const T = [
    { h: "Gdzie chcesz przygotować swoją wyprawę?", s: ["Zakręć Ziemią i stuknij kontynent.", "Stuknij kraj na kuli albo wybierz z listy.", "Stuknij województwo na mapie albo wybierz z listy.", "Wybierz okolicę."], dalej: (n) => "Wróć do: ".concat(n), wst: "Wstecz", sw: "Świat", zm: "Zmień miejsce", ma: "Tu są już przepisy", nie: (n) => "".concat(n, ": jeszcze niedostępne. Będzie wkrótce."), nie2: "Zaczynamy od Polski, a potem ruszamy dalej.", pl: "Zobacz Polskę", mapa: "Mapa i plan dnia", plan: "Plan dnia", res: (n) => "Pokaż wszystkie kraje (".concat(n, ")"), tp: "Powiaty", tk: "Krainy", gm: "Gminy", mi: "miasto", sg: "Przejdź do sąsiedniej gminy", sp: "Przejdź do sąsiedniego powiatu", gn: "gmina", mp: "Przejdź do kompasu", mps: "Odkrywaj, Ruszaj, Smakuj, Odpoczywaj", wg: "Miejsca w tej gminie", wk: "Miejsca w tej krainie", ng: "Nie mamy tu jeszcze żadnego miejsca. Znasz jakieś? Napisz do nas przez „Zgłoś błąd”.", wi: (n) => "Pokaż więcej (".concat(n, ")"), pr: "Prowadź", tr: "Gotowe trasy", lad: "Wczytujemy mapę gmin…", bl: "Mapa gmin się nie wczytała. Potrzebny jest internet.", prz: "Granice krain są przybliżone, do całych gmin. Granice gmin: © OpenStreetMap contributors.", s3: "Stuknij powiat na mapie albo wybierz z listy.", s3k: "Stuknij krainę na mapie albo wybierz z listy.", s4: "Stuknij gminę na mapie albo wybierz z listy.", s4d: "Stuknij dzielnicę na mapie albo wybierz z listy.", dz: "Dzielnice", sd: "Przejdź do sąsiedniej dzielnicy albo gminy", wd: "Polecane w tej dzielnicy", kula: "Kula ziemska. Kontynenty wybierzesz też z listy poniżej." },
    { h: "Where do you want to prepare your adventure?", s: ["Spin the Earth and tap a continent.", "Tap a country on the globe or pick one from the list.", "Tap a region on the map or pick one from the list.", "Pick an area."], dalej: (n) => "Back to: ".concat(n), wst: "Back", sw: "World", zm: "Change place", ma: "Recipes are ready here", nie: (n) => "".concat(n, ": not available yet. Coming soon."), nie2: "We are starting with Poland and then moving on.", pl: "See Poland", mapa: "Map and day plan", plan: "Day plan", res: (n) => "Show all countries (".concat(n, ")"), tp: "Counties", tk: "Regions", gm: "Communes", mi: "town", sg: "Go to a neighbouring commune", sp: "Go to a neighbouring county", gn: "rural commune", mp: "Go to the compass", mps: "Discover, Move, Taste, Rest", wg: "Places in this commune", wk: "Places in this region", ng: "We have no places here yet. Do you know one? Tell us through “Report a mistake”.", wi: (n) => "Show more (".concat(n, ")"), pr: "Directions", tr: "Ready routes", lad: "Loading the map of communes…", bl: "The map of communes did not load. You need an internet connection.", prz: "Region borders are approximate and follow whole communes. Commune borders: © OpenStreetMap contributors.", s3: "Tap a county on the map or pick one from the list.", s3k: "Tap a region on the map or pick one from the list.", s4: "Tap a commune on the map or pick one from the list.", s4d: "Tap a district on the map or pick one from the list.", dz: "Districts", sd: "Go to a neighbouring district or commune", wd: "Highlights in this district", kula: "Globe. You can also pick a continent from the list below." }
  ];
  const t = () => T[en()], KN = { eu: ["Europa", "Europe", 15, 50, 2.5], az: ["Azja", "Asia", 90, 32, 1.25], af: ["Afryka", "Africa", 19, 3, 1.45], an: ["Ameryka Północna", "North America", -98, 45, 1.35], ap: ["Ameryka Południowa", "South America", -60, -22, 1.45], oc: ["Australia i Oceania", "Australia and Oceania", 142, -24, 1.6] };
  const RE = { "PL-LU": [["swidnicki", 1], ["leczynski", 1], ["krasnostawski", 1], ["chelmski", 1], ["lublin", 1], ["lubelski", 1], ["zamojski", 1], ["tomaszowski", 1], ["hrubieszowski", 1], ["bialski", 1], ["bilgorajski", 1], ["janowski", 1], ["krasnicki", 1], ["lubartowski", 1], ["lukowski", 1], ["opolski", 1], ["parczewski", 1], ["pulawski", 1], ["radzynski", 1], ["rycki", 1], ["wlodawski", 1], ["kazimierz", 0]], "PL-MZ": [["warszawa", 0], ["plock", 0], ["pultusk", 0]], "PL-PM": [["gdansk", 0]], "PL-MA": [["krakow", 0], ["zakopane", 0]], "PL-WP": [["poznan", 0]], "PL-KP": [["torun", 0], ["bydgoszcz", 0], ["kruszwica", 0]], "PL-DS": [["wroclaw", 0]], "PL-LD": [["lodz", 0]], "PL-SL": [["katowice", 0]], "PL-ZP": [["szczecin", 0]], "PL-PD": [["bialystok", 0]], "PL-SK": [["kielce", 0], ["sandomierz", 0]], "PL-PK": [["rzeszow", 0]], "PL-WN": [["olsztyn", 0]], "PL-OP": [["opole", 0]], "PL-LB": [["zielonagora", 0], ["gorzow", 0]] };
  const nazwaO = (q) => q[1] ? ((k) => q[0] === "lublin" ? k : en() ? k + " county" : "Powiat " + k.toLowerCase())(OKOLICE[q[0]].n[en()].replace(/ (area|county)$/i, "")) : MIASTA[q[0]].nazwa[en()], wielk = (s) => s[0].toUpperCase() + s.slice(1), nazwaR = (w) => en() ? w[2] : "Województwo " + w[1];
  const wek = (l, s) => {
    const o = new Float32Array(l.length / 2 * 3);
    let x = 0, y = 0;
    for (let i = 0, j = 0; i < l.length; i += 2, j += 3) {
      x += l[i];
      y += l[i + 1];
      const a = x / s * Math.PI / 180, b = y / s * Math.PI / 180, c = Math.cos(b);
      o[j] = c * Math.sin(a);
      o[j + 1] = Math.sin(b);
      o[j + 2] = c * Math.cos(a);
    }
    return o;
  };
  let KR = null, WO = null, LD = null;
  const licz = () => {
    if (KR) return;
    KR = SWIAT.map((w) => ({ id: w[0], n: [w[1], w[2]], k: w[3], l: w[4], g: w[5].map((l) => wek(l, 10)) }));
    LD = [0, 1].map((b) => LAD.filter((l) => l[1] < -600 == !!b).map((l) => wek(l, 10)));
    WO = WOJ.map((w) => ({ id: w[0], w, g: w[3].map((l) => wek(l, 100)) }));
  };
  let GM = null, gmBl = false, tryb = "p", gmi = -1, krn = -1, ileM = 8;
  const GMR = "PL-LU", gma = () => GM && reg === GMR && poz > 2, pN = (i) => {
    const n = GM.p[i][0];
    return /^[A-ZŁŚŻ]/.test(n) ? n : "Powiat " + wielk(n);
  }, pI = (n) => GM.p.findIndex((p, i) => pN(i) === n), bezO = (x) => x.toLowerCase().replace(/[ąćęłńóśźż]/g, (c) => "acelnoszz"["ąćęłńóśźż".indexOf(c)]), mapaP = (i) => {
    const n = bezO(GM.p[i][0]), m = { "chelm": "chelmski", "zamosc": "zamojski", "biala podlaska": "bialski" }[n] || n;
    return RE[GMR].findIndex((q) => q[1] && m === q[0]);
  }, gN = (q) => q[0] + (GM.g.some((w) => w !== q && w[0] === q[0] && w[2] === q[2]) ? " (".concat(q[1] ? t().mi : t().gn, ")") : ""), kN = (i) => en() ? KRAINY.o[GM.k[i][0]][0] : GM.k[i][0];
  const kadr = (L) => {
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
    L.forEach((q) => q.forEach((l) => {
      let x = 0, y2 = 0;
      for (let i = 0; i < l.length; i += 2) {
        x += l[i];
        y2 += l[i + 1];
        a = Math.min(a, x);
        b = Math.max(b, x);
        c = Math.min(c, y2);
        d = Math.max(d, y2);
      }
    }));
    const y = (c + d) / 2e3;
    return [(a + b) / 2e3, y, 0.88 / (Math.max((d - c) / 1e3, (b - a) / 1e3 * Math.cos(y / 57.3)) * 0.01745 * 0.46)];
  };
  const wezG = () => {
    if (GM || reg !== GMR) return;
    gmBl = false;
    fetch("gminy/" + GMR + ".json").then((r) => {
      if (!r.ok) throw 0;
      return r.json();
    }).then((d) => {
      d.p.concat(d.k).forEach((q) => {
        q.v = q[2].map((l) => wek(l, 1e3));
      });
      d.g.forEach((q) => {
        q.v = q[5].map((l) => wek(l, 1e3));
      });
      GM = d;
      PU().wez(GMR).then(() => {
        MG = null;
        if (poz === 5 || krn >= 0) pokaz2();
      }, () => {
      });
      if (reg === GMR && poz > 2) {
        celuj();
        pokaz2();
      }
    }).catch(() => {
      gmBl = true;
      if (poz > 2) pokaz2();
    });
  };
  const celuj = () => {
    if (!gma()) return;
    const L = poz === 5 && gmi >= 0 ? [GM.g[gmi][5]] : poz === 4 ? [GM.p[pI(pwt)][2]] : krn >= 0 ? [GM.k[krn][2]] : GM.p.map((p) => p[2]), k = kadr(L);
    jedz(k[0], k[1], poz === 5 ? Math.min(k[2] * 0.62, 700) : k[2]);
  };
  const wG = (lo, la) => {
    let q = wsr(GM.g.filter((w) => w[1]).map((w) => ({ w, k: w[5] })), 1e3, [lo, la]) || wsr(GM.g.map((w) => ({ w, k: w[5] })), 1e3, [lo, la]);
    return q ? GM.g.indexOf(q.w) : -1;
  };
  let MG = null;
  const miejscaG = () => {
    if (MG || !GM) return MG;
    const o = GM.g.map(() => []), b = {}, dod = (n, m, lo, la, u, op, ka, kl) => {
      if (b[n + "|" + la.toFixed(2)]) return;
      const i = wG(lo, la);
      if (i < 0) return;
      b[n + "|" + la.toFixed(2)] = 1;
      o[i].push({ n, m, lo, la, u, op, ka, kl });
    };
    for (const a in OKOLICE) OKOLICE[a].m.forEach((m) => {
      const p = OPISY[m[1] + "|" + m[2]];
      dod(en() ? m[7] || m[1] : m[1], m[2], m[6], m[5], p ? p[2] : "", p ? p[en()] : "", m[0], a);
    });
    const D = PU().dane(GMR);
    if (D) for (const p in D) for (const g2 in D[p]) D[p][g2].forEach((w) => dod(w[0], w[1], w[2], w[3], w[4], "", { muz: "o", sak: "o", zam: "o", wid: "o", prz: "z" }[g2] || "r", ""));
    o.forEach((L) => L.sort((a, b2) => !!b2.op - !!a.op));
    if (D) MG = o;
    return o;
  };
  const mDz = (i) => GM.p[i][0] === "Lublin", PM = window.PLANM, wezP = (n) => {
    if (PM.ma(n) && !PM.jest(n)) PM.wez(n).then(() => {
      if (poz === 5 && GM.p[GM.g[gmi][2]][0] === n) pokaz2();
    }, () => {
    });
  };
  let SG = null;
  const sasG = () => {
    if (SG) return SG;
    const T2 = {};
    GM.g.forEach((q, i) => q[5].forEach((l) => {
      let x = 0, y = 0, a = null;
      for (let j = 0; j < l.length; j += 2) {
        x += l[j];
        y += l[j + 1];
        const n = a ? Math.max(1, Math.ceil(Math.hypot(x - a[0], y - a[1]) / 4)) : 1;
        for (let k = 0; k < n; k++) {
          const X = a ? a[0] + (x - a[0]) * k / n : x, Y = a ? a[1] + (y - a[1]) * k / n : y;
          for (const u of [0, 1]) for (const v of [0, 1]) {
            const c = Math.floor(X / 7) + u + "," + (Math.floor(Y / 5) + v);
            (T2[c] = T2[c] || /* @__PURE__ */ new Set()).add(i);
          }
        }
        a = [x, y];
      }
    }));
    SG = GM.g.map(() => /* @__PURE__ */ new Set());
    const wl = (i) => !!GM.g[i][6];
    for (const c in T2) if (T2[c].size > 1) T2[c].forEach((a) => T2[c].forEach((b) => {
      if (a !== b && !wl(a) && !wl(b)) SG[a].add(b);
    }));
    GM.g.forEach((q, i) => (q[6] || []).forEach((j) => {
      SG[i].add(j);
      SG[j].add(i);
    }));
    return SG;
  }, sasP = (ip) => {
    const o = /* @__PURE__ */ new Set();
    GM.g.forEach((q, i) => {
      if (q[2] === ip) sasG()[i].forEach((j) => o.add(GM.g[j][2]));
    });
    o.delete(ip);
    return [...o];
  };
  const KM = { o: "#1f5fa8", r: "#c42a27", z: "#23783b", s: "#f6c21c" }, lisM = (L) => {
    const l = t();
    return L.length ? '<ul class="mg">'.concat(L.slice(0, ileM).map((m) => '<li><h3><i class="krk" style="background:'.concat(KM[m.ka], '"></i>').concat(esc(m.n), "</h3><small>").concat(esc(m.m), "</small>").concat(m.op ? "<p>".concat(esc(m.op), "</p>") : "", '<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=').concat(m.la, ",").concat(m.lo, '">').concat(l.pr, "</a></li>")).join(""), "</ul>").concat(L.length > ileM ? '<button type="button" data-wm="1" class="ma"><b>'.concat(l.wi(L.length - ileM), "</b></button>") : "") : '<p class="pu">'.concat(l.ng, "</p>");
  };
  const trasyK = (k) => PRZEPISY.filter((r) => {
    let a = 0, b = 0;
    r.p.forEach((p) => {
      const q = p[0][0] === "@" && p[0].slice(1).split("/"), m = q && OKOLICE[q[0]] && OKOLICE[q[0]].m.find((m2) => m2[1] === q[1].split("|")[0]);
      if (m) {
        b++;
        const i = wG(m[6], m[5]);
        if (i >= 0 && GM.g[i][3] === k) a++;
      }
    });
    return b && a * 2 > b;
  });
  let poz = 0, kon = "", kraj = "", reg = "", pwt = "", szk = "", pusty = "", wszyst = false, cam = { x: 19, y: 35, z: 1 }, cel = null, W = 0, H = 0, brud = true, sam = true, rz = null, ost = 0;
  const cv = $("swk"), g = cv.getContext("2d"), ruch = matchMedia("(prefers-reduced-motion:reduce)"), R = () => Math.min(W, H) * 0.46 * cam.z;
  const jedz = (x, y, z) => {
    sam = false;
    rz = null;
    while (x - cam.x > 180) x -= 360;
    while (x - cam.x < -180) x += 360;
    if (ruch.matches) {
      cam = { x, y, z };
      brud = true;
    } else cel = { a: __spreadValues({}, cam), b: { x, y, z }, t: performance.now() };
  };
  const rysuj = () => {
    const d = Math.min(2, window.devicePixelRatio || 1), r = R(), cx = W / 2, cy = H / 2, a = cam.x * Math.PI / 180, b = cam.y * Math.PI / 180, sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b);
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, W, H);
    g.beginPath();
    g.arc(cx, cy, r + 7, 0, 7);
    g.fillStyle = "rgba(190,230,215,.16)";
    g.fill();
    g.beginPath();
    g.arc(cx, cy, r, 0, 7);
    const m = g.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
    m.addColorStop(0, "#d3ecf3");
    m.addColorStop(1, "#8cc3d6");
    g.fillStyle = m;
    g.fill();
    const sc = (p) => {
      let w = 0;
      g.beginPath();
      for (const v of p) {
        let jest = false;
        const n = v.length;
        for (let i = 2; i < n; i += 9) {
          if (sb * v[i - 1] + cb * (sa * v[i - 2] + ca * v[i]) > 0) {
            jest = true;
            break;
          }
        }
        if (!jest) continue;
        w = 1;
        for (let i = 0; i < n; i += 3) {
          const X = ca * v[i] - sa * v[i + 2], q = sa * v[i] + ca * v[i + 2];
          let x = X, y = cb * v[i + 1] - sb * q;
          if (sb * v[i + 1] + cb * q < 0) {
            const h = Math.hypot(x, y) || 1;
            x /= h;
            y /= h;
          }
          i ? g.lineTo(cx + x * r, cy - y * r) : g.moveTo(cx + x * r, cy - y * r);
        }
        g.closePath();
      }
      return w;
    };
    g.lineJoin = "round";
    if (gma()) {
      g.fillStyle = "#d7e6d3";
      g.fillRect(0, 0, W, H);
      for (const q of WO) {
        if (q.id === GMR || !sc(q.g)) continue;
        g.fillStyle = "#bfd8bd";
        g.fill();
        g.strokeStyle = "#fff";
        g.lineWidth = 1;
        g.stroke();
      }
      const po = poz > 3 ? GM.p[pI(pwt)] : null, ip = po ? GM.p.indexOf(po) : -1, kr = tryb === "k" && poz === 3;
      (kr ? GM.k : GM.p).forEach((q, i) => {
        if (!sc(q.v)) return;
        g.fillStyle = kr ? KRAINY.kol[i] : po ? "#9ccb9c" : "#2ea556";
        if (kr && krn >= 0 && krn !== i) {
          const f = g.fillStyle;
          g.fillStyle = "#d7e6d3";
          g.fill();
          g.fillStyle = f;
          g.globalAlpha = 0.35;
        }
        g.fill();
        g.globalAlpha = 1;
        g.strokeStyle = "#fff";
        g.lineWidth = krn === i && kr ? 3 : 1.6;
        g.stroke();
      });
      if (kr && krn >= 0) GM.g.forEach((q) => {
        if (q[3] === krn && sc(q.v)) {
          g.strokeStyle = "rgba(255,255,255,.6)";
          g.lineWidth = 0.8;
          g.stroke();
        }
      });
      if (po) {
        [0, 1].forEach((m2) => GM.g.forEach((q, i) => {
          const ob = q[2] !== ip;
          if (ob && poz !== 5 || q[1] !== m2 || !sc(q.v)) return;
          g.fillStyle = i === gmi ? "#0f6b30" : ob ? m2 ? "#b5dcb4" : "#9ccb9c" : m2 ? "#57b877" : "#2ea556";
          g.fill();
          g.strokeStyle = "#fff";
          g.lineWidth = 1.3;
          g.stroke();
        }));
      }
      const zaj = [], nz = Math.max(11.5, Math.min(15, W / 30)), nn = (s, lo, la, z, m2) => {
        const A = lo * Math.PI / 180, B = la * Math.PI / 180, c = Math.cos(B), vx = c * Math.sin(A), vy = Math.sin(B), vz = c * Math.cos(A), q = sa * vx + ca * vz, x = cx + (ca * vx - sa * vz) * r, y = cy - (cb * vy - sb * q) * r;
        if (x < 0 || x > W || y < 0 || y > H) return;
        g.font = "800 ".concat(z, 'px "Alegreya Sans",sans-serif');
        const T2 = s.length > 13 && s.indexOf(" ") > 0 ? [s.slice(0, s.lastIndexOf(" ")), s.slice(s.lastIndexOf(" ") + 1)] : [s], w = Math.max(...T2.map((n) => g.measureText(n).width)) + 4, h = T2.length * z, X = Math.max(w / 2 + 3, Math.min(W - w / 2 - 3, x)), kk = (d2) => [X - w / 2, y + d2 - h / 2, X + w / 2, y + d2 + h / 2], D = (m2 ? [0] : [0, z * 0.8, -z * 0.8, z * 1.4, -z * 1.4]).find((d2) => {
          const k = kk(d2);
          return m2 || !zaj.some((b2) => b2[0] < k[2] && k[0] < b2[2] && b2[1] < k[3] && k[1] < b2[3]);
        });
        if (D === void 0) return;
        zaj.push(kk(D));
        g.textAlign = "center";
        T2.forEach((n, j) => {
          const Y = y + D + z * 0.32 + (j - (T2.length - 1) / 2) * z;
          g.strokeStyle = "rgba(255,253,247,.94)";
          g.lineWidth = z * 0.28;
          g.strokeText(n, X, Y);
          g.fillStyle = "#17402f";
          g.fillText(n, X, Y);
        });
      };
      if (kr) {
        GM.k.map((q, i) => i).sort((a2, b2) => (b2 === krn) - (a2 === krn)).forEach((i) => nn(kN(i), GM.k[i][1][0], GM.k[i][1][1], nz + 1));
      } else if (po) {
        if (poz === 5 && sc(po.v)) {
          g.strokeStyle = "#17402f";
          g.lineWidth = 2.2;
          g.stroke();
        }
        if (gmi >= 0) nn(GM.g[gmi][0], GM.g[gmi][4][0], GM.g[gmi][4][1], nz + 1, 1);
        [1, 0].forEach((m2) => GM.g.forEach((q, i) => {
          if (i !== gmi && (q[2] === ip || poz === 5) && q[1] === m2 && !(m2 === 0 && GM.g.some((w) => w[1] && w[0] === q[0] && w[2] === q[2]))) nn(q[0], q[4][0], q[4][1], nz);
        }));
        if (poz === 4) GM.p.forEach((p, i) => {
          if (i !== ip) nn(p[0], p[1][0], p[1][1], nz);
        });
      } else GM.p.map((p) => p).sort((a2, b2) => b2[2][0].length - a2[2][0].length).forEach((p) => nn(p[0], p[1][0], p[1][1], nz));
      return;
    }
    const mala = poz === 0 && cam.z < 1.2;
    if (mala) LD.forEach((p, b2) => {
      if (sc(p)) {
        g.fillStyle = b2 ? "#f4f8f6" : "#7dbb84";
        g.fill();
      }
    });
    for (const q of KR) {
      if (mala && q.id !== "PL") continue;
      if (!sc(q.g)) continue;
      const wy = poz > 0 && q.k === kon;
      g.fillStyle = q.id === "PL" ? "#1f8a44" : q.k === "x" ? "#f4f8f6" : poz === 0 ? "#7dbb84" : wy ? "#8fcb93" : "#b9cfba";
      if (pusty === q.id) g.fillStyle = "#4fa568";
      g.fill();
      if (poz > 0 || q.k === "x") {
        g.strokeStyle = "#fff";
        g.lineWidth = wy ? 1.1 : 0.5;
        g.stroke();
      } else {
        g.strokeStyle = g.fillStyle;
        g.lineWidth = 0.7;
        g.stroke();
      }
    }
    if (poz > 1 && kraj === "PL") for (const q of WO) {
      if (!sc(q.g)) continue;
      g.fillStyle = reg === q.id ? "#0f6b30" : RE[q.id] ? "#2ea556" : "#a9d8ae";
      g.fill();
      g.strokeStyle = "#fff";
      g.lineWidth = 1.6;
      g.stroke();
    }
    const rzut = (lo, la) => {
      const A = lo * Math.PI / 180, B = la * Math.PI / 180, c = Math.cos(B), vx = c * Math.sin(A), vy = Math.sin(B), vz = c * Math.cos(A), q = sa * vx + ca * vz;
      return [cx + (ca * vx - sa * vz) * r, cy - (cb * vy - sb * q) * r, sb * vy + cb * q];
    };
    g.textAlign = "center";
    const nap = (s, x, y, z) => {
      g.font = "800 ".concat(z, 'px "Alegreya Sans",sans-serif');
      g.strokeStyle = "rgba(255,253,247,.94)";
      g.lineWidth = z * 0.28;
      g.strokeText(s, x, y);
      g.fillStyle = "#17402f";
      g.fillText(s, x, y);
    };
    if (poz === 0) {
      for (const i in KN) {
        const q = KN[i], [x, y, z] = rzut(q[2], q[3]);
        if (z > 0.35) nap(q[en()], x, y, 17);
      }
    }
    if (poz === 1 && kon === "eu") {
      const [x, y, z] = rzut(19.3, 52.1);
      if (z > 0) nap(en() ? "Poland" : "Polska", x, y + 5, 16);
    }
    if (poz > 1 && kraj === "PL") {
      for (const q of WO) if (RE[q.id]) {
        const s = SR[q.id], [x, y] = rzut(s[0], s[1]);
        const T2 = (en() ? q.w[2].replace(" Voivodeship", "") : q.w[1]).replace("zachodniopomorskie", "zachodnio-pomorskie").split("-"), z = Math.max(11.5, Math.min(15, W / 29));
        T2.forEach((n, k) => nap(n + (k < T2.length - 1 ? "-" : ""), x, y + 4 + (k - (T2.length - 1) / 2) * z, z));
      }
    }
  };
  const SR = { "PL-LU": [22.85, 51.2], "PL-MZ": [21.1, 52.4], "PL-PM": [17.95, 54.15], "PL-MA": [20.25, 49.8], "PL-WP": [17.35, 52.25], "PL-KP": [18.5, 53.05], "PL-DS": [16.45, 51.05], "PL-LD": [19.4, 51.6], "PL-SL": [18.95, 50.35], "PL-ZP": [15.6, 53.6], "PL-PD": [22.9, 53.25], "PL-SK": [20.75, 50.75], "PL-PK": [22.25, 50], "PL-WN": [20.8, 53.85], "PL-OP": [17.85, 50.65], "PL-LB": [15.35, 52.2] };
  const naKuli = (px, py) => {
    const r = R(), x = (px - W / 2) / r, y = (H / 2 - py) / r, h = x * x + y * y;
    if (h > 1) return null;
    const z = Math.sqrt(1 - h), a = cam.x * Math.PI / 180, b = cam.y * Math.PI / 180, Y = y * Math.cos(b) + z * Math.sin(b), q = z * Math.cos(b) - y * Math.sin(b);
    return [(a + Math.atan2(x, q)) * 180 / Math.PI, Math.asin(Math.max(-1, Math.min(1, Y))) * 180 / Math.PI];
  };
  const wsr = (L, s, p) => L.find((w) => w.k.some((l) => {
    let x = 0, y = 0, q = false, ax = 0, ay = 0;
    const X = (((p[0] + 180) % 360 + 360) % 360 - 180) * s, Y = p[1] * s;
    for (let i = 0; i < l.length; i += 2) {
      x += l[i];
      y += l[i + 1];
      if (i && y > Y !== ay > Y && X < (ax - x) * (Y - y) / (ay - y) + x) q = !q;
      ax = x;
      ay = y;
    }
    return q;
  }));
  const krajW = (p) => {
    const L = SWIAT.map((w) => ({ w, k: w[5] }));
    let q = wsr(L, 10, p);
    for (let r = 1; !q && r < 4; r++) for (let i = 0; i < 8 && !q; i++) q = wsr(L, 10, [p[0] + Math.cos(i * 0.785) * r * 0.9 / cam.z, p[1] + Math.sin(i * 0.785) * r * 0.9 / cam.z]);
    return q && q.w;
  };
  const PU = () => window.POLSKAUI, idz = (n, x) => {
    pusty = "";
    szk = "";
    wszyst = false;
    ileM = 8;
    if (n !== 5) {
      pwt = n === 4 ? x : "";
      gmi = -1;
    }
    if (n !== 3 || x !== reg) krn = -1;
    if (n === 0) {
      poz = 0;
      kon = kraj = reg = "";
      jedz(cam.x, 30, 1);
    } else if (n === 1) {
      poz = 1;
      kraj = reg = "";
      kon = x || kon;
      const q = KN[kon];
      jedz(q[2], q[3], q[4]);
    } else if (n === 2) {
      if (x !== "PL") {
        poz = 1;
        pusty = x;
        const w = SWIAT.find((q) => q[0] === x), l = w[5][0];
        let a = 0, b = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        for (let i = 0; i < l.length; i += 2) {
          a += l[i];
          b += l[i + 1];
          x0 = Math.min(x0, a);
          x1 = Math.max(x1, a);
          y0 = Math.min(y0, b);
          y1 = Math.max(y1, b);
        }
        kon = w[3];
        jedz((x0 + x1) / 20, (y0 + y1) / 20, Math.max(cam.z, KN[kon][4]));
      } else {
        poz = 2;
        kon = "eu";
        kraj = "PL";
        reg = "";
        jedz(19.3, 52.02, 18);
      }
    } else if (n === 4) poz = 4;
    else if (n === 5) {
      poz = 5;
      gmi = x;
    } else {
      poz = 3;
      reg = x;
    }
    if (poz > 2) {
      wezG();
      celuj();
    }
    pokaz2();
    if (n > 3) scrollTo(0, 0);
    $("swl").scrollTop = 0;
  };
  const start = (q) => {
    const m = q[1] ? P.OM[q[0]] : q[0];
    dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: q[1] ? "mapa" : "plan", k: q[1] ? q[0] : "", m, dom: 1 } }));
    scrollTo(0, 0);
    LOGO(nazwaO(q));
  };
  const wyn = () => {
    const q = PU().szukaj(szk);
    $("swzl").innerHTML = q === null ? "" : q.length ? q.map((o) => '<button type="button" class="ma" data-pr="'.concat(o[1], '" data-p="').concat(esc(o[2]), '"><b>').concat(esc(o[3] || PU().nazwa(o[2])), "</b><small>").concat(o[3] ? esc(PU().nazwa(o[2])) + ", " : "").concat(esc(WOJ.find((w) => w[0] === o[1])[1 + en()]), "</small></button>")).join("") : "<p>".concat(PU().t().ni, "</p>");
  };
  $("swl").addEventListener("input", (e) => {
    if (e.target.id === "swz") {
      szk = e.target.value;
      wyn();
    }
  });
  $("swl").onclick = (e) => {
    var _a2;
    const d = (_a2 = e.target.closest("button")) == null ? void 0 : _a2.dataset;
    if (!d) return;
    if (GM && poz > 3 && PM.klik(d, GM.p[pI(pwt)][0], poz === 5 ? GM.g[gmi][0] + (GM.g[gmi][1] && !mDz(GM.g[gmi][2]) ? "@m" : "") : "", pokaz2)) return;
    if (d.k) idz(1, d.k);
    else if (d.c) idz(2, d.c);
    else if (d.r) idz(3, d.r);
    else if (d.p) {
      if (d.pr) {
        reg = d.pr;
        kon = "eu";
        kraj = "PL";
      }
      if (PU().ma(reg, d.p)) idz(4, d.p);
    } else if (d.a) start(RE[reg][+d.a]);
    else if (d.wt) {
      P.naMiasto(d.wt);
      WYBOR.czysc();
      dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: "plan" } }));
      IDZ("r", "wyt");
      scrollTo(0, 0);
    } else if (d.t) {
      tryb = d.t;
      krn = -1;
      ileM = 8;
      celuj();
      pokaz2();
      const x = $("swl").querySelector('[data-t="' + tryb + '"]');
      if (x) x.focus({ preventScroll: true });
    } else if (d.g) doG(+d.g);
    else if (d.kn) kraina(+d.kn);
    else if (d.wm) {
      ileM += 12;
      pokaz2();
    } else if (d.tr) {
      const r = PRZEPISY.find((q) => q.id === d.tr);
      P.naMiasto(r.m);
      dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: "plan" } }));
      IDZ("r", "got");
      const x = document.querySelector('.pc[data-r="' + r.id + '"]');
      if (x) setTimeout(() => x.scrollIntoView(), 80);
    } else if (d.w) {
      wszyst = true;
      pokaz2();
    }
  };
  const doG = (i) => {
    pwt = pN(GM.g[i][2]);
    if (GM.g.filter((w) => w[2] === GM.g[i][2]).length > 1) idz(5, i);
    else idz(4, pwt);
  };
  const kraina = (i) => {
    krn = krn === i ? -1 : i;
    ileM = 8;
    celuj();
    pokaz2();
    if (krn >= 0) cv.scrollIntoView({ block: "start", behavior: "auto" });
  };
  $("swo").onclick = (e) => {
    const n = +(e.target.dataset.n || -1);
    if (n >= 0) idz(n, n === 2 ? "PL" : n === 3 ? reg : n === 4 ? pwt : void 0);
  };
  window.SWIATKRAINY = (n) => {
    wejdz();
    kon = "eu";
    kraj = "PL";
    tryb = "k";
    idz(3, GMR);
    const g2 = () => {
      if (!GM) return gmBl ? 0 : setTimeout(g2, 80);
      if (n) kraina(GM.k.findIndex((k) => k[0] === n));
    };
    g2();
  };
  $("swd").onclick = () => {
    const q = Object.values(P.OM).includes(P.S().miasto);
    dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: q ? w1 : "plan", dom: 1 } }));
    scrollTo(0, 0);
  };
  let w1 = "mapa";
  const wejdz = () => {
    w1 = document.body.dataset.w === "plan" ? "plan" : "mapa";
    document.body.dataset.w = "swiat";
    window.NAKULI = 1;
    licz();
    poz = 0;
    kon = kraj = reg = pusty = pwt = szk = "";
    tryb = "p";
    gmi = krn = -1;
    cam = { x: cam.x, y: 30, z: 1 };
    sam = !ruch.matches;
    cel = null;
    miara();
    pokaz2();
    scrollTo(0, 0);
  };
  $("swp").onclick = wejdz;
  window.MIEJSCA = { L: () => Object.keys(RE).map((r) => ({ r, n: wielk(WOJ.find((w) => w[0] === r)[1 + en()]), q: RE[r].map((x) => ({ k: x[0], m: x[1], c: x[1] ? P.OM[x[0]] : x[0], n: nazwaO(x) })) })), kula: wejdz, powiat: (r, p) => {
    wejdz();
    kon = "eu";
    kraj = "PL";
    reg = r;
    idz(4, p);
  } };
  const miara = () => {
    const r = cv.getBoundingClientRect();
    if (!r.width) return;
    W = r.width;
    H = r.height;
    const d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * d;
    cv.height = H * d;
    brud = true;
  };
  addEventListener("resize", () => {
    if (document.body.dataset.w === "swiat") miara();
  });
  const pal = /* @__PURE__ */ new Map();
  let st = null;
  cv.onpointerdown = (e) => {
    cv.setPointerCapture(e.pointerId);
    pal.set(e.pointerId, [e.offsetX, e.offsetY]);
    sam = false;
    cel = null;
    rz = null;
    st = pal.size === 1 ? { x: e.offsetX, y: e.offsetY, d: 0, s: [] } : null;
  };
  cv.onpointermove = (e) => {
    const a = pal.get(e.pointerId);
    if (!a) return;
    const b = [e.offsetX, e.offsetY], k = 57.3 / R();
    if (pal.size === 1) {
      cam.x -= (b[0] - a[0]) * k / Math.max(0.35, Math.cos(cam.y / 57.3));
      cam.y = Math.max(-80, Math.min(80, cam.y + (b[1] - a[1]) * k));
      if (st) {
        st.d = Math.max(st.d, Math.hypot(b[0] - st.x, b[1] - st.y));
        st.s.push([e.timeStamp, b[0]]);
        if (st.s.length > 6) st.s.shift();
      }
    } else {
      const c = [...pal].find((p) => p[0] !== e.pointerId)[1], n = Math.hypot(b[0] - c[0], b[1] - c[1]), o = Math.hypot(a[0] - c[0], a[1] - c[1]);
      cam.z = Math.max(1, Math.min(gma() ? 900 : 20, cam.z * n / Math.max(10, o)));
    }
    pal.set(e.pointerId, b);
    brud = true;
  };
  cv.onpointercancel = (e) => {
    pal.delete(e.pointerId);
    st = null;
  };
  cv.onpointerup = (e) => {
    pal.delete(e.pointerId);
    if (!st) return;
    const s = st;
    st = null;
    if (s.d > 8) {
      const a = s.s[0], b = s.s[s.s.length - 1];
      if (a && b[0] > a[0] && e.timeStamp - b[0] < 60 && !ruch.matches) rz = -(b[1] - a[1]) / (b[0] - a[0]) * 57.3 / R();
      return;
    }
    const p = naKuli(e.offsetX, e.offsetY);
    if (!p) return;
    if (gma()) {
      const i = wG(p[0], p[1]);
      if (i >= 0) {
        const q = GM.g[i];
        if (poz === 3) tryb === "k" ? kraina(q[3]) : idz(4, pN(q[2]));
        else if (poz === 4 && pN(q[2]) !== pwt) idz(4, pN(q[2]));
        else doG(i);
        return;
      }
    }
    if (poz > 1) {
      const w2 = wsr(WOJ.map((w3) => ({ w: w3, k: w3[3] })), 100, p);
      if (w2) {
        if (RE[w2.w[0]]) idz(3, w2.w[0]);
        return;
      }
    }
    const w = krajW(p);
    if (!w || w[3] === "x") return;
    if (poz === 0) idz(1, w[3]);
    else if (w[3] !== kon) idz(1, w[3]);
    else idz(2, w[0]);
  };
  let tp = 0;
  const petla = (n) => {
    const dt = Math.min(60, n - tp);
    tp = n;
    if (document.body.dataset.w === "swiat" && !document.hidden && W && (poz < 4 || gma())) {
      if (cel) {
        const q = Math.min(1, (n - cel.t) / 900), e = q < 0.5 ? 4 * q ** 3 : 1 - (2 - 2 * q) ** 3 / 2;
        cam = { x: cel.a.x + (cel.b.x - cel.a.x) * e, y: cel.a.y + (cel.b.y - cel.a.y) * e, z: Math.exp(Math.log(cel.a.z) + (Math.log(cel.b.z) - Math.log(cel.a.z)) * e) };
        if (q >= 1) cel = null;
        brud = true;
      } else if (rz) {
        cam.x += rz * dt;
        rz *= Math.exp(-dt / 350);
        if (Math.abs(rz) < 2e-3) rz = null;
        brud = true;
      } else if (sam && n - ost > 33) {
        cam.x += Math.min(120, n - ost) * 6e-3;
        ost = n;
        brud = true;
      }
      if (brud) {
        brud = false;
        rysuj();
      }
    }
    requestAnimationFrame(petla);
  };
  $("lang").addEventListener("click", () => pokaz2());
  (_b = (_a = document.fonts) == null ? void 0 : _a.ready) == null ? void 0 : _b.then(() => brud = true);
  let byl = false;
  try {
    byl = !!sessionStorage.getItem("pnw-start");
    sessionStorage.setItem("pnw-start", "1");
  } catch (e) {
  }
  let zna = false;
  try {
    zna = localStorage.getItem("pnw-dom") === "1";
  } catch (e) {
  }
  addEventListener("pnw-widok", (e) => {
    if (e.detail && e.detail.dom) {
      zna = true;
      try {
        localStorage.setItem("pnw-dom", "1");
      } catch (x) {
      }
    }
  });
  pokaz2();
  if (location.hash === "#plan") dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: "plan" } }));
  else if (!byl && location.hash.length < 2) wejdz();
  requestAnimationFrame(petla);
}

;const KSO={};
;{
  const $ = (i) => document.getElementById(i), P = window.PNW, en = () => +(P.S().lang === "en"), esc = P.esc, syn = window.speechSynthesis, KS = (n) => KSO[n] || "ksiega/" + n;
  const ruch = matchMedia("(prefers-reduced-motion:reduce)");
  const T = [
    { hs: "A jaka jest legenda w Twojej okolicy?", ot: "Otwórz księgę", nav: "Księga legend", jest: (n) => "Tu mieszka legenda: ".concat(n), md: "Księga otworzy się, gdy będziesz na miejscu.", mj: "Jesteś na miejscu. Księga czeka.", mo: "Ta legenda jest już Twoja. Możesz do niej wracać.", sp2: "Sprawdź, czy już tu jestem", da: "Jeszcze nie jesteś na miejscu.", zam: "Ta legenda otworzy się na miejscu.", za: "Zamknij księgę", ma: "Tu mieszkają legendy", gd: "Pokaż, gdzie jestem", gs: "Szukam…", gp: "Twoje położenie zostaje w telefonie.", gz: "Nie udało się Ciebie znaleźć. Sprawdź, czy telefon może podać położenie, i spróbuj jeszcze raz.", nb: (n) => "Najbliżej: ".concat(n), cz: "Czytaj legendę", wk: "Ta legenda jeszcze się pisze.", po: "Posłuchaj", st: "Zatrzymaj", sp: "Mapa", pr: "Poprzednia strona", nx: "Następna strona", id: "Zobacz to na żywo", zd: "Zadanie na miejscu", zr: "Skąd ta legenda", na: "Pokaż na mapie", mp: "Mapa Polski z pinezkami legend. Legendy wybierzesz też z listy." },
    { hs: "And what is the legend near you?", ot: "Open the book", nav: "Book of legends", jest: (n) => "A legend lives here: ".concat(n), md: "The book will open when you get there.", mj: "You are here. The book is waiting.", mo: "This legend is yours now. Come back to it any time.", sp2: "Check if I am there", da: "You are not there yet.", zam: "This legend opens when you are there.", za: "Close the book", ma: "Where the legends live", gd: "Show where I am", gs: "Looking…", gp: "Your location stays on your phone.", gz: "We could not find you. Check that your phone may share its location and try again.", nb: (n) => "Nearest: ".concat(n), cz: "Read the legend", wk: "This legend is still being written.", po: "Listen", st: "Stop", sp: "Map", pr: "Previous page", nx: "Next page", id: "See it for real", zd: "A task on the spot", zr: "Where the legend comes from", na: "Show on the map", mp: "Map of Poland with legend pins. You can also pick a legend from the list." }
  ];
  const t = () => T[en()];
  const LEG = [
    { id: "smok", gl: 1, m: "krakow", n: ["Smok wawelski", "The Wawel Dragon"], g: ["Kraków", "Kraków"], la: 50.05302, lo: 19.93359, s: [{ "o": "smok1", "f": "dym", "h": ["Smok pod Wawelem", "The dragon under Wawel"], "t": [["Jak mówi legenda, za czasów króla Kraka w jamie pod Wawelem mieszkał smok.", "Pożerał bydło i ludzi.", "To bardzo stara opowieść. Smok z Krakowa pojawia się w kronikach już około ośmiuset lat temu."], ["Legend says that in the days of King Krak a dragon lived in a cave under Wawel Hill.", "It devoured cattle and people.", "This is a very old story. The dragon of Kraków appears in chronicles from about eight hundred years ago."]] }, { "o": "smok2", "f": "iskry", "h": ["Podstęp szewca", "The cobbler’s trick"], "t": [["Sposób na smoka znalazł Skuba, młody szewc. Zamiast walczyć, wymyślił podstęp.", "Wypchał baranią skórę siarką i podłożył ją przed smoczą jamą.", "O szewcu Skubie pisał Marcin Bielski w kronice z 1597 roku."], ["A young cobbler called Skuba found a way to deal with the dragon. Instead of fighting, he thought of a trick.", "He stuffed a ram’s skin with sulphur and left it in front of the dragon’s cave.", "Marcin Bielski wrote about Skuba the cobbler in his chronicle of 1597."]] }, { "o": "smok3", "f": "krople", "h": ["Smok pije z Wisły", "The dragon drinks from the Vistula"], "t": [["Smok połknął barana, a siarka zaczęła palić go w brzuchu.", "Pił wodę z Wisły, pił i pił, aż pękł.", "A co dostał Skuba? Tu wersje się różnią. W jednej ożenił się z Wandą, córką króla. W innej został nadwornym szewcem."], ["The dragon swallowed the ram and the sulphur began to burn its belly.", "It drank water from the Vistula, and drank and drank, until it burst.", "And what did Skuba get? Here the versions differ. In one he married Wanda, the king’s daughter. In another he became the royal cobbler."]], "id": ["Pod Wawelem, nad samą Wisłą, stoi pomnik smoka, który zieje ogniem. Tuż obok jest Smocza Jama. Zanim pójdziesz, sprawdź, czy jest otwarta.", "At the foot of Wawel, right by the Vistula, stands a statue of the dragon that breathes fire. The Dragon’s Den is right next to it. Check that it is open before you go."], "zd": ["Policzcie w myślach, ile sekund mija od jednego buchnięcia ognia do drugiego. Kto był najbliżej?", "Stand by the statue and count in your head how long it takes from one burst of fire to the next. Who came closest?"], "zr": ["https://en.wikipedia.org/wiki/Wawel_Dragon", "https://wawel.krakow.pl/images/upload/blog/infografiki/pdf/legenda-o-smoku-2.pdf"] }] },
    { id: "popiel", gl: 1, m: "kruszwica", n: ["Popiel i Mysia Wieża", "Popiel and the Mouse Tower"], g: ["Kruszwica", "Kruszwica"], la: 52.67211, lo: 18.32737, s: [{ "o": "popiel1", "f": "iskry", "h": ["Uczta u Popiela", "Popiel’s feast"], "t": [["Jak mówi legenda, w Kruszwicy nad jeziorem Gopłem rządził Popiel.", "Żona namówiła go, żeby pozbył się swoich stryjów. Popiel zaprosił ich na ucztę i podał im zatrute wino.", "Nie pozwolił ich nawet pochować. I wtedy pojawiły się myszy."], ["Legend says that Popiel ruled in Kruszwica by Lake Gopło.", "His wife talked him into getting rid of his uncles. Popiel invited them to a feast and served them poisoned wine.", "He would not even let them be buried. And then the mice appeared."]] }, { "o": "popiel2", "f": "", "h": ["Myszy płyną przez jezioro", "The mice swim across the lake"], "t": [["Myszy zjawiły się tysiącami i wszystkie ruszyły na Popiela.", "Król schronił się z rodziną w wieży na wyspie.", "Myszy popłynęły za nim i dopadły go nawet tam. Taki był koniec Popiela."], ["There were thousands of mice and they all went after Popiel.", "The king took shelter with his family in a tower on an island.", "The mice swam after him and got him even there. That was the end of Popiel."]] }, { "o": "popiel3", "f": "", "h": ["Piast i Mysia Wieża", "Piast and the Mouse Tower"], "t": [["Kronikarz Gall Anonim opowiada też o dwóch wędrowcach, których nie wpuszczono na ucztę Popiela. Przyjęli ich ubogi Piast i jego żona Rzepicha, a w ich domu cudem przybyło jedzenia i picia.", "Władcą po Popielu został ich syn Siemowit. Od Piasta wzięła nazwę dynastia Piastów.", "U Galla Popiel rządzi w Gnieźnie, a nie w Kruszwicy. Kruszwicę połączono z legendą później. Mysia Wieża powstała dopiero za króla Kazimierza Wielkiego."], ["The chronicler Gallus Anonymus also tells of two travellers who were not let in to Popiel’s feast. Poor Piast and his wife Rzepicha took them in, and by a miracle there was more and more food and drink in their home.", "Their son Siemowit became ruler after Popiel. The Piast dynasty takes its name from Piast.", "In Gallus’s chronicle Popiel rules in Gniezno, not in Kruszwica. Kruszwica was linked to the legend later. The Mouse Tower was built only under King Casimir the Great."]], "id": ["Mysia Wieża stoi w Kruszwicy nad Gopłem do dziś. To część dawnego zamku z XIV wieku.", "The Mouse Tower still stands in Kruszwica by Lake Gopło. It is part of a castle from the 14th century."], "zd": ["Znajdźcie w murze wieży szparę, przez którą zmieściłaby się mysz.", "Find a crack in the tower wall that a mouse could squeeze through."], "zr": ["https://www.national-geographic.pl/historia/popiel-i-myszy-co-naprawde-wiemy-o-legendarnym-wladcy/", "https://zpe.gov.pl/a/z-polskich-legend/Do8o677gL", "https://en.wikipedia.org/wiki/Piast_the_Wheelwright"] }] },
    { id: "lapa", gl: 1, m: "lublin", n: ["Czarcia łapa", "The Devil’s Paw"], g: ["Lublin", "Lublin"], la: 51.2478, lo: 22.5686, s: [{ "o": "lapa1", "f": "", "h": ["Wdowa i bogacz", "The widow and the rich man"], "t": [["Jak mówi legenda, w 1637 roku przed Trybunałem w Lublinie stanęła uboga wdowa. Spierała się z bogatym szlachcicem.", "Bogacz przekupił sędziów i wdowa przegrała sprawę.", "Zawołała wtedy, że nawet diabli osądziliby sprawiedliwiej."], ["Legend says that in 1637 a poor widow stood before the Tribunal in Lublin. She was in a dispute with a rich nobleman.", "The rich man bribed the judges and the widow lost her case.", "She cried out that even devils would have judged more fairly."]] }, { "o": "lapa2", "f": "iskry", "h": ["Nocny sąd", "The court at night"], "t": [["W nocy w Trybunale zebrał się drugi sąd. Tym razem sędziami byli diabli.", "Rozpatrzyli sprawę jeszcze raz.", "Przyznali rację wdowie."], ["That night a second court met in the Tribunal. This time the judges were devils.", "They heard the case all over again.", "They ruled in favour of the widow."]] }, { "o": "lapa3", "f": "dym", "h": ["Ślad na stole", "The mark on the table"], "t": [["Na znak wyroku jeden z diabelskich sędziów położył rękę na stole. W drewnie został wypalony ślad: czarcia łapa.", "A co było naprawdę? Trybunał Koronny działał w Lublinie od 1578 roku. Ale takiego procesu badacz lubelskich legend w aktach nie znalazł.", "Skąd wziął się ślad na stole, nie wiadomo do dziś."], ["To seal the verdict, one of the devil judges laid his hand on the table. It left a mark burned into the wood: the devil’s paw.", "And what really happened? The Crown Tribunal sat in Lublin from 1578. But a researcher of Lublin legends found no such trial in the records.", "Where the mark on the table came from is still not known."]], "id": ["Dawny Trybunał stoi na środku Rynku Starego Miasta. Stół z czarcią łapą bywa pokazywany w muzeum na Zamku. Zanim pójdziesz, zapytaj, czy można go teraz zobaczyć.", "The old Tribunal stands in the middle of the Old Town Market Square. The table with the devil’s paw is sometimes shown in the museum at the Castle. Ask whether it is on display before you go."], "zd": ["Zabawcie się w sprawiedliwy sąd: kto dziś wybiera lody? Każdy mówi swoje, a sędzia słucha do końca.", "Hold a fair trial: who gets to pick the ice cream today? Everyone has their say, and the judge listens to the end."], "zr": ["https://teatrnn.pl/podziemia/legenda-o-czarciej-lapie/", "https://lublin.eu/en/lublin/about-the-city/lublin-legends", "https://dzieje.pl/node/23418"] }] }
  ];
  window.LEGI = LEG.map((q) => ({ id: q.id, m: q.m, n: q.n, la: q.la, lo: q.lo }));
  const cz = (w, s) => ["latin", "latin-ext"].map((z, i) => "@font-face{font-family:Ksiega;font-weight:".concat(w, ";font-style:").concat(s, ";font-display:swap;src:url(").concat(KS("al-".concat(z, "-").concat(w, "-").concat(s, ".woff2")), ') format("woff2");unicode-range:').concat(i ? "U+100-2AF" : "U+0-FF,U+2000-206F", "}")).join("");
  const css = document.createElement("style");
  css.textContent = cz(500, "normal") + cz(700, "normal") + cz(700, "italic") + ".kpa{background:#ead7b0 url(".concat(KS("papier.jpg"), ") center/100% 100%}");
  document.head.appendChild(css);
  const KX = 61.5, mx = (lo) => (lo - 14) * KX, my = (la) => (55 - la) * 100;
  let mapa = "";
  const obrys = () => {
    if (!mapa) mapa = WOJ.map((w) => w[3].map((l) => {
      let x = 0, y = 0, d = "";
      for (let i = 0; i < l.length; i += 2) {
        x += l[i];
        y += l[i + 1];
        d += (i ? "L" : "M") + mx(x / 100).toFixed(1) + " " + my(y / 100).toFixed(1);
      }
      return d + "Z";
    }).join("")).map((d) => '<path d="'.concat(d, '"/>')).join("");
    return mapa;
  };
  const fala = (x, y) => "M".concat(x, " ").concat(y, "q5-6 10 0t10 0 10 0"), gora = (x, y, h) => "M".concat(x, " ").concat(y, "l").concat(h * 0.7, "-").concat(h, " ").concat(h * 0.7, " ").concat(h, "M").concat(x + h * 0.45, " ").concat(y - h * 0.62, "l").concat(h * 0.25, " ").concat(h * 0.2, " ").concat(h * 0.2, "-").concat(h * 0.24);
  const pin = (l, i) => {
    const x = mx(l.lo), y = my(l.la);
    return '<g class="kpi'.concat(l.s ? " got" : "").concat(wyb === i ? " wy" : "", '" data-i="').concat(i, '" transform="translate(').concat(x.toFixed(1), " ").concat(y.toFixed(1), ')"><circle r="30" cy="-14" fill="transparent"/><ellipse rx="8" ry="3" fill="#3a2618" opacity=".35"/><path d="M0 0C-4-11-14-17-14-28a14 14 0 1 1 28 0C14-17 4-11 0 0Z"/><circle cy="-28" r="5.4" fill="#f3e6c8"/></g>');
  };
  const KO = "pnw-legendy-1", BLISKO = 1;
  let odk = [];
  try {
    odk = JSON.parse(localStorage.getItem(KO)) || [];
  } catch (e) {
  }
  const moja = (q) => odk.indexOf(q.id) >= 0;
  (window.KOPIE = window.KOPIE || []).push({ k: "leg", daj: () => odk, wez: (q) => {
    if (!Array.isArray(q)) return;
    (window.LEGI || []).forEach((x) => {
      if (q.indexOf(x.id) >= 0 && odk.indexOf(x.id) < 0) odk.push(x.id);
    });
    try {
      localStorage.setItem(KO, JSON.stringify(odk));
    } catch (e) {
    }
  } });
  let ja = null, wyb = 0, stan = "", km = null;
  const odl = (a, b) => {
    const r = Math.PI / 180, x = (b.lo - a.lo) * r * Math.cos((a.la + b.la) / 2 * r), y = (b.la - a.la) * r;
    return Math.hypot(x, y) * 6371;
  };
  const stronaMapy = () => {
    const l = t(), i = en(), w = LEG[wyb];
    return '<div class="kpa kma"><h2>'.concat(l.ma, '</h2><div class="kmw"><svg viewBox="-14 -14 662 640" role="img" aria-label="').concat(esc(l.mp), '"><g fill="#c9b27a" fill-opacity=".42" stroke="#6b4526" stroke-width="1.5" stroke-dasharray="5 4" stroke-linejoin="round">').concat(obrys(), '</g><path d="').concat([[210, 14], [262, 30], [318, 8], [150, 34]].map((q) => fala(...q)).join("")).concat([[300, 592, 34], [338, 598, 46], [386, 600, 30], [250, 570, 22]].map((q) => gora(...q)).join(""), '" fill="none" stroke="#6b4526" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>').concat(LEG.map(pin).join("")).concat(ja ? '<g transform="translate('.concat(mx(ja.lo).toFixed(1), " ").concat(my(ja.la).toFixed(1), ')"><circle class="kpu" r="12"/><circle r="8.5" fill="#1f5fa8" stroke="#fff" stroke-width="3"/></g>') : "", '</svg></div>\n<div class="kwy"><p class="kst" role="status">').concat(esc(stan === "z" ? l.gz : km !== null ? l.nb(w.n[i]) : ""), '</p><p class="kty">').concat(esc(w.n[i]), "</p><p>").concat(esc(w.g[i]), "</p>").concat(!w.s ? '<p class="kws">'.concat(l.wk, "</p>") : moja(w) ? '<button type="button" class="kgl" data-cz>'.concat(l.cz, "</button>") : '<p class="kws">'.concat(l.zam, "</p>"), '<button type="button" class="kob" data-gd>').concat(stan === "s" ? l.gs : l.gd, '</button><p class="kma2">').concat(l.gp, "</p></div>\n<ul>").concat(LEG.map((q, n) => '<li><button type="button" data-i="'.concat(n, '" aria-pressed="').concat(n === wyb, '"><b>').concat(esc(q.n[i]), "</b><span>").concat(esc(q.g[i]), "</span></button></li>")).join(""), "</ul></div>");
  };
  const efekt = { dym: '<i class="kd" style="left:62%;top:50%"></i>'.repeat(4), iskry: "", krople: '<i class="kk" style="left:60%;top:88%"></i>'.repeat(3) };
  const stronaL = (n) => {
    const l = t(), i = en(), q = LEG[wyb], s = q.s[n];
    return '<div class="kpa kle"><div class="kil"><img src="'.concat(KS(s.o + ".jpg"), '" alt="">').concat(efekt[s.f] || "", '<span class="kis">').concat("<i></i>".repeat(9), '</span></div><div class="ktx">').concat(n ? "" : '<p class="knt">'.concat(esc(q.n[i]), "</p>"), "<h2>").concat(esc(s.h[i]), "</h2>").concat(s.t[i].map((p) => "<p>".concat(esc(p), "</p>")).join("")).concat(q.gl && !i ? '<p class="kzr">opowiada Gosia, głos AI</p>' : "").concat(s.id ? '<div class="kna"><h3>'.concat(l.id, "</h3><p>").concat(esc(s.id[i]), '</p><p><a href="https://www.google.com/maps/search/?api=1&query=').concat(q.la, ",").concat(q.lo, '" target="_blank" rel="noopener">').concat(l.na, "</a></p><h3>").concat(l.zd, "</h3><p>").concat(esc(s.zd[i]), '</p><p class="kzr">').concat(l.zr, ": ").concat(s.zr.map((u, k2) => '<a href="'.concat(esc(u), '" target="_blank" rel="noopener">').concat(esc(u.split("/")[2].replace("www.", "")), "</a>")).join(", "), "</p></div>") : "", "</div></div>");
  };
  const k = $("ksi"), sc = $("kss");
  let nr = -1, ruszam = false, mowi = false, skad = null;
  const ile = () => LEG[wyb].s && moja(LEG[wyb]) ? LEG[wyb].s.length : 0, tresc = (n) => n === 0 ? stronaMapy() : stronaL(n - 1);
  const kart = (n) => {
    const d = document.createElement("div");
    d.className = "kar";
    d.innerHTML = tresc(n) + '<div class="kci"></div>';
    return d;
  };
  const cicho = () => {
    mowi = false;
    if (syn) syn.cancel();
    if (gra) gra.pause();
  };
  let gra = null, graN = "";
  const NAG = {};
  const nag = () => {
    const q = LEG[wyb];
    return nr > 0 && !en() && q.gl ? q.id + "-gosia-" + nr + ".m4a" : "";
  };
  const wez = (n) => {
    if (!n || NAG[n] !== void 0) return;
    const u = KS(n);
    NAG[n] = u;
    if (u.slice(0, 5) !== "data:" && window.fetch) fetch(u).then((r) => r.ok ? r.blob() : 0).then((b) => {
      if (b) NAG[n] = URL.createObjectURL(new Blob([b], { type: "audio/mp4" }));
    }).catch(() => {
    });
  };
  const gosia = () => {
    const n = nag();
    if (!n) return;
    if (!gra) {
      gra = window.LEKTOR = new Audio();
      gra.onended = () => {
        if (!mowi) return;
        if (nr < ile()) {
          dalej = true;
          idz(nr + 1);
        } else {
          mowi = false;
          pasek();
        }
      };
      gra.onerror = () => {
        mowi = false;
        pasek();
      };
    }
    if (graN !== n) {
      gra.src = NAG[n] || KS(n);
      graN = n;
    }
    mowi = true;
    const p = gra.play();
    if (p && p.catch) p.catch(() => {
      mowi = false;
      pasek();
    });
    pasek();
  };
  let dalej = false;
  const glos = () => syn ? syn.getVoices().find((v) => v.lang.toLowerCase().startsWith(P.S().lang)) : null;
  const pasek = () => {
    const l = t();
    $("kso").hidden = nr >= 0;
    $("ksp").hidden = nr < 1;
    $("kst0").className = nr === 0 ? "map" : "";
    $("ksz").setAttribute("aria-label", l.za);
    $("ksh").textContent = l.hs;
    $("ksot").textContent = l.ot;
    $("ksb").hidden = nr < 1;
    $("ksb").textContent = l.sp;
    const ng = nag();
    wez(ng);
    $("ksg").hidden = nr < 1 || !ng && !glos();
    $("ksg").textContent = mowi ? l.st : ng ? "Posłuchaj Gosi" : l.po;
    $("ks1").hidden = $("ks2").hidden = nr < 1;
    $("ks1").setAttribute("aria-label", l.pr);
    $("ks2").setAttribute("aria-label", l.nx);
    $("ks2").disabled = nr >= ile();
    $("ksn").textContent = nr > 0 ? nr + " / " + ile() : "";
  };
  const kat = (d, a) => {
    d.style.webkitTransform = d.style.transform = "rotateY(".concat(a, "deg)");
    d.lastChild.style.opacity = Math.min(0.75, -a / 100);
  };
  const jedz = (d, a, b, ms, kon) => {
    if (ruch.matches) ms = 1;
    const p = performance.now();
    const f = (n) => {
      const u = Math.max(0, Math.min(1, (n - p) / ms)), e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
      kat(d, a + (b - a) * e);
      if (u < 1) requestAnimationFrame(f);
      else kon();
    };
    requestAnimationFrame(f);
  };
  const zostaw = (d, n) => {
    [...sc.children].forEach((c) => {
      if (c !== d) sc.removeChild(c);
    });
    d.style.zIndex = 1;
    kat(d, 0);
    nr = n;
    ruszam = false;
    pasek();
    if (dalej) {
      dalej = false;
      setTimeout(gosia, 350);
    }
  };
  const odswiez = () => {
    if (nr < 0 || ruszam) return pasek();
    const s = sc.lastChild ? sc.lastChild.firstChild.scrollTop : 0;
    sc.innerHTML = "";
    const d = kart(nr);
    sc.appendChild(d);
    d.firstChild.scrollTop = s;
    pasek();
  };
  const szykuj = (n) => {
    const st = sc.lastChild, no = kart(n);
    ruszam = true;
    cicho();
    if (n > nr) {
      sc.insertBefore(no, st);
      st.style.zIndex = 2;
      return { r: st, no, st, w: 1 };
    }
    no.style.zIndex = 2;
    sc.appendChild(no);
    kat(no, -92);
    return { r: no, no, st, w: -1 };
  };
  const idz = (n) => {
    if (ruszam || n === nr || n < 0 || n > ile()) return;
    const o = szykuj(n);
    jedz(o.r, o.w > 0 ? 0 : -92, o.w > 0 ? -92 : 0, 620, () => zostaw(o.no, n));
  };
  let pal = null;
  sc.addEventListener("touchstart", (e) => {
    pal = e.touches.length === 1 && !ruszam && nr >= 0 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, o: null, a: 0 } : null;
  }, { passive: true });
  sc.addEventListener("touchmove", (e) => {
    if (!pal) return;
    const dx = e.touches[0].clientX - pal.x, dy = e.touches[0].clientY - pal.y, W = sc.clientWidth;
    if (!pal.o) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        pal = null;
        return;
      }
      if (Math.abs(dx) < 12) return;
      const n = nr + (dx < 0 ? 1 : -1);
      if (n < 0 || n > ile()) {
        pal = null;
        return;
      }
      pal.n = n;
      pal.o = szykuj(n);
    }
    if (e.cancelable) e.preventDefault();
    const u = Math.max(0, Math.min(1, (pal.o.w > 0 ? -dx : dx) / W * 1.15));
    pal.u = u;
    kat(pal.o.r, pal.a = pal.o.w > 0 ? -92 * u : -92 * (1 - u));
  }, { passive: false });
  const puszcza = () => {
    const p = pal;
    pal = null;
    if (!p || !p.o) return;
    const o = p.o, tak = p.u > 0.22, b = o.w > 0 === tak ? -92 : 0;
    jedz(o.r, p.a, b, 120 + 4 * Math.abs(b - p.a), () => tak ? zostaw(o.no, p.n) : zostaw(o.st, nr));
  };
  sc.addEventListener("touchend", puszcza);
  sc.addEventListener("touchcancel", puszcza);
  sc.onclick = (e) => {
    const b = e.target.closest("button,.kpi");
    if (!b || ruszam) return;
    const d = b.dataset;
    if (d.i) {
      wyb = +d.i;
      km = ja ? Math.round(odl(ja, LEG[wyb])) : null;
      if (km !== null && wyb !== blisko()) km = null;
      odswiez();
      const w = sc.querySelector(".kwy"), r = sc.lastChild.firstChild;
      if (b.tagName === "BUTTON") {
        const y = w.offsetTop - r.clientHeight * 0.3;
        r.scrollTop = y;
      }
    } else if ("cz" in d) idz(1);
    else if ("gd" in d) znajdz();
  };
  const blisko = () => LEG.reduce((a, q, i) => odl(ja, q) < odl(ja, LEG[a]) ? i : a, 0);
  const znajdz = () => {
    if (!navigator.geolocation) {
      stan = "z";
      return odswiez();
    }
    stan = "s";
    odswiez();
    navigator.geolocation.getCurrentPosition((p) => {
      ja = { la: p.coords.latitude, lo: p.coords.longitude };
      stan = "";
      tu();
      wyb = nr > 0 ? wyb : blisko();
      km = nr > 0 ? null : Math.round(odl(ja, LEG[wyb]));
      if (nr === 0) odswiez();
    }, () => {
      stan = "z";
      if (nr === 0) odswiez();
    }, { maximumAge: 6e5, timeout: 12e3 });
  };
  const otworz = (e) => {
    skad = e && e.currentTarget;
    k.hidden = false;
    document.body.style.overflow = "hidden";
    const q0 = tutaj();
    if (q0) wyb = LEG.indexOf(q0);
    km = null;
    stan = "";
    nr = -1;
    sc.innerHTML = "";
    k.className = "";
    $("kso").style.backgroundImage = "url(".concat(KS("okladka.jpg"), ")");
    pasek();
    licz();
    $("ksot").focus();
  };
  const licz = () => {
    (LEG[wyb].s || []).forEach((s) => {
      new Image().src = KS(s.o + ".jpg");
    });
  };
  const zamknij = () => {
    cicho();
    k.hidden = true;
    document.body.style.overflow = "";
    sc.innerHTML = "";
    if (skad) skad.focus();
  };
  $("ksot").onclick = () => {
    if (ruszam) return;
    ruszam = true;
    k.className = "otw";
    setTimeout(() => {
      ruszam = false;
      nr = 0;
      sc.innerHTML = "";
      sc.appendChild(kart(0));
      k.className = "";
      pasek();
    }, ruch.matches ? 1 : 950);
  };
  $("ksz").onclick = zamknij;
  $("ksb").onclick = () => idz(0);
  $("ks1").onclick = () => idz(nr - 1);
  $("ks2").onclick = () => idz(nr + 1);
  $("ksg").onclick = () => {
    if (mowi) {
      cicho();
      return pasek();
    }
    if (nag()) return gosia();
    const s = LEG[wyb].s[nr - 1], v = glos();
    if (!v) return;
    syn.cancel();
    mowi = true;
    const L = [s.h[en()], ...s.t[en()]];
    L.forEach((x, i) => {
      const u = new SpeechSynthesisUtterance(x);
      u.voice = v;
      u.lang = v.lang;
      u.rate = 0.9;
      if (i === L.length - 1) u.onend = () => {
        mowi = false;
        pasek();
      };
      syn.speak(u);
    });
    pasek();
  };
  k.addEventListener("keydown", (e) => {
    if (e.key === "Escape") zamknij();
    else if (nr > 0 && e.key === "ArrowRight") idz(nr + 1);
    else if (nr > 0 && e.key === "ArrowLeft") idz(nr - 1);
    else if (e.key === "Tab") {
      const f = [...k.querySelectorAll("button,a[href]")].filter((b) => b.offsetParent && !b.disabled), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    }
  });
  const tutaj = () => LEG.find((q) => q.m === P.S().miasto), tu = () => {
    let n = 0;
    LEG.forEach((q) => {
      if (odl(ja, q) <= BLISKO && !moja(q)) {
        odk.push(q.id);
        n = 1;
      }
    });
    if (n) try {
      localStorage.setItem(KO, JSON.stringify(odk));
    } catch (e) {
    }
    return n;
  };
  let kwn = "", kwm = "", nowa = false;
  const karta = () => {
    const q = tutaj(), l = t();
    $("kwe").hidden = !q;
    if (!q) return;
    if (kwm !== q.m) {
      kwm = q.m;
      kwn = "";
      nowa = false;
    }
    $("kwt").textContent = l.jest(q.n[en()]);
    $("kwo").textContent = moja(q) ? nowa ? l.mj : l.mo : l.md;
    $("kwg").textContent = kwn === "s" ? l.gs : moja(q) ? l.ot : l.sp2;
    $("kwg").disabled = kwn === "s";
    $("kws").textContent = kwn === "z" ? l.gz : typeof kwn === "number" && !moja(q) ? l.da : "";
  };
  $("kwg").onclick = (e) => {
    const q = tutaj();
    if (moja(q)) return otworz(e);
    if (!navigator.geolocation) {
      kwn = "z";
      return karta();
    }
    kwn = "s";
    karta();
    navigator.geolocation.getCurrentPosition((p) => {
      ja = { la: p.coords.latitude, lo: p.coords.longitude };
      kwn = odl(ja, q);
      nowa = !!tu();
      karta();
    }, () => {
      kwn = "z";
      karta();
    }, { enableHighAccuracy: true, maximumAge: 0, timeout: 15e3 });
  };
  addEventListener("pnw-ja", (e) => {
    ja = e.detail;
    if (tu()) {
      nowa = true;
      karta();
    }
  });
  addEventListener("pnw-plan", karta);
  addEventListener("pnw-widok", () => setTimeout(karta, 0));
  const napisy = () => {
    $("kwi").src = KS("okladka.jpg");
    k.setAttribute("aria-label", t().nav);
    karta();
    if (!k.hidden) odswiez();
  };
  $("lang").addEventListener("click", napisy);
  napisy();
}

;window.DZI.ui()
;{
  const e = (x, y, r2, w) => {
    w = w || r2;
    const a = r2 * 0.5523, b = w * 0.5523;
    return "M".concat(x - r2, " ").concat(y, "C").concat(x - r2, " ").concat(y - b, " ").concat(x - a, " ").concat(y - w, " ").concat(x, " ").concat(y - w, "C").concat(x + a, " ").concat(y - w, " ").concat(x + r2, " ").concat(y - b, " ").concat(x + r2, " ").concat(y, "C").concat(x + r2, " ").concat(y + b, " ").concat(x + a, " ").concat(y + w, " ").concat(x, " ").concat(y + w, "C").concat(x - a, " ").concat(y + w, " ").concat(x - r2, " ").concat(y + b, " ").concat(x - r2, " ").concat(y, "Z");
  }, r = (x, y, w, h) => "M".concat(x, " ").concat(y, "L").concat(x + w, " ").concat(y, "L").concat(x + w, " ").concat(y + h, "L").concat(x, " ").concat(y + h, "Z");
  const lu = (W, a, b, c, d) => W.map((w) => [w[0], w[1].replace(/(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => (a * x + b).toFixed(1) + " " + (c * y + d).toFixed(1)), w[2] ? w[2] * Math.abs(a) : 0]);
  const koziol = [["f", "M34 52C44 46 60 48 72 50C80 51 82 60 78 68L72 72L42 72C34 70 30 60 34 52Z"], ["f", "M30 58L26 36L18 38L14 32L24 24L34 24L40 32L48 52Z"], ["s", "M31 25C34 12 46 10 52 18", 4.5], ["s", "M27 25C28 16 34 11 40 11", 3], ["f", "M20 38L24 38L20 49Z"], ["s", "M40 68L36 88", 5.5], ["s", "M49 70L49 88", 5.5], ["s", "M69 68L66 88", 5.5], ["s", "M75 66L79 88", 5.5], ["s", "M79 54L87 46", 5], ["p", e(26, 30, 1.8)]];
  window.ZNAKI = {
    bialapodlaska: [[["f", "M30 40L50 12L70 40Z"], ["f", r(32, 42, 36, 48)], ["p", "M42 90L42 72C42 62 58 62 58 72L58 90Z"], ["p", e(50, 53, 5)], ["f", r(10, 60, 18, 30)], ["f", r(72, 60, 18, 30)]], ["Wieża zamku Radziwiłłów w Białej Podlaskiej.", "The tower of the Radziwiłł castle in Biała Podlaska."]],
    bilgoraj: [[["s", e(50, 48, 34), 7], ["s", "M36 18L36 78", 2.5], ["s", "M50 15L50 81", 2.5], ["s", "M64 18L64 78", 2.5], ["s", "M20 34L80 34", 2.5], ["s", "M17 48L83 48", 2.5], ["s", "M20 62L80 62", 2.5]], ["Sito. Z ich wyrobu słynął Biłgoraj.", "A sieve. Biłgoraj was famous for making them."]],
    janowlubelski: [[["f", "M34 14L50 40L42 40L56 62L46 62L60 82L8 82L22 62L12 62L26 40L18 40Z"], ["f", "M72 34L84 54L78 54L92 82L64 82L58 72L66 54L60 54Z"], ["s", "M34 80L34 92", 6], ["s", "M76 80L76 92", 5]], ["Sosny. Dookoła rosną wielkie Lasy Janowskie.", "Pine trees. The vast Janów Forests grow all around."]],
    krasnik: [[["s", e(50, 50, 37), 7], ["s", e(50, 50, 15), 6], ["f", e(50, 24, 6.5)], ["f", e(50, 76, 6.5)], ["f", e(24, 50, 6.5)], ["f", e(76, 50, 6.5)], ["f", e(31.6, 31.6, 6.5)], ["f", e(68.4, 31.6, 6.5)], ["f", e(31.6, 68.4, 6.5)], ["f", e(68.4, 68.4, 6.5)]], ["Łożysko. Od lat robi się je w Kraśniku.", "A ball bearing. They have been made in Kraśnik for years."]],
    lubartow: [[["f", "M30 38L50 20L70 38Z"], ["f", r(8, 42, 84, 46)], ["p", r(35, 46, 5, 34)], ["p", r(47.5, 46, 5, 34)], ["p", r(60, 46, 5, 34)], ["p", r(15, 50, 8, 12)], ["p", r(77, 50, 8, 12)], ["p", r(15, 70, 8, 12)], ["p", r(77, 70, 8, 12)]], ["Pałac Sanguszków w Lubartowie.", "The Sanguszko palace in Lubartów."]],
    lukow: [[["s", "M50 52C54 46 62 50 60 58C57 68 42 68 38 57C33 42 47 30 61 34C80 39 84 62 71 76C54 92 24 84 17 60C10 34 30 12 56 13", 8]], ["Amonit z okolic Łukowa, sprzed milionów lat.", "An ammonite from near Łuków, millions of years old."]],
    opolelubelskie: [[["f", r(56, 26, 30, 42)], ["p", r(63, 33, 16, 14)], ["f", r(16, 42, 42, 26)], ["f", "M22 42L24 24L36 24L38 42Z"], ["f", "M8 68L16 58L16 72Z"], ["s", e(26, 78, 8), 5], ["s", e(48, 78, 8), 5], ["s", e(72, 78, 8), 5]], ["Parowóz. Koło Opola jeździ kolejka wąskotorowa.", "A steam engine. A narrow-gauge railway runs near Opole."]],
    parczew: [[["f", "M50 10L78 38L22 38Z"], ["f", r(28, 40, 44, 16)], ["p", e(50, 48, 6)], ["f", "M24 58L76 58L84 90L16 90Z"], ["p", "M40 90L40 76C40 66 60 66 60 76L60 90Z"]], ["Stara dzwonnica w Parczewie.", "The old bell tower in Parczew."]],
    pulawy: [[["f", "M20 38C24 14 76 14 80 38Z"], ["f", r(16, 40, 68, 7)], ["f", r(20, 49, 7, 30)], ["f", r(33, 49, 7, 30)], ["f", r(46.5, 49, 7, 30)], ["f", r(60, 49, 7, 30)], ["f", r(73, 49, 7, 30)], ["f", r(12, 81, 76, 8)]], ["Świątynia Sybilli w parku w Puławach.", "The Temple of the Sibyl in the park in Puławy."]],
    radzyn: [[["f", "M50 8L58 28L42 28Z"], ["f", r(38, 30, 24, 58)], ["f", r(8, 52, 28, 36)], ["f", r(64, 52, 28, 36)], ["p", "M44 88L44 72C44 64 56 64 56 72L56 88Z"], ["p", e(50, 44, 5)], ["p", r(17, 62, 9, 13)], ["p", r(74, 62, 9, 13)]], ["Pałac Potockich w Radzyniu Podlaskim.", "The Potocki palace in Radzyń Podlaski."]],
    deblin: [[["f", "M50 8C56 14 57 26 57 36L92 56L92 65L57 55L55 76L66 84L66 90L50 86L34 90L34 84L45 76L43 55L8 65L8 56L43 36C43 26 44 14 50 8Z"]], ["Samolot. W Dęblinie uczą się lotnicy.", "A plane. Airmen train in Dęblin."]],
    wlodawa: [[["s", "M20 14L20 34", 4], ["s", "M14 20L26 20", 4], ["f", "M8 50L20 32L32 50L32 88L8 88Z"], ["f", "M50 18C64 30 66 40 58 48L42 48C34 40 36 30 50 18Z"], ["f", r(38, 50, 24, 38)], ["f", "M68 48L80 38L92 48L92 54L68 54Z"], ["f", r(68, 57, 24, 31)], ["p", r(46, 68, 8, 20)], ["p", r(16, 62, 8, 12)], ["p", r(76, 65, 8, 12)]], ["Kościół, cerkiew i synagoga. Włodawa trzech kultur.", "A church, an Orthodox church and a synagogue. Włodawa of three cultures."]],
    krakow: [[["f", "M22 86C40 92 66 92 76 78C84 66 76 56 68 50C62 45 64 38 72 38L88 40L92 33L80 25L74 15L69 23C54 23 46 34 50 46C53 55 60 60 56 67C50 75 34 72 26 62C24 72 28 78 34 80L16 78Z"], ["f", "M54 54C46 36 30 28 14 28C20 34 20 38 18 42C24 42 26 46 25 50C31 49 34 53 34 58C40 57 48 60 56 64Z"], ["q", "M50 54C40 44 32 38 22 33", 2.2], ["q", "M46 56C38 50 33 47 27 46", 2], ["p", e(76, 30, 2.4)], ["q", "M72 45C66 48 74 58 78 66", 2], ["s", "M48 82L44 92L37 92", 5], ["s", "M68 82L69 92L77 92", 5], ["f", "M91 44C100 43 101 52 94 57C96 52 92 52 90 49C88 53 90 57 86 60C83 54 85 47 91 44Z"]], ["Smok Wawelski, który co kilka minut zieje ogniem.", "The Wawel Dragon, who breathes fire every few minutes."]],
    warszawa: [[["f", e(50, 24, 8, 9)], ["s", "M50 30L50 40", 7], ["f", "M42 26C38 34 38 42 41 46L46 38Z"], ["f", "M43 36L58 36C62 46 62 54 60 60C68 72 58 84 42 84C32 84 26 80 24 74C34 78 46 76 46 68C46 62 40 58 42 50Z"], ["f", "M28 78C20 78 14 72 12 62C20 64 24 66 28 70C28 64 30 60 36 56C38 66 36 74 28 78Z"], ["s", "M57 39L73 32L77 24", 5], ["s", "M78 32L88 6", 4], ["s", "M72 21L83 27", 3.6], ["f", e(35, 49, 12, 13)], ["q", "M35 40L35 58", 2], ["q", "M27 49L43 49", 2], ["q", "M48 58C54 60 58 62 60 66", 1.8], ["q", "M46 72C52 72 58 72 62 70", 1.8]], ["Syrenka z mieczem i tarczą, z miejskiego herbu.", "The Mermaid with a sword and shield, from the city’s coat of arms."]],
    gdansk: [[["s", "M55 40L55 94", 6.5], ["s", "M31 22L31 38C31 50 42 54 55 54C68 54 79 50 79 38L79 22", 6], ["f", "M31 10L40 26L22 26Z"], ["f", "M79 10L88 26L70 26Z"], ["s", "M55 26L55 54", 6.5], ["f", "M55 6L65 24L45 24Z"], ["f", e(55, 62, 8, 5)], ["s", "M22 86C28 80 34 80 40 86", 3.5], ["s", "M70 86C76 80 82 80 88 86", 3.5]], ["Trójząb Neptuna z fontanny na Długim Targu.", "Neptune’s trident from the fountain in the Long Market."]],
    plock: [[["f", r(8, 56, 94, 36)], ["f", "M6 56L16 46L94 46L104 56Z"], ["f", "M34 48L55 36L76 48Z"], ["f", r(45, 20, 20, 24)], ["f", "M42 20L55 9L68 20Z"], ["s", "M55 10L55 2", 2.4], ["p", e(55, 28, 5.2)], ["s", "M55 28L55 24.6", 1.6], ["s", "M55 28L57.8 28", 1.6], ["q", "M8 57L102 57", 2], ["p", r(14, 62, 6, 9)], ["p", r(26, 62, 6, 9)], ["p", r(78, 62, 6, 9)], ["p", r(90, 62, 6, 9)], ["p", r(14, 77, 6, 9)], ["p", r(26, 77, 6, 9)], ["p", r(78, 77, 6, 9)], ["p", r(90, 77, 6, 9)], ["p", r(38, 62, 4, 30)], ["p", r(46.7, 62, 4, 30)], ["p", r(59.3, 62, 4, 30)], ["p", r(68, 62, 4, 30)], ["p", r(52.5, 76, 5, 16)]], ["Ratusz na Starym Rynku, z zegarem na wieży.", "The town hall on the Old Market Square, with a clock on its tower."]],
    zakopane: [[["s", "M70 23L70 4", 2.8], ["s", "M64.500 10L75.500 10", 2.8], ["f", "M4 93L12 70L18 60L22 52L26 50L29 42L33 41L35 34L39 38L42 37L44 44L49 47L53 42L58 32L64 25L70 21L76 25L82 24L88 33L94 45L100 60L106 93Z"], ["q", "M35 44L31 56L35 64L28 76", 2.2], ["q", "M49 54L46 63L50 72", 2.2], ["q", "M66 32L62 44L67 52L61 66L64 76", 2.4], ["q", "M78 33L76 45L82 54L79 66", 2.2], ["q", "M90 48L88 58L93 68", 2], ["p", "M16 93L25 68L34 93Z"], ["f", "M19 93L25 75L31 93Z"], ["p", "M74 93L83 66L92 93Z"], ["f", "M77 93L83 73L89 93Z"], ["s", "M4 95L106 95", 3.4]], ["Giewont z krzyżem na szczycie. Z daleka góra wygląda jak śpiący rycerz.", "Giewont with the cross on its summit. From afar the mountain looks like a sleeping knight."]],
    chelm: [[["f", "M55 14C36 14 28 30 28 50L24 92L36 84L45 94L55 84L65 94L74 84L86 92L82 50C82 30 74 14 55 14Z"], ["p", e(46, 40, 4.5, 6)], ["p", e(64, 40, 4.5, 6)], ["q", "M44 54C48 62 62 62 66 54", 3.2], ["f", "M30 50C20 48 16 54 12 62C20 64 26 62 32 60Z"], ["f", "M80 50C90 48 94 54 98 62C90 64 84 62 78 60Z"]], ["Duch Bieluch, dobry opiekun chełmskich podziemi.", "Bieluch, the kind ghost who looks after Chełm’s underground tunnels."]],
    pultusk: [[["f", "M12 70C10 58 18 48 30 46C40 42 52 50 56 60C60 72 54 84 44 90C32 96 16 88 12 70Z"], ["p", e(28, 62, 5, 4)], ["p", e(42, 70, 6, 5)], ["p", e(26, 78, 3.6)], ["p", e(41, 56, 2.4)], ["s", "M38 38L70 8", 4.5], ["s", "M52 44L92 12", 5.5], ["s", "M62 56L96 32", 4.5], ["s", "M24 38L36 24", 3], ["s", "M66 70L84 58", 3], ["f", "M74 72L82 70L86 77L80 84L73 81Z"], ["s", "M88 68L96 60", 2.6], ["f", "M90 86L96 85L98 91L92 94Z"], ["f", "M64 88L70 87L71 93L65 95Z"]], ["Meteoryt. W 1868 roku spadł tu jeden z największych deszczów meteorytów.", "A meteorite. In 1868 one of the largest meteorite showers fell here."]],
    lublin: [lu(koziol, 1, 0, 1, 0).concat([["s", "M92 92C90 70 96 50 88 30", 3], ["f", "M88 32C80 30 78 22 84 16C92 18 94 26 88 32Z"], ["f", "M94 58C86 58 84 64 86 70C94 70 97 64 94 58Z"]]), ["Koziołek z miejskiego herbu, wspina się na winorośl.", "The little goat from the city’s coat of arms, reaching for a vine."]],
    leczna: [[["f", "M20 62C16 58 12 58 10 54L20 46C24 34 38 28 54 30C74 30 90 40 90 56C90 64 86 70 80 72L34 72C28 70 24 66 20 62Z"], ["f", "M30 38L30 24L42 32Z"], ["s", "M36 27L44 22L50 27L58 22L64 28L72 26L76 33", 3.5], ["q", "M20 63C25 62 28 58 27 53", 3], ["p", e(29, 46, 2.2)], ["s", "M38 70L36 88", 7], ["s", "M50 70L50 88", 7], ["s", "M72 70L70 88", 7], ["s", "M82 68L83 88", 7], ["s", "M89 50C96 48 96 42 92 40", 3]], ["Dzik z herbu Łęcznej. Ma tu swój pomnik.", "The boar from the town’s coat of arms. It has its own statue here."]],
    tomaszow: [[["f", "M22 90L22 34L40 34L40 48L68 48L68 34L86 34L86 90Z"], ["f", "M19 34L31 10L43 34Z"], ["f", "M65 34L77 10L89 34Z"], ["f", "M42 46L54 32L66 46Z"], ["s", "M54 32L54 22M50 26L58 26", 2.4], ["p", "M48 90L48 72C48 64 60 64 60 72L60 90Z"], ["p", r(28, 42, 6, 11)], ["p", r(74, 42, 6, 11)], ["p", e(54, 56, 4)], ["p", r(28, 64, 6, 11)], ["p", r(74, 64, 6, 11)], ["s", "M12 92L96 92", 3.6]], ["Modrzewiowy kościół z 1727 roku, najcenniejszy zabytek miasta.", "The larch church from 1727, the town’s most treasured landmark."]],
    hrubieszow: [[["f", "M18 92L18 60L36 60L36 50L72 50L72 60L90 60L90 92Z"], ["f", r(45, 38, 18, 16)], ["f", "M44 38C37.0 26.0 52.0 23.0 54 13.0C56.0 23.0 71.0 26.0 64 38Z"], ["s", "M54 14.0L54 7.0", 2], ["f", "M21 60C16.8 52.8 25.8 51.0 27 45.0C28.2 51.0 37.2 52.8 33 60Z"], ["s", "M27 45.6L27 41.4", 2], ["f", "M75 60C70.8 52.8 79.8 51.0 81 45.0C82.2 51.0 91.2 52.8 87 60Z"], ["s", "M81 45.6L81 41.4", 2], ["f", "M34.5 50C31.4 44.6 38.1 43.2 39 38.8C39.9 43.2 46.6 44.6 43.5 50Z"], ["s", "M39 39.2L39 36.0", 2], ["f", "M64.5 50C61.4 44.6 68.1 43.2 69 38.8C69.9 43.2 76.7 44.6 73.5 50Z"], ["s", "M69 39.2L69 36.0", 2], ["p", "M48 92L48 78C48 70 60 70 60 78L60 92Z"], ["p", r(24, 68, 6, 12)], ["p", r(78, 68, 6, 12)], ["p", r(51, 58, 6, 8)], ["s", "M10 94L98 94", 3.6]], ["Cerkiew z trzynastoma kopułami, jedyna taka w Polsce.", "The church with thirteen domes, the only one of its kind in Poland."]],
    krasnystaw: [[["f", "M12 54C22 34 46 28 66 44C74 50 80 46 92 34C90 48 90 60 94 76C82 64 74 60 66 66C46 82 22 74 12 54Z"], ["f", "M40 34C46 22 56 20 64 26L62 42Z"], ["f", "M44 72C46 82 54 86 60 84L58 68Z"], ["p", e(26, 50, 3)], ["q", "M36 42C42 50 42 60 36 68", 2.6], ["q", "M48 46C52 52 52 58 48 64", 2], ["q", "M58 48C61 53 61 57 58 62", 2], ["s", "M14 58C10 60 9 64 11 67", 2.4]], ["Karp z herbu. Dwa złote karpie pływają w fontannie na rynku.", "The carp from the coat of arms. Two golden ones swim in the market fountain."]],
    poznan: [lu(koziol, -0.62, 68, 0.78, 16).concat(lu(koziol, 0.62, 42, 0.78, 16)).map((x) => x), ["Dwa koziołki, które w południe trykają się na ratuszowej wieży.", "Two little goats that butt heads on the town hall tower at noon."]],
    torun: [[["f", "M28 91L38 24L80 30L72 91Z"], ["f", "M35 25L61 5L84 31Z"], ["q", "M36 27L81 33", 2.2], ["q", "M35 40L77 45", 2], ["p", "M46 91L47.500 77C48.500 69 58 70 58 78L57.500 91Z"], ["p", "M44 48L50 49L48.6 60L42.6 59Z"], ["p", "M62 50L68 51L67 62L61 61Z"], ["p", "M54 33.4L60 34.2L59.4 39.6L53.4 38.8Z"], ["s", "M10 92L100 92", 3.6], ["s", "M22 90L22 84M22 74L22 68M22 58L22 52M22 42L22 36M22 26L22 20", 2.2]], ["Krzywa Wieża. Naprawdę stoi pochylona, a przerywana linia pokazuje, jak stałaby prosta.", "The Leaning Tower. It really does lean, and the dashed line shows what upright looks like."]],
    bydgoszcz: [[["f", "M12 40L25 20L38 40L38 78L12 78Z"], ["f", "M42 40L55 20L68 40L68 78L42 78Z"], ["f", "M72 40L85 20L98 40L98 78L72 78Z"]].concat([0, 30, 60].reduce((a, x) => a.concat([["q", "M".concat(14 + x, " 42L").concat(36 + x, " 42"), 1.8], ["q", "M".concat(14 + x, " 56L").concat(36 + x, " 56"), 1.8], ["q", "M".concat(25 + x, " 28L").concat(25 + x, " 78"), 1.8], ["q", "M".concat(14 + x, " 56L").concat(25 + x, " 42L").concat(36 + x, " 56"), 1.6], ["p", r(18 + x, 62, 5, 8)], ["p", r(28 + x, 62, 5, 8)]]), []), [["s", "M12 88C20 82 28 82 36 88C44 94 52 94 60 88C68 82 76 82 84 88C90 92 94 92 98 90", 3.5]]), ["Spichrze nad Brdą, znak miasta.", "The granaries on the Brda river, the city’s landmark."]],
    kruszwica: [[["f", "M16 64C20 54 30 48 40 46C58 38 82 46 84 68C84 74 80 78 74 78L28 78C20 76 12 72 16 64Z"], ["f", e(42, 40, 11)], ["p", e(42, 41, 5.5)], ["f", e(30, 45, 7)], ["p", e(27, 60, 2.4)], ["s", "M82 72C94 72 98 60 90 52C84 46 88 36 96 36", 3.6], ["s", "M36 77L30 84", 4], ["s", "M66 77L62 84", 4], ["s", "M15 66L6 62", 1.8], ["s", "M15 69L6 71", 1.8], ["f", e(14, 66, 3)]], ["Mysz z legendy o królu Popielu i Mysiej Wieży.", "The mouse from the legend of King Popiel and the Mouse Tower."]],
    wroclaw: [[["f", r(14, 46, 82, 44)], ["f", "M29 46L29 40L34 40L34 33L39 33L39 26L44 26L44 19L49 19L55 8L61 19L66 19L66 26L71 26L71 33L76 33L76 40L81 40L81 46Z"], ["f", "M10 46L18 30L26 46Z"], ["f", "M84 46L92 30L100 46Z"], ["s", "M18 31L18 22", 2.4], ["s", "M92 31L92 22", 2.4], ["s", "M55 9L55 2", 2.4], ["s", "M34 34L34 28", 2.2], ["s", "M39.5 27L39.5 21", 2.2], ["s", "M44.5 20L44.5 14", 2.2], ["s", "M65.5 20L65.5 14", 2.2], ["s", "M70.5 27L70.5 21", 2.2], ["s", "M76 34L76 28", 2.2], ["p", e(55, 56, 10.5)], ["s", "M55 48.500L55 56L61 59", 2.2], ["f", e(55, 48, 1.2)], ["f", e(63, 56, 1.2)], ["f", e(55, 64, 1.2)], ["f", e(47, 56, 1.2)], ["p", "M52 36L52 27.0C52 23.0 58 23.0 58 27.0L58 36Z"], ["p", "M42 43L42 37.5C42 34.166666666666664 47 34.166666666666664 47 37.5L47 43Z"], ["p", "M63 43L63 37.5C63 34.166666666666664 68 34.166666666666664 68 37.5L68 43Z"], ["p", "M19 68L19 56.0C19 50.666666666666664 27 50.666666666666664 27 56.0L27 68Z"], ["p", "M31 68L31 56.0C31 50.666666666666664 39 50.666666666666664 39 56.0L39 68Z"], ["p", "M71 68L71 56.0C71 50.666666666666664 79 50.666666666666664 79 56.0L79 68Z"], ["p", "M83 68L83 56.0C83 50.666666666666664 91 50.666666666666664 91 56.0L91 68Z"], ["p", r(19, 75, 8, 8)], ["p", r(31, 75, 8, 8)], ["p", r(71, 75, 8, 8)], ["p", r(83, 75, 8, 8)], ["p", "M50 90L50 78.0C50 71.33333333333333 60 71.33333333333333 60 78.0L60 90Z"], ["s", "M10 91L100 91", 3.4]], ["Stary Ratusz na Rynku, z zegarem na wschodniej ścianie.", "The Old Town Hall on the Market Square, with the clock on its east wall."]],
    lodz: [[["f", "M12 58C32 68 78 68 98 54C94 76 82 84 66 84L42 84C26 84 16 76 12 58Z"], ["s", "M30 92L78 20", 5], ["f", "M74 14L86 10L88 24L78 30L70 24Z"], ["q", "M22 68C42 76 70 76 88 66", 2.2]], ["Łódka z miejskiego herbu.", "The little boat from the city’s coat of arms."]],
    katowice: [[["f", "M8 46C20 34 90 34 102 46C96 58 80 66 72 72L38 72C30 66 14 58 8 46Z"], ["f", "M32 36C38 26 72 26 78 36Z"], ["q", "M16 48C34 56 76 56 94 48", 2.4], ["p", e(30, 58, 2.4)], ["p", e(42, 62, 2.4)], ["p", e(55, 63, 2.4)], ["p", e(68, 62, 2.4)], ["p", e(80, 58, 2.4)], ["s", "M40 72L34 88", 4.5], ["s", "M70 72L76 88", 4.5], ["s", "M55 72L55 88", 4.5], ["s", "M20 90L90 90", 4]], ["Spodek, hala jak latający talerz.", "Spodek, the arena that looks like a flying saucer."]],
    szczecin: [[["f", "M46 30C36 29 28 33 24 40C12 38 4 46 5 58C5 64 8 70 12 74C12 66 15 61 21 59L36 60L22 66C24 73 34 76 45 71C46 79 40 87 34 94L46 88L54 96L62 87L72 95L78 86L90 92C84 80 88 70 84 56C80 40 64 29 44 30Z"], ["f", "M62 34C66 26 74 20 86 16C88 28 86 38 80 48Z"], ["q", "M70 34C74 29 78 26 82 24", 2.2], ["q", "M25 41C32 45 35 52 33 59", 2.6], ["f", "M34 27L28 8L40 17L48 5L56 17L68 8L63 27Z"], ["q", "M33 29L64 29", 2.6], ["p", e(45, 43, 3.6)], ["q", "M38 37L52 38", 2.2], ["q", "M54 54C58 62 58 70 54 78", 2.4], ["q", "M64 52C70 62 70 72 66 80", 2.4], ["q", "M74 56C78 64 78 72 76 78", 2.2]], ["Gryf w koronie, z miejskiego herbu.", "The crowned griffin from the city’s coat of arms."]],
    bialystok: [[["f", r(26, 46, 58, 42)], ["f", "M22 46L32 33L78 33L88 46Z"], ["f", "M36 46L55 29L74 46Z"], ["q", "M20 46L90 46", 2], ["q", "M38 46L55 31", 1.8], ["q", "M55 31L72 46", 1.8], ["f", e(55, 22, 4.5)], ["s", "M55 22L55 32", 4], ["s", "M55 18L55 10", 2.6], ["f", r(4, 38, 18, 50)], ["f", r(88, 38, 18, 50)], ["f", "M3 38C5 28 9 27 11 20L15 20C17 27 21 28 23 38Z"], ["f", "M87 38C89 28 93 27 95 20L99 20C101 27 105 28 107 38Z"], ["s", "M13 20L13 12", 2.6], ["s", "M97 20L97 12", 2.6], ["f", r(20, 64, 8, 24)], ["f", r(82, 64, 8, 24)], ["p", "M31 64L31 55.0C31 51.0 37 51.0 37 55.0L37 64Z"], ["p", "M41 64L41 55.0C41 51.0 47 51.0 47 55.0L47 64Z"], ["p", "M63 64L63 55.0C63 51.0 69 51.0 69 55.0L69 64Z"], ["p", "M73 64L73 55.0C73 51.0 79 51.0 79 55.0L79 64Z"], ["p", r(31, 71, 6, 10)], ["p", r(41, 71, 6, 10)], ["p", r(63, 71, 6, 10)], ["p", r(73, 71, 6, 10)], ["p", "M51 64L51 56.0C51 50.666666666666664 59 50.666666666666664 59 56.0L59 64Z"], ["p", "M50 88L50 75.0C50 68.33333333333333 60 68.33333333333333 60 75.0L60 88Z"], ["p", "M9.5 58L9.5 49.5C9.5 44.833333333333336 16.5 44.833333333333336 16.5 49.5L16.5 58Z"], ["p", "M93.5 58L93.5 49.5C93.5 44.833333333333336 100.5 44.833333333333336 100.5 49.5L100.5 58Z"], ["p", r(9.5, 68, 7, 11)], ["p", r(93.5, 68, 7, 11)], ["s", "M2 91L108 91", 3.4]], ["Pałac Branickich, nazywany Wersalem Podlasia.", "Branicki Palace, known as the Versailles of Podlasie."]],
    kielce: [[["f", "M30 40L20 16L42 28C50 24 60 24 68 28L90 16L80 40C86 54 80 70 72 78C68 90 42 90 38 78C30 70 24 54 30 40Z"], ["p", e(42, 48, 3.6)], ["p", e(68, 48, 3.6)], ["p", e(55, 77, 13, 8.5)], ["f", e(50, 77, 2.6, 3.4)], ["f", e(60, 77, 2.6, 3.4)], ["f", "M42 86C28 90 16 80 18 62C24 70 32 72 42 72Z"], ["f", "M68 86C82 90 94 80 92 62C86 70 78 72 68 72Z"], ["q", "M41 70C40 76 40 82 43 87", 2.2], ["q", "M69 70C70 76 70 82 67 87", 2.2], ["q", "M55 30L55 42", 2.4], ["q", "M49 32L50 41", 2], ["q", "M61 32L60 41", 2]], ["Dzik Kiełek. Podobno od niego wzięła się nazwa miasta.", "Kiełek the boar. They say the city took its name from him."]],
    rzeszow: [[["f", "M22 28L88 28C94 28 96 31 96 36L96 78C96 83 94 86 88 86L22 86C16 86 14 83 14 78L14 36C14 31 16 28 22 28Z"], ["p", "M26 36L70 36C74 36 76 38 76 42L76 72C76 76 74 78 70 78L26 78C22 78 20 76 20 72L20 42C20 38 22 36 26 36Z"], ["s", "M55 27L38 8", 3.6], ["s", "M55 27L72 8", 3.6], ["f", e(38, 8, 3.2)], ["f", e(72, 8, 3.2)], ["p", e(86, 44, 4)], ["p", e(86, 57, 4)], ["q", "M82 68L90 68", 2], ["q", "M82 73L90 73", 2], ["f", "M48 41C36 42 30 50 31 59C32 69 42 76 53 72C44 70 39 64 39 57C39 50 42 45 48 41Z"], ["f", "M62 44L64 49.500L70 50L65.500 53.500L67 59L62 56L57 59L58.500 53.500L54 50L60 49.500Z"], ["f", e(68, 68, 2)], ["f", e(55, 65, 1.8)], ["s", "M30 87L26 95", 4.5], ["s", "M80 87L84 95", 4.5]], ["Telewizor z dobranocką, bo w Rzeszowie jest Muzeum Dobranocek.", "A television with a bedtime cartoon, because Rzeszów has a Bedtime Cartoon Museum."]],
    olsztyn: [[["f", "M34 90L29 54C29 46 36 44 41 41C32 30 37 10 55 10C73 10 78 30 69 41C74 44 81 46 81 54L76 90Z"], ["p", e(47, 26, 3.2)], ["p", e(63, 26, 3.2)], ["p", "M52 26L58 26L61 37L49 37Z"], ["q", "M48 43C52 46 58 46 62 43", 2.4], ["q", "M42 20L51 20", 2], ["q", "M59 20L68 20", 2], ["q", "M33 58C44 66 56 68 70 62", 3], ["q", "M77 58C68 72 54 76 42 74", 3], ["s", "M16 91L94 91", 4], ["s", "M22 90L18 82", 2.6], ["s", "M26 90L27 80", 2.6], ["s", "M86 90L84 81", 2.6], ["s", "M90 90L95 82", 2.6]], ["Baba Pruska z dziedzińca zamku. Podobno spełnia życzenie, gdy złapać ją za nos.", "The Prussian stone figure from the castle yard. They say she grants a wish if you hold her nose."]],
    opole: [[["f", e(68, 30, 18)], ["q", "M54 24C62 34 72 42 80 44", 2], ["q", "M60 16C66 28 76 36 85 36", 2], ["q", "M52 34C58 42 64 46 70 48", 2], ["q", "M70 14C62 22 56 32 54 42", 2], ["q", "M82 20C72 28 64 38 62 47", 2], ["f", "M50 38L60 50L28 90L18 80Z"], ["p", "M42 56L46 60L41 66L37 62Z"], ["f", "M82 62L82 80C78 76 70 80 72 86C74 92 86 92 86 84L86 70L94 74L94 66Z"]], ["Mikrofon, bo tu odbywa się Festiwal Polskiej Piosenki.", "A microphone, because the Festival of Polish Song is held here."]],
    zielonagora: [[["f", e(36, 44, 9)], ["f", e(55, 44, 9)], ["f", e(74, 44, 9)], ["f", e(45, 60, 9)], ["f", e(65, 60, 9)], ["f", e(55, 76, 9)], ["s", "M55 34L55 16", 4.5], ["f", "M56 28C62 12 78 8 92 14C90 28 74 34 56 28Z"], ["q", "M62 25C70 20 78 17 86 17", 2], ["s", "M54 24C44 26 38 20 42 14C46 10 50 16 46 18", 2.6], ["p", e(33, 41, 2)], ["p", e(52, 41, 2)], ["p", e(71, 41, 2)], ["p", e(42, 57, 2)], ["p", e(62, 57, 2)], ["p", e(52, 73, 2)]], ["Winogrona z miejskich winnic. Pilnuje ich wesoły Bachus.", "Grapes from the city’s vineyards, watched over by merry Bacchus."]],
    gorzow: [lu([["f", "M51 38C46 26 32 14 14 12C8 26 8 42 13 58L20 49L22 65L30 54L34 69L41 57L49 63Z"], ["q", "M20 22C22 32 24 38 28 46", 2.2], ["q", "M31 26C32 34 34 40 38 48", 2.2], ["s", "M49 62L34 75", 4]], 1, 0, 1, 0).concat(lu([["f", "M51 38C46 26 32 14 14 12C8 26 8 42 13 58L20 49L22 65L30 54L34 69L41 57L49 63Z"], ["q", "M20 22C22 32 24 38 28 46", 2.2], ["q", "M31 26C32 34 34 40 38 48", 2.2], ["s", "M49 62L34 75", 4]], -1, 110, 1, 0), [["f", "M56 1C65 1 68 9 65 18L64 32C71 46 67 62 55 70C43 62 39 46 46 32L48 21L45 15C40 15 37 18 34 22C32 14 36 7 45 6C48 3 52 1 56 1Z"], ["p", e(52, 9, 2.2)], ["f", "M55 64L70 90L61 87L55 96L49 87L40 90Z"], ["q", "M50 44C53 47 57 47 60 44", 2], ["q", "M49 53C53 57 57 57 61 53", 2]], [28, 82].reduce((a, x) => a.concat([["f", e(x - 6, 81, 5.5)], ["f", e(x + 6, 81, 5.5)], ["f", e(x, 73, 5.5)], ["s", "M".concat(x, " 80L").concat(x, " 93"), 2.6]]), [])), ["Orzeł z koniczyną w szponach, z miejskiego herbu.", "The eagle holding clover in its talons, from the city’s coat of arms."]],
    zamosc: [[["f", "M44 20L50 6L56 20Z"], ["f", r(43, 20, 14, 30)], ["f", r(18, 44, 64, 34)], ["f", "M30 78L70 78L84 92L16 92Z"], ["p", e(50, 30, 4)], ["p", r(24, 52, 7, 11)], ["p", r(36, 52, 7, 11)], ["p", r(57, 52, 7, 11)], ["p", r(69, 52, 7, 11)], ["p", r(46, 64, 8, 14)]], ["Ratusz ze schodami jak wachlarz. Z wieży słychać hejnał, na trzy strony świata.", "The town hall with stairs like a fan. The bugle call from its tower goes to three sides of the world."]],
    kazimierz: [[["f", "M22 34C10 40 8 58 18 66C16 54 24 46 34 48C36 66 48 78 62 74C76 70 82 56 78 40L88 38L78 32C76 22 64 20 60 30C58 40 52 46 44 44C36 42 32 32 22 34Z"], ["f", "M62 22C60 12 68 14 68 18C70 10 78 14 74 22Z"], ["p", e(70, 31, 2.6)], ["p", "M44 54C50 62 60 62 66 54C62 66 48 68 44 54Z"], ["s", "M52 76L50 90", 4], ["s", "M64 74L66 90", 4], ["s", "M42 91L74 91", 4]], ["Kogut z ciasta, słynny wypiek z Kazimierza Dolnego.", "A rooster made of dough, the famous bake of Kazimierz Dolny."]],
    sandomierz: [[["f", "M26 24L26 14L34 14L34 20L42 20L42 14L58 14L58 20L66 20L66 14L74 14L74 24Z"], ["f", r(28, 24, 44, 66)], ["p", "M40 90L40 68C40 54 60 54 60 68L60 90Z"], ["p", r(36, 32, 6, 10)], ["p", r(58, 32, 6, 10)], ["p", r(47, 32, 6, 10)], ["f", r(14, 62, 14, 28)], ["f", r(72, 62, 14, 28)]], ["Brama Opatowska. Strzeże miasta od XIV wieku.", "Opatowska Gate. It has guarded the town since the 14th century."]],
    swidnik: [[["f", "M16 56C16 44 28 38 44 38C56 38 62 44 66 48L96 42L98 50L68 62C62 70 52 74 40 74C26 74 16 68 16 56Z"], ["p", "M22 55C22 48 30 44 38 44L38 58L23 58Z"], ["p", r(43, 45, 9, 9)], ["s", "M42 38L42 26", 4.5], ["s", "M8 25L84 25", 4], ["s", "M93 34L97 56", 3.2], ["s", "M34 74L30 84", 3.5], ["s", "M52 72L56 84", 3.5], ["s", "M18 85L66 85", 4]], ["Śmigłowiec. Od SM-1 zaczyna się opowieść o Świdniku.", "A helicopter. The story of Świdnik begins with the SM-1."]]
  };
}

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, en = () => +(P.S().lang === "en"), KL = "pnw-tusz-1";
  const T = [
    { h: "Pieczątki za wyprawy", s: "Stuknij pieczątkę, żeby zobaczyć, za co jest.", il: (a, b) => "Przybite: ".concat(a, " z ").concat(b), no: (x) => "Nowa pieczątka: ".concat(x, "!"), po: (a, b) => "Macie ".concat(a, " z ").concat(b, "."), na: (a, b) => "Do kolejnej gwiazdki: ".concat(a, " z ").concat(b, "."), mx: "Trzy gwiazdki. Więcej się nie da!", zr: "Zrobiliśmy to, przybij", je: "Znowu nam się udało, dobij", dz: "Dziś już przybite. Kolejna odbitka jutro albo przy następnej wyprawie.", co: "Cofnij ostatnią", sam: "Liczy się samo z miejsc zaznaczonych „Byliśmy tu”.", ta: "Tajemnicza pieczątka", za: "Zamknij", zal: "Zaliczone", in: (n) => "i jeszcze ".concat(n), bl: "Najbliżej do pieczątki", bls: "Te miejsca w okolicy przybliżą Was do kolejnej odbitki.", br: (x, n) => "".concat(x, ": brakuje ").concat(n), dod: "Dodaj do planu", jp: "Jest w planie", pr: "Prowadź", dk: (x) => "".concat(x, ": dodane do planu."), nd: "Tego miejsca nie udało się dziś zmieścić w planie.", ob: "Zrób obraz z paszportu", oh: "Nasz Paszport PNW", op: (a, b) => "Przybite: ".concat(a, " z ").concat(b), om: "Na obrazku są miasta i daty Waszych pieczątek. Zostaje w telefonie, dopóki sami go nie wyślecie.", ow: "Wyślij", oz: "Zapisz obraz", ot: "Możecie też przytrzymać obraz palcem i go zapisać.", zo: "Zobacz", nt: (n) => "Nowe pieczątki: ".concat(n), mia: "Zaznaczcie „Byliśmy tu” przy pierwszym miejscu w tym mieście.", wm: (n) => "Wszystkie miasta (".concat(n, ")"), wmm: "Mniej miast", g: ["Za odkrywanie", "Za ruch", "Za odpoczynek i naturę", "Za smak", "Za bycie razem", "Za całe wyprawy", "Pieczątki miast"] },
    { h: "Stamps for your trips", s: "Tap a stamp to see what it is for.", il: (a, b) => "Stamped: ".concat(a, " of ").concat(b), no: (x) => "New stamp: ".concat(x, "!"), po: (a, b) => "You have ".concat(a, " of ").concat(b, "."), na: (a, b) => "Towards the next star: ".concat(a, " of ").concat(b, "."), mx: "Three stars. That is the top!", zr: "We did it, stamp it", je: "We did it again, add a stamp", dz: "Already stamped today. The next one can come tomorrow or on your next trip.", co: "Undo the last one", sam: "Counts by itself from places marked “We were here”.", ta: "Mystery stamp", za: "Close", zal: "Counted", in: (n) => "and ".concat(n, " more"), bl: "Closest to a stamp", bls: "These places nearby bring you closer to the next stamp.", br: (x, n) => "".concat(x, ": ").concat(n, " to go"), dod: "Add to plan", jp: "In the plan", pr: "Directions", dk: (x) => "".concat(x, ": added to the plan."), nd: "This place did not fit into today’s plan.", ob: "Make a picture of the passport", oh: "Our PNW Passport", op: (a, b) => "Stamped: ".concat(a, " of ").concat(b), om: "The picture shows the cities and dates of your stamps. It stays on your phone until you send it.", ow: "Send", oz: "Save picture", ot: "You can also press and hold the picture to save it.", zo: "See it", nt: (n) => "New stamps: ".concat(n), mia: "Mark “We were here” at your first place in this city.", wm: (n) => "All cities (".concat(n, ")"), wmm: "Fewer cities", g: ["For discovering", "For moving", "For rest and nature", "For taste", "For being together", "For whole trips", "City stamps"] }
  ];
  const I = { apar: "M12 34h20l7-12h32l7 12h20v54H12zM55 42a18 18 0 1 0 .1 0zM55 51a9 9 0 1 1-.1 0z", serc: "M55 86L25 55C8 36 34 14 55 36C76 14 102 36 85 55Z", ks: "M24 34c12-3 22-2 29 4v40c-8-6-18-7-29-4zM86 34c-12-3-22-2-29 4v40c8-6 18-7 29-4z", zam: "M26 30h9v8h8v-8h10v8h4v-8h10v8h8v-8h9v52H62V66a7 7 0 0 0-14 0v16H26z", muz: "M55 22l33 17v6H22v-6zM28 49h8v24h-8zM44 49h8v24h-8zM60 49h8v24h-8zM76 49h8v24h-8zM22 77h66v7H22z", dym: "M22 28h66v40H54L38 84V68H22zM32 40v5h46v-5zM32 51v5h32v-5z", mapa: "M22 34l22-8v48l-22 8zM47 26l17 8v48l-17-8zM67 34l21-8v48l-21 8z", klucz: "M36 38a17 17 0 1 0 16 23h14v10h9V61h6v7h8V52H52a17 17 0 0 0-16-14zm0 11a6 6 0 1 1 0 12 6 6 0 1 1 0-12z", but: "M30 26h22v30c12 3 30 4 34 16v4H26zM26 79h60v6H26z", gora: "M20 80L45 32l13 24 8-13 24 37zM45 32l-7 14 7-3 6 5 2-1z", rower: "M34 48a15 15 0 1 0 .1 0zm0 6a9 9 0 1 1-.1 0zM76 48a15 15 0 1 0 .1 0zm0 6a9 9 0 1 1-.1 0zM45 36h12v4h-5l3 6h14l-3-9h-6v-4h9l10 29-4 2-5-13-13 18H34v-4h15l-5-19-4-6z", par: "M53 24c18 0 32 12 34 30H57v24a9 9 0 0 1-18 0h5a4 4 0 0 0 8 0V54H21c2-18 14-30 32-30z", lisc: "M55 20c20 10 26 28 16 42-4 6-9 8-13 8v18h-6V70c-16-2-23-16-19-30 3-10 12-16 22-20z", fala: "M20 40c9-10 17-10 26 0s17 10 26 0 13-8 18-4v9c-6-4-10-3-16 3-11 10-21 9-31-1-7-7-13-7-23 3zM20 62c9-10 17-10 26 0s17 10 26 0 13-8 18-4v9c-6-4-10-3-16 3-11 10-21 9-31-1-7-7-13-7-23 3z", slon: "M55 38a16 16 0 1 0 .1 0zM53 20h4v11h-4zM53 77h4v11h-4zM21 52h11v4H21zM78 52h11v4H78zM30 31l3-3 8 8-3 3zM80 31l-3-3-8 8 3 3zM30 77l3 3 8-8-3-3zM80 77l-3 3-8-8 3-3z", cz: "M55 24a30 30 0 1 0 .1 0zM52 32h6v21l14 8-3 5-17-10z", lyz: "M55 20c8 0 12 8 12 16 0 7-4 12-9 13v38h-6V49c-5-1-9-6-9-13 0-8 4-16 12-16z", gar: "M22 48h66v8H22zM27 59h56v14c0 7-5 12-12 12H39c-7 0-12-5-12-12zM42 24c6 6-4 9 2 18h-5c-6-9 3-12-2-18zM60 24c6 6-4 9 2 18h-5c-6-9 3-12-2-18z", wid: "M38 22h4v20h4V22h4v20h4V22h4v24c0 5-3 8-7 9v32h-6V55c-4-1-7-4-7-9zM68 22c8 4 10 16 8 34h-3v31h-6z", lud: "M40 30a9 9 0 1 0 .1 0zM70 30a9 9 0 1 0 .1 0zM22 76c0-32 35-32 35 0zM59 76c0-9-2-15-5-19 10-14 34-6 34 19z", ksz: "M72 24a34 34 0 1 0 14 48A27 27 0 0 1 72 24z", ser: "M55 84C30 66 22 54 24 42c3-15 23-18 31-3 8-15 28-12 31 3 2 12-6 24-31 42z", komp: "M55 20l9 26 26 9-26 9-9 26-9-26-26-9 26-9zM55 48a7 7 0 1 0 .1 0z", flaga: "M32 22h6v66h-6zM41 26c14-7 24 8 42 0v32c-18 8-28-7-42 0z", petla: "M55 26a29 29 0 0 1 27 19l8-3-9 21-20-10 9-3a17 17 0 0 0-15-12zM55 84a29 29 0 0 1-27-19l-8 3 9-21 20 10-9 3a17 17 0 0 0 15 12z", pory: "M53 53V22c-20 0-31 13-31 31zM57 53h31c0-18-13-31-31-31zM57 57v31c18 0 31-13 31-31zM53 57H22c0 18 13 31 31 31z" };
  const R = "#b52a2a", N = "#1f5fa8", G = "#23783b", C = "#1e1e1e", V = "#5f4596", Q = "#00707a", B = "#8a4a20", O = "#b84a0c";
  const t = (q, x) => (q.g || []).indexOf(x) >= 0;
  const K = [
    ["leg", 0, "ks", B, [1, 2, 3], ["Łowcy legend", "Legend hunters"], ["Odkryjcie legendę na miejscu.", "Unlock a legend on the spot."], "L"],
    ["zam", 0, "zam", R, [3, 6, 12], ["Zdobywcy zamków", "Castle explorers"], ["Odwiedźcie trzy zamki, ruiny albo stare mury.", "Visit three castles, ruins or old walls."], (q) => /zam(ek|ku)\b|ruiny (zamku|pałacu)|baszta|twierdza|barbakan|mury obronne/i.test(q.n[0]) && q.k === "o"],
    ["muz", 0, "muz", V, [3, 6, 12], ["Muzealne sowy", "Museum owls"], ["Zajrzyjcie do trzech muzeów.", "Look into three museums."], (q) => t(q, "muz")],
    ["old", 0, "klucz", O, [5, 15, 30], ["Klucz do przeszłości", "Key to the past"], ["Odwiedźcie pięć zabytkowych miejsc.", "Visit five historic places."], (q) => t(q, "old")],
    ["gwa", 0, "dym", N, [1, 3, 6], ["Mówimy po tutejszemu", "We speak local"], ["Nauczcie się pięciu słów z miejscowej gwary i użyjcie jednego.", "Learn five local dialect words and use one of them."]],
    ["dzi", 0, "mapa", G, [1, 2, 3], ["Znamy swoje miasto", "We know our city"], ["Zdobądźcie wszystkie dzielnice jednego miasta.", "Collect every district of one city."], "D"],
    ["noz", 1, "but", N, [1, 3, 6], ["Małe nóżki", "Little legs"], ["Przejdźcie razem cały spacer, od startu do mety.", "Finish a whole walk together, from start to end."]],
    ["wid", 1, "gora", Q, [3, 6, 12], ["Widok z góry", "View from above"], ["Wejdźcie w trzy miejsca z widokiem.", "Reach three places with a view."], (q) => t(q, "view") && !q.food],
    ["row", 1, "rower", O, [1, 3, 6], ["Na dwóch kółkach", "On two wheels"], ["Zróbcie jedną wyprawę rowerem, w kaskach.", "Make one trip by bike, helmets on."]],
    ["des", 1, "par", N, [1, 3, 6], ["Deszcz nam niestraszny", "Rain does not scare us"], ["Wyjdźcie na wyprawę w deszczu. W burzę zostańcie w domu.", "Go out in the rain. Stay home in a storm."]],
    ["par", 2, "lisc", G, [5, 10, 20], ["Przyjaciele parków", "Friends of parks"], ["Odwiedźcie pięć zielonych miejsc.", "Visit five green places."], (q) => t(q, "green")],
    ["wod", 2, "fala", Q, [3, 6, 12], ["Nad wodą", "By the water"], ["Odwiedźcie trzy miejsca z wodą: rzekę, jezioro, fontannę albo basen.", "Visit three places with water: a river, a lake, a fountain or a pool."], (q) => t(q, "water")],
    ["ran", 2, "slon", O, [1, 3, 6], ["Poranne ptaszki", "Early birds"], ["Zacznijcie wyprawę przed 9:00.", "Start a trip before 9:00."]],
    ["spo", 2, "cz", G, [1, 3, 6], ["Bez pośpiechu", "No rush"], ["Zobaczcie w jeden dzień najwyżej trzy miejsca i nigdzie się nie spieszcie.", "See three places at most in a day and do not hurry."]],
    ["pot", 3, "lyz", C, [5, 10, 20], ["Łyżka ciekawości", "Spoon of curiosity"], ["Spróbujcie pięciu lokalnych potraw i zaznaczcie je w Smakuj.", "Try five local dishes and mark them in Taste."], "J"],
    ["kuc", 3, "gar", R, [1, 3, 6], ["Domowa kuchnia", "Home kitchen"], ["Ugotujcie razem potrawę z naszego przepisu.", "Cook one of our recipes together."]],
    ["now", 3, "wid", C, [1, 3, 6], ["Pierwszy raz", "First time ever"], ["Zjedzcie coś, czego nikt z Was nie próbował.", "Eat something none of you has tried before."]],
    ["rod", 4, "lud", V, [1, 3, 6], ["Dwie rodziny", "Two families"], ["Wybierzcie się na wyprawę z drugą rodziną.", "Go on a trip with another family."]],
    ["dwa", 4, "serc", R, [1, 5, 12], ["We dwoje", "Just us two"], ["Przejdźcie całą randkę niespodziankę, od pierwszej wskazówki do ostatniej.", "Finish a whole surprise date, from the first clue to the last."]],
    ["eki", 4, "apar", R, [1, 4, 8], ["Nasza ekipa", "Our crew"], ["Zróbcie komplet trzech misji ze zdjęciem.", "Complete all three photo missions."]],
    ["opo", 4, "ksz", N, [1, 3, 6], ["Wieczór opowieści", "Story evening"], ["Opowiedzcie jedną legendę na dobranoc.", "Tell one legend at bedtime."]],
    ["dob", 4, "ser", R, [1, 3, 6], ["Dobre serce", "Kind heart"], ["Pomóżcie komuś po drodze albo zostawcie miejsce czystsze, niż było.", "Help someone on the way or leave a place cleaner than you found it."]],
    ["czt", 5, "komp", R, [1, 3, 6], ["Pełny przepis", "The full recipe"], ["Zbierzcie wszystkie cztery filary w jeden dzień.", "Collect all four pillars in one day."], "4"],
    ["mia", 5, "flaga", G, [3, 6, 12], ["Miasta na mapie", "Cities on the map"], ["Odwiedźcie trzy miasta.", "Visit three cities."], "M"],
    ["pow", 5, "petla", B, [1, 2, 4], ["Dobrze Was znów widzieć", "Good to see you again"], ["Podpowiedź: niektóre miasta warto odwiedzić drugi raz, w innym miesiącu.", "Hint: some cities are worth a second visit, in another month."], "P", 1],
    ["por", 5, "pory", V, [4], ["Cały rok w drodze", "On the road all year"], ["Podpowiedź: wiosna, lato, jesień i zima.", "Hint: spring, summer, autumn and winter."], "R", 1]
  ];
  const KM = { krakow: G, warszawa: R, gdansk: N, plock: V, zakopane: C, chelm: Q, pultusk: V, lublin: R, leczna: C, krasnystaw: O, poznan: N, torun: B, bydgoszcz: R, kruszwica: V, wroclaw: R, lodz: N, katowice: Q, szczecin: R, bialystok: N, kielce: O, rzeszow: C, olsztyn: N, opole: V, zielonagora: V, gorzow: R, swidnik: G, zamosc: B, tomaszow: G, hrubieszow: C, kazimierz: O, sandomierz: R, bialapodlaska: V, bilgoraj: O, janowlubelski: G, krasnik: N, lubartow: C, lukow: Q, opolelubelskie: R, parczew: V, pulawy: B, radzyn: O, deblin: N, wlodawa: G };
  Object.keys(MIASTA).forEach((c) => {
    const z = (window.ZNAKI || {})[c];
    if (z) K.push(["m_" + c, 6, "", KM[c] || G, [1, 3, 6], null, z[1], (q, m) => m === c, 0, c]);
  });
  let Z = {}, wid = [], otw = "", kom = "", info = "", ob = 0;
  const wez = (r) => {
    for (const k in r) if (K.some((x) => x[0] === k && !x[7]) && Array.isArray(r[k])) {
      const d = {};
      Z[k] = (Z[k] || []).concat(r[k]).filter((x) => Array.isArray(x) && /^20\d\d-(0[1-9]|1[0-2])-([0-2]\d|3[01])$/.test(x[0]) && Object.prototype.hasOwnProperty.call(MIASTA, x[1]) && !d[x[0]] && (d[x[0]] = 1)).map((x) => [x[0], x[1]]).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(0, 99);
    }
  };
  try {
    const q = JSON.parse(localStorage.getItem(KL));
    if (q && q.r) wez(q.r);
    if (q && Array.isArray(q.v)) wid = q.v.filter((x) => typeof x === "string");
  } catch (e) {
  }
  let wm = 0;
  const nz = (k) => k[9] ? mn(k[9]) : k[5][en()];
  const zap = () => {
    try {
      localStorage.setItem(KL, JSON.stringify({ r: Z, v: wid }));
    } catch (e) {
    }
  }, dz = () => {
    const d = /* @__PURE__ */ new Date();
    return "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0"));
  };
  (window.KOPIE = window.KOPIE || []).push({ k: "tusz", daj: () => Z, wez: (q) => {
    if (q && typeof q === "object") wez(q);
    zap();
  } });
  const mn = (c) => {
    const o = $("miasto").querySelector('option[value="'.concat(c, '"]'));
    return o ? o.textContent : "";
  };
  const licz = () => {
    const b = P.Y().byl || {}, W = [], w = {};
    for (const k in b) {
      const i = k.indexOf("/"), c = k.slice(0, i), q = MIASTA[c] && MIASTA[c].miejsca[k.slice(i + 1)];
      if (q) W.push([/^20\d\d-\d\d-\d\d/.test(String(b[k])) ? String(b[k]).slice(0, 10) : "", c, q]);
    }
    W.sort((x, y) => x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0);
    const raz = (f) => {
      const s2 = {}, o = [];
      W.forEach((x) => {
        const k = f(x);
        if (k && !s2[k]) {
          s2[k] = 1;
          o.push([x[0], x[1]]);
        }
      });
      return o;
    };
    K.forEach((k) => {
      const f = k[7];
      let o = [];
      if (!f) o = Z[k[0]] || [];
      else if (typeof f === "function") o = W.filter((x) => f(x[2], x[1]));
      else if (f === "L") {
        let l = [];
        try {
          l = JSON.parse(localStorage.getItem("pnw-legendy-1")) || [];
        } catch (e) {
        }
        o = (window.LEGI || []).filter((q) => l.indexOf(q.id) >= 0).map((q) => ["", q.m]);
      } else if (f === "J") {
        const j = P.Y().jadl || {};
        o = Object.keys(j).filter((x) => j[x]).map((x) => ["", x.split("/")[0]]);
      } else if (f === "D") o = (window.PELNE ? window.PELNE() : []).map((c) => ["", c]);
      else if (f === "M") o = raz((x) => x[1]);
      else if (f === "R") o = raz((x) => x[0] && "p" + Math.floor(+x[0].slice(5, 7) % 12 / 3));
      else if (f === "4") {
        const d = {};
        W.forEach((x) => {
          if (!x[0]) return;
          const a = d[x[0]] || (d[x[0]] = {});
          if (!a.ok) {
            a[x[2].k] = 1;
            if (a.o && a.r && a.w && a.z) {
              a.ok = 1;
              o.push([x[0], x[1]]);
            }
          }
        });
      } else if (f === "P") {
        const m = {}, u = {};
        W.forEach((x) => {
          if (!x[0]) return;
          const z = x[0].slice(0, 7);
          if (m[x[1]] && m[x[1]] !== z && !u[x[1]]) {
            u[x[1]] = 1;
            o.push([x[0], x[1]]);
          }
          m[x[1]] = m[x[1]] || z;
        });
      }
      w[k[0]] = { o, p: k[4].filter((n) => o.length >= n).length };
    });
    return w;
  };
  window.ODBITKI = () => {
    const w = licz();
    return K.filter((k) => w[k[0]].p).length;
  };
  let s = 7;
  const los = () => (s = s * 16807 % 2147483647) / 2147483647, ZI = Array.from({ length: 300 }, () => {
    const a = los() * 6.283, r = Math.sqrt(los()) * 54, z = (0.35 + los() * los() * 1.5).toFixed(2);
    return "M".concat((55 + r * Math.cos(a)).toFixed(1), " ").concat((55 + r * Math.sin(a)).toFixed(1), "l").concat(z, " ").concat((z * 0.4).toFixed(2), "-").concat((z * 0.3).toFixed(2), " ").concat(z, "-").concat(z, "-").concat((z * 0.5).toFixed(2), "z");
  }).join("");
  window.ZIARNO = (x) => '<path d="'.concat(ZI, '" fill="#f3ecdc" transform="rotate(').concat(x, ' 55 55)"/>');
  const fale = (r, a) => {
    let d = "";
    for (let i = 0; i <= 72; i++) {
      const k = i / 72 * 6.28319, q = r + a * Math.cos(k * 12);
      d += (i ? "L" : "M") + (55 + q * Math.cos(k)).toFixed(1) + " " + (55 + q * Math.sin(k)).toFixed(1);
    }
    return d + "z";
  };
  const RA = [["M55 4a51 51 0 1 0 .1 0z", "M55 10a45 45 0 1 0 .1 0z"], ["M30 5h50l26 50-26 50H30L4 55z", "M33.500 11h43L99 55 76.500 99h-43L11 55z"], ["M26 6h58a20 20 0 0 1 20 20v58a20 20 0 0 1-20 20H26A20 20 0 0 1 6 84V26A20 20 0 0 1 26 6z", "M27 12h56a15 15 0 0 1 15 15v56a15 15 0 0 1-15 15H27a15 15 0 0 1-15-15V27a15 15 0 0 1 15-15z"], ["M16 6h78a10 10 0 0 0 10 10v78a10 10 0 0 0-10 10H16A10 10 0 0 0 6 94V16A10 10 0 0 0 16 6z", "M21 12h68a10 10 0 0 0 9 9v68a10 10 0 0 0-9 9H21a10 10 0 0 0-9-9V21a10 10 0 0 0 9-9z"], [fale(49, 2.6), "M55 11a44 44 0 1 0 .1 0z"], ["M55 3l46 12v42c0 25-20 41-46 50C29 98 9 82 9 57V15z", "M55 9.500l40 10.500v37c0 21-17 35-40 43.500C32 92 15 78 15 57V20z"]];
  {
    let d = "";
    for (let i = 0; i <= 56; i++) {
      const a = i / 56 * 6.28319, q = i % 2 ? 49.5 : 52.5;
      d += (i ? "L" : "M") + (55 + q * Math.cos(a)).toFixed(1) + " " + (55 + q * Math.sin(a)).toFixed(1);
    }
    RA.push([d + "z", "M55 9a46 46 0 1 0 .1 0z"]);
  }
  const zna = (c, k) => window.ZNAKI[c][0].map((x) => x[0] === "f" || x[0] === "p" ? '<path d="'.concat(x[1], '" fill="').concat(x[0] === "f" ? k : "#f3ecdc", '"/>') : '<path d="'.concat(x[1], '" fill="none" stroke="').concat(x[0] === "s" ? k : "#f3ecdc", '" stroke-width="').concat(x[2], '" stroke-linecap="round" stroke-linejoin="round"/>')).join("");
  window.PIECZTRASY = (c, d, n) => {
    const k = "#c42a27", nm = mn(c), m = nm.replace("Wielkopolski", "Wlkp.").toUpperCase(), f = Math.min(9, 56 / (Math.max(m.length, 1) * 0.66)), z = n ? "DONE!" : "ZROBIONE!";
    return '<svg viewBox="0 0 110 110" role="img" aria-label="'.concat(P.esc((n ? "Stamp: route done, " : "Pieczątka: trasa zrobiona, ") + nm), '"><g transform="rotate(-11 55 55)" fill="').concat(k, '" font-weight="800" text-anchor="middle"><path d="').concat(fale(49, 2.6), '" fill="#fffdf6" opacity=".82"/><path d="').concat(fale(49, 2.6), '" fill="none" stroke="').concat(k, '" stroke-width="3.6"/><path d="M55 11a44 44 0 1 0 .1 0z" fill="none" stroke="').concat(k, '" stroke-width="1.3"/><text x="55" y="27" font-size="').concat(f.toFixed(1), '">').concat(P.esc(m), "</text>").concat(window.ZNAKI && ZNAKI[c] ? '<g transform="translate(33 26) scale(.4)">'.concat(zna(c, k), "</g>") : "", '<path d="M3 63H107V82H3Z" stroke="#fffdf6" stroke-width="1.5"/><text x="55" y="77.500" font-size="15" fill="#fffdf6" letter-spacing=".5">').concat(z, '</text><text x="55" y="93" font-size="8">').concat(d.slice(8), ".").concat(d.slice(5, 7), ".").concat(d.slice(0, 4), "</text></g></svg>");
  };
  const GW = "l1.700 3.600 3.900.5-2.900 2.700.7 3.900-3.400-1.900-3.400 1.900.7-3.900-2.900-2.700 3.900-.5z", obr = (k) => (k[0].charCodeAt(k[9] ? 3 : 0) * 7 + k[0].charCodeAt(2) * 5) % 19 - 9;
  const odb = (k, w, d) => {
    const ma = w.p > 0, tj = k[8] && !ma, z = ma && w.o[k[4][w.p - 1] - 1] || ["", ""], m = mn(z[1]).replace("Wielkopolski", "Wlkp.").toUpperCase(), dt = z[0] ? z[0].slice(8) + "." + z[0].slice(5, 7) + "." + z[0].slice(0, 4) : "", r = RA[k[1]], f = Math.min(8.5, (k[1] === 1 ? 50 : 58) / (Math.max(m.length, 1) * 0.66));
    if (!ma) return '<svg viewBox="0 0 110 110" aria-hidden="true"><path d="'.concat(r[0], '" fill="none" stroke="#8a8670" stroke-width="1.500" stroke-dasharray="4 5"/>').concat(tj ? '<text x="55" y="70" font-size="42" fill="#8a8670">?</text>' : k[9] ? '<g transform="translate(22 24) scale(.6)">'.concat(zna(k[9], "#b9b39c"), "</g>") : '<path d="'.concat(I[k[2]], '" fill="#b9b39c" fill-rule="evenodd" transform="translate(23 23) scale(.58)"/>'), "</svg>");
    return '<svg viewBox="0 0 110 110" aria-hidden="true"><g transform="rotate('.concat(obr(k), ' 55 55)" fill="').concat(k[3], '"><path d="').concat(r[0], '" fill="none" stroke="').concat(k[3], '" stroke-width="3.600"/><path d="').concat(r[1], '" fill="none" stroke="').concat(k[3], '" stroke-width="1.300"/><path d="').concat(r[0], '" fill="none" stroke="').concat(k[3], '" stroke-width="2" opacity=".18" transform="translate(1.500 1.200)"/>').concat(k[9] ? '<g transform="translate(27 30) scale(.51)">'.concat(zna(k[9], k[3]), "</g>") : '<path d="'.concat(I[k[2]], '" fill-rule="evenodd" transform="translate(').concat(m ? 26.4 : 23, " ").concat(m ? 25 : 23, ") scale(").concat(m ? 0.52 : 0.58, ')"/>')).concat(m ? '<text x="55" y="29" font-size="'.concat(f.toFixed(1), '">').concat(P.esc(m), "</text>") : "").concat(dt ? '<text x="55" y="84" font-size="8.500">'.concat(dt, "</text>") : "", '<path d="').concat(Array.from({ length: w.p }, (x, i) => "M".concat(55 + (i - (w.p - 1) / 2) * 11, " 87").concat(GW)).join(""), '"/>').concat(window.ZIARNO(obr(k) * 17), "</g></svg>");
  };
  const karta = (k, w) => {
    const l = T[en()], n = en(), ma = w.p > 0, il = w.o.length, ns = k[4][w.p], sa = !k[7], dzis = sa && il && w.o[il - 1][0] === dz();
    return '<div class="odk" id="odk" tabindex="-1"><div class="odd'.concat(kom === "bum" ? " nw" : "", '">').concat(odb(k, w), "</div><div><b>").concat(k[8] && !ma ? l.ta : nz(k), "</b><p>").concat(k[6][n]).concat(k[9] && !ma ? " " + l.mia : "", "</p><p>").concat(!ma ? ns > 1 ? l.po(il, ns) : "" : ns ? l.na(il, ns) : l.mx, "</p>").concat(sa ? (dzis ? "<p>".concat(l.dz, "</p>") : '<button type="button" data-o="tak" class="glb">'.concat(il ? l.je : l.zr, "</button>")) + (il ? '<button type="button" data-o="nie" class="odx">'.concat(l.co, "</button>") : "") : ((x) => x.length ? '<p class="odm"><b>'.concat(l.zal, ":</b> ").concat(x.slice(-5).reverse().map((q) => P.esc(q.n[n])).join(", ")).concat(x.length > 5 ? " " + l.in(x.length - 5) : "", "</p>") : "")(w.o.map((x) => x[2]).filter(Boolean)) + '<p class="odm">'.concat(l.sam, "</p>"), '<button type="button" data-o="zam" class="odx">').concat(l.za, "</button></div></div>");
  };
  const blisko = (w) => {
    const C2 = P.C(), S = P.S(), b = P.Y().byl || {}, st = C2.P[S.start] || C2.P[C2.start], ko = Math.cos(C2.lat * Math.PI / 180), m = +S.date.slice(5, 7), u = {}, o = [];
    K.filter((k) => typeof k[7] === "function" && !k[9] && k[4][w[k[0]].p]).map((k) => [k, k[4][w[k[0]].p] - w[k[0]].o.length]).sort((x, y) => (w[x[0][0]].p ? 9 : 0) + x[1] - (w[y[0][0]].p ? 9 : 0) - y[1]).forEach((z) => {
      if (o.length > 2) return;
      const L = Object.keys(C2.miejsca).filter((i) => {
        const q = C2.miejsca[i];
        return i[0] !== "@" && !u[i] && !q.kosc && !q.mapa && !q.lok && !q.fix && C2.P[q.pt || i] && !b[S.miasto + "/" + i] && !(q.sez && q.sez.indexOf(m) < 0) && z[0][7](q);
      }).map((i) => {
        const a = C2.P[C2.miejsca[i].pt || i];
        return [Math.hypot((a[0] - st[0]) * ko, a[1] - st[1]), i, a];
      }).sort((x, y) => x[0] - y[0]);
      if (L.length) {
        u[L[0][1]] = 1;
        o.push([z[0], z[1], L[0][1], L[0][2]]);
      }
    });
    return o;
  };
  const pod = (w) => {
    const l = T[en()], n = en(), C2 = P.C(), B2 = blisko(w), pl = P.plan().map((x) => x.key);
    return B2.length ? '<h3 class="obh">'.concat(l.bl, "</h3><p>").concat(l.bls, "</p>").concat(info ? '<p class="odn" id="obi" role="status">'.concat(info, "</p>") : "", '<ul class="obl">').concat(B2.map((x) => "<li><b>".concat(P.esc(C2.miejsca[x[2]].n[n]), "</b><small>").concat(l.br(x[0][5][n], x[1]), '</small><div><button type="button" data-d="').concat(P.esc(x[2]), '"').concat(pl.indexOf(x[2]) >= 0 ? " disabled" : "", ">").concat(pl.indexOf(x[2]) >= 0 ? l.jp : l.dod, '</button><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=').concat((C2.baza[1] + x[3][1] / 1e5).toFixed(5), ",").concat((C2.baza[0] + x[3][0] / 1e5).toFixed(5), '">').concat(l.pr, "</a></div></li>")).join(""), "</ul>") : "";
  };
  let plik = null, adr = "";
  const obraz = () => {
    const l = T[en()], n = en(), w = licz(), A = K.filter((k) => w[k[0]].p);
    if (!A.length || typeof Path2D === "undefined") return;
    const kol = A.length > 24 ? 5 : A.length > 9 ? 4 : A.length > 4 ? 3 : 2, W0 = 1200, c = (W0 - 80) / kol, wr = Math.ceil(A.length / kol), H0 = 270 + wr * (c + 20) + 90, v = document.createElement("canvas");
    v.width = W0;
    v.height = H0;
    const g = v.getContext("2d"), F = (z, b) => {
      g.font = "".concat(b || 800, " ").concat(z, 'px "Alegreya Sans","Trebuchet MS",sans-serif');
    };
    const go = () => {
      g.fillStyle = "#f3ecdc";
      g.fillRect(0, 0, W0, H0);
      g.fillStyle = "#17402f";
      g.fillRect(0, 0, W0, 220);
      const lo = document.querySelector("#wst img");
      if (lo && lo.naturalWidth) {
        const h = 190, s2 = h * lo.naturalWidth / lo.naturalHeight;
        g.drawImage(lo, W0 - 50 - s2, 15, s2, h);
      }
      g.fillStyle = "#fff";
      g.textAlign = "left";
      F(84);
      g.fillText(l.oh, 56, 110);
      F(42, 500);
      g.fillText(l.op(A.length, K.length), 56, 172);
      A.forEach((k, i) => {
        const x = w[k[0]], r = Math.floor(i / kol), ile = r === wr - 1 ? A.length - r * kol : kol, s2 = (c - 70) / 110, z = x.o[k[4][x.p - 1] - 1] || ["", ""], m = mn(z[1]).replace("Wielkopolski", "Wlkp.").toUpperCase(), d = z[0] ? z[0].slice(8) + "." + z[0].slice(5, 7) + "." + z[0].slice(0, 4) : "", q = RA[k[1]], o = obr(k);
        g.save();
        g.translate(W0 / 2 + (i - r * kol - (ile - 1) / 2) * c, 250 + r * (c + 20) + c / 2 - 20);
        g.scale(s2, s2);
        g.rotate(o * Math.PI / 180);
        g.translate(-55, -55);
        g.strokeStyle = g.fillStyle = k[3];
        g.lineWidth = 3.6;
        g.stroke(new Path2D(q[0]));
        g.lineWidth = 1.3;
        g.stroke(new Path2D(q[1]));
        g.textAlign = "center";
        if (m) {
          let f3 = 8.5;
          do {
            F(f3);
            f3 -= 0.4;
          } while (f3 > 4 && g.measureText(m).width > (k[1] === 1 ? 48 : 56));
          g.fillText(m, 55, 29);
        }
        if (d) {
          F(8.5);
          g.fillText(d, 55, 84);
        }
        g.save();
        if (k[9]) {
          g.translate(27, 30);
          g.scale(0.51, 0.51);
          g.lineCap = g.lineJoin = "round";
          window.ZNAKI[k[9]][0].forEach((y) => {
            const c2 = y[0] === "f" || y[0] === "s" ? k[3] : "#f3ecdc", d2 = new Path2D(y[1]);
            if (y[2]) {
              g.strokeStyle = c2;
              g.lineWidth = y[2];
              g.stroke(d2);
            } else {
              g.fillStyle = c2;
              g.fill(d2);
            }
          });
        } else {
          const e = m ? 0.52 : 0.58;
          g.translate(m ? 26.4 : 23, m ? 25 : 23);
          g.scale(e, e);
          g.fill(new Path2D(I[k[2]]), "evenodd");
        }
        g.restore();
        for (let j = 0; j < x.p; j++) g.fill(new Path2D("M".concat(55 + (j - (x.p - 1) / 2) * 11, " 87").concat(GW)));
        g.translate(55, 55);
        g.rotate(o * 17 * Math.PI / 180);
        g.translate(-55, -55);
        g.fillStyle = "#f3ecdc";
        g.fill(new Path2D(ZI));
        g.restore();
        g.fillStyle = "#2b2a22";
        g.textAlign = "center";
        let f2 = kol > 3 ? 32 : 40;
        const tx = nz(k);
        do {
          F(f2);
          f2 -= 1;
        } while (f2 > 18 && g.measureText(tx).width > c - 10);
        g.fillText(tx, W0 / 2 + (i - r * kol - (ile - 1) / 2) * c, 250 + r * (c + 20) + c + 2);
      });
      g.fillStyle = "#5b5746";
      F(30, 500);
      g.textAlign = "center";
      g.fillText("przepisnawyprawe.github.io/przepisnawyprawe", W0 / 2, H0 - 34);
      v.toBlob((b) => {
        const e = $("obr");
        if (!b || !e) return;
        if (adr) URL.revokeObjectURL(adr);
        adr = URL.createObjectURL(b);
        try {
          plik = new File([b], n ? "our-passport.jpg" : "nasz-paszport.jpg", { type: "image/jpeg" });
        } catch (x) {
          plik = null;
        }
        e.innerHTML = '<img alt="'.concat(l.oh, '" src="').concat(adr, '"><div class="obb">').concat(plik && navigator.canShare && navigator.canShare({ files: [plik] }) ? '<button type="button" data-o="wys">'.concat(l.ow, "</button>") : "", '<a href="').concat(adr, '" download="').concat(n ? "our-passport" : "nasz-paszport", '.jpg">').concat(l.oz, '</a></div><p class="sn">').concat(l.ot, " ").concat(l.om, "</p>");
      }, "image/jpeg", 0.92);
    };
    const f = document.fonts;
    f && f.load ? Promise.all([500, 800].map((x) => f.load(x + ' 40px "Alegreya Sans"', "ąęśżź abc"))).then(go, go) : go();
  };
  let mam = null, gas = 0;
  const dym = (N2) => {
    const l = T[en()];
    let e = $("pnt");
    if (!e) {
      e = document.createElement("div");
      e.id = "pnt";
      e.setAttribute("role", "status");
      document.body.appendChild(e);
      e.onclick = (x) => {
        if (x.target.closest("button")) {
          e.innerHTML = "";
          window.IDZ("o", "pas", "tusz");
        }
      };
    }
    e.innerHTML = "<div><span>".concat(!N2 ? en() ? "Saved. It counts towards your stamps." : "Zapisane. Liczy się do pieczątek." : N2.length > 1 ? l.nt(N2.length) : l.no(nz(N2[0])), '</span><button type="button">').concat(N2 ? l.zo : en() ? "Passport" : "Paszport", "</button></div>");
    clearTimeout(gas);
    gas = setTimeout(() => {
      e.innerHTML = "";
    }, 5e3);
  };
  window.ZAPISANE = () => {
    const e = $("pnt");
    if (e && e.innerHTML) return;
    dym(0);
  };
  const rys = () => {
    const l = T[en()], n = en(), w = licz(), ok = K.filter((k) => w[k[0]].p), klu = ok.map((k) => k[0] + w[k[0]].p), now = klu.filter((x) => wid.indexOf(x) < 0), nn = ok.filter((k) => now.indexOf(k[0] + w[k[0]].p) >= 0), wida = $("tusz").offsetHeight > 0;
    if (mam && !wida) {
      const x = nn.filter((k) => mam.indexOf(k[0] + w[k[0]].p) < 0);
      if (x.length) dym(x);
    }
    if (wida && $("pnt")) $("pnt").innerHTML = "";
    mam = klu;
    $("tusz").innerHTML = '<div class="wrap"><h2>'.concat(l.h, "</h2><p>").concat(l.s, " <b>").concat(l.il(ok.length, K.length), "</b></p>").concat(nn.length ? '<p class="odn" role="status">'.concat(l.no(nn.length > 4 ? nn.slice(0, 4).map(nz).join(", ") + " " + l.in(nn.length - 4) : nn.map(nz).join(", ")), "</p>") : "", '<div class="ods">').concat([6, 0, 1, 2, 3, 4, 5].map((i) => {
      const g = l.g[i];
      let G0 = K.filter((k) => k[1] === i);
      const ile = G0.length;
      if (i === 6) {
        const cm = P.S().miasto, r = (k) => k[9] === cm ? 0 : w[k[0]].p ? 1 : 2;
        G0 = G0.map((k, j) => [r(k), j, k]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
        if (!wm) G0 = G0.slice(0, 6);
      }
      return "<h3>".concat(g, "</h3><ul").concat(ile === 4 ? ' class="c4"' : "", ">").concat(G0.map((k) => {
        const x = w[k[0]], t2 = k[8] && !x.p;
        return '<li><button type="button" data-o="'.concat(k[0], '" aria-expanded="').concat(otw === k[0], '" class="').concat(now.indexOf(k[0] + x.p) >= 0 && kom !== "bum" ? "nw" : "", '">').concat(odb(k, x), "<span>").concat(t2 ? l.ta : nz(k), "</span><small>").concat(x.p ? "★★★".slice(0, x.p) : Math.min(x.o.length, k[4][0]) + "/" + k[4][0], "</small></button></li>");
      }).join(""), "</ul>").concat(G0.some((k) => k[0] === otw) ? karta(K.filter((k) => k[0] === otw)[0], w[otw]) : "").concat(i === 6 ? '<button type="button" data-o="wm" class="odw">'.concat(wm ? l.wmm : l.wm(ile), "</button>") : "");
    }).join(""), "</div>").concat(ok.length ? ob ? '<div id="obr"></div>' : '<button type="button" data-o="obr" class="glb obg">'.concat(l.ob, "</button>") : "").concat(pod(w), "</div>");
    if (ob && ok.length) obraz();
    if (now.length && $("tusz").offsetHeight) {
      wid = wid.concat(now);
      zap();
    }
  };
  $("tusz").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.d) {
      const i = b.dataset.d;
      P.dodaj(i);
      info = P.plan().some((x) => x.key === i) ? T[en()].dk(P.esc(P.C().miejsca[i].n[en()])) : T[en()].nd;
      rys();
      const m = $("obi");
      if (m) {
        m.tabIndex = -1;
        m.focus({ preventScroll: true });
      }
      return;
    }
    const g = b.dataset.o, st = otw;
    kom = "";
    info = "";
    if (g === "wys") {
      if (plik) navigator.share({ files: [plik] }).catch(() => {
      });
      return;
    }
    if (g === "wm") {
      wm = wm ? 0 : 1;
      otw = "";
      rys();
      $("tusz").querySelector("[data-o=wm]").focus({ preventScroll: true });
      return;
    }
    if (g === "obr") {
      ob = 1;
      rys();
      $("obr").scrollIntoView({ block: "nearest" });
      return;
    }
    ob = 0;
    if (g === "zam") otw = "";
    else if (g === "tak") {
      (Z[otw] = Z[otw] || []).push([dz(), P.S().miasto]);
      kom = "bum";
    } else if (g === "nie") {
      Z[otw].pop();
      const w = licz()[otw].p;
      wid = wid.filter((x) => x.slice(0, 3) !== otw || +x.slice(3) <= w);
    } else otw = otw === g ? "" : g;
    if (g === "tak" || g === "nie") zap();
    rys();
    if (g === "tak" || g === "nie") dispatchEvent(new Event("pnw-sezon"));
    kom = "";
    const f = otw ? $("odk") : $("tusz").querySelector('[data-o="'.concat(g === "zam" ? st : g, '"]'));
    if (f) {
      f.focus({ preventScroll: true });
      if (otw && g === otw && f.scrollIntoView) f.scrollIntoView({ block: "nearest" });
    }
  };
  let mia = "";
  addEventListener("pnw-plan", () => {
    if (P.S().miasto !== mia) {
      mia = P.S().miasto;
      info = "";
    }
    rys();
  });
  addEventListener("pnw-kopia", rys);
  addEventListener("pnw-widok", () => {
    if (document.body.dataset.zk === "pas" && $("pnt")) $("pnt").innerHTML = "";
    setTimeout(rys, 0);
  });
  $("lang").addEventListener("click", () => setTimeout(rys, 0));
  rys();
}

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, esc = P.esc, en = () => +(P.S().lang === "en");
  const T = [
    { h: "Paszport PNW", sk: ["Pieczątki", "Wyzwania", "Liga"], s: "PNW to Przepis na wyprawę. Zaznacz „Byliśmy tu” przy miejscu, a dostaniesz pieczątkę.", f: ["Odkrywaj", "Ruszaj", "Odpoczywaj", "Smakuj"], mi: (n) => "Pieczątki: ".concat(n), dz: (a, b) => "Dzielnice: ".concat(a, " z ").concat(b), fi: "Cztery składniki wyprawy", le: "Legenda", wsz: (a, b) => "W całej Polsce masz już ".concat(a, " ").concat(a === 1 ? "pieczątkę" : a % 10 > 1 && a % 10 < 5 && (a % 100 < 12 || a % 100 > 14) ? "pieczątki" : "pieczątek", ", miasta: ").concat(b, "."), ca: "Całe miasto odkryte! Brawo!", nast: "Następna do zdobycia" },
    { h: "PNW Passport", sk: ["Stamps", "Challenges", "League"], s: "PNW is short for Przepis na wyprawę. Tap “We were here” next to a place to earn a stamp.", f: ["Discover", "Move", "Rest", "Taste"], mi: (n) => "Stamps: ".concat(n), dz: (a, b) => "Districts: ".concat(a, " of ").concat(b), fi: "Four ingredients of a trip", le: "Legend", wsz: (a, b) => "In all of Poland you have ".concat(a, " ").concat(a === 1 ? "stamp" : "stamps", " so far, cities: ").concat(b, "."), ca: "The whole city discovered! Well done!", nast: "Next one to earn" }
  ];
  const KF = ["o", "r", "w", "z"], KO = ["#c42a27", "#1f5fa8", "#23783b", "#1e1e1e"];
  const legendy = () => {
    try {
      return JSON.parse(localStorage.getItem("pnw-legendy-1")) || [];
    } catch (e) {
      return [];
    }
  };
  const stan = (c) => {
    const C = MIASTA[c], f = {}, d = {}, b = P.Y().byl;
    for (const k in b) {
      if (k.indexOf(c + "/")) continue;
      const i = k.slice(c.length + 1), q = C.miejsca[i];
      if (!q) continue;
      f[q.k] = 1;
      const g = window.DZI.gdzie(c, i);
      if (g) d[g] = 1;
    }
    const le = (window.LEGI || []).filter((q) => q.m === c && legendy().indexOf(q.id) >= 0);
    return { f, d: Object.keys(d).sort((a, b2) => a.localeCompare(b2, "pl")), le };
  };
  const ile = (s) => Object.keys(s.f).length + s.d.length + s.le.length;
  const lam = (n) => {
    const o = [];
    n.replace(/-/g, "- ").split(" ").forEach((w) => {
      const k = o.length - 1;
      if (k >= 0 && (o[k] + w).length < 11) o[k] += (/-$/.test(o[k]) ? "" : " ") + w;
      else o.push(w);
    });
    if (o.length > 3) {
      o.length = 3;
      o[2] = o[2].replace(/-$/, "") + "…";
    }
    return o;
  };
  const pieczec = (n, k, ma, x) => {
    const l = lam(n), m = Math.max(...l.map((a2) => a2.length)), z = Math.min(15, 82 / (m * 0.55)), a = ma ? (n.length * 37 + n.charCodeAt(0)) % 17 - 8 : 0;
    return '<li class="'.concat(ma ? "ma" : "").concat(ma && nowe.indexOf(x) >= 0 ? " nw" : "", '"><svg viewBox="0 0 110 110" role="img" aria-label="').concat(esc(n)).concat(ma ? " ✓" : "", '"><g transform="rotate(').concat(a, ' 55 55)" style="color:').concat(ma ? k : "#8b9c90", '"><circle cx="55" cy="55" r="50" fill="none" stroke="currentColor" stroke-width="').concat(ma ? 3.5 : 2, '" ').concat(ma ? "" : 'stroke-dasharray="5 6"', "/>").concat(ma ? '<circle cx="55" cy="55" r="43.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M55 17l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z" fill="currentColor"/>' : "").concat(l.map((q, i) => '<text x="55" y="'.concat((57 + z * 0.35 + (i - (l.length - 1) / 2) * z * 1.08).toFixed(1), '" font-size="').concat(z.toFixed(1), '">').concat(esc(q), "</text>")).join("")).concat(ma ? '<path d="M38 86h34" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/>' + (window.ZIARNO ? window.ZIARNO(a * 17) : "") : "", "</g></svg></li>");
  };
  let nowe = [], bylo = null, bm = "";
  const rys = () => {
    const l = T[en()], c = P.S().miasto, s = stan(c), W = DZIEL[c] ? DZIEL[c].d.map((d) => d[0]) : [];
    const kl = Object.keys(s.f).map((k) => "f" + k).concat(s.d.map((d) => "d" + d), s.le.map((q) => "l" + q.id));
    nowe = bylo && bm === c ? kl.filter((k) => bylo.indexOf(k) < 0) : [];
    bylo = kl;
    bm = c;
    $("pah").textContent = l.h;
    $("pas").textContent = ile(s) ? l.mi(ile(s)) : l.s;
    let h = "<h3>".concat(l.fi, "</h3><ul>").concat(KF.map((k, i) => pieczec(l.f[i], KO[i], !!s.f[k], "f" + k)).join(""), "</ul>");
    if (W.length || s.le.length) {
      const br = W.filter((d) => s.d.indexOf(d) < 0), mam = Object.keys(MIASTA[c].miejsca).map((i) => window.DZI.gdzie(c, i)), na = br.map((d) => [d, mam.filter((x) => x === d).length]).filter((d) => d[1]).sort((a2, b2) => b2[1] - a2[1]).slice(0, s.d.length ? 3 : 4);
      h += (W.length ? "<h3>".concat(l.dz(s.d.length, W.length), '</h3><div class="pap" aria-hidden="true"><i style="width:').concat((100 * s.d.length / W.length).toFixed(1), '%"></i></div>') : "") + "<ul>".concat(s.le.map((q) => pieczec(q.n[en()], "#7a4a12", 1, "l" + q.id)).join("")).concat(s.d.map((d, i) => pieczec(d, KO[(d.length + d.charCodeAt(0)) % 3], 1, "d" + d)).join("")).concat(na.map((d) => pieczec(d[0], "", 0)).join(""), "</ul>").concat(W.length && !br.length ? "<p><b>".concat(l.ca, "</b></p>") : "");
    }
    let a = 0, b = 0;
    for (const m in MIASTA) {
      const n = ile(stan(m));
      if (n) {
        a += n;
        b++;
      }
    }
    if (b > 1) h += "<p>".concat(l.wsz(a, b), "</p>");
    $("pat").innerHTML = h;
  };
  window.PIECZATKI = () => {
    let a = 0, b = 0;
    for (const m in MIASTA) {
      const n = ile(stan(m));
      if (n) {
        a += n;
        b++;
      }
    }
    return [a + (window.ODBITKI ? window.ODBITKI() : 0), b];
  };
  window.PELNE = () => Object.keys(MIASTA).filter((m) => DZIEL[m] && DZIEL[m].d.length && stan(m).d.length >= DZIEL[m].d.length);
  window.BYLISMY = (i) => {
    const b = P.Y().byl, k = P.S().miasto + "/" + i, d = /* @__PURE__ */ new Date(), jest = !!b[k];
    if (jest) delete b[k];
    else b[k] = "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0"));
    P.saveY();
    P.odswiez();
    dispatchEvent(new Event("pnw-plan"));
    const pe = window.KOLEK && KOLEK.zMiejsca(P.S().miasto, i, !jest);
    if (!jest && !pe && window.ZAPISANE) ZAPISANE();
  };
  addEventListener("pnw-plan", rys);
  addEventListener("pnw-widok", () => setTimeout(rys, 0));
  addEventListener("pnw-ja", () => setTimeout(rys, 0));
  $("lang").addEventListener("click", () => setTimeout(rys, 0));
  rys();
}

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, esc = P.esc, en = () => +(P.S().lang === "en");
  const T = [
    { h: "Pamiątka z wyprawy", s: "Zrób kartkę z tego dnia. Wyślij ją dziadkom albo wydrukuj jak zdjęcie 10 × 15.", pu: "Najpierw zaznacz „Byliśmy tu” przy miejscu albo dodaj zdjęcie.", zr: "Zrób pamiątkę", dz: "Który dzień?", wsz: "Wszystkie dni", ti: "Tytuł", po: "Podpis", pop: "Dla babci i dziadka od Zosi", mi: "Miejsca na kartce", sm: "Smaki na kartce", pk: "Pieczątki na kartce", zd: "Zdjęcia", dod: "Dodaj zdjęcia", ile: "Mieszczą się 4 zdjęcia.", us: "Usuń zdjęcie", wy: "Wyślij", za: "Zapisz obraz", dr: "Drukuj", pr: "Zdjęcia zostają w telefonie. Kartka trafi tylko tam, gdzie ją wyślesz.", prz: "Możesz też przytrzymać kartkę palcem i ją zapisać.", ok: "Kartka wysłana.", nie: "Tu nie da się wysłać obrazu. Zapisz go i wyślij jak zdjęcie.", zle: "Nie udało się otworzyć tego zdjęcia.", by: "Byliśmy tu", js: "Spróbowaliśmy", f: ["Odkrywaj", "Ruszaj", "Odpoczywaj", "Smakuj"], dn: (c) => "Nasz dzień " + c, wn: (c) => "Nasze wyprawy " + c, wi: (n) => "i jeszcze ".concat(n), al: "Podgląd kartki", plik: "pamiatka" },
    { h: "Trip keepsake", s: "Make a card from the day. Send it to the grandparents or print it like a 10 × 15 photo.", pu: "First tap “We were here” next to a place, or add a photo.", zr: "Make a keepsake", dz: "Which day?", wsz: "All days", ti: "Title", po: "Signature", pop: "For Grandma and Grandpa from Sophie", mi: "Places on the card", sm: "Flavours on the card", pk: "Stamps on the card", zd: "Photos", dod: "Add photos", ile: "The card holds 4 photos.", us: "Remove photo", wy: "Send", za: "Save image", dr: "Print", pr: "Photos stay on your phone. The card goes only where you send it.", prz: "You can also press and hold the card to save it.", ok: "Card sent.", nie: "Images can’t be sent from here. Save it and send it like a photo.", zle: "This photo could not be opened.", by: "We were here", js: "We tried", f: ["Discover", "Move", "Rest", "Taste"], dn: (c) => "Our day " + c, wn: (c) => "Our trips " + c, wi: (n) => "and ".concat(n, " more"), al: "Card preview", plik: "keepsake" }
  ];
  const KF = ["o", "r", "w", "z"], KO = ["#1f5fa8", "#c42a27", "#23783b", "#b07d00"], W = 1200, H = 1800;
  let otw = false, miasto = "", dzien = "", tytul = null, podpis = "", bez = {}, Z = [], ZM = {}, plik = null, adres = "", nr = 0, mies = "";
  const l = () => T[en()], dt = (d) => (/* @__PURE__ */ new Date(d + "T12:00")).toLocaleDateString(en() ? "en-GB" : "pl-PL", { day: "numeric", month: "long", year: "numeric" });
  const dane = () => {
    const c = P.S().miasto, C = MIASTA[c], Y = P.Y(), b = [], s = [], dni = {};
    for (const k in Y.byl) {
      const i = k.slice(c.length + 1);
      if (k.indexOf(c + "/") || !C.miejsca[i]) continue;
      dni[Y.byl[k]] = 1;
      b.push({ i: "m" + i, id: i, n: C.miejsca[i].n[en()], d: Y.byl[k] });
    }
    if (window.KOLEK) KOLEK.dni(c).forEach((d) => {
      dni[d] = 1;
    });
    for (const k in SMAKI[c] || {}) {
      const d = (Y.jadl || {})[k];
      if (d) {
        dni[d] = 1;
        s.push({ i: "s" + k, n: POTRAWY[k].n[en()], d });
      }
    }
    (Y.smaki || []).forEach((x) => {
      if (x.c === c) {
        dni[x.d] = 1;
        s.push({ i: "s" + x.id, n: x.n, d: x.d });
      }
    });
    const D = Object.keys(dni).sort().reverse();
    if (c !== miasto) {
      ZM[miasto] = Z;
      Z = ZM[c] || [];
      miasto = c;
      dzien = D[0] || "";
      tytul = null;
      bez = {};
      mies = "";
    } else if (dzien !== "*" && D.indexOf(dzien) < 0) dzien = D[0] || "";
    const t = (x) => dzien === "*" || x.d === dzien;
    return { c, C, D, b: b.filter(t), s: s.filter(t), k: window.KOLEK ? KOLEK.zDnia(c, dzien) : [] };
  };
  const nazwa = (d) => tytul === null ? l()[dzien === "*" ? "wn" : "dn"](d.C.gdzie[en()]) : tytul;
  const lam = (g, t, w, n) => {
    const o = [];
    t.split(/\s+/).forEach((x) => {
      const k = o.length - 1;
      if (k >= 0 && g.measureText(o[k] + " " + x).width <= w) o[k] += " " + x;
      else o.push(x);
    });
    if (o.length > n) {
      o.length = n;
      o[n - 1] += "…";
    }
    return o.map((x) => {
      while (x.length > 2 && g.measureText(x).width > w) x = x.slice(0, -2) + "…";
      return x;
    });
  };
  const F = (g, z, w) => {
    g.font = "".concat(w || 500, " ").concat(z, 'px "Alegreya Sans","Trebuchet MS",sans-serif');
  };
  const rog = (g, x, y, w, h, r) => {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  };
  const foto = (g, i, x, y, w, h) => {
    g.save();
    rog(g, x, y, w, h, 14);
    g.clip();
    const k = Math.max(w / i.width, h / i.height), a = w / k, b = h / k;
    g.drawImage(i, (i.width - a) / 2, (i.height - b) * 0.4, a, b, x, y, w, h);
    g.restore();
  };
  const uklad = (n, x, y, w, h) => {
    const o = 16, a = (w - o) / 2, b = (h - o) / 2;
    return n === 1 ? [[x, y, w, h]] : n === 2 ? h > w * 0.8 ? [[x, y, w, b], [x, y + b + o, w, b]] : [[x, y, a, h], [x + a + o, y, a, h]] : n === 3 ? [[x, y, w * 0.6, h], [x + w * 0.6 + o, y, w * 0.4 - o, b], [x + w * 0.6 + o, y + b + o, w * 0.4 - o, b]] : [[x, y, a, b], [x + a + o, y, a, b], [x, y + b + o, a, b], [x + a + o, y + b + o, a, b]];
  };
  const stempel = (g, n, k, x, y, r) => {
    g.save();
    g.translate(x, y);
    g.rotate(((n.length * 37 + n.charCodeAt(0)) % 17 - 8) * Math.PI / 180);
    g.strokeStyle = g.fillStyle = k;
    g.lineWidth = r * 0.07;
    g.beginPath();
    g.arc(0, 0, r * 0.95, 0, 7);
    g.stroke();
    g.lineWidth = r * 0.028;
    g.beginPath();
    g.arc(0, 0, r * 0.82, 0, 7);
    g.stroke();
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const q = i % 2 ? 0.07 : 0.16, a = -Math.PI / 2 + i * Math.PI / 5;
      g.lineTo(Math.cos(a) * r * q, -r * 0.58 + Math.sin(a) * r * q);
    }
    g.fill();
    const o = [];
    n.replace(/-/g, "- ").split(" ").forEach((w) => {
      const i = o.length - 1;
      if (i >= 0 && (o[i] + w).length < 11) o[i] += (/-$/.test(o[i]) ? "" : " ") + w;
      else o.push(w);
    });
    if (o.length > 3) {
      o.length = 3;
      o[2] += "…";
    }
    let z = r * 0.3;
    F(g, z, 800);
    const m = Math.max(...o.map((t) => g.measureText(t).width));
    if (m > r * 1.45) {
      z *= r * 1.45 / m;
      F(g, z, 800);
    }
    g.textAlign = "center";
    o.forEach((t, i) => g.fillText(t, 0, r * 0.06 + z * 0.33 + (i - (o.length - 1) / 2) * z * 1.05));
    g.restore();
  };
  const pieczatki = (d) => {
    const f = {}, z = {}, o = [];
    d.b.forEach((x) => {
      const q = d.C.miejsca[x.id];
      f[q.k] = 1;
      const g = window.DZI && window.DZI.gdzie(d.c, x.id);
      if (g) z[g] = 1;
    });
    if (d.s.length) f.z = 1;
    KF.forEach((k, i) => f[k] && o.push([l().f[i], KO[i]]));
    if (dzien === "*") {
      let q = [];
      try {
        q = JSON.parse(localStorage.getItem("pnw-legendy-1")) || [];
      } catch (e) {
      }
      (window.LEGI || []).forEach((x) => {
        if (x.m === d.c && q.indexOf(x.id) >= 0) o.push([x.n[en()], "#7a4a12"]);
      });
    }
    Object.keys(z).forEach((n) => o.push([n, KO[(n.length + n.charCodeAt(0)) % 3]]));
    return o;
  };
  const kolumna = (g, t, L, x, y, w, n) => {
    g.textAlign = "left";
    g.fillStyle = "#23783b";
    F(g, 34, 800);
    g.fillText(t, x, y);
    g.fillStyle = "#17402f";
    F(g, 37, 500);
    let yy = y + 50;
    const wiecej = L.length > n;
    L.slice(0, wiecej ? n - 1 : n).forEach((p) => {
      g.beginPath();
      g.arc(x + 8, yy - 12, 7, 0, 7);
      g.fill();
      g.fillText(lam(g, p.n, w - 30, 1)[0], x + 30, yy);
      yy += 47;
    });
    if (wiecej) {
      F(g, 32, 500);
      g.fillText(l().wi(L.length - n + 1), x + 30, yy);
    }
  };
  const obr = (g, o, x, y, h) => {
    const w = h * 512 / 632;
    g.save();
    g.translate(x, y);
    g.drawImage(o, -w / 2, -h / 2, w, h);
    g.restore();
  };
  const rysuj = (d, O) => {
    const v = document.createElement("canvas");
    v.width = W;
    v.height = H;
    const g = v.getContext("2d"), B = d.b.filter((x) => !bez[x.i]), S = d.s.filter((x) => !bez[x.i]), m = 64;
    g.fillStyle = "#fff";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#17402f";
    g.fillRect(0, 0, W, 250);
    const lo = document.querySelector("#wst img");
    if (lo && lo.naturalWidth) {
      const h = 218, w = h * lo.naturalWidth / lo.naturalHeight;
      g.drawImage(lo, W - m - w + 20, 16, w, h);
    }
    g.fillStyle = "#fff";
    g.textAlign = "left";
    let z = 78, q;
    do {
      F(g, z, 800);
      q = lam(g, nazwa(d), 760, 2);
      z -= 4;
    } while (z > 50 && (/…$/.test(q[1] || "") || g.measureText(q[0]).width > 758));
    z += 4;
    const y0 = q.length > 1 ? 98 : 122;
    q.forEach((t, i) => g.fillText(t, m, y0 + i * z * 0.98));
    F(g, 36, 500);
    g.fillText(dzien === "*" || !dzien ? d.C.nazwa[en()] : dt(dzien), m, q.length > 1 ? 218 : 180);
    const r = pieczatki({ c: d.c, C: d.C, b: B, s: S }).slice(0, Z.length ? Math.max(0, 6 - O.length) : 6).concat(Z.length ? O.slice(0, 6).map((o) => [o]) : []), wie = Math.max(B.length ? Math.min(B.length, 6) : 0, S.length ? Math.min(S.length, 6) : 0), hp = podpis.trim() ? 96 : 0;
    const hl = wie ? 64 + wie * 47 + 16 : 0;
    let dol = H - 50 - hp;
    const Rs = Z.length ? 86 : Math.min(150, (W - 2 * m) / Math.max(r.length, 3) / 2 - 10), hs = r.length ? Rs * 2 + 34 : 0, yl = dol - hl, ys = yl - hs, yf = 290;
    if (Z.length) uklad(Z.length, m, yf, W - 2 * m, ys - yf - 24).forEach((u, i) => foto(g, Z[i].i, ...u));
    const kr = (W - 2 * m) / Math.max(r.length, 1), ysr = Z.length ? ys + Rs + 8 : yf + (yl - yf) / 2;
    if (!Z.length && O.length) {
      const N = O.slice(0, 8), wr = N.length > 4 ? 2 : 1, na = Math.ceil(N.length / wr), hk = (yl - yf) * (r.length ? 0.66 : 0.94), h = Math.min(560, hk / wr - 20, (W - 2 * m) / na * 632 / 512 - 10);
      N.forEach((o, i) => {
        const w = Math.floor(i / na), ile = w ? N.length - na : na;
        obr(g, o, W / 2 + (i % na - (ile - 1) / 2) * (h * 512 / 632 + 20), yf + hk * (w + 0.5) / wr, h);
      });
      const R = Math.min(130, (yl - yf - hk) / 2 - 14, (W - 2 * m) / Math.max(r.length, 1) / 2 - 12);
      r.forEach((p, i) => stempel(g, p[0], p[1], W / 2 + (i - (r.length - 1) / 2) * (R * 2 + 30), (yf + hk + yl) / 2, R));
    } else if (!Z.length && r.length) {
      const wr = r.length > 3 ? 2 : 1, na = Math.ceil(r.length / wr), R = Math.min(200, (yl - yf) / wr / 2 - 24, (W - 2 * m) / na / 2 - 15);
      r.forEach((p, i) => {
        const w = Math.floor(i / na), ile = w ? r.length - na : na;
        stempel(g, p[0], p[1], W / 2 + (i % na - (ile - 1) / 2) * (R * 2 + 30), ysr + (w - (wr - 1) / 2) * (R * 2 + 36), R);
      });
    } else r.forEach((p, i) => p.length === 1 ? obr(g, p[0], m + kr * (i + 0.5), ysr, Rs * 2.1) : stempel(g, p[0], p[1], m + kr * (i + 0.5), ysr, Rs));
    if (hl) {
      const dwa = B.length && S.length, w = dwa ? (W - 2 * m - 40) / 2 : W - 2 * m;
      if (B.length) kolumna(g, l().by, B, m, yl + 46, w, 6);
      if (S.length) kolumna(g, l().js, S, dwa ? m + w + 40 : m, yl + 46, w, 6);
    }
    if (hp) {
      g.strokeStyle = "#23783b";
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(m, dol + 14);
      g.lineTo(W - m, dol + 14);
      g.stroke();
      g.fillStyle = "#17402f";
      g.textAlign = "center";
      let zz = 50;
      do {
        F(g, zz, 700);
        zz -= 2;
      } while (zz > 26 && g.measureText(podpis.trim()).width > W - 2 * m);
      g.fillText(podpis.trim(), W / 2, dol + 76);
    }
    g.strokeStyle = "#17402f";
    g.lineWidth = 16;
    g.strokeRect(8, 8, W - 16, H - 16);
    return v;
  };
  const kartka = () => {
    const n = ++nr, d = dane();
    let O = [];
    const go = () => {
      if (n !== nr || !$("pmi")) return;
      const v = rysuj(d, O);
      v.toBlob((b) => {
        if (!b || n !== nr || !$("pmi")) return;
        if (adres) URL.revokeObjectURL(adres);
        adres = URL.createObjectURL(b);
        const nz = "".concat(l().plik, "-").concat(d.c).concat(dzien && dzien !== "*" ? "-" + dzien : "", ".jpg");
        try {
          plik = new File([b], nz, { type: "image/jpeg" });
        } catch (e) {
          plik = null;
        }
        $("pmi").src = adres;
        $("pmz").href = adres;
        $("pmz").download = nz;
        const m = !!(plik && navigator.canShare && navigator.canShare({ files: [plik] }));
        $("pmw").hidden = !m;
        $("pmn").textContent = m ? "" : l().nie;
      }, "image/jpeg", 0.92);
    };
    const f = document.fonts, K = d.k.filter((x) => !bez[x.i]);
    Promise.all(K.slice(0, 8).map((x) => KOLEK.rysunek(x.k))).then((o) => {
      O = o.filter(Boolean);
      return f && f.load ? Promise.all([500, 700, 800].map((w) => f.load(w + ' 40px "Alegreya Sans"', "ąęśżź abc"))) : 0;
    }).then(go, go);
  };
  const mow = (t) => {
    const e = $("pmm");
    if (e) e.textContent = t;
  };
  const klocki = (t, L) => L.length ? '<p class="pml">'.concat(t, '</p><div class="chips">').concat(L.map((x) => '<button type="button" data-pb="'.concat(esc(x.i), '" aria-pressed="').concat(!bez[x.i], '">').concat(esc(x.n), "</button>")).join(""), "</div>") : "";
  const zdjecia = () => {
    $("pmf").innerHTML = Z.map((z, i) => '<button type="button" data-pz="'.concat(i, '" aria-label="').concat(l().us, " ").concat(i + 1, '"><img src="').concat(z.u, '" alt=""><span aria-hidden="true">×</span></button>')).join("") + (Z.length < 4 ? '<label class="sadd">'.concat(l().dod, '<input type="file" id="pmp" accept="image/*" multiple></label>') : "");
  };
  const rys = () => {
    const t = l(), d = dane(), jest = d.D.length || Z.length;
    $("pmh").textContent = t.h;
    $("pms").textContent = t.s;
    if (!otw) {
      $("pmt").innerHTML = (jest ? "" : '<p class="sn">'.concat(t.pu, "</p>")) + '<div class="bar"><button type="button" id="pmo">'.concat(t.zr, "</button></div>");
      return;
    }
    $("pmt").innerHTML = "".concat(d.D.length > 1 ? '<label class="pml" for="pmd">'.concat(t.dz, '</label><select id="pmd">').concat(d.D.map((x) => '<option value="'.concat(x, '"').concat(x === dzien ? " selected" : "", ">").concat(dt(x), "</option>")).join(""), '<option value="*"').concat(dzien === "*" ? " selected" : "", ">").concat(t.wsz, "</option></select>") : "", '<p class="pml">').concat(t.zd, '</p><div class="sph" id="pmf"></div><label class="pml" for="pmy">').concat(t.ti, '</label><input id="pmy" maxlength="60" value="').concat(esc(nazwa(d)), '"><label class="pml" for="pmx">').concat(t.po, '</label><input id="pmx" maxlength="70" placeholder="').concat(esc(t.pop), '" value="').concat(esc(podpis), '">').concat(klocki(t.mi, d.b)).concat(klocki(t.sm, d.s)).concat(klocki(t.pk, d.k)).concat(jest ? "" : '<p class="sn">'.concat(t.pu, "</p>"), '<img id="pmi" alt="').concat(t.al, '"><div class="bar"><button type="button" id="pmw" hidden>').concat(t.wy, '</button><a id="pmz" class="pma">').concat(t.za, '</a><button type="button" id="pmk">').concat(t.dr, '</button></div><p id="pmm" role="status"></p><p class="sn"><span id="pmn"></span> ').concat(t.prz, " ").concat(t.pr, "</p>");
    zdjecia();
    kartka();
  };
  const wczytaj = (f) => new Promise((ok, no) => {
    const u = URL.createObjectURL(f), i = new Image();
    i.onload = () => {
      const k = Math.min(1, 1400 / Math.max(i.naturalWidth, i.naturalHeight)), v = document.createElement("canvas");
      v.width = Math.round(i.naturalWidth * k);
      v.height = Math.round(i.naturalHeight * k);
      v.getContext("2d").drawImage(i, 0, 0, v.width, v.height);
      URL.revokeObjectURL(u);
      const m = document.createElement("canvas"), s = Math.min(v.width, v.height);
      m.width = m.height = 180;
      m.getContext("2d").drawImage(v, (v.width - s) / 2, (v.height - s) / 2, s, s, 0, 0, 180, 180);
      ok({ i: v, u: m.toDataURL("image/jpeg", 0.8) });
    };
    i.onerror = () => {
      URL.revokeObjectURL(u);
      no();
    };
    i.src = u;
  });
  let cz = 0;
  $("pmt").addEventListener("input", (e) => {
    const x = e.target;
    if (x.id === "pmy") tytul = x.value;
    else if (x.id === "pmx") podpis = x.value;
    else return;
    clearTimeout(cz);
    cz = setTimeout(kartka, 350);
  });
  $("pmt").addEventListener("change", (e) => {
    const x = e.target;
    if (x.id === "pmd") {
      dzien = x.value;
      bez = {};
      rys();
      $("pmd").focus();
    } else if (x.id === "pmp") {
      const f = [].slice.call(x.files || []), mam = 4 - Z.length;
      Promise.all(f.slice(0, mam).map((q) => wczytaj(q).catch(() => null))).then((o) => {
        const d = o.filter(Boolean);
        Z = Z.concat(d).slice(0, 4);
        zdjecia();
        mow(d.length < o.length ? l().zle : f.length > mam ? l().ile : "");
        kartka();
      });
    }
  });
  $("pmt").addEventListener("click", (e) => {
    const x = e.target.closest("button");
    if (!x) return;
    const s = x.dataset;
    if (x.id === "pmo") {
      otw = true;
      rys();
      $("pmh").scrollIntoView({ block: "start" });
    } else if (s.pb) {
      bez[s.pb] = !bez[s.pb];
      x.setAttribute("aria-pressed", !bez[s.pb]);
      kartka();
    } else if (s.pz) {
      Z.splice(+s.pz, 1);
      zdjecia();
      mow("");
      kartka();
    } else if (x.id === "pmw" && plik) navigator.share({ files: [plik] }).then(() => mow(l().ok), (q) => {
      if (q.name !== "AbortError") mow(l().nie);
    });
    else if (x.id === "pmk") {
      $("pmdr").src = adres;
      const p = () => {
        document.body.classList.add("pmp");
        print();
        setTimeout(() => document.body.classList.remove("pmp"), 1500);
      };
      $("pmdr").decode ? $("pmdr").decode().then(p, p) : setTimeout(p, 300);
    }
  });
  const od = () => {
    const d = dane(), k = [d.c, en(), d.D, d.b.map((x) => x.i + x.n), d.s.map((x) => x.i), d.k.map((x) => x.i)].join("|");
    if (k !== mies) {
      mies = k;
      rys();
    }
  };
  window.KARTKA = (d, n) => {
    const x = dane();
    if (x.D.indexOf(d) >= 0) dzien = d;
    tytul = n || null;
    bez = {};
    otw = true;
    mies = "";
    od();
    setTimeout(() => $("pam").scrollIntoView({ block: "start" }), 60);
  };
  addEventListener("pnw-plan", () => setTimeout(od, 0));
  addEventListener("pnw-widok", () => setTimeout(od, 0));
  $("lang").addEventListener("click", () => setTimeout(() => {
    tytul = null;
    od();
  }, 0));
  $("slist").addEventListener("click", () => setTimeout(od, 0));
  $("sown").addEventListener("submit", () => setTimeout(od, 0));
  od();
}

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, e = P.esc, en = () => +(P.S().lang === "en");
  const T = [
    { h: "Ile masz czasu", jest: (h) => "Jest ".concat(h, ". Najlepiej teraz:"), tez: "Też zdążysz", inna: "Pokaż inną propozycję", zi: (a, b) => "".concat(a, " z ").concat(b), dod: "Dodaj do planu", wpl: "W planie. Usuń", cz: ["Godzina", "2 godziny", "4 godziny", "Pół dnia", "Cały dzień"], gp: "Licz ode mnie", gw: "Wyłącz", gs: "Szukam Cię na mapie…", gj: "Szukam blisko Ciebie.", ge: "Telefon nie podał położenia.", gd: (n) => "Daleko stąd do miast, które znamy. Pokazuję: ".concat(n, "."), od: (n) => "Droga liczona od: ".concat(n, "."), min: (m, j) => "".concat(m, " min ").concat(j ? "autem" : "pieszo"), do: (h) => "czynne do ".concat(h), zw: (h) => "zwykle do ".concat(h, ", dziś sprawdź"), od2: (h) => "otwarcie o ".concat(h), uk: "godziny do sprawdzenia", za: "zawsze dostępne", wi: "Dziś święto albo dzień przedświąteczny. Sprawdź godziny, zanim ruszysz.", pr: "Prowadź", pl: "Ułóż z tego plan na dziś", nic: "O tej porze nic pewnego nie znamy. Wybierz dłuższy czas albo zajrzyj rano.", go: "ok", nm: "W tym czasie nie udało się ułożyć planu. Wybierz jedno miejsce z listy." },
    { h: "How much time do you have", jest: (h) => "It is ".concat(h, ". Best right now:"), tez: "You can also make it to", inna: "Show another idea", zi: (a, b) => "".concat(a, " of ").concat(b), dod: "Add to plan", wpl: "In your plan. Remove", cz: ["1 hour", "2 hours", "4 hours", "Half a day", "Whole day"], gp: "Start from me", gw: "Turn off", gs: "Finding you on the map…", gj: "Searching near you.", ge: "Your phone did not share a location.", gd: (n) => "You are far from the cities we know. Showing: ".concat(n, "."), od: (n) => "Distances from: ".concat(n, "."), min: (m, j) => "".concat(m, " min ").concat(j ? "by car" : "on foot"), do: (h) => "open until ".concat(h), zw: (h) => "usually until ".concat(h, ", check today"), od2: (h) => "opens at ".concat(h), uk: "check opening hours", za: "always open", wi: "Today is a public holiday or the day before one. Check the hours before you go.", pr: "Directions", pl: "Make a plan for today", nic: "We know nothing certain at this hour. Try a longer time or come back in the morning.", go: "ok", nm: "We could not fit a plan into this time. Pick one place from the list." }
  ];
  const MI = [60, 120, 240, 360, 600];
  let cz = 1, ter = null, ja = null, gps = "", mow = "";
  const hm = (t) => String(t / 60 | 0).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"), ymd = (d) => "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0"));
  const pun = (C, la, lo) => [(lo - C.baza[0]) * 1e5, (la - C.baza[1]) * 1e5], met = (C, a, b) => Math.hypot((a[0] - b[0]) * Math.cos(C.lat * Math.PI / 180), a[1] - b[1]) * 1.1132 * 1.3;
  const szukaj = () => {
    const C = P.C(), n = /* @__PURE__ */ new Date(), t = n.getHours() * 60 + n.getMinutes(), B = MI[cz], S = P.S(), m = n.getMonth() + 1, skad = ja ? pun(C, ja.la, ja.lo) : C.P[S.start];
    return P.naDzis(ymd(n), (hrs, sun, sw) => {
      const o = [];
      for (const i in C.miejsca) {
        const q = C.miejsca[i], a = C.P[q.pt || i];
        if (!a || q.kosc || q.lok || q.fix || q.we || q.st || q.sez && !q.sez.includes(m)) continue;
        const d = met(C, skad, a), au = d > 1800 && S.jak !== "pieszo", w2 = Math.max(1, Math.round(au ? 7 + d / 500 : d / 70)), h = hrs(i);
        if (h === null || w2 > Math.min(B / 3, 60)) continue;
        let s = t + w2;
        if (h) {
          if (h[0] > s + 20) continue;
          s = Math.max(s, h[0]);
        } else if (q.min && s < q.min) continue;
        const ile = Math.min(q.m, Math.max(30, B - 2 * w2)), kon = s + ile;
        if (ile < q.m * 0.6 || kon + w2 > t + B + 10 || h && kon > h[1]) continue;
        if (!h && !q.out && (s < 540 || kon > 1080)) continue;
        if (q.out && !q.lit && kon > sun + 10) continue;
        if (q.out && s < 360) continue;
        let p = q.pr * 1.2 - w2 / 6 - (h || q.out ? 0 : 3) - (sw && h ? 4 : 0) - (q.mapa ? 2 : 0);
        if (q.food && Math.abs(t - 810) > 120) p -= 2;
        o.push({ i, q, w: w2, au, h, s, p });
      }
      o.sort((a, b) => b.p - a.p);
      const w = [], il = {};
      for (const x of o) {
        const k = x.q.k;
        if ((il[k] || 0) < (k === "z" ? 2 : 3) && w.length < 7) {
          il[k] = (il[k] || 0) + 1;
          w.push(x);
        }
      }
      return w.filter((x) => x.q.k !== "z").concat(w.filter((x) => x.q.k === "z"));
    });
  };
  const swieto = () => P.naDzis(ymd(/* @__PURE__ */ new Date()), (a, b, s) => s);
  const chip = (d, n, z) => '<button type="button" '.concat(d, ' aria-pressed="').concat(z, '">').concat(n, "</button>");
  const mam = (i) => P.stanP().moj && P.S().items.some((q) => q.id === i), tr = () => document.body.dataset.zk === "ter";
  const rys = () => {
    if (!tr()) return;
    const l = T[en()], C = P.C(), n = en(), d = /* @__PURE__ */ new Date();
    $("teh").textContent = l.h;
    $("tec").innerHTML = l.cz.map((x2, k) => chip('data-c="'.concat(k, '"'), x2, cz === k)).join("");
    const w = szukaj(), sw = swieto(), mia = $("miasto").selectedOptions[0].textContent, x = w.find((q) => q.i === ter) || w[0], nr = w.indexOf(x);
    ter = x ? x.i : null;
    $("teg").innerHTML = e(gps === "s" ? l.gs : ja ? l.gj : gps === "d" ? l.gd(mia) : (gps === "e" ? l.ge + " " : "") + l.od(C.miejsca[P.S().start].n[n])) + ' <button type="button" data-g aria-pressed="'.concat(!!ja || gps === "s", '">').concat(ja || gps === "s" ? l.gw : l.gp, "</button>");
    const op = (x2) => [l.min(x2.w, x2.au), x2.h ? x2.h[0] > x2.s - x2.w && x2.s === x2.h[0] ? l.od2(hm(x2.h[0])) : (sw ? l.zw : l.do)(hm(x2.h[1])) : x2.q.out && x2.q.f ? l.za : l.uk].join(", ");
    if (!x) {
      $("tel").innerHTML = '<div class="tek"><p>'.concat(l.nic, "</p></div>");
      return;
    }
    const a = C.P[x.q.pt || x.i], la = (C.baza[1] + a[1] / 1e5).toFixed(5), lo = (C.baza[0] + a[0] / 1e5).toFixed(5), jp = mam(x.i);
    $("tel").innerHTML = '<div class="nts"><p>'.concat(l.jest(hm(d.getHours() * 60 + d.getMinutes())), '</p><h2><span class="gn ').concat(x.q.k, '"></span>').concat(e(x.q.n[n]), '</h2><p class="teo">').concat(op(x), "</p><p>").concat(e(x.q.d[n]), "</p>").concat(window.PARKING && (x.au || x.q.wc) ? window.PARKING(x.au ? x.q : { wc: x.q.wc }, n) : "").concat(sw ? '<p class="tew">'.concat(l.wi, "</p>") : "", '<div class="tep"><a target="_blank" rel="noopener" data-nmk href="https://www.google.com/maps/dir/?api=1&destination=').concat(la, ",").concat(lo, "&travelmode=").concat(x.au ? "driving" : "walking", '">').concat(l.pr, '</a><button type="button" data-d aria-pressed="').concat(jp, '">').concat(jp ? l.wpl : l.dod, "</button></div>").concat(w.length > 1 ? '<button type="button" data-i>'.concat(l.inna, '</button><p class="ten">').concat(l.zi(nr + 1, w.length), "</p>") : "", "</div>").concat(w.length > 1 ? '<div class="tek"><h3>'.concat(l.tez, "</h3>").concat(w.filter((q) => q !== x).map((q) => '<button type="button" data-w="'.concat(e(q.i), '"><i class="gn ').concat(q.q.k, '"></i><span><b>').concat(e(q.q.n[n]), "</b><small>").concat(op(q), "</small></span></button>")).join(""), "</div>") : "").concat(cz && w.some((q) => q.q.k !== "z") ? '<button type="button" data-u class="teu">'.concat(l.pl, "</button>") : "", '<p role="status">').concat(mow, "</p>");
  };
  const uloz = () => {
    const n = /* @__PURE__ */ new Date(), t = Math.ceil((n.getHours() * 60 + n.getMinutes() + 5) / 5) * 5, k = Math.min(1435, t + MI[cz], Math.max(1320, t + 120));
    if (k - t < 45) return mow = T[en()].nm;
    const w = szukaj().filter((x) => x.q.k !== "z").slice(0, cz + 1).map((x) => x.i);
    mow = P.naTeraz({ date: ymd(n), from: hm(t), to: hm(k), rain: false, pace: P.S().pace, need: [], who: P.S().who, ok: P.S().ok, likes: P.S().likes.filter((x) => x !== "lunch" || cz > 2) }, w) ? T[en()].go : T[en()].nm;
  };
  const znajdz = () => {
    if (!navigator.geolocation) {
      gps = "e";
      return rys();
    }
    gps = "s";
    rys();
    navigator.geolocation.getCurrentPosition((p) => {
      const la = p.coords.latitude, lo = p.coords.longitude, od = (c) => {
        const C = MIASTA[c];
        return met(C, pun(C, la, lo), [0, 0].concat(C.P[C.start]).slice(-2)) / 1.3;
      }, b = Object.keys(MIASTA).sort((x, y) => od(x) - od(y))[0];
      if (od(b) > 3e4) {
        gps = "d";
        ja = null;
      } else {
        gps = "";
        ja = { la, lo };
        if (od(P.S().miasto) > od(b) + 8e3) P.naMiasto(b);
      }
      rys();
    }, () => {
      gps = "e";
      ja = null;
      rys();
    }, { timeout: 12e3, maximumAge: 12e4, enableHighAccuracy: false });
  };
  $("ter").onclick = (x) => {
    const b = x.target.closest("button");
    if (!b) return;
    const d = b.dataset, fo = (q) => {
      const c = $("ter").querySelector(q);
      if (c) c.focus({ preventScroll: true });
    };
    mow = "";
    if ("g" in d) {
      if (ja || gps === "s") {
        ja = null;
        gps = "";
        rys();
      } else znajdz();
      return fo("[data-g]");
    }
    if ("d" in d) {
      if (mam(ter)) P.bezMapy(P.S().items.find((q) => q.id === ter).u);
      else P.dodaj(ter);
      rys();
      return fo("[data-d]");
    }
    if ("i" in d) {
      const w = szukaj();
      if (w.length) ter = w[(w.findIndex((q) => q.i === ter) + 1) % w.length].i;
      rys();
      return fo("[data-i]");
    }
    if ("w" in d) {
      ter = d.w;
      rys();
      const k = $("tel").querySelector(".nts"), h = k.querySelector("h2");
      k.scrollIntoView({ block: "center" });
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
      return;
    }
    if ("u" in d) {
      uloz();
      if (mow !== T[en()].go) {
        rys();
        return;
      }
      mow = "";
      IDZ("r", "plan");
      dispatchEvent(new Event("pnw-gotowy"));
      return;
    }
    if (!("c" in d)) return;
    cz = +d.c;
    ter = null;
    rys();
    fo('[data-c="'.concat(d.c, '"]'));
  };
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && tr()) rys();
  });
  let bm = P.S().miasto;
  addEventListener("pnw-plan", () => {
    if (P.S().miasto !== bm) {
      bm = P.S().miasto;
      mow = "";
      ter = null;
      if (gps !== "s" && ja && met(P.C(), pun(P.C(), ja.la, ja.lo), P.C().P[P.C().start]) > 4e4) ja = null;
    }
    rys();
  });
  $("lang").addEventListener("click", () => setTimeout(rys, 0));
  rys();
}

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, e = P.esc, en = () => +(P.S().lang === "en");
  const W = { rk: ["rzymskokatolicki", "Roman Catholic"], gk: ["greckokatolicki", "Greek Catholic"], pr: ["prawosławny", "Orthodox"], ew: ["protestancki", "Protestant"], ma: ["mariawicki", "Mariavite"], pk: ["polskokatolicki", "Polish Catholic"], zy: ["żydowski", "Jewish"], mu: ["muzułmański", "Muslim"], in: ["", ""] };
  const T = [
    { h: "Kościoły, msze i nabożeństwa", s: "Wybierz dzień i zobacz, gdzie i o której.", d: ["Dziś", "Jutro", "Niedziela"], sz: "Szukaj kościoła lub parafii", gp: "Szukaj blisko mnie", gs: "Szukam Was na mapie…", ge: "Telefon nie podał położenia. Liczymy od punktu startu.", gj: "Od miejsca, w którym jesteście", od: (n) => "Od: ".concat(n), tg: "Tylko z podanymi godzinami", ms: "Msze", nb: "Nabożeństwa", br: "Godziny nie są wpisane. Sprawdź na stronie albo na miejscu.", wt: "W tym dniu brak w spisie.", ok: (a, b) => "Osobny wpis na miesiące ".concat(a === b ? a : a + "–" + b, ":"), nx: (h, m) => "Najbliższa o ".concat(h, ", za ").concat(m), nn: (h, m) => "Najbliższe o ".concat(h, ", za ").concat(m), st: "Strona parafii", st2: "Strona", pr: "Prowadź", pl: "Dodaj do planu", jp: "W planie", wi: (n) => "Pokaż więcej (".concat(n, ")"), nic: "Nic nie znaleźliśmy. Zmień słowo albo pokaż wszystkie.", uw: "Godziny pochodzą z OpenStreetMap (stan z listopada 2024) i mogły się zmienić. Przed wyjściem sprawdź je w parafii.", sw: "To święto albo dzień przedświąteczny. Msze i nabożeństwa mogą być o innych godzinach.", ch: (d) => "Wpis z ".concat(d), km: (x) => x < 950 ? "".concat(Math.round(x / 50) * 50 || 50, " m") : "".concat((x / 1e3).toFixed(1).replace(".", ","), " km"), wb: "Dodane, ale w dniu Waszego planu nie ma tu godziny w spisie.", wd: "Dodane. Plan czeka na najbliższą godzinę z listy." },
    { h: "Churches and services", s: "Pick a day to see where and when.", d: ["Today", "Tomorrow", "Sunday"], sz: "Search for a church or parish", gp: "Search near me", gs: "Finding you on the map…", ge: "Your phone did not share a location. Distances are from the starting point.", gj: "From where you are", od: (n) => "From: ".concat(n), tg: "Only with known times", ms: "Masses", nb: "Services", br: "Times are not listed. Check the website or the notice board.", wt: "None listed for this day.", ok: (a, b) => "Listed separately for months ".concat(a === b ? a : a + "–" + b, ":"), nx: (h, m) => "Next at ".concat(h, ", in ").concat(m), nn: (h, m) => "Next at ".concat(h, ", in ").concat(m), st: "Parish website", st2: "Website", pr: "Directions", pl: "Add to the plan", jp: "In the plan", wi: (n) => "Show more (".concat(n, ")"), nic: "Nothing found. Try another word or show all.", uw: "Times come from OpenStreetMap (as of November 2024) and may have changed. Check with the parish before you go.", sw: "This is a public holiday or the day before one. Service times may differ.", ch: (d) => "Entry from ".concat(d), km: (x) => x < 950 ? "".concat(Math.round(x / 50) * 50 || 50, " m") : "".concat((x / 1e3).toFixed(1), " km"), wb: "Added, but no time is listed here on the day of your plan.", wd: "Added. The plan waits for the next time on the list." }
  ];
  const hm = (t) => String(t / 60 | 0).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0"), ymd = (d) => "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0")), zw = (s) => s.toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const RZ = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const ile = (m) => m < 60 ? m + " min" : (m / 60 | 0) + " h" + (m % 60 ? " " + m % 60 + " min" : "");
  let dz = 0, ja = null, gps = "", tg = false, sl = "", lim = 6, mow = "";
  const dzien = () => {
    const d = /* @__PURE__ */ new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + (dz === 1 ? 1 : dz === 2 ? (7 - d.getDay()) % 7 : 0));
    return d;
  };
  const msza = (w) => ["rk", "gk", "ma", "pk"].includes(w);
  const lista = () => {
    const S = P.S(), C = P.C(), K = (window.KOSC || {})[S.miasto] || [], a = C.P[S.start], o = ja || { lo: C.baza[0] + a[0] / 1e5, la: C.baza[1] + a[1] / 1e5 }, c = Math.cos(o.la * Math.PI / 180), q = zw(sl.trim());
    return K.filter((k) => q ? zw(k[1]).includes(q) : !tg || k[6]).map((k) => ({ k, m: Math.hypot((k[2] - o.lo) * c, k[3] - o.la) * 111320 * 1.25 })).sort((x, y) => x.m - y.m);
  };
  const rys = () => {
    const l = T[en()], n = en(), C = P.C(), K = (window.KOSC || {})[P.S().miasto] || [];
    $("kos").hidden = !K.length;
    if (!K.length) return;
    if (!window.WIERSZ) {
      setTimeout(rys, 30);
      return;
    }
    $("koh").textContent = l.h;
    $("kos1").textContent = l.s;
    $("koq").placeholder = l.sz;
    $("koq").setAttribute("aria-label", l.sz);
    $("koc").innerHTML = l.d.map((x, i) => '<button type="button" data-d="'.concat(i, '" aria-pressed="').concat(dz === i, '">').concat(x, "</button>")).join("") + (K.some((k) => k[6]) ? '<i></i><button type="button" data-t aria-pressed="'.concat(tg, '">').concat(l.tg, "</button>") : "");
    const d = dzien(), y = d.getDay(), mm = d.getMonth() + 1, L = lista(), t = /* @__PURE__ */ new Date(), te = t.getHours() * 60 + t.getMinutes(), sw = P.naDzis(ymd(d), (a, b, s) => s), wp = P.stanP().moj ? P.S().items.map((x) => x.id) : [];
    $("kol").innerHTML = "<p>".concat(gps === "s" ? l.gs : ja ? l.gj : (gps === "e" ? l.ge + " " : "") + l.od(e(C.miejsca[P.S().start].n[n])), "</p>").concat(ja || gps === "s" ? "" : '<button type="button" data-g>'.concat(l.gp, "</button>")).concat(sw ? '<p class="tew">'.concat(l.sw, "</p>") : "") + '<p role="status">'.concat(mow, "</p>") + (L.length ? '<ul class="lil">'.concat(L.slice(0, lim).map(({ k, m }) => {
      const g = k[6] && k[6][y] || [], ma = msza(k[4]), nx = dz ? null : g.find((x) => x > te);
      const jp = wp.includes(k[0]), go = k[6] ? g.length ? '<span class="kog">'.concat(g.map((x) => "<time".concat(!dz && x <= te ? ' class="po"' : x === nx ? ' class="nx"' : "", ">").concat(hm(x), "</time>")).join(" "), "</span>") : l.wt : "";
      return WIERSZ({ k: k[0], n: k[1], p: [W[k[4]][n], go].filter(Boolean).join("<br>"), d: l.km(m), la: k[3], lo: k[2], w: k[5], wn: k[4] === "rk" ? l.st : l.st2, u: (k[6] ? g.length ? "<p>".concat(ma ? l.ms : l.nb).concat(nx != null ? ". " + (ma ? l.nx : l.nn)(hm(nx), ile(nx - te)) : "", "</p>") : "" : "<p>".concat(l.br, "</p>")) + (k[7] || []).filter((z) => z[2].includes(y) && (z[0] <= z[1] ? mm >= z[0] && mm <= z[1] : mm >= z[0] || mm <= z[1])).map((z) => "<p>".concat(l.ok(RZ[z[0]], RZ[z[1]]), " ").concat(z[3].map(hm).join(", "), "</p>")).join("") + (k[6] && k[8] ? '<p class="koz">'.concat(l.ch(k[8]), "</p>") : ""), g: C.miejsca[k[0]] ? '<button type="button" data-a="'.concat(e(k[0]), '"').concat(jp ? " disabled" : "", ">").concat(jp ? l.jp : l.pl, "</button>") : "" });
    }).join(""), "</ul>").concat(L.length > lim ? '<button type="button" data-w>'.concat(l.wi(L.length - lim), "</button>") : "") : "<p>".concat(l.nic, "</p>")) + '<p class="koz">'.concat(l.uw, '</p><p class="att">© OpenStreetMap contributors</p>');
  };
  $("kos").onclick = (x) => {
    const b = x.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if ("ro" in d) return ROZWIN(b);
    if ("b" in d) {
      BYLISMY(d.b);
      return;
    }
    if ("pp" in d) return IDZ("o", "pas", d.pp);
    if (!["d", "t", "w", "a", "g"].some((z) => z in d)) return;
    mow = "";
    if ("d" in d) {
      dz = +d.d;
      lim = 6;
      rys();
      $("koc").querySelector('[data-d="'.concat(dz, '"]')).focus({ preventScroll: true });
    } else if ("t" in d) {
      tg = !tg;
      lim = 6;
      rys();
      $("koc").querySelector("[data-t]").focus({ preventScroll: true });
    } else if ("w" in d) {
      lim += 10;
      rys();
    } else if ("a" in d) {
      {
        const g = P.C().miejsca[d.a].msze;
        if (g) mow = T[en()][g[(/* @__PURE__ */ new Date(P.S().date + "T12:00")).getDay()].length ? "wd" : "wb"];
      }
      P.dodaj(d.a);
    } else if ("g" in d) {
      if (!navigator.geolocation) {
        gps = "e";
        return rys();
      }
      gps = "s";
      rys();
      navigator.geolocation.getCurrentPosition((p) => {
        ja = { la: p.coords.latitude, lo: p.coords.longitude };
        gps = "";
        rys();
      }, () => {
        gps = "e";
        rys();
      }, { timeout: 12e3, maximumAge: 12e4 });
    }
  };
  $("koq").oninput = () => {
    sl = $("koq").value;
    lim = 6;
    rys();
  };
  let bm = P.S().miasto;
  addEventListener("pnw-plan", () => {
    if (P.S().miasto !== bm) {
      bm = P.S().miasto;
      ja = null;
      lim = 6;
      mow = "";
      sl = "";
      $("koq").value = "";
    }
    rys();
  });
  $("lang").addEventListener("click", () => setTimeout(rys, 0));
  rys();
}

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, en = () => +(P.S().lang === "en");
  const T = [{ h: "Ktoś wysłał Wam plan", o: "Otwórz plan", n: "Nie teraz", p: (n) => n + (n === 1 ? " miejsce" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? " miejsca" : " miejsc"), st: "Data już minęła, więc ustawimy dzisiejszą.", z: "Ten link jest uszkodzony albo z nowszej wersji." }, { h: "Someone sent you a plan", o: "Open the plan", n: "Not now", p: (n) => n + (n === 1 ? " place" : " places"), st: "The date has passed, so we will use today.", z: "This link is damaged or comes from a newer version." }];
  const ADR = "https://przepisnawyprawe.github.io/przepisnawyprawe/";
  const ymd = (d) => "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0")), GO = /^([01]\d|2[0-3]):[0-5]\d$/;
  window.LINKPLANU = () => {
    const S = P.S(), i = S.items.filter((x) => x.id && !x.name && x.id.indexOf("@moje/") < 0).map((x) => [x.id, Math.round(x.t), Math.round(x.d)]);
    return ADR + "#w=" + encodeURIComponent(JSON.stringify([1, S.miasto, S.date, S.from, S.to, S.jak, S.pace, S.start[0] === "@" ? P.C().start : S.start, i])).replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/'/g, "%27");
  };
  const czyt = (h) => {
    try {
      const q2 = JSON.parse(decodeURIComponent(h.slice(3)));
      if (q2[0] !== 1 || !Object.prototype.hasOwnProperty.call(MIASTA, q2[1]) || !/^20\d\d-[01]\d-[0-3]\d$/.test(q2[2]) || isNaN(/* @__PURE__ */ new Date(q2[2] + "T12:00")) || !GO.test(q2[3]) || !GO.test(q2[4]) || q2[4] <= q2[3] || !["auto", "rower", "pieszo", "bus"].includes(q2[5]) || !["slow", "mid", "fast", "kid"].includes(q2[6]) || !Array.isArray(q2[8])) return null;
      const i = q2[8].slice(0, 40).filter((x) => Array.isArray(x) && typeof x[0] === "string" && x[0].length < 160 && (x[0][0] === "@" || Object.prototype.hasOwnProperty.call(MIASTA[q2[1]].miejsca, x[0])) && Number.isFinite(x[1]) && x[1] >= 0 && x[1] < 2880 && Number.isFinite(x[2]) && x[2] >= 5 && x[2] <= 600);
      return i.length ? { m: q2[1], date: q2[2], from: q2[3], to: q2[4], jak: q2[5], pace: q2[6], start: String(q2[7]), i } : null;
    } catch (x) {
      return null;
    }
  };
  let q = null;
  const rys = () => {
    if ($("lin").hidden) return;
    const l = T[en()], C = q && MIASTA[q.m];
    $("lih").textContent = l.h;
    $("lip").textContent = q ? "".concat(C.miejsca[C.start] && C.n ? C.n[en()] : $("miasto").querySelector('option[value="'.concat(q.m, '"]')).textContent, ", ").concat((/* @__PURE__ */ new Date(q.date + "T12:00")).toLocaleDateString(en() ? "en" : "pl", { day: "numeric", month: "long" }), ", ").concat(l.p(q.i.length), ". ").concat(q.date < ymd(/* @__PURE__ */ new Date()) ? l.st : "") : l.z;
    $("lio").textContent = l.o;
    $("lio").hidden = !q;
    $("lin1").textContent = l.n;
  };
  const patrz = () => {
    const h = location.hash;
    if (h.slice(0, 3) !== "#w=") return;
    q = czyt(h);
    try {
      history.replaceState(null, "", location.pathname + location.search + "#plan");
    } catch (x) {
    }
    dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: "plan" } }));
    $("lin").hidden = false;
    rys();
    $("lin").scrollIntoView();
  };
  $("lio").onclick = () => {
    if (!q) return;
    const d = ymd(/* @__PURE__ */ new Date());
    if (q.date < d) q.date = d;
    const w = q;
    PLANM.sprawdz(w.m, w.i.map((x) => x[0]).filter((i) => i.indexOf("@p/") === 0)).then((zle) => {
      w.i = w.i.filter((x) => zle.indexOf(x[0]) < 0);
      P.zLinku(w);
      $("lin").hidden = true;
      dispatchEvent(new Event("pnw-gotowy"));
    });
  };
  $("lin1").onclick = () => {
    $("lin").hidden = true;
  };
  $("lang").addEventListener("click", () => setTimeout(rys, 0));
  addEventListener("hashchange", patrz);
  window.LINKSTART = patrz;
}

;window.OPOW = {
  bialapodlaska: { "h": ["Przez około dwieście pięćdziesiąt lat miasto należało do Radziwiłłów. W XVII wieku stanął tu ich zamek z umocnieniami. W 1628 roku powstała Akademia Bialska, szkoła związana z krakowską uczelnią. W jej budynku do dziś jest liceum.", "For about two hundred and fifty years the town belonged to the Radziwiłł family. In the 17th century they built a fortified castle here. In 1628 the Biała Academy opened, a school linked to the university in Kraków. Its building is still a secondary school today."], "c": ["Do szkoły w Białej chodził jako chłopiec Józef Ignacy Kraszewski, autor setek książek. Dom jego dziadków w Romanowie jest dziś muzeum.", "Józef Ignacy Kraszewski, author of hundreds of books, went to school in Biała as a boy. His grandparents’ house in Romanów is now a museum."], "q": [["Jaki ród rządził tu przez dwa i pół wieku?", "Radziwiłłowie."], ["Which family ruled here for two and a half centuries?", "The Radziwiłłs."]], "g": ["Miasto leży na Podlasiu, nad rzeką Krzną, niedaleko granicy z Białorusią.", "The town lies in Podlasie on the Krzna river, not far from the border with Belarus."], "s": ["https://zabytek.pl/en/obiekty/biala-podlaska-akademia-bialska-ob-i-liceum-ogolnoksztalcace-i", "https://en.wikipedia.org/wiki/Bia%C5%82a_Podlaska", "https://en.wikipedia.org/wiki/J%C3%B3zef_Ignacy_Kraszewski"] },
  bilgoraj: { "h": ["Miasto założył Adam Gorajski. Zgodę dał mu 10 września 1578 roku król Stefan Batory. Od początku mieszkali tu obok siebie ludzie kilku wyznań.", "The town was founded by Adam Gorajski. King Stephen Báthory gave his consent on 10 September 1578. From the very start people of several faiths lived here side by side."], "c": ["Biłgoraj słynął z sit. Sitarze ruszali z nimi w świat, aż do Rosji i Turcji. Mieli też swój tajny język, żeby obcy nie rozumieli, o czym mówią przy handlu.", "Biłgoraj was famous for its sieves. The sieve-makers carried them as far as Russia and Turkey. They even had a secret language, so strangers could not follow their trade talk."], "q": [["Z czego robiono siatkę w dawnych sitach?", "Z końskiego włosia."], ["What was the mesh in the old sieves made of?", "Horsehair."]], "g": ["Na południe od miasta ciągnie się Puszcza Solska, a niedaleko zaczyna się Roztocze.", "The Solska Forest stretches south of the town, and the Roztocze hills begin nearby."], "s": ["https://elpis.uwb.edu.pl/index.php/Elpis/article/download/112/69/335", "https://biblioteka.teatrnn.pl//Content/9388/Tajny_jezyk_sitarski.pdf", "https://shtetlroutes.eu/en/bilgoraj-przewodnik/"] },
  janowlubelski: { "h": ["Prawa miejskie Janów dostał w 1640 roku. W czerwcu 1944 roku w pobliskich lasach, na Porytowym Wzgórzu, polscy i radzieccy partyzanci stoczyli wielką bitwę z wojskiem niemieckim. Dziś jest tam miejsce pamięci.", "Janów became a town in 1640. In June 1944, at Porytowe Wzgórze in the nearby forest, Polish and Soviet partisans fought a great battle against the German army. Today it is a place of remembrance."], "c": ["Miasto nosi imię chłopca. Nazwę wybrano na cześć Jana, syna Katarzyny Zamoyskiej.", "The town is named after a boy: Jan, the son of Katarzyna Zamoyska."], "q": [["Od jakiego imienia pochodzi nazwa miasta?", "Od imienia Jan."], ["Which first name does the town’s name come from?", "Jan, the Polish form of John."]], "g": ["Tuż za miastem zaczynają się Lasy Janowskie, jeden z dużych lasów Lubelszczyzny. Jest tam też zalew.", "The Janów Forests, one of the large forests of the Lublin region, begin just outside the town. There is a reservoir too."], "s": ["https://en.wikipedia.org/wiki/Jan%C3%B3w_Lubelski", "https://en.wikipedia.org/wiki/Battle_of_Porytowe_Wzg%C3%B3rze"] },
  krasnik: { "h": ["W 1604 roku Kraśnik włączono do wielkich dóbr rodu Zamoyskich. Pod koniec lat trzydziestych XX wieku w pobliskim lesie wyrosło osiedle przy nowej fabryce. W 1975 roku oba miejsca połączono w jedno miasto.", "In 1604 Kraśnik joined the great estate of the Zamoyski family. In the late 1930s a housing estate grew in the nearby forest beside a new factory. In 1975 the two places became one town."], "c": ["To w Kraśniku pod koniec lat czterdziestych ruszyła produkcja łożysk, pierwsza w Polsce. Dzięki łożyskom lekko kręcą się koła rowerów i samochodów.", "Poland’s first bearings were made in Kraśnik in the late 1940s. Bearings help the wheels of bikes and cars turn smoothly."], "q": [["Co robi kraśnicka fabryka, żeby koła lekko się kręciły?", "Łożyska."], ["What does the Kraśnik factory make to help wheels turn?", "Bearings."]], "g": ["Miasto leży wśród wzgórz i wąwozów Wyżyny Lubelskiej, nad rzeką Wyżnicą.", "The town lies among the hills and ravines of the Lublin Upland, on the Wyżnica river."], "s": ["https://encysol.pl/es/encyklopedia/hasla-rzeczowe/43699,Fabryka-Lozysk-Tocznych-w-Krasniku.pdf", "https://flt.krasnik.pl/en/about-us/history", "https://samorzad.gov.pl/web/powiat-krasnicki/historia"] },
  lubartow: { "h": ["Miasto założył w 1543 roku Piotr Firlej i nazwał je Lewartów, od herbu swojej rodziny. Później należało do Sanguszków. W 1744 roku król August III zatwierdził nową nazwę: Lubartów.", "Piotr Firlej founded the town in 1543 and called it Lewartów, after his family’s coat of arms. Later it belonged to the Sanguszko family. In 1744 King Augustus III approved the new name: Lubartów."], "c": ["W Lubartowie działała kiedyś fabryka fajansu, czyli delikatnej ceramiki. Na spodzie naczyń odciskano nazwę miasta albo herb Lewart.", "Lubartów once had a faience factory, making fine pottery. The name of the town or the Lewart coat of arms was stamped on the bottom."], "q": [["Jak Lubartów nazywał się na początku?", "Lewartów."], ["What was Lubartów called at first?", "Lewartów."]], "g": ["Miasto leży nad Wieprzem. Na zachód od niego rosną Lasy Kozłowieckie.", "The town lies on the Wieprz river. The Kozłówka Forests grow to the west."], "s": ["https://powiatlubartowski.pl/powiat/historia", "https://en.wikipedia.org/wiki/Lubart%C3%B3w", "https://zabytek.pl/en/obiekty/lubartow-zespol-palacowy"] },
  lukow: { "h": ["O Łukowie pisano już w 1233 roku. Był grodem, a potem stolicą ziemi łukowskiej. Dziś to ważny węzeł kolejowy na trasie z Warszawy na wschód.", "Łuków was already mentioned in 1233. It was a stronghold and later the capital of the Łuków Land. Today it is an important railway junction on the line from Warsaw to the east."], "c": ["Pod Łukowem leży ogromna bryła czarnej gliny z czasów dinozaurów, długa na ponad półtora kilometra. Przywlókł ją tu lodowiec. W środku są amonity, muszle dawnych morskich zwierząt. Miejsce chroni rezerwat Kra Jurajska.", "Near Łuków lies a huge block of black clay from the age of the dinosaurs, more than one and a half kilometres long. A glacier dragged it here. Inside are ammonites, shells of ancient sea animals. The Kra Jurajska reserve protects the site."], "q": [["Co przyniosło pod Łuków jurajską glinę?", "Lodowiec."], ["What carried the Jurassic clay to Łuków?", "A glacier."]], "g": ["Okolica jest płaska, z łąkami i lasami. Płynie tędy rzeka Krzna.", "The land around is flat, with meadows and forests. The Krzna river flows here."], "s": ["https://en.wikipedia.org/wiki/%C5%81uk%C3%B3w", "https://en.wikipedia.org/wiki/Go%C5%82aszyn,_Lublin_Voivodeship", "https://geojournals.pgi.gov.pl/pg/article/download/27015/18736/40948"] },
  opolelubelskie: { "h": ["Prawa miejskie nadał Opolu w 1368 roku król Kazimierz Wielki. W XVIII wieku wojewoda Jan Tarło sprowadził pijarów, zakonników, którzy prowadzili szkoły. Została po nich wielka świątynia.", "King Casimir the Great made Opole a town in 1368. In the 18th century the governor Jan Tarło brought the Piarists, monks who ran schools. They left behind a great church."], "c": ["W 1892 roku Jan Kleniewski zbudował w swoich dobrach małą kolejkę. Wąskie tory doprowadzono później aż do Opola. Do dziś można się nią przejechać z Karczmisk.", "In 1892 Jan Kleniewski built a little railway on his estate. Its narrow tracks later reached Opole. You can still take a ride from Karczmiska today."], "q": [["Jak nazywa się kolejka o wąskich torach?", "Wąskotorowa."], ["What do we call a railway with narrow tracks?", "A narrow-gauge railway."]], "g": ["Miasto leży na zachodzie Lubelszczyzny, między Wisłą a wzgórzami.", "The town lies in the west of the Lublin region, between the Vistula and the hills."], "s": ["https://en.wikipedia.org/wiki/Opole_Lubelskie", "https://en.wikipedia.org/wiki/Vistula_Narrow-gauge_Railway", "https://dzieje.pl/node/142902"] },
  parczew: { "h": ["Parczew stał się miastem w 1401 roku dzięki królowi Władysławowi Jagielle. Leżał przy drodze z Krakowa do Wilna, dlatego spotykali się tu Polacy i Litwini. W 1564 roku obradował tu sejm.", "Parczew became a town in 1401 thanks to King Władysław Jagiełło. It lay on the road from Kraków to Vilnius, so Poles and Lithuanians met here. In 1564 the parliament sat in Parczew."], "c": ["Małe miasto miało kiedyś mury z trzema bramami i królewską siedzibę. Nocowali tu królowie w drodze do Wilna.", "This small town once had walls with three gates and a royal residence. Kings spent the night here on their way to Vilnius."], "q": [["Dokąd jechali królowie, gdy zatrzymywali się w Parczewie?", "Do Wilna albo z powrotem do Krakowa."], ["Where were the kings going when they stopped in Parczew?", "To Vilnius, or back to Kraków."]], "g": ["Na wschód od miasta rosną Lasy Parczewskie, a dalej leżą jeziora.", "The Parczew Forests grow east of the town, and beyond them lie lakes."], "s": ["https://en.wikipedia.org/wiki/Parczew", "https://ojs.tnkul.pl/index.php/rh/article/download/4387/4389"] },
  pulawy: { "h": ["W 1801 roku księżna Izabela Czartoryska otworzyła w Świątyni Sybilli pierwsze muzeum na ziemiach polskich. Po powstaniu listopadowym zbiory wywieziono do Paryża, a potem trafiły do Krakowa.", "In 1801 Princess Izabela Czartoryska opened the first museum on Polish lands in the Temple of the Sibyl. After the November Uprising the collection was taken to Paris and later moved to Kraków."], "c": ["Puławy nazywano „polskimi Atenami”, bo gościli tu artyści i uczeni. Sama nazwa miasta może oznaczać przeprawę przez rzekę.", "Puławy was called the “Polish Athens”, because artists and scholars stayed here. The name of the town may mean a river crossing."], "q": [["Kto założył pierwsze polskie muzeum?", "Izabela Czartoryska."], ["Who founded the first Polish museum?", "Izabela Czartoryska."]], "g": ["Miasto leży nad Wisłą. Kawałek w górę rzeki zaczynają się wzgórza i wąwozy wokół Kazimierza.", "The town lies on the Vistula. A little way upstream begin the hills and ravines around Kazimierz."], "s": ["https://www.national-geographic.pl/traveler/kierunki/pulawy-231004090843/", "https://muzeumczartoryskich.pulawy.pl/pdf/?id=2409", "https://umpulawy.bit-sa.pl/resource/1298/1111/Pu%25C5%2582awy+-+%25C5%25BAr%25C3%25B3d%25C5%2582o+kultury.pdf"] },
  radzyn: { "h": ["Wielki pałac przebudował dla Eustachego Potockiego architekt Jakub Fontana. W 1944 roku podpaliło go wycofujące się wojsko niemieckie. Po odbudowie i remoncie znów otwarto go w marcu 2024 roku.", "The architect Jakub Fontana rebuilt the great palace for Eustachy Potocki. In 1944 the retreating German army set it on fire. After rebuilding and restoration it opened again in March 2024."], "c": ["W Radzyniu urodził się w 1790 roku skrzypek Karol Lipiński. Słynny Paganini poznał go w Padwie i zaprosił do wspólnych koncertów.", "The violinist Karol Lipiński was born in Radzyń in 1790. The famous Paganini met him in Padua and invited him to play concerts together."], "q": [["Na czym grał Karol Lipiński?", "Na skrzypcach."], ["Which instrument did Karol Lipiński play?", "The violin."]], "g": ["Miasto leży na północy Lubelszczyzny, na równinie, gdzie zaczyna się Podlasie.", "The town lies in the north of the Lublin region, on the plain where Podlasie begins."], "s": ["https://www.national-geographic.pl/nauka/cuda-polski-palac-potockich-w-radzyniu-podlaskim/", "https://radio.lublin.pl/2024/03/odnowiony-palac-potockich-otwarty-dla-zwiedzajacych-zdjecia", "https://www.gov.pl/web/psmradzynpodlaski/patron"] },
  deblin: { "h": ["Ryki były wsią królewską. Prawa miejskie dostały w 1782 roku, za Stanisława Augusta Poniatowskiego. Straciły je w 1810 roku i odzyskały w 1957. W 1794 roku wielki pożar zniszczył większość miasta.", "Ryki was a royal village. It gained town rights in 1782, under King Stanisław August Poniatowski, lost them in 1810 and regained them in 1957. In 1794 a great fire destroyed most of the town."], "c": ["Ryki nazywano stolicą karpi. W XIX wieku Jan Jezierski założył tu gospodarstwo z 31 stawami. W pobliskim Dęblinie od 1927 roku uczą się lotnicy, w słynnej Szkole Orląt.", "Ryki was called the capital of carp. In the 19th century Jan Jezierski set up a farm here with 31 ponds. In nearby Dęblin, pilots have trained at the famous School of Eaglets since 1927."], "q": [["Jaką rybę hoduje się w Rykach od XIX wieku?", "Karpia."], ["Which fish has been farmed in Ryki since the 19th century?", "Carp."]], "g": ["Przez Ryki płynie Zalesianka. Pod Dęblinem, w tym samym powiecie, Wieprz wpada do Wisły.", "The Zalesianka flows through Ryki. Near Dęblin, in the same county, the Wieprz joins the Vistula."], "s": ["https://www.ryki.pl/index.php/samorzad/historia", "http://4tour.pl/ryki/palac-poniatowskiego-w-rykach", "https://www.gov.pl/web/obrona-narodowa/szkola-orlat-lotnicza-akademia-wojskowa-2"] },
  wlodawa: { "h": ["Włodawa ma prawa miejskie od 1534 roku. Przez wieki mieszkali tu razem katolicy, prawosławni i Żydzi. Zostały po nich kościół, cerkiew i synagogi, a co roku jest tu Festiwal Trzech Kultur.", "Włodawa has been a town since 1534. For centuries Catholics, Orthodox Christians and Jews lived here together. They left a Catholic church, an Orthodox church and synagogues, and every year the town holds the Festival of Three Cultures."], "c": ["Na rynku stoi czworobok: osiemnastowieczne murowane kramy zbudowane w kwadrat. To taka dawna galeria handlowa.", "In the market square stands the Czworobok: brick stalls from the 18th century, built in a square. It was an early shopping centre."], "q": [["Ile kultur ma w nazwie włodawski festiwal?", "Trzy."], ["How many cultures are in the name of the Włodawa festival?", "Three."]], "g": ["Miasto leży nad Bugiem. Po drugiej stronie rzeki jest już Białoruś, a trochę dalej na południe Ukraina.", "The town lies on the Bug. Belarus is just across the river, and Ukraine is a little further south."], "s": ["https://dzieje.pl/node/160130", "https://en.wikipedia.org/wiki/W%C5%82odawa", "https://excitingpoland.com/?p=1070"] },
  swidnik: { h: ["Świdnik wyrósł razem z fabryką. W 1951 roku ruszył zakład, a w 1957 zaczęto tu seryjnie budować śmigłowce. W lutym 1982 roku, w porze wieczornego dziennika, mieszkańcy wychodzili całymi rodzinami na spacer. Tak spokojnie sprzeciwiali się kłamstwom w telewizji.", "Świdnik grew up together with its factory. The plant opened in 1951 and began building helicopters in series in 1957. In February 1982 whole families went out for a walk during the evening news. It was their calm protest against lies on television."], c: ["W Świdniku powstawały też motocykle WSK. Przez 26 lat zjechało ich z taśmy około dwóch milionów.", "Świdnik also made WSK motorcycles. In 26 years about two million of them were built."], q: [["Jak nazywał się pierwszy śmigłowiec budowany tu seryjnie?", "SM-1."], ["What was the first helicopter built here in series called?", "The SM-1."]], g: ["Miasto leży na Wyżynie Lubelskiej, na płaskim terenie. Dobre miejsce na lotnisko.", "The town lies on the Lublin Upland, on flat ground. A good place for an airfield."], s: ["https://dzieje.pl/artykuly-historyczne/spacerem-w-dziennik-telewizyjny", "https://en.wikipedia.org/wiki/PZL-%C5%9Awidnik"] },
  gdansk: { h: ["Gdańsk bogacił się na morzu i handlu. Przez wieki spływało tu Wisłą zboże, a kupcy z wielu krajów cumowali przy Długim Pobrzeżu.", "Gdańsk grew rich on the sea and trade. For centuries grain came down the Vistula and merchants from many countries moored at the Long Embankment."], p: [["Neptun i złote płatki", "Neptune and the golden flakes"], ["Ludzie wrzucali do fontanny złote monety. Neptun rozgniewał się na ten brzęk i uderzył trójzębem w wodę. Monety rozpadły się na drobne, złote płatki. Podobno do dziś wirują w starym gdańskim trunku dla dorosłych.", "People kept throwing gold coins into the fountain. The clinking made Neptune angry and he struck the water with his trident. The coins broke into tiny golden flakes. They say the flakes still swirl in an old Gdańsk drink for grown-ups."]], c: ["Neptun stoi na Długim Targu od 1633 roku. W czasie wojny stracił trójząb, więc dostał nowy.", "Neptune has stood on the Long Market since 1633. He lost his trident in the war, so he was given a new one."], q: [["Ile zębów ma trójząb? Policzcie na miejscu.", "Trzy, stąd nazwa."], ["How many prongs does a trident have? Count them on the spot.", "Three, hence the name."]], g: ["Przez stare miasto płynie Motława. Główny nurt Wisły uchodzi do morza dalej na wschód, przekopem z końca XIX wieku.", "The Motława flows through the old town. The main Vistula reaches the sea further east, through a channel dug at the end of the 19th century."], s: ["https://pomorskie.travel/en/punkty-poi/fontanna-neptuna-w-gdansku/"] },
  warszawa: { h: ["Pod koniec XVI wieku król Zygmunt III przeniósł się z Krakowa do Warszawy. Po drugiej wojnie światowej Stare Miasto leżało w gruzach. Odbudowano je tak starannie, że trafiło na listę UNESCO.", "At the end of the 16th century King Sigismund III moved from Kraków to Warsaw. After the Second World War the Old Town lay in ruins. It was rebuilt so carefully that it joined the UNESCO list."], c: ["Herbem Warszawy jest syrena z mieczem i tarczą. Na Starym Mieście i nad Wisłą ma swoje pomniki.", "Warsaw’s coat of arms shows a mermaid with a sword and a shield. She has statues in the Old Town and by the Vistula."], q: [["Co syrenka trzyma w rękach?", "Miecz i tarczę."], ["What does the mermaid hold?", "A sword and a shield."]], g: ["Stare Miasto stoi na wysokiej skarpie nad Wisłą. Drugi brzeg, Praga, jest niski i płaski.", "The Old Town stands on a high bank above the Vistula. The other side, Praga, is low and flat."], s: ["https://whc.unesco.org/en/list/30/"] },
  plock: { h: ["W latach 1079–1138, za Władysława Hermana i Bolesława Krzywoustego, Płock był stolicą Polski. Szkoła, z której wyrosła dzisiejsza Małachowianka, działa od 1180 roku.", "From 1079 to 1138, under Władysław Herman and Bolesław the Wrymouth, Płock was the capital of Poland. The school behind today’s Małachowianka dates back to 1180."], p: [["Płot czy rzeka?", "A fence or a river?"], ["Jedni mówią, że nazwa wzięła się od płotu, czyli murów wokół grodu. Drudzy, że od rzeki Płoty. Tylko że tej rzeki nikt nigdy nie znalazł.", "Some say the name comes from “płot”, a fence, meaning the walls around the stronghold. Others say it comes from the river Płota. Except nobody has ever found that river."]], c: ["Na wieży ratusza pokazują się figury: Władysław Herman pasuje na rycerza swojego syna Bolesława.", "Figures appear on the town hall tower: Władysław Herman knights his son Bolesław."], q: [["Jaki przydomek miał Bolesław?", "Krzywousty."], ["What was Bolesław’s nickname?", "Wrymouth."]], g: ["Miasto stoi na skarpie wysokiej na około 40 metrów. To tyle, co kilkunastopiętrowy blok. W dole płynie Wisła.", "The town stands on a bank about 40 metres high, as tall as a block of a dozen floors. The Vistula flows below."], s: ["https://www.rmf24.pl/fakty/news-dlaczego-plock-nazywa-sie-plock,nId,1427702", "https://en.wikipedia.org/wiki/P%C5%82ock"] },
  zakopane: { h: ["Zakopane było małą wioską pasterzy. W XIX wieku doktor Tytus Chałubiński zachwycił się górami i opowiadał o nich w Warszawie. Za nim przyjechali goście, a w 1933 roku wioska została miastem.", "Zakopane was a small shepherds’ village. In the 19th century Doctor Tytus Chałubiński fell in love with the mountains and spoke of them in Warsaw. Visitors followed, and in 1933 the village became a town."], c: ["Dom z drewna, ostry dach i rzeźbione wschodzące słońce to styl zakopiański. Wymyślił go Stanisław Witkiewicz.", "A wooden house, a steep roof and a carved rising sun: that is the Zakopane style, created by Stanisław Witkiewicz."], q: [["Co przypomina Giewont, gdy patrzy się z miasta?", "Leżącego rycerza."], ["What does Giewont look like from the town?", "A knight lying down."]], g: ["Zakopane leży u stóp Tatr, jedynych w Polsce gór typu alpejskiego. Lodowce wyrzeźbiły tu ostre szczyty i doliny.", "Zakopane lies at the foot of the Tatras, the only alpine mountains in Poland. Glaciers carved the sharp peaks and valleys."], s: ["https://www.national-geographic.pl/historia/gwara-goralska-niejedno-ma-imie-ale-najlepiej-zachowala-sie-na-podhalu/"] },
  chelm: { h: ["W XIII wieku książę Daniel Romanowicz zrobił z Chełma swoją stolicę. Potem mieszczanie przez setki lat kopali pod domami kredę. Tak powstał podziemny labirynt.", "In the 13th century Prince Daniel Romanovych made Chełm his capital. Later the townspeople dug chalk under their houses for hundreds of years. That is how the underground maze was made."], c: ["Nikt nie wie, jak długie są wszystkie korytarze. Najczęściej mówi się o 15 kilometrach. Zwiedza się prawie dwa.", "Nobody knows how long all the tunnels are. The usual guess is 15 kilometres. Visitors walk almost two."], q: [["Z czego zbudowane są ściany podziemi?", "Z miękkiej, białej kredy."], ["What are the tunnel walls made of?", "Soft, white chalk."]], g: ["Pod Chełmem leży gruba warstwa kredy. Powstała ona na dnie ciepłego morza, w czasach dinozaurów.", "A thick layer of chalk lies under Chełm. It formed at the bottom of a warm sea in the days of the dinosaurs."], s: ["https://www.national-geographic.pl/traveler/kierunki/bialy-duch-bialych-podziemi/", "https://en.wikipedia.org/wiki/Che%C5%82m_Chalk_Tunnels"] },
  pultusk: { h: ["Pułtusk to jedno z najstarszych miast Mazowsza. W grudniu 1806 roku pod miastem walczyły wojska Napoleona.", "Pułtusk is one of the oldest towns in Mazovia. In December 1806 Napoleon’s troops fought just outside it."], p: [["Pół Tuska", "Half of Tusk"], ["Podobno miasto nazywało się kiedyś Tusk. Pewnego dnia piorun trafił w drewnianą chatę i wybuchł pożar. Gdy ogień zgasł, została tylko połowa. Ludzie westchnęli: „To już nie Tusk, to pół Tuska”. I tak zostało.", "They say the town was once called Tusk. One day lightning hit a wooden hut and a fire broke out. When it died down, only half was left. “That is no longer Tusk, it is half of Tusk”, people sighed. In Polish “half” is “pół”, and the name stuck."]], c: ["Wieczorem 30 stycznia 1868 roku spadł tu deszcz meteorytów. Kawałki kosmicznych kamieni ma miejscowe muzeum.", "On the evening of 30 January 1868 a shower of meteorites fell here. The local museum has pieces of the space stones."], q: [["Ile kroków ma rynek? Przejdźcie go i policzcie.", "Ma około 400 metrów. Mówi się, że to najdłuższy brukowany rynek w Europie."], ["How many steps long is the market square? Walk it and count.", "It is about 400 metres long. It is said to be the longest cobbled market square in Europe."]], g: ["Narew rozlewa się tu na odnogi i opływa stare miasto, dlatego Pułtusk bywa nazywany Wenecją Mazowsza.", "The Narew splits into branches here and flows around the old town, so Pułtusk is sometimes called the Venice of Mazovia."], s: ["https://en.wikipedia.org/wiki/Pultusk_(meteorite)", "https://www.se.pl/warszawa/to-miasto-ma-najdluzszy-rynek-europy-walczyl-tu-napoleon-a-z-nieba-spadl-meteoryt-aa-n824-EjVg-uW29.html"] },
  lublin: { h: ["W 1569 roku w Lublinie Polska i Litwa zawarły unię. Dwa kraje stały się jedną Rzecząpospolitą. Przypomina o tym pomnik na placu Litewskim.", "In 1569 Poland and Lithuania signed a union in Lublin. Two countries became one Commonwealth. A monument on Lithuanian Square recalls it."], c: ["Cebularz lubelski ma nazwę chronioną w całej Unii Europejskiej. Prawdziwy powstaje tylko na Lubelszczyźnie.", "The name of the Lublin onion flatbread is protected across the European Union. The real one is made only in the Lublin region."], q: [["Co leży na cebularzu oprócz cebuli?", "Mak."], ["What lies on the flatbread besides onion?", "Poppy seeds."]], g: ["Lublin leży nad Bystrzycą, na wyżynie. Wiatr naniósł tu kiedyś żółty pył, less, a woda wycięła w nim wąwozy. Kilka jest w samym mieście.", "Lublin lies on the Bystrzyca river, on an upland. Long ago the wind brought yellow dust, called loess, and water cut ravines in it. Some are right in the city."], s: ["https://zpe.gov.pl/a/polszczyzna-regionow/D1Gx3D5Yj"] },
  leczna: { h: ["Prawa miejskie Łęczna dostała w 1467 roku. Zasłynęła jarmarkami. Zjeżdżały tu tysiące kupców, nawet z Niemiec, Austrii i Rosji, a sceny z targów malowali słynni malarze.", "Łęczna received town rights in 1467 and became famous for its fairs. Thousands of merchants came, even from Germany, Austria and Russia, and well-known artists painted the scenes."], c: ["O jarmarkach w Łęcznej wspomina Henryk Sienkiewicz w „Potopie”.", "Henryk Sienkiewicz mentions the Łęczna fairs in his novel “The Deluge”."], q: [["Jakie zwierzę jest w herbie Łęcznej?", "Czarny dzik."], ["Which animal is on Łęczna’s coat of arms?", "A black wild boar."]], g: ["Zaraz za miastem zaczyna się kraina 68 jezior: Pojezierze Łęczyńsko-Włodawskie. Między jeziorami leżą torfowiska i bagna.", "Just beyond the town begins a land of 68 lakes, the Łęczna-Włodawa Lake District. Peat bogs and marshes lie between them."], s: ["https://leczna.pl/pdf/historia", "https://leczna.pl/pdf/polozenie-miasto-dzis155"] },
  krasnystaw: { h: ["Miasto założono w 1394 roku na miejscu wsi Szczekarzew. Jeszcze starsze kroniki zapisywały tę nazwę na kilka sposobów.", "The town was founded in 1394 where the village of Szczekarzew stood. Even older chronicles spelled that name in several ways."], p: [["Co zawołał król?", "What did the king shout?"], ["Król Władysław Jagiełło długo przedzierał się przez błota i wertepy. Gdy wreszcie wyjechał na dobrą drogę, zawołał z ulgą, że tu jest pięknie. „Krasny” znaczyło właśnie „piękny”.", "King Władysław Jagiełło struggled for a long time through mud and ruts. When he finally reached a good road, he cried out with relief that it was beautiful here. “Krasny” meant exactly that: beautiful."]], c: ["Okolice Krasnegostawu słyną z chmielu. Rośnie na wysokich tyczkach i drutach, jak zielona ściana.", "The land around Krasnystaw is famous for hops. They climb tall poles and wires like a green wall."], q: [["Co dawniej znaczyło słowo „krasny”?", "Piękny, a także czerwony."], ["What did the old word “krasny” mean?", "Beautiful, and also red."]], g: ["Przez miasto płynie Wieprz. Z imieniem zwierzaka, ale to długa i spokojna rzeka, lubiana przez kajakarzy.", "The Wieprz flows through the town. Its name means “hog”, but it is a long, calm river that paddlers like."], s: ["https://www.rmf24.pl/fakty/news-krasnystaw-twoim-miastem-w-faktach-rmf-fm,nId,2586193"] },
  krakow: { h: ["Przez setki lat Kraków był stolicą Polski, a na Wawelu mieszkali królowie. Akademię założył tu w 1364 roku Kazimierz Wielki. Uczył się w niej Mikołaj Kopernik.", "For hundreds of years Kraków was the capital of Poland and kings lived on Wawel Hill. Casimir the Great founded its university in 1364. Nicolaus Copernicus studied there."], c: ["Mówi się: „Nie od razu Kraków zbudowano”. To znaczy, że na duże rzeczy trzeba czasu i cierpliwości.", "A Polish saying goes: “Kraków was not built at once”. It means that great things need time and patience."], q: [["Jak nazywa się kopiec córki króla Kraka?", "Kopiec Wandy."], ["Whose mound is named after King Krak’s daughter?", "Wanda’s Mound."]], g: ["Wzgórze wawelskie to skała wapienna. Powstała na dnie morza, a woda wydrążyła w niej jaskinie. U stóp płynie Wisła.", "Wawel Hill is limestone. It formed at the bottom of a sea, and water hollowed caves in it. The Vistula flows at its foot."], s: ["https://zpe.gov.pl/pdf/P1F1LPX69", "https://radiokrakow.pl/aktualnosci/wyjdzze-na-pole-czy-warto-mowic-po-krakosku"] },
  poznan: { h: ["Na wyspie Ostrów Tumski już ponad tysiąc lat temu stał gród pierwszych Piastów. To tutaj zaczynała się Polska.", "More than a thousand years ago the stronghold of the first Piasts stood on the island of Ostrów Tumski. Poland was beginning here."], c: ["Zegar z koziołkami miasto zamówiło w 1551 roku. Burza zniszczyła go w 1675, a obecne koziołki wróciły na wieżę w 1913.", "The city ordered the clock with the goats in 1551. Lightning destroyed it in 1675, and today’s goats returned to the tower in 1913."], q: [["O której godzinie trykają się koziołki?", "W samo południe."], ["At what time do the goats butt heads?", "At noon."]], g: ["Przez Poznań płynie Warta. Jezioro Maltańskie wygląda na dzikie, ale zrobili je ludzie.", "The Warta flows through Poznań. Lake Malta looks natural, but people made it."], s: ["https://en.wikipedia.org/wiki/Pozna%C5%84_Goats", "https://www.national-geographic.pl/historia/gwara-poznanska-zawiera-wiele-germanizmow-ale-nie-przypomina-mowy-slazakow/"] },
  torun: { h: ["W 1473 roku urodził się tu Mikołaj Kopernik. To on wyliczył, że Ziemia krąży wokół Słońca, a nie odwrotnie.", "Nicolaus Copernicus was born here in 1473. He worked out that the Earth goes around the Sun and not the other way round."], c: ["Krzywa Wieża naprawdę jest krzywa, bo stoi na niepewnym gruncie. Spróbujcie stanąć pod nią na baczność, z piętami przy murze.", "The Leaning Tower really leans because the ground under it is unsteady. Try to stand straight with your heels against its wall."], q: [["Co trzyma Kopernik na swoim pomniku?", "Przyrząd do pokazywania nieba, astrolabium."], ["What is Copernicus holding on his monument?", "An astrolabe, a model of the sky."]], g: ["Toruń wyrósł przy przeprawie przez Wisłę. Szeroką rzeką płynęły statki z towarami aż do Gdańska.", "Toruń grew by a crossing on the Vistula. Boats with goods sailed down the wide river to Gdańsk."], s: ["https://ojs.academicon.pl/jezykoznawstwo/article/view/9023"] },
  bydgoszcz: { h: ["W 1774 roku otwarto Kanał Bydgoski. Połączył Brdę z Notecią, a przez nie Wisłę z Odrą. Różnicę 18 metrów statki pokonywały sześcioma śluzami, jak po schodach.", "The Bydgoszcz Canal opened in 1774. It joined the Brda to the Noteć, and through them the Vistula to the Oder. Boats climbed the 18-metre difference through six locks, like stairs."], p: [["Pan Twardowski w oknie", "Master Twardowski in the window"], ["Mistrz Twardowski, czarownik, zawitał do Bydgoszczy w 1560 roku i podobno został trzy miesiące. Do dziś zagląda na rynek: codziennie o 13:13 i 21:13 otwiera okno kamienicy pod numerem 15, kłania się i znika.", "Master Twardowski the sorcerer came to Bydgoszcz in 1560 and is said to have stayed three months. He still looks in on the square: every day at 1:13 pm and 9:13 pm he opens a window at number 15, bows and disappears."]], c: ["Nad Brdą balansuje na linie „Przechodzący przez rzekę”. Zawisł 1 maja 2004 roku, w dniu wejścia Polski do Unii Europejskiej.", "The “Man Crossing the River” balances on a rope above the Brda. He was hung there on 1 May 2004, the day Poland joined the European Union."], q: [["Co linoskoczek trzyma w rękach?", "Tyczkę i strzały."], ["What does the tightrope walker hold?", "A pole and arrows."]], g: ["Brda opływa w centrum Wyspę Młyńską, a niedaleko wpada do Wisły.", "The Brda flows around Mill Island in the centre and joins the Vistula not far away."], s: ["https://visitbydgoszcz.pl/en/discover/curiosities/2569-legend-master-twardowski", "https://en.wikipedia.org/wiki/Bydgoszcz_Canal"] },
  tomaszow: { h: ["Najpierw było tu Jelitowo. Potem miasto wzięło imię po Tomaszu Zamoyskim, a w 1621 roku dostało prawa miejskie.", "At first there was Jelitowo. Later the town took its name from Tomasz Zamoyski, and in 1621 it received its town charter."], c: ["W latach 1795–1827 działała tu fabryka fajansu, czyli białych, zdobionych naczyń.", "From 1795 to 1827 a factory here made faience, white decorated tableware."], q: [["Jaki kształt ma ambona w kościele Najświętszego Serca?", "Kształt łodzi."], ["What shape is the pulpit in the Church of the Sacred Heart?", "It is shaped like a boat."]], g: ["Miasto leży na skraju Roztocza, pasma łagodnych wzgórz i lasów. Niedaleko stąd zaczyna się rzeka Wieprz.", "The town lies on the edge of Roztocze, a belt of gentle hills and forests. The Wieprz river begins nearby."], s: ["https://www.tomaszow-lubelski.pl/miasto/przewodnik.pdf"] },
  hrubieszow: { h: ["W 1816 roku Stanisław Staszic oddał tu ziemię chłopom i założył Towarzystwo Rolnicze Hrubieszowskie. Wspólnie dbali o pola, szkoły i pożyczki dla sąsiadów. Hrubieszów to też miejsce urodzenia pisarza Bolesława Prusa.", "In 1816 Stanisław Staszic gave land here to the peasants and founded the Hrubieszów Agricultural Society. Together they looked after fields, schools and loans for neighbours. The writer Bolesław Prus was born here too."], c: ["Niedaleko, w Masłomęczu, mieszkali kiedyś Goci. Przybyli z północy i żyli tu od II do IV wieku.", "The Goths once lived nearby, in Masłomęcz. They came from the north and stayed from the 2nd to the 4th century."], q: [["Ile kopuł ma tutejsza cerkiew?", "Trzynaście."], ["How many domes does the Orthodox church have?", "Thirteen."]], g: ["Przez miasto płynie Huczwa, która niedaleko stąd wpada do Bugu. Bug jest tu granicą Polski i Ukrainy.", "The Huczwa flows through the town and soon joins the Bug, which forms the border between Poland and Ukraine here."], s: ["https://pl.wikipedia.org/wiki/Hrubiesz%C3%B3w", "https://gminahrubieszow.pl/turystyka/atrakcje-turystyczne/wioska-gotow-skansen"] },
  zamosc: { h: ["Zamość powstał od zera. W 1580 roku założył go Jan Zamoyski, kanclerz i hetman, a włoski architekt Bernardo Morando narysował miasto idealne: z rynkiem, pałacem i murami. Od 1992 roku Stare Miasto jest na liście UNESCO.", "Zamość was built from scratch. Jan Zamoyski, chancellor and hetman, founded it in 1580, and the Italian architect Bernardo Morando drew an ideal town with a square, a palace and walls. The Old Town has been on the UNESCO list since 1992."], c: ["Rynek jest równym kwadratem, każdy bok ma 100 metrów. Wieża ratusza ma 52 metry.", "The square is a perfect square, 100 metres on each side. The town hall tower is 52 metres high."], q: [["Kto zaprojektował Zamość?", "Bernardo Morando, architekt z Włoch."], ["Who designed Zamość?", "Bernardo Morando, an architect from Italy."]], g: ["Na południowy zachód od miasta zaczyna się Roztocze, kraina wzgórz i lasów. Chroni ją Roztoczański Park Narodowy.", "South-west of the town begins Roztocze, a land of hills and forests, protected by the Roztocze National Park."], s: ["https://www.national-geographic.pl/traveler/kierunki/zamosc-historia-miasta-najlepsze-atrakcje-i-ciekawostki/", "https://en.wikipedia.org/wiki/Bernardo_Morando"] },
  kazimierz: { h: ["Nazwa miasteczka wiąże się z królem Kazimierzem. Nad rynkiem stoją ruiny zamku i baszta z przełomu XIII i XIV wieku.", "The town’s name is linked to a King Casimir. Above the square stand the castle ruins and a tower from the turn of the 13th and 14th centuries."], c: ["Kazimierz ma wąwozy wyżłobione w lessie. To miękka skała z pyłu, który kiedyś przyniósł wiatr. W Korzeniowym Dole ze ścian wystają korzenie drzew.", "Kazimierz has ravines carved in loess, a soft rock made of dust once carried by the wind. In Korzeniowy Dół tree roots stick out of the walls."], q: [["Jakie zwierzę wypieka się tu z ciasta?", "Koguta."], ["Which animal do they bake out of dough here?", "A rooster."]], g: ["Miasteczko leży nad Wisłą. Okolicę chroni Kazimierski Park Krajobrazowy.", "The town lies on the Vistula. The Kazimierz Landscape Park protects the area."], s: ["https://en.wikipedia.org/wiki/Kazimierz_Dolny_Castle", "https://parki.lubelskie.pl/media/14535/file/kazimierski-pk-ulotka-sp-korzeniowy-dol.pdf"] },
  sandomierz: { h: ["Sandomierz był jednym z ważnych miast dawnej Polski. W XIV wieku król Kazimierz Wielki otoczył go murami. Do dziś stoi z nich Brama Opatowska.", "Sandomierz was one of the important towns of old Poland. In the 14th century King Casimir the Great surrounded it with walls. Opatowska Gate still stands today."], c: ["Pod rynkiem są stare piwnice. Dziś przechodzi się nimi pod kamienicami jak w labiryncie.", "There are old cellars under the square. Today you can walk through them below the houses like in a maze."], q: [["Jak nazywa się wąska furta w murach?", "Ucho Igielne."], ["What is the narrow gate in the walls called?", "The Eye of the Needle."]], g: ["Miasto stoi na wzgórzach nad Wisłą. Wąwozy wyżłobiła woda spływająca po lessie.", "The town stands on hills above the Vistula. Water running down the loess carved its ravines."], s: ["https://dzieje.pl/node/27264", "https://hopsa.io/en/attractions/wawoz-krolowej-jadwigi-1b7609d372"] },
  kruszwica: { h: ["Kruszwica była jednym z ważnych grodów na początku Polski. Mysia Wieża to pozostałość zamku, który w XIV wieku zbudował Kazimierz Wielki.", "Kruszwica was an important stronghold when Poland was beginning. The Mouse Tower is what remains of a castle built by Casimir the Great in the 14th century."], c: ["Legenda jest starsza od wieży. Król z opowieści miał żyć kilkaset lat, zanim ją zbudowano.", "The legend is older than the tower. The king in the story is said to have lived hundreds of years before it was built."], q: [["Jak nazywa się jezioro pod wieżą?", "Gopło."], ["What is the lake below the tower called?", "Gopło."]], g: ["Gopło jest wąskie i bardzo długie, ma około 25 kilometrów. Taki kształt zostawił lodowiec.", "Lake Gopło is narrow and very long, about 25 kilometres. A glacier left it that shape."], s: ["https://en.wikipedia.org/wiki/Gop%C5%82o"] },
  wroclaw: { h: ["W latach osiemdziesiątych ludzie malowali na murach krasnale. Tak śmiechem sprzeciwiali się władzy. W 1987 roku na ulicę Świdnicką wyszedł cały tłum w pomarańczowych czapeczkach.", "In the 1980s people painted dwarfs on the walls. Laughter was their way of standing up to the authorities. In 1987 a whole crowd in orange hats came out onto Świdnicka Street."], p: [["Mostek nad dachami", "The bridge above the roofs"], ["Między dwiema wieżami, 45 metrów nad ziemią, wisi mały mostek. Podobno widać na nim czasem panny, które całe życie wolały tańczyć niż zajmować się domem. Teraz mają tam wspólny bal, tylko trochę wysoko.", "A small bridge hangs between two towers, 45 metres above the ground. They say you can sometimes see young ladies there who always preferred dancing to housework. Now they hold their ball together, only rather high up."]], c: ["Krasnale z brązu stoją dziś w całym mieście. Najłatwiej wypatrzyć je tuż nad ziemią, więc dzieci zwykle wygrywają.", "Bronze dwarfs now stand all over the city. They are easiest to spot close to the ground, so children usually win."], q: [["Ile schodów prowadzi na mostek?", "247."], ["How many steps lead to the bridge?", "247."]], g: ["Odra dzieli się tu na odnogi. Wrocław leży na 12 wyspach i ma ponad sto mostów.", "The Oder splits into branches here. Wrocław lies on 12 islands and has more than a hundred bridges."], s: ["https://www.wroclaw.pl/dla-mieszkanca/najciekawsze-wroclawskie-legendy", "https://dzieje.pl/artykuly-historyczne/kryptonim-krasnoludek"] },
  lodz: { h: ["Prawa miejskie Łódź dostała w 1423 roku od Władysława Jagiełły. Przez 400 lat była malutka. W XIX wieku powstały tu wielkie fabryki tkanin i miasto urosło w oczach.", "Łódź received town rights from Władysław Jagiełło in 1423. For 400 years it was tiny. In the 19th century huge textile mills were built and the town shot up."], p: [["Janusz i jego łódka", "Janusz and his boat"], ["Dawno temu Janusz płynął łódką przez bagna i strumyki. W końcu łódka utknęła na płyciźnie. Wyciągnął ją na brzeg, rozejrzał się i został. A miasto nazwano Łódź.", "Long ago Janusz was sailing his little boat through marshes and streams. At last it got stuck in the shallows. He pulled it ashore, looked around and stayed. And the town was named Łódź, which means “boat”."]], c: ["W herbie jest złota łódź na czerwonym tle, choć miasto nie leży nad żadną dużą rzeką.", "The coat of arms shows a golden boat on red, although the city is not on any big river."], q: [["Jak nazywa się rzeczka, która dała się schować pod ulicami?", "Łódka."], ["What is the name of the little river hidden under the streets?", "Łódka, “little boat”."]], g: ["Miejskie rzeczki napędzały kiedyś młyny i fabryki. Potem w centrum schowano je w podziemne kanały.", "The city’s small rivers once powered mills and factories. Later, in the centre, they were hidden in underground channels."], s: ["https://www.inyourpocket.com/lodz/Say-My-Name,-Say-My-Name_73109f", "https://dzieje.pl/node/104384"] },
  katowice: { h: ["Katowice są młode, prawa miejskie mają od 1865 roku. Urosły dzięki węglowi, hutom i kolei.", "Katowice is a young city with town rights since 1865. It grew thanks to coal, ironworks and the railway."], p: [["Skarbnik", "Skarbnik, the Mine Keeper"], ["Pod ziemią mieszka Skarbnik, duch kopalni. Pilnuje skarbów i nie lubi krzyku ani gwizdania. Uczciwych górników ostrzega przed niebezpieczeństwem i pokazuje im drogę. A komu pomoże, ten powinien kiedyś pomóc komuś innemu.", "Skarbnik, the spirit of the mine, lives underground. He guards its treasures and dislikes shouting and whistling. He warns honest miners of danger and shows them the way. And whoever he helps should one day help someone else."]], c: ["Nikiszowiec to osiedle z czerwonej cegły dla rodzin górników. Domy tworzą zamknięte podwórka, a okna mają czerwone ramy.", "Nikiszowiec is a red-brick estate built for miners’ families. The houses form closed courtyards and the windows have red frames."], q: [["Czego Skarbnik nie lubi pod ziemią?", "Krzyku i gwizdania."], ["What does Skarbnik dislike underground?", "Shouting and whistling."]], g: ["Pod miastem leżą pokłady węgla, zostały po pradawnych, bagnistych lasach. Środkiem płynie rzeka Rawa, częściowo ukryta pod ziemią.", "Coal lies under the city, left by ancient swamp forests. The river Rawa runs through the middle, partly hidden underground."], s: ["https://katowice.eu/en/katowice-city/history", "https://dzieje.pl/dziedzictwo-kulturowe/barborka-na-320-metrach-pod-ziemia"] },
  szczecin: { h: ["Przez wieki rządzili tu książęta z rodu Gryfitów. Ich zamek stoi do dziś, a ród wygasł w 1637 roku.", "For centuries dukes of the Griffin family ruled here. Their castle still stands, and the family died out in 1637."], p: [["Klątwa Sydonii", "Sydonia’s curse"], ["Szlachcianka Sydonia kochała księcia, ale ich rozdzielono. Podobno z żalu przepowiedziała, że w ciągu 50 lat ród Gryfitów zniknie. Ród naprawdę wygasł. Historycy mówią, że to przypadek, a Sydonia była skrzywdzona, nie zła.", "The noblewoman Sydonia loved a duke, but they were kept apart. They say that in her sorrow she foretold the Griffin family would vanish within 50 years. It really did die out. Historians call it chance, and say Sydonia was wronged, not wicked."]], c: ["W herbie Szczecina jest głowa gryfa w koronie. Gryfy znajdziecie w mieście na wielu budynkach.", "Szczecin’s coat of arms shows a crowned griffin’s head. You will find griffins on many buildings."], q: [["Z jakich dwóch zwierząt składa się gryf?", "Z orła i lwa."], ["Which two animals make up a griffin?", "An eagle and a lion."]], g: ["Wielu myśli, że Szczecin leży nad morzem. A leży nad Odrą. Do otwartego Bałtyku statki płyną jeszcze przez Zalew Szczeciński.", "Many people think Szczecin is by the sea. In fact it is on the Oder. Ships still have to cross the Szczecin Lagoon to reach the open Baltic."], s: ["https://www.national-geographic.pl/ludzie/sydonia-von-borck-czarownica-czy-ofiara-szlachcianka-ktora-mogla-zmienic-historie/", "https://www.wikipedia.com/wiki/Coat_of_arms_of_Szczecin"] },
  bialystok: { h: ["W 1859 roku urodził się tu Ludwik Zamenhof. Na ulicach słyszał kilka języków naraz i widział, że ludzie się nie rozumieją. W 1887 roku ogłosił język dla wszystkich: esperanto.", "Ludwik Zamenhof was born here in 1859. He heard several languages in the streets and saw that people did not understand each other. In 1887 he published a language for everyone: Esperanto."], p: [["Biały stok", "The white stream"], ["Książę Gedymin polował w puszczy na tura. Zmęczony, usiadł nad strumieniem, a ktoś zawołał: „Jaki czysty, biały stok!”. Tak miało powstać miasto. Historycy kręcą głowami, ale opowieść została.", "Prince Gediminas was hunting aurochs in the forest. Tired, he sat down by a stream and someone cried: “What a clear, white stream!”. That is how the city is said to have begun. Historians shake their heads, but the story stayed."]], c: ["Słowo „esperanto” znaczy „ten, który ma nadzieję”. Tak Zamenhof podpisał swoją pierwszą książkę.", "The word “Esperanto” means “one who hopes”. That is how Zamenhof signed his first book."], q: [["Na jakie zwierzę polował Gedymin?", "Na tura, wielkiego dzikiego wołu. Tury już wyginęły."], ["Which animal was Gediminas hunting?", "An aurochs, a huge wild ox. They have died out."]], g: ["Przez miasto płynie rzeczka Biała. Tuż za miastem zaczyna się Puszcza Knyszyńska.", "The little river Biała flows through the city. The Knyszyn Forest begins just outside."], s: ["https://en.wikipedia.org/wiki/L._L._Zamenhof", "https://en.wikipedia.org/wiki/History_of_Bia%C5%82ystok", "https://www.national-geographic.pl/historia/gwara-podlaska-jest-wyrazistym-symbolem-tamtejszej-tozsamosci-kulturowej/"] },
  kielce: { h: ["Kielce przez wieki należały do biskupów krakowskich. Zostawili po sobie wielki pałac na wzgórzu, dziś muzeum.", "For centuries Kielce belonged to the bishops of Kraków. They left a grand palace on the hill, now a museum."], p: [["Kły w lesie", "Tusks in the forest"], ["Młody Mieszko, syn króla Bolesława Śmiałego, zgubił się w puszczy i osłabł. Uratowała go woda ze strumienia. Obok znalazł wielkie kły dzika. Na tym miejscu powstała osada, którą od kłów nazwano Kielce, a strumień dostał imię Silnica, bo wrócił mu siły.", "Young Mieszko, son of King Bolesław the Bold, got lost in the forest and grew weak. Water from a stream saved him. Nearby he found huge boar’s tusks. A settlement grew there, named Kielce after the tusks, and the stream was called Silnica, because it gave him back his strength."]], c: ["Dzik z legendy ma w Kielcach pomnik z brązu. Dzieci nazwały go Kiełek.", "The boar from the legend has a bronze statue in Kielce. Children named him Kiełek, “little tusk”."], q: [["Jak nazywa się rzeczka, która dodała sił Mieszkowi?", "Silnica."], ["Which stream gave Mieszko his strength back?", "Silnica."]], g: ["W Kielcach jest pięć rezerwatów przyrody, cztery z nich to skały. Na Kadzielni widać dno morza sprzed setek milionów lat.", "Kielce has five nature reserves and four of them are rocky. At Kadzielnia you can see a sea floor hundreds of millions of years old."], s: ["https://www.atlasobscura.com/places/kielce-boar-monument-poland", "https://zabytek.pl/en/obiekty/kielce-rezerwat-geologiczno-przyrodniczy"] },
  rzeszow: { h: ["Prawa miejskie nadał Rzeszowowi Kazimierz Wielki w 1354 roku. Kupcy potrzebowali miejsca na towary, więc od XIV do XVII wieku kopali piwnice pod rynkiem.", "Casimir the Great gave Rzeszów town rights in 1354. Merchants needed room for their goods, so from the 14th to the 17th century they dug cellars under the square."], p: [["Kim był Rzech?", "Who was Rzech?"], ["Mówi się, że pierwszy osiadł tu człowiek imieniem Rzech albo Rzesz. Jaki był? Nikt już nie pamięta. Zostało po nim samo imię, za to nosi je całe miasto.", "They say the first person to settle here was a man named Rzech or Rzesz. What was he like? Nobody remembers. Only his name is left, but a whole city carries it."]], c: ["Podziemna trasa ma prawie 400 metrów i około 40 pomieszczeń na trzech poziomach.", "The underground route is almost 400 metres long, with about 40 rooms on three levels."], q: [["Po co kupcom były piwnice?", "Żeby trzymać w nich towary."], ["Why did merchants need the cellars?", "To store their goods."]], g: ["Rzeszów leży nad Wisłokiem, tam gdzie kończą się równiny i zaczynają pogórza.", "Rzeszów lies on the Wisłok river, where the plains end and the foothills begin."], s: ["https://dzieje.pl/node/134917", "https://en.wikipedia.org/wiki/Rzesz%C3%B3w"] },
  olsztyn: { h: ["Na zamku w Olsztynie mieszkał i pracował Mikołaj Kopernik. Zarządzał stąd okolicą w latach 1516–1521. Na ścianie krużganka zachowała się jego tablica do obserwacji Słońca.", "Nicolaus Copernicus lived and worked in Olsztyn Castle. He managed the area from here between 1516 and 1521. His chart for observing the Sun survives on the cloister wall."], p: [["Łzy Ałny", "Ałna’s tears"], ["Dawno temu żył tu pruski wódz Dobrzyn. Gdy go zabrakło, jego żona Ałna płakała tak długo, że z łez powstała rzeka. Nazwano ją Łyna. Powiedzcie to na głos: Ałna i Łyna brzmią prawie tak samo.", "Long ago a Prussian chief named Dobrzyn lived here. When he was gone, his wife Ałna wept so long that her tears became a river. It was called Łyna. Say them aloud: Ałna and Łyna sound almost the same."]], c: ["Kopernik łapał słońce w lusterko. Odbity promyk wędrował po ścianie i pokazywał, kiedy dzień zrówna się z nocą.", "Copernicus caught the sun in a small mirror. The reflected spot moved along the wall and showed when day and night would be equal."], q: [["Ile jezior leży w granicach Olsztyna?", "Jedenaście."], ["How many lakes lie within Olsztyn?", "Eleven."]], g: ["Największe jezioro to Ukiel, zwane też Krzywym. Ma 412 hektarów i 43 metry głębokości.", "The largest lake is Ukiel, also called Krzywe, “crooked”. It covers 412 hectares and is 43 metres deep."], s: ["https://visit.olsztyn.eu/en/article/242/olsztyn-in-legends", "https://olsztyn.eu/en/nature/lakes.html"] },
  opole: { h: ["O Opolu pisano już około 846 roku. Z zamku książąt została tylko Wieża Piastowska, bo resztę rozebrano prawie sto lat temu.", "Opole was already mentioned around the year 846. Only the Piast Tower remains of the dukes’ castle. The rest was taken down almost a hundred years ago."], p: [["O, pole!", "Oh, a field!"], ["Książę zabłądził w ciemnym lesie. Błąkał się długo, aż nagle drzewa się skończyły. „O, pole!” zawołał z radości i kazał zbudować tu gród.", "A duke got lost in a dark forest. He wandered for a long time until the trees suddenly ended. “O, pole!”, “Oh, a field!”, he cried with joy and ordered a stronghold to be built there."]], c: ["Od 1963 roku w Opolu odbywa się festiwal polskiej piosenki, dlatego miasto nazywa się jej stolicą.", "Since 1963 Opole has hosted the festival of Polish song, so it is called the capital of Polish song."], q: [["Ile metrów ma Wieża Piastowska razem ze szpicem?", "42."], ["How tall is the Piast Tower with its spire?", "42 metres."]], g: ["Przez Opole płynie Odra. Kanał Młynówka to jej dawne koryto, a kamienice nad wodą nazwano Opolską Wenecją.", "The Oder flows through Opole. The Młynówka canal is its old bed, and the houses by the water are called Opole’s Venice."], s: ["https://instytutslaski.pl/wp-content/uploads/2024/10/Piastowskie-Opole.pdf", "https://dzieje.pl/node/15440"] },
  zielonagora: { h: ["Na wzgórzach wokół miasta od wieków uprawia się winorośl. Święto Winobrania ma ponad 150 lat i wypada we wrześniu.", "Grapevines have grown on the hills around the town for centuries. The Wine Fest is over 150 years old and takes place in September."], p: [["Skąd wzięły się winogrona?", "Where did the grapes come from?"], ["Bachus, wesoły bóg z greckich opowieści, zostawił na świecie czarodziejskie krople. Gdzie spadła kropla, tam wyrastała winorośl. Kilka spadło podobno na Zieloną Górę.", "Bacchus, the merry god of ancient tales, left magic drops across the world. Wherever a drop fell, a grapevine grew. A few are said to have landed on Zielona Góra."]], c: ["W zakamarkach miasta chowają się Bachusiki, małe figurki z brązu. Jest ich ponad 60.", "Little bronze Bacchus figures hide in corners of the town. There are more than 60 of them."], q: [["Ile Bachusików znajdziecie w jeden spacer?", "Na to pytanie odpowiecie tylko Wy. Zapiszcie swój wynik."], ["How many little Bacchuses can you find in one walk?", "Only you can answer that. Write down your score."]], g: ["Zielona Góra naprawdę leży wśród wzgórz, a wokół ma dużo lasów. Palmiarnia stoi na Winnym Wzgórzu.", "Zielona Góra means “Green Mountain”, and it really lies among hills with forests all around. The Palm House stands on Wine Hill."], s: ["https://visitzielonagora.pl/en/top10/bacchuses-route/", "https://dzieje.pl/rozmaitosci/winobranie-2019-swieto-zielonej-gory-i-wina"] },
  gorzow: { h: ["Miasto założono 2 lipca 1257 roku pod nazwą Landsberg. Dzisiejsza nazwa jest w użyciu od 1945 roku i przyjechała z nowymi mieszkańcami.", "The town was founded on 2 July 1257 as Landsberg. Today’s name has been used since 1945 and came with the new residents."], c: ["Na Starym Rynku stoi fontanna Pauckscha. To wierna kopia tej, która zniknęła w czasie wojny.", "The Pauckscha Fountain stands on the Old Market. It is a faithful copy of the one lost in the war."], q: [["Jaka rzeka płynie przez Gorzów?", "Warta."], ["Which river flows through Gorzów?", "The Warta."]], g: ["Do Warty wpada tu mała Kłodawka. Na północ od miasta zaczynają się wielkie lasy i jeziora.", "The little Kłodawka joins the Warta here. Great forests and lakes begin north of the town."], s: ["https://en.wikipedia.org/wiki/Gorz%C3%B3w_Wielkopolski", "https://www.national-geographic.pl/traveler/kierunki/gorzow-wielkopolski-szczyci-sie-dluga-historia-to-miasto-ma-do-zaoferowania-wiele-atrakcji/"] }
};
{
  const GW = {
    wlkp: [["pyry", ["ziemniaki", "potatoes"]], ["gzik", ["twarożek ze śmietaną", "cottage cheese with cream"]], ["tytka", ["papierowa torebka", "a paper bag"]], ["bimba", ["tramwaj", "a tram"]], ["szneka z glancem", ["drożdżówka z lukrem", "an iced bun"]], ["wuchta wiary", ["mnóstwo ludzi", "lots of people"]]],
    sl: [["bajtel", ["małe dziecko", "a small child"]], ["gryfny", ["ładny, fajny", "pretty, nice"]], ["gruba", ["kopalnia", "a coal mine"]], ["szola", ["winda w kopalni", "a mine lift"]], ["familok", ["dom z cegły dla wielu rodzin", "a brick house for many families"]], ["hasiok", ["śmietnik", "a rubbish bin"]]],
    podh: [["gazda", ["gospodarz", "the host, a farmer"]], ["ceper", ["ktoś z nizin, nie góral", "someone from the lowlands"]], ["watra", ["ognisko", "a bonfire"]], ["kierpce", ["skórzane buty górali", "highlanders’ leather shoes"]], ["smrek", ["świerk", "a spruce"]], ["pytać", ["prosić", "to ask for something"]]],
    lodz: [["krańcówka", ["pętla tramwajowa lub autobusowa", "a tram or bus terminus"]], ["migawka", ["bilet miesięczny", "a monthly ticket"]], ["angielka", ["długa bułka", "a long bread roll"]], ["żulik", ["ciemna bułka z rodzynkami", "a dark bun with raisins"]]],
    krak: [["na pole", ["na dwór", "outdoors"]], ["borówki", ["czarne jagody", "bilberries"]], ["weka", ["długa bułka", "a long bread roll"]], ["sznycel", ["kotlet mielony", "a minced cutlet"]]],
    rze: [["na pole", ["na dwór", "outdoors"]], ["borówki", ["czarne jagody", "bilberries"]]],
    kasz: [["Dzén dobri", ["Dzień dobry", "Good morning"]], ["Dobri wieczór", ["Dobry wieczór", "Good evening"]], ["Dobri noce", ["Dobranoc", "Good night"]], ["Dzãkùjã", ["Dziękuję", "Thank you"]]],
    kuj: [["jo", ["tak, zgoda", "yes, all right"]], ["jo!", ["ale super!", "wow!"]], ["jo?", ["naprawdę?", "really?"]]],
    waw: [["ferajna", ["zgrana paczka znajomych", "a close group of friends"]], ["na dwór", ["w Krakowie powiedzą „na pole”", "outdoors; in Kraków they say “na pole”"]]],
    bial: [["Daj dla mnie", ["Daj mi", "Give me"]], ["Powiedz dla mamy", ["Powiedz mamie", "Tell mum"]]],
    lub: [["brejdak", ["brat", "a brother"]], ["cebularz", ["placek z cebulą i makiem", "a flatbread with onion and poppy seeds"]]]
  };
  const GM = { poznan: "wlkp", katowice: "sl", opole: "sl", zakopane: "podh", lodz: "lodz", krakow: "krak", rzeszow: "rze", gdansk: "kasz", torun: "kuj", bydgoszcz: "kuj", kruszwica: "kuj", warszawa: "waw", bialystok: "bial", lublin: "lub", zamosc: "lub", tomaszow: "lub", hrubieszow: "lub", kazimierz: "lub" };
  const GZ = { kasz: ["Kaszubski to osobny język, nie gwara. Na Kaszubach uczy się go w szkołach.", "Kashubian is a language of its own, not a dialect. It is taught in schools in Kashubia."], kuj: ["Jedno słowo, a zależy, jak je powiecie. Spróbujcie na trzy sposoby!", "One word, and it all depends on how you say it. Try three ways!"], bial: ["W Białymstoku usłyszycie „dla” tam, gdzie reszta Polski go nie używa.", "In Białystok you will hear “dla” where the rest of Poland does not use it."] };
  const PR = [
    [["Dwaj wędrowcy", "Two walkers"], ["Dwaj wędrowcy szli tą samą drogą. Jeden biegł, żeby być pierwszy. Drugi przystawał przy każdej studni. Wieczorem spotkali się w gospodzie. Pierwszy powiedział: „Długa droga”. Drugi: „Szkoda, że taka krótka”.", "Two walkers took the same road. One ran to be first. The other stopped at every well. In the evening they met at the inn. “A long road”, said the first. “A pity it was so short”, said the second."]],
    [["Kamień na drodze", "The stone in the road"], ["Na środku drogi leżał kamień. Wszyscy go omijali i narzekali. Dziewczynka odturlała go na bok. Pod spodem nie było skarbu. Ale następnego dnia ktoś idący z ciężkim koszem uśmiechnął się i nawet nie wiedział do kogo.", "A stone lay in the middle of the road. Everyone went around it and grumbled. A little girl rolled it aside. There was no treasure underneath. But the next day someone with a heavy basket smiled, not even knowing at whom."]],
    [["Mapa dziadka", "Grandpa’s map"], ["Dziadek dał wnukom mapę z jednym pustym miejscem. „Tu nic nie ma?” spytały. „Tu jeszcze nie byliście” odpowiedział. Wieczorem narysowały tam most, psa i lody.", "Grandpa gave the children a map with one empty spot. “Is there nothing here?”, they asked. “You have not been there yet”, he said. That evening they drew a bridge, a dog and ice cream."]],
    [["Dzwonek przy plecaku", "The bell on the backpack"], ["Najmłodszy szedł najwolniej i miał przy plecaku dzwonek. Starsi chcieli iść szybciej, ale gdy dzwonek cichł, zawracali. Na szczyt weszli ostatni. Za to wszyscy razem.", "The youngest walked slowest and had a bell on the backpack. The older ones wanted to hurry, but when the bell went quiet they turned back. They were the last to reach the top. But they were all together."]]
  ];
  const $ = (i) => document.getElementById(i), P = window.PNW, esc = P.esc;
  const T = [{ t: "Opowieści", s: "Coś do poczytania w drodze albo przy kolacji.", h: "Historia", p: "Podanie", k: "Kościoły i świątynie", c: "Ciekawostka", g: "Geografia", w: "Jak tu mówią", m: "Przypowieść na drogę", q: "Pytanie dla Was", o: "Pokaż odpowiedź", n: "Podanie to opowieść, nie historia. Przypowieści napisaliśmy sami.", z: "Więcej do poczytania" }, { t: "Stories", s: "Something to read on the way or over supper.", h: "History", p: "Folk tale", k: "Churches and temples", c: "Did you know?", g: "Geography", w: "How people talk here", m: "A little parable for the road", q: "A question for you", o: "Show the answer", n: "A folk tale is a story, not history. We wrote the parables ourselves.", z: "Read more" }];
  const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "").split("/")[0];
  let bylo = "";
  window.OPOWIESCI = (cz) => {
    const c = P.S().miasto, n = +(P.S().lang === "en"), k = c + n + (cz || "");
    if (k === bylo) return;
    bylo = k;
    const o = OPOW[c], l = T[n], e = $("opo");
    if (!o) {
      e.innerHTML = "";
      return;
    }
    const sw = (window.SWIATYNIE || {})[c], gw = GM[c], pr = PR[Object.keys(OPOW).indexOf(c) % PR.length], b = (id, h, x) => '<details class="op"'.concat(id === "h" || id === "c" ? " open" : "", "><summary>").concat(h, "</summary>").concat(x, "</details>");
    const sK = cz === "cie" ? 1 : 0, hi = () => "".concat(b("h", l.h, "<p>".concat(esc(o.h[n]), "</p>"))).concat(o.p ? b("p", l.p + ": " + esc(o.p[0][n]), "<p>".concat(esc(o.p[1][n]), "</p>")) : "").concat(sw ? b("k", l.k + ": " + esc(sw[0][n]), "<p>".concat(esc(sw[1][n]), "</p>")) : ""), ci = () => "".concat(b("c", l.c, "<p>".concat(esc(o.c[n]), '</p><p class="opq"><b>').concat(l.q, ":</b> ").concat(esc(o.q[n][0]), '</p><button type="button" data-od>').concat(l.o, '</button><p class="opo2" role="status"></p>'))).concat(gw ? b("w", l.w, "<dl>".concat(GW[gw].map((w) => "<div><dt>".concat(esc(w[0]), "</dt><dd>").concat(esc(w[1][n]), "</dd></div>")).join(""), "</dl>").concat(GZ[gw] ? "<p>".concat(esc(GZ[gw][n]), "</p>") : "")) : "").concat(b("g", l.g, "<p>".concat(esc(o.g[n]), "</p>"))).concat(b("m", l.m + ": " + esc(pr[0][n]), "<p>".concat(esc(pr[1][n]), "</p>")));
    e.innerHTML = '<div class="wrap"><h2>'.concat(sK ? n ? "Did you know?" : "Ciekawostki" : n ? "History" : "Historia", '</h2><p class="sn">').concat(l.s, "</p>").concat(sK ? ci() : hi()).concat(window.SKOKI ? SKOKI.dalej([sK ? ["o", "op", ["Historia miasta", "History of the town"]] : ["o", "cie", ["Ciekawostki", "Fun facts"]], ["o", "zam", ["Zamki w okolicy", "Castles nearby"]], ["o", "pal", ["Pałace i dwory w okolicy", "Palaces and manors nearby"]], ["o", "lis", ["Co tu zobaczyć", "What to see here"]], ["z", "pot", ["Czego tu spróbować", "What to taste here"]]]) : "", '<p class="sn">').concat(l.n, '</p><p class="sn">').concat(l.z, ": ").concat(o.s.concat(sw ? [sw[2]] : []).map((u) => '<a target="_blank" rel="noopener" href="'.concat(esc(u), '">').concat(esc(host(u)), "</a>")).join(", "), "</p></div>");
    e.onclick = (v) => {
      const x = v.target.closest("[data-od]");
      if (x) {
        x.nextElementSibling.textContent = o.q[n][1];
        x.hidden = true;
      }
    };
  };
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en");
  const T = [
    { h: "Spacery po okolicy", s: "Pętle wracają tam, skąd ruszacie. Długość liczona po prawdziwych drogach.", t: [["Na małe nóżki", "Krótko i z przystankami."], ["Dłuższy spacer", "Na spokojne pół dnia."], ["Rowerem", "Po miejscach dalej od centrum."]], km: (k, c) => "".concat(k, " km, około ").concat(c, " samej drogi"), od: "Start i koniec", b: "Zrób z tego przepis na dzień", m: "Trasa w Mapy.com", g: "Trasa w Google Maps", ok: (a, b) => "W planie są ".concat(a, " z ").concat(b, " miejsc tego spaceru. Resztę dnia dobraliśmy do nich."), nie: "Tego dnia nic z tej trasy nie zmieściło się w planie.", p: "Zobacz plan", u: "Tych tras nikt od nas jeszcze nie przeszedł. Nie wiemy, czy wszędzie wjedzie wózek i czy drogi są spokojne dla rowerów.", sz: "Znakowane szlaki", sd: "Otworzą się w Mapy.com, bo mają bardzo dobrą mapę turystyczną: kolory szlaków, ścieżki rowerowe i wysokości. Potrzebny jest internet.", cz: "Szlaki wokół: ", zi: "Mapa zimowa, trasy narciarskie", kz: "Zadanie:", ko: ["Policzcie po drodze pięć różnych drzew.", "Każdy prowadzi jeden odcinek i mówi, co widzi.", "Na każdym postoju kto inny opowiada jedną historię."] },
    { h: "Walks nearby", s: "The loops end where they start. Distances follow real paths.", t: [["For little legs", "Short, with stops."], ["A longer walk", "For a relaxed half day."], ["By bike", "To places further from the centre."]], km: (k, c) => "".concat(k, " km, about ").concat(c, " of moving"), od: "Start and finish", b: "Turn it into a day recipe", m: "Route in Mapy.com", g: "Route in Google Maps", ok: (a, b) => "".concat(a, " of the ").concat(b, " places on this walk are in your plan. The rest of the day is matched to them."), nie: "Nothing from this route fitted into the plan for this day.", p: "See the plan", u: "None of us has done these routes yet. We do not know if a pram fits everywhere or if the roads are calm enough for bikes.", sz: "Marked trails", sd: "They open in Mapy.com, which has a very good outdoor map: trail colours, cycle paths and elevation. You need the internet.", cz: "Trails around: ", zi: "Winter map, ski trails", kz: "Your task:", ko: ["Count five different trees on the way.", "Everyone leads one stretch and says what they see.", "At every stop someone else tells a story."] }
  ];
  const licz = () => {
    const C = P.C(), M = C.miejsca, s = C.start, pt = (i) => M[i] && M[i].pt || i, d = (a, b) => {
      a = pt(a);
      b = pt(b);
      if (a === b) return 0;
      const g2 = C.G[a + "-" + b] || C.G[b + "-" + a];
      return g2 ? g2[0] : 1e9;
    }, g = (q) => q.g || [];
    const K = Object.keys(M).filter((i) => {
      const q = M[i];
      return i !== s && i[0] !== "@" && !q.mapa && !q.kosc && !q.fix && q.k !== "z" && C.P[pt(i)] && d(s, i) < 1e8 && d(s, i) > 0 && !/dworzec|^stacja chełm|cmentarz|gokart|lodowisk|^kino |pływalnia|^aqua/i.test(q.n[0]);
    });
    const wag = (i) => {
      const q = M[i];
      return (q.out ? 3 : 0.6) + (g(q).some((x) => x === "green" || x === "water") ? 2 : 0) + (g(q).indexOf("kids") >= 0 ? 2 : 0) + (g(q).some((x) => x === "old" || x === "view") ? 1 : 0);
    }, uz = {};
    return [[2600, 4, 700, 0], [6500, 6, 2600, 0], [19e3, 6, 7e3, 1500]].map(([lim, n, mi, od], nr) => {
      const o = [s, s];
      let L = 0;
      while (o.length - 2 < n) {
        let b = null;
        K.forEach((i) => {
          if (uz[i] || o.indexOf(i) >= 0 || d(s, i) < od) return;
          for (let k = 1; k < o.length; k++) {
            const x = d(o[k - 1], i) + d(i, o[k]) - (o[k - 1] === o[k] ? 0 : d(o[k - 1], o[k]));
            if (L + x > lim) continue;
            const w = wag(i) / (x + 250);
            if (!b || w > b[0]) b = [w, i, k, x];
          }
        });
        if (!b) break;
        o.splice(b[2], 0, b[1]);
        L += b[3];
      }
      if (o.length < 4 || L < mi) return null;
      o.slice(1, -1).forEach((i) => uz[i] = 1);
      return { nr, m: L, o: o.slice(1, -1), s };
    }).filter(Boolean);
  };
  let kom = "", R = [], jest = 0;
  window.SPACERY = () => {
    const l = T[en()], n = en(), C = P.C(), M = C.miejsca, e = P.esc;
    R = licz();
    const ko = (i) => {
      const a = C.P[M[i].pt || i];
      return [(C.baza[0] + a[0] / 1e5).toFixed(5), (C.baza[1] + a[1] / 1e5).toFixed(5)];
    }, cz = (m, v) => {
      const x = Math.max(10, Math.round(m / 1e3 / v * 12) * 5), h = Math.floor(x / 60), r = x % 60;
      return (h ? h + " h " : "") + (r || !h ? r + " min" : "");
    };
    const zim = +P.S().date.slice(5, 7), mapa = (x, z, s) => "https://mapy.com/fnc/v1/showmap?mapset=".concat(s || "outdoor", "&center=").concat(x[0], ",").concat(x[1], "&zoom=").concat(z);
    const Z = Object.keys(M).filter((i) => {
      const q = M[i];
      return i[0] !== "@" && !q.mapa && q.k !== "z" && (q.g || []).some((x) => x === "green" || x === "water") && (q.g || []).indexOf("pool") < 0 && C.P[q.pt || i];
    }).sort((a, b) => M[b].pr % 9 - M[a].pr % 9).slice(0, 4);
    return '<div class="wrap"><p id="lim" role="status">'.concat(kom, "</p>").concat(kom && jest ? '<button type="button" data-pl class="liw">'.concat(l.p, "</button>") : "").concat(R.length ? "<h2>".concat(l.h, '</h2><p class="sn">').concat(l.s, "</p><ul>").concat(R.map((r, k) => {
      const x = [r.s].concat(r.o, [r.s]).map(ko), a = x.slice(1, -1), row = r.nr === 2, v = [2.8, 3.8, 12][r.nr];
      return '<li class="spa"><h3>'.concat(l.t[r.nr][0], "</h3><p>").concat(l.t[r.nr][1], " <b>").concat(l.km((r.m / 1e3).toFixed(1).replace(".", n ? "." : ","), cz(r.m, v)), "</b></p><ol>").concat(r.o.map((i) => "<li>".concat(e(M[i].n[n]), "</li>")).join(""), '</ol><p class="sn">').concat(l.od, ": ").concat(e(M[r.s].n[n]), '</p><p class="spz"><b>').concat(l.kz, "</b> ").concat(l.ko[r.nr], '</p><div class="lib"><button type="button" data-sp="').concat(k, '">').concat(l.b, '</button><a target="_blank" rel="noopener" href="https://mapy.com/fnc/v1/route?mapset=outdoor&start=').concat(x[0], "&end=").concat(x[0], "&routeType=").concat(row ? "bike_road" : "foot_hiking", "&waypoints=").concat(a.join(";"), '">').concat(l.m, '</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&origin=').concat(x[0][1], ",").concat(x[0][0], "&destination=").concat(x[0][1], ",").concat(x[0][0], "&travelmode=").concat(row ? "bicycling" : "walking", "&waypoints=").concat(a.map((q) => q[1] + "," + q[0]).join("%7C"), '">').concat(l.g, "</a></div></li>");
    }).join(""), '</ul><p class="sn">').concat(l.u, "</p>") : "", '\n<h2 class="szh">').concat(l.sz, '</h2><p class="sn">').concat(l.sd, '</p><div class="szl"><a target="_blank" rel="noopener" href="').concat(mapa([C.lon, C.lat], 12), '">').concat(l.cz).concat(e(C.nazwa[n]), "</a>").concat(Z.map((i) => '<a target="_blank" rel="noopener" href="'.concat(mapa(ko(i), 14), '">').concat(l.cz).concat(e(M[i].n[n]), "</a>")).join("")).concat(zim < 4 || zim > 11 ? '<a target="_blank" rel="noopener" href="'.concat(mapa([C.lon, C.lat], 12, "winter"), '">').concat(l.zi, "</a>") : "", '</div><p class="att">© OpenStreetMap contributors</p></div>');
  };
  SPACERY.wez = (k) => {
    const r = R[k];
    if (r) DZIEN.start({ jak: r.nr === 2 ? "rower" : "pieszo", start: r.s, rain: false }, r.o);
  };
  SPACERY.czysc = () => {
    kom = "";
  };
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en"), D = {}, CZ = {}, $ = (i) => document.getElementById(i);
  const ZR = { lublin: ["ZTM Lublin", "https://mkuran.pl/gtfs/"], torun: ["MZK Toruń", "https://mkuran.pl/gtfs/"], bydgoszcz: ["ZDMiKP Bydgoszcz", "https://mkuran.pl/gtfs/"], rzeszow: ["Gmina Miasto Rzeszów", "https://otwartedane.erzeszow.pl/"], kielce: ["ZTM Kielce", "https://mkuran.pl/gtfs/"], warszawa: ["ZTM Warszawa, Mikołaj Kuranowski", "https://www.ztm.waw.pl/"], krakow: ["ZTP Kraków", "https://gtfs.ztp.krakow.pl/"], szczecin: ["ZDiTM Szczecin", "https://www.zditm.szczecin.pl/"], gdansk: ["ZTM Gdańsk", "https://ckan.multimediagdansk.pl/"], bialystok: ["Białostocka Komunikacja Miejska", "https://komunikacja.bialystok.pl/"] };
  const WSP = { swidnik: "lublin" }, KTO = (c) => WSP[c] || c;
  const T = [
    { ty: { t: "Tramwaj", m: "Metro", k: "Kolej", b: "Autobus" }, idz: (m, p) => "Idź około ".concat(m, " min na przystanek ").concat(p, "."), tu: (p) => "Wsiądź na przystanku ".concat(p, "."), jedz: (t2, l, p, m) => "<b>".concat(t2, " ").concat(l, "</b> do przystanku ").concat(p, ", około ").concat(m, " min."), prz: "Potem przesiadka.", ko: (m) => "Stamtąd około ".concat(m, " min pieszo."), razem: (m) => "Razem około ".concat(m, " min z czekaniem."), co: (m) => "Kursuje mniej więcej co ".concat(m, " min"), il: (n) => "Tego dnia ".concat(n === 1 ? "jest 1 kurs" : n < 5 ? "są ".concat(n, " kursy") : "jest około ".concat(n, " kursów")), ost: (h) => ", ostatni około ".concat(h, "."), blisko: (m) => "To blisko: około ".concat(m, " min pieszo."), pies: (m) => "Najprościej pieszo, około ".concat(m, " min. Komunikacją miejską nie będzie szybciej."), nic: "W rozkładzie miejskim nie widzimy tu dobrego połączenia. Sprawdź w Google Maps, może jedzie autobus innego przewoźnika.", brak: "Nie mamy tu otwartego rozkładu miejskiego. Połączenie pokaże Google Maps.", czek: "Sprawdzamy rozkład…", bl: "Rozkład się nie wczytał. Potrzebny jest internet.", zr: (z, d) => "Rozkład miejski: ".concat(z, ", stan na ").concat(d, ". Czasy są przybliżone, przed wyjściem sprawdź godzinę odjazdu."), ph: "Pociągiem do innego miasta", ps: "Bezpośrednie pociągi w wybrany dzień.", pn: (n) => n === 1 ? "1 pociąg" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? n + " pociągi" : n + " pociągów", pc: (h, m) => "najszybszy ".concat(h ? h + " godz. " : "").concat(m ? m + " min" : ""), pst: (a, b) => "".concat(a, " – ").concat(b), pg: "Godziny i bilety: Portal Pasażera", pz: (d) => "Pociągi: dane PKP Polskie Linie Kolejowe, opracowanie Mikołaj Kuranowski, stan na ".concat(d, "."), pb: "Nie widzimy stąd bezpośrednich pociągów do miast z naszej listy." },
    { ty: { t: "Tram", m: "Metro", k: "Train", b: "Bus" }, idz: (m, p) => "Walk about ".concat(m, " min to the ").concat(p, " stop."), tu: (p) => "Get on at the ".concat(p, " stop."), jedz: (t2, l, p, m) => "<b>".concat(t2, " ").concat(l, "</b> to the ").concat(p, " stop, about ").concat(m, " min."), prz: "Then change.", ko: (m) => "From there about ".concat(m, " min on foot."), razem: (m) => "About ".concat(m, " min in total, waiting included."), co: (m) => "Runs roughly every ".concat(m, " min"), il: (n) => "".concat(n === 1 ? "1 service" : "About " + n + " services", " that day"), ost: (h) => ", the last one around ".concat(h, "."), blisko: (m) => "It is close: about ".concat(m, " min on foot."), pies: (m) => "Walking is simplest, about ".concat(m, " min. City transport will not be faster."), nic: "We see no good connection in the city timetable. Try Google Maps, another operator may run there.", brak: "There is no open city timetable here. Google Maps will show the connection.", czek: "Checking the timetable…", bl: "The timetable did not load. You need an internet connection.", zr: (z, d) => "City timetable: ".concat(z, ", as of ").concat(d, ". Times are approximate, check the departure time before you leave."), ph: "By train to another city", ps: "Direct trains on the chosen day.", pn: (n) => n === 1 ? "1 train" : n + " trains", pc: (h, m) => "fastest ".concat(h ? h + " h " : "").concat(m ? m + " min" : ""), pst: (a, b) => "".concat(a, " – ").concat(b), pg: "Times and tickets: Portal Pasażera", pz: (d) => "Trains: data from PKP Polskie Linie Kolejowe, prepared by Mikołaj Kuranowski, as of ".concat(d, "."), pb: "We see no direct trains from here to the cities on our list." }
  ];
  const t = () => T[en()], wez = (c) => D[c] ? Promise.resolve(D[c]) : CZ[c] || (CZ[c] = fetch("rozklady/" + c + ".json").then((r) => {
    if (!r.ok) throw 0;
    return r.json();
  }).then((d) => {
    D[c] = d;
    return d;
  }).catch((e) => {
    delete CZ[c];
    throw e;
  }));
  const wielk = (y) => {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - c % 4) % 7, m = Math.floor((a + 11 * d + 22 * e) / 451), z = d + e - 7 * m + 114;
    return new Date(y, Math.floor(z / 31) - 1, z % 31 + 1, 12);
  };
  const dzien = (s) => {
    const d = /* @__PURE__ */ new Date(s + "T12:00"), md = s.slice(5), w = wielk(d.getFullYear()), r = Math.round((d - w) / 864e5);
    return d.getDay() === 0 || ["01-01", "01-06", "05-01", "05-03", "08-15", "11-01", "11-11", "12-24", "12-25", "12-26"].indexOf(md) >= 0 || r === 1 || r === 60 ? 2 : d.getDay() === 6 ? 1 : 0;
  };
  const pie = (a, b) => Math.hypot((a[0] - b[0]) * Math.cos(a[1] * Math.PI / 180), a[1] - b[1]) * 111300 * 1.25 / 75, godz = (m) => {
    m = Math.floor(m / 5) * 5 % 1440;
    return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  };
  const co = (k) => k[0] > 1 ? (k[2] - k[1]) / (k[0] - 1) : 1e3, czeka = (k) => Math.min(25, co(k) / 2);
  const trasa = (R, a, b, dz) => {
    const S = R.s, A = S.map((s) => pie(a, [s[1], s[2]])), B = S.map((s) => pie(b, [s[1], s[2]])), L = R.l.filter((l) => {
      const k = l[4][dz];
      return k && k[1] < 1230 && k[2] > 540;
    }), MA = 13;
    let naj = null;
    const pr = pie(a, b);
    if (pr <= 16) return { p: Math.max(1, Math.round(pr)) };
    const jazda = (zrob, Z, kara) => L.forEach((l) => {
      const q = l[2], w = czeka(l[4][dz]);
      let m = 1e9, mi = -1, c = 0;
      for (let i = 0; i < q.length; i++) {
        c += l[3][i];
        if (mi >= 0) zrob(q[i], m + c, l, mi, i);
        const x = Z[q[i]];
        if (x < 1e8) {
          const v = x + w + kara - c;
          if (v < m) {
            m = v;
            mi = i;
          }
        }
      }
    });
    const Z1 = A.map((x) => x <= MA ? x : 1e9), K = S.map(() => null);
    jazda((s, v, l, i, j) => {
      if (!K[s] || v < K[s].v) K[s] = { v, l, i, j };
    }, Z1, 0);
    const kon = (v, O) => {
      if (!naj || v < naj.v) naj = { v, O };
    };
    K.forEach((k, s) => {
      if (k && B[s] <= MA) kon(k.v + B[s], [k]);
    });
    jazda((s, v, l, i, j) => {
      if (B[s] <= MA) {
        const p = K[l[2][i]];
        if (p && p.l[0] !== l[0]) kon(v + B[s] + 8, [p, { l, i, j }]);
      }
    }, K.map((k) => k ? k.v : 1e9), 3);
    if (naj && naj.v > pr * 0.95 && pr <= 60 || !naj && pr <= 45) return { s: Math.round(pr / 5) * 5 };
    if (!naj || naj.v > 150) return null;
    const o = naj.O.map((k) => {
      let m = 0;
      for (let x = k.i + 1; x <= k.j; x++) m += k.l[3][x];
      let od = 0;
      for (let x = 0; x <= k.i; x++) od += k.l[3][x];
      return { ost: k.l[4][dz][2] + od, n: k.l[0], ty: k.l[1], od: k.l[2][k.i], do: k.l[2][k.j], m: Math.max(1, Math.round(m)), k: k.l[4][dz] };
    });
    return { o: o.map((x) => Object.assign(x, { odn: S[x.od][0], don: S[x.do][0] })), a: Math.round(A[o[0].od]), b: Math.round(B[o[o.length - 1].do]), r: Math.round(naj.v / 5) * 5 };
  };
  const opis = (R, a, b) => {
    const l = t(), e = P.esc, w = trasa(R, a, b, dzien(P.S().date));
    if (!w) return l.nic;
    if (w.p) return l.blisko(w.p);
    if (w.s) return l.pies(w.s);
    return w.o.map((x, i) => (i ? l.prz + " " : "") + (!i && w.a > 0 ? l.idz(w.a, e(x.odn)) : l.tu(e(x.odn))) + " " + l.jedz(l.ty[x.ty], e(x.n), e(x.don), x.m) + " " + (x.k[0] < 8 ? l.il(x.k[0]) : l.co(Math.max(5, Math.round(co(x.k) / 5) * 5))) + l.ost(godz(x.ost))).join(" ") + (w.b > 0 ? " " + l.ko(w.b) : "") + " " + l.razem(w.r);
  };
  const data = (d) => d.split("-").reverse().join(".");
  const pociag = (ot) => {
    const l = t(), c = P.S().miasto, R = D.pociagi, e = P.esc;
    if (!R) return "";
    const L = R.p[c], dz = dzien(P.S().date);
    const q = L ? Object.keys(L).filter((m) => MIASTA[m] && L[m][dz]).sort((a, b) => L[a][3] - L[b][3]) : [];
    return '<details class="roz"'.concat(ot ? " open" : "", "><summary>").concat(l.ph, '</summary><p class="sn">').concat(q.length ? l.ps : l.pb, "</p>").concat(q.length ? '<ul class="rop">'.concat(q.map((m) => {
      const x = L[m];
      return "<li><b>".concat(e(MIASTA[m].nazwa[en()]), "</b> ").concat(l.pn(x[dz]), ", ").concat(l.pc(Math.floor(x[3] / 60), x[3] % 60), "<br><small>").concat(e(l.pst(x[4], x[5])), ". ").concat(e(x[6].join(", ")), "</small></li>");
    }).join(""), "</ul>") : "", '<p><a target="_blank" rel="noopener" href="https://portalpasazera.pl/">').concat(l.pg, '</a></p><p class="sn">').concat(l.pz(data(R.d0 || R.d)), "</p></details>");
  };
  window.ROZ = { wypel: () => {
    const M = document.querySelectorAll("#lis [data-dk]"), pz = $("rozp"), l = t(), c = P.S().miasto, k = KTO(c), zr = $("rozz");
    if (pz) {
      const w2 = () => {
        const x = $("rozp");
        if (x && !x.firstChild) x.innerHTML = pociag();
      };
      if (D.pociagi) w2();
      else wez("pociagi").then(w2, () => {
      });
    }
    if (!M.length) return;
    const w = (R) => {
      if (P.S().miasto !== c) return;
      document.querySelectorAll("#lis [data-dk]").forEach((x) => {
        const q = x.dataset.dk.split(",").map(Number);
        x.innerHTML = R ? opis(R, [q[0], q[1]], [q[2], q[3]]) : l.brak;
      });
      const z = $("rozz");
      if (z && R) z.innerHTML = l.zr('<a target="_blank" rel="noopener" href="'.concat(ZR[k][1], '">').concat(P.esc(ZR[k][0]), "</a>"), data(R.d0 || R.d));
    };
    if (!ZR[k]) return w(null);
    if (D[k]) return w(D[k]);
    M.forEach((x) => {
      x.textContent = l.czek;
    });
    wez(k).then(w, () => document.querySelectorAll("#lis [data-dk]").forEach((x) => {
      x.textContent = l.bl;
    }));
  }, trasa, dzien, wez, pociag, zrodlo: (c) => ZR[KTO(c)] && ZR[KTO(c)][0], blad: () => t().bl };
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en"), $ = (i) => document.getElementById(i);
  const T = [
    { h: "Dojazd", s: "Wybierz, czym ruszasz. Podpowiemy, na co uważać i jak daleko warto się wybrać.", j: { pieszo: "Pieszo", rower: "Rowerem", auto: "Autem", bus: "Komunikacją", kolej: "Pociągiem" }, o: { pieszo: ["Do 5 km w jedną stronę", "Godzina marszu to około 4,5 km. Z małymi dziećmi licz połowę.", "Na dłuższy spacer weź wodę, a po zmroku coś odblaskowego."], rower: ["Do 25 km na spokojny dzień", "Rodzinnym tempem jedzie się około 11 km na godzinę.", "Sprawdź światła i hamulce. Na trasach pomaga szlak Green Velo."], auto: ["Do 60 km, żeby więcej zwiedzać niż jechać", "Dolicz kilka minut na parkowanie przy każdym miejscu.", "Prowadzi osoba, która nie piła alkoholu."], bus: ["W mieście i tuż za nim", "W niedziele i święta kursów jest mniej.", "Zanim ruszysz, sprawdź ostatni kurs powrotny."] }, los: "Losuj trasę", got: "Zobacz gotowe trasy", mam: (z) => "Mamy tu rozkład miejski: ".concat(z, ". Po wylosowaniu trasy przy każdym miejscu zobaczysz linię, przystanki, częstość i ostatni kurs."), nie: "Rozkładu miejskiego dla tego miasta jeszcze nie mamy. Przy każdym miejscu będzie link do Google Maps z godzinami.", uw: "Na co uważać" },
    { h: "Getting there", s: "Choose how you travel. We will tell you what to watch for and how far makes sense.", j: { pieszo: "On foot", rower: "By bike", auto: "By car", bus: "By public transport", kolej: "By train" }, o: { pieszo: ["Up to 5 km one way", "An hour of walking is about 4.5 km. With small children count half of that.", "Take water for a longer walk and something reflective after dark."], rower: ["Up to 25 km for an easy day", "At a family pace you ride about 11 km an hour.", "Check your lights and brakes. The Green Velo trail helps on many routes."], auto: ["Up to 60 km, so you see more than you drive", "Allow a few minutes for parking at each place.", "The driver should not have drunk any alcohol."], bus: ["In the city and just outside it", "There are fewer services on Sundays and public holidays.", "Before you go, check the last service back."] }, los: "Draw a route", got: "See the ready routes", mam: (z) => "We have the city timetable here: ".concat(z, ". Once you draw a route, each place shows the line, stops, frequency and last service."), nie: "We do not have a city timetable for this place yet. Each place will link to Google Maps for departure times.", uw: "Good to know" }
  ];
  let j = "pieszo";
  window.DOJAZD = () => {
    const l = T[en()], o = l.o[j], z = ROZ.zrodlo(P.S().miasto), g = PRZEPISY.some((r) => r.m === P.S().miasto && r.j.indexOf(j) >= 0);
    return '<div class="wrap lot"><h2 class="lih">'.concat(l.h, '</h2><p class="sn">').concat(l.s, '</p><div class="lif">').concat(Object.keys(l.j).map((x) => '<button type="button" data-dj="'.concat(x, '" aria-pressed="').concat(x === j, '">').concat(l.j[x], "</button>")).join(""), "</div>").concat(j === "kolej" ? '<div id="djk"></div>' : '<p class="lwy">'.concat(o[0], "</p><p>").concat(o[1], "</p>").concat(j === "bus" ? "<p>".concat(z ? l.mam(P.esc(z)) : l.nie, "</p>") : "", '<div class="lra"><h3>').concat(l.uw, "</h3><p>").concat(o[2], '</p></div><button type="button" class="lob" data-dj="los">').concat(l.los, "</button>").concat(g ? '<button type="button" class="liw" data-dj="got">'.concat(l.got, "</button>") : ""), "</div>");
  };
  const kolej = () => {
    if (j !== "kolej") return;
    const w = () => {
      const x = $("djk");
      if (x) x.innerHTML = ROZ.pociag(1);
    };
    if ($("djk")) ROZ.wez("pociagi").then(w, () => {
      const x = $("djk");
      if (x) x.textContent = ROZ.blad();
    });
  };
  DOJAZD.klik = (b, rys) => {
    const d = b.dataset.dj;
    if (d === "los") {
      const q = j;
      IDZ("r", "los");
      const x2 = $("lis").querySelector('[data-lo="j'.concat(q, '"]'));
      if (x2) x2.click();
      return;
    }
    if (d === "got") {
      IDZ("r", "got");
      return;
    }
    j = d;
    rys();
    kolej();
    const x = $("lis").querySelector('[data-dj="'.concat(j, '"]'));
    if (x) x.focus({ preventScroll: true });
  };
  DOJAZD.czysc = () => {
    setTimeout(kolej, 0);
  };
  DOJAZD.po = kolej;
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en");
  window.KRAINY = {
    miasta: ["swidnik", "leczna", "krasnystaw", "chelm", "lublin", "zamosc", "tomaszow", "hrubieszow", "kazimierz", "bialapodlaska", "bilgoraj", "janowlubelski", "krasnik", "lubartow", "lukow", "opolelubelskie", "parczew", "pulawy", "radzyn", "deblin", "wlodawa"],
    kol: ["#8fbf6a", "#2f8f5b", "#d9b45a", "#c98f5e", "#5fa9b8", "#b9c56b", "#6f8fc4"],
    o: {
      "Wyżyna Lubelska": ["Lublin Upland", "Lessowe wąwozy, wapienne wzgórza i stare miasta: Lublin, Kazimierz Dolny, Krasnystaw.", "Loess ravines, limestone hills and old towns: Lublin, Kazimierz Dolny and Krasnystaw."],
      "Roztocze": ["Roztocze", "Długi wał zalesionych wzgórz. Buki i jodły, szumy na Tanwi, Stawy Echo i drewniane cerkwie.", "A long ridge of wooded hills. Beech and fir, the Tanew rapids, the Echo Ponds and wooden Orthodox churches."],
      "Kotlina Sandomierska": ["Sandomierz Basin", "Piaski i wielkie lasy: Puszcza Solska koło Biłgoraja i Lasy Janowskie.", "Sands and vast woods: the Solska Forest near Biłgoraj and the Janów Forests."],
      "Wyżyna Wołyńska": ["Volhynian Upland", "Żyzna ziemia, łagodne garby i dolina Bugu. Hrubieszów, ślady Gotów i Grodów Czerwieńskich.", "Fertile land, gentle rises and the Bug valley. Hrubieszów, traces of the Goths and the Red Ruthenian strongholds."],
      "Polesie": ["Polesie", "Jeziora, torfowiska i kładki przez bagna. Tu leży Poleski Park Narodowy.", "Lakes, peat bogs and boardwalks across the marsh. Home of Polesie National Park."],
      "Południowe Podlasie": ["Southern Podlasie", "Równiny, lasy i spokojne rzeki na północy województwa. Biała Podlaska, Łuków, Radzyń Podlaski.", "Plains, woods and quiet rivers in the north of the province. Biała Podlaska, Łuków and Radzyń Podlaski."],
      "Dolina Środkowej Wisły": ["Middle Vistula Valley", "Szeroka rzeka i nadwiślańskie łąki koło Dęblina, gdzie Wieprz wpada do Wisły.", "A wide river and riverside meadows near Dęblin, where the Wieprz joins the Vistula."]
    }
  };
  const T = [{ h: "Krainy Lubelskiego", s: "Kraina nie pyta o granice powiatów. Wybierz jedną i zobacz, co łączy.", m: "Pokaż krainy na mapie", b: "Zobacz krainę" }, { h: "The regions of Lubelskie", s: "A natural region does not care about county borders. Pick one and see what it connects.", m: "Show the regions on the map", b: "See the region" }];
  window.KRAINYUI = () => {
    const l = T[en()], K = KRAINY.o;
    return '<div class="wrap"><h2 class="lih">'.concat(l.h, '</h2><p class="sn">').concat(l.s, '</p><button type="button" class="lob" data-kr="">').concat(l.m, "</button><ul>").concat(Object.keys(K).map((k, i) => '<li><h3><i class="krk" style="background:'.concat(KRAINY.kol[i], '"></i>').concat(en() ? K[k][0] : k, "</h3><p>").concat(K[k][1 + en()], '</p><div class="lib"><button type="button" data-kr="').concat(k, '">').concat(l.b, "</button></div></li>")).join(""), "</ul></div>");
  };
  KRAINYUI.start = () => {
  };
  KRAINYUI.klik = (b) => window.SWIATKRAINY(b.dataset.kr);
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en");
  const T = [
    { h: "Losuj swoją trasę", s: "Nie wiesz, dokąd ruszyć? Zdaj się na los. Wylosujemy kilka miejsc blisko siebie i ułożymy je po kolei.", ok: "Autobus, tramwaj, metro albo pociąg: co jeździ w okolicy.", dkt: "Tam", dkp: "Z powrotem", dkg: "Godziny odjazdu w Google Maps", dkr: "W niedziele i święta kursów jest mniej. Zanim ruszysz, sprawdź też ostatni kurs powrotny. Krótkie odcinki mapa może pokazać pieszo.", j: { pieszo: "Pieszo", rower: "Rowerem", auto: "Autem", bus: "Komunikacją" }, ja: "Zacznij tam, gdzie jestem", jt: "Start: tam, gdzie jesteś", js: "Szukamy, gdzie jesteś…", jz: "Telefon nie podał położenia. Losujemy od centrum.", jd: (n) => "Blisko Ciebie nie mamy jeszcze dość miejsc. Losujemy od centrum: ".concat(n, "."), jm: (n) => "Najbliżej Ciebie jest ".concat(n, ". Stamtąd bierzemy miejsca."), ja2: "To za daleko na taką trasę, więc losujemy autem.", l: "Losuj trasę", l2: "Losuj jeszcze raz", w: (n, k) => "Los wybrał ".concat(n === 1 ? "1 miejsce" : n + " miejsca", ", razem około ").concat(k, " km drogi."), st: "Start", p: "Zrób z tego przepis na dzień", zml: "Zmień losowanie", g: "Pokaż drogę w Google Maps", r: "Rysunek jest poglądowy. Dokładną drogę pokaże mapa.", nic: "Tu nie ma jeszcze dość miejsc na taką trasę. Wybierz szerszy zasięg albo inny sposób podróży.", zh: "Jak daleko?", zn: ["Blisko", "W sam raz", "Szeroko"], zk: (k) => "do ".concat(k, " km"), mh: "Połącz z…", ms: "Możesz wybrać jedną albo dwie rzeczy. Wpleciemy je w trasę.", m: { j: "Kajaki", k: "Konie", p: "Park linowy", w: "Basen", l: "Lodowisko", n: "Stok narciarski", s: "Sanki", b: "Biegówki" }, mz: (x) => "".concat(x, ": najbliższe miejsce jest dalej, więc wybraliśmy szerszy zasięg."), mu: "Przy tym zasięgu nie ma tego w pobliżu, więc odznaczyliśmy: ", mn: "Tych rzeczy nie da się połączyć w jedną trasę tej długości. Wybierz szerszy zasięg albo zostaw jedną.", str: "Strona", th: "Zanim ruszycie", tj: ["Znajdź wypożyczalnię, która obsługuje ten odcinek, i zapytaj o wolne kajaki i kamizelki w Waszych rozmiarach.", "Umów dokładne miejsce startu i to, kto odwiezie Was z mety z powrotem.", "Zapytaj o stan wody i powalone drzewa na trasie.", "Spakuj suche ubrania i worek na telefon."], tr: "Rowery zostają na starcie. Zapytaj, gdzie je bezpiecznie przypiąć.", ti: "Zadzwoń wcześniej i zapytaj o wolny termin, cenę i wiek dzieci.", sj: "Kajaki pływają zwykle od maja do września. Teraz potraktuj to jako pomysł na cieplejsze dni.", sp: "Parki linowe na dworze zwykle otwierają się wiosną. Sprawdź, czy ten działa teraz.", nz: "z mapy, zadzwoń przed wyjazdem", spl: (k, h) => "Spływ rzeką, około ".concat(k, " km i ").concat(h, " godz. na wodzie."), oty: "O tej trasie", nw: (x) => "Wypożyczalnia nad wodą: ".concat(x, ". Skąd rusza spływ, ustal przez telefon."), wrz: "Niebieska linia to spływ, niebieskie kółko to meta", u: "Przed wyjazdem sprawdź godziny otwarcia i pogodę.", plz: (a, b) => a === b ? "Cała trasa jest w planie dnia." : "W planie dnia jest ".concat(a, " z ").concat(b, " miejsc. Reszta nie mieści się w godzinach."), pk: "Zobacz plan" },
    { h: "Draw your own route", s: "Not sure where to go? Leave it to chance. We will draw a few places close to each other and put them in order.", ok: "Bus, tram, metro or train: whatever runs nearby.", dkt: "Going there", dkp: "Going back", dkg: "Departure times in Google Maps", dkr: "There are fewer services on Sundays and holidays. Check the last ride back before you set off. The map may suggest walking short stretches.", j: { pieszo: "On foot", rower: "By bike", auto: "By car", bus: "By public transport" }, ja: "Start where I am", jt: "Start: where you are", js: "Finding your location…", jz: "Your phone did not share a location. We will start from the centre.", jd: (n) => "We do not have enough places near you yet. Starting from the centre: ".concat(n, "."), jm: (n) => "The closest place we know is ".concat(n, ". We will pick from there."), ja2: "It is too far for this kind of trip, so we will draw a route by car.", l: "Draw a route", l2: "Draw again", w: (n, k) => "Chance picked ".concat(n === 1 ? "1 place" : n + " places", ", about ").concat(k, " km in total."), st: "Start", p: "Turn it into a day recipe", zml: "Change the draw", g: "Show the way in Google Maps", r: "The drawing is only a sketch. The map will show the exact way.", nic: "There are not enough places here for this kind of route yet. Pick a wider range or another way to travel.", zh: "How far?", zn: ["Close", "Just right", "Wide"], zk: (k) => "up to ".concat(k, " km"), mh: "Combine with…", ms: "Pick one or two. We will weave them into the route.", m: { j: "Kayaks", k: "Horses", p: "Rope park", w: "Swimming pool", l: "Ice rink", n: "Ski slope", s: "Sledging", b: "Cross-country skiing" }, mz: (x) => "".concat(x, ": the closest place is further away, so we chose a wider range."), mu: "Not available within this range, so we unticked: ", mn: "These cannot fit into one route of this length. Pick a wider range or keep just one.", str: "Website", th: "Before you set off", tj: ["Find a rental that covers this stretch and ask about free kayaks and life jackets in your sizes.", "Agree on the exact starting point and who will drive you back from the finish.", "Ask about the water level and fallen trees on the way.", "Pack dry clothes and a waterproof bag for your phone."], tr: "Your bikes stay at the start. Ask where you can lock them safely.", ti: "Call ahead and ask about free slots, prices and age limits for children.", sj: "Kayaks usually run from May to September. For now, treat this as an idea for warmer days.", sp: "Outdoor rope parks usually open in spring. Check whether this one is open now.", nz: "from the map, call before you go", spl: (k, h) => "River trip, about ".concat(k, " km and ").concat(h, " hours on the water."), oty: "About this route", nw: (x) => "Rental by the water: ".concat(x, ". Call to check where the trip starts."), wrz: "The blue line is the river trip, the blue circle is the finish", u: "Check opening hours and the weather before you go.", plz: (a, b) => a === b ? "The whole route is in your day plan." : "".concat(a, " of the ").concat(b, " places are in your day plan. The rest does not fit into the hours."), pk: "See the plan" }
  ];
  const ZA = { pieszo: [[1.3, 4, 1], [2.4, 7, 1.6], [4.8, 13, 3]], rower: [[6, 15, 3.5], [13, 34, 7], [24, 65, 13]], auto: [[18, 50, 9], [48, 120, 20], [75, 190, 38]], bus: [[4, 12, 2.5], [9, 28, 5], [28, 75, 11]] };
  const GR = { j: ["j"], k: ["k"], p: ["p"], w: ["q", "w"], l: ["l"], n: ["n"], s: ["s"], b: ["b"] };
  let zas = 1, mix = [], KA = null;
  const mies = () => +P.S().date.slice(5, 7);
  const akt = (g) => {
    const c = P.S().miasto, SP = g === "j" ? (window.SPLYWY || []).filter((s) => s[9].indexOf(c) >= 0) : [];
    if (SP.length) return SP.map((s) => {
      const n = s[0] + ": " + s[1] + " – " + s[2];
      return { i: "@x/" + c + "/aj/" + n, x: s[3][0], y: s[3][1], x2: s[4][0], y2: s[4][1], f: false, w: 1, g, n, a: "", s, u: s[8] };
    });
    const NW = (window.NADWODA || {})[c] || {}, B = (window.ATRAKCJE || {})[c] || {};
    if ("lnsb".indexOf(g) >= 0 && mies() > 3 && mies() < 11) return [];
    return GR[g].reduce((a, k) => a.concat((B[k] || []).filter((w) => g !== "j" || NW[w[0]]).map((w) => ({ i: "@x/" + c + "/a" + k + "/" + w[0], x: w[2], y: w[3], f: false, w: 1, g, n: w[0], a: w[1], wo: g === "j" ? NW[w[0]] : "", u: /^https?:/i.test(w[4] || "") ? w[4] : "" }))), []);
  };
  const skad = () => ja && gps === "t" ? ja : start(), wz = (o, x, z) => {
    const d = km(skad(), [o.x, o.y]);
    return d < ZA[x][z][0] && (x !== "auto" || o.g || d > 1.5);
  };
  const DAL = { pieszo: 3, rower: 16, auto: 70, bus: 25 };
  let jak = "", R = null, byly = [], ja = null, gps = "", kom = "", anim = 0, plan = 0;
  const km = (a, b) => {
    const k = Math.cos(a[1] * Math.PI / 180);
    return Math.hypot((a[0] - b[0]) * k, a[1] - b[1]) * 111.3 * 1.3;
  }, CIE = /pamięci|obóz|obozu|majdanek|rotund|getto|cmentarz|zagłady|egzekuc|mogił|zbrodn/i, NIE = /dworzec|^stacja |gokart|lodowisk|^kino |multikino|pływalnia|^aqua|^basen/i;
  const DROB = /plac zabaw|skatepark|siłownia|pumptrack|boisk|street ?workout/i;
  const kand = () => {
    const C = P.C(), M = C.miejsca, m = +P.S().date.slice(5, 7), dz = (/* @__PURE__ */ new Date(P.S().date + "T12:00")).getDay();
    return Object.keys(M).filter((i) => {
      const q = M[i], g = q.g || [];
      if (!C.P[q.pt || i] || q.kosc || q.fix || CIE.test(q.n[0] + " " + q.d[0]) || NIE.test(q.n[0])) return false;
      if (q.sez && q.sez.indexOf(m) < 0 || q.h && !q.h[dz]) return false;
      if (g.some((x) => x === "pub" || x === "kino" || x === "pool")) return false;
      if (g.indexOf("ice") >= 0 && (m < 4 || m > 9)) return false;
      return q.food || q.k !== "z" || g.indexOf("green") >= 0 || g.indexOf("cafe") >= 0;
    }).map((i) => {
      const q = M[i], a = C.P[q.pt || i];
      return { i, x: C.baza[0] + a[0] / 1e5, y: C.baza[1] + a[1] / 1e5, f: !!q.food, pz: DROB.test(q.n[0]), w: (1 + Math.min(6, (q.pr || 1) % 9) / 3) * (DROB.test(q.n[0]) ? 0.12 : 1) };
    });
  };
  const maz = (x, z) => {
    const L = KA.filter((o) => !o.f && wz(o, x, z));
    return L.length > 2 && (!z || L.some((o) => km(skad(), [o.x, o.y]) > ZA[x][z - 1][0] * 1.1)) && (x !== "rower" || L.some((o) => km(skad(), [o.x, o.y]) > 1.6));
  }, ma = (x) => [0, 1, 2].some((z) => maz(x, z));
  const gdz = (i, n) => {
    if (i[0] !== "@") return "";
    const p = i.slice(1).split("/"), o = window.OKOLICE || (typeof OKOLICE !== "undefined" ? OKOLICE : {}), q = p.slice(1).join("/").split("|"), r = o[p[0]] && o[p[0]].m.filter((m) => m[1] === q[0] && (!q[1] || m[2] === q[1]))[0];
    return r ? r[n ? 8 : 2] : "";
  };
  const start = () => {
    const C = P.C(), a = C.P[P.S().start] || C.P[C.start] || [0, 0], b = C.P[C.start] ? C.P[C.start] : a;
    return [C.baza[0] + b[0] / 1e5, C.baza[1] + b[1] / 1e5];
  };
  const PER = (L) => L.length < 2 ? [L] : L.reduce((o, x, i) => o.concat(PER(L.slice(0, i).concat(L.slice(i + 1))).map((r) => [x].concat(r))), []);
  const los = () => {
    const Z = ZA[jak][zas], s = skad(), pk = (o) => [o.x, o.y], A = kand().filter((o) => wz(o, jak, zas) && !(o.pz && jak === "auto")), KD = [], ocen = (o, d) => {
      const mx = Math.max(...o.map((q) => km(s, pk(q)))), t = d / Z[1], k = d / 2 / (mx || 1), r = new Set(o.map((q) => q.g || (q.f ? "f" : (P.C().miejsca[q.i].g || [P.C().miejsca[q.i].k])[0]))).size / o.length;
      return (jak === "rower" && d < 3 ? -2 : 0) + (t < 0.5 ? (t - 0.5) * 3.2 : t > 0.92 ? (0.92 - t) * 2 : 0) + Math.min(k, 1.75) * 1.5 - (k < 1.15 ? 0.8 : 0) + r * 0.7 + o.reduce((a, q) => a + q.w - (byly.indexOf(q.i) >= 0 ? 1.6 : 0), 0) / o.length * 0.35 + o.length * 0.1;
    }, wybierz = (L, dal) => {
      const v = (o) => o.w * (byly.indexOf(o.i) >= 0 ? 0.12 : 1) * (dal ? 0.25 + km(s, pk(o)) / Z[0] : 1);
      let r = Math.random() * L.reduce((a, o) => a + v(o), 0);
      for (const o of L) {
        r -= v(o);
        if (r <= 0) return o;
      }
      return L[L.length - 1];
    }, X = mix.map((g) => akt(g).filter((o) => wz(o, jak, zas)));
    if (X.some((x) => !x.length)) return null;
    const wod = (o) => o.reduce((a, x) => a + (x.s ? x.s[7] : x.g === "j" ? 150 : 0), 0), TE = { pieszo: 4.5, rower: 14, auto: 50, bus: 15 }[jak];
    for (let n = mix.indexOf("j") >= 0 ? 3 : 4; n > (X.length ? 0 : 1) && !(KD.length && n < 3) && KD.length < 90; n--) for (let pr = 0; pr < (X.length ? 160 : 260); pr++) {
      const N = A.filter((o) => !o.f), F = A.filter((o) => o.f);
      if (!N.length && !X.length) break;
      const L = X.length ? X.map(wybierz) : [wybierz(N, 1)], ile = L.length, bl = (o) => (X.length ? L.slice(0, ile).some((a) => km(s, pk(o)) + km(pk(o), pk(a)) - km(s, pk(a)) < Z[2]) : km(pk(L[0]), pk(o)) < Z[2]) && L.every((q) => q.i !== o.i && !(q.pz && o.pz) && (q.f || o.f || km(pk(q), pk(o)) > (jak === "auto" ? 0.4 : 0.12)));
      if (ile > n) continue;
      const f = F.filter(bl);
      if (f.length && n > 2 && L.length < n && (!N.length || Math.random() < 0.75)) L.push(wybierz(f));
      while (L.length < n) {
        const c = N.filter(bl);
        if (!c.length) break;
        L.push(wybierz(c));
      }
      if (L.length < n) continue;
      let b = null;
      PER(L).forEach((p) => {
        let d = km(s, pk(p[0]));
        for (let k = 1; k < p.length; k++) d += km(pk(p[k - 1]), pk(p[k]));
        d += km(pk(p[p.length - 1]), s);
        const kara = p[0].f ? Z[1] * 0.15 : 0;
        if (!b || d + kara < b[0]) b = [d + kara, p, d];
      });
      const wo = wod(L);
      if (b[2] < Z[1] && (!wo || b[2] / TE * 60 + wo <= (jak === "auto" ? 480 : 420))) KD.push([ocen(b[1], b[2]), { o: b[1], d: b[2], s }]);
    }
    if (!KD.length) return null;
    KD.sort((a, b) => b[0] - a[0]);
    const W = [], kl = (q) => q[1].o.map((o) => o.i).sort().join();
    KD.forEach((q) => {
      if (W.length < 5 && q[0] > KD[0][0] - 0.7 && !W.some((w) => kl(w) === kl(q))) W.push(q);
    });
    return W[Math.floor(Math.random() * W.length)][1];
  };
  const POZ = "M-10 60C40 20 90 30 130 60S220 110 360 70M-10 90C50 50 90 60 120 88S230 140 360 104M-10 122C40 90 80 92 112 118S240 172 360 140M-10 250C60 210 120 240 170 226S280 190 360 214M-10 224C60 186 120 212 166 198S290 160 360 184M60 160C80 140 116 146 118 166S84 192 66 184 48 172 60 160ZM230 40C250 24 292 30 296 50S262 78 242 70 218 52 230 40Z";
  const szkic = () => {
    const l = T[en()], k = Math.cos(R.s[1] * Math.PI / 180), MT = R.o.map((o, i) => o.x2 ? i + 1 : 0).filter(Boolean), ile = R.o.length + 1, A = [R.s].concat(R.o.map((o) => [o.x, o.y]), MT.map((i) => [R.o[i - 1].x2, R.o[i - 1].y2])), X = A.map((a) => a[0] * k), Y = A.map((a) => -a[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), z = Math.min(250 / (x1 - x0 || 1e-6), 170 / (y1 - y0 || 1e-6)), Q = X.map((x, i) => [170 + (x - (x0 + x1) / 2) * z, 152 + (Y[i] - (y0 + y1) / 2) * z]);
    for (let t = 0; t < 40; t++) for (let i = 0; i < Q.length; i++) for (let j = i + 1; j < Q.length; j++) {
      const a = Q[i], b = Q[j], d2 = Math.hypot(a[0] - b[0], a[1] - b[1]) || 0.1;
      if (d2 < 38) {
        const u = (38 - d2) / 2, vx = (a[0] - b[0] || 0.1) / d2 * u, vy = (a[1] - b[1]) / d2 * u;
        a[0] += vx;
        a[1] += vy;
        b[0] -= vx;
        b[1] -= vy;
      }
    }
    Q.forEach((q) => {
      q[0] = Math.max(24, Math.min(316, q[0]));
      q[1] = Math.max(48, Math.min(246, q[1]));
    });
    const W = Q.slice(0, ile).concat([Q[0]]), fala = (a, b) => {
      const n = 6, dx = (b[0] - a[0]) / n, dy = (b[1] - a[1]) / n, L = Math.hypot(dx, dy) || 1;
      let d2 = "M".concat(a[0].toFixed(1), " ").concat(a[1].toFixed(1));
      for (let i = 0; i < n; i++) {
        const z2 = (i % 2 ? 1 : -1) * 7;
        d2 += "q".concat((dx / 2 - dy / L * z2 * 1.6).toFixed(1), " ").concat((dy / 2 + dx / L * z2 * 1.6).toFixed(1), " ").concat(dx.toFixed(1), " ").concat(dy.toFixed(1));
      }
      return d2;
    };
    let d = "M".concat(Q[0].map((v) => v.toFixed(1)).join(" "));
    for (let i = 1; i < W.length; i++) {
      const a = W[i - 1], b = W[i], dx = b[0] - a[0], dy = b[1] - a[1], n = i % 2 ? 0.34 : -0.34;
      d += "C".concat([a[0] + dx * 0.25 - dy * n, a[1] + dy * 0.25 + dx * n, a[0] + dx * 0.75 + dy * n * 0.7, a[1] + dy * 0.75 - dx * n * 0.7, b[0], b[1]].map((v) => v.toFixed(1)).join(" "));
    }
    return '<svg class="los'.concat(anim ? " ruch" : "", '" viewBox="0 0 340 264" role="img" aria-label="').concat(l.r, '"><rect width="340" height="264" rx="16" fill="#17402f"/><path d="').concat(POZ, '" fill="none" stroke="#efe3cb" stroke-opacity=".16"/><path class="lsz" d="').concat(d, '" pathLength="1" fill="none" stroke="#e9573f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>').concat(MT.map((i, k2) => '<path d="'.concat(fala(Q[i], Q[ile + k2]), '" fill="none" stroke="#6db7e8" stroke-width="5" stroke-linecap="round"/><circle cx="').concat(Q[ile + k2][0].toFixed(1), '" cy="').concat(Q[ile + k2][1].toFixed(1), '" r="8" fill="#6db7e8" stroke="#efe3cb" stroke-width="2.500"/>')).join("")).concat(Q.slice(0, ile).map((q, i) => '<g transform="translate('.concat(q[0].toFixed(1), " ").concat(q[1].toFixed(1), ')"><g class="lpi" style="animation-delay:').concat((0.15 + i * 0.38).toFixed(2), 's">').concat(i ? '<path d="M0 0C-5-12-14-17-14-28A14 14 0 0 1 14-28C14-17 5-12 0 0Z" fill="#e9573f" stroke="#efe3cb" stroke-width="2"/><text y="-22.500" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">' + i + "</text>" : '<circle r="8" fill="#efe3cb"/><circle r="3.500" fill="#17402f"/>', "</g></g>")).join(""), "</svg>");
  };
  const google = () => {
    const q = (o) => o.y.toFixed(5) + "," + o.x.toFixed(5), s = R.s[1].toFixed(5) + "," + R.s[0].toFixed(5), t = { pieszo: "walking", rower: "bicycling", auto: "driving" }[jak];
    return "https://www.google.com/maps/dir/?api=1&travelmode=" + t + (R.ja ? "&destination=".concat(q(R.o[R.o.length - 1]), "&waypoints=").concat(R.o.slice(0, -1).map(q).join("%7C")) : "&origin=".concat(s, "&destination=").concat(s, "&waypoints=").concat(R.o.map(q).join("%7C")));
  };
  const dok = (w, i) => {
    if (jak !== "bus") return "";
    const l = T[en()], r = (a) => a.map((x) => +x.toFixed(5)), o = w.o[i], p = i ? w.o[i - 1] : null, od = p ? p.x2 ? [p.x2, p.y2] : [p.x, p.y] : w.s, L = (a, b, h) => '<div class="dok"><h4>'.concat(h, '</h4><p data-dk="').concat(r(a).concat(r(b)).join(), '"></p><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode=transit&origin=').concat(a[1].toFixed(5), ",").concat(a[0].toFixed(5), "&destination=").concat(b[1].toFixed(5), ",").concat(b[0].toFixed(5), '">').concat(l.dkg, "</a></div>");
    return L(od, [o.x, o.y], l.dkt) + (i === w.o.length - 1 ? L(o.x2 ? [o.x2, o.y2] : [o.x, o.y], w.s, l.dkp) : "");
  };
  const rady = (w) => {
    const l = T[en()], G = w.o.filter((o) => o.g).map((o) => o.g);
    if (!G.length) return "";
    const m = mies(), L = [];
    if (G.indexOf("j") >= 0) {
      if (m < 5 || m > 9) L.push("<b>" + l.sj + "</b>");
      L.push(...l.tj);
      if (jak === "rower") L.push(l.tr);
    }
    if (G.indexOf("p") >= 0 && (m < 4 || m > 10)) L.push("<b>" + l.sp + "</b>");
    if (G.some((g) => g !== "j")) L.push(l.ti);
    return '<div class="lra"><h3>'.concat(l.th, "</h3><ul>").concat(L.map((x) => "<li>".concat(x, "</li>")).join(""), "</ul></div>");
  };
  window.LOSUJ = () => {
    const l = T[en()], n = en(), C = P.C(), M = C.miejsca, e = P.esc;
    if (!jak) jak = ZA[P.S().jak] ? P.S().jak : "auto";
    KA = kand();
    const DO = ["pieszo", "rower", "auto", "bus"].filter((x) => x === jak && gps === "t" || ma(x));
    if (DO.length && DO.indexOf(jak) < 0) jak = DO[0];
    const ZS = [0, 1, 2].filter((z) => maz(jak, z));
    if (ZS.length && ZS.indexOf(zas) < 0) zas = ZS.reduce((a, z) => Math.abs(z - zas) < Math.abs(a - zas) ? z : a, ZS[0]);
    const MX = Object.keys(GR).filter((g) => akt(g).some((o) => wz(o, jak, 2)));
    mix = mix.filter((g) => MX.indexOf(g) >= 0);
    const w = R && R.c === P.S().miasto ? R : null, us = '<div class="lif">'.concat(DO.map((x) => '<button type="button" data-lo="j'.concat(x, '" aria-pressed="').concat(x === jak, '">').concat(l.j[x], "</button>")).join(""), "</div>").concat(jak === "bus" ? '<p class="sn">'.concat(l.ok, "</p>") : "").concat(ZS.length > 1 ? '<h3 class="lih">'.concat(l.zh, '</h3><div class="lif lzs">').concat(ZS.map((x) => '<button type="button" data-lo="z'.concat(x, '" aria-pressed="').concat(x === zas, '">').concat(l.zn[x], " <small>").concat(l.zk(ZA[jak][x][1]), "</small></button>")).join(""), "</div>") : "").concat(MX.length ? '<h3 class="lih">'.concat(l.mh, '</h3><p class="sn">').concat(l.ms, '</p><div class="lif">').concat(MX.map((x) => '<button type="button" data-lo="m'.concat(x, '" aria-pressed="').concat(mix.indexOf(x) >= 0, '">').concat(l.m[x], "</button>")).join(""), "</div>") : "").concat(navigator.geolocation ? '<button type="button" data-lo="g" class="liw log" aria-pressed="'.concat(gps === "t", '">').concat(gps === "t" ? l.jt : gps === "s" ? l.js : l.ja, "</button>") : ""), h = '<div class="wrap lot"><h2>'.concat(l.h, "</h2>").concat(w ? "" : '<p class="sn">'.concat(l.s, "</p>").concat(us), '<p id="lim" role="status">').concat(kom, "</p>").concat(w ? "".concat(szkic(), '<p class="lwy">').concat(l.w(w.o.length, w.d < 10 ? Math.max(1, Math.round(w.d)) : Math.round(w.d / 5) * 5), '</p><button type="button" data-lo="p" class="lob">').concat(l.p, '</button><button type="button" data-lo="l" class="lob lo2">').concat(l.l2, '</button><ol class="lol">').concat(w.o.filter((o) => o.g || M[o.i]).map((o, k) => (o.g ? "<li><h3>".concat(e(o.n), "</h3>").concat(o.a ? '<p class="sn">'.concat(e(o.a), "</p>") : "", "<p>").concat(o.s ? l.spl(o.s[5], o.s[6]) : o.wo ? l.nw(e(o.wo)) : l.m[o.g] + ", " + l.nz + ".").concat(o.u ? ' <a target="_blank" rel="noopener" href="'.concat(e(o.u), '">').concat(o.s ? l.oty : l.str, "</a>") : "", "</p></li>") : "<li><h3>".concat(e(M[o.i].n[n]), "</h3>").concat(gdz(o.i, n) ? '<p class="sn">'.concat(e(gdz(o.i, n)), "</p>") : "", "<p>").concat(e(M[o.i].d[n]), "</p></li>")).replace(/<\/li>$/, dok(w, k) + "</li>")).join(""), "</ol>").concat(jak === "bus" ? '<p class="sn">'.concat(l.dkr, '</p><p class="sn" id="rozz"></p>') : "").concat(rady(w)).concat(w.o.some((o) => o.x2) ? '<p class="sn">'.concat(l.wrz, ".</p>") : "", '<div class="lib">').concat(jak === "bus" ? "" : '<a target="_blank" rel="noopener" href="'.concat(google(), '">').concat(l.g, "</a>"), '</div><p class="sn">').concat(l.u, " ").concat(l.r, '</p><p class="att">© OpenStreetMap contributors, © Overture Maps Foundation</p><details class="lus"><summary>').concat(l.zml, "</summary>").concat(us, "</details>") : '<button type="button" data-lo="l" class="lob">'.concat(l.l, "</button>")).concat(jak === "bus" ? '<div id="rozp"></div>' : "", "</div>");
    anim = 0;
    setTimeout(ROZ.wypel, 0);
    return h;
  };
  const dopas = () => {
    const l = T[en()];
    mix.forEach((m) => {
      for (let z = zas; z < 3; z++) if (akt(m).some((o) => wz(o, jak, z))) {
        if (z > zas) {
          zas = z;
          kom += (kom ? " " : "") + l.mz(l.m[m]);
        }
        break;
      }
    });
  };
  LOSUJ.klik = (b, od) => {
    const g = b.dataset.lo, l = T[en()], fo = (q) => {
      const x = document.querySelector("#lis " + q);
      if (x) x.focus({ preventScroll: true });
    };
    kom = "";
    plan = 0;
    if (g[0] === "j") {
      jak = g.slice(1);
      R = null;
      if (gps === "t" && ja && km(ja, start()) > DAL[jak]) {
        gps = "";
        ja = null;
        kom = l.jd(P.esc(P.C().nazwa[en()]));
      }
      dopas();
      od();
      return fo('[data-lo="'.concat(g, '"]'));
    }
    if (g[0] === "z") {
      zas = +g[1];
      R = null;
      const X = mix.filter((m) => !akt(m).some((o) => wz(o, jak, zas)));
      if (X.length) {
        mix = mix.filter((m) => X.indexOf(m) < 0);
        kom = l.mu + X.map((x) => l.m[x]).join(", ") + ".";
      }
      od();
      return fo('[data-lo="'.concat(g, '"]'));
    }
    if (g[0] === "m") {
      const m = g[1];
      R = null;
      if (mix.indexOf(m) >= 0) mix = mix.filter((x) => x !== m);
      else {
        mix = mix.concat(m).slice(-2);
        dopas();
      }
      od();
      return fo('[data-lo="'.concat(g, '"]'));
    }
    if (g === "g") {
      if (gps === "t") {
        gps = "";
        ja = null;
        R = null;
        od();
        return fo("[data-lo=g]");
      }
      gps = "s";
      od();
      const mi = P.S().miasto;
      navigator.geolocation.getCurrentPosition((p) => {
        const a = [p.coords.longitude, p.coords.latitude];
        R = null;
        if (mi !== P.S().miasto) {
          gps = "";
          return;
        }
        const od1 = (c2) => km(a, [MIASTA[c2].lon, MIASTA[c2].lat]);
        let c = mi;
        Object.keys(MIASTA).forEach((x) => {
          if (od1(x) < od1(c) - 1 && od1(mi) > DAL[jak]) c = x;
        });
        const usta = () => {
          const l2 = T[en()], n = P.esc(P.C().nazwa[en()]), d = od1(c);
          gps = "";
          ja = null;
          kom = "";
          if (d > DAL.auto) kom = l2.jd(n);
          else {
            ja = a;
            gps = "t";
            if (c !== mi) kom = l2.jm(n);
            if (d > DAL[jak]) {
              jak = "auto";
              kom += (kom ? " " : "") + l2.ja2;
            }
          }
          od();
          fo("[data-lo=g]");
        };
        if (c !== mi && od1(c) <= DAL.auto) {
          P.naMiasto(c);
          setTimeout(usta, 60);
        } else {
          c = mi;
          usta();
        }
      }, () => {
        gps = "";
        kom = T[en()].jz;
        od();
        fo("[data-lo=g]");
      }, { maximumAge: 3e5, timeout: 12e3 });
      return;
    }
    if (g === "l") {
      const r = los();
      if (r) {
        r.c = P.S().miasto;
        r.ja = gps === "t";
        byly = r.o.map((o) => o.i).concat(byly).slice(0, 12);
        anim = 1;
      } else kom = mix.length > 1 ? l.mn : l.nic;
      R = r;
      od();
      fo("[data-lo=l]");
      const x = document.querySelector("#lis .los");
      if (x && x.scrollIntoView) x.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
      return;
    }
    if (g === "p" && R) {
      DZIEN.start({ jak, rain: false, need: (P.S().need || []).filter((x) => x !== "near" && x !== "free") }, R.o.map((o) => o.i));
      return;
    }
  };
  LOSUJ.proba = (j, z) => {
    const a = [jak, zas, mix];
    jak = j;
    zas = z;
    mix = [];
    KA = kand();
    const r = maz(j, z) ? los() : 0;
    [jak, zas, mix] = a;
    return r;
  };
  LOSUJ.czysc = () => {
    R = null;
    mix = [];
    zas = 1;
    byly = [];
    kom = "";
    plan = 0;
    gps = "";
    ja = null;
  };
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en");
  const PO = {};
  "rowery kamienie gielczew skrzydla samoloty letnisko poludnie leczna dratow dinozaury rej starosta krasnystaw piramida bychawa uherka bogowie granica szumy bug goci bukowa chrzaszcz krasnobrod czartowe lasyjanowskie garncarze araby ufo staw kosciuszko rokoko kopyto wielkistaw lotnicy stolicakarpi belweder ruiny sybilla koziolki kazimierz starykrasnik sanna dwarynki krolewskijelen stoczek wiatrak warszawa plock pultusk gdansk zakopane".split(" ").forEach((i) => {
    PO[i] = "s";
  });
  "chelm kowale kozlowka ulani amonity trzykultury sapiehowie radziwillowie podziemia twierdza polarnicy".split(" ").forEach((i) => {
    PO[i] = "d";
  });
  "lyzwyswidnik lyzwylublin zimazamosc zimakazimierz sankitomaszow lyzwybiala".split(" ").forEach((i) => {
    PO[i] = "z";
  });
  const zima = () => {
    const m = +P.S().date.slice(5, 7);
    return m < 3 || m === 12;
  };
  const T = [
    {
      h: "Wybierz trasę",
      po: [["", "Każda"], ["s", "Słońce"], ["d", "Deszcz"], ["z", "Zima"]],
      cz: [["", "Każda długość"], ["p", "Pół dnia"], ["c", "Cały dzień"]],
      ja: [["", "Dowolnie"], ["pieszo", "Pieszo"], ["rower", "Rowerem"], ["auto", "Autem"]],
      gd: (n) => [["", "Tylko " + n], ["o", "Z okolicą"]],
      et: ["Pogoda", "Czas", "Sposób", "Miejsce"],
      ile: (n) => n === 1 ? "Pasuje 1 trasa" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? "Pasują ".concat(n, " trasy") : "Pasuje ".concat(n, " tras"),
      go: (n) => n === 1 ? "1 gotowa trasa, z jedzeniem po drodze" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? "".concat(n, " gotowe trasy, z jedzeniem po drodze") : "".concat(n, " gotowych tras, z jedzeniem po drodze"),
      p: "Początek: ",
      ze: "Tu nic nie pasuje.",
      ob: (n) => n === 1 ? "Pokaż 1 trasę z okolicy" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? "Pokaż ".concat(n, " trasy z okolicy") : "Pokaż ".concat(n, " tras z okolicy"),
      cs: "Pokaż wszystkie trasy",
      s: "Na słońce",
      d: "Na deszcz",
      z: "Na zimę",
      u: "Godziny są przybliżone. Przed wyjściem sprawdź pogodę i godziny otwarcia."
    },
    {
      h: "Choose a route",
      po: [["", "Any"], ["s", "Sun"], ["d", "Rain"], ["z", "Winter"]],
      cz: [["", "Any length"], ["p", "Half a day"], ["c", "Full day"]],
      ja: [["", "Any way"], ["pieszo", "On foot"], ["rower", "By bike"], ["auto", "By car"]],
      gd: (n) => [["", "Only " + n], ["o", "And nearby"]],
      et: ["Weather", "Time", "Way", "Place"],
      ile: (n) => n === 1 ? "1 route fits" : "".concat(n, " routes fit"),
      go: (n) => n === 1 ? "1 ready route, with food on the way" : "".concat(n, " ready routes, with food on the way"),
      p: "Start: ",
      ze: "Nothing fits here.",
      ob: (n) => n === 1 ? "Show 1 route nearby" : "Show ".concat(n, " routes nearby"),
      cs: "Show all routes",
      s: "Sunny day",
      d: "Rainy day",
      z: "Winter",
      u: "Times are approximate. Check the weather and opening hours before you go."
    }
  ];
  let W = { po: "", cz: "", ja: "", gd: "" };
  const mi = (t) => +t.slice(0, 2) * 60 + +t.slice(3), dl = (r) => mi(r.do) - mi(r.od), km = (m) => {
    const a = MIASTA[m].baza, b = MIASTA[P.S().miasto].baza;
    return Math.hypot((a[0] - b[0]) * 0.63, a[1] - b[1]) * 111;
  };
  const pas = (r, g) => (W.po ? PO[r.id] === W.po : PO[r.id] !== "z" || zima()) && (!W.cz || dl(r) <= 330 === (W.cz === "p")) && (!W.ja || r.j.indexOf(W.ja) >= 0) && (r.m === P.S().miasto || g && km(r.m) < 45);
  const szu = (g) => PRZEPISY.filter((r) => pas(r, g)).sort((a, b) => km(a.m) - km(b.m) || (zima() ? (PO[b.id] === "z") - (PO[a.id] === "z") : 0));
  window.WYBOR = () => {
    const l = T[en()], i = en(), e = P.esc, c = P.S().miasto, R = szu(W.gd), D = W.gd || R.length ? [] : szu(1), rz = (k, L, n) => '<div class="wyr" role="group" aria-label="'.concat(l.et[n], '">').concat(L.map((x) => '<button type="button" data-wq="'.concat(k, '" data-v="').concat(x[0], '" aria-pressed="').concat(W[k] === x[0], '">').concat(e(x[1]), "</button>")).join(""), "</div>");
    return '<div class="wrap wyb" aria-label="'.concat(l.h, '">').concat(rz("po", l.po, 0)).concat(rz("cz", l.cz, 1)).concat(rz("ja", l.ja, 2)).concat(rz("gd", l.gd(MIASTA[c].nazwa[i]), 3), '<p class="wyi" role="status">').concat(R.length ? l.ile(R.length) : l.ze, "</p>").concat(R.length ? "" : '<button type="button" class="wyo" data-wq="'.concat(D.length ? "gd" : "nic", '" data-v="').concat(D.length ? "o" : "", '">').concat(D.length ? l.ob(D.length) : l.cs, "</button>")).concat(R.map((r) => '<button type="button" class="wyk" data-wq="tr" data-v="'.concat(r.id, '"><span class="wyg"><b>').concat(e(r.n[i]), "</b>").concat(PO[r.id] ? '<i class="wy'.concat(PO[r.id], '">').concat(l[PO[r.id]], "</i>") : "", "</span><small>").concat(r.m !== c ? l.p + e(MIASTA[r.m].nazwa[i]) + ". " : "").concat(e(r.s[i]), "</small><span>").concat(e(r.t[0][i]), "</span><span>").concat(e(r.t[2][i]), "</span></button>")).join(""), '<p class="sn">').concat(l.u, "</p></div>");
  };
  WYBOR.czysc = () => {
    W = { po: "", cz: "", ja: "", gd: "" };
  };
  WYBOR.ile = (m) => PRZEPISY.filter((r) => r.m === m && (PO[r.id] !== "z" || zima())).length;
  WYBOR.zi = (r) => PO[r.id] === "z";
  WYBOR.zima = zima;
  WYBOR.t = (n) => [T[en()].h, T[en()].go(n)];
  WYBOR.klik = (b, rys) => {
    const k = b.dataset.wq, v = b.dataset.v;
    if (k === "tr") {
      const r = PRZEPISY.find((q2) => q2.id === v);
      if (r.m !== P.S().miasto) P.naMiasto(r.m);
      IDZ("r", "got");
      setTimeout(() => {
        const x = document.querySelector('#prz .pc[data-r="' + v + '"]');
        if (!x) return;
        const s = x.closest(".pin");
        if (s) s.open = true;
        x.scrollIntoView();
        x.setAttribute("tabindex", "-1");
        x.focus({ preventScroll: true });
      }, 80);
      return;
    }
    if (k === "nic") WYBOR.czysc();
    else W[k] = v;
    rys();
    const q = document.querySelector('.wyb [data-wq="'.concat(k === "nic" ? "po" : k, '"][data-v="').concat(v, '"]'));
    if (q) q.focus({ preventScroll: true });
  };
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en");
  const T = [
    { h: "Wybieramy razem", s: "Telefon krąży z rąk do rąk. Każdy po cichu wybiera jedno miejsce, a na końcu odsłaniacie wybory i powstaje wspólny plan.", i: "Ile osób wybiera?", os: (n) => "Osoba ".concat(n), we: (n) => "Osoba ".concat(n, ", weź telefon"), ni: "Reszta nie podgląda. Dzieci mogą wybierać z kimś dorosłym.", ma: "Mam telefon, wybieram", wy: "Co dziś najbardziej Ci się podoba?", in: "Pokaż inne", po: (a, b) => "Wybór ".concat(a, " z ").concat(b), od: "Gotowe, wszyscy wybrali", od2: "Połóżcie telefon tak, żeby każdy widział. Raz, dwa, trzy…", ods: "Odsłaniamy", wa: "Wasze wybory", zg: "Zgodni! To samo miejsce wybrało więcej osób.", ul: "Ułóż z tego wspólny plan", zn: "Głosujemy od nowa", ok: "Wszystkie wybory są w planie.", br: (x) => "Tego dnia nie zmieściło się: ".concat(x, ". Weźcie to na następną wyprawę."), wi: "Koniec dnia przesunęliśmy na 21:00, żeby zmieścić więcej.", zp: "Zobacz wspólny plan", pr: "Przerwij", ma0: "Na ten dzień znamy za mało miejsc, żeby głosować. Zmieńcie datę albo miasto.", f: { o: "Odkrywaj", r: "Ruszaj", w: "Odpoczywaj", z: "Smakuj" }, go: "Godziny i ceny sprawdź przed wyjściem.", a: { l: "Łyżwy", n: "Stok narciarski", s: "Sanki", b: "Biegówki", q: "Aquapark", g: "Gokarty i quady", p: "Wspinaczka i liny", z: "Skoki, kręgle, zabawa", r: "Rolki i deska", w: "Basen", j: "Kajaki i wake", k: "Konie" }, j: { c: "Karczma", p: "Pierogi", m: "Domowe obiady", l: "Lody", w: "Cukiernia albo piekarnia" } },
    { h: "Choose together", s: "Pass one phone around. Everyone secretly picks one place, then you reveal the choices and get a shared plan.", i: "How many people are choosing?", os: (n) => "Person ".concat(n), we: (n) => "Person ".concat(n, ", take the phone"), ni: "No peeking for the others. Children can choose with a grown-up.", ma: "I have the phone, let me choose", wy: "What do you like most today?", in: "Show others", po: (a, b) => "Choice ".concat(a, " of ").concat(b), od: "Done, everyone has chosen", od2: "Put the phone where everyone can see it. One, two, three…", ods: "Reveal", wa: "Your choices", zg: "A match! More than one person chose the same place.", ul: "Make a shared plan", zn: "Vote again", ok: "All your choices are in the plan.", br: (x) => "This did not fit into the day: ".concat(x, ". Save it for the next trip."), wi: "We moved the end of the day to 21:00 to fit in more.", zp: "See the shared plan", pr: "Stop", ma0: "We know too few places for this day to hold a vote. Change the date or the city.", f: { o: "Discover", r: "Move", w: "Rest", z: "Taste" }, go: "Check hours and prices before you go.", a: { l: "Ice skating", n: "Ski slope", s: "Sledging", b: "Cross-country skiing", q: "Water park", g: "Karts and quads", p: "Climbing and ropes", z: "Jumping, bowling, play", r: "Skating and boards", w: "Pool", j: "Kayaks and wake", k: "Horses" }, j: { c: "Inn", p: "Pierogi", m: "Home cooking", l: "Ice cream", w: "Cakes or bakery" } }
  ];
  let et = "start", ile = 0, kto = 0, wyb = [], karty = [], wid = {}, wynik = "";
  const mies = (x) => {
    for (let i = x.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)), t = x[i];
      x[i] = x[j];
      x[j] = t;
    }
    return x;
  };
  const pula = () => {
    const S = P.S(), C = P.C(), c = S.miasto, m = +S.date.slice(5, 7), zi = m < 4 || m > 10, st = C.P[S.start] || C.P[C.start], ko = Math.cos(C.lat * Math.PI / 180), lim = { pieszo: 2300, rower: 7e3 }[S.jak] || 12e3, min = (x) => +x.slice(0, 2) * 60 + +x.slice(3), bl = (a) => Math.hypot((a[0] - st[0]) * ko, a[1] - st[1]) * 1.1132 < lim, o = { o: [], r: [], w: [], z: [] };
    P.naDzis(S.date, (hrs) => {
      for (const i in C.miejsca) {
        const q = C.miejsca[i], a = C.P[q.pt || i], g = q.g || [];
        if (!a || i === S.start || i[0] === "@" || q.mapa || q.kosc || q.fix || q.we || q.dor || g.indexOf("pub") >= 0 || zi && /letni[ae]? |kąpielisk|plaża|odkryt/i.test(q.n[0]) || q.sez && q.sez.indexOf(m) < 0 || S.rain && q.out || /dworzec|cmentarz/i.test(q.n[0]) || !bl(a)) continue;
        const h = hrs(i);
        if (h === null || h && (h[0] + q.m > min(S.to) || h[1] - q.m < min(S.from))) continue;
        if (o[q.k]) o[q.k].push({ i, n: q.n, d: q.d, a });
      }
    });
    const wsz = Object.keys(C.miejsca).filter((i) => i[0] !== "@" && !C.miejsca[i].kosc && C.P[C.miejsca[i].pt || i]).map((i) => {
      const a = C.P[C.miejsca[i].pt || i];
      return [C.miejsca[i].n[0], C.baza[0] + a[0] / 1e5, C.baza[1] + a[1] / 1e5];
    });
    const dod = (B, l, k, g, u) => ((B && B[c] || {})[g] || []).forEach((w) => {
      const a = [(w[2] - C.baza[0]) * 1e5, (w[3] - C.baza[1]) * 1e5];
      if (bl(a) && !/paintball|laser/i.test(w[0]) && !(zi && /letni|kąpielisk|odkryt|moczydło|wrotków/i.test(w[0])) && !o[k].some((x) => x.n[0] === w[0]) && !wsz.some((x) => TOSAMO(x[0], x[1], x[2], w[0], w[2], w[3], C.nazwa[0]))) wsz.push([w[0], w[2], w[3]]) && o[k].push({ i: "@x/" + c + "/" + l + g + "/" + w[0], n: [w[0], w[0]], d: [T[0][l][g], T[1][l][g]], a });
    });
    (zi ? ["l", "n", "s", "b", "q", "g", "z", "w"] : S.rain ? ["q", "g", "z", "w"] : ["q", "g", "p", "z", "r", "j", "k"]).forEach((g) => dod(window.ATRAKCJE, "a", "r", g));
    (zi ? ["c", "p", "m", "w"] : ["c", "p", "m", "l", "w"]).forEach((g) => dod(window.JEDZENIE, "j", "z", g));
    return o;
  };
  const losuj = () => {
    const o = pula(), w = [], bi = (k, n) => {
      const A = mies(o[k].filter((x) => w.indexOf(x) < 0)), sw = A.filter((x) => !wid[x.i]);
      (sw.length >= n ? sw : sw.concat(A.filter((x) => wid[x.i]))).slice(0, n).forEach((x) => {
        x.k = k;
        w.push(x);
      });
    };
    bi("o", 2);
    bi("r", 2);
    bi("w", 1);
    bi("z", 1);
    if (w.length < 6) bi("o", 6 - w.length);
    if (w.length < 6) bi("r", 6 - w.length);
    w.forEach((x) => wid[x.i] = 1);
    karty = mies(w);
  };
  const od0 = () => {
    et = "start";
    ile = 0;
    kto = 0;
    wyb = [];
    karty = [];
    wid = {};
    wynik = "";
  };
  window.GLOSUJ = () => {
    const l = T[en()], n = en(), e = P.esc, k = (x) => '<i class="k'.concat(x.k, '"></i>').concat(l.f[x.k]), p = et === "start" || et === "plan" ? "" : '<button type="button" data-g="pr" class="glp">'.concat(l.pr, "</button>");
    let h = "";
    if (et === "start") h = '<h2 id="glh">'.concat(l.h, "</h2><p>").concat(l.s, '</p><p class="glq" id="glq">').concat(l.i, '</p><div class="gln" role="group" aria-labelledby="glq">').concat([2, 3, 4, 5, 6].map((x) => '<button type="button" data-g="n" data-v="'.concat(x, '">').concat(x, "</button>")).join(""), "</div>").concat(wynik ? "<p>".concat(wynik, "</p>") : "");
    else if (et === "podaj") h = '<p class="sn">'.concat(l.po(kto + 1, ile), '</p><h2 id="glh">').concat(l.we(kto + 1), "</h2><p>").concat(l.ni, '</p><button type="button" data-g="mam" class="glb">').concat(l.ma, "</button>");
    else if (et === "wybor") h = '<p class="sn">'.concat(l.os(kto + 1), ", ").concat(l.po(kto + 1, ile).toLowerCase(), '</p><h2 id="glh">').concat(l.wy, '</h2><div class="glk">').concat(karty.map((x, i) => '<button type="button" data-g="k" data-v="'.concat(i, '"><small>').concat(k(x), "</small><b>").concat(e(x.n[n]), "</b><span>").concat(e(x.d[n]), "</span></button>")).join(""), '</div><button type="button" data-g="in" class="liw">').concat(l.in, "</button>");
    else if (et === "kon") h = '<h2 id="glh">'.concat(l.od, "</h2><p>").concat(l.od2, '</p><button type="button" data-g="ods" class="glb">').concat(l.ods, "</button>");
    else {
      const D = wyb.some((x, i) => wyb.some((y, j) => j < i && y.i === x.i));
      h = '<h2 id="glh">'.concat(et === "plan" ? l.h : l.wa, "</h2>").concat(et === "plan" ? '<p id="glw">'.concat(wynik, "</p>") : "").concat(D ? "<p><b>".concat(l.zg, "</b></p>") : "", '<ol class="glo">').concat(wyb.map((x, i) => "<li><small>".concat(l.os(i + 1), ", ").concat(k(x), "</small><b>").concat(e(x.n[n]), "</b></li>")).join(""), "</ol>").concat(et === "plan" ? '<button type="button" data-g="zp" class="glb">'.concat(l.zp, '</button><p class="sn">').concat(l.go, "</p>") : '<button type="button" data-g="ul" class="glb">'.concat(l.ul, "</button>"), '<button type="button" data-g="zn" class="liw">').concat(l.zn, "</button>");
    }
    return '<div class="wrap gls">'.concat(h).concat(et === "odsl" ? "" : p, "</div>");
  };
  const plan = () => {
    const l = T[en()], n = en(), I = wyb.map((x) => x.i).filter((x, i, a) => a.indexOf(x) === i), brak = () => {
      const w = P.plan().map((x) => x.key);
      return I.filter((i) => w.indexOf(i) < 0);
    };
    const u = { need: (P.S().need || []).filter((x) => x !== "near" && x !== "free") };
    let poz = "";
    P.przepis(u, I);
    let b = brak();
    if (b.length && P.S().to < "21:00") {
      P.przepis(Object.assign({}, u, { to: "21:00" }), I);
      b = brak();
      poz = " " + l.wi;
    }
    wynik = (b.length ? l.br(b.map((i) => P.esc(wyb.filter((x) => x.i === i)[0].n[n])).join(", ")) : l.ok) + poz;
  };
  GLOSUJ.klik = (b, rys) => {
    const g = b.dataset.g, v = +b.dataset.v;
    if (g === "n") {
      const o = pula();
      if (o.o.length + o.r.length + o.w.length + o.z.length < 6) {
        wynik = T[en()].ma0;
      } else {
        od0();
        ile = v;
        et = "podaj";
      }
    } else if (g === "mam") {
      losuj();
      et = "wybor";
    } else if (g === "in") losuj();
    else if (g === "k") {
      wyb.push(karty[v]);
      kto++;
      et = kto < ile ? "podaj" : "kon";
    } else if (g === "ods") et = "odsl";
    else if (g === "ul") {
      et = "plan";
      plan();
    } else if (g === "zn" || g === "pr") od0();
    else if (g === "zp") {
      dispatchEvent(new Event("pnw-gotowy"));
      return;
    }
    rys();
    setTimeout(() => {
      const h = document.getElementById("glh");
      if (h) {
        h.tabIndex = -1;
        h.focus({ preventScroll: true });
        scrollTo(0, 0);
      }
    }, 60);
  };
  GLOSUJ.czysc = od0;
  GLOSUJ.trwa = () => et !== "start";
  GLOSUJ.pula = pula;
}

;const SERWER = "";
{
  const P = window.PNW, en = () => +(P.S().lang === "en"), KL = "pnw-wspolnie-1", ADR = "https://przepisnawyprawe.github.io/przepisnawyprawe/";
  const PR = [["Zwinny", "Szybki", "Wesoły", "Dzielny", "Ciekawski", "Leśny", "Głodny", "Śpiący", "Sprytny", "Kudłaty", "Wędrowny", "Roztańczony"], ["Nimble", "Speedy", "Merry", "Brave", "Curious", "Forest", "Hungry", "Sleepy", "Clever", "Shaggy", "Wandering", "Dancing"]], ZW = [["Bóbr", "Żubr", "Jeż", "Ryś", "Puchacz", "Lis", "Dzik", "Bocian", "Borsuk", "Żuraw", "Niedźwiedź", "Zając"], ["Beaver", "Bison", "Hedgehog", "Lynx", "Owl", "Fox", "Boar", "Stork", "Badger", "Crane", "Bear", "Hare"]];
  const os = (n) => n + " " + (n === 1 ? "osoba" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? "osoby" : "osób");
  const T = [
    {
      h: "Każdy na swoim telefonie",
      s: "Zakładacie wspólną wyprawę i wysyłacie znajomym link. Każdy głosuje u siebie, a plan jest ten sam u wszystkich.",
      za: "Załóż wspólną wyprawę",
      mk: "Mam kod",
      ko: "Kod wyprawy",
      wp: "Wpisz kod, na przykład SMOK-ZAMEK-047",
      do: "Dołącz",
      jd: "Jeden telefon krąży z rąk do rąk",
      in: "Potrzebny jest internet. Na serwer trafia tylko plan, głosy i wylosowane nazwy: bez imion, bez położenia i bez zdjęć. Całość znika 2 dni po wyprawie.",
      ty: "to Ty",
      or: "zakłada wyprawę",
      wy: "Wyślij zaproszenie",
      te: (k, m) => "Zaplanujmy razem wyprawę: ".concat(m, ". Każdy głosuje na swoim telefonie. Kod: ").concat(k),
      kt: "Kto jest z Wami",
      gl: "Zacznijmy głosowanie",
      cz: "Gdy wszyscy dołączą, osoba, która założyła wyprawę, zacznie głosowanie.",
      wb: "Wybierz do 3 miejsc",
      wl: (n) => "Wybrane: ".concat(n, " z 3"),
      od: "Oddaj głos",
      zm: "Zmień głos",
      ju: "Głos oddany. Czekamy na resztę.",
      il: (a, b) => "Zagłosowało: ".concat(a, " z ").concat(b),
      ods: "Odsłoń wyniki",
      wn: "Wyniki",
      gg: (n) => n + " " + (n === 1 ? "głos" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? "głosy" : "głosów"),
      ul: "Ułóż plan z tych miejsc",
      cu: "Teraz osoba, która założyła wyprawę, ułoży z tego plan.",
      pl: "Wspólny plan",
      we: "Weź ten plan na swój telefon",
      mo: "Wyślij wszystkim plan z mojego telefonu",
      jz: "Głosujmy jeszcze raz",
      zk: "Nikt więcej nie dołączy",
      ok: "Pozwól dołączyć",
      wj: "Wyjdź z wyprawy",
      us: "Usuń wyprawę u wszystkich",
      np: "Na pewno? Dotknij jeszcze raz",
      pu: "W planie nie ma jeszcze miejsc.",
      wz: "Plan jest na Twoim telefonie.",
      ws: "Wysłane. Wszyscy widzą ten plan.",
      no: "Plan zmienił się przed chwilą. Zobacz nowy i wyślij jeszcze raz, jeśli chcesz.",
      kop: "Zaproszenie skopiowane. Wklej je w wiadomości.",
      zap: "Zaproszenie do wspólnej wyprawy",
      zad: "Dołączysz jako wylosowana nazwa, bez imienia.",
      nie: "Nie teraz",
      br: "Tych miejsc nie zmieściliśmy: ",
      ma: "Na ten dzień znamy za mało miejsc, żeby głosować. Zmień datę albo miasto.",
      b: { brak: "Nie ma takiej wyprawy. Sprawdź kod albo poproś o nowy link.", kod: "Kod ma dwa słowa i trzy cyfry, na przykład SMOK-ZAMEK-047.", zamkniete: "Ta wyprawa jest już zamknięta dla nowych osób.", pelno: "W tej wyprawie jest już 12 osób.", zaduzo: "Za dużo prób. Spróbuj za godzinę.", data: "Ta data jest za daleko albo już minęła. Zmień dzień w planie.", siec: "Brak połączenia. Spróbuj, gdy będzie internet.", etap: "Ktoś był szybszy. Odświeżyliśmy ekran.", x: "Coś nie wyszło. Spróbuj jeszcze raz." }
    },
    {
      h: "Everyone on their own phone",
      s: "Start a shared trip and send your friends a link. Everyone votes on their own phone and all of you see the same plan.",
      za: "Start a shared trip",
      mk: "I have a code",
      ko: "Trip code",
      wp: "Type the code, for example SMOK-ZAMEK-047",
      do: "Join",
      jd: "Pass one phone around",
      in: "You need the internet. Only the plan, votes and drawn names go to the server: no personal names, no location, no photos. Everything disappears 2 days after the trip.",
      ty: "you",
      or: "started the trip",
      wy: "Send the invitation",
      te: (k, m) => "Let’s plan a trip together: ".concat(m, ". Everyone votes on their own phone. Code: ").concat(k),
      kt: "Who is with you",
      gl: "Start the vote",
      cz: "When everyone has joined, the person who started the trip will open the vote.",
      wb: "Choose up to 3 places",
      wl: (n) => "Chosen: ".concat(n, " of 3"),
      od: "Cast my vote",
      zm: "Change my vote",
      ju: "Vote cast. Waiting for the others.",
      il: (a, b) => "Voted: ".concat(a, " of ").concat(b),
      ods: "Reveal the results",
      wn: "Results",
      gg: (n) => "".concat(n, " ").concat(n === 1 ? "vote" : "votes"),
      ul: "Make a plan from these places",
      cu: "Now the person who started the trip will turn this into a plan.",
      pl: "Shared plan",
      we: "Put this plan on my phone",
      mo: "Send everyone the plan from my phone",
      jz: "Vote again",
      zk: "Stop more people joining",
      ok: "Let people join",
      wj: "Leave the trip",
      us: "Delete the trip for everyone",
      np: "Are you sure? Tap again",
      pu: "There are no places in the plan yet.",
      wz: "The plan is on your phone.",
      ws: "Sent. Everyone can see this plan.",
      no: "The plan has just changed. Look at the new one and send yours again if you like.",
      kop: "Invitation copied. Paste it into a message.",
      zap: "Invitation to a shared trip",
      zad: "You will join under a drawn name, not your own.",
      nie: "Not now",
      br: "These places did not fit: ",
      ma: "We know too few places for this day to hold a vote. Change the date or the city.",
      b: { brak: "There is no such trip. Check the code or ask for a new link.", kod: "The code has two words and three digits, for example SMOK-ZAMEK-047.", zamkniete: "This trip is closed to new people.", pelno: "There are already 12 people on this trip.", zaduzo: "Too many attempts. Try again in an hour.", data: "This date is too far away or already past. Change the day in the plan.", siec: "No connection. Try again when you are online.", etap: "Someone was faster. We have refreshed the screen.", x: "Something went wrong. Try again." }
    }
  ];
  let W = null, s = null, kom = "", wpis = 0, zapr = "", wyb = [], zmien = 0, pewny = "", zajety = 0, czas = 0, rysuj = null;
  try {
    W = JSON.parse(localStorage.getItem(KL));
  } catch (e) {
  }
  if (!W || !/^[A-Z]+-[A-Z]+-\d{3}$/.test(W.kod) || !/^[0-9a-f]{40}$/.test(W.t)) W = null;
  const zap = () => {
    try {
      if (W) localStorage.setItem(KL, JSON.stringify(W));
      else localStorage.removeItem(KL);
    } catch (e) {
    }
  }, los = (n) => Math.floor(Math.random() * n), naz = (o) => PR[en()][o.p % 12] + " " + ZW[en()][o.z % 12];
  const pyt = (q) => new Promise((o, z) => {
    const c = setTimeout(() => z({ blad: "siec" }), 12e3);
    fetch(SERWER, { method: "POST", body: JSON.stringify(q) }).then((r) => r.json()).then((x) => {
      clearTimeout(c);
      if (x.blad) z(x);
      else o(x);
    }, () => {
      clearTimeout(c);
      z({ blad: "siec" });
    });
  });
  const moj = () => {
    const S = P.S(), st = S.start[0] === "@" ? P.C().start : S.start;
    return { m: S.miasto, date: S.date, from: S.from, to: S.to, jak: S.jak, pace: S.pace, start: st, i: S.items.filter((x) => x.id && !x.name && x.id.indexOf("@moje/") < 0).slice(0, 40).map((x) => [x.id, Math.round(x.t), Math.round(x.d)]) };
  };
  const ma = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const kto = (m, i) => {
    if (!ma(MIASTA, m)) return null;
    const q = MIASTA[m].miejsca;
    if (ma(q, i)) return { n: q[i].n, d: q[i].d || ["", ""], k: q[i].k };
    const c = i.split("/");
    if (c[0] !== "@x" || c[1] !== m) return null;
    const B = c[2] && c[2][0] === "a" ? window.ATRAKCJE : c[2] && c[2][0] === "j" ? window.JEDZENIE : null, L = B && ma(B, m) && ma(B[m], c[2].slice(1)) ? B[m][c[2].slice(1)] : [], x = L.filter((w) => w[0] === c.slice(3).join("/"))[0];
    return x ? { n: [x[0], x[0]], d: ["", ""], k: c[2][0] === "a" ? "r" : "z" } : null;
  };
  const wez = (x) => {
    if (x.bez) return false;
    if (x.t) {
      W = { kod: x.kod, t: x.t };
      zap();
    }
    const e0 = s && s.etap, k0 = s && s.karty.join();
    s = x;
    if (s.etap !== e0 || s.karty.join() !== k0) {
      zmien = 0;
      const j = s.osoby.filter((o) => o.nr === s.ja)[0];
      wyb = j && j.glos ? j.glos.slice() : [];
    }
    return true;
  };
  const blad = (e) => {
    const b = T[en()].b, k = e && e.blad;
    if (k === "brak" && W && !wpis && !zapr) {
      W = null;
      s = null;
      zap();
    }
    kom = k === "nowszy" ? T[en()].no : ma(b, k) ? b[k] : b.x;
  };
  const widac = () => {
    const e = document.getElementById("wsp");
    return e && e.offsetParent !== null && !document.hidden;
  };
  const zrob = (q, po) => {
    if (zajety) return;
    zajety = 1;
    kom = "";
    rys();
    pyt(q).then((x) => {
      zajety = 0;
      if (x.kod) wez(x);
      if (po) po(x);
      rys();
    }, (e) => {
      zajety = 0;
      blad(e);
      if (W && s && (e.blad === "etap" || e.blad === "nowszy")) s.v = 0;
      rys();
      if (s && !s.v) odsw();
    });
  };
  const moje = (a, q) => Object.assign({ a, kod: W.kod, t: W.t }, q || {});
  let leci = 0;
  const odsw = () => {
    if (!W || zajety || leci) return;
    leci = 1;
    pyt(moje("stan", { v: s ? s.v : 0 })).then((x) => {
      leci = 0;
      if (zajety || !W || x.kod && x.kod !== W.kod) return;
      if (wez(x)) rys();
    }, (e) => {
      leci = 0;
      if (e.blad === "brak" || !s) {
        blad(e);
        rys();
      }
    });
  };
  let tik = 0;
  setInterval(() => {
    tik++;
    if (SERWER && W && widac() && tik % (s && s.etap === "glos" ? 4 : 10) === 0) odsw();
  }, 1e3);
  document.addEventListener("visibilitychange", () => {
    if (SERWER && W && widac()) odsw();
  });
  const rys = () => {
    if (rysuj && document.getElementById("wsp")) {
      const a = document.activeElement, k = a && a.dataset && a.dataset.ws, v = a && a.dataset && a.dataset.v, p = document.getElementById("wsk"), t = p && p.value, f = p === a;
      rysuj();
      const n = document.getElementById("wsk");
      if (n && t) {
        n.value = t;
      }
      if (f && n) n.focus();
      else if (k) {
        const b = [].slice.call(document.querySelectorAll("#wsp [data-ws]")).filter((x) => x.dataset.ws === k && x.dataset.v === v)[0];
        if (b) b.focus({ preventScroll: true });
      }
    }
  };
  const plm = (q) => {
    const C = ma(MIASTA, q.m) && MIASTA[q.m], o = document.getElementById("miasto").querySelector('option[value="'.concat(q.m, '"]'));
    return "".concat(C && C.n ? C.n[en()] : o ? o.textContent : "", ", ").concat((/* @__PURE__ */ new Date(q.date + "T12:00")).toLocaleDateString(en() ? "en" : "pl", { day: "numeric", month: "long" }));
  };
  const godz = (t) => "".concat(String(Math.floor(t / 60) % 24).padStart(2, "0"), ":").concat(String(t % 60).padStart(2, "0"));
  window.WSPOLNIE = () => {
    if (!SERWER) return "";
    const l = T[en()], n = en(), e = P.esc, bt = (a, x, c, v) => '<button type="button" data-ws="'.concat(a, '"').concat(v === void 0 ? "" : ' data-v="'.concat(e(v), '"'), ' class="').concat(c || "glb", '"').concat(zajety ? " disabled" : "", ">").concat(x, "</button>");
    let h = "";
    if (zapr) h = "<h2>".concat(l.zap, '</h2><p class="wkod">').concat(e(zapr), "</p><p>").concat(l.zad, "</p>").concat(bt("przyjmij", l.do)).concat(bt("nie", l.nie, "liw"));
    else if (!W) h = "<h2>".concat(l.h, "</h2><p>").concat(l.s, "</p>").concat(wpis ? '<label for="wsk">'.concat(l.wp, '</label><input id="wsk" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="32">').concat(bt("dolacz", l.do)) : bt("nowa", l.za) + bt("mam", l.mk, "liw"), '<p class="sn">').concat(l.in, "</p>");
    else if (!s) h = "<h2>".concat(l.h, '</h2><p class="wkod">').concat(W.kod, "</p>").concat(bt("odsw", n ? "Refresh" : "Odśwież", "liw")).concat(bt("zapomnij", l.wj, "liw"));
    else {
      const org = s.ja === 1, gl = s.osoby.filter((o) => o.ma).length, ja = s.osoby.filter((o) => o.nr === s.ja)[0] || {}, K = s.karty.map((i) => ({ i, q: kto(s.plan.m, i) })).filter((x) => x.q), kr = (q) => '<small><i class="k'.concat(q.k, '"></i>').concat({ o: ["Odkrywaj", "Discover"], r: ["Ruszaj", "Move"], w: ["Odpoczywaj", "Rest"], z: ["Smakuj", "Taste"] }[q.k][n], "</small>");
      h = '<p class="sn">'.concat(plm(s.plan), "</p><h2>").concat(l.ko, '</h2><p class="wkod">').concat(s.kod, "</p>").concat(s.zamk ? "" : bt("zapros", l.wy));
      if (s.etap === "glos") {
        const g = ja.ma && !zmien;
        h += "<h3>".concat(g ? l.ju : l.wb, "</h3><p>").concat(l.il(gl, s.osoby.length)).concat(g ? "" : ". " + l.wl(wyb.length), '</p><div class="glk">').concat(K.map((x) => '<button type="button" data-ws="k" data-v="'.concat(e(x.i), '" aria-pressed="').concat(wyb.indexOf(x.i) >= 0, '"').concat(g ? " disabled" : "", ">").concat(kr(x.q), "<b>").concat(e(x.q.n[n]), "</b><span>").concat(e(x.q.d[n]), "</span></button>")).join(""), "</div>").concat(g ? bt("zmien", l.zm, "liw") : wyb.length ? bt("glos", l.od) : "").concat(org && gl ? bt("odslon", l.ods, ja.ma && !zmien ? "glb" : "liw") : "");
      } else if (s.etap === "wynik") {
        const L = licz();
        h += "<h3>".concat(l.wn, '</h3><ol class="glo">').concat(L.filter((x) => x.g).map((x) => "<li>".concat(kr(x.q), "<b>").concat(e(x.q.n[n]), "</b><small>").concat(l.gg(x.g), "</small></li>")).join(""), "</ol>").concat(org ? bt("uloz", l.ul) + bt("karty", l.jz, "liw") : "<p>".concat(l.cu, "</p>"));
      } else h += org ? bt("karty", l.gl) : "<p>".concat(l.cz, "</p>");
      const pi = s.plan.i.map((x) => ({ x, q: kto(s.plan.m, x[0]) })).filter((x) => x.q).sort((a, b) => a.x[1] - b.x[1]);
      h += "<h3>".concat(l.pl, "</h3>").concat(pi.length ? '<ol class="wpl">'.concat(pi.map((p) => "<li><small>".concat(godz(p.x[1]), "</small> <b>").concat(e(p.q.n[n]), "</b></li>")).join(""), "</ol>").concat(bt("wez", l.we)) : "<p>".concat(l.pu, "</p>")).concat(bt("moj", l.mo, "liw"));
      h += "<h3>".concat(l.kt, '</h3><ul class="wos">').concat(s.osoby.map((o) => "<li><b>".concat(naz(o), "</b>").concat(o.nr === s.ja ? ", ".concat(l.ty) : "").concat(o.nr === 1 ? ", ".concat(l.or) : "").concat(s.etap === "glos" && o.ma ? " ✓" : "", "</li>")).join(""), "</ul>").concat(org ? bt("zamknij", s.zamk ? l.ok : l.zk, "liw") : "").concat(bt(org ? "usun" : "wyjdz", pewny ? l.np : org ? l.us : l.wj, "liw"), '<p class="sn">').concat(l.in, "</p>");
    }
    return '<div class="wrap gls wsn" id="wsp"><p id="wskom" role="status">'.concat(e(kom), "</p>").concat(h).concat(W || zapr ? "" : '<h3 class="wjd">'.concat(l.jd, "</h3>"), "</div>");
  };
  const licz = () => {
    const g = {};
    s.osoby.forEach((o) => (o.glos || []).forEach((i) => {
      g[i] = (g[i] || 0) + 1;
    }));
    return s.karty.map((i, j) => ({ i, j, g: g[i] || 0, q: kto(s.plan.m, i) })).filter((x) => x.q).sort((a, b) => b.g - a.g || a.j - b.j);
  };
  const zPlanu = (q) => {
    P.zLinku({ m: q.m, date: q.date, from: q.from, to: q.to, jak: q.jak, pace: q.pace, start: q.start, i: q.i.filter((x) => kto(q.m, x[0])) });
  };
  const karty = () => {
    const o = GLOSUJ.pula(), w = [], mies = (A) => {
      for (let i = A.length - 1; i > 0; i--) {
        const j = los(i + 1), t = A[i];
        A[i] = A[j];
        A[j] = t;
      }
      return A;
    }, bi = (k, n) => mies(o[k].filter((x) => w.indexOf(x.i) < 0 && kto(P.S().miasto, x.i))).slice(0, n).forEach((x) => w.push(x.i));
    bi("o", 3);
    bi("r", 2);
    bi("w", 2);
    bi("z", 1);
    ["o", "r", "w", "z"].forEach((k) => {
      if (w.length < 8) bi(k, 8 - w.length);
    });
    return mies(w);
  };
  const kopiuj = (x) => {
    const o = () => {
      kom = T[en()].kop;
      rys();
    }, z = () => {
      kom = x;
      rys();
    };
    try {
      navigator.clipboard.writeText(x).then(o, z);
    } catch (e) {
      z();
    }
  };
  WSPOLNIE.klik = (b, r) => {
    rysuj = r;
    const a = b.dataset.ws, v = b.dataset.v, l = T[en()];
    if (a !== "usun" && a !== "wyjdz") pewny = "";
    if (a !== "k") kom = "";
    const ja0 = { p: los(12), z: los(12) }, wejdz = (k) => zrob(Object.assign({ a: "dolacz", kod: k }, ja0), () => {
      wpis = 0;
      zapr = "";
    });
    if (a === "nowa") zrob(Object.assign({ a: "nowa", plan: moj() }, ja0));
    else if (a === "mam") {
      wpis = 1;
      rys();
      const i = document.getElementById("wsk");
      if (i) i.focus();
    } else if (a === "dolacz") {
      const k = document.getElementById("wsk").value.toUpperCase().replace(/Ż/g, "Z").replace(/Ó/g, "O").replace(/Ł/g, "L").replace(/Ś/g, "S").replace(/Ą/g, "A").replace(/Ę/g, "E").replace(/Ć/g, "C").replace(/Ń/g, "N").replace(/Ź/g, "Z").trim().replace(/[^A-Z0-9]+/g, "-");
      if (!/^[A-Z]{2,12}-[A-Z]{2,12}-\d{3}$/.test(k)) {
        kom = l.b.kod;
        rys();
      } else wejdz(k);
    } else if (a === "przyjmij") wejdz(zapr);
    else if (a === "nie") {
      zapr = "";
      rys();
    } else if (a === "odsw") odsw();
    else if (a === "zapomnij") {
      W = null;
      s = null;
      zap();
      rys();
    } else if (a === "zapros") {
      const t = l.te(s.kod, plm(s.plan)) + "\n" + ADR + "#r=" + s.kod;
      if (navigator.share) navigator.share({ text: t }).catch((e) => {
        if (e.name !== "AbortError") kopiuj(t);
      });
      else kopiuj(t);
    } else if (a === "karty") {
      if (P.S().miasto !== s.plan.m || P.S().date !== s.plan.date) zPlanu(s.plan);
      const k = karty();
      if (k.length < 4) {
        kom = l.ma;
        rys();
      } else zrob(moje("karty", { karty: k }));
    } else if (a === "k") {
      const i = wyb.indexOf(v);
      if (i >= 0) wyb.splice(i, 1);
      else if (wyb.length < 3) wyb.push(v);
      rys();
    } else if (a === "glos") zrob(moje("glos", { glos: wyb }), () => {
      zmien = 0;
    });
    else if (a === "zmien") {
      zmien = 1;
      rys();
    } else if (a === "odslon") zrob(moje("odslon"));
    else if (a === "uloz") {
      if (P.S().miasto !== s.plan.m || P.S().date !== s.plan.date) zPlanu(s.plan);
      const L = licz().filter((x) => x.g).slice(0, 6).map((x) => x.i), u = { need: (P.S().need || []).filter((x) => x !== "near" && x !== "free") };
      P.przepis(u, L);
      const w = P.plan().map((x) => x.key), br = L.filter((i) => w.indexOf(i) < 0).map((i) => kto(s.plan.m, i).n[en()]);
      zrob(moje("plan", { v: s.v, plan: moj() }), () => {
        kom = l.ws + (br.length ? " " + l.br + br.join(", ") + "." : "");
      });
    } else if (a === "wez") {
      zPlanu(s.plan);
      kom = l.wz;
      rys();
    } else if (a === "moj") zrob(moje("plan", { v: s.v, plan: moj() }), () => {
      kom = l.ws;
    });
    else if (a === "zamknij") zrob(moje("zamknij", { zamk: s.zamk ? 0 : 1 }));
    else if (a === "usun" || a === "wyjdz") {
      if (!pewny) {
        pewny = a;
        rys();
      } else {
        pewny = "";
        zrob(moje(a), () => {
          W = null;
          s = null;
          zap();
        });
      }
    }
  };
  WSPOLNIE.sama = () => !!(W || zapr);
  WSPOLNIE.start = (r) => {
    rysuj = r;
    if (SERWER && W && !s) odsw();
  };
  const patrz = () => {
    const h = location.hash;
    if (!SERWER || h.slice(0, 3) !== "#r=") return;
    const k = h.slice(3).toUpperCase();
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch (e) {
    }
    if (!/^[A-Z]{2,12}-[A-Z]{2,12}-\d{3}$/.test(k)) return;
    if (!W || W.kod !== k) zapr = k;
    if (window.IDZ) IDZ("r", "glo");
  };
  addEventListener("hashchange", patrz);
  window.WSPOLNIESTART = patrz;
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en"), KL = "pnw-para-1";
  const T = [
    {
      h: "We dwoje",
      s: "Czas tylko dla Was. Bez pośpiechu i bez listy zadań.",
      r: "Randka niespodzianka",
      rs: "Wybierzcie nastrój, a aplikacja ułoży trzy przystanki i zachowa je w tajemnicy. Odsłaniacie po jednym.",
      na: { s: "Spokojnie", c: "Z ciekawością", a: "Aktywnie", j: "Smacznie" },
      br: "Na ten dzień znamy tu za mało miejsc na niespodziankę. Zmieńcie datę, godziny albo miasto.",
      dz: "Randka jest gotowa. Pierwsza wskazówka czeka.",
      ws: (a, b) => "Wskazówka ".concat(a, " z ").concat(b),
      st: "Przystanek",
      od: "Odsłońcie miejsce",
      nas: "Dalej, następna wskazówka",
      zm: "Zamknięte albo nie dla nas, zamieńcie",
      zmb: "Nie mamy już nic na zamianę w pobliżu.",
      zmo: "Zamienione na inne miejsce.",
      pr: "Prowadź",
      odl: (m) => m < 150 ? "To tuż obok." : "W linii prostej około ".concat(m < 1e3 ? Math.round(m / 50) * 50 + " m" : (m / 1e3).toFixed(1).replace(".", ",") + " km", "."),
      sk: (n) => "Zaczynacie tutaj: ".concat(n, "."),
      ko: "To była cała niespodzianka.",
      kos: "Powiedzcie sobie, który przystanek był najlepszy i dlaczego.",
      pl: "Zrób z tego przepis na dzień",
      pi: "Przybij pieczątkę",
      no: "Nowa randka",
      go: "Godziny i ceny sprawdź przed wejściem.",
      za: "Wyślij zaproszenie",
      zat: (d, h, m) => "Zapraszam Cię na randkę niespodziankę: ".concat(d, ", godzina ").concat(h, ", ").concat(m, ". Dokąd idziemy? To zostaje tajemnicą."),
      sko: "Skopiowane. Wklej w wiadomości.",
      nie: "Nie udało się skopiować. Tekst zaproszenia:",
      z: "Zachód słońca",
      zz: (d, h) => "".concat(d, " słońce zachodzi o ").concat(h, "."),
      zp: (h) => "Bądźcie na miejscu około ".concat(h, ", wtedy światło jest najładniejsze."),
      zw: "Dobre miejsca na ten moment",
      zn: "Nie znamy tu punktu widokowego, więc wybraliśmy zieleń i wodę.",
      zu: "Po zmroku weźcie latarkę i wracajcie oświetloną drogą.",
      zc: (km) => "".concat(km, " km od startu"),
      zb: "Nie znamy tu jeszcze dobrego miejsca na zachód.",
      p: "Pytanie do siebie",
      ps: "Odpowiada najpierw jedno, potem drugie. Druga osoba tylko słucha.",
      pk: ["Na luzie", "Wspomnienia", "Marzenia"],
      pn: "Następne pytanie",
      o: "Pomysł na dzień",
      os: "Wybierzcie okazję, a plan ułoży się od nowa.",
      ok: { randka: "Randka", pierwsza: "Pierwsza randka", rocznica: "Rocznica", wieczor: "Wieczór po pracy", aktyw: "Aktywny dzień", zareczyny: "Zaręczyny", deszcz: "Deszczowy dzień", darmo: "Bez wydawania" },
      f: { water: "Będzie blisko do wody.", view: "Przygotujcie aparat. Będzie na co patrzeć.", temple: "Tam mówi się ciszej.", muz: "Weźcie ze sobą ciekawość. Będzie co oglądać.", tech: "Ktoś kiedyś wymyślił coś niezwykłego.", old: "To miejsce pamięta więcej niż Wy oboje razem.", green: "Będzie zielono i spokojnie. Nie idźcie za szybko.", sport: "Przydadzą się wygodne ubrania.", cafe: "Pora usiąść naprzeciwko siebie.", food: "Mamy nadzieję, że jesteście głodni.", ice: "Będzie słodko.", x: "Tego nie zdradzimy. Po prostu chodźcie." }
    },
    {
      h: "Just us two",
      s: "Time just for you. No rush and no to-do list.",
      r: "Surprise date",
      rs: "Pick a mood and the app will choose three stops and keep them secret. Reveal them one by one.",
      na: { s: "Calm", c: "Curious", a: "Active", j: "Tasty" },
      br: "We know too few places here for a surprise on this day. Change the date, the hours or the city.",
      dz: "Your date is ready. The first clue is waiting.",
      ws: (a, b) => "Clue ".concat(a, " of ").concat(b),
      st: "Stop",
      od: "Reveal the place",
      nas: "Next clue",
      zm: "Closed or not for us, swap it",
      zmb: "We have nothing else nearby to swap in.",
      zmo: "Swapped for another place.",
      pr: "Directions",
      odl: (m) => m < 150 ? "It is very close." : "About ".concat(m < 1e3 ? Math.round(m / 50) * 50 + " m" : (m / 1e3).toFixed(1) + " km", " in a straight line."),
      sk: (n) => "You start here: ".concat(n, "."),
      ko: "That was the whole surprise.",
      kos: "Tell each other which stop was the best and why.",
      pl: "Turn it into a day recipe",
      pi: "Add a stamp",
      no: "New date",
      go: "Check hours and prices before you go in.",
      za: "Send an invitation",
      zat: (d, h, m) => "I am inviting you on a surprise date: ".concat(d, ", ").concat(h, ", ").concat(m, ". Where are we going? That stays a secret."),
      sko: "Copied. Paste it into a message.",
      nie: "Copying did not work. Invitation text:",
      z: "Sunset",
      zz: (d, h) => "".concat(d, ": the sun sets at ").concat(h, "."),
      zp: (h) => "Be there around ".concat(h, ", that is when the light is at its best."),
      zw: "Good places for that moment",
      zn: "We do not know a viewpoint here, so we chose greenery and water.",
      zu: "Take a torch for after dark and go back along a lit path.",
      zc: (km) => "".concat(km, " km from the start"),
      zb: "We do not know a good sunset spot here yet.",
      p: "A question for each other",
      ps: "One answers first, then the other. The second person just listens.",
      pk: ["Light", "Memories", "Dreams"],
      pn: "Next question",
      o: "An idea for the day",
      os: "Choose the occasion and the plan will be made anew.",
      ok: { randka: "Date", pierwsza: "First date", rocznica: "Anniversary", wieczor: "Evening after work", aktyw: "Active day", zareczyny: "Proposal", deszcz: "Rainy day", darmo: "No spending" },
      f: { water: "Water will be close by.", view: "Get your camera ready. There will be something to look at.", temple: "People speak more quietly there.", muz: "Bring your curiosity. There will be plenty to see.", tech: "Somebody once invented something remarkable.", old: "This place remembers more than the two of you together.", green: "It will be green and calm. Do not walk too fast.", sport: "Comfortable clothes will help.", cafe: "Time to sit down across from each other.", food: "We hope you are hungry.", ice: "It will be sweet.", x: "We will not tell. Just go." }
    }
  ];
  const Q = [
    [["Co Cię dziś rozśmieszyło?", "What made you laugh today?"], ["Jaki smak kojarzy Ci się z wakacjami?", "What taste reminds you of holidays?"], ["Gdybyśmy mieli teraz otworzyć małą knajpkę, co byłoby w karcie?", "If we opened a little eatery right now, what would be on the menu?"], ["Jaka piosenka pasuje do dzisiejszego dnia?", "What song fits today?"], ["Co wychodzi Ci lepiej, niż wszyscy myślą?", "What are you better at than people think?"], ["Co chcesz zjeść na ostatnim piętrze najwyższej wieży?", "What would you eat on the top floor of the tallest tower?"], ["Który bohater filmowy pasowałby do nas na wyprawę?", "Which film character would fit in on a trip with us?"], ["Co w tym mieście najbardziej do mnie pasuje?", "What in this city suits me best?"]],
    [["Od kiedy wiesz, że dobrze nam razem?", "Since when have you known we are good together?"], ["Która nasza wspólna droga była najlepsza?", "Which of our journeys was the best?"], ["Jaki drobiazg ode mnie pamiętasz do dziś?", "What little thing from me do you still remember?"], ["Kiedy poczuliśmy, że naprawdę możemy na siebie liczyć?", "When did we feel we could truly rely on each other?"], ["Jaki dzień chcesz przeżyć jeszcze raz?", "Which day would you gladly live again?"], ["Co z dzieciństwa chcesz mi kiedyś pokazać?", "What from your childhood would you like to show me one day?"], ["Jaka nasza wpadka dziś już tylko śmieszy?", "Which of our mishaps is simply funny now?"], ["Za co chcesz mi podziękować, a jeszcze nie było okazji?", "What would you like to thank me for but have not yet?"]],
    [["Dokąd pojedziemy, gdy nie będzie trzeba liczyć dni urlopu?", "Where will we go when we need not count days off?"], ["Czego chcesz się nauczyć razem ze mną?", "What would you like to learn with me?"], ["Jak wygląda nasza idealna niedziela za dziesięć lat?", "What does our perfect Sunday look like in ten years?"], ["Jaki mały zwyczaj możemy zacząć od jutra?", "What small habit could we start tomorrow?"], ["Na co masz ochotę, gdy nikt nie patrzy?", "What do you feel like doing when nobody is watching?"], ["O czym marzysz, a rzadko mówisz?", "What do you dream of but rarely mention?"], ["Jakie miejsce chcesz zobaczyć o wschodzie słońca?", "Which place would you like to see at sunrise?"], ["Czego życzysz nam na najbliższy rok?", "What do you wish for us in the coming year?"]]
  ];
  const NA = { s: ["w", "o", "z"], c: ["o", "o", "z"], a: ["r", "r", "z"], j: ["z", "o", "z"] };
  let R = null, kom = "", pk = 0, pq = Math.floor(Math.random() * 8), zap = "";
  const dobra = (r) => r && Array.isArray(r.I) && r.I.length === 3 && r.I.every((x) => x && typeof x.i === "string" && Array.isArray(x.n) && Array.isArray(x.d) && Array.isArray(x.a) && x.a.length === 2 && x.a.every((y) => typeof y === "number")) && typeof r.m === "string" && Object.prototype.hasOwnProperty.call(MIASTA, r.m) && Object.prototype.hasOwnProperty.call(NA, r.t) && r.k >= 0 && r.k <= 3;
  try {
    const r = JSON.parse(localStorage.getItem(KL));
    if (dobra(r)) R = r;
  } catch (e) {
  }
  const zapisz = () => {
    try {
      if (R) localStorage.setItem(KL, JSON.stringify(R));
      else localStorage.removeItem(KL);
    } catch (e) {
    }
  };
  const los = (L) => L[Math.floor(Math.random() * L.length)], ko = () => Math.cos(P.C().lat * Math.PI / 180), odl = (a, b) => Math.hypot((a[0] - b[0]) * ko(), a[1] - b[1]) * 1.1132;
  const start = () => {
    const C = P.C();
    return C.P[P.S().start] || C.P[C.start];
  };
  const pula = () => {
    const o = GLOSUJ.pula(), M = P.C().miejsca;
    for (const k in o) o[k] = o[k].filter((x) => !/plac(yk)? zabaw|sala zabaw|jordanow|trampolin|kulk|dzieci|dziecka|quad|kids|jumper|jump|ciuchcia|kolorowy świat|piłeczki|bajkow|figloraj|dinozaur|fun ?park/i.test(x.n[0]) && !(M[x.i] && (M[x.i].g || []).indexOf("kids") >= 0 && (M[x.i].g || []).length < 2));
    return o;
  };
  const wybierz = (o, k, skad, juz) => {
    let L = o[k].filter((x) => juz.indexOf(x.i) < 0 && juz.indexOf(x.n[0]) < 0);
    if (k === "z") {
      const D = L.filter((x) => !/piekarni|na wynos|sklep|fit cake/i.test(x.n[0]));
      if (D.length > 1) L = D;
    }
    return los(L.map((x) => [odl(x.a, skad), x]).sort((a, b) => a[0] - b[0]).slice(0, 6).map((x) => x[1]));
  };
  const uloz = (t) => {
    const o = pula(), I = [], juz = [];
    let s = start();
    for (const k of NA[t]) {
      const x = wybierz(o, k, s, juz) || wybierz(o, k === "o" ? "w" : "o", s, juz);
      if (!x) return null;
      I.push({ i: x.i, n: x.n, d: x.d, a: x.a, k });
      juz.push(x.i, x.n[0]);
      s = x.a;
    }
    return I;
  };
  const wsk = (x) => {
    const f = T[en()].f, q = P.C().miejsca[x.i], g = q && q.g || [];
    if (q && q.k === "z" || x.i.indexOf("/j") > 0) return g.indexOf("ice") >= 0 || /\/jl\//.test(x.i) ? f.ice : g.indexOf("cafe") >= 0 || /\/jw\//.test(x.i) ? f.cafe : f.food;
    if (x.i.indexOf("/a") > 0) return f.sport;
    const k = ["view", "water", "temple", "muz", "tech", "old", "green", "sport"].filter((y) => g.indexOf(y) >= 0)[0];
    return f[k] || f.x;
  };
  const hm = (m) => Math.floor(m / 60) + ":" + String(Math.round(m) % 60).padStart(2, "0"), dzien = () => (/* @__PURE__ */ new Date(P.S().date + "T12:00")).toLocaleDateString(en() ? "en" : "pl", { weekday: "long", day: "numeric", month: "long" }), duza = (x) => x[0].toUpperCase() + x.slice(1);
  const gps = (a) => {
    const b = P.C().baza;
    return (b[1] + a[1] / 1e5).toFixed(5) + "," + (b[0] + a[0] / 1e5).toFixed(5);
  }, mapa = (a) => '<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='.concat(gps(a), '">').concat(T[en()].pr, "</a>");
  const zach = () => P.naDzis(P.S().date, (hrs, sun) => {
    const C = P.C(), M = C.miejsca, s = start(), f = (t) => Object.keys(M).filter((i) => {
      const q = M[i], g = q.g || [];
      if (i[0] === "@" || q.kosc || q.mapa || q.food || !q.out || q.we || q.fix || q.sez && q.sez.indexOf(+P.S().date.slice(5, 7)) < 0 || !C.P[q.pt || i] || !t.some((x) => g.indexOf(x) >= 0) || /plac zabaw|cmentarz/i.test(q.n[0]) || /ogród (botan|zoo|dendro)|zoo|skansen/i.test(q.n[0]) && !q.h) return false;
      const h = hrs(i);
      return h !== null && !(h && h[1] < sun + 10);
    }).map((i) => ({ i, a: C.P[M[i].pt || i] })).map((x) => Object.assign(x, { m: odl(x.a, s) })).filter((x) => x.m < 15e3).sort((a, b2) => a.m - b2.m).slice(0, 3);
    let L = f(["view"]), b = 0;
    if (!L.length) {
      L = f(["water", "green"]);
      b = 1;
    }
    return { sun: Math.round(sun), L, b };
  });
  window.PARY2 = () => {
    const l = T[en()], n = en(), e = P.esc, C = P.C(), M = C.miejsca, S = P.S();
    let h = "";
    if (R && R.m !== S.miasto) R = null;
    if (!R) h = "<p>".concat(l.rs, '</p><div class="lif">').concat(Object.keys(NA).map((x) => '<button type="button" data-pa="los" data-v="'.concat(x, '">').concat(l.na[x], "</button>")).join(""), '</div><button type="button" class="liw" data-pa="za">').concat(l.za, "</button>");
    else {
      const od = R.I.slice(0, R.k), nx = R.o ? null : R.I[R.k];
      h = (od.length ? '<ol class="glo">'.concat(od.map((x, i) => "<li><small>".concat(l.st, " ").concat(i + 1, "</small><b>").concat(e(x.n[n]), "</b><p>").concat(e(x.d[n]), "</p>").concat(mapa(x.a), "</li>")).join(""), "</ol>") : "") + (R.k === 3 && R.o ? '<p id="paw" tabindex="-1"><b>'.concat(l.ko, "</b> ").concat(l.kos, '</p><div class="lib"><button type="button" data-pa="pl">').concat(l.pl, '</button><button type="button" data-pa="pi">').concat(l.pi, "</button></div>") : R.o ? '<button type="button" class="glb" data-pa="dal">'.concat(l.nas, "</button>") : nx ? '<div class="paw" id="paw" tabindex="-1"><small>'.concat(l.ws(R.k + 1, 3), "</small><b>").concat(wsk(nx), "</b><p>").concat(R.k ? "" : l.sk(e(M[S.start] ? M[S.start].n[n] : C.nazwa[n])) + " ").concat(l.odl(odl(nx.a, R.k ? R.I[R.k - 1].a : R.s)), '</p></div><button type="button" class="glb" data-pa="od">').concat(l.od, "</button>") : "") + (R.o && R.k ? '<button type="button" class="glp" data-pa="zm">'.concat(l.zm, "</button>") : "") + ' <button type="button" class="glp" data-pa="no">'.concat(l.no, '</button><p class="sn">').concat(l.go, "</p>");
    }
    const z = zach(), km = (x) => (x.m / 1e3).toFixed(1).replace(".", n ? "." : ",");
    return '<div class="wrap gls par"><h2>'.concat(l.h, "</h2><p>").concat(l.s, '</p><h3 id="par1">').concat(l.r, '</h3><p id="pak" role="status">').concat(kom, "</p>").concat(h, "\n<h3>").concat(l.z, "</h3><p><b>").concat(l.zz(duza(dzien()), hm(z.sun)), "</b> ").concat(l.zp(hm(z.sun - 30)), "</p>").concat(z.L.length ? "<p>".concat(z.b ? l.zn : l.zw, ':</p><ul class="paz">').concat(z.L.map((x) => "<li><b>".concat(e(M[x.i].n[n]), '</b><p class="sn">').concat(l.zc(km(x)), "</p>").concat(mapa(x.a), "</li>")).join(""), '</ul><p class="sn">').concat(l.zu, "</p>") : "<p>".concat(l.zb, "</p>"), "\n<h3>").concat(l.p, '</h3><div class="lif">').concat(l.pk.map((x, i) => '<button type="button" data-pa="pk" data-v="'.concat(i, '" aria-pressed="').concat(pk === i, '">').concat(x, "</button>")).join(""), '</div><p class="paw" id="pap" role="status"><b>').concat(Q[pk][pq][n], '</b></p><button type="button" class="liw" data-pa="pn">').concat(l.pn, '</button><p class="sn">').concat(l.ps, "</p>\n<h3>").concat(l.o, "</h3><p>").concat(l.os, '</p><div class="lif">').concat(Object.keys(l.ok).map((x) => '<button type="button" data-pa="ok" data-v="'.concat(x, '">').concat(l.ok[x], "</button>")).join(""), "</div></div>");
  };
  const wys = (x) => {
    const l = T[en()];
    if (navigator.share) return navigator.share({ text: x }).catch(() => {
    });
    const zle = () => {
      kom = l.nie + " " + P.esc(x);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(x).then(() => {
      kom = l.sko;
    }, zle);
    zle();
    return Promise.resolve();
  };
  PARY2.klik = (b, rys) => {
    const g = b.dataset.pa, v = b.dataset.v, l = T[en()];
    let cel = "#paw";
    kom = "";
    if (g === "los") {
      const I = uloz(v);
      if (I) {
        R = { m: P.S().miasto, t: v, I, k: 0, o: 0, s: start() };
        kom = l.dz;
      } else {
        kom = l.br;
        cel = "#pak";
      }
    } else if (g === "od") {
      R.k++;
      R.o = 1;
      if (R.k < 3) cel = "[data-pa=dal]";
    } else if (g === "dal") R.o = 0;
    else if (g === "no") {
      R = null;
      cel = "[data-pa=los]";
    } else if (g === "zm") {
      const x2 = R.I[R.k - 1], y = wybierz(pula(), x2.k, R.k > 1 ? R.I[R.k - 2].a : R.s, R.I.map((q) => q.i).concat(R.I.map((q) => q.n[0]), R.b || []));
      if (y) {
        R.b = (R.b || []).concat([x2.i]);
        R.I[R.k - 1] = { i: y.i, n: y.n, d: y.d, a: y.a, k: x2.k };
        kom = l.zmo;
      } else kom = l.zmb;
      cel = "#pak";
    } else if (g === "pl") {
      const I = R.I.map((x2) => x2.i), u = { need: (P.S().need || []).filter((x2) => x2 !== "near" && x2 !== "free") };
      DZIEN.start(u, I);
      return;
    } else if (g === "pi") {
      IDZ("o", "pas", "tusz");
      setTimeout(() => {
        const x2 = document.querySelector("#tusz [data-o=dwa]");
        if (x2) {
          x2.click();
        }
      }, 60);
      return;
    } else if (g === "za") {
      const S = P.S();
      wys(l.zat(dzien(), S.from, P.C().nazwa[en()])).then(rys);
      return;
    } else if (g === "pk") {
      pk = +v;
      pq = Math.floor(Math.random() * Q[pk].length);
      cel = '[data-pa=pk][data-v="'.concat(v, '"]');
    } else if (g === "pn") {
      pq = (pq + 1) % Q[pk].length;
      cel = "[data-pa=pn]";
    } else if (g === "ok") {
      P.okazja("duo", v);
      IDZ("r", "plan");
      return;
    }
    zapisz();
    rys();
    const x = document.querySelector("#lis " + cel);
    if (x) {
      if (x.tabIndex < 0 || x.tagName === "P") x.tabIndex = -1;
      x.focus({ preventScroll: true });
      if (x.getBoundingClientRect().bottom > innerHeight || x.getBoundingClientRect().top < 0) x.scrollIntoView({ block: "center" });
    }
  };
  PARY2.czysc = () => {
    kom = "";
  };
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en"), KL = "pnw-stud-1", IC = "https://www.intercity.pl/pl/site/dla-pasazera/oferty/krajowe/oferta-dla-studentow.html";
  const T = [
    {
      h: "Dla studentów",
      s: "Dużo wrażeń, mało wydatków i zero długiego planowania.",
      w: "Losuj nam wieczór",
      ws: "Trzy punkty na wieczór. Co się podoba, zostawiacie, resztę losujecie jeszcze raz.",
      wl: "Losuj wieczór",
      wj: "Losuj resztę jeszcze raz",
      wn: "Zacznij od nowa",
      rz: ["Na dobry początek", "Główny punkt", "Na koniec"],
      zo: "Zostaje",
      go: "Wieczorem sprawdź godziny i ceny, zanim wyjdziesz.",
      br: "Na ten wieczór znamy tu za mało miejsc. Zmieńcie datę albo miasto.",
      got: "Wylosowane. Zostawcie to, co Wam pasuje.",
      ws2: "Wszystko zostaje. Odznaczcie coś, żeby losować dalej.",
      pl: "Zrób z tego przepis na dzień",
      wy: "Wyślij ekipie",
      wt: (m, L) => "Nasz wieczór, ".concat(m, ": ").concat(L.join(", potem "), ". Idziecie?"),
      pr: "Prowadź",
      z: "Dzień za zero",
      zs: "Te miejsca obejrzycie za darmo. Wejście do środka może kosztować.",
      zp: "Ułóż dzień bez wydawania",
      zb: "Nie znamy tu jeszcze darmowych miejsc w pobliżu.",
      zm: "Bary mleczne w okolicy:",
      km: (x) => x + " km od startu",
      f: "Misje ze zdjęciem",
      fs: "Trzy misje na dziś. Zdjęcia robicie swoim aparatem i zostają u Was. Bez twarzy obcych ludzi i bez wspinania się po niczym.",
      fl: "Losuj trzy misje",
      fn: "Nowe misje",
      fo: "Zrobione",
      fk: "Komplet! Należy się pieczątka.",
      fp: "Przybij pieczątkę",
      fr: "Rzuć wyzwanie innej ekipie",
      ft: (m, L) => "Wyzwanie dla Waszej ekipy, ".concat(m, ". Trzy zdjęcia: ").concat(L.map((x, i) => i + 1 + ") " + x).join(" "), " Kto pierwszy?"),
      k: "Kto dziś co robi?",
      ks: "Ile osób idzie? Ustawcie się w kolejności i losujcie.",
      kl: "Losuj zadania",
      os: (n) => "Osoba " + n,
      ro: ["wybiera jedzenie", "prowadzi do pierwszego punktu", "robi zdjęcia", "wybiera muzykę na drogę", "pilnuje godziny powrotu", "opowiada coś o tym miejscu", "wymyśla hasło ekipy", "ma dziś spokój"],
      o: "Pomysł na dzień",
      ok: { okno: "Okienko między zajęciami", wieczor: "Wieczorne wyjście", nowi: "Poznajemy nowe miasto", aktyw: "Aktywny dzień", sesja: "Przerwa w sesji", deszcz: "Deszczowy dzień" },
      n: "Zniżki, o które warto pytać",
      nl: ['<b>Pociągi:</b> 51% zniżki w 2. klasie do ukończenia 26 lat, z ważną legitymacją studencką lub mLegitymacją. <a target="_blank" rel="noopener" href="'.concat(IC, '">Źródło: PKP Intercity</a>'), "<b>Komunikacja miejska:</b> zasady ustala każde miasto. Sprawdź u przewoźnika.", "<b>Muzea, kina, baseny:</b> pytaj w kasie o bilet studencki, a w muzeum także o dzień bezpłatnego wstępu."],
      sko: "Skopiowane. Wklej w wiadomości.",
      nie: "Nie udało się skopiować. Tekst:"
    },
    {
      h: "For students",
      s: "Plenty to do, little to spend and no long planning.",
      w: "Draw our evening",
      ws: "Three stops for the evening. Keep what you like and draw the rest again.",
      wl: "Draw an evening",
      wj: "Draw the rest again",
      wn: "Start over",
      rz: ["To begin with", "The main thing", "To finish"],
      zo: "Keep",
      go: "Check evening hours and prices before you leave.",
      br: "We know too few places here for this evening. Change the date or the city.",
      got: "Drawn. Keep what suits you.",
      ws2: "Everything is kept. Untick something to draw again.",
      pl: "Turn it into a day recipe",
      wy: "Send to the crew",
      wt: (m, L) => "Our evening, ".concat(m, ": ").concat(L.join(", then "), ". Are you in?"),
      pr: "Directions",
      z: "A day for nothing",
      zs: "You can see these places for free. Going inside may cost money.",
      zp: "Plan a day without spending",
      zb: "We do not know free places nearby here yet.",
      zm: "Milk bars nearby:",
      km: (x) => x + " km from the start",
      f: "Photo missions",
      fs: "Three missions for today. You take photos with your own camera and they stay with you. No strangers’ faces and no climbing on things.",
      fl: "Draw three missions",
      fn: "New missions",
      fo: "Done",
      fk: "All three! You have earned a stamp.",
      fp: "Add a stamp",
      fr: "Challenge another crew",
      ft: (m, L) => "A challenge for your crew, ".concat(m, ". Three photos: ").concat(L.map((x, i) => i + 1 + ") " + x).join(" "), " Who will be first?"),
      k: "Who does what today?",
      ks: "How many of you are going? Line up and draw.",
      kl: "Draw the jobs",
      os: (n) => "Person " + n,
      ro: ["chooses the food", "leads the way to the first stop", "takes the photos", "chooses music for the way", "watches the time to go home", "tells a story about this place", "invents a crew motto", "gets a day off"],
      o: "An idea for the day",
      ok: { okno: "A gap between classes", wieczor: "Evening out", nowi: "New in town", aktyw: "Active day", sesja: "Break from exams", deszcz: "Rainy day" },
      n: "Discounts worth asking about",
      nl: ['<b>Trains:</b> 51% off in 2nd class until you turn 26, with a valid Polish student card or mLegitymacja. <a target="_blank" rel="noopener" href="'.concat(IC, '">Source: PKP Intercity (Polish)</a>'), "<b>City transport:</b> each city sets its own rules. Check with the operator.", "<b>Museums, cinemas, pools:</b> ask at the desk for a student ticket, and in museums also about the free admission day."],
      sko: "Copied. Paste it into a message.",
      nie: "Copying did not work. Text:"
    }
  ];
  const MI = [["Cała ekipa odbita w szybie albo kałuży.", "The whole crew reflected in a window or a puddle."], ["Wasze cienie jako jeden wielki stwór.", "Your shadows as one big creature."], ["Napis, który brzmi jak tytuł filmu.", "A sign that sounds like a film title."], ["Odtwórzcie pozę pomnika.", "Copy the pose of a statue."], ["Coś w kolorze Waszej uczelni.", "Something in the colour of your university."], ["Najstarsza data, jaką znajdziecie na budynku.", "The oldest date you can find on a building."], ["Zdjęcie jak z okładki płyty.", "A photo like an album cover."], ["Jedzenie, które wygląda lepiej niż w reklamie.", "Food that looks better than in an advert."], ["Drzwi, za którymi chcielibyście mieszkać.", "A door you would like to live behind."], ["Liczba większa niż rok Waszego urodzenia.", "A number bigger than the year you were born."], ["Widok, którego nie ma na pocztówkach.", "A view you will not find on postcards."], ["Wszystkie Wasze buty w jednym kadrze.", "All your shoes in one frame."], ["Zwierzę z kamienia, metalu albo farby.", "An animal made of stone, metal or paint."], ["Ulica z nazwiskiem kogoś, kogo nikt z Was nie zna. Sprawdź, kto to był.", "A street named after someone none of you knows. Find out who it was."], ["Kadr, w którym jest dokładnie pięć okien.", "A frame with exactly five windows."], ["Coś okrągłego, co nie jest kołem.", "Something round that is not a wheel."], ["Ujęcie z poziomu chodnika.", "A shot from pavement level."], ["Litera Waszej grupy znaleziona w architekturze.", "Your crew’s letter found in architecture."], ["Zdjęcie udające, że jest rok 1970.", "A photo pretending it is 1970."], ["Najdłuższy wyraz, jaki zobaczycie na szyldzie.", "The longest word you see on a shop sign."], ["Mural albo mozaika, obok której zwykle się przechodzi.", "A mural or mosaic people usually walk past."], ["Światło latarni w kadrze bez nieba.", "Street light in a frame without the sky."], ["Ławka, na której chce się zostać do rana.", "A bench you want to stay on until morning."], ["Ostatnie zdjęcie dnia: wszystkie ręce razem.", "The last photo of the day: all hands together."]];
  let W = null, F = null, ile = 4, ro = null, k1 = "", k2 = "";
  const w3 = (a, f) => Array.isArray(a) && a.length === 3 && a.every(f), wl = (x) => typeof x === "number";
  try {
    const z = JSON.parse(localStorage.getItem(KL)) || {};
    if (z.W && typeof z.W.m === "string" && w3(z.W.I, (x) => x && typeof x.i === "string" && Array.isArray(x.n) && Array.isArray(x.d) && Array.isArray(x.a) && x.a.every(wl)) && w3(z.W.z, wl)) W = z.W;
    if (z.F && w3(z.F.i, (x) => MI[x]) && w3(z.F.z, wl)) F = z.F;
  } catch (e) {
  }
  const zapisz = () => {
    try {
      localStorage.setItem(KL, JSON.stringify({ W, F }));
    } catch (e) {
    }
  };
  const los = (L) => L[Math.floor(Math.random() * L.length)], tas = (L) => {
    const a = L.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)), x = a[i];
      a[i] = a[j];
      a[j] = x;
    }
    return a;
  };
  const odl = (a, b) => Math.hypot((a[0] - b[0]) * Math.cos(P.C().lat * Math.PI / 180), a[1] - b[1]) * 1.1132, start = () => {
    const C = P.C();
    return C.P[P.S().start] || C.P[C.start];
  };
  const mapa = (a) => {
    const b = P.C().baza;
    return '<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='.concat((b[1] + a[1] / 1e5).toFixed(5), ",").concat((b[0] + a[0] / 1e5).toFixed(5), '">').concat(T[en()].pr, "</a>");
  };
  const wiecz = () => {
    const S = P.S(), a = S.from, b = S.to;
    S.from = "18:00";
    S.to = "22:00";
    try {
      return GLOSUJ.pula();
    } finally {
      S.from = a;
      S.to = b;
    }
  };
  const DZ = /plac(yk)? zabaw|sala zabaw|jordanow|kulk|dzieci|dziecka|kids|jumper|ciuchcia|kolorowy świat|piłeczki|bajkow|figloraj|kinder|centrum zabaw|dinozaur|fun ?park|przedszkol/i, AK = /kręgi|kręgl|bowling|gokart|kart|lodowisk|kino|teatr|bil+[iy]?ard|billiard|escape|minigolf|skate|wspinacz|aqua|basen|pływaln|termy|trampolin|tor-tor/i;
  const grupy = () => {
    const o = wiecz(), M = P.C().miejsca, z = o.z.filter((x) => !/piekarni|na wynos|sklep/i.test(x.n[0])), r = o.r.concat(o.o).filter((x) => !DZ.test(x.n[0])), a = r.filter((x) => AK.test(x.n[0]) || x.i.indexOf("/a") > 0), k = o.o.concat(o.r).filter((x) => {
      const q = M[x.i];
      return q && q.out && q.f && !DZ.test(x.n[0]) && (q.k === "o" || /bulwar|molo|rynek|plac |most|krupówki/i.test(x.n[0])) && !/park|ogr[oó]d|rezerwat|las |jezior|bagn|błota|dolin|zespół|staw|głodowa|ruiny|cmentarz|grób|gett|powsta|poległ|ofiar|nieznanego|zagłady|pamięci|stadion/i.test(x.n[0]);
    });
    return [z.length ? z : o.z, a.length ? a : r, k.length ? k : o.o];
  };
  const ciag = () => {
    const G = grupy(), I = W ? W.I.slice() : [null, null, null], z = W ? W.z.slice() : [0, 0, 0];
    let s = start();
    for (let i = 0; i < 3; i++) {
      if (!z[i]) {
        const juz = I.filter((x2, j) => x2 && (j !== i || W)).map((x2) => x2.n[0]);
        let L = G[i].filter((x2) => juz.indexOf(x2.n[0]) < 0);
        if (!L.length) L = G[i].filter((x2) => !I.some((y, j) => y && j !== i && y.n[0] === x2.n[0]));
        const B = L.filter((x2) => odl(x2.a, s) < 4e3);
        if (B.length) L = B;
        const x = los(L.map((x2) => [odl(x2.a, s), x2]).sort((a, b) => a[0] - b[0]).slice(0, 8).map((x2) => x2[1]));
        if (!x) return null;
        I[i] = { i: x.i, n: x.n, d: x.d, a: x.a };
      }
      s = I[i].a;
    }
    return { m: P.S().miasto, I, z };
  };
  const darmo = () => {
    const C = P.C(), M = C.miejsca, s = start();
    return P.naDzis(P.S().date, (hrs) => Object.keys(M).filter((i) => {
      const q = M[i], g = q.g || [];
      return i[0] !== "@" && q.f && !q.food && q.k !== "z" && !q.kosc && !q.mapa && !q.we && !q.fix && C.P[q.pt || i] && ["old", "view", "muz", "tech", "water"].some((x) => g.indexOf(x) >= 0) && !DZ.test(q.n[0]) && !/cmentarz/i.test(q.n[0]) && !(q.sez && q.sez.indexOf(+P.S().date.slice(5, 7)) < 0) && hrs(i) !== null;
    }).map((i) => ({ n: M[i].n, a: C.P[M[i].pt || i] })).map((x) => Object.assign(x, { m: odl(x.a, s) })).filter((x) => x.m < 4e3).sort((a, b) => a.m - b.m).slice(0, 4));
  };
  window.STUDENCI = () => {
    const l = T[en()], n = en(), e = P.esc, S = P.S(), pb = (g, t, c, x) => '<button type="button" class="'.concat(c || "liw", '" data-st="').concat(g, '"').concat(x || "", ">").concat(t, "</button>");
    if (W && W.m !== S.miasto) W = null;
    const D = darmo(), ml = GLOSUJ.pula().z.filter((x) => /mleczn/i.test(x.n[0])).slice(0, 3), km = (x) => (x / 1e3).toFixed(1).replace(".", n ? "." : ","), kp = F && F.z.every((x) => x);
    const lm = (L, o) => '<ul class="paz">'.concat(L.map((x) => "<li><b>".concat(e(x.n[n]), '</b><p class="sn">').concat(o(x), "</p>").concat(mapa(x.a), "</li>")).join(""), "</ul>");
    return '<div class="wrap gls par"><h2>'.concat(l.h, "</h2><p>").concat(l.s, "</p>\n<h3>").concat(l.w, "</h3><p>").concat(l.ws, "</p>").concat(W ? '<ol class="glo">'.concat(W.I.map((x, i) => "<li><small>".concat(l.rz[i], "</small><b>").concat(e(x.n[n]), "</b><p>").concat(e(x.d[n]), "</p>").concat(mapa(x.a), ' <button type="button" class="zos" data-st="zo" data-v="').concat(i, '" aria-pressed="').concat(!!W.z[i], '">').concat(l.zo, "</button></li>")).join(""), "</ol>") : "", '<p id="st1" role="status">').concat(k1, "</p>").concat(pb("los", W ? l.wj : l.wl, "glb")).concat(W ? '<div class="lib">'.concat(pb("pl", l.pl, "")).concat(pb("wy", l.wy, ""), "</div>").concat(pb("wn", l.wn, "glp"), '<p class="sn">').concat(l.go, "</p>") : "", "\n<h3>").concat(l.f, "</h3><p>").concat(l.fs, "</p>").concat(F ? '<ol class="glo">'.concat(F.i.map((x, i) => "<li><b>".concat(MI[x][n], '</b><button type="button" class="zos" data-st="fo" data-v="').concat(i, '" aria-pressed="').concat(!!F.z[i], '">').concat(l.fo, "</button></li>")).join(""), "</ol>") : "", '<p id="st2" role="status">').concat(kp ? "<b>" + l.fk + "</b>" : "", " ").concat(k2, "</p>").concat(F ? '<div class="lib">'.concat(kp ? pb("fp", l.fp, "") : "").concat(pb("fr", l.fr, "")).concat(pb("fl", l.fn, ""), "</div>") : pb("fl", l.fl, "glb"), "\n<h3>").concat(l.z, "</h3>").concat(D.length ? "<p>".concat(l.zs, "</p>").concat(lm(D, (x) => l.km(km(x.m)))) : "<p>".concat(l.zb, "</p>")).concat(ml.length ? "<p>".concat(l.zm, "</p>").concat(lm(ml, (x) => e(x.d[n]))) : "").concat(pb("ok", l.zp, "glb", ' data-v="darmo"'), "\n<h3>").concat(l.k, "</h3><p>").concat(l.ks, '</p><div class="lif">').concat([2, 3, 4, 5, 6, 7, 8].map((x) => pb("il", x, "", ' data-v="'.concat(x, '" aria-pressed="').concat(x === ile, '"'))).join(""), "</div>").concat(pb("kl", l.kl), '<div id="st3" role="status">').concat(ro ? '<ul class="rol">'.concat(ro.map((x, i) => "<li><b>".concat(l.os(i + 1), "</b> ").concat(l.ro[x], "</li>")).join(""), "</ul>") : "", "</div>\n<h3>").concat(l.o, '</h3><div class="lif">').concat(Object.keys(l.ok).map((x) => pb("ok", l.ok[x], "", ' data-v="'.concat(x, '"'))).join(""), "</div>\n<h3>").concat(l.n, '</h3><ul class="paz">').concat(l.nl.map((x) => "<li>".concat(x, "</li>")).join(""), "</ul></div>");
  };
  const wys = (x) => {
    const l = T[en()];
    if (navigator.share) return navigator.share({ text: x }).then(() => "", () => "");
    const zle = () => l.nie + " " + P.esc(x);
    return navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(x).then(() => l.sko, zle) : Promise.resolve(zle());
  };
  STUDENCI.klik = (b, rys) => {
    const g = b.dataset.st, v = b.dataset.v, l = T[en()], m = P.C().nazwa[en()];
    let cel = "[data-st=".concat(g, "]") + (v ? '[data-v="'.concat(v, '"]') : "");
    k1 = k2 = "";
    if (g === "los") {
      if (W && W.z.every((x2) => x2)) k1 = l.ws2;
      else {
        const x2 = ciag();
        if (x2) {
          W = x2;
          k1 = l.got;
        } else k1 = l.br;
      }
    } else if (g === "zo") W.z[+v] = W.z[+v] ? 0 : 1;
    else if (g === "wn") {
      W = null;
      cel = "[data-st=los]";
    } else if (g === "pl") {
      DZIEN.start({ from: "17:00", to: "22:30", rain: false, need: (P.S().need || []).filter((x2) => x2 !== "near" && x2 !== "free") }, W.I.map((x2) => x2.i));
      return;
    } else if (g === "wy") {
      wys(l.wt(m, W.I.map((x2) => x2.n[en()]))).then((x2) => {
        k1 = x2;
        rys();
      });
      return;
    } else if (g === "fl") {
      const st = F ? F.i : [];
      F = { i: tas(MI.map((x2, i) => i).filter((i) => st.indexOf(i) < 0)).slice(0, 3), z: [0, 0, 0] };
      cel = "[data-st=fo]";
    } else if (g === "fo") F.z[+v] = F.z[+v] ? 0 : 1;
    else if (g === "fr") {
      wys(l.ft(m, F.i.map((x2) => MI[x2][en()]))).then((x2) => {
        k2 = x2;
        rys();
      });
      return;
    } else if (g === "fp") {
      IDZ("o", "pas", "tusz");
      setTimeout(() => {
        const x2 = document.querySelector("#tusz [data-o=eki]");
        if (x2) x2.click();
      }, 60);
      return;
    } else if (g === "il") {
      ile = +v;
      ro = null;
    } else if (g === "kl") ro = tas(l.ro.map((x2, i) => i)).slice(0, ile);
    else if (g === "ok") {
      P.okazja("stud", v);
      IDZ("r", "plan");
      return;
    }
    zapisz();
    rys();
    const x = document.querySelector("#lis " + cel);
    if (x) x.focus({ preventScroll: true });
  };
  STUDENCI.czysc = () => {
    k1 = k2 = "";
  };
}

;window.SWIATYNIE = {
  swidnik: [["Kościół, na który długo czekano", "A church they waited years for"], ["Kaplica była za mała, więc mieszkańcy latami prosili władze o zgodę na kościół. Komitetem kierował lekarz, Otto Szczerbik. Zgoda przyszła w 1975 roku. Dolny kościół, zbudowany w latach 1977–1979, ludzie nazwali „okrąglakiem”.", "The chapel was too small, so for years people asked the authorities to allow a church. A doctor, Otto Szczerbik, led their committee. Permission came in 1975. People nicknamed the lower church, built in 1977–1979, “the round one”."], "https://encysol.pl/es/encyklopedia/hasla-rzeczowe/43882,Kosciol-i-parafia-NMP-Matki-Kosciola-w-Swidniku.pdf"],
  gdansk: [["Zegar, który miał być jedyny na świecie", "The clock that was meant to be the only one"], ["W Bazylice Mariackiej stoi zegar astronomiczny wysoki na ponad 14 metrów. Zbudował go w latach 1464–1470 Hans Düringer z Torunia. Legenda mówi, że zazdrośni rajcy odebrali mistrzowi wzrok, żeby nigdzie nie zrobił drugiego takiego. To tylko opowieść, dowodów nie ma.", "St Mary’s Basilica holds an astronomical clock more than 14 metres tall. Hans Düringer from Toruń built it in 1464–1470. Legend says jealous councillors took away his sight so he could never make another. It is only a tale, there is no proof."], "https://bazylikamariacka.gdansk.pl/qr/zegar-astronomiczny/"],
  warszawa: [["Serce w filarze", "A heart in a pillar"], ["Fryderyk Chopin zmarł w Paryżu, ale jego serce wróciło do domu. Siostra Ludwika przewiozła je w słoju ukrytym pod suknią. Dziś jest w filarze kościoła Świętego Krzyża. W czasie wojny ukryto je pod Warszawą, a wróciło 17 października 1945 roku.", "Fryderyk Chopin died in Paris, but his heart came home. His sister Ludwika carried it in a jar hidden under her dress. Today it rests in a pillar of the Holy Cross Church. During the war it was hidden near Warsaw and came back on 17 October 1945."], "https://www.national-geographic.pl/historia/serce-chopina-pokonalo-nielatwa-droge-na-lata-trafilo-do-koscielnej-rupieciarni/"],
  plock: [["Drzwi, które wyjechały na zawsze", "The doors that left for good"], ["W XII wieku katedra dostała wielkie drzwi z brązu. Dziś oryginał wisi w Nowogrodzie Wielkim w Rosji. Jak tam trafił? Jedni badacze mówią o łupie wojennym, inni o prezencie. W Płocku od 1981 roku wisi wierna kopia.", "In the 12th century the cathedral received great bronze doors. The originals now hang in Veliky Novgorod in Russia. How did they get there? Some scholars say as war booty, others as a gift. A faithful copy has hung in Płock since 1981."], "https://polonika.pl/polonik-tygodnia/pelne-tajemnic-drzwi-plockie"],
  zakopane: [["Kaplica jak góralska chata", "A chapel like a highland cottage"], ["Kaplicę w Jaszczurówce zaprojektował Stanisław Witkiewicz, twórca stylu zakopiańskiego. Powstała w latach 1904–1907. Zapłaciła za nią rodzina Uznańskich. Przyjrzyjcie się rzeźbionemu drewnu, takie same wzory mają góralskie domy.", "The Jaszczurówka chapel was designed by Stanisław Witkiewicz, who created the Zakopane style. It was built in 1904–1907 and paid for by the Uznański family. Look closely at the carved wood: highland houses have the same patterns."], "https://visitmalopolska.pl/en/obiekt/-/poi/jaszczurowka-kosciol-filialny-parafii-w-toporowej-cyrhli-w-zakopanem"],
  chelm: [["Co kryje biała góra", "What the white hill hides"], ["Około 1260 roku król Daniel postawił na Górze Chełmskiej cerkiew i według kronik został w niej pochowany. Dziś w tym miejscu stoi bazylika z XVIII wieku. Archeolodzy znaleźli resztki starej świątyni, ale grobu króla nie rozpoznano do dziś.", "Around 1260 King Daniel built an Orthodox church on Chełm Hill and, chronicles say, was buried in it. An 18th-century basilica stands there now. Archaeologists found remains of the old church, but the king’s grave has never been identified."], "https://www.national-geographic.pl/traveler/kierunki/chelm-byl-w-xiii-wieku-stolica-krolestwa-rusi-to-tu-krol-daniel-halicki-zbudowal-imponujaca-siedzibe/"],
  pultusk: [["Malowidło, które spało pod farbą", "The painting that slept under paint"], ["W połowie XVI wieku malarz Wojciech ozdobił sklepienie dzisiejszej bazyliki. Po pożarze w 1613 roku wszystko zamalowano jednym kolorem. Malowidła odkryto dopiero w 1994 roku. Spójrzcie w górę!", "In the middle of the 16th century a painter named Wojciech decorated the vault of today’s basilica. After a fire in 1613 it was all covered in a single colour. The paintings were uncovered only in 1994. Look up!"], "https://www.ceeol.com/search/article-detail?id=262408"],
  lublin: [["Szept przez całą salę", "A whisper across the room"], ["W zakrystii akustycznej archikatedry stańcie w dwóch przeciwległych rogach, twarzą do ściany, i szepnijcie coś do siebie. Usłyszycie się! A w kaplicy na zamku są rusko-bizantyjskie malowidła skończone 10 sierpnia 1418 roku. Zamówił je król Władysław Jagiełło.", "In the cathedral’s whispering sacristy stand in opposite corners, face the wall and whisper. You will hear each other! The castle chapel has Ruthenian-Byzantine paintings finished on 10 August 1418. King Władysław Jagiełło ordered them."], "https://lublin.eu/en/what-to-see-do/attractions-sights/monuments/archcathedral,8415,w.html"],
  leczna: [["Synagoga, która przetrwała", "The synagogue that survived"], ["Dużą Synagogę zbudowano w latach 1648–1655. W środku stoi bima, czyli podwyższenie do czytania Tory, z czterema kolumnami. W czasie wojny Niemcy zniszczyli wnętrze i zrobili tu magazyn. Budynek ocalał i przypomina o żydowskich mieszkańcach miasta.", "The Great Synagogue was built in 1648–1655. Inside is a bimah, the platform for reading the Torah, with four columns. During the war the Germans wrecked the interior and used it as a warehouse. The building survived and reminds us of the town’s Jewish residents."], "https://leczna.pl/pdf/dlaczego-warto-wybrac-sie-do-muzeum-w-lecznej"],
  tomaszow: [["Łódź w kościele i świątynia z modrzewia", "A boat in a church and a church of larch"], ["Modrzewiowy kościół z 1727 roku ufundowali Zamoyscy, a obok stoi osiemnastowieczna dzwonnica. W kościele Najświętszego Serca czeka niespodzianka: ambona w kształcie łodzi, przywieziona z Uhnowa. W cerkwi świętego Mikołaja jest ikona, która ma ponad 400 lat.", "The Zamoyski family founded the larch church in 1727, and an 18th-century bell tower stands beside it. The Church of the Sacred Heart has a surprise: a boat-shaped pulpit brought from Uhniv. The Orthodox church of St Nicholas holds an icon more than 400 years old."], "https://www.tomaszow-lubelski.pl/miasto/przewodnik.pdf"],
  hrubieszow: [["Trzynaście kopuł", "Thirteen domes"], ["Prawosławna cerkiew w Hrubieszowie powstała w XIX wieku i ma aż trzynaście kopuł. Drugiej takiej w Polsce nie ma. Tuż obok stoi barokowy kościół świętego Mikołaja z lat 1736–1766, dawniej dominikański. Dwie tradycje są tu o parę kroków od siebie.", "The Orthodox church in Hrubieszów dates from the 19th century and has thirteen domes. No other church in Poland is like it. Right beside it is the Baroque church of St Nicholas from 1736–1766, once Dominican. Two traditions stand a few steps apart."], "https://polaneis.pl/miejsca/cerkiew-w-hrubieszowie-ktora-zdobi-az-13-kopul-woj-lubelskie"],
  krasnystaw: [["Kościół zwany córeczką", "The church called a little daughter"], ["Kościół świętego Franciszka Ksawerego zbudowano dla jezuitów w latach 1695–1723. Pieniądze dała rodzina Potockich, a Krystyna Potocka mówiła o nim podobno „moja córeczka”. Niedawno konserwatorzy odsłonili tu barokowe malowidło z XVIII wieku.", "The church of St Francis Xavier was built for the Jesuits in 1695–1723. The Potocki family paid for it, and Krystyna Potocka is said to have called it her “little daughter”. Conservators recently uncovered a Baroque painting from the 18th century."], "https://dzieje.pl/node/133497"],
  krakow: [["Melodia, która się urywa", "The tune that breaks off"], ["Z wieży Mariackiej co godzinę słychać hejnał, grany na cztery strony świata. Legenda mówi, że strażnik ostrzegał miasto przed najazdem, a strzała przerwała mu w pół nuty. Dlatego melodia nagle milknie. Grają go strażacy, a w południe od 1927 roku nadaje go Polskie Radio.", "Every hour a bugle call sounds from St Mary’s tower towards the four points of the compass. Legend says a guard was warning the city of a raid when an arrow cut him off mid-note. That is why the tune suddenly stops. Firefighters play it, and Polish Radio has broadcast it at noon since 1927."], "https://krakow.pl/302508,artykul,hejnal-z-wiezy-mariackiej-12-00.html"],
  poznan: [["Wyspa pierwszych władców", "The island of the first rulers"], ["Na Ostrowie Tumskim, między Wartą a Cybiną, Mieszko I miał dwór z kaplicą, a niedługo potem stanęła tu katedra. Pochowano w niej pierwszych Piastów. Do bogatej Złotej Kaplicy zagląda się przez kratę.", "On Ostrów Tumski, between the Warta and the Cybina, Mieszko I had a palace with a chapel, and a cathedral soon followed. The first Piast rulers were buried in it. You can peek into the rich Golden Chapel through a grille."], "https://culture.pl/pl/artykul/10-miejsc-gdzie-zaczela-sie-polska-szlakiem-zabytkow-poczatkow-panstwa-polskiego"],
  torun: [["Dzwon ciężki jak stado koni", "A bell as heavy as a herd of horses"], ["W wieży katedry wisi Tuba Dei, czyli Trąba Boża. Waży około 7 ton. Długo pisano, że odlano ją w 1500 roku, ale nowe badania wskazują na 1522. Dzwoni tylko kilka razy w roku, bo jej drgania mogłyby zaszkodzić murom.", "The cathedral tower holds Tuba Dei, God’s Trumpet. It weighs about 7 tonnes. Books long said it was cast in 1500, but new research points to 1522. It rings only a few times a year, because its vibrations could harm the walls."], "https://dzieje.pl/node/64510"],
  bydgoszcz: [["Pani z różą", "The Lady with the Rose"], ["Katedra to gotycki kościół z cegły, budowany w XV wieku, najstarszy zabytek miasta. W ołtarzu jest obraz Matki Boskiej z Dzieciątkiem na złotym tle. Znajdźcie różę w jej dłoni i półksiężyc pod stopami.", "The cathedral is a brick Gothic church built in the 15th century, the oldest monument in the city. Its altar painting shows Mary with the Child on a gold background. Find the rose in her hand and the crescent moon under her feet."], "https://en.wikipedia.org/wiki/Bydgoszcz_Cathedral"],
  kruszwica: [["Ściana jak zbiór kamieni", "A wall like a stone collection"], ["Kolegiata jest zbudowana głównie z piaskowca, ale geolodzy znaleźli w jej murach także granit, porfir, gnejs i inne skały. W pierwszej połowie XII wieku mieszkali w Kruszwicy biskupi. Ile różnych kolorów kamienia znajdziecie na jednej ścianie?", "The collegiate church is built mostly of sandstone, but geologists also found granite, porphyry, gneiss and other rocks in its walls. In the first half of the 12th century bishops lived in Kruszwica. How many stone colours can you find on one wall?"], "https://bazhum.muzhp.pl/media/texts/studia-lednickie/2005-tom-8/studia_lednickie-r2005-t8-s275-282.pdf"],
  wroclaw: [["Tekla i miotła", "Tekla and the broom"], ["Wieże kościoła Marii Magdaleny łączy mostek zawieszony około 45 metrów nad ziemią. Legenda mówi o Tekli, która wolała zabawę od pracy. Za karę zamiata go bez końca i w księżycowe noce słychać szuranie miotły. Na mostek prowadzi 247 stopni, windy nie ma.", "A footbridge about 45 metres up joins the towers of St Mary Magdalene’s Church. Legend tells of Tekla, who liked fun more than work. As a punishment she sweeps it forever, and on moonlit nights you can hear her broom. There are 247 steps up and no lift."], "https://www.wroclaw.pl/dla-mieszkanca/najciekawsze-wroclawskie-legendy"],
  lodz: [["Cerkiew od fabrykantów", "A church from the factory owners"], ["Cerkiew Aleksandra Newskiego powstała w latach 1880–1884. Pieniądze zbierał komitet największych przemysłowców Łodzi, między nimi Izrael Poznański, właściciel fabryki w dzisiejszej Manufakturze. Budynek ma w rzucie osiem boków. Obejdźcie go i policzcie.", "The Alexander Nevsky Orthodox church was built in 1880–1884. A committee of Łódź’s biggest industrialists raised the money, among them Izrael Poznański, whose factory is today’s Manufaktura. The building has an eight-sided plan. Walk around it and count."], "https://zabytek.pl/en/obiekty/lodz-cerkiew-pw-sw-aleksandra-newskiego"],
  katowice: [["Kościół, który się przeprowadził", "The church that moved house"], ["Drewniany kościół świętego Michała w Parku Kościuszki stał kiedyś w Syryni. W 1938 roku przewieziono go do Katowic razem z dzwonnicą. Zbudowano go najpewniej w 1510 roku, więc jest dużo starszy od samego miasta.", "The wooden church of St Michael in Kościuszko Park once stood in the village of Syrynia. In 1938 it was brought to Katowice together with its belfry. It was most likely built in 1510, so it is much older than the city itself."], "https://mhk.katowice.pl/en/museum/saint-michael-the-archangel-church/"],
  szczecin: [["Wieża, która odzyskała czapkę", "The tower that got its hat back"], ["W 1944 roku bomby zniszczyły spiczasty hełm wieży katedry świętego Jakuba. Przez ponad sześćdziesiąt lat brakowało jej czubka. Nowy hełm stanął w 2008 roku i dziś wieża ma 110 metrów.", "In 1944 bombs destroyed the pointed spire of St James’s Cathedral. For more than sixty years the tower had no top. A new spire was put up in 2008 and today the tower is 110 metres tall."], "https://www.rmf24.pl/fakty/news-szczecinska-archikatedra-urosla-o-33-metry,nId,71965"],
  bialystok: [["Kościół pełen gwiazd", "A church full of stars"], ["Kościół świętego Rocha zaprojektował Oskar Sosnowski jako pomnik odzyskanej niepodległości. Budowano go od 1927 do 1946 roku. Architekt powtarzał wszędzie motyw gwiazdy. Ile gwiazd znajdziecie w oknach i pod kopułą?", "Oskar Sosnowski designed St Roch’s Church as a monument to regained independence. It was built from 1927 to 1946. The architect repeated a star motif everywhere. How many stars can you find in the windows and under the dome?"], "https://en.wikipedia.org/wiki/St._Roch%27s_Church,_Bia%C5%82ystok"],
  kielce: [["Święta Barbara z rudy ołowiu", "St Barbara made of lead ore"], ["W 1646 roku ubogi górnik Hilary Mala wydobył ogromną bryłę galeny, czyli rudy ołowiu. Wyrzeźbiono z niej trzy figury. Święta Barbara, patronka górników, stoi do dziś w kościele na Karczówce. Bryła musiała być olbrzymia, bo figura jest prawie wielkości człowieka.", "In 1646 a poor miner, Hilary Mala, dug out a huge lump of galena, which is lead ore. Three statues were carved from it. St Barbara, patron of miners, still stands in the church on Karczówka. The lump must have been enormous, as she is almost life-size."], "https://radiokielce.pl/1118961/klasztor-na-karczowce-ma-400-lat"],
  rzeszow: [["Pan, który chciał leżeć pod progiem", "The lord who wanted to lie under the doorstep"], ["Kościół Bernardynów ufundował właściciel miasta, Mikołaj Spytek Ligęza. W środku jest osiem alabastrowych figur jego rodziny. Legenda mówi, że sam kazał się pochować pod progiem. W 2018 roku archeolodzy to sprawdzili i legendy nie potwierdzili.", "The Bernardine church was founded by the town’s owner, Mikołaj Spytek Ligęza. Inside are eight alabaster statues of his family. Legend says he asked to be buried under the doorstep. In 2018 archaeologists checked and did not confirm it."], "https://podkarpackie.travel/en/product/the-bernardine-convent-in-rzeszow"],
  olsztyn: [["Trzydzieści sześć kolorowych głów", "Thirty-six colourful heads"], ["W katedrze świętego Jakuba odkryto 36 gotyckich główek z ceramiki, każda pomalowana. Podpierały kiedyś sklepienie. W 1807 roku wojsko Napoleona trzymało tu 1500 rosyjskich jeńców. Żeby się ogrzać, spalili dużą część drewnianego wyposażenia.", "In St James’s Cathedral 36 painted Gothic ceramic heads were discovered. They once supported the vault. In 1807 Napoleon’s army held 1,500 Russian prisoners here. To keep warm they burned much of the wooden furnishing."], "https://www.pap.pl/aktualnosci/w-katedrze-sw-jakuba-odkryto-zespol-unikatowych-gotyckich-kolorowych-glowek-nasze-wideo"],
  opole: [["Gdzie śpią książęta", "Where the dukes sleep"], ["W kościele Franciszkanów, w kaplicy świętej Anny, są nagrobki książąt opolskich z rodu Piastów. Nad nimi wisi sklepienie w kształcie gwiazdy. W 1655 roku, w czasie potopu szwedzkiego, król Jan Kazimierz wezwał stąd Polaków do walki.", "In the Franciscan church, in St Anne’s chapel, are the tombs of the Piast dukes of Opole. Above them spreads a star-shaped vault. In 1655, during the Swedish invasion, King John Casimir called on Poles to fight from here."], "https://www.opole.pl/en/dla-turysty/atrakcja/franciscan-church"],
  zielonagora: [["Najstarszy mieszkaniec miasta", "The oldest resident of the city"], ["Konkatedra świętej Jadwigi to najstarszy zabytek Zielonej Góry. Kilka razy niszczył ją ogień. Po katastrofie w 1582 roku odbudowa trwała osiem lat. Za każdym razem ludzie stawiali ją na nowo.", "St Hedwig’s Co-cathedral is the oldest monument in Zielona Góra. Fire damaged it several times. After the disaster of 1582 the rebuilding took eight years. Each time people raised it again."], "https://zabytek.pl/en/obiekty/zielona-gora-kosciol-konkatedralny-pw-sw-jadwigi-slaskiej"],
  gorzow: [["Dzwon, który przetrwał pożar", "The bell that survived the fire"], ["1 lipca 2017 roku, w czasie urodzin miasta, zapaliła się wieża katedry. Strażacy walczyli z ogniem wiele godzin i ocalili większość wieży. Przetrwał też dzwon Ave Maria z 1498 roku. Po remoncie wrócił na swoje miejsce.", "On 1 July 2017, during the city’s birthday, the cathedral tower caught fire. Firefighters fought for many hours and saved most of it. The Ave Maria bell from 1498 survived too. After the repairs it went back to its place."], "https://tvn24.pl/poznan/gorzow-wlkp-katedra-otwarta-po-ponad-trzech-latach-5006330"],
  zamosc: [["Osiemdziesiąt pięć różnych rozet", "Eighty-five different rosettes"], ["Katedrę zaprojektował Bernardo Morando, ten sam, który narysował miasto. Budowano ją w latach 1587–1598. Pod wystającym gzymsem jest 85 rozet i żadna nie jest dokładnie taka sama jak druga. Poszukajcie dwóch najbardziej podobnych.", "The cathedral was designed by Bernardo Morando, the man who also drew the city. It was built between 1587 and 1598. Under the projecting cornice there are 85 rosettes, and no two are exactly alike. Look for the two most similar ones."], "https://zabytek.pl/en/obiekty/zamosc-zespol-kosciola-kolegiackiego-(ob-katedralnego)-pw-zmar"],
  kazimierz: [["Organy, które mają ponad 400 lat", "An organ more than 400 years old"], ["Na rzeźbionej szafie organów w farze wycięto datę: 1620. To jedne z najstarszych grających organów w Polsce. Nie wiadomo na pewno, kto je zbudował; najczęściej wymienia się Szymona Liliusza. Rozejrzyjcie się też za świecznikiem z głową jelenia.", "The carved organ case in the parish church bears a date: 1620. It is one of the oldest playing organs in Poland. Nobody knows for certain who built it; the name mentioned most often is Szymon Liliusz. Look around for the chandelier with a deer’s head too."], "https://historia.wprost.pl/10338258/to-najstarsze-grajace-organy-w-polsce-w-tym-roku-skoncza-400-lat.html"],
  bialapodlaska: [["Jeden kościół, trzy wyznania", "One church, three faiths"], ["Kościół świętej Anny był w XVI wieku najpierw katolicki, potem kalwiński, a potem ariański. W 1596 roku Mikołaj Krzysztof Radziwiłł, zwany Sierotką, oddał go katolikom. Kaplicę z 1625 roku ufundowała Tekla Radziwiłłowa.", "In the 16th century St Anne’s Church was first Catholic, then Calvinist, then Arian. In 1596 Mikołaj Krzysztof Radziwiłł, known as the Orphan, gave it back to the Catholics. The chapel of 1625 was founded by Tekla Radziwiłł."], "https://pl.wikipedia.org/wiki/Ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Anny_w_Bia%C5%82ej_Podlaskiej"],
  bilgoraj: [["Szósty kościół w tym samym miejscu", "The sixth church on the same spot"], ["W dzielnicy Puszcza Solska stoi sanktuarium świętej Marii Magdaleny. Według tradycji w 1603 roku pasterze mieli tu widzenia. Obecny kościół zbudowano w latach 1921–1928 według projektu Jerzego Siennickiego. To prawdopodobnie już szósty w tym miejscu.", "In the Puszcza Solska district stands the shrine of St Mary Magdalene. Tradition says shepherds had visions here in 1603. The present church was built between 1921 and 1928 to a design by Jerzy Siennicki. It is probably the sixth one on this spot."], "https://www.bilgoraj.pl/page/453/kosciol-sw.-marii-magdaleny..html"],
  janowlubelski: [["Księga, w której zapisywano cuda", "The book where miracles were written down"], ["W janowskim sanktuarium przez lata prowadzono księgę cudów. Pierwsze zapisane uzdrowienie jest z 1645 roku, a o źródełku księga mówi od 1668 roku. Kościół i klasztor dominikanów budowano etapami, od 1694 roku.", "For many years the shrine in Janów kept a book of miracles. The first healing recorded in it dates from 1645, and the spring is mentioned from 1668. The church and the Dominican monastery were built in stages, starting in 1694."], "https://sanktjanow.sandomierz.opoka.org.pl/objawienia/"],
  krasnik: [["Rodzina, która została w kamieniu", "A family that stayed in stone"], ["Klasztor kanoników regularnych założono w Kraśniku w 1468 roku. W kościele Wniebowzięcia są cztery nagrobki z XVI wieku z warsztatów włoskich mistrzów. Trzy należą do Tęczyńskich, dawnych właścicieli miasta. W 1657 roku kościół spłonął podczas najazdu Szwedów, a potem go odbudowano.", "A monastery of Canons Regular was founded in Kraśnik in 1468. The Church of the Assumption has four 16th-century tombs from the workshops of Italian masters. Three belong to the Tęczyński family, once owners of the town. In 1657 the church burned during the Swedish invasion and was later rebuilt."], "https://teatrnn.pl/leksykon/artykuly/kosciol-parafialny-pw-wniebowziecia-nmp-w-krasniku/"],
  lubartow: [["Ośmiokąt pod dachem", "An octagon under the roof"], ["Kościół świętej Anny zbudowano w latach 1733–1738. Zaprojektował go Paweł Antoni Fontana, a zapłacił Paweł Karol Sanguszko. Z zewnątrz trudno zgadnąć, że główna nawa ma osiem boków. Wejdźcie i policzcie ściany.", "St Anne’s Church was built between 1733 and 1738. Paweł Antoni Fontana designed it and Paweł Karol Sanguszko paid for it. From outside it is hard to guess that the main nave has eight sides. Go in and count the walls."], "https://zabytek.pl/en/obiekty/lubartow-kosciol-parafialny-pw-sw-anny"],
  lukow: [["Figura czczona od 1678 roku", "A figure honoured since 1678"], ["Bernardynów sprowadził do Łukowa w 1629 roku starosta Erazm Domaszewski. Po ich klasztorze został kościół Podwyższenia Krzyża z dwiema wieżami. Jest w nim figura Jezusa Frasobliwego, zamyślonego, z głową opartą na dłoni. Czci się ją tu od 1678 roku.", "The Bernardine friars were brought to Łuków in 1629 by the local governor, Erazm Domaszewski. Their monastery left behind the two-towered Church of the Exaltation of the Holy Cross. Inside is a figure of the Pensive Christ, resting his head on his hand. It has been honoured here since 1678."], "https://diecezja.siedlce.pl/parafie/parafia-podwyzszenia-krzyza-swietego-8/"],
  opolelubelskie: [["Kościół pomalowany od środka", "A church painted from the inside"], ["Kościół zbudowano prawdopodobnie w latach 1663–1675. Gdy przyszli tu pijarzy, powiększył go architekt Franciszek Antoni Mayer. Malowidła na ścianach zrobił w latach 1751–1753 Antoni Dembicki. Podnieście głowy: na sklepieniu jest Wniebowzięcie Maryi.", "The church was probably built between 1663 and 1675. After the Piarist friars came, the architect Franciszek Antoni Mayer enlarged it. The wall paintings were made by Antoni Dembicki in 1751–1753. Look up: the vault shows the Assumption of Mary."], "https://zabytek.pl/en/obiekty/opole-lubelskie-zespol-klasztorny-pijarow-z-kosciolem-ob-par-p"],
  parczew: [["Pięć drewnianych, szósty z cegły", "Five of wood, the sixth of brick"], ["Parafię założył w 1401 roku król Władysław Jagiełło. Przez wieki stało tu po kolei pięć drewnianych kościołów. Dzisiejszy, z cegły, zbudowano w latach 1905–1913. W 1989 roku papież Jan Paweł II nadał mu tytuł bazyliki. Obok stoi drewniana dzwonnica, starsza od kościoła.", "King Władysław Jagiełło endowed the parish in 1401. Over the centuries five wooden churches stood here one after another. Today’s brick one was built between 1905 and 1913. In 1989 Pope John Paul II gave it the title of basilica. Beside it stands a wooden bell tower, older than the church."], "https://diecezja.siedlce.pl/parafie/parafia-sw-jana-chrzciciela-sanktuarium-maryjne-bazylika-mniejsza/"],
  pulawy: [["Mały Panteon nad Wisłą", "A little Pantheon by the Vistula"], ["Kościół Wniebowzięcia jest okrągły, bo wzorowano go na rzymskim Panteonie. Zaprojektował go Chrystian Piotr Aigner, a budowę zaczęto w 1800 roku. Najpierw był kaplicą książąt Czartoryskich. Parafia działa w nim od 1919 roku.", "The Church of the Assumption is round because it was modelled on the Pantheon in Rome. Chrystian Piotr Aigner designed it and building began in 1800. At first it was the chapel of the Czartoryski princes. It became a parish church in 1919."], "https://culture.pl/pl/tworca/chrystian-piotr-aigner"],
  radzyn: [["Dwoje z czerwonego marmuru", "Two people in red marble"], ["Kościół Świętej Trójcy budowano w latach 1612–1641. Był pierwszym murowanym kościołem na ziemi łukowskiej. Zapłaciła za niego rodzina Mniszchów. W środku jest ich nagrobek: dwie postacie z czerwonego marmuru.", "Holy Trinity Church was built between 1612 and 1641. It was the first brick church in the Łuków land. The Mniszech family paid for it. Their tomb is inside: two figures in red marble."], "https://www.radzyn-podl.pl/images/pdf/kosciol_swietej_trojcy_1.pdf"],
  deblin: [["Cerkiew, która była magazynem", "The church that was a storehouse"], ["Przy dawnej twierdzy stoi cerkiew z 1886 roku. Służyła szpitalowi. Potem przez kilkadziesiąt lat wojsko trzymało w niej sprzęt. 1 grudnia 2021 roku podpisano ugodę i cerkiew wróciła do prawosławnych.", "By the old fortress stands an Orthodox church from 1886. It served the hospital. Later the army used it as a storehouse for decades. On 1 December 2021 an agreement was signed and it returned to the Orthodox Church."], "https://wiadomosci.cerkiew.pl/news.php?id_n=4239"],
  wlodawa: [["Synagoga, która przetrwała", "The synagogue that survived"], ["Wielką Synagogę zbudowano w latach 1764–1774 w miejscu drewnianej. W czasie II wojny światowej Niemcy ją zbezcześcili, a do 1970 roku był w niej magazyn. Dziś jest muzeum. Niedaleko stoją kościół popauliński i cerkiew: trzy wyznania, jedno miasto.", "The Great Synagogue was built between 1764 and 1774 in place of a wooden one. During the Second World War the Germans desecrated it, and until 1970 it was a storehouse. Today it is a museum. The former Pauline church and an Orthodox church stand nearby: three faiths, one town."], "https://en.wikipedia.org/wiki/W%C5%82odawa_Synagogue"]
};

;window.IMPREZY = [
  ["Noc Kultury", "Night of Culture", "Lublin", 22.568, 51.248, [6], "na początku czerwca", "early June", "Jedna noc, kiedy Stare Miasto zamienia się w galerię i scenę pod gołym niebem.", "One night when the Old Town turns into an open-air gallery and stage.", "https://www.lot.com/gb/pl/odkrywaj/inspiracje/blog-podrozniczy/kulturalne-wydarzenia-w-polsce"],
  ["Festiwal Kapel i Śpiewaków Ludowych", "Festival of Folk Bands and Singers", "Kazimierz Dolny", 21.9475, 51.322, [6], "pod koniec czerwca", "late June", "Najlepsi ludowi muzykanci i śpiewacy z całej Polski grają i śpiewają na żywo.", "The best folk musicians and singers from all over Poland perform live.", "https://csklublin.pl/wp-content/uploads/2026/05/Regulamin-60_OFKiSL.pdf"],
  ["Święto Róż", "Rose Festival", "Końskowola", 22.052, 51.409, [7], "w lipcu, w niedzielę", "on a Sunday in July", "Wystawa róż i festyn w gminie znanej z uprawy tych kwiatów.", "A rose show and a fair in an area known for growing these flowers.", "https://radio.lublin.pl/2024/07/rozana-niedziela-w-konskowoli"],
  ["Kazimiernikejszyn", "Kazimiernikejszyn", "Kazimierz Dolny", 21.9475, 51.322, [7], "w połowie lipca", "mid-July", "Kilka dni koncertów w miasteczku nad Wisłą.", "Several days of concerts in the small town on the Vistula.", "https://www.ebilet.pl/muzyka/festiwale/kazimiernikejszyn"],
  ["Carnaval Sztukmistrzów", "Carnaval Sztukmistrzów", "Lublin", 22.568, 51.248, [7], "w ostatni weekend lipca", "last weekend of July", "Żonglerzy, akrobaci i cyrk na ulicach Starego Miasta.", "Jugglers, acrobats and circus in the streets of the Old Town.", "https://dzieje.pl/node/140294"],
  ["Festiwal Dwa Brzegi", "Two Riversides Festival", "Kazimierz Dolny i Janowiec", 21.9475, 51.322, [7, 8], "na przełomie lipca i sierpnia", "late July to early August", "Filmy i spotkania po obu stronach Wisły.", "Films and meetings on both banks of the Vistula.", "https://www.filmschool.lodz.pl/en/news/3879,dwa-brzegi-nasza-silna-reprezentacja-na-20-edycji.html"],
  ["Festiwal Stolica Języka Polskiego", "Capital of the Polish Language Festival", "Szczebrzeszyn", 22.978, 50.695, [8], "w pierwszej połowie sierpnia", "first half of August", "Spotkania z pisarzami, koncerty i teatr w mieście, w którym chrząszcz brzmi w trzcinie. Jest też część dla dzieci.", "Meetings with writers, concerts and theatre in the town of Poland’s most famous tongue twister. There is a children’s part too.", "https://dzieje.pl/dzieje-sie/festiwal-literacki-w-sierpniu-w-szczebrzeszynie"],
  ["Gryczaki, festiwal kaszy", "Gryczaki, a groats festival", "Janów Lubelski", 22.411, 50.707, [8], "w pierwszej połowie sierpnia", "first half of August", "Kasza gryczana na wiele sposobów, konkursy kulinarne i ludowe rzemiosło.", "Buckwheat in many forms, cooking contests and folk crafts.", "https://janowlubelski.pl/upload/page-files/file-5ef0620210700.pdf"],
  ["Dni Konia Arabskiego", "Arabian Horse Days", "Janów Podlaski", 23.21, 52.195, [8], "w pierwszej połowie sierpnia", "first half of August", "Pokazy koni i słynna aukcja Pride of Poland w stadninie.", "Horse shows and the famous Pride of Poland auction at the stud farm.", "https://www.gov.pl/web/kowr/dni-konia-arabskiego"],
  ["Letnia Akademia Filmowa", "Summer Film Academy", "Zwierzyniec", 22.968, 50.61, [8], "w sierpniu", "August", "Tydzień filmów w miasteczku na skraju lasów Roztocza.", "A week of films in a small town at the edge of the Roztocze forests.", "https://dzieje.pl/node/150842"],
  ["Re:tradycja, dawniej Jarmark Jagielloński", "Re:tradycja, formerly the Jagiellonian Fair", "Lublin", 22.568, 51.248, [8], "w sierpniu", "August", "Tradycyjne rzemiosło, muzyka i twórcy ludowi na Starym Mieście.", "Traditional crafts, music and folk artists in the Old Town.", "https://www.national-geographic.pl/nauka/jarmark-jagiellonski-czas-zaczac/"],
  ["Chmielaki Krasnostawskie", "Chmielaki, a hop festival", "Krasnystaw", 23.172, 50.984, [8], "w drugiej połowie sierpnia", "second half of August", "Święto chmielu i piwowarów, z muzyką i stoiskami.", "A celebration of hops and brewers, with music and stalls.", "https://gospodarka.lubelskie.pl/en/aktualnosci/nasze-wydarzenia/chmielaki-krasnystaw-beer-brewers-festival"],
  ["Europejski Festiwal Smaku", "European Festival of Taste", "Lublin", 22.568, 51.248, [9], "na początku września", "early September", "Regionalne smaki i jarmark na Starym Mieście i pod ratuszem.", "Regional flavours and a market in the Old Town and by the town hall.", "https://radio.lublin.pl/2024/09/top-6-wydarzen-kulturalnych-w-regionie-2-9-wrzesnia"],
  ["Festiwal Trzech Kultur", "Festival of Three Cultures", "Włodawa", 23.548, 51.55, [9], "we wrześniu", "September", "Muzyka, kuchnia i historia trzech kultur, które żyły tu obok siebie.", "Music, food and history of the three cultures that lived here side by side.", "https://dzieje.pl/node/160130"],
  ["Dni Łukowa", "Łuków Days", "Łuków", 22.379, 51.93, [5], "pod koniec maja", "late May", "Trzy dni koncertów, sportu i zabaw dla dzieci w całym mieście.", "Three days of concerts, sport and children’s activities around the town.", "https://www.lukow.pl/start/ogloszenia-i-komunikaty/6646-dni-lukowa-2026-trzy-dni-muzyki-sportu-i-wspolnego-swietowania"],
  ["Święto Kwitnących Sadów", "Blossoming Orchards Festival", "Józefów nad Wisłą", 21.83, 51.041, [5], "w maju", "May", "Święto sadowników: korowód przez miasteczko, występy i koncerty do wieczora.", "A fruit growers’ holiday: a parade through the town, performances and concerts into the evening.", "https://gckjozefow.pl/index.php/2026/05/09/swieto-kwitnacych-sadow/"],
  ["Dni Lubartowa", "Lubartów Days", "Lubartów", 22.605, 51.466, [5], "pod koniec maja", "late May", "Koncerty lokalnych zespołów i gwiazd oraz zabawy dla dzieci.", "Concerts by local bands and guest stars, and activities for children.", "https://www.lubartowiak.com.pl/pierwsza-strona/zblizaja-sie-dni-lubartowa-2026/"],
  ["Szturm Twierdzy Zamość", "Storming of the Zamość Fortress", "Zamość", 23.253, 50.717, [6], "w czerwcu", "June", "Rekonstrukcja walk z XVII wieku i dawny jarmark.", "A re-enactment of 17th-century fighting and an old-style fair.", "https://www.dziennikwschodni.pl/artykul/389452,lubelskie-lato-dzieje-sie-tutaj-sprawdz-kiedy-odbywaja-sie-festiwale-w-regionie"],
  ["Zamojskie Lato Teatralne", "Zamość Theatre Summer", "Zamość", 23.253, 50.717, [6, 7], "na przełomie czerwca i lipca", "late June to early July", "Spektakle pod gołym niebem i w mieście. W 2026 roku odbyło się 51. raz.", "Plays outdoors and around the city. In 2026 it was held for the 51st time.", "https://roztocze.net.pl/51-zamojskie-lato-teatralne/"],
  ["Bialski Festiwal Sękaczy", "Sękacz Cake Festival", "Łomazy", 23.176, 51.903, [6], "pod koniec czerwca", "late June", "Konkurs na najlepszy sękacz, ciasto pieczone warstwa po warstwie nad ogniem, i występy zespołów.", "A contest for the best sękacz, a cake baked layer by layer over a fire, with performances by local groups.", "https://gminabp.pl/xii-bialski-festiwal-sekaczy/"],
  ["Dni Roztocza", "Roztocze Days", "Tomaszów Lubelski", 23.417, 50.447, [6], "pod koniec czerwca", "late June", "Folklor, rzemiosło i smaki regionu w Parku Miejskim.", "Folklore, crafts and regional food in the town park.", "https://infoturystyka.pl/informacje/dni-roztocza-2026-w-tomaszowie-lubelskim-program-atrakcje-i-warsztaty"],
  ["Festiwal Orkiestr Dętych", "Brass Band Festival", "Branica Radzyńska", 22.697, 51.741, [6], "pod koniec czerwca", "late June", "Wiejskie święto orkiestr dętych. Gra się głośno i na powietrzu.", "A village festival of brass bands. The music is loud and outdoors.", "https://radzyn.podlasie24.pl/region/iv-festiwal-orkiestr-detych-w-branicy-radzynskiej-juz-28-czerwca-audio-20260626100111"],
  ["Dni Chełma", "Chełm Days", "Chełm", 23.471, 51.134, [7], "na początku lipca", "early July", "Święto miasta z koncertami.", "The city’s own holiday, with concerts.", "https://visitchelm.pl/wydarzenia/dni-chelma-2026-program-gwiazdy-i-atrakcje/"],
  ["Festiwal Śladami Singera", "In Singer’s Footsteps Festival", "Biłgoraj, Goraj, Józefów", 22.721, 50.542, [7], "w lipcu", "July", "Wędrowny festiwal śladami pisarza Isaaca Bashevisa Singera. Co kilka dni jest w innym miasteczku.", "A travelling festival following the writer Isaac Bashevis Singer. Every few days it stops in another small town.", "https://www.bibliotekabilgoraj.pl/index.php/wydarzenia/spotkania/594-xvi-miedzynarodowy-festiwal-sladami-singera-w-bilgoraju"],
  ["Eurofolk", "Eurofolk", "Zamość", 23.253, 50.717, [7], "w połowie lipca", "mid-July", "Zespoły ludowe z różnych krajów tańczą i śpiewają na Rynku Wielkim.", "Folk groups from different countries dance and sing on the Great Market Square.", "https://infoturystyka.pl/informacje/eurofolk-zamosc-2026-program-zespoly-i-festiwal-folkloru-w-lipcu"],
  ["Jarmark Jagielloński w Parczewie", "Jagiellonian Fair in Parczew", "Parczew", 22.9, 51.639, [7], "w lipcu", "July", "Widowisko historyczne, dawne rzemiosła, zioła i kapele ludowe.", "A historical show, old crafts, herbs and folk bands.", "https://podlasie24.pl/region/jarmark-jagiellonski-w-parczewie-20260709103155"],
  ["Biesiada Archeologiczna", "Archaeology Feast", "Masłomęcz", 23.9061, 50.7295, [7], "pod koniec lipca", "late July", "Dzień w Wiosce Gotów: walki wojowników, dawna moda i warsztaty rzemiosła.", "A day in the Goths’ Village: warrior fights, ancient fashion and craft workshops.", "https://radio.lublin.pl/2026/07/bitwa-w-wiosce-gotow-maslomecz-zaprasza-na-biesiade-archeologiczna/"],
  ["Międzynarodowy Festiwal i Kurs Pianistyczny", "International Piano Festival and Course", "Nałęczów", 22.215, 51.288, [7], "pod koniec lipca", "late July", "Dziesięć dni muzyki fortepianowej w uzdrowisku.", "Ten days of piano music in a spa town.", "https://naleczow.pl/?pid=14"],
  ["World Wide Kids", "World Wide Kids", "Puławy, Nałęczów, Janowiec", 21.972, 51.417, [8], "na początku sierpnia", "early August", "Dziecięce zespoły ludowe z Polski i ze świata.", "Children’s folk groups from Poland and around the world.", "https://www.pulawy.eu/pl/aktualnosci/kultura/festiwal-folklorystyczny-world-wide-kids-2026.html"],
  ["Festiwal Kultur", "Festival of Cultures", "Biłgoraj", 22.721, 50.542, [8], "na początku sierpnia", "early August", "Trzy dni koncertów i spotkań. Wstęp jest wolny.", "Three days of concerts and meetings. Entry is free.", "https://www.bilgoraj.pl/news/5155/13-festiwal-kultur-w-bilgoraju-ndash-trzy-dni-spotkan-z.html"],
  ["Dni Powiatu Tomaszowskiego", "Tomaszów County Days", "Tomaszów Lubelski", 23.417, 50.447, [8], "w pierwszej połowie sierpnia", "first half of August", "Koncerty i piknik historyczny przy Muzeum Regionalnym.", "Concerts and a history picnic by the Regional Museum.", "https://www.radiozamosc.pl/artykul/29979,dni-powiatu-tomaszowskiego-2026"],
  ["Festiwal Kultury Ekologicznej", "Festival of Ecological Culture", "Józefów na Roztoczu", 23.054, 50.481, [8], "w sierpniu", "August", "Lato, przyroda i koncerty w miasteczku kamieniarzy. W 2026 roku był 33. raz.", "Summer, nature and concerts in a stonecutters’ town. It was held for the 33rd time in 2026.", "https://roztocze.ejozefow.pl/project_category/wydarzenia/"],
  ["Dni Kraśnika", "Kraśnik Days", "Kraśnik", 22.229, 50.925, [8], "w połowie sierpnia", "mid-August", "Dwa dni koncertów, stoiska lokalnych wytwórców i zajęcia dla dzieci.", "Two days of concerts, stalls with local products and activities for children.", "https://www.lsi-lublin.pl/kultura-i-rozrywka/dni-krasnika-2026-via-carpatia-festival-15-16-viii/"],
  ["Festiwal Filmowy Spotkania z historią", "Encounters with History Film Festival", "Zamość", 23.253, 50.717, [8], "w drugiej połowie sierpnia", "second half of August", "Filmy o historii, z finałem na Rynku Wielkim.", "Films about history, with a finale on the Great Market Square.", "https://www.dziennikwschodni.pl/artykul/389452,lubelskie-lato-dzieje-sie-tutaj-sprawdz-kiedy-odbywaja-sie-festiwale-w-regionie"],
  ["Oranżeria", "Oranżeria", "Radzyń Podlaski", 22.621, 51.783, [8], "w drugiej połowie sierpnia", "second half of August", "Spotkania z piosenką autorską: gitara, słowa i cisza na widowni. W 2026 roku odbyły się 31. raz.", "A festival of singer-songwriters: a guitar, words and a quiet audience. It was held for the 31st time in 2026.", "https://kochamradzyn.pl/poznajcie/2-aktualnosci/11656-xxxi-ogolnopolskie-spotkania-z-piosenka-autorska-oranzeria-2026.html"],
  ["Festiwal im. Bogusława Kaczyńskiego", "Bogusław Kaczyński Festival", "Biała Podlaska", 23.119, 52.034, [8], "pod koniec sierpnia", "late August", "Tydzień opery, operetki i musicalu w amfiteatrze pod gołym niebem.", "A week of opera, operetta and musicals in the open-air amphitheatre.", "https://orfeo.com.pl/program-festiwal-2026/"],
  ["Święto Lotnictwa Polskiego", "Polish Aviation Day", "Dęblin", 21.865, 51.562, [8], "około 28 sierpnia", "around 28 August", "Uroczystości w Muzeum Sił Powietrznych. Dzień upamiętnia zwycięstwo Żwirki i Wigury z 1932 roku.", "Ceremonies at the Air Force Museum. The day marks the 1932 victory of the pilots Żwirko and Wigura.", "https://muzeumsp.pl/aktualnosci/swieto-lotnictwa-polskiego-w-deblinie/"],
  ["Chełmski Nocny Półmaraton", "Chełm Night Half Marathon", "Chełm", 23.471, 51.134, [9], "we wrześniu, w sobotę", "on a Saturday in September", "Bieg po zmroku: półmaraton, 5 kilometrów i nordic walking.", "A run after dark: a half marathon, 5 kilometres and Nordic walking.", "https://chelm.com.pl/wydarzenia/chelmski-nocny-polmaraton/"],
  ["Jarmark Bożonarodzeniowy", "Christmas Fair", "Łęczna", 22.887, 51.3, [12], "w grudniu", "December", "Świąteczny kiermasz w Centrum Kultury.", "A Christmas market at the Culture Centre.", "https://www.ck.leczna.pl/ck/konkursy-turnieje-mainmenu-32"],
  ["Wschodni Jarmark Świąteczny", "Eastern Christmas Fair", "Chełm", 23.471, 51.134, [12], "tuż przed świętami", "just before Christmas", "Świąteczne stoiska na Placu Łuczkowskiego.", "Christmas stalls on Łuczkowski Square.", "https://parkwodnychelm.pl/artykuly/wschodni-jarmark-swiateczny"],
  ["Jarmark Wielkanocny", "Easter Fair", "Łęczna", 22.887, 51.3, [3, 4], "tuż przed Wielkanocą", "just before Easter", "Wiosenne stoiska na Placu Kościuszki.", "Spring stalls on Kościuszko Square.", "https://tubalecznej.pl/informacje-leczynskie/jarmark-wielkanocny-2026-ruszyl-nabor-wystawcow/l6o0uJ6YOc8e9DWRlMRP"],
  ["Świdnickie Smakowanie Regionalnych Frykasów", "Świdnik Regional Tasting", "Świdnik", 22.7005, 51.2194, [9], "na początku września", "early September", "Miody, sery, wędliny, chleb i przetwory z regionu na Placu Konstytucji 3 Maja. Są też warsztaty i zabawy dla dzieci.", "Honey, cheese, cured meats, bread and preserves from the region on Konstytucji 3 Maja Square. There are workshops and children’s activities too.", "https://lubelskie.travel/pl/regiony/lublin-i-okolice/lublin-i-okolice-wydarzenia/swidnickie-smakowanie-regionalnych-frykasow-2026"],
  ["Ludwiński Festiwal Smaku", "Ludwin Festival of Taste", "Ludwin", 22.9118, 51.348, [2], "w tłusty czwartek", "on Fat Thursday", "Święto tłustego czwartku: konkurs kulinarny, darmowa degustacja potraw kół gospodyń, kapele i ludowe rękodzieło.", "A Fat Thursday celebration: a cooking contest, free tasting of dishes by local women’s groups, folk bands and crafts.", "https://www.dziennikwschodni.pl/wydarzenie/204,xxvi-ludwinski-festiwal-smaku-tlusty-czwartek"],
  ["Festiwal Smaku i Tradycji", "Festival of Taste and Tradition", "Zamość", 23.253, 50.717, [9], "we wrześniu", "September", "Sery, wędliny, miody i słodkości na Rynku Wielkim, a obok rękodzieło i warsztaty.", "Cheese, cured meats, honey and sweets on the Great Market Square, with crafts and workshops alongside.", "https://tuzamosc.pl/wydarzenie/festiwal-smaku-i-tradycji-w-zamosciu"],
  ["Kraszczadzka Majówka z Karpiem", "Krasnystaw May Day with Carp", "Krasnystaw", 23.1691, 50.981, [5], "na początku maja", "early May", "Konkurs na najlepszą potrawę z karpia, kapele ludowe i kiermasz przy Dworku Starościńskim.", "A contest for the best carp dish, folk bands and a fair by the Starost’s Manor.", "https://krasnystaw.pl/aktualnosci/n,380547,kraszczadzka-tradycyjna-majowka-z-karpiem.html"],
  ["Festiwal Pieśni Patriotycznej", "Festival of Patriotic Songs", "Kock", 22.4478, 51.6384, [10], "na początku października", "early October", "Śpiewanie pieśni w rocznicę bitwy pod Kockiem z 1939 roku.", "Singing on the anniversary of the 1939 Battle of Kock.", "https://kock.pl/dla-turystow/imprezy-cykliczne/"]
];

;{
  const P = window.PNW, en = () => +(document.documentElement.lang === "en"), e = (s) => String(s).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const J = ["Gryczaki, festiwal kaszy", "Chmielaki Krasnostawskie", "Europejski Festiwal Smaku", "Bialski Festiwal Sękaczy", "Dni Roztocza", "Świdnickie Smakowanie Regionalnych Frykasów", "Ludwiński Festiwal Smaku", "Festiwal Smaku i Tradycji", "Kraszczadzka Majówka z Karpiem"];
  const M = [["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"], ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]];
  const T = [{ o: "W okolicy", c: "Całe Lubelskie", w: "Imprezy z jedzeniem, które wracają co roku. Najbliższe terminem są na górze. Dokładną datę ogłasza organizator.", r: "co roku", t: "na miejscu", s: "Strona", g: "Sprawdź termin", m: "Na mapie" }, { o: "Nearby", c: "All Lubelskie", w: "Food events that come back every year. The soonest are at the top. The organiser announces the exact date.", r: "every year", t: "right here", s: "Website", g: "Check the date", m: "On the map" }];
  const wsz = () => {
    const C = P.C(), k = Math.cos(C.lat * Math.PI / 180), m = (/* @__PURE__ */ new Date()).getMonth() + 1;
    return (window.IMPREZY || []).filter((w) => J.indexOf(w[0]) >= 0).map((w) => ({ w, d: Math.hypot((w[3] - C.lon) * k, w[4] - C.lat) * 111.3, z: Math.min(...w[5].map((x) => (x - m + 12) % 12)) })).sort((a, b) => a.z - b.z || a.d - b.d);
  };
  window.FETY = { jest: () => wsz().some((x) => x.d < 50), ekran: (g) => {
    const n = en(), l = T[n], W = wsz(), L = g === "*" ? W : W.filter((x) => x.d < 50), r = (/* @__PURE__ */ new Date()).getFullYear(), m = (/* @__PURE__ */ new Date()).getMonth() + 1;
    return '<div class="wrap fet"><div class="fsw">'.concat([["", l.o], ["*", l.c]].map((q) => '<button type="button" data-n="'.concat(q[0], '" aria-pressed="').concat(q[0] === (g === "*" ? "*" : ""), '">').concat(q[1], "</button>")).join(""), '</div><p class="sn">').concat(l.w, "</p><ul>").concat(L.map(({ w, d, z }) => {
      const mi = (m + z - 1) % 12, q = encodeURIComponent(w[0] + " " + w[2] + " " + (mi + 1 < m ? r + 1 : r) + " termin");
      return '<li><div class="fem">'.concat(M[n][mi], "<small>").concat(l.r, '</small></div><div class="fet2"><h3>').concat(e(w[n]), "</h3><p><b>").concat(e(w[2]), "</b>, ").concat(d < 2 ? l.t : Math.round(d) + " km", ", ").concat(e(w[6 + n]), "</p><p>").concat(e(w[8 + n]), '</p><div class="lib"><a target="_blank" rel="noopener" href="https://www.google.com/search?q=').concat(q, '">').concat(l.g, '</a><a target="_blank" rel="noopener" href="').concat(e(w[10]), '">').concat(l.s, '</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=').concat(w[4], ",").concat(w[3], '">').concat(l.m, "</a></div></div></li>");
    }).join(""), "</ul></div>");
  } };
}

;{
  const P = window.PNW, en = () => +(document.documentElement.lang === "en"), e = (s) => String(s).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const IK = { g: "M12 3l1.800 4.200 4.500.4-3.400 3 1 4.400-3.900-2.300-3.900 2.300 1-4.400-3.400-3 4.500-.4zM6 20h12", p: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM8 10q4-3 8 0M10 8h.1M13 7.500h.1M15 9h.1", j: "M12 3c-4 0-6 6-6 10a6 6 0 0 0 12 0c0-4-2-10-6-10zM6.300 12l3 2 2.700-2 2.700 2 3-2", z: "M12 21V8M12 8c-2-1-2-4 0-5 2 1 2 4 0 5zM12 13c-3 0-4-2-4-4 2 0 4 1 4 4zM12 13c3 0 4-2 4-4-2 0-4 1-4 4zM12 18c-3 0-4-2-4-4 2 0 4 1 4 4zM12 18c3 0 4-2 4-4-2 0-4 1-4 4z", w: "M9 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM15 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM10 5l2-2 2 2-2 2z" };
  const Z = {
    tlusty: { i: "p", n: ["Tłusty czwartek", "Fat Thursday"], h: [["Koniec karnawału, czyli dzień pączków.", "Dawniej pączki nie były słodkie. Robiło się je z chlebowego ciasta ze słoniną. Słodkie pojawiły się dopiero w XVI wieku."], ["The end of carnival, which means doughnut day.", "Doughnuts were not always sweet. They used to be made of bread dough with pork fat. Sweet ones appeared only in the 16th century."]], d: [
      ["paczkizak", "Pączki żakowolskie", "Żakowola doughnuts", "Żakowola Radzyńska, gmina Kąkolewnica", "Żakowola Radzyńska, Kąkolewnica commune", "Spłaszczone, z domową marmoladą z antonówek.", "Slightly flat, with homemade jam from Antonovka apples."],
      ["paczost", "Pączki staropolskie", "Old Polish doughnuts", "Ostrów Lubelski", "Ostrów Lubelski", "Puszyste, z wiśniami i nutą rumu.", "Fluffy, with cherries and a hint of rum."]
    ] },
    wielkanoc: { i: "j", n: ["Wielkanoc", "Easter"], h: [["W Starej Wsi Trzeciej święciło się dużo jedzenia, bo przez dwa dni jadło się tylko to, co było w koszyku. Dzielono się nim z biedniejszymi.", "W okolicach Ludwina po mszy zasiadano do uczty, która trwała od śniadania do późnej kolacji."], ["In Stara Wieś Trzecia people had a lot of food blessed, because for two days they ate only what was in the basket. They shared it with poorer neighbours.", "Around Ludwin, a feast started after Mass and lasted from breakfast until a late supper."]], d: [
      ["pierjag", "Pieróg jaglany", "Millet pie", "Stara Wieś Trzecia, gmina Bychawa", "Stara Wieś Trzecia, Bychawa commune", "Słodkie ciasto z kaszą jaglaną, serem i miętą. Leżało w koszyku obok jajek i kiełbasy.", "A sweet pie with millet, curd cheese and mint. It lay in the Easter basket next to eggs and sausage."],
      ["zurz", "Żur żukowski", "Żuków sour rye soup", "Żuków koło Krzczonowa", "Żuków near Krzczonów", "Na Wielkanoc z wędzonką, białą kiełbasą i jajkiem.", "At Easter with smoked meat, white sausage and egg."],
      ["pierog", "Pieróg biłgorajski", "Biłgoraj buckwheat pie", "Biłgoraj", "Biłgoraj", "Z kaszy gryczanej. Dawniej pieczony tylko na święta i wielkie okazje.", "Made with buckwheat. Once baked only for holidays and big occasions."]
    ] },
    zniwa: { i: "z", n: ["Żniwa i dożynki", "Harvest and harvest festivals"], h: [["Do żniw szły całe rodziny i sąsiedzi. W przerwie jadło się pieróg gryczany i popijało mlekiem.", "W Krasnymstawie są też dożynki chmielowe, czyli Chmielaki. Odbywają się od 1971 roku, pod koniec sierpnia."], ["Whole families and neighbours went out to harvest. During the break they ate buckwheat pie and drank milk with it.", "Krasnystaw also has a hop harvest festival, Chmielaki. It has been held since 1971, in late August."]], d: [
      ["napojz", "Napój żniwny", "Harvest drink", "Perkowice pod Białą Podlaską", "Perkowice near Biała Podlaska", "Z rabarbaru, mięty i miodu. Bańkę z napojem chłodziło się na łańcuchu w studni.", "Made of rhubarb, mint and honey. The can was cooled on a chain in the well."],
      ["chlebkod", "Chleb kodeński", "Kodeń bread", "Kodeń", "Kodeń", "Razowy, żytni. Przez lata główna atrakcja miejscowych dożynek.", "Wholemeal rye. For years the main attraction of the local harvest festival."]
    ] },
    wigilia: { i: "g", n: ["Wigilia", "Christmas Eve"], h: [["Na stole postne potrawy. Tradycja mówi o dwunastu.", "Mak miał przynieść domownikom szczęście. Dziewczyny tarły go na kutię albo do klusek, żeby szybko wyjść za mąż."], ["Meat-free dishes are on the table. Tradition says there should be twelve.", "Poppy seeds were meant to bring the household luck. Girls ground them for kutia or noodles, so that they would marry soon."]], d: [
      ["kisowies", "Kisiel owsiany", "Oat kissel", "Kodeń", "Kodeń", "Szary, gęsty jak budyń, lekko gorzki. Gotowany zawsze na Wigilię.", "Grey, thick like pudding, slightly bitter. Always cooked for Christmas Eve."],
      ["piergrz", "Pierogi z kapustą i grzybami", "Dumplings with cabbage and mushrooms", "Lipniaki, gmina Kąkolewnica", "Lipniaki, Kąkolewnica commune", "Najlepiej z borowikami, które zostały po zupie.", "Best with porcini left over from the soup."],
      ["racumak", "Racuchy z makiem", "Poppy seed fritters", "Kąkolewnica", "Kąkolewnica", "Postne, smażone na wigilijną wieczerzę w każdym domu.", "Meat-free, fried in every home for the Christmas Eve supper."],
      ["zawijok", "Zawijoki", "Zawijoki cabbage rolls", "Janowice, gmina Janowiec", "Janowice, Janowiec commune", "Kasza jaglana i kiszona kapusta w kapuścianym liściu. Na Wigilię i w Wielkim Poście.", "Millet and sauerkraut in a cabbage leaf. For Christmas Eve and Lent."]
    ] },
    wesele: { i: "w", n: ["Wesele", "Wedding"], h: [["Na lubelskim Podlasiu młodych wita się chlebem u progu domu weselnego.", "W Kodniu każda dziewczyna przed ślubem uczyła się piec chleb. Dobry bochenek miał jej zapewnić miłość męża."], ["In the Podlasie part of the Lublin region, newlyweds are welcomed with bread at the door of the wedding house.", "In Kodeń every girl learned to bake bread before her wedding. A good loaf was meant to win her husband’s lasting love."]], d: [
      ["korowaj", "Korowaj", "Korowaj wedding bread", "Paszenki, gmina Jabłoń", "Paszenki, Jabłoń commune", "Okrągły chleb z różyczkami i kaczuszkami z ciasta. Kobiety piekły go w przeddzień ślubu w domu panny młodej i wróżyły z niego przyszłość młodych.", "A round loaf with little roses and ducks made of dough. Women baked it at the bride’s home the day before the wedding and used it to tell the couple’s future."],
      ["kolaczj", "Kołacz z jagłami", "Millet kołacz", "Perkowice pod Białą Podlaską", "Perkowice near Biała Podlaska", "Drożdżowy półksiężyc z kaszą jaglaną, serem i suszoną śliwką.", "A yeast crescent with millet, curd cheese and prunes."],
      ["sekaczp", "Sękacz", "Sękacz tree cake", "Huszcza, gmina Łomazy", "Huszcza, Łomazy commune", "Wysokie ciasto pieczone warstwa po warstwie, obowiązkowe na weselnym stole.", "A tall cake baked layer by layer, a must on the wedding table."]
    ] }
  };
  const MI = [["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"], ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]];
  const wiel = (r) => {
    const a = r % 19, b = r / 100 | 0, c = r % 100, h = (19 * a + b - (b >> 2) - ((b - ((b + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - c % 4) % 7, m = (a + 11 * h + 22 * l) / 451 | 0, q = h + l - 7 * m + 114;
    return new Date(r, (q / 31 | 0) - 1, q % 31 + 1);
  }, dod = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const kiedy = (dz) => {
    const t = dz || /* @__PURE__ */ new Date(), dzis = new Date(t.getFullYear(), t.getMonth(), t.getDate()), nast = (f) => {
      const a = f(dzis.getFullYear());
      return a >= dzis ? a : f(dzis.getFullYear() + 1);
    }, zn = new Date(dzis.getFullYear(), 8, 30) >= dzis ? new Date(dzis.getFullYear(), 7, 1) : new Date(dzis.getFullYear() + 1, 7, 1);
    return [["tlusty", nast((r) => dod(wiel(r), -52))], ["wielkanoc", nast(wiel)], ["zniwa", zn], ["wigilia", nast((r) => new Date(r, 11, 24))]].sort((a, b) => a[1] - b[1]).concat([["wesele", 0]]);
  };
  const op = (k, d, n) => k === "wesele" ? ["przez cały rok", "all year round"][n] : k === "zniwa" ? ["lato i wrzesień", "summer and September"][n] : n ? "".concat(d.getDate(), " ").concat(MI[1][d.getMonth()], " ").concat(d.getFullYear()) : "".concat(d.getDate(), " ").concat(MI[0][d.getMonth()], " ").concat(d.getFullYear());
  const ik = (k, c) => '<i class="mzi'.concat(c || "", '"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="').concat(IK[k], '"/></svg></i>');
  window.ZWYCZAJE = { kiedy, jest: () => !!(SMAKI[P.S().miasto] || {}).cebularz, nazwa: (k) => Z[k] ? Z[k].n[en()] : "", ekran: (k) => {
    const n = en(), q = Z[k];
    if (q) return '<div class="wrap zwy"><div class="mzc">'.concat(ik(q.i, " mzd")).concat(q.h[n].map((x) => "<p>".concat(e(x), "</p>")).join(""), "</div><h2>").concat(n ? "What people ate, and where" : "Co się jadło i gdzie", "</h2><ul>").concat(q.d.map((d) => '<li><img src="'.concat(RYSUNEK(d[0]), '" alt="" width="92" height="92"><div><h3>').concat(e(d[1 + n]), "</h3><small>").concat(e(d[3 + n]), "</small><p>").concat(e(d[5 + n]), "</p></div></li>")).join(""), '</ul><p class="sn">').concat(n ? "Source: the book" : "Źródło: książka", " „W krainie lubelskich produktów tradycyjnych”, Urząd Marszałkowski Województwa Lubelskiego.</p></div>");
    return '<div class="wrap zwy"><p class="sn">'.concat(n ? "What people eat in the Lublin region, and when. The nearest occasion comes first." : "Co i kiedy jada się w Lubelskiem. Najbliższa okazja jest pierwsza.", '</p><div class="mzg">').concat(kiedy().map(([k2, d]) => '<button type="button" class="mzk" data-mz="'.concat(k2, '">').concat(ik(Z[k2].i), "<b>").concat(e(Z[k2].n[n]), "</b><span>").concat(op(k2, d, n), "</span></button>")).join(""), "</div></div>");
  } };
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en"), esc = (s) => String(s).replace(/[&<>"]/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
  const guz = (f, t, g, co, x) => '<button type="button" class="nmp" data-sk="'.concat(esc([f, t, g || "", co || ""].join("|")), '">').concat(x, "</button>");
  const kt = (x) => x < 0.95 ? Math.max(1, Math.round(x * 20)) * 50 + " m" : x.toFixed(1).replace(".", en() ? "." : ",") + " km";
  const odl = (a, b, c, d) => Math.hypot((a - c) * Math.cos(b * Math.PI / 180), b - d) * 111.3;
  const wsp = (i) => {
    const C = P.C(), q = C.miejsca[i], a = q && C.P[q.pt || i];
    return a ? [C.baza[0] + a[0] / 1e5, C.baza[1] + a[1] / 1e5] : null;
  };
  let pam = "", Z = [];
  const CIEN = /pamięci|obóz|obozu|majdanek|rotund|getto|zagłady|egzekuc|mogił|zbrodn|żydow|synagog|cmentarz|zygielbojm|^koleżanki$/i;
  const zbior = () => {
    const c = P.S().miasto, C = P.C();
    if (pam === c) return Z;
    pam = c;
    const J = (window.JEDZENIE || {})[c] || {}, L = [];
    ["c", "r", "p", "m", "k"].forEach((g) => (J[g] || []).forEach((w) => L.push([w[0], w[2], w[3], g])));
    const M = Object.keys(C.miejsca).filter((i) => {
      const q = C.miejsca[i], g = q.g || [];
      return i[0] !== "@" && q.k === "o" && !q.food && !q.mapa && !q.kosc && !q.fix && !g.some((x) => x === "pub" || x === "kino") && !/dworzec|cmentarz|plac zabaw|parking/i.test(q.n[0]);
    }).map((i) => {
      const w = wsp(i);
      return w && [C.miejsca[i].n, w[0], w[1], i];
    }).filter(Boolean);
    const K = Object.keys(C.miejsca).filter((i) => i[0] !== "@" && C.miejsca[i].k === "z" && posilek(i)).map((i) => {
      const w = wsp(i);
      return w && [C.miejsca[i].n[0], w[0], w[1], "lok", i];
    }).filter(Boolean), nz = K.map((w) => w[0]);
    Z = [L, M, K.concat(L.filter((w) => nz.indexOf(w[0]) < 0))];
    return Z;
  };
  const blisko = (L, x, y, nie) => {
    const A = L.map((w) => [odl(x, y, w[1], w[2]), w]).filter((q) => q[0] < 1 && q[0] > 0.02 && q[1][0] !== nie).sort((a, b) => a[0] - b[0]);
    if (!A.length) return null;
    const B = A.filter((q) => q[0] < A[0][0] + 0.2).slice(0, 5);
    let h = 0;
    for (const z of String(nie)) h = (h * 31 + z.charCodeAt(0)) % 9973;
    return B[h % B.length];
  };
  const posilek = (i) => {
    const q = P.C().miejsca[i];
    return /^@x\/[^/]+\/j[crpm]\//.test(i) || !!(q && (q.food || q.k === "z" && !(q.g || []).some((g) => g === "cafe" || g === "ice" || g === "pub")));
  };
  window.SKOKI = {
    posilek,
    // podpowiedzi do przepisu na dzień: obiad, coś do zobaczenia, coś słodkiego; najbliżej któregoś z przystanków (S: [nazwa, dł., szer.])
    obok(S, ids, pieszo) {
      const n = en(), c = P.S().miasto, z = zbior(), J = (window.JEDZENIE || {})[c] || {}, mx = pieszo ? 1.2 : 12, o = [], naz = S.map((s) => s[0]), bl = (L, A) => {
        let b = null;
        L.forEach((w) => A.forEach((s) => {
          const d = odl(s[1], s[2], w[1], w[2]);
          if (d < mx && (!b || d < b[0])) b = [d, w, s];
        }));
        return b;
      }, dod = (b, id, typ, nz) => {
        if (b) o.push({ id, typ, n: nz, ile: kt(b[0]), od: b[2][0] });
      }, wol = S.filter((s) => !CIEN.test(s[0])), je = (L) => L.filter((w) => naz.indexOf(w[0]) < 0);
      if (!ids.some(posilek)) {
        const zn = Object.keys(P.C().miejsca).filter((i) => i[0] !== "@" && ids.indexOf(i) < 0 && posilek(i)).map((i) => {
          const a = wsp(i);
          return a && [P.C().miejsca[i].n[n], a[0], a[1], "", i];
        }).filter(Boolean), b = bl(zn.concat(je(z[0].filter((w) => w[3] !== "k"))), wol);
        if (b) dod(b, b[1][4] || "@x/" + c + "/j" + b[1][3] + "/" + b[1][0], 0, b[1][0]);
      }
      const M = z[1].filter((w) => ids.indexOf(w[3]) < 0 && naz.indexOf(w[0][n]) < 0);
      for (let k = 0; k < 2; k++) {
        const b = bl(M, S);
        if (b) {
          M.splice(M.indexOf(b[1]), 1);
          dod(b, b[1][3], 1, b[1][0][n]);
        }
      }
      if (!ids.some((i) => /^@x\/[^/]+\/j[klw]\//.test(i) || ((P.C().miejsca[i] || {}).g || []).some((g) => g === "cafe" || g === "ice"))) {
        const K = [];
        ["k", "w", "l"].forEach((g) => (J[g] || []).forEach((w) => K.push([w[0], w[2], w[3], g])));
        const b = bl(je(K), wol);
        if (b) dod(b, "@x/" + c + "/j" + b[1][3] + "/" + b[1][0], 2, b[1][0]);
      }
      return o;
    },
    miejsce(i, x, y, jedz, nazwa, obiad) {
      const n = en(), c = P.S().miasto, o = [], r = PRZEPISY.filter((r2) => r2.m === c && r2.p.some((p) => p[0] === i))[0], z = zbior(), CIE = CIEN.test(nazwa), b = !jedz && CIE ? null : blisko(jedz ? z[1] : z[2], x, y, nazwa), jn = b && !jedz ? b[1][4] ? P.C().miejsca[b[1][4]].n[n] : b[1][0] : "";
      if (r) o.push(guz("r", "got", "", r.id, (n ? "On the route: " : "Na trasie: ") + esc(r.n[n])));
      if (b) o.push(jedz ? guz("o", "lis", "", b[1][0][n], (n ? "See nearby: " : "Zobacz obok: ") + esc(b[1][0][n]) + ", " + kt(b[0])) : guz("z", b[1][4] ? "lok" : "jed", b[1][4] ? "" : b[1][3], jn, (n ? "Eat nearby: " : "Zjedz obok: ") + esc(jn) + ", " + kt(b[0])));
      o.unshift('<button type="button" class="nmp" data-dz="'.concat(esc(i), '">').concat(obiad ? n ? "Eat here, plan the rest nearby" : "Obiad tutaj, reszta dnia obok" : n ? "Build a day around this place" : "Zbuduj dzień wokół tego miejsca", "</button>"));
      return o.length ? '<p class="skk">'.concat(o.join(""), "</p>") : "";
    },
    dalej(L) {
      const n = en(), o = L.filter((x) => window.JESTT(x[0], x[1])).slice(0, 3);
      return o.length ? '<div class="skd"><p><b>'.concat(n ? "Where next?" : "Co dalej?", "</b></p>").concat(o.map((x) => guz(x[0], x[1], "", "", x[2][n])).join(""), "</div>") : "";
    }
  };
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en"), e = P.esc;
  const T = [
    { h: "Masz już plan na ten dzień", s: (n, m) => "".concat(n === 1 ? "Jest w nim 1 miejsce" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? "Są w nim ".concat(n, " miejsca") : "Jest w nim ".concat(n, " miejsc"), ": ").concat(m, ".").replace("….", "…"), z: "Zastąp nowym", d: "Dołóż do niego", x: "Zostaw, jak jest" },
    { h: "You already have a plan for this day", s: (n, m) => "It has ".concat(n, " ").concat(n === 1 ? "place" : "places", ": ").concat(m, ".").replace("….", "…"), z: "Replace it", d: "Add to it", x: "Leave it as it is" }
  ];
  const B = document.createElement("div");
  B.id = "pyd";
  B.hidden = true;
  B.setAttribute("role", "dialog");
  B.setAttribute("aria-modal", "true");
  B.setAttribute("aria-labelledby", "pydh");
  document.body.appendChild(B);
  let co = null, wr = null;
  const zam = () => {
    B.hidden = true;
    co = null;
    if (wr && wr.isConnected) wr.focus({ preventScroll: true });
  };
  B.onclick = (x) => {
    const b = x.target.closest("button"), c = co;
    if (!b) {
      if (x.target === B) zam();
      return;
    }
    const g = b.dataset.p;
    zam();
    if (c && g === "z") c.z();
    if (c && g === "d") c.d();
  };
  B.onkeydown = (q) => {
    if (q.key === "Escape") zam();
    if (q.key === "Tab") {
      const f = [...B.querySelectorAll("button")], k = f.indexOf(document.activeElement);
      q.preventDefault();
      f[(k + (q.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  };
  const otw = () => dispatchEvent(new Event("pnw-gotowy"));
  window.DZIEN = {
    // gdy ktoś ma już własny plan, najpierw pytamy; ids: miejsca, które mają wejść
    pytaj(ids, z, d) {
      const st = P.stanP(), pl = P.plan(), k = pl.map((x) => x.key);
      if (!st.moj || !pl.length) return z();
      if (ids.length && ids.every((i) => k.indexOf(i) >= 0) && k.length === ids.length) return otw();
      const l = T[en()];
      co = { z, d };
      wr = document.activeElement;
      B.innerHTML = '<div><h2 id="pydh">'.concat(l.h, "</h2><p>").concat(e(l.s(pl.length, pl.slice(0, 3).map((x) => x.name).join(", ") + (pl.length > 3 ? "…" : ""))), '</p><button type="button" data-p="z" class="pyz">').concat(l.z, '</button><button type="button" data-p="d">').concat(l.d, '</button><button type="button" data-p="x">').concat(l.x, "</button></div>");
      B.hidden = false;
      B.querySelector("button").focus({ preventScroll: true });
    },
    start(u, ids) {
      const r = (dol) => {
        P.przepis(dol ? {} : u, ids, dol);
        otw();
      };
      this.pytaj(ids, () => r(0), () => r(1));
    },
    // jedno miejsce: jeśli już jest w planie, po prostu pokazujemy przepis
    miejsce(i) {
      if (P.stanP().moj && P.plan().some((x) => x.key === i)) return otw();
      this.start({ rain: false }, [i]);
    }
  };
  document.addEventListener("click", (x) => {
    const b = x.target.closest && x.target.closest("[data-dz],[data-dn],[data-di],[data-dt]");
    if (!b) return;
    const d = b.dataset;
    if (d.dz) DZIEN.miejsce(d.dz);
    else if (d.dn) DZIEN.start({ start: d.dn, rain: false }, []);
    else if ("di" in d) {
      const f = b.parentNode.querySelector(".dii");
      f.hidden = !f.hidden;
      b.setAttribute("aria-expanded", !f.hidden);
      if (!f.hidden) f.querySelector("input").focus();
    } else {
      const w = window.IMPREZY[+d.dt], f = b.closest(".dii"), v = f.querySelector("input").value, o = f.querySelector("p"), n = en();
      if (!/^20\d\d-\d\d-\d\d$/.test(v) || v < f.querySelector("input").min) {
        o.textContent = n ? "Choose a day from today on." : "Wybierz dzień, najwcześniej dzisiejszy.";
        return;
      }
      if (w[5].indexOf(+v.slice(5, 7)) < 0 && f.dataset.ok !== v) {
        f.dataset.ok = v;
        o.textContent = n ? "This event is usually held ".concat(w[7], ". If the organiser has announced this date, tap again.") : "Ta impreza zwykle wypada ".concat(w[6], ". Jeśli organizator podał właśnie ten dzień, stuknij jeszcze raz.");
        return;
      }
      DZIEN.start({ date: v, rain: false }, ["@p/o/".concat(w[4], "/").concat(w[3], "/120/").concat(w[n])]);
    }
  });
}

;{
  const O = { c: ["Chełm", "https://chelm.pzw.org.pl/strefa-wedkarza/warunki-uprawiania-apryb-2026"], l: ["Lublin", "https://lublin.pzw.org.pl/strefa-wedkarza/regulamin-amatorskiego-polowu-ryb-w-pzw-lublin-2027"], z: ["Zamość", "https://zamosc.pzw.org.pl/strefa-wedkarza/wykaz-wod"], b: ["Biała Podlaska", "https://bialapodlaska.pzw.org.pl/strefa-wedkarza/zezwolenie-na-amatorski-polow-ryb-porozumienia-okregow-pzw-w-2026-r-2027-r"] };
  const Z = {
    "Jezioro Białe|Włodawski": ["c", "SUM Cementownia"],
    "Jezioro Glinki|Włodawski": ["c", "Włodawa"],
    "Jezioro Święte|Włodawski": ["c", "Włodawa"],
    "Zbiornik Zahajki|Włodawski": ["c", "Włodawa"],
    "Jezioro Lipiniec|Włodawski": ["c", "Włodawa Sieja"],
    "Jezioro Dubeczyńskie|Włodawski": ["c", "Dubeczno"],
    "Krychowskie|Włodawski": ["c", "Dubeczno"],
    "Jezioro Wereszczyńskie|Włodawski": ["c", "Urszulin"],
    "Wytyckie|Włodawski": ["c", "Urszulin"],
    "Jezioro Syczyńskie|Chełmski": ["c", "Wierzbica"],
    "Jezioro Słone|Chełmski": ["c", "Złoty Lin Sawin"],
    "Zalew Niwa|Chełmski": ["c", "Moczykij"],
    "Zalew Husynne|Chełmski": ["c", "Dorohusk"],
    "Stańków|Chełmski": ["c", "Chełm Miasto", "Wodnik"],
    "Żółtańce|Chełmski": ["c", "Sukces", "Brzana"],
    "Żółtańce Małe|Chełmski": ["c", "Ch.S.M."],
    "Sumin|Włodawski": ["c"],
    "Rotcze|Włodawski": ["c"],
    "Zalew Nielisz|Zamojski": ["z"],
    "Zalew Krynice|Tomaszowski": ["z"],
    "Zalew w Jacni|Zamojski": ["z"],
    "Zalew Rudka|Zamojski": ["z"],
    "Leliszka|Tomaszowski": ["z"],
    "Zagóra|Tomaszowski": ["z"],
    "Młynki|Tomaszowski": ["z"],
    "Chomieczyzna|Hrubieszowski": ["z"],
    "Zbiornik Kanału Ulgi|Hrubieszowski": ["z"],
    "Zalew Bojary|Biłgorajski": ["z"],
    "Zalew|Biłgorajski": ["z"],
    "Zalew Miejski|Zamość": ["z"],
    "Mosty|Parczewski": ["b"],
    "Jezioro Podedworskie|Parczewski": ["b"],
    "Terebela I|Bialski": ["b"],
    "Terebela II|Bialski": ["b"],
    "Kozioł|Bialski": ["b"],
    "Sołodownia|Bialski": ["b"],
    "Zalew Zemborzycki|Lublin": ["l"],
    "Firlej|Lubartowski": ["l"],
    "Kunów|Lubartowski": ["l"],
    "Miejskie|Lubartowski": ["l"],
    "Maśluchowskie|Lubartowski": ["l"],
    "Uściwierz|Łęczyński": ["l"],
    "Bikcze|Łęczyński": ["l"],
    "Piaseczno|Łęczyński": ["l"],
    "Dratów|Łęczyński": ["l"],
    "Krzczeń|Łęczyński": ["l"],
    "Jezioro Białka|Parczewski": ["l"],
    "Jezioro Czarne Sosnowickie|Parczewski": ["l"],
    "Tomaszne|Parczewski": ["l"],
    "Zalew Kraśnicki|Kraśnicki": ["l"],
    "Zbiornik Skorczyce|Kraśnicki": ["l"],
    "Zalew Zimna Woda|Łukowski": ["l"],
    "Zalew w Chodlu|Opolski": ["l"]
  };
  const RY = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12c3.500-5 9.500-6 14-1.500L21 7v10l-4-3.500C12.500 18 6.500 17 3 12z"/><path d="M8 11v.010"/></svg>';
  window.PZW = { Z, karta: (q, n) => {
    const w = Z[q.n + "|" + q.pw];
    if (!w) return "";
    const o = O[w[0]], k = w.slice(1);
    return '<div class="pzw">'.concat(RY, "<p><b>").concat(n ? "PZW angling district: " + o[0] : "Okręg PZW " + o[0], "</b>").concat(k.length ? "<br>" + (n ? "Looked after by: " + k.join(", ") : k.length > 1 ? "Opiekują się koła: " + k.join(" i ") : "Opiekuje się koło: " + k[0]) : "", '<br><a target="_blank" rel="noopener" href="').concat(o[1], '">').concat(n ? "Check the rules and permit" : "Sprawdź zasady i zezwolenie", "</a></p></div>");
  } };
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en"), e = P.esc;
  const T = [
    { w: "Woda", c: "Cała mapa", r: "Rzeki", j: "Jeziora i zalewy", m: "Mokradła", pr: "Stuknij rzekę, a zobaczysz ją całą", pj: "Stuknij jezioro, a zobaczysz, co przy nim jest", pm: "Bagna, torfowiska i podmokłe łąki", R: ["Rzeka", "Kanał", "Strumień"], J: { j: "Jezioro", o: "Starorzecze", z: "Zbiornik", s: "Staw", w: "Zbiornik wodny" }, do: "Wpada do", pw: "Powiaty", ha: "ha", sp: "Spływy kajakiem", wy: "Wypożyczalnie kajaków", pl: "Plaża lub kąpielisko", st: "Strona", pd: "Prowadź", mo: "Mokradło", rez: "Rezerwat w pobliżu", uw: "Chodź tylko po wyznaczonych ścieżkach i kładkach. Grunt bywa zdradliwy.", cz: "ciek wodny", zb: "zbiornik wodny", bt: "Woda na mapie: rzeki, jeziora, mokradła" },
    { w: "Water", c: "Whole map", r: "Rivers", j: "Lakes", m: "Wetlands", pr: "Tap a river to see all of it", pj: "Tap a lake to see what is there", pm: "Bogs, peatlands and wet meadows", R: ["River", "Canal", "Stream"], J: { j: "Lake", o: "Oxbow lake", z: "Reservoir", s: "Pond", w: "Water body" }, do: "Flows into", pw: "Counties", ha: "ha", sp: "Kayak trips", wy: "Kayak hire", pl: "Beach or bathing place", st: "Website", pd: "Directions", mo: "Wetland", rez: "Nature reserve nearby", uw: "Keep to marked paths and boardwalks. The ground can be treacherous.", cz: "watercourse", zb: "water body", bt: "Water on the map: rivers, lakes, wetlands" }
  ];
  const t = () => T[en()];
  let D = null, cz = null, wyb = null;
  const roz = (k) => {
    const o = new Float64Array(k.length);
    let x = 0, y = 0, a = 1e9, b = 1e9, c = -1e9, d = -1e9;
    for (let i = 0; i < k.length; i += 2) {
      x += k[i];
      y += k[i + 1];
      const p = 20 + x / 1e4, q = 50 + y / 1e4;
      o[i] = p;
      o[i + 1] = q;
      if (p < a) a = p;
      if (p > c) c = p;
      if (q < b) b = q;
      if (q > d) d = q;
    }
    return { o, b: [a, b, c, d] };
  };
  const ram = (L) => L.reduce((a, l) => [Math.min(a[0], l.b[0]), Math.min(a[1], l.b[1]), Math.max(a[2], l.b[2]), Math.max(a[3], l.b[3])], [1e9, 1e9, -1e9, -1e9]);
  const wczytaj = () => D ? Promise.resolve(D) : cz || (cz = fetch("plan/woda.json").then((r) => {
    if (!r.ok) throw 0;
    return r.json();
  }).then((d) => {
    const o = { r: d.r.map((q) => ({ n: q[0], t: q[1], km: q[2], do: q[3], pw: q[4], L: q[5].map(roz) })), j: d.j.map((q) => ({ n: q[0], t: q[1], ha: q[2], pw: q[3], L: q[4].map(roz) })), x: d.x.map(roz), m: d.m.map(roz), g: d.g.map(roz) };
    o.r.concat(o.j).forEach((q) => {
      q.b = ram(q.L);
    });
    return D = o;
  }).catch((q) => {
    cz = null;
    throw q;
  }));
  const KX = 0.63, odl = (x, y, a, b) => Math.hypot((x - a) * KX, y - b) * 111.32;
  const wsr = (o, x, y) => {
    let q = false;
    for (let i = 0, j = o.length - 2; i < o.length; j = i, i += 2) if (o[i + 1] > y !== o[j + 1] > y && x < (o[j] - o[i]) * (y - o[i + 1]) / (o[j + 1] - o[i + 1]) + o[i]) q = !q;
    return q;
  };
  const odL = (o, x, y, zam) => {
    let m = 1e9;
    const n = o.length;
    for (let i = zam ? 0 : 2, j = zam ? n - 2 : 0; i < n; j = i, i += 2) {
      const ax = (o[j] - x) * KX, ay = o[j + 1] - y, dx = (o[i] - o[j]) * KX, dy = o[i + 1] - o[j + 1], s = dx * dx + dy * dy, u = s ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / s)) : 0, d = Math.hypot(ax + u * dx, ay + u * dy);
      if (d < m) m = d;
    }
    return m * 111.32;
  };
  const blisko = (l, x, y, km) => x > l.b[0] - km / 70 && x < l.b[2] + km / 70 && y > l.b[1] - km / 111 && y < l.b[3] + km / 111;
  const przy = (L, x, y, km, zam) => L.some((l) => blisko(l, x, y, km) && (zam && wsr(l.o, x, y) || odL(l.o, x, y, zam) <= km));
  const zb = (co, g) => {
    const o = {}, Z = window[co] || {};
    for (const c in Z) ((Z[c] || {})[g] || []).forEach((w) => {
      o[w[0] + w[3]] = [c, w];
    });
    return Object.keys(o).map((k) => o[k]);
  };
  let PL = null, WY = null, RE = null;
  const miejsca = () => {
    if (PL) return;
    PL = zb("ZIELEN", "w");
    WY = zb("ATRAKCJE", "j").filter((q) => {
      const N = window.NADWODA || {};
      return Object.keys(N).some((c) => N[c][q[1][0]]);
    });
    RE = zb("ZIELEN", "z").filter((q) => przy(D.m, q[1][2], q[1][3], 0.4, 1));
  };
  const M = () => typeof MIASTA === "undefined" ? {} : MIASTA;
  const miasto = (x, y) => {
    let b = ["", 1e9];
    for (const c in M()) if (window.PLANM.dla(c)) {
      const q = M()[c], d = odl(x, y, q.lon, q.lat);
      if (d < b[1]) b = [c, d];
    }
    return b[0];
  };
  const RZ = "#1f5fa8", BL = "#c3d3e0";
  const rysuj = (tr, c, X, Y, z, W, H, wol, nap, opis, tlo) => {
    if (!D) return [];
    miejsca();
    const pk = [];
    const wid = (l) => X(l.b[2]) > -20 && X(l.b[0]) < W + 20 && Y(l.b[1]) > -20 && Y(l.b[3]) < H + 20;
    const sc = (o, zam) => {
      let px = 1e9, py = 1e9;
      for (let i = 0; i < o.length; i += 2) {
        const x = X(o[i]), y = Y(o[i + 1]);
        if (!i) c.moveTo(x, y);
        else if (Math.abs(x - px) + Math.abs(y - py) > 0.8 || i === o.length - 2) c.lineTo(x, y);
        else continue;
        px = x;
        py = y;
      }
      if (zam) c.closePath();
    };
    const pola = (L, k) => {
      c.beginPath();
      L.forEach((l) => {
        if (wid(l)) sc(l.o, 1);
      });
      c.fillStyle = k;
      c.fill();
    }, linie = (L, k, w) => {
      c.beginPath();
      L.forEach((l) => {
        if (wid(l)) sc(l.o);
      });
      c.strokeStyle = k;
      c.lineWidth = w;
      c.stroke();
    };
    c.setLineDash([]);
    c.lineJoin = "round";
    c.lineCap = "round";
    const gr = (q) => q.t === 0 ? q.km > 110 ? 2 : q.km > 25 ? 1 : 0 : q.t === 1 && q.km > 60 ? 1 : 0;
    if (tlo) {
      const sk = z < 9 ? 1 : z < 11 ? 1.35 : 1.8, RL = [0, 1, 2].map((g) => [].concat(...D.r.filter((q) => gr(q) === g).map((q) => q.L))), JL = [].concat(...D.j.map((q) => q.L));
      if (tr === "m") {
        linie(RL[1].concat(RL[2]), BL, 1.2 * sk);
        if (z > 10) pola(JL, BL);
        pola(D.m, "#5f8f4b");
        if (z < 10.6) linie(D.m, "#5f8f4b", 1.4);
      }
      if (tr === "j") {
        linie(RL[1].concat(RL[2]), BL, 1.2 * sk);
        pola(D.x, "#7fa9d4");
        pola(JL, RZ);
      }
      if (tr === "r") {
        const w = wyb && wyb.L;
        pola(JL, "#a9c9e6");
        if (z < 14.5) {
          linie(RL[0], w ? BL : "#7fa9d4", 0.9 * sk);
          linie(RL[1], w ? BL : RZ, 1.4 * sk);
          linie(RL[2], w ? BL : RZ, 2.8 * sk);
        }
        if (w) {
          linie(w, "#fffdf6", 7 * sk);
          linie(w, "#12468a", 3.8 * sk);
        }
      }
      if (tr === "j" && wyb) {
        pola(wyb.L, "#12468a");
        c.beginPath();
        wyb.L.forEach((l) => sc(l.o, 1));
        c.strokeStyle = "#c42a27";
        c.lineWidth = 2.5;
        c.stroke();
      }
      return pk;
    }
    const pis = (s, x, y, f, k, g) => {
      c.font = "".concat(g || 700, " ").concat(f, 'px "Radio Canada Big",system-ui,sans-serif');
      const w = c.measureText(s).width, d = [[0, 0], [0, 18], [0, -18], [w / 2 + 10, 0], [-w / 2 - 10, 0]].find((d2) => x + d2[0] - w / 2 > 2 && x + d2[0] + w / 2 < W - 2 && y + d2[1] > 8 && y + d2[1] < H - 8 && wol(x + d2[0] - w / 2 - 3, y + d2[1] - f / 2 - 2, w + 6, f + 4));
      if (!d) return 0;
      nap(s, x + d[0], y + d[1], f, k, g || 700);
      return [x + d[0], y + d[1], w / 2 + 4];
    };
    const mpp = 156543 * KX / Math.pow(2, z);
    if (tr === "r") {
      (wyb ? [wyb] : []).concat(D.r).forEach((q, i) => {
        if (wyb && i && q === wyb || wyb && q !== wyb && z < 11 || q !== wyb && z >= 14.5 || q.km * 1e3 / mpp < (q.t === 0 ? 52 : 90)) return;
        let b = null;
        q.L.forEach((l) => {
          if (!wid(l)) return;
          const V = [];
          for (let k = 0; k < l.o.length; k += 2) {
            const x = X(l.o[k]), y = Y(l.o[k + 1]);
            if (x > 24 && x < W - 24 && y > 12 && y < H - 12) V.push([x, y]);
          }
          if (V.length && (!b || V.length > b.length)) b = V;
        });
        if (!b) return;
        const p = b[b.length >> 1], r = pis(q.n, p[0], p[1], q === wyb ? 16 : gr(q) === 2 ? 14.5 : 12.5, q === wyb ? "#0c2f5e" : "#174a80");
        if (r) pk.push([r[0], r[1], r[2], () => opis(q), 12]);
      });
    }
    if (tr === "j") D.j.forEach((q) => {
      const x = X((q.b[0] + q.b[2]) / 2), y = Y((q.b[1] + q.b[3]) / 2);
      if (x < -10 || y < -10 || x > W + 10 || y > H + 10) return;
      const s = Math.sqrt(q.ha * 1e4) / mpp;
      if (q !== wyb && s < (z < 10 ? 1.5 : 4)) return;
      if (s < 7) {
        c.beginPath();
        c.arc(x, y, q === wyb ? 5 : 3.2, 0, 7);
        c.fillStyle = q === wyb ? "#c42a27" : RZ;
        c.fill();
      }
      pk.push([x, y, 14, () => opis(q)]);
      if (q === wyb || s > (z < 10 ? 1.9 : 5)) {
        const r = pis(q.n, x, y + (s < 14 ? 13 : 0), q === wyb ? 15 : 12.5, "#0c2f5e");
        if (r) pk.push([r[0], r[1], r[2], () => opis(q), 12]);
      }
    });
    if (tr === "m") RE.forEach(([k, w]) => {
      const x = X(w[2]), y = Y(w[3]);
      if (x < 0 || y < 0 || x > W || y > H) return;
      c.beginPath();
      c.arc(x, y, 4, 0, 7);
      c.fillStyle = "#23783b";
      c.fill();
      c.lineWidth = 1.5;
      c.strokeStyle = "#fff";
      c.stroke();
      if (z > 9) pis(w[0], x, y + 13, 12, "#1d5a2e");
    });
    return pk;
  };
  const naj = (L, f) => {
    let b = null, m = 1e9;
    L.forEach((q) => {
      const d = f(q);
      if (d < m) {
        m = d;
        b = q;
      }
    });
    return [b, m];
  };
  const traf = (tr, x, y, r) => {
    if (!D) return null;
    const d = (q2, zam) => q2.L.reduce((a, l) => !blisko(l, x, y, r) ? a : Math.min(a, zam && wsr(l.o, x, y) ? 0 : odL(l.o, x, y, zam)), 1e9);
    if (tr === "m") {
      const l = D.m.find((l2) => blisko(l2, x, y, r) && (wsr(l2.o, x, y) || odL(l2.o, x, y, 1) < r / 2));
      return l ? { mok: 1, L: [l], b: l.b } : null;
    }
    const [q, m] = naj(D[tr], (q2) => d(q2, tr === "j"));
    return m <= r ? q : null;
  };
  const nr = (s) => s.toLowerCase().replace(/^(jezioro|zalew|zbiornik|staw) /, "");
  const link = (w, x, y) => '<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='.concat(y, ",").concat(x, '">').concat(t().pd, "</a>").concat(w ? '<a target="_blank" rel="noopener" href="'.concat(e(w), '">').concat(t().st, "</a>") : "");
  const pow = (L, na) => L.map((x) => na(x)).join(", ");
  const karta = (q, na) => {
    const l = t();
    miejsca();
    if (q.mok) {
      const s = pole(q.L[0]), c = [(q.b[0] + q.b[2]) / 2, (q.b[1] + q.b[3]) / 2], R = RE.filter((w) => odl(c[0], c[1], w[1][2], w[1][3]) < 2.5).slice(0, 2);
      return { h: "<h3>".concat(l.mo, "</h3><p>").concat(en() ? "about" : "około", " ").concat(s < 10 ? String(Math.round(s * 10) / 10).replace(".", en() ? "." : ",") : Math.round(s), " ").concat(l.ha, "</p>").concat(R.length ? "<p>".concat(l.rez, ": ").concat(R.map((w) => e(w[1][0])).join(", "), "</p>") : "", "<p>").concat(l.uw, "</p>") };
    }
    const rz = q.km !== void 0, W = WY.filter(([c, w]) => {
      const N = window.NADWODA || {};
      return Object.keys(N).some((k) => N[k][w[0]] && nr(N[k][w[0]]) === nr(q.n)) && przy(q.L, w[2], w[3], 1, !rz);
    }).slice(0, 3), wy = W.length ? "<h4>".concat(l.wy, "</h4><ul>").concat(W.map(([c, w]) => "<li>".concat(e(w[0]), " ").concat(link(w[4], w[2], w[3]), "</li>")).join(""), "</ul>") : "";
    if (rz) {
      const S = (window.SPLYWY || []).filter((s) => s[0] === q.n && przy(q.L, s[3][0], s[3][1], 1));
      return { h: "<h3>".concat(e(q.n), "</h3><p>").concat(l.R[q.t]).concat(q.do ? ". " + l.do + ": " + e(q.do) : "", "</p>").concat(q.pw.length ? "<p>".concat(l.pw, ": ").concat(e(pow(q.pw, na)), "</p>") : "").concat(S.length ? "<h4>".concat(l.sp, "</h4><ul>").concat(S.slice(0, 4).map((s) => "<li>".concat(e(s[1]), " – ").concat(e(s[2]), ", ").concat(s[5], " km, ").concat(s[6], ' h <a target="_blank" rel="noopener" href="').concat(e(s[8]), '">').concat(l.st, "</a></li>")).join(""), "</ul>") : "").concat(wy) };
    }
    const od1 = (x, w) => x.L.reduce((a, l2) => !blisko(l2, w[2], w[3], 0.3) ? a : Math.min(a, wsr(l2.o, w[2], w[3]) ? 0 : odL(l2.o, w[2], w[3], 1)), 1e9), B = PL.filter(([c, w]) => {
      if (/^(Jezioro|Zalew) /.test(w[0]) && nr(w[0]) !== nr(q.n)) return false;
      const d = od1(q, w);
      return d <= 0.3 && !D.j.some((x) => x !== q && od1(x, w) < d);
    }).slice(0, 3), b = B[0] && B[0][1];
    return { h: "<h3>".concat(e(q.n), "</h3><p>").concat(l.J[q.t], ", ").concat(en() ? "about" : "około", " ").concat(String(q.ha).replace(".", en() ? "." : ","), " ").concat(l.ha).concat(q.pw ? ", " + e(na(q.pw, 1)) : "", "</p>").concat(window.PZW ? PZW.karta(q, en()) : "", "__GUZ__").concat(B.length ? "<h4>".concat(l.pl, "</h4><ul>").concat(B.map(([c, w]) => "<li>".concat(e(w[0]), " ").concat(link(w[4], w[2], w[3]), "</li>")).join(""), "</ul>") : "").concat(wy).concat(B.length ? "" : "<p>".concat(link("", (q.b[0] + q.b[2]) / 2, (q.b[1] + q.b[3]) / 2), "</p>")), q: b ? { c: miasto(b[2], b[3]), n: b[0], la: b[3], lo: b[2], k: "z", m: 60 } : null };
  };
  const pole = (l) => {
    const o = l.o;
    let s = 0;
    for (let i = 0, j = o.length - 2; i < o.length; j = i, i += 2) s += (o[j] - o[i]) * (o[j + 1] + o[i + 1]) / 2;
    s = 0;
    const x0 = o[0], y0 = o[1];
    for (let i = 0, j = o.length - 2; i < o.length; j = i, i += 2) s += (o[j] - x0) * (o[i + 1] - y0) - (o[i] - x0) * (o[j + 1] - y0);
    return Math.abs(s) / 2 * 111.32 * 111.32 * KX * 100;
  };
  window.WODA = {
    t,
    ile: () => D ? { rr: D.r.length, jj: D.j.length } : null,
    wczytaj,
    rysuj,
    traf,
    karta,
    jest: () => !!D,
    wyb: (q) => {
      wyb = q || null;
    },
    ma: () => wyb,
    cala: () => D ? ram(D.g) : [21.6, 50.25, 24.15, 52.29],
    szukaj: (q, bo) => !D ? [] : D.r.map((w) => ["r", w]).concat(D.j.map((w) => ["j", w])).filter((w) => {
      const b = bo(w[1].n);
      return b.startsWith(q) || b.split(" ").some((s) => s.startsWith(q));
    }).map((x) => [bo(x[1].n) === q ? 0 : 1, x]).sort((a, b) => a[0] - b[0]).slice(0, 6).map((x) => x[1]),
    punkty: (o) => {
      const Z = window.ZIELEN || {};
      for (const c in Z) (Z[c].w || []).forEach((w) => {
        o[w[3] + "/" + w[2] + "/" + w[0]] = 1;
      });
    },
    guzik: (c) => window.PLANM && PLANM.dla(c) ? '<button type="button" class="wodg" data-woda="r"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 8q3-3 6 0t6 0t6 0M3 13q3-3 6 0t6 0t6 0M3 18q3-3 6 0t6 0t6 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><b>'.concat(t().bt, "</b></button>") : ""
  };
  document.addEventListener("click", (x) => {
    const b = x.target.closest && x.target.closest("[data-woda]");
    if (b) PLANM.woda(b.dataset.woda);
  });
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en"), e = P.esc;
  const KOL = { c: "#d3221f", n: "#1766c2", z: "#1f8a3b", y: "#f2b705", k: "#222222", x: "#7b3fa0" }, ILE = { qc: 12, qn: 13, qz: 20, qy: 16, qk: 9, qx: 73 };
  const T = [
    { k: { c: "Szlak czerwony", n: "Szlak niebieski", z: "Szlak zielony", y: "Szlak żółty", k: "Szlak czarny", x: "Ścieżka" }, km: "km", ile: "Na mapie zaznaczone", w: (a, b) => "W Lubelskiem ".concat(a, " z ").concat(b, " km"), pe: "Pętla, start", uw: "W terenie prowadzą znaki. Przebieg mógł się zmienić, sprawdź go przed wyjściem.", d: "szlak pieszy", ds: "ścieżka" },
    { k: { c: "Red trail", n: "Blue trail", z: "Green trail", y: "Yellow trail", k: "Black trail", x: "Path" }, km: "km", ile: "Marked on the map", w: (a, b) => "".concat(a, " of ").concat(b, " km in the Lublin Region"), pe: "Loop, start", uw: "Follow the signs on the ground. The route may have changed, check before you go.", d: "walking trail", ds: "path" }
  ], t = () => T[en()];
  let D = null, cz = null, wyb = null;
  const KX = 0.63, roz = (k) => {
    const o = new Float64Array(k.length);
    let x = 0, y = 0, a = 1e9, b = 1e9, c = -1e9, d = -1e9;
    for (let i = 0; i < k.length; i += 2) {
      x += k[i];
      y += k[i + 1];
      const p = 20 + x / 1e5, q = 50 + y / 1e5;
      o[i] = p;
      o[i + 1] = q;
      if (p < a) a = p;
      if (p > c) c = p;
      if (q < b) b = q;
      if (q > d) d = q;
    }
    return { o, b: [a, b, c, d] };
  };
  const wczytaj = () => D ? Promise.resolve(D) : cz || (cz = fetch("plan/szlaki.json").then((r) => {
    if (!r.ok) throw 0;
    return r.json();
  }).then((d) => D = d.map((q) => {
    const L = q[6].map(roz);
    return { n: q[0], t: q[1], km: q[2], kl: q[3], a: q[4], b1: q[5], L, b: L.reduce((a, l) => [Math.min(a[0], l.b[0]), Math.min(a[1], l.b[1]), Math.max(a[2], l.b[2]), Math.max(a[3], l.b[3])], [1e9, 1e9, -1e9, -1e9]) };
  })).catch((q) => {
    cz = null;
    throw q;
  }));
  const naz = (q) => q.n || (q.a && q.b1 && q.a !== q.b1 ? q.a + " – " + q.b1 : t().k[q.t] + (q.a ? ", " + q.a : "")), l1 = (x) => {
    const s = String(x < 10 ? Math.round(x * 10) / 10 : Math.round(x));
    return en() ? s : s.replace(".", ",");
  };
  const PRZ = { x: -1.5, k: -1, z: -0.5, n: 0, c: 0.5, y: 1 };
  const rysuj = (tr, c, X, Y, z, W, H, wol, nap, opis, tlo) => {
    if (!D) return [];
    const pk = [], L = D.filter((q) => q.t === tr), sz = z < 9 ? 1.7 : z < 11 ? 2.3 : z < 13 ? 3 : 4, pr = z < 10 ? 0 : PRZ[tr] * (sz + 0.6);
    const wid = (l) => X(l.b[2]) > -20 && X(l.b[0]) < W + 20 && Y(l.b[1]) > -20 && Y(l.b[3]) < H + 20;
    if (tlo) {
      const linie = (M, k, w) => {
        c.beginPath();
        M.forEach((q) => q.L.forEach((l) => {
          if (!wid(l)) return;
          const o = l.o;
          let px = 1e9, py = 1e9;
          for (let i = 0; i < o.length; i += 2) {
            const x = X(o[i]) + pr, y = Y(o[i + 1]) + pr;
            if (!i) c.moveTo(x, y);
            else if (Math.abs(x - px) + Math.abs(y - py) > 1 || i === o.length - 2) c.lineTo(x, y);
            else continue;
            px = x;
            py = y;
          }
        }));
        c.strokeStyle = k;
        c.lineWidth = w;
        c.stroke();
      };
      c.lineJoin = "round";
      c.lineCap = "round";
      c.setLineDash([]);
      if (wyb && wyb.t === tr) linie([wyb], "#17402f", sz + 8), linie([wyb], "#fffdf6", sz + 5);
      else linie(L, tr === "y" ? "#5a4300" : "#fff", sz + (tr === "y" ? 1.4 : 2));
      c.globalAlpha = wyb ? 0.35 : 1;
      if (tr === "x" && z >= 10) {
        c.lineCap = "butt";
        c.setLineDash([sz * 2.4, sz * 1.2]);
      }
      linie(wyb ? L.filter((q) => q !== wyb) : L, KOL[tr], sz);
      c.globalAlpha = 1;
      c.setLineDash([]);
      c.lineCap = "round";
      if (wyb && wyb.t === tr) linie([wyb], KOL[tr], sz + 1.6);
      return pk;
    }
    const mpp = 156543 * KX / Math.pow(2, z);
    L.concat().sort((a, b) => (b === wyb) - (a === wyb)).forEach((q) => {
      if (wyb && q !== wyb || q !== wyb && (z < 10.4 || q.kl * 1e3 / mpp < 130)) return;
      let V = [];
      q.L.forEach((l) => {
        if (!wid(l)) return;
        const v = [];
        for (let i = 0; i < l.o.length; i += 2) {
          const x = X(l.o[i]), y = Y(l.o[i + 1]);
          if (x > 40 && x < W - 40 && y > 16 && y < H - 16) v.push([x, y]);
        }
        if (v.length > V.length) V = v;
      });
      if (!V.length) return;
      const s0 = naz(q), s = s0.length > 32 ? s0.slice(0, 30).replace(/\s+\S*$/, "") + "…" : s0, f = q === wyb ? 14.5 : 12.5;
      c.font = "700 ".concat(f, 'px "Radio Canada Big",system-ui,sans-serif');
      const w = c.measureText(s).width;
      for (const u of [0.5, 0.3, 0.7]) {
        const p = V[Math.floor(V.length * u)], y = p[1] + 15, x = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, p[0]));
        if (!wol(x - w / 2 - 3, y - 9, w + 6, 18)) continue;
        nap(s, x, y, f, tr === "y" ? "#5a4300" : tr === "k" ? "#222" : KOL[tr], 700);
        pk.push([x, y, Math.min(60, w / 2 + 4), () => opis(q), 14]);
        break;
      }
    });
    return pk;
  };
  const odL = (o, x, y) => {
    let m = 1e9;
    for (let i = 2; i < o.length; i += 2) {
      const ax = (o[i - 2] - x) * KX, ay = o[i - 1] - y, dx = (o[i] - o[i - 2]) * KX, dy = o[i + 1] - o[i - 1], s = dx * dx + dy * dy, u = s ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / s)) : 0, d = Math.hypot(ax + u * dx, ay + u * dy);
      if (d < m) m = d;
    }
    return m * 111.32;
  };
  const traf = (tr, x, y, r) => {
    if (!D) return null;
    let b = null, m = r;
    D.forEach((q) => {
      if (tr.indexOf(q.t) < 0) return;
      q.L.forEach((l) => {
        if (x < l.b[0] - r / 70 || x > l.b[2] + r / 70 || y < l.b[1] - r / 111 || y > l.b[3] + r / 111) return;
        const d = odL(l.o, x, y);
        if (d < m - 2e-3 || b && d <= m + 2e-3 && q.kl < b.kl) {
          m = d;
          b = q;
        }
      });
    });
    return b;
  };
  const znak = (k, r) => '<svg viewBox="0 0 34 34" width="'.concat(r || 32, '" height="').concat(r || 32, '" aria-hidden="true"><rect x="4" y="4" width="26" height="26" rx="3" fill="#fff" stroke="#8a938b" stroke-width="1.500"/>').concat(k === "x" ? '<path d="M8 25L25 8" stroke="'.concat(KOL.x, '" stroke-width="7"/>') : '<path d="M5 17H29" stroke="'.concat(KOL[k], '" stroke-width="8"/>'), "</svg>");
  const mia = (x, y) => {
    let b = ["", 1e9];
    if (typeof MIASTA !== "undefined") {
      for (const c in MIASTA) if (window.PLANM.dla(c)) {
        const q = MIASTA[c], d = Math.hypot((x - q.lon) * KX, y - q.lat);
        if (d < b[1]) b = [c, d];
      }
    }
    return b[0];
  };
  const karta = (q) => {
    const l = t(), n = naz(q), pet = q.a && q.a === q.b1;
    return { h: '<h3 class="szh">'.concat(znak(q.t, 30), "<span>").concat(e(n), "</span></h3><p>").concat(l.k[q.t], ". ").concat(q.km - q.kl > 1 ? l.w(l1(q.kl), l1(q.km)) : "".concat(l.ile, ": ").concat(l1(q.kl), " km"), "</p>").concat(pet ? "<p>".concat(l.pe, ": ").concat(e(q.a), "</p>") : q.a && q.b1 && q.n && q.n !== q.a + " – " + q.b1 ? "<p>".concat(e(q.a), " – ").concat(e(q.b1), "</p>") : "", "<p>").concat(l.uw, "</p>"), q: null };
  };
  window.SZL = {
    KOL,
    znak,
    ile: () => ILE,
    wczytaj,
    rysuj,
    traf,
    karta,
    jest: () => !!D,
    wyb: (q) => {
      wyb = q || null;
    },
    szukaj: (q, bo) => !D ? [] : D.filter((w) => w.n && ((b) => b.startsWith(q) || q.length > 3 && b.split(" ").some((s) => s.startsWith(q)))(bo(w.n))).slice(0, 5).map((w) => ["q" + w.t, w, w.n, t()[w.t === "x" ? "ds" : "d"]])
  };
}

;window.SZTUKAD = { "mur": { "m": [["Brodacze", "", "", 23.55402, 51.76233, "", 1], ["Tradycje lotnicze południowego Podlasia", "", "", 23.12907, 52.0234, "", 1], ["Sulki z Kętrzyna", "", "", 23.12163, 52.03249, "", 1], ["List Szmula Zygielbojma", "Ostatni list, który Szmul Zygielbojm napisał w maju 1943 roku. Miejsce pamięci przy skwerze jego imienia.", "The last letter Szmul Zygielbojm wrote in May 1943. A place of remembrance by the square named after him.", 23.47188, 51.13447, "https://chelm.naszemiasto.pl/chelm-prace-przy-przebudowie-skweru-szmula-zygielbojma/ar/c1-8906425", 1], ["Wycinanki", "", "", 23.46977, 51.1346, "", 1], ["Czytam, bo lubię", "", "", 23.46914, 51.13469, "", 1], ["Prus i Leśmian", "", "", 23.90169, 50.80196, "", 1], ["Husaria", "", "", 22.83591, 50.91133, "", 1], ["Major Hieronim Dekutowski, ps. „Zapora”", "", "", 22.57278, 51.25846, "", 1], ["1944", "", "", 22.6061, 51.22548, "", 1], ["Lubelski lipiec 1980", "", "", 22.56453, 51.22846, "", 1], ["Żołnierze Wyklęci", "", "", 22.57086, 51.20417, "", 1], ["Tytoniarka", "", "", 22.55582, 51.21949, "", 1], ["Pies, człowiek, kość", "Autorzy: duet Etam Cru.", "By the duo Etam Cru.", 22.56976, 51.25413, "https://lubelski.pl/najciekawsze-murale-w-lublinie-nasz-subiektywny-przewodnik/", 1], ["Niby-Kot pod Niby-Grzybem", "Autor: Aleksiej Kisłow z Ukrainy.", "By Aleksey Kislow from Ukraine.", 22.56971, 51.254, "https://lubelski.pl/najciekawsze-murale-w-lublinie-nasz-subiektywny-przewodnik/", 1], ["Getto – drut kolczasty", "", "", 22.56927, 51.25299, "", 1], ["Warunek cudu", "Mozaika.", "A mosaic.", 22.56959, 51.25296, "", 1], ["Jest Super", "", "", 22.56998, 51.25307, "", 1], ["Izmus", "", "", 22.56299, 51.24861, "", 1], ["Wjazd gen. Zajączka do Lublina", "", "", 22.57025, 51.23987, "", 1], ["Na krześle", "", "", 22.55521, 51.24219, "", 1], ["Powstańców Styczniowych", "", "", 22.54937, 51.24107, "", 1], ["70 lat Radia Lublin", "", "", 22.54647, 51.2448, "", 1], ["Aleksandra Mirosław", "Mistrzyni olimpijska we wspinaczce w piętnastu ujęciach na jednej ścianie. Autor: Michał Ćwiek, 2024.", "The Olympic climbing champion shown fifteen times on one wall. By Michał Ćwiek, 2024.", 22.55235, 51.24802, "https://radio.lublin.pl/2024/08/lublin-ozywa-muralami-zdjecia/", 1], ["Płynny Sztukmistrz", "", "", 22.55089, 51.24709, "", 1], ["Koło", "", "", 22.52712, 51.24333, "", 1], ["Robotnice Sztuki", "", "", 22.52427, 51.24047, "", 1], ["Do Źródeł", "", "", 22.52435, 51.24045, "", 1], ["Kosmonauci", "", "", 22.52837, 51.24301, "", 1], ["Lubelski Lipiec 1980", "", "", 22.60517, 51.24795, "", 1], ["Historia Fabryki Samochodów Ciężarowych", "", "", 22.60632, 51.2481, "", 1], ["Kopalnia blisko natury", "", "", 22.5993, 51.24869, "", 1], ["Mural upamiętniający dzielnicę żydowską", "", "", 22.57508, 51.24995, "", 1], ["FSC Lublin", "", "", 22.58695, 51.2535, "", 1], ["Stare Bronowice", "", "", 22.57969, 51.23894, "", 1], ["Kosmos", "", "", 22.54144, 51.25252, "", 1], ["Ściana Wschodnia", "", "", 22.53738, 51.25512, "", 1], ["80 lat UMCS", "", "", 22.53984, 51.24536, "", 1], ["Obywatele", "", "", 22.53699, 51.24551, "", 1], ["Serce Miasta", "Mozaika.", "A mosaic.", 22.56812, 51.24887, "", 1], ["Intermittencies of the Night", "", "", 22.56859, 51.24738, "", 1], ["O pięknej złotniczance", "Mozaika.", "A mosaic.", 22.56869, 51.2479, "", 1], ["W poszukiwaniu domu", "Mozaika.", "A mosaic.", 22.56821, 51.2474, "", 1], ["Widok panoramy miasta Lublina", "", "", 22.56716, 51.24713, "", 1], ["Plusk", "", "", 22.57803, 51.24275, "", 1], ["Duma Lotniczego Miasta", "", "", 22.7066, 51.20888, "", 1], ["Żołnierze Wyklęci", "", "", 23.5559, 51.5487, "", 1], ["Tadeusz Kościuszko", "", "", 23.55565, 51.54832, "", 1], ["2 Warszawska Brygada Saperów", "", "", 23.55742, 51.55455, "", 1], ["For my oldschool", "", "", 23.28167, 50.72053, "", 1], ["Elektryk", "Wielka żarówka, a w środku zamojski ratusz.", "A giant light bulb with the Zamość town hall inside.", 23.28234, 50.72001, "https://www.lublin112.pl/tu-wilk-tam-zarowka-nowe-murale-powstaly-w-radzyniu-podlaskim-i-zamosciu-zdjecia/", 1], ["Bitwa pod Osuchami", "", "", 23.28713, 50.71449, "", 1], ["Jakób Raciborski", "", "", 22.86188, 50.7466, "", 1], ["Leśmian", "Bolesław Leśmian i stwory z jego wierszy na ścianie bloku. Powstał w 2017 roku, w Roku Leśmiana.", "Poet Bolesław Leśmian and creatures from his verse on a block of flats. Painted in 2017.", 23.25811, 50.7214, "https://zamosciopedia.pl/index.php/mo-mz/item/6062-murale", 1]] }, "wie": { "t": [["Księżyc w rynku", "Rynek", "Market Square", 22.5678, 51.2478, "https://pl.wikisource.org/wiki/Ksi%C4%99%C5%BCyc_w_rynku", 1, "ry", "", "Kamienie, kamienice,\nściany ciemne, pochyłe.\nKsiężyc po stromym dachu toczy się, jest nisko.\nZaczekaj. Zaczekajmy chwilę —\njak perła\nupadnie w rynku miskę —\nmiska zabrzęknie.\n\nW płowej nocy,\npo kątach nisz głębokich,\npo bram futrynach i okien\nzałamany,\nbez mocy,\ncień fijołkowy uklęknie.\n\nGwiazdy żółte, które lipcowy żar ściął,\nlecą — kurzawą — lecą,\nfirmament w złote smugi marszczą,\nza Trybunałem\nna ślepych szybach świecą\ncichym wystrzałem.\n\nNoc letnia czeka cierpliwie,\nczy księżyc spłynie, zabrzęknie,\nczy zejdzie ulicą Grodzką wdół.\nOn się srebrliwie rozpływa\nw rosie porannej, w zapachu ziół.\n\nJak pięknie!"], ["Brama Krakowska", "Brama Krakowska", "Kraków Gate", 22.56645, 51.2476, "https://pl.wikisource.org/wiki/Brama_Krakowska", 1, "bk", "", "NOCĄ\n\nW starem sklepieniu Krakowskiej Bramy\nwysoko\nświeci lampy elektrycznej księżycowe oko.\nLęk nieprzytomny\nserce szarpie.\nNa Boga! nie pójdę tam sama!\nCień tu swój zostawiłam.\nWczoraj? Czy dawno? Nie pomnę.\nWśród groźnej ciszy\nwypełza do mnie z za szkarpy,\nrozżarzonemi patrzy oczyma\ni szepce. Co mówisz? Nie słyszę.\n\nRANKIEM\n\nZ Bramy Krakowskiej ganku\ngórą, górą,\nponad grodu mury,\nmosiężnie, triumfalnie wylatuje Poranek.\nMdleją struchlałe cienie.\nJuż skrzydła złotopołe\npieszczą głowy siwe kamienic.\nO słońce, słońce,\ntwym ustom gorącym\nktóż oprzeć się zdoła!"], ["Wiatr nocny na placu starej fary", "Plac Po Farze", "Po Farze Square", 22.5694, 51.2487, "https://pl.wikisource.org/wiki/Wiatr_nocny_na_placu_starej_fary", 1, "pf", "", "O melancholjo\nzamarłych ulic!\nJak widma bezpowrotnie zaginionych godzin\nna starym zegarze, co już przestał chodzić,\nsędziwe domy stoją,\nnieczułe na blask księżyca.\nNa pustym placyku\nwiatr szeleści pocichu\nsuchem listowiem.\nTo znów, jak psotne chłopię,\nza rogiem się skuli,\ndmie śmiechem, płaczem,\ni echem swarów pieniaczych\nz ulicy,\ngdzie ongi palestranci mieli swe siedlisko —\nstraszy\nkamienną ciszę.\nTeraz trącił\nsrebrną strunę miesiąca:\nPieśń o ziemi naszej!\nDaremnie. Kamienica,\nw której stała poety kołyska,\nobróciwszy na Zamek zastygłe źrenice,\nnie słyszy,\nnie odpowie."]], "s": [["Poemat o mieście Lublinie, przy Domu Słów", "Józef Czechowicz, fragment. Żmigród 1.", "Józef Czechowicz, an excerpt. Żmigród 1.", 22.56797, 51.24617, "https://teatrnn.pl/miastopoezji/murale/", 1, "", "", "Na wieży furgotał blaszany kogucik\nna drugiej — zegar nucił.\nMur fal i chmur popękał\nw złote okienka:\ngwiazdy, lampy.\n\nLublin nad łąką przysiadł.\nSam był —\ni cisza.\n\nDokoła\npagórów koła,\ndymiąca czarnoziemu połać.\n\nMgły nad sadami czarnemi.\nZnad łąki mgły.\nZamknęły się oczy ziemi\npowiekami z mgły.", 1], ["Koleżanki", "Julia Hartwig o Miriam i Regince, szkolnych koleżankach, które spotkała na granicy getta. Obie zginęły w lubelskim getcie. Ściana kamienicy, Kowalska 3.", "Julia Hartwig on Miriam and Reginka, schoolmates she met at the edge of the ghetto. Both died in the Lublin ghetto. Tenement wall, Kowalska 3.", 22.56751, 51.24972, "https://teatrnn.pl/pamiec/murale-na-terenie-getta-na-podzamczu/", 1], ["Poemat o mieście Lublinie, przy Popiełuszki", "Józef Czechowicz, fragment na ścianie przy ulicy Popiełuszki.", "Józef Czechowicz, an excerpt on a wall in Popiełuszki Street.", 22.54284, 51.25261, "https://teatrnn.pl/miastopoezji/murale/", 1], ["Niektórzy lubią poezję", "Wisława Szymborska, 2012. Ściana szkoły, Podwale 11.", "Wisława Szymborska, 2012. School wall, Podwale 11.", 22.57124, 51.24856, "https://teatrnn.pl/miastopoezji/murale/", 1], ["Jonasz i dwa wiersze Krynickiego", "Marcin Świetlicki i Ryszard Krynicki. Ściana III LO, plac Wolności 4.", "Marcin Świetlicki and Ryszard Krynicki. School wall, plac Wolności 4.", 22.56388, 51.24638, "https://teatrnn.pl/miastopoezji/murale/", 1], ["Nie idźmy", "Julia Hartwig. Ściana V LO, Lipowa 7.", "Julia Hartwig. School wall, Lipowa 7.", 22.55085, 51.24607, "https://teatrnn.pl/miastopoezji/murale/", 1], ["Wiersz Tomasza Różyckiego", "Ściana II LO, Ogrodowa 16.", "School wall, Ogrodowa 16.", 22.55553, 51.25093, "https://teatrnn.pl/miastopoezji/murale/", 1], ["Wiersz Piotra Matywieckiego", "Powstał na festiwalu w 2011 roku. Ściana VII LO, Farbiarska 8.", "Made for the 2011 festival. School wall, Farbiarska 8.", 22.5712, 51.24244, "https://teatrnn.pl/miastopoezji/murale/", 1], ["Trackless", "Andrzej Sosnowski. Ściana szkoły, Lipowa 25.", "Andrzej Sosnowski. School wall, Lipowa 25.", 22.55311, 51.24193, "https://teatrnn.pl/miastopoezji/murale/", 1], ["co szło za mną, kiedy odchodziłem", "Jacek Podsiadło, 2015. Ściana szkoły, Wajdeloty 12.", "Jacek Podsiadło, 2015. School wall, Wajdeloty 12.", 22.52285, 51.24094, "https://teatrnn.pl/miastopoezji/murale/", 1], ["Rue de Poitiers", "Ryszard Krynicki, 2018. Ściana XXIII LO, Poniatowskiego 5.", "Ryszard Krynicki, 2018. School wall, Poniatowskiego 5.", 22.54085, 51.25109, "https://teatrnn.pl/miastopoezji/murale/", 1]], "k": [["Przesłanie Pana Cogito i Elegia uśpienia", "Zbigniew Herbert i Józef Czechowicz. Zaułek Władysława Panasa.", "Zbigniew Herbert and Józef Czechowicz. Zaułek Władysława Panasa.", 22.5698, 51.24913, "https://teatrnn.pl/miastopoezji/schody-poezji/", 1], ["Wiersz Josifa Brodskiego", "Rondo Berbeckiego. Schodów poszukajcie na miejscu.", "Rondo Berbeckiego. Look for the stairs once you are there.", 22.58547, 51.25825, "https://teatrnn.pl/miastopoezji/schody-poezji/", 1], ["Koty", "Ryszard Krynicki. Przy ulicy Filaretów, koło kościoła św. Józefa.", "Ryszard Krynicki. By Filaretów Street, near St Joseph’s Church.", 22.53005, 51.24021, "https://teatrnn.pl/miastopoezji/schody-poezji/", 1], ["Wiersz Marcina Świetlickiego", "Ulica Dziewanny. Schodów poszukajcie na miejscu.", "Dziewanny Street. Look for the stairs once you are there.", 22.51457, 51.23535, "https://teatrnn.pl/miastopoezji/schody-poezji/", 1]] }, "bez": [["Moja córeczka uczy się czytać", "Ryszard Krynicki", "przy przecięciu ulic Sowińskiego i Hryniewieckiego", "where Sowińskiego meets Hryniewieckiego"], ["Miasto młodości", "Czesław Miłosz", "ulica Dębowskiego", "Dębowskiego Street"], ["Miasto", "Tadeusz Peiper", "ulica Pozytywistów", "Pozytywistów Street"], ["Elegia uśpienia", "Józef Czechowicz", "przy UMCS", "by the UMCS university"], ["Wiersz bez podanego tytułu", "Wisława Szymborska", "ulica Północna", "Północna Street"], ["Dwa wiersze", "Piotr Sommer i Miron Białoszewski", "ulica Jana Pawła II", "Jana Pawła II Street"], ["Wiersz bez podanego tytułu", "Marcin Świetlicki", "ulica Nadbystrzycka", "Nadbystrzycka Street"]], "ksi": { "b": [["Miejska Biblioteka Publiczna", "Warszawska 12A, Biała Podlaska", "", 23.11447, 52.03144, "http://www.mbp.org.pl/", 0], ["Multicentrum", "Warszawska 12C, Biała Podlaska", "", 23.11326, 52.03106, "http://mbp.org.pl/", 0], ["Barwna, biblioteka dla dzieci i młodzieży", "Warszawska 12C, Biała Podlaska", "", 23.11307, 52.03173, "http://www.mbp.org.pl/", 0], ["Miejska i Powiatowa Biblioteka Publiczna", "Tadeusza Kościuszki 13, Biłgoraj", "", 22.72256, 50.54202, "http://www.bibliotekabilgoraj.pl/", 0], ["Chełmska Biblioteka Publiczna", "Partyzantów 40, Chełm", "", 23.47688, 51.12903, "https://www.chbpchelm.pl/", 0], ["Miejska Biblioteka Publiczna, filia", "Wiślana 7, Dęblin", "", 21.83251, 51.56818, "", 0], ["Miejska Biblioteka Publiczna, filia Masów", "Ignacego Krasickiego 146, Dęblin", "", 21.8817, 51.54081, "http://www.deblin.naszabiblioteka.com/", 0], ["Lawendowa Filia", "Unii Horodelskiej 19, Hrubieszów", "", 23.90682, 50.81534, "", 0], ["Miejska Biblioteka Publiczna", "3 Maja 10, Hrubieszów", "", 23.88558, 50.80469, "https://www.mbphrubieszow.pl/", 0], ["Miejska i Powiatowa Biblioteka Publiczna", "Ogrodowa 16, Janów Lubelski", "", 22.41994, 50.70588, "", 0], ["Biblioteka Publiczna", "Lubelska 32/34, Kazimierz Dolny", "", 21.95188, 51.32056, "http://www.kokpit.com.pl/", 0], ["Miejska Biblioteka Publiczna, filia nr 1", "Zielińskiego 3, Kraśnik", "", 22.15433, 50.95971, "http://mbp.krasnik.pl", 0], ["Miejska Biblioteka Publiczna", "Koszarowa 10A, Kraśnik", "", 22.22786, 50.92834, "http://biblioteka.krasnik.pl/", 0], ["Miejska Biblioteka Publiczna", "Stefana Okrzei 23, Krasnystaw", "", 23.16272, 50.98488, "https://mbpkrasnystaw.com.pl/", 0], ["Powiatowa Biblioteka Publiczna", "Piłsudskiego 5A, Krasnystaw", "", 23.17158, 50.98245, "http://www.pbpkrasnystaw.pl/", 0], ["Biblioteka im. Zbigniewa Herberta", "Bożnicza 21, Łęczna", "", 22.88277, 51.30719, "http://mgbp.leczna.pl/", 0], ["Powiatowa Biblioteka Publiczna", "Staszica 9, Łęczna", "", 22.88972, 51.30149, "http://biblioteka.powiatleczynski.pl/", 0], ["Biblioteka im. Adama Mickiewicza", "Lubelska 36, Lubartów", "", 22.60899, 51.45707, "https://www.biblioteka.umlubartow.pl/", 0], ["Gminna Biblioteka Publiczna", "Lubelska 18A, Lubartów", "", 22.60916, 51.46008, "http://gbp.gmina-lubartow.pl/", 0], ["Biblioteka, filia nr 18", "Głęboka 8, Lublin", "", 22.5504, 51.23946, "http://www.mbp.lublin.pl/", 0], ["Biblioteka, filia nr 31", "Nałkowskich 104, Lublin", "", 22.54447, 51.2112, "http://www.mbp.lublin.pl/", 0], ["Biblioteka, filia nr 11", "Lwowska 6, Lublin", "", 22.57718, 51.25421, "http://www.mbp.lublin.pl", 0], ["Biblioteka, filia nr 2", "Peowiaków 12, Lublin", "", 22.55775, 51.24646, "http://www.mbp.lublin.pl/index.php", 0], ["Biblioteka, filia nr 12", "Żelazowej Woli 7, Lublin", "", 22.5505, 51.26995, "https://www.mbp.lublin.pl/", 0], ["Biblioteka, filia nr 30", "Braci Wieniawskich 5, Lublin", "", 22.54483, 51.26314, "", 0], ["Biblioteka, filia nr 19", "Władysława Kunickiego 89, Lublin", "", 22.57591, 51.22192, "http://www.mbp.lublin.pl/", 0], ["Biblioteka, filia nr 29", "Jana Kiepury 5A, Lublin", "", 22.54459, 51.25998, "", 0], ["Biblioteka, filia nr 24", "Juranda 7, Lublin", "", 22.52075, 51.2383, "http://mbp.lublin.pl/", 0], ["Biblioteka Obcojęzyczna", "Szaserów 13, Lublin", "", 22.50566, 51.23391, "", 0], ["Biblioteka, filia nr 28", "Nadbystrzycka 85, Lublin", "", 22.54071, 51.23408, "http://www.mbp.lublin.pl/", 0], ["Bioteka, filia nr 6", "aleje Racławickie 22, Lublin", "", 22.53941, 51.24888, "http://mbp.lublin.pl/", 0], ["Biblioteka, filia nr 9", "Krańcowa 106A, Lublin", "", 22.59092, 51.23293, "http://www.mbp.lublin.pl", 0], ["Biblioteka w Rynku, filia nr 21", "Rynek 11, Lublin", "", 22.56844, 51.24766, "http://www.mbp.lublin.pl/", 0], ["Biblioteka, filia nr 38", "Relaksowa 25, Lublin", "", 22.52548, 51.26675, "http://www.mbp.lublin.pl/", 0], ["Biblioteka Na Poziomie, filia nr 40", "Sławin 22, Lublin", "", 22.49389, 51.25823, "http://www.mbp.lublin.pl/", 0], ["Wojewódzka Biblioteka Publiczna im. H. Łopacińskiego", "Prezydenta Gabriela Narutowicza 4, Lublin", "", 22.56326, 51.2466, "https://wbp.lublin.pl/", 0], ["Biblioteka UMCS", "Idziego Radziszewskiego 11, Lublin", "", 22.54107, 51.24635, "http://biblioteka.umcs.pl/", 0], ["Biblioteka im. Henryka Sienkiewicza", "Wyszyńskiego 24, Łuków", "", 22.38388, 51.92668, "http://biblioteka.lukow.pl/", 0], ["Powiatowa Biblioteka Publiczna", "Stary Rynek 46, Opole Lubelskie", "", 21.9668, 51.14711, "http://fajnabiblioteka.pl/", 0], ["Miejsko-Gminna Biblioteka Publiczna", "11 Listopada 62, Parczew", "", 22.90722, 51.64329, "http://www.bibliotekaparczew.pl/", 0], ["Biblioteka Miejska, filia nr 2", "Henryka Sienkiewicza 7, Puławy", "", 21.98542, 51.42398, "", 0], ["Biblioteka Miejska", "Wojska Polskiego 2, Puławy", "", 21.9732, 51.41827, "", 0], ["Powiatowa Biblioteka Publiczna", "6 Sierpnia 5, Puławy", "", 21.95226, 51.41637, "https://pbp.pulawy.pl/", 0], ["Biblioteka w Radzyniu", "Armii Krajowej 5, Radzyń Podlaski", "", 22.61871, 51.78474, "http://mbpradzyn.pl/", 0], ["Biblioteka im. Jana Długosza", "Parkowa 1, Sandomierz", "", 21.74487, 50.6843, "http://www.sandomierz.naszabiblioteka.com/", 0], ["Biblioteka im. Anny Kamieńskiej", "Niepodległości 13, Świdnik", "", 22.69918, 51.21971, "http://www.bibliotekaswidnik.pl/", 0], ["Biblioteka im. Tomasza Zamoyskiego", "Zamojska 2, Tomaszów Lubelski", "", 23.41996, 50.45402, "http://mbptomaszowlub.pl/", 0], ["Miejska Biblioteka Publiczna", "Przechodnia 13, Włodawa", "", 23.55093, 51.5467, "http://mbpwlodawa.pl/", 0], ["Książnica Zamojska, Wiejska", "Wiejska 17, Zamość", "", 23.24558, 50.73108, "http://biblioteka.zamosc.pl/page/61/filia-nr-2.html", 0], ["Książnica Zamojska, filia nr 9", "Bolesława Prusa 2, Zamość", "", 23.22729, 50.71622, "", 0], ["Książnica Zamojska", "Kamienna 20, Zamość", "", 23.25664, 50.72813, "https://www.youtube.com/channel/UC4r6Z_Qa5poAxVqAXcjG1aw", 0], ["Książnica Zamojska, filia nr 1", "Wyszyńskiego 51a, Zamość", "", 23.27957, 50.71695, "", 0]], "a": [["Księgarnia i antykwariat, Wileńska", "Wileńska 21, Lublin", "", 22.51782, 51.2424, "http://www.twoje-podreczniki.pl/", 0], ["Antykwariat Lublin", "Krakowskie Przedmieście 41, Lublin", "", 22.55686, 51.24796, "", 0], ["Armoryka, antykwariat i księgarnia", "Sokolnickiego 2, Sandomierz", "", 21.75037, 50.67998, "", 0], ["Antykwariat, Jasna", "Jasna 7a, Lublin", "", 22.5527, 51.24852, "", 0], ["Lubelskie Centrum Książki, antykwariat", "Wieniawska 2, Lublin", "", 22.55209, 51.24785, "", 0]], "k": [["Księgarnia Słoń", "Brzeska 8/1, Biała Podlaska", "", 23.12185, 52.03435, "", 0], ["Księgarnia Podlaska", "Warszawska 1, Biała Podlaska", "", 23.11842, 52.03313, "", 0], ["Bookland", "Narutowicza 38 lok. 10, Biała Podlaska", "", 23.12263, 52.03346, "http://www.bookland.com.pl", 0], ["Księgarnia Basia", "Piłsudskiego 28, Chełm", "", 23.4945, 51.13839, "", 0], ["Księgarnia Łęczyńska", "11 Listopada 12, Łęczna", "", 22.88327, 51.30598, "http://www.bajkowo.com/", 0], ["BookSale", "Lubelska 56A, Lubartów", "", 22.6099, 51.45356, "https://booksale.pl/", 0], ["Dom Książki, Bernardyńska", "Bernardyńska 8, Lublin", "", 22.56517, 51.24669, "http://dk.net.pl", 0], ["Werset", "Idziego Radziszewskiego 8, Lublin", "", 22.5439, 51.24638, "https://www.werset.pl/", 0], ["Księgarnia Anika", "Radości 11, Lublin", "", 22.53193, 51.22806, "", 0], ["Poczytajka", "aleja Kraśnicka 76, Lublin", "", 22.5074, 51.24151, "https://poczekajka.pl/parafia/poczytajka/", 0], ["Księgarnia Mirento", "Głęboka 8A, Lublin", "", 22.55064, 51.23945, "", 0], ["Księgarnia U Hieronima", "Prezydenta Gabriela Narutowicza 4, Lublin", "", 22.56334, 51.2468, "http://uhieronima.pl/", 0], ["Księgarnia Świętego Pawła", "Królewska 6, Lublin", "", 22.56655, 51.24689, "http://www.edycja.com.pl/", 0], ["Księgarnia Królewska 11", "Królewska 11, Lublin", "", 22.56686, 51.24651, "http://www.ksiegarniakrolewska11.pl/", 0], ["Dom Książki", "Wyszyńskiego 10, Łuków", "", 22.38161, 51.92761, "", 0], ["Księgarnia Czytadło", "Wojska Polskiego 11, Puławy", "", 21.97701, 51.41722, "", 0], ["Księgarnia Monogram", "Wojska Polskiego 23, Puławy", "", 21.97769, 51.41596, "https://www.monogram.pulawy.pl/", 0], ["Księgarnia Hermes", "plac Wolności 9, Radzyń Podlaski", "", 22.62095, 51.78332, "http://www.hermesfh.pl/", 0], ["Księgarnia Literacka", "Sokolnickiego 2, Sandomierz", "", 21.75051, 50.67995, "http://www.ksiegarnia-armoryka.pl/", 0], ["Księgarnia Libro", "Niepodległości 11, Świdnik", "", 22.69879, 51.22011, "http://ksiegarnia-libro.pl/", 0], ["Księgarnia Zamościanka", "Waleriana Łukasińskiego 12, Zamość", "", 23.25496, 50.71836, "", 0], ["Księgarnia na Solnym", "Solna 3, Zamość", "", 23.25301, 50.71829, "", 0], ["Księgarnia, Piłsudskiego", "Piłsudskiego 46, Hrubieszów", "", 23.89162, 50.80251, "http://www.wozki-dzieciece.pl", 0], ["Stara Księgarnia", "Warszawska 1, Parczew", "", 22.89965, 51.64039, "http://www.ksiegarniaparczew.pl", 0]], "c": [["Między Słowami", "Kawiarnia i księgarnia w jednym, Rybna 4, Lublin. Książki stoją na regałach obok stolików.", "A café and bookshop in one, Rybna 4, Lublin. Books stand on shelves next to the tables.", 22.56738, 51.24866, "https://zoom.lublin.pl/miejsce/ksiegarnio-kawiarnia-miedzy-slowami/", 1], ["Księgarnia im. Bolesława Leśmiana z kawiarnią", "Zamenhofa 9, Zamość. Kawiarnia jest tuż obok księgarni.", "Zamenhofa 9, Zamość. The café is right next to the bookshop.", 23.25443, 50.71806, "https://www.lesmiana.pl/ksiegarnia/", 0]] }, "wrs": { "c": [["LaLaLa Ceramika", "Ormiańska 6, Zamość. Zajęcia dla dzieci i dorosłych co tydzień.", "Ormiańska 6, Zamość. Weekly classes for children and adults.", 23.25462, 50.71731, "https://zci.zamosc.pl/page/787/lalala-ceramika.html", 1], ["Pracownia ceramiki w Galerii Labirynt", "Popiełuszki 5, Lublin. Warsztaty dla dorosłych.", "Popiełuszki 5, Lublin. Workshops for adults.", 22.54075, 51.25252, "https://labirynt.com/wydarzenia/rusza-pracownia-ceramiki-odkryj-radosc-tworzenia-cykliczne-warsztaty-dla-doroslych/", 1], ["Cuda Studio", "Bukowa 15, Lublin. Mała pracownia, także toczenie na kole i zajęcia dla dzieci.", "Bukowa 15, Lublin. A small studio, with wheel throwing and children’s classes too.", 22.58254, 51.22859, "https://cuda-studio.webflow.io/", 0], ["Manufaktura Bolesławiec, warsztaty", "Aleja Spółdzielczości Pracy 28, Lublin. Robicie własne naczynie.", "Aleja Spółdzielczości Pracy 28, Lublin. You make your own piece of pottery.", 22.57221, 51.26379, "https://art.boleslawiec.pl/warsztaty", 0], ["Pracownia Artystyczna w Skansenie", "Muzeum Wsi Lubelskiej, Lublin. Ceramika i dawne garncarstwo, w wybrane dni.", "Open-air Village Museum, Lublin. Ceramics and old pottery, on selected days.", 22.5063, 51.26, "https://skansen.lublin.pl/pl/wydarzenia/inauguracja-dzialalnosci-pracowni-artystycznej/", 1], ["Pracownia ceramiczna i plastyczna Nino", "Dom Kultury Kolejarza, Kunickiego 35, Lublin.", "Kolejarz Culture Centre, Kunickiego 35, Lublin.", 22.57198, 51.22894, "https://www.pracownianino.com/", 0], ["Zajęcia z ceramiki, Zamojski Dom Kultury", "Partyzantów 13, Zamość.", "Partyzantów 13, Zamość.", 23.26476, 50.71367, "http://zdk.zamosc.pl/calendar/401/zajecia-z-ceramiki.html", 1], ["Ceramika w Nałęczowskim Ośrodku Kultury", "1 Maja 15, Nałęczów. Zajęcia dla młodzieży i dorosłych były tu w 2024 roku.", "1 Maja 15, Nałęczów. Classes for teenagers and adults were held here in 2024.", 22.21563, 51.28501, "https://www.kraina.org.pl/wydarzenia/warsztaty-ceramiczne-dla-mlodziezy-i-doroslych-z-pracownia-kafelcoffee/2024-03-01-18-30", 1], ["Pracownia garncarska w Jadwisinie", "Jadwisin 6, gmina Piaski. Kursy toczenia na kole, można też przenocować.", "Jadwisin 6, near Piaski. Wheel-throwing courses, and you can stay overnight.", 22.71164, 51.1358, "https://garncarstwo.pl/kursy/", 0], ["Pracownia garncarska w Łążku", "Łążek Garncarski 27. Tu odbywają się Ogólnopolskie Spotkania Garncarskie, w 2024 roku były w czerwcu.", "Łążek Garncarski 27. Home of the national pottery meetings, held in June in 2024.", 22.26893, 50.63202, "https://www.osgmuzeum.pl/", 0], ["Ceramika w Klubie Kultury Chełm", "Chełm. Zajęcia stałe, adres i zapisy na stronie klubu.", "Chełm. Regular classes, address and booking on the club’s website.", 0, 0, "https://chelm.dworek.eu/zajecia-stale/to-sie-klei-ceramika-z-paulina-sobczak/", 0, "", "chelm"]], "m": [["Strefa Artysty", "Willowa 1, Lublin. Malowanie i rysunek dla dzieci, młodzieży i dorosłych.", "Willowa 1, Lublin. Painting and drawing for children, teenagers and adults.", 22.52742, 51.26365, "https://strefaartysty.pl/warsztaty", 0], ["Pracownia Artystyczna Dybala", "Wyżynna 20A, Lublin. Warsztaty malarskie od 6 lat.", "Wyżynna 20A, Lublin. Painting workshops from the age of 6.", 22.52433, 51.22354, "https://dybala.pl/", 0]], "r": [["Warsztaty Kowalskie w Wojciechowie", "Wieża Ariańska w Wojciechowie. Raz w roku, w lipcu, kowale uczą tu kucia. Przez cały rok jest Muzeum Kowalstwa.", "The Arian Tower in Wojciechów. Once a year, in July, smiths teach forging here. The Blacksmithing Museum is open all year.", 22.24248, 51.23645, "https://dzieje.pl/node/164453", 1]] } };

;window.SZTUKAD.muy = { p: [
  ["Kamienica Wieniawskich", "Rynek 17. Dom rodziny Wieniawskich. Tablica przypomina, że w Lublinie urodził się Henryk.", "Rynek 17. The home of the Wieniawski family. A plaque recalls that Henryk was born in Lublin.", 22.56756, 51.2475, "https://lublin.eu/en/what-to-see-do/attractions-sights/monuments/wieniawskis-tenement-house,8409,w.html", 1],
  ["Kamienica z piosenki", "Grodzka 36. Tu dorastała Beata Kozidrak, wokalistka Bajmu. Zespół nagrał piosenkę „Lublin – Grodzka 36a”. Obejrzyj z ulicy, w środku mieszkają ludzie.", "Grodzka 36. Beata Kozidrak, the singer of Bajm, grew up here. The band recorded a song called “Lublin – Grodzka 36a”. Look from the street, people live inside.", 22.56965, 51.24964, "https://lublin.eu/en/what-to-see-do/today-in-lublin/solidarity-and-freedom-day-40th-anniversary-of-bajm,46248,0,w.html", 1],
  ["Muszla koncertowa im. Romualda Lipko", "Ogród Saski. Koncerty pod gołym niebem. Punkt na mapie to środek parku, muszli poszukaj na miejscu.", "Ogród Saski, a city park. Open-air concerts. The point on the map is the middle of the park, look for the shell there.", 22.54676, 51.24909, "https://dzieje.pl/node/129955", 1],
  ["Studio im. Budki Suflera", "Obrońców Pokoju 2. Sala koncertowa Radia Lublin. W tym radiu zespół nagrał „Sen o dolinie”.", "Obrońców Pokoju 2. The concert studio of Radio Lublin. The band recorded “Sen o dolinie” at this radio station.", 22.54576, 51.24469, "https://www.ebilet.pl/miejsce/sala-im-budki-suflera-w-lublinie", 1],
  ["Dom Marka Grechuty", "Grodzka 7. Tu urodził się i mieszkał Marek Grechuta. Na ścianie jest mosiężna tablica w kształcie otwartego okna.", "Grodzka 7. Marek Grechuta was born and lived here. On the wall there is a brass plaque shaped like an open window.", 23.25449, 50.71666, "https://zamosconline.pl/text.php?id=1244&rodz=&tt=", 1],
  ["Orkiestra Namysłowskiego", "Partyzantów 2, Nowa Brama Lwowska. W dawnej bramie twierdzy gra najstarsza orkiestra symfoniczna w Polsce. Sprawdź, kiedy jest koncert.", "Partyzantów 2, the New Lviv Gate. The oldest symphony orchestra in Poland is based in an old fortress gate. Check when there is a concert.", 23.25554, 50.71555, "https://namyslowiacy.pl/", 1],
  ["Rynek w Kazimierzu", "Pod koniec czerwca stoi tu scena Festiwalu Kapel i Śpiewaków Ludowych.", "In late June the Festival of Folk Bands and Singers has a stage here.", 21.94736, 51.32207, "https://dzieje.pl/node/158173", 1],
  ["Mały Rynek", "Kilka kroków od Rynku. W 2024 roku stała tu druga scena festiwalu.", "A few steps from the main square. In 2024 the second festival stage stood here.", 21.94801, 51.32139, "https://radio.lublin.pl/2024/06/kolejny-raz-milosnicy-kultury-ludowej-przyjada-do-kazimierza", 1],
  ["Organy w farze", "Kościół farny nad Rynkiem. W środku są organy z 1620 roku. Wejdź poza mszą.", "The parish church above the main square. Inside is an organ from 1620. Go in outside Mass.", 21.94861, 51.32276, "https://cdn.radiolublin.pl/media/2020/07/program_wirtualnego_kazimierskiego_festiwalu_organowego_2020-2020-07-04-171045.pdf", 1]
] };
window.MUZYKA = {
  lublin: {
    os: {
      mwie: { i: "s", n: "Henryk Wieniawski", k: ["skrzypek, ur. 1835", "violinist, b. 1835"], o: ["Skrzypek i kompozytor", "Violinist and composer"], r: [["Urodzony w", "Born in"], 1835], h: ["Jeden z najsłynniejszych polskich skrzypków. Urodził się w Lublinie 10 lipca 1835 roku. Jego imię nosi filharmonia w Lublinie.", "One of the most famous Polish violinists. He was born in Lublin on 10 July 1835. The Lublin philharmonic is named after him."], u: [0], p: [0], z: "https://pl.wikipedia.org/wiki/Henryk_Wieniawski" },
      mbud: { i: "g", n: "Budka Suflera", k: ["zespół, od 1974", "band, since 1974"], o: ["Zespół rockowy z Lublina", "A rock band from Lublin"], r: [["Od", "Since"], 1974], h: ["Zespół założyli w Lublinie Romuald Lipko, Krzysztof Cugowski i Andrzej Ziółkowski. W lutym 1974 roku nagrali w Radiu Lublin „Sen o dolinie” i stali się znani w całej Polsce.", "Romuald Lipko, Krzysztof Cugowski and Andrzej Ziółkowski founded the band in Lublin. In February 1974 they recorded “Sen o dolinie” at Radio Lublin and became known all over Poland."], u: [1], p: [3, 2], z: "https://pl.wikipedia.org/wiki/Budka_Suflera" },
      mbaj: { i: "m", n: "Bajm", k: ["zespół, od 1978", "band, since 1978"], o: ["Zespół z Lublina", "A band from Lublin"], r: [["Od", "Since"], 1978], h: ["Śpiewa w nim Beata Kozidrak. W 1978 roku zespół zajął drugie miejsce w konkursie „Debiuty” na festiwalu w Opolu z piosenką „Piechotą do lata”.", "Beata Kozidrak is the singer. In 1978 the band came second in the “Debiuty” contest at the Opole festival with the song “Piechotą do lata”."], u: [2, 4], p: [1], z: "https://pl.wikipedia.org/wiki/Bajm" },
      mlip: { i: "p", n: "Romuald Lipko", k: ["kompozytor, ur. 1950", "composer, b. 1950"], o: ["Kompozytor i muzyk", "Composer and musician"], r: [["Urodzony w", "Born in"], 1950], h: ["Urodził się w Lublinie i tu współtworzył Budkę Suflera. Zmarł w 2020 roku. Rok później jego imię dostała muszla koncertowa w Ogrodzie Saskim.", "He was born in Lublin and co-founded Budka Suflera here. He died in 2020. A year later the band shell in Ogród Saski was named after him."], u: [], p: [2, 3], z: "https://pl.wikipedia.org/wiki/Romuald_Lipko" }
    },
    // [rok, tytuł, wykonawca PL, EN, 1 = utwór o Lublinie]
    ut: [["ok. 1855", "Souvenir de Lublin", "Henryk Wieniawski, polka na skrzypce", "Henryk Wieniawski, a polka for violin", 1], [1974, "Sen o dolinie", "Budka Suflera, nagrane w Radiu Lublin", "Budka Suflera, recorded at Radio Lublin"], [1978, "Piechotą do lata", "Bajm", "Bajm"], [2001, "W kinie, w Lublinie – kochaj mnie", "Brathanki", "Brathanki", 1], [2002, "Lublin – Grodzka 36a", "Bajm", "Bajm", 1]]
  },
  zamosc: {
    os: {
      mgre: { i: "m", n: "Marek Grechuta", k: ["piosenkarz, ur. 1945", "singer, b. 1945"], o: ["Piosenkarz, poeta i kompozytor", "Singer, poet and composer"], r: [["Urodzony w", "Born in"], 1945], h: ["Urodził się w Zamościu 10 grudnia 1945 roku. Śpiewał poezję, z wykształcenia był architektem. Pierwsze dwie płyty nagrał z zespołem Anawa. Zmarł w 2006 roku. Jego imię nosi festiwal w Zamościu.", "He was born in Zamość on 10 December 1945. He sang poetry and was an architect by training. He recorded his first two albums with the band Anawa. He died in 2006. A festival in Zamość is named after him."], u: [0, 1], p: [4], z: "https://pl.wikipedia.org/wiki/Marek_Grechuta" },
      mnam: { i: "s", n: "Orkiestra Namysłowskiego", k: ["orkiestra, od 1881", "orchestra, since 1881"], o: ["Najstarsza orkiestra symfoniczna w Polsce", "The oldest symphony orchestra in Poland"], r: [["Od", "Since"], 1881], h: ["Założył ją 4 listopada 1881 roku Karol Namysłowski, skrzypek i kompozytor z Chomęcisk Małych. Napisał ponad 100 mazurów. Dyrygował tyłem do orkiestry i sam grał na skrzypcach.", "Karol Namysłowski, a violinist and composer from Chomęciska Małe, founded it on 4 November 1881. He wrote over 100 mazurs. He conducted with his back to the orchestra while playing the violin himself."], u: [], p: [5], z: "https://pl.wikipedia.org/wiki/Karol_Namys%C5%82owski" }
    },
    ut: [[1970, "Będziesz moją panią", "Marek Grechuta i Anawa", "Marek Grechuta and Anawa"], [1970, "Nie dokazuj", "Marek Grechuta i Anawa", "Marek Grechuta and Anawa"]]
  },
  kazimierz: {
    t: ["Tu gra muzyka", "Music plays here"],
    os: {
      mfes: { i: "g", n: "Festiwal kapel ludowych", k: ["co roku, od 1966", "every year, since 1966"], o: ["Festiwal Kapel i Śpiewaków Ludowych", "Festival of Folk Bands and Singers"], r: [["Od", "Since"], 1966], h: ["Pod koniec czerwca zjeżdżają się tu ludowi muzykanci i śpiewacy z całej Polski. Zaczyna się korowodem na Rynek, a obok są targi sztuki ludowej.", "In late June folk musicians and singers come here from all over Poland. It opens with a parade to the main square, and there is a folk art fair alongside."], u: [], p: [6, 7], z: "https://dzieje.pl/node/158173" },
      morg: { i: "o", n: "Organy w farze", k: ["z 1620 roku", "from 1620"], o: ["Zabytkowe organy w kościele farnym", "A historic organ in the parish church"], r: [["Z", "From"], 1620], h: ["Zbudował je Szymon Lilius, włoski organmistrz, który osiadł w Kazimierzu. Na chórze widać napis „ANNO 1620”.", "It was built by Szymon Lilius, an Italian organ builder who settled in Kazimierz. The words “ANNO 1620” can be seen on the choir loft."], u: [], p: [8], z: "https://polskabibliotekamuzyczna.pl/encyklopedia/lilius-szymon/?lang=en" }
    },
    ut: []
  }
};

;{
  const P = window.PNW, D = window.SZTUKAD, en = () => +(P.S().lang === "en"), e = P.esc;
  const T = [
    { g: { m: "Murale", t: "Do czytania na miejscu", s: "Na ścianach", k: "Na schodach", b: "Biblioteki", a: "Antykwariaty", c: "Kawiarnie z książkami", wc: "Ceramika", wm: "Malowanie", wr: "Rzemiosło" }, kk: "Księgarnie", bl: "Tutaj jeszcze nic takiego nie znamy. Najbliżej stąd:", do: "Dodaj do planu", jest: "Jest w planie", pr: "Prowadź", st: "Strona", zr: "Źródło", wi: "Pokaż więcej", cap: "Rysunek poglądowy: tak leżą względem siebie. Stuknij kropkę.", map: "Zobacz na dużej mapie", sm: "Zrób z murali spacer", sw: "Zrób z wierszy spacer", sk: "Zrób z tego przepis na dzień", cz: "Przeczytaj wiersz", aut: "Franciszka Arnsztajnowa i Józef Czechowicz, „Stare kamienie”, Lublin 1934. Dawna pisownia.", auc: "Józef Czechowicz, „Poemat o mieście Lublinie”, 1934. Fragment tak, jak stoi na ścianie.", ts: "Wiersze z tomu z 1934 roku. Każdy opowiada o miejscu, w którym możecie go przeczytać.", ss: "Większość powstała na festiwalu Miasto Poezji. Napisy blakną, więc części może już nie być. Większość tych wierszy chroni prawo autorskie, dlatego podajemy tylko autora, tytuł i miejsce.", bh: "Znamy ulicę, nie znamy miejsca", bs: "Tych schodów poszukajcie sami. Jeśli je znajdziecie, napiszcie, gdzie są.", ws: "Zanim pojedziesz, zapytaj o termin i wolne miejsca.", ks: "Godziny sprawdź przed wyjściem.", zh: "Znasz inny wiersz w mieście?", zp: "Zgłoś wiersz", zg: "Gdzie jest?", zgp: "Na przykład: schody przy ulicy…", za: "Autor albo pierwsze słowa", zw: "Wyślij zgłoszenie", zi: "Zobaczysz całą wiadomość, zanim ją wyślesz. Wyślij ją osobie, od której masz link do apki. Pokażemy wiersz dopiero, gdy go sprawdzimy.", ze: "Napisz, gdzie jest ten wiersz.", zo: "Dziękujemy!", zc: "Skopiowane. Wklej w wiadomości.", zt: "Wiersz w mieście, zgłoszenie do apki „Przepis na wyprawę”", nic: "Nic nowego do dodania.", mu: "Mural" },
    { g: { m: "Murals", t: "To read on the spot", s: "On walls", k: "On stairs", b: "Libraries", a: "Second-hand books", c: "Cafés with books", wc: "Ceramics", wm: "Painting", wr: "Crafts" }, kk: "Bookshops", bl: "We do not know anything like this here yet. Closest to here:", do: "Add to plan", jest: "In your plan", pr: "Directions", st: "Website", zr: "Source", wi: "Show more", cap: "A simple sketch of how they lie. Tap a dot.", map: "See the big map", sm: "Turn the murals into a walk", sw: "Turn the poems into a walk", sk: "Turn it into a day recipe", cz: "Read the poem", aut: "Franciszka Arnsztajnowa and Józef Czechowicz, “Stare kamienie”, Lublin 1934. In Polish, in the old spelling.", auc: "Józef Czechowicz, “Poemat o mieście Lublinie”, 1934. The excerpt in Polish, as it appears on the wall.", ts: "Poems from a book printed in 1934. Each one is about the place where you can read it.", ss: "Most were made for the City of Poetry festival. The lettering fades, so some may be gone. Most of these poems are under copyright, so we only give the author, title and place.", bh: "We know the street, not the spot", bs: "Look for these stairs yourselves. If you find them, tell us where they are.", ws: "Ask about dates and free places before you go.", ks: "Check the opening hours before you go.", zh: "Do you know another poem in town?", zp: "Report a poem", zg: "Where is it?", zgp: "For example: the stairs in … Street", za: "Author or first words", zw: "Send the report", zi: "You will see the whole message before you send it. Send it to the person who gave you the link to the app. We show a poem only after we check it.", ze: "Write where the poem is.", zo: "Thank you!", zc: "Copied. Paste it into a message.", zt: "A poem in town, a report for the app “Recipe for Adventure”", nic: "Nothing new to add.", mu: "Mural" }
  ];
  const G = { mur: ["m"], wie: ["t", "s", "k"], ksi: ["b", "a", "k", "c"], wrs: ["c", "m", "r"], muy: ["p"] }, CZA = { mur: 10, wie: 10, ksi: 25, wrs: 90, muy: 15 };
  const et = (t, g) => {
    const l = T[en()];
    return t === "wrs" ? l.g["w" + g] : t === "ksi" && g === "k" ? l.kk : l.g[g];
  };
  const km = (w) => {
    const C = P.C();
    return w[3] ? Math.hypot((w[3] - C.lon) * Math.cos(C.lat * Math.PI / 180), w[4] - C.lat) * 111.3 : w[8] === P.S().miasto ? 0.01 : 1e9;
  };
  const wys = (t) => {
    const r = window.PROMIEN();
    return G[t].map((g) => D[t][g].some((w) => km(w) <= r));
  };
  const wez = (t, g) => {
    const r = window.PROMIEN(), A = D[t][g].map((w) => [km(w), w]).sort((a, b) => a[0] - b[0]), Z = A.filter((x) => x[0] <= r);
    return Z.length ? [1, Z] : [0, A.filter((x) => x[0] < 60).slice(0, 3)];
  };
  const id = (t, w) => w[7] && P.C().miejsca[w[7]] ? w[7] : w[3] ? "@p/o/".concat(w[4], "/").concat(w[3], "/").concat(CZA[t], "/").concat(w[0]) : "";
  const petla = (L, n, mx) => {
    const k = Math.cos(P.C().lat * Math.PI / 180), A = L.filter((w) => w[3]), o = A.splice(0, 1);
    while (A.length && o.length < n) {
      const z = o[o.length - 1];
      let b = 0;
      A.forEach((w2, i) => {
        const d = Math.hypot((w2[3] - z[3]) * k, w2[4] - z[4]) * 111.3;
        if (!b || d < b[0]) b = [d, i];
      });
      if (b[0] > (mx || 1.3)) break;
      const w = A.splice(b[1], 1)[0];
      if (!o.some((q) => q[3] === w[3] && q[4] === w[4])) o.push(w);
    }
    return o;
  };
  let LI = [], SP = [], TT = "";
  const MZ = () => (window.MUZYKA || {})[P.S().miasto], TM = [{ o: "Stąd pochodzą", m: "Miejsca z muzyką", u: ["w muzyce"], s: "Zrób z tego spacer", ro: " roku", ut: "Utwory", g: "Gdzie to poczuć" }, { o: "They come from here", m: "Places with music", u: ["in music"], s: "Turn it into a walk", ro: "", ut: "Music", g: "Places to visit" }];
  const IM = { s: "M15 3l6 6M18 6l-6 6M12.500 9.500c-2-2-4.500-1.500-5 .5-.4 1.500-1.500 1.500-2.500 2.500-2 2-1.500 4.500 0 6s4 2 6 0c1-1 1-2.100 2.500-2.500 2-.5 2.500-3 .5-5zM8 16l2-2", g: "M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-2.500-2.500A2.500 2.500 0 0 1 9 18zM19 16a2.500 2.500 0 1 1-2.500-2.500A2.500 2.500 0 0 1 19 16z", m: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6", o: "M4 9v11M8 6v14M12 3v17M16 6v14M20 9v11M2 20h20", p: "M4 5h16v14H4zM8 5v8M12 5v8M16 5v8" };
  const im = (k, c) => '<i class="mzi'.concat(c || "", '"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="').concat(IM[k], '"/></svg></i>'), utw = (L) => L.map((u) => '<div class="mzr"><em>'.concat(en() ? String(u[0]).replace("ok.", "c.") : u[0], '</em><div><b lang="pl">').concat(e(u[1]), "</b><small>").concat(e(u[2 + en()]), "</small></div></div>")).join("");
  const pinezki = (L) => {
    const A = L.map((x, i) => [x[1], i]).filter((x) => x[0][3]);
    if (A.length < 3) return "";
    const l = T[en()], k = Math.cos(P.C().lat * Math.PI / 180), X = A.map((a) => a[0][3] * k), Y = A.map((a) => -a[0][4]), x0 = Math.min(...X), y0 = Math.min(...Y), w = Math.max(...X) - x0, h = Math.max(...Y) - y0, z = Math.min(296 / Math.max(w, 1e-6), 176 / Math.max(h, 1e-6)), dx = (340 - w * z) / 2, dy = (220 - h * z) / 2, m = window.PLANM && PLANM.dla(P.S().miasto);
    return '<div class="szma"><svg viewBox="0 0 340 220" role="group" aria-label="'.concat(l.cap, '"><rect width="340" height="220" rx="16"/>').concat(A.map(([q, i], j) => '<g data-szp="'.concat(i, '" role="button" tabindex="0" aria-label="').concat(e(q[0]), '"><circle cx="').concat(((X[j] - x0) * z + dx).toFixed(1), '" cy="').concat(((Y[j] - y0) * z + dy).toFixed(1), '" r="13" fill="transparent"/><circle cx="').concat(((X[j] - x0) * z + dx).toFixed(1), '" cy="').concat(((Y[j] - y0) * z + dy).toFixed(1), '" r="6.500" class="szk"/></g>')).join(""), '</svg><p class="sn">').concat(l.cap, "</p>").concat(m ? '<button type="button" class="nmp" data-szm="'.concat(m, '">').concat(l.map, "</button>") : "", "</div>");
  };
  const wpis = (t, x, pl) => {
    const l = T[en()], n = en(), [d, w] = x, i = id(t, w), j = pl.indexOf(i) >= 0, op = n && w[2] || w[1], tx = w[9];
    return WIERSZ({ k: i || w[0], n: w[0], p: tx && op === w[0] ? "" : e(op || ""), d: w[3] ? d < 0.95 ? Math.max(1, Math.round(d * 20)) * 50 + " m" : d.toFixed(1).replace(".", n ? "." : ",") + " km" : "", cel: !!i, la: w[4], lo: w[3], w: w[5], wn: w[6] ? l.zr : l.st, u: tx ? '<details class="szt"><summary>'.concat(l.cz, '</summary><p lang="pl" class="szw">').concat(e(tx), '</p><p class="sn">').concat(w[10] ? l.auc : l.aut, "</p></details>") : "", g: i ? '<button type="button" data-x="'.concat(e(i), '"').concat(j ? " disabled" : "", ">").concat(j ? l.jest : l.do, "</button>") : "", r: i ? SKOKI.miejsce(i, w[3], w[4], false, w[0]) : "" });
  };
  const blok = (t, g, pl, ile) => {
    const [tu, L] = wez(t, g), l = T[en()];
    return [tu, L, (tu || !L.length ? "" : '<p class="sn">'.concat(l.bl, "</p>")) + '<ul class="lil">'.concat(L.slice(0, ile).map((x) => wpis(t, x, pl)).join(""), "</ul>")];
  };
  const zgl = () => {
    const l = T[en()];
    return '<details class="szz"><summary>'.concat(l.zp, "</summary><label><span>").concat(l.zg, '</span><input type="text" maxlength="160" placeholder="').concat(l.zgp, '"></label><label><span>').concat(l.za, '</span><input type="text" maxlength="160"></label><button type="button" data-szf>').concat(l.zw, '</button><p role="status"></p><textarea rows="5" readonly hidden aria-label="').concat(l.zp, '"></textarea><p class="sn">').concat(l.zi, "</p></details>");
  };
  const TT_OS = (g) => {
    const z = MZ();
    return z && z.os[g] ? z.os[g].n : "";
  };
  window.SZTUKA = {
    // które podzakładki mają sens w tym mieście (do 60 km)
    jest: (t) => G[t].some((g) => D[t][g].some((w) => km(w) < 60)),
    tu: (t) => wys(t).some(Boolean),
    // propozycja pod kaflami: tylko z samego miasta
    tuL: (t) => G[t].reduce((o, g) => o.concat(wez(t, g)[0] ? wez(t, g)[1].map((x) => x[1]) : []), []),
    punkty: () => {
      const o = {};
      for (const t in G) G[t].forEach((g) => D[t][g].forEach((w) => {
        if (w[3]) o[w[4] + "/" + w[3] + "/" + w[0]] = 1;
      }));
      return o;
    },
    osoba: (g) => TT_OS(g),
    grupa: (t, g) => {
      if (t === "muy" && TT_OS(g)) return g;
      const o = G[t].filter((g2) => wez(t, g2)[1].length);
      if (o.indexOf(g) >= 0) return g;
      return o.filter((g2) => wez(t, g2)[0])[0] || o[0];
    },
    ekran: (t, g, ile, kom) => {
      const l = T[en()], pl = P.stanP().moj ? P.plan().map((x) => x.key) : [];
      TT = t;
      SP = [];
      LI = [];
      const st = (L2) => LIKOM(L2.map((x) => id(t, x[1]) || x[1][0])), wi = (n) => n > 0 ? '<button type="button" data-w class="liw">'.concat(l.wi, " (").concat(n, ")</button>") : "", czer = (x, s) => SP.length > 1 ? '<button type="button" class="szr" data-szs>'.concat(s, "</button>") : "";
      if (t === "mur") {
        const [tu2, L2, h2] = blok(t, "m", pl, ile);
        LI = L2;
        SP = tu2 ? petla(L2.map((x) => x[1]), 6) : [];
        return '<div class="wrap szu">'.concat(tu2 ? pinezki(L2) : "").concat(st(L2.slice(0, ile))).concat(czer(0, l.sm)).concat(h2).concat(wi(L2.length - ile), '<p class="att">© OpenStreetMap contributors</p></div>');
      }
      if (t === "muy") {
        const z = MZ(), n = en(), m = TM[n], q = z && z.os[g];
        if (q) {
          const A = wez(t, "p")[1];
          return '<div class="wrap szu mzz">'.concat(st(q.p.map((i) => A.filter((x) => x[1] === D.muy.p[i])[0]).filter(Boolean)), '<div class="mzc mzo"><div class="mzt">').concat(im(q.i, " mzd"), "<h2>").concat(e(q.n), "</h2><p>").concat(e(q.o[n]), "</p></div><p>").concat(q.r[0][n], ' <b class="mzy">').concat(q.r[1], "</b>").concat(m.ro, "</p><p>").concat(e(q.h[n]), "</p>").concat(q.u.length ? "<h3>".concat(m.ut, "</h3>").concat(utw(q.u.map((i) => z.ut[i]))) : "", '<p class="lib"><a target="_blank" rel="noopener" href="').concat(e(q.z), '">').concat(l.zr, "</a></p></div><h2>").concat(m.g, '</h2><ul class="lil">').concat(q.p.map((i) => A.filter((x) => x[1] === D.muy.p[i])[0]).filter(Boolean).map((x) => wpis(t, x, pl)).join(""), "</ul></div>");
        }
        const [tu2, L2, h2] = blok(t, "p", pl, ile);
        SP = tu2 ? petla(L2.map((x) => x[1]), 6, 2.2) : [];
        return '<div class="wrap szu mzz">'.concat(st(L2.slice(0, ile))).concat(z ? "<h2>".concat(z.t ? z.t[n] : m.o, '</h2><div class="mzg">').concat(Object.keys(z.os).map((k) => '<button type="button" class="mzk" data-mz="'.concat(k, '">').concat(im(z.os[k].i), "<b>").concat(e(z.os[k].n), "</b><span>").concat(e(z.os[k].k[n]), "</span></button>")).join(""), "</div>") : "", "<h2>").concat(m.m, "</h2>").concat(h2).concat(wi(L2.length - ile)).concat(czer(0, m.s)).concat(z && z.ut.some((u) => u[4]) ? "<h2>".concat(e(P.C().nazwa[n]), " ").concat(m.u[0], '</h2><div class="mzc">').concat(utw(z.ut.filter((u) => u[4])), "</div>") : "", "</div>");
      }
      const o = G[t].filter((g2) => wez(t, g2)[1].length);
      if (t === "wie") {
        const B = o.map((g2) => [g2].concat(blok(t, g2, pl, 99))), W = B.filter((b) => b[1]).reduce((a, b) => a.concat(b[2]), []).sort((a, b) => a[0] - b[0]).map((x) => x[1]), lu = P.S().miasto === "lublin";
        SP = petla(W, 6);
        return '<div class="wrap szu">'.concat(st(B.reduce((a, b) => a.concat(b[2]), []))).concat(czer(0, l.sw)).concat(B.map((b, i) => "<h2>".concat(et(t, b[0]), "</h2>").concat(b[0] === "t" ? '<p class="sn">'.concat(l.ts, "</p>") : i === B.findIndex((q) => q[0] !== "t") ? '<p class="sn">'.concat(l.ss, "</p>") : "").concat(b[3])).join("")).concat(lu ? "<h2>".concat(l.bh, '</h2><p class="sn">').concat(l.bs, "</p><ul>").concat(D.bez.map((q) => "<li><h3>".concat(e(en() && q[0].indexOf("Wiersz bez") === 0 ? "A poem, title not given" : q[0]), "</h3><p>").concat(e(q[1]), ", ").concat(e(q[2 + en()]), ".</p></li>")).join(""), "</ul>") : "", "<h2>").concat(l.zh, "</h2>").concat(zgl(), "</div>");
      }
      const [tu, L, h] = blok(t, g, pl, ile);
      if (t === "ksi" && tu) SP = petla(L.map((x) => x[1]), 3);
      return '<div class="wrap szu"><div class="lif">'.concat(o.map((x) => '<button type="button" data-n="'.concat(x, '" aria-pressed="').concat(x === g, '">').concat(et(t, x), "</button>")).join(""), '</div><p class="sn">').concat(t === "wrs" ? l.ws : l.ks, "</p>").concat(st(L.slice(0, ile))).concat(h).concat(wi(L.length - ile)).concat(czer(0, l.sk)).concat(t === "ksi" ? '<p class="att">© Overture Maps Foundation</p>' : "", "</div>");
    }
  };
  const doPin = (b) => {
    const i = +b.dataset.szp;
    window.SZTUKA.pokaz(i + 1);
    const x = document.querySelectorAll("#lis .szu>ul>li")[i];
    if (x) {
      const r = x.querySelector("[aria-expanded=false][data-ro]");
      if (r) r.click();
      x.tabIndex = -1;
      x.focus({ preventScroll: true });
      scrollTo(0, Math.max(0, x.getBoundingClientRect().top + scrollY - 90));
    }
  };
  document.addEventListener("keydown", (x) => {
    const b = x.target.closest && x.target.closest("[data-szp]");
    if (b && (x.key === "Enter" || x.key === " ")) {
      x.preventDefault();
      doPin(b);
    }
  });
  document.addEventListener("click", (x) => {
    const b = x.target.closest && x.target.closest("[data-szp],[data-szs],[data-szf],[data-mz]");
    if (!b) return;
    const d = b.dataset, l = T[en()];
    if (d.mz) {
      window.SMAK(d.mz);
      return;
    }
    if ("szp" in d) {
      let n = [1e9, b];
      if (x.clientX || x.clientY) [].forEach.call(b.parentNode.querySelectorAll("[data-szp]"), (g) => {
        const r = g.lastChild.getBoundingClientRect(), q = Math.hypot(r.left + r.width / 2 - x.clientX, r.top + r.height / 2 - x.clientY);
        if (q < n[0]) n = [q, g];
      });
      doPin(n[1]);
    } else if ("szs" in d) DZIEN.start({ jak: "pieszo", rain: false }, SP.map((w) => id(TT, w)));
    else {
      const f = b.closest(".szz"), [a, c] = f.querySelectorAll("input"), s = f.querySelector("[role=status]"), t = f.querySelector("textarea");
      if (!a.value.trim()) {
        s.textContent = l.ze;
        a.focus();
        return;
      }
      const m = [l.zt, "", P.C().nazwa[en()], l.zg + " " + a.value.trim(), c.value.trim() ? l.za + ": " + c.value.trim() : ""].filter((v, i) => v || i === 1).join("\n"), r = () => {
        t.value = m;
        t.hidden = false;
        t.select();
      }, k = () => {
        try {
          navigator.clipboard.writeText(m).then(() => {
            s.textContent = l.zc;
          }, r);
        } catch (q) {
          r();
        }
      };
      if (navigator.share) navigator.share({ text: m }).then(() => {
        s.textContent = l.zo;
      }, (q) => {
        if (q.name !== "AbortError") k();
      });
      else k();
    }
  });
}

;window.SPORTD = { "m": [["Motor Lublin Arena", "Motor Lublin Arena", "Lublin", 22.5573, 51.2322, "s", "Stadionowa 1"], ["Hala Globus", "Globus Hall", "Lublin", 22.53252, 51.23876, "h", "Kazimierza Wielkiego 8"], ["Hala MOSiR im. Zdzisława Niedzieli", "Zdzisław Niedziela Hall", "Lublin", 22.56822, 51.23768, "h", "Aleje Zygmuntowskie 4"], ["Stadion rugby", "Rugby stadium", "Lublin", 22.50896, 51.24532, "s", "Magnoliowa"], ["Stadion lekkoatletyczny", "Athletics stadium", "Lublin", 22.5621, 51.23959, "s", "Aleja Józefa Piłsudskiego 22"], ["Stadion na Wieniawie", "Wieniawa stadium", "Lublin", 22.54598, 51.25183, "s", "Leszczyńskiego 19"], ["Stadion Górnika Łęczna", "Górnik Łęczna stadium", "Łęczna", 22.87605, 51.30163, "s", "Aleja Jana Pawła II 13"], ["Stadion miejski w Świdniku", "Świdnik city stadium", "Świdnik", 22.69344, 51.22561, "s", "Sportowa 2"], ["Hala przy Szkole Podstawowej nr 7", "Hall at Primary School No. 7", "Świdnik", 22.71273, 51.21622, "h", "Aleja Armii Krajowej 3"], ["Hala MOSiR w Chełmie", "MOSiR hall in Chełm", "Chełm", 23.49302, 51.12872, "h", "Graniczna 2A"], ["Boisko przy Ceramicznej", "Ceramiczna Street ground", "Chełm", 23.45861, 51.15216, "s", "Ceramiczna 3"], ["Sala zapaśnicza Cement-Gryf", "Cement-Gryf wrestling hall", "Chełm", 23.4586, 51.13588, "h", "Kąpieliskowa 30"], ["Stadion miejski w Białej Podlaskiej", "Biała Podlaska city stadium", "Biała Podlaska", 23.11146, 52.03777, "s", "Piłsudskiego 38"], ["Hala akademicka AWF", "AWF university hall", "Biała Podlaska", 23.106, 52.03927, "h", "Marusarza 6"], ["Hala widowiskowo-sportowa w Puławach", "Puławy sports hall", "Puławy", 21.99941, 51.41422, "h", "Lubelska 59"], ["Stadion OSiR w Zamościu", "OSiR stadium in Zamość", "Zamość", 23.24561, 50.71885, "s", "Królowej Jadwigi 8"], ["Hala OSiR w Zamościu", "OSiR hall in Zamość", "Zamość", 23.24552, 50.71988, "h", "Królowej Jadwigi 8"], ["Stadion miejski w Biłgoraju", "Biłgoraj city stadium", "Biłgoraj", 22.71681, 50.54687, "s", "Targowa 15"], ["Stadion i hala przy Alei Sportowej", "Stadium and hall in Aleja Sportowa", "Tomaszów Lubelski", 23.4012, 50.44865, "s", "Aleja Sportowa 8"], ["Stadion miejski w Lubartowie", "Lubartów city stadium", "Lubartów", 22.6147, 51.46839, "s", "Parkowa 6"], ["Stadion miejski w Radzyniu Podlaskim", "Radzyń Podlaski city stadium", "Radzyń Podlaski", 22.60865, 51.7815, "s", "Warszawska 77"], ["Stadion miejski w Łukowie", "Łuków city stadium", "Łuków", 22.37509, 51.92555, "s", "Warszawska 15"], ["Stadion w Janowie Lubelskim", "Janów Lubelski stadium", "Janów Lubelski", 22.40728, 50.709, "s", "Sukiennicza 1"], ["Stadion w Bychawie", "Bychawa stadium", "Bychawa", 22.53387, 51.02195, "s", "Sportowa 8"], ["Stadion w Końskowoli", "Końskowola stadium", "Końskowola", 22.05249, 51.41325, "s", "Żyrzyńska 21"], ["Stadion w Milejowie", "Milejów stadium", "Milejów", 22.93369, 51.22138, "s", "Sportowa 1"], ["Stadion, Stężyca", "Stadium, Stężyca", "Stężyca", 21.7782, 51.57477, "s", "~Podwale"], ["Stadion, Puławy", "Stadium, Puławy", "Puławy", 21.97296, 51.42435, "s", "~Eugeniusza Lokajskiego"], ["Stadion, Bełżyce", "Stadium, Bełżyce", "Bełżyce", 22.28559, 51.17897, "s", "~Zamkowa"], ["Stadion im. Tadeusza Handziuka", "Stadium im. Tadeusza Handziuka", "Hrubieszów", 23.9387, 50.81947, "s", ""], ["Stadion, Mircze", "Stadium, Mircze", "Mircze", 23.89986, 50.64801, "s", "~Lipowa"], ["Stadion, Wola Przybysławska", "Stadium, Wola Przybysławska", "Wola Przybysławska", 22.32885, 51.3989, "s", ""], ["Stadion, Krasnobród", "Stadium, Krasnobród", "Krasnobród", 23.19615, 50.54373, "s", "~Wczasowa"], ["Stadion, Obsza", "Stadium, Obsza", "Obsza", 22.96173, 50.31131, "s", ""], ["Stadion, Łaszczów", "Stadium, Łaszczów", "Łaszczów", 23.73009, 50.53157, "s", "~Sportowa"], ["Stadion, Huta Dąbrowa", "Stadium, Huta Dąbrowa", "Huta Dąbrowa", 22.04399, 51.81146, "s", "~Podosie"], ["Stadion im. Stanisława Gomoły", "Stadium im. Stanisława Gomoły", "Tyszowce", 23.6971, 50.61994, "s", "~Partyzantów"], ["Stadion, Ostrów Lubelski", "Stadium, Ostrów Lubelski", "Ostrów Lubelski", 22.85526, 51.50293, "s", "~Unicka"], ["Stadion, Krzywda", "Stadium, Krzywda", "Krzywda", 22.19249, 51.79379, "s", "~Osiedlowa"], ["Stadion, Lublin", "Stadium, Lublin", "Lublin", 22.57865, 51.21529, "s", "~Juliusza Słowackiego"], ["Stadion, Lublin", "Stadium, Lublin", "Lublin", 22.59232, 51.24957, "s", "~Aleje Tysiąclecia"], ["Stadion, Lublin", "Stadium, Lublin", "Lublin", 22.56125, 51.22007, "s", "~Mariana Smoluchowskiego"], ["Stadion, Telatyn", "Stadium, Telatyn", "Telatyn", 23.84624, 50.51805, "s", "~Św. Anny"], ["Stadion, Białopole", "Stadium, Białopole", "Białopole", 23.73898, 50.97804, "s", "~Staszica"], ["Stadion, Wohyń", "Stadium, Wohyń", "Wohyń", 22.7921, 51.75692, "s", "~Bezwolska"], ["Stadion, Werbkowice", "Stadium, Werbkowice", "Werbkowice", 23.76859, 50.75658, "s", "~Zamojska"], ["Stadion, Lublin", "Stadium, Lublin", "Lublin", 22.54645, 51.27121, "s", "~Zygmunta Noskowskiego"], ["Stadion, Jabłoń", "Stadium, Jabłoń", "Jabłoń", 23.09572, 51.72157, "s", "~Augusta Zamoyskiego"], ["Stadion, Turobin", "Stadium, Turobin", "Turobin", 22.74728, 50.82493, "s", "~Józefa Piłsudskiego"], ["Stadion, Tereszpol-Kukiełki", "Stadium, Tereszpol-Kukiełki", "Tereszpol-Kukiełki", 22.9264, 50.56251, "s", ""], ["Stadion, Żmudź", "Stadium, Żmudź", "Żmudź", 23.66782, 51.01813, "s", "~Jesionowa"], ["Stadion, Wojsławice", "Stadium, Wojsławice", "Wojsławice", 23.55038, 50.91166, "s", "~Grabowiecka"], ["Stadion, Przedmieście Bukowskie", "Stadium, Przedmieście Bukowskie", "Przedmieście Bukowskie", 22.74129, 50.36393, "s", "~Targowa"], ["Stadion, Łucka", "Stadium, Łucka", "Łucka", 22.63323, 51.42588, "s", "~Łucka-Kolonia"], ["Stadion, Czemierniki", "Stadium, Czemierniki", "Czemierniki", 22.63011, 51.67262, "s", "~Kocka"], ["Stadion, Serokomla", "Stadium, Serokomla", "Serokomla", 22.33666, 51.69755, "s", "~Zagumienna"], ["Stadion, Terespol", "Stadium, Terespol", "Terespol", 23.62381, 52.07494, "s", "~Sportowa"], ["Stadion, Adamów", "Stadium, Adamów", "Adamów", 22.24711, 51.74571, "s", "~Targowa"], ["Stadion, Wojcieszków", "Stadium, Wojcieszków", "Wojcieszków", 22.32061, 51.76796, "s", "~Parkowa"], ["Stadion, Siedliszcze", "Stadium, Siedliszcze", "Siedliszcze", 23.16199, 51.19893, "s", "~Aleksandra Bałasza"], ["Stadion, Mikuszewskie", "Stadium, Mikuszewskie", "Mikuszewskie", 22.13779, 50.99437, "s", ""], ["Stadion, Zalesie", "Stadium, Zalesie", "Zalesie", 23.44329, 52.06559, "s", "~Dobryń Duży"], ["Stadion, Sól", "Stadium, Sól", "Sól", 22.62088, 50.49563, "s", ""], ["Stadion, Stanin", "Stadium, Stanin", "Stanin", 22.26563, 51.86194, "s", "~Jeleniec"], ["Stadion, Kraśnik", "Stadium, Kraśnik", "Kraśnik", 22.22132, 50.92489, "s", "~Oboźna"], ["Stadion, Jarosławiec", "Stadium, Jarosławiec", "Jarosławiec", 23.70679, 50.90696, "s", ""], ["Stadion, Międzyrzec Podlaski", "Stadium, Międzyrzec Podlaski", "Międzyrzec Podlaski", 22.76718, 51.9931, "s", "~Pszenna"], ["Stadion, Stanin", "Stadium, Stanin", "Stanin", 22.17498, 51.87061, "s", "~Kosuty"], ["Stadion, Rybczewice Drugie", "Stadium, Rybczewice Drugie", "Rybczewice Drugie", 22.85583, 51.03627, "s", ""], ["Stadion, Olbięcin", "Stadium, Olbięcin", "Olbięcin", 22.12047, 50.89714, "s", ""], ["Stadion, Niemce", "Stadium, Niemce", "Niemce", 22.61895, 51.35604, "s", "~Cicha"], ["Stadion, Łęczna", "Stadium, Łęczna", "Łęczna", 22.8953, 51.30534, "s", "~Szkolna"], ["Stadion, Karczmiska Pierwsze", "Stadium, Karczmiska Pierwsze", "Karczmiska Pierwsze", 21.97711, 51.23347, "s", "~Nadrzeczna"], ["Orlik, Józefów nad Wisłą", "Orlik pitch, Józefów nad Wisłą", "Józefów nad Wisłą", 21.83454, 51.04183, "o", "~Opolska"], ["Orlik, Opole Lubelskie", "Orlik pitch, Opole Lubelskie", "Opole Lubelskie", 21.97393, 51.14632, "o", "~Popijarska"], ["Orlik, Ratoszyn Drugi", "Orlik pitch, Ratoszyn Drugi", "Ratoszyn Drugi", 22.16514, 51.07888, "o", ""], ["Orlik, Kraśnik", "Orlik pitch, Kraśnik", "Kraśnik", 22.21382, 50.92, "o", "~Tadeusza Kościuszki"], ["Orlik, Kraśnik", "Orlik pitch, Kraśnik", "Kraśnik", 22.21647, 50.93762, "o", "~Rumiankowa"], ["Orlik, Kraśnik", "Orlik pitch, Kraśnik", "Kraśnik", 22.15185, 50.96402, "o", "~Aleja Niepodległości"], ["Orlik, Tomaszów Lubelski", "Orlik pitch, Tomaszów Lubelski", "Tomaszów Lubelski", 23.41342, 50.44226, "o", "~Wyspiańskiego"], ["Orlik, Jarosławiec", "Orlik pitch, Jarosławiec", "Jarosławiec", 23.36218, 50.71725, "o", ""], ["Orlik, Łabunie", "Orlik pitch, Łabunie", "Łabunie", 23.37303, 50.65081, "o", "~Orzechowa"], ["Orlik, Zwierzyniec", "Orlik pitch, Zwierzyniec", "Zwierzyniec", 22.96966, 50.61601, "o", "~Armii Krajowej"], ["Orlik, Krasnobród", "Orlik pitch, Krasnobród", "Krasnobród", 23.21584, 50.53519, "o", "~Lelewela"], ["Orlik, Wysokie", "Orlik pitch, Wysokie", "Wysokie", 22.67069, 50.90993, "o", "~Szkolna"], ["Orlik, Bychawa", "Orlik pitch, Bychawa", "Bychawa", 22.53085, 51.01456, "o", "~Księdza Dominika Maja"], ["Orlik, Borzechów-Kolonia", "Orlik pitch, Borzechów-Kolonia", "Borzechów-Kolonia", 22.28609, 51.09097, "o", "~Kępa Borzechowska"], ["Orlik, Dominów", "Orlik pitch, Dominów", "Dominów", 22.59236, 51.17053, "o", ""], ["Orlik, Łopiennik Nadrzeczny", "Orlik pitch, Łopiennik Nadrzeczny", "Łopiennik Nadrzeczny", 23.03763, 51.04742, "o", ""], ["Orlik, Werbkowice", "Orlik pitch, Werbkowice", "Werbkowice", 23.76476, 50.75114, "o", "~Mickiewicza"], ["Orlik, Dęblin", "Orlik pitch, Dęblin", "Dęblin", 21.86847, 51.54841, "o", "~Spacerowa"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.50622, 51.23466, "o", "~Herbowa"], ["Orlik, Jeziorzany", "Orlik pitch, Jeziorzany", "Jeziorzany", 22.2783, 51.60164, "o", "~Babia"], ["Orlik, Przytoczno", "Orlik pitch, Przytoczno", "Przytoczno", 22.27738, 51.617, "o", ""], ["Orlik, Kock", "Orlik pitch, Kock", "Kock", 22.43539, 51.64125, "o", "~Marcina Stępnia"], ["Orlik, Świdnik", "Orlik pitch, Świdnik", "Świdnik", 22.69953, 51.21335, "o", "~księdza kanonika Jana Hryniewicza"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.63485, 51.21886, "o", "~Zygmunta Augusta"], ["Orlik, Świdnik", "Orlik pitch, Świdnik", "Świdnik", 22.69703, 51.22692, "o", "~Warsztatowa"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.55329, 51.24155, "o", "~Lipowa"], ["Orlik, Sawin", "Orlik pitch, Sawin", "Sawin", 23.43513, 51.27026, "o", "~Obłonie"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.55105, 51.26662, "o", "~Lawinowa"], ["Orlik, Łęczna", "Orlik pitch, Łęczna", "Łęczna", 22.88271, 51.29117, "o", "~Jaśminowa"], ["Orlik, Ciecierzyn", "Orlik pitch, Ciecierzyn", "Ciecierzyn", 22.60279, 51.31723, "o", ""], ["Orlik, Wola Uhruska", "Orlik pitch, Wola Uhruska", "Wola Uhruska", 23.61946, 51.32479, "o", "~Sportowa"], ["Orlik, Ostrów Lubelski", "Orlik pitch, Ostrów Lubelski", "Ostrów Lubelski", 22.85646, 51.49702, "o", "~Batorego"], ["Orlik, Parczew", "Orlik pitch, Parczew", "Parczew", 22.90628, 51.64289, "o", "~11 Listopada"], ["Orlik, Łuków", "Orlik pitch, Łuków", "Łuków", 22.38293, 51.93656, "o", "~Tadeusza Kościuszki"], ["Orlik, Międzyrzec Podlaski", "Orlik pitch, Międzyrzec Podlaski", "Międzyrzec Podlaski", 22.69782, 51.97537, "o", "~Jelnica"], ["Orlik, Milanów", "Orlik pitch, Milanów", "Milanów", 22.94629, 51.75359, "o", "~Rudno Drugie"], ["Orlik, Międzyrzec Podlaski", "Orlik pitch, Międzyrzec Podlaski", "Międzyrzec Podlaski", 22.78126, 51.97914, "o", "~Partyzantów"], ["Orlik, Biała Podlaska", "Orlik pitch, Biała Podlaska", "Biała Podlaska", 23.10175, 52.03682, "o", "~Targowa"], ["Orlik, Biała Podlaska", "Orlik pitch, Biała Podlaska", "Biała Podlaska", 23.084, 52.06402, "o", "~Wspólna"], ["Orlik, Krasnobród", "Orlik pitch, Krasnobród", "Krasnobród", 23.21707, 50.54426, "o", "~3 Maja"], ["Orlik, Końskowola", "Orlik pitch, Końskowola", "Końskowola", 22.05268, 51.40713, "o", "~Zakładowa"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.54979, 51.2587, "o", "~Radzyńska"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.55005, 51.2718, "o", "~Józefa Śliwińskiego"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.53923, 51.25074, "o", "~Józefa Poniatowskiego"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.57032, 51.21321, "o", "~Róży Wiatrów"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.52379, 51.24387, "o", "~Grażyny"], ["Orlik, Świdnik", "Orlik pitch, Świdnik", "Świdnik", 22.70485, 51.21684, "o", "~Tadeusza Kościuszki"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.57674, 51.22253, "o", "~Władysława Kunickiego"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.58322, 51.25207, "o", "~Kalinowszczyzna"], ["Orlik, Lublin", "Orlik pitch, Lublin", "Lublin", 22.58941, 51.26136, "o", "~Niepodległości"], ["Orlik, Czemierniki", "Orlik pitch, Czemierniki", "Czemierniki", 22.62523, 51.67256, "o", "~Kocka"], ["Orlik, Milanów", "Orlik pitch, Milanów", "Milanów", 22.88996, 51.70363, "o", "~Marii Konopnickiej"], ["Orlik, Łomazy", "Orlik pitch, Łomazy", "Łomazy", 23.18052, 51.90445, "o", "~Szkolna"]], "k": [["Motor Lublin", "n", 0, "https://www.motorlublin.eu/", "", ""], ["Start Lublin", "k", 1, "https://www.startlublin.pl/", "", ""], ["LUK Lublin", "s", 1, "https://lkpslublin.pl/", "", ""], ["MKS Lublin", "r", 1, "https://www.mkslublin.pl/", "kobiety", "women"], ["AZS UMCS Lublin", "k", 2, "https://azs.umcs.pl/", "kobiety", "women"], ["AZS UMCS Lublin", "s", 2, "https://azs.umcs.pl/", "kobiety", "women"], ["Budowlani Lublin", "u", 3, "", "", ""], ["Tytani Lublin", "a", 4, "https://tytanilublin.pl/", "", ""], ["Lublinianka", "n", 5, "https://lublinianka.eu/", "", ""], ["Motor Lublin", "z", -1, "", "Stadion przy Alejach Zygmuntowskich czeka przebudowa. Klub zapowiada, że przez dwa sezony będzie gospodarzem w Gnieźnie.", "The stadium in Aleje Zygmuntowskie is due to be rebuilt. The club says it will host its meetings in Gniezno for two seasons."], ["Górnik Łęczna", "n", 6, "https://gornikleczna.pl/", "mężczyźni i kobiety", "men and women"], ["Avia Świdnik", "n", 7, "https://avia-swidnik.pl/", "", ""], ["Avia Świdnik", "s", 8, "https://avia-swidnik.pl/siatkowka/", "", ""], ["ChKS Chełm", "s", 9, "https://siatkowkachks.pl/", "", ""], ["Chełmianka Chełm", "n", 10, "https://chelmianka.pl/", "", ""], ["Cement-Gryf Chełm", "w", 11, "", "", ""], ["Podlasie Biała Podlaska", "n", 12, "https://mkspodlasie1957.pl/", "", ""], ["AZS AWF Biała Podlaska", "r", 13, "https://azsbp.pl/", "", ""], ["Azoty Puławy", "r", 14, "https://www.azoty-pulawy.pl/", "", ""], ["Hetman Zamość", "n", 15, "https://kshetman.zamosc.pl/", "", ""], ["Padwa Zamość", "r", 16, "", "", ""], ["Łada 1945 Biłgoraj", "n", 17, "https://www.ladabilgoraj.pl/", "", ""], ["Tomasovia", "n", 18, "", "", ""], ["Tomasovia", "s", 18, "", "kobiety", "women"], ["Lewart Lubartów", "n", 19, "https://lewartlubartow.com/", "", ""], ["Orlęta Radzyń Podlaski", "n", 20, "https://www.orleta-spomlek.pl/", "", ""], ["Orlęta Łuków", "n", 21, "", "", ""], ["Janowianka", "n", 22, "", "", ""], ["Granit Bychawa", "n", 23, "", "", ""], ["Powiślak Końskowola", "n", 24, "", "", ""], ["Tur Milejów", "n", 25, "", "", ""]] };

;{
  const P = window.PNW, D = window.SPORTD, en = () => +(P.S().lang === "en"), e = P.esc;
  const T = [
    { w: "Sport", c: "Cała mapa", k: "Kluby", h: "Stadiony i hale", o: "Orliki", pk: "Stuknij piłkę, a zobaczysz, kto tu gra", ph: "Stadiony i hale sportowe", po: "Boiska, na których można pograć", bt: "Sport na mapie: kluby, stadiony, orliki", bl: "Tutaj jeszcze nic takiego nie znamy. Najbliżej stąd:", do: "Dodaj do planu", jest: "Jest w planie", pr: "Prowadź", st: "Strona klubu", wi: "Pokaż więcej", gr: "Grają tu", ter: "Zanim pojedziesz na mecz, sprawdź termin i bilety u klubu.", or: "Godziny otwarcia ustala gospodarz boiska. Często opiekuje się nim szkoła.", sz: "Niektóre obiekty są otwarte tylko w czasie meczów i zajęć.", bli: "okolice: ", kl: "klub", rz: "Rok założenia", sk: "Strona klubowa", ob: "Obiekty", D: { n: "Piłka nożna", k: "Koszykówka", s: "Siatkówka", r: "Piłka ręczna", u: "Rugby", a: "Futbol amerykański", z: "Żużel", w: "Zapasy" } },
    { w: "Sport", c: "Whole map", k: "Clubs", h: "Stadiums and halls", o: "Pitches", pk: "Tap a ball to see who plays here", ph: "Stadiums and sports halls", po: "Pitches where you can play", bt: "Sport on the map: clubs, stadiums, pitches", bl: "We do not know anything like this here yet. Closest to here:", do: "Add to plan", jest: "In your plan", pr: "Directions", st: "Club website", wi: "Show more", gr: "Playing here", ter: "Before you go to a match, check the date and tickets with the club.", or: "Opening hours are set by whoever runs the pitch, often a school.", sz: "Some venues are open only during matches and training.", bli: "near: ", kl: "club", rz: "Founded", sk: "Club website", ob: "Venues", D: { n: "Football", k: "Basketball", s: "Volleyball", r: "Handball", u: "Rugby", a: "American football", z: "Speedway", w: "Wrestling" } }
  ];
  const t = () => T[en()], LUB = [22.5687, 51.2465];
  const M = D.m.map((m, i) => ({ i, n: [m[0], m[1]], to: m[2], x: m[3], y: m[4], r: m[5], a: m[6], K: [], b: [m[3] - 4e-3, m[4] - 3e-3, m[3] + 4e-3, m[4] + 3e-3] }));
  const K = D.k.map((k) => ({ n: k[0], d: k[1], m: k[2] < 0 ? null : M[k[2]], w: k[3], u: [k[4], k[5]] }));
  K.forEach((k) => {
    if (k.m) k.m.K.push(k);
  });
  const L = { k: M.filter((m) => m.K.length), h: M.filter((m) => m.r !== "o"), o: M.filter((m) => m.r === "o"), w: M.filter((m) => m.K.length || m.r !== "o") };
  const km = (x, y) => {
    const C = P.C();
    return Math.hypot((x - C.lon) * Math.cos(C.lat * Math.PI / 180), y - C.lat) * 111.3;
  }, kmQ = (q) => q.d ? q.m ? km(q.m.x, q.m.y) : km(LUB[0], LUB[1]) : km(q.x, q.y);
  const wez = (g) => {
    const r = window.PROMIEN(), A = (g === "k" ? K : L[g]).map((q) => [kmQ(q), q]).sort((a, b) => ((q) => q.d && !q.m ? 1 : 0)(a[1]) - ((q) => q.d && !q.m ? 1 : 0)(b[1]) || a[0] - b[0]), Z = A.filter((q) => q[0] <= r);
    return Z.length ? [1, Z] : [0, A.filter((q) => q[0] < 30 && (g !== "k" || q[1].m)).slice(0, 3)];
  };
  const adr = (m) => m.a ? m.a.charAt(0) === "~" ? t().bli + m.a.slice(1) : m.a : "", min = (m) => m.r === "o" ? 60 : 120, id = (m) => "@p/r/".concat(m.y, "/").concat(m.x, "/").concat(min(m), "/").concat(m.n[0]);
  const dys = (k) => t().D[k.d] + (k.m && k.u[en()] ? ", " + k.u[en()] : ""), dl = (d) => d < 0.95 ? Math.max(1, Math.round(d * 20)) * 50 + " m" : d.toFixed(1).replace(".", en() ? "." : ",") + " km";
  const pro = (m) => '<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='.concat(m.q ? encodeURIComponent(m.q) : m.y + "," + m.x, '">').concat(t().pr, "</a>"), str = (k) => k.w ? '<a target="_blank" rel="noopener" href="'.concat(e(k.w), '">').concat(t().st, "</a>") : "";
  const guz = (m, pl) => {
    const j = pl.indexOf(id(m)) >= 0;
    return '<button type="button" data-x="'.concat(e(id(m)), '"').concat(j ? " disabled" : "", ">").concat(j ? t().jest : t().do, "</button>");
  };
  const PI = "M12 3a9 9 0 1 0 .1 0zM12 8l3.8 2.8-1.5 4.4H9.700L8.200 10.800zM12 3v5M20.600 9.400l-4.800 1.400M17.400 19.200l-3.100-4M6.600 19.200l3.100-4M3.400 9.400l4.800 1.400";
  let wyb = null, PD = null;
  const pilka = (c, x, y, r, wy) => {
    c.beginPath();
    c.arc(x, y, r + (wy ? 3 : 0), 0, 7);
    c.fillStyle = "#c42a27";
    c.fill();
    c.lineWidth = wy ? 3.5 : 2;
    c.strokeStyle = "#fff";
    c.stroke();
    const s = r * 1.45 / 24;
    c.save();
    c.translate(x - 12 * s, y - 12 * s);
    c.scale(s, s);
    c.lineWidth = 2;
    c.lineJoin = "round";
    c.stroke(PD = PD || new Path2D(PI));
    c.restore();
  };
  const IKO = { n: PI, k: "M12 3a9 9 0 1 0 .1 0zM12 3v18M3 12h18M5.500 5.800c3.200 3.500 3.200 8.900 0 12.400M18.500 5.800c-3.200 3.500-3.200 8.900 0 12.400", r: "M18.500 2.500a2.200 2.200 0 1 0 .1 0zM9.500 4a2 2 0 1 0 .1 0zM9.500 10.500l1.500 5-3.500 5.500M11 15.500l4.500 5M9.500 10.500l4.500.5 2.500-3.500M9.500 11l-4.500 3", f: "M12 20C5 15.500 3 12 3 8.800A4.600 4.600 0 0 1 12 7a4.600 4.600 0 0 1 9 1.800C21 12 19 15.500 12 20z", a: "M12 4.500L2 9l10 4.500L22 9zM6 11v5c3 3 9 3 12 0v-5M22 9v6", b: "M3 7h18v3.200a1.900 1.900 0 0 0 0 3.600V17H3v-3.200a1.900 1.900 0 0 0 0-3.600zM14.500 7.500v2M14.500 11v2M14.500 14.500v2", h: "M12 3a9 9 0 1 0 .1 0zM12 7v5.300l3.600 2.200", s: "M12 3a9 9 0 1 0 .1 0zM12 12c0-4 1.500-7 4-8M12 12c-3.500 2-6.800 2.200-9 .5M12 12c3.500 2 5 4.800 4.600 7.800M8.500 3.800c3 .6 5.500 2.200 7.500 4.700M3.600 15.700c3.200.9 6.300.5 9.200-1M20.800 10.500c-1.200 2.700-3.200 4.600-5.300 5.500", t: "M12 3a9 9 0 1 0 .1 0zM5.200 6.200c3.400 3 3.400 8.600 0 11.600M18.800 6.200c-3.400 3-3.400 8.600 0 11.600", p: "M17 6.500a2 2 0 1 0 .1 0zM5 13.500l5-3-2.500-3.500L12 5.500l4 6.500M3 16.500c1.500-1.300 3-1.300 4.500 0s3 1.300 4.500 0 3-1.300 4.500 0 3 1.300 4.500 0M3 20c1.500-1.300 3-1.300 4.500 0s3 1.300 4.500 0 3-1.300 4.500 0 3 1.300 4.500 0" };
  const KARTY = {
    "Avia Świdnik": {
      t: ["MKS Avia Świdnik", "MKS Avia Świdnik"],
      f: ["Miejski Klub Sportowy", "Municipal Sports Club"],
      g: ["AVIA", "Świdnik"],
      b: ["#1f5fa8", "#f6c21c"],
      r: 1952,
      w: "https://avia-swidnik.pl/",
      h: ["Klub założono przy świdnickiej fabryce jako Stal, ale szybko stał się Avią. Od 1957 roku działa sekcja pływacka. W 1976 roku siatkarze zdobyli brązowy medal mistrzostw Polski.", "The club was founded at the Świdnik factory as Stal, but soon became Avia. The swimming section dates from 1957. In 1976 the volleyball team won bronze in the Polish championship."],
      s: [["n", "Piłka nożna", "Football", "https://avia-swidnik.pl/"], ["s", "Siatkówka", "Volleyball", "https://avia-swidnik.pl/siatkowka/"], ["t", "Tenis", "Tennis", "https://avia-swidnik.pl/sekcja-tenisa/dolacz-do-nas/"], ["p", "Pływanie", "Swimming", "https://parkavia.pl/sekcja-plywacka/"]],
      o: ["Stadion miejski w Świdniku", "Hala przy Szkole Podstawowej nr 7", ["Korty tenisowe", "Tennis courts", "Fabryczna 3A", "", "Fabryczna 3A, Świdnik"], ["Pływalnia Park Avia", "Park Avia swimming pool", "Fabryczna 3", 22.69897, 51.22439]]
    },
    "Motor Lublin": {
      t: ["Motor Lublin", "Motor Lublin"],
      f: ["Klub piłkarski", "Football club"],
      g: ["MOTOR", "Lublin"],
      b: ["#f6c21c", "#1f5fa8"],
      r: 1950,
      w: "https://www.motorlublin.eu/",
      h: ["Klub założyli pracownicy Fabryki Samochodów Ciężarowych jako Stal, a Motorem jest od 1957 roku. W 1980 roku pierwszy raz awansował do najwyższej ligi, w 2024 roku wrócił do niej po 32 latach. Sezon 2024/2025 skończył na 7. miejscu, najwyższym w swojej historii.", "Workers of the Lublin truck factory founded the club as Stal, and it has been Motor since 1957. It first reached the top league in 1980 and came back in 2024 after 32 years. It finished the 2024/2025 season in 7th place, its best ever."],
      s: [["n", "Piłka nożna", "Football", "https://www.motorlublin.eu/"], ["a", "Akademia", "Academy", "https://www.motorlublin.eu/kontakt-do-akademii"], ["b", "Bilety", "Tickets", "https://bilety.motorlublin.eu/"], ["h", "Historia", "History", "https://www.motorlublin.eu/historia-klubu"]],
      o: ["Motor Lublin Arena"]
    },
    "Start Lublin": {
      t: ["MKS Start Lublin", "MKS Start Lublin"],
      f: ["Miejski Klub Sportowy", "Municipal Sports Club"],
      g: ["START", "Lublin"],
      b: ["#1d1a1a", "#ff5a50"],
      r: 1953,
      w: "https://www.startlublin.pl/",
      h: ["W 1965 roku koszykarze Startu zdobyli brązowy medal mistrzostw Polski, pierwszy medal lubelskiej drużyny. Brąz powtórzyli w 1979 i 1980 roku, a w 2020 i 2025 roku zostali wicemistrzami Polski.", "In 1965 Start’s basketball players won bronze in the Polish championship, the first medal for any Lublin team. They won bronze again in 1979 and 1980, and finished second in Poland in 2020 and 2025."],
      s: [["k", "Koszykówka", "Basketball", "https://www.startlublin.pl/klub/zawodnicy"], ["a", "Grupy młodzieżowe", "Youth teams", "https://www.startlublin.pl/grupy-mlodziezowe"], ["b", "Bilety", "Tickets", "https://www.startlublin.pl/bilety"], ["h", "Historia", "History", "https://www.startlublin.pl/klub/o-nas"]],
      o: ["Hala Globus"]
    },
    "LUK Lublin": {
      t: ["LUK Lublin", "LUK Lublin"],
      f: ["Lubelski Klub Przyjaciół Siatkówki", "Lublin Club of Friends of Volleyball"],
      g: ["LUK", "Lublin"],
      b: ["#1d1a1a", "#f6c21c"],
      r: 2013,
      w: "https://lkpslublin.pl/",
      h: ["Klub założyło dwóch przyjaciół, którzy chcieli odrodzić siatkówkę w Lublinie. Osiem lat później drużyna awansowała do najwyższej ligi. W 2025 roku zdobyła mistrzostwo Polski i europejski Puchar Challenge, a w 2026 roku Puchar Polski.", "Two friends who wanted to revive volleyball in Lublin founded the club. Eight years later the team was promoted to the top league. In 2025 it won the Polish championship and the European Challenge Cup, and in 2026 the Polish Cup."],
      s: [["s", "Siatkówka", "Volleyball", "https://lkpslublin.pl/"], ["f", "Dla kibica", "For fans", "https://lkpslublin.pl/dla-kibica/"], ["b", "Bilety", "Tickets", "https://lkpslublin.pl/klub/bilety"], ["h", "Historia", "History", "https://lkpslublin.pl/klub/historia"]],
      o: ["Hala Globus"]
    },
    "MKS Lublin": {
      t: ["MKS Lublin", "MKS Lublin"],
      f: ["Międzyszkolny Klub Sportowy", "Inter-School Sports Club"],
      g: ["MKS", "Lublin"],
      b: ["#fffdf7", "#23783b"],
      r: 1933,
      w: "https://www.mkslublin.pl/",
      h: ["Piłkarki ręczne z Lublina 22 razy zdobyły mistrzostwo Polski, pierwszy raz w 1995 roku. W 2001 roku wygrały europejski Puchar EHF. W 2018 roku w jednym sezonie zdobyły mistrzostwo, Puchar Polski i europejski Challenge Cup.", "Lublin’s women handball players have won the Polish championship 22 times, the first in 1995. In 2001 they won the European EHF Cup. In a single season in 2018 they won the championship, the Polish Cup and the European Challenge Cup."],
      s: [["r", "Piłka ręczna kobiet", "Women’s handball", "https://www.mkslublin.pl/druzyna/sklad"], ["a", "Akademia", "Academy", "https://www.mkslublin.pl/szkolenie/akademia"], ["b", "Bilety", "Tickets", "https://www.mkslublin.pl/bilety/bilety-na-mecze"], ["h", "Historia", "History", "https://www.mkslublin.pl/klub/historia"]],
      o: ["Hala Globus"]
    },
    "Górnik Łęczna": {
      t: ["GKS Górnik Łęczna", "GKS Górnik Łęczna"],
      f: ["Górniczy Klub Sportowy", "Miners’ Sports Club"],
      g: ["GÓRNIK", "Łęczna"],
      b: ["#17301f", "#4fc06d"],
      r: 1979,
      w: "https://gornikleczna.pl/",
      h: ["Klub założyli pracownicy, którzy budowali tu kopalnię. Zaczynali od lubelskiej klasy B, a w 2003 roku awansowali do najwyższej ligi. Piłkarki Górnika trzy razy z rzędu zdobyły mistrzostwo Polski: w 2018, 2019 i 2020 roku.", "The club was founded by the workers who were building the mine here. They started in the local B class and reached the top league in 2003. Górnik’s women won the Polish championship three times in a row: in 2018, 2019 and 2020."],
      s: [["n", "Piłka nożna", "Football", "https://gornikleczna.pl/players"], ["n", "Piłka nożna kobiet", "Women’s football", "https://gornikleczna.pl/kobiety"], ["a", "Akademia", "Academy", "https://gornikleczna.pl/fundacja"], ["b", "Bilety", "Tickets", "https://bilety.gornik.leczna.pl"]],
      o: ["Stadion Górnika Łęczna"]
    }
  };
  const kl = (q) => q.d ? "k/" + q.n : id(q), KLK = (A, ile) => !!LIKOM(A.slice(0, ile).map((x) => kl(x[1])));
  const naK = (k) => k.d && k.d !== "z" && KARTY[k.n];
  const kartaK = (q, pl) => {
    const n = en(), l = t();
    return '<li class="kkl"><h3>'.concat(e(q.t[n]), '</h3><p class="kkf">').concat(e(q.f[n]), '</p><div class="kkr"><div class="kkp">').concat(q.s.map((s) => '<a target="_blank" rel="noopener" href="'.concat(e(s[3]), '"><i><svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="').concat(IKO[s[0]], '"/></svg></i>').concat(s[1 + n], "</a>")).join(""), '</div><svg class="kkh" viewBox="0 0 136 168" aria-hidden="true"><path d="M12 5h112q8 0 7 9l-9 118q-2 20-20 27-17 6-34 6t-34-6q-18-7-20-27L5 14q-1-9 7-9z" fill="').concat(q.b[0], '" stroke="').concat(q.b[1], '" stroke-width="6"/><g text-anchor="middle" fill="').concat(q.b[1], '" font-weight="700"><text x="68" y="80" font-size="').concat(Math.min(37, 148 / q.g[0].length | 0), '" letter-spacing="1">').concat(q.g[0], '</text><text x="68" y="108" font-size="20">').concat(q.g[1], '</text></g></svg></div><div class="kkd"><small>').concat(l.rz, "</small><b>").concat(q.r, "</b><p>").concat(e(q.h[n]), '</p></div><a class="kks" target="_blank" rel="noopener" href="').concat(e(q.w), '">').concat(l.sk, "</a><h4>").concat(l.ob, "</h4>").concat(q.o.map((o) => {
      const m = typeof o === "string" ? M.filter((m2) => m2.n[0] === o)[0] : null;
      return '<div class="kko"><p><b>'.concat(e(m ? m.n[n] : o[n]), "</b><br>").concat(e(m ? adr(m) : o[2]), '</p><div class="lib">').concat(m ? guz(m, pl) + pro(m) : pro(o[3] ? { y: o[4], x: o[3] } : { q: o[4] }), "</div></div>");
    }).join(""), "</li>");
  };
  window.SPORT = {
    t,
    ile: (g) => L[g].length,
    ikona: '<path d="'.concat(PI, '"/>'),
    jest: () => ["k", "h", "o"].some((g) => wez(g)[1].length),
    tu: () => wez("k")[0] ? wez("k")[1].map((q) => q[1]).filter((k) => k.m) : [],
    opis: (k) => dys(k) + (k.m ? ", " + k.m.n[en()] : ""),
    grupa: (g) => {
      const o = ["k", "h", "o"].filter((q) => wez(q)[1].length);
      return o.indexOf(g) >= 0 ? g : o.filter((q) => wez(q)[0])[0] || o[0];
    },
    ekran: (g, ile, kom) => {
      const l = t(), pl = P.stanP().moj ? P.plan().map((q) => q.key) : [], o = ["k", "h", "o"].filter((q) => wez(q)[1].length), [tu, A0] = wez(g), KA = g === "k" && tu ? Object.keys(KARTY).filter((n) => A0.some((q) => naK(q[1]) && q[1].n === n)) : [], A = A0.filter((q) => !(KA.length && naK(q[1]))), ma = window.PLANM && PLANM.dla(P.S().miasto);
      return '<div class="wrap szu">'.concat(ma ? '<button type="button" class="wodg spog" data-woda="'.concat(g, '"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"><path d="').concat(PI, '"/></svg><b>').concat(l.bt, "</b></button>") : "", '<div class="lif">').concat(o.map((q) => '<button type="button" data-n="'.concat(q, '" aria-pressed="').concat(q === g, '">').concat(l[q], "</button>")).join(""), "</div>").concat(g === "k" ? '<p class="sn">'.concat(l.ter, "</p>") : "").concat(KLK(A, ile) ? '<p id="lim" role="status">'.concat(kom || "", "</p>") : "").concat(tu ? "" : '<p class="sn">'.concat(l.bl, "</p>")).concat(KA.length ? "<ul>".concat(KA.map((n) => kartaK(KARTY[n], pl)).join(""), "</ul>") : "", '<ul class="lil">').concat(A.slice(0, ile).map(([d, q]) => {
        const k = q.d ? q : null, m = k ? k.m : q;
        return WIERSZ({ k: kl(q), n: k ? k.n : m.n[en()], p: k ? "".concat(e(dys(k))).concat(m ? "<br>" + e(m.n[en()] + (m.a ? ", " + adr(m) : "")) : "") : e([m.n[0].indexOf(m.to) < 0 ? m.to : "", adr(m)].filter(Boolean).join(", ")), d: k && !m ? "" : dl(d), cel: !!m, q: m && m.q, la: m && m.y, lo: m && m.x, w: k && k.w, u: (k && !m ? "<p>".concat(e(k.u[en()]), "</p>") : "") + (!k && m.K.length ? "<p>".concat(l.gr, ": ").concat(m.K.map((q2) => e(q2.n + " (" + dys(q2).toLowerCase() + ")")).join(", "), "</p>") : ""), g: m ? guz(m, pl) : "", r: m ? SKOKI.miejsce(id(m), m.x, m.y, false, m.n[0]) : "" });
      }).join(""), "</ul>").concat(A.length > ile ? '<button type="button" data-w class="liw">'.concat(l.wi, " (").concat(A.length - ile, ")</button>") : "").concat(g === "k" ? "" : '<p class="sn">'.concat(g === "o" ? l.or : l.sz, "</p>"), '<p class="att">© OpenStreetMap contributors, © Overture Maps Foundation</p></div>');
    },
    // warstwa mapy
    wczytaj: () => Promise.resolve(),
    wyb: (q) => {
      wyb = q || null;
    },
    cala: (g) => {
      const [, A] = wez(g || "k"), Z = A.map((q) => q[1].d ? q[1].m : q[1]).filter(Boolean), C = P.C();
      return Z.reduce((a, m) => [Math.min(a[0], m.x - 4e-3), Math.min(a[1], m.y - 3e-3), Math.max(a[2], m.x + 4e-3), Math.max(a[3], m.y + 3e-3)], [C.lon - 0.01, C.lat - 8e-3, C.lon + 0.01, C.lat + 8e-3]);
    },
    rysuj: (g, c, X, Y, z, W, H, wol, nap, opis) => {
      const pk = [], r = z < 11 ? 11 : z < 13 ? 14 : 17, Z = L[g].concat(wyb && L[g].indexOf(wyb) < 0 ? [wyb] : []).sort((a, b) => (b === wyb) - (a === wyb) || b.K.length - a.K.length), N = [];
      Z.forEach((m) => {
        const x = X(m.x), y = Y(m.y), q = m === wyb ? r + 2 : m.K.length || g === "o" ? r : r - 3;
        if (x < -20 || y < -20 || x > W + 20 || y > H + 20) return;
        if (!wol(x - q, y - q, 2 * q, 2 * q) && m !== wyb) return;
        pilka(c, x, y, q, m === wyb);
        pk.push([x, y, q + 7, () => opis(m)]);
        N.push([m, x, y, q]);
      });
      N.forEach(([m, x, y, q]) => {
        if (z < 10.6 && m !== wyb) return;
        const s = g === "k" || g === "w" && m.K.length ? m.K.map((k) => k.n).filter((n, i, A) => A.indexOf(n) === i) : [m.n[en()]], P1 = s.length > 1 && z < 13.5 ? [s[0] + " +" + (s.length - 1)] : s;
        P1.forEach((n, i) => {
          c.font = '700 13.500px "Radio Canada Big",system-ui,sans-serif';
          const w = c.measureText(n).width, yy = y + q + 11 + i * 16;
          if (x - w / 2 > 2 && x + w / 2 < W - 2 && wol(x - w / 2 - 2, yy - 8, w + 4, 16)) nap(n, x, yy, 13.5, "#8f1c19", 700);
        });
      });
      return pk;
    },
    karta: (m) => {
      const l = t();
      return { h: "<h3>".concat(e(m.n[en()]), "</h3><p>").concat(e([m.n[0].indexOf(m.to) < 0 ? m.to : "", adr(m)].filter(Boolean).join(", ")), "</p>__GUZ__").concat(m.K.length ? "<h4>".concat(l.gr, "</h4><ul>").concat(m.K.map((k) => "<li><b>".concat(e(k.n), "</b>, ").concat(e(dys(k).toLowerCase()), " ").concat(str(k), "</li>")).join(""), "</ul><p>").concat(l.ter, "</p>") : m.r === "o" ? "<p>".concat(l.or, "</p>") : "", "<p>").concat(pro(m), "</p>"), q: { c: mia(m.x, m.y), n: m.n[0], la: m.y, lo: m.x, k: "r", m: min(m) } };
    },
    szukaj: (q, bo) => {
      const A = [], pas = (n) => {
        const b = bo(n);
        return b.startsWith(q) || b.split(" ").some((s) => s.startsWith(q));
      };
      K.forEach((k) => {
        if (k.m && pas(k.n)) A.push(["k", k.m, k.n, t().D[k.d].toLowerCase() + ", " + k.m.n[en()]]);
      });
      M.forEach((m) => {
        if (pas(m.n[en()]) || bo(t().w) === q && m.K.length) A.push([m.r === "o" ? "o" : "h", m, m.n[en()], [m.n[0].indexOf(m.to) < 0 ? m.to : "", adr(m)].filter(Boolean).join(", ")]);
      });
      return A.sort((a, b) => km(a[1].x, a[1].y) - km(b[1].x, b[1].y)).slice(0, 5);
    },
    punkty: (o) => M.forEach((m) => {
      o[m.y + "/" + m.x + "/" + m.n[0]] = 1;
    })
  };
  const mia = (x, y) => {
    let b = ["", 1e9];
    if (typeof MIASTA !== "undefined") {
      for (const c in MIASTA) if (window.PLANM.dla(c)) {
        const q = MIASTA[c], d = Math.hypot((x - q.lon) * 0.63, y - q.lat);
        if (d < b[1]) b = [c, d];
      }
    }
    return b[0];
  };
}

;{
  const P = window.PNW, en = () => +(P.S().lang === "en"), e = P.esc;
  const D = [
    { n: ["Szczupak czy lin?", "Pike or tench?"], w: ["Koziołek Czesio, Kowalska 3", "Czesio the goat, Kowalska 3"], to: "Lublin", x: 22.56768, y: 51.24975, m: 10, l: ["Jak mówi legenda, książę przyjechał do osady nad Bystrzycą i kazał rybakom zarzucić sieci. Od pierwszej ryby miała się wziąć nazwa grodu. W sieci trafiły naraz szczupak i lin. Szczupak to rzeczny wilk, a lin jest łagodny. „Szczupak lub lin, szczupak lub lin…”, powtarzał książę. I został Lublin.", "Legend says a prince came to a settlement on the Bystrzyca and told the fishermen to cast their nets. The first fish would give the town its name. But a pike (szczupak) and a tench (lin) were caught together. The pike is the wolf of the river, the tench is gentle. “Szczupak lub lin”, pike or tench, the prince kept saying. And so it became Lublin."], p: ["Opowieść ma kilka wersji. W jednej jest książę bez imienia, w innej król Kazimierz Wielki.", "The tale has several versions. In one the prince has no name, in another it is King Casimir the Great."], z: ["Powiedzcie szybko dziesięć razy „szczupak lub lin”. Kto się pomyli pierwszy?", "Say “szczupak lub lin” ten times fast. Who slips up first?"], s: "https://lublin.eu/turystyka/zwiedzaj-lublin/koziolkowy-szlak-legend/czesio/" },
    { n: ["Sen Leszka Czarnego", "The dream of Leszek the Black"], w: ["Plac Po Farze", "Po Farze Square"], to: "Lublin", x: 22.5694, y: 51.2487, m: 15, l: ["Był rok 1282. Książę Leszek Czarny ruszył bronić Lublina, ale najeźdźcy zdążyli się wycofać. Zmęczony zasnął pod dębem. Jak mówi legenda, przyśnił mu się archanioł Michał i kazał ruszyć w pogoń. Książę posłuchał i zwyciężył. Z wdzięczności postawił w tym miejscu kościół.", "It was 1282. Prince Leszek the Black set out to defend Lublin, but the raiders had already left. Tired, he fell asleep under an oak. Legend says the Archangel Michael came to him in a dream and told him to give chase. The prince obeyed and won. In thanks he built a church on this spot."], p: ["Kościół św. Michała stał tu naprawdę. Rozebrano go w XIX wieku, a na placu widać zarys jego fundamentów.", "St Michael’s Church really stood here. It was pulled down in the 19th century, and the outline of its foundations can still be seen in the square."], z: ["Obejdźcie fundamenty dookoła i policzcie kroki.", "Walk all the way around the foundations and count your steps."], s: "https://lublininfo.com/co-robic/wycieczki-tematyczne/szlakiem-legend-lubelskich/" },
    { n: ["Czarcia łapa", "The Devil’s Paw"], w: ["Dawny Trybunał, Rynek", "The old Tribunal, Market Square"], to: "Lublin", x: 22.5686, y: 51.2478, m: 20, l: ["Jak mówi legenda, uboga wdowa przegrała sprawę w Trybunale, bo bogaty szlachcic przekupił sędziów. Zawołała, że nawet diabli osądziliby sprawiedliwiej. W nocy przyjechali czarni sędziowie i przyznali jej rację. Na dowód jeden z nich położył na stole dłoń i wypalił w nim ślad.", "Legend says a poor widow lost her case at the Tribunal because a rich nobleman had bribed the judges. She cried that even devils would judge more fairly. That night judges in black arrived and ruled in her favour. As proof, one of them laid his hand on the table and burned a mark into it."], p: ["Trybunał Koronny działał w Lublinie od 1578 roku. Takiego procesu badacz legend w aktach nie znalazł.", "The Crown Tribunal sat in Lublin from 1578. A researcher of legends found no such trial in the records."], z: ["Zagrajcie w sąd. Jedno z Was jest sędzią, dwoje kłóci się o ostatnie ciastko.", "Play court. One of you is the judge, two argue over the last cookie."], s: "https://teatrnn.pl/podziemia/legenda-o-czarciej-lapie/" },
    { n: ["Kamień nieszczęścia", "The Stone of Misfortune"], w: ["Kamień przy ulicy Jezuickiej", "The stone by Jezuicka Street"], to: "Lublin", x: 22.568, y: 51.2472, m: 10, l: ["Mówią, że na tym kamieniu kat stawiał pień i ścinał skazańców. Raz uderzył tak mocno, że topór wyszczerbił głaz. Od tej pory kamień przynosi pecha każdemu, kto go dotknie. A nocami, jak dodają inni, toczą go po mieście czarci.", "They say an executioner set his block on this stone. Once he struck so hard that the axe chipped the rock. Ever since, the stone has brought bad luck to anyone who touches it. And at night, others add, devils roll it around the town."], p: ["Szczerbę widać do dziś. Czy zrobił ją topór, nie wiadomo.", "The notch is still there. Whether an axe made it, nobody knows."], z: ["Znajdźcie szczerbę. Bez dotykania!", "Find the notch. No touching!"], s: "https://lublininfo.com/co-robic/legendy/kamien-nieszczescia/" },
    { n: ["Kogut, który przechytrzył diabła", "The rooster that outsmarted the devil"], w: ["Klasztor Franciszkanów", "The Franciscan friary"], to: "Kazimierz Dolny", x: 21.94504, y: 51.32098, m: 20, l: ["Jak mówi legenda, w wąwozach pod Kazimierzem zamieszkał diabeł. Najbardziej smakowały mu koguty, więc nocami porywał je z kurników. Został jeden, najsprytniejszy, i dobrze się schował. Wtedy zakonnicy poświęcili kryjówkę diabła wodą i czart uciekł na zawsze.", "Legend says a devil moved into the ravines near Kazimierz. His favourite dish was rooster, so at night he stole them from the coops. One was left, the cleverest, and he hid well. Then the friars sprinkled the devil’s den with holy water, and he fled for good."], p: ["Na pamiątkę piekarze pieką tu koguty z drożdżowego ciasta. To znak miasteczka.", "To remember him, local bakers make roosters out of yeast dough. They are the symbol of the town."], z: ["Zapiejcie jak kogut, który właśnie wygrał z diabłem.", "Crow like a rooster who has just beaten the devil."], s: "https://www.muzeumkoguta.pl/o-kogucie/" },
    { n: ["Tunel do Esterki", "The tunnel to Esterka"], w: ["Ruiny zamku", "The castle ruins"], to: "Kazimierz Dolny", x: 21.95035, y: 51.32366, m: 30, l: ["Król Kazimierz Wielki kochał piękną Esterkę. Jak mówi legenda, zbudował dla niej zamek w Bochotnicy, a oba zamki połączył podziemnym przejściem. Tak mogli się spotykać, a nikt ich nie widział.", "King Casimir the Great loved the beautiful Esterka. Legend says he built her a castle in Bochotnica and joined the two castles with an underground passage. That way they could meet and nobody saw them."], p: ["Zamek w Bochotnicy nigdy nie należał do króla. Miejscowi i tak mówią na niego „zamek Esterki”.", "The castle in Bochotnica never belonged to the king. Locals still call it “Esterka’s castle”."], z: ["Stańcie na górze i zgadnijcie, w którą stronę biegłby tunel.", "Stand at the top and guess which way the tunnel would run."], s: "https://odtur.pl/atrakcje/bochotnica-ruiny-zamku-i-kamieniolom-komorowy-8061.html" },
    { n: ["Pani na skarbach", "The lady of the hidden loot"], w: ["Ruiny zamku w Bochotnicy", "The castle ruins in Bochotnica"], to: "Bochotnica", x: 21.99483, y: 51.33511, m: 40, l: ["Na zamku mieszkała Katarzyna Zbąska. Jak mówi legenda, zebrała zbójców, napadała z nimi na dwory i kupców, a łupy chowała w zamku i pobliskiej jaskini. Za karę do dziś pilnuje swoich skarbów jako duch.", "Katarzyna Zbąska lived in this castle. Legend says she gathered a band of robbers, raided manors and merchants and hid the loot in the castle and a nearby cave. As a punishment her ghost guards the treasure to this day."], p: ["Zamek jest z XIV wieku. Źródła spierają się, która z dawnych właścicielek naprawdę napadała na ludzi.", "The castle dates from the 14th century. Sources disagree on which of its former ladies was the robber."], z: ["Wymyślcie, jaki jeden skarb schowalibyście w jaskini.", "Decide on one treasure you would hide in a cave."], s: "https://kazimierzdolny24.pl/miasto/legendy/zly-duch-na-zamku-w-bochotnicy/" },
    { n: ["Czarna Dama", "The Black Lady"], w: ["Zamek w Janowcu", "Janowiec Castle"], to: "Janowiec", x: 21.89399, y: 51.3245, m: 60, l: ["Córka właścicieli zamku, Helena Lubomirska, zakochała się w ubogim rybaku. Rodzina rozdzieliła zakochanych, a dziewczyna zginęła z rozpaczy. Jak mówi legenda, w czasie pełni wraca w czarnej sukni balowej i chodzi po murach.", "Helena Lubomirska, daughter of the castle’s owners, fell in love with a poor fisherman. The family parted them, and the girl died of grief. Legend says that at full moon she returns in a black ball gown and walks along the walls."], p: ["Muzeum w Wilanowie sprawdziło: żadna z ówczesnych córek Lubomirskich nie miała na imię Helena.", "The Wilanów museum checked: none of the Lubomirski daughters of that time was called Helena."], z: ["Sprawdź, kiedy jest najbliższa pełnia.", "Find out when the next full moon is."], s: "https://wilanow-palac.pl/pasaz-wiedzy/czarna-dama-z-janowca" },
    { n: ["Diabeł w karecie", "The devil in the carriage"], w: ["Ruiny w Zawieprzycach", "The ruins in Zawieprzyce"], to: "Zawieprzyce", x: 22.75772, y: 51.35665, m: 45, l: ["Kasztelan Granowski przywiózł z wojny jeńców. Wśród nich byli Teofania i Laskaris, zakochani w sobie. Zazdrosny pan nie pozwolił im być razem i zginęli przez niego. Jak mówi legenda, za okrucieństwo porwał go diabeł, prosto do karety.", "Castellan Granowski brought captives home from the war. Among them were Teofania and Laskaris, who loved each other. The jealous lord would not let them be together, and they died because of him. Legend says that for his cruelty a devil carried him off, straight into a carriage."], p: ["Kasztelana wymyślił pisarz Aleksander Bronikowski w powieści z 1828 roku. Legenda ma też inne wersje, na przykład o malarzu z pałacowej kaplicy.", "The castellan was invented by the writer Aleksander Bronikowski in a novel from 1828. There are other versions too, such as one about a painter in the palace chapel."], z: ["Opowiedzcie tę legendę najcichszym głosem, jaki macie.", "Tell this legend in the quietest voice you have."], s: "https://parki.lubelskie.pl/aktualnosci/zawieprzyce-tajemnicze-ruiny-i-makabryczna-legenda" },
    { n: ["Dzik, który obudził miasto", "The boar that woke the town"], w: ["Pomnik dzika", "The boar statue"], to: "Łęczna", x: 22.8876, y: 51.3004, m: 10, l: ["Dookoła miasta rosła puszcza. Pewnego dnia znaleziono w niej rannego dzika i zabrano do domu. Jak mówi legenda, w nocy wybuchł pożar. Dzik wybiegł na rynek i kwiczał tak głośno, że wszyscy się obudzili i ugasili ogień. Z wdzięczności dali go do herbu.", "Deep forest grew around the town. One day people found a wounded boar there and took him home. Legend says a fire broke out one night. The boar ran into the market square and squealed so loudly that everyone woke up and put the fire out. In thanks they put him on the town’s coat of arms."], p: ["Dawniej w herbie Łęcznej był baranek. Dzik pojawił się później.", "Łęczna’s coat of arms once showed a lamb. The boar came later."], z: ["Zakwiczcie tak, żeby obudzić całe miasto.", "Squeal loud enough to wake the whole town."], s: "https://www.rmf24.pl/tylko-w-rmf24/fakty-z-twojego-miasta/news-trzy-staromiejskie-rynki-i-dzik-ktory-uratowal-mieszkancow,nId,2861825" },
    { n: ["To mniej boli", "This hurts less"], w: ["Pałac w Kozłówce", "Kozłówka Palace"], to: "Kozłówka", x: 22.48867, y: 51.46005, m: 90, l: ["Rycerz Florian Szary leżał ciężko ranny po bitwie pod Płowcami. Podszedł do niego król Władysław Łokietek i zapytał, czy bardzo boli. „To mniej boli niż zły sąsiad”, odpowiedział rycerz. Jak mówi legenda, król pomógł mu z sąsiadem i dał herb z trzema włóczniami.", "The knight Florian Szary lay badly wounded after the Battle of Płowce. King Władysław the Elbow-high came up and asked if it hurt a lot. “This hurts less than a bad neighbour,” said the knight. Legend says the king helped him with the neighbour and gave him a coat of arms with three lances."], p: ["Bitwa pod Płowcami była w 1331 roku. „To mniej boli” zostało zawołaniem Zamoyskich, późniejszych właścicieli Kozłówki.", "The Battle of Płowce was fought in 1331. “This hurts less” became the motto of the Zamoyski family, who later owned Kozłówka."], z: ["Wypatrzcie w pałacu albo na bramie trzy skrzyżowane włócznie.", "Look out for three crossed lances in the palace or on the gate."], s: "https://www.rcin.org.pl/Content/65454/PDF/WA303_84678_PwKSP-T1_Michalski.pdf" },
    { n: ["Biały niedźwiedź i duch Bieluch", "The white bear and Bieluch the ghost"], w: ["Podziemia Kredowe", "The Chalk Tunnels"], to: "Chełm", x: 23.47128, y: 51.13303, m: 60, l: ["Pod trzema dębami na Chełmskiej Górze, w kredowej jaskini, mieszkał niedźwiedź. Od kredy zrobił się całkiem biały. Jak mówi legenda, gdy wróg napadł na miasto, wyszedł z ukrycia i przegonił napastników. Dziś w podziemiach mieszka jego duch, Bieluch. Pilnuje skarbów i spełnia życzenia.", "Under three oaks on Chełm Hill, in a chalk cave, lived a bear. The chalk turned him completely white. Legend says that when enemies attacked the town, he came out and chased them away. Today his ghost, Bieluch, lives in the tunnels. He guards treasure and grants wishes."], p: ["Podziemia są prawdziwe: przez wieki wydobywano tu kredę. Niedźwiedź między trzema dębami jest w herbie Chełma.", "The tunnels are real: chalk was dug here for centuries. The bear between three oaks is on Chełm’s coat of arms."], z: ["Pomyślcie życzenie z ręką na kredowej ścianie.", "Make a wish with your hand on the chalk wall."], s: "https://pl.wikipedia.org/wiki/Bieluch" },
    { n: ["Drzewo, które uklękło", "The tree that knelt"], w: ["Klęczące Drzewo", "The Kneeling Tree"], to: "Krasnystaw", x: 23.1733, y: 50.9838, m: 10, l: ["Na rynku rosło młode drzewo. Pewnego dnia wdrapała się na nie koza. Jak mówi legenda, drzewo ugięło się pod nią i uklękło. Koza zeszła, a drzewo zostało na kolanach.", "A young tree grew in the market square. One day a goat climbed up it. Legend says the tree bent under her and knelt down. The goat got off, but the tree stayed on its knees."], p: ["To klon jesionolistny. Miał być wycięty, ale mieszkańcy go obronili. W 2018 roku został Drzewem Roku.", "It is a box elder maple. It was to be cut down, but the townspeople saved it. In 2018 it was named Tree of the Year."], z: ["Pokażcie z boku drzewa, jak ono klęczy. Zróbcie zdjęcie.", "Stand beside the tree and kneel the way it does. Take a photo."], s: "http://cudaregionu.fundacja-hereditas.pl/2024/12/05/kleczace-drzewo-klon-jesionolistny/" },
    { n: ["Portret, który wychodził z ram", "The portrait that left its frame"], w: ["Pałac Lubomirskich, Lipowa 23", "Lubomirski Palace, Lipowa 23"], to: "Opole Lubelskie", x: 21.97561, y: 51.15076, m: 20, l: ["Pewnego letniego dnia drzwi pałacu otworzyły się z hukiem, a służba usłyszała krzyk. Tego dnia w dalekim Paryżu zginęła księżna Rozalia Lubomirska. Jak mówi legenda, w każdą rocznicę księżna wychodzi z ram swojego portretu i idzie na spacer po parku. Przed nią zrywa się krótki, silny wiatr.", "One summer day the palace doors flew open with a bang and the servants heard a scream. That day, far away in Paris, Princess Rozalia Lubomirska died. Legend says that on each anniversary she steps out of her portrait and walks in the park. A short, strong wind blows before she comes."], p: ["Rozalia żyła naprawdę. Stracono ją w Paryżu 30 czerwca 1794 roku, podczas rewolucji francuskiej. Jej córeczka Aleksandra ocalała. W pałacu jest dziś szkoła, więc ogląda się go z zewnątrz.", "Rozalia was a real person. She was executed in Paris on 30 June 1794, during the French Revolution. Her little daughter Aleksandra survived. The palace is now a school, so you see it from outside."], z: ["Stańcie na chwilę cicho w parku. Skąd dziś wieje wiatr?", "Stand quietly in the park for a moment. Where is the wind blowing from today?"], s: "https://lublin.eska.pl/w-tym-miescie-w-woj-lubelskim-znajduje-sie-palac-wedlug-legendy-pojawia-sie-w-nim-bezglowe-widmo-aa-nFYm-pZFM-DPmA.html" },
    { n: ["Skarb w dziupli", "Treasure in the hollow"], w: ["Dąb Sobieskiego, przy drodze do Lenda Ruskiego", "Sobieski’s Oak, by the road to Lendo Ruskie"], to: "Lendo Ruskie", x: 22.17803, y: 51.64807, m: 20, l: ["Pod wielkim dębem odpoczywał kiedyś król Jan III Sobieski. Jak mówi legenda, schował w dziupli miecz i gąsiorek wina. Podobno niektórzy wciąż szukają królewskiego skarbu.", "King John III Sobieski once rested under a great oak. Legend says he hid a sword and a flask of wine in its hollow. Some people are said to be still looking for the royal treasure."], p: ["Dąb ma około 625 centymetrów w obwodzie i jest pod ochroną. Pobliski Sobieszyn uważa się za gniazdo rodu Sobieskich. Znacznik na mapie pokazuje wieś, bo dokładnego miejsca drzewa nie potwierdziliśmy.", "The oak is about 625 centimetres around and is protected. Nearby Sobieszyn is considered the family seat of the Sobieskis. The marker shows the village, as we have not confirmed the exact spot of the tree."], z: ["Ile osób trzeba, żeby objąć taki pień? Policzcie, ale nie wkładajcie rąk do dziupli.", "How many people does it take to hug such a trunk? Work it out, but keep your hands out of the hollow."], s: "https://gminaulez.eu/?page_id=799" },
    { n: ["But Czyngis-chana", "The boot of Genghis Khan"], w: ["Świątynia Sybilli w parku", "Temple of the Sibyl in the park"], to: "Puławy", x: 21.96277, y: 51.4106, m: 15, l: ["Księżna Izabela Czartoryska zbierała pamiątki i ciągle chciała nowych. Jak mówi legenda, jej mąż Adam Kazimierz kazał służącemu zdjąć z nogi łapeć. Potem posłał go żonie jako but samego Czyngis-chana.", "Princess Izabela Czartoryska collected keepsakes and always wanted more. Legend says her husband Adam Kazimierz told a servant to take off his bast shoe. Then he sent it to his wife as the boot of Genghis Khan himself."], p: ["Kolekcja była prawdziwa. Świątynię Sybilli otwarto w 1801 roku i była pierwszym polskim muzeum narodowych pamiątek.", "The collection was real. The Temple of the Sibyl opened in 1801 and was the first Polish museum of national keepsakes."], z: ["Wymyślcie zabawną historię o bucie jednej osoby z drużyny.", "Make up a funny story about the shoe of someone in your team."], s: "https://nplp.pl/artykul/pulawy/" },
    { n: ["Szlachcic we mgle", "The nobleman in the mist"], w: ["Ruiny zamku w Krupem", "Krupe castle ruins"], to: "Krupe", x: 23.2206, y: 51.02889, m: 30, l: ["W mgliste wieczory koło murów pojawia się postać w kontuszu, dawnym stroju szlachty. Jak mówi legenda, obchodzi zamek dookoła i rozpływa się we mgle. Jedni mówią, że pilnuje skarbów, inni, że sam ich szuka.", "On misty evenings a figure in a kontusz, the old nobleman’s coat, appears by the walls. Legend says he walks around the castle and melts into the mist. Some say he guards a treasure, others that he is still looking for it."], p: ["Zamek rozbudował w XVI wieku Paweł Orzechowski. Ruiny są zabezpieczone, więc ogląda się je zza ogrodzenia.", "Paweł Orzechowski enlarged the castle in the 16th century. The ruins are fenced off for safety, so you see them from outside."], z: ["Kto najdłużej postoi bez ruchu jak duch?", "Who can stand still like a ghost the longest?"], s: "https://www.krasnystaw-powiat.pl/atrakcje/323/strona/1/ruiny-zamku-w-krupem" },
    { n: ["Hejnał bez jednej strony", "The bugle call with one side missing"], w: ["Ratusz", "The Town Hall"], to: "Zamość", x: 23.25242, y: 50.71755, m: 20, l: ["Hejnalista na ratuszu gra w trzy strony świata, a w czwartą, tam gdzie leży Kraków, nie. Jak mówi legenda, zabronił tego sam Jan Zamoyski, bo nie lubił króla Zygmunta III. Druga legenda tłumaczy to prościej: miasto miało trzy bramy, więc wystarczą trzy strony.", "The bugler on the town hall plays in three directions, but not the fourth, towards Kraków. Legend says Jan Zamoyski himself forbade it, because he disliked King Sigismund III. Another legend is simpler: the town had three gates, so three directions are enough."], p: ["Krąży jeszcze trzecia wersja: Kraków był dla Zamościa rywalem. Która jest prawdziwa, nie wiadomo.", "There is a third version too: Kraków was Zamość’s rival. Nobody knows which one is true."], z: ["Zagłosujcie, która wersja najbardziej Was przekonuje.", "Vote for the version that convinces you most."], s: "http://zci.zamosc.pl/page/352/hejnal-z-wiezy-ratusza.html" },
    { n: ["Piesek królowej", "The queen’s little dog"], w: ["Pomnik przy Stawie Kościelnym", "The monument by the Church Pond"], to: "Zwierzyniec", x: 22.9679, y: 50.6091, m: 20, l: ["Marysieńka, późniejsza królowa, mieszkała tu z pierwszym mężem, Janem Zamoyskim. Miała ukochanego pieska. Jak mówi legenda, gdy odszedł, pochowano go z honorami, a na grobie stanął kamienny pomnik.", "Marysieńka, who later became queen, lived here with her first husband, Jan Zamoyski. She had a beloved little dog. Legend says that when he died he was buried with honours, and a stone monument was placed on the grave."], p: ["Pomnik zrobiono dopiero na początku XIX wieku, dawno po Marysieńce. Ma teatralne maski i lirę, więc może przypomina teatr na wodzie.", "The monument was made only in the early 19th century, long after Marysieńka. It has theatre masks and a lyre, so it may recall the theatre on the water."], z: ["Znajdźcie na pomniku maskę i lirę.", "Find a mask and a lyre on the monument."], s: "http://zwierzyniec.info.pl/pl/blog-artykul/2135" },
    { n: ["Źródło pod kaplicą", "The spring under the chapel"], w: ["Kaplica na Wodzie", "The Chapel on the Water"], to: "Krasnobród", x: 23.2383, y: 50.5427, m: 30, l: ["Według podania w 1640 roku chory Jakub Ruszczyk z Szarowoli modlił się przy źródle. Ukazała mu się Matka Boska, a ból ustąpił. Wieść się rozeszła i ludzie zaczęli tu przychodzić po wodę.", "According to tradition, in 1640 Jakub Ruszczyk from Szarowola, who was ill, prayed by the spring. The Virgin Mary appeared to him and his pain went away. Word spread, and people began to come here for the water."], p: ["Pierwsza kaplica stanęła w 1646 roku, dzisiejsza jest z XVIII wieku. To miejsce modlitwy.", "The first chapel was built in 1646, and today’s one dates from the 18th century. It is a place of prayer."], z: ["Postójcie chwilę w ciszy i posłuchajcie wody.", "Stand in silence for a moment and listen to the water."], s: "https://it-krasnobrod.pl/aktualnosci/1794/" },
    { n: ["Tu bił Goraj", "Goraj fought here"], w: ["Plac Wolności", "Wolności Square"], to: "Biłgoraj", x: 22.7205, y: 50.5421, m: 10, l: ["Dzielny Goraj pokonał tu Tatarów. Na pamiątkę wyryto na kamieniu: „Tu bił Goraj Tatarów”. Jak mówi legenda, deszcze zmyły brzegi napisu i zostały tylko dwa słowa: „bił Goraj”. Tak nazwano miasto.", "Brave Goraj defeated the Tatars here. A stone was carved: “Tu bił Goraj Tatarów”, here Goraj beat the Tatars. Legend says rain wore away the edges and only two words were left: “bił Goraj”. That became the name of the town."], p: ["Badacze wywodzą nazwę od wzgórza, Białego Goraja. Miasto założył w 1578 roku Adam Gorajski.", "Scholars trace the name to a hill called the White Goraj. The town was founded in 1578 by Adam Gorajski."], z: ["Co zostałoby z Waszego imienia, gdyby deszcz zmył pierwszą i ostatnią literę?", "What would be left of your name if rain washed off the first and last letter?"], s: "https://lasyjanowskieiokolice.pl/kultura-regionu/roztoczanskie-opowiesci-brata-alberta-cz-2-bilgoraj/" },
    { n: ["Światło w lesie", "The light in the forest"], w: ["Sanktuarium", "The sanctuary"], to: "Janów Lubelski", x: 22.40949, y: 50.70771, m: 20, l: ["Rybacy płynęli nocą po Czarnym Stawie. Nagle zobaczyli w lesie jasność. Według podania na sośnie świecił obraz Matki Boskiej. Opowiadano o tym potem w całej okolicy.", "Fishermen were rowing across the Black Pond at night. Suddenly they saw a glow in the forest. According to tradition, an image of the Virgin Mary was shining on a pine tree. The story was told all around."], p: ["Tę opowieść łączy się z 1639 rokiem, ale nikt jej wtedy nie zapisał. Spisane relacje są z 1645 roku.", "The story is linked to 1639, but nobody wrote it down at the time. The written accounts date from 1645."], z: ["Popatrzcie wieczorem, które światło widać z najdalej.", "In the evening, look for the light you can see from farthest away."], s: "https://sanktjanow.sandomierz.opoka.org.pl/historia/" },
    { n: ["Jan i królewna Cecylia", "Jan and Princess Cecilia"], w: ["Kościół Wniebowzięcia", "The Church of the Assumption"], to: "Kraśnik", x: 22.21937, y: 50.92201, m: 20, l: ["Jan Tęczyński zakochał się w szwedzkiej królewnie Cecylii. Płynął do niej, ale wpadł w niewolę w Danii i już nie wrócił. Jak mówi legenda, królewna przyjechała do Kraśnika, żeby pożegnać go przy grobie. To ich mają pokazywać dwie postacie na nagrobku.", "Jan Tęczyński fell in love with the Swedish princess Cecilia. He set sail to join her, but was captured in Denmark and never came back. Legend says the princess came to Kraśnik to say goodbye at his grave. The two figures on the tomb are said to be them."], p: ["Jan zmarł w Kopenhadze w 1563 roku. Postacie to raczej rodzeństwo, dzieci innego Tęczyńskiego.", "Jan died in Copenhagen in 1563. The figures are more likely a brother and sister, children of another Tęczyński."], z: ["Przyjrzyjcie się obu postaciom. Zakochani czy rodzeństwo?", "Look closely at the two figures. Sweethearts or siblings?"], s: "https://pl.wikipedia.org/wiki/Jan_Baptysta_T%C4%99czy%C5%84ski" },
    { n: ["Jeleń przewodnik", "The deer who showed the way"], w: ["Plac Wolności", "Wolności Square"], to: "Parczew", x: 22.9001, y: 51.6412, m: 10, l: ["Była sroga zima. Jagiełło jechał do Lublina po polską koronę i zgubił drogę w śniegu. Jak mówi legenda, przed orszakiem stanął jeleń. Poprowadził króla prosto do Parczewa, zawrócił i pobiegł do puszczy.", "It was a hard winter. Jagiełło was riding to Lublin to accept the Polish crown and lost his way in the snow. Legend says a deer stepped out in front of his party. It led the king straight to Parczew, turned round and ran back to the forest."], p: ["Jagiełło naprawdę był związany z Parczewem: w 1401 roku wydał dla niego akt lokacyjny. Na placu stoi jeleń z brązu.", "Jagiełło really had ties with Parczew: in 1401 he issued its town charter. A bronze deer stands in the square."], z: ["Stańcie za jeleniem i zobaczcie, w którą stronę patrzy.", "Stand behind the deer and see which way it is looking."], s: "https://www.lublin112.pl/w-centrum-miasta-ustawiono-jelenia-legenda-mowi-ze-przed-laty-wskazal-krolowi-droge-zdjecia/" },
    { n: ["Klasztor na dnie jeziora", "The monastery at the bottom of the lake"], w: ["Jezioro Święte", "Lake Święte"], to: "Włodawa", x: 23.54394, y: 51.50872, m: 30, l: ["Dawno temu stał tu bogaty klasztor. Zakonnicy woleli jeść i pić, niż się modlić. Jak mówi legenda, pewnej nocy klasztor zapadł się, a w tym miejscu zostało jezioro. Podobno o północy słychać z głębi ich głosy.", "Long ago a rich monastery stood here. The monks preferred eating and drinking to praying. Legend says that one night the monastery sank, and a lake was left in its place. At midnight, they say, you can hear their voices from the deep."], p: ["Nie znaleźliśmy żadnego śladu, że klasztor tu był. Święte to małe, dzikie jezioro niedaleko Włodawy.", "We found no trace that a monastery was ever here. Święte is a small, wild lake not far from Włodawa."], z: ["Zamknijcie oczy i nazwijcie trzy dźwięki, które słyszycie.", "Close your eyes and name three sounds you can hear."], s: "https://opencaching.pl/viewcache.php?wp=OP0E31" },
    { n: ["Skradziony obraz", "The stolen painting"], w: ["Bazylika św. Anny", "St Anne’s Basilica"], to: "Kodeń", x: 23.60746, y: 51.9138, m: 30, l: ["Mikołaj Sapieha był chory i pojechał do Rzymu. Przed obrazem Matki Boskiej w kaplicy papieża odzyskał zdrowie. Papież nie chciał obrazu oddać, więc, jak mówi legenda, Sapieha przekupił zakrystiana, zabrał obraz i uciekł z nim aż do Kodnia.", "Mikołaj Sapieha was ill and travelled to Rome. In front of a painting of the Virgin Mary in the pope’s chapel he recovered. The pope would not part with it, so, legend says, Sapieha bribed the sacristan, took the painting and fled with it all the way to Kodeń."], p: ["Źródła kradzieży nie potwierdzają. Sapieha najpewniej kupił obraz w Hiszpanii. Historię opisała Zofia Kossak w „Błogosławionej winie”.", "Sources do not confirm the theft. Sapieha most likely bought the painting in Spain. Zofia Kossak told the story in her novel “Błogosławiona wina”."], z: ["Policzcie, ile kilometrów jest stąd do Rzymu.", "Work out how many kilometres it is from here to Rome."], s: "https://pl.wikipedia.org/wiki/Obraz_Matki_Bo%C5%BCej_Kode%C5%84skiej" },
    { n: ["Niedźwiedź z herbu", "The bear on the coat of arms"], w: ["Muzeum Regionalne", "The Regional Museum"], to: "Łuków", x: 22.37831, y: 51.9304, m: 15, l: ["Piastowski władca jechał przez tutejsze puszcze. Jak mówi legenda, na drodze stanął mu niedźwiedź. Na pamiątkę tego spotkania niedźwiedź trafił do herbu Łukowa.", "A ruler from the Piast dynasty was riding through the forests here. Legend says a bear stepped into his path. To remember the meeting, the bear was put on Łuków’s coat of arms."], p: ["Miasto najpewniej wzięło nazwę od podmokłych łąk, a nie od łuku do strzelania.", "The town most likely took its name from wet meadows, not from the bow (łuk) used for shooting."], z: ["Znajdźcie w mieście trzy niedźwiedzie.", "Find three bears around the town."], s: "https://www.lukow.pl/historia-miasta.html" },
    { n: ["Kamień z końskim kopytem", "The stone with a hoof mark"], w: ["Park pałacowy", "Palace park"], to: "Radzyń Podlaski", x: 22.62336, y: 51.78291, m: 15, l: ["Cecylia Potocka kochała ubogiego szlachcica, Stanisława Paszkowskiego. Rodzice wydali ją za kogo innego. Jak mówi legenda, w dniu ślubu wymknęła się do parku, żeby się pożegnać. Koń Paszkowskiego uderzył kopytem w głaz i ślad został na zawsze.", "Cecylia Potocka loved a poor nobleman, Stanisław Paszkowski. Her parents married her to someone else. Legend says that on her wedding day she slipped out to the park to say goodbye. Paszkowski’s horse struck a boulder with its hoof, and the mark stayed for ever."], p: ["Kamień ze śladem naprawdę leży w parku, a Cecylia wyszła za Hieronima Sanguszkę. O kamieniu krąży też inna opowieść: że to ślad diabła, który przeskakiwał pałac.", "The marked stone really does lie in the park, and Cecylia married Hieronim Sanguszko. There is another tale too: that the mark was left by a devil jumping over the palace."], z: ["Znajdźcie głaz w parku i rozstrzygnijcie: koń czy diabeł?", "Find the boulder in the park and decide: a horse or a devil?"], s: "https://mamdobreslowo.pl/radzyn-podlaski-historia-atrakcje-i-ciekawostki/" },
    { n: ["Rubiesz i Huczwa", "Rubiesz and Huczwa"], w: ["Nad Huczwą", "By the Huczwa river"], to: "Hrubieszów", x: 23.89195, y: 50.8087, m: 15, l: ["Wojownik Rubiesz pokochał Huczwę, córkę bartnika znad rzeki. Jak mówi legenda, wyruszył na wyprawę, a gdy wrócił, dziewczyny już nie było. Rzekę, zwaną dotąd Rybią Wodą, nazwano jej imieniem, a miasto jego.", "The warrior Rubiesz fell in love with Huczwa, a beekeeper’s daughter who lived by the river. Legend says he rode off to war, and when he came back she was gone. The river, until then called Rybia Woda, took her name, and the town took his."], p: ["Nazwa miasta pochodzi najpewniej od imienia Hrubiesz, ale nie wiemy, kto je nosił. Prawa miejskie nadał Hrubieszowowi Jagiełło w 1400 roku.", "The town’s name most likely comes from the personal name Hrubiesz, but we do not know who bore it. Jagiełło granted Hrubieszów its town rights in 1400."], z: ["Stańcie nad rzeką i wymyślcie szczęśliwe zakończenie.", "Stand by the river and make up a happy ending."], s: "https://lubiehrubie.pl/wiadomosci/625-lat-hrubieszowa-zapraszamy/" },
    { n: ["Sen o ognistym mieczu", "The dream of the fiery sword"], w: ["Plac Wolności", "Wolności Square"], to: "Biała Podlaska", x: 23.11921, y: 52.03395, m: 10, l: ["Na te ziemie napadali Jaćwingowie. Książę Leszek Czarny bał się, że przegra bitwę. Jak mówi legenda, zdrzemnął się i zobaczył archanioła Michała, który dobył miecza z ognistym ostrzem i obiecał mu zwycięstwo. Książę wygrał, a w miejscu snu kazał zbudować kościół.", "The Yotvingians kept raiding these lands. Prince Leszek the Black feared he would lose the battle. Legend says he dozed off and saw the Archangel Michael, who drew a sword with a fiery blade and promised him victory. The prince won and had a church built where he had dreamed."], p: ["Archanioł z mieczem i wagą naprawdę jest w herbie miasta. Herb nadał Białej w 1670 roku Michał Kazimierz Radziwiłł, prawie czterysta lat po Leszku Czarnym.", "The archangel with a sword and scales really is on the town’s coat of arms. Michał Kazimierz Radziwiłł granted it in 1670, almost four hundred years after Leszek the Black."], z: ["Znajdźcie w mieście herb i sprawdźcie, na kim stoi archanioł.", "Find the coat of arms in town and see what the archangel is standing on."], s: "https://um.bialapodlaska.pl/ps/19" },
    { n: ["Obraz spod siodła", "The picture under the saddle"], w: ["Modrzewiowy kościół Zwiastowania", "Larch Church of the Annunciation"], to: "Tomaszów Lubelski", x: 23.42236, y: 50.45198, m: 20, l: ["Był rok 1656, przez Tomaszów przechodzili Szwedzi. Jeden z żołnierzy zabrał z kaplicy obraz Matki Bożej i wsunął go pod siodło. Nie ujechał daleko, bo koń nagle padł. Żołnierz ze złości rozdarł obraz i porzucił go przy drodze. Znalazły go dwie szlachcianki z Tomaszowa i zawiozły aż do Lwowa. Dopiero po latach obraz wrócił do miasta.", "It was 1656 and the Swedes were passing through Tomaszów. A soldier took a picture of Our Lady from a chapel and pushed it under his saddle. He did not get far, because his horse suddenly fell dead. In anger he tore the picture and left it by the road. Two noblewomen from Tomaszów found it and took it all the way to Lviv. Only years later did the picture return to the town."], p: ["Obraz naprawdę jest w Tomaszowie, w drewnianym kościele z 1727 roku, a w 1994 roku został uroczyście ukoronowany. Opowieści różnią się szczegółami i datą jego powrotu.", "The picture really is in Tomaszów, in the wooden church from 1727, and it was ceremonially crowned in 1994. The stories differ on the details and on the date of its return."], z: ["Znajdźcie obraz w kościele i policzcie wieże i wieżyczki na zewnątrz.", "Find the picture inside the church and count the towers and turrets outside."], s: "https://lubelski.pl/perla-roztocza-zabytkowe-sanktuarium-w-tomaszowie-lubelskim/" }
  ].map((q) => Object.assign(q, { b: [q.x - 6e-3, q.y - 4e-3, q.x + 6e-3, q.y + 4e-3] }));
  const T = [
    { w: "Legendy", c: "Cała mapa", e: "Legendy", pe: "Stuknij księgę i zobacz, gdzie czeka legenda", bt: "Legendy na mapie", bl: "W tym mieście jeszcze żadnej nie znamy. Najbliżej stąd:", jak: "A jak było naprawdę?", za: "Zadanie:", do: "Dodaj do planu", jest: "Jest w planie", pr: "Prowadź", zr: "Źródło", wi: "Pokaż więcej", op: "Każda legenda czeka w swoim miejscu. Idź tam, a wtedy się otworzy.", d: "legenda", cz: "Ta legenda czeka na miejscu", cz2: "Dojdź tam i stuknij „Jestem tu”.", tu: "Jestem tu, otwórz legendę", sz: "Sprawdzam, gdzie jesteś…", da: (m) => "Jeszcze nie jesteś na miejscu. Zostało około ".concat(m, "."), ni: "Telefon nie podał dokładnego położenia.", re: "Jestem na miejscu, pokaż", ot: "Legenda otwarta. Możesz do niej wracać.", pv: "Położenie sprawdza sam telefon. Nigdzie go nie wysyłamy." },
    { w: "Legends", c: "Whole map", e: "Legends", pe: "Tap a book to see where a legend waits", bt: "Legends on the map", bl: "We do not know one in this town yet. Closest to here:", jak: "What really happened?", za: "Your task:", do: "Add to plan", jest: "In your plan", pr: "Directions", zr: "Source", wi: "Show more", op: "Every legend waits in its own place. Go there and it will open.", d: "legend", cz: "This legend waits on the spot", cz2: "Get there and tap “I am here”.", tu: "I am here, open the legend", sz: "Checking where you are…", da: (m) => "You are not there yet. About ".concat(m, " to go."), ni: "Your phone did not give an exact location.", re: "I am on the spot, show it", ot: "Legend opened. Come back to it any time.", pv: "Your phone checks the location itself. We never send it anywhere." }
  ];
  const t = () => T[en()], km = (q) => {
    const C = P.C();
    return Math.hypot((q.x - C.lon) * Math.cos(C.lat * Math.PI / 180), q.y - C.lat) * 111.3;
  };
  const wez = () => {
    const r = window.PROMIEN(), A = D.map((q) => [km(q), q]).sort((a, b) => a[0] - b[0]), Z = A.filter((q) => q[0] <= r);
    return Z.length ? [1, Z] : [0, A.filter((q) => q[0] < 60).slice(0, 3)];
  };
  const id = (q) => "@p/o/".concat(q.y, "/").concat(q.x, "/").concat(q.m, "/").concat(q.w[0]).concat(q.w[0].indexOf(q.to.slice(0, 5)) < 0 ? ", " + q.to : ""), dl = (d) => d < 0.95 ? Math.max(1, Math.round(d * 20)) * 50 + " m" : d.toFixed(1).replace(".", en() ? "." : ",") + " km";
  const gdz = (q) => e(q.w[en()] + (q.w[en()].indexOf(q.to.slice(0, 5)) < 0 ? ", " + q.to : ""));
  const pro = (q) => '<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='.concat(q.y, ",").concat(q.x, '">').concat(t().pr, "</a>"), zro = (q) => '<a target="_blank" rel="noopener" href="'.concat(e(q.s), '">').concat(t().zr, "</a>");
  const pelna = (q) => {
    const l = t(), n = en();
    return '<p class="lgo">✓ '.concat(l.ot, "</p><p>").concat(e(q.l[n]), "</p><p><b>").concat(l.jak, "</b> ").concat(e(q.p[n]), '</p><p class="lgz"><b>').concat(l.za, "</b> ").concat(e(q.z[n]), "</p><p>").concat(zro(q), "</p>");
  };
  const LK = "pnw-legendy-otwarte";
  let ODK = [];
  try {
    ODK = JSON.parse(localStorage.getItem(LK)) || [];
  } catch (_) {
  }
  if (!Array.isArray(ODK)) ODK = [];
  const klu = (q) => q.y + "/" + q.x + "/" + q.n[0], zamk = (q) => {
    const l = t();
    return '<div class="lgk"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9.500" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><p><b>'.concat(l.cz, "</b><br>").concat(l.cz2, '</p></div><button type="button" data-lj="t" class="lgj">').concat(l.tu, '</button><p class="lgs" role="status"></p><p class="lgp">').concat(l.pv, "</p>");
  };
  const tresc = (q) => '<div class="lgt" data-lg="'.concat(D.indexOf(q), '">').concat(ODK.indexOf(klu(q)) >= 0 ? pelna(q) : zamk(q), "</div>");
  const otworz = (i) => {
    const q = D[i], k = klu(q);
    if (ODK.indexOf(k) < 0) ODK.push(k);
    try {
      localStorage.setItem(LK, JSON.stringify(ODK));
    } catch (_) {
    }
    document.querySelectorAll('[data-lg="'.concat(i, '"]')).forEach((x) => {
      x.innerHTML = pelna(q);
      x.setAttribute("tabindex", "-1");
      if (x.getClientRects().length) x.focus({ preventScroll: true });
    });
  };
  document.addEventListener("click", (x) => {
    const b = x.target.closest && x.target.closest("[data-lj]");
    if (!b) return;
    const w = b.closest("[data-lg]"), i = +w.dataset.lg, q = D[i], s = w.querySelector(".lgs"), l = t();
    if (b.dataset.lj === "r") return otworz(i);
    const nie = () => {
      s.innerHTML = "".concat(l.ni, ' <button type="button" data-lj="r">').concat(l.re, "</button>");
    };
    if (!navigator.geolocation) return nie();
    s.textContent = l.sz;
    navigator.geolocation.getCurrentPosition((p) => {
      const c = p.coords, a = c.accuracy || 0, o = Math.hypot((c.longitude - q.x) * Math.cos(q.y / 57.3), c.latitude - q.y) * 111320;
      if (o - Math.min(100, a) <= 150) otworz(i);
      else if (a > 300 && o < a + 150) nie();
      else s.textContent = l.da(o < 950 ? Math.ceil(o / 50) * 50 + " m" : (o / 1e3).toFixed(1).replace(".", en() ? "." : ",") + " km");
    }, nie, { enableHighAccuracy: true, timeout: 12e3, maximumAge: 1e4 });
  });
  const PI = "M12 6.500C9.500 4.700 6.500 4.300 3 4.500v13.500c3.500-.2 6.500.2 9 2 2.500-1.800 5.500-2.200 9-2V4.500c-3.500-.2-6.500.2-9 2zM12 6.500V20";
  let wyb = null, PD = null;
  const ksiega = (c, x, y, r, wy) => {
    c.beginPath();
    c.arc(x, y, r + (wy ? 3 : 0), 0, 7);
    c.fillStyle = "#1f5fa8";
    c.fill();
    c.lineWidth = wy ? 3.5 : 2;
    c.strokeStyle = "#fff";
    c.stroke();
    const s = r * 1.4 / 24;
    c.save();
    c.translate(x - 12 * s, y - 12 * s);
    c.scale(s, s);
    c.lineWidth = 2.2;
    c.lineJoin = "round";
    c.stroke(PD = PD || new Path2D(PI));
    c.restore();
  };
  window.LEGENDY = {
    t,
    ikona: '<path d="'.concat(PI, '"/>'),
    jest: () => wez()[1].length > 0,
    tu: () => wez()[0] ? wez()[1].map((q) => q[1]) : [],
    opis: (q) => gdz(q),
    wszystkie: D,
    ekran: (ile, kom) => {
      const l = t(), pl = P.stanP().moj ? P.plan().map((q) => q.key) : [], [tu, A] = wez(), ma = window.PLANM && PLANM.dla(P.S().miasto);
      return '<div class="wrap szu lgd">'.concat(ma ? '<button type="button" class="wodg lego" data-woda="e"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"><path d="'.concat(PI, '"/></svg><b>').concat(l.bt, "</b></button>") : "", '<p class="sn">').concat(l.op, "</p>").concat(LIKOM(A.slice(0, ile).map((x) => id(x[1])))).concat(tu ? "" : '<p class="sn">'.concat(l.bl, "</p>"), '<ul class="lil">').concat(A.slice(0, ile).map(([d, q]) => {
        const j = pl.indexOf(id(q)) >= 0;
        return WIERSZ({ k: id(q), n: q.n[en()], p: gdz(q), d: dl(d), la: q.y, lo: q.x, u: tresc(q), g: '<button type="button" data-x="'.concat(e(id(q)), '"').concat(j ? " disabled" : "", ">").concat(j ? l.jest : l.do, "</button>"), r: SKOKI.miejsce(id(q), q.x, q.y, false, q.w[0]) });
      }).join(""), "</ul>").concat(A.length > ile ? '<button type="button" data-w class="liw">'.concat(l.wi, " (").concat(A.length - ile, ")</button>") : "", "</div>");
    },
    // warstwa mapy
    wczytaj: () => Promise.resolve(),
    wyb: (q) => {
      wyb = q || null;
    },
    cala: () => {
      const C = P.C();
      return wez()[1].reduce((a, [, m]) => [Math.min(a[0], m.x - 4e-3), Math.min(a[1], m.y - 3e-3), Math.max(a[2], m.x + 4e-3), Math.max(a[3], m.y + 3e-3)], [C.lon - 0.01, C.lat - 8e-3, C.lon + 0.01, C.lat + 8e-3]);
    },
    rysuj: (g, c, X, Y, z, W, H, wol, nap, opis) => {
      const pk = [], r = z < 11 ? 12 : z < 13 ? 15 : 18, N = [];
      D.slice().sort((a, b) => (b === wyb) - (a === wyb)).forEach((m) => {
        const x = X(m.x), y = Y(m.y);
        if (x < -20 || y < -20 || x > W + 20 || y > H + 20) return;
        if (!wol(x - r, y - r, 2 * r, 2 * r) && m !== wyb) return;
        ksiega(c, x, y, r, m === wyb);
        pk.push([x, y, r + 7, () => opis(m)]);
        N.push([m, x, y]);
      });
      N.forEach(([m, x, y]) => {
        if (z < 10 && m !== wyb) return;
        const n = m.n[en()];
        c.font = '700 13.500px "Radio Canada Big",system-ui,sans-serif';
        const w = c.measureText(n).width, yy = y + r + 11;
        if (x - w / 2 > 2 && x + w / 2 < W - 2 && wol(x - w / 2 - 2, yy - 8, w + 4, 16)) nap(n, x, yy, 13.5, "#173f70", 700);
      });
      return pk;
    },
    karta: (q) => ({ h: "<h3>".concat(e(q.n[en()]), "</h3><p>").concat(gdz(q), "</p>__GUZ__").concat(tresc(q), "<p>").concat(pro(q), "</p>"), q: { c: mia(q.x, q.y), n: id(q).split("/").slice(5).join("/"), la: q.y, lo: q.x, k: "o", m: q.m } }),
    szukaj: (q, bo) => D.filter((m) => m.n.concat(m.w, t().w).some((n) => {
      const b = bo(n);
      return b.startsWith(q) || b.split(" ").some((s) => s.startsWith(q) && q.length > 3);
    })).sort((a, b) => km(a) - km(b)).slice(0, 4).map((m) => ["e", m, m.n[en()], t().d + ", " + m.to]),
    punkty: (o) => D.forEach((q) => {
      o[q.y + "/" + q.x + "/" + id(q).split("/").slice(5).join("/")] = 1;
    })
  };
  const mia = (x, y) => {
    let b = ["", 1e9];
    if (typeof MIASTA !== "undefined") {
      for (const c in MIASTA) if (window.PLANM.dla(c)) {
        const q = MIASTA[c], d = Math.hypot((x - q.lon) * 0.63, y - q.lat);
        if (d < b[1]) b = [c, d];
      }
    }
    return b[0];
  };
}

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, esc = P.esc, en = () => +(P.S().lang === "en"), B = document.body;
  const T = [
    {
      q: "W którą stronę dziś?",
      s: "Stuknij stronę, a igła ją wskaże.",
      f: { o: ["Odkrywaj", "Mapa, zabytki, widoki"], r: ["Ruszaj", "Plan dnia i trasy"], w: ["Odpoczywaj", "Noclegi, lasy, parki, woda"], z: ["Smakuj", "Lokalne potrawy"], p: ["Paszport PNW", "Gdzie już byliście: pieczątki i stemple"], k: ["Klaser", "Co zbieracie: figurki i pamiątki"], dok: "Przepis na wyprawę. Wróć do strony głównej", info: ["O aplikacji"], f: ["Filmy"], sp: ["Społeczność"] },
      wkr: "Tutaj jeszcze niedostępne. Będzie wkrótce",
      wks: "wkrótce",
      fi: ["Obejrzyj, co potrafi aplikacja", "Krótkie filmy"],
      lt: ["Losuj swoją trasę", "Kilka miejsc blisko Ciebie"],
      gt: ["Wybierz naszą trasę", "Podpowiedzi krok po kroku"],
      leg: "Ciekawe miejsca i legenda",
      bez: "Ciekawe miejsca",
      wr: "Kompas",
      g: { ok: "Okolica", zb: "Zabytki", hi: "Historia", le: "Legendy", ku: "Kultura", sz: "Sztuka", ci: "Ciekawostki", re: "Relaks", zw: "Ze zwierzakiem", ro: "Od rolnika", dr: "Na drogę", pl: "Mój plan", tr: "Trasy", sp: "Sport", wy: "Wyzwania", ak: "Aktywności", ry: "Rywalizacja", do: "Dojazd", zi: "Zieleń", wo: "Woda", nl: "Noclegi", pt: "Lokalne smaki", gd: "Gdzie zjeść", we: "Wydarzenia", zy: "Zwyczaje" },
      t: { spo: "Sport", lgd: "Legendy", fig: "Figurki", mur: "Murale", wie: "Wiersze", ksi: "Książki", wrs: "Warsztaty", fes: "Wydarzenia", zwy: "Zwyczaje", muy: "Muzyka", wyzw: "Wyzwania", liga: "Liga", cie: "Ciekawostki", rel: "Relaks", zwi: "Ze zwierzakiem", bas: "Baseny i aquaparki", rol: "Od rolnika", dro: "Na drogę", doj: "Dojazd", kra: "Krainy", mapa: "Mapa", lis: "Wszystkie", pas: "Pieczątki i wyzwania", pam: "Pamiątki", op: "Opowieści", atr: "Atrakcje", szl: "Spacery i szlaki", glo: "Wybieramy razem", was: "We dwoje", stu: "Dla studentów", jed: "Restauracje i swojskie jedzenie", kul: "Kultura", imp: "Imprezy", dz: "Dzielnice", kos: "Msze i nabożeństwa", zam: "Zamki i ruiny", pal: "Pałace i dwory", sak: "Zabytki sakralne", wid: "Punkty widokowe", plan: "Plan dnia", ter: "Co teraz", got: "Gotowe trasy", wyt: "Wybierz trasę", los: "Losuj trasę", ruch: "Aktywnie", pot: "Potrawy", lok: "Gdzie zjeść", noc: "Noclegi", las: "Lasy", park: "Parki", ogr: "Ogrody", rek: "Tereny rekreacyjne", wod: "Jeziora i plaże", rez: "Rezerwaty", ziel: "Polecane z opisem" },
      ps: ["Moja okolica", "Lubelskie", "Polska"],
      dk: { ro: "Ciche ogrody", rr: "Na kocu", e: "Tężnie", s: "Groty solne i sauny", w: "Wybiegi dla psów", z: "Sklepy dla zwierząt", t: "Targi i targowiska", g: "Prosto z gospodarstwa", v: "Woda pitna", q: "Aquaparki", dw: "Piekarnie i cukiernie", bw: "Baseny" },
      dz: { ro: ["Część ogrodów zamyka się na zimę albo ma bilety.", "Usiądźcie na ławce i policzcie, ile słyszycie ptaków."], rr: ["Weź koc i coś do picia. Nic więcej nie trzeba.", "Połóżcie się na trawie i nazwijcie trzy chmury."], e: ["Usiądźcie blisko i oddychajcie spokojnie. Zimą część tężni nie działa.", "Zamknijcie oczy na minutę. Co słychać i co czuć?"], s: ["Zadzwoń wcześniej i zapytaj o wolne miejsca oraz wiek dzieci.", "Odłóżcie telefony na całą godzinę."], w: ["Wejdź spokojnie i zamykaj za sobą furtkę. Weź wodę i woreczki.", "Zgadnijcie, jak nazywa się pies, którego spotkacie."], z: ["Karma, smycz albo miska, gdy coś zostało w domu.", "Wybierzcie zwierzakowi jeden smakołyk na drogę."], t: ["Najwięcej dzieje się rano. Dni targowe sprawdź przed wyjazdem.", "Kupcie jedną rzecz, która urosła najbliżej."], g: ["To gospodarstwa i małe sklepy. Zadzwoń, zanim ruszysz.", "Zapytaj, jak to powstaje."], v: ["Punkty z otwartej mapy. Zimą wiele z nich jest zakręconych.", "Napełnijcie butelki zamiast kupować nowe."], q: ["Sprawdź godziny i bilety przed wyjazdem.", "Kto wymyśli najlepszą nazwę dla zjeżdżalni?"], dw: ["Rano wybór jest największy. W drogę dobre jest to, co się nie kruszy.", "Kupcie jedną rzecz, której nikt z Was nie zna."], bw: ["Sprawdź godziny i bilety przed wyjazdem.", "Przepłyńcie razem jedną długość basenu."] },
      no: { h: "Hotele", s: "Hostele i schroniska", p: "Pensjonaty i pokoje", m: "Apartamenty", d: "Domki", a: "Agroturystyka", o: "Ośrodki wypoczynkowe", k: "Kempingi", n: "Pola namiotowe" },
      nos: "Noclegi w okolicy, od najbliższego centrum. Lista pochodzi z otwartej mapy i nie sprawdzaliśmy każdego miejsca, więc zadzwoń przed przyjazdem.",
      nok: "Kempingi, pola namiotowe i domki często działają tylko latem.",
      msz: "Godziny mszy i nabożeństw",
      str: "Strona",
      ko: { m: "Muzea", w: "Wystawy i sztuka", k: "Kina", t: "Teatr i muzyka" },
      kos: "Od centrum, najbliższe na początku. Lista pochodzi z otwartej mapy, więc godziny i bilety sprawdź na stronie miejsca.",
      kz: { m: ["W wielu muzeach w jeden dzień tygodnia stałe wystawy są bezpłatne.", "Niech każdy wybierze jedną rzecz, którą zabrałby do domu, i powie dlaczego."], w: ["Sztuki nie trzeba rozumieć. Wystarczy popatrzeć.", "Stańcie przed jednym obrazem na całą minutę. Kto zauważy najwięcej szczegółów?"], k: ["Małe kina często grają filmy, których nie ma w dużych.", "Po seansie każdy wymyśla inne zakończenie."], t: ["Sprawdź, od ilu lat jest przedstawienie. Bilety dla rodzin szybko znikają.", "W drodze do domu odegrajcie jedną scenę po swojemu."] },
      kr: { m: "Strona i wystawy", w: "Strona i wystawy", k: "Repertuar", t: "Repertuar" },
      zad: "Zadanie:",
      sk: "Skomponuj swoją podróż: dodaj do planu to, na co masz ochotę.",
      wp: (n) => "W planie: ".concat(n, ". Zobacz plan"),
      poz: (o, k) => k ? "Dodane, ale dzień jest już długi: powrót o ".concat(k, ".") : o ? "Dodane na ".concat(o, ".") : "Dodane do planu.",
      nz: "Nie zmieściło się w planie tego dnia.",
      sp: "Śpimy tutaj",
      sj: "✓ Tu śpimy",
      spi: (n) => "Dzień zaczyna się i kończy tutaj: ".concat(n, ". Plan jest ułożony od nowa."),
      spn: "Wróciliśmy do zwykłego startu.",
      spt: "Stuknij „Śpimy tutaj”, a plan dnia zacznie się i skończy przy Waszym noclegu. Nazwa noclegu zostaje w telefonie i nie trafia do linku z planem.",
      zs: "Najbliższe centrum na początku. Lista pochodzi z otwartej mapy, nie byliśmy wszędzie. Przed wyjazdem sprawdź, czy wejście jest otwarte.",
      zb: { z: ["Zamki i ruiny najlepiej ogląda się powoli. Po murach nie wspinamy się, bo mogą się osunąć.", "Gdzie stanęłaby straż? Pokażcie najlepsze miejsce do wypatrywania."], p: ["Część pałaców ogląda się tylko z zewnątrz. Sprawdź przed wyjazdem.", "Wymyślcie, kto mieszkał za tym oknem, które podoba się Wam najbardziej."], s: ["To zabytki i czynne świątynie różnych wyznań. W czasie nabożeństwa nie zwiedzamy.", "Znajdźcie najstarszy szczegół: datę, napis albo rzeźbę."], w: ["Najładniejsze światło jest tuż po wschodzie i przed zachodem słońca.", "Każdy pokazuje jedną rzecz na horyzoncie, a reszta zgaduje, co to jest."] },
      zo: { l: ["Las pachnie najmocniej po deszczu. Trzymajcie się ścieżek i zabierzcie swoje śmieci.", "Stańcie na minutę w ciszy. Ile różnych dźwięków usłyszycie?"], p: ["Najspokojniej jest rano i pod wieczór.", "Znajdźcie najgrubsze drzewo i sprawdźcie, ile osób je obejmie."], o: ["Część ogrodów zamyka się na zimę albo ma bilety.", "Każdy wybiera jedną roślinę i wymyśla jej nową nazwę."], r: ["Weź koc i coś do picia. Nic więcej nie trzeba.", "Połóżcie się na trawie i nazwijcie trzy chmury."], w: ["Kąpcie się tylko w miejscach strzeżonych, przy ratowniku. Zimą nie wchodźcie na lód.", "Kto znajdzie kamień najbardziej podobny do serca?"], z: ["W rezerwacie idziemy tylko szlakiem i niczego nie zrywamy.", "Wypatrujcie śladów zwierząt. Ile różnych znajdziecie?"] },
      jo: { r: "Restauracje", k: "Kawiarnie", c: "Karczmy", p: "Pierogi", m: "Bary mleczne i domowe obiady", l: "Lody", w: "Cukiernie i piekarnie" },
      js: "Najbliższe centrum na początku. Lista pochodzi z otwartej mapy, nie jest rankingiem. Godziny i alergeny sprawdź w lokalu.",
      jz: { r: ["Mapa pokazuje miejsca, nie jakość. Zerknijcie na menu i godziny przed wyjściem.", "Każdy wybiera danie dla kogoś innego."], k: ["W małych miastach część kawiarni jest zamknięta w poniedziałki.", "Zapytaj, które ciasto upieczono dziś rano."], c: ["Zapytaj, co jest z tej okolicy, a nie tylko z karty.", "Zgadnijcie po zapachu, co gotuje się w kuchni."], p: ["Dobry znak: pierogi lepione na miejscu.", "Każdy zamawia inny farsz i daje spróbować reszcie."], m: ["Proste, domowe jedzenie. Wiele barów zamyka się po południu.", "Znajdźcie danie, które jadła Wasza babcia."], l: ["Zimą część lodziarni jest zamknięta.", "Zamknijcie oczy i zgadnijcie smak."], w: ["Rano wybór jest największy.", "Kupcie jedną rzecz, której nikt z Was nie zna."] },
      ao: { l: "Łyżwy", n: "Stoki", s: "Sanki", b: "Biegówki", g: "Gokarty i quady", p: "Linowe i wspinaczka", z: "Skoki, kręgle, zabawa", r: "Rolki i deska", q: "Aquaparki", w: "Baseny", j: "Kajaki i wake", k: "Konie" },
      as: "Najbliższe centrum na początku. Lista pochodzi z otwartej mapy, więc godziny, ceny i wiek dzieci sprawdź przed wyjazdem.",
      az: { l: ["Większość lodowisk działa tylko zimą.", "Przejedźcie całe kółko, trzymając się za ręce."], n: ["Stoki działają, gdy jest śnieg albo mróz. Zanim ruszysz, sprawdź, czy wyciąg dziś jeździ.", "Policzcie, ile zakrętów zmieści się w jednym zjeździe."], s: ["To górki z mapy, bez obsługi. Sprawdź, czy na dole nie ma drogi, drzew ani wody.", "Czyje sanki zajadą najdalej bez odpychania?"], b: ["Trasy zależą od śniegu. O ślad i wypożyczenie nart zapytaj przed wyjazdem.", "Zatrzymajcie się w lesie na minutę ciszy. Co słychać?"], g: ["Zapytaj, od ilu lat i od jakiego wzrostu można jeździć.", "Każdy zgaduje swój czas przed startem. Kto trafi najbliżej?"], p: ["Parki linowe pod gołym niebem działają zwykle od wiosny do jesieni.", "Niech dziecko wybierze trasę dla dorosłego."], z: ["Na trampoliny weźcie skarpetki z gumkami. Paintball i laser mają limity wieku.", "Wymyślcie rodzinny okrzyk na udany rzut."], r: ["Kask i ochraniacze zawsze, także dla dorosłych.", "Nauczcie się od siebie jednej nowej rzeczy."], q: ["Sprawdź, od jakiego wzrostu wolno na zjeżdżalnie. Część miejsc działa tylko latem.", "Każdy wybiera zjeżdżalnię dla kogoś innego."], w: ["Sprawdź, czy nie ma przerwy technicznej.", "Kto najdłużej utrzyma się na plecach jak liść?"], j: ["Tylko w sezonie i przy dobrym stanie wody. Kamizelka dla każdego.", "Policzcie ptaki, które zobaczycie z wody."], k: ["Umów się telefonicznie. Bez pytania nie karmcie koni.", "Dowiedzcie się, jak ma na imię koń i co lubi."] },
      c: { a: "Wszystko", kids: "Z dziećmi", old: "Zabytki", muz: "Muzea", view: "Widoki", tech: "Nauka i technika", wat: "Nad wodą", og: "Ogrody", par: "Parki", plac: "Place zabaw", ob: "Obiad", kaw: "Kawa i ciastko", ice: "Lody", reg: "Regionalnie" },
      do: "Dodaj do planu",
      jest: "Jest w planie",
      by: "Byliśmy tu",
      pr: "Prowadź",
      wi: "Pokaż więcej",
      nm: "Więcej na mapie okolicy",
      nic: "Tu nie znamy jeszcze takich miejsc.",
      od: (n) => "Najpierw najciekawsze. Odległość od: ".concat(n),
      wsz: "Pokaż wszystkie miejsca",
      mn: "Pokaż mniej"
    },
    {
      q: "Which way today?",
      s: "Tap a side and the needle will point to it.",
      f: { o: ["Discover", "Map, monuments, views"], r: ["Move", "Day plan and routes"], w: ["Rest", "Places to stay, forests, parks, water"], z: ["Taste", "Local dishes"], p: ["PNW Passport", "Where you have been: stamps and postmarks"], k: ["Album", "What you collect: figures and keepsakes"], dok: "Recipe for Adventure. Back to the main page", info: ["About the app"], f: ["Films"], sp: ["Community"] },
      wkr: "Not available here yet. Coming soon",
      wks: "soon",
      fi: ["See what the app can do", "Short films"],
      lt: ["Draw your own route", "A few places close to you"],
      gt: ["Pick one of our routes", "Tips, step by step"],
      leg: "Places to see and a legend",
      bez: "Places to see",
      wr: "Compass",
      g: { ok: "Around", zb: "Sights", hi: "History", le: "Legends", ku: "Culture", sz: "Art", ci: "Fun facts", re: "Relax", zw: "With a pet", ro: "From the farm", dr: "For the road", pl: "My plan", tr: "Routes", sp: "Sport", wy: "Challenges", ak: "Activities", ry: "Compete", do: "Getting there", zi: "Green places", wo: "Water", nl: "Places to stay", pt: "Local flavours", gd: "Where to eat", we: "Events", zy: "Customs" },
      t: { spo: "Sport", lgd: "Legends", fig: "Figures", mur: "Murals", wie: "Poems", ksi: "Books", wrs: "Workshops", fes: "Events", zwy: "Customs", muy: "Music", wyzw: "Challenges", liga: "League", cie: "Fun facts", rel: "Relax", zwi: "With a pet", bas: "Pools and water parks", rol: "From the farm", dro: "For the road", doj: "Getting there", kra: "Regions", mapa: "Map", lis: "All", pas: "Stamps and challenges", pam: "Keepsakes", op: "Stories", atr: "Attractions", szl: "Walks and trails", glo: "Choose together", was: "Just us two", stu: "For students", jed: "Restaurants and local food", kul: "Culture", imp: "Yearly events", dz: "Districts", kos: "Church services", zam: "Castles and ruins", pal: "Palaces and manors", sak: "Sacred heritage", wid: "Viewpoints", plan: "Day plan", ter: "Right now", got: "Ready routes", wyt: "Choose a route", los: "Draw a route", ruch: "Active", pot: "Dishes", lok: "Where to eat", noc: "Places to stay", las: "Forests", park: "Parks", ogr: "Gardens", rek: "Recreation areas", wod: "Lakes and beaches", rez: "Nature reserves", ziel: "Our picks, described" },
      ps: ["Around me", "Lublin region", "Poland"],
      dk: { ro: "Quiet gardens", rr: "Picnic spots", e: "Graduation towers", s: "Salt caves and saunas", w: "Dog parks", z: "Pet shops", t: "Markets", g: "Straight from the farm", v: "Drinking water", q: "Water parks", dw: "Bakeries and cakes", bw: "Pools" },
      dz: { ro: ["Some gardens close for winter or need a ticket.", "Sit on a bench and count the birds you can hear."], rr: ["Bring a blanket and a drink. You need nothing more.", "Lie down on the grass and name three clouds."], e: ["Sit close and breathe calmly. Some salt towers are off in winter.", "Close your eyes for a minute. What can you hear and smell?"], s: ["Call ahead and ask about free places and the age of children.", "Put your phones away for a whole hour."], w: ["Go in calmly and close the gate behind you. Bring water and bags.", "Guess the name of a dog you meet."], z: ["Food, a lead or a bowl, when something was left at home.", "Pick one treat for your pet for the road."], t: ["Mornings are the busiest. Check the market days before you go.", "Buy one thing that grew closest to here."], g: ["These are farms and small shops. Call before you set off.", "Ask how it is made."], v: ["Points from an open map. Many are turned off in winter.", "Refill your bottles instead of buying new ones."], q: ["Check the opening hours and tickets before you go.", "Who can think of the best name for a slide?"], dw: ["Mornings have the best choice. For the road, pick something that does not crumble.", "Buy one thing none of you knows."], bw: ["Check the opening hours and tickets before you go.", "Swim one length together."] },
      no: { h: "Hotels", s: "Hostels and shelters", p: "Guest houses and rooms", m: "Apartments", d: "Cabins", a: "Farm stays", o: "Holiday centres", k: "Campsites", n: "Tent fields" },
      nos: "Places to stay in the area, nearest to the centre first. The list comes from an open map and we have not checked every place, so call before you travel.",
      nok: "Campsites, tent fields and cabins are often open only in summer.",
      msz: "Times of church services",
      str: "Website",
      ko: { m: "Museums", w: "Exhibitions and art", k: "Cinemas", t: "Theatre and music" },
      kos: "Nearest to the centre first. The list comes from an open map, so check hours and tickets on the venue’s website.",
      kz: { m: ["In many museums permanent exhibitions are free on one day of the week.", "Everyone picks one thing they would take home and says why."], w: ["You do not have to understand art. Looking is enough.", "Stand in front of one picture for a whole minute. Who notices the most details?"], k: ["Small cinemas often show films the big ones do not.", "After the film everyone makes up a different ending."], t: ["Check the minimum age for the show. Family tickets go fast.", "On the way home act out one scene your own way."] },
      kr: { m: "Website and exhibitions", w: "Website and exhibitions", k: "What’s on", t: "What’s on" },
      zad: "Your task:",
      sk: "Compose your own trip: add whatever you feel like to the plan.",
      wp: (n) => "In the plan: ".concat(n, ". See the plan"),
      poz: (o, k) => k ? "Added, but the day is getting long: back at ".concat(k, ".") : o ? "Added at ".concat(o, ".") : "Added to the plan.",
      nz: "It did not fit into the plan for this day.",
      sp: "We sleep here",
      sj: "✓ Sleeping here",
      spi: (n) => "Your day starts and ends here: ".concat(n, ". The plan has been rebuilt."),
      spn: "Back to the usual starting point.",
      spt: "Tap “We sleep here” and the day plan will start and end at your lodging. Its name stays on your phone and is not included in the plan link.",
      zs: "Nearest to the centre first. The list comes from an open map and we have not been everywhere. Check that the place is open before you go.",
      zb: { z: ["Castles and ruins are best enjoyed slowly. Do not climb the walls, they may crumble.", "Where would the guards stand? Show the best lookout spot."], p: ["Some palaces can only be seen from outside. Check before you go.", "Make up a story about who lived behind the window you like best."], s: ["These are monuments and working temples of different faiths. Please do not tour during services.", "Find the oldest detail: a date, an inscription or a carving."], w: ["The light is best just after sunrise and before sunset.", "Everyone points to one thing on the horizon and the others guess what it is."] },
      zo: { l: ["A forest smells strongest after rain. Stay on the paths and take your litter home.", "Stand in silence for a minute. How many different sounds can you hear?"], p: ["Mornings and early evenings are the calmest.", "Find the thickest tree and see how many people it takes to hug it."], o: ["Some gardens close for the winter or charge for entry.", "Everyone picks one plant and gives it a new name."], r: ["Bring a blanket and something to drink. That is all you need.", "Lie on the grass and name three clouds."], w: ["Swim only at guarded beaches with a lifeguard. Never walk on the ice in winter.", "Who can find the stone most like a heart?"], z: ["In a reserve keep to the trail and pick nothing.", "Look out for animal tracks. How many kinds can you find?"] },
      jo: { r: "Restaurants", k: "Cafés", c: "Inns", p: "Pierogi", m: "Milk bars and home cooking", l: "Ice cream", w: "Cakes and bakeries" },
      js: "Nearest to the centre first. The list comes from an open map and is not a ranking. Check hours and allergens at the venue.",
      jz: { r: ["The map shows places, not quality. Check the menu and hours before you go.", "Everyone picks a dish for somebody else."], k: ["In small towns some cafés close on Mondays.", "Ask which cake was baked this morning."], c: ["Ask what comes from this area, not only what is on the menu.", "Guess by smell what is cooking."], p: ["A good sign: pierogi made on the spot.", "Everyone orders a different filling and shares."], m: ["Simple home-style food. Many milk bars close in the afternoon.", "Find a dish your grandmother used to eat."], l: ["Some ice cream shops close for the winter.", "Close your eyes and guess the flavour."], w: ["The choice is best in the morning.", "Buy one thing none of you knows."] },
      ao: { l: "Ice skating", n: "Ski slopes", s: "Sledging", b: "Cross-country", g: "Karts and quads", p: "Ropes and climbing", z: "Jumping, bowling, play", r: "Skating and boards", q: "Water parks", w: "Pools", j: "Kayaks and wake", k: "Horses" },
      as: "Nearest to the centre first. The list comes from an open map, so check hours, prices and age limits before you go.",
      az: { l: ["Most ice rinks open only in winter.", "Do one full lap holding hands."], n: ["Slopes need snow or frost. Check that the lift is running before you set off.", "Count how many turns fit into one run."], s: ["These hills come from the map and have no staff. Check there is no road, tree or water at the bottom.", "Whose sledge goes furthest without a push?"], b: ["Trails depend on snow. Ask about tracks and ski hire before you go.", "Stop in the forest for a minute of silence. What can you hear?"], g: ["Ask about the minimum age and height.", "Everyone guesses their time before the start. Who gets closest?"], p: ["Outdoor rope parks usually open from spring to autumn.", "Let a child choose the route for a grown-up."], z: ["Bring grip socks for trampolines. Paintball and laser tag have age limits.", "Invent a family cheer for a good throw."], r: ["Always wear a helmet and pads, grown-ups too.", "Teach each other one new thing."], q: ["Check the minimum height for the slides. Some places open only in summer.", "Everyone picks a slide for somebody else."], w: ["Check that the pool is not closed for maintenance.", "Who can float on their back like a leaf the longest?"], j: ["Only in season and when the water level is right. A life jacket for everyone.", "Count the birds you see from the water."], k: ["Call ahead to book. Do not feed the horses without asking.", "Find out the horse’s name and what it likes."] },
      c: { a: "All", kids: "With kids", old: "Historic", muz: "Museums", view: "Views", tech: "Science and tech", wat: "By the water", og: "Gardens", par: "Parks", plac: "Playgrounds", ob: "A meal", kaw: "Coffee and cake", ice: "Ice cream", reg: "Regional" },
      do: "Add to plan",
      jest: "In your plan",
      by: "We were here",
      pr: "Directions",
      wi: "Show more",
      nm: "More on the area map",
      nic: "We don’t know any such places here yet.",
      od: (n) => "The most interesting first. Distance from: ".concat(n),
      wsz: "Show all places",
      mn: "Show less"
    }
  ];
  const IK = KAFLE.ik;
  const KO = { o: "#1f5fa8", r: "#c42a27", w: "#23783b", z: "#f6c21c" };
  const CZ = { dom: ["dom"], "o/mapa": ["kwe", "oko"], "o/lis": ["kwe", "lis"], "o/op": ["opo"], "o/lgd": ["lis"], "o/cie": ["opo"], "o/str": ["lis"], "w/str": ["lis"], "z/str": ["lis"], "w/rel": ["lis"], "w/zwi": ["lis"], "w/bas": ["lis"], "z/rol": ["lis"], "z/dro": ["lis"], "z/fes": ["lis"], "z/zwy": ["lis"], "o/kul": ["lis"], "o/imp": ["lis"], "o/mur": ["lis"], "o/wie": ["lis"], "o/ksi": ["lis"], "o/wrs": ["lis"], "o/muy": ["lis"], "r/atr": ["lis"], "r/szl": ["lis"], "r/los": ["lis"], "r/wyt": ["lis"], "r/glo": ["lis"], "r/was": ["lis"], "r/stu": ["lis"], "o/dz": ["dzi"], "o/kos": ["kos"], "o/kra": ["lis"], "r/doj": ["lis"], "r/spo": ["lis"], "r/str": ["lis"], "r/wyzw": ["wyz"], "r/liga": ["lig"], "o/zam": ["lis"], "o/pal": ["lis"], "o/sak": ["lis"], "o/wid": ["lis"], "r/plan": ["lin", "setup", "main", "more"], "r/ter": ["ter"], "r/got": ["setup"], "r/ruch": ["lis"], "w/ziel": ["lis"], "w/las": ["lis"], "w/park": ["lis"], "w/ogr": ["lis"], "w/rek": ["lis"], "w/wod": ["lis"], "w/rez": ["lis"], "w/noc": ["lis"], "z/pot": ["smaki"], "z/lok": ["lis"], "z/jed": ["lis"], "p/pas/oko": ["kolk"], "p/pas/lub": ["kolk"], "p/pas/pol": ["tra", "tusz", "pas0"], "k/fig": ["figu"], "k/pam": ["pam", "my"], info: ["skad", "ins", "kop", "stopka"], f: ["lis"], sp: ["lis"] };
  const W = {};
  ["dom", "kwe", "oko", "lis", "opo", "dzi", "kos", "lin", "setup", "more", "ter", "smaki", "pas0", "kolk", "figu", "tra", "tusz", "wyz", "lig", "pam", "my", "skad", "ins", "kop"].forEach((i) => {
    const e = $(i);
    if (e) W[i] = e;
  });
  W.main = document.querySelector("main");
  W.stopka = document.querySelector("footer");
  let f = "dom", t = "", ile = 6, cz = "a", ng = "", km = "";
  const DRZ = { r: [["pl", ["plan", "ter", "glo", "was", "stu"]], ["sp", ["spo"]], ["tr", ["got", "wyt", "los", "szl"]], ["ak", ["ruch", "atr"]], ["ry", ["liga"]], ["wy", ["wyzw"]], ["do", ["doj"]]], o: [["ok", ["mapa", "lis", "dz", "kra"]], ["zb", ["zam", "pal", "sak", "wid", "kos"]], ["hi", ["op"]], ["le", ["lgd"]], ["ku", ["kul", "imp"]], ["sz", ["mur", "wie", "ksi", "wrs", "muy"]], ["ci", ["cie"]]], z: [["gd", ["lok", "jed"]], ["pt", ["pot"]], ["ro", ["rol"]], ["dr", ["dro"]], ["zy", ["zwy"]], ["we", ["fes"]]], w: [["nl", ["noc"]], ["re", ["rel"]], ["zi", ["las", "park", "ogr", "rez", "rek", "ziel"]], ["wo", ["wod", "bas"]], ["zw", ["zwi"]]] };
  const SZ = ["mur", "wie", "ksi", "wrs", "muy"], pier = (g) => g[0] === "sz" ? g[1].filter(SZTUKA.tu)[0] || g[1][0] : g[1][0];
  const gal = (f2, z2) => (DRZ[f2] || []).map((g) => [g[0], g[1].filter((x) => z2.indexOf(x) >= 0)]).filter((g) => g[1].length);
  const mapa = () => Object.keys(P.OM).some((k) => P.OM[k] === P.S().miasto);
  const BT = { zam: "z", pal: "p", sak: "s", wid: "w" }, BW = { z: /zamek|zamku|zamczysk|ruiny|baszt|barbakan|twierdz|fort |fort$|mury obron|grodzisk/i, p: /pałac|dwór|dworek|ratusz/i, s: /katedr|bazylik|klasztor|cerkiew|synagog|sanktuari|kościół|kaplic|opactw|meczet/i };
  const zab = (c, g) => {
    const C = P.C(), ko = Math.cos(C.lat * Math.PI / 180), L = Object.keys(C.miejsca).filter((i) => {
      const q = C.miejsca[i];
      return q.k !== "z" && !q.mapa && !q.kosc && !q.dod && C.P[q.pt || i] && (g === "w" ? (q.g || []).indexOf("view") >= 0 : g === "s" ? (q.g || []).indexOf("temple") >= 0 || BW.s.test(q.n[0]) : BW[g].test(q.n[0]));
    }).map((i) => {
      const q = C.miejsca[i], a = C.P[q.pt || i];
      return [q.n[en()], q.d[en()], C.baza[0] + a[0] / 1e5, C.baza[1] + a[1] / 1e5, q.u || "", i];
    });
    ((window.ZABYTKI && ZABYTKI[c] || {})[g] || []).forEach((w) => {
      if (!L.some((x) => x[5] && Math.hypot((x[2] - w[2]) * ko, x[3] - w[3]) * 111.3 < 0.07)) L.push(w);
    });
    return L;
  };
  const DZ = { rel: ["e", "s", "o", "r"], zwi: ["w", "z"], rol: ["t", "g"], dro: ["w", "v"], bas: ["w", "q"] };
  const dzi = (k) => {
    const c = P.S().miasto, o = {}, B2 = (window.DZIALY || {})[c] || {}, z2 = (D, p, g) => ((D || {})[g] || []).map((w) => w[5] ? w : [w[0], w[1], w[2], w[3], w[4] || "", "@x/" + c + "/" + p + g + "/" + w[0]]);
    DZ[k].forEach((g) => {
      const L = k === "dro" && g === "w" ? z2((window.JEDZENIE || {})[c], "j", "w") : k === "bas" ? window.ATRAKCJE && ATRAKCJE[c] ? z2(atra(c), "a", g) : [] : k === "rel" && (g === "o" || g === "r") ? z2((window.ZIELEN || {})[c], "l", g) : z2(B2, "d", g);
      if (L.length) o[g] = L;
    });
    if (k === "rel" && !Object.keys(o).length) {
      const L = z2((window.ZIELEN || {})[c], "l", "p");
      if (L.length) o.r = L;
    }
    return Object.keys(o).length ? o : 0;
  };
  const ZT = { las: "l", park: "p", ogr: "o", rek: "r", wod: "w", rez: "z" };
  const imps = () => {
    const C = P.C(), k = Math.cos(C.lat * Math.PI / 180);
    return (window.IMPREZY || []).map((w) => [Math.hypot((w[3] - C.lon) * k, w[4] - C.lat) * 111.3, w]).filter((x) => x[0] < 50);
  };
  const zakl = (x) => {
    const c = P.S().miasto, z2 = (window.DZIEL || {})[c] || (typeof DZIEL !== "undefined" ? DZIEL[c] : 0);
    return x === "o" ? ["str", mapa() && "mapa", "lis"].concat(Object.keys(BT).filter((k) => zab(c, BT[k]).length), [window.OPOW && OPOW[c] && "op", LEGENDY.jest() && "lgd", window.OPOW && OPOW[c] && "cie", window.KULTURA && KULTURA[c] && "kul", imps().length && "imp"], SZ.filter((x2) => SZTUKA.jest(x2)), [z2 && z2.d.length && "dz", KRAINY.miasta.indexOf(c) >= 0 && "kra", t === "kos" && "kos"]).filter(Boolean) : x === "p" ? ["pas"] : x === "k" ? ["fig", "pam"] : x === "r" ? ["str", "plan", SPORT.jest() && "spo", "los", P.S().who === "duo" && "was", P.S().who === "stud" && "stu", "glo", "ter", PRZEPISY.some((r) => r.m === c) && "got", PRZEPISY.some((r) => r.m === c) && "wyt", "szl", window.ATRAKCJE && ATRAKCJE[c] && "atr", "ruch", "wyzw", "liga", "doj"].filter(Boolean) : x === "w" ? ["str", dzi("rel") && "rel", window.NOCLEGI && NOCLEGI[c] && "noc", dzi("bas") && "bas", dzi("zwi") && "zwi"].concat(Object.keys(ZT).filter((k) => window.ZIELEN && ZIELEN[c] && ZIELEN[c][ZT[k]]), "ziel").filter(Boolean) : x === "z" ? ["str", "lok", window.JEDZENIE && JEDZENIE[c] && "jed", "pot", dzi("rol") && "rol", dzi("dro") && "dro", ZWYCZAJE.jest() && "zwy", FETY.jest() && "fes"].filter(Boolean) : [];
  };
  const PYT = { r: ["Dokąd i czym?", "Where to, and how?"] }, KAF = { pl: '<path d="M5 4h14v16H5zM8 2v4M16 2v4M5 9h14M8.500 13.500l2.500 2.500 4.500-4.500"/>', tr: IK.r, sn: '<path d="M12 2.500v19M3.800 7.250l16.400 9.500M3.800 16.750l16.400-9.500M9.500 3.800L12 6.300l2.500-2.500M9.500 20.200L12 17.700l2.500 2.500"/>', ak: '<circle cx="6" cy="17" r="3.500"/><circle cx="18" cy="17" r="3.500"/><path d="M6 17l3.500-8H15l3 8M9.500 9l3.500 8 3-6M8 6.500h3M15 9l-1-3h2.500"/>', sp: SPORT.ikona, le: LEGENDY.ikona, wy: '<path d="M2.500 20l6.500-9 4 5.500 2.500-3 6 6.500zM9 11V3.500l5.500 2.200L9 8"/>', ry: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.300 5M17 6h3c0 3-1 5-3.300 5M12 14v4M8 20h8"/>', do: '<path d="M5 5h14v11H5zM5 11h14M8 16v3M16 16v3M8 13.500h.1M16 13.500h.1"/>' };
  const ikona = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'.concat(d, "</svg>");
  const slad = (r) => {
    const C = P.C(), k = Math.cos(C.lat * Math.PI / 180), wsp = (i) => {
      const m = /^@p\/[^/]*\/([\d.]+)\/([\d.]+)/.exec(i);
      if (m) return [m[2] * k, -m[1]];
      const q = C.miejsca[i], a = C.P[q && q.pt || i];
      return a ? [(C.baza[0] + a[0] / 1e5) * k, -(C.baza[1] + a[1] / 1e5)] : 0;
    }, L = [r.start].concat(r.p.map((x) => x[0])).map(wsp).filter(Boolean);
    if (L.length < 3) return "";
    const X = L.map((a) => a[0]), Y = L.map((a) => a[1]), x0 = Math.min(...X), y0 = Math.min(...Y), w = Math.max(...X) - x0, h = Math.max(...Y) - y0, z2 = 84 / Math.max(w, h, 1e-6), dx = (108 - w * z2) / 2, dy = (108 - h * z2) / 2, Q = L.map((a) => [((a[0] - x0) * z2 + dx).toFixed(1), ((a[1] - y0) * z2 + dy).toFixed(1)]), pr = L.length > 9 ? 3.4 : 5;
    return '<svg class="sld" viewBox="0 0 108 108" aria-hidden="true"><rect width="108" height="108" rx="18" fill="#dfe9d5"/><path d="M'.concat(Q.map((a) => a.join(" ")).join("L"), '" fill="none" stroke="#c42a27" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 5.500"/>').concat(Q.slice(1).map((a) => '<circle cx="'.concat(a[0], '" cy="').concat(a[1], '" r="').concat(pr, '" fill="#1f5fa8" stroke="#fff" stroke-width="1.300"/>')).join(""), '<circle cx="').concat(Q[0][0], '" cy="').concat(Q[0][1], '" r="5" fill="#17402f" stroke="#fff" stroke-width="1.500"/></svg>');
  };
  Object.assign(KAF, { sz: '<path d="M12 3.500a8.500 8.500 0 1 0 0 17c1.700 0 2.200-1 1.800-2.300-.5-1.600.4-2.700 2-2.700h2c1.700 0 2.700-1 2.700-2.900C20.500 7.500 16.700 3.500 12 3.500zM8 12h.1M10 8h.1M14.500 8h.1"/>', ok: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>', zb: '<path d="M4 20h16M6 20V9l6-5 6 5v11M10 20v-6h4v6"/>', hi: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 8.500h6M9 12.500h6"/>', ku: '<path d="M4 5h16v8a8 7 0 0 1-16 0zM8 9h2M14 9h2M9 13.500q3 2.200 6 0"/>', ci: '<path d="M9 18h6M10 21h4M8.500 15.500a6.500 6.500 0 1 1 7 0z"/>', gd: '<path d="M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 3v18M17 3c-2 3-2 7 0 8v10"/>', pt: '<path d="M4 11h16c0 5-3 8-8 8s-8-3-8-8zM9 7.500c-1-1.800 1-1.800 0-3.800M14 7.500c-1-1.800 1-1.800 0-3.800"/>', ro: '<path d="M12 21V9M12 9c-5 0-6-3-6-6 4 0 6 2 6 6zM12 14c5 0 6-3 6-6-4 0-6 2-6 6z"/>', zy: '<path d="M12 21V8M12 8c-2-1-2-4 0-5 2 1 2 4 0 5zM12 13c-3 0-4-2-4-4 2 0 4 1 4 4zM12 13c3 0 4-2 4-4-2 0-4 1-4 4zM12 18c-3 0-4-2-4-4 2 0 4 1 4 4zM12 18c3 0 4-2 4-4-2 0-4 1-4 4z"/>', we: '<path d="M5 5.500h14v14H5zM5 10h14M9 3.500v4M15 3.500v4M12 12.300l.9 1.700 1.900.300-1.400 1.300.300 1.900-1.700-.9-1.700.9.300-1.900-1.400-1.300 1.900-.300z"/>', dr: '<path d="M6 9h12l-1 11H7zM9 9V6a3 3 0 0 1 6 0v3"/>', re: '<path d="M4 18h16M5 14h10l4-6M7 14v4M15 14v4"/>', zi: '<path d="M12 21v-6M12 3l5 7h-3l4 5H6l4-5H7z"/>', wo: '<path d="M3 8q3-3 6 0t6 0t6 0M3 13q3-3 6 0t6 0t6 0M3 18q3-3 6 0t6 0t6 0"/>', nl: '<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-8v6M6.500 12a1.500 1.500 0 1 0 0-.1"/>', zw: '<path d="M12 12c-3 0-5 3-5 5s2 2 5 2 5 0 5-2-2-5-5-5zM5.800 11.500v-1.200M18.200 11.500v-1.200M9.500 7.500V6M14.500 7.500V6"/>', lo: '<rect x="4.500" y="4.500" width="15" height="15" rx="3.500"/><path d="M9 9h.1M15 9h.1M12 12h.1M9 15h.1M15 15h.1" stroke-width="2.600"/>' });
  Object.assign(PYT, { o: ["Co tu jest ciekawego?", "What is interesting here?"], z: ["Na co masz ochotę?", "What do you fancy?"], w: ["Gdzie złapać oddech?", "Where to catch your breath?"] });
  const RM = { warszawa: 13, krakow: 10, wroclaw: 10, lodz: 10, poznan: 10, gdansk: 10, szczecin: 10, lublin: 7, bydgoszcz: 8, bialystok: 6, rzeszow: 6, kielce: 6, torun: 6, olsztyn: 6, katowice: 5 }, prom = () => RM[P.S().miasto] || 4, tuL = (L, km2) => {
    const A = L.slice().sort((a, b) => km2(a) - km2(b)), r = prom(), T2 = A.filter((x) => km2(x) <= r);
    return T2.length ? T2 : A.slice(0, 1);
  };
  window.PROMIEN = prom;
  SZTUKA.pokaz = (n) => {
    if (ile < n) ile = n;
    lista();
  };
  const PROP = () => {
    const l = T[en()], n = en(), C = P.C(), c = P.S().miasto, z2 = zakl(f), ma1 = (x) => z2.indexOf(x) >= 0, d = /* @__PURE__ */ new Date(), D = Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5), w1 = (L, q) => L.length ? L[(D + (q || 0)) % L.length] : 0, kos = Math.cos(C.lat * Math.PI / 180), km2 = (w) => Math.hypot((w[2] - C.lon) * kos, w[3] - C.lat) * 111.3, kt = (x) => (x < 1 ? Math.round(x * 20) * 50 + " m" : (x < 10 ? x.toFixed(1).replace(".", n ? "." : ",") : Math.round(x)) + " km") + (n ? " from the centre" : " od centrum"), bl = (L, m2) => tuL(L || [], km2).slice(0, m2 || 4), op = (w) => [w[1] && w[1] !== C.nazwa[0] && w[0].slice(-w[1].length) !== w[1] ? esc(w[1]) : "", kt(km2(w))].filter(Boolean).join(", "), B2 = [], dod = (x) => {
      if (x) B2.push(x);
    }, m = d.getMonth() + 1, lato = m > 4 && m < 10;
    if (f === "r") {
      const ZI = (window.ATRAKCJE || {})[c] || {}, zm = m < 4 || m > 11 ? ["n", "s", "l", "b"].map((g) => [g, bl(ZI[g], 1)[0]]).filter((x) => x[1]).slice(0, 2) : [];
      const R1 = PRZEPISY.filter((x) => x.m === c && !WYBOR.zi(x)), RZ = WYBOR.zima() ? PRZEPISY.filter((x) => x.m === c && WYBOR.zi(x)) : [], a = w1(RZ) || w1(R1), b = RZ.length ? w1(R1) : R1.length > 1 ? w1(R1, 1) : 0;
      if (a) dod({ e: n ? "Today’s pick" : "Dziś polecamy", n: esc(a.n[n]), p: esc(a.s[n]), g: n ? "See the route" : "Zobacz trasę", a: 'data-kr1="'.concat(a.id, '"'), o: slad(a), i: "tr" });
      if (b) dod({ e: n ? "Another idea" : "Albo tak", n: esc(b.n[n]), p: esc(b.s[n]), a: 'data-kr1="'.concat(b.id, '"'), i: "tr" });
      zm.forEach((x) => dod({ e: l.ao[x[0]], n: esc(x[1][0]), p: op(x[1]), a: 'data-kt="atr" data-kn="'.concat(x[0], '"'), i: "sn" }));
      dod({ e: n ? "No plan yet?" : "Nie macie planu?", n: l.lt[0], p: l.lt[1], g: n ? "Draw" : "Losuj", a: 'data-kt="los"', i: "lo" });
      const sk = w1(SPORT.tu(), 1);
      if (sk) dod({ e: n ? "A local club" : "Klub stąd", n: esc(sk.n), p: esc(SPORT.opis(sk)), a: 'data-kt="spo"', i: "sp" });
      dod({ e: l.g.wy, n: n ? "Challenges of the season" : "Wyzwania sezonu", p: n ? "Three tasks give you a colourful stamp" : "Trzy zadania i kolorowa pieczątka jest Wasza", a: 'data-kt="wyzw"', i: "wy" });
    }
    if (f === "o") {
      const G = (n2) => "https://www.google.com/maps/dir/?api=1&destination=".concat(n2), r = prom(), K = window.KOLEK ? KOLEK.perly(C.lat, C.lon, 18) : [], Kt = K.filter((q2) => q2[2] <= r), wl = (i2) => {
        const a = C.P[C.miejsca[i2].pt || i2];
        return km2([0, 0, C.baza[0] + a[0] / 1e5, C.baza[1] + a[1] / 1e5]);
      }, Lw = Object.keys(C.miejsca).filter((i2) => {
        const x = C.miejsca[i2];
        return x.k === "o" && x.pr === 3 && !x.kosc && !x.mapa && !x.dod && (x.g || []).length && x.d[0] && C.P[x.pt || i2];
      }), Lt = Lw.filter((i2) => wl(i2) <= r), bK = K.slice().sort((a, b) => a[2] - b[2])[0], bL = Lw.slice().sort((a, b) => wl(a) - wl(b))[0], q = Kt.length ? w1(Kt) : Lt.length ? 0 : bK && (!bL || bK[2] <= wl(bL)) ? bK : 0, i = q ? 0 : Lt.length ? w1(Lt) : bL, e = Kt.length || Lt.length ? n ? "Worth seeing" : "Warto zobaczyć" : n ? "Closest to here" : "Najbliżej stąd", dal = (x) => x > r ? " ".concat(kt(x), ".") : "";
      if (q) dod({ e, n: esc(q[1][1]), p: esc(q[1][4][n]) + dal(q[2]), o: '<span class="kpr" aria-hidden="true">'.concat(KOLEK.svg(q[0], 2), "</span>"), u: G(q[1][3].toFixed(5) + "," + q[1][2].toFixed(5)), i: "zb", a: 'data-kt="lis"', g: n ? "More places" : "Więcej miejsc" });
      else if (i) {
        const x = C.miejsca[i], a = C.P[x.pt || i];
        dod({ e, n: esc(x.n[n]), p: esc(x.d[n]) + dal(wl(i)), u: G((C.baza[1] + a[1] / 1e5).toFixed(5) + "," + (C.baza[0] + a[0] / 1e5).toFixed(5)), i: "zb", a: 'data-kt="lis"', g: n ? "More places" : "Więcej miejsc" });
      }
      const o = (window.OPOW || {})[c];
      if (o) {
        if (o.p) dod({ e: n ? "A local tale" : "Podanie", n: esc(o.p[0][n]), p: n ? "A short story to read on the way" : "Krótka opowieść na drogę", a: 'data-kt="op"', i: "hi" });
        dod({ e: n ? "A question for you" : "Pytanie dla Was", n: esc(o.q[n][0]), p: n ? "The answer is in Fun facts" : "Odpowiedź jest w Ciekawostkach", a: 'data-kt="cie"', i: "ci" });
      }
      const lg = w1(LEGENDY.tu(), 1);
      if (lg) dod({ e: n ? "A legend from here" : "Legenda stąd", n: esc(lg.n[n]), p: LEGENDY.opis(lg), a: 'data-kt="lgd"', i: "le" });
      const M = ma1("kul") ? w1(bl(KULTURA[c].m, 5)) : 0;
      if (M) dod({ e: n ? "A museum" : "Muzeum", n: esc(M[0]), p: op(M), a: 'data-kt="kul"', i: "ku" });
      const mw = ma1("mur") ? w1(SZTUKA.tuL("mur"), 2) : 0;
      if (mw) dod({ e: n ? "A mural" : "Mural", n: esc(mw[0]), p: op([mw[0], n && mw[2] || mw[1], mw[3], mw[4]]).replace(/\., /, ". "), a: 'data-kt="mur"', i: "sz" });
    }
    if (f === "z") {
      const K = Object.keys(SMAKI[c] || {}).filter((k2) => {
        const p2 = POTRAWY[k2];
        return p2 && !p2.dor && (!p2.sez || p2.sez.indexOf(m) >= 0);
      }), k = w1(K), p = POTRAWY[k], J = (window.JEDZENIE || {})[c] || {}, tu = (L) => L.length && km2(L[0]) <= prom(), rs = bl(J.r || [], 5), sw = ((L) => tu(rs) && !tu(L) ? [] : L)(bl((J.c || []).concat(J.p || [], J.m || []), 5)), a = w1(sw.length ? sw : rs), kw = w1(bl(J.k || [], 5)), ro = dzi("rol"), rw = ro && w1(bl(ro.t || ro.g, 3)), b = w1(bl(J.w, 4), 1);
      if (k) dod({ e: n ? "A local taste" : "Lokalny smak", n: esc(p.n[n]), p: esc(p.d[n]), g: n ? "See the dish" : "Zobacz potrawę", a: 'data-kp="'.concat(k, '"'), i: "pt", o: /cebularz/.test(k) ? CEB : "" });
      if (kw && kw !== a) dod({ e: n ? "A café" : "Kawiarnia", n: esc(kw[0]), p: op(kw), a: 'data-kt="jed"', i: "gd" });
      if (a) dod({ e: sw.length ? n ? "Home-style food" : "Swojskie jedzenie" : n ? "A place to eat" : "Restauracja", n: esc(a[0]), p: op(a), a: 'data-kt="jed"', i: "gd" });
      if (rw) dod({ e: ro.t ? n ? "A market" : "Targ" : l.g.ro, n: esc(rw[0]), p: op(rw), a: 'data-kt="rol"', i: "ro" });
      if (b) dod({ e: n ? "Something for the road" : "Coś na drogę", n: esc(b[0]), p: op(b), a: 'data-kt="dro"', i: "dr" });
    }
    if (f === "w") {
      const Z = (window.ZIELEN || {})[c] || {}, g = [["ogr", "o"], ["park", "p"], ["las", "l"], ["rez", "z"]].filter((x2) => Z[x2[1]] && ma1(x2[0])), gt = g.filter((x2) => Z[x2[1]].some((w) => km2(w) <= prom())), x = w1(gt.length ? gt : g), a = x && w1(bl(Z[x[1]], 4)), W2 = Z.w && w1(bl(Z.w, 3)), R = dzi("rel"), S = dzi("zwi"), b = dzi("bas"), r1 = R && w1(bl((R.e || []).concat(R.s || [], R.r || [], R.o || []).filter((w) => !a || w[0] !== a[0]), 3)), s1 = S && S.w && w1(bl(S.w, 3)), b1 = b && w1(bl((b.q || []).concat(b.w || []).filter((w) => lato || !/letni|kąpielisk|odkryt|wrotk/i.test(w[0])), 3));
      if (a) dod({ e: l.t[x[0]], n: esc(a[0]), p: op(a), g: n ? "See more" : "Zobacz więcej", a: 'data-kt="'.concat(x[0], '"'), i: "zi", u: "https://www.google.com/maps/dir/?api=1&destination=".concat(a[3].toFixed(5), ",").concat(a[2].toFixed(5)), o: x[0] === "las" || x[0] === "rez" ? "" : DRZEWO });
      if (r1) dod({ e: l.g.re, n: esc(n ? PONAZ(r1[0]) : r1[0]), p: op(r1), a: 'data-kt="rel"', i: "re" });
      if (W2 && (lato || !b1)) dod({ e: l.g.wo, n: esc(W2[0]), p: op(W2), a: 'data-kt="wod"', i: "wo" });
      else if (b1) dod({ e: l.t.bas, n: esc(b1[0]), p: op(b1), a: 'data-kt="bas"', i: "wo" });
      if (s1) dod({ e: l.g.zw, n: esc(n ? PONAZ(s1[0]) : s1[0]), p: op(s1), a: 'data-kt="zwi"', i: "zw" });
    }
    const NZ = (k) => Object.keys(C.miejsca).filter((i) => {
      const x = C.miejsca[i], g = x.g || [];
      return x.k === k && i[0] !== "@" && !x.kosc && !x.mapa && !x.fix && g.indexOf("pub") < 0 && g.indexOf("temple") < 0 && C.P[x.pt || i] && x.d[0] && !/dworzec|przystanek/i.test(x.n[0]) && !B2.some((b) => b.n === esc(x.n[n]));
    }), jest = () => B2.length > 2, z1 = (e, k, q, a, i) => {
      const L = tuL(NZ(k), (i2) => {
        const a2 = C.P[C.miejsca[i2].pt || i2];
        return km2([0, 0, C.baza[0] + a2[0] / 1e5, C.baza[1] + a2[1] / 1e5]);
      }), j = w1(L, q), x = C.miejsca[j];
      if (j) dod({ e, n: esc(x.n[n]), p: esc(x.d[n]), a: 'data-kt="'.concat(a, '"'), i });
    };
    if (f === "r" && !jest()) dod({ e: n ? "With others" : "W grupie", n: l.t.glo, p: n ? "Vote on where to go" : "Zagłosujcie, dokąd ruszacie", a: 'data-kt="glo"', i: "pl" });
    if (f === "o") {
      if (!jest()) z1(n ? "Nearby" : "W okolicy", "o", 0, "lis", "ok");
      if (!jest()) z1(n ? "Nearby" : "W okolicy", "o", 1, "lis", "ok");
    }
    if (f === "z") {
      for (let q = 0; q < 3 && !jest(); q++) z1(l.g.gd, "z", q, "lok", "gd");
    }
    if (f === "w") {
      const Z = (window.ZIELEN || {})[c] || {};
      [["park", "p"], ["las", "l"], ["wod", "w"], ["rez", "z"], ["ogr", "o"], ["rek", "r"]].forEach(([k, g], q) => {
        if (jest() || !Z[g] || !ma1(k)) return;
        const a = w1(bl(Z[g], 4).filter((x) => !B2.some((b) => b.n === esc(x[0]))), q);
        if (a) dod({ e: l.t[k], n: esc(a[0]), p: op(a), a: 'data-kt="'.concat(k, '"'), i: k === "wod" ? "wo" : "zi" });
      });
      if (!jest() && ma1("noc")) dod({ e: l.g.nl, n: n ? "Where to sleep" : "Gdzie się wyspać", p: n ? "Hotels, rooms and farm stays nearby" : "Hotele, pokoje i agroturystyka w okolicy", a: 'data-kt="noc"', i: "nl" });
    }
    return B2;
  };
  const CEB = '<svg class="kpr" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="60" rx="42" ry="26" fill="#8a4b16"/><ellipse cx="50" cy="55" rx="42" ry="26" fill="#d9913c"/><ellipse cx="50" cy="54" rx="33" ry="19" fill="#f3cf86"/><g fill="none" stroke="#fff6dc" stroke-width="3" stroke-linecap="round"><path d="M30 52q5-7 11 0M46 45q6-6 11 1M60 54q5-7 11 0M40 62q6-6 12 0M55 65q5-5 9-1"/></g><g fill="#2b3346"><circle cx="37" cy="46" r="1.600"/><circle cx="45" cy="54" r="1.600"/><circle cx="56" cy="51" r="1.600"/><circle cx="66" cy="47" r="1.600"/><circle cx="33" cy="59" r="1.600"/><circle cx="50" cy="68" r="1.600"/><circle cx="65" cy="61" r="1.600"/></g></svg>', DRZEWO = '<svg class="kpr" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="88" rx="40" ry="6" fill="#b9cfa8"/><path d="M47 88V55h6v33z" fill="#7a4a24"/><circle cx="50" cy="38" r="25" fill="#23783b"/><circle cx="34" cy="48" r="15" fill="#2f8f49"/><circle cx="66" cy="48" r="15" fill="#1c6331"/><path d="M14 84h22M17 84v-9M33 84v-9M14 75h22" stroke="#7a4a24" stroke-width="3.500" fill="none"/></svg>';
  const START = () => {
    const l = T[en()], n = en(), L = PROP(), x = L[0], kt = "background:".concat(KO[f], ";color:").concat(f === "z" ? "#17301f" : "#fff"), G = gal(f, zakl(f)), ic = (i) => '<i class="kpk" style="'.concat(kt, '" aria-hidden="true">').concat(ikona(KAF[i]), "</i>");
    return '<div class="wrap sta"><div class="kfl'.concat(G.length === 4 ? " k4" : "", '">').concat(G.map((g) => '<button type="button" data-kt="'.concat(pier(g), '"><i style="').concat(kt, '">').concat(ikona(KAF[g[0]]), "</i>").concat(l.g[g[0]], "</button>")).join(""), "</div>").concat(x ? '<div class="kpl"><div><small>'.concat(x.e, "</small><h2>").concat(x.n, "</h2><p>").concat(x.p, '</p><div class="kpb"><button type="button" style="').concat(kt, '" ').concat(x.a, ">").concat(x.g || (n ? "See" : "Zobacz"), "</button>").concat(x.u ? '<div class="kpc"><a target="_blank" rel="noopener" href="'.concat(x.u, '">').concat(l.pr, "</a></div>") : "", "</div></div>").concat(x.o || ic(x.i), "</div>") : "").concat(L.slice(1).map((x2) => '<button type="button" class="kps" '.concat(x2.a, '><i style="').concat(kt, '">').concat(ikona(KAF[x2.i]), "</i><span><small>").concat(x2.e, "</small><b>").concat(x2.n, "</b><em>").concat(x2.p, '</em></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>')).join(""), "</div>");
  };
  const trasa = (k) => {
    idz("r", "got");
    const cel2 = () => {
      const x = document.querySelector('#prz .pc[data-r="'.concat(k, '"]'));
      if (x && t === "got" && document.activeElement !== x) {
        for (let q = x.closest("details"); q; q = q.parentElement.closest("details")) q.open = true;
        x.tabIndex = -1;
        x.focus({ preventScroll: true });
        scrollTo(0, Math.max(0, x.getBoundingClientRect().top + scrollY - 12));
      }
    };
    [60, 300, 600].forEach((m) => setTimeout(cel2, m));
  };
  window.JESTT = (a, b) => zakl(a).indexOf(b) >= 0;
  addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-sk]");
    if (!b) return;
    e.stopPropagation();
    const [a, z2, g, co] = b.dataset.sk.split("|");
    if (z2 === "got" && co) {
      trasa(co);
      return;
    }
    idz(a, z2);
    if (g) ng = g;
    if (co) ile = 999;
    if (g || co) lista();
    if (co) setTimeout(() => {
      const x = [].slice.call(document.querySelectorAll("#lis li")).filter((x2) => x2.querySelector("h3") && x2.querySelector("h3").textContent === co)[0];
      if (x) {
        const r = x.querySelector("[aria-expanded=false][data-ro]");
        if (r) r.click();
        x.tabIndex = -1;
        x.focus({ preventScroll: true });
        scrollTo(0, Math.max(0, x.getBoundingClientRect().top + scrollY - 90));
      }
    }, 120);
  }, true);
  $("lis").addEventListener("click", (e) => {
    const b = e.target.closest("[data-kt],[data-kr1],[data-kp]");
    if (!b) return;
    e.stopPropagation();
    const k = b.dataset.kr1, po = b.dataset.kp;
    if (po) {
      idz("z", "pot");
      setTimeout(() => {
        SMAK(po);
      }, 0);
      return;
    }
    if (!k) {
      idz(f, b.dataset.kt);
      if (b.dataset.kn) {
        ng = b.dataset.kn;
        lista();
      }
      return;
    }
    trasa(k);
  }, true);
  let ps = "pol";
  const dps = () => window.KOLEK && KOLEK.tu() ? "oko" : "pol", cel = (a, b, c) => {
    if (b === "pam" && a !== "k") return ["k", "pam"];
    if (b === "fig") return ["k", "fig"];
    if (a === "wsp" || b === "pas") {
      if (c === "wyz") return ["r", "wyzw"];
      if (c === "lig") return ["r", "liga"];
      return ["p", "pas", c === "tusz" ? "pol" : c];
    }
    return [a, b];
  };
  const uloz = () => {
    if (t === "pas" && ps === "oko" && dps() !== "oko") ps = "pol";
    if (window.KOLEK && (t === "pas" || f === "k")) KOLEK.tryb(ps);
    const k = t === "pas" ? "p/pas/" + ps : t ? f + "/" + t : f, m = CZ[k] || CZ.dom;
    for (const i in W) W[i].classList.toggle("nf", m.indexOf(i) < 0 || i === "kwe" && t === "lis" && mapa());
    {
      const kw = $("kwe"), ol = $("olh"), ls = $("lis");
      if (t === "mapa") {
        if (kw.nextSibling !== ol) ol.parentNode.insertBefore(kw, ol);
      } else if (kw.nextSibling !== ls) ls.parentNode.insertBefore(kw, ls);
    }
    B.dataset.f = f;
    B.dataset.zk = t;
    try {
      sessionStorage.setItem("pnw-filar", f + "/" + t);
    } catch (e) {
    }
  };
  const KAT = { o: 45, r: -45, z: -135, w: 135 };
  let igla = 45, jedzie = 0;
  const strona = (k, o) => {
    const l = T[en()];
    return '<button type="button" class="ko-'.concat(k, '" data-f="').concat(k, '" aria-label="').concat(l.f[k][0], ". ").concat(o || l.f[k][1], '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">').concat(IK[k], "</svg><b>").concat(l.f[k][0], "</b></button>");
  };
  const dom = () => {
    const l = T[en()], C = P.C(), c = P.S().miasto, le = (window.LEGI || []).some((q) => q.m === c);
    const ik = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'.concat(d, "</svg>"), pas = (k, a, i, n, m) => a ? '<button type="button" class="pnw '.concat(k, '" ').concat(a, ">").concat(ik(i)).concat(m ? "<span><b>".concat(n, "</b><small>").concat(m, "</small></span>") : "<b>".concat(n, "</b>"), "</button>") : '<div class="pnw nied">'.concat(ik(i), "<span><b>").concat(n, "</b><small>").concat(l.wkr, "</small></span></div>"), dm = window.PLANM && PLANM.dla(c), cm = B.classList.contains("cie");
    $("dom").innerHTML = '<div class="wrap"><h1><button type="button" class="gdb" data-gdz aria-label="'.concat(esc(C.nazwa[en()]), ". ").concat(GDZIE.t().zm, '">').concat(esc(C.nazwa[en()]), '<svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path fill="#e2433c" d="M12 1.500a7.700 7.700 0 0 0-7.700 7.700c0 5.500 7.700 13.300 7.700 13.300s7.700-7.800 7.700-13.300A7.700 7.700 0 0 0 12 1.500z"/><circle cx="12" cy="9.200" r="3" fill="#fff"/></svg></button></h1><div class="kom">').concat(strona("r")).concat(strona("o", le ? l.leg : mapa() ? "" : l.bez)).concat(strona("z")).concat(strona("w"), '<div class="koi" aria-hidden="true"><svg id="igl" viewBox="-50 -50 100 100" style="transform:rotate(').concat(igla, 'deg)"><path d="M0-37L10 0H-10z" fill="#17402f"/><path d="M0 37L10 0H-10z" fill="#c42a27"/><circle r="4" fill="#fff"/></svg></div></div>').concat(pas("szm", dm ? 'data-szm="'.concat(dm, '"') : mapa() ? 'data-f="mapa"' : "", '<path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.400"/>', en() ? "Map" : "Mapa")).concat(pas("los1", 'data-f="los"', '<circle cx="5" cy="19" r="1.800"/><path d="M6.800 18.600c4-.6 7.200-2 5.600-4.600s-6.800-1.400-6-4.400 6-2.200 9.400-1.400"/><path d="M18 11.500c-.7-1.600-2.800-2.500-2.800-4.900a2.800 2.800 0 0 1 5.600 0c0 2.400-2.100 3.300-2.800 4.900z"/>', l.lt[0])).concat(pas("gt", PRZEPISY.some((r) => r.m === c && r.ok) ? 'data-f="got"' : "", '<path d="M3 6.500l6-2.500 6 2.500 6-2.500v13.500l-6 2.500-6-2.500-6 2.500zM9 4v13.500M15 6.500V20"/>', l.gt[0])).concat(pas("pas", 'data-f="p"', '<rect x="4.500" y="2.500" width="15" height="19" rx="2.200"/><circle cx="12" cy="10.500" r="4.200"/><path d="M12 7.800l.9 2 1.900.7-1.900.8-.9 2-.9-2-1.900-.8 1.900-.7zM9 18h6"/>', l.f.p[0], l.f.p[1])).concat(pas("kla", 'data-f="k"', '<path d="M6.500 3H19v18H6.500A2.500 2.500 0 0 1 4 18.500v-13A2.500 2.500 0 0 1 6.500 3zM8 3v18"/><path d="M11 7h5v4h-5zM11 14h5v3.500h-5z"/>', l.f.k[0], l.f.k[1])).concat(pas("spo", 'data-f="sp"', '<circle cx="9" cy="8" r="3.200"/><path d="M3 19c0-4 2.500-6 6-6s6 2 6 6M15.500 5.200a3 3 0 0 1 0 5.600M17.500 13.500c2.300.8 3.500 2.700 3.500 5.500"/>', l.f.sp[0]), '<div class="mot" role="group" aria-label="').concat(en() ? "Colours" : "Kolory aplikacji", '"><button type="button" data-mot="1" aria-pressed="').concat(cm, '">').concat(en() ? "Dark" : "Ciemny", '</button><button type="button" data-mot="0" aria-pressed="').concat(!cm, '">').concat(en() ? "Light" : "Jasny", '</button></div><div class="dol"><button type="button" data-f="info">').concat(l.f.info[0], '</button><button type="button" id="dzp0" aria-pressed="').concat(DZWIEK.wl(), '">').concat(en() ? "Sounds: " : "Dźwięki: ").concat(DZWIEK.wl() ? en() ? "on" : "włączone" : en() ? "off" : "wyłączone", "</button></div></div>");
  };
  const brak = (f2, z2) => ({ o: ["mapa", "kul"], r: ["got", "atr"], z: ["jed"] }[f2] || []).filter((x) => z2.indexOf(x) < 0);
  const STRZ = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 5.500L4.500 12l6.500 6.500"/></svg>';
  const glowa = () => {
    const sm = t === "muy" ? SZTUKA.osoba(ng) : t === "zwy" ? ZWYCZAJE.nazwa(ng) : t === "pot" && window.SMAKI_NAZWA ? SMAKI_NAZWA(ng) : "", l = T[en()], sw = t === "muy" || t === "zwy" ? l.t[t] : l.g.pt, z2 = zakl(f), br = brak(f, z2), GR = t !== "str" && z2.indexOf("str") >= 0 && z2.length > 1 ? gal(f, z2) : [], GA = GR.filter((g) => g[1].indexOf(t) >= 0)[0];
    $("fil").hidden = f === "dom";
    if (f === "dom") return;
    $("fil").innerHTML = '<div class="wrap"><div class="fir"><div class="fis"><button type="button" id="fiw" class="wst" aria-label="'.concat(en() ? "Back" : "Wróć", ": ").concat(sm ? sw : GR.length ? l.f[f][0] : l.wr, '">').concat(STRZ, '</button><button type="button" id="fik">').concat(sm ? sw : GR.length ? l.f[f][0] : l.wr, "</button></div>").concat(KO[f] ? '<button type="button" id="fig" class="gdb" data-gdz aria-label="'.concat(esc(P.C().nazwa[en()]), ". ").concat(GDZIE.t().zm, '">').concat(GDZIE.pi, "<b>").concat(esc(P.C().nazwa[en()]), "</b>").concat(GDZIE.dz, "</button>") : "", "</div>").concat(t === "str" ? '<p id="fih">'.concat(l.f[f][0], '</p><p class="fiq">').concat(PYT[f][en()], '</p><svg class="fit" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">').concat(IK[f], "</svg></div>") : GR.length ? '<p id="fih">'.concat(sm ? esc(sm) : GA ? l.g[GA[0]] : l.t[t], "</p>").concat(GA && GA[1].length > 1 && !sm ? '<div class="galz">'.concat(GA[1].map((x) => '<button type="button" data-z="'.concat(x, '" aria-pressed="').concat(x === t, '">').concat(l.t[x], "</button>")).join("")).concat(GA[0] === "tr" && br.indexOf("got") >= 0 ? '<span class="nieb">'.concat(l.t.got, "<small>").concat(l.wks, "</small></span>") : "", "</div>") : "", "</div>") : '<p id="fih">'.concat(KO[f] ? '<i style="background:'.concat(KO[f], '"></i>') : "").concat(l.f[f][0], "</p>").concat(z2.length > 1 ? ((G) => G.length ? ((A) => '<div class="sc ga'.concat(G.length > 5 ? " g6" : "", '">').concat(G.map((g) => '<button type="button" data-z="'.concat(g === A ? t : pier(g), '" aria-pressed="').concat(g === A, '">').concat(l.g[g[0]], "</button>")).join("")).concat(br.filter((x) => x !== "got").map((x) => '<span class="nieb">'.concat(l.t[x], "<small>").concat(l.wks, "</small></span>")).join(""), "</div>").concat(A && A[1].length > 1 ? '<div class="galz">'.concat(A[1].map((x) => '<button type="button" data-z="'.concat(x, '" aria-pressed="').concat(x === t, '">').concat(l.t[x], "</button>")).join("")).concat(A[0] === "tr" && br.indexOf("got") >= 0 ? '<span class="nieb">'.concat(l.t.got, "<small>").concat(l.wks, "</small></span>") : "", "</div>") : ""))(G.filter((g) => g[1].indexOf(t) >= 0)[0]) : '<div class="sc">'.concat(z2.map((x) => '<button type="button" data-z="'.concat(x, '" aria-pressed="').concat(x === t, '">').concat(l.t[x], "</button>")).join(""), "</div>"))(gal(f, z2)) : "").concat(t === "pas" ? '<div class="ps">'.concat(["oko", "lub", "pol"].filter((x) => x !== "oko" || dps() === "oko").map((x) => '<button type="button" data-ps="'.concat(x, '" aria-pressed="').concat(x === ps, '">').concat(l.ps[["oko", "lub", "pol"].indexOf(x)], "</button>")).join(""), "</div>") : "", "</div>"));
  };
  const ma = (g) => (q) => (q.g || []).indexOf(g) >= 0, OG = /ogród|ogrody|arboretum|palmiarnia/i, NO = /zoo|jordanow|społeczn/i;
  const FI = { a: () => true, kids: ma("kids"), old: ma("old"), muz: ma("muz"), view: ma("view"), tech: ma("tech"), wat: (q) => ma("water")(q) || ma("pool")(q), plac: (q) => /plac zabaw/i.test(q.n[0] + q.d[0]), og: (q) => OG.test(q.n[0]) && !NO.test(q.n[0]) && !/^plac zabaw/i.test(q.n[0]), par: (q) => ma("green")(q) && !/^plac zabaw/i.test(q.n[0]), ob: (q) => !q.st && !["ice", "cafe", "pub"].some((g) => ma(g)(q)) && !/kopernik/i.test(q.n[0]), kaw: ma("cafe"), ice: ma("ice"), reg: (q) => !!q.lok };
  const FE = { o: ["a", "kids", "old", "muz", "view", "tech"], r: ["a", "kids", "wat", "view"], w: ["a", "par", "og", "plac", "wat"], z: ["a", "ob", "kaw", "ice", "reg", "kids"] };
  const AW = { q: /aquapark|park wodny/i, l: /lodowisk|łyżw/i, n: /narciar|stok /i, s: /saneczk/i, b: /biegówk|narciarstwa biegowego/i, g: /gokart|karting/i, p: /park linow|wspinacz|tyrolk/i, z: /trampolin|kręgi?e?l|sala zabaw|minigolf/i, r: /pumptrack|skatepark|rolkowisk|wrotk/i, w: /basen|pływalni|termy/i, j: /kajak|wakepark|rowery wodne/i, k: /stadnin|jeździeck|konn/i };
  const atra = (c) => {
    const C = P.C(), o = {}, B2 = ATRAKCJE[c] || {}, ko = Math.cos(C.lat * Math.PI / 180);
    for (const g in AW) {
      const L = Object.keys(C.miejsca).filter((i) => {
        const q = C.miejsca[i];
        return q.k !== "z" && !q.mapa && !q.kosc && C.P[q.pt || i] && AW[g].test(q.n[0]);
      }).map((i) => {
        const q = C.miejsca[i], a = C.P[q.pt || i];
        return [q.n[en()], q.d[en()], C.baza[0] + a[0] / 1e5, C.baza[1] + a[1] / 1e5, q.u || "", i];
      });
      (B2[g] || []).forEach((w) => {
        if (!L.some((x) => Math.hypot((x[2] - w[2]) * ko, x[3] - w[3]) * 111.3 < 0.25)) L.push(w);
      });
      if (L.length) o[g] = L;
    }
    return o;
  };
  let kom = "", rot = "", lfo = "";
  const LIF = (g, w, d, n) => {
    const dl = g.length > 5, o = lfo === t;
    return '<div class="lif">'.concat(g.map((x, i) => '<button type="button" data-'.concat(d, '="').concat(x, '" aria-pressed="').concat(x === w, '"').concat(dl && !o && i > 3 && x !== w ? " hidden" : "", ">").concat(n(x), "</button>")).join("")).concat(dl ? '<button type="button" class="lfw" data-lf aria-expanded="'.concat(o, '">').concat(o ? en() ? "Less" : "Zwiń" : en() ? "More" : "Więcej", "</button>") : "", "</div>");
  };
  const LIK = ["M3 11l18-8-8 18-2-8z", "M12 3a9 9 0 1 0 .1 0zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18", "M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12zM12 6.500a2.500 2.500 0 1 0 .1 0z", "M4 5.500h16v15H4zM4 10h16M8 3v4M16 3v4"], svgL = (i) => '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'.concat(LIK[i], '"/></svg>');
  window.LIIKO = svgL;
  const wpl = () => {
    const n = P.plan().length;
    return P.stanP().moj && n ? '<button type="button" data-pl class="nmp">'.concat(T[en()].wp(n), "</button>") : "";
  };
  window.WIERSZ = (o) => {
    const l = T[en()], j = o.k === rot;
    return '<li data-lk="'.concat(esc(o.k), '"').concat(j ? ' class="rzw"' : "", '><div class="lir"><div><h3><button type="button" data-ro aria-expanded="').concat(j, '">').concat(esc(o.n), "</button></h3>").concat(o.p ? "<p>".concat(o.p, "</p>") : "", "</div>").concat(o.d ? "<b>".concat(o.d, "</b>") : "", '</div><div class="lrz">').concat(o.u || "", '<div class="oi">').concat(o.cel === false ? "" : '<a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='.concat(o.q ? encodeURIComponent(o.q) : o.la + "," + o.lo, '">').concat(svgL(0)).concat(l.pr, "</a>")).concat(o.w ? '<a target="_blank" rel="noopener" href="'.concat(esc(o.w), '">').concat(svgL(1)).concat(o.wn || l.str, "</a>") : "").concat(o.ik || "", "</div>").concat(o.g || "").concat(KP(o.k)).concat(j && kom ? '<p id="lim" role="status">'.concat(kom, "</p>").concat(wpl()) : "").concat(o.r || "", "</div></li>");
  };
  const KP = (k) => {
    const c = P.S().miasto, q = P.C().miejsca[k];
    if (!q || k[0] === "@") return "";
    const l = T[en()], n = en(), b = P.Y().byl[c + "/" + k], p = window.KOLEK && KOLEK.dla(c, k);
    return '<button type="button" class="lby" data-b="'.concat(esc(k), '" aria-pressed="').concat(!!b, '">').concat(b ? "✓ " : "").concat(l.by, "</button>").concat(p || b ? '<button type="button" class="nmp" data-pp="'.concat(p ? "oko" : "tusz", '">').concat(p ? b ? n ? "Stamp in PNW Passport" : "Pieczątka w Paszporcie PNW" : n ? "There is a stamp to collect here" : "Tu czeka pieczątka do zdobycia" : n ? "See PNW Passport" : "Zobacz Paszport PNW", "</button>") : "");
  };
  window.ROZWIN = (b) => {
    const li = b.closest("li"), o = li.classList.contains("rzw"), y = li.getBoundingClientRect().top, m = $("lim");
    kom = "";
    if (m) m.textContent = "";
    document.querySelectorAll(".lil>.rzw").forEach((x) => {
      x.classList.remove("rzw", "rza");
      x.querySelector("[data-ro]").setAttribute("aria-expanded", "false");
    });
    rot = o ? "" : li.dataset.lk;
    if (!o) {
      li.classList.add("rzw", "rza");
      b.setAttribute("aria-expanded", "true");
      setTimeout(() => li.classList.remove("rza"), 400);
    }
    scrollBy(0, li.getBoundingClientRect().top - y);
  };
  window.LIKOM = (L, p) => L.indexOf(rot) >= 0 && kom ? "" : '<p id="lim" role="status">'.concat(kom, "</p>").concat(p === void 0 ? wpl() : p);
  const nocl = () => {
    const l = T[en()], n = en(), C = P.C(), ku = t === "kul", at = t === "atr", je = t === "jed", no = t === "noc", dd = DZ[t] && dzi(t), dk = (x) => x === "w" && (t === "dro" || t === "bas") ? t[0] + "w" : t === "rel" && (x === "o" || x === "r") ? "r" + x : x, zl = ZT[t], bz = BT[t], c = P.S().miasto, m = +P.S().date.slice(5, 7), zi = m < 4 || m > 10, N = dd || (at ? atra(c) : (ku ? KULTURA : je ? JEDZENIE : zl ? ZIELEN : bz ? { [c]: { [bz]: zab(c, bz) } } : NOCLEGI)[c]), g = (dd ? DZ[t] : zl || bz ? [zl || bz] : ku ? ["m", "w", "k", "t"] : at ? zi ? ["n", "s", "l", "b", "q", "g", "p", "z", "w", "r", "k", "j"] : ["q", "p", "g", "z", "j", "w", "r", "k", "l", "n", "s", "b"] : je ? ["c", "r", "p", "m", "k", "l", "w"] : ["h", "d", "o", "p", "a", "s", "m", "k", "n"]).filter((x) => N[x]);
    if (g.indexOf(ng) < 0) ng = g[0];
    const kos = Math.cos(C.lat * Math.PI / 180), zna = ku || je || dd || zl || bz ? Object.keys(C.miejsca).filter((i) => i[0] !== "@" && !C.miejsca[i].kosc && C.P[C.miejsca[i].pt || i]).map((i) => {
      const a = C.P[C.miejsca[i].pt || i];
      return [i, C.miejsca[i].n[0], C.baza[0] + a[0] / 1e5, C.baza[1] + a[1] / 1e5];
    }) : [], L = N[ng].map((w) => {
      const z2 = w[5] ? 0 : zna.filter((x) => TOSAMO(x[1], x[2], x[3], w[0], w[2], w[3], C.nazwa[0]))[0];
      return [Math.hypot((w[2] - C.lon) * kos, w[3] - C.lat) * 111.3, z2 ? [w[0], w[1], w[2], w[3], w[4], z2[0]] : w];
    }).sort((a, b) => a[0] - b[0]).filter((x, i, A) => !A.slice(0, i).some((y) => TOSAMO(y[1][0], y[1][2], y[1][3], x[1][0], x[1][2], x[1][3], C.nazwa[0])));
    const pl = P.stanP().moj ? P.plan().map((x) => x.key) : [], idx = (w) => w[5] || "@x/" + c + "/" + (ku ? "k" : at ? "a" : je ? "j" : zl ? "l" : bz ? "b" : "n") + ng + "/" + w[0], do1 = (w) => {
      const i = idx(w), j = pl.indexOf(i) >= 0;
      return '<button type="button" data-x="'.concat(esc(i), '"').concat(j ? " disabled" : "", ">").concat(j ? l.jest : l.do, "</button>");
    };
    $("lis").innerHTML = '<div class="wrap">'.concat(t === "wod" && window.WODA ? WODA.guzik(c) : "").concat(zl || bz ? "" : "".concat(LIF(g, ng, "n", (x) => dd ? l.dk[dk(x)] : (ku ? l.ko : at ? l.ao : je ? l.jo : l.no)[x]))).concat(LIKOM(L.slice(0, ile).map((x) => idx(x[1])), pl.length || no && P.S().start[0] === "@" ? '<button type="button" data-pl class="nmp">'.concat(l.wp(P.plan().length), "</button>") : ""), '<ul class="lil">').concat(L.slice(0, ile).map(([d, w]) => WIERSZ({ k: idx(w), n: dd && n ? PONAZ(w[0]) : w[0], p: esc(w[1] || ""), d: d.toFixed(1).replace(".", n ? "." : ",") + " km", la: w[3], lo: w[2], w: w[4], wn: ku ? l.kr[ng] : "", u: at && ng === "j" && /kaja|kayak|spływ/i.test(w[0]) && !w[6] && !((window.NADWODA || {})[c] || {})[w[0]] ? "<p>".concat(n ? "This may be the company’s office. Ask where the trip starts." : "To może być adres firmy. Zapytaj, skąd rusza spływ.", "</p>") : "", g: no ? '<button type="button" data-s="'.concat(esc(idx(w)), '" aria-pressed="').concat(P.S().start === idx(w), '">').concat(P.S().start === idx(w) ? l.sj : l.sp, "</button>") : do1(w), r: no ? '<p class="skk"><button type="button" class="nmp" data-dn="'.concat(esc(idx(w)), '">').concat(n ? "Build a day starting here" : "Zbuduj dzień z początkiem tutaj", "</button></p>") : SKOKI.miejsce(idx(w), w[2], w[3], je, w[0], je && /[crpm]/.test(ng)) })).join(""), "</ul>").concat(L.length > ile ? '<button type="button" data-w class="liw">'.concat(l.wi, " (").concat(L.length - ile, ")</button>") : "").concat(bz === "s" && window.KOSC && KOSC[c] && KOSC[c].length ? '<button type="button" data-ms class="liw">'.concat(l.msz, "</button>") : "").concat(no ? '<p class="skp">'.concat(l.spt, "</p>") : '<div class="kuz"><p>'.concat((dd ? l.dz[dk(ng)] : (ku ? l.kz : je ? l.jz : zl ? l.zo : bz ? l.zb : l.az)[ng])[0], "</p><p><b>").concat(l.zad, "</b> ").concat((dd ? l.dz[dk(ng)] : (ku ? l.kz : je ? l.jz : zl ? l.zo : bz ? l.zb : l.az)[ng])[1], "</p></div>"), '<p class="sn">').concat(ku ? l.kos : at ? l.as : je ? l.js : dd || zl || bz ? l.zs : l.nos + (/[kdn]/.test(ng) ? " " + l.nok : ""), '</p><p class="att">© OpenStreetMap contributors, Overture Maps Foundation</p></div>');
  };
  const MIE = [["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"], ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]];
  const dzis = () => {
    const q = /* @__PURE__ */ new Date();
    return new Date(q - q.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  };
  const IMP = () => {
    const n = en(), m = (/* @__PURE__ */ new Date()).getMonth() + 1, r = (/* @__PURE__ */ new Date()).getFullYear(), za = (w) => Math.min(...w[5].map((x) => (x - m + 12) % 12)), L = imps().sort((a, b) => za(a[1]) - za(b[1]) || a[0] - b[0]);
    let po = "";
    return '<div class="wrap"><h2>'.concat(n ? "Every year nearby" : "Co roku w okolicy", '</h2><p class="sn">').concat(n ? "We give the month of past editions. The organiser announces the exact date and may change it." : "Podajemy miesiąc z ostatnich edycji. Dokładną datę ogłasza organizator i może ją zmienić.", "</p>").concat(L.map(([d, w], ix) => {
      const y = (m + za(w) - 1) % 12, h = y === po ? "" : "".concat(ix ? "</ul>" : "", '<h2 class="imh">').concat(MIE[n][y], '</h2><ul class="lil">');
      po = y;
      return h + WIERSZ({ k: "i/" + w[0], n: w[n], p: esc(w[2]) + ", " + esc(w[6 + n]), d: d < 1 ? n ? "here" : "tutaj" : Math.round(d) + " km", cel: false, u: "<p>".concat(esc(w[8 + n]), "</p>"), ik: '<a target="_blank" rel="noopener" href="https://www.google.com/search?q='.concat(encodeURIComponent(w[0] + " " + w[2] + " " + (y + 1 < m ? r + 1 : r) + " termin"), '">').concat(svgL(3)).concat(n ? "Check the date" : "Sprawdź termin", '</a><a target="_blank" rel="noopener" href="').concat(esc(w[10]), '">').concat(svgL(1)).concat(n ? "Source" : "Źródło", "</a>"), r: '<div><button type="button" class="nmp" data-di aria-expanded="false">'.concat(n ? "I know the date, plan this day" : "Znam termin, zaplanuj ten dzień", '</button><div class="dii" hidden><label>').concat(n ? "When are you going?" : "Kiedy jedziecie?", ' <input type="date" min="').concat(dzis(), '"></label><button type="button" data-dt="').concat(IMPREZY.indexOf(w), '">').concat(n ? "Make a day recipe" : "Zrób przepis na dzień", '</button><p role="status"></p></div></div>') });
    }).join(""), "</ul></div>");
  };
  const lista = () => {
    if (t === "pot" && window.SMAKI_EKRAN) SMAKI_EKRAN(ng);
    if (t === "str") {
      $("lis").innerHTML = START();
      return;
    }
    if (t === "op" || t === "cie") OPOWIESCI(t);
    if (W.lis.classList.contains("nf")) return;
    if (f === "f") {
      $("lis").innerHTML = FILMY();
      return;
    }
    if (f === "sp") {
      $("lis").innerHTML = SPOL();
      return;
    }
    if (t === "glo") {
      const w = GLOSUJ.trwa() ? "" : WSPOLNIE();
      $("lis").innerHTML = w + (w && WSPOLNIE.sama() ? "" : GLOSUJ());
      WSPOLNIE.start(lista);
      return;
    }
    if (t === "was") {
      $("lis").innerHTML = PARY2();
      return;
    }
    if (t === "stu") {
      $("lis").innerHTML = STUDENCI();
      return;
    }
    if (t === "szl") {
      $("lis").innerHTML = SPACERY();
      return;
    }
    if (t === "los") {
      $("lis").innerHTML = LOSUJ();
      return;
    }
    if (t === "wyt") {
      $("lis").innerHTML = WYBOR();
      return;
    }
    if (t === "doj") {
      $("lis").innerHTML = DOJAZD();
      DOJAZD.po();
      return;
    }
    if (t === "lgd") {
      const k2 = P.stanP().moj ? P.plan().length : 0;
      $("lis").innerHTML = LEGENDY.ekran(ile, kom + (k2 ? "".concat(kom ? "<br>" : "", '<button type="button" data-pl class="nmp">').concat(T[en()].wp(k2), "</button>") : ""));
      return;
    }
    if (t === "spo") {
      ng = SPORT.grupa(ng);
      const k2 = P.stanP().moj ? P.plan().length : 0;
      $("lis").innerHTML = SPORT.ekran(ng, ile, kom + (k2 ? "".concat(kom ? "<br>" : "", '<button type="button" data-pl class="nmp">').concat(T[en()].wp(k2), "</button>") : ""));
      return;
    }
    if (SZ.indexOf(t) >= 0) {
      ng = SZTUKA.grupa(t, ng);
      const k2 = P.stanP().moj ? P.plan().length : 0;
      $("lis").innerHTML = SZTUKA.ekran(t, ng, ile, kom + (k2 ? "".concat(kom ? "<br>" : "", '<button type="button" data-pl class="nmp">').concat(T[en()].wp(k2), "</button>") : ""));
      return;
    }
    if (t === "zwy") {
      $("lis").innerHTML = ZWYCZAJE.ekran(ng);
      return;
    }
    if (t === "fes") {
      $("lis").innerHTML = FETY.ekran(ng);
      return;
    }
    if (t === "imp") {
      $("lis").innerHTML = IMP();
      return;
    }
    if (t === "kra") {
      $("lis").innerHTML = KRAINYUI();
      KRAINYUI.start();
      return;
    }
    if (t === "noc" || t === "kul" || t === "atr" || t === "jed" || DZ[t] || ZT[t] || BT[t]) return nocl();
    const l = T[en()], n = en(), C = P.C(), c = P.S().miasto, k = t === "ruch" ? "r" : t === "lok" ? "z" : f === "w" ? "w" : "o", s = C.P[P.S().start] || C.P[C.start] || [0, 0], kos = Math.cos(C.lat * Math.PI / 180);
    const d = (i) => {
      const a = C.P[C.miejsca[i].pt || i];
      return Math.hypot((a[0] - s[0]) * kos, a[1] - s[1]) * 1.1132;
    }, m = (/* @__PURE__ */ new Date(P.S().date + "T12:00")).getMonth() + 1, wa = (q) => (q.lok ? 0 : q.dod ? 0 : 3) + q.pr % 9 - ((q.g || []).indexOf("kino") >= 0 ? 3 : 0) - (q.sez && q.sez.indexOf(m) < 0 || ma("ice")(q) && (m < 4 || m > 9) ? 6 : 0) - (ma("pub")(q) ? 3 : 0);
    const A = Object.keys(C.miejsca).filter((i) => {
      const q = C.miejsca[i];
      return (q.k === k || f === "w" && q.k !== "z" && !q.fix && (q.g || []).some((x) => x === "green" || x === "water")) && !q.kosc && !q.mapa && C.P[q.pt || i] && !(f === "o" && (q.g || []).indexOf("temple") >= 0 && (q.g || []).length < 2);
    }), fi = FE[k].filter((x) => {
      const m2 = A.filter((i) => FI[x](C.miejsca[i])).length;
      return x === "a" || m2 && m2 < A.length;
    });
    if (fi.indexOf(cz) < 0) cz = "a";
    const pz = (i) => {
      const a = C.P[C.miejsca[i].pt || i];
      return Math.hypot((C.baza[0] + a[0] / 1e5 - C.lon) * kos, C.baza[1] + a[1] / 1e5 - C.lat) * 111.3 > prom() ? 1 : 0;
    }, L = A.filter((i) => FI[cz](C.miejsca[i])).sort((a, b) => pz(a) - pz(b) || wa(C.miejsca[b]) - wa(C.miejsca[a]) || d(a) - d(b)), pl = P.stanP().moj ? P.plan().map((x) => x.key) : [], by = P.Y().byl;
    $("lis").innerHTML = '<div class="wrap">'.concat(fi.length > 1 ? "".concat(LIF(fi, cz, "c", (x) => l.c[x])) : "", '<p class="sn">').concat(L.length ? l.od(esc(C.miejsca[P.S().start] ? C.miejsca[P.S().start].n[n] : C.nazwa[n])) : l.nic, "</p>").concat(LIKOM(L.slice(0, ile)), '<ul class="lil">').concat(L.slice(0, ile).map((i) => {
      const q = C.miejsca[i], a = C.P[q.pt || i], x = d(i), bl = by[c + "/" + i], la = (C.baza[1] + a[1] / 1e5).toFixed(5), lo = (C.baza[0] + a[0] / 1e5).toFixed(5), jp = pl.indexOf(i) >= 0;
      return WIERSZ({ k: i, n: q.n[n], p: esc(q.d[n]), d: x < 950 ? Math.round(x / 50) * 50 + " m" : (x / 1e3).toFixed(1).replace(".", n ? "." : ",") + " km", la, lo, g: '<button type="button" data-a="'.concat(esc(i), '"').concat(jp ? " disabled" : "", ">").concat(jp ? l.jest : l.do, "</button>"), r: (window.PARKING ? window.PARKING(q, n) : "") + SKOKI.miejsce(i, +lo, +la, f === "z", q.n[0]) });
    }).join(""), "</ul>").concat(L.length > ile ? '<button type="button" data-w class="liw">'.concat(l.wi, " (").concat(L.length - ile, ")</button>") : "").concat(mapa() ? '<button type="button" data-m class="liw">'.concat(l.nm, "</button>") : "", "</div>");
  };
  $("lis").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset, wr = (q) => {
      const x = $("lis").querySelector(q);
      if (x) x.focus({ preventScroll: true });
    };
    if ("pp" in d) {
      IDZ("o", "pas", d.pp);
    } else if ("lf" in d) {
      lfo = lfo === t ? "" : t;
      lista();
      wr("[data-lf]");
    } else if ("ro" in d) {
      ROZWIN(b);
    } else if ("ms" in d) {
      idz("o", "kos", 1);
      const x = $("fil").querySelector("[aria-pressed=true]");
      if (x) x.focus({ preventScroll: true });
    } else if ("ws" in d) WSPOLNIE.klik(b, lista);
    else if ("g" in d) GLOSUJ.klik(b, lista);
    else if ("pa" in d) PARY2.klik(b, lista);
    else if ("st" in d) STUDENCI.klik(b, lista);
    else if ("lo" in d) LOSUJ.klik(b, lista);
    else if ("wq" in d) WYBOR.klik(b, lista);
    else if ("dj" in d) DOJAZD.klik(b, lista);
    else if ("kr" in d) KRAINYUI.klik(b, lista);
    else if ("n" in d) {
      kom = "";
      lfo = "";
      ng = d.n;
      ile = 6;
      lista();
      wr('[data-n="'.concat(ng, '"]'));
    } else if ("c" in d) {
      lfo = "";
      cz = d.c;
      ile = 6;
      lista();
      wr('[data-c="'.concat(cz, '"]'));
    } else if ("w" in d) {
      const n = ile;
      ile += 12;
      lista();
      const x = $("lis").querySelectorAll("li")[n];
      if (x) {
        x.tabIndex = -1;
        x.focus({ preventScroll: true });
      }
    } else if ("m" in d) {
      const n = { o: "o", w: "z", r: "r", z: "s" }[f];
      idz("o", "mapa", 1);
      const x = $("okf").querySelector('[data-f="'.concat(n, '"]'));
      if (x) x.click();
    } else if ("pl" in d) {
      idz("r", "plan", 1);
    } else if ("sp" in d) SPACERY.wez(+d.sp);
    else if (d.s) {
      const l = T[en()], b2 = P.S().start === d.s;
      P.nocleg(b2 ? "" : d.s);
      kom = b2 ? l.spn : l.spi(esc(d.s.split("/").slice(3).join("/")));
      lista();
      const m = $("lim");
      if (m) m.scrollIntoView({ block: "nearest" });
      setTimeout(() => {
        const m2 = $("lim");
        if (m2) {
          m2.tabIndex = -1;
          m2.focus({ preventScroll: true });
        }
      }, 60);
    } else if (d.x) {
      const l = T[en()], i = d.x;
      if (i[0] === "@") {
        const r = P.zMapy(i.slice(1), P.S().miasto);
        kom = r.o ? l.poz(r.o, r.pozno) : l.nz;
      } else {
        P.dodaj(i);
        kom = l.poz("", "");
      }
      lista();
      const m = $("lim");
      if (m) m.scrollIntoView({ block: "nearest" });
      setTimeout(() => {
        const m2 = $("lim");
        if (m2) {
          m2.tabIndex = -1;
          m2.focus({ preventScroll: true });
        }
      }, 60);
    } else if (d.a) {
      P.dodaj(d.a);
      kom = T[en()].poz("", "");
      lista();
      wr("#lim");
    } else if (d.b) {
      window.BYLISMY(d.b);
      lista();
      wr('[data-b="'.concat(CSS.escape(d.b), '"]'));
    }
  };
  const rys = () => {
    const z2 = zakl(f);
    if (z2.length && z2.indexOf(t) < 0) t = z2[0];
    if (!z2.length) t = "";
    uloz();
    glowa();
    if (f === "dom") dom();
    lista();
    wiecej();
  };
  window.FILARY = (w) => {
    if (w === "mapa") {
      f = "o";
      t = "mapa";
    } else if (f === "dom" || t === "mapa" || f === "o") {
      f = "r";
      t = "plan";
    }
    uloz();
    glowa();
    lista();
  };
  let poprz = null;
  try {
    poprz = history.state;
    history.scrollRestoration = "manual";
  } catch (e) {
  }
  const zapam = () => {
    try {
      const s = Object.assign({}, history.state || {}, { f, t, ps, ile, cz, ng, y: Math.round(scrollY) });
      history.replaceState(s, "");
    } catch (e) {
    }
  };
  const pod = () => zakl(f).indexOf("str") >= 0, zast = (x) => {
    try {
      poprz = Object.assign({}, history.state || {}, { f, t, ps, ile, cz, ng, y: 0 }, x);
      history.replaceState(poprz, "");
    } catch (e) {
    }
  };
  const smk = () => t === "pot" && ng && ng !== "*" || t === "muy" && !!SZTUKA.osoba(ng) || t === "zwy" && !!ZWYCZAJE.nazwa(ng);
  window.SMAK = (k) => {
    if (!(f === "z" && (t === "pot" || t === "zwy") || f === "o" && t === "muy")) return;
    const n = k && k !== "*", w = smk();
    if (n && !w) zapam();
    ng = k;
    kom = "";
    lista();
    glowa();
    if (n && !w) try {
      const s = history.state || {};
      poprz = { f, t, u: s.u || 0, d: s.d || 0, g: (s.g || 0) + 1, sm: 1, ile, cz, ng, y: 0 };
      history.pushState(poprz, "");
    } catch (e) {
    }
    else if (!n) zapam();
    if (n || w) {
      scrollTo(0, 0);
      const x = $("fiw");
      if (x) x.focus({ preventScroll: true });
    }
  };
  const wstecz = () => {
    const s = history.state, g = f;
    if (smk()) {
      if (s && s.sm) history.back();
      else SMAK("");
      return;
    }
    if (pod() && t !== "str") {
      if (s && s.u) history.back();
      else {
        idz(f, "str", 1);
        zast({ u: 0 });
      }
      return;
    }
    if (pod() && !(s && s.d)) {
      idz("dom", "", 1);
      zast({ u: 0, d: 0 });
    } else if (s && (s.g || g === "f" && s.k)) history.back();
    else idz("dom", "", 1);
    setTimeout(() => {
      const x = f === "dom" && $("dom").querySelector('[data-f="'.concat(g, '"]'));
      if (x) x.focus({ preventScroll: true });
    }, 60);
  };
  const NAK = [["gdz", "#gdx"], ["big", "#bigx"], ["ksi", "#ksz"], ["plm", "#plz"], ["fov", "button"], ["adv", "[data-x]"], ["wyp", "[data-w=zwin],[data-w=zamknij]"], ["dlg", "#x"], ["got", "#goz"], ["zmpo", "button"], ["pyd", "[data-p=x]"]], okna = () => NAK.filter((q) => {
    const e = $(q[0]);
    return e && !e.hidden;
  }), gleb = () => okna().length + ($("duz") ? 1 : 0);
  const okno = () => {
    try {
      const s = history.state || {}, n = gleb();
      if (n > (s.n || 0)) {
        if (!s.n) zapam();
        poprz = Object.assign({}, history.state || {}, { n });
        history.pushState(poprz, "");
      }
    } catch (e) {
    }
  };
  {
    const o = new MutationObserver(okno);
    NAK.forEach((q) => {
      const e = $(q[0]);
      if (e) o.observe(e, { attributes: true, attributeFilter: ["hidden"] });
    });
    [B, $("oko")].forEach((e) => {
      if (e) o.observe(e, { childList: true });
    });
  }
  const idz = (a, b, bezH) => {
    [a, b] = cel(a, b);
    const nt = b || (zakl(a)[0] || ""), krok = !bezH && (f !== a || t !== nt);
    if (krok) zapam();
    const u = +(f === a && t === "str"), d = +(f === "dom");
    f = a;
    t = nt;
    ps = dps();
    ile = 6;
    cz = "a";
    ng = "";
    kom = "";
    SPACERY.czysc();
    rys();
    if (t === "mapa") dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: "mapa" } }));
    else B.dataset.w = "plan";
    if (krok) try {
      const s = history.state || {};
      poprz = { f, t, u, d, g: (s.g || 0) + 1 };
      if (s.n) history.replaceState(poprz, "");
      else history.pushState(poprz, "");
    } catch (e) {
    }
    scrollTo(0, 0);
    if (a !== "dom") dispatchEvent(new Event("pnw-plan"));
  };
  const SPOL = () => {
    const n = en(), k = (d, a, b, g) => "<li><h2>".concat(a, "</h2><p>").concat(b, '</p><button type="button" data-sp="').concat(d, '">').concat(g, "</button></li>");
    return '<div class="wrap"><p>'.concat(n ? "Everything we do together. No chat and no surnames." : "Tu jest wszystko, co robimy razem. Bez czatu i bez nazwisk.", '</p><ul class="spl">').concat(k("wyz", n ? "Challenges" : "Wyzwania", n ? "Small tasks for the road, for one person or a whole group." : "Małe zadania na drogę, dla jednej osoby albo całej ekipy.", n ? "See the challenges" : "Zobacz wyzwania")).concat(k("glo", n ? "Choose together" : "Wybieramy razem", n ? "Vote on where to go and what to see." : "Zagłosujcie, dokąd jedziecie i co chcecie zobaczyć.", n ? "Start voting" : "Zacznij głosowanie")).concat(k("lig", n ? "League" : "Liga", n ? "Collect points on your trips and compare them with friends." : "Zbieraj punkty na wyprawach i porównuj je ze znajomymi.", n ? "See the league" : "Zobacz ligę")).concat(k("pod", n ? "Pass it on" : "Podaj dalej", n ? "Send the app to someone you would like to travel with." : "Wyślij aplikację komuś, z kim chcesz ruszyć w drogę.", n ? "Share the app" : "Udostępnij aplikację"), '</ul><p id="spk" role="status"></p></div>');
  };
  $("lis").addEventListener("click", (e) => {
    const b = e.target.closest("[data-sp]");
    if (!b || f !== "sp") return;
    const d = b.dataset.sp, n = en();
    if (d === "glo") return IDZ("r", "glo");
    if (d !== "pod") return IDZ("p", "pas", d);
    const u = "https://przepisnawyprawe.github.io/przepisnawyprawe/", mow = (x) => {
      const s = $("spk");
      if (s) s.textContent = x;
    }, kop = () => {
      const zle = () => mow(u);
      if (navigator.clipboard) navigator.clipboard.writeText(u).then(() => mow(n ? "The link is copied." : "Link jest skopiowany."), zle);
      else zle();
    };
    if (navigator.share) navigator.share({ title: n ? "Recipe for Adventure" : "Przepis na wyprawę", url: u }).catch((q) => {
      if (q.name !== "AbortError") kop();
    });
    else kop();
  });
  window.GRUPY = (x) => {
    const z2 = zakl(x);
    return gal(x, z2).map((g) => T[en()].g[g[0]]);
  };
  window.IDZ = (a, b, c) => {
    [a, b, c] = cel(a, b, c);
    if (f !== a || t !== b || c && c !== ps) {
      idz(a, b);
      if (c && c !== ps) czesc(c);
    }
  };
  const czesc = (x) => {
    ps = x;
    uloz();
    glowa();
    dispatchEvent(new Event("pnw-plan"));
  };
  window.ZMIENM = (q) => {
    const a = f, b = t, s = B.dataset.w === "swiat" || f === "dom" || !KO[f];
    if (q.m) dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: "mapa", k: q.k, m: q.c, dom: s ? 1 : 0 } }));
    else if (s) dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: "plan", m: q.c, dom: 1 } }));
    else P.naMiasto(q.c);
    if (!s) idz(a, b, 1);
    scrollTo(0, 0);
  };
  addEventListener("pnw-widok", (e) => {
    const d = e.detail || {};
    if (window.NAKULI) {
      window.NAKULI = 0;
      try {
        history.pushState({ k: 1 }, "");
        poprz = history.state;
      } catch (x) {
      }
    }
    if (d.dom) {
      idz("dom", "", 1);
    } else if (d.w === "plan") {
      f = "r";
      t = "plan";
      rys();
    }
  });
  addEventListener("popstate", () => {
    const s = history.state, st = poprz && poprz.n || 0, nn = s && s.n || 0, juz = window.NAKRYTE;
    window.NAKRYTE = 0;
    if (juz || st > nn) {
      poprz = s;
      if (juz) return;
      if (gleb() > nn) {
        const q = okna()[0], z2 = q && $(q[0]).querySelector(q[1]);
        if (z2) z2.click();
        return;
      }
      history.back();
      return;
    }
    const bylo = poprz && poprz.k && !(s && s.k);
    poprz = s;
    if (B.dataset.w === "swiat" || /^#[wlr]=/.test(location.hash)) return;
    if (bylo && (f === "dom" || f === "f")) {
      MIEJSCA.kula();
      return;
    }
    if (s && s.f) {
      idz(s.f, s.t, 1);
      if (s.f === "dom") return;
      if (s.ps && t === "pas" && s.ps !== ps) czesc(s.ps);
      if (s.ile) {
        ile = s.ile;
        cz = s.cz;
        ng = s.ng;
        lista();
        if (t === "pot" || t === "muy" || t === "zwy") glowa();
      }
      const y = s.y || 0;
      scrollTo(0, y);
      setTimeout(() => {
        if (f === s.f && t === s.t) scrollTo(0, y);
      }, 60);
    } else if (f !== "dom") idz("dom", "", 1);
  });
  const WS = document.createElement("button");
  WS.id = "wsg";
  WS.type = "button";
  WS.className = "wst";
  WS.hidden = true;
  WS.innerHTML = STRZ;
  document.body.appendChild(WS);
  WS.onclick = wstecz;
  const wsg = () => {
    const h = f === "dom" || B.dataset.w === "swiat" || scrollY < 260;
    if (WS.hidden !== h) {
      WS.hidden = h;
      WS.setAttribute("aria-label", en() ? "Back to the previous screen" : "Wróć do poprzedniego ekranu");
    }
  };
  addEventListener("scroll", wsg, { passive: true });
  addEventListener("pnw-widok", () => setTimeout(wsg, 0));
  $("gws").innerHTML = STRZ;
  $("gws").onclick = () => $("goz").click();
  const glowna = () => {
    if (f === "dom" && B.dataset.w !== "swiat") {
      const s = history.state;
      if (s && s.k) history.back();
      else MIEJSCA.kula();
      return;
    }
    dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: "plan", dom: 1 } }));
    scrollTo(0, 0);
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest && e.target.closest(".pog")) glowna();
    else if (e.target.closest && e.target.closest("#swf")) {
      dispatchEvent(new CustomEvent("pnw-widok", { detail: { w: "plan" } }));
      idz("f", "", 1);
    }
  });
  const motyw = (c) => {
    B.classList.toggle("cie", c);
    document.documentElement.setAttribute("data-theme", c ? "dark" : "light");
    try {
      localStorage.setItem("pnw-motyw", c ? "c" : "j");
    } catch (e) {
    }
  };
  {
    let c = 1;
    try {
      c = localStorage.getItem("pnw-motyw") !== "j";
    } catch (e) {
    }
    B.classList.toggle("cie", !!c);
  }
  $("dom").onclick = (e) => {
    const mo = e.target.closest("[data-mot]");
    if (mo) {
      motyw(mo.dataset.mot === "1");
      $("dom").querySelectorAll("[data-mot]").forEach((x) => x.setAttribute("aria-pressed", x === mo));
      return;
    }
    if (e.target.id === "dzp0") {
      const w = DZWIEK.przelacz();
      e.target.setAttribute("aria-pressed", w);
      e.target.textContent = (en() ? "Sounds: " : "Dźwięki: ") + (w ? en() ? "on" : "włączone" : en() ? "off" : "wyłączone");
      return;
    }
    const b = e.target.closest("#dom [data-f]");
    if (!b || jedzie) return;
    const k = b.dataset.f, go = () => {
      jedzie = 0;
      if (f !== "dom" || B.dataset.w === "swiat") return;
      k === "los" || k === "got" ? idz("r", k) : k === "mapa" ? idz("o", "mapa") : idz(k);
      const N = T[en()].f[k];
      LOGO(N ? N[0] : "", 1);
      $("fiw").focus({ preventScroll: true });
    };
    if (!(k in KAT) || matchMedia("(prefers-reduced-motion:reduce)").matches) {
      if (k in KAT) igla = KAT[k];
      return go();
    }
    let o = (KAT[k] - igla) % 360;
    if (o > 180) o -= 360;
    if (o < -180) o += 360;
    igla += o;
    b.classList.add("wy");
    $("igl").style.transform = "rotate(".concat(igla, "deg)");
    jedzie = setTimeout(go, o ? 560 : 180);
  };
  $("fil").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "fiw" || b.id === "fik" && pod()) wstecz();
    else if (b.id === "fik") idz("dom", "");
    else if (b.dataset.ps) {
      czesc(b.dataset.ps);
      scrollTo(0, 0);
      $("fil").querySelector(".ps [aria-pressed=true]").focus({ preventScroll: true });
    } else {
      const w = pod();
      idz(f, b.dataset.z, w);
      if (w) zast();
      const x = $("fil").querySelector("[aria-pressed=true]");
      if (x) x.focus({ preventScroll: true });
    }
  };
  const wiecej = () => {
    const l = T[en()], n = $("list").children.length, o = $("list").classList.contains("ca");
    $("liq").hidden = n <= 5 || !!$("q").value.trim();
    $("liq").textContent = o ? l.mn : "".concat(l.wsz, " (").concat(n, ")");
  };
  $("liq").onclick = () => {
    $("list").classList.toggle("ca");
    wiecej();
  };
  $("q").addEventListener("input", () => {
    $("list").classList.toggle("sz", !!$("q").value.trim());
    setTimeout(wiecej, 0);
  });
  addEventListener("pnw-plan", () => setTimeout(() => {
    const c = P.S().miasto;
    if (c !== km) {
      km = c;
      kom = "";
      SPACERY.czysc();
      GLOSUJ.czysc();
      DOJAZD.czysc();
      PARY2.czysc();
      STUDENCI.czysc();
      LOSUJ.czysc();
      WYBOR.czysc();
      DOJAZD.czysc();
      ile = 6;
      cz = "a";
      const z2 = zakl(f);
      if (z2.length && z2.indexOf(t) < 0) {
        idz(f, z2[0], 1);
        return;
      }
    }
    if (t === "was" && P.S().who !== "duo" || t === "stu" && P.S().who !== "stud") {
      idz("r", "plan", 1);
      return;
    }
    glowa();
    if (f === "dom") dom();
    lista();
    wiecej();
  }, 0));
  $("lang").addEventListener("click", () => setTimeout(rys, 0));
  $("dok").onclick = glowna;
  const dokN = () => $("dok").setAttribute("aria-label", T[en()].f.dok);
  dokN();
  $("lang").addEventListener("click", () => setTimeout(dokN, 0));
  let z = null;
  try {
    z = sessionStorage.getItem("pnw-filar");
  } catch (e) {
  }
  km = P.S().miasto;
  if (location.hash === "#plan") idz("r", "plan", 1);
  else if (location.hash === "#okolica" && mapa()) idz("o", "mapa", 1);
  else if (B.dataset.w === "swiat") {
    f = "dom";
    rys();
  } else {
    const q = (z || "dom/").split("/");
    if (q[1] === "pas") q[0] = "p";
    if (q[1] === "pam" || q[1] === "fig") q[0] = "k";
    idz(q[0] === "p" || q[0] === "k" || CZ[q[1] ? q[0] + "/" + q[1] : q[0]] ? q[0] : "dom", q[1], 1);
  }
}

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, en = () => +(P.S().lang === "en"), KL = "pnw-wyz-1";
  const T = [{ h: "Wyzwania sezonu", s: "Zróbcie trzy z czterech zadań, a dostaniecie kolorową pieczątkę.", d: (x) => "do ".concat(x), il: (n) => n >= 3 ? "Pieczątka zdobyta!" : "Zrobione: ".concat(n, " z 3"), ko: "Wasze sezonowe pieczątki", na: "Następne", od: (x) => "od ".concat(x) }, { h: "Seasonal challenges", s: "Do three of the four tasks to earn a colourful stamp.", d: (x) => "until ".concat(x), il: (n) => n >= 3 ? "Stamp earned!" : "Done: ".concat(n, " of 3"), ko: "Your seasonal stamps", na: "Coming next", od: (x) => "from ".concat(x) }];
  const W = [
    ["swieta", "12-01", "01-06", "#a8223f", "M55 12l9 13h-5l8 11H43l8-11h-5zM52 36h6v6h-6z", ["Świąteczne światła", "Festive lights"], [["Znajdźcie w okolicy najładniejsze świąteczne światła.", "Find the prettiest festive lights nearby."], ["Upieczcie albo zjedzcie coś, co pachnie korzennie.", "Bake or eat something that smells of spices."], ["Zadzwońcie do kogoś, z kim dawno nie rozmawialiście.", "Call someone you have not talked to for a long time."], ["Niech najstarsza osoba opowie, jak świętowało się kiedyś.", "Ask the oldest person how people used to celebrate."]]],
    ["zima", "01-07", "02-29", "#23749a", "M53 12h4v30h-4zM40.500 20.600l2-3.400 26 15-2 3.400zM66.500 17.200l2 3.400-26 15-2-3.400z", ["Zimowa wyprawa", "Winter trip"], [["Znajdźcie ślady na śniegu albo na ziemi i zgadnijcie, czyje są.", "Find tracks in the snow or mud and guess whose they are."], ["Poruszajcie się zimowo: łyżwy, sanki albo szybki spacer.", "Move the winter way: skates, a sledge or a brisk walk."], ["Napijcie się razem czegoś ciepłego poza domem.", "Have a warm drink together away from home."], ["Znajdźcie trzy rzeczy, które błyszczą.", "Find three things that sparkle."]]],
    ["wiosna", "03-01", "04-24", "#4d8420", "M55 42c-1-9-1-14 0-20 2-7 8-9 14-9 0 8-4 14-13 15zM54 33c-8 0-12-5-12-11 6 0 11 3 12 11z", ["Pierwsza zieleń", "First green"], [["Znajdźcie pierwszy kwiat i go nie zrywajcie.", "Find the first flower and leave it growing."], ["Posłuchajcie przez minutę ptaków, w zupełnej ciszy.", "Listen to the birds for a minute in complete silence."], ["Zabierzcie ze spaceru trzy śmieci do kosza.", "Take three pieces of litter to a bin on your walk."], ["Zjedzcie coś zielonego na świeżym powietrzu.", "Eat something green outdoors."]]],
    ["majowka", "04-25", "05-14", "#b02a68", "M55 12l4.700 9.500 10.500 1.500-7.600 7.400 1.800 10.400L55 36l-9.400 4.800 1.800-10.400-7.600-7.400 10.500-1.500z", ["Majówka razem", "May together"], [["Zróbcie piknik, na który każdy przygotuje jedną rzecz.", "Have a picnic where everyone prepares one thing."], ["Pojedźcie tam, gdzie nikt z Was jeszcze nie był.", "Go where none of you has been before."], ["Zagrajcie w grę z dzieciństwa rodziców albo dziadków.", "Play a game from your parents’ or grandparents’ childhood."], ["Znajdźcie w mieście coś starszego niż 100 lat.", "Find something in town older than 100 years."]]],
    ["dzieci", "05-15", "06-19", "#c2500f", "M55 12a11 13 0 0 1 2 25.800l2 4.200h-8l2-4.200A11 13 0 0 1 55 12z", ["Dzieci prowadzą", "Kids in charge"], [["Dzieci wybierają trasę, dorośli idą za nimi.", "Children choose the route and the adults follow."], ["Zamieńcie się: dziecko robi zdjęcia dorosłym.", "Swap roles: a child takes photos of the adults."], ["Wymyślcie własną legendę o jednym miejscu.", "Make up your own legend about one place."], ["Sprawdź nowy plac zabaw albo park.", "Try a new playground or park."]]],
    ["lato", "06-20", "08-31", "#007a84", "M55 17a10 10 0 1 1 0 20 10 10 0 1 1 0-20zM53 10h4v5h-4zM53 39h4v5h-4zM38 25h5v4h-5zM67 25h5v4h-5z", ["Letnia przygoda", "Summer adventure"], [["Zobaczcie wschód albo zachód słońca.", "Watch a sunrise or a sunset."], ["Spróbujcie potrawy, której nie znacie.", "Try a dish you do not know."], ["Spędźcie godzinę nad wodą, zawsze z kimś dorosłym.", "Spend an hour by the water, always with an adult."], ["Wyślijcie kartkę z wyprawy, prawdziwą, ze znaczkiem.", "Send a postcard from a trip, a real one with a stamp."]]],
    ["jesien", "09-01", "10-31", "#96481a", "M55 12c10 6 13 14 8 22-2 3-5 4-7 4v6h-3v-6c-8-1-12-8-10-15 1-5 6-9 12-11z", ["Złapane kolory", "Caught colours"], [["Zbierzcie liście w czterech różnych kolorach.", "Collect leaves in four different colours."], ["Zjedzcie coś z jabłkiem albo dynią.", "Eat something with apple or pumpkin."], ["Znajdźcie najwyższe drzewo w okolicy.", "Find the tallest tree in the area."], ["Pójdźcie na spacer w deszczu albo po kałużach.", "Go for a walk in the rain or through puddles."]]],
    ["listopad", "11-01", "11-30", "#5f4596", "M62 12a16 16 0 1 0 9 24 13 13 0 0 1-9-24z", ["Długie wieczory", "Long evenings"], [["Pójdźcie na spacer z latarką i odblaskami.", "Go for a walk with a torch and reflectors."], ["Przeczytajcie albo opowiedzcie na głos jedną legendę.", "Read or tell one legend aloud."], ["Obejrzyjcie stare rodzinne zdjęcia.", "Look at old family photos."], ["Ugotujcie razem ciepłą zupę.", "Cook a warm soup together."]]]
  ];
  let Z = {};
  const wez = (q) => {
    if (q && typeof q === "object" && !Array.isArray(q)) {
      for (const k in q) if (/^[a-z]+-20\d\d$/.test(k) && W.some((w) => w[0] === k.split("-")[0]) && Array.isArray(q[k])) Z[k] = (Z[k] || []).concat(q[k]).filter((x, i, a) => [0, 1, 2, 3].indexOf(x) >= 0 && a.indexOf(x) === i);
    }
  };
  try {
    wez(JSON.parse(localStorage.getItem(KL)));
  } catch (e) {
  }
  (window.KOPIE = window.KOPIE || []).push({ k: "wyz", daj: () => Z, wez: (q) => {
    wez(q);
    try {
      localStorage.setItem(KL, JSON.stringify(Z));
    } catch (e) {
    }
    rys();
  } });
  const md = (d) => String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), jest = (w, x) => w[1] <= w[2] ? x >= w[1] && x <= w[2] : x >= w[1] || x <= w[2];
  const teraz = () => {
    const d = /* @__PURE__ */ new Date(), x = md(d), i = W.findIndex((w) => jest(w, x));
    return { i, k: W[i][0] + "-" + (d.getFullYear() - (W[i][1] > W[i][2] && x <= W[i][2] ? 1 : 0)) };
  };
  const data = (x) => {
    const r = (/* @__PURE__ */ new Date()).getFullYear();
    return (x === "02-29" ? new Date(r, 2, 0, 12) : new Date(r, +x.slice(0, 2) - 1, +x.slice(3), 12)).toLocaleDateString(en() ? "en" : "pl", { day: "numeric", month: "long" });
  };
  const kolo = (kol, znak, n, rok, ma) => {
    const o = [];
    n.split(" ").forEach((w) => {
      const k = o.length - 1;
      if (k >= 0 && (o[k] + w).length < 11) o[k] += " " + w;
      else o.push(w);
    });
    const z = Math.min(13, 78 / (Math.max(...o.map((a) => a.length)) * 0.57));
    return '<svg viewBox="0 0 110 110" role="img" aria-label="'.concat(P.esc(n), " ").concat(rok).concat(ma ? " ✓" : "", '" style="color:').concat(ma ? "#fff" : "#8b9c90", '"><circle cx="55" cy="55" r="51" fill="').concat(ma ? kol : "none", '" ').concat(ma ? "" : 'stroke="#8b9c90" stroke-width="2" stroke-dasharray="5 6"', "/>").concat(ma ? '<circle cx="55" cy="55" r="46" fill="none" stroke="#fff" stroke-width="1.500"/>' : "", '<path d="').concat(znak, '" fill="currentColor"/>').concat(o.map((q, i) => '<text x="55" y="'.concat((59 + i * z * 1.1).toFixed(1), '" font-size="').concat(z.toFixed(1), '">').concat(P.esc(q), "</text>")).join(""), '<text x="55" y="92" font-size="10">').concat(rok, "</text></svg>");
  };
  window.KRAZEK = kolo;
  window.SEZONOWE = () => Object.keys(Z).filter((k) => Z[k].length >= 3).length;
  const rys = () => {
    const l = T[en()], n = en(), t = teraz(), w = W[t.i], z = Z[t.k] || [], nx = W[(t.i + 1) % W.length], M = Object.keys(Z).filter((k) => Z[k].length >= 3 && k !== t.k).sort((a, b) => b.slice(-4) - a.slice(-4));
    $("wyz").innerHTML = '<div class="wrap"><h2>'.concat(l.h, "</h2><p>").concat(l.s, '</p><div class="wzg"><div class="wzk">').concat(kolo(w[3], w[4], w[5][n], t.k.slice(-4), z.length >= 3), "</div><div><h3>").concat(w[5][n], '</h3><p class="sn">').concat(l.d(data(w[2])), '</p><p role="status"><b>').concat(l.il(z.length), '</b></p></div></div><ul class="wzz">').concat(w[6].map((x, i) => '<li><button type="button" data-z="'.concat(i, '" aria-pressed="').concat(z.indexOf(i) >= 0, '"><i aria-hidden="true">').concat(z.indexOf(i) >= 0 ? "✓" : "", "</i><span>").concat(x[n], "</span></button></li>")).join(""), "</ul>").concat(M.length ? "<h3>".concat(l.ko, '</h3><ul class="wzm">').concat(M.map((k) => {
      const q = W.filter((a) => a[0] === k.split("-")[0])[0];
      return "<li>".concat(kolo(q[3], q[4], q[5][n], k.slice(-4), true), "</li>");
    }).join(""), "</ul>") : "", '<p class="sn">').concat(l.na, ": ").concat(nx[5][n], ", ").concat(l.od(data(nx[1])), "</p></div>");
  };
  $("wyz").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const i = +b.dataset.z, k = teraz().k, z = Z[k] || (Z[k] = []), j = z.indexOf(i);
    if (j < 0) z.push(i);
    else z.splice(j, 1);
    try {
      localStorage.setItem(KL, JSON.stringify(Z));
    } catch (x) {
    }
    rys();
    $("wyz").querySelector('[data-z="'.concat(i, '"]')).focus({ preventScroll: true });
    dispatchEvent(new Event("pnw-sezon"));
  };
  addEventListener("pnw-widok", () => setTimeout(rys, 0));
  $("lang").addEventListener("click", () => setTimeout(rys, 0));
  rys();
}

;{
  const $ = (i) => document.getElementById(i), P = window.PNW, en = () => +(P.S().lang === "en"), KL = "pnw-liga-1", ADR = "https://przepisnawyprawe.github.io/przepisnawyprawe/";
  const PR = [["Zwinne", "Szybkie", "Wesołe", "Dzielne", "Ciekawskie", "Leśne", "Głodne", "Śpiące", "Sprytne", "Kudłate", "Wędrowne", "Roztańczone"], ["Nimble", "Speedy", "Merry", "Brave", "Curious", "Forest", "Hungry", "Sleepy", "Clever", "Shaggy", "Wandering", "Dancing"]], ZW = [["Bobry", "Żubry", "Jeże", "Rysie", "Sowy", "Lisy", "Dziki", "Bociany", "Wydry", "Borsuki", "Żurawie", "Wiewiórki"], ["Beavers", "Bison", "Hedgehogs", "Lynxes", "Owls", "Foxes", "Boars", "Storks", "Otters", "Badgers", "Cranes", "Squirrels"]];
  const piec = (n) => n + " " + (n === 1 ? "pieczątka" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? "pieczątki" : "pieczątek");
  const T = [
    { h: "Liga PNW", s: "Zagrajcie ze znajomymi: kto zbierze więcej? Wysyłacie wyzwanie linkiem, a oni odsyłają swój wynik.", my: "Wasza drużyna", lo: "Wylosuj inną nazwę", wy: "Wyślij wyzwanie", m: "Ten miesiąc", r: "Wszystkie pieczątki", pm: (n) => "".concat(n, " ").concat(n === 1 ? "miejsce" : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? "miejsca" : "miejsc"), pr: (n, c) => "".concat(piec(n), ", miasta: ").concat(c), wa: "to Wy", st: (d) => "wynik z ".concat(d), us: (x) => "Usuń z tabeli: ".concat(x), no: (x) => "".concat(x, " dołączają do Waszej tabeli. Odeślijcie im swój wynik."), nm: "To Wasz własny link. Wyślijcie go znajomym.", zl: "Ten link jest uszkodzony albo z nowszej wersji.", sa: "Na razie gracie sami. Wyślijcie wyzwanie pierwszej rodzinie.", in: "Liczą się miejsca zaznaczone jako „Byliśmy tu”. Gramy uczciwie, aplikacja tego nie sprawdza. W linku jest tylko nazwa drużyny i liczby, bez imion i bez listy miejsc. Tabela odświeża się, gdy ktoś przyśle nowy link.", te: (x, a, b) => "".concat(x, " rzucają Wam wyzwanie! W tym miesiącu: ").concat(a, ", razem: ").concat(piec(b), ". Kto zbierze więcej?"), rh: "Razem", rs: "Drużyny z tabeli mają też wspólny cel na ten miesiąc.", rc: (a, b) => "Razem: ".concat(a, " z ").concat(b, " miejsc"), rk: "Cel osiągnięty! Macie pieczątkę „Razem”.", r0: "Wspólny cel pojawi się, gdy dołączy pierwsza drużyna.", za: "Zaproś na wspólną wyprawę", zo: "Wyślemy Wasz plan i podział ról. Odpowiedź dostaniecie w swoim komunikatorze.", zt: (x, k, p) => "".concat(x, " zapraszają Was na wspólną wyprawę: ").concat(k, ". ").concat(p, " Dołączycie?"), zp: "My prowadzimy trasę, Wy wybieracie, co zjemy.", py: "Pytanie do drugiej rodziny", pw: "Wyślij pytanie", pi: "Inne pytanie", pt: (x, q) => "".concat(x, " pytają: ").concat(q, " My też odpowiemy."), bz: "Zapraszajcie rodziny, które znacie. Aplikacja nie łączy z obcymi i nie ma w niej czatu.", ko: "Skopiowane. Wklejcie w wiadomości.", nk: "Nie udało się skopiować. Przytrzymajcie link i skopiujcie go sami:" },
    { h: "PNW League", s: "Play with friends: who collects more? Send a challenge link and they send their score back.", my: "Your team", lo: "Draw another name", wy: "Send a challenge", m: "This month", r: "All stamps", pm: (n) => "".concat(n, " ").concat(n === 1 ? "place" : "places"), pr: (n, c) => "".concat(n, " ").concat(n === 1 ? "stamp" : "stamps", ", cities: ").concat(c), wa: "you", st: (d) => "score from ".concat(d), us: (x) => "Remove from the table: ".concat(x), no: (x) => "".concat(x, " have joined your table. Send them your score."), nm: "This is your own link. Send it to your friends.", zl: "This link is damaged or comes from a newer version.", sa: "You are playing alone for now. Challenge your first family.", in: "Places marked “We were here” count. Play fair, the app does not check. The link holds only the team name and numbers, no personal names and no list of places. The table updates when someone sends a new link.", te: (x, a, b) => "".concat(x, " challenge you! This month: ").concat(a, ", stamps in total: ").concat(b, ". Who will collect more?"), rh: "Together", rs: "The teams in the table also share a goal for this month.", rc: (a, b) => "Together: ".concat(a, " of ").concat(b, " places"), rk: "Goal reached! You have earned the “Together” stamp.", r0: "A shared goal will appear when the first team joins.", za: "Invite to a trip together", zo: "We will send your plan and who does what. The answer comes to your own messaging app.", zt: (x, k, p) => "".concat(x, " invite you on a trip together: ").concat(k, ". ").concat(p, " Will you join?"), zp: "We lead the way, you choose what we eat.", py: "A question for the other family", pw: "Send the question", pi: "Another question", pt: (x, q) => "".concat(x, " ask: ").concat(q, " We will answer too."), bz: "Invite families you know. The app does not connect you with strangers and has no chat.", ko: "Copied. Paste it into a message.", nk: "Could not copy. Press and hold the link to copy it:" }
  ];
  const PY = [["Jakie miejsce w okolicy pokazalibyście komuś, kto jest tu pierwszy raz?", "Which local place would you show to a first-time visitor?"], ["Co się u Was jada tylko w domu, a nigdy w restauracji?", "What do you eat only at home and never in a restaurant?"], ["Gdzie bawiliście się jako dzieci?", "Where did you play as children?"], ["Jakiego słowa używa tylko Wasza rodzina?", "Which word does only your family use?"], ["Jaką legendę opowiada się w Waszej okolicy?", "Which legend is told in your area?"], ["Która wyprawa Wam się nie udała, a dziś się z niej śmiejecie?", "Which trip went wrong but makes you laugh today?"], ["Co zabieracie zawsze, choć nigdy się nie przydaje?", "What do you always take along but never use?"], ["Gdzie pojechalibyście, gdyby decydowały tylko dzieci?", "Where would you go if only the children decided?"], ["Jaki zapach kojarzy Wam się z wakacjami?", "Which smell reminds you of holidays?"], ["Czego chcielibyście się od nas nauczyć?", "What would you like to learn from us?"]];
  const los = (n) => Math.floor(Math.random() * n), dz = () => {
    const d = /* @__PURE__ */ new Date();
    return "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0"));
  }, cal = (x, a, b) => typeof x === "number" && x === Math.floor(x) && x >= a && x <= b;
  const dobry = (x) => Array.isArray(x) && typeof x[0] === "string" && /^[a-z0-9]{8}$/.test(x[0]) && cal(x[1], 0, PR[0].length - 1) && cal(x[2], 0, ZW[0].length - 1) && cal(x[3], 0, 9999) && cal(x[4], 0, 999) && cal(x[5], 0, 9999) && /^20\d\d-(0[1-9]|1[0-2])-([0-2]\d|3[01])$/.test(x[6]);
  let pyt = 0, L = null, ja = 0, kom = "", lnk = "";
  try {
    L = JSON.parse(localStorage.getItem(KL));
  } catch (e) {
  }
  if (!L || typeof L.id !== "string" || !/^[a-z0-9]{8}$/.test(L.id) || !cal(L.p, 0, PR[0].length - 1) || !cal(L.z, 0, ZW[0].length - 1)) L = { id: Array.from({ length: 8 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[los(36)]).join(""), p: los(PR[0].length), z: los(ZW[0].length), t: [] };
  L.r = (Array.isArray(L.r) ? L.r : []).filter((x) => /^20\d\d-(0[1-9]|1[0-2])$/.test(x));
  L.t = (Array.isArray(L.t) ? L.t : []).filter(dobry);
  const zap = () => {
    try {
      localStorage.setItem(KL, JSON.stringify(L));
    } catch (e) {
    }
  }, naz = (p, z) => PR[en()][p] + " " + ZW[en()][z];
  (window.KOPIE = window.KOPIE || []).push({ k: "liga", daj: () => L, wez: (q) => {
    if (!q || typeof q !== "object") return;
    if (!L.t.length && !L.r.length && /^[a-z0-9]{8}$/.test(q.id) && cal(q.p, 0, PR[0].length - 1) && cal(q.z, 0, ZW[0].length - 1)) {
      L.id = q.id;
      L.p = q.p;
      L.z = q.z;
    }
    (Array.isArray(q.t) ? q.t : []).filter(dobry).forEach((x) => {
      const s = L.t.filter((y) => y[0] === x[0])[0];
      if (x[0] === L.id || s && s[6] >= x[6]) return;
      L.t = L.t.filter((y) => y[0] !== x[0]);
      L.t.push(x);
    });
    L.t = L.t.slice(0, 50);
    (Array.isArray(q.r) ? q.r : []).forEach((x) => {
      if (/^20\d\d-(0[1-9]|1[0-2])$/.test(x) && L.r.indexOf(x) < 0) L.r.push(x);
    });
    L.r.sort();
    zap();
  } });
  const my = () => {
    const d = dz(), b = P.Y().byl, w = window.PIECZATKI();
    return [L.id, L.p, L.z, w[0] + window.SEZONOWE() + L.r.length, w[1], Object.keys(b).filter((k) => String(b[k]).slice(0, 7) === d.slice(0, 7)).length, d];
  };
  const link = () => ADR + "#l=" + encodeURIComponent(JSON.stringify([1].concat(my())));
  const rys = () => {
    const l = T[en()], d = dz().slice(0, 7), mm = (x) => x[6].slice(0, 7) === d ? x[5] : 0, w = ja ? (x) => x[3] : mm, B = [my()].concat(L.t), su = B.reduce((a, x) => a + mm(x), 0), ce = B.length * 5, A = B.sort((a, b) => w(b) - w(a) || b[3] - a[3]);
    let miejsce = 0, pop = -1;
    if (L.t.length && su >= ce && L.r.indexOf(d) < 0) {
      L.r.push(d);
      zap();
      return rys();
    }
    $("lig").innerHTML = '<div class="wrap"><h2>'.concat(l.h, "</h2><p>").concat(l.s, '</p><p class="ldr"><small>').concat(l.my, "</small><b>").concat(naz(L.p, L.z), '</b><button type="button" data-l="lo">').concat(l.lo, '</button></p><p id="lik" role="status">').concat(kom, "</p>").concat(lnk ? '<p class="lnk2">'.concat(P.esc(lnk), "</p>") : "", '<button type="button" data-l="wy" class="glb">').concat(l.wy, '</button><div class="lif">').concat([l.m, l.r].map((x, i) => '<button type="button" data-l="t" data-v="'.concat(i, '" aria-pressed="').concat(ja === i, '">').concat(x, "</button>")).join(""), '</div><ol class="lit">').concat(A.map((x, i) => {
      const v = w(x);
      if (v !== pop) {
        miejsce = i + 1;
        pop = v;
      }
      return '<li class="'.concat(x[0] === L.id ? "my" : "", '"><span class="lin2">').concat(miejsce, '</span><span class="lio2"><b>').concat(naz(x[1], x[2])).concat(x[0] === L.id ? " (".concat(l.wa, ")") : "", "</b><small>").concat(ja ? l.pr(x[3], x[4]) : l.pm(v)).concat(x[0] === L.id ? "" : ", " + l.st((/* @__PURE__ */ new Date(x[6] + "T12:00")).toLocaleDateString(en() ? "en" : "pl", { day: "numeric", month: "long" })), "</small></span>").concat(x[0] === L.id ? "" : '<button type="button" data-l="us" data-v="'.concat(x[0], '" aria-label="').concat(l.us(naz(x[1], x[2])), '">×</button>'), "</li>");
    }).join(""), "</ol>").concat(L.t.length ? "" : "<p>".concat(l.sa, "</p>"), '<p class="sn">').concat(l.in, '</p><h3 class="rah">').concat(l.rh, "</h3>").concat(L.t.length ? "<p>".concat(l.rs, "</p><p><b>").concat(su >= ce ? l.rk : l.rc(su, ce), '</b></p><div class="rap" aria-hidden="true"><i style="width:').concat(Math.min(100, 100 * su / ce).toFixed(0), '%"></i></div>') : "<p>".concat(l.r0, "</p>")).concat(L.r.length ? '<ul class="wzm">'.concat(L.r.slice(-8).reverse().map((x) => "<li>".concat(window.KRAZEK("#17402f", "M43 18a6 6 0 1 1 0 12 6 6 0 1 1 0-12zM67 18a6 6 0 1 1 0 12 6 6 0 1 1 0-12zM33 42c0-13 20-13 20 0zM57 42c0-13 20-13 20 0z", l.rh, x.slice(5) + "." + x.slice(0, 4), true), "</li>")).join(""), "</ul>") : "", '<button type="button" data-l="za" class="glb">').concat(l.za, '</button><p class="sn">').concat(l.zo, '</p><div class="pyt"><small>').concat(l.py, "</small><b>").concat(PY[pyt][en()], '</b><button type="button" data-l="pw">').concat(l.pw, '</button><button type="button" data-l="pi">').concat(l.pi, '</button></div><p class="sn">').concat(l.bz, "</p></div>");
  };
  const mow = (x) => {
    kom = x;
    rys();
  }, kop = (x) => {
    const ok = () => {
      lnk = "";
      mow(T[en()].ko);
    }, nie = () => {
      lnk = x;
      mow(T[en()].nk);
    };
    try {
      navigator.clipboard.writeText(x).then(ok, nie);
    } catch (e) {
      nie();
    }
  };
  $("lig").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const g = b.dataset.l, v = b.dataset.v;
    kom = "";
    lnk = "";
    const wys = (x) => {
      if (navigator.share) navigator.share({ text: x }).catch((q) => {
        if (q.name !== "AbortError") kop(x);
      });
      else kop(x);
    };
    if (g === "lo") {
      const p = L.p, z = L.z;
      while (L.p === p && L.z === z) {
        L.p = los(PR[0].length);
        L.z = los(ZW[0].length);
      }
      zap();
    } else if (g === "t") ja = +v;
    else if (g === "us") {
      L.t = L.t.filter((x) => x[0] !== v);
      zap();
    } else if (g === "wy") {
      zap();
      const l = T[en()], m = my(), x = l.te(naz(L.p, L.z), l.pm(m[5]), m[3]) + "\n" + link();
      wys(x);
      return;
    } else if (g === "pi") pyt = (pyt + 1) % PY.length;
    else if (g === "pw") {
      wys(T[en()].pt(naz(L.p, L.z), PY[pyt][en()]));
      return;
    } else if (g === "za") {
      const l = T[en()], S = P.S(), k = $("miasto").selectedOptions[0].textContent + (S.date >= dz() ? ", " + (/* @__PURE__ */ new Date(S.date + "T12:00")).toLocaleDateString(en() ? "en" : "pl", { day: "numeric", month: "long" }) + ", " + S.from : "");
      wys(l.zt(naz(L.p, L.z), k, l.zp) + "\n" + window.LINKPLANU());
      return;
    }
    rys();
    const f = $("lig").querySelector(g === "t" ? '[data-l=t][data-v="'.concat(v, '"]') : g === "lo" || g === "pi" ? "[data-l=".concat(g, "]") : "[data-l=wy]");
    if (f) f.focus({ preventScroll: true });
  };
  const patrz = () => {
    const h = location.hash;
    if (h.slice(0, 3) !== "#l=") return;
    let q = null;
    try {
      q = JSON.parse(decodeURIComponent(h.slice(3)));
    } catch (e) {
    }
    try {
      history.replaceState(null, "", location.pathname + location.search);
    } catch (e) {
    }
    const l = T[en()], x = Array.isArray(q) && q[0] === 1 ? q.slice(1, 8) : null;
    lnk = "";
    if (!dobry(x)) kom = l.zl;
    else if (x[0] === L.id) kom = l.nm;
    else {
      const s = L.t.filter((y) => y[0] === x[0])[0];
      if (!s || s[6] <= x[6]) {
        L.t = L.t.filter((y) => y[0] !== x[0]);
        L.t.unshift(x);
        L.t = L.t.slice(0, 50);
      }
      zap();
      kom = l.no(naz(x[1], x[2]));
    }
    if (window.IDZ) IDZ("o", "pas", "lig");
    rys();
  };
  addEventListener("pnw-plan", () => rys());
  addEventListener("pnw-sezon", () => rys());
  addEventListener("hashchange", patrz);
  $("lang").addEventListener("click", () => setTimeout(() => {
    kom = "";
    rys();
  }, 0));
  rys();
  patrz();
}

;window.LINKSTART();window.WSPOLNIESTART()
;if (window.top !== window.self) {
  const a = document.createElement("a");
  a.href = location.origin + location.pathname;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = "Otwórz „Przepis na wyprawę” / Open the app";
  a.style.cssText = "display:block;padding:40px 20px;font:700 22px sans-serif;color:#17402f";
  document.body.textContent = "";
  document.body.appendChild(a);
  throw new Error("ramka");
}
{
  const $ = (i) => document.getElementById(i), MAPY = ["plan/bi.json", "plan/bi/o.bin", "plan/m-bi.json", "plan/bl.json", "plan/bl/o.bin", "plan/m-bl.json", "plan/bp.json", "plan/bp/o.bin", "plan/m-bp.json", "plan/ch.json", "plan/ch/o.bin", "plan/m-ch.json", "plan/cl.json", "plan/cl/o.bin", "plan/m-cl.json", "plan/hr.json", "plan/hr/o.bin", "plan/m-hr.json", "plan/ja.json", "plan/ja/o.bin", "plan/m-ja.json", "plan/kk.json", "plan/kk/o.bin", "plan/m-kk.json", "plan/kr.json", "plan/kr/o.bin", "plan/m-kr.json", "plan/lb.json", "plan/lb/o.bin", "plan/m-lb.json", "plan/lc.json", "plan/lc/o.bin", "plan/m-lc.json", "plan/lk.json", "plan/lk/o.bin", "plan/m-lk.json", "plan/lt.json", "plan/lt/o.bin", "plan/m-lt.json", "plan/lu.json", "plan/lu/o.bin", "plan/m-lu.json", "plan/op.json", "plan/op/o.bin", "plan/m-op.json", "plan/pa.json", "plan/pa/o.bin", "plan/m-pa.json", "plan/pu.json", "plan/pu/o.bin", "plan/m-pu.json", "plan/ra.json", "plan/ra/o.bin", "plan/m-ra.json", "plan/ry.json", "plan/ry/o.bin", "plan/m-ry.json", "plan/sw.json", "plan/sw/o.bin", "plan/m-sw.json", "plan/to.json", "plan/to/o.bin", "plan/m-to.json", "plan/wl.json", "plan/wl/o.bin", "plan/m-wl.json", "plan/za.json", "plan/za/o.bin", "plan/m-za.json", "plan/zj.json", "plan/zj/o.bin", "plan/m-zj.json", "plan/kraj.json", "plan/kraj.bin", "plan/kraj.webp"], ios = /iPhone|iPad|iPod/.test(navigator.userAgent), ikona = navigator.standalone === true || matchMedia("(display-mode:standalone)").matches;
  const T = {
    pl: {
      h: "Weź apkę ze sobą",
      kl: "Dodaj ikonę na telefon",
      ios: "Żeby mieć ikonę: w Safari stuknij Udostępnij (kwadrat ze strzałką w górę), a potem „Do ekranu początkowego”. Jeśli nie widzisz tego przycisku, poszukaj go pod trzema kropkami.",
      inne: "Żeby mieć ikonę: otwórz menu przeglądarki i wybierz „Dodaj do ekranu głównego” albo „Zainstaluj”.",
      dane: "Po dodaniu otwórz ikonę raz z internetem. Ikona może nie widzieć tego, co tu zaznaczysz. Wtedy zapisz kopię poniżej i wczytaj ją w ikonie.",
      nie: "Ta przeglądarka nie potrafi działać bez internetu.",
      start: "Przygotowuję apkę do działania bez internetu...",
      ile: (a2, b) => "Pobieram mapy na wyprawę: ".concat(a2, " z ").concat(b, "."),
      ok: "Gotowe. Mapy, miejsca i plan dnia działają bez internetu. Prowadzenie do celu i strony ze źródłami potrzebują sieci.",
      brak: "Nie udało się pobrać wszystkiego. Spróbuję ponownie, gdy otworzysz apkę z internetem.",
      osz: "Masz włączone oszczędzanie danych, więc mapa pobiera się dopiero, gdy ją otworzysz.",
      wsz: "Pobierz wszystkie mapy (około 4 MB)",
      zb: (m, n) => "Pobierz też ulice i budynki: ".concat(m, " (około ").concat(n, " MB)"),
      zi: (a2, b) => "Pobieram ulice i budynki: ".concat(a2, " z ").concat(b, "."),
      zo: (m) => " Ulice i budynki też masz w telefonie: ".concat(m, "."),
      zn: " Ulice i budynki działają bez sieci tam, gdzie mapa była już przybliżana, albo po pobraniu okolicy.",
      nowa: "Jest nowa wersja apki.",
      od: "Odśwież"
    },
    en: {
      h: "Take the app with you",
      kl: "Add the icon to your phone",
      ios: "To get an icon: in Safari tap Share (the square with an arrow pointing up), then “Add to Home Screen”. If you cannot see that button, look under the three dots.",
      inne: "To get an icon: open the browser menu and choose “Add to Home screen” or “Install”.",
      dane: "After adding it, open the icon once while online. The icon may not see what you mark here. If so, save a backup below and load it in the icon.",
      nie: "This browser cannot work offline.",
      start: "Getting the app ready to work offline...",
      ile: (a2, b) => "Downloading maps for your trip: ".concat(a2, " of ").concat(b, "."),
      ok: "Ready. Maps, places and the day plan work offline. Directions and source pages need a connection.",
      brak: "Could not download everything. I will try again when you open the app online.",
      osz: "Data saver is on, so each map downloads only when you open it.",
      wsz: "Download all maps (about 4 MB)",
      zb: (m, n) => "Also download streets and buildings: ".concat(m, " (about ").concat(n, " MB)"),
      zi: (a2, b) => "Downloading streets and buildings: ".concat(a2, " of ").concat(b, "."),
      zo: (m) => " Streets and buildings are on your phone too: ".concat(m, "."),
      zn: " Streets and buildings work offline where you have already zoomed in, or after you download the area.",
      nowa: "There is a new version of the app.",
      od: "Refresh"
    }
  };
  const MB = { "bi": 3, "bl": 3, "bp": 1, "ch": 1, "cl": 2, "hr": 2, "ja": 1, "kk": 2, "kr": 2, "lb": 5, "lc": 1, "lk": 3, "lt": 2, "lu": 2, "op": 2, "pa": 1, "pu": 3, "ra": 1, "ry": 1, "sw": 1, "to": 2, "wl": 1, "za": 1, "zj": 3 }, CP = "pnw-plan-2853cbcea9", pw = () => window.PLANM && PLANM.dla(window.PNW.S().miasto) || "lu", naz = () => {
    const q = window.MIASTA && MIASTA[window.PNW.S().miasto] || typeof MIASTA !== "undefined" && MIASTA[window.PNW.S().miasto];
    return q ? q.nazwa[+(window.PNW.S().lang === "en")] : "Lublin";
  };
  let KA = [], KAp = "";
  const spis = async () => {
    const p = pw();
    if (KAp === p) return;
    const q = await (await fetch("plan/" + p + ".json")).json();
    KA = q.k.map((x) => "plan/" + p + "/" + x + ".bin");
    KAp = p;
  };
  let zb = 0, st = "start", a = 0, zach = null, nowy = null, klik = false, trwa = false;
  const N = MAPY, t = () => T[window.PNW.S().lang] || T.pl;
  const rys = () => {
    const l = t();
    $("ih").textContent = l.h;
    $("is").textContent = st === "ile" ? l.ile(a, N.length) : st === "zb" ? l.zi(zb, KA.length) : l[st] + (st === "ok" ? KA.length && zb >= KA.length ? l.zo(naz()) : l.zn : "");
    $("iw").hidden = !(st === "osz" || st === "ok" && zb < KA.length);
    $("iw").textContent = st === "ok" ? l.zb(naz(), MB[pw()] || 1) : l.wsz;
    $("ii").hidden = ikona || !zach;
    $("ii").textContent = l.kl;
    $("it").hidden = ikona;
    $("it").textContent = (zach ? "" : (ios ? l.ios : l.inne) + " ") + (ios ? l.dane : "");
    $("nw").hidden = !nowy;
    $("nwt").textContent = l.nowa;
    $("nwb").textContent = l.od;
  };
  const pobierz = async () => {
    if (trwa) return;
    trwa = true;
    try {
      const c = await caches.open(CP), mam = async (n) => !!await c.match(new URL(n, location.href).href);
      a = 0;
      const br = [];
      for (const n of N) await mam(n) ? a++ : br.push(n);
      for (const n of br) {
        st = "ile";
        rys();
        const r = await fetch(n);
        if (!r.ok) throw 0;
        await r.blob();
        a++;
      }
      for (let i = 0; i < 20; i++) {
        let z = 0;
        for (const n of N) if (await mam(n)) z++;
        if (z === N.length) {
          st = "ok";
          zb = await ileZb();
          break;
        }
        st = "brak";
        await new Promise((r) => setTimeout(r, 250));
      }
    } catch (e) {
      st = "brak";
    }
    trwa = false;
    rys();
  };
  const mamZb = async () => new Set((await (await caches.open(CP)).keys()).map((q) => q.url)), ileZb = async () => {
    try {
      await spis();
    } catch (e) {
      return 0;
    }
    const m = await mamZb();
    return KA.filter((u) => m.has(new URL(u, location.href).href)).length;
  };
  const zblizenia = async () => {
    if (trwa) return;
    trwa = true;
    try {
      await spis();
    } catch (e) {
      trwa = false;
      st = "brak";
      return rys();
    }
    const mam = await mamZb(), br = KA.filter((u) => !mam.has(new URL(u, location.href).href));
    zb = KA.length - br.length;
    st = "zb";
    rys();
    let i = 0, zle = 0;
    await Promise.all([0, 1, 2, 3, 4, 5, 6, 7].map(async () => {
      while (i < br.length && zle < 5) {
        const u = br[i++];
        try {
          const r = await fetch(u);
          if (!r.ok) throw 0;
          await r.blob();
          zb++;
          if (zb % 10 === 0) rys();
        } catch (e) {
          zle++;
        }
      }
    }));
    await new Promise((r) => setTimeout(r, 600));
    zb = await ileZb();
    st = "ok";
    trwa = false;
    rys();
  };
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    zach = e;
    rys();
  });
  addEventListener("appinstalled", () => {
    zach = null;
    rys();
  });
  $("ii").onclick = () => {
    const z = zach;
    zach = null;
    if (z) z.prompt();
    rys();
  };
  $("iw").onclick = () => st === "ok" ? zblizenia() : pobierz();
  $("lang").addEventListener("click", () => setTimeout(rys));
  if (window.IntersectionObserver) new IntersectionObserver((L) => {
    if (L.some((q) => q.isIntersecting) && st === "ok" && KAp !== pw()) ileZb().then((n) => {
      zb = n;
      rys();
    });
  }).observe($("ih"));
  $("nwb").onclick = () => {
    klik = true;
    if (nowy) nowy.postMessage("nowa");
    setTimeout(() => location.reload(), 4e3);
  };
  const sw = navigator.serviceWorker, moze = sw && window.caches && (location.protocol === "https:" || location.hostname === "localhost");
  if (!moze) st = "nie";
  else {
    sw.addEventListener("controllerchange", () => {
      if (klik) location.reload();
    });
    const start = async () => {
      try {
        const r = await sw.register("sw.js"), czeka = (w) => {
          if (w && sw.controller) {
            nowy = w;
            rys();
          }
        };
        czeka(r.waiting);
        r.addEventListener("updatefound", () => {
          const w = r.installing;
          w.addEventListener("statechange", () => {
            if (w.state === "installed") czeka(w);
            if (w.state === "redundant" && !sw.controller) {
              st = "brak";
              rys();
            }
          });
        });
        document.addEventListener("visibilitychange", () => {
          if (!document.hidden) {
            r.update().catch(() => {
            });
            if (st === "brak") pobierz();
          }
        });
        addEventListener("online", () => {
          if (st === "brak") pobierz();
        });
        await sw.ready;
        if (!sw.controller) await new Promise((k) => {
          sw.addEventListener("controllerchange", k, { once: true });
          setTimeout(k, 3e3);
        });
        const o = navigator.connection && navigator.connection.saveData;
        if (o) {
          const c = await caches.open(CP);
          if ((await c.keys()).length < N.length) {
            st = "osz";
            rys();
            return;
          }
        }
        pobierz();
      } catch (e) {
        st = "brak";
        rys();
      }
    };
    if (document.readyState === "complete") start();
    else addEventListener("load", start);
  }
  rys();
}

;window.PNWK=8;
