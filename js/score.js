// js/score.js
// Ukupna ocjena sklopa (0–100) iz četiri kategorije:
//   1) Performanse            – koliko sklop pokriva ono što namjena traži
//   2) Kompatibilnost         – rezultat pravila iz compat.js
//   3) Odnos cijene i perf.   – koliko novca je "bačeno" na višak ili preskupe dijelove
//   4) Potencijal nadogradnje – platforma, RAM, napajanje/kućište, format ploče
// Samo logika (bez DOM-a). Prikaz je u app.js.
//
// VAŽNO: kao i bottleneck.js i fps.js, ovo je heuristika nad relativnim ocjenama
// "snaga" iz data.js, a ne benchmark. Ocjene su orijentacija, ne garancija.
// Ocjena podrške socketa (AM5, LGA1851...) odražava stanje poznato kad je baza pisana.
//
// Zavisi od globalnih iz drugih fajlova: procesori, maticnePloce, graficke, ramovi,
// ssdovi, napajanja, kucista, hladnjaci (data.js), provjeriKompatibilnost, imaGresaka,
// OSTALO_W, REZERVA, ORIGINALNI_HLADNJAK (compat.js), analizirajBottleneck
// (bottleneck.js) i VALUTA (app.js). Učitaj ovaj fajl prije app.js.

const OC_TEZINE = { performanse: 0.40, kompatibilnost: 0.25, cijena: 0.20, nadogradnja: 0.15 };

const OC_KATEGORIJE = {
  performanse: "Performanse",
  kompatibilnost: "Kompatibilnost",
  cijena: "Odnos cijene i performansi",
  nadogradnja: "Potencijal za nadogradnju"
};

// Ako sklop ima grešku kompatibilnosti, ukupna ocjena ne može preći ovu granicu.
const OC_MAX_SA_GRESKOM = 45;

const OC_SLOTOVI = ["cpu", "mb", "ram", "gpu", "ssd", "psu", "kuciste", "hladnjak"];
const OC_SLOT_NAZIV = {
  cpu: "Procesor", mb: "Matična ploča", ram: "RAM", gpu: "Grafička",
  ssd: "SSD", psu: "Napajanje", kuciste: "Kućište", hladnjak: "Hladnjak"
};

function ocBaze() {
  return {
    cpu: procesori, mb: maticnePloce, ram: ramovi, gpu: graficke, ssd: ssdovi,
    psu: napajanja, kuciste: kucista, hladnjak: [ORIGINALNI_HLADNJAK, ...hladnjaci]
  };
}

// ---------- pomoćne ----------
const ocSuma = niz => niz.reduce((x, y) => x + y, 0);
const ocOgranici = (x, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, x));
const ocKm = x => `${Math.round(x)} ${VALUTA}`;
const ocUkupnaCijena = b => ocSuma(OC_SLOTOVI.map(s => (b[s] ? b[s].cijena : 0)));
const ocNajjeftiniji = niz => niz.length ? niz.reduce((m, d) => (d.cijena < m.cijena ? d : m)) : null;

function ocOznaka(bodovi, imaGresku) {
  if (imaGresku) return "Sklop nije kompatibilan";
  if (bodovi >= 85) return "Odličan sklop";
  if (bodovi >= 70) return "Vrlo dobar sklop";
  if (bodovi >= 55) return "Dobar sklop";
  if (bodovi >= 40) return "Osrednji sklop";
  return "Slab sklop";
}

// ======================================================
//  1) PERFORMANSE
// ======================================================
// "Cilj" = nivo dijela koji ta namjena realno traži (skala 1–10 iz data.js).
// Dio koji dostigne cilj dobije ~75–80% bodova, ostatak do 100% je rezerva iznad cilja.
const OC_CILJEVI = {
  gaming:        { cpu: 6.5, gpu: 6, ram: 16, ssd: 1000, w: { cpu: 0.30, gpu: 0.50, ram: 0.10, ssd: 0.10 } },
  kancelarija:   { cpu: 4,   gpu: 1, ram: 16, ssd: 500,  w: { cpu: 0.40, gpu: 0.10, ram: 0.25, ssd: 0.25 } },
  editing:       { cpu: 7.5, gpu: 5, ram: 32, ssd: 1000, w: { cpu: 0.35, gpu: 0.30, ram: 0.20, ssd: 0.15 } },
  programiranje: { cpu: 6,   gpu: 1, ram: 32, ssd: 1000, w: { cpu: 0.40, gpu: 0.10, ram: 0.35, ssd: 0.15 } }
};
const OC_GPU_CILJ_GAMING = { "1080p": 4.5, "1440p": 6, "4k": 8 };

function ocCilj(o) {
  const c = OC_CILJEVI[o.namjena] || OC_CILJEVI.gaming;
  const gpu = o.namjena === "gaming" ? (OC_GPU_CILJ_GAMING[o.rezolucija] ?? 6) : c.gpu;
  return { ...c, gpu };
}

function ocFitnes(vrijednost, cilj, maks) {
  const pokrivenost = Math.min(1, vrijednost / cilj);
  const rezerva = Math.min(1, vrijednost / maks);
  return 0.75 * pokrivenost + 0.25 * rezerva;
}

function ocNivoPremaCilju(v, cilj) {
  const r = v / cilj;
  return r >= 1 ? "ok" : r >= 0.75 ? "upozorenje" : "greska";
}

function ocPerformanse(b, o) {
  const cilj = ocCilj(o);
  const maks = {
    cpu: Math.max(...procesori.map(c => c.snaga)),
    gpu: Math.max(...graficke.map(g => g.snaga)),
    ram: Math.max(...ramovi.map(r => r.kapacitet)),
    ssd: Math.max(...ssdovi.map(s => s.kapacitet))
  };
  const faktori = [];

  // Procesor može ograničiti grafičku (isti model kao stranica Bottleneck)
  let gpuEf = b.gpu.snaga;
  let bn = null;
  if (o.namjena === "gaming" || o.namjena === "editing") {
    bn = analizirajBottleneck(b.cpu, b.gpu, { namjena: o.namjena, rezolucija: o.rezolucija, stil: "mix" });
    if (bn.omjer < 1) gpuEf = b.gpu.snaga * bn.omjer;
  }

  const dijelovi = {
    cpu: ocFitnes(b.cpu.snaga, cilj.cpu, maks.cpu),
    gpu: ocFitnes(gpuEf, cilj.gpu, maks.gpu),
    ram: ocFitnes(b.ram.kapacitet, cilj.ram, maks.ram),
    ssd: ocFitnes(b.ssd.kapacitet, cilj.ssd, maks.ssd)
  };
  const bodovi = 100 * ocSuma(Object.keys(dijelovi).map(k => cilj.w[k] * dijelovi[k]));

  const nivoCpu = ocNivoPremaCilju(b.cpu.snaga, cilj.cpu);
  faktori.push({
    nivo: nivoCpu,
    naslov: `Procesor (težina ${Math.round(cilj.w.cpu * 100)}%)`,
    tekst: `${b.cpu.naziv}: ocjena ${b.cpu.snaga.toFixed(1)}/10, za ovu namjenu je cilj oko ${cilj.cpu}.`,
    savjet: nivoCpu === "ok" ? "" : "Jači procesor bi direktno podigao ovu kategoriju."
  });

  const nivoGpu = ocNivoPremaCilju(gpuEf, cilj.gpu);
  faktori.push({
    nivo: nivoGpu,
    naslov: `Grafička (težina ${Math.round(cilj.w.gpu * 100)}%)`,
    tekst: `${b.gpu.naziv}: ocjena ${b.gpu.snaga.toFixed(1)}/10` +
      (gpuEf < b.gpu.snaga - 0.05 ? `, a zbog procesora se iskoristi samo oko ${gpuEf.toFixed(1)}` : "") +
      `. Cilj za ovu namjenu je oko ${cilj.gpu}.`,
    savjet: nivoGpu === "ok" ? "" : (gpuEf < b.gpu.snaga - 0.05
      ? "Grafička je jaka, ali je procesor koči. Jači procesor je bolja investicija od nove grafičke."
      : "Jača grafička bi najviše podigla ovu kategoriju.")
  });

  const nivoRam = ocNivoPremaCilju(b.ram.kapacitet, cilj.ram);
  faktori.push({
    nivo: nivoRam,
    naslov: `RAM (težina ${Math.round(cilj.w.ram * 100)}%)`,
    tekst: `${b.ram.kapacitet} GB, preporuka za ovu namjenu je ${cilj.ram} GB.`,
    savjet: nivoRam === "ok" ? "" : `Prelazak na ${cilj.ram} GB bi uklonio ograničenje.`
  });

  const nivoSsd = ocNivoPremaCilju(b.ssd.kapacitet, cilj.ssd);
  faktori.push({
    nivo: nivoSsd,
    naslov: `SSD (težina ${Math.round(cilj.w.ssd * 100)}%)`,
    tekst: `${b.ssd.naziv}, preporuka za ovu namjenu je oko ${cilj.ssd >= 1000 ? cilj.ssd / 1000 + " TB" : cilj.ssd + " GB"}.`,
    savjet: nivoSsd === "ok" ? "" : "Veći SSD je jeftin način da se popravi ovaj dio."
  });

  if (bn && bn.omjer < 1) {
    faktori.push({
      nivo: bn.nivo, naslov: "Bottleneck: " + bn.naslov, tekst: bn.objasnjenje, savjet: ""
    });
  } else if (bn && bn.omjer > 1.6) {
    faktori.push({ nivo: "info", naslov: "Procesor ima viška snage", tekst: bn.objasnjenje, savjet: "" });
  } else if (bn) {
    faktori.push({ nivo: "ok", naslov: "Balans procesora i grafičke", tekst: bn.naslov + ".", savjet: "" });
  }

  if (!bn && b.gpu.snaga > 3) {
    faktori.push({
      nivo: "info", naslov: "Grafička je višak za ovu namjenu",
      tekst: `${b.gpu.naziv} se u ovom scenariju gotovo ne koristi. To ne smanjuje performanse, ali utiče na ocjenu cijene.`,
      savjet: ""
    });
  }

  return { bodovi: ocOgranici(bodovi), faktori };
}

// ======================================================
//  2) KOMPATIBILNOST
// ======================================================
function ocKompatibilnost(b) {
  const r = provjeriKompatibilnost(b);
  const greske = r.filter(x => x.nivo === "greska").length;
  const upozorenja = r.filter(x => x.nivo === "upozorenje").length;

  const bodovi = greske > 0
    ? Math.max(0, 45 - 12 * (greske - 1) - 3 * upozorenja)
    : Math.max(0, 100 - 8 * upozorenja);

  const redoslijed = { greska: 0, upozorenje: 1, ok: 2, info: 3 };
  const faktori = [...r]
    .sort((a, c) => redoslijed[a.nivo] - redoslijed[c.nivo])
    .map(x => ({ nivo: x.nivo, naslov: x.naslov, tekst: x.poruka, savjet: "" }));

  return { bodovi, faktori, brojGresaka: greske, brojUpozorenja: upozorenja };
}

function ocBrojGresaka(b) {
  return provjeriKompatibilnost(b).filter(x => x.nivo === "greska").length;
}

// ======================================================
//  3) ODNOS CIJENE I PERFORMANSI
// ======================================================
// Mjeri koliko je novca potrošeno bez koristi. Svaki dio ima "preplatu" = veći od:
//   a) "višak": plaćeno je više nego što namjena traži (npr. RTX 5090 za kancelariju),
//   b) "skupo": dio je skuplji od onoga što bi dala cijena/snaga ostalih dijelova u bazi.
// Matična ploča, napajanje i kućište+hladnjak se mjere prema najjeftinijoj
// kompatibilnoj zamjeni, uz toleranciju (mala razlika je u redu) i manju težinu.

let ocModelKesirano = null;

function ocFitPotencije(niz) {
  // ln(cijena) = ln(a) + b * ln(snaga)
  const x = niz.map(d => Math.log(d.snaga));
  const y = niz.map(d => Math.log(d.cijena));
  const mx = ocSuma(x) / x.length, my = ocSuma(y) / y.length;
  const b = ocSuma(x.map((xi, i) => (xi - mx) * (y[i] - my))) / ocSuma(x.map(xi => (xi - mx) ** 2));
  return { a: Math.exp(my - b * mx), b };
}

function ocModelCijene() {
  // Računa se pri prvom pozivu, kad su cijene u data.js već pretvorene u KM.
  if (!ocModelKesirano) ocModelKesirano = { cpu: ocFitPotencije(procesori), gpu: ocFitPotencije(graficke) };
  return ocModelKesirano;
}

const OC_TOLERANCIJA_SKUPO = 1.2;   // do 20% iznad očekivane cijene je u redu
const OC_PRAG_VISKA = 1.5;          // dio je "višak" ako ga namjena traži 1.5x manje
const OC_PUNA_PREPLATA = 0.30;      // ako je 30% cijene preplaćeno, ocjena je 0

function ocJeftinijaZamjena(dio, niz, mjera, filtar) {
  const kand = niz.filter(d => filtar(d) && mjera(d) >= mjera(dio) * 0.97 && d.cijena < dio.cijena * 0.9);
  return ocNajjeftiniji(kand);
}

function ocPreplata(dio, niz, mjera, cilj, ocekivana, filtar = () => true) {
  const kand = niz.filter(filtar);
  const maks = Math.max(...kand.map(mjera));
  const prag = Math.min(cilj * OC_PRAG_VISKA, maks);
  const referenca = ocNajjeftiniji(kand.filter(d => mjera(d) >= prag - 1e-9));
  const visak = referenca ? Math.max(0, dio.cijena - referenca.cijena) : 0;
  const skupo = Math.max(0, dio.cijena - ocekivana(dio));

  if (visak >= skupo && visak > 0) {
    return { iznos: Math.min(visak, dio.cijena), razlog: "visak", alt: referenca };
  }
  if (skupo > 0) {
    return { iznos: Math.min(skupo, dio.cijena), razlog: "skupo", alt: ocJeftinijaZamjena(dio, niz, mjera, filtar) };
  }
  return { iznos: 0, razlog: "", alt: null };
}

// Greške koje zavise samo od para kućište/hladnjak (ostale ne mogu da se riješe ovim parom)
const OC_PAR_NASLOVI = ["Veličina ploče", "Grafička u kućištu", "Hladnjak i procesor", "Hlađenje procesora", "Hladnjak u kućištu"];

function ocParGreske(n) {
  return provjeriKompatibilnost(n).filter(r => r.nivo === "greska" && OC_PAR_NASLOVI.includes(r.naslov)).length;
}

function ocParovi(n) {
  const out = [];
  for (const kuciste of kucista) {
    for (const hladnjak of ocBaze().hladnjak) {
      if (ocParGreske({ ...n, kuciste, hladnjak }) === 0) {
        out.push({ kuciste, hladnjak, cijena: kuciste.cijena + hladnjak.cijena });
      }
    }
  }
  return out;
}

function ocCijena(b, o) {
  const cilj = ocCilj(o);
  const m = ocModelCijene();
  const ukupno = ocUkupnaCijena(b);

  const minPoGb = (niz, filtar) => Math.min(...niz.filter(filtar).map(d => d.cijena / d.kapacitet));
  const ramPoGb = minPoGb(ramovi, r => r.tip === b.ram.tip);
  const ssdPoGb = minPoGb(ssdovi, () => true);

  const glavni = {
    cpu: ocPreplata(b.cpu, procesori, d => d.snaga, cilj.cpu,
      d => OC_TOLERANCIJA_SKUPO * m.cpu.a * Math.pow(d.snaga, m.cpu.b)),
    gpu: ocPreplata(b.gpu, graficke, d => d.snaga, cilj.gpu,
      d => OC_TOLERANCIJA_SKUPO * m.gpu.a * Math.pow(d.snaga, m.gpu.b)),
    ram: ocPreplata(b.ram, ramovi, d => d.kapacitet, cilj.ram,
      d => 1.15 * ramPoGb * d.kapacitet, r => r.tip === b.ram.tip),
    ssd: ocPreplata(b.ssd, ssdovi, d => d.kapacitet, cilj.ssd,
      d => 1.15 * ssdPoGb * d.kapacitet)
  };

  // Ako procesor koči grafičku, dio njene cijene se ne vidi u performansama
  if (o.namjena === "gaming" || o.namjena === "editing") {
    const bn = analizirajBottleneck(b.cpu, b.gpu, { namjena: o.namjena, rezolucija: o.rezolucija, stil: "mix" });
    if (bn.omjer < 1) {
      const neiskoristeno = (1 - bn.omjer) * b.gpu.cijena;
      if (neiskoristeno > glavni.gpu.iznos) {
        glavni.gpu = { iznos: neiskoristeno, razlog: "bottleneck", alt: null, omjer: bn.omjer };
      }
    }
  }

  // Podrška: poređenje s najjeftinijom kompatibilnom zamjenom
  const podrska = {};
  const potrebnoW = Math.ceil((b.cpu.tdp + b.gpu.tdp + OSTALO_W) * REZERVA);
  const psuRef = ocNajjeftiniji(napajanja.filter(p => p.watt >= potrebnoW * 1.25)) ||
                 napajanja.reduce((mx, p) => (p.watt > mx.watt ? p : mx));
  podrska.psu = { dio: b.psu, ref: psuRef, iznos: Math.max(0, b.psu.cijena - psuRef.cijena - 15) };

  const mbRef = ocNajjeftiniji(maticnePloce.filter(p =>
    p.socket === b.cpu.socket && p.ramTip === b.ram.tip && p.maxRam >= b.ram.kapacitet &&
    b.kuciste.formati.includes(p.format)));
  if (mbRef) podrska.mb = { dio: b.mb, ref: mbRef, iznos: Math.max(0, b.mb.cijena - mbRef.cijena - 40) };

  const parRef = ocParovi(b).sort((x, y) => x.cijena - y.cijena)[0];
  if (parRef) {
    const trenutno = b.kuciste.cijena + b.hladnjak.cijena;
    podrska.par = { ref: parRef, iznos: Math.max(0, trenutno - parRef.cijena - 80) };
  }

  const preplataGlavni = ocSuma(Object.values(glavni).map(p => p.iznos));
  const preplataPodrska = 0.5 * ocSuma(Object.values(podrska).map(p => p.iznos));
  const udio = (preplataGlavni + preplataPodrska) / ukupno;
  const bodovi = ocOgranici(100 * (1 - udio / OC_PUNA_PREPLATA));

  const faktori = [];
  for (const slot of ["cpu", "gpu", "ram", "ssd"]) {
    const p = glavni[slot];
    const dio = b[slot];
    if (p.iznos >= Math.max(25, dio.cijena * 0.08)) {
      faktori.push({
        nivo: p.iznos >= dio.cijena * 0.3 ? "greska" : "upozorenje",
        naslov: `${OC_SLOT_NAZIV[slot]}: moguća preplata ≈ ${ocKm(p.iznos)}`,
        tekst: p.razlog === "visak"
          ? `${dio.naziv} je znatno iznad onoga što ova namjena traži.`
          : p.razlog === "bottleneck"
            ? `Procesor ne može da prati ${dio.naziv}, pa se otprilike ${Math.round((1 - p.omjer) * 100)}% njene snage ne vidi u performansama.`
            : `${dio.naziv} je skuplji nego što bi proizlazilo iz cijene i snage ostalih dijelova u bazi.`,
        savjet: p.razlog === "bottleneck"
          ? "Jači procesor ili slabija (jeftinija) grafička bi uravnotežila sklop."
          : p.alt ? `Uz sličnu ili dovoljnu snagu: ${p.alt.naziv} (${ocKm(p.alt.cijena)}).` : ""
      });
    } else {
      faktori.push({
        nivo: "ok", naslov: OC_SLOT_NAZIV[slot],
        tekst: `${dio.naziv} (${ocKm(dio.cijena)}) je razumno cijenjen za ovu namjenu.`, savjet: ""
      });
    }
  }

  const redPodrske = {
    psu: ["Napajanje", p => `${p.dio.naziv} ima znatno više snage nego što sklop treba.`,
          p => `Dovoljno bi bilo ${p.ref.naziv} (${ocKm(p.ref.cijena)}).`],
    mb: ["Matična ploča", p => `${p.dio.naziv} je skuplja od najjeftinije kompatibilne ploče.`,
         p => `Npr. ${p.ref.naziv} (${ocKm(p.ref.cijena)}) radi isti posao.`],
    par: ["Kućište i hladnjak", () => "Kombinacija kućišta i hladnjaka je skuplja od potrebnog minimuma.",
          p => `Najjeftinija ispravna kombinacija: ${p.ref.kuciste.naziv} + ${p.ref.hladnjak.naziv} (${ocKm(p.ref.cijena)}).`]
  };
  for (const [k, [naziv, tekst, savjet]] of Object.entries(redPodrske)) {
    const p = podrska[k];
    if (p && p.iznos > 0) {
      faktori.push({ nivo: "upozorenje", naslov: `${naziv}: moguća ušteda ≈ ${ocKm(p.iznos)}`, tekst: tekst(p), savjet: savjet(p) });
    }
  }

  faktori.push({
    nivo: "info",
    naslov: "Procijenjena preplata ukupno",
    tekst: `Oko ${ocKm(preplataGlavni + preplataPodrska)} od ${ocKm(ukupno)} (${(udio * 100).toFixed(0)}%). ` +
           `Ocjena pada na 0 kad je preplaćeno ${Math.round(OC_PUNA_PREPLATA * 100)}% cijene. ` +
           `Podrška (ploča, napajanje, kućište) računa se s pola težine.`,
    savjet: ""
  });

  return { bodovi, faktori, preplata: preplataGlavni + preplataPodrska, udio };
}

// ======================================================
//  4) POTENCIJAL ZA NADOGRADNJU
// ======================================================
const OC_SOCKET = {
  AM5:     { v: 1.0, tekst: "AM5 je aktuelna AMD platforma i očekuje se još novih procesora za nju." },
  LGA1851: { v: 0.5, tekst: "LGA1851 je aktuelna Intel platforma, ali je neizvjesno koliko će novih procesora dobiti." },
  LGA1700: { v: 0.3, tekst: "LGA1700 je završena Intel platforma, nove generacije više ne izlaze za nju." },
  AM4:     { v: 0.3, tekst: "AM4 je završena AMD platforma, iako postoje jaki završni procesori (npr. Ryzen 7 5700X3D)." }
};

function ocNadogradnja(b) {
  const faktori = [];
  const dijelovi = [];   // [težina, vrijednost 0–1]
  const nivo = v => (v >= 0.7 ? "ok" : v >= 0.4 ? "upozorenje" : "greska");

  // a) Platforma
  const s = OC_SOCKET[b.cpu.socket] || { v: 0.3, tekst: "Nepoznata platforma." };
  dijelovi.push([0.30, s.v]);
  faktori.push({
    nivo: nivo(s.v), naslov: `Platforma (${b.cpu.socket}, težina 30%)`, tekst: s.tekst,
    savjet: s.v >= 0.7 ? "" : "Pri kupovini novog sklopa platforma s dužom podrškom daje više prostora za kasnije nadogradnje."
  });

  // b) Prostor za jači procesor na istom socketu
  const maksCpu = Math.max(...procesori.map(c => c.snaga));
  const najjaciNaSocketu = procesori.filter(c => c.socket === b.cpu.socket)
    .reduce((m, c) => (c.snaga > m.snaga ? c : m));
  const razlika = najjaciNaSocketu.snaga - b.cpu.snaga;
  const vrhCpu = b.cpu.snaga >= maksCpu * 0.85;
  const vCpu = vrhCpu ? 0.7 : ocOgranici(razlika / 2.5, 0, 1);
  dijelovi.push([0.20, vCpu]);
  faktori.push({
    nivo: nivo(vCpu), naslov: "Jači procesor bez nove ploče (težina 20%)",
    tekst: vrhCpu
      ? `${b.cpu.naziv} je već pri vrhu liste, pa nadogradnja procesora nije potrebna.`
      : razlika > 0
        ? `Na socketu ${b.cpu.socket} postoji jači ${najjaciNaSocketu.naziv} (+${razlika.toFixed(1)} ocjene).`
        : `${b.cpu.naziv} je najjači procesor na ovom socketu u bazi.`,
    savjet: vCpu >= 0.7 ? "" : "Mala razlika do najjačeg procesora na socketu znači da će sljedeći veći skok tražiti novu ploču."
  });

  // c) RAM: tip i prostor za proširenje
  const vTip = b.ram.tip === "DDR5" ? 1 : 0.35;
  const vKap = b.ram.kapacitet >= 64 ? 0.7 : ocOgranici(b.mb.maxRam / b.ram.kapacitet - 1, 0, 1);
  const vRam = 0.6 * vTip + 0.4 * vKap;
  dijelovi.push([0.15, vRam]);
  faktori.push({
    nivo: nivo(vRam), naslov: "RAM (težina 15%)",
    tekst: `${b.ram.tip}, ${b.ram.kapacitet} GB od najviše ${b.mb.maxRam} GB koliko ploča podržava.` +
           (b.ram.tip === "DDR4" ? " DDR4 je završen standard, pa se pri većoj nadogradnji RAM mijenja zajedno s pločom." : ""),
    savjet: vRam >= 0.7 ? "" : (b.ram.tip === "DDR4"
      ? "DDR5 platforma bi produžila vijek sklopa."
      : "Ploča s većim maksimumom RAM-a ostavlja više prostora za proširenje.")
  });

  // d) Napajanje i kućište za jaču grafičku
  const jace = graficke.filter(g => g.snaga >= b.gpu.snaga * 1.2);
  const potrebnoW = g => Math.ceil((b.cpu.tdp + g.tdp + OSTALO_W) * REZERVA);
  let vGpu;
  if (!jace.length) {
    vGpu = 0.7;
    faktori.push({
      nivo: "ok", naslov: "Prostor za jaču grafičku (težina 25%)",
      tekst: `${b.gpu.naziv} je među najjačim grafičkim u bazi, pa nadogradnja nije potrebna.`, savjet: ""
    });
  } else {
    const podrzane = jace.filter(g => b.psu.watt >= potrebnoW(g) && g.duzina <= b.kuciste.maxGpu);
    const ogrPsu = jace.filter(g => b.psu.watt < potrebnoW(g)).length;
    const ogrKuciste = jace.filter(g => g.duzina > b.kuciste.maxGpu).length;
    vGpu = podrzane.length / jace.length;
    const savjeti = [];
    if (ogrPsu > jace.length * 0.3) savjeti.push("Jače napajanje otvara više opcija za grafičku");
    if (ogrKuciste > jace.length * 0.3) savjeti.push("duže kućište prima veće grafičke");
    faktori.push({
      nivo: nivo(vGpu), naslov: "Prostor za jaču grafičku (težina 25%)",
      tekst: `Napajanje (${b.psu.watt} W) i kućište (do ${b.kuciste.maxGpu} mm) bez zamjene prihvataju ` +
             `${podrzane.length} od ${jace.length} jačih grafičkih iz baze.`,
      savjet: vGpu >= 0.7 ? "" : (savjeti.join(", ") + ".").replace(/^./, c => c.toUpperCase())
    });
  }
  dijelovi.push([0.25, vGpu]);

  // e) Format ploče (broj slotova i priključaka)
  const vFormat = b.mb.format === "ATX" ? 1 : 0.5;
  dijelovi.push([0.10, vFormat]);
  faktori.push({
    nivo: nivo(vFormat), naslov: "Format ploče (težina 10%)",
    tekst: b.mb.format === "ATX"
      ? "ATX ploča ima više slotova i priključaka za buduća proširenja."
      : "mATX ploča ima manje slotova, pa je prostor za dodatne kartice i diskove manji.",
    savjet: vFormat >= 0.7 ? "" : "ATX ploča i kućište daju više slobode za proširenje."
  });

  return { bodovi: ocOgranici(100 * ocSuma(dijelovi.map(([w, v]) => w * v))), faktori };
}

// ======================================================
//  UKUPNA OCJENA
// ======================================================
function izracunajOcjenu(b, opcije) {
  if (!b || !OC_SLOTOVI.every(s => b[s])) return null;
  const o = { namjena: "gaming", rezolucija: "1440p", ...opcije };

  const kategorije = {
    performanse: ocPerformanse(b, o),
    kompatibilnost: ocKompatibilnost(b),
    cijena: ocCijena(b, o),
    nadogradnja: ocNadogradnja(b)
  };

  let ukupno = ocSuma(Object.keys(OC_TEZINE).map(k => OC_TEZINE[k] * kategorije[k].bodovi));
  const ogranicena = kategorije.kompatibilnost.brojGresaka > 0 && ukupno > OC_MAX_SA_GRESKOM;
  if (kategorije.kompatibilnost.brojGresaka > 0) ukupno = Math.min(ukupno, OC_MAX_SA_GRESKOM);

  const poredak = Object.keys(kategorije).sort((x, y) => kategorije[x].bodovi - kategorije[y].bodovi);

  return {
    ukupno,
    oznaka: ocOznaka(ukupno, kategorije.kompatibilnost.brojGresaka > 0),
    ogranicena,
    cijena: ocUkupnaCijena(b),
    kategorije,
    najslabija: poredak[0],
    najjaca: poredak[poredak.length - 1],
    opcije: o
  };
}

// ======================================================
//  KAKO POBOLJŠATI: probne zamjene
// ======================================================
// Za svaku vrstu dijela isprobava sve alternative iz baze, računa novu ukupnu ocjenu
// i vraća najbolju zamjenu po vrsti dijela. Ako zamjena traži prilagođavanje
// (npr. novi procesor traži novu ploču), prilagođavanje je uračunato u cijenu i ocjenu.

const OC_KM_PO_POENU = 250;   // koliko dodatnog novca "vrijedi" jedan poen ukupne ocjene

function ocPrilagodi(n, slot) {
  const koraci = { cpu: ["mb", "ram", "psu", "par"], mb: ["ram", "par"], gpu: ["psu", "par"] }[slot] || [];

  for (const korak of koraci) {
    if (korak === "mb" && n.mb.socket !== n.cpu.socket) {
      const kljuc = m => (n.kuciste.formati.includes(m.format) ? 0 : 100) +
                         (m.ramTip === n.ram.tip ? 0 : 10) + (m.maxRam >= n.ram.kapacitet ? 0 : 1);
      const kand = maticnePloce.filter(m => m.socket === n.cpu.socket)
        .sort((x, y) => kljuc(x) - kljuc(y) || x.cijena - y.cijena);
      if (kand.length) n.mb = kand[0];
    }

    if (korak === "ram" && (n.ram.tip !== n.mb.ramTip || n.ram.kapacitet > n.mb.maxRam)) {
      const kand = ramovi.filter(r => r.tip === n.mb.ramTip && r.kapacitet <= n.mb.maxRam);
      const veci = kand.filter(r => r.kapacitet >= n.ram.kapacitet).sort((x, y) => x.cijena - y.cijena);
      const najveci = [...kand].sort((x, y) => y.kapacitet - x.kapacitet);
      n.ram = veci[0] || najveci[0] || n.ram;
    }

    if (korak === "psu") {
      const potrebno = Math.ceil((n.cpu.tdp + n.gpu.tdp + OSTALO_W) * REZERVA);
      if (n.psu.watt < potrebno) {
        const p = ocNajjeftiniji(napajanja.filter(x => x.watt >= potrebno));
        if (p) n.psu = p;
      }
    }

    if (korak === "par" && ocParGreske(n) > 0) {
      const promjene = p => (p.kuciste.id === n.kuciste.id ? 0 : 1) + (p.hladnjak.id === n.hladnjak.id ? 0 : 1);
      const parovi = ocParovi(n).sort((x, y) => promjene(x) - promjene(y) || x.cijena - y.cijena);
      if (parovi.length) { n.kuciste = parovi[0].kuciste; n.hladnjak = parovi[0].hladnjak; }
    }
  }
  return n;
}

function predloziPoboljsanja(b, opcije, osnovna, maksPrijedloga = 5) {
  const baze = ocBaze();
  const osn = osnovna || izracunajOcjenu(b, opcije);
  if (!osn) return [];
  const greskeOsn = ocBrojGresaka(b);
  const najboljiPoSlotu = [];

  for (const slot of OC_SLOTOVI) {
    let top = null;
    for (const kand of baze[slot]) {
      if (kand.id === b[slot].id) continue;

      const n = ocPrilagodi({ ...b, [slot]: kand }, slot);
      if (ocBrojGresaka(n) > greskeOsn) continue;

      const nova = izracunajOcjenu(n, opcije);
      const delta = nova.ukupno - osn.ukupno;
      const dCijena = nova.cijena - osn.cijena;

      // Rangira se dobit umanjena za dodatni trošak: 1 poen ≈ OC_KM_PO_POENU
      const vrijednost = delta - Math.max(0, dCijena) / OC_KM_PO_POENU;
      if (!top || vrijednost > top.vrijednost) top = { slot, delta, dCijena, vrijednost, sklop: n, ocjena: nova };
    }
    if (top && top.delta >= 1) najboljiPoSlotu.push(top);
  }

  return najboljiPoSlotu
    .sort((x, y) => y.vrijednost - x.vrijednost)
    .slice(0, maksPrijedloga)
    .map(p => ({
      slot: p.slot,
      delta: p.delta,
      dCijena: p.dCijena,
      novaUkupno: p.ocjena.ukupno,
      sklop: p.sklop,
      promjene: OC_SLOTOVI.filter(s => p.sklop[s].id !== b[s].id)
        .map(s => ({ slot: s, sa: b[s], na: p.sklop[s] })),
      kategorije: Object.fromEntries(Object.keys(OC_TEZINE).map(k =>
        [k, p.ocjena.kategorije[k].bodovi - osn.kategorije[k].bodovi]))
    }));
}