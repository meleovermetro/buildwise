// js/fps.js
// Gruba PROCJENA FPS-a za odabrani procesor, grafičku, RAM i igru.
// Samo logika (bez DOM-a). Prikaz je u app.js.
//
// VAŽNO: ovo nije benchmark. Model je pojednostavljen:
//  - svaka igra ima "profil": koliko FPS-a daje referentna grafička (ocjena 5.0)
//    i referentni procesor (ocjena 5.0) na 1080p / visokim postavkama,
//  - FPS se skalira prema ocjeni "snaga" iz data.js, rezoluciji i postavkama,
//  - krajnji rezultat je ograničen slabijom od dvije strane (GPU ili CPU),
//  - rezultat se uvijek prikazuje kao zaokružen raspon, nikad kao tačan broj.
// Brojevi u profilima igara su okvirni i namjerno oprezni. Ne uzimaju u obzir
// ray tracing, VRAM, verziju igre, drajvere ni konkretnu scenu.

// gpuBaza / cpuBaza = FPS referentnog dijela (ocjena 5.0), 1080p, visoke postavke
// ram = RAM (GB) koji igra preporučuje
const IGRE = [
  { id: "valorant",  naziv: "Valorant",                          opis: "Esport, lagana grafika",               gpuBaza: 450, cpuBaza: 380, ram: 8  },
  { id: "cs2",       naziv: "Counter-Strike 2",                  opis: "Esport, mnogo zavisi od procesora",    gpuBaza: 260, cpuBaza: 260, ram: 16 },
  { id: "minecraft", naziv: "Minecraft (Java, bez shadera)",     opis: "Procesor je glavni faktor",            gpuBaza: 500, cpuBaza: 420, ram: 8  },
  { id: "gta5",      naziv: "GTA V",                             opis: "Starija igra, lagana za grafičku",     gpuBaza: 220, cpuBaza: 190, ram: 16 },
  { id: "forza",     naziv: "Forza Horizon 5",                   opis: "Dobro optimizirana trkaća igra",       gpuBaza: 140, cpuBaza: 170, ram: 16 },
  { id: "eldenring", naziv: "Elden Ring",                        opis: "Igra je ograničena na 60 FPS",         gpuBaza: 150, cpuBaza: 110, ram: 16, cap: 60 },
  { id: "bg3",       naziv: "Baldur's Gate 3",                   opis: "Zahtjevna za procesor u gradovima",    gpuBaza: 105, cpuBaza: 85,  ram: 16 },
  { id: "rdr2",      naziv: "Red Dead Redemption 2",             opis: "Zahtjevna otvorena igra",              gpuBaza: 95,  cpuBaza: 110, ram: 16 },
  { id: "cyberpunk", naziv: "Cyberpunk 2077 (bez ray tracinga)", opis: "Vrlo zahtjevna za grafičku",           gpuBaza: 120, cpuBaza: 120, ram: 16 },
  { id: "wukong",    naziv: "Black Myth: Wukong (bez ray tracinga)", opis: "Izuzetno zahtjevna za grafičku",   gpuBaza: 85,  cpuBaza: 100, ram: 16 },
  { id: "msfs",      naziv: "Microsoft Flight Simulator 2024",   opis: "Jako teška za procesor i RAM",         gpuBaza: 55,  cpuBaza: 60,  ram: 32 }
];

const REZOLUCIJE_FPS = [
  { kljuc: "1080p", naziv: "1080p", faktor: 1.0,  upscale: 1.2  },
  { kljuc: "1440p", naziv: "1440p", faktor: 0.68, upscale: 1.3  },
  { kljuc: "4k",    naziv: "4K",    faktor: 0.42, upscale: 1.45 }
];

// gpu = koliko postavke utiču na grafičku, cpu = koliko utiču na procesor (puno manje)
const POSTAVKE_FPS = [
  { kljuc: "low",    naziv: "Niske",   gpu: 1.55, cpu: 1.10 },
  { kljuc: "medium", naziv: "Srednje", gpu: 1.25, cpu: 1.05 },
  { kljuc: "high",   naziv: "Visoke",  gpu: 1.00, cpu: 1.00 },
  { kljuc: "ultra",  naziv: "Ultra",   gpu: 0.78, cpu: 0.95 }
];

const FPS_EKSPONENT = 0.9;  // FPS ne raste potpuno linearno s ocjenom dijela
const FPS_SOFTMIN = 3;      // kad su GPU i CPU blizu, oba utiču na rezultat
const FPS_RASPON = 0.15;    // ±15% oko procjene
const FPS_RAM_NEDOVOLJNO = 0.85;
const FPS_DDR5_BONUS = 1.04; // mali plus za CPU-ograničene scene

function zaokruziFps(x) {
  return Math.max(5, Math.round(x / 5) * 5);
}

function procijeniCeliju(cpu, gpu, ram, igra, rez, post, upscaling) {
  const gpuFps = igra.gpuBaza * Math.pow(gpu.snaga / 5, FPS_EKSPONENT) *
                 rez.faktor * post.gpu * (upscaling ? rez.upscale : 1);

  const cpuFps = igra.cpuBaza * Math.pow(cpu.snaga / 5, FPS_EKSPONENT) *
                 post.cpu * (ram.tip === "DDR5" ? FPS_DDR5_BONUS : 1);

  let fps = Math.pow(Math.pow(gpuFps, -FPS_SOFTMIN) + Math.pow(cpuFps, -FPS_SOFTMIN), -1 / FPS_SOFTMIN);

  if (ram.kapacitet < igra.ram) fps *= FPS_RAM_NEDOVOLJNO;

  const ogranicenaIgrom = igra.cap && fps > igra.cap;
  if (igra.cap) fps = Math.min(fps, igra.cap);

  const donja = fps * (1 - FPS_RASPON);
  const gornja = igra.cap ? Math.min(igra.cap, fps * (1 + FPS_RASPON)) : fps * (1 + FPS_RASPON);

  return {
    fps: zaokruziFps(fps),
    od: zaokruziFps(donja),
    do: zaokruziFps(gornja),
    limit: ogranicenaIgrom ? "igra" : (gpuFps < cpuFps ? "GPU" : "CPU")
  };
}

function procijeniFps(cpu, gpu, ram, igra, opcije) {
  const upscaling = !!opcije.upscaling;

  const redovi = REZOLUCIJE_FPS.map(rez => ({
    rez,
    celije: POSTAVKE_FPS.map(post => ({
      post,
      ...procijeniCeliju(cpu, gpu, ram, igra, rez, post, upscaling)
    }))
  }));

  // Najviše postavke čija DONJA granica raspona drži 60 FPS
  const najbolje60 = redovi.map(r => {
    const ok = r.celije.filter(c => c.od >= 60);
    return { rez: r.rez, post: ok.length ? ok[ok.length - 1].post : null };
  });

  const ramNapomena = ram.kapacitet < igra.ram
    ? `${ram.kapacitet} GB RAM-a je ispod preporuke za ovu igru (${igra.ram} GB). U procjenu je uračunat gubitak, a moguće su i trzaji.`
    : "";

  // Šta uglavnom ograničava na 1440p / visokim postavkama (referentni slučaj)
  const ref = redovi[1].celije[2];

  return { redovi, najbolje60, ramNapomena, upscaling, limitReferentni: ref.limit };
}