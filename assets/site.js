/* ==========================================================================
   MOVE Creative — lógica da página de catálogo (index.html)
   ========================================================================== */

let cars = loadCars();

const grid = document.getElementById('carGrid');
const resultCount = document.getElementById('resultCount');
const sortSelect = document.getElementById('sortSelect');

function distMeters(c){ return parseInt(c.dist) || 0; }

function starIcon(){
  return '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6L1.3 7.7l6.1-.6z"/></svg>';
}
function pinIcon(){
  return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 18s6-5.5 6-10a6 6 0 0 0-12 0c0 4.5 6 10 6 10z"/><circle cx="10" cy="8" r="2.2"/></svg>';
}
function heartIcon(){
  return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 17s-6.5-4-8.2-7.8C0.5 6.4 2 3.5 5 3.5c1.8 0 3 1 5 3.2 2-2.2 3.2-3.2 5-3.2 3 0 4.5 2.9 3.2 5.7C16.5 13 10 17 10 17z"/></svg>';
}
function whatsappIcon(){
  return '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5C10 9 9.4 7.6 9.1 7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.5-.3zM12 2C6.5 2 2 6.4 2 12c0 1.9.5 3.7 1.5 5.3L2 22l4.8-1.5c1.5.8 3.3 1.3 5.2 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"/></svg>';
}
function closeIcon(){
  return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l10 10M15 5L5 15"/></svg>';
}

function renderCard(car){
  const el = document.createElement('article');
  el.className = 'car-card';
  el.dataset.body = car.body;
  el.dataset.trans = car.trans;
  el.dataset.fuel = car.fuel;
  el.dataset.brand = car.brand;
  el.dataset.condition = car.condition;

  el.innerHTML = `
    <div class="car-media">
      <span class="chip chip-distance">${pinIcon()} ${car.dist}</span>
      <span class="chip chip-rating">${starIcon()} ${Number(car.rating).toFixed(1)} (${car.reviews})</span>
      <button class="fav-btn" aria-pressed="false" aria-label="Salvar ${car.name} nos favoritos">${heartIcon()}</button>
      <div class="car-illustration" style="color:${car.color}"><svg><use href="#icon-car"/></svg></div>
    </div>
    <div class="car-info">
      <div class="car-name-row">
        <h3>${car.name}</h3>
        <span class="price">${formatPrice(car.price)}</span>
      </div>
      <p class="car-spec">${car.spec}</p>
      <div class="car-meta">
        <span class="tag tag-condition">${car.condition}</span>
        <span class="tag tag-km">${car.km}</span>
      </div>
      <span class="availability ${car.available ? '' : 'off'}"><span class="dot"></span>${car.available ? 'Em estoque' : 'Vendido'}</span>
      <button class="btn-whatsapp" data-car-id="${car.id}">${whatsappIcon()} Falar no WhatsApp</button>
    </div>
  `;

  el.querySelector('.fav-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const btn = e.currentTarget;
    const pressed = btn.getAttribute('aria-pressed') === 'true';
    btn.setAttribute('aria-pressed', String(!pressed));
  });

  el.querySelector('.btn-whatsapp').addEventListener('click', () => openContactModal(car));

  return el;
}

function renderAll(){
  grid.innerHTML = '';
  cars.forEach(car => grid.appendChild(renderCard(car)));
  applyFilters();
}

/* ---------- Brand checklist (gerado a partir dos dados) ---------- */
const brandBox = document.getElementById('brandChecks');
function renderBrandChecks(){
  brandBox.innerHTML = '';
  [...new Set(cars.map(c => c.brand))].sort().forEach(b => {
    const label = document.createElement('label');
    label.className = 'check';
    label.innerHTML = `<input type="checkbox" value="${b}" checked><span>${b}</span>`;
    label.querySelector('input').addEventListener('change', applyFilters);
    brandBox.appendChild(label);
  });
}
renderBrandChecks();

/* ---------- Collapsible groups ---------- */
document.querySelectorAll('.filter-label.toggle').forEach(lbl => {
  lbl.addEventListener('click', () => {
    lbl.closest('.filter-group').classList.toggle('collapsed');
  });
});

/* ---------- Pill groups ---------- */
function setupPillGroup(id, onChange){
  const group = document.getElementById(id);
  group.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      onChange(btn.dataset.val);
    });
  });
}

let conditionFilter = 'any';
setupPillGroup('conditionType', v => { conditionFilter = v; applyFilters(); });

let transFilter = 'Any';
setupPillGroup('transType', v => { transFilter = v; applyFilters(); });

document.getElementById('availableOnly').addEventListener('change', applyFilters);

document.querySelectorAll('[data-filter] input').forEach(cb => {
  cb.addEventListener('change', applyFilters);
});

/* ---------- Price gauge ---------- */
const gaugeBars = document.getElementById('gaugeBars');
const barCount = 44;
const heights = Array.from({length: barCount}, () => 18 + Math.random() * 38);
heights.forEach(h => {
  const bar = document.createElement('span');
  bar.style.height = h + '%';
  gaugeBars.appendChild(bar);
});

const priceMin = document.getElementById('priceMin');
const priceMax = document.getElementById('priceMax');
const trackFill = document.getElementById('trackFill');
const fromVal = document.getElementById('fromVal');
const toVal = document.getElementById('toVal');
const PMIN = 15000, PMAX = 90000;

function updateGauge(){
  let lo = parseFloat(priceMin.value);
  let hi = parseFloat(priceMax.value);
  if (lo > hi) { [lo, hi] = [hi, lo]; }
  fromVal.textContent = formatPrice(lo);
  toVal.textContent = formatPrice(hi);
  const loPct = (lo - PMIN) / (PMAX - PMIN) * 100;
  const hiPct = (hi - PMIN) / (PMAX - PMIN) * 100;
  trackFill.style.left = loPct + '%';
  trackFill.style.width = (hiPct - loPct) + '%';
  [...gaugeBars.children].forEach((bar, i) => {
    const pct = i / (barCount - 1) * 100;
    bar.classList.toggle('in-range', pct >= loPct && pct <= hiPct);
  });
  applyFilters();
}
priceMin.addEventListener('input', updateGauge);
priceMax.addEventListener('input', updateGauge);

/* ---------- Reset all ---------- */
document.getElementById('resetAll').addEventListener('click', () => {
  document.querySelectorAll('[data-filter] input, #brandChecks input').forEach(cb => cb.checked = true);
  document.getElementById('availableOnly').checked = false;
  priceMin.value = PMIN; priceMax.value = PMAX;
  document.querySelectorAll('#transType button').forEach(b => b.classList.remove('active'));
  document.querySelector('#transType button[data-val="Any"]').classList.add('active');
  transFilter = 'Any';
  document.querySelectorAll('#conditionType button').forEach(b => b.classList.remove('active'));
  document.querySelector('#conditionType button[data-val="any"]').classList.add('active');
  conditionFilter = 'any';
  updateGauge();
});

/* ---------- Sort ---------- */
sortSelect.addEventListener('change', applyFilters);

/* ---------- Filtering core ---------- */
function getCheckedValues(selector){
  return [...document.querySelectorAll(selector)].filter(i => i.checked).map(i => i.value);
}

function getVisibleCars(){
  const bodyVals = getCheckedValues('[data-filter="body"] input');
  const fuelVals = getCheckedValues('[data-filter="fuel"] input');
  const brandVals = getCheckedValues('#brandChecks input');
  const availOnly = document.getElementById('availableOnly').checked;
  const lo = Math.min(parseFloat(priceMin.value), parseFloat(priceMax.value));
  const hi = Math.max(parseFloat(priceMin.value), parseFloat(priceMax.value));

  let list = cars.filter(car =>
    bodyVals.includes(car.body) &&
    fuelVals.includes(car.fuel) &&
    brandVals.includes(car.brand) &&
    (transFilter === 'Any' || car.trans === transFilter) &&
    (conditionFilter === 'any' || car.condition === conditionFilter) &&
    car.price >= lo && car.price <= hi &&
    (!availOnly || car.available)
  );

  switch(sortSelect.value){
    case 'price-asc': list.sort((a,b) => a.price - b.price); break;
    case 'price-desc': list.sort((a,b) => b.price - a.price); break;
    case 'rating': list.sort((a,b) => b.rating - a.rating); break;
    default: list.sort((a,b) => distMeters(a) - distMeters(b));
  }
  return list;
}

function applyFilters(){
  const visibleNames = new Set(getVisibleCars().map(c => c.id));
  let shown = 0;
  [...grid.children].forEach(card => {
    if (!card.dataset) return;
  });
  [...grid.querySelectorAll('.car-card')].forEach(card => {
    const btn = card.querySelector('.btn-whatsapp');
    const id = btn ? btn.dataset.carId : null;
    const match = visibleNames.has(id);
    card.style.display = match ? '' : 'none';
    if (match) shown++;
  });

  const order = getVisibleCars().map(c => c.id);
  order.forEach(id => {
    const card = [...grid.querySelectorAll('.car-card')].find(c => c.querySelector('.btn-whatsapp').dataset.carId === id);
    if (card) grid.appendChild(card);
  });

  resultCount.textContent = shown;

  let empty = grid.querySelector('.empty-state');
  if (shown === 0){
    if (!empty){
      empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML = '<h3>Nenhum veículo corresponde a esses filtros</h3><p>Tente ampliar a faixa de preço ou limpar algum filtro.</p>';
      grid.appendChild(empty);
    }
  } else if (empty){
    empty.remove();
  }
}

/* ---------- Contact modal (escolha o vendedor) ---------- */
const contactOverlay = document.getElementById('contactOverlay');
const modalCarChip = document.getElementById('modalCarChip');
const sellerList = document.getElementById('sellerList');

function initials(name){
  return name.trim().split(/\s+/).map(p => p[0]).join('').slice(0,2).toUpperCase();
}

function openContactModal(car){
  modalCarChip.innerHTML = `
    <span class="swatch" style="background:${car.color}"></span>
    <div class="info"><b>${car.name}</b><span>${formatPrice(car.price)} · ${car.condition}</span></div>
  `;
  sellerList.innerHTML = SELLERS.map(s => `
    <a class="seller-btn" href="${buildWhatsappLink(s.phone, car)}" target="_blank" rel="noopener">
      <span class="seller-avatar">${initials(s.name)}</span>
      <span class="seller-info"><b>${s.name}</b><span>${s.role}</span></span>
      <span class="wa-icon">${whatsappIcon()}</span>
    </a>
  `).join('');
  contactOverlay.classList.add('show');
}
function closeContactModal(){
  contactOverlay.classList.remove('show');
}
document.getElementById('modalCloseBtn').addEventListener('click', closeContactModal);
contactOverlay.addEventListener('click', (e) => {
  if (e.target === contactOverlay) closeContactModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeContactModal();
});

/* ---------- Clock ---------- */
function tick(){
  const now = new Date();
  const opts = {hour:'2-digit', minute:'2-digit', hour12:true};
  const clockEl = document.getElementById('clock');
  if (clockEl) clockEl.textContent = now.toLocaleTimeString('pt-BR', opts);
}
setInterval(tick, 30000);
tick();

/* ---------- Init ---------- */
renderAll();
updateGauge();
