// Datele vin din Exams.txt. `zi` este ziua săptămânii scrisă acolo; test-date.js o verifică.
const PROBE = [
  { id: "rc-test", tip: "test", scurt: "RC", nume: "Rețele de calculatoare: test final + subnetare", data: "2027-01-12", zi: "marți",
    nota: "Două părți: una de subnetare și testul final din grile.", linkuri: ["rc", "g-rc-lab"] },
  { id: "fiz-lab", tip: "test", scurt: "Fiz lab", nume: "Fizică II: test de laborator", data: "2027-01-14", zi: "joi",
    linkuri: ["fizica-lab", "pdf-lab", "g-fiz2"] },
  { id: "poo-lab", tip: "test", scurt: "POO lab", nume: "Programare orientată pe obiecte: testul 2 de laborator", data: "2027-01-15", zi: "vineri",
    nota: "Problemă cu 3 clase.", linkuri: ["poo", "pdf-poo"] },
  { id: "ipm", tip: "examen", scurt: "IPM II", nume: "Învățare prin muncă II", data: "2027-01-15", zi: "vineri", ora: "16.00", sala: "C307",
    prof: "Ungurean Ioan, Pînzariu Marian Nicolae, Terenti Mihail", nota: "În aceeași zi cu testul de laborator la POO.", linkuri: [] },
  { id: "poo", tip: "examen", scurt: "POO", nume: "Programare orientată pe obiecte", data: "2027-01-21", zi: "joi", ora: "9.00", sala: "C204, C207",
    prof: "Prodan Remus Cătălin, Bilius Laura Bianca", linkuri: ["poo", "pdf-poo"] },
  { id: "ts", tip: "examen", scurt: "TS", nume: "Teoria sistemelor", data: "2027-01-25", zi: "luni", ora: "15.00", sala: "C101",
    prof: "Turcu Corneliu Octavian, Buzduga Corneliu", linkuri: ["g-ts"] },
  { id: "deea", tip: "examen", scurt: "DEEA I", nume: "Dispozitive electronice și electronică analogică I", data: "2027-01-29", zi: "vineri", ora: "9.00", sala: "Amf. RR",
    prof: "Graur Adrian, Pohoață Sorin", nota: "Un subiect de teorie și probleme practice.", linkuri: ["deea", "pdf-deea-pr", "pdf-deea-t"] },
  { id: "rc", tip: "examen", scurt: "RC", nume: "Rețele de calculatoare", data: "2027-02-02", zi: "marți", ora: "12.00", sala: "Amf. DH",
    prof: "Potorac Dan Alin, Beguni Cătălin", linkuri: ["g-rc-examen", "g-rc-lab", "rc"] },
  { id: "soc", tip: "examen", scurt: "SOC", nume: "Structura și organizarea calculatoarelor", data: "2027-02-05", zi: "vineri", ora: "9.00", sala: "D205",
    prof: "Zagan Ionel, Ciobanu Elena Eugenia", linkuri: ["soc", "pdf-soc", "g-soc"] },
  { id: "fiz2", tip: "examen", scurt: "Fizică II", nume: "Fizică II", data: "2027-02-07", zi: "duminică", ora: "09.00-18.00", sala: "Amf. NB",
    prof: "Rotaru Aurelian, Soroceanu Ion", linkuri: ["fizica-examen", "pdf-fiz2", "g-fiz2"] },
];

// [text, adresă față de rădăcina site-ului]
const LINKURI = {
  "rc": ["Fișă subnetare", "site/rc.html"],
  "fizica-lab": ["Fișă laboratoare", "site/fizica-lab.html"],
  "poo": ["Fișă POO", "site/poo.html"],
  "soc": ["Fișă SOC", "site/soc.html"],
  "fizica-examen": ["Fișă probleme", "site/fizica-examen.html"],
  "pdf-lab": ["PDF laboratoare Fizică", "Fizica2_partea_practica_laboratoare.pdf"],
  "pdf-fiz2": ["PDF probleme Fizică II", "Fizica2_tipuri_probleme_examen.pdf"],
  "pdf-poo": ["PDF teorie POO", "POO_teorie_examen.pdf"],
  "pdf-soc": ["PDF SOC, partea scrisă", "SOC_partea_scrisa.pdf"],
  "deea": ["Fișă DEEA", "site/deea.html"],
  "pdf-deea-pr": ["PDF probleme DEEA", "DEEA1_probleme_rezolvate.pdf"],
  "pdf-deea-t": ["PDF teorie DEEA", "DEEA1_teorie_60_subiecte.pdf"],
  "g-soc": ["Grile SOC", "site/grile.html?g=soc"],
  "g-fiz2": ["Grile Fizică II", "site/grile.html?g=fiz2"],
  "g-rc-lab": ["Grile RC laboratoare", "site/grile.html?g=rc-lab"],
  "g-rc-examen": ["RC pentru examen", "site/grile.html?g=rc-examen"],
  "g-ts": ["Grile TS", "site/grile.html?g=ts"],
};

// Ce arată grile.html?g=…: [pagina din cadru, versiunea online]. Claude nu se lasă încadrat, deci cele 4 sunt copii locale din 30.12.2026.
const GRILE = {
  "soc": ["grile/soc/index.html", "https://claude.ai/artifact/GjSBc1FbGT89Y7FXm8EWwo"],
  "fiz2": ["grile/fiz2/index.html", "https://claude.ai/artifact/TpmWohMN9Hq1GBnD9jvUfM"],
  "rc-lab": ["grile/rc-lab/index.html", "https://claude.ai/artifact/3Szm24yusvUXNF77aeSpka"],
  "rc-examen": ["grile/rc-examen/index.html", "https://claude.ai/artifact/HnsbfupJDpfqP86t11f1Yg"],
  "ts": ["https://boghianpavel.github.io/grile-ts/", "https://boghianpavel.github.io/grile-ts/"],
};

const FISE = { "rc": "Subnetare", "fizica-lab": "Fizică lab", "poo": "POO", "deea": "DEEA", "soc": "SOC", "fizica-examen": "Fizică II" };

const dataLocala = (s) => { const [a, l, z] = s.split("-"); return new Date(a, l - 1, z); };
const azi = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const zilePana = (s) => Math.round((dataLocala(s) - azi()) / 864e5); // round: trecerea la ora de vară
const cateZile = (n) => n < 0 ? "a trecut" : n === 0 ? "azi" : n === 1 ? "mâine" : `${n}${n % 100 >= 20 || n % 100 === 0 ? " de" : ""} zile`;
const dataLunga = (s) => dataLocala(s).toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long" });

const citeste = (fisa) => { try { return JSON.parse(localStorage.getItem("fisa:" + fisa)) || {}; } catch { return {}; } };

if (typeof document !== "undefined") {
  const pagina = document.body.dataset.fisa; // lipsește pe pagina principală
  const baza = pagina ? "../" : "";
  const grila = pagina === "grile" ? new URLSearchParams(location.search).get("g") : null;

  const bara = document.createElement("nav");
  bara.className = "bara";
  bara.setAttribute("aria-label", "Pagini");
  bara.innerHTML = "<div>" + [["", "Calendar", "index.html"], ...Object.entries(FISE).map(([id, t]) => [id, t, LINKURI[id][1]])]
    .map(([id, t, h]) => `<a href="${baza}${h}"${id === (pagina || "") ? ' aria-current="page"' : ""}>${t}</a>`).join("")
    + "</div><div><b>Grile:</b>" + Object.entries(LINKURI).filter(([id]) => id.startsWith("g-"))
      .map(([, [t, h]]) => `<a href="${baza}${h}"${h.endsWith("?g=" + grila) ? ' aria-current="page"' : ""}>${t.replace("Grile ", "")}</a>`).join("") + "</div>";
  document.body.prepend(bara);
  for (const l of bara.querySelectorAll("[aria-current]")) l.parentElement.scrollLeft = l.offsetLeft - 16; // pe telefon rândul se derulează

  if (FISE[pagina]) {
    // Termenul, sub titlu
    const probe = PROBE.filter((p) => p.linkuri.includes(pagina) && zilePana(p.data) >= 0);
    const termen = document.createElement("p");
    termen.className = "termen";
    termen.textContent = probe.map((p) => `${p.tip === "test" ? "Test" : "Examen"} ${dataLunga(p.data)}: ${cateZile(zilePana(p.data))}`).join(". ");
    document.querySelector("h1").after(termen);

    // Cuprins și bifa „știu asta” la fiecare secțiune
    const sectiuni = [...document.querySelectorAll(".fisa section[id]")];
    const gata = new Set((citeste(pagina).gata || []).filter((id) => sectiuni.some((s) => s.id === id)));
    const cuprins = document.createElement("ol");
    cuprins.className = "cuprins";
    const salveaza = () => {
      try { localStorage.setItem("fisa:" + pagina, JSON.stringify({ gata: [...gata], total: sectiuni.length })); } catch { /* stocare blocată: bifele țin doar cât e pagina deschisă */ }
    };
    for (const s of sectiuni) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "#" + s.id;
      a.textContent = s.querySelector("h2").textContent;
      li.append(a);
      cuprins.append(li);

      const eticheta = document.createElement("label");
      eticheta.className = "stiu";
      const bifa = document.createElement("input");
      bifa.type = "checkbox";
      bifa.checked = gata.has(s.id);
      li.classList.toggle("gata", bifa.checked);
      bifa.onchange = () => {
        bifa.checked ? gata.add(s.id) : gata.delete(s.id);
        li.classList.toggle("gata", bifa.checked);
        salveaza();
      };
      eticheta.append(bifa, "Știu asta");
      s.append(eticheta);
    }
    salveaza();
    document.querySelector(".fisa section[id]").before(cuprins);
  }
}

if (typeof module !== "undefined") module.exports = { PROBE, LINKURI, GRILE, FISE, dataLocala, cateZile };
