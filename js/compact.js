// js/compat.js
// Sva pravila kompatibilnosti na jednom mjestu.
// Koristi se na stranici "Kompatibilnost" i pri generisanju prijedloga.

const OSTALO_W = 75;   // struja za ploču, RAM, SSD, ventilatore
const REZERVA = 1.3;   // 30% rezerve za napajanje

// Hladnjak koji dolazi u kutiji sa nekim procesorima
const ORIGINALNI_HLADNJAK = {
  id: "stock",
  naziv: "Originalni hladnjak (u kutiji s procesorom)",
  tip: "zrak",
  visina: 75,
  maxTdp: 95,
  sockets: ["LGA1700", "LGA1851", "AM4", "AM5"],
  tih: false,
  cijena: 0
};

function provjeriKompatibilnost(s) {
  const rezultati = [];
  const dodaj = (nivo, naslov, poruka) => rezultati.push({ nivo, naslov, poruka });
  const { cpu, mb, ram, gpu, psu, kuciste, hladnjak } = s;

  // 1) Socket: procesor <-> matična ploča
  if (cpu && mb) {
    if (cpu.socket === mb.socket) {
      dodaj("ok", "Socket", `Procesor i matična ploča koriste isti socket (${cpu.socket}).`);
    } else {
      dodaj("greska", "Socket",
        `Procesor koristi socket ${cpu.socket}, a matična ploča ${mb.socket}. Ne mogu raditi zajedno.`);
    }
  } else {
    dodaj("info", "Socket", "Odaberi procesor i matičnu ploču.");
  }

  // 2) Veličina matične ploče <-> kućište
  if (mb && kuciste) {
    const formati = Array.isArray(kuciste.formati) ? kuciste.formati : [];
    if (formati.includes(mb.format)) {
      dodaj("ok", "Veličina ploče", `${mb.format} ploča staje u odabrano kućište.`);
    } else {
      dodaj("greska", "Veličina ploče",
        `Matična ploča je ${mb.format}, a kućište podržava samo: ${formati.join(", ")}.`);
    }
  } else {
    dodaj("info", "Veličina ploče", "Odaberi matičnu ploču i kućište.");
  }

  // 3) Tip RAM-a i kapacitet <-> matična ploča
  if (ram && mb) {
    if (ram.tip === mb.ramTip) {
      dodaj("ok", "Tip RAM-a", `${ram.tip} memorija odgovara matičnoj ploči.`);
    } else {
      dodaj("greska", "Tip RAM-a",
        `RAM je ${ram.tip}, a matična ploča podržava samo ${mb.ramTip}. Slotovi nisu isti.`);
    }

    if (ram.kapacitet > mb.maxRam) {
      dodaj("greska", "Kapacitet RAM-a",
        `Odabrano je ${ram.kapacitet} GB, a ploča podržava najviše ${mb.maxRam} GB.`);
    } else {
      dodaj("ok", "Kapacitet RAM-a", `${ram.kapacitet} GB je u granici ploče (max ${mb.maxRam} GB).`);
    }
  } else {
    dodaj("info", "RAM", "Odaberi RAM i matičnu ploču.");
  }

  // 4) Grafička <-> kućište (dužina)
  if (gpu && kuciste) {
    const razmakMm = kuciste.maxGpu - gpu.duzina;
    if (razmakMm < 0) {
      dodaj("greska", "Grafička u kućištu",
        `Grafička je duga ${gpu.duzina} mm, a kućište prima najviše ${kuciste.maxGpu} mm (fali ${-razmakMm} mm).`);
    } else if (razmakMm < 20) {
      dodaj("upozorenje", "Grafička u kućištu",
        `Grafička staje, ali s rezervom od samo ${razmakMm} mm. Provjeri tačne mjere modela.`);
    } else {
      dodaj("ok", "Grafička u kućištu",
        `Grafička (${gpu.duzina} mm) staje u kućište (max ${kuciste.maxGpu} mm).`);
    }
  } else {
    dodaj("info", "Grafička u kućištu", "Odaberi grafičku i kućište.");
  }

  // 5) Hladnjak <-> procesor (socket, stock hladnjak i TDP)
  if (cpu && hladnjak) {
    if (hladnjak.id === ORIGINALNI_HLADNJAK.id && !cpu.ukljucenHladnjak) {
      dodaj("greska", "Hladnjak i procesor",
        `${cpu.naziv} se prodaje bez hladnjaka u kutiji. Odaberi hladnjak posebno.`);
    } else if (!hladnjak.sockets.includes(cpu.socket)) {
      dodaj("greska", "Hladnjak i procesor",
        `Hladnjak ne podržava socket ${cpu.socket}.`);
    } else {
      dodaj("ok", "Hladnjak i procesor", `Hladnjak se montira na socket ${cpu.socket}.`);
    }

    if (hladnjak.maxTdp < cpu.tdp) {
      dodaj("greska", "Hlađenje procesora",
        `Procesor troši do ${cpu.tdp} W, a hladnjak može odvesti najviše ${hladnjak.maxTdp} W.`);
    } else if (cpu.tdp > hladnjak.maxTdp * 0.85) {
      dodaj("upozorenje", "Hlađenje procesora",
        `Hladnjak (${hladnjak.maxTdp} W) jedva pokriva procesor (${cpu.tdp} W). Moguće je zagrijavanje.`);
    } else {
      dodaj("ok", "Hlađenje procesora",
        `Hladnjak (${hladnjak.maxTdp} W) ima dovoljno kapaciteta za procesor (${cpu.tdp} W).`);
    }
  } else {
    dodaj("info", "Hladnjak i procesor", "Odaberi procesor i hladnjak.");
  }

  // 6) Hladnjak <-> kućište (visina ili radijator)
  if (hladnjak && kuciste) {
    if (hladnjak.tip === "zrak") {
      const razmakMm = kuciste.maxHladnjak - hladnjak.visina;
      if (razmakMm < 0) {
        dodaj("greska", "Hladnjak u kućištu",
          `Hladnjak je visok ${hladnjak.visina} mm, a kućište prima najviše ${kuciste.maxHladnjak} mm (fali ${-razmakMm} mm). Bočni panel se neće zatvoriti.`);
      } else if (razmakMm < 5) {
        dodaj("upozorenje", "Hladnjak u kućištu",
          `Hladnjak staje, ali s rezervom od samo ${razmakMm} mm.`);
      } else {
        dodaj("ok", "Hladnjak u kućištu",
          `Hladnjak (${hladnjak.visina} mm) staje u kućište (max ${kuciste.maxHladnjak} mm).`);
      }
    } else {
      const radijatori = Array.isArray(kuciste.radijatori) ? kuciste.radijatori : [];
      if (radijatori.includes(hladnjak.radijator)) {
        dodaj("ok", "Hladnjak u kućištu", `Kućište podržava radijator od ${hladnjak.radijator} mm.`);
      } else {
        const podrzani = radijatori.length
          ? radijatori.join(", ") + " mm"
          : "nijedan radijator";
        dodaj("greska", "Hladnjak u kućištu",
          `Kućište ne podržava radijator od ${hladnjak.radijator} mm (podržava: ${podrzani}).`);
      }
    }
  } else {
    dodaj("info", "Hladnjak u kućištu", "Odaberi hladnjak i kućište.");
  }

  // 7) Napajanje
  if (psu && cpu && gpu) {
    const potrebno = cpu.tdp + gpu.tdp + OSTALO_W;
    const preporuceno = Math.ceil(potrebno * REZERVA);
    if (psu.watt < potrebno) {
      dodaj("greska", "Napajanje",
        `Procijenjena potrošnja je oko ${potrebno} W, a napajanje ima samo ${psu.watt} W.`);
    } else if (psu.watt < preporuceno) {
      dodaj("upozorenje", "Napajanje",
        `Napajanje (${psu.watt} W) pokriva ${potrebno} W, ali preporučuje se ${preporuceno} W (30% rezerve).`);
    } else {
      dodaj("ok", "Napajanje",
        `Napajanje (${psu.watt} W) je dovoljno za procijenjenih ${potrebno} W.`);
    }
  } else {
    dodaj("info", "Napajanje", "Odaberi procesor, grafičku i napajanje.");
  }

  return rezultati;
}

function imaGresaka(rezultati) {
  return rezultati.some(r => r.nivo === "greska");
}