// ── LEAF PARTICLES ─────────────────────────────────────────────────────────
const LEAVES = ['🍃','🌿','🍀','🌱'];

function spawnLeaf() {
  const el = document.createElement('div');
  el.className = 'leaf-particle';
  el.textContent = LEAVES[Math.floor(Math.random() * LEAVES.length)];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.animationDuration = (8 + Math.random() * 12) + 's';
  el.style.animationDelay = (Math.random() * 4) + 's';
  el.style.fontSize = (.8 + Math.random() * .8) + 'rem';
  document.getElementById('inicio').appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

// Lanza 14 hojas al cargar, luego una cada 3.5 segundos
for (let i = 0; i < 14; i++) setTimeout(spawnLeaf, i * 700);
setInterval(spawnLeaf, 3500);


// ── NAV: SOMBRA AL SCROLL Y LINK ACTIVO ────────────────────────────────────
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Agrega sombra al nav cuando se baja de 50px
  navbar.classList.toggle('scrolled', window.scrollY > 50);

  // Detecta cuál sección está visible y resalta su link
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});


// ── HAMBURGER (menú móvil) ──────────────────────────────────────────────────
const ham   = document.getElementById('hamburger');
const mMenu = document.getElementById('mobileMenu');

ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mMenu.classList.toggle('open');
});

// Cierra el menú al hacer clic en cualquier enlace
document.querySelectorAll('.mob-link').forEach(a => {
  a.addEventListener('click', () => {
    ham.classList.remove('open');
    mMenu.classList.remove('open');
  });
});


// ── SCROLL SUAVE (para los botones del hero) ────────────────────────────────
function scrollTo(id) {
  document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
}


// ── REVEAL: aparición de elementos al hacer scroll ──────────────────────────
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // solo anima una vez
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));


// ── COUNT-UP: contadores animados en la barra de estadísticas ───────────────
const counters = document.querySelectorAll('.stat-num[data-target]');

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el     = entry.target;
    const target = +el.dataset.target;
    let current  = 0;
    const step   = target / 60;

    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + (target >= 1000 ? '+' : '');
      if (current >= target) clearInterval(interval);
    }, 18);

    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });

counters.forEach(c => countObserver.observe(c));


// ── PORTFOLIO FILTER: filtro por categoría ──────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Quita "active" de todos los botones y lo pone en el clicado
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    document.querySelectorAll('.portfolio-item').forEach(item => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.style.opacity       = match ? '1'    : '0.2';
      item.style.transform     = match ? ''     : 'scale(.96)';
      item.style.pointerEvents = match ? ''     : 'none';
      item.style.transition    = 'opacity .35s, transform .35s';
    });
  });
});


// ── MODAL: información detallada de cada servicio ───────────────────────────
const serviceData = {
  reforestacion: {
    title: '🌳 Reforestación Nativa',
    body: 'Nuestro programa de reforestación utiliza únicamente especies nativas seleccionadas por ecólogos locales. Realizamos estudios de suelo, hidrología y fauna antes de cada siembra para garantizar una recuperación del ecosistema duradera. Hasta la fecha hemos sembrado más de 400,000 árboles en Colombia.'
  },
  energia: {
    title: '☀️ Energía Limpia Rural',
    body: 'Llevamos sistemas solares fotovoltaicos y micro-eólicos a comunidades rurales sin acceso a la red. Cada instalación incluye capacitación técnica local para que la comunidad gestione y mantenga su propio sistema de forma autónoma.'
  },
  educacion: {
    title: '📚 Educación Ambiental',
    body: 'Más de 15,000 niños y jóvenes han participado en nuestros programas educativos. Ofrecemos talleres en escuelas, campamentos ecológicos y materiales pedagógicos gratuitos alineados con los currículos nacionales.'
  },
  residuos: {
    title: '♻️ Gestión de Residuos',
    body: 'Diseñamos e implementamos sistemas de separación en la fuente, compostaje y reciclaje para municipios y empresas. Trabajamos con modelos de economía circular para convertir el residuo en recurso.'
  },
  agua: {
    title: '💧 Protección de Cuencas',
    body: 'Monitoreamos la calidad y cantidad de agua en cuencas críticas, restauramos la vegetación riparia y asesoramos a municipios en el manejo responsable de sus fuentes hídricas para garantizar el acceso al agua limpia.'
  },
  consultoria: {
    title: '📊 Consultoría Verde',
    body: 'Acompañamos a empresas de todos los sectores en la medición de su huella de carbono, diseño de estrategias de compensación y transición hacia operaciones más sostenibles, con informes alineados al estándar GRI y los ODS.'
  }
};

function openModal(key) {
  const data = serviceData[key];
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalBody').textContent  = data.body;
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

// Cierra al hacer clic fuera del modal
function closeModalOutside(event) {
  if (event.target === document.getElementById('modalOverlay')) closeModal();
}

// Cierra con la tecla Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});


// ── FORMULARIO DE CONTACTO ──────────────────────────────────────────────────
function handleForm(event) {
  event.preventDefault(); // evita recarga de página

  const toast = document.getElementById('toast');
  toast.classList.add('show');   // muestra la notificación
  event.target.reset();          // limpia el formulario

  setTimeout(() => toast.classList.remove('show'), 4000); // oculta tras 4 s
}