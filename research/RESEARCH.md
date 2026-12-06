# RESEARCH — referencia EATnaked (eatnaked.co)

> Investigación del sitio de referencia para el proyecto 25 «Raíz – cocina viva».
> Fecha: 2026-12-05. Caso de estudio: https://mdx.so/projects/eatnaked · Sitio: https://eatnaked.co
>
> **Regla de inspiración:** de aquí tomamos el *lenguaje de movimiento* (ritmo, timings, tipos de transición,
> estructura de scroll). No se copia código, modelos, imágenes, textos, logo ni nombre. Los valores numéricos
> de abajo documentan *cómo se siente* la referencia; en Raíz se reimplementan desde cero con marca,
> curvas y contenido propios.

## 0. Cómo se obtuvo la evidencia

| Método | Qué aportó |
|---|---|
| Playwright sobre Chrome real, 1440×900 y 390×844 (táctil) | 119 capturas en `capturas/`, vídeo y GIF del scroll completo del home, métricas (`datos-home.json`, `datos-paginas.json`) |
| Lectura estática de HTML/CSS/JS servidos (los módulos JS van **sin minificar**) | Timings, easings, ScrollTriggers y estructura exactos |
| REA `list_browser_targets` + `analyze_web_bundle` sobre la página abierta por CDP | 38 scripts observados y analizados, 0 rutas de cliente (es multipágina estático), 0 fallos de parseo |
| `curl -I` sobre assets | Peso real de secuencias, vídeos, fuente y cabeceras de caché |

Limitaciones: Claude in Chrome no estaba conectado (la extensión no respondió), así que la navegación se hizo
con un Chrome controlado por Playwright/CDP; el recorrido de hover se hizo por script, no a mano. El Bowl
Builder exige login (redirige a `/login`), no se pudo ver. LCP/CLS medidos en una sola pasada de laboratorio
sin throttling: son orientativos.

Archivos clave de `capturas/`:
- `home-scroll-desktop.gif` (+ `.webm` original) y `home-scroll-movil.gif` (+ `.webm`): scroll lento completo.
- `desktop-1440-00…22-*.png`, `movil-390-00…19-*.png`: home de arriba abajo.
- `desktop-1440-int-*.png`: hover de CTA, acordeón, cartas arrastrables, slider de bowl, sección final.
- `*-pag-<pagina>-N.png`: menú, about, community, FAQs, soporte, juice, login.
- `*-menu-abriendo.png` / `*-menu-abierto.png`: menú a pantalla completa.

## 1. Hallazgo principal

**El «3D» de la referencia no es WebGL en tiempo real.** No hay three.js ni R3F en el sitio vivo (el caso de
MDX menciona React + Blender, pero lo publicado es HTML multipágina con módulos ES vanilla). Las dos escenas
3D son **secuencias de imágenes prerenderizadas en Blender** dibujadas en `<canvas>` 2D y avanzadas con el
scroll. El héroe es un **vídeo en bucle** de 4,8 s.

Consecuencia para Raíz: podemos igualar la experiencia con R3F en tiempo real (GLB < 2 MB en total frente a
~12 MB de fotogramas) y además ganar interactividad (parallax con el puntero, cámara libre) que la referencia
no tiene.

## 2. Stack detectado

| Pieza | Versión / detalle |
|---|---|
| GSAP | 3.13.0 por CDN, con ScrollTrigger, CustomEase, SplitText, Flip, Draggable, InertiaPlugin, MorphSVGPlugin, TextPlugin (registrados todos; SplitText y Text no se usan en el home) |
| Lenis | 1.3.4 por CDN. `duration: 1`, `wheelMultiplier: 0.6`, enganchado a `gsap.ticker` con `lagSmoothing(0)`; `ScrollTrigger.update` en cada evento de scroll |
| Swiper | 11 (carruseles en móvil, velocidad 800 ms) |
| Vídeo | 2 `<video>` MP4 propios + reproductor Vimeo con controles a medida |
| 3D en vivo | Ninguno. Canvas 2D + secuencias AVIF/WebP |
| Tipografía | Satoshi Variable (300–900) autoalojada, 42 KB; además carga un kit de Typekit |
| Otros | Google Tag, Rewardful, Zendesk (páginas internas), Cloudflare |
| Arquitectura | HTML estático por página, CSS por componente, JS en módulos ES sin bundler (15 módulos = 15 peticiones en cascada) |

Unidades: todo el layout va en `rem` con `font-size` raíz fluido (≈7,7 px a 1440, ≈9 px a 390), de modo que
la composición escala como un lienzo. Breakpoints por **orientación** (`landscape`/`portrait`), no por ancho.

## 3. Curvas y duraciones base

| Nombre | Curva | Uso |
|---|---|---|
| Ease principal (GSAP) | `cubic-bezier(0.6, 0.08, 0.02, 0.99)` | Casi todos los reveals, menú |
| Ease del loader | `cubic-bezier(0.65, 0.01, 0.05, 0.99)` | Salida del preloader |
| Ease CSS | `cubic-bezier(0.625, 0.05, 0, 1)` | Hovers, acordeón (0,5–0,6 s) |
| Ease de carrusel | `cubic-bezier(0.075, 0.82, 0.165, 1)` | Desplazamientos de 1 s |
| Otros | `power4.out` (entrada de testimonios), `elastic.out(1, 1)` (cartas), `power1.out`, `none` (todo lo que va con scrub) |

Patrón general: **entrada lenta-rápida-muy lenta, de 1,2 s**, desplazamiento corto (30 px en Y) + opacidad,
stagger de 0,05–0,1 s, y `toggleActions: "play none none reverse"` (al volver hacia arriba la animación se
deshace). Nada de rebotes salvo en las cartas arrastrables.

## 4. Inventario del home (1440×900, alto total ≈ 12 700 px)

Indicador lateral fijo a la derecha («markers») con 7 etapas: Fresh · Source · Goals · Trusted · Lifestyle ·
Ingredients · Our Family · Table.

### 4.0 Preloader
- Pantalla negra con el isotipo en gris, contador `0%→100%` y círculos concéntricos girando (CSS `rotate`).
- El isotipo se «llena» de color con un `clipPath` que sube en 4 saltos (20/50/80/100 %): `yPercent`
  −20/−35/−80/−100, 0,5 s cada uno, ease principal; un degradado de fondo sube de opacidad 0,2→1.
- El porcentaje es **real**: lo marca la carga de la secuencia de la ciudad (se multiplica ×2, así que el
  loader acaba cuando va la mitad de los fotogramas).
- Salida (timeline, ease del loader): textos bajan 100 % con stagger 0,05 (0,6 s) → logo y círculos se
  desvanecen (0,6 s) → dos capas (negra y naranja) caen `yPercent: 100` en 1,3 s con 0,03 s de desfase,
  efecto telón → entran navbar (y −20, stagger 0,1, 1,2 s), titular/CTA (y 30, stagger 0,1), bloque
  inferior (x −20, stagger 0,08) y marcadores (x 10). Total ≈ 2,5 s. Lenis está detenido hasta el final.
- Medido: el loader tarda **9–12 s** en desaparecer en una conexión rápida. Es el peor punto del sitio.

### 4.1 Hero (100 vh)
- Fondo: vídeo en bucle (bowl con verduras cayendo) centrado bajo el titular; chips de vidrio esmerilado
  flotando sobre el vídeo (Vegetables / Grains / Proteins).
- Titular centrado de 3 líneas, etiqueta pequeña arriba, tres palabras-sello abajo a la izquierda, texto
  corto y botón fijo «Contact Us» en la esquina inferior derecha.
- Scroll: la sección se **fija** (`pin`, sin espaciado) desde arriba hasta que su borde inferior llega al
  40 % del viewport; con scrub, sus hijos pasan a opacidad 0 y bajan 30 px. La sección siguiente sube por
  encima (efecto cortina).
- Solo en horizontal: al pasar el 8 % de scroll, Lenis hace **auto-scroll** a la sección siguiente (1,2 s).
  Es un snap de una sola vez, dirigido.

### 4.2 «Delivered» — vídeo de reparto
- Vídeo 3D isométrico (camión con bowl sobre ciudad oscura), 6 s, **sin bucle**: se reproduce desde 0 cada
  vez que entra en viewport y se reinicia al salir (por ScrollTrigger `onEnter/onEnterBack/onLeave`).
- Titular centrado sobre el vídeo; tarjeta de vidrio con un dato a la izquierda.

### 4.3 «Goals» — objetivos (acordeón)
- Título a la izquierda (entra desde x −50, 1,2 s) y tres tarjetas en columna que entran desde y 150 con
  stagger 0,08, 1,2 s.
- Acordeón exclusivo (abrir una cierra las demás) hecho solo con CSS: `grid-template-rows 0fr→1fr` en 0,6 s
  con el ease CSS; al abrir, la etiqueta se desplaza −2 rem, aparece un anillo de progreso y el contenido
  (calorías actuales/objetivo con barra, menú del día con miniaturas) con fundidos de 0,6 s escalonados
  (0 / 0,1 / 0,2 s). El icono cambia a naranja.
- En móvil el acordeón se sustituye por un carrusel Swiper con paginación en barra.

### 4.4 «Partners» — ciudad 3D con scroll (pieza central)
- Contenedor de **3600 px (400 vh)** con un interior `position: sticky` de 100 vh; no usa `pin` de GSAP.
- Canvas a pantalla completa que dibuja una secuencia de **201 fotogramas** 1920×1080 (cámara que recorre
  una ciudad isométrica de bloques oscuros; un edificio verde central y edificios de marcas que se iluminan
  con rutas de neón que se van trazando).
- Timeline maestro de 10 unidades con `scrub: 1.05` (el fotograma «persigue» al scroll ≈1 s):
  - Fotogramas en 4 tramos con pausas: →60 (t 0,3–1,8), →110 (t 3–5), →160 (t 6–8), →200 (t 8–10). Las
    pausas son donde se lee cada tarjeta.
  - Titular grande: baja 100 % y se desvanece (t 0,1–2,1).
  - Tarjeta de vidrio: entra desde abajo-derecha (t 0–2), se desplaza a la derecha (t 3–5), vuelve al
    centro-abajo (t 6–10). Su contenido se cruza con fundidos de 0,3 s en t 4, 7,3 y 9,4 (4 socios).
  - En vertical: recorrido lineal de los 201 fotogramas, tarjeta centrada que sube y hace cross-fade con
    escala 0,9.
- Optimización: solo redibuja si cambió el fotograma **y** la velocidad de Lenis supera 0,2; `dpr` limitado
  a 2; doble canvas (buffer) para evitar parpadeo; dibuja con ajuste tipo `cover`.

### 4.5 «Design» — cartas arrastrables + titular
- Tres cartas con foto (Professional / Athlete / Family) en abanico: activa al centro (escala 1), vecinas
  desplazadas ±56 % a escala 0,8. Arrastre horizontal con Draggable: durante el arrastre se interpola entre
  la disposición actual y la siguiente; al soltar encaja con `elastic.out(1, 1)` en 0,8 s. Un clic sin
  arrastre (< 4 px) se reenvía al enlace de debajo.
- Borde de la carta activa con trazo degradado naranja.

### 4.6 «Bowl» — ingredientes
- Plato grande recortado por abajo, nombre del plato arriba y **6 chips de ingredientes** unidos al plato
  por líneas finas curvas, repartidos a izquierda y derecha.
- Flechas ← →: el plato **gira 90°** al salir y el nuevo entra girando desde el otro lado (transición CSS
  1 s con el ease principal), con cross-fade de título y de chips. Bloqueo de 1 s entre clics. 2 platos.
- Al salir de la sección, todo el bloque se desvanece con scrub.

### 4.7 «Action» — cocina (vídeo que crece)
- Titular en dos líneas con una miniatura de vídeo incrustada entre las palabras. Al hacer scroll, la
  miniatura **se expande hasta ocupar casi toda la pantalla** con `Flip.fit` + `scrub: 1` (viaja de un
  contenedor pequeño a uno grande). Puntos naranjas decorativos alrededor.
- El vídeo grande es un reproductor Vimeo con barra de progreso y mute propios.
- Texto y hijos: y 30 + opacidad, stagger 0,08, 1,2 s. En vertical no hay Flip: el vídeo va en su tamaño.

### 4.8 «Quality» — bolsa 3D con scroll
- Contenedor de **1800 px (200 vh)** con sticky de 100 vh. Secuencia de **40 fotogramas** WebP: una bolsa
  de tela naranja gira sobre un fondo de cocina desenfocado en blanco y negro (el único color es la bolsa).
- Mismo motor que la ciudad: `scrub: 1.05`, recorrido lineal. Dos bloques de texto: el primero sube 60 px y
  se desvanece (t 1,3–3,3); el segundo entra desde y 60 (t 7–9). Etiqueta pequeña + titular enorme.

### 4.9 «Join» — cierre + testimonios
- Verduras sueltas flotando alrededor del titular: entran desde `translateZ: 300` (se acercan desde el
  fondo) con orden aleatorio, 1,2 s. Titular + subtítulo + CTA con y 30, stagger 0,05.
- Carrusel de testimonios arrastrable: entra desde x 300 con stagger 0,1, `power4.out`, 1,5 s.
- **Cursor personalizado** dentro del carrusel: una píldora «Drag ↔» sigue al puntero y **se inclina según
  la velocidad horizontal** (hasta ±50°, con inercia 0,1 y amortiguación 0,95); al pulsar se escala a 0,8.

### 4.10 Footer
- Columnas de enlaces, contacto y redes; wordmark gigante a todo el ancho y botón circular «subir»
  (scroll suave a 0 en 1,5 s con bloqueo). Degradado cálido en la base.

### 4.11 Navbar y menú
- Barra transparente fija: logo + icono de 2 líneas + «Menu», enlaces centrales con punto, «Current
  Customer?» y CTA en píldora.
- Menú a pantalla completa (timeline pausado, 1 s, ease principal): velo de fondo, los enlaces centrales
  suben y desaparecen (stagger 0,03), los enlaces grandes entran desde x −80 % (stagger 0,03), contacto
  desde y 50 %, redes desde y 100 % con 5° de rotación, CTA desde y 80 %. El icono pasa de 2 líneas a X.
  Lenis se detiene mientras está abierto. El enlace bajo el cursor queda a opacidad 1 y el resto a ~0,4.
- Marcadores laterales: la raya de la etapa activa se **transforma en una onda** (MorphSVG) y se tiñe de
  naranja; se ocultan al llegar a la sección final.

### 4.12 Botón CTA (hover)
- Píldora de vidrio (`backdrop-filter: blur(14px)`) con círculo naranja e icono. En hover (solo puntero
  fino): el texto se desliza hacia abajo y entra una copia desde arriba (truco de `text-shadow` desplazado),
  el círculo se escala y la flecha se mueve; 0,6 s con el ease CSS.

## 5. Páginas internas

| Página | Qué tiene | Movimiento |
|---|---|---|
| `/our-menu` | Buscador, filtros en píldoras (All, Poultry, Beef, Seafood, Vegan, Salads & Wraps, Snacks, Mini-Meals), rejilla de 4 columnas con foto, nombre, precio y macros (cal/carbs/proteína) | Reveal de título y de rejilla al entrar; sin scrub |
| `/about-us` | Hero partido texto/foto, manifiesto en tipografía grande con palabras en naranja, mosaico de fotos, plato con chips, cierre | 4 ScrollTriggers con `scrub: 1` (título, rectángulos, comida, pie) |
| `/community` | Título, vídeo Vimeo, frase grande que se «ilumina», muro de fotos en columnas | Columnas de fotos con parallax (`scrub: 1`) |
| `/faqs` | Título a la izquierda, 6 preguntas en acordeón a la derecha | Reveal único |
| `/customer-support` | Formulario de contacto | Reveal único |
| `/juice-naked` | Línea de jugos | — |
| `/login`, `/register`, `/bowl-builder/*` | Cuenta de cliente y constructor de bowls (privado) | — |

Todas cargan el mismo bloque de 14 scripts por CDN, las use o no.

## 6. Comportamiento en móvil (390×844)

- Misma narrativa, sin pin del hero, sin auto-scroll, sin Flip, sin marcadores laterales, sin cursor.
- Las dos secuencias siguen activas con fotogramas en versión vertical (26 KB/fotograma de media).
- Acordeón y cartas pasan a carruseles Swiper. Menú a pantalla completa con la misma coreografía.
- CLS casi 0 (0,0002). El loader tarda ≈ 9 s.

## 7. Rendimiento observado

| Métrica | Escritorio 1440 | Móvil 390 |
|---|---|---|
| TTFB | 0,57 s | 0,58 s |
| DOMContentLoaded / load | 2,5 s / 4,3 s | 1,7 s / 3,8 s |
| Fin del preloader (contenido visible) | **11,6 s** | **9,2 s** |
| LCP reportado | 1,97 s (el `h1`, pero **tapado por el loader**) | no fiable (cambió durante el scroll) |
| CLS | **0,23** (malo) | 0,0002 |
| Peticiones en el recorrido | 406 | 353 |

Peso de los assets pesados (medido con `curl -I`):

| Asset | Horizontal | Vertical |
|---|---|---|
| Secuencia ciudad (201 AVIF, 1920×1080) | 10,3 MB (51 KB/fotograma) | 5,3 MB |
| Secuencia bolsa (40 WebP) | 1,7 MB | 0,55 MB |
| Vídeo hero (4,8 s) | 0,85 MB | igual |
| Vídeo reparto (6 s) | 1,6 MB | igual |
| JS propio + librerías | ≈ 140 KB comprimido en 37 archivos | igual |
| CSS | 25 KB en 9 archivos | igual |

Total de la primera visita al home: **≈ 15 MB en escritorio, ≈ 9 MB en móvil**.

Problemas concretos:
1. `Cache-Control: no-cache, no-store` también en imágenes y fotogramas: **cada visita vuelve a descargar todo**.
2. El contenido real aparece a los 9–12 s; el LCP «bueno» es ficticio porque el loader lo cubre.
3. CLS 0,23 en escritorio.
4. 15 módulos ES + 10 scripts de CDN sin empaquetar, varios plugins de GSAP cargados y no usados.
5. Los fotogramas se cargan todos por adelantado aunque el usuario no llegue a la sección.
6. Error 401 en consola (comprobación de sesión) en cada carga.

## 8. Accesibilidad y calidad observadas

- `lang="en"`, un solo `h1`, pero la página no tiene `<main>`, `<header>` ni `<section>`: todo son `div`.
- **No hay ningún tratamiento de `prefers-reduced-motion`** (ni en CSS ni en JS).
- El botón de menú es un `div` sin `role`, sin `aria-expanded` y no es alcanzable con teclado.
- Canvas sin texto alternativo; la información de las tarjetas de socios solo existe ligada al scroll.
- Cuerpo de texto muy pequeño: ≈ 7,7–12 px efectivos en varios bloques por el `rem` fluido.
- Texto gris sobre negro en párrafos secundarios con contraste bajo.
- Enlaces rotos: `href="connect@…"` (falta `mailto:`), `href="terms"` relativo.
- Sin `og:image`. Sin alternativa si falla la carga de la secuencia (canvas en negro).

## 9. Qué replicamos, qué cambiamos y qué mejoramos

| Referencia | En Raíz |
|---|---|
| Secuencias de imágenes (12 MB) | Escenas R3F en tiempo real con GLB < 2 MB en total; imagen estática de respaldo |
| Preloader de 9–12 s que bloquea | Sin bloqueo: HTML y titular visibles de inmediato; el 3D entra con un reveal cuando está listo. Intro de marca ≤ 1,2 s, solo en la primera visita de la sesión |
| Hero con vídeo | Bowl 3D vivo que reacciona al puntero y se «arma» al cargar |
| Ciudad con socios | Mapa 3D de Medellín con **barrios de cobertura** y la ruta del domiciliario |
| Bolsa girando | Lonchera/bolsa de Raíz que gira y se abre con el scroll |
| Sin reduced-motion | Variante completa sin movimiento, probada con E2E |
| `div` para todo | HTML semántico, menú accesible con foco atrapado y `Esc` |
| Solo inglés, USD | ES/EN con rutas, COP, pedido por WhatsApp |
| Caché desactivada | Assets con hash y caché inmutable (Vercel) |
| CLS 0,23 | Objetivo CLS < 0,05 reservando cajas |
| Texto de 8–12 px | Cuerpo mínimo 16 px en móvil |

Lo que **sí** queremos conservar del original, porque es lo que lo hace bueno:
- Un único ease de marca muy marcado y duraciones largas (≈ 1,2 s) con desplazamientos cortos.
- Scroll con inercia y escenas largas con *pausas de lectura* dentro del scrub.
- Scrub ligeramente retrasado (≈ 1 s) para que el 3D «flote» detrás del dedo.
- Alternancia de ritmo: escena inmersiva → bloque interactivo → escena inmersiva.
- Detalles táctiles: cartas con rebote, cursor que se inclina con la velocidad, plato que gira al cambiar.
- Vidrio esmerilado para las tarjetas que flotan sobre el 3D.
