/* ==========================================================================
   MOVE Creative — dados dos veículos, persistência e configuração de vendedores
   Este arquivo é compartilhado entre index.html (catálogo) e admin.html (painel).
   ========================================================================== */

const STORAGE_KEY = "move_creative_cars_v1";

/* ---- Catálogo padrão (usado na primeira visita e no "Restaurar padrão") ---- */
const SEED_CARS = [
  { id: "audi-a4", name: "Audi A4", spec: "2.0 TFSI Sport (249 cv, Quattro)", brand: "Audi", body: "Sedan", trans: "Automatic", fuel: "Gasoline", price: 42000, condition: "Seminovo", km: "28.400 km", rating: 4.7, reviews: 109, dist: "120m (4 min)", color: "#2F5FBF", available: true },
  { id: "opel-insignia", name: "Opel Insignia", spec: "2.0 Turbo Grand Sport (230 cv, AWD)", brand: "Opel", body: "Sedan", trans: "Automatic", fuel: "Gasoline", price: 27500, condition: "Seminovo", km: "41.200 km", rating: 4.0, reviews: 57, dist: "250m (8 min)", color: "#AEB3BB", available: true },
  { id: "mini-countryman", name: "Mini Countryman", spec: "Cooper S ALL4 (189 cv)", brand: "Mini", body: "Crossover", trans: "Automatic", fuel: "Gasoline", price: 34500, condition: "Novo", km: "0 km", rating: 4.9, reviews: 142, dist: "180m (5 min)", color: "#2F6B4F", available: true },
  { id: "mazda-6", name: "Mazda 6", spec: "2.5 Turbo Premium (250 cv, AWD)", brand: "Mazda", body: "Sedan", trans: "Automatic", fuel: "Gasoline", price: 29800, condition: "Seminovo", km: "19.700 km", rating: 5.0, reviews: 766, dist: "90m (3 min)", color: "#C0392B", available: true },
  { id: "cadillac-escalade", name: "Cadillac Escalade", spec: "6.2L V8 Platinum (420 cv, 4WD)", brand: "Cadillac", body: "Van", trans: "Automatic", fuel: "Gasoline", price: 88000, condition: "Novo", km: "0 km", rating: 4.6, reviews: 54, dist: "320m (10 min)", color: "#1C1C1C", available: false },
  { id: "ford-focus-st", name: "Ford Focus ST", spec: "2.3 EcoBoost (280 cv, FWD)", brand: "Ford", body: "Hatchback", trans: "Manual", fuel: "Gasoline", price: 29500, condition: "Seminovo", km: "33.900 km", rating: 4.7, reviews: 150, dist: "140m (5 min)", color: "#2E4C9A", available: true },
  { id: "tesla-model-s", name: "Tesla Model S", spec: "Long Range (670 cv, AWD)", brand: "Tesla", body: "Sedan", trans: "Automatic", fuel: "Electric", price: 79000, condition: "Novo", km: "0 km", rating: 4.1, reviews: 298, dist: "200m (6 min)", color: "#E4E4E4", available: true },
  { id: "mazda-3-hatch", name: "Mazda 3 Hatchback", spec: "2.5 Skyactiv-G Select (186 cv, FWD)", brand: "Mazda", body: "Hatchback", trans: "Automatic", fuel: "Gasoline", price: 24500, condition: "Seminovo", km: "15.100 km", rating: 5.0, reviews: 987, dist: "150m (5 min)", color: "#2C6FBF", available: true },
  { id: "vw-tiguan", name: "VW Tiguan", spec: "2.0 TSI R-Line (184 cv, 4Motion)", brand: "Volkswagen", body: "Crossover", trans: "Automatic", fuel: "Gasoline", price: 33500, condition: "Novo", km: "0 km", rating: 4.6, reviews: 118, dist: "280m (9 min)", color: "#D9D9D9", available: true },
  { id: "porsche-macan", name: "Porsche Macan", spec: "2.0 Turbo (261 cv, AWD)", brand: "Porsche", body: "Crossover", trans: "Automatic", fuel: "Gasoline", price: 62000, condition: "Novo", km: "0 km", rating: 4.8, reviews: 201, dist: "110m (4 min)", color: "#57606B", available: true },
  { id: "hyundai-tucson", name: "Hyundai Tucson", spec: "2.0 CRDi (185 cv, AWD)", brand: "Hyundai", body: "Crossover", trans: "Automatic", fuel: "Diesel", price: 29000, condition: "Seminovo", km: "52.300 km", rating: 4.4, reviews: 88, dist: "300m (9 min)", color: "#2F7A6E", available: true },
  { id: "bmw-3-series", name: "BMW 3 Series", spec: "330i M Sport (255 cv, RWD)", brand: "BMW", body: "Sedan", trans: "Automatic", fuel: "Gasoline", price: 45000, condition: "Novo", km: "0 km", rating: 4.8, reviews: 175, dist: "175m (6 min)", color: "#1F3A63", available: true },
  { id: "jeep-wrangler", name: "Jeep Wrangler", spec: "3.6L Rubicon (285 cv, 4x4)", brand: "Jeep", body: "Wagon", trans: "Manual", fuel: "Gasoline", price: 41500, condition: "Seminovo", km: "22.800 km", rating: 4.5, reviews: 97, dist: "260m (8 min)", color: "#C97A2B", available: true },
  { id: "chevrolet-camaro", name: "Chevrolet Camaro", spec: "6.2L V8 SS (455 cv, RWD)", brand: "Chevrolet", body: "Sport coupe", trans: "Manual", fuel: "Gasoline", price: 47000, condition: "Novo", km: "0 km", rating: 4.9, reviews: 210, dist: "130m (4 min)", color: "#D9491C", available: true },
  { id: "nissan-leaf", name: "Nissan Leaf", spec: "62 kWh e+ (214 cv, FWD)", brand: "Nissan", body: "Hatchback", trans: "Automatic", fuel: "Electric", price: 29000, condition: "Seminovo", km: "11.400 km", rating: 4.2, reviews: 63, dist: "210m (7 min)", color: "#E8E8E8", available: true },
  { id: "peugeot-208", name: "Peugeot 208", spec: "1.2 PureTech Flex (130 cv, FWD)", brand: "Peugeot", body: "Hatchback", trans: "Manual", fuel: "Flex Fuel (E85)", price: 21500, condition: "Seminovo", km: "38.600 km", rating: 4.0, reviews: 44, dist: "190m (6 min)", color: "#B23A2E", available: true },
  { id: "ram-1500", name: "Ram 1500", spec: "5.7L HEMI Laramie (395 cv, 4WD)", brand: "Ram", body: "Pickup", trans: "Automatic", fuel: "Gasoline", price: 52000, condition: "Novo", km: "0 km", rating: 4.5, reviews: 76, dist: "350m (11 min)", color: "#4A4E57", available: false },
  { id: "honda-civic", name: "Honda Civic", spec: "1.5 Turbo Sport (180 cv, FWD)", brand: "Honda", body: "Coupe", trans: "Manual", fuel: "Gasoline", price: 26000, condition: "Seminovo", km: "46.900 km", rating: 4.6, reviews: 132, dist: "160m (5 min)", color: "#B0B4BA", available: true },
];

/* ---- Vendedores para o pop-up "Falar no WhatsApp" ----
   IMPORTANTE: troque os números abaixo pelos números reais da equipe.
   Formato: código do país (55) + DDD + número, tudo junto, sem espaços/traços/+.
   Ex.: (62) 99999-8888  =>  "5562999998888"                                   */
const SELLERS = [
  { name: "Rodrigo", role: "Vendas — SUVs e picapes", phone: "5562999990001" },
  { name: "Alysson", role: "Vendas — Sedãs e hatches", phone: "5562999990002" },
  { name: "Eduardo", role: "Vendas — Elétricos e premium", phone: "5562999990003" },
];

/* ---- Helpers de persistência (localStorage) ---- */
function loadCars() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error("Falha ao ler catálogo salvo:", e);
  }
  return JSON.parse(JSON.stringify(SEED_CARS));
}

function saveCars(cars) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
    return true;
  } catch (e) {
    console.error("Falha ao salvar catálogo:", e);
    return false;
  }
}

function resetCars() {
  localStorage.removeItem(STORAGE_KEY);
  return loadCars();
}

/* ---- Helpers de formatação ---- */
function formatPrice(n) {
  return "$" + Math.round(Number(n) || 0).toLocaleString("pt-BR");
}

function makeId() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return "car-" + Date.now() + "-" + Math.floor(Math.random() * 10000);
}

/* ---- Link do WhatsApp já preenchido com o carro escolhido ---- */
function buildWhatsappLink(phone, car) {
  const msg = `Olá! Vim pelo site da MOVE Creative e tenho interesse no ${car.name} (${car.spec}) — ${formatPrice(car.price)}. Podemos conversar?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}
