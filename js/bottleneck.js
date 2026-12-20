// js/bottleneck.js
// Procjena balansa između procesora i grafičke.
// Samo logika (bez DOM-a). Prikaz je u app.js.
//
// VAŽNO: ovo je heuristika. Koristi relativne ocjene "snaga" iz data.js (skala 1–10),
// a ne stvarne benchmarkove. Rezultat je orijentacija, a ne garancija.
//
// Ideja: grafička "traži" određeni nivo procesora da bi se potpuno iskoristila.
// Što je rezolucija veća, to grafička više radi, a procesor manje (traži manje).
// Što je cilj viši FPS (esport), to procesor više dolazi do izražaja (traži više).

const FAKTOR_REZOLUCIJE = { "1080p": 1.0, "1440p": 0.85, "4k": 0.7 };
const FAKTOR_STILA = { aaa: 0.9, mix: 1.0, esport: 1.2 };
const FAKTOR_EDITING = 0.8;
const CILJ_BALANS = 0.9; // procesor je "dovoljan" ako pokriva bar 90% onoga što grafička traži

function faktorOpterecenja(opcije) {
  if (opcije.namjena === "editing") return FAKTOR_EDITING;
  const rez = FAKTOR_REZOLUCIJE[opcije.rezolucija] ?? 1;
  const stil = FAKTOR_STILA[opcije.stil] ?? 1;
  return rez * stil;
}

function zaokruziNa5(x) {
  return Math.round(x / 5) * 5;
}

function analizirajBottleneck(cpu, gpu, opcije) {
  if (opcije.namjena === "kancelarija") {
    return {
      vrsta: "office",
      nivo: "info",
      naslov: "Za kancelariju i programiranje bottleneck nije bitan",
      objasnjenje:
        "Ovakvi poslovi gotovo ne opterećuju grafičku, pa je ona rijetko ograničenje. " +
        "Važniji su procesor, RAM i SSD." +
        (gpu.snaga > 3 ? ` ${gpu.naziv} je za ovu namjenu višak.` : "")
    };
  }

  const faktor = faktorOpterecenja(opcije);
  const potrebanCpu = gpu.snaga * faktor;
  const omjer = cpu.snaga / potrebanCpu;
  const neiskoristeno = omjer < 1 ? Math.min(80, zaokruziNa5((1 - omjer) * 100)) : 0;
  const raspon = `${Math.max(0, neiskoristeno - 5)}–${neiskoristeno + 5}%`;

  const dodatak = opcije.namjena === "editing"
    ? " Kod montaže i 3D-a ovo je gruba procjena jer zavisi od programa: neki više koriste grafičku, a neki samo procesor i RAM."
    : "";

  let status, nivo, naslov, objasnjenje;

  if (omjer < 0.6) {
    status = "cpu-jako"; nivo = "greska";
    naslov = "Procesor će vjerovatno jako ograničavati grafičku";
    objasnjenje = `${cpu.naziv} je znatno slabiji od onoga što ${gpu.naziv} može iskoristiti u ovom scenariju. ` +
      `Grafička bi mogla ostati neiskorištena za otprilike ${raspon}, a broj FPS-a će najviše zavisiti od procesora.`;
  } else if (omjer < 0.85) {
    status = "cpu-umjereno"; nivo = "upozorenje";
    naslov = "Procesor umjereno ograničava grafičku";
    objasnjenje = `${gpu.naziv} bi u zahtjevnijim scenama mogla čekati ${cpu.naziv}. ` +
      `Neiskorišteno bi moglo biti otprilike ${raspon} njenog potencijala, naročito pri nižim rezolucijama i visokom FPS-u.`;
  } else if (omjer < 1) {
    status = "cpu-blago"; nivo = "upozorenje";
    naslov = "Skoro uravnoteženo, procesor je na granici";
    objasnjenje = `Većinu vremena grafička će raditi punim kapacitetom. Procesor bi mogao biti ograničenje ` +
      `samo u igrama koje jako opterećuju CPU (strategije, simulacije, veliki otvoreni svjetovi).`;
  } else if (omjer <= 1.6) {
    status = "uravnotezeno"; nivo = "ok";
    naslov = "Dobar balans";
    objasnjenje = `U ovom scenariju će uglavnom grafička biti ta koja određuje performanse, ` +
      `a to je za igranje poželjno stanje. Procesor ima dovoljno rezerve.`;
  } else {
    status = "cpu-visak"; nivo = "info";
    naslov = "Procesor je jači nego što ova grafička treba";
    objasnjenje = `Ništa nije pokvareno, ali ${cpu.naziv} ima mnogo više snage nego što ${gpu.naziv} može iskoristiti. ` +
      `Dio uloženog novca u procesoru se u ovom scenariju neće vidjeti u FPS-u.`;
  }

  return {
    vrsta: "analiza", status, nivo, naslov,
    objasnjenje: objasnjenje + dodatak,
    omjer, faktor, potrebanCpu, neiskoristeno
  };
}

function predloziNadogradnje(cpu, gpu, a, opcije) {
  if (a.vrsta === "office") return [];

  const savjeti = [];
  const cijena = d => `${d.cijena} ${VALUTA}`;
  const igra = opcije.namjena === "gaming";
  const cpuDovoljan = c => c.snaga >= a.potrebanCpu * CILJ_BALANS;

  if (a.omjer < 1) {
    // ---- Procesor ograničava ----
    const jaci = procesori.filter(c => c.snaga > cpu.snaga).sort((x, y) => x.cijena - y.cijena);
    const istiSocket = jaci.filter(c => c.socket === cpu.socket);
    const dovoljan = istiSocket.find(cpuDovoljan);

    if (dovoljan) {
      savjeti.push({
        naslov: "Zamjena procesora na istoj ploči",
        tekst: `${dovoljan.naziv} (${cijena(dovoljan)}) koristi isti socket (${cpu.socket}), pa nova matična ploča ne bi trebala. ` +
               `Prije kupovine provjeri podržava li tvoja ploča taj procesor (možda treba novi BIOS) i može li ga hladnjak ohladiti (${dovoljan.tdp} W).`
      });
    } else {
      if (istiSocket.length) {
        const najjaci = istiSocket.reduce((m, c) => (c.snaga > m.snaga ? c : m));
        savjeti.push({
          naslov: "Djelimično poboljšanje bez nove ploče",
          tekst: `Najjači procesor na istom socketu (${cpu.socket}) je ${najjaci.naziv} (${cijena(najjaci)}). ` +
                 `Pomogao bi, ali ni on ne bi potpuno stigao ${gpu.naziv}. Provjeri podršku ploče i hlađenje.`
        });
      }
      const novaPlatforma = jaci.filter(c => c.socket !== cpu.socket).find(cpuDovoljan);
      if (novaPlatforma) {
        savjeti.push({
          naslov: "Prelazak na novu platformu",
          tekst: `${novaPlatforma.naziv} (${cijena(novaPlatforma)}) bi dobro pratio grafičku, ali koristi socket ${novaPlatforma.socket}. ` +
                 `To znači novu matičnu ploču, a moguće i drugi tip RAM-a, pa je ukupan trošak veći od cijene procesora.`
        });
      }
    }

    if (savjeti.length === 0) {
      savjeti.push({
        naslov: "Nema jačeg procesora na listi",
        tekst: "Među procesorima u bazi nema onog koji bi ovdje bitno pomogao."
      });
    }

    if (igra) {
      savjeti.push({
        naslov: "Bez trošenja novca",
        tekst: "Veća rezolucija i viša grafička podešavanja više opterećuju grafičku, a procesor malo, pa se razlika smanjuje. " +
               "Ako je FPS preko potreban, u igrama možeš smanjiti postavke koje opterećuju procesor (gustina gomile, domet crtanja objekata)."
      });
    }

    const slabija = graficke
      .filter(g => g.snaga < gpu.snaga && g.snaga * a.faktor <= cpu.snaga / CILJ_BALANS)
      .sort((x, y) => y.snaga - x.snaga)[0];
    if (slabija) {
      savjeti.push({
        naslov: "Ako još biraš grafičku",
        tekst: `Uz ${cpu.naziv} bolje se uklapa ${slabija.naziv} (${cijena(slabija)}). ` +
               `Skuplja grafička uz ovaj procesor se ne bi u potpunosti iskoristila.`
      });
    }
  } else {
    // ---- Grafička ograničava (ili procesor ima viška) ----
    const procesorPrati = g => g.snaga * a.faktor <= cpu.snaga / CILJ_BALANS;
    const jace = graficke.filter(g => g.snaga >= gpu.snaga * 1.2 && procesorPrati(g));

    if (jace.length) {
      const sljedeci = [...jace].sort((x, y) => x.cijena - y.cijena)[0];
      const maksimum = jace.reduce((m, g) => (g.snaga > m.snaga ? g : m));
      savjeti.push({
        naslov: "Sljedeći korak: jača grafička",
        tekst: `${sljedeci.naziv} (${cijena(sljedeci)}) je jeftiniji korak naviše koji ${cpu.naziv} još dobro prati.`
      });
      if (maksimum.id !== sljedeci.id) {
        savjeti.push({
          naslov: "Gornja granica za ovaj procesor",
          tekst: `Do otprilike ${maksimum.naziv} (${cijena(maksimum)}) procesor bi još držao korak.` +
                 (graficke.some(g => g.snaga > maksimum.snaga)
                   ? " Jača grafička od toga bi počela čekati procesor."
                   : " To je ujedno najjača grafička u bazi.")
        });
      }
      savjeti.push({
        naslov: "Prije kupovine",
        tekst: "Provjeri napajanje, dužinu grafičke i kućište na stranici Kompatibilnost, jer jače grafičke troše više i duže su."
      });
    } else {
      const postojiJaca = graficke.some(g => g.snaga >= gpu.snaga * 1.2);
      savjeti.push({
        naslov: "Nadogradnja grafičke",
        tekst: postojiJaca
          ? `Procesor ne bi dobro pratio znatno jaču grafičku, pa je ${gpu.naziv} već blizu gornje granice ovog sklopa. Veći skok traži i novi procesor.`
          : `${gpu.naziv} je među najjačim grafičkim u bazi, pa nema smisla tražiti nadogradnju.`
      });
    }

    if (igra && a.omjer <= 1.6) {
      savjeti.push({
        naslov: "Bez trošenja novca",
        tekst: "Ako je grafička ograničenje, FPS možeš podići tehnologijama za skaliranje slike (DLSS, FSR) " +
               "ili smanjivanjem zahtjevnih postavki kao što su sjene i ray tracing."
      });
    }
    if (a.omjer > 1.6) {
      savjeti.push({
        naslov: "Procesor ne treba mijenjati",
        tekst: "Jači procesor ovdje ne bi donio gotovo ništa, jer već ima viška. Bolja investicija je grafička."
      });
    }
  }

  return savjeti;
}