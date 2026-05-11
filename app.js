// ===================== DATA STORE =====================
const DB = {
  _data: null,
  get() {
    if (!this._data) {
      const raw = localStorage.getItem('sigr_data');
      this._data = raw ? JSON.parse(raw) : this._defaults();
    }
    return this._data;
  },
  save() { localStorage.setItem('sigr_data', JSON.stringify(this._data)); },
  _defaults() {
    return {
      users: [
        { id: 1, name: 'Admin', email: 'admin@rest.com', password: '1234', role: 'admin', active: true },
        { id: 2, name: 'Mesero Juan', email: 'mesero@rest.com', password: '1234', role: 'mesero', active: true },
      ],
      categories: [
        { id: 1, name: 'Entradas', desc: 'Para empezar' },
        { id: 2, name: 'Platos Fuertes', desc: 'Nuestra especialidad' },
        { id: 3, name: 'Bebidas', desc: 'Refrescantes' },
        { id: 4, name: 'Postres', desc: 'Dulces tentaciones' },
      ],
      menuItems: [
        { id: 1, name: 'Ceviche', categoryId: 1, price: 12.50, desc: 'Ceviche clásico peruano', image: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=400&h=300&fit=crop' },
        { id: 2, name: 'Lomo Saltado', categoryId: 2, price: 18.00, desc: 'Carne salteada con verduras', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop' },
        { id: 3, name: 'Pisco Sour', categoryId: 3, price: 8.50, desc: 'Cóctel bandera del Perú', image: 'https://images.unsplash.com/photo-1556888335-3f2e6f5f7b9c?w=400&h=300&fit=crop' },
        { id: 4, name: 'Suspiro Limeño', categoryId: 4, price: 7.00, desc: 'Postre tradicional peruano', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop' },
        { id: 5, name: 'Papas a la Huancaína', categoryId: 1, price: 9.00, desc: 'Papas con crema de ají amarillo', image: 'https://images.unsplash.com/photo-1585109649130-b4c2decc53b2?w=400&h=300&fit=crop' },
        { id: 6, name: 'Arroz con Pollo', categoryId: 2, price: 16.00, desc: 'Arroz amarillo con pollo tierno', image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=300&fit=crop' },
        { id: 7, name: 'Chicha Morada', categoryId: 3, price: 5.00, desc: 'Bebida refrescante de maíz morado', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop' },
        { id: 8, name: 'Tres Leches', categoryId: 4, price: 8.00, desc: 'Pastel bañado en tres leches', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop' },
      ],
      orders: [],
      orderIdCounter: 1,
      reservations: [],
      resIdCounter: 1,
      cashClosures: [],
    };
  },
  getNextId(collection) {
    const data = this.get();
    if (collection === 'orders') return ++data.orderIdCounter;
    if (collection === 'reservations') return ++data.resIdCounter;
    const max = data[collection].reduce((m, i) => Math.max(m, i.id), 0);
    return max + 1;
  }
};

// ===================== AUTH / STAFF LOGIN =====================
let currentUser = null;

function showStaffLogin() {
  document.getElementById('login-overlay').classList.add('show');
  document.getElementById('login-modal').classList.add('show');
}

function closeStaffLogin() {
  document.getElementById('login-overlay').classList.remove('show');
  document.getElementById('login-modal').classList.remove('show');
  document.getElementById('login-error').style.display = 'none';
}

function login() {
  // Reset ALL nav items before filtering by new role — fixes role-switch bug
  document.querySelectorAll('.nav-item').forEach(n => n.style.display = '');

  const username = document.getElementById('login-user').value.trim().toLowerCase();
  const password = document.getElementById('login-pass').value;
  const data = DB.get();
  const user = data.users.find(u => u.name.toLowerCase().includes(username) && u.password === password && u.active);
  if (!user) {
    const el = document.getElementById('login-error');
    el.textContent = 'Usuario o contraseña incorrectos';
    el.style.display = 'block';
    return;
  }
  document.getElementById('login-error').style.display = 'none';
  currentUser = user;
  closeStaffLogin();
  document.getElementById('client-view').style.display = 'none';
  document.getElementById('staff-view').style.display = 'flex';
  document.getElementById('sidebar-user-info').textContent = `${user.name} (${user.role})`;

  // Re-filter nav for the new user role
  filterNavByRole();
  setupNavigation();
  loadAllStaffModules();
}

function logout() {
  currentUser = null;
  document.getElementById('staff-view').style.display = 'none';
  document.getElementById('client-view').style.display = 'flex';
  // Reset client reservation state
  document.getElementById('client-reservation-result').style.display = 'none';
  document.getElementById('reserve-form-card').style.display = 'block';
}

function switchToClientView() {
  document.getElementById('staff-view').style.display = 'none';
  document.getElementById('client-view').style.display = 'flex';
}

function filterNavByRole() {
  document.querySelectorAll('.nav-item').forEach(el => {
    const roles = el.dataset.roles;
    if (roles && !roles.split(',').includes(currentUser.role)) {
      el.style.display = 'none';
    }
  });
  // Activate first visible nav item
  const first = document.querySelector('.nav-item:not([style*="display: none"])');
  if (first) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    first.classList.add('active');
    document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
    const mod = document.getElementById(`module-${first.dataset.module}`);
    if (mod) mod.classList.add('active');
  }
}

function setupNavigation() {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.removeEventListener('click', handleNavClick);
    el.addEventListener('click', handleNavClick);
  });
}

function handleNavClick(e) {
  e.preventDefault();
  if (this.style.display === 'none') return;
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  this.classList.add('active');
  document.querySelectorAll('.module').forEach(m => m.classList.remove('active'));
  const mod = document.getElementById(`module-${this.dataset.module}`);
  if (mod) mod.classList.add('active');
  loadStaffModule(this.dataset.module);
}

function loadStaffModule(name) {
  switch (name) {
    case 'dashboard': loadDashboard(); break;
    case 'pos': loadPOS(); break;
    case 'orders': loadOrdersTable(); break;
    case 'reservations': loadReservationsTable(); break;
    case 'menu': loadStaffMenuGrid(); break;
    case 'users': loadUsersTable(); break;
    case 'cash': loadCashModule(); break;
    case 'reports': renderReports(); break;
  }
}

function loadAllStaffModules() {
  loadDashboard(); loadPOS(); loadOrdersTable(); loadReservationsTable();
  loadStaffMenuGrid(); loadUsersTable(); loadCashModule(); renderReports();
}

// ===================== DASHBOARD (staff) =====================
function loadDashboard() {
  const data = DB.get();
  const today = new Date().toISOString().split('T')[0];
  const todayOrders = data.orders.filter(o => o.date === today);
  const todayReservations = data.reservations.filter(r => r.date === today);
  const activeOrders = data.orders.filter(o => o.status !== 'delivered' && o.status !== 'paid' && o.status !== 'cancelled');
  const revenue = todayOrders.filter(o => o.status === 'delivered' || o.status === 'paid').reduce((s, o) => s + o.total, 0);

  document.getElementById('stat-orders-today').textContent = todayOrders.length;
  document.getElementById('stat-reservations').textContent = todayReservations.length;
  document.getElementById('stat-revenue').textContent = `$${revenue.toFixed(2)}`;
  document.getElementById('stat-active-orders').textContent = activeOrders.length;
  document.getElementById('dashboard-greeting').textContent = `Bienvenido, ${currentUser.name}`;

  const dbBody = document.getElementById('dashboard-orders-body');
  dbBody.innerHTML = todayOrders.slice(-5).reverse().map(o =>
    `<tr><td>#${o.id}</td><td>Mesa ${o.table}</td><td>$${o.total.toFixed(2)}</td><td><span class="badge badge-${o.status}">${statusLabel(o.status)}</span></td></tr>`
  ).join('') || '<tr><td colspan="4" class="text-muted text-center">Sin pedidos hoy</td></tr>';

  const drBody = document.getElementById('dashboard-reservations-body');
  drBody.innerHTML = data.reservations.filter(r => r.date >= today).sort((a,b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)).slice(0,5).map(r =>
    `<tr><td>${r.customer}</td><td>Mesa ${r.table}</td><td>${r.time}</td><td><span class="badge badge-${r.status}">${statusLabel(r.status)}</span></td></tr>`
  ).join('') || '<tr><td colspan="4" class="text-muted text-center">Sin reservas próximas</td></tr>';
}

// ===================== STAFF POS =====================
let posCart = [];
let posSelectedCategory = null;

function loadPOS() {
  posSelectedCategory = null;
  renderPOSCategories();
  renderPOSItems();
  renderPOSCart();
}

function renderPOSCategories() {
  const data = DB.get();
  const container = document.getElementById('pos-categories');
  container.innerHTML =
    `<button class="btn ${!posSelectedCategory ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="selectPOSCategory(null)">Todos</button>` +
    data.categories.map(c =>
      `<button class="btn ${posSelectedCategory === c.id ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="selectPOSCategory(${c.id})">${c.name}</button>`
    ).join('');
}

function selectPOSCategory(id) {
  posSelectedCategory = id;
  renderPOSCategories();
  renderPOSItems();
}

function renderPOSItems() {
  const data = DB.get();
  let items = data.menuItems;
  if (posSelectedCategory) items = items.filter(i => i.categoryId === posSelectedCategory);
  const container = document.getElementById('pos-items');
  container.innerHTML = items.map(item =>
    `<div class="pos-item" onclick="addToCart(${item.id})">
      <div class="pos-item-name">${item.name}</div>
      <div class="pos-item-price">$${item.price.toFixed(2)}</div>
      <div class="pos-item-desc">${item.desc || ''}</div>
    </div>`
  ).join('') || '<p class="text-muted" style="grid-column:1/-1;text-align:center;padding:2rem;">Sin platos</p>';
}

function addToCart(itemId) {
  const data = DB.get();
  const item = data.menuItems.find(i => i.id === itemId);
  if (!item) return;
  const existing = posCart.find(c => c.itemId === itemId);
  if (existing) existing.qty++;
  else posCart.push({ itemId: item.id, name: item.name, price: item.price, qty: 1, image: item.image || '' });
  renderPOSCart();
}

function updateCartQty(itemId, delta) {
  const ex = posCart.find(c => c.itemId === itemId);
  if (!ex) return;
  ex.qty += delta;
  if (ex.qty <= 0) posCart = posCart.filter(c => c.itemId !== itemId);
  renderPOSCart();
}

function removeFromCart(itemId) {
  posCart = posCart.filter(c => c.itemId !== itemId);
  renderPOSCart();
}

function renderPOSCart() {
  const container = document.getElementById('pos-cart-items');
  const totalEl = document.getElementById('pos-cart-total');
  const total = posCart.reduce((s, c) => s + c.price * c.qty, 0);
  totalEl.textContent = `$${total.toFixed(2)}`;
  if (posCart.length === 0) {
    container.innerHTML = '<p class="text-muted" style="text-align:center;padding:2rem;">Selecciona platos del menú</p>';
    return;
  }
  container.innerHTML = posCart.map(c =>
    `<div class="pos-cart-item">
      <div class="pos-cart-item-info"><strong>${c.name}</strong><br><small>$${c.price.toFixed(2)}</small></div>
      <div class="pos-cart-item-qty">
        <button onclick="updateCartQty(${c.itemId},-1)">−</button>
        <span>${c.qty}</span>
        <button onclick="updateCartQty(${c.itemId},1)">+</button>
      </div>
      <div style="font-weight:600;min-width:55px;text-align:right;">$${(c.price*c.qty).toFixed(2)}</div>
      <span class="pos-cart-item-remove" onclick="removeFromCart(${c.itemId})">&times;</span>
    </div>`
  ).join('');
}

function placeOrder() {
  if (posCart.length === 0) { alert('Agrega al menos un plato al pedido.'); return; }
  const table = parseInt(document.getElementById('pos-table').value) || 1;
  const data = DB.get();
  const total = Math.round(posCart.reduce((s, c) => s + c.price * c.qty, 0) * 100) / 100;
  data.orders.push({
    id: DB.getNextId('orders'),
    table, source: 'staff',
    items: posCart.map(c => ({ ...c })),
    total, status: 'pending',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    createdBy: currentUser.name,
  });
  DB.save();
  posCart = [];
  renderPOSCart();
  loadDashboard(); loadOrdersTable(); loadCashModule();
  alert(`Pedido #${data.orders[data.orders.length-1].id} creado.`);
}

// ===================== ORDERS (staff) =====================
function loadOrdersTable() {
  const data = DB.get();
  const tbody = document.getElementById('orders-table-body');
  tbody.innerHTML = [...data.orders].reverse().map(o =>
    `<tr>
      <td>#${o.id}</td>
      <td>Mesa ${o.table}</td>
      <td>${o.items.map(i => `${i.name} x${i.qty}`).join(', ')}</td>
      <td>$${o.total.toFixed(2)}</td>
      <td><span class="badge badge-${o.status}">${statusLabel(o.status)}</span></td>
      <td>${o.date} ${o.time || ''}</td>
      <td>
        <select onchange="updateOrderStatus(${o.id}, this.value)" style="padding:4px;font-size:0.8rem;border:1px solid var(--border);border-radius:4px;">
          ${['pending','preparing','ready','delivered','paid','cancelled'].map(s =>
            `<option value="${s}" ${o.status===s?'selected':''}>${statusLabel(s)}</option>`
          ).join('')}
        </select>
      </td>
    </tr>`
  ).join('') || '<tr><td colspan="7" class="text-muted text-center">No hay pedidos</td></tr>';
}

function updateOrderStatus(id, status) {
  const data = DB.get();
  const o = data.orders.find(o => o.id === id);
  if (o) { o.status = status; DB.save(); loadDashboard(); loadOrdersTable(); loadCashModule(); }
}

function statusLabel(s) {
  const m = { pending: 'Pendiente', preparing: 'Preparando', ready: 'Listo', delivered: 'Entregado', paid: 'Pagado', cancelled: 'Cancelado', active: 'Activa', completed: 'Completada' };
  return m[s] || s;
}

// ===================== RESERVATIONS (staff) =====================
function loadReservationsTable() {
  const data = DB.get();
  const tbody = document.getElementById('reservations-table-body');
  tbody.innerHTML = [...data.reservations].reverse().map(r =>
    `<tr>
      <td>#${r.id}</td><td>${r.customer}</td><td>${r.phone || '-'}</td>
      <td>Mesa ${r.table}</td><td>${r.guests}</td><td>${r.date}</td><td>${r.time}</td>
      <td><span class="badge badge-${r.status}">${statusLabel(r.status)}</span></td>
      <td>
        <select onchange="updateResStatus(${r.id}, this.value)" style="padding:4px;font-size:0.8rem;border:1px solid var(--border);border-radius:4px;">
          <option value="active" ${r.status==='active'?'selected':''}>Activa</option>
          <option value="completed" ${r.status==='completed'?'selected':''}>Completada</option>
          <option value="cancelled" ${r.status==='cancelled'?'selected':''}>Cancelada</option>
        </select>
      </td>
    </tr>`
  ).join('') || '<tr><td colspan="9" class="text-muted text-center">No hay reservas</td></tr>';
}

function updateResStatus(id, s) {
  const data = DB.get();
  const r = data.reservations.find(r => r.id === id);
  if (r) { r.status = s; DB.save(); loadReservationsTable(); loadDashboard(); }
}

function saveReservation() {
  const customer = document.getElementById('res-customer').value.trim();
  if (!customer) { alert('El nombre del cliente es obligatorio.'); return; }
  const data = DB.get();
  data.reservations.push({
    id: DB.getNextId('reservations'),
    customer, phone: document.getElementById('res-phone').value.trim(),
    table: parseInt(document.getElementById('res-table').value) || 1,
    guests: parseInt(document.getElementById('res-guests').value) || 2,
    date: document.getElementById('res-date').value,
    time: document.getElementById('res-time').value, status: 'active',
    createdBy: currentUser ? currentUser.name : 'Cliente',
  });
  DB.save();
  closeModal();
  loadReservationsTable(); loadDashboard();
  alert('Reserva creada.');
}

// ===================== MENU (staff CRUD) =====================
function loadStaffMenuGrid() {
  const data = DB.get();
  const container = document.getElementById('staff-menu-grid');
  // Refresh category dropdown
  const sel = document.getElementById('menu-category-select');
  if (sel) sel.innerHTML = data.categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  container.innerHTML = data.menuItems.map(item => {
    const cat = data.categories.find(c => c.id === item.categoryId);
    return `<div class="staff-menu-card">
      <img class="staff-menu-card-img" src="${item.image || ''}" alt="${item.name}" onerror="this.style.display='none'">
      <div class="staff-menu-card-body">
        <h4>${item.name}</h4>
        <p>${item.desc || ''}${cat ? ` · ${cat.name}` : ''}</p>
      </div>
      <div class="staff-menu-card-footer">
        <span class="staff-menu-card-price">$${item.price.toFixed(2)}</span>
        <div style="display:flex;gap:0.4rem;">
          <button class="btn btn-sm btn-secondary" onclick="editMenuItem(${item.id})">✏️</button>
          <button class="btn btn-sm btn-danger" onclick="deleteMenuItem(${item.id})">🗑️</button>
        </div>
      </div>
    </div>`;
  }).join('') || '<p class="text-muted text-center" style="padding:2rem;">Sin platos registrados. ¡Agrega uno!</p>';
}

function saveMenuItem() {
  const name = document.getElementById('menu-name').value.trim();
  if (!name) { alert('El nombre es obligatorio.'); return; }
  const data = DB.get();
  const editId = document.getElementById('menu-edit-id').value;
  const item = {
    name, categoryId: parseInt(document.getElementById('menu-category-select').value),
    price: parseFloat(document.getElementById('menu-price').value) || 0,
    desc: document.getElementById('menu-desc').value.trim(),
    image: document.getElementById('menu-image').value.trim() || '',
  };
  if (editId) {
    const existing = data.menuItems.find(i => i.id === parseInt(editId));
    if (existing) Object.assign(existing, item);
  } else {
    item.id = DB.getNextId('menuItems');
    data.menuItems.push(item);
  }
  DB.save();
  closeModal(); clearMenuForm(); loadStaffMenuGrid(); loadPOS(); renderClientMenu();
}

function editMenuItem(id) {
  const data = DB.get();
  const item = data.menuItems.find(i => i.id === id);
  if (!item) return;
  document.getElementById('menu-edit-id').value = item.id;
  document.getElementById('menu-name').value = item.name;
  document.getElementById('menu-category-select').value = item.categoryId;
  document.getElementById('menu-price').value = item.price;
  document.getElementById('menu-desc').value = item.desc || '';
  document.getElementById('menu-image').value = item.image || '';
  document.getElementById('menu-modal-title').textContent = 'Editar Plato';
  showModal('menu-modal');
}

function deleteMenuItem(id) {
  if (!confirm('¿Eliminar este plato del menú?')) return;
  const data = DB.get();
  data.menuItems = data.menuItems.filter(i => i.id !== id);
  DB.save();
  loadStaffMenuGrid(); loadPOS(); renderClientMenu();
}

function clearMenuForm() {
  document.getElementById('menu-edit-id').value = '';
  document.getElementById('menu-name').value = '';
  document.getElementById('menu-price').value = '';
  document.getElementById('menu-desc').value = '';
  document.getElementById('menu-image').value = '';
  document.getElementById('menu-modal-title').textContent = 'Nuevo Plato';
}

function saveCategory() {
  const name = document.getElementById('cat-name').value.trim();
  if (!name) { alert('El nombre de la categoría es obligatorio.'); return; }
  const data = DB.get();
  data.categories.push({ id: DB.getNextId('categories'), name, desc: document.getElementById('cat-desc').value.trim() });
  DB.save();
  closeModal();
  document.getElementById('cat-name').value = '';
  document.getElementById('cat-desc').value = '';
  loadStaffMenuGrid(); loadPOS();
}

// ===================== USERS (staff) =====================
function loadUsersTable() {
  const data = DB.get();
  const tbody = document.getElementById('users-table-body');
  tbody.innerHTML = data.users.map(u =>
    `<tr>
      <td>${u.id}</td><td>${u.name}</td><td>${u.email || '-'}</td>
      <td><span class="badge badge-${u.role}">${u.role}</span></td>
      <td><span class="badge ${u.active ? 'badge-active' : 'badge-cancelled'}">${u.active ? 'Activo' : 'Inactivo'}</span></td>
      <td><button class="btn btn-sm ${u.active ? 'btn-danger' : 'btn-success'}" onclick="toggleUser(${u.id})">${u.active ? 'Desactivar' : 'Activar'}</button></td>
    </tr>`
  ).join('');
}

function saveUser() {
  const name = document.getElementById('user-name').value.trim();
  if (!name) { alert('El nombre es obligatorio.'); return; }
  const data = DB.get();
  data.users.push({ id: DB.getNextId('users'), name, email: document.getElementById('user-email').value.trim(), password: document.getElementById('user-pass').value || '1234', role: document.getElementById('user-role').value, active: true });
  DB.save();
  closeModal();
  document.getElementById('user-name').value = '';
  document.getElementById('user-email').value = '';
  document.getElementById('user-pass').value = '1234';
  loadUsersTable();
}

function toggleUser(id) {
  const data = DB.get();
  const user = data.users.find(u => u.id === id);
  if (!user || user.id === (currentUser || {}).id) { alert('No puedes desactivarte a ti mismo.'); return; }
  user.active = !user.active;
  DB.save();
  loadUsersTable();
}

// ===================== CASH REGISTER =====================
function loadCashModule() {
  const data = DB.get();
  const today = new Date().toISOString().split('T')[0];
  const todayOrders = data.orders.filter(o => o.date === today);
  const totalSales = todayOrders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);
  const orderCount = todayOrders.length;
  const avg = orderCount > 0 ? totalSales / orderCount : 0;
  const pending = todayOrders.filter(o => o.status !== 'delivered' && o.status !== 'paid' && o.status !== 'cancelled').length;
  document.getElementById('cash-total-sales').textContent = `$${totalSales.toFixed(2)}`;
  document.getElementById('cash-order-count').textContent = orderCount;
  document.getElementById('cash-average').textContent = `$${avg.toFixed(2)}`;
  document.getElementById('cash-pending').textContent = pending;
  const tbody = document.getElementById('cash-history-body');
  tbody.innerHTML = data.cashClosures.slice().reverse().map(c =>
    `<tr><td>${c.date}</td><td>$${c.totalSales.toFixed(2)}</td><td>${c.orderCount}</td><td>${c.closedBy}</td></tr>`
  ).join('') || '<tr><td colspan="4" class="text-muted text-center">Sin cierres registrados</td></tr>';
}

function closeCashRegister() {
  const data = DB.get();
  const today = new Date().toISOString().split('T')[0];
  const todayOrders = data.orders.filter(o => o.date === today);
  const totalSales = Math.round(todayOrders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0) * 100) / 100;
  const orderCount = todayOrders.length;
  if (orderCount === 0) { alert('No hay ventas para cerrar hoy.'); return; }
  if (!confirm(`¿Cerrar caja del ${today}?\nTotal: $${totalSales.toFixed(2)}\nPedidos: ${orderCount}`)) return;
  data.cashClosures.push({ date: today, totalSales, orderCount, closedBy: currentUser.name, closedAt: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) });
  DB.save();
  loadCashModule();
  alert('Cierre de caja registrado.');
}

// ===================== REPORTS =====================
function renderReports() {
  const data = DB.get();
  const period = document.getElementById('report-period').value;
  const now = new Date();
  let filtered = data.orders.filter(o => o.status !== 'cancelled');
  if (period === 'today') { const t = now.toISOString().split('T')[0]; filtered = filtered.filter(o => o.date === t); }
  else if (period === 'week') { const w = new Date(now); w.setDate(w.getDate()-7); filtered = filtered.filter(o => o.date >= w.toISOString().split('T')[0]); }
  else if (period === 'month') filtered = filtered.filter(o => o.date.startsWith(now.toISOString().split('T')[0].slice(0,7)));

  const totalOrders = filtered.length;
  const totalRevenue = filtered.reduce((s, o) => s + o.total, 0);
  const avgOrder = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const itemCounts = {};
  filtered.forEach(o => o.items.forEach(i => { itemCounts[i.name] = (itemCounts[i.name] || 0) + i.qty; }));
  const sortedItems = Object.entries(itemCounts).sort((a, b) => b[1] - a[1]);
  const topItem = sortedItems.length > 0 ? sortedItems[0][0] : '-';

  document.getElementById('report-total-orders').textContent = totalOrders;
  document.getElementById('report-total-revenue').textContent = `$${totalRevenue.toFixed(2)}`;
  document.getElementById('report-avg-order').textContent = `$${avgOrder.toFixed(2)}`;
  document.getElementById('report-top-item').textContent = topItem;

  // Revenue chart
  const daily = {};
  filtered.forEach(o => { daily[o.date] = (daily[o.date] || 0) + o.total; });
  const days = Object.keys(daily).sort();
  const max = Math.max(...Object.values(daily), 1);
  document.getElementById('revenue-chart').innerHTML = days.length === 0
    ? '<p class="text-muted" style="width:100%;text-align:center;">Sin datos</p>'
    : days.map(d => `<div class="chart-bar" style="height:${Math.max((daily[d]/max)*140,4)}px;"><span class="chart-bar-value">$${daily[d].toFixed(0)}</span><span class="chart-bar-label">${d.slice(5)}</span></div>`).join('');

  // Top items chart
  const maxCount = sortedItems.length > 0 ? sortedItems[0][1] : 1;
  document.getElementById('top-items-chart').innerHTML = sortedItems.length === 0
    ? '<p class="text-muted" style="width:100%;text-align:center;">Sin datos</p>'
    : sortedItems.slice(0,6).map(([name, count]) =>
      `<div class="chart-hbar"><span class="chart-hbar-label">${name}</span><div class="chart-hbar-track"><div class="chart-hbar-fill" style="width:${(count/maxCount)*100}%;"></div></div><span class="chart-hbar-value">${count}</span></div>`
    ).join('');
}

// ===================== MODAL HELPERS =====================
function showModal(id) {
  document.getElementById('modal-overlay').classList.add('show');
  document.getElementById(id).classList.add('show');
  const d = document.getElementById('res-date');
  if (d && !d.value) d.value = new Date().toISOString().split('T')[0];
}

function closeModal() {
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('show'));
  document.getElementById('modal-overlay').classList.remove('show');
}

// ===================== CLIENT MODE =====================
let clientCart = [];
let clientCatFilter = null;
let clientReservationData = null;

// Client navigation
document.querySelectorAll('.client-nav-item').forEach(el => {
  el.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelectorAll('.client-nav-item').forEach(n => n.classList.remove('active'));
    this.classList.add('active');
    document.querySelectorAll('.cmodule').forEach(m => m.classList.remove('active'));
    document.getElementById(`cmodule-${this.dataset.cmod}`).classList.add('active');
    if (this.dataset.cmod === 'menu') renderClientMenu();
  });
});

// Init client
document.addEventListener('DOMContentLoaded', () => {
  const d = document.getElementById('client-res-date');
  if (d) d.value = new Date().toISOString().split('T')[0];
});

function clientReserve() {
  const name = document.getElementById('client-res-name').value.trim();
  if (!name) { alert('Por favor ingresa tu nombre.'); return; }
  const data = DB.get();
  const reservation = {
    id: DB.getNextId('reservations'),
    customer: name,
    phone: document.getElementById('client-res-phone').value.trim(),
    table: parseInt(document.getElementById('client-res-table').value) || 1,
    guests: parseInt(document.getElementById('client-res-guests').value) || 2,
    date: document.getElementById('client-res-date').value,
    time: document.getElementById('client-res-time').value,
    status: 'active', source: 'client',
    createdBy: name,
  };
  data.reservations.push(reservation);
  DB.save();

  clientReservationData = reservation;
  document.querySelector('.reserve-form-card').style.display = 'none';
  const detail = document.getElementById('client-reservation-detail');
  detail.innerHTML = `
    <strong>${reservation.customer}</strong><br>
    Mesa ${reservation.table} · ${reservation.guests} personas<br>
    ${reservation.date} a las ${reservation.time}
  `;
  document.getElementById('client-reservation-result').style.display = 'block';
  loadDashboard();  // refresh staff dashboard if open
}

function clientGoToMenu() {
  document.querySelectorAll('.client-nav-item').forEach(n => n.classList.remove('active'));
  document.querySelector('[data-cmod="menu"]').classList.add('active');
  document.querySelectorAll('.cmodule').forEach(m => m.classList.remove('active'));
  document.getElementById('cmodule-menu').classList.add('active');
  renderClientMenu();
}

function renderClientMenu() {
  const data = DB.get();
  // Categories
  const catContainer = document.getElementById('client-menu-categories');
  catContainer.innerHTML =
    `<button class="btn ${!clientCatFilter ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="clientFilterCategory(null)">Todas</button>` +
    data.categories.map(c =>
      `<button class="btn ${clientCatFilter === c.id ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="clientFilterCategory(${c.id})">${c.name}</button>`
    ).join('');

  // Items
  let items = data.menuItems;
  if (clientCatFilter) items = items.filter(i => i.categoryId === clientCatFilter);
  const grid = document.getElementById('client-menu-grid');
  grid.innerHTML = items.map(item => {
    const inCart = clientCart.find(c => c.itemId === item.id);
    return `<div class="client-menu-card">
      <img class="client-menu-card-img" src="${item.image || ''}" alt="${item.name}" onerror="this.parentElement.querySelector('img').style.display='none';this.parentElement.querySelector('.client-menu-card-img').style.background='#dfe6e9';this.parentElement.querySelector('.client-menu-card-img').textContent='🍽️'">
      <div class="client-menu-card-body">
        <h4>${item.name}</h4>
        <p>${item.desc || ''}</p>
      </div>
      <div class="client-menu-card-footer">
        <span class="client-menu-card-price">$${item.price.toFixed(2)}</span>
        <button class="client-menu-card-add" onclick="clientAddToCart(${item.id})">${inCart ? '✓' : '+'}</button>
      </div>
      ${inCart ? `<span class="in-cart-badge">${inCart.qty}</span>` : ''}
    </div>`;
  }).join('') || '<p class="text-muted" style="text-align:center;padding:3rem;grid-column:1/-1;">No hay platos disponibles</p>';

  updateClientCartFloating();
}

function clientFilterCategory(id) {
  clientCatFilter = id;
  renderClientMenu();
}

function clientAddToCart(itemId) {
  const data = DB.get();
  const item = data.menuItems.find(i => i.id === itemId);
  if (!item) return;
  const existing = clientCart.find(c => c.itemId === itemId);
  if (existing) existing.qty++;
  else clientCart.push({ itemId: item.id, name: item.name, price: item.price, qty: 1, image: item.image || '' });
  renderClientMenu();
  updateClientCartPanel();
}

function clientUpdateQty(itemId, delta) {
  const ex = clientCart.find(c => c.itemId === itemId);
  if (!ex) return;
  ex.qty += delta;
  if (ex.qty <= 0) clientCart = clientCart.filter(c => c.itemId !== itemId);
  renderClientMenu();
  updateClientCartPanel();
}

function clientRemoveFromCart(itemId) {
  clientCart = clientCart.filter(c => c.itemId !== itemId);
  renderClientMenu();
  updateClientCartPanel();
}

function updateClientCartFloating() {
  const total = clientCart.reduce((s, c) => s + c.qty, 0);
  const el = document.getElementById('client-cart-floating');
  const badge = document.getElementById('client-cart-badge');
  if (total > 0) { el.style.display = 'flex'; badge.textContent = total; }
  else el.style.display = 'none';
}

function updateClientCartPanel() {
  const total = clientCart.reduce((s, c) => s + c.qty, 0);
  const totalPrice = clientCart.reduce((s, c) => s + c.price * c.qty, 0);
  const badge = document.getElementById('client-cart-badge');
  const floating = document.getElementById('client-cart-floating');
  if (total > 0) { floating.style.display = 'flex'; badge.textContent = total; }
  else floating.style.display = 'none';

  document.getElementById('client-cart-total').textContent = `$${totalPrice.toFixed(2)}`;
  const body = document.getElementById('client-cart-panel-body');
  if (clientCart.length === 0) {
    body.innerHTML = '<p class="text-muted" style="text-align:center;padding:2rem;">Agrega platos del menú</p>';
    return;
  }
  body.innerHTML = clientCart.map(c =>
    `<div class="client-cart-item">
      <img class="client-cart-item-img" src="${c.image || ''}" alt="" onerror="this.style.display='none'" style="${c.image ? '' : 'display:none'}">
      <div class="client-cart-item-info">
        <strong>${c.name}</strong><br>
        <small>$${c.price.toFixed(2)} c/u</small>
      </div>
      <div class="client-cart-item-qty">
        <button onclick="clientUpdateQty(${c.itemId},-1)">−</button>
        <span>${c.qty}</span>
        <button onclick="clientUpdateQty(${c.itemId},1)">+</button>
      </div>
      <div class="client-cart-item-price">$${(c.price*c.qty).toFixed(2)}</div>
    </div>`
  ).join('');
}

function toggleClientCart() {
  document.getElementById('client-cart-panel').classList.toggle('open');
  updateClientCartPanel();
}

function clientPlaceOrder() {
  if (clientCart.length === 0) { alert('Agrega platos al pedido.'); return; }
  const table = clientReservationData ? clientReservationData.table : 1;
  const name = clientReservationData ? clientReservationData.customer : 'Cliente';
  const data = DB.get();
  const total = Math.round(clientCart.reduce((s, c) => s + c.price * c.qty, 0) * 100) / 100;
  data.orders.push({
    id: DB.getNextId('orders'),
    table, source: 'client',
    items: clientCart.map(c => ({ ...c })),
    total, status: 'pending',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    createdBy: name,
  });
  DB.save();
  clientCart = [];
  updateClientCartPanel();
  updateClientCartFloating();
  document.getElementById('client-cart-panel').classList.remove('open');
  loadOrdersTable(); loadDashboard(); loadCashModule();
  alert(`¡Pedido enviado! Mesa ${table} — Total: $${total.toFixed(2)}`);
}
