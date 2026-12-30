// node site/test-date.js: verifică zilele săptămânii, legăturile și formele „zile / de zile”.
const assert = require("node:assert"), fs = require("node:fs"), path = require("node:path");
const { PROBE, LINKURI, GRILE, FISE, dataLocala, cateZile } = require("./site.js");
const txt = fs.readFileSync(path.join(__dirname, "../Exams.txt"), "utf8");
for (const p of PROBE) {
  assert.equal(dataLocala(p.data).toLocaleDateString("ro-RO", { weekday: "long" }), p.zi, p.id);
  assert(txt.includes(p.data.split("-").reverse().join(".")), p.id + ": data nu e în Exams.txt");
  for (const l of p.linkuri) assert(LINKURI[l], l);
}
for (const [t, h] of Object.values(LINKURI)) {
  assert(fs.existsSync(path.join(__dirname, "..", h.split("?")[0])), t);
  if (h.includes("?g=")) assert(GRILE[h.split("?g=")[1]], t);
}
for (const [a] of Object.values(GRILE)) assert(a.startsWith("https:") || fs.existsSync(path.join(__dirname, a)), a);
for (const u of txt.match(/https:\S+/g)) assert(Object.values(GRILE).some(([, h]) => h === u), "lipsește " + u);
for (const f of Object.keys(FISE)) assert(LINKURI[f], f);
assert.deepEqual([0, 1, 2, 19, 20, 39, 101].map(cateZile), ["azi", "mâine", "2 zile", "19 zile", "20 de zile", "39 de zile", "101 zile"]);
console.log("ok");
