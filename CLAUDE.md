# 🧱 LANDING PAGE MODERNA — SISTEMA REUTILIZABLE (FRONTEND ONLY)

## 🎯 OBJETIVO

Este sistema define una plantilla base universal para generar landing pages modernas, ultra optimizadas para conversión, 100% frontend, sin backend obligatorio.

Debe ser reutilizable para:

- Empresas de servicios
- Tecnología
- Agencias digitales
- Consultoría
- Startups
- Negocios corporativos

---

# ⚙️ ARQUITECTURA Y TECNOLOGÍA OBLIGATORIA

## 🧠 PRINCIPIO BASE

La landing debe ser:

- Liviana
- Rápida de cargar
- Optimizada para Core Web Vitals
- Compatible con hosting simple (cPanel, Vercel, WordPress)

---

## ⚡ STACK TECNOLÓGICO RECOMENDADO (OBLIGATORIO)

### Opción principal (RECOMENDADA)

- Next.js (Static Export)
- TailwindCSS
- TypeScript (opcional pero recomendado)

### Alternativa ultra liviana

- HTML5 puro
- CSS3 (con variables)
- Vanilla JavaScript

---

## 🚀 REGLAS DE PERFORMANCE (OBLIGATORIAS)

- Peso total inicial < 2MB ideal
- Video hero comprimido (H.264 / H.265)
- Lazy loading en imágenes
- Uso de `loading="lazy"`
- Evitar librerías pesadas innecesarias
- JS mínimo crítico
- Fonts optimizadas (Google Fonts solo si es necesario)
- Uso de `preload` solo en recursos críticos

---

# 🔎 SEO BÁSICO (OBLIGATORIO EN TODA LANDING)

## 📌 SEO ON-PAGE

Cada landing debe incluir:

- `<title>` optimizado por intención de negocio
- `<meta name="description">` único
- `<meta name="keywords">` (opcional pero recomendado)
- Open Graph:
  - og:title
  - og:description
  - og:image
  - og:url
- Twitter Cards

---

## 🧭 SEO TÉCNICO BASE

- estructura semántica HTML:
  - `<header>`
  - `<main>`
  - `<section>`
  - `<footer>`
- uso correcto de H1, H2, H3:
  - SOLO 1 H1 por página
- URLs limpias:
  - `/servicios/{slug}`
- imágenes con `alt` descriptivo obligatorio

---

## ⚡ SEO PERFORMANCE

- Lighthouse score objetivo: 90+
- CLS bajo
- LCP optimizado (hero video controlado)
- carga diferida de assets no críticos

---

# 📦 ESTRUCTURA DE PROYECTO


/landing-template
│
├── index.html / pages/index.tsx
├── /assets
│ ├── video/
│ ├── images/
│
├── /components
│ ├── Hero
│ ├── Navbar
│ ├── Services
│ ├── About
│ ├── Projects
│ ├── Testimonials
│ ├── Contact
│ ├── Footer
│ ├── FloatingWhatsApp
│
├── /data
│ └── content.json
│
├── /styles
│ └── globals.css
│
└── script.js


---

# 📦 MODELO DE CONTENIDO (SIN BACKEND)

```json
{
  "hero": {
    "title": "",
    "subtitle": "",
    "video": "/assets/video/hero.mp4",
    "ctaPrimary": "",
    "ctaSecondary": ""
  },
  "services": [
    {
      "title": "",
      "description": "",
      "icon": "",
      "slug": ""
    }
  ],
  "about": {
    "title": "",
    "description": "",
    "metrics": [
      { "label": "Proyectos", "value": "120+" },
      { "label": "Clientes", "value": "80+" }
    ]
  },
  "projects": [],
  "testimonials": [],
  "clients": [],
  "contact": {
    "servicesList": []
  },
  "social": {
    "whatsapp": "",
    "instagram": "",
    "facebook": ""
  }
}
```

---

# 🧭 NAVBAR

- Inicio
- Servicios (dropdown dinámico)
- Nosotros
- Proyectos
- Testimonios
- Contacto

## Reglas

- Sticky
- Responsive (hamburger mobile)
- Servicios dinámicos desde JSON

---

# 🎬 HERO SECTION (CRÍTICO)

- Video fullscreen (100vh)
- Overlay optimizado para lectura
- CTA doble

## Reglas técnicas

- autoplay + muted + loop
- fallback image obligatorio
- adaptación mobile obligatoria

---

# 🏢 QUIÉNES SOMOS

- Historia
- Propósito
- Diferenciación
- Métricas animadas opcionales

---

# 🧩 SERVICIOS (CORE)

- Cards dinámicas
- hover interaction
- iconografía ligera

## Regla crítica

Cada servicio soporta:

```

/servicios/{slug}

🧠 PROYECTOS
Grid responsive
Lightbox JS liviano
filtro por categoría sin backend
💬 TESTIMONIOS
Carousel o grid
animaciones suaves
contenido corto y claro
🧾 CLIENTES
Logos en slider CSS
o grid optimizado
📩 CONTACTO (SIN BACKEND)
Campos obligatorios
Nombre
Apellido
Teléfono / WhatsApp
Servicio (select dinámico)
Mensaje
Métodos de envío
1. Mailto
2. Formspree / Getform
3. WhatsApp directo
📱 ELEMENTOS OBLIGATORIOS
🟢 WhatsApp flotante
fixed bottom-right
mobile-first
CTA directo
📸 Redes sociales
Instagram
Facebook
Footer + contacto
📱 RESPONSIVE (CRÍTICO)
Mobile-first obligatorio
Navbar colapsable
Video → fallback image en mobile
Servicios en scroll vertical
Inputs full width
CTA visible siempre en hero
🦶 FOOTER
links principales
servicios
redes sociales
contacto
legal
⚡ UX + PERFORMANCE
lazy loading obligatorio
JS mínimo
animaciones con IntersectionObserver
evitar librerías pesadas
foco en Core Web Vitals