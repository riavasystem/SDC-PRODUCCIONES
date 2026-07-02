/* =========================================================
   SDC PRODUCCIONES — JS nativo optimizado (sin librerías)
   ========================================================= */
(function () {
  'use strict';

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Año footer ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navbar: sólido al hacer scroll (logo swap por CSS) ---------- */
  const nav = $('#nav');
  const onScroll = () => {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menú móvil ---------- */
  const burger = $('#navBurger');
  const menu = $('#navMenu');
  const toggleMenu = (open) => {
    const isOpen = open ?? !menu.classList.contains('is-open');
    menu.classList.toggle('is-open', isOpen);
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };
  if (burger && menu) {
    burger.addEventListener('click', () => toggleMenu());
    $$('a', menu).forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
  }

  /* ---------- Hero: cargar video solo en pantallas grandes (perf/mobile) ---------- */
  const video = $('#heroVideo');
  if (video && window.matchMedia('(min-width: 761px)').matches && !reduceMotion) {
    // preload="none" -> forzamos carga diferida tras el primer pintado
    requestAnimationFrame(() => {
      video.load();
      video.addEventListener('canplay', () => {
        video.classList.add('is-ready');
        video.play().catch(() => {}); // autoplay bloqueado -> queda el poster
      }, { once: true });
    });
  }

  /* ---------- Reveal on scroll (IntersectionObserver) ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Contadores animados ---------- */
  const counters = $$('[data-count]');
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const dur = 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = Math.round(target * eased).toLocaleString('es') + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (counters.length && 'IntersectionObserver' in window && !reduceMotion) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => cio.observe(c));
  } else {
    counters.forEach((c) => c.textContent = c.dataset.count + (c.dataset.suffix || ''));
  }

  /* ---------- Parallax ligero del hero (rAF, throttled) ---------- */
  const parallax = $('[data-parallax]');
  if (parallax && !reduceMotion) {
    let ticking = false;
    const speed = parseFloat(parallax.dataset.parallax) || 0.2;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y < window.innerHeight) parallax.style.transform = `translate3d(0, ${y * speed}px, 0)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ---------- Tilt 3D en cards (solo punteros finos) ---------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
    $$('[data-tilt]').forEach((card) => {
      const max = 7;
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-py * max}deg) rotateY(${px * max}deg) translateY(-8px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- Carousel de testimonios ---------- */
  const track = $('#carouselTrack');
  if (track) {
    const slides = $$('.slide', track);
    const dotsWrap = $('#carouselDots');
    let idx = 0, timer;
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Testimonio ${i + 1}`);
      if (i === 0) dot.classList.add('is-active');
      dot.addEventListener('click', () => go(i, true));
      dotsWrap.appendChild(dot);
    });
    const dots = $$('button', dotsWrap);
    const go = (n, manual) => {
      slides[idx].classList.remove('is-active');
      dots[idx].classList.remove('is-active');
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add('is-active');
      dots[idx].classList.add('is-active');
      if (manual) restart();
    };
    const next = () => go(idx + 1);
    const restart = () => { clearInterval(timer); timer = setInterval(next, 5500); };
    if (!reduceMotion) restart();
  }

  /* ---------- Formulario: mailto + WhatsApp (sin backend) ---------- */
  const form = $('#contactForm');
  const note = $('#formNote');
  const EMAIL = 'gerencia@sdcproducciones.cl';
  const WA = '56944758260';

  const getData = () => ({
    nombre:   $('#nombre').value.trim(),
    apellido: $('#apellido').value.trim(),
    telefono: $('#telefono').value.trim(),
    servicio: $('#servicio').value,
    mensaje:  $('#mensaje').value.trim(),
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const d = getData();
      const subject = `Cotización de evento — ${d.servicio}`;
      const body =
        `Nombre: ${d.nombre} ${d.apellido}\n` +
        `Teléfono/WhatsApp: ${d.telefono}\n` +
        `Servicio: ${d.servicio}\n\n` +
        `Mensaje:\n${d.mensaje}`;
      window.location.href =
        `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (note) { note.style.color = '#8affab'; note.textContent = 'Abriendo tu cliente de correo…'; }
    });

    const waBtn = $('#waSend');
    if (waBtn) {
      waBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        const d = getData();
        const text =
          `Hola SDC Producciones 👋\n\n` +
          `Soy ${d.nombre} ${d.apellido}.\n` +
          `Teléfono: ${d.telefono}\n` +
          `Servicio: ${d.servicio}\n\n` +
          `${d.mensaje}`;
        window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        if (note) { note.style.color = '#8affab'; note.textContent = 'Abriendo WhatsApp…'; }
      });
    }
  }

  /* ---------- Focus Rail — Servicios 3D ---------- */
  const frWrap = $('#frWrap');
  if (frWrap) {
    const SERVICES = [
      {
        title: 'Producción de Eventos', meta: 'Dirección · Corporativo',
        desc:  'Planificación, dirección creativa y ejecución integral de eventos corporativos, lanzamientos y convenciones.',
        img:   '/assets/servicios/produccion-de-eventos/foto-01.webp',
        slug:  'produccion-de-eventos'
      },
      {
        title: 'Escenarios y Montaje', meta: 'Infraestructura · Seguridad',
        desc:  'Diseño estructural, truss, tarimas y montajes a medida con estándares de seguridad certificados.',
        img:   '/assets/servicios/escenarios-y-montaje/foto-02.webp',
        slug:  'escenarios-y-montaje'
      },
      {
        title: 'Pantallas LED', meta: 'Visual · Alta resolución',
        desc:  'Pantallas gigantes de alta resolución para impacto visual total en interiores y exteriores.',
        img:   '/assets/servicios/pantallas-led/foto-07.webp',
        slug:  'pantallas-led'
      },
      {
        title: 'Iluminación Profesional', meta: 'Diseño · Robótica',
        desc:  'Diseño de iluminación cinematográfica, robótica y ambiental que transforma cualquier espacio.',
        img:   '/assets/servicios/iluminacion-profesional/foto-02.webp',
        slug:  'iluminacion-profesional'
      },
      {
        title: 'Sonido Profesional', meta: 'Audio · Line-array',
        desc:  'Sistemas de audio line-array de alta fidelidad con cobertura precisa para cada recinto.',
        img:   '/assets/servicios/sonido-profesional/foto-02.webp',
        slug:  'sonido-profesional'
      },
      {
        title: 'CCTV y Seguridad', meta: 'Vigilancia · Monitoreo',
        desc:  'Instalación y gestión de sistemas de videovigilancia profesional para eventos y recintos de alta afluencia.',
        img:   '/assets/servicios/cctv-y-seguridad/foto-01.webp',
        slug:  'cctv-y-seguridad'
      },
      {
        title: 'Streaming', meta: 'Transmisión · Full HD · Multicámara',
        desc:  'Transmisión en vivo en alta definición con múltiples cámaras, realización en directo y cobertura a YouTube, Facebook, Zoom y más.',
        img:   '/assets/servicios/streaming/foto-01.webp',
        slug:  'streaming'
      },
    ];

    const COUNT   = SERVICES.length;
    let   active  = 0;
    let   bgSlot  = 'A';

    const frStage = $('#frStage');
    const frBgA   = $('#frBgA');
    const frBgB   = $('#frBgB');
    const frInfo  = $('#frInfo');
    const frMeta  = $('#frMeta');
    const frTitle = $('#frTitle');
    const frDesc  = $('#frDesc');
    const frCtr   = $('#frCounter');
    const frPrev  = $('#frPrev');
    const frNext  = $('#frNext');
    const frCta   = $('#frCta');

    const wi = v => ((v % COUNT) + COUNT) % COUNT;

    // Crear 5 slots de tarjeta fijos (-2,-1,0,1,2)
    const OFFSETS = [-2, -1, 0, 1, 2];
    const slots   = {};
    OFFSETS.forEach(off => {
      const card  = document.createElement('div');
      card.className = 'fr-card';
      const img   = document.createElement('img');
      img.loading = 'lazy';
      const glare = document.createElement('div');
      glare.className = 'fr-card__glare';
      card.append(img, glare);
      frStage.appendChild(card);
      slots[off] = { card, img };
      if (off !== 0) card.addEventListener('click', () => navigate(off > 0 ? 1 : -1));
    });

    function applyTransforms() {
      OFFSETS.forEach(off => {
        const { card, img } = slots[off];
        const item = SERVICES[wi(active + off)];
        const dist = Math.abs(off);
        const isC  = off === 0;

        img.src = item.img;
        img.alt = item.title;

        const x  = off * 300;
        const z  = -dist * 155;
        const sc = isC ? 1 : Math.max(0.68, 1 - dist * 0.16);
        const ry = off * -22;
        const op = isC ? 1 : Math.max(0.12, 1 - dist * 0.44);
        const bl = isC ? 0 : dist * 5;
        const br = isC ? 1 : Math.max(0.35, 1 - dist * 0.33);

        card.style.transform = `translateX(${x}px) translateZ(${z}px) scale(${sc}) rotateY(${ry}deg)`;
        card.style.opacity   = op;
        card.style.filter    = bl ? `blur(${bl}px) brightness(${br})` : 'none';
        card.style.zIndex    = isC ? 20 : 10 - dist;
        card.style.cursor    = isC ? 'default' : 'pointer';
      });
    }

    function swapBg() {
      const item = SERVICES[wi(active)];
      const next = bgSlot === 'A' ? frBgB : frBgA;
      const prev = bgSlot === 'A' ? frBgA : frBgB;
      next.style.backgroundImage = `url('${item.img}')`;
      next.classList.add('is-active');
      prev.classList.remove('is-active');
      bgSlot = bgSlot === 'A' ? 'B' : 'A';
    }

    function refreshInfo(animate) {
      const item = SERVICES[wi(active)];
      frCtr.textContent = `${wi(active) + 1} / ${COUNT}`;
      if (!animate) {
        frMeta.textContent  = item.meta;
        frTitle.textContent = item.title;
        frDesc.textContent  = item.desc;
        if (frCta) frCta.href = `/servicios/${item.slug}.html`;
        return;
      }
      frInfo.classList.add('is-fading');
      setTimeout(() => {
        frMeta.textContent  = item.meta;
        frTitle.textContent = item.title;
        frDesc.textContent  = item.desc;
        if (frCta) frCta.href = `/servicios/${item.slug}.html`;
        frInfo.classList.remove('is-fading');
      }, 210);
    }

    function navigate(dir) {
      active += dir;
      applyTransforms();
      swapBg();
      refreshInfo(true);
    }

    // Init
    swapBg();
    applyTransforms();
    refreshInfo(false);

    frPrev.addEventListener('click', () => navigate(-1));
    frNext.addEventListener('click', () => navigate(1));

    // Teclado
    frWrap.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    });

    // Rueda del ratón (debounced)
    let lastWheel = 0;
    frWrap.addEventListener('wheel', e => {
      const now = Date.now();
      if (now - lastWheel < 400) return;
      const isH  = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = isH ? e.deltaX : e.deltaY;
      if (Math.abs(delta) > 20) {
        navigate(delta > 0 ? 1 : -1);
        lastWheel = now;
      }
    }, { passive: true });

    // Arrastre / swipe
    let dragX = null;
    frWrap.addEventListener('pointerdown', e => {
      if (e.target.closest('.fr-controls, .fr-cta')) return;
      dragX = e.clientX;
      frWrap.setPointerCapture(e.pointerId);
    });
    frWrap.addEventListener('pointerup', e => {
      if (dragX === null) return;
      const diff = dragX - e.clientX;
      if (Math.abs(diff) > 50) navigate(diff > 0 ? 1 : -1);
      dragX = null;
    });
  }

  /* ---------- Lightbox (galería de servicios) ---------- */
  (function initLightbox() {
    // Crear overlay una sola vez
    const overlay = document.createElement('div');
    overlay.id = 'lb';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Imagen ampliada');
    overlay.innerHTML = '<button class="lb-close" aria-label="Cerrar">&times;</button><div class="lb-content"></div>';
    document.body.appendChild(overlay);

    const content = overlay.querySelector('.lb-content');
    const closeBtn = overlay.querySelector('.lb-close');

    const open = (el) => {
      content.innerHTML = '';
      if (el.tagName === 'IMG') {
        const img = new Image();
        img.src = el.src;
        img.alt = el.alt;
        content.appendChild(img);
      } else if (el.tagName === 'VIDEO') {
        const vid = document.createElement('video');
        vid.autoplay = true;
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.controls = true;
        Array.from(el.querySelectorAll('source')).forEach(s => {
          const src = document.createElement('source');
          src.src = s.src;
          src.type = s.type;
          vid.appendChild(src);
        });
        content.appendChild(vid);
        vid.play().catch(() => {});
      }
      overlay.classList.add('lb-open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    };

    const close = () => {
      overlay.classList.remove('lb-open');
      document.body.style.overflow = '';
      // Pausar video si hay uno
      const vid = content.querySelector('video');
      if (vid) vid.pause();
      setTimeout(() => { content.innerHTML = ''; }, 300);
    };

    // Delegación de eventos en galería e imagen de descripción
    document.addEventListener('click', (e) => {
      const img = e.target.closest('.svc-gallery__item img, .svc-body__img img, .bento__item img');
      const vid = e.target.closest('.svc-video video, .bento__item video');
      if (img) { e.preventDefault(); open(img); }
      if (vid) { e.preventDefault(); open(vid); }
    });

    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('lb-open')) close(); });
  })();

})();
