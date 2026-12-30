# Raíz Cocina Viva

> Sitio de una cocina de comida saludable en Medellín: bowls y planes semanales con lulo, aguacate Hass y quinoa de Nariño, pedidos por WhatsApp. Negocio ficticio creado para el portafolio de [NexoSumak](https://nexosumak.com).

**Demo:** https://25-raiz-cocina-viva.vercel.app

![Portada en escritorio](./docs/captura-desktop.png)

## Tipo y objetivo
- **Tipo:** sitio de marca con movimiento editorial + catálogo.
- **Rubro:** comida saludable a domicilio / planes semanales.
- **Idioma:** ES / EN (rutas localizadas: `/es/arma-tu-bowl` ↔ `/en/build-your-bowl`).
- **Objetivo del sitio:** que la persona arme su bowl o elija un plan y lo pida por WhatsApp con el
  pedido ya escrito (el número es ficticio: `+57 300 000 0000`).

## Dirección de arte (v2)
- **Estilo:** producto fotográfico sobre un escenario oscuro verde selva. El bowl, visto desde arriba y
  recortado, es el protagonista: gira con el scroll mientras los ingredientes entran volando y se posan,
  cada uno con su origen (lulo de Jardín, aguacate de Urrao, tomate de Marinilla). Secciones de contenido
  en crema; el lulo como único acento.
- **Paleta:** noche `#0A1510`, selva `#10241A`, crema `#F6F1E4`, papel `#FFFDF7`, lulo `#D4E445`,
  aguacate `#2E6B3C`.
- **Tipografías:** Bricolage Grotesque (títulos) / Instrument Sans (texto).
- **Decisiones clave:** fotos reales de platos e ingredientes en lugar de ilustración o 3D; cada plato
  dice de dónde viene cada ingrediente; nada de huecos vacíos al hacer scroll; sin JavaScript o con
  `prefers-reduced-motion` la página se ve completa y quieta. El lenguaje de movimiento se inspira en
  sitios de comida con motion editorial; código, imágenes y textos son propios.

## Stack
- Next.js 16 (App Router, Turbopack, Cache Components) · React 19 · TypeScript estricto
- Tailwind CSS v4 (tokens en `@theme`) · i18n nativo con `proxy.ts` y slugs por idioma
- GSAP 3 (ScrollTrigger, SplitText, CustomEase; Flip y Draggable + Inertia bajo demanda) · Lenis
- `next/image` con WebP recodificado por `sharp` (`assets-src/v2.mjs`); ninguna imagen pasa de 300 KB
- Playwright + axe-core · Lighthouse · Vercel

## Funcionalidades
- **Héroe:** el bowl gira al entrar y con el scroll; cinco ingredientes recortados llegan volando, se posan
  alrededor y muestran su origen.
- **Tres bowls, seis orígenes:** cambia de bowl y cada ingrediente aparece con su finca o plaza.
- **Tu meta:** acordeón por calorías con un día de ejemplo y la foto del plato.
- **Planes** arrastrables (con botones y teclado), **testimonios** con inercia, **foto de la cocina** que
  se abre al entrar y **parallax** suave en las fotos.
- **Menú** con fotos, filtros y búsqueda animados con Flip.
- **Arma tu bowl:** cada ingrediente cae al bowl; precio en COP y calorías al momento; el pedido sale a
  WhatsApp en el idioma activo.
- **Cobertura:** mapa SVG de Medellín; las zonas se iluminan al recorrer la lista.
- Manifiesto que se enciende palabra por palabra. Las escenas de scroll se crean con la primera
  interacción, en tareas cortas, para no bloquear la carga en móvil.
- SEO: metadatos por página, hreflang, Open Graph por idioma, sitemap, robots, manifest.

## Calidad
- **E2E (Playwright):** 102 pruebas en 4 proyectos (escritorio 1440, tablet 768, móvil 390, reduced-motion):
  axe (WCAG 2.1 AA, sin violaciones serias ni críticas en las 14 páginas), héroe completo sin JavaScript,
  giro del bowl con el scroll, pesos de imágenes, navegación rápida y cambio de idioma; en verde dos veces en local y contra la URL en vivo.
- **Lighthouse móvil (en vivo):** Performance 99–100, Accesibilidad 100, Buenas prácticas 100, SEO 100
  en portada, menú, planes, arma tu bowl y EN; LCP 1,3–1,6 s y CLS 0.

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
| ![menú en móvil](./docs/captura-menu-movil.png) | ![tres bowls](./docs/captura-bowls.png) |
| | ![constructor de bowl](./docs/captura-constructor.png) |

## Créditos de imágenes
Fotos de platos, bowls, ingredientes recortados, cocina y lonchera: generadas para este proyecto con
GPT Image (vía Higgsfield). Fotos del mundo del negocio (no del negocio, que es ficticio), vía Wikimedia
Commons:
- "Solanum quitoense 4" — Franz Xaver, CC BY-SA 4.0
- "Chenopodium quinoa -red faro- MHNT.BOT.2007.43.66" — Roger Culos, CC BY-SA 3.0
- "Canasta de guayaba verde en la plaza de mercado Minorista de Medellín" — TEspiral, CC BY-SA 4.0
- "Metro de Medellín, Colombia" — Guía de Viajes Oficial de Medellín, CC BY 2.0
- "El aguacate Hass" — Adriana Ornelas Bernal, CC BY-SA 4.0
- "Cerros del occidente del valle de Aburrá" — Alejandro Bayer Tamayo, CC BY-SA 2.0

Mapa, logo e iconos: hechos para este proyecto.
