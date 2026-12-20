const procesori = [
  // ---- Intel, socket LGA1700 ----
  { id: "cpu1",  naziv: "Intel Core i3-12100F",      brend: "Intel", socket: "LGA1700", tdp: 58,  cijena: 100, snaga: 3.0,  ukljucenHladnjak: true  },
  { id: "cpu2",  naziv: "Intel Core i5-12400F",      brend: "Intel", socket: "LGA1700", tdp: 65,  cijena: 160, snaga: 4.5,  ukljucenHladnjak: true  },
  { id: "cpu3",  naziv: "Intel Core i5-13400F",      brend: "Intel", socket: "LGA1700", tdp: 65,  cijena: 190, snaga: 5.0,  ukljucenHladnjak: true  },
  { id: "cpu4",  naziv: "Intel Core i5-14600K",      brend: "Intel", socket: "LGA1700", tdp: 125, cijena: 280, snaga: 7.0,  ukljucenHladnjak: false },
  { id: "cpu5",  naziv: "Intel Core i7-13700K",      brend: "Intel", socket: "LGA1700", tdp: 125, cijena: 380, snaga: 7.5,  ukljucenHladnjak: false },
  { id: "cpu6",  naziv: "Intel Core i7-14700K",      brend: "Intel", socket: "LGA1700", tdp: 125, cijena: 400, snaga: 8.5,  ukljucenHladnjak: false },

  // ---- Intel, socket LGA1851 (Core Ultra 200S) ----
  { id: "cpu7",  naziv: "Intel Core Ultra 5 245K",   brend: "Intel", socket: "LGA1851", tdp: 125, cijena: 330, snaga: 7.0,  ukljucenHladnjak: false },
  { id: "cpu8",  naziv: "Intel Core Ultra 7 265K",   brend: "Intel", socket: "LGA1851", tdp: 125, cijena: 400, snaga: 8.5,  ukljucenHladnjak: false },
  { id: "cpu9",  naziv: "Intel Core Ultra 9 285K",   brend: "Intel", socket: "LGA1851", tdp: 125, cijena: 600, snaga: 9.5,  ukljucenHladnjak: false },

  // ---- AMD, socket AM4 ----
  { id: "cpu10", naziv: "AMD Ryzen 5 5600",          brend: "AMD",   socket: "AM4",     tdp: 65,  cijena: 120, snaga: 4.5,  ukljucenHladnjak: true  },
  { id: "cpu11", naziv: "AMD Ryzen 7 5700X3D",       brend: "AMD",   socket: "AM4",     tdp: 105, cijena: 220, snaga: 6.5,  ukljucenHladnjak: false },

  // ---- AMD, socket AM5 ----
  { id: "cpu12", naziv: "AMD Ryzen 5 7600",          brend: "AMD",   socket: "AM5",     tdp: 65,  cijena: 190, cijenaKM: 472.22, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/69330/amd-ryzen-5-7600-am5-box", snaga: 5.5,  ukljucenHladnjak: true  },
  { id: "cpu13", naziv: "AMD Ryzen 5 9600X",         brend: "AMD",   socket: "AM5",     tdp: 65,  cijena: 250, snaga: 6.5,  ukljucenHladnjak: false },
  { id: "cpu14", naziv: "AMD Ryzen 7 7700X",         brend: "AMD",   socket: "AM5",     tdp: 105, cijena: 300, snaga: 7.0,  ukljucenHladnjak: false },
  { id: "cpu15", naziv: "AMD Ryzen 7 9700X",         brend: "AMD",   socket: "AM5",     tdp: 65,  cijena: 330, snaga: 7.5,  ukljucenHladnjak: false },
  { id: "cpu16", naziv: "AMD Ryzen 7 7800X3D",       brend: "AMD",   socket: "AM5",     tdp: 120, cijena: 380, snaga: 9.0,  ukljucenHladnjak: false },
  { id: "cpu17", naziv: "AMD Ryzen 7 9800X3D",       brend: "AMD",   socket: "AM5",     tdp: 120, cijena: 480, snaga: 9.5,  ukljucenHladnjak: false },
  { id: "cpu18", naziv: "AMD Ryzen 9 9950X",         brend: "AMD",   socket: "AM5",     tdp: 170, cijena: 600, snaga: 10.0, ukljucenHladnjak: false }
];

const maticnePloce = [
  // ---- LGA1700 ----
  { id: "mb1",  naziv: "ASUS PRIME B660M-A (DDR4)",    socket: "LGA1700", ramTip: "DDR4", format: "mATX", maxRam: 64,  cijena: 110 },
  { id: "mb2",  naziv: "MSI PRO B760M-E (DDR4)",       socket: "LGA1700", ramTip: "DDR4", format: "mATX", maxRam: 64,  cijena: 95  },
  { id: "mb3",  naziv: "MSI MAG B760 (DDR5)",          socket: "LGA1700", ramTip: "DDR5", format: "ATX",  maxRam: 128, cijena: 170, cijenaKM: 351, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/93207/msi-mb-b760-lga-1700-4x-ddr5-1x-hdmi-1x-displayport-2x-m2-4xsata-atx" },
  { id: "mb4",  naziv: "MSI PRO B760M-P (DDR5)",       socket: "LGA1700", ramTip: "DDR5", format: "mATX", maxRam: 64,  cijena: 140 },
  { id: "mb5",  naziv: "Gigabyte Z790 UD (DDR5)",      socket: "LGA1700", ramTip: "DDR5", format: "ATX",  maxRam: 128, cijena: 220 },

  // ---- LGA1851 (samo DDR5) ----
  { id: "mb6",  naziv: "ASUS PRIME B860M-A",           socket: "LGA1851", ramTip: "DDR5", format: "mATX", maxRam: 64,  cijena: 170 },
  { id: "mb7",  naziv: "MSI PRO Z890-P WIFI",          socket: "LGA1851", ramTip: "DDR5", format: "ATX",  maxRam: 128, cijena: 260 },

  // ---- AM4 ----
  { id: "mb8",  naziv: "MSI B550M PRO-VDH",            socket: "AM4",     ramTip: "DDR4", format: "mATX", maxRam: 64,  cijena: 80  },
  { id: "mb9",  naziv: "Gigabyte B550 AORUS",          socket: "AM4",     ramTip: "DDR4", format: "ATX",  maxRam: 128, cijena: 100 },
  { id: "mb10", naziv: "ASUS TUF GAMING B550-PLUS",    socket: "AM4",     ramTip: "DDR4", format: "ATX",  maxRam: 128, cijena: 130 },

  // ---- AM5 (samo DDR5) ----
  { id: "mb11", naziv: "MSI PRO B650M-P",              socket: "AM5",     ramTip: "DDR5", format: "mATX", maxRam: 64,  cijena: 130 },
  { id: "mb12", naziv: "ASUS TUF B650",                socket: "AM5",     ramTip: "DDR5", format: "ATX",  maxRam: 128, cijena: 190 },
  { id: "mb13", naziv: "Gigabyte B650 AORUS ELITE AX", socket: "AM5",     ramTip: "DDR5", format: "ATX",  maxRam: 128, cijena: 210 },
  { id: "mb14", naziv: "MSI MAG X870 TOMAHAWK WIFI",   socket: "AM5",     ramTip: "DDR5", format: "ATX",  maxRam: 128, cijena: 300 }
];

const graficke = [
  // ---- Početni nivo ----
  { id: "gpu1",  naziv: "NVIDIA GTX 1650",           tdp: 75,  duzina: 200, cijena: 120,  snaga: 1.0 },
  { id: "gpu2",  naziv: "AMD RX 6600",               tdp: 132, duzina: 240, cijena: 190,  snaga: 2.0 },
  { id: "gpu3",  naziv: "AMD RX 7600",               tdp: 165, duzina: 245, cijena: 240,  snaga: 2.5 },
  { id: "gpu4",  naziv: "NVIDIA RTX 5050",           tdp: 130, duzina: 240, cijena: 270,  snaga: 2.9 },
  { id: "gpu5",  naziv: "Intel Arc B580",            tdp: 190, duzina: 270, cijena: 270,  snaga: 3.0 },

  // ---- Srednji nivo ----
  { id: "gpu6",  naziv: "NVIDIA RTX 4060",           tdp: 115, duzina: 245, cijena: 300, cijenaKM: 792.50, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/72675/gigabyte-windforce-nvidia-geforce-rtx-4060-8gb", snaga: 2.8 },
  { id: "gpu7",  naziv: "NVIDIA RTX 5060",           tdp: 145, duzina: 250, cijena: 330,  snaga: 3.4 },
  { id: "gpu8",  naziv: "NVIDIA RTX 4060 Ti",        tdp: 160, duzina: 250, cijena: 380,  snaga: 3.6 },
  { id: "gpu9",  naziv: "AMD RX 9060 XT 16 GB",      tdp: 160, duzina: 280, cijena: 400,  snaga: 4.0 },
  { id: "gpu10", naziv: "NVIDIA RTX 5060 Ti 16 GB",  tdp: 180, duzina: 290, cijena: 480,  snaga: 4.4 },

  // ---- Viši srednji nivo ----
  { id: "gpu11", naziv: "AMD RX 7800 XT",            tdp: 263, duzina: 300, cijena: 520,  snaga: 5.7 },
  { id: "gpu12", naziv: "NVIDIA RTX 4070 Super",     tdp: 220, duzina: 300, cijena: 600,  snaga: 5.8 },
  { id: "gpu13", naziv: "NVIDIA RTX 5070",           tdp: 250, duzina: 305, cijena: 620,  snaga: 5.9 },
  { id: "gpu14", naziv: "AMD RX 9070",               tdp: 220, duzina: 320, cijena: 600,  snaga: 6.7 },

  // ---- Visoki nivo (4K) ----
  { id: "gpu15", naziv: "AMD RX 9070 XT",            tdp: 304, duzina: 330, cijena: 700,  snaga: 7.4 },
  { id: "gpu16", naziv: "NVIDIA RTX 5070 Ti",        tdp: 300, duzina: 325, cijena: 850,  snaga: 7.6 },
  { id: "gpu17", naziv: "NVIDIA RTX 5080",           tdp: 360, duzina: 335, cijena: 1100, snaga: 8.7 },
  { id: "gpu18", naziv: "NVIDIA RTX 5090",           tdp: 575, duzina: 350, cijena: 2200, cijenaKM: 6699.02, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/88260/vga-asus-nvidia-rtx-5090-tuf-gaming-32gb-oc", snaga: 10.0 }
];

const ramovi = [
  { id: "ram1", naziv: "16 GB DDR4 3200MHz", tip: "DDR4", kapacitet: 16, cijena: 40  },
  { id: "ram2", naziv: "32 GB DDR4 3200MHz", tip: "DDR4", kapacitet: 32, cijena: 75  },
  { id: "ram3", naziv: "64 GB DDR4 3200MHz", tip: "DDR4", kapacitet: 64, cijena: 150 },
  { id: "ram4", naziv: "16 GB DDR5 5600MHz", tip: "DDR5", kapacitet: 16, cijena: 60  },
  { id: "ram5", naziv: "32 GB DDR5 5600MHz", tip: "DDR5", kapacitet: 32, cijena: 105 },
  { id: "ram6", naziv: "32 GB DDR5 6000MHz", tip: "DDR5", kapacitet: 32, cijena: 120, brand: "Kingston", cijenaKM: 1710.80, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/98061/kingston-dram-32gb-6000mts-ddr5-cl36-dimm-fury-beast-black-expo" },
  { id: "ram7", naziv: "64 GB DDR5 6000MHz", tip: "DDR5", kapacitet: 64, cijena: 230 }
];

const ssdovi = [
  { id: "ssd1", naziv: "500 GB NVMe SSD", kapacitet: 500,  cijena: 35, brand: "Kingston" },
  { id: "ssd2", naziv: "1 TB NVMe SSD",   kapacitet: 1000, cijena: 60, brand: "Kingston", cijenaKM: 128.30, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/64981/kingston-1000gb1tb-nv2-m2-2280-pcie-40-nvme-ssd-up-to-35002100mbs-320tbw-ean-740617329919" },
  { id: "ssd3", naziv: "2 TB NVMe SSD",   kapacitet: 2000, cijena: 110, brand: "Kingston" },
  { id: "ssd4", naziv: "4 TB NVMe SSD",   kapacitet: 4000, cijena: 250, brand: "Kingston" },
  { id: "hdd1", naziv: "1 TB SATA HDD",   kapacitet: 1000, tip: "HDD", cijena: 75, brand: "Western Digital", cijenaKM: 145.90, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/96257/wd-hdd-1tb-sata3-64mb-pullav-gp-6gbsgarancija-12mjeseci" },
  { id: "hdd2", naziv: "2 TB SATA HDD",   kapacitet: 2000, tip: "HDD", cijena: 100, brand: "Seagate", cijenaKM: 194.50, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/95736/seagate-hdd-2tb-128mb-sata7200-rpmpull-drive12-mjeseci-garancija" }
];

const napajanja = [
  { id: "psu1", naziv: "450W 80+ Bronze",    watt: 450,  cijena: 40  },
  { id: "psu2", naziv: "550W 80+ Bronze",    watt: 550,  cijena: 50  },
  { id: "psu3", naziv: "650W 80+ Gold",      watt: 650,  cijena: 80, brand: "Gigabyte", cijenaKM: 160.20, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/93019/napojna-jedinica-gigabyte-650w-gp-p650g-pg5-80-plus-gold-atx31" },
  { id: "psu4", naziv: "750W 80+ Gold",      watt: 750,  cijena: 95  },
  { id: "psu5", naziv: "850W 80+ Gold",      watt: 850,  cijena: 120 },
  { id: "psu6", naziv: "1000W 80+ Gold",     watt: 1000, cijena: 160 },
  { id: "psu7", naziv: "1200W 80+ Platinum", watt: 1200, cijena: 230 }
];

// maxGpu = najduža grafička (mm), maxHladnjak = najviši zračni hladnjak (mm),
// radijatori = veličine radijatora koje kućište podržava
const kucista = [
  { id: "case1", naziv: "mATX kućište (osnovno)",              formati: ["mATX"],        tih: false, maxGpu: 300, maxHladnjak: 155, radijatori: [],         cijena: 35, brand: "MS Armor", cijenaKM: 62.30, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/48981/ms-armor-v315-gaming-kuciste" },
  { id: "case2", naziv: "ATX kućište (osnovno)",               formati: ["mATX", "ATX"], tih: false, maxGpu: 330, maxHladnjak: 160, radijatori: [240],      cijena: 45  },
  { id: "case3", naziv: "Mini-tower mATX (tiho)",              formati: ["mATX"],        tih: true,  maxGpu: 290, maxHladnjak: 155, radijatori: [240],      cijena: 60  },
  { id: "case4", naziv: "ATX kućište s mesh prednjom stranom", formati: ["mATX", "ATX"], tih: false, maxGpu: 380, maxHladnjak: 165, radijatori: [240, 360], cijena: 70  },
  { id: "case5", naziv: "ATX kućište sa zvučnom izolacijom",   formati: ["mATX", "ATX"], tih: true,  maxGpu: 360, maxHladnjak: 170, radijatori: [240],      cijena: 80  },
  { id: "case6", naziv: "Premium ATX kućište (staklo)",        formati: ["mATX", "ATX"], tih: true,  maxGpu: 420, maxHladnjak: 170, radijatori: [240, 360], cijena: 110 }
];

// tip "zrak" koristi visina, tip "voda" koristi radijator
const hladnjaci = [
  { id: "cool1", naziv: "Tower hladnjak 120 mm",        tip: "zrak", visina: 155, sockets: ["LGA1700", "LGA1851", "AM4", "AM5"], maxTdp: 120, tih: false, cijena: 20, brand: "Thermaltake", cijenaKM: 113.40, izvorCijena: "Plus.ba", izvorUrl: "https://plus.ba/bs/product/72895/thermaltake-510-cpu-cooler-toughair-120mm-hladnjak" },
  { id: "cool2", naziv: "Tihi tower hladnjak 120 mm",   tip: "zrak", visina: 158, sockets: ["LGA1700", "LGA1851", "AM4", "AM5"], maxTdp: 150, tih: true,  cijena: 35  },
  { id: "cool3", naziv: "Dual-tower hladnjak 2×120 mm", tip: "zrak", visina: 162, sockets: ["LGA1700", "LGA1851", "AM4", "AM5"], maxTdp: 220, tih: true,  cijena: 50  },
  { id: "cool4", naziv: "Vodeno hlađenje (AIO) 240 mm", tip: "voda", radijator: 240, sockets: ["LGA1700", "LGA1851", "AM4", "AM5"], maxTdp: 250, tih: true,  cijena: 85  },
  { id: "cool5", naziv: "Vodeno hlađenje (AIO) 360 mm", tip: "voda", radijator: 360, sockets: ["LGA1700", "LGA1851", "AM4", "AM5"], maxTdp: 300, tih: true,  cijena: 120 }
];

window.BUILDWISE_DATA = {
  procesori,
  maticnePloce,
  graficke,
  ramovi,
  ssdovi,
  napajanja,
  kucista,
  hladnjaci
};