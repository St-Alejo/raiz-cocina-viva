# Raíz Cocina Viva

> Sitio de una cocina de comida saludable en Medellín: bowls y planes semanales con lulo, aguacate Hass y quinoa de Nariño, pedidos por WhatsApp. Negocio ficticio creado para el portafolio.

**Demo:** https://25-raiz-cocina-viva.vercel.app

![Portada en escritorio](./docs/captura-desktop.png)

## Tipo y objetivo
- **Tipo:** sitio de marca con experiencia interactiva (3D y movimiento) + catálogo.
- **Rubro:** comida saludable a domicilio / planes semanales.
- **Idioma:** ES / EN (rutas localizadas: `/es/arma-tu-bowl` ↔ `/en/build-your-bowl`).
- **Objetivo del sitio:** que la persona arme su bowl o elija un plan y lo pida por WhatsApp con el
  pedido ya escrito (el número es ficticio: `+57 300 000 0000`).

## Dirección de arte
- **Estilo:** «cocina viva»: discos de color plano, platos en 3D que caen y giran, tipografía grande y
  movimiento que acompaña el scroll. Sin degradados, sin vidrio, sin tarjetas con iconos.
- **Paleta:** selva `#10241A`, crema `#F6F1E4`, papel `#FFFDF7`, lulo `#D4E445`, aguacate `#2E6B3C`,
  pitaya `#C4245E`, maíz `#F4C534`.
- **Tipografías:** Bricolage Grotesque (títulos) / Instrument Sans (texto).
- **Decisiones clave:** el disco (plato, zona de reparto, botón) es el motivo del sitio; cada sección es
  una etapa del recorrido del plato (fresco → origen → tu meta → tu barrio → tu plan → el bowl → la
  cocina → a tu mesa), marcada en un indicador lateral. El lenguaje de movimiento se inspira en sitios de
  comida con motion editorial; código, modelos, imágenes y textos son propios.

## Stack
- Next.js 16 (App Router, Turbopack, Cache Components) · React 19 · TypeScript estricto
- Tailwind CSS v4 (tokens en `@theme`) · i18n nativo con `proxy.ts` y slugs por idioma
- GSAP 3 (ScrollTrigger, SplitText, Flip, Draggable + Inertia, CustomEase) · Lenis
- three.js + React Three Fiber + drei, modelos GLB hechos en Blender (CLI, scripts en `assets-src/blender`)
  y comprimidos con meshopt (bowl 65 KB, ciudad 91 KB, lonchera 27 KB)
- Playwright + axe-core · Lighthouse · Vercel

## Funcionalidades
- **Héroe 3D:** los ingredientes del bowl caen y rebotan; el plato se inclina con el puntero.
- **Mapa 3D de cobertura:** al bajar o al pasar por una zona, la cámara vuela al barrio, sus edificios
  suben en lima y una moto recorre la ruta desde la cocina.
- **Lonchera 3D:** gira con el scroll y se abre mostrando los envases.
- **Planes en abanico** arrastrables (con botones y teclado), **testimonios** con inercia y cursor propio,
  **vídeo de la olla** (render de Blender) que crece al entrar.
- **Menú** con filtros y búsqueda animados con Flip.
- **Arma tu bowl:** cada ingrediente cae al bowl ilustrado; precio en COP y calorías al momento; el
  pedido sale a WhatsApp en el idioma activo.
- Manifiesto que se enciende palabra por palabra; zonas del mapa que se iluminan al recorrer la lista.
- Respaldos: sin WebGL o con `prefers-reduced-motion` se ven imágenes y SVG estáticos y el contenido
  completo; en móvil three espera a la primera interacción.
- SEO: metadatos por página, hreflang, Open Graph por idioma, sitemap, robots, manifest.

## Calidad
- **E2E (Playwright):** 101 pruebas en 5 proyectos (escritorio 1440, tablet 768, móvil 390,
  reduced-motion, sin WebGL), en verde dos veces seguidas en local y contra la URL en vivo. Incluyen axe
  (WCAG 2.1 AA, sin violaciones serias ni críticas en las 14 páginas), navegación rápida, cambio de idioma
  a mitad de animación y recorrido completo del scroll.
- **Lighthouse móvil (en vivo):** Performance 97–100, Accesibilidad 96–100, Buenas prácticas 100,
  SEO 100. CLS 0 en todas las páginas medidas.

## Correr en local
```bash
npm install
npm run dev
```

Pruebas (con el servidor de producción):
```bash
npm run build
npx next start -p 3100
npx playwright test --workers=3
```

Variables opcionales: `NEXT_PUBLIC_WHATSAPP` (número de pedidos) y `NEXT_PUBLIC_SITE_URL` (URL pública).

## Capturas
| Móvil | Escritorio |
|---|---|
| ![móvil](./docs/captura-movil.png) | ![escritorio](./docs/captura-desktop.png) |
| ![menú en móvil](./docs/captura-menu-movil.png) | ![mapa 3D de cobertura](./docs/captura-cobertura-3d.png) |
| | ![constructor de bowl](./docs/captura-constructor.png) |

## Créditos de imágenes
Fotos del mundo del negocio (no del negocio, que es ficticio), vía Wikimedia Commons:
- "Lulo Fruit Colombia MB" — Mark Benecke, CC BY-SA 3.0
- "Solanum quitoense 4" — Franz Xaver, CC BY-SA 4.0
- "Chenopodium quinoa -red faro- MHNT.BOT.2007.43.66" — Roger Culos, CC BY-SA 3.0
- "Canasta de guayaba verde en la plaza de mercado Minorista de Medellín" — TEspiral, CC BY-SA 4.0
- "Metro de Medellín, Colombia" — Guía de Viajes Oficial de Medellín, CC BY 2.0
- "El aguacate Hass" — Adriana Ornelas Bernal, CC BY-SA 4.0
- "Cerros del occidente del valle de Aburrá" — Alejandro Bayer Tamayo, CC BY-SA 2.0

Platos, modelos 3D, vídeo de la cocina, mapa, logo e iconos: hechos para este proyecto.
