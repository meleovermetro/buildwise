// ======================================================
//  STRANICA "OCJENA SKLOPA": stavka menija i sekcija se dodaju iz JS-a
//  (ne treba mijenjati HTML, osim učitavanja js/score.js prije ovog fajla)
// ======================================================
(function dodajStranicuOcjene() {
  const meni = document.querySelector(".menu");
  const sadrzaj = document.querySelector(".content");

  if (meni && !meni.querySelector('[data-page="ocjena"]')) {
    const dugme = document.createElement("button");
    dugme.className = "menu-item";
    dugme.dataset.page = "ocjena";
    dugme.innerHTML = '<span class="icon">⭐</span> Ocjena sklopa';
    meni.appendChild(dugme);
  }

  if (sadrzaj && !document.getElementById("ocjena-sekcija")) {
    const nazivi = { cpu: "Procesor", mb: "Matična ploča", ram: "RAM", gpu: "Grafička",
                     ssd: "SSD", psu: "Napajanje", kuciste: "Kućište", hladnjak: "Hladnjak" };
    const polje = k => `<div><label for="oc-${k}">${nazivi[k]}</label><select id="oc-${k}"></select></div>`;

    const sekcija = document.createElement("section");
    sekcija.id = "ocjena-sekcija";
    sekcija.className = "card";
    sekcija.style.display = "none";
    sekcija.innerHTML = `
      <div class="row">
        <div>
          <label for="oc-namjena">Namjena</label>
          <select id="oc-namjena">
            <option value="gaming">Gaming</option>
            <option value="kancelarija">Kancelarija</option>
            <option value="editing">Montaža / 3D</option>
            <option value="programiranje">Programiranje</option>
          </select>
        </div>
        <div id="oc-rez-omot">
          <label for="oc-rezolucija">Ciljna rezolucija</label>
          <select id="oc-rezolucija">
            <option value="1080p">1080p</option>
            <option value="1440p" selected>1440p</option>
            <option value="4k">4K</option>
          </select>
        </div>
        <div></div>
      </div>
      <div class="row">${["cpu", "mb", "ram"].map(polje).join("")}</div>
      <div class="row">${["gpu", "ssd", "psu"].map(polje).join("")}</div>
      <div class="row">${["kuciste", "hladnjak"].map(polje).join("")}<div></div></div>
      <div class="akcije">
        <button type="button" class="btn-sekundarni" id="btn-oc-dobar">Primjer: uravnotežen gaming sklop</button>
        <button type="button" class="btn-sekundarni" id="btn-oc-los">Primjer: neuravnotežen sklop</button>
        <button type="button" class="btn-sekundarni" id="btn-oc-ocisti">Očisti</button>
      </div>
      <div id="oc-rezultat"></div>`;
    sadrzaj.appendChild(sekcija);
  }
})();

// ======================================================
//  STRANICA "VODIČI": stavka menija i sekcija se dodaju iz JS-a
//  (sadržaj je u js/guides.js, koji se učitava prije ovog fajla)
// ======================================================
(function dodajStranicuVodica() {
  const meni = document.querySelector(".menu");
  const sadrzaj = document.querySelector(".content");

  if (meni && !meni.querySelector('[data-page="vodici"]')) {
    const dugme = document.createElement("button");
    dugme.className = "menu-item";
    dugme.dataset.page = "vodici";
    dugme.innerHTML = '<span class="icon">📚</span> Vodiči';
    meni.appendChild(dugme);
  }

  if (sadrzaj && !document.getElementById("vodici-sekcija")) {
    const sekcija = document.createElement("section");
    sekcija.id = "vodici-sekcija";
    sekcija.style.display = "none";
    sekcija.innerHTML = `
      <div id="vodici-lista">
        <input type="search" id="vodici-pretraga" class="vodici-pretraga"
               placeholder="Pretraži vodiče (npr. RAM, ne pali se, hladnjak)" autocomplete="off">
        <div id="vodici-kategorije" class="vodici-kategorije"></div>
        <div id="vodici-rezultati"></div>
      </div>
      <article id="vodici-clanak" class="vodic-clanak" style="display:none"></article>`;
    sadrzaj.appendChild(sekcija);
  }
})();

const menuItems = Array.from(document.querySelectorAll(".menu-item"))
  .filter(item => !item.matches("a"));
const content = document.querySelector(".content");
const pageTitle = document.getElementById("page-title");
const pageDesc = document.getElementById("page-desc");
const konfigurator = document.getElementById("konfigurator");
const provjera = document.getElementById("provjera");
const bottleneckSekcija = document.getElementById("bottleneck-sekcija");
const fpsSekcija = document.getElementById("fps-sekcija");
const ocjenaSekcija = document.getElementById("ocjena-sekcija");
const vodiciSekcija = document.getElementById("vodici-sekcija");
const builderSekcija = document.getElementById("builder-sekcija");
const shopsSekcija = document.getElementById("shops-sekcija");
const assistantSekcija = document.getElementById("assistant-sekcija");
const sidebar = document.getElementById("sidebar");
const sidebarMenuToggle = document.getElementById("sidebar-menu-toggle");
const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const mobileSidebarOverlay = document.getElementById("mobile-sidebar-overlay");

function postaviMobilniMeni(open) {
  if (!sidebar || !mobileMenuToggle || !mobileSidebarOverlay) return;

  sidebar.classList.toggle("is-open", open);
  mobileSidebarOverlay.classList.toggle("is-visible", open);
  mobileMenuToggle.setAttribute("aria-expanded", String(open));
  mobileMenuToggle.setAttribute("aria-label", "Otvori navigaciju");
  sidebarMenuToggle?.setAttribute("aria-expanded", String(open));
  sidebarMenuToggle?.setAttribute("aria-label", open ? "Zatvori navigaciju" : "Otvori navigaciju");
  document.body.classList.toggle("mobile-menu-open", open);
}

function sinhronizujDugmeNavigacije() {
  if (!mobileMenuToggle) return;

  const isMobile = window.innerWidth <= 760;
  const open = isMobile
    ? sidebar?.classList.contains("is-open")
    : !document.body.classList.contains("sidebar-collapsed");

  mobileMenuToggle.setAttribute("aria-expanded", String(Boolean(open)));
  mobileMenuToggle.setAttribute("aria-label", isMobile
    ? "Otvori navigaciju"
    : open ? "Zatvori navigaciju" : "Otvori navigaciju");
}

mobileMenuToggle?.addEventListener("click", () => {
  if (window.innerWidth <= 760) {
    postaviMobilniMeni(true);
  } else {
    document.body.classList.toggle("sidebar-collapsed");
    sinhronizujDugmeNavigacije();
  }
});

sidebarMenuToggle?.addEventListener("click", () => {
  if (window.innerWidth <= 760) {
    postaviMobilniMeni(false);
  } else {
    document.body.classList.toggle("sidebar-collapsed");
    sinhronizujDugmeNavigacije();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    postaviMobilniMeni(false);
  } else {
    document.body.classList.remove("sidebar-collapsed");
  }
  sinhronizujDugmeNavigacije();
});

sinhronizujDugmeNavigacije();

const pages = {
  komponente: {
    title: "Odabir komponenti",
    desc: "Unesi budžet i namjenu, a mi ćemo predložiti sklop."
  },
  kompatibilnost: {
    title: "Provjera kompatibilnosti",
    desc: "Odaberi komponente i odmah vidi da li rade zajedno: socket, veličina ploče, RAM, grafička u kućištu, hladnjak i napajanje."
  },
  bottleneck: {
    title: "Bottleneck kalkulator",
    desc: "Odaberi procesor i grafičku i vidi koja od njih bi mogla ograničavati drugu. Rezultat je procjena, ne garancija."
  },
  fps: {
    title: "FPS procjena",
    desc: "Odaberi dijelove i igru i vidi okvirnu procjenu FPS-a po rezoluciji i postavkama. Brojevi su procjena, ne mjerenje."
  },
  vodici: {
    title: "Vodiči",
    desc: "Vodiči za početnike: sastavljanje računara, odabir komponenti, razumijevanje hardvera i rješavanje čestih problema."
  },
  ocjena: {
    title: "Ocjena sklopa",
    desc: "Ukupna ocjena sklopa iz četiri kategorije: performanse, kompatibilnost, odnos cijene i performansi i potencijal za nadogradnju, uz savjete šta bi ga poboljšalo."
  },
  builder: {
    title: "3D PC Builder",
    desc: "Odaberi komponente i vidi kako se tvoj sklop sastavlja u 3D."
  },
  shops: {
    title: "Trgovine BiH",
    desc: "Pregled trgovina IT opreme u Bosni i Hercegovini, rangiran po cijeni, dostavi, izboru i pristupačnosti."
  },
  assistant: {
    title: "AI Asistent",
    desc: "Razgovaraj sa asistentom, pošalji budžet i želje i dobiješ prijedlog sklopa."
  },
};

// Pomoćna kartica za tabove koji još nemaju svoju sekciju u HTML-u
const infoKartica = document.createElement("section");
infoKartica.id = "info-sekcija";
infoKartica.className = "card";
infoKartica.style.display = "none";
infoKartica.innerHTML = `<p class="napomena">Ova funkcionalnost je u pripremi (v0.1).</p>`;
content.appendChild(infoKartica);

menuItems.forEach(item => {
  item.addEventListener("click", () => {
    menuItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");

    const key = item.dataset.page;
    const page = pages[key] || pages.komponente;
    pageTitle.textContent = page.title;
    pageDesc.textContent = page.desc;

    konfigurator.style.display = key === "komponente" ? "block" : "none";
    provjera.style.display = key === "kompatibilnost" ? "block" : "none";
    bottleneckSekcija.style.display = key === "bottleneck" ? "block" : "none";
    fpsSekcija.style.display = key === "fps" ? "block" : "none";
    ocjenaSekcija.style.display = key === "ocjena" ? "block" : "none";
    vodiciSekcija.style.display = key === "vodici" ? "block" : "none";
    builderSekcija.style.display = key === "builder" ? "block" : "none";
    shopsSekcija.style.display = key === "shops" ? "block" : "none";
    assistantSekcija.style.display = key === "assistant" ? "block" : "none";
    infoKartica.style.display = !["komponente", "kompatibilnost", "bottleneck", "fps", "ocjena", "vodici", "builder", "shops", "assistant"].includes(key) ? "block" : "none";

    if (key === "builder") {
      requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    }

    content.classList.remove("fade");
    void content.offsetWidth;
    content.classList.add("fade");
  });
});

// ======================================================
//  VALUTA: pretvaranje cijena iz € u KM
// ======================================================

const KURS = 1.95583;
const VALUTA = "KM";

[procesori, maticnePloce, graficke, ramovi, ssdovi, napajanja, kucista, hladnjaci]
  .forEach(niz => {
    niz.forEach(dio => {
      dio.cijena = dio.cijenaKM ?? Math.round(dio.cijena * KURS);
    });
  });

// ======================================================
//  STRANICA "BOTTLENECK"
// ======================================================

const BN_IKONE = { greska: "❌", upozorenje: "⚠️", ok: "✅", info: "ℹ️" };

const bn = {
  cpu: document.getElementById("bn-cpu"),
  gpu: document.getElementById("bn-gpu"),
  namjena: document.getElementById("bn-namjena"),
  rezolucija: document.getElementById("bn-rezolucija"),
  stil: document.getElementById("bn-stil"),
  gamingOpcije: document.getElementById("bn-gaming-opcije"),
  rezultat: document.getElementById("bottleneck-rezultat")
};

bn.cpu.innerHTML = `<option value="">— odaberi —</option>` +
  procesori.map(c => `<option value="${c.id}">${c.naziv} (${c.cijena} ${VALUTA})</option>`).join("");
bn.gpu.innerHTML = `<option value="">— odaberi —</option>` +
  graficke.map(g => `<option value="${g.id}">${g.naziv} (${g.cijena} ${VALUTA})</option>`).join("");

function prikaziBottleneck(cpu, gpu, a, savjeti) {
  const skala = Math.max(10, a.potrebanCpu || 0, cpu.snaga);
  const sirina = v => Math.min(100, (v / skala) * 100).toFixed(0);

  const trake = a.vrsta === "analiza" ? `
    <div class="bn-trake">
      <div class="bn-red">
        <span>Šta ${gpu.naziv} traži od procesora</span>
        <div class="bn-traka"><div class="bn-ispuna bn-zahtjev" style="width:${sirina(a.potrebanCpu)}%"></div></div>
        <b>${a.potrebanCpu.toFixed(1)}</b>
      </div>
      <div class="bn-red">
        <span>Šta nudi ${cpu.naziv}</span>
        <div class="bn-traka"><div class="bn-ispuna bn-${a.nivo}" style="width:${sirina(cpu.snaga)}%"></div></div>
        <b>${cpu.snaga.toFixed(1)}</b>
      </div>
    </div>` : "";

  const listaSavjeta = savjeti.length ? `
    <h3 class="bn-naslov">Moguće nadogradnje</h3>
    <ul class="provjere">
      ${savjeti.map(s => `
        <li class="provjera info-savjet">
          <span class="ikona">💡</span>
          <div><strong>${s.naslov}</strong><p>${s.tekst}</p></div>
        </li>`).join("")}
    </ul>` : "";

  return `
    <div class="sazetak ${a.nivo}">${BN_IKONE[a.nivo]} ${a.naslov}</div>
    <p class="napomena">${a.objasnjenje}</p>
    ${trake}
    ${listaSavjeta}
    <p class="napomena bn-disclaimer">
      Ovo je procjena na osnovu relativnih ocjena snage iz baze (skala 1–10), a ne mjerenje stvarnih FPS-ova.
      Stvarni rezultat zavisi od konkretne igre ili programa, postavki, brzine RAM-a, hlađenja i drajvera.
    </p>`;
}

function osvjeziBottleneck() {
  bn.gamingOpcije.style.display = bn.namjena.value === "gaming" ? "grid" : "none";

  const cpu = procesori.find(c => c.id === bn.cpu.value);
  const gpu = graficke.find(g => g.id === bn.gpu.value);

  if (!cpu || !gpu) {
    bn.rezultat.innerHTML = `<p class="napomena">Odaberi procesor i grafičku da vidiš analizu.</p>`;
    return;
  }

  const opcije = { namjena: bn.namjena.value, rezolucija: bn.rezolucija.value, stil: bn.stil.value };
  const analiza = analizirajBottleneck(cpu, gpu, opcije);
  const savjeti = predloziNadogradnje(cpu, gpu, analiza, opcije);
  bn.rezultat.innerHTML = prikaziBottleneck(cpu, gpu, analiza, savjeti);
}

[bn.cpu, bn.gpu, bn.namjena, bn.rezolucija, bn.stil]
  .forEach(el => el.addEventListener("change", osvjeziBottleneck));

function postaviBottleneck(cpuId, gpuId) {
  bn.cpu.value = cpuId;
  bn.gpu.value = gpuId;
  bn.namjena.value = "gaming";
  bn.rezolucija.value = "1080p";
  bn.stil.value = "mix";
  osvjeziBottleneck();
}

document.getElementById("btn-bn-cpu").addEventListener("click", () => postaviBottleneck("cpu2", "gpu15"));
document.getElementById("btn-bn-balans").addEventListener("click", () => postaviBottleneck("cpu3", "gpu7"));
document.getElementById("btn-bn-ocisti").addEventListener("click", () => postaviBottleneck("", ""));

osvjeziBottleneck();

// ======================================================
//  STRANICA "FPS PROCJENA"
// ======================================================

const fpsUI = {
  cpu: document.getElementById("fps-cpu"),
  gpu: document.getElementById("fps-gpu"),
  ram: document.getElementById("fps-ram"),
  igra: document.getElementById("fps-igra"),
  upscaling: document.getElementById("fps-upscaling"),
  rezultat: document.getElementById("fps-rezultat")
};

const ocijeniOpcije = (niz) =>
  `<option value="">— odaberi —</option>` +
  niz.map(d => `<option value="${d.id}">${d.naziv} (${d.cijena} ${VALUTA})</option>`).join("");

fpsUI.cpu.innerHTML = ocijeniOpcije(procesori);
fpsUI.gpu.innerHTML = ocijeniOpcije(graficke);
fpsUI.ram.innerHTML = ocijeniOpcije(ramovi);
fpsUI.igra.innerHTML = `<option value="">— odaberi —</option>` +
  IGRE.map(g => `<option value="${g.id}">${g.naziv}</option>`).join("");

function klasaFps(v) {
  if (v < 30) return "fps-slabo";
  if (v < 60) return "fps-granicno";
  if (v < 144) return "fps-dobro";
  return "fps-odlicno";
}

function prikaziFps(cpu, gpu, ram, igra, r) {
  const zaglavlje = POSTAVKE_FPS.map(p => `<th>${p.naziv}</th>`).join("");

  const redovi = r.redovi.map(red => `
    <tr>
      <th class="fps-rez">${red.rez.naziv}</th>
      ${red.celije.map(c => `
        <td class="fps-celija ${klasaFps(c.fps)}">
          <div class="fps-broj">~${c.fps}</div>
          <div class="fps-raspon">${c.od}–${c.do}</div>
          <div class="fps-limit">${c.limit === "igra" ? "limit igre" : "ograničava " + c.limit}</div>
        </td>`).join("")}
    </tr>`).join("");

  const najbolje = r.najbolje60.map(n => `
    <li><strong>${n.rez.naziv}:</strong> ${n.post
      ? `do postavki „${n.post.naziv}“`
      : "ni Niske postavke vjerovatno ne drže 60 FPS"}</li>`).join("");

  const ogranicenje = r.limitReferentni === "igra"
    ? `Igra ima ugrađeno ograničenje od ${igra.cap} FPS-a.`
    : `Na 1440p i visokim postavkama ovdje uglavnom ograničava ${r.limitReferentni === "GPU" ? "grafička" : "procesor"}.`;

  return `
    <p class="napomena"><strong>${igra.naziv}</strong>: ${igra.opis}. ${ogranicenje}
      ${r.upscaling ? "Uključeno je skaliranje slike (Quality)." : ""}</p>

    <table class="fps-tabela">
      <thead><tr><th>Rezolucija</th>${zaglavlje}</tr></thead>
      <tbody>${redovi}</tbody>
    </table>
    <p class="fps-legenda">
      <span class="fps-slabo">ispod 30</span>
      <span class="fps-granicno">30–59</span>
      <span class="fps-dobro">60–143</span>
      <span class="fps-odlicno">144+</span>
      Veliki broj je procjena prosječnog FPS-a, manji je raspon u kojem bi se stvarni rezultat mogao kretati.
    </p>

    <h3 class="bn-naslov">Najviše postavke za stabilnih 60+ FPS</h3>
    <ul class="fps-lista">${najbolje}</ul>

    ${r.ramNapomena ? `<p class="napomena">⚠️ ${r.ramNapomena}</p>` : ""}

    <p class="napomena bn-disclaimer">
      <strong>Ovo je procjena, ne mjerenje.</strong> Zasnovana je na pojednostavljenom modelu:
      relativnim ocjenama snage iz baze (skala 1–10) i okvirnom profilu svake igre.
      Stvarni FPS zavisi od scene, verzije igre, drajvera, hlađenja, brzine i tajminga RAM-a
      (pretpostavlja se dual-channel), te može odstupati za 15% i više.
      Ne uzimaju se u obzir ray tracing, količina video memorije (VRAM) ni modovi.
      Za kupovinu pogledaj nezavisne testove (benchmarkove) tačno tih dijelova u toj igri.
    </p>`;
}

function osvjeziFps() {
  const cpu = procesori.find(c => c.id === fpsUI.cpu.value);
  const gpu = graficke.find(g => g.id === fpsUI.gpu.value);
  const ram = ramovi.find(m => m.id === fpsUI.ram.value);
  const igra = IGRE.find(g => g.id === fpsUI.igra.value);

  if (!cpu || !gpu || !ram || !igra) {
    fpsUI.rezultat.innerHTML = `<p class="napomena">Odaberi procesor, grafičku, RAM i igru da vidiš procjenu.</p>`;
    return;
  }

  const r = procijeniFps(cpu, gpu, ram, igra, { upscaling: fpsUI.upscaling.value === "on" });
  fpsUI.rezultat.innerHTML = prikaziFps(cpu, gpu, ram, igra, r);
}

[fpsUI.cpu, fpsUI.gpu, fpsUI.ram, fpsUI.igra, fpsUI.upscaling]
  .forEach(el => el.addEventListener("change", osvjeziFps));

function postaviFps(cpuId, gpuId, ramId, igraId) {
  fpsUI.cpu.value = cpuId;
  fpsUI.gpu.value = gpuId;
  fpsUI.ram.value = ramId;
  fpsUI.igra.value = igraId;
  fpsUI.upscaling.value = "off";
  osvjeziFps();
}

document.getElementById("btn-fps-budzet").addEventListener("click", () => postaviFps("cpu10", "gpu6", "ram2", "cyberpunk"));
document.getElementById("btn-fps-high").addEventListener("click", () => postaviFps("cpu17", "gpu17", "ram6", "cyberpunk"));
document.getElementById("btn-fps-ocisti").addEventListener("click", () => postaviFps("", "", "", ""));

osvjeziFps();

// ======================================================
//  PRIJEDLOG KONFIGURACIJE
// ======================================================

const TEZINE = {
  gaming:        { cpu: 0.30, gpu: 0.50, ram: 0.10, ssd: 0.10 },
  kancelarija:   { cpu: 0.40, gpu: 0.10, ram: 0.25, ssd: 0.25 },
  editing:       { cpu: 0.35, gpu: 0.30, ram: 0.20, ssd: 0.15 },
  programiranje: { cpu: 0.40, gpu: 0.10, ram: 0.35, ssd: 0.15 }
};

const MAX_CPU_SNAGA = Math.max(...procesori.map(p => p.snaga));
const MAX_GPU_SNAGA = Math.max(...graficke.map(g => g.snaga));
const MAX_RAM = Math.max(...ramovi.map(r => r.kapacitet));
const MAX_SSD = Math.max(...ssdovi.map(s => s.kapacitet));
const MAX_TDP = Math.max(...procesori.map(p => p.tdp)) + Math.max(...graficke.map(g => g.tdp));

function pronadjiNapajanje(potrebnoW) {
  return napajanja
    .filter(p => p.watt >= potrebnoW)
    .sort((a, b) => a.watt - b.watt)[0]
    || null;
}

function pronadjiKucisteIHladnjak(cpu, mb, gpu, psu, tih) {
  const hladnjaciZaCpu = cpu.ukljucenHladnjak
    ? [ORIGINALNI_HLADNJAK, ...hladnjaci]
    : hladnjaci;

  let parovi = [];

  for (const kuciste of kucista) {
    for (const hladnjak of hladnjaciZaCpu) {
      const rezultati = provjeriKompatibilnost({ cpu, mb, gpu, psu, kuciste, hladnjak });
      if (imaGresaka(rezultati)) continue;

      parovi.push({
        kuciste,
        hladnjak,
        cijena: kuciste.cijena + hladnjak.cijena,
        upozorenja: rezultati.filter(r => r.nivo === "upozorenje").length,
        tisina: (kuciste.tih ? 1 : 0) + (hladnjak.tih ? 1 : 0)
      });
    }
  }

  if (parovi.length === 0) return null;

  if (tih) {
    const najtisi = Math.max(...parovi.map(p => p.tisina));
    parovi = parovi.filter(p => p.tisina === najtisi);
  }

  parovi.sort((a, b) => a.upozorenja - b.upozorenja || a.cijena - b.cijena);
  return parovi[0];
}

function generisiKonfiguraciju(zahtjev) {
  const opis = zahtjev.opis.toLowerCase();
  const tezine = { ...TEZINE[zahtjev.namjena] };

  if (opis.includes("stream")) tezine.cpu += 0.10;
  const tih = opis.includes("tih") || opis.includes("štedljiv") || opis.includes("stedljiv");
  const minGpu = opis.includes("4k") ? 7 : 0;

  let najbolji = null;
  let najjeftiniji = null;

  const filtriraniCpu = procesori.filter(c => zahtjev.brend === "bilo" || c.brend === zahtjev.brend);
  const filtriraniGpu = graficke.filter(g => g.snaga >= minGpu);

  for (const cpu of filtriraniCpu) {
    const ploce = maticnePloce.filter(m => m.socket === cpu.socket);

    for (const mb of ploce) {
      const ramoviZaPlocu = ramovi.filter(r => r.tip === mb.ramTip && r.kapacitet <= mb.maxRam);
      if (ramoviZaPlocu.length === 0) continue;

      for (const gpu of filtriraniGpu) {
        const potrosnjaW = cpu.tdp + gpu.tdp + OSTALO_W;
        const preporucenoW = Math.ceil(potrosnjaW * REZERVA);
        const psu = pronadjiNapajanje(preporucenoW);
        if (!psu) continue;

        const par = pronadjiKucisteIHladnjak(cpu, mb, gpu, psu, tih);
        if (!par) continue;
        const { kuciste, hladnjak } = par;

        for (const ram of ramoviZaPlocu) {
          for (const ssd of ssdovi) {
            const cijena = cpu.cijena + mb.cijena + ram.cijena +
                           gpu.cijena + ssd.cijena + psu.cijena +
                           kuciste.cijena + hladnjak.cijena;

            const kandidat = {
              cpu, mb, ram, gpu, ssd, psu, kuciste, hladnjak,
              cijena, potrosnjaW, preporucenoW
            };

            if (!najjeftiniji || cijena < najjeftiniji.cijena) najjeftiniji = kandidat;
            if (cijena > zahtjev.budzet) continue;

            // Završna provjera prije prihvatanja kandidata
            if (imaGresaka(provjeriKompatibilnost(kandidat))) continue;

            let score =
              tezine.cpu * (cpu.snaga / MAX_CPU_SNAGA) +
              tezine.gpu * (gpu.snaga / MAX_GPU_SNAGA) +
              tezine.ram * (ram.kapacitet / MAX_RAM) +
              tezine.ssd * (ssd.kapacitet / MAX_SSD);

            if (tih) score -= ((cpu.tdp + gpu.tdp) / MAX_TDP) * 0.15;
            score -= (cijena / KURS) * 0.00005;

            if (!najbolji || score > najbolji.score) {
              najbolji = { ...kandidat, score };
            }
          }
        }
      }
    }
  }

  if (!najbolji) {
    return { nijeMoguce: true, minCijena: najjeftiniji ? najjeftiniji.cijena : null };
  }
  return najbolji;
}

function prikaziKonfiguraciju(k, budzet) {
  const redovi = [
    ["Procesor", k.cpu.naziv, k.cpu.cijena],
    ["Matična ploča", k.mb.naziv, k.mb.cijena],
    ["Grafička", k.gpu.naziv, k.gpu.cijena],
    ["RAM", k.ram.naziv, k.ram.cijena],
    ["SSD", k.ssd.naziv, k.ssd.cijena],
    ["Napajanje", k.psu.naziv, k.psu.cijena],
    ["Kućište", k.kuciste.naziv, k.kuciste.cijena],
    ["Hladnjak procesora", k.hladnjak.naziv, k.hladnjak.cijena]
  ];

  const tijelo = redovi.map(([tip, naziv, cijena]) => `
    <tr>
      <td>${tip}</td>
      <td>${naziv}</td>
      <td class="cijena">${cijena} ${VALUTA}</td>
    </tr>`).join("");

  const upozorenja = provjeriKompatibilnost(k).filter(r => r.nivo === "upozorenje");
  const statusKompatibilnosti = upozorenja.length === 0
    ? "✅ Kompatibilnost provjerena: nema problema."
    : "⚠️ Kompatibilno, ali: " + upozorenja.map(r => r.poruka).join(" ");

  return `
    <table class="tabela-sklop">
      <thead><tr><th>Dio</th><th>Model</th><th>Cijena</th></tr></thead>
      <tbody>${tijelo}</tbody>
      <tfoot>
        <tr><td colspan="2">Ukupno</td><td class="cijena">${k.cijena} ${VALUTA}</td></tr>
      </tfoot>
    </table>
    <p class="napomena">
      Preostalo od budžeta: <strong>${budzet - k.cijena} ${VALUTA}</strong> •
      Procijenjena potrošnja: ~${k.potrosnjaW} W •
      Napajanje: ${k.psu.watt} W
    </p>
    <p class="napomena">${statusKompatibilnosti}</p>`;
}

document.getElementById("btn-generisi").addEventListener("click", () => {
  const zahtjev = {
    opis: document.getElementById("opis").value.trim(),
    budzet: Number(document.getElementById("budzet").value),
    namjena: document.getElementById("namjena").value,
    brend: document.getElementById("brend").value
  };

  const rezultat = document.getElementById("rezultat");

  if (!zahtjev.budzet || zahtjev.budzet <= 0) {
    rezultat.textContent = "Unesi ispravan budžet.";
    return;
  }

  const k = generisiKonfiguraciju(zahtjev);

  if (k.nijeMoguce) {
    rezultat.innerHTML = k.minCijena
      ? `Za ${zahtjev.budzet} ${VALUTA} ne mogu sastaviti kompletan sklop. Najjeftinija kombinacija
         s ovim podešavanjima košta oko <strong>${k.minCijena} ${VALUTA}</strong>.`
      : "Nema dijelova koji odgovaraju odabranim filterima.";
    return;
  }

  rezultat.innerHTML = prikaziKonfiguraciju(k, zahtjev.budzet);
  dodajMiniOcjenu(rezultat, k, zahtjev);
});

// ======================================================
//  STRANICA "KOMPATIBILNOST"
// ======================================================

const polja = {
  cpu:      { select: document.getElementById("p-cpu"),      niz: procesori },
  mb:       { select: document.getElementById("p-mb"),       niz: maticnePloce },
  ram:      { select: document.getElementById("p-ram"),      niz: ramovi },
  gpu:      { select: document.getElementById("p-gpu"),      niz: graficke },
  psu:      { select: document.getElementById("p-psu"),      niz: napajanja },
  kuciste:  { select: document.getElementById("p-kuciste"),  niz: kucista },
  hladnjak: { select: document.getElementById("p-hladnjak"), niz: [ORIGINALNI_HLADNJAK, ...hladnjaci] }
};

for (const polje of Object.values(polja)) {
  polje.select.innerHTML =
    `<option value="">— odaberi —</option>` +
    polje.niz.map(d => `<option value="${d.id}">${d.naziv} (${d.cijena} ${VALUTA})</option>`).join("");

  polje.select.addEventListener("change", osvjeziProvjeru);
}

const IKONE = { greska: "❌", upozorenje: "⚠️", ok: "✅", info: "ℹ️" };
const REDOSLIJED = { greska: 0, upozorenje: 1, ok: 2, info: 3 };

function osvjeziProvjeru() {
  const sklop = {};
  for (const [kljuc, polje] of Object.entries(polja)) {
    sklop[kljuc] = polje.niz.find(d => d.id === polje.select.value) || null;
  }

  const rezultati = provjeriKompatibilnost(sklop);
  document.getElementById("provjera-rezultat").innerHTML = prikaziProvjeru(rezultati, sklop);
}

function prikaziProvjeru(rezultati, sklop) {
  const greske = rezultati.filter(r => r.nivo === "greska").length;
  const upozorenja = rezultati.filter(r => r.nivo === "upozorenje").length;
  const nepotpuno = rezultati.some(r => r.nivo === "info");

  let klasa, naslov;
  if (greske > 0) {
    klasa = "greska";
    naslov = `❌ Sklop NIJE kompatibilan: ${greske} ${greske === 1 ? "problem" : "problema"}` +
             (upozorenja > 0 ? `, ${upozorenja} upozorenja` : "");
  } else if (upozorenja > 0) {
    klasa = "upozorenje";
    naslov = `⚠️ Sklop će raditi, ali ima upozorenja: ${upozorenja}`;
  } else if (nepotpuno) {
    klasa = "info";
    naslov = "ℹ️ Do sada nema problema. Odaberi sve komponente za potpunu provjeru.";
  } else {
    klasa = "ok";
    naslov = "✅ Sve komponente su kompatibilne";
  }

  const ukupno = Object.values(sklop).filter(Boolean).reduce((zbir, d) => zbir + d.cijena, 0);
  const poredani = [...rezultati].sort((a, b) => REDOSLIJED[a.nivo] - REDOSLIJED[b.nivo]);

  return `
    <div class="sazetak ${klasa}">${naslov}</div>
    <ul class="provjere">
      ${poredani.map(r => `
        <li class="provjera ${r.nivo}">
          <span class="ikona">${IKONE[r.nivo]}</span>
          <div>
            <strong>${r.naslov}</strong>
            <p>${r.poruka}</p>
          </div>
        </li>`).join("")}
    </ul>
    <p class="napomena">Ukupna cijena odabranih dijelova: <strong>${ukupno} ${VALUTA}</strong></p>`;
}

function postaviSklop(ids) {
  for (const [kljuc, polje] of Object.entries(polja)) {
    polje.select.value = ids[kljuc] || "";
  }
  osvjeziProvjeru();
}

document.getElementById("btn-ispravan").addEventListener("click", () => postaviSklop({
  cpu: "cpu12", mb: "mb11", ram: "ram4", gpu: "gpu7",
  psu: "psu3", kuciste: "case1", hladnjak: "stock"
}));

document.getElementById("btn-primjer").addEventListener("click", () => postaviSklop({
  cpu: "cpu17", mb: "mb4", ram: "ram1", gpu: "gpu18",
  psu: "psu2", kuciste: "case1", hladnjak: "stock"
}));

document.getElementById("btn-ocisti").addEventListener("click", () => postaviSklop({}));

osvjeziProvjeru();


// ======================================================
//  STRANICA "OCJENA SKLOPA" (logika je u score.js)
// ======================================================

const ocUI = {
  namjena: document.getElementById("oc-namjena"),
  rezolucija: document.getElementById("oc-rezolucija"),
  rezOmot: document.getElementById("oc-rez-omot"),
  rezultat: document.getElementById("oc-rezultat"),
  polja: {}
};

const ocIzvori = ocBaze();
for (const slot of OC_SLOTOVI) {
  const select = document.getElementById("oc-" + slot);
  select.innerHTML = `<option value="">— odaberi —</option>` +
    ocIzvori[slot].map(d => `<option value="${d.id}">${d.naziv} (${d.cijena} ${VALUTA})</option>`).join("");
  select.addEventListener("change", osvjeziOcjenu);
  ocUI.polja[slot] = select;
}
[ocUI.namjena, ocUI.rezolucija].forEach(el => el.addEventListener("change", osvjeziOcjenu));

let ocZadnjiPrijedlozi = [];

const OC_BOJA = v => (v >= 75 ? "ok" : v >= 50 ? "upozorenje" : "greska");
const ocZnak = v => (v > 0.05 ? "+" : v < -0.05 ? "−" : "±");
const ocAps = v => Math.abs(Math.round(v));

function ocitajSklop() {
  const sklop = {};
  for (const slot of OC_SLOTOVI) {
    sklop[slot] = ocIzvori[slot].find(d => d.id === ocUI.polja[slot].value) || null;
  }
  return sklop;
}

function postaviOcjenu(dijelovi, opcije = {}) {
  for (const slot of OC_SLOTOVI) {
    ocUI.polja[slot].value = dijelovi && dijelovi[slot] ? (dijelovi[slot].id || dijelovi[slot]) : "";
  }
  if (opcije.namjena) ocUI.namjena.value = opcije.namjena;
  if (opcije.rezolucija) ocUI.rezolucija.value = opcije.rezolucija;
  osvjeziOcjenu();
}

function prikaziKategoriju(kljuc, kat) {
  const bodovi = Math.round(kat.bodovi);
  const faktori = kat.faktori.map(f => `
    <li class="provjera ${f.nivo}">
      <span class="ikona">${IKONE[f.nivo]}</span>
      <div>
        <strong>${f.naslov}</strong>
        <p>${f.tekst}</p>
        ${f.savjet ? `<p class="oc-savjet">💡 ${f.savjet}</p>` : ""}
      </div>
    </li>`).join("");

  return `
    <div class="oc-kat">
      <div class="oc-kat-glava">
        <span>${OC_KATEGORIJE[kljuc]} <small>(težina ${Math.round(OC_TEZINE[kljuc] * 100)}%)</small></span>
        <b>${bodovi}</b>
      </div>
      <div class="bn-traka"><div class="bn-ispuna bn-${OC_BOJA(bodovi)}" style="width:${bodovi}%"></div></div>
      <details class="oc-detalji">
        <summary>Šta utiče na ovu ocjenu</summary>
        <ul class="provjere">${faktori}</ul>
      </details>
    </div>`;
}

function prikaziPrijedloge(prijedlozi) {
  if (!prijedlozi.length) {
    return `<p class="napomena">Među dijelovima u bazi nema zamjene koja bi bitno podigla ocjenu.</p>`;
  }
  return `<ul class="provjere">` + prijedlozi.map((p, i) => {
    const glavna = p.promjene.find(c => c.slot === p.slot);
    const dodatne = p.promjene.filter(c => c.slot !== p.slot);
    const chipovi = Object.entries(p.kategorije)
      .filter(([, d]) => Math.abs(d) >= 0.5)
      .map(([k, d]) => `<span class="oc-chip ${d > 0 ? "gore" : "dole"}">${OC_KATEGORIJE[k]} ${ocZnak(d)}${ocAps(d)}</span>`)
      .join("");

    return `
      <li class="provjera info-savjet oc-prijedlog">
        <span class="ikona">🔧</span>
        <div>
          <strong>${OC_SLOT_NAZIV[p.slot]}: ${glavna.sa.naziv} → ${glavna.na.naziv}</strong>
          <p>Ukupna ocjena +${p.delta.toFixed(1)} (na ${Math.round(p.novaUkupno)}) •
             cijena ${p.dCijena >= 0 ? "+" : "−"}${Math.abs(p.dCijena)} ${VALUTA}</p>
          <div class="oc-chipovi">${chipovi}</div>
          ${dodatne.length ? `<p class="oc-savjet">Da bi radilo, mijenja se i: ${
            dodatne.map(c => `${OC_SLOT_NAZIV[c.slot].toLowerCase()} (${c.na.naziv})`).join(", ")}.</p>` : ""}
          <button type="button" class="btn-sekundarni oc-primijeni" data-prijedlog="${i}">Primijeni ovu zamjenu</button>
        </div>
      </li>`;
  }).join("") + `</ul>`;
}

function prikaziOcjenu(oc, prijedlozi) {
  const bodovi = Math.round(oc.ukupno);
  const klasa = oc.kategorije.kompatibilnost.brojGresaka > 0 ? "greska" : OC_BOJA(bodovi);

  const sazetak = `Najjača strana je „${OC_KATEGORIJE[oc.najjaca].toLowerCase()}“ (${Math.round(oc.kategorije[oc.najjaca].bodovi)}), ` +
    `a najviše prostora za poboljšanje je u kategoriji „${OC_KATEGORIJE[oc.najslabija].toLowerCase()}“ (${Math.round(oc.kategorije[oc.najslabija].bodovi)}).`;

  return `
    <div class="oc-glavno">
      <div class="oc-krug oc-${klasa}" style="--p:${bodovi}"><div><b>${bodovi}</b><small>/ 100</small></div></div>
      <div>
        <div class="oc-oznaka">${oc.oznaka}</div>
        <p class="napomena">${sazetak}</p>
        <p class="napomena">Ukupna cijena: <strong>${oc.cijena} ${VALUTA}</strong></p>
        ${oc.ogranicena ? `<p class="napomena">⚠️ Zbog grešaka u kompatibilnosti ukupna ocjena ne može preći ${OC_MAX_SA_GRESKOM}, ma koliko dijelovi bili jaki.</p>` : ""}
      </div>
    </div>

    <div class="oc-kategorije">
      ${Object.keys(OC_TEZINE).map(k => prikaziKategoriju(k, oc.kategorije[k])).join("")}
    </div>

    <h3 class="bn-naslov">Kako poboljšati sklop</h3>
    <p class="napomena">Za svaku vrstu dijela probano je sve iz baze i prikazana je najbolja zamjena
      (rangirano po dobiti, uz uračunat dodatni trošak). Svaka zamjena je izračunata zasebno.</p>
    ${prikaziPrijedloge(prijedlozi)}

    <p class="napomena bn-disclaimer">
      <strong>Ovo je heuristika, ne mjerenje.</strong> Ocjene se zasnivaju na relativnim ocjenama snage iz baze (skala 1–10),
      cijenama iz baze i pravilima kompatibilnosti. Performanse se mjere u odnosu na ono što odabrana namjena traži,
      a ne u odnosu na apsolutni maksimum. Ocjena cijene mjeri preplaćeni novac, ne apsolutno jeftinoću.
      Ocjena nadogradnje zavisi od trenutnog stanja platformi. Za kupovinu provjeri nezavisne testove i aktuelne cijene.
    </p>`;
}

function osvjeziOcjenu() {
  ocUI.rezOmot.style.visibility = ocUI.namjena.value === "gaming" ? "visible" : "hidden";

  const sklop = ocitajSklop();
  const nedostaje = OC_SLOTOVI.filter(s => !sklop[s]).map(s => OC_SLOT_NAZIV[s].toLowerCase());
  if (nedostaje.length) {
    ocUI.rezultat.innerHTML = `<p class="napomena">Odaberi sve dijelove da vidiš ocjenu. Još fali: ${nedostaje.join(", ")}.</p>`;
    ocZadnjiPrijedlozi = [];
    return;
  }

  const opcije = { namjena: ocUI.namjena.value, rezolucija: ocUI.rezolucija.value };
  const oc = izracunajOcjenu(sklop, opcije);
  ocZadnjiPrijedlozi = predloziPoboljsanja(sklop, opcije, oc);
  ocUI.rezultat.innerHTML = prikaziOcjenu(oc, ocZadnjiPrijedlozi);
}

ocUI.rezultat.addEventListener("click", e => {
  const dugme = e.target.closest(".oc-primijeni");
  if (!dugme) return;
  const prijedlog = ocZadnjiPrijedlozi[Number(dugme.dataset.prijedlog)];
  if (prijedlog) postaviOcjenu(prijedlog.sklop);
});

document.getElementById("btn-oc-dobar").addEventListener("click", () => postaviOcjenu(
  { cpu: "cpu13", mb: "mb12", ram: "ram5", gpu: "gpu10", ssd: "ssd2", psu: "psu3", kuciste: "case4", hladnjak: "cool2" },
  { namjena: "gaming", rezolucija: "1440p" }));

document.getElementById("btn-oc-los").addEventListener("click", () => postaviOcjenu(
  { cpu: "cpu1", mb: "mb2", ram: "ram1", gpu: "gpu17", ssd: "ssd1", psu: "psu2", kuciste: "case1", hladnjak: "stock" },
  { namjena: "gaming", rezolucija: "1440p" }));

document.getElementById("btn-oc-ocisti").addEventListener("click", () => postaviOcjenu({}));

osvjeziOcjenu();

// Mala ocjena ispod generisanog prijedloga na stranici "Odabir komponenti"
function dodajMiniOcjenu(el, k, zahtjev) {
  const opcije = {
    namjena: zahtjev.namjena,
    rezolucija: zahtjev.opis.toLowerCase().includes("4k") ? "4k" : "1440p"
  };
  const oc = izracunajOcjenu(k, opcije);
  if (!oc) return;

  const kat = Object.keys(OC_TEZINE).map(key => {
    const b = Math.round(oc.kategorije[key].bodovi);
    return `<div class="oc-mini-kat"><span>${OC_KATEGORIJE[key]}</span><b class="oc-tekst-${OC_BOJA(b)}">${b}</b></div>`;
  }).join("");

  el.insertAdjacentHTML("beforeend", `
    <div class="oc-mini">
      <div class="oc-mini-ukupno"><b>${Math.round(oc.ukupno)}</b><span>/ 100<br>${oc.oznaka}</span></div>
      <div class="oc-mini-kategorije">${kat}</div>
      <button type="button" class="btn-sekundarni" data-otvori-ocjenu>Detalji i savjeti</button>
    </div>`);

  el.querySelector("[data-otvori-ocjenu]").addEventListener("click", () => {
    postaviOcjenu(k, opcije);
    document.querySelector('.menu-item[data-page="ocjena"]').click();
  });
}


// ======================================================
//  STRANICA "VODIČI" (sadržaj i pretraga su u guides.js)
// ======================================================

const vodiciUI = {
  pretraga: document.getElementById("vodici-pretraga"),
  kategorije: document.getElementById("vodici-kategorije"),
  rezultati: document.getElementById("vodici-rezultati"),
  lista: document.getElementById("vodici-lista"),
  clanak: document.getElementById("vodici-clanak")
};

const vodiciStanje = { kategorija: "sve", upit: "" };

function kartica(g, redniBroj) {
  const kat = nadjiKategoriju(g.kategorija);
  return `
    <button type="button" class="vodic-kartica" data-vodic="${g.id}" data-kat="${g.kategorija}">
      <span class="vodic-kartica-meta">${redniBroj ? `<b>${redniBroj}</b>` : kat.ikona} ${kat.naziv} • ${minutaCitanja(g)} min</span>
      <strong>${g.naslov}</strong>
      <span class="vodic-kartica-opis">${g.opis}</span>
    </button>`;
}

function prikaziKategorijeVodica() {
  const brojevi = { sve: VODICI.length };
  VODIC_KATEGORIJE.forEach(k => { brojevi[k.id] = VODICI.filter(g => g.kategorija === k.id).length; });

  const cipovi = [{ id: "sve", naziv: "Svi vodiči", ikona: "📚" }, ...VODIC_KATEGORIJE]
    .map(k => `
      <button type="button" class="vodici-cip ${vodiciStanje.kategorija === k.id ? "aktivan" : ""}" data-kategorija="${k.id}">
        ${k.ikona} ${k.naziv} <span>${brojevi[k.id]}</span>
      </button>`).join("");

  vodiciUI.kategorije.innerHTML = cipovi;
}

function prikaziListuVodica() {
  const { kategorija, upit } = vodiciStanje;
  const nadjeno = pretraziVodice(upit, kategorija);
  let html = "";

  if (upit.trim()) {
    html = nadjeno.length
      ? `<p class="napomena">Pronađeno vodiča: <strong>${nadjeno.length}</strong></p>
         <div class="vodici-mreza">${nadjeno.map(g => kartica(g)).join("")}</div>`
      : `<p class="napomena">Nema vodiča za „${upit.replace(/[<>&]/g, "")}“. Probaj kraću ili drugačiju riječ, npr. „RAM“, „temperatura“ ili „napajanje“.</p>`;
  } else {
    // Preporučeni put za početnike, pa vodiči grupisani po kategorijama
    if (kategorija === "sve") {
      html += `
        <div class="vodici-pocetak">
          <h3>🚀 Novi si u ovome? Čitaj ovim redom</h3>
          <div class="vodici-mreza">${VODIC_POCETAK.map((id, i) => kartica(nadjiVodic(id), i + 1)).join("")}</div>
        </div>`;
    }
    const prikazane = kategorija === "sve" ? VODIC_KATEGORIJE : VODIC_KATEGORIJE.filter(k => k.id === kategorija);
    html += prikazane.map(k => `
      <section class="vodici-grupa">
        <h3>${k.ikona} ${k.naziv}</h3>
        <p class="napomena">${k.opis}</p>
        <div class="vodici-mreza">${nadjeno.filter(g => g.kategorija === k.id).map(g => kartica(g)).join("")}</div>
      </section>`).join("");
  }

  vodiciUI.rezultati.innerHTML = html;
}

function otvoriVodic(id) {
  const g = nadjiVodic(id);
  if (!g) return;
  const kat = nadjiKategoriju(g.kategorija);
  const { prethodni, sljedeci } = susjedniVodici(g);
  const povezano = (g.povezano || []).map(nadjiVodic).filter(Boolean);

  vodiciUI.clanak.dataset.kat = g.kategorija;
  vodiciUI.clanak.innerHTML = `
    <button type="button" class="btn-sekundarni vodic-nazad" data-nazad>← Svi vodiči</button>
    <div class="vodic-meta">${kat.ikona} ${kat.naziv} • ${minutaCitanja(g)} min čitanja</div>
    <h2>${g.naslov}</h2>
    <p class="vodic-uvod">${g.opis}</p>
    <div class="vodic-tijelo">${vodicHtml(g)}</div>

    ${g.alat ? `
      <div class="vodic-alat">
        <span>🧰 Isprobaj u aplikaciji</span>
        <button type="button" class="btn-primary" data-alat="${g.alat.stranica}">${g.alat.tekst}</button>
      </div>` : ""}

    ${povezano.length ? `
      <h3 class="bn-naslov">Povezani vodiči</h3>
      <div class="vodici-mreza">${povezano.map(p => kartica(p)).join("")}</div>` : ""}

    <div class="vodic-navigacija">
      ${prethodni ? `<button type="button" class="btn-sekundarni" data-vodic="${prethodni.id}">← ${prethodni.naslov}</button>` : "<span></span>"}
      ${sljedeci ? `<button type="button" class="btn-sekundarni" data-vodic="${sljedeci.id}">${sljedeci.naslov} →</button>` : "<span></span>"}
    </div>`;

  vodiciUI.lista.style.display = "none";
  vodiciUI.clanak.style.display = "block";
  vodiciUI.clanak.classList.remove("fade");
  void vodiciUI.clanak.offsetWidth;
  vodiciUI.clanak.classList.add("fade");
  window.scrollTo({ top: 0 });
}

function zatvoriVodic() {
  vodiciUI.clanak.style.display = "none";
  vodiciUI.lista.style.display = "block";
}

// Jedan slušalac za sve klikove unutar sekcije
document.getElementById("vodici-sekcija").addEventListener("click", e => {
  const cip = e.target.closest("[data-kategorija]");
  if (cip) {
    vodiciStanje.kategorija = cip.dataset.kategorija;
    prikaziKategorijeVodica();
    prikaziListuVodica();
    return;
  }

  const vodic = e.target.closest("[data-vodic]");
  if (vodic) { otvoriVodic(vodic.dataset.vodic); return; }

  if (e.target.closest("[data-nazad]")) { zatvoriVodic(); return; }

  const alat = e.target.closest("[data-alat]");
  if (alat) {
    const stavka = document.querySelector(`.menu-item[data-page="${alat.dataset.alat}"]`);
    if (stavka) stavka.click();
  }
});

vodiciUI.pretraga.addEventListener("input", () => {
  vodiciStanje.upit = vodiciUI.pretraga.value;
  prikaziListuVodica();
});

prikaziKategorijeVodica();
prikaziListuVodica();