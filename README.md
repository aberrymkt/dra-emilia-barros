# Dra. Emilia Barros — Sitio Web

Sitio web institucional para la Dra. Emilia Barros, cirujana maxilofacial.

## Stack

- HTML5 + CSS3 + JavaScript vanilla (sin frameworks)
- Google Fonts: Fraunces (display) + Outfit (sans)
- Single-page con navegación interna (anchors)
- 100% responsive

## Estructura

```
dra-emilia-barros/
├── index.html                  # Página principal
├── assets/
│   ├── css/
│   │   └── styles.css          # Todos los estilos
│   ├── js/
│   │   └── main.js             # Interacciones (nav, FAQ, scroll reveal)
│   └── img/
│       └── logo.jpg            # Logo de la doctora (reemplazar)
└── README.md
```

## Paleta de colores

Definida como variables CSS en `:root` dentro de `styles.css`.

| Variable | Hex | Uso |
|---|---|---|
| `--plum-900` | `#3D1F5C` | Morado oscuro (botones, fondos) |
| `--plum-700` | `#6B3FA0` | Morado principal del logo |
| `--plum-500` | `#8A5FC8` | Morado medio |
| `--lilac-300` | `#C9B3E8` | Lila claro |
| `--lilac-100` | `#EFE7F8` | Lila muy claro (fondos suaves) |
| `--coral` | `#F5B5A8` | Acento coral del logo |
| `--coral-soft` | `#FBE4DE` | Coral pastel |
| `--cream` | `#FAF7F4` | Fondo principal |
| `--cream-warm` | `#F4EDE5` | Fondo alternativo |
| `--ink` | `#1A1423` | Texto principal |
| `--ink-soft` | `#4A3E55` | Texto secundario |

## Secciones

1. **Hero** — Presentación principal
2. **Sobre / Conóceme** — Bio + filosofía de trabajo (3 puntos)
3. **Servicios** — 6 verticales: cirugía bucal, ortognática, reconstrucción, apoyo a ortodoncia, patología, telemedicina
4. **Proceso** — 4 pasos del paciente
5. **Stats** — Métricas (pendiente validar números reales)
6. **Preguntas frecuentes** — 5 FAQs
7. **Contacto** — Info + tarjeta CTA

## Botón "Agendar hora"

Aparece en 3 lugares:
- Nav superior
- Hero principal
- Tarjeta de contacto al final

Todos los botones tienen la clase `.agendar-btn`. Actualmente los que tienen `href="#"` no redirigen (placeholder).

**Para conectar a un sistema de agendamiento:**

Editar `assets/js/main.js`, en el bloque `// --- Botón "Agendar hora" ---`:

```js
document.querySelectorAll('.agendar-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    window.open('TU_URL_AQUI', '_blank'); // Calendly, WhatsApp, etc.
  });
});
```

O simplemente cambiar todos los `href="#"` y `href="#agendar"` en `index.html` por la URL del sistema de agendamiento.

## Pendientes antes de publicar

- [ ] Reemplazar logo SVG por el archivo real (`assets/img/logo.jpg` o similar)
- [ ] Subir foto profesional de la Dra. Emilia (reemplaza el placeholder en sección "Conóceme")
- [ ] Validar stats con la doctora (años de experiencia, pacientes intervenidos, % satisfacción)
- [ ] Conectar el botón "Agendar hora" al sistema correspondiente
- [ ] Configurar email real (`contacto@draemiliabarros.cl` o el que corresponda)
- [ ] Agregar enlace de WhatsApp con número
- [ ] Agregar dirección de la consulta en Santiago
- [ ] Configurar metaetiquetas Open Graph para redes sociales
- [ ] Agregar favicon
- [ ] Configurar Google Analytics / pixel de Meta si se va a hacer ads
- [ ] Configurar sitemap.xml + robots.txt para SEO

## Tipografía

```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=Outfit:wght@200;300;400;500;600&display=swap" rel="stylesheet">
```

- **Fraunces** — display serif para títulos
- **Outfit** — sans para body

## Cómo correrlo localmente

Como es HTML estático, simplemente abre `index.html` en el navegador, o usa cualquier server estático:

```bash
# Python 3
python3 -m http.server 8000

# Node (si tienes serve instalado)
npx serve

# Live Server (extensión VSCode) — clic derecho > Open with Live Server
```
