// ===== Datos del menú (fáciles de editar) =====
const IMG = (id) => `https://images.unsplash.com/${id}?w=300&q=60`;

const menu = {
  entradas: [
    { nombre: 'Ceviche clásico', desc: 'Pescado fresco, limón, ají y camote.', precio: 32, img: IMG('photo-1535399831218-d5bd36d1a6b3') },
    { nombre: 'Causa limeña', desc: 'Papa amarilla, pollo y palta.', precio: 22, img: IMG('photo-1546069901-ba9599a7e63c') },
    { nombre: 'Anticuchos', desc: 'Brochetas a la parrilla con salsa de ají.', precio: 26, img: IMG('photo-1529692236671-f1f6cf9683ba') },
    { nombre: 'Papa a la huancaína', desc: 'Salsa cremosa de ají amarillo.', precio: 18, img: IMG('photo-1518779578993-ec3579fee39f') }
  ],
  fondos: [
    { nombre: 'Lomo saltado', desc: 'Res salteada al wok, papas y arroz.', precio: 45, img: IMG('photo-1555939594-58d7cb561ad1') },
    { nombre: 'Ají de gallina', desc: 'Pollo deshilachado en crema de ají.', precio: 36, img: IMG('photo-1604908176997-125f25cc6f3d') },
    { nombre: 'Arroz con mariscos', desc: 'Arroz al estilo norteño con mariscos.', precio: 48, img: IMG('photo-1534080564583-6be75777b70a') },
    { nombre: 'Pachamanca', desc: 'Carnes y tubérculos cocidos bajo tierra.', precio: 52, img: IMG('photo-1544025162-d76694265947') }
  ],
  postres: [
    { nombre: 'Suspiro limeño', desc: 'Manjar blanco con merengue al oporto.', precio: 16, img: IMG('photo-1551024601-bec78aea704b') },
    { nombre: 'Picarones', desc: 'Buñuelos de zapallo con miel de chancaca.', precio: 15, img: IMG('photo-1558961363-fa8fdf82db35') },
    { nombre: 'Mazamorra morada', desc: 'Maíz morado, frutas y canela.', precio: 12, img: IMG('photo-1488477181946-6428a0291777') }
  ],
  bebidas: [
    { nombre: 'Chicha morada', desc: 'Jarra de chicha casera.', precio: 14, img: IMG('photo-1513558161293-cdaf765ed2fd') },
    { nombre: 'Limonada frozen', desc: 'Con hierbabuena.', precio: 12, img: IMG('photo-1621263764928-df1444c5e859') },
    { nombre: 'Café de altura', desc: 'Café orgánico de los Andes.', precio: 9, img: IMG('photo-1509042239860-f550ce710b93') }
  ]
};

const menuGrid = document.getElementById('menuGrid');

function renderMenu(cat) {
  menuGrid.innerHTML = menu[cat].map(p => `
    <article class="menu-item">
      <img src="${p.img}" alt="${p.nombre}" loading="lazy" onerror="this.removeAttribute('src')">
      <div class="menu-item-info">
        <div class="menu-item-head">
          <h3>${p.nombre}</h3>
          <span class="price">S/ ${p.precio.toFixed(2)}</span>
        </div>
        <p>${p.desc}</p>
      </div>
    </article>`).join('');
}

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelector('.tab.active').classList.remove('active');
    tab.classList.add('active');
    renderMenu(tab.dataset.cat);
  });
});
renderMenu('entradas');

// ===== Navbar al hacer scroll =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 50));

// ===== Menú móvil =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== Año y animaciones =====
document.getElementById('year').textContent = new Date().getFullYear();
if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60 });
