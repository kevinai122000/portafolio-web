// ===== Navbar =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 40));

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== Acordeón FAQ =====
document.querySelectorAll('.acc-item').forEach(item => {
  const btn = item.querySelector('.acc-btn');
  const body = item.querySelector('.acc-body');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.acc-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.acc-body').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('open');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});

// ===== Formulario de cita con validación =====
const form = document.getElementById('citaForm');
const success = document.getElementById('formSuccess');
const fecha = document.getElementById('fecha');
const hoy = new Date().toISOString().split('T')[0];
fecha.min = hoy;

const reglas = {
  nombre:   v => v.trim().length >= 3 || 'Escribe tu nombre completo (mín. 3 letras).',
  telefono: v => /^[0-9\s+]{9,15}$/.test(v.trim()) || 'Ingresa un teléfono válido (9 dígitos o más).',
  email:    v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Ingresa un correo válido.',
  servicio: v => v !== '' || 'Selecciona un servicio.',
  fecha:    v => (v !== '' && v >= hoy) || 'Elige una fecha a partir de hoy.'
};

function validar(id) {
  const input = document.getElementById(id);
  const field = input.closest('.field');
  const res = reglas[id](input.value);
  const ok = res === true;
  field.classList.toggle('invalid', !ok);
  field.classList.toggle('valid', ok);
  field.querySelector('.error').textContent = ok ? '' : res;
  return ok;
}

Object.keys(reglas).forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('blur', () => validar(id));
  el.addEventListener('input', () => { if (el.closest('.field').classList.contains('invalid')) validar(id); });
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const todoOk = Object.keys(reglas).map(validar).every(Boolean);
  if (!todoOk) { success.hidden = true; return; }
  success.hidden = false;
  form.reset();
  form.querySelectorAll('.field').forEach(f => f.classList.remove('valid'));
});

// ===== Año y AOS =====
document.getElementById('year').textContent = new Date().getFullYear();
if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60 });
