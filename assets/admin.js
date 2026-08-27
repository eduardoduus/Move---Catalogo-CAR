/* ==========================================================================
   MOVE Creative — painel administrativo (admin.html)
   Troque a senha abaixo por uma de sua escolha antes de publicar o site.
   ========================================================================== */

const ADMIN_PASSWORD = "goiania2026";
const SESSION_KEY = "move_creative_admin_unlocked";

const lockScreen = document.getElementById('lockScreen');
const adminShell = document.getElementById('adminShell');
const pwInput = document.getElementById('pwInput');
const pwError = document.getElementById('pwError');
const pwForm = document.getElementById('pwForm');

function unlock(){
  lockScreen.style.display = 'none';
  adminShell.style.display = 'block';
  renderTable();
}

if (sessionStorage.getItem(SESSION_KEY) === '1') {
  unlock();
}

pwForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pwInput.value === ADMIN_PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, '1');
    pwError.classList.remove('show');
    unlock();
  } else {
    pwError.classList.add('show');
    pwInput.value = '';
    pwInput.focus();
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  sessionStorage.removeItem(SESSION_KEY);
  location.reload();
});

/* ---------- Estado ---------- */
let cars = loadCars();

const tableBody = document.getElementById('tableBody');
const totalCount = document.getElementById('totalCount');

function editIcon(){ return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.5 3.5l3 3L6 17l-3.6.7L3 14z"/></svg>'; }
function trashIcon(){ return '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 6h12M8 6V4.5A1.5 1.5 0 0 1 9.5 3h1A1.5 1.5 0 0 1 12 4.5V6m-6 0 .6 10a1.5 1.5 0 0 0 1.5 1.4h4a1.5 1.5 0 0 0 1.5-1.4L14 6"/></svg>'; }

function renderTable(){
  totalCount.textContent = cars.length;

  if (cars.length === 0){
    tableBody.innerHTML = '<div class="admin-empty">Nenhum veículo no catálogo. Clique em "Adicionar veículo" para começar.</div>';
    return;
  }

  tableBody.innerHTML = cars.map(car => `
    <div class="admin-row" data-id="${car.id}">
      <span class="swatch" style="background:${car.color}"></span>
      <div>
        <div class="name">${car.name}</div>
        <div class="sub">${car.spec}</div>
      </div>
      <div class="col-brand">
        <div>${car.brand} · ${car.body}</div>
        <div class="sub">${car.trans} · ${car.fuel}</div>
      </div>
      <div class="col-condition">
        <div>${formatPrice(car.price)}</div>
        <div class="sub">${car.condition} · ${car.km}</div>
      </div>
      <div>
        <span class="badge ${car.available ? 'badge-in' : 'badge-out'}">${car.available ? 'Em estoque' : 'Vendido'}</span>
      </div>
      <div class="row-actions">
        <button class="edit-btn" title="Editar" aria-label="Editar ${car.name}">${editIcon()}</button>
        <button class="remove-btn" title="Remover" aria-label="Remover ${car.name}">${trashIcon()}</button>
      </div>
    </div>
  `).join('');

  tableBody.querySelectorAll('.edit-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.closest('.admin-row').dataset.id;
      openForm(cars.find(c => c.id === id));
    });
  });
  tableBody.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.closest('.admin-row').dataset.id;
      const car = cars.find(c => c.id === id);
      if (car && confirm(`Remover "${car.name}" do catálogo?`)) {
        cars = cars.filter(c => c.id !== id);
        saveCars(cars);
        renderTable();
      }
    });
  });
}

/* ---------- Formulário (adicionar / editar) ---------- */
const formOverlay = document.getElementById('formOverlay');
const carForm = document.getElementById('carForm');
const formTitle = document.getElementById('formTitle');
let editingId = null;

function openForm(car){
  editingId = car ? car.id : null;
  formTitle.textContent = car ? 'Editar veículo' : 'Adicionar veículo';
  carForm.reset();

  const f = carForm.elements;
  f.name.value = car ? car.name : '';
  f.spec.value = car ? car.spec : '';
  f.brand.value = car ? car.brand : '';
  f.body.value = car ? car.body : 'Sedan';
  f.trans.value = car ? car.trans : 'Automatic';
  f.fuel.value = car ? car.fuel : 'Gasoline';
  f.price.value = car ? car.price : '';
  f.condition.value = car ? car.condition : 'Novo';
  f.km.value = car ? car.km : '0 km';
  f.rating.value = car ? car.rating : '4.5';
  f.reviews.value = car ? car.reviews : '0';
  f.dist.value = car ? car.dist : '100m (3 min)';
  f.color.value = car ? car.color : '#2F5FBF';
  f.available.checked = car ? car.available : true;

  formOverlay.classList.add('show');
  f.name.focus();
}
function closeForm(){
  formOverlay.classList.remove('show');
  editingId = null;
}

document.getElementById('addCarBtn').addEventListener('click', () => openForm(null));
document.getElementById('formCloseBtn').addEventListener('click', closeForm);
document.getElementById('formCancelBtn').addEventListener('click', closeForm);
formOverlay.addEventListener('click', (e) => { if (e.target === formOverlay) closeForm(); });

carForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = carForm.elements;
  const data = {
    id: editingId || makeId(),
    name: f.name.value.trim(),
    spec: f.spec.value.trim(),
    brand: f.brand.value.trim(),
    body: f.body.value,
    trans: f.trans.value,
    fuel: f.fuel.value,
    price: Number(f.price.value) || 0,
    condition: f.condition.value,
    km: f.km.value.trim() || '0 km',
    rating: Number(f.rating.value) || 0,
    reviews: Number(f.reviews.value) || 0,
    dist: f.dist.value.trim() || '100m (3 min)',
    color: f.color.value,
    available: f.available.checked,
  };

  if (!data.name || !data.brand) {
    alert('Preencha ao menos o nome e a marca do veículo.');
    return;
  }

  if (editingId) {
    cars = cars.map(c => c.id === editingId ? data : c);
  } else {
    cars.push(data);
  }
  saveCars(cars);
  renderTable();
  closeForm();
});

/* ---------- Restaurar catálogo padrão ---------- */
document.getElementById('resetCatalogBtn').addEventListener('click', () => {
  if (confirm('Isso vai substituir o catálogo atual pelo catálogo padrão de 18 veículos. Continuar?')) {
    cars = resetCars();
    renderTable();
  }
});
