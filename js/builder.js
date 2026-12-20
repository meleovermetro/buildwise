import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const CATEGORIES = {
  case: "Kućište",
  cpu: "Procesor",
  motherboard: "Matična ploča",
  gpu: "Grafička",
  ram: "RAM",
  storage: "Storage",
  psu: "Napajanje",
  cooling: "Hlađenje"
};

const ICONS = {
  case: "▣", cpu: "◆", motherboard: "▦", gpu: "▰",
  ram: "▤", storage: "▱", psu: "⚡", cooling: "◉"
};

const FALLBACK_PRODUCTS = {
  case: [
    {
      id: "mid-tower", name: "BUILDWISE Mid Tower", price: 180,
      description: "ATX kućište s staklenom bočnom stranom i širokim unutrašnjim rasporedom.",
      accent: "#4F8CFF", modelUrl: null,
      width: 0.46, height: 0.50, depth: 0.22, maxGpu: 380, maxCooler: 170,
      formats: ["ATX", "mATX"], radiator: [240, 360],
      mounts: {
        motherboard: [0, 0.04, -0.07], cpu: [-0.045, 0.105, -0.045],
        gpu: [0, -0.075, 0.045], ram: [0.065, 0.105, -0.045],
        storage: [0.14, 0.13, -0.01], psu: [0, -0.205, 0],
        cooling: [-0.045, 0.105, -0.01]
      }
    },
    {
      id: "compact", name: "BUILDWISE Compact", price: 150,
      description: "Kompaktno mATX kućište za manje sklopove i uredne postavke.",
      accent: "#5E8FFF", modelUrl: null,
      width: 0.34, height: 0.40, depth: 0.19, maxGpu: 290, maxCooler: 145,
      formats: ["mATX"], radiator: [240],
      mounts: {
        motherboard: [0, 0.025, -0.055], cpu: [-0.035, 0.095, -0.035],
        gpu: [0, -0.065, 0.035], ram: [0.052, 0.095, -0.035],
        storage: [0.105, 0.10, -0.005], psu: [0, -0.165, 0],
        cooling: [-0.035, 0.095, -0.005]
      }
    }
  ],
  cpu: [
    {
      id: "i5-13400f", name: "Intel Core i5-13400F", price: 390,
      description: "10-jezgreni procesor za uravnotežen gaming i produktivnost.",
      accent: "#55A8FF", modelUrl: null, socket: "LGA1700", tdp: 65,
      specs: { "Socket": "LGA1700", "Jezgra / niti": "10 / 16", "TDP": "65 W" }
    },
    {
      id: "ryzen-7600", name: "AMD Ryzen 5 7600", price: 410,
      description: "Šest jezgra na AM5 platformi uz modernu DDR5 memoriju.",
      accent: "#FF7B63", modelUrl: null, socket: "AM5", tdp: 65,
      specs: { "Socket": "AM5", "Jezgra / niti": "6 / 12", "TDP": "65 W" }
    }
  ],
  motherboard: [
    {
      id: "b760-atx", name: "MSI B760 Gaming ATX", price: 260,
      description: "ATX ploča za Intel LGA1700 platformu i DDR5 memoriju.",
      accent: "#4D79FF", modelUrl: null, socket: "LGA1700", ramType: "DDR5", format: "ATX",
      specs: { "Socket": "LGA1700", "Format": "ATX", "RAM": "DDR5" }
    },
    {
      id: "b650-matx", name: "ASUS B650M-PLUS", price: 285,
      description: "mATX ploča za AMD AM5 procesore i DDR5 memoriju.",
      accent: "#FF596F", modelUrl: null, socket: "AM5", ramType: "DDR5", format: "mATX",
      specs: { "Socket": "AM5", "Format": "mATX", "RAM": "DDR5" }
    }
  ],
  gpu: [
    {
      id: "rtx-4060", name: "NVIDIA GeForce RTX 4060", price: 620,
      description: "Kompaktna grafička karta za 1080p i 1440p gaming.",
      accent: "#4F8CFF", modelUrl: null, length: 245, tdp: 115,
      specs: { "Dužina": "245 mm", "VRAM": "8 GB", "TDP": "115 W" }
    },
    {
      id: "rx-7800xt", name: "AMD Radeon RX 7800 XT", price: 760,
      description: "Visokoproduktivna karta sa 16 GB VRAM-a i većom dužinom.",
      accent: "#FF5168", modelUrl: null, length: 300, tdp: 263,
      specs: { "Dužina": "300 mm", "VRAM": "16 GB", "TDP": "263 W" }
    },
    {
      id: "rtx-5090", name: "NVIDIA GeForce RTX 5090", price: 2700,
      description: "Vrhunac GeForce platforme sa 32 GB VRAM-a i velikom dužinom.",
      accent: "#8AC4FF", modelUrl: null, length: 350, tdp: 575,
      specs: { "Dužina": "350 mm", "VRAM": "32 GB", "TDP": "575 W" }
    }
  ],
  ram: [
    {
      id: "ram-ddr5-32", name: "32 GB DDR5 6000 MHz", price: 220,
      description: "Dvokanalni 32 GB paket za moderne platforme.",
      accent: "#B794FF", modelUrl: null, ramType: "DDR5", capacity: 32,
      specs: { "Kapacitet": "32 GB", "Tip": "DDR5", "Brzina": "6000 MHz" }
    },
    {
      id: "ram-ddr5-64", name: "64 GB DDR5 6000 MHz", price: 420,
      description: "64 GB paket za montažu, razvoj i zahtjevne radne tokove.",
      accent: "#FFB76B", modelUrl: null, ramType: "DDR5", capacity: 64,
      specs: { "Kapacitet": "64 GB", "Tip": "DDR5", "Brzina": "6000 MHz" }
    }
  ],
  storage: [
    {
      id: "nvme-1tb", name: "1 TB NVMe SSD", price: 135,
      description: "Brzi NVMe SSD za sistem, igre i aplikacije.",
      accent: "#57E1FF", modelUrl: null, capacity: 1000,
      specs: { "Kapacitet": "1 TB", "Format": "M.2 NVMe", "Interfejs": "PCIe 4.0" }
    },
    {
      id: "nvme-2tb", name: "2 TB NVMe SSD", price: 245,
      description: "Dva terabajta prostora za velike biblioteke i projekte.",
      accent: "#56F2A7", modelUrl: null, capacity: 2000,
      specs: { "Kapacitet": "2 TB", "Format": "M.2 NVMe", "Interfejs": "PCIe 4.0" }
    }
  ],
  psu: [
    {
      id: "psu-650", name: "650W 80+ Gold", price: 170,
      description: "Pouzdano napajanje za srednji gaming sklop.",
      accent: "#FFCE57", modelUrl: null, watt: 650,
      specs: { "Snaga": "650 W", "Certifikat": "80+ Gold", "Modularnost": "Puna" }
    },
    {
      id: "psu-850", name: "850W 80+ Gold", price: 250,
      description: "Viša rezerva snage za energetski zahtjevne grafičke kartice.",
      accent: "#FF8B57", modelUrl: null, watt: 850,
      specs: { "Snaga": "850 W", "Certifikat": "80+ Gold", "Modularnost": "Puna" }
    }
  ],
  cooling: [
    {
      id: "tower-155", name: "Tower hladnjak 155 mm", price: 75,
      description: "Zračni hladnjak sa dva ventilatora i visinom 155 mm.",
      accent: "#70D8FF", modelUrl: null, type: "air", height: 155, sockets: ["LGA1700", "AM5"],
      specs: { "Tip": "Zračno", "Visina": "155 mm", "Socketi": "LGA1700 / AM5" }
    },
    {
      id: "aio-240", name: "AIO 240 mm", price: 145,
      description: "Vodeno hlađenje sa 240 mm radijatorom.",
      accent: "#67F7C8", modelUrl: null, type: "water", radiator: 240, sockets: ["LGA1700", "AM5"],
      specs: { "Tip": "Vodeno", "Radijator": "240 mm", "Socketi": "LGA1700 / AM5" }
    }
  ]
};

function createProductsFromDatabase(fallback) {
  const database = window.BUILDWISE_DATA;
  if (!database) return fallback;

  const caseMounts = (width, height, depth) => ({
    motherboard: [0, height * .08, -depth * .32],
    cpu: [-width * .10, height * .21, -depth * .21],
    gpu: [0, -height * .15, depth * .20],
    ram: [width * .14, height * .21, -depth * .21],
    storage: [width * .30, height * .26, -depth * .05],
    psu: [0, -height * .41, 0],
    cooling: [-width * .10, height * .21, -depth * .05]
  });

  return {
    case: database.kucista.map(item => {
      const isAtx = item.formati.includes("ATX");
      const width = isAtx ? .46 : .34;
      const height = isAtx ? .50 : .40;
      const depth = Math.max(.19, Math.min(.23, item.maxGpu / 380 * .22));
      return {
        id: item.id, name: item.naziv, price: item.cijena,
        description: `${item.formati.join(" / ")} kućište${item.tih ? " s tihiom izolacijom" : ""}.`,
        accent: isAtx ? "#4F8CFF" : "#5E8FFF", modelUrl: null,
        brand: item.brand || "Nije naveden",
        width, height, depth, maxGpu: item.maxGpu, maxCooler: item.maxHladnjak,
        formats: item.formati, radiator: item.radijatori,
        mounts: caseMounts(width, height, depth),
        specs: {
          "Format": item.formati.join(" / "),
          "GPU clearance": `${item.maxGpu} mm`,
          "Hladnjak": `${item.maxHladnjak} mm`,
          ...(item.izvorCijena ? { "Izvor cijene": item.izvorCijena } : {})
        },
        sourceUrl: item.izvorUrl
      };
    }),
    cpu: database.procesori.map(item => ({
      id: item.id, name: item.naziv, price: item.cijena,
      description: `${item.brend} procesor za socket ${item.socket}.`,
      accent: item.brend === "AMD" ? "#FF7B63" : "#55A8FF",
      brand: item.brend,
      modelUrl: null, socket: item.socket, tdp: item.tdp,
      specs: { "Socket": item.socket, "TDP": `${item.tdp} W`, "Snaga": item.snaga,
        ...(item.izvorCijena ? { "Izvor cijene": item.izvorCijena } : {}) },
      sourceUrl: item.izvorUrl
    })),
    motherboard: database.maticnePloce.map(item => ({
      id: item.id, name: item.naziv, price: item.cijena,
      description: `${item.format} ploča za socket ${item.socket}.`,
      accent: item.socket.startsWith("AM") ? "#FF596F" : "#4D79FF",
      brand: item.naziv.split(" ")[0],
      modelUrl: null, socket: item.socket, ramType: item.ramTip, format: item.format,
      specs: { "Socket": item.socket, "Format": item.format, "RAM": item.ramTip,
      ...(item.izvorCijena ? { "Izvor cijene": item.izvorCijena } : {}) },
      sourceUrl: item.izvorUrl
    })),
    gpu: database.graficke.map(item => ({
      id: item.id, name: item.naziv, price: item.cijena,
      description: `${item.naziv} sa ${item.duzina} mm dužinom.`,
      accent: item.naziv.includes("NVIDIA") ? "#4F8CFF" : item.naziv.includes("AMD") ? "#FF5168" : "#56F2A7",
      brand: item.naziv.split(" ")[0],
      modelUrl: null, length: item.duzina, tdp: item.tdp,
      specs: { "Dužina": `${item.duzina} mm`, "TDP": `${item.tdp} W`, "Snaga": item.snaga,
        ...(item.izvorCijena ? { "Izvor cijene": item.izvorCijena } : {}) },
      sourceUrl: item.izvorUrl
    })),
    ram: database.ramovi.map(item => ({
      id: item.id, name: item.naziv, price: item.cijena,
      description: `${item.kapacitet} GB ${item.tip} memorijski paket.`,
      accent: item.tip === "DDR5" ? "#B794FF" : "#70D8FF",
      brand: item.brand || "Kingston",
      modelUrl: null, ramType: item.tip, capacity: item.kapacitet,
      specs: { "Kapacitet": `${item.kapacitet} GB`, "Tip": item.tip,
        ...(item.izvorCijena ? { "Izvor cijene": item.izvorCijena } : {}) },
      sourceUrl: item.izvorUrl
    })),
    storage: database.ssdovi.map(item => ({
      id: item.id, name: item.naziv, price: item.cijena,
      description: item.tip === "HDD"
        ? `${item.kapacitet >= 1000 ? item.kapacitet / 1000 + " TB" : item.kapacitet + " GB"} SATA HDD.`
        : `${item.kapacitet >= 1000 ? item.kapacitet / 1000 + " TB" : item.kapacitet + " GB"} NVMe SSD.`,
      accent: item.kapacitet >= 2000 ? "#56F2A7" : "#57E1FF",
      brand: item.brand || (item.tip === "HDD" ? "Nije naveden" : "Kingston"),
      modelUrl: null, capacity: item.kapacitet, type: item.tip || "SSD",
      specs: { "Kapacitet": item.kapacitet >= 1000 ? `${item.kapacitet / 1000} TB` : `${item.kapacitet} GB`, "Format": item.tip === "HDD" ? "SATA 3.5\"" : "M.2 NVMe",
        ...(item.izvorCijena ? { "Izvor cijene": item.izvorCijena } : {}) },
      sourceUrl: item.izvorUrl
    })),
    psu: database.napajanja.map(item => ({
      id: item.id, name: item.naziv, price: item.cijena,
      description: `${item.watt} W napajanje za odabrani sklop.`,
      accent: item.watt >= 850 ? "#FF8B57" : "#FFCE57",
      brand: item.brand || (item.id === "psu3" ? "Gigabyte" : "Nije naveden"),
      modelUrl: null, watt: item.watt,
      specs: { "Snaga": `${item.watt} W`, "Certifikat": item.naziv.includes("Platinum") ? "80+ Platinum" : item.naziv.includes("Gold") ? "80+ Gold" : "80+ Bronze",
        ...(item.izvorCijena ? { "Izvor cijene": item.izvorCijena } : {}) },
      sourceUrl: item.izvorUrl
    })),
    cooling: database.hladnjaci.map(item => ({
      id: item.id, name: item.naziv, price: item.cijena,
      description: item.tip === "voda" ? "Vodeno hlađenje sa radijatorom." : "Zračni tower hladnjak.",
      accent: item.tip === "voda" ? "#67F7C8" : "#70D8FF",
      brand: item.brand || (item.id === "cool1" ? "Thermaltake" : "Nije naveden"),
      modelUrl: null, type: item.tip === "voda" ? "water" : "air",
      height: item.visina, radiator: item.radijator, sockets: item.sockets,
      specs: { "Tip": item.tip === "voda" ? "Vodeno" : "Zračno", "Socketi": item.sockets.join(" / "),
        ...(item.izvorCijena ? { "Izvor cijene": item.izvorCijena } : {}) },
      sourceUrl: item.izvorUrl
    }))
  };
}

const PRODUCTS = createProductsFromDatabase(FALLBACK_PRODUCTS);

const INITIAL_BUILD = window.BUILDWISE_DATA ? {
  case: "case2", cpu: "cpu12", motherboard: "mb11",
  gpu: "gpu6", ram: "ram6", storage: "ssd2",
  psu: "psu3", cooling: "cool1"
} : {
  case: "mid-tower", cpu: "i5-13400f", motherboard: "b760-atx",
  gpu: "rtx-4060", ram: "ram-ddr5-32", storage: "nvme-1tb",
  psu: "psu-650", cooling: "tower-155"
};

const build = { ...INITIAL_BUILD };
const componentMeshes = {};
let activeCategory = "case";
let currentView = "interior";
let panelOpen = true;
let panelTargetRotation = 0;
let cameraAnimation = null;
let assemblyAnimations = [];

const viewer = document.getElementById("viewer");
const categoryTabs = document.getElementById("category-tabs");
const productList = document.getElementById("product-list");
const buildSummary = document.getElementById("build-summary");
const compatibilityStatus = document.getElementById("compatibility-status");
const compatibilityDetails = document.getElementById("compatibility-details");
const compatibilityCount = document.getElementById("compatibility-count");
const compatibilityListButton = document.getElementById("compatibility-list-button");
const compatibilityModal = document.getElementById("compatibility-modal");
const compatibilityModalList = document.getElementById("compatibility-modal-list");
const compatibilityModalTitle = document.getElementById("compatibility-modal-title");
const compatibilityModalDescription = document.getElementById("compatibility-modal-description");
const loadingOverlay = document.getElementById("loading-overlay");
const toast = document.getElementById("toast");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080a0d);
scene.fog = new THREE.FogExp2(0x080a0d, 0.055);

const camera = new THREE.PerspectiveCamera(38, 1, 0.01, 20);
camera.position.set(1.15, 0.55, 1.15);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
viewer.prepend(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.minDistance = 0.55;
controls.maxDistance = 3.2;
controls.target.set(0, 0, 0);

scene.add(new THREE.HemisphereLight(0xc6d9ff, 0x14161b, 1.8));
const keyLight = new THREE.DirectionalLight(0xffffff, 3.1);
keyLight.position.set(1.2, 1.5, 1.4);
keyLight.castShadow = true;
scene.add(keyLight);

const fillLights = [
  [0xffffff, 1.8, [1.2, .45, .9]],
  [0xc7dcff, 1.55, [-1.2, .35, .7]],
  [0x4f8cff, 1.45, [.15, .55, -1.15]],
  [0x90b6ff, 1.25, [-.45, -.15, 1.15]],
  [0xffffff, 1.35, [0, 1.35, 0]]
];

fillLights.forEach(([color, intensity, position]) => {
  const light = new THREE.DirectionalLight(color, intensity);
  light.position.set(...position);
  scene.add(light);
});

const accentLight = new THREE.PointLight(0x4f8cff, 12, 2.8);
accentLight.position.set(-.8, .15, .7);
scene.add(accentLight);

const ground = new THREE.Mesh(
  new THREE.CircleGeometry(1.2, 64),
  new THREE.MeshStandardMaterial({ color: 0x10151a, roughness: 0.85, metalness: 0.15 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.38;
ground.receiveShadow = true;
scene.add(ground);

const caseGroup = new THREE.Group();
const componentGroup = new THREE.Group();
scene.add(caseGroup, componentGroup);

let glassPanel = null;
let frontPanel = null;
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const pointerDownPosition = new THREE.Vector2();
let pointerMoved = false;
const loader = new GLTFLoader();

function findProduct(category, id) {
  return PRODUCTS[category].find(product => product.id === id);
}

function selected(category) {
  return findProduct(category, build[category]);
}

function formatPrice(value) {
  return Number.isInteger(value) ? `${value} KM` : `${value.toFixed(2)} KM`;
}

function createProductImage(product) {
  const label = product.name.split(" ").slice(-2).join(" ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${product.accent}" stop-opacity=".28"/><stop offset="1" stop-color="#10131a"/></linearGradient></defs><rect width="160" height="160" rx="22" fill="url(#g)"/><rect x="25" y="35" width="110" height="80" rx="12" fill="#090b0f" stroke="${product.accent}" stroke-opacity=".7"/><path d="M43 53h74M43 69h74M43 85h74" stroke="${product.accent}" stroke-opacity=".45"/><circle cx="80" cy="96" r="8" fill="${product.accent}"/><text x="80" y="139" text-anchor="middle" fill="#e8ede5" font-family="Arial" font-size="11">${label}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function renderTabs() {
  categoryTabs.innerHTML = Object.keys(CATEGORIES).map(category => `
    <button class="category-tab ${activeCategory === category ? "active" : ""}" data-category="${category}" type="button">
      ${CATEGORIES[category]}
    </button>
  `).join("");
  categoryTabs.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderTabs();
      renderProducts();
    });
  });
}

function renderProducts() {
  productList.innerHTML = PRODUCTS[activeCategory].map(product => `
    <button class="product-card ${build[activeCategory] === product.id ? "selected" : ""}" data-id="${product.id}" type="button">
      <img src="${createProductImage(product)}" alt="${product.name}">
      <span class="product-info">
        <strong>${product.name}</strong>
        <small class="product-brand">${product.brand || "Brand nije naveden"}</small>
        <span>${product.description}</span>
        <b>${formatPrice(product.price)}</b>
      </span>
    </button>
  `).join("");

  productList.querySelectorAll("[data-id]").forEach(card => {
    card.addEventListener("click", () => selectProduct(activeCategory, card.dataset.id));
  });
}

function selectProduct(category, id) {
  build[category] = id;
  if (category === "case") {
    rebuildScene();
  } else {
    replaceComponent(category);
  }
  renderProducts();
  renderSummary();
  updateCompatibility();
  showToast(`${CATEGORIES[category]} promijenjen`);
}

function renderSummary() {
  const entries = Object.keys(CATEGORIES);
  buildSummary.innerHTML = entries.map(category => {
    const product = selected(category);
    return `
      <div class="summary-item" data-category="${category}" role="button" tabindex="0">
        <span class="summary-icon">${ICONS[category]}</span>
        <span><strong>${product.name}</strong><small>${CATEGORIES[category]}</small></span>
        <b>${formatPrice(product.price)}</b>
      </div>
    `;
  }).join("");

  const total = entries.reduce((sum, category) => sum + selected(category).price, 0);
  document.getElementById("total-price").textContent = formatPrice(total);
  buildSummary.querySelectorAll("[data-category]").forEach(item => {
    const open = () => openSpec(item.dataset.category);
    item.addEventListener("click", open);
    item.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") open();
    });
  });
}

function createMaterial(color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.42,
    metalness: options.metalness ?? 0.55,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0
  });
}

function createBox(width, height, depth, material, position = [0, 0, 0]) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function addComponentTag(object, category) {
  object.traverse(child => {
    if (child.isMesh) child.userData.component = category;
  });
  return object;
}

function createCase() {
  caseGroup.clear();
  const caseProduct = selected("case");
  const { width, height, depth } = caseProduct;
  const frameMaterial = createMaterial(0x222831, { roughness: .32, metalness: .82 });
  const darkMaterial = createMaterial(0x090b0f, { roughness: .65, metalness: .35 });
  const edgeMaterial = createMaterial(caseProduct.accent, { roughness: .35, metalness: .45, emissive: caseProduct.accent, emissiveIntensity: .22 });

  const shell = new THREE.Group();
  shell.add(createBox(width, .025, depth, frameMaterial, [0, -height / 2, 0]));
  shell.add(createBox(width, .025, depth, frameMaterial, [0, height / 2, 0]));
  shell.add(createBox(width, height, .025, darkMaterial, [0, 0, -depth / 2]));
  shell.add(createBox(.022, height, depth, frameMaterial, [-width / 2, 0, 0]));
  shell.add(createBox(.022, .022, depth, frameMaterial, [-width / 2, height / 2 - .011, 0]));
  shell.add(createBox(.022, .022, depth, frameMaterial, [-width / 2, -height / 2 + .011, 0]));
  shell.add(createBox(.022, height, .022, frameMaterial, [-width / 2, 0, depth / 2 - .011]));
  shell.add(createBox(.022, height, .022, frameMaterial, [-width / 2, 0, -depth / 2 + .011]));
  frontPanel = createBox(width, height, .018, darkMaterial, [0, 0, depth / 2]);
  shell.add(frontPanel);
  shell.add(createBox(.018, .018, depth, edgeMaterial, [0, height / 2 - .018, 0]));

  const panelPivot = new THREE.Group();
  panelPivot.position.set(-width / 2, -height / 2, -depth / 2);
  const glass = createBox(.012, height * .94, depth * .94, createMaterial(0x9cd8ff, {
    roughness: .08, metalness: .15, transparent: true, opacity: .16
  }), [0, height / 2, depth / 2]);
  glass.name = "glass-panel";
  panelPivot.add(glass);
  shell.add(panelPivot);
  caseGroup.add(shell);
  glassPanel = panelPivot;
  panelTargetRotation = panelOpen ? -Math.PI / 2 : 0;
  glassPanel.rotation.y = panelTargetRotation;
}

function createPlaceholder(category, product) {
  const group = new THREE.Group();
  const accent = createMaterial(product.accent, { roughness: .28, metalness: .45, emissive: product.accent, emissiveIntensity: .12 });
  const dark = createMaterial(0x151a22, { roughness: .42, metalness: .72 });
  const silver = createMaterial(0xc0cad5, { roughness: .25, metalness: .82 });

  if (category === "motherboard") {
    const boardWidth = product.format === "ATX" ? .29 : .245;
    group.add(createBox(boardWidth, .34, .018, dark));
    group.add(createBox(.11, .075, .02, accent, [-.04, .025, .013]));
    for (let i = 0; i < 4; i++) {
      group.add(createBox(.018, .025, .02, silver, [boardWidth * .32, -.11 + i * .07, .013]));
    }
  } else if (category === "cpu") {
    group.add(createBox(.105, .035, .105, silver));
    group.add(createBox(.077, .012, .077, accent, [0, .023, 0]));
  } else if (category === "gpu") {
    const gpuWidth = Math.min(.34, product.length / 1000);
    group.add(createBox(gpuWidth, .085, .105, dark));
    group.add(createBox(gpuWidth * .88, .055, .112, accent, [0, .005, .006]));
    group.add(createBox(.018, .12, .012, silver, [-gpuWidth / 2 + .02, 0, -.045]));
  } else if (category === "ram") {
    const count = product.capacity >= 64 ? 4 : 2;
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * .035;
      group.add(createBox(.025, .115, .025, accent, [x, 0, 0]));
      group.add(createBox(.021, .018, .028, silver, [x, -.036, .003]));
    }
  } else if (category === "storage") {
    group.add(createBox(.13, .012, .055, accent));
    group.add(createBox(.09, .014, .038, dark, [0, .012, 0]));
  } else if (category === "psu") {
    group.add(createBox(.16, .075, .14, dark));
    group.add(createBox(.11, .055, .145, accent, [0, 0, .005]));
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(.032, .032, .008, 24), silver);
    fan.rotation.x = Math.PI / 2;
    fan.position.z = .075;
    group.add(fan);
  } else if (category === "cooling") {
    if (product.type === "water") {
      group.add(createBox(.16, .012, .105, dark));
      group.add(createBox(.13, .018, .085, accent, [0, .012, 0]));
      const tube = new THREE.Mesh(new THREE.TorusGeometry(.055, .006, 8, 32, Math.PI), accent);
      tube.position.set(0, -.03, .04);
      tube.rotation.x = Math.PI / 2;
      group.add(tube);
    } else {
      group.add(createBox(.09, .145, .075, dark));
      group.add(createBox(.105, .025, .09, accent, [0, .05, 0]));
      group.add(createBox(.105, .025, .09, accent, [0, -.05, 0]));
    }
  }

  return addComponentTag(group, category);
}

function createComponentMesh(category) {
  const product = selected(category);
  const group = createPlaceholder(category, product);
  group.userData.category = category;
  group.userData.productId = product.id;
  group.userData.targetPosition = getMountPosition(category);
  group.userData.basePosition = getMountPosition(category);
  group.position.copy(group.userData.targetPosition);

  if (product.modelUrl) {
    loader.load(product.modelUrl, gltf => {
      group.clear();
      const model = gltf.scene;
      model.scale.setScalar(.1);
      group.add(model);
      addComponentTag(group, category);
    }, undefined, error => {
      console.error(`GLTF load failed for ${product.name}`, error);
      showToast(`Model nije učitan: ${product.name}`);
    });
  }
  return group;
}

function getMountPosition(category) {
  const caseProduct = selected("case");
  const position = caseProduct.mounts[category];
  return new THREE.Vector3(...position);
}

function replaceComponent(category) {
  const old = componentMeshes[category];
  if (old) componentGroup.remove(old);
  const mesh = createComponentMesh(category);
  componentMeshes[category] = mesh;
  componentGroup.add(mesh);
  animateAssembly(mesh);
  updateExplodedPositions();
}

function rebuildScene() {
  createCase();
  componentGroup.clear();
  Object.keys(componentMeshes).forEach(key => delete componentMeshes[key]);
  Object.keys(CATEGORIES).filter(category => category !== "case").forEach(category => {
    const mesh = createComponentMesh(category);
    componentMeshes[category] = mesh;
    componentGroup.add(mesh);
    animateAssembly(mesh);
  });
  updateExplodedPositions();
  setView(currentView, false);
}

function animateAssembly(mesh) {
  const target = mesh.userData.targetPosition.clone();
  const start = target.clone().add(new THREE.Vector3(.55, .18, .45));
  mesh.position.copy(start);
  assemblyAnimations.push({
    mesh,
    start,
    end: target,
    startedAt: performance.now(),
    duration: 620
  });
}

function updateExplodedPositions() {
  const offsets = {
    motherboard: [0, 0, -.16],
    cpu: [0, .08, -.12],
    gpu: [.1, -.08, .18],
    ram: [.14, .06, -.11],
    storage: [.16, .15, -.08],
    psu: [0, -.18, .12],
    cooling: [-.12, .14, -.09]
  };
  Object.entries(componentMeshes).forEach(([category, mesh]) => {
    const base = getMountPosition(category);
    mesh.userData.basePosition = base;
    const exploded = currentView === "exploded"
      ? base.clone().add(new THREE.Vector3(...(offsets[category] || [0, 0, 0])))
      : base;
    mesh.userData.targetPosition = exploded;
    if (!assemblyAnimations.some(animation => animation.mesh === mesh)) {
      mesh.position.copy(exploded);
    }
  });
}

function setView(view, animate = true) {
  currentView = view;
  document.querySelectorAll(".tool-button").forEach(button => {
    button.classList.toggle("active", button.id === `view-${view}`);
  });
  document.getElementById("view-label").textContent =
    view === "exterior" ? "EXTERIOR VIEW" : view === "interior" ? "INTERIOR VIEW" : "EXPLODED VIEW";

  if (frontPanel) frontPanel.visible = view === "exterior";

  const cameraPositions = {
    exterior: [1.15, .55, 1.15],
    interior: [0, .25, .85],
    exploded: [1.28, .72, 1.15]
  };
  const target = new THREE.Vector3(0, 0, 0);
  const desired = new THREE.Vector3(...cameraPositions[view]);
  if (animate) {
    cameraAnimation = {
      startedAt: performance.now(),
      duration: 700,
      fromPosition: camera.position.clone(),
      toPosition: desired,
      fromTarget: controls.target.clone(),
      toTarget: target
    };
  } else {
    camera.position.copy(desired);
    controls.target.copy(target);
  }

  setPanelOpen(view !== "exterior");
  updateExplodedPositions();
}

function setPanelOpen(open) {
  panelOpen = open;
  panelTargetRotation = open ? -Math.PI / 2 : 0;
  document.getElementById("panel-toggle").title = open ? "Zatvori stakleni panel" : "Otvori stakleni panel";
}

function updateCompatibility() {
  const caseProduct = selected("case");
  const cpu = selected("cpu");
  const board = selected("motherboard");
  const gpu = selected("gpu");
  const ram = selected("ram");
  const psu = selected("psu");
  const cooling = selected("cooling");
  const issues = [];
  const checks = [];

  const addCheck = (title, ok, detail) => {
    checks.push({ title, ok, detail });
    if (!ok) issues.push(detail);
  };

  addCheck("Socket procesora i ploče", cpu.socket === board.socket,
    cpu.socket === board.socket ? `${cpu.socket} socket je isti.` : "Procesor i ploča nemaju isti socket.");
  addCheck("RAM tip", ram.ramType === board.ramType,
    ram.ramType === board.ramType ? `${ram.ramType} je podržan.` : "RAM tip nije podržan ovom pločom.");
  addCheck("Format ploče", caseProduct.formats.includes(board.format),
    caseProduct.formats.includes(board.format) ? `${board.format} staje u kućište.` : "Format ploče ne staje u odabrano kućište.");
  addCheck("GPU clearance", gpu.length <= caseProduct.maxGpu,
    gpu.length <= caseProduct.maxGpu ? `${caseProduct.maxGpu - gpu.length} mm slobodnog prostora.` : `GPU je ${gpu.length - caseProduct.maxGpu} mm duži od dopuštenog.`);
  addCheck("Visina hladnjaka", cooling.type !== "air" || cooling.height <= caseProduct.maxCooler,
    cooling.type !== "air" ? "Vodeno hlađenje ne koristi visinu tower hladnjaka." : cooling.height <= caseProduct.maxCooler ? "Hladnjak staje u kućište." : "Hladnjak je viši od dopuštenog.");
  addCheck("Radijator", cooling.type !== "water" || caseProduct.radiator.includes(cooling.radiator),
    cooling.type !== "water" ? "Zračno hlađenje ne koristi radijator." : caseProduct.radiator.includes(cooling.radiator) ? `${cooling.radiator} mm radijator je podržan.` : "Kućište ne podržava ovaj radijator.");
  addCheck("Socket hladnjaka", cooling.sockets.includes(cpu.socket),
    cooling.sockets.includes(cpu.socket) ? "Hladnjak podržava socket procesora." : "Hladnjak ne podržava socket procesora.");
  const estimatedWatt = cpu.tdp + gpu.tdp + 110;
  addCheck("Snaga napajanja", psu.watt >= estimatedWatt,
    psu.watt >= estimatedWatt ? `${psu.watt} W napajanje ima dovoljnu rezervu.` : `Napajanje ima premalo rezerve (procjena ${estimatedWatt} W).`);

  compatibilityCount.textContent = issues.length;
  compatibilityListButton.classList.toggle("has-issues", issues.length > 0);
  compatibilityModalTitle.textContent = issues.length ? "Pronađeni problemi" : "Sklop je kompatibilan";
  compatibilityModalDescription.textContent = issues.length
    ? `Pronađeno je ${issues.length} ${issues.length === 1 ? "problem" : "problema"} u trenutno odabranom sklopu.`
    : "Sve provjere su uspješno završene.";
  compatibilityModalList.innerHTML = checks.map(check => `
    <div class="compatibility-check ${check.ok ? "" : "issue"}">
      <span class="check-icon">${check.ok ? "✓" : "!"}</span>
      <div><strong>${check.title}</strong><p>${check.detail}</p></div>
    </div>
  `).join("");

  compatibilityStatus.className = `status-pill ${issues.length ? "warn" : "ok"}`;
  compatibilityStatus.textContent = issues.length
    ? `NIJE KOMPATIBILNO · ${issues[0]}${issues.length > 1 ? ` (+${issues.length - 1})` : ""}`
    : "Sklop je kompatibilan";
  compatibilityStatus.title = issues.length
    ? issues.join("\n")
    : "Sve komponente su kompatibilne.";
  compatibilityDetails.hidden = issues.length === 0;
  compatibilityDetails.innerHTML = issues.length
    ? `<strong>Računar nije kompatibilan</strong><ul>${issues.map(issue => `<li>${issue}</li>`).join("")}</ul>`
    : "";
  document.getElementById("quick-case").textContent = `Kućište: ${caseProduct.name}`;
  document.getElementById("quick-board").textContent = `Ploča: ${board.name}`;
  document.getElementById("quick-clearance").textContent =
    `GPU clearance: ${caseProduct.maxGpu - gpu.length} mm`;
  return issues;
}
// API koji AI asistent koristi za čitanje trenutnog sklopa
window.BUILDWISE_BUILDER = {
  getBuild() {
    const components = {};

    Object.keys(CATEGORIES).forEach(category => {
      const product = selected(category);

      components[category] = {
        id: product.id,
        name: product.name,
        price: product.price,
        socket: product.socket || null,
        ramType: product.ramType || null,
        format: product.format || null,
        length: product.length || null,
        tdp: product.tdp || null,
        watt: product.watt || null,
        capacity: product.capacity || null,
        type: product.type || null,
        height: product.height || null,
        radiator: product.radiator || null
      };
    });

    const total = Object.values(components)
      .reduce((sum, product) => sum + product.price, 0);

    return { components, total };
  },

  getCompatibility() {
    const issues = updateCompatibility();

    return {
      compatible: issues.length === 0,
      issues
    };
  }
};
function openCompatibilityModal() {
  compatibilityModal.classList.add("open");
  compatibilityModal.setAttribute("aria-hidden", "false");
}

function closeCompatibilityModal() {
  compatibilityModal.classList.remove("open");
  compatibilityModal.setAttribute("aria-hidden", "true");
}

function openSpec(category) {
  const product = selected(category);
  document.getElementById("spec-category").textContent = CATEGORIES[category].toUpperCase();
  document.getElementById("spec-name").textContent = product.name;
  document.getElementById("spec-description").textContent = product.description;
  const details = product.specs || {
    "Cijena": `${product.price} KM`,
    "Model": product.id
  };
  details.Brand = product.brand || "Nije naveden";
  document.getElementById("spec-details").innerHTML = Object.entries(details).map(([key, value]) =>
    `<div><dt>${key}</dt><dd>${key === "Izvor cijene" && product.sourceUrl
      ? `<a href="${product.sourceUrl}" target="_blank" rel="noopener noreferrer">${value} ↗</a>`
      : value}</dd></div>`
  ).join("");
  const modal = document.getElementById("spec-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeSpec() {
  const modal = document.getElementById("spec-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function resetBuild() {
  Object.assign(build, INITIAL_BUILD);
  rebuildScene();
  renderTabs();
  renderProducts();
  renderSummary();
  updateCompatibility();
  showToast("Početni sklop vraćen");
}

function exportBuild() {
  const data = {
    generatedAt: new Date().toISOString(),
    components: Object.fromEntries(Object.keys(CATEGORIES).map(category => [category, selected(category)])),
    total: Object.keys(CATEGORIES).reduce((sum, category) => sum + selected(category).price, 0)
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "buildwise-config.json";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Konfiguracija je spremljena");
}

function onPointerDown(event) {
  pointerDownPosition.set(event.clientX, event.clientY);
  pointerMoved = false;
}

function onPointerMove(event) {
  if (pointerDownPosition.distanceTo(new THREE.Vector2(event.clientX, event.clientY)) > 6) {
    pointerMoved = true;
  }
}

function onPointerUp(event) {
  if (pointerMoved || !panelOpen || currentView === "exterior") return;

  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const intersections = raycaster.intersectObjects(componentGroup.children, true);
  const hit = intersections.find(intersection => intersection.object.userData.component);
  if (hit) openSpec(hit.object.userData.component);
}

function resize() {
  const width = viewer.clientWidth;
  const height = viewer.clientHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}

function animate(time) {
  requestAnimationFrame(animate);

  assemblyAnimations = assemblyAnimations.filter(animation => {
    const progress = Math.min(1, (time - animation.startedAt) / animation.duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    animation.mesh.position.lerpVectors(animation.start, animation.end, eased);
    return progress < 1;
  });

  if (cameraAnimation) {
    const progress = Math.min(1, (time - cameraAnimation.startedAt) / cameraAnimation.duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    camera.position.lerpVectors(cameraAnimation.fromPosition, cameraAnimation.toPosition, eased);
    controls.target.lerpVectors(cameraAnimation.fromTarget, cameraAnimation.toTarget, eased);
    if (progress === 1) cameraAnimation = null;
  }

  if (glassPanel) {
    glassPanel.rotation.y = THREE.MathUtils.lerp(glassPanel.rotation.y, panelTargetRotation, .11);
  }

  controls.update();
  renderer.render(scene, camera);
}

document.getElementById("view-exterior").addEventListener("click", () => setView("exterior"));
document.getElementById("view-interior").addEventListener("click", () => setView("interior"));
document.getElementById("view-exploded").addEventListener("click", () => setView("exploded"));
document.getElementById("panel-toggle").addEventListener("click", () => setPanelOpen(!panelOpen));
document.getElementById("reset-camera").addEventListener("click", () => setView(currentView));
document.getElementById("reset-build").addEventListener("click", resetBuild);
document.getElementById("export-build").addEventListener("click", exportBuild);
compatibilityListButton.addEventListener("click", openCompatibilityModal);
document.getElementById("compatibility-modal-close").addEventListener("click", closeCompatibilityModal);
compatibilityModal.addEventListener("click", event => {
  if (event.target === compatibilityModal) closeCompatibilityModal();
});
document.getElementById("spec-close").addEventListener("click", closeSpec);
document.getElementById("spec-modal").addEventListener("click", event => {
  if (event.target.id === "spec-modal") closeSpec();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeSpec();
    closeCompatibilityModal();
  }
});
renderer.domElement.addEventListener("pointerup", onPointerUp);
renderer.domElement.addEventListener("pointerdown", onPointerDown);
renderer.domElement.addEventListener("pointermove", onPointerMove);
window.addEventListener("resize", resize);
window.addEventListener("buildwise:apply-build", event => {
  const requested = event.detail || {};
  Object.keys(CATEGORIES).forEach(category => {
    if (requested[category] && PRODUCTS[category].some(product => product.id === requested[category])) {
      build[category] = requested[category];
    }
  });
  rebuildScene();
  renderTabs();
  renderProducts();
  renderSummary();
  updateCompatibility();
  showToast("AI preporuka primijenjena");
});

renderTabs();
renderProducts();
renderSummary();
rebuildScene();
updateCompatibility();
resize();
setView("interior", false);
requestAnimationFrame(() => loadingOverlay.classList.add("hidden"));
animate(performance.now());
