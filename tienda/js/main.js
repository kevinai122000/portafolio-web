// ===== Catálogo (fácil de editar) =====
const IMG = (id) => `https://images.unsplash.com/${id}?w=500&q=65`;

const productos = [
  { id: 1, nombre: 'Polo Oversize Negro', cat: 'polos', precio: 59, img: IMG('photo-1521572163474-6864f9cf17ab') },
  { id: 2, nombre: 'Polo Básico Blanco', cat: 'polos', precio: 45, img: IMG('photo-1622445275463-afa2ab738c34') },
  { id: 3, nombre: 'Polo Estampado Street', cat: 'polos', precio: 65, img: IMG('photo-1583743814966-8936f5b7be1a') },
  { id: 4, nombre: 'Polera Hoodie Gris', cat: 'poleras', precio: 89, antes: 139, img: IMG('photo-1556821840-3a63f95609a7') },
  { id: 5, nombre: 'Polera Cropped Beige', cat: 'poleras', precio: 79, antes: 119, img: IMG('photo-1578587018452-892bacefd3f2') },
  { id: 6, nombre: 'Polera Zip Negra', cat: 'poleras', precio: 99, antes: 149, img: IMG('photo-1620799140408-edc6dcb6d633') },
  { id: 7, nombre: 'Jogger Cargo Verde', cat: 'pantalones', precio: 109, img: IMG('photo-1624378439575-d8705ad7ae80') },
  { id: 8, nombre: 'Jean Baggy Azul', cat: 'pantalones', precio: 129, img: IMG('photo-1542272604-787c3835535d') },
  { id: 9, nombre: 'Gorra Urban Logo', cat: 'accesorios', precio: 39, img: IMG('photo-1588850561407-ed78c282e89b') },
  { id: 10, nombre: 'Mochila Street', cat: 'accesorios', precio: 119, img: IMG('photo-1553062407-98eeb64c6a62') },
  { id: 11, nombre: 'Medias Pack x3', cat: 'accesorios', precio: 29, img: IMG('photo-1586350977771-b3b0abd50c82') },
  { id: 12, nombre: 'Polo Manga Larga', cat: 'polos', precio: 69, img: IMG('photo-1618354691373-d851c5c3a990') }
];

const $ = (s) => document.querySelector(s);
const money = (n) => `S/ ${n.toFixed(2)}`;
const productsEl = $('#products');

// ===== Render catálogo con filtro =====
function renderProductos(cat = 'todos') {
  const lista = cat === 'todos' ? productos : productos.filter(p => p.cat === cat);
  productsEl.innerHTML = lista.map((p, i) => `
    <article class="product" style="animation-delay:${i * 50}ms">
      <div class="product-img">
        ${p.antes ? `<span class="badge">-${Math.round((1 - p.precio / p.antes) * 100)}%</span>` : ''}
        <img src="${p.img}" alt="${p.nombre}" loading="lazy" onerror="this.style.display='none'">
      </div>
      <div class="product-body">
        <span class="product-cat">${p.cat}</span>
        <h3>${p.nombre}</h3>
        <div class="product-foot">
          <span class="price">${money(p.precio)}${p.antes ? `<del>${money(p.antes)}</del>` : ''}</span>
          <button class="add-btn" data-id="${p.id}" aria-label="Agregar ${p.nombre} al carrito"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>
    </article>`).join('');
}

function setFiltro(cat) {
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  renderProductos(cat);
}

document.getElementById('filters').addEventListener('click', e => {
  const btn = e.target.closest('.filter');
  if (btn) setFiltro(btn.dataset.cat);
});
document.querySelector('[data-goto]').addEventListener('click', e => setFiltro(e.currentTarget.dataset.goto));

// ===== Carrito =====
let carrito = [];
try { carrito = JSON.parse(localStorage.getItem('urban-cart')) || []; } catch { carrito = []; }
carrito = Array.isArray(carrito) ? carrito.filter(i => productos.some(p => p.id === i.id) && i.qty > 0) : [];

function guardar() {
  try { localStorage.setItem('urban-cart', JSON.stringify(carrito)); } catch { /* sin almacenamiento */ }
}

function agregar(id) {
  const item = carrito.find(i => i.id === id);
  if (item) item.qty++;
  else carrito.push({ id, qty: 1 });
  const p = productos.find(p => p.id === id);
  toast(`✔ ${p.nombre} agregado`);
  actualizarCarrito(true);
}

function cambiarCantidad(id, delta) {
  const item = carrito.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) carrito = carrito.filter(i => i.id !== id);
  actualizarCarrito();
}

function quitar(id) {
  carrito = carrito.filter(i => i.id !== id);
  actualizarCarrito();
}

function actualizarCarrito(bump = false) {
  guardar();
  const count = carrito.reduce((s, i) => s + i.qty, 0);
  const total = carrito.reduce((s, i) => s + i.qty * productos.find(p => p.id === i.id).precio, 0);
  const countEl = $('#cartCount');
  countEl.textContent = count;
  if (bump) { countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump'); }
  $('#cartTotal').textContent = money(total);

  $('#cartItems').innerHTML = carrito.length === 0
    ? `<div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i><p>Tu carrito está vacío</p></div>`
    : carrito.map(i => {
        const p = productos.find(p => p.id === i.id);
        return `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.nombre}" onerror="this.removeAttribute('src')">
          <div>
            <h4>${p.nombre}</h4>
            <span class="ci-price">${money(p.precio)} × ${i.qty} = <strong>${money(p.precio * i.qty)}</strong></span>
            <div class="qty">
              <button data-action="minus" data-id="${p.id}" aria-label="Quitar uno">−</button>
              <span>${i.qty}</span>
              <button data-action="plus" data-id="${p.id}" aria-label="Agregar uno">+</button>
            </div>
          </div>
          <button class="remove" data-action="remove" data-id="${p.id}" aria-label="Eliminar producto"><i class="fa-solid fa-trash"></i></button>
        </div>`;
      }).join('');
}

productsEl.addEventListener('click', e => {
  const btn = e.target.closest('.add-btn');
  if (btn) agregar(Number(btn.dataset.id));
});

$('#cartItems').addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  if (btn.dataset.action === 'plus') cambiarCantidad(id, 1);
  if (btn.dataset.action === 'minus') cambiarCantidad(id, -1);
  if (btn.dataset.action === 'remove') quitar(id);
});

const abrirCarrito = () => { $('#cart').classList.add('open'); $('#overlay').classList.add('show'); };
const cerrarCarrito = () => { $('#cart').classList.remove('open'); $('#overlay').classList.remove('show'); };
$('#cartBtn').addEventListener('click', abrirCarrito);
$('#cartClose').addEventListener('click', cerrarCarrito);
$('#overlay').addEventListener('click', cerrarCarrito);
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarCarrito(); });

$('#clearCart').addEventListener('click', () => { carrito = []; actualizarCarrito(); });
$('#checkout').addEventListener('click', () => {
  if (!carrito.length) return toast('Tu carrito está vacío');
  toast('🎉 ¡Pedido registrado! (demo)');
  carrito = []; actualizarCarrito(); cerrarCarrito();
});

// ===== Toast =====
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ===== Cuenta regresiva de la oferta (7 días desde hoy) =====
const fin = new Date(); fin.setDate(fin.getDate() + 7); fin.setHours(23, 59, 59, 0);
const pad = (n) => String(n).padStart(2, '0');
function tick() {
  const diff = Math.max(0, fin - new Date());
  $('#cdD').textContent = pad(Math.floor(diff / 864e5));
  $('#cdH').textContent = pad(Math.floor(diff / 36e5) % 24);
  $('#cdM').textContent = pad(Math.floor(diff / 6e4) % 60);
  $('#cdS').textContent = pad(Math.floor(diff / 1e3) % 60);
}
tick(); setInterval(tick, 1000);

// ===== Newsletter =====
$('#newsForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = $('#newsEmail').value.trim();
  const msg = $('#newsMsg');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = 'Ingresa un correo válido.'; msg.className = 'news-msg err'; return;
  }
  msg.textContent = '¡Listo! Ya eres parte del club Urban (demo).'; msg.className = 'news-msg ok';
  e.target.reset();
});

// ===== Menú móvil, año, AOS =====
$('#navToggle').addEventListener('click', () => $('#navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => $('#navLinks').classList.remove('open')));
$('#year').textContent = new Date().getFullYear();

renderProductos();
actualizarCarrito();
if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60 });
