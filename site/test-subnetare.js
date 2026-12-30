// node site/test-subnetare.js: verifică funcțiile și exemplele rezolvate din rc.html.
const assert = require("node:assert"), fs = require("node:fs"), path = require("node:path");
const html = fs.readFileSync(path.join(__dirname, "rc.html"), "utf8");
const cod = html.match(/<script id="calcul">([\s\S]*?)<\/script>/)[1];
const { masca, inText, dinText, subretea, calcul, prefixPentru, vlsm, verificaAdresa, verificaVlsm, exercitiuAdresa, exercitiuVlsm, marime } =
  new Function(cod + "; return { masca, inText, dinText, subretea, calcul, prefixPentru, vlsm, verificaAdresa, verificaVlsm, exercitiuAdresa, exercitiuVlsm, marime };")();

const campuri = (ip, p) => { const c = calcul(ip, p); return [c.retea, c.masca, c.broadcast, c.prima, c.ultima].map(inText).concat(String(c.gazde)); };
const randuri = (t) => [...t.matchAll(/<tr>(.*?)<\/tr>/g)].map((r) => [...r[1].matchAll(/<td>(.*?)<\/td>/g)].map((c) => c[1])).filter((r) => r.length);
const tabele = (atribut) => {
  const t = [...html.matchAll(new RegExp(`<table ${atribut}[^>]*>[\\s\\S]*?</table>`, "g"))];
  assert(t.length, "lipsesc tabelele " + atribut);
  return t.map((m) => ({ rand: randuri(m[0]), sub: subretea(m[0].match(/="([^"]*)"/)[1]), tot: m[0] }));
};

// Exemple cunoscute
assert.deepEqual(campuri(dinText("192.168.1.130"), 25), ["192.168.1.128", "255.255.255.128", "192.168.1.255", "192.168.1.129", "192.168.1.254", "126"]);
assert.deepEqual(campuri(dinText("10.200.255.9"), 9), ["10.128.0.0", "255.128.0.0", "10.255.255.255", "10.128.0.1", "10.255.255.254", "8388606"]);
assert.deepEqual(campuri(dinText("255.255.255.255"), 30), ["255.255.255.252", "255.255.255.252", "255.255.255.255", "255.255.255.253", "255.255.255.254", "2"]);
assert.equal(masca(0), 0);
assert.deepEqual([2, 3, 6, 7, 30, 31, 62, 63, 500].map(prefixPentru), [30, 29, 29, 28, 27, 26, 26, 25, 23]);
for (const s of ["", "1.2.3", "1.2.3.4.5", "1.2.3.256", "1.2..4", "a.b.c.d", "-1.2.3.4"]) assert.equal(dinText(s), null, s);
for (const s of ["1.2.3.4", "1.2.3.4/", "1.2.3.4/33", "1.2.3.4/24/1"]) assert.equal(subretea(s), null, s);

// Tabelele din pagină
const baza = html.match(/<table class="baza">[\s\S]*?<\/table>/g).flatMap(randuri);
assert.equal(baza.length, 15);
for (const [pre, m, h, gazde, pas, wild] of baza) {
  const p = Number(pre.slice(1));
  assert.deepEqual([m, h, gazde, pas, wild], [inText(masca(p)), String(32 - p), String(marime(p) - 2), String(marime(p < 24 ? p + 8 : p)), inText(~masca(p) >>> 0)], pre);
}
for (const { rand, sub } of tabele("data-adresa")) assert.deepEqual(rand.flat(), campuri(sub.ip, sub.prefix));
for (const { rand, sub, tot } of tabele("data-egale")) {
  const p = Number(tot.match(/data-prefix="(\d+)"/)[1]);
  assert.equal(rand.length, 2 ** (p - sub.prefix));
  rand.forEach((r, i) => { const c = calcul(sub.ip + i * marime(p), p); assert.deepEqual(r, [String(i + 1), ...[c.retea, c.prima, c.ultima, c.broadcast].map(inText)]); });
}
for (const { rand, sub } of tabele("data-vlsm")) {
  const cerinte = rand.map((r) => ({ nume: r[0], gazde: Number(r[1]) }));
  assert.deepEqual(rand, vlsm(sub.ip, sub.prefix, [...cerinte].reverse()).sort((a, b) => a.retea - b.retea)
    .map((s, i) => [rand[i][0], String(s.cerute), `${inText(s.retea)}/${s.prefix}`, ...[s.prima, s.ultima, s.broadcast].map(inText)]));
}

// Exerciții generate
for (let i = 0; i < 500; i++) {
  const { ip, prefix } = exercitiuAdresa(), c = campuri(ip, prefix);
  assert(dinText(c[0]) <= ip && ip <= dinText(c[2]) && dinText(c[0]) % marime(prefix) === 0);
  assert.deepEqual(verificaAdresa(ip, prefix, c), ["", "", "", "", "", ""]);
  assert(verificaAdresa(ip, prefix, [c[2], "", "x", c[4], c[3], "0"]).every(Boolean));

  const ex = exercitiuVlsm(), rez = vlsm(ex.baza, ex.prefix, ex.cerinte), capat = ex.baza + marime(ex.prefix);
  assert(ex.cerinte.length >= 3 && ex.cerinte.length <= 5 && rez.length === ex.cerinte.length);
  rez.forEach((s, j) => {
    assert.equal(s.retea % marime(s.prefix), 0, "nealiniată");
    assert(s.retea >= ex.baza && s.broadcast < capat, "iese din rețea");
    assert(s.gazde >= s.cerute && (s.prefix === 30 || marime(s.prefix + 1) - 2 < s.cerute), "prefix nepotrivit");
    for (const t of rez.slice(j + 1)) assert(s.broadcast < t.retea || t.broadcast < s.retea, "suprapunere");
  });
  const raspuns = ex.cerinte.map((q) => { const s = rez.find((r) => r.nume === q.nume); return `${inText(s.retea)}/${s.prefix}`; });
  assert(verificaVlsm(ex.baza, ex.prefix, ex.cerinte, raspuns).every((m) => m === ""));
}

// Verificarea VLSM: altă așezare corectă trece, fiecare fel de greșeală e prins
const cer = [{ nume: "LAN A", gazde: 50 }, { nume: "LAN B", gazde: 50 }, { nume: "WAN 1", gazde: 2 }], b = dinText("192.168.1.0");
const v = (...r) => verificaVlsm(b, 24, cer, r);
assert.deepEqual(v("192.168.1.192/26", "192.168.1.0/26", "192.168.1.100/30"), ["", "", ""]);
assert.match(v("192.168.1.0/27", "", "x")[0], /prea mic /);
assert.match(v("192.168.1.0/25", "", "x")[0], /prea mare/);
assert.match(v("192.168.1.32/26", "", "x")[0], /nu poate începe/);
assert.match(v("192.168.2.0/26", "", "x")[0], /iese/);
assert.match(v("192.168.1.0/26", "192.168.1.0/26", "192.168.1.64/30")[1], /suprapune cu LAN A/);
assert.equal(vlsm(b, 26, cer), null);
console.log("ok");
