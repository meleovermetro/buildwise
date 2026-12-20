// js/guides.js
// Vodiči za početnike: kategorije, članci i pomoćne funkcije (pretraga, HTML članka).
// Samo podaci i čiste funkcije (bez DOM-a). Prikaz i događaji su u app.js.
//
// Format sadržaja: niz blokova [vrsta, sadržaj]
//   ["p", "tekst"]            paragraf
//   ["h", "naslov"]           podnaslov
//   ["ul", ["a", "b"]]        lista s tačkama
//   ["ol", ["a", "b"]]        numerisana lista (koraci)
//   ["tip", "tekst"]          savjet
//   ["warn", "tekst"]         upozorenje
// Tekst smije sadržavati <strong> i <code>. Sadržaj piše autor, ne korisnik.
//
// "alat" otvara stranicu aplikacije (ključ iz pages u app.js).
// "povezano" su id-evi drugih vodiča.

const VODIC_KATEGORIJE = [
  { id: "gradnja",  naziv: "Sastavljanje računara",  ikona: "🛠️", opis: "Od alata i redoslijeda ugradnje do prvog paljenja." },
  { id: "odabir",   naziv: "Odabir komponenti",      ikona: "🧩", opis: "Kako izabrati dio koji ti stvarno treba, a ne najskuplji." },
  { id: "hardver",  naziv: "Razumijevanje hardvera", ikona: "🧠", opis: "Šta znače pojmovi i brojevi iz specifikacija." },
  { id: "problemi", naziv: "Rješavanje problema",    ikona: "🔧", opis: "Šta provjeriti kad nešto ne radi kako treba." }
];

// Preporučeni redoslijed za potpune početnike
const VODIC_POCETAK = ["h1", "c1", "c2", "g1", "g2", "g4"];

const VODICI = [
  // =====================================================
  //  SASTAVLJANJE RAČUNARA
  // =====================================================
  {
    id: "g1", kategorija: "gradnja",
    naslov: "Šta ti treba prije nego počneš graditi",
    opis: "Alat, priprema i najčešće greške koje se prave prije same ugradnje.",
    tagovi: ["alat", "priprema", "početnik", "odvijač", "statički elektricitet"],
    povezano: ["g2", "c6"],
    alat: { stranica: "kompatibilnost", tekst: "Provjeri kompatibilnost dijelova" },
    sadrzaj: [
      ["p", "Sastavljanje računara je lakše nego što izgleda. Dijelovi su napravljeni tako da se uklope samo na jedan ispravan način, a većina posla je uglavnom pažljivo slaganje. Ipak, dobra priprema štedi mnogo živaca."],
      ["h", "Alat"],
      ["ul", [
        "<strong>Križni odvijač (PH2)</strong> je gotovo jedini alat koji ti treba.",
        "Kablovske vezice ili čičak trake za uređivanje kablova.",
        "Mala lampa, jer je unutrašnjost kućišta tamna.",
        "Posuda za vijke, da se ne izgube.",
        "Neobavezno: antistatička narukvica."
      ]],
      ["h", "Prije ugradnje"],
      ["ol", [
        "Odluči namjenu i budžet (gaming, kancelarija, montaža, programiranje).",
        "Provjeri da su svi dijelovi međusobno kompatibilni: socket, tip RAM-a, napajanje.",
        "Provjeri mjere: dužinu grafičke i visinu hladnjaka u odnosu na kućište.",
        "Provjeri ima li procesor hladnjak u kutiji. Mnogi jači procesori ga nemaju.",
        "Pripremi USB (8 GB ili više) za instalaciju Windowsa i drugi računar na kojem ćeš ga napraviti."
      ]],
      ["tip", "Ne bacaj kutije dok sve ne proradi. Ako neki dio treba vratiti ili poslati na garanciju, originalno pakovanje je mnogo lakše nego bilo šta drugo."],
      ["warn", "Prije nego dodirneš dijelove, dodirni metalni dio kućišta da se isprazniš. Ne radi na tepihu. Statički elektricitet rijetko ubije dio, ali nema razloga da riskiraš."]
    ]
  },
  {
    id: "g2", kategorija: "gradnja",
    naslov: "Sastavljanje korak po korak",
    opis: "Redoslijed ugradnje od procesora do grafičke, s najčešćim greškama.",
    tagovi: ["ugradnja", "procesor", "ram", "ssd", "hladnjak", "matična ploča", "koraci"],
    povezano: ["g3", "g4", "h6"],
    alat: null,
    sadrzaj: [
      ["p", "Najlakši način je da prvo sastaviš ono što ide na matičnu ploču, dok je ona još van kućišta (možeš je položiti na kutiju u kojoj je došla). Tako imaš puno više prostora."],
      ["ol", [
        "<strong>Procesor.</strong> Podigni ručicu socketa, poravnaj mali trokutić na procesoru s oznakom na socketu i spusti ga bez pritiska. Zaključaj ručicu. Ako ne leži ravno, nešto je pogrešno okrenuto. Nikad ne forsiraj.",
        "<strong>RAM.</strong> Otvori štipaljke na slotovima i pritisni modul dok obje strane ne škljocnu. Za dva modula koristi slotove koje navodi priručnik ploče (najčešće 2. i 4. od procesora).",
        "<strong>M.2 SSD.</strong> Skini štitnik, ubaci disk pod uglom, pritisni ga prema ploči i fiksiraj malim vijkom.",
        "<strong>Hladnjak procesora.</strong> Skini zaštitnu foliju s baze hladnjaka, nanesi termalnu pastu ako nije već nanesena (zrno veličine graška) i pritegni vijke unakrsno. Kabl ventilatora ide na CPU_FAN.",
        "<strong>Kućište.</strong> Provjeri da su distanceri (standoffi) postavljeni samo za format tvoje ploče. Višak ispod ploče može napraviti kratak spoj.",
        "<strong>Ploča u kućište</strong> i vijci. Ne pritežu se do kraja snage, dovoljno je da čvrsto drže.",
        "<strong>Napajanje.</strong> Ventilator okreni prema otvoru za zrak ako ga kućište ima, i fiksiraj vijcima.",
        "<strong>Grafička.</strong> Skini zaštitne pločice slotova na kućištu, ubaci karticu u gornji PCIe x16 slot dok ne škljocne i fiksiraj vijcima.",
        "<strong>Kablovi.</strong> Pogledaj vodič o kablovima i priključcima.",
        "<strong>Prvo testiranje.</strong> Prije nego uredno složiš kablove i zatvoriš panel, uključi računar i provjeri da daje sliku."
      ]],
      ["warn", "Najčešće greške: zaboravljena plastična folija na hladnjaku, nepotpuno ubačen RAM i monitor spojen na ploču umjesto na grafičku."],
      ["tip", "Fotografiši ključne korake (npr. raspored kablova) telefonom. Ako nešto ne radi, lakše je vidjeti gdje je greška."]
    ]
  },
  {
    id: "g3", kategorija: "gradnja",
    naslov: "Kablovi i priključci: šta ide gdje",
    opis: "24-pin, EPS, PCIe, front panel, USB i ventilatori. Kako se ne zbuniti.",
    tagovi: ["kablovi", "24-pin", "eps", "pcie", "front panel", "usb", "argb", "12v-2x6"],
    povezano: ["g2", "c5", "p1"],
    alat: null,
    sadrzaj: [
      ["p", "Većina problema pri prvom paljenju su kablovi koji nisu do kraja ubačeni. Svi konektori imaju oblik koji dopušta samo jedan smjer, pa nikad ne treba tjerati silom."],
      ["h", "Napajanje"],
      ["ul", [
        "<strong>24-pin ATX</strong>: najširi konektor, napaja ploču. Ide uz desnu ivicu ploče.",
        "<strong>CPU 8-pin (EPS 4+4)</strong>: napaja procesor, gore lijevo na ploči. Neke ploče imaju dva.",
        "<strong>PCIe 6+2 pin ili 12V-2x6</strong>: napaja grafičku. Provjeri koji konektor tvoja kartica traži.",
        "<strong>SATA power</strong>: za SATA diskove i neka dodatna svjetla."
      ]],
      ["warn", "Kablovi modularnih napajanja nisu zamjenjivi između proizvođača, čak i kad se konektor uklapa. Koristi samo kablove isporučene s tim napajanjem. Kablovi za procesor (EPS) i grafičku (PCIe) izgledaju slično, ali nisu isti."],
      ["tip", "12V-2x6 (ranije 12VHPWR) konektor gurni do kraja dok ne sjedne i nemoj ga savijati odmah uz utikač. Nepotpun kontakt može uzrokovati pregrijavanje."],
      ["h", "Front panel i USB"],
      ["ul", [
        "<strong>F_PANEL</strong>: mali pojedinačni konektori za dugme za paljenje, reset i LED lampice. Raspored je u priručniku ploče. Kod LED lampica bitan je polaritet (+ i −), kod dugmadi nije.",
        "<strong>USB 3.0 header</strong> (širok plavi konektor), <strong>USB-C header</strong> i <strong>USB 2.0 header</strong> za priključke na kućištu.",
        "<strong>HD Audio</strong> za zvuk na kućištu."
      ]],
      ["h", "Ventilatori i osvjetljenje"],
      ["ul", [
        "Ventilator procesora ide na <code>CPU_FAN</code>, ostali na <code>CHA_FAN</code> ili <code>SYS_FAN</code>.",
        "<strong>ARGB (5 V, 3 pina)</strong> i <strong>RGB (12 V, 4 pina)</strong> su različiti i ne smiju se miješati. Pogrešan priključak može oštetiti LED trake."
      ]],
      ["tip", "Priručnik matične ploče je najbolji prijatelj. Svi nazivi pinova i položaji su označeni u njemu, a obično i na samoj ploči."]
    ]
  },
  {
    id: "g4", kategorija: "gradnja",
    naslov: "Prvo paljenje, BIOS i instalacija Windowsa",
    opis: "Šta provjeriti pri prvom paljenju, kako uključiti XMP/EXPO i instalirati sistem.",
    tagovi: ["bios", "xmp", "expo", "windows", "drajveri", "prvo paljenje", "post"],
    povezano: ["g2", "c3", "p1"],
    alat: null,
    sadrzaj: [
      ["ol", [
        "<strong>Provjeri osnovno:</strong> monitor je spojen na grafičku, prekidač napajanja je na I, svi kablovi su do kraja ubačeni.",
        "<strong>Upali računar.</strong> Prvo paljenje može trajati i nekoliko minuta (ploča prvi put „uči“ RAM). Nemoj paničiti ako slika kasni, naročito na novijim platformama.",
        "<strong>Uđi u BIOS</strong> pritiskom na <code>Del</code> ili <code>F2</code> odmah pri paljenju. Provjeri da vidi procesor, tačnu količinu RAM-a i SSD.",
        "<strong>Uključi XMP / EXPO profil</strong> za RAM. Bez toga memorija radi sporije nego što piše na kutiji. Naziv zavisi od proizvođača: XMP (Intel), EXPO (AMD), a neke ASUS ploče koriste i naziv DOCP.",
        "<strong>Provjeri temperature</strong> u BIOS-u u mirovanju. Ako je procesor neobično vruć odmah, provjeri hladnjak.",
        "<strong>Instaliraj Windows s USB-a.</strong> Pomoću Microsoftovog alata za pravljenje medija napravi USB na drugom računaru, pa pokreni računar s njega (boot meni je često <code>F12</code>, <code>F8</code> ili <code>Esc</code>).",
        "<strong>Drajveri:</strong> za grafičku s NVIDIA, AMD ili Intel sajta, chipset drajvere s AMD ili Intel sajta, a ostalo odradi Windows Update."
      ]],
      ["tip", "Ako je ploča starija, a procesor nov, može trebati ažuriranje BIOS-a da bi ga prepoznala. Mnoge ploče imaju BIOS Flashback koji to radi s USB-a čak i bez procesora."],
      ["warn", "Nikad ne prekidaj ažuriranje BIOS-a (ne gasi računar i ne vadi USB dok ne završi). Prekinuto ažuriranje može ostaviti ploču neupotrebljivom."]
    ]
  },

  // =====================================================
  //  ODABIR KOMPONENTI
  // =====================================================
  {
    id: "c1", kategorija: "odabir",
    naslov: "Kako odabrati procesor",
    opis: "Šta znače oznake (K, F, X3D), koliko jezgara ti treba i na šta paziti.",
    tagovi: ["procesor", "cpu", "intel", "amd", "ryzen", "core", "x3d", "jezgra", "socket"],
    povezano: ["h2", "h3", "h4"],
    alat: { stranica: "bottleneck", tekst: "Provjeri balans procesora i grafičke" },
    sadrzaj: [
      ["p", "Procesor (CPU) izvršava programe i „govori“ ostalim dijelovima šta da rade. Za većinu ljudi bitne su tri stvari: namjena, socket i budžet."],
      ["h", "Šta gledati"],
      ["ul", [
        "<strong>Snaga jednog jezgra</strong> je najvažnija za igre i svakodnevni rad.",
        "<strong>Broj jezgara</strong> je važniji za montažu videa, 3D, kompajliranje i rad s više programa istovremeno. Većina igara ne koristi desetine jezgara.",
        "<strong>Socket</strong> mora odgovarati matičnoj ploči. To je prva stvar koju treba provjeriti.",
        "<strong>Hladnjak u kutiji:</strong> neki procesori ga imaju, a jači najčešće nemaju pa ga kupuješ posebno."
      ]],
      ["h", "Šta znače oznake"],
      ["ul", [
        "<strong>Intel K</strong>: otključan za overclocking, obično bez hladnjaka u kutiji.",
        "<strong>Intel F</strong>: nema integrisanu grafiku, pa je grafička kartica obavezna.",
        "<strong>AMD X</strong>: viši takt. <strong>X3D</strong>: dodatna cache memorija, vrlo dobar za igre.",
        "<strong>AMD G</strong>: jača integrisana grafika, korisna ako nemaš grafičku."
      ]],
      ["tip", "Za gaming je obično pametnije više uložiti u grafičku nego u procesor. Procesor treba biti dovoljno jak da je ne koči, a ne najjači koji postoji."]
    ]
  },
  {
    id: "c2", kategorija: "odabir",
    naslov: "Kako odabrati grafičku karticu",
    opis: "Performanse, VRAM, rezolucija, upscaling, dužina i napajanje.",
    tagovi: ["grafička", "gpu", "vram", "nvidia", "amd", "intel arc", "dlss", "fsr", "rezolucija"],
    povezano: ["h5", "c5", "h4"],
    alat: { stranica: "fps", tekst: "Procijeni FPS za odabrane dijelove" },
    sadrzaj: [
      ["p", "Za igre je grafička (GPU) najvažniji dio. Za kancelariju i programiranje gotovo nije bitna, a za montažu i 3D zavisi od programa."],
      ["h", "Šta gledati"],
      ["ul", [
        "<strong>Rezolucija monitora</strong> određuje koliko snage trebaš. 1080p je najlakši, 1440p traži znatno više, a 4K najviše.",
        "<strong>VRAM</strong> je memorija same kartice. U novijim igrama 8 GB može biti na granici pri 1440p, pa je 12–16 GB sigurniji izbor za veće rezolucije i visoke teksture.",
        "<strong>Dužina kartice</strong> mora stati u kućište, a <strong>napajanje</strong> mora izdržati njenu potrošnju.",
        "<strong>Skaliranje slike (DLSS, FSR, XeSS)</strong> daje više FPS-a uz malo gubitka kvaliteta i produžava vijek kartice."
      ]],
      ["h", "NVIDIA, AMD ili Intel?"],
      ["p", "Sva tri proizvođača prave dobre kartice. Uopšteno, NVIDIA ima prednost u ray tracingu i DLSS-u, AMD često nudi više FPS-a za novac u klasičnom prikazu, a Intel Arc je povoljan, ali više zavisi od drajvera. Najbolje je uporediti nezavisne testove tačno tih modela u igrama koje igraš."],
      ["warn", "Veći VRAM ne znači automatski jaču karticu. Kartica sa 16 GB može biti slabija od one s 12 GB. Gledaj performanse, ne samo memoriju."]
    ]
  },
  {
    id: "c3", kategorija: "odabir",
    naslov: "RAM: koliko ti treba i DDR4 ili DDR5",
    opis: "Kapacitet, dual-channel, brzina i zašto RAM mora odgovarati ploči.",
    tagovi: ["ram", "memorija", "ddr4", "ddr5", "dual channel", "xmp", "expo", "kapacitet"],
    povezano: ["g4", "h3", "c6"],
    alat: { stranica: "kompatibilnost", tekst: "Provjeri odgovara li RAM ploči" },
    sadrzaj: [
      ["h", "Koliko RAM-a"],
      ["ul", [
        "<strong>16 GB</strong>: dovoljno za kancelariju i većinu igara.",
        "<strong>32 GB</strong>: komotno za gaming uz otvorene programe, dobar izbor za programiranje i montažu.",
        "<strong>64 GB i više</strong>: teška montaža, 3D, virtualne mašine."
      ]],
      ["h", "DDR4 ili DDR5"],
      ["p", "To su različiti standardi s različitim slotovima, pa se ne mogu miješati. Tip RAM-a određuje matična ploča. Nove platforme (AMD AM5 i Intel LGA1851) podržavaju samo DDR5, dok Intel LGA1700 ima ploče i za DDR4 i za DDR5, što treba pažljivo provjeriti pri kupovini."],
      ["h", "Dual-channel"],
      ["p", "Dva modula rade zajedno i daju više propusnosti. Zato su 2 × 16 GB obično bolji izbor od jednog modula od 32 GB, jer jedan modul može primjetno usporiti igre."],
      ["h", "Brzina"],
      ["p", "Brži RAM pomaže, ali razlika iznad uobičajenih brzina (npr. oko 6000 MT/s za DDR5) u igrama je mala. Važnije je da uključiš <strong>XMP / EXPO</strong> u BIOS-u, inače RAM radi sporije nego što piše na kutiji."],
      ["tip", "Provjeri maksimalni kapacitet koji ploča podržava. Neke manje ploče imaju granicu od 64 GB."]
    ]
  },
  {
    id: "c4", kategorija: "odabir",
    naslov: "SSD i skladištenje: NVMe, SATA ili HDD",
    opis: "Koji disk, koliko kapaciteta i da li se isplati plaćati najbrži.",
    tagovi: ["ssd", "nvme", "sata", "hdd", "m.2", "disk", "kapacitet", "pcie"],
    povezano: ["p5", "g2"],
    alat: null,
    sadrzaj: [
      ["ul", [
        "<strong>NVMe SSD (M.2)</strong>: najbrži i najpraktičniji, ide direktno na ploču bez kablova. Standardni izbor.",
        "<strong>SATA SSD</strong>: sporiji, ali i dalje daleko brži od HDD-a. Dobar za dodatni prostor.",
        "<strong>HDD</strong>: jeftin po gigabajtu, ali spor. Ima smisla samo za arhivu fotografija, filmova i sigurnosnih kopija."
      ]],
      ["h", "Koliki kapacitet"],
      ["p", "500 GB je tijesno, jer Windows i nekoliko savremenih igara (često 50–150 GB svaka) brzo popune prostor. 1 TB je dobar početni izbor, a 2 TB ima smisla za mnogo igara ili montažu."],
      ["h", "Isplati li se najbrži"],
      ["p", "NVMe diskovi se razlikuju po brzini (PCIe 3.0, 4.0, 5.0). Za igre i svakodnevni rad razlika između 4.0 i 5.0 jedva je primjetna, pa ne treba plaćati premiju za najbrži disk."],
      ["tip", "Operativni sistem uvijek stavi na SSD. To je najveća pojedinačna nadogradnja za osjećaj brzine računara. Drži bar 10–20% diska slobodno."],
      ["warn", "Provjeri ima li ploča dovoljno M.2 slotova prije nego kupiš više NVMe diskova."]
    ]
  },
  {
    id: "c5", kategorija: "odabir",
    naslov: "Napajanje: koliko vati i šta znači 80+",
    opis: "Kako izračunati potrebnu snagu, šta znače Bronze/Gold i zašto ne štedjeti.",
    tagovi: ["napajanje", "psu", "wattage", "80+", "bronze", "gold", "snaga", "rezerva"],
    povezano: ["g3", "c2", "p3"],
    alat: { stranica: "kompatibilnost", tekst: "Provjeri je li napajanje dovoljno" },
    sadrzaj: [
      ["h", "Koliko vati"],
      ["p", "Saberi potrošnju procesora i grafičke, dodaj oko 75 W za ploču, RAM, SSD i ventilatore, pa dodaj oko 30% rezerve. Primjer: procesor 65 W + grafička 180 W + 75 W = 320 W, a s rezervom oko 416 W. U praksi to znači da je 550 W ili 650 W dobar izbor. Rezerva štiti od vršnih potrošnji i produžava vijek napajanja."],
      ["h", "Šta znači 80+"],
      ["p", "Oznake Bronze, Silver, Gold, Platinum i Titanium govore o <strong>efikasnosti</strong>, odnosno koliko energije se gubi u toplotu. One nisu direktna mjera kvaliteta. Gold je obično dobar odnos cijene i efikasnosti."],
      ["h", "Na šta još paziti"],
      ["ul", [
        "<strong>Poznat proizvođač i garancija</strong> (često 5–10 godina kod boljih modela).",
        "<strong>Konektori</strong> koje traži tvoja grafička (8-pin ili 12V-2x6).",
        "<strong>Modularni kablovi</strong> olakšavaju sređivanje kablova, ali nisu obavezni."
      ]],
      ["warn", "Ne štedi na napajanju. Loše napajanje može da se ugasi pod opterećenjem, a u najgorem slučaju povuče sa sobom i druge dijelove."]
    ]
  },
  {
    id: "c6", kategorija: "odabir",
    naslov: "Matična ploča i kućište",
    opis: "Čipsetovi, formati ploča i na šta paziti da sve stane.",
    tagovi: ["matična ploča", "kućište", "atx", "matx", "čipset", "format", "m.2", "wifi"],
    povezano: ["h3", "c3", "h6"],
    alat: { stranica: "kompatibilnost", tekst: "Provjeri staje li sve u kućište" },
    sadrzaj: [
      ["h", "Matična ploča"],
      ["p", "Ploča povezuje sve dijelove. Čipset (npr. B650, B760, Z790, X870) određuje funkcije: overclocking, broj M.2 slotova, brzinu USB-a i PCIe. Za većinu korisnika dovoljna je B-serija, a skuplje ploče trebaju samo ako ti stvarno trebaju dodatne mogućnosti."],
      ["ul", [
        "<strong>ATX</strong>: najviše slotova i priključaka.",
        "<strong>mATX</strong>: manja i jeftinija, ali s manje slotova.",
        "<strong>Mini-ITX</strong>: najmanja, skuplja i zahtjevnija za ugradnju.",
        "Provjeri <strong>socket</strong>, <strong>tip RAM-a</strong> i ima li ploča Wi-Fi ako nemaš kablovsku mrežu."
      ]],
      ["h", "Kućište"],
      ["ul", [
        "Podržani <strong>formati ploče</strong>.",
        "<strong>Najveća dužina grafičke</strong> i <strong>najviša visina hladnjaka</strong>.",
        "Podrška za <strong>radijator</strong> ako uzimaš vodeno hlađenje.",
        "<strong>Protok zraka</strong> (mesh prednja strana) naspram <strong>tišine</strong> (zvučna izolacija). Obično je potreban kompromis."
      ]],
      ["warn", "Najčešća greška pri kupovini: grafička ili hladnjak ne staju u kućište. Uvijek uporedi njihove mjere s dozvoljenim granicama."]
    ]
  },

  // =====================================================
  //  RAZUMIJEVANJE HARDVERA
  // =====================================================
  {
    id: "h1", kategorija: "hardver",
    naslov: "Šta radi koji dio računara",
    opis: "Svaki dio objašnjen jednostavno, uz poređenje s radnim stolom.",
    tagovi: ["osnove", "dijelovi", "cpu", "gpu", "ram", "ssd", "matična ploča", "napajanje", "početnik"],
    povezano: ["c1", "c2", "h2"],
    alat: null,
    sadrzaj: [
      ["p", "Zamisli računar kao radni prostor. To pomaže da shvatiš zašto je svaki dio važan."],
      ["ul", [
        "<strong>Procesor (CPU)</strong> je mozak. Izvršava instrukcije i upravlja ostalim dijelovima.",
        "<strong>Grafička (GPU)</strong> crta sliku, posebno u igrama i videu. Ima vlastitu memoriju (VRAM).",
        "<strong>RAM</strong> je radni sto. Što je veći, to više stvari možeš imati otvoreno istovremeno. Kad se računar ugasi, RAM se briše.",
        "<strong>SSD</strong> je ormar u kojem čuvaš sve trajno: Windows, programe, igre i fajlove. Brži SSD znači brže paljenje i učitavanje.",
        "<strong>Matična ploča</strong> povezuje sve i određuje šta je s čim kompatibilno.",
        "<strong>Napajanje (PSU)</strong> pretvara struju iz utičnice u napone koje dijelovi trebaju.",
        "<strong>Hladnjak i ventilatori</strong> odvode toplotu da dijelovi ne bi usporili ili se oštetili.",
        "<strong>Kućište</strong> drži sve na okupu i usmjerava protok zraka."
      ]],
      ["tip", "Računar je onoliko brz koliko je spor njegov najslabiji dio za tvoj posao. Zato je cilj uravnotežen sklop, a ne najskuplji pojedinačni dio."]
    ]
  },
  {
    id: "h2", kategorija: "hardver",
    naslov: "Takt, jezgra, niti i TDP: šta znače brojevi",
    opis: "Pojmovi iz specifikacija procesora objašnjeni bez žargona.",
    tagovi: ["takt", "ghz", "jezgra", "niti", "tdp", "cache", "boost", "specifikacije"],
    povezano: ["c1", "c5", "h6"],
    alat: null,
    sadrzaj: [
      ["ul", [
        "<strong>Jezgro</strong>: samostalna jedinica koja izvršava poslove. Više jezgara znači više istovremenih poslova.",
        "<strong>Nit (thread)</strong>: tehnologija (SMT, Hyper-Threading) koja omogućava jednom jezgru da obrađuje dva toka posla. Pomaže u zahtjevnim programima.",
        "<strong>Takt (GHz)</strong>: koliko brzo jezgro radi. Nije jedini faktor, jer novije arhitekture rade više po taktu. Zato se taktovi različitih generacija ne mogu direktno poređiti.",
        "<strong>Cache</strong>: vrlo brza memorija unutar procesora. Veći cache posebno pomaže u igrama (zato su X3D modeli tako dobri).",
        "<strong>Boost</strong>: procesor kratkotrajno radi na višem taktu kad ima prostora u temperaturi i potrošnji."
      ]],
      ["h", "TDP nije potrošnja"],
      ["p", "TDP (u vatima) je okvirna količina toplote koju hladnjak treba odvesti, a ne tačna potrošnja struje. Pod opterećenjem moderni procesori mogu kratko trošiti i više. Zato alati u ovoj aplikaciji koriste TDP kao procjenu i dodaju rezervu kod napajanja."],
      ["tip", "Ne upoređuj procesore samo po GHz ili broju jezgara. Najbolje je gledati nezavisne testove u onome što stvarno radiš."]
    ]
  },
  {
    id: "h3", kategorija: "hardver",
    naslov: "Socketi i platforme: šta je s čim kompatibilno",
    opis: "AM4, AM5, LGA1700, LGA1851 i zašto procesor i ploča moraju odgovarati.",
    tagovi: ["socket", "platforma", "am4", "am5", "lga1700", "lga1851", "čipset", "ddr4", "ddr5", "bios"],
    povezano: ["c1", "c3", "c6"],
    alat: { stranica: "kompatibilnost", tekst: "Provjeri socket i RAM" },
    sadrzaj: [
      ["p", "Socket je fizičko ležište procesora na ploči. Procesor i ploča moraju imati isti socket, inače se ne mogu čak ni ugraditi. Uz socket dolazi i tip RAM-a."],
      ["ul", [
        "<strong>AM4</strong> (AMD): starija, povoljna platforma s DDR4 RAM-om. Odlični završni procesori (npr. Ryzen 5 5600, 5700X3D), ali nema novih generacija.",
        "<strong>AM5</strong> (AMD): aktuelna platforma, samo DDR5. Najviše prostora za nadogradnju.",
        "<strong>LGA1700</strong> (Intel, 12. do 14. generacija): ploče su DDR4 ili DDR5, pa pažljivo provjeri koju kupuješ. Platforma je završena.",
        "<strong>LGA1851</strong> (Intel Core Ultra 200S): samo DDR5."
      ]],
      ["h", "Čipset"],
      ["p", "Čipset (npr. B650, Z790) je dio ploče koji određuje funkcije. Svaki socket ima više čipseta, od jeftinijih do skupljih."],
      ["warn", "Starija ploča može trebati ažuriranje BIOS-a da bi prepoznala noviji procesor istog socketa. Provjeri listu podržanih procesora na sajtu proizvođača ploče prije kupovine."],
      ["tip", "Platforma s dužom podrškom daje više mogućnosti za jeftinu nadogradnju kasnije. Zato „Ocjena sklopa“ posebno gleda potencijal nadogradnje."]
    ]
  },
  {
    id: "h4", kategorija: "hardver",
    naslov: "Bottleneck bez mitova",
    opis: "Šta je zapravo „usko grlo“, kada je problem, a kada ne.",
    tagovi: ["bottleneck", "usko grlo", "cpu", "gpu", "balans", "usage"],
    povezano: ["c1", "c2", "h5"],
    alat: { stranica: "bottleneck", tekst: "Otvori bottleneck kalkulator" },
    sadrzaj: [
      ["p", "Bottleneck znači da jedan dio ograničava performanse ostalih. U svakom sklopu <em>nešto</em> uvijek ograničava, jer ne postoji savršeno izjednačen računar. Cilj nije izbjeći ograničenje, nego da to ograničenje bude dio koji želiš."],
      ["h", "Šta je poželjno"],
      ["p", "U igrama je poželjno da <strong>grafička bude ta koja ograničava</strong>. To znači da procesor ima rezerve, a grafička radi punim kapacitetom. Kad u igri grafička ima visoko iskorištenje (oko 95–99%), sklop radi kako treba."],
      ["h", "Šta utiče na to"],
      ["ul", [
        "<strong>Rezolucija:</strong> što je veća, grafička više radi, a procesor manje.",
        "<strong>Visok FPS (esport):</strong> procesor dolazi do izražaja.",
        "<strong>Vrsta igre:</strong> strategije i simulacije više opterećuju procesor.",
        "<strong>Postavke grafike:</strong> više postavke opterećuju grafičku."
      ]],
      ["warn", "Brojevi koje daje bilo koji kalkulator su procjena. Stvarni rezultat zavisi od igre, postavki, RAM-a i drajvera."],
      ["tip", "Ako već imaš sklop, spusti postavke koje opterećuju procesor ili podigni rezoluciju. To obično izjednači stvari bez trošenja novca."]
    ]
  },
  {
    id: "h5", kategorija: "hardver",
    naslov: "FPS, rezolucija i osvježavanje monitora",
    opis: "Šta znači 60, 144 i 240 FPS i zašto je monitor jednako bitan kao grafička.",
    tagovi: ["fps", "hz", "rezolucija", "1080p", "1440p", "4k", "monitor", "freesync", "g-sync", "1% lows"],
    povezano: ["c2", "h4", "p4"],
    alat: { stranica: "fps", tekst: "Procijeni FPS po igri" },
    sadrzaj: [
      ["ul", [
        "<strong>FPS</strong> je broj sličica u sekundi. 30 je granično, 60 je glatko, 144 i više je vrlo fluidno, naročito u brzim igrama.",
        "<strong>Hz</strong> je koliko puta monitor osvježi sliku u sekundi. Monitor od 60 Hz ne može prikazati više od 60 FPS-a, koliko god jak računar imao.",
        "<strong>Rezolucija</strong>: 1080p (1920×1080), 1440p i 4K (3840×2160). 4K ima četiri puta više piksela od 1080p, pa traži mnogo jaču grafičku."
      ]],
      ["h", "Prosječan FPS nije sve"],
      ["p", "Bitni su i <strong>1% lows</strong>, odnosno najslabiji trenuci. Ako prosjek izgleda dobro, a ima zastoja, glavni problem su upravo oni. Dosljednost sličica (frame time) često znači više od prosječnog FPS-a."],
      ["h", "FreeSync i G-Sync"],
      ["p", "Tehnologije promjenjivog osvježavanja usklađuju monitor s grafičkom i uklanjaju cijepanje slike bez dodatnog kašnjenja kakvo daje klasični V-Sync."],
      ["tip", "Prije kupovine jake grafičke provjeri monitor. Kupovina kartice za 144 FPS uz monitor od 60 Hz je bačen novac."]
    ]
  },
  {
    id: "h6", kategorija: "hardver",
    naslov: "Hlađenje i protok zraka",
    opis: "Zračni hladnjak ili vodeno hlađenje, kako postaviti ventilatore i koje su temperature normalne.",
    tagovi: ["hlađenje", "hladnjak", "aio", "vodeno", "ventilatori", "airflow", "temperatura", "termalna pasta"],
    povezano: ["g2", "c6", "p2"],
    alat: { stranica: "kompatibilnost", tekst: "Provjeri hladnjak i kućište" },
    sadrzaj: [
      ["h", "Zrak ili voda"],
      ["ul", [
        "<strong>Zračni hladnjak (tower)</strong>: jednostavan, pouzdan i povoljan. Kvalitetan dual-tower hladnjak može parirati osnovnom AIO-u.",
        "<strong>AIO (vodeno hlađenje)</strong>: bolji za vrlo jake procesore i čist izgled, ali skuplji, s pumpom koja može otkazati, a treba mu podržan radijator u kućištu."
      ]],
      ["h", "Protok zraka u kućištu"],
      ["p", "Osnovna ideja: hladan zrak ulazi sprijeda (i odozdo), topao izlazi otpozadi i odozgo. Malo više usisa nego izduva (pozitivan pritisak) smanjuje prašinu jer zrak izlazi kroz pukotine, a ne ulazi kroz njih. Filteri na usisu se čiste povremeno."],
      ["h", "Koje su temperature normalne"],
      ["p", "Zavisi od modela, ali okvirno: procesor u mirovanju 30–50 °C, pod opterećenjem često 65–90 °C, a oko 95 °C i više počinje smanjivanje takta (throttling). Grafička pod opterećenjem je najčešće 60–85 °C. Pogledaj specifikaciju tvog modela."],
      ["tip", "Nova termalna pasta rijetko treba ako je ugradnja bila dobra. Mnogo češći uzrok vrućine je zaboravljena folija na hladnjaku ili slab pritisak."]
    ]
  },

  // =====================================================
  //  RJEŠAVANJE PROBLEMA
  // =====================================================
  {
    id: "p1", kategorija: "problemi",
    naslov: "Računar se ne pali ili nema slike",
    opis: "Provjera korak po korak: od napajanja i kablova do RAM-a i grafičke.",
    tagovi: ["ne pali", "nema slike", "post", "crn ekran", "ram", "clear cmos", "debug led", "kablovi"],
    povezano: ["g3", "g4", "c5"],
    alat: null,
    sadrzaj: [
      ["h", "Ništa se ne događa (nema ventilatora ni svjetla)"],
      ["ol", [
        "Provjeri prekidač napajanja (I) i kabl u utičnici. Probaj drugu utičnicu.",
        "Provjeri da su <strong>24-pin</strong> i <strong>CPU 8-pin</strong> kablovi gurnuti do kraja.",
        "Provjeri priključak dugmeta za paljenje (PWR_SW). Ako sumnjaš na dugme, kratko dodirni oba pina odvijačem.",
        "Ukloni sve nepotrebno i probaj samo s procesorom, jednim modulom RAM-a i grafičkom.",
        "Provjeri da ispod ploče nema viška distancera koji može praviti kratak spoj."
      ]],
      ["h", "Ventilatori se vrte, ali nema slike"],
      ["ol", [
        "Monitor mora biti spojen na <strong>grafičku</strong>, ne na ploču. Provjeri i izvor signala na monitoru.",
        "Izvadi i ponovo ubaci <strong>RAM</strong> (pritisni dok ne škljocne). Probaj jedan modul u drugom slotu.",
        "Ponovo ubaci grafičku i provjeri da je spojeno dodatno napajanje.",
        "Pogledaj <strong>debug LED</strong> lampice na ploči (CPU, DRAM, VGA, BOOT). Ona koja ostane upaljena pokazuje na krivca.",
        "Probaj <strong>Clear CMOS</strong> (jumper ili vađenje baterije na nekoliko minuta).",
        "Pri prvom paljenju sačekaj nekoliko minuta jer ploča uči RAM.",
        "Uz lampu provjeri ima li savijenih pinova u socketu ploče (LGA/AM5) ili na procesoru (AM4)."
      ]],
      ["tip", "Ako ništa ne pomogne, dio je vjerovatno neispravan. Nastavi s testiranjem na dijelovima poznatim kao ispravni ili se obrati prodavnici zbog garancije."],
      ["warn", "Nikad ne otvaraj kućište napajanja. Unutra ostaje opasan napon i kada je isključeno."]
    ]
  },
  {
    id: "p2", kategorija: "problemi",
    naslov: "Previsoke temperature i bučan računar",
    opis: "Kako prepoznati throttling i šta uraditi da računar bude hladniji i tiši.",
    tagovi: ["temperatura", "vruć", "buka", "bučan", "throttling", "ventilatori", "prašina", "fan curve"],
    povezano: ["h6", "g2", "p4"],
    alat: null,
    sadrzaj: [
      ["p", "Najprije izmjeri temperature u programu poput HWiNFO ili HWMonitor, dok računar radi pod opterećenjem. Throttling prepoznaješ po tome što FPS padne kad temperatura dosegne oko 95 °C ili više."],
      ["ol", [
        "Provjeri da se svi ventilatori vrte i da kablovi ne smetaju lopaticama.",
        "Provjeri da je <strong>hladnjak procesora čvrsto montiran</strong> i da je skinuta zaštitna folija s baze. To je najčešći uzrok.",
        "Očisti prašinu (komprimirani zrak ili mekani kist, a ventilatore pridržavaj prstom da se ne vrte prebrzo).",
        "Provjeri smjer ventilatora i protok zraka: usis sprijeda, izduv otpozadi i odozgo.",
        "U BIOS-u ili programu za ventilatore podesi <strong>krivulju ventilatora</strong> da brže reagira na temperaturu.",
        "Uključi uravnoteženi način napajanja u Windowsu. Najjači način može nepotrebno dizati temperaturu."
      ]],
      ["h", "Buka"],
      ["ul", [
        "Stalno glasni ventilatori znače da je temperatura visoka ili je krivulja preoštra.",
        "<strong>Coil whine</strong> (piskutav zvuk iz grafičke ili napajanja) nije kvar, iako je neugodan.",
        "Kloparanje obično dolazi od loše pričvršćenog kabla ili vijka, a vibracije od HDD-a ili slabo učvršćenog ventilatora."
      ]],
      ["tip", "Ako je računar i dalje vruć uz sve ispravno, uzmi snažniji hladnjak ili kućište s boljim protokom zraka."]
    ]
  },
  {
    id: "p3", kategorija: "problemi",
    naslov: "Plavi ekran (BSOD) i nasumična rušenja",
    opis: "Kako suziti uzrok: drajveri, RAM, temperature ili napajanje.",
    tagovi: ["bsod", "plavi ekran", "crash", "rušenje", "memtest", "drajver", "restart", "stabilnost"],
    povezano: ["c3", "c5", "p2"],
    alat: null,
    sadrzaj: [
      ["p", "Prva stvar: <strong>zapiši kod greške</strong> s plavog ekrana (npr. MEMORY_MANAGEMENT). On često upućuje na vrstu problema. Zatim primijeti kada se događa: samo u igri, uvijek na isti način ili nasumično."],
      ["ol", [
        "Ažuriraj Windows i BIOS, pa očisti i ponovo instaliraj <strong>drajver grafičke</strong>.",
        "Ako koristiš overclock, vrati sve na zadano. Ako je uključen XMP/EXPO, privremeno ga isključi. Ako rušenja nestanu, RAM profil je nestabilan.",
        "Testiraj RAM programom <strong>MemTest86</strong> s USB-a, kroz nekoliko prolaza. Svaka greška je problem.",
        "Provjeri temperature pod opterećenjem.",
        "Provjeri zdravlje diska programom poput CrystalDiskInfo.",
        "Pokreni <code>sfc /scannow</code> u komandnoj liniji (kao administrator) da popraviš oštećene sistemske fajlove.",
        "Ako se računar ruši tek kad se grafička optereti, sumnjaj na <strong>napajanje</strong> koje ne daje dovoljno."
      ]],
      ["tip", "Mijenjaj jednu stvar po jednu i testiraj. Ako promijeniš više stvari odjednom, nećeš znati šta je pomoglo."]
    ]
  },
  {
    id: "p4", kategorija: "problemi",
    naslov: "Nizak FPS i zastoji u igrama",
    opis: "Zašto igre rade slabije nego što očekuješ i kako pronaći pravi razlog.",
    tagovi: ["fps", "lag", "zastoji", "stutter", "igre", "performanse", "gpu usage", "xmp"],
    povezano: ["h4", "h5", "p2"],
    alat: { stranica: "fps", tekst: "Uporedi s procjenom FPS-a" },
    sadrzaj: [
      ["ol", [
        "<strong>Monitor mora biti spojen na grafičku</strong>, ne na ploču. Ovo je jedna od najčešćih grešaka.",
        "Ažuriraj drajver grafičke.",
        "Provjeri da je uključen <strong>XMP / EXPO</strong> i da RAM radi u dual-channelu (dva modula).",
        "Prati iskorištenje u igri (npr. u Task Manageru ili MSI Afterburneru). Ako je <strong>grafička na 95–99%</strong>, ona ograničava: spusti postavke ili uključi DLSS/FSR. Ako je grafička niska, a jedno jezgro procesora visoko, procesor ograničava.",
        "Provjeri temperature i throttling.",
        "Zatvori programe u pozadini (preglednik s mnogo tabova, snimanje, ažuriranja).",
        "Ako ti je VRAM pun, spusti kvalitet tekstura.",
        "Instaliraj igre na SSD, ne na HDD. Spor disk uzrokuje zastoje pri učitavanju svijeta.",
        "Uključi FreeSync ili G-Sync i ograniči FPS na vrijednost koju monitor može prikazati."
      ]],
      ["tip", "Procijeni šta je realno očekivati: u alatu „FPS procjena“ možeš uporediti svoje dijelove s okvirnim brojevima za različite igre i rezolucije."]
    ]
  },
  {
    id: "p5", kategorija: "problemi",
    naslov: "Računar je spor: šta provjeriti i šta nadograditi",
    opis: "Od Task Managera do SSD-a. Kako naći uzrok prije nego potrošiš novac.",
    tagovi: ["spor", "sporo", "task manager", "startup", "ssd", "nadogradnja", "disk 100%", "malware"],
    povezano: ["c4", "c3", "p2"],
    alat: { stranica: "ocjena", tekst: "Ocijeni svoj sklop i dobij savjete" },
    sadrzaj: [
      ["p", "Prije nego išta kupiš, otkrij šta stvarno usporava računar. Otvori <strong>Task Manager</strong> (<code>Ctrl+Shift+Esc</code>) i pogledaj šta troši procesor, RAM i disk."],
      ["ol", [
        "<strong>Programi pri pokretanju:</strong> u kartici Startup isključi sve što ne treba.",
        "<strong>Disk na 100%</strong> ili skoro pun: oslobodi prostor. Operativni sistem treba bar 10–20% slobodnog mjesta.",
        "<strong>HDD kao sistemski disk</strong> je najčešći uzrok sporosti. Prelazak na SSD je najveća pojedinačna nadogradnja.",
        "Provjeri zdravlje diska (CrystalDiskInfo).",
        "Pokreni potpuno skeniranje u <strong>Windows Security</strong> za zlonamjerni softver.",
        "Ako je <strong>RAM stalno iznad 85%</strong>, više RAM-a će pomoći.",
        "Provjeri temperature. Pregrijan procesor usporava rad (throttling).",
        "Ako ništa ne pomogne, čista instalacija Windowsa (uz sigurnosnu kopiju fajlova) često riješi nagomilane probleme."
      ]],
      ["tip", "Ako računar ima 8 GB RAM-a i HDD, dva najjeftinija koraka su SSD i 16 GB RAM-a. To je obično isplativije od novog procesora."]
    ]
  }
];

// ======================================================
//  POMOĆNE FUNKCIJE
// ======================================================

// Mala slova bez dijakritika, da „kuciste" nađe „kućište" i „djelovi" ne zbunjuje pretragu
function normalizujVodic(t) {
  return String(t)
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function ocistiOznake(t) {
  return t.replace(/<[^>]+>/g, "");
}

function tekstVodica(g) {
  const dijelovi = [g.naslov, g.opis, ...(g.tagovi || [])];
  for (const [vrsta, sadrzaj] of g.sadrzaj) {
    dijelovi.push(...(Array.isArray(sadrzaj) ? sadrzaj : [sadrzaj]));
  }
  return normalizujVodic(ocistiOznake(dijelovi.join(" ")));
}

function minutaCitanja(g) {
  const rijeci = tekstVodica(g).split(/\s+/).length;
  return Math.max(1, Math.ceil(rijeci / 160));
}

function nadjiVodic(id) {
  return VODICI.find(g => g.id === id) || null;
}

function nadjiKategoriju(id) {
  return VODIC_KATEGORIJE.find(k => k.id === id) || null;
}

// Pretraga: svaka riječ iz upita mora biti POČETAK neke riječi u vodiču
// ("ram" nalazi "RAM" i "ramovi", ali ne i "program"; "hladnjak" nalazi "hladnjaka").
// Naslov i tagovi daju veći prioritet pri sortiranju.
const vodicTokeni = t => normalizujVodic(t).split(/[^a-z0-9]+/).filter(Boolean);
const imaPocetak = (tokeni, r) => tokeni.some(t => t.startsWith(r));

function pretraziVodice(upit, kategorija = "sve") {
  const rijeci = vodicTokeni(upit || "");
  const rezultati = [];

  for (const g of VODICI) {
    if (kategorija !== "sve" && g.kategorija !== kategorija) continue;
    if (!rijeci.length) { rezultati.push({ g, bod: 0 }); continue; }

    if (!rijeci.every(r => imaPocetak(vodicTokeni(tekstVodica(g)), r))) continue;

    const naslov = vodicTokeni(g.naslov);
    const tagovi = vodicTokeni((g.tagovi || []).join(" "));
    const bod = rijeci.reduce((z, r) => z + (imaPocetak(naslov, r) ? 3 : 0) + (imaPocetak(tagovi, r) ? 2 : 0), 0);
    rezultati.push({ g, bod });
  }

  return rijeci.length
    ? rezultati.sort((a, b) => b.bod - a.bod).map(r => r.g)
    : rezultati.map(r => r.g);
}

// Vodiči u istoj kategoriji, redom: za dugmad "prethodni / sljedeći"
function susjedniVodici(g) {
  const u = VODICI.filter(x => x.kategorija === g.kategorija);
  const i = u.findIndex(x => x.id === g.id);
  return { prethodni: u[i - 1] || null, sljedeci: u[i + 1] || null };
}

// HTML tijela članka iz blokova
function vodicHtml(g) {
  return g.sadrzaj.map(([vrsta, s]) => {
    switch (vrsta) {
      case "h":    return `<h3>${s}</h3>`;
      case "p":    return `<p>${s}</p>`;
      case "ul":   return `<ul>${s.map(x => `<li>${x}</li>`).join("")}</ul>`;
      case "ol":   return `<ol>${s.map(x => `<li>${x}</li>`).join("")}</ol>`;
      case "tip":  return `<div class="vodic-tip"><span>💡</span><div>${s}</div></div>`;
      case "warn": return `<div class="vodic-upozorenje"><span>⚠️</span><div>${s}</div></div>`;
      default:     return "";
    }
  }).join("\n");
}