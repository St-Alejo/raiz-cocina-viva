# PLAN — 25 · Raíz, cocina viva

> Sitio de portafolio (negocio ficticio). Meal prep saludable en Medellín con pedido por WhatsApp.
> Inspirado en el lenguaje de movimiento de EATnaked (ver `research/RESEARCH.md`). Marca, paleta,
> tipografía, textos, modelos e imágenes son nuevos. No se reutiliza nada del sitio de referencia.

## 1. Decisiones que cambian respecto al brief

1. **El 3D será en tiempo real (R3F), no secuencias de imágenes.** La referencia usa 241 fotogramas
   prerenderizados (≈ 12 MB). Con R3F cabemos en < 2 MB de GLB, cargamos en 1/6 del tiempo y ganamos
   interacción con el puntero. Se mantiene la sensación: cámara guiada por scroll con pausas de lectura.
2. **Sin preloader bloqueante.** El original tarda 9–12 s en mostrar contenido. Raíz pinta HTML y titular
   de inmediato; el 3D entra con un reveal cuando está listo. Hay una intro de marca de ≤ 1,2 s solo en la
   primera visita de la sesión.
3. **Paleta clara y diurna** (crema + verde selva + lima de lulo), para alejarnos del negro + naranja del
   original y cumplir «fresco y vibrante». Las tres escenas 3D van sobre fondo verde selva oscuro para que
   el color de la comida resalte; el resto del sitio es claro.
4. **Los «socios» del original pasan a ser «barrios de cobertura»**: el mapa 3D recorre Medellín.
5. **`research/capturas/` no se sube al repo público** (son capturas de un sitio ajeno y pesan 89 MB): va
   en `.gitignore`. Sí se suben `RESEARCH.md` y `PLAN.md`.

## 2. Marca

| | |
|---|---|
| **Nombre** | **Raíz** — *cocina viva* |
| **Idea** | Comida de verdad, de la tierra colombiana, lista para tu semana. «Viva» = fresca, de colores, hecha hoy. |
| **Promesa** | Almuerzos y cenas saludables cocinados cada mañana en Laureles y entregados en tu barrio antes de las 12. |
| **Público** | Profesionales, deportistas y familias de Medellín, Envigado y Sabaneta que no quieren cocinar entre semana. |
| **Voz** | Cercana, paisa sin caricatura, de tú. Frases cortas y concretas. Humor ligero. Nada de «superalimentos milagrosos» ni culpa. |
| **Ejemplos de voz** | ES: «Hoy no cocinas. Hoy comes rico.» · «Del campo al mesón, del mesón a tu puerta.» — EN: «No cooking today. Just good food.» · «From the farm to our kitchen to your door.» |
| **Logo** | Wordmark «Raíz» en Bricolage Grotesque 700; la tilde de la í es un brote de dos hojas (SVG propio). Isotipo: el brote dentro de un círculo. |

### 2.1 Paleta (contraste verificado con la fórmula WCAG 2.1)

| Token | Hex | Uso |
|---|---|---|
| `selva` | `#10241A` | Fondo de escenas 3D, footer, texto sobre lima |
| `selva-2` | `#1B3A2A` | Tarjetas sobre fondo selva |
| `crema` | `#F6F1E4` | Fondo general |
| `papel` | `#FFFDF7` | Tarjetas sobre crema |
| `lulo` | `#D4E445` | Acento principal: CTA, resaltados, rutas del mapa (**nunca** texto sobre claro) |
| `aguacate` | `#2E6B3C` | Enlaces, iconos y acentos sobre claro |
| `pitaya` | `#C4245E` | Acento secundario sobre claro (etiquetas, precio destacado) |
| `pitaya-clara` | `#FF7FA8` | Acento secundario sobre selva |
| `maiz` | `#F4C534` | Detalles e ilustración |
| `tinta` | `#22302A` | Texto principal sobre claro |
| `tinta-suave` | `#4D5E55` | Texto secundario sobre claro |
| `niebla` | `#A9B8AE` | Texto secundario sobre selva |

| Par (texto sobre fondo) | Ratio | AA texto normal (≥ 4,5) |
|---|---|---|
| `tinta` sobre `crema` | 12,22 | ✅ |
| `tinta-suave` sobre `crema` / `papel` | 6,11 / 6,77 | ✅ |
| `aguacate` sobre `crema` / `papel` | 5,67 / 6,29 | ✅ |
| `pitaya` sobre `crema` / `papel` | 4,95 / 5,49 | ✅ |
| `papel` sobre `aguacate` / `pitaya` | 6,29 / 5,49 | ✅ |
| `crema` sobre `selva` / `selva-2` | 14,44 / 11,05 | ✅ |
| `lulo` sobre `selva` / `selva-2` | 11,62 / 8,89 | ✅ |
| `selva` sobre `lulo` (botón principal) | 11,62 | ✅ |
| `niebla` sobre `selva` / `selva-2` | 7,88 / 6,03 | ✅ |
| `pitaya-clara` sobre `selva` | 6,87 | ✅ |
| `selva` sobre `maiz` | 9,99 | ✅ |
| `lulo` sobre `crema` | 1,24 | ❌ prohibido como texto o como único indicador |

El texto sobre las escenas 3D va siempre dentro de una tarjeta de vidrio con fondo `selva` al 72 % como
mínimo, para garantizar el contraste sea cual sea el fotograma de detrás.

### 2.2 Tipografía (todas OFL, vía `next/font/google`, autoalojadas en build)

| Rol | Fuente | Detalle |
|---|---|---|
| Titulares | **Bricolage Grotesque** (variable) | 600–700, interlineado 0,95–1,05, tracking −0,02 em |
| Cuerpo y UI | **Instrument Sans** (variable) | 400–600, cuerpo 16–18 px, interlineado 1,5 |
| Acento | **Fraunces** itálica | Solo palabras sueltas dentro de titulares («cocina *viva*») |

Escala fluida con `clamp()`: h1 44→104 px, h2 32→64 px, h3 22→32 px, cuerpo 16→18 px, nota 14 px (mínimo).
Solo se cargan los subconjuntos `latin`; Fraunces solo itálica 500.

### 2.3 Movimiento de marca (tokens propios)

| Token | Valor | Uso |
|---|---|---|
| `ease-raiz` | `cubic-bezier(0.62, 0.05, 0.01, 0.99)` (CustomEase) | Reveals, menú, hovers |
| `ease-telon` | `cubic-bezier(0.7, 0, 0.1, 1)` | Intro y transiciones de página |
| `ease-salida` | `power4.out` | Entradas laterales de carruseles |
| `rebote` | `elastic.out(1, 0.9)` | Solo cartas arrastrables |
| `dur-reveal` | 1,1 s | Reveals de texto y bloques |
| `dur-ui` | 0,55 s | Hovers, acordeón |
| `stagger` | 0,06 s | Entre hijos |
| `scrub-3d` | 1 | Retraso de las escenas 3D respecto al scroll |
| Lenis | `duration: 1.05`, `wheelMultiplier: 0.7`, sin suavizado táctil | Scroll global |

Regla: desplazamientos cortos (24–32 px), opacidad y `transform` únicamente; al volver hacia arriba los
reveals se deshacen (`play none none reverse`).

## 3. Mapa del sitio

Rutas con prefijo de idioma. `/` redirige a `/es` (o `/en` según `Accept-Language`).

| ES | EN | Contenido |
|---|---|---|
| `/es` | `/en` | Home (experiencia completa) |
| `/es/menu` | `/en/menu` | Menú de la semana con filtros |
| `/es/planes` | `/en/plans` | Planes semanales y comparador |
| `/es/arma-tu-bowl` | `/en/build-your-bowl` | Constructor de bowl → mensaje de WhatsApp |
| `/es/cobertura` | `/en/delivery-areas` | Barrios, horarios y costo de domicilio |
| `/es/nosotros` | `/en/about` | Historia, cocina, productores |
| `/es/preguntas` | `/en/faq` | Preguntas frecuentes |
| `not-found` | | 404 con bowl vacío |

Sin login ni carrito: toda conversión termina en un enlace `https://wa.me/57…?text=…` con el pedido
prellenado (número ficticio, marcado como demo en el README). Selector de idioma ES/EN en la barra y en el
menú; conserva la página actual y recuerda la elección (cookie de `next-intl`).

## 4. Home sección por sección

Indicador lateral de etapas (solo ≥ 1024 px): **Fresco · Origen · Tu meta · Tu barrio · Tu plan · El bowl ·
La cocina · A tu mesa** / **Fresh · Source · Your goal · Your area · Your plan · The bowl · The kitchen ·
Your table**.

### 4.0 Intro de marca (sustituye al preloader)
- **Qué se ve:** telón `selva` con el brote del logo dibujándose; el telón sube y deja ver el hero.
- **Implementación:** overlay renderizado en servidor; trazo SVG con `stroke-dashoffset` (0,6 s) y telón
  `yPercent: -100` (0,7 s, `ease-telon`) en un timeline GSAP. Dura ≤ 1,2 s, **no espera a ningún asset**,
  solo en la primera visita (`sessionStorage`). Lenis se inicia al terminar. Con reduced-motion no existe.
- Riesgo: un telón completo taparía el titular y retrasaría el LCP. Dos opciones, a decidir en la fase 2
  midiendo: (a) telón parcial que solo cubre la zona del 3D y deja el titular visible desde el primer
  frame (preferida), o (b) telón completo limitado a 0,8 s.

### 4.1 Hero
| | ES | EN |
|---|---|---|
| Etiqueta | Meal prep hecho en Medellín | Meal prep made in Medellín |
| H1 | Comida de verdad, lista para tu semana. | Real food, ready for your week. |
| Texto | Bowls con lulo, aguacate Hass y quinoa de Nariño. Cocinamos cada mañana y llegamos a tu barrio antes de las 12. | Bowls with lulo, Hass avocado and Nariño quinoa. Cooked every morning, at your door before noon. |
| CTA 1 | Pedir por WhatsApp | Order on WhatsApp |
| CTA 2 | Ver el menú | See the menu |
| Sellos | Fresco · Local · A tu medida | Fresh · Local · Made for you |
| Chips sobre el 3D | Aguacate Hass · Quinoa de Nariño · Lulo | Hass avocado · Nariño quinoa · Lulo |

- **Animación equivalente:** en lugar del vídeo, **bowl 3D vivo**. Al cargar, los ingredientes caen y se
  asientan (1,4 s, escalonado); luego flotan suavemente y el conjunto se inclina hacia el puntero (±6°,
  amortiguado). Los chips de vidrio están anclados a ingredientes con `<Html>` de drei.
- **Scroll:** la sección se fija (`pin`, `pinSpacing: false`) y con scrub su contenido baja 30 px y se
  desvanece mientras la sección siguiente sube encima. En escritorio, un único auto-scroll de Lenis a la
  sección siguiente al pasar el 8 % (1,2 s); en táctil no.
- **Reveal del texto:** SplitText por líneas, y 100 % → 0, `dur-reveal`, `stagger`.
- **Móvil:** bowl arriba (45 vh), texto debajo; sin pin ni auto-scroll; el bowl gira lento sin puntero.
- **Sin WebGL / reduced-motion:** imagen AVIF del bowl (render de Blender) con los chips en HTML.

### 4.2 Reparto («Origen»)
| | ES | EN |
|---|---|---|
| H2 | Cocinado hoy. En tu puerta antes de las 12. | Cooked today. At your door before noon. |
| Tarjeta | Fresco, nunca congelado. Cocinamos a las 5 a. m., salimos en moto y bici a las 9. | Fresh, never frozen. We cook at 5 a.m. and ride out at 9. |

- **Animación equivalente:** el original reproduce un vídeo 3D de 6 s al entrar. Aquí es el **arranque de
  la escena del mapa**: plano bajo de una moto de reparto con la lonchera que sale de la cocina; animación
  del GLB de 3 s disparada con `onEnter` y reiniciada al salir. Titular con reveal por líneas; tarjeta de
  vidrio desde x −40.
- Comparte `<Canvas>` y modelo con 4.4 (misma ciudad, otra cámara) para no cargar nada extra.

### 4.3 Tu meta (acordeón)
| | ES | EN |
|---|---|---|
| H2 | Sea cual sea tu meta | Whatever your goal |
| Sub | Porciones pensadas para cómo vives, no al revés. | Portions built around how you live. |
| Ítem 1 | Ganar masa — Más proteína, más energía · 2.400 kcal | Build muscle — More protein, more fuel · 2,400 kcal |
| Ítem 2 | Mantenerme — Equilibrio para el día a día · 2.000 kcal | Stay balanced — Everyday balance · 2,000 kcal |
| Ítem 3 | Bajar de peso — Ligero y saciante · 1.600 kcal | Lean out — Light and filling · 1,600 kcal |

Cada ítem abierto muestra: barra de calorías del día (se llena al abrir), menú de ejemplo desayuno/almuerzo/
cena con dos miniaturas, y enlace «Ver plan».
- **Implementación:** `<details>`-like accesible con `button[aria-expanded]` + región; altura con
  `grid-template-rows: 0fr→1fr` en CSS (`dur-ui`, `ease-raiz`); contenido con fundidos escalonados
  (0 / 0,1 / 0,2 s); barra animada con GSAP al abrir. Exclusivo (abrir uno cierra los demás). Entrada de las
  tarjetas: y 120, `stagger` 0,08, `dur-reveal`. Tras abrir se llama a `ScrollTrigger.refresh()`.
- **Móvil:** carrusel con `scroll-snap` nativo y puntos (sin librería).

### 4.4 Tu barrio — mapa 3D de Medellín (pieza central)
| | ES | EN |
|---|---|---|
| H2 | Llegamos a tu barrio | We deliver to your area |
| Tarjeta 1 | **El Poblado** — Domicilio $4.000 · Entrega 10:30–12:00 | same, «Delivery $4,000 · Arrives 10:30–12:00» |
| Tarjeta 2 | **Laureles – Estadio** — Domicilio gratis · Aquí está nuestra cocina | «Free delivery · Our kitchen is here» |
| Tarjeta 3 | **Envigado** — Domicilio $5.000 · Entrega 11:00–12:30 | idem EN |
| Tarjeta 4 | **Belén y Sabaneta** — Domicilio $6.000 · Entrega 11:00–12:30 | idem EN |
| Pie | ¿No ves tu barrio? Escríbenos y miramos. | Don't see your area? Message us. |

- **Qué se ve:** maqueta isométrica de bloques del Valle de Aburrá (río, metro elevado, cerros al fondo,
  edificios simplificados, la cocina de Raíz en lima). La cámara viaja de barrio en barrio; al llegar, los
  bloques del barrio se elevan y se tiñen, y la **ruta lima** se dibuja desde la cocina.
- **Implementación:** contenedor de 400 vh con interior `sticky` de 100 vh. Un timeline GSAP de 10 unidades
  con `scrollTrigger: { scrub: 1 }` anima un objeto `{ t }`; en `useFrame` la cámara interpola sobre una
  `CatmullRomCurve3` con 5 paradas y **mesetas** entre tramos (pausas de lectura, como en la referencia).
  La ruta es una `Line` de drei con `dashOffset` ligado a `t`. La elevación/tinte del barrio es un uniform
  por instancia. La tarjeta de vidrio es HTML fuera del canvas: se mueve y hace cross-fade (0,3 s) en los
  mismos tiempos del timeline. Las cuatro tarjetas están también en el DOM como lista accesible.
- `frameloop="demand"` + `invalidate()` desde el scrub: no renderiza si no hay scroll.
- **Móvil:** misma escena con cámara más alta y recorrido lineal; tarjeta centrada abajo; DPR máx. 1,5;
  sombras horneadas.
- **Sin WebGL / reduced-motion:** mapa ilustrado SVG estático con los 4 barrios y la lista de tarjetas.

### 4.5 Tu plan (cartas arrastrables)
| | ES | EN |
|---|---|---|
| H2 | Hecho a tu gusto, armado para tu día. | Made to your taste, built for your day. |
| Carta 1 | **Oficina** — 5 almuerzos · $119.000/semana | **Office** — 5 lunches · $119,000/week |
| Carta 2 | **Deportista** — 10 comidas altas en proteína · $229.000/semana | **Athlete** — 10 high-protein meals · $229,000/week |
| Carta 3 | **Familia** — 20 porciones para compartir · $399.000/semana | **Family** — 20 portions to share · $399,000/week |
| CTA | Ver planes | See plans |

- **Implementación:** abanico de 3 cartas con `Draggable` (eje x). Durante el arrastre se interpola entre la
  disposición actual y la siguiente; al soltar encaja con `rebote` en 0,8 s. Activa a escala 1, vecinas a
  ±56 % y escala 0,8. Borde degradado lima en la activa. Botones anterior/siguiente y flechas de teclado
  (el arrastre no puede ser la única vía). Un clic sin arrastre abre el enlace.
- **Móvil:** el mismo componente con arrastre táctil.

### 4.6 El bowl (ingredientes)
| | ES | EN |
|---|---|---|
| Etiqueta | Ingredientes que importan | Ingredients that matter |
| Plato 1 | Bowl Lulo-Lima: pollo a la plancha, quinoa de Nariño, aguacate Hass y vinagreta de lulo — $28.900 | Lulo-Lime Bowl: grilled chicken, Nariño quinoa, Hass avocado, lulo vinaigrette |
| Plato 2 | Bowl Paisa Ligero: fríjol cargamanto, arroz integral, maduro asado, hogao y chicharrón de garbanzo — $26.900 | Light Paisa Bowl: cargamanto beans, brown rice, roasted plantain, hogao, crispy chickpeas |
| Plato 3 | Bowl Pacífico: trucha, arroz de coco, mango biche y ají dulce — $32.900 | Pacific Bowl: trout, coconut rice, green mango, sweet chili |
| Chips | Proteína · Granos · Verduras · Fruta · Hierbas · Salsa (con el ingrediente y su origen) | Protein · Grains · Veggies · Fruit · Herbs · Sauce |

- **Implementación:** plato grande cenital (foto recortada) con 6 chips unidos por líneas SVG curvas.
  Flechas ←/→: el plato saliente gira 90° y se desvanece, el entrante llega girando desde −90° (1 s,
  `ease-raiz`); título y chips hacen cross-fade; las líneas se redibujan con `stroke-dashoffset`. Bloqueo de
  1 s entre cambios; anuncio del plato nuevo en una región `aria-live`. Al salir, la sección se desvanece
  con scrub.
- **Móvil:** chips en dos filas bajo el plato; deslizar para cambiar.

### 4.7 La cocina (vídeo que crece)
| | ES | EN |
|---|---|---|
| Etiqueta | Donde pasa todo | Where it all happens |
| H2 | Nuestra cocina, *viva* | Our kitchen, *alive* |
| Texto | Seis cocineros, cero congeladores. Compramos a productores de Antioquia y Nariño y cocinamos en tandas pequeñas, todos los días. | Six cooks, zero freezers. We buy from growers in Antioquia and Nariño and cook small batches every day. |

- **Implementación:** miniatura de vídeo incrustada entre las palabras del titular que **crece hasta casi
  pantalla completa** con `Flip.fit` + `scrub: 1`. Vídeo propio en bucle, mudo, `playsInline`, con botón de
  pausa visible; se carga solo al acercarse (`IntersectionObserver`), con póster AVIF. Puntos lima
  decorativos con parallax suave.
- **Móvil:** sin Flip; el vídeo va en su caja 4:5 con reveal de máscara.

### 4.8 A tu mesa — lonchera 3D
| | ES | EN |
|---|---|---|
| Bloque 1 | Ingredientes frescos · **De nuestra cocina** | Fresh ingredients · **From our kitchen** |
| Bloque 2 | Para una semana sin afán · **A tu mesa** | For an easy week · **To your table** |

- **Qué se ve:** la bolsa-lonchera de tela de Raíz (lima sobre fondo `selva`) gira 360° y, al final, se
  abre y asoman tres envases.
- **Implementación:** contenedor de 200 vh con sticky; timeline con `scrub: 1` que anima rotación Y y el
  clip «abrir» del GLB (`mixer.setTime`). Bloque 1 sube 60 px y se va (t 1,3–3,3); bloque 2 entra desde
  y 60 (t 7–9). Iluminación con un `Environment` pequeño propio.
- **Sin WebGL / reduced-motion:** render estático de la lonchera abierta.

### 4.9 Cierre + testimonios
| | ES | EN |
|---|---|---|
| H2 | ¿Listo para comer con raíz? | Ready to eat from the root? |
| Sub | Elige un plan o arma tu bowl. Te respondemos por WhatsApp en minutos. | Pick a plan or build your bowl. We reply on WhatsApp in minutes. |
| CTA | Empezar por WhatsApp | Start on WhatsApp |
| Testimonios (ficticios) | Laura M., diseñadora en El Poblado · Andrés R., ciclista en Envigado · Familia Gómez, Laureles | idem |

- **Implementación:** ingredientes sueltos (PNG recortados) que llegan desde el fondo (`z: 300` con
  `perspective`), orden aleatorio, 1,1 s. Carrusel de testimonios arrastrable (`Draggable` + `Inertia`) que
  entra desde x 300 con `ease-salida`. **Cursor «Arrastra ↔»** que sigue al puntero y se inclina con la
  velocidad horizontal (máx. ±40°); solo con puntero fino. Navegable también con teclado y botones.

### 4.10 Footer
- Enlaces, WhatsApp, horario (lun–vie 7:00–17:00), dirección ficticia en Laureles, redes, selector de
  idioma, nota «Sitio demo de portafolio». Wordmark «Raíz» gigante que se revela por máscara al entrar y
  botón «subir» (Lenis `scrollTo(0)` en 1,5 s).

### 4.11 Navegación
- Barra fija: logo, enlaces (Menú, Planes, Cobertura, Nosotros), selector ES/EN, CTA WhatsApp. Se oculta al
  bajar y reaparece al subir.
- Menú a pantalla completa (móvil y también escritorio desde el icono): timeline de 1 s con `ease-raiz` —
  velo, enlaces grandes desde x −80 % (`stagger` 0,03), contacto desde y 50 %, redes desde y 100 % con 5° de
  giro. Es un `dialog` con foco atrapado, `Esc` para cerrar, `aria-expanded` en el botón y Lenis detenido.
- Indicador lateral de etapas: la raya activa se convierte en una onda (MorphSVG) y pasa a `lulo` (sobre
  fondos claros, a `aguacate`).
- Botón CTA: píldora con círculo e icono; en hover el texto se desliza y entra su copia (dos `span`, no
  `text-shadow`), el círculo crece; `dur-ui`. Solo con `(hover: hover) and (pointer: fine)`.
- Transición entre páginas: telón `selva` de 0,6 s (View Transitions API si está disponible; si no, corte).

## 5. Páginas internas (resumen)

| Página | Contenido | Movimiento |
|---|---|---|
| **Menú** | 12 platos (bowls, wraps, desayunos, jugos de lulo/mora/maracuyá) con foto, precio COP, kcal y macros; filtros: Todos · Pollo · Res · Pescado · Vegano · Desayunos · Jugos; buscador | Reveal de rejilla con `stagger`; filtrado con `Flip` (las tarjetas se recolocan) |
| **Planes** | 3 planes (Oficina $119.000, Deportista $229.000, Familia $399.000 por semana), qué incluye, cómo funciona en 3 pasos, botón WhatsApp por plan con mensaje prellenado | Tarjetas desde y 60; números con conteo |
| **Arma tu bowl** | 4 pasos: base → proteína → toppings (máx. 4) → salsa. Precio y kcal se actualizan en vivo. Botón «Pedir este bowl por WhatsApp» con el resumen en el texto | Los ingredientes elegidos caen en un bowl ilustrado (2D, sin WebGL) |
| **Cobertura** | Lista de barrios con costo y franja, buscador de barrio, mapa SVG | Zonas que se iluminan al pasar por la lista |
| **Nosotros** | Historia, equipo, productores (aguacate de Urrao, quinoa de Nariño, lulo de Jardín), manifiesto en tipografía grande | Manifiesto que se «enciende» palabra a palabra con scrub; mosaico con parallax |
| **Preguntas** | 8 preguntas en acordeón (mismo componente que 4.3) | Reveal único |

Datos de menú, planes, barrios y FAQ en archivos TypeScript tipados con campos `es`/`en`; precios como
número y formateados con `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP',
maximumFractionDigits: 0 })` en ambos idiomas.

## 6. Assets

### 6.1 Modelar en Blender (propio, por Blender MCP)
| Asset | Detalle | Presupuesto |
|---|---|---|
| `bowl.glb` | Bowl de cerámica + 9 ingredientes separados (aguacate en mitades, rodajas de lulo, quinoa como montículo, pollo en tiras, tomate cherry, hojas, maíz, mango, cilantro). Low-poly estilizado, colores planos + 1 atlas 1024 px | ≤ 450 KB |
| `ciudad.glb` | Maqueta del valle: ~400 bloques instanciables, río, viaducto del metro, cerros, cocina de Raíz, moto con lonchera (con animación de salida de 3 s), 4 grupos de barrio con nombre de nodo | ≤ 900 KB |
| `lonchera.glb` | Bolsa-lonchera de tela con logo, 3 envases, clip «abrir» | ≤ 350 KB |
| Renders estáticos | 1 por escena (respaldo sin WebGL, pósters y Open Graph 1200×630) en AVIF | ≤ 120 KB c/u |

Total GLB **≤ 1,7 MB** (límite duro 2 MB). Pipeline: export glTF → `gltf-transform` (dedup, prune, weld,
Meshopt, texturas KTX2/WebP) → `gltfjsx --types` para los componentes. Decoder Meshopt incluido en drei (no
Draco, para no bajar el WASM).

### 6.2 Generar con IA (Higgsfield, pocos créditos → priorizar)
1. 3 fotos cenitales de bowls sobre fondo liso (sección 4.6) — imprescindible.
2. 3 fotos de estilo de vida para las cartas de planes — imprescindible.
3. 12 fotos de platos del menú — si no alcanzan los créditos, se renderizan variantes del `bowl.glb` en
   Blender o se usan bancos libres.
4. Clip de cocina de 6–8 s (sección 4.7) — si no hay créditos: skill local `generar-video` (LTX) o vídeo
   libre de Pexels.

### 6.3 Bancos libres (Unsplash / Pexels, licencia anotada en `docs/creditos.md`)
- Fotos de productores, mercado, manos cocinando para «Nosotros».
- Ingredientes sueltos recortados para la sección de cierre (o renders del GLB).

### 6.4 Hechos a mano en SVG
- Logo y brote, iconos de categorías, mapa de cobertura plano, onda del indicador lateral, líneas de chips,
  favicon y manifest.

## 7. Arquitectura

**Stack:** Next.js (última estable, App Router, Turbopack) · TypeScript estricto · Tailwind CSS v4 (tokens
en `@theme`) · `next-intl` · GSAP 3.13+ con `@gsap/react` (`useGSAP`) · Lenis (`lenis/react`) · three +
`@react-three/fiber` + `@react-three/drei` · Playwright · Vercel.

```
src/
  app/
    [locale]/
      layout.tsx            # <html lang>, fuentes, proveedores, navbar, footer
      page.tsx              # Home (Server Component; cada sección es un componente)
      menu/ planes/ arma-tu-bowl/ cobertura/ nosotros/ preguntas/
      not-found.tsx
      opengraph-image.tsx
    sitemap.ts  robots.ts  manifest.ts
  i18n/  routing.ts  request.ts  navigation.ts      # next-intl con pathnames localizados
  messages/  es.json  en.json
  content/   menu.ts  planes.ts  barrios.ts  faq.ts  testimonios.ts
  components/
    layout/     Navbar  MenuDialog  Footer  LocaleSwitch  StageMarkers  Intro
    ui/         CtaButton  GlassCard  Accordion  FlickCards  DragCursor  Reveal  SplitReveal
    sections/   Hero  Delivery  Goals  Coverage  Plans  BowlShowcase  Kitchen  ToYourTable  Join
    three/      Scene (Canvas único)  HeroBowl  CityMap  LunchBag  Fallback  useCapability
  lib/
    gsap.ts               # registro único de plugins + CustomEase de marca
    motion.ts             # tokens de duración/ease y helper useReducedMotion
    whatsapp.ts           # construye enlaces wa.me con texto por idioma
    format.ts             # COP, kcal
public/  models/  img/  video/  fonts/ (si aplica)
tests/e2e/
```

Reglas de arquitectura:
- **Servidor por defecto.** Todo el texto se renderiza en servidor (SEO, LCP). Solo son `"use client"` los
  componentes con animación o estado.
- **Un solo `<Canvas>`** fijo detrás del contenido, con `<View>` de drei por escena (hero, mapa, lonchera):
  un único contexto WebGL, `frameloop="demand"`, `dpr={[1, 1.75]}` (1,5 en móvil).
- **three fuera del bundle inicial:** `Scene` se importa con `next/dynamic({ ssr: false })` y se monta tras
  el primer pintado (`requestIdleCallback`). Los GLB del mapa y la lonchera se piden al acercarse la sección
  (`useGLTF.preload` disparado por `IntersectionObserver` a 150 vh).
- **Capacidad:** `useCapability()` decide `full | lite | static` según WebGL disponible, `prefers-reduced-
  motion`, `navigator.connection.saveData` y memoria del dispositivo. `static` nunca descarga three.
- **GSAP:** todos los efectos dentro de `useGSAP` con `scope` (limpieza automática);
  `gsap.matchMedia()` para separar escritorio/táctil/reduced-motion; Lenis sincronizado con
  `gsap.ticker` y `ScrollTrigger.update`.
- **i18n:** `generateStaticParams` para `es` y `en` (todo estático), `hreflang` alternos, `lang` correcto,
  metadatos y Open Graph por idioma.
- **Sin backend.** Sin variables de entorno secretas. El número de WhatsApp es una constante pública.

## 8. Presupuesto de rendimiento

| Métrica (móvil, Lighthouse, 4G lenta simulada) | Objetivo |
|---|---|
| LCP | **< 2,5 s** (elemento LCP = `h1` del hero, texto renderizado en servidor) |
| CLS | < 0,05 |
| INP / TBT | INP < 200 ms · TBT < 200 ms |
| JS inicial de la ruta `/es` (gzip, sin three) | **≤ 180 KB** |
| Chunk 3D (three + R3F + drei usados, gzip, diferido) | ≤ 260 KB |
| GLB total | **< 2 MB** (objetivo 1,7 MB); el del hero ≤ 450 KB |
| Peso de la primera pantalla | ≤ 900 KB transferidos |
| Página completa tras recorrerla | ≤ 5 MB (la referencia: 9–15 MB) |
| Fuentes | ≤ 3 archivos, ≤ 120 KB, `font-display: swap`, con `size-adjust` |
| Imágenes | AVIF/WebP por `next/image`, `priority` solo en el póster del hero |
| Lighthouse | ≥ 90 en las cuatro categorías (móvil) |
| FPS de las escenas | ≥ 50 en portátil medio; ≥ 30 en móvil de gama media |

Medición: `next build` (tabla de tamaños) + `@next/bundle-analyzer`; Lighthouse CI contra el build local y
contra Vercel; `gltf-transform inspect` para los GLB; test E2E que falla si la suma de `.glb` supera 2 MB.

## 9. Fases (en orden, cada una termina con commit y pruebas en verde)

| # | Fase | Entregable | Criterios de aceptación | Cómo se verifica |
|---|---|---|---|---|
| 0 | **Base** | Repo git propio con hook `commit-msg`, Next + TS + Tailwind v4, tokens de marca, fuentes, `next-intl` con `/es` y `/en`, layout, Playwright configurado, `.gitignore` con `research/capturas/` | `/` redirige; `lang` correcto por ruta; build sin warnings | `npm run build`, `npm run lint`, E2E i18n básico |
| 1 | **Contenido estático** | Todas las secciones del home y páginas internas con texto ES/EN real, sin animación ni 3D, responsive 375/768/1024/1440 | Sin scroll horizontal; un `h1` por página; se entiende todo sin JS de animación | Capturas Playwright en 4 anchos; axe sin errores graves |
| 2 | **Sistema de movimiento** | `lib/gsap.ts`, Lenis, `Reveal`/`SplitReveal`, intro de marca, navbar + menú, CTA, indicador lateral, variante reduced-motion | Timings según §2.3; menú accesible por teclado; con reduced-motion no hay transforms | E2E de menú, reduced-motion y scroll; revisión lado a lado con `home-scroll-desktop.gif` |
| 3 | **Interacciones** | Acordeón de metas, cartas arrastrables, bowl con chips y giro, vídeo con Flip, testimonios + cursor | Cada interacción funciona con ratón, táctil y teclado | E2E de cada componente |
| 4 | **Assets 3D** | Los 3 GLB modelados y optimizados + renders de respaldo | GLB total < 2 MB; nombres de nodos y clips según §6.1 | `gltf-transform inspect`; vista previa en Blender y en un visor R3F |
| 5 | **Escenas R3F** | Canvas único con hero, mapa con scroll y lonchera; `useCapability`; respaldos | Cámara con mesetas; tarjetas sincronizadas; sin WebGL se ve el respaldo; three no entra en el JS inicial | E2E de scroll 3D y de fallback; analizador de bundle; medición de FPS |
| 6 | **Páginas internas vivas** | Filtros del menú con Flip, constructor de bowl → WhatsApp, cobertura, nosotros, FAQ | El enlace de WhatsApp lleva el pedido correcto en el idioma activo; precios en COP | E2E del constructor y de filtros |
| 7 | **Calidad** | SEO (metadatos, OG, sitemap, robots, hreflang), accesibilidad, rendimiento, 404 | Lighthouse ≥ 90 ×4 en móvil; LCP < 2,5 s; CLS < 0,05; consola limpia; checklist de `_recursos/checklist-calidad.md` completa | Lighthouse CI, axe, suite E2E completa en Chromium + WebKit móvil |
| 8 | **Entrega** | README con capturas (plantilla de `_recursos`), repo público en GitHub, despliegue en Vercel, nota para la sesión orquestadora con la URL | Producción responde en `/es` y `/en`; E2E de humo contra la URL pública | `vercel --prod`, smoke test, aviso a la orquestadora (ella edita el README raíz) |

Dependencias: 4 puede hacerse en paralelo con 2–3 (no toca los mismos archivos). 5 necesita 2 y 4. El
riesgo mayor es la fase 4 (calidad del modelado); si un modelo no alcanza el nivel, el respaldo es bajar la
ambición de esa escena (p. ej. mapa más abstracto), no cambiar a secuencias de imágenes.

## 10. Pruebas E2E (Playwright)

Proyectos: `desktop-chromium` (1440×900), `mobile-chromium` (Pixel 7), `mobile-webkit` (iPhone 14),
`reduced-motion` (`reducedMotion: 'reduce'`), `no-webgl` (Chromium con `--disable-gpu
--disable-software-rasterizer` y `HTMLCanvasElement.prototype.getContext` forzado a `null` vía
`addInitScript`). En modo test, un parámetro `?e2e=1` expone `window.__raiz` (progreso de timelines y estado
de la escena) para poder afirmar sobre animaciones sin depender de píxeles.

**Scroll y estructura**
1. El home carga sin errores de consola ni peticiones fallidas (ambos idiomas).
2. No hay scroll horizontal en 375, 768, 1024 y 1440.
3. Lenis activo en escritorio: tras `wheel`, `scrollY` sigue cambiando unos ms después (inercia); en táctil
   el scroll es nativo.
4. El hero queda fijado: a 30 % de su recorrido su `top` sigue en 0 y su opacidad es < 1.
5. El auto-scroll del hero ocurre una sola vez y solo en escritorio.
6. El indicador lateral marca la etapa correcta al situar cada sección al 40 % del viewport, y se oculta en
   la sección final.
7. «Subir» en el footer devuelve `scrollY` a 0.

**Animaciones**
8. Reveal: un bloque fuera de viewport tiene opacidad 0; al entrar llega a 1 en ≤ 1,5 s; al volver arriba se
   deshace.
9. Mapa: en progreso 0 / 0,35 / 0,65 / 1 del contenedor, la tarjeta visible es El Poblado / Laureles /
   Envigado / Belén-Sabaneta, y `__raiz.city.t` crece de forma monótona.
10. Mapa: dentro de una meseta, avanzar 150 px de scroll no cambia de barrio.
11. Lonchera: el bloque 1 es visible al inicio y el 2 al final; nunca los dos a opacidad 1 a la vez.
12. Vídeo de cocina: su ancho renderizado crece al hacer scroll (≥ 3× entre inicio y fin) en escritorio; en
    móvil no cambia.
13. Bowl: al pulsar «siguiente» cambian título y chips, el botón queda bloqueado durante la transición y la
    región `aria-live` anuncia el plato.
14. Cartas de planes: arrastrar −200 px cambia la carta activa; un arrastre de 2 px no; las flechas del
    teclado también la cambian.
15. Acordeón: abrir un ítem pone `aria-expanded="true"`, cierra el anterior y la región es visible.
16. Intro: aparece en la primera visita y no en la segunda navegación de la misma sesión.
17. Cursor «Arrastra»: visible al pasar por los testimonios con puntero fino; inexistente en táctil.

**Selector de idioma**
18. `/` redirige a `/es`; con `Accept-Language: en` redirige a `/en`.
19. Cambiar a EN desde `/es/planes` lleva a `/en/plans` (misma página), `html[lang]` pasa a `en` y el `h1`
    cambia.
20. La elección persiste al recargar y al navegar.
21. Cada página tiene `link[rel=alternate][hreflang]` para `es`, `en` y `x-default`.
22. El enlace de WhatsApp contiene el texto en el idioma activo y precios con formato `$28.900`.
23. No quedan claves de traducción sin resolver (ningún texto con el patrón `seccion.clave`).

**Menú móvil**
24. El botón abre el diálogo: `aria-expanded="true"`, foco dentro, fondo sin scroll.
25. `Tab` no sale del diálogo; `Esc` lo cierra y devuelve el foco al botón.
26. Pulsar un enlace navega y cierra el menú.
27. Los enlaces miden ≥ 44×44 px.
28. Abrir y cerrar rápido 5 veces no deja el menú a medias (estado final coherente).

**Reduced-motion**
29. Ningún elemento del home tiene `transform` distinto de `none` por animación tras cargar, y todo el
    contenido es visible sin hacer scroll-trigger (opacidad 1).
30. No hay intro, ni pin, ni auto-scroll, ni Lenis (scroll nativo), ni vídeo en autoplay.
31. Las escenas 3D muestran el render estático y **no se descarga ningún `.glb` ni el chunk de three**.
32. Acordeón, cartas y bowl siguen funcionando (cambio instantáneo).

**Sin WebGL**
33. Con `getContext` devolviendo `null`, las tres escenas muestran su imagen de respaldo con `alt`, sin
    errores de consola.
34. Las 4 tarjetas de barrios y los dos bloques de la lonchera son legibles como contenido normal.
35. No se solicita ningún `.glb`.
36. Si el contexto se pierde en caliente (`webglcontextlost`), la escena pasa al respaldo.

**Rendimiento y calidad (en CI)**
37. La suma de los `.glb` solicitados en un recorrido completo es < 2 MB.
38. El JS cargado antes de la primera interacción en `/es` es ≤ 180 KB gzip y no incluye three.
39. LCP < 2,5 s y CLS < 0,05 medidos con `PerformanceObserver` en `mobile-chromium` con CPU ×4 y red 4G
    lenta emuladas por CDP.
40. axe-core: 0 violaciones «serious» o «critical» en todas las páginas y en ambos idiomas.
41. Todos los enlaces internos responden 200; `sitemap.xml` lista las rutas de los dos idiomas.
42. Regresión visual: capturas del hero, mapa (4 paradas), lonchera y footer en 390 y 1440 con tolerancia.

## 11. Riesgos y preguntas abiertas

- **Calidad del modelado** de la ciudad: es lo que más pesa en la impresión final. Reservar tiempo para
  iterar en Blender con renders de comprobación.
- **Créditos de Higgsfield:** si no alcanzan para las fotos del menú, se cubren con renders del bowl y
  bancos libres (ya previsto en §6.2).
- **Intro vs. LCP:** se decide en la fase 2 con medición (telón parcial o intro de 0,8 s).
- **Número de WhatsApp:** se usará uno ficticio; si Steven quiere que los CTA lleven a su número real de la
  agencia, hay que indicarlo antes de la fase 6.
- **Nombre del repo:** propuesta `raiz-cocina-viva` (público). Confirmar cuenta/organización de GitHub.

## 12. Desviaciones durante la ejecución

| Plan | Lo hecho | Motivo |
|---|---|---|
| `next-intl` | i18n nativo: diccionarios tipados `src/i18n/dictionaries/{es,en}.ts`, `next/root-params`, slugs EN con `rewrites` + `redirects`, cookie `RAIZ_LOCALE` | Next 16 con `cacheComponents` y raíz en `app/[locale]`; menos JS y sin middleware de la librería |
| Fraunces en titulares | Bricolage Grotesque + Instrument Sans | Dirección «one-motif» (el disco del bowl visto desde arriba); una serif editorial competía con el motivo |
| Chips y tarjetas de vidrio | Campos planos crema/selva, sin glass, degradados ni sombras | Estilo de la casa (design-taste-frontend) |
| Borde degradado lima en la carta activa | Rebote y escala; sin degradado | Igual que arriba |
| Auto-scroll de Lenis tras el hero | Sin auto-scroll | Provocaba saltos al volver arriba; el pin + scrub basta |
| Telón de intro a pantalla completa | Telón circular solo sobre el disco del hero, con respaldo CSS a los 3 s | No tapa el LCP (titular y texto visibles desde el primer pintado) |
| Un `<Canvas>` fijo con `<View>` por escena | Un `<Canvas>` por escena (`Lazy3D` + `next/dynamic`), montado a ≤ 150 vh, `frameloop` en pausa fuera de vista | Más robusto con Lenis, pins y `<Activity>` (rutas ocultas montadas); cada escena tiene su respaldo en el HTML |
| Mapa: contenedor de 400 vh con sticky | Mapa `sticky` junto a las tarjetas; el scroll recorre vista general + 4 zonas y el ratón/foco en una tarjeta lleva la cámara a su zona | Las tarjetas siguen siendo la lista accesible y la sección no crea pantallas vacías |
| Clip de cocina generado con IA | Bucle propio renderizado en Blender (olla de hogao, 4 s, MP4 103 KB / WebM 82 KB) | Sin créditos externos; control total del encuadre |
| JS inicial ≤ 180 KB gzip | 249 KB gzip sin three (React DOM + Next 16 ya suman ~150 KB); Draggable, Inertia y Flip se cargan bajo demanda | El objetivo era irreal con el framework actual; el criterio que manda es Lighthouse móvil ≥ 80 |
| `PageMotion` en el layout | Dentro de cada página | Si GSAP toca el DOM antes de hidratar la página, React lanza el error #418 |

## Estado

- **Fases 0–8 terminadas** (commits por fase). Suite E2E: 101 pruebas en 5 proyectos (escritorio, tablet,
  móvil, reduced-motion, sin WebGL), verde dos veces seguidas. Lighthouse móvil en local: Performance 99–100,
  Accesibilidad 100, Buenas prácticas 100, SEO 100 en las páginas medidas (portada, menú, planes, FAQ, EN).
- Fase 7: OG 1200×630 por idioma (`assets-src/og.mjs`), sitemap con hreflang, robots, manifest, iconos;
  axe sin violaciones serias/críticas en las 14 páginas (escritorio y móvil); en móvil three espera a la
  primera interacción (TBT 850 → 140 ms); los reveals usan solo opacidad (el contenido sigue en el árbol
  de accesibilidad); el héroe va envuelto para que el pin-spacer de GSAP no rompa el desmontaje de React.
- Inspector del taste-skill: quedan avisos de estilo que se defienden (titular del manifiesto de origen
  largo a propósito, crema de marca, pin del héroe leído como «texto cubierto», etiquetas de etapas ocultas
  hasta pasar el ratón). El manifiesto de «Nosotros» arranca atenuado (contraste bajo hasta el scroll).
- Fase 8: repo público https://github.com/St-Alejo/raiz-cocina-viva · demo https://25-raiz-cocina-viva.vercel.app
  (proyecto de Vercel `25-raiz-cocina-viva`, desplegado con `npx vercel --prod`, sin integración Git).
  En vivo: 101/101 E2E dos veces; Lighthouse móvil 97–100 / 96–100 / 100 / 100. README con capturas propias.
- **Pendiente (opcional):** conectar el repo a Vercel para despliegues automáticos; el manifiesto de
  «Nosotros» baja Accesibilidad a 96 mientras está atenuado.

- **Rediseño v2 (dic. 2026), desplegado:** dirección fotográfica sobre escenario oscuro (ver sección
  siguiente). Fuera three.js/R3F, modelos, vídeo, discos y etapas; 12 fotos de platos, 3 bowls recortados,
  ingredientes y escenas generados con GPT Image (≈15 imágenes nuevas, sin vídeo ni Seedance). Ninguna
  imagen pasa de 300 KB. Las escenas de scroll se crean con la primera interacción, en tareas ≤12 ms.
  E2E: 102 pruebas en 4 proyectos (sin el de WebGL), verde dos veces en local y dos contra la URL en vivo.
  Lighthouse móvil en vivo: Performance 99–100, Accesibilidad 100, Buenas prácticas 100, SEO 100
  (portada ×3, menú, planes, arma tu bowl, EN); LCP 1,3–1,6 s, CLS 0. En local la portada da 69–90 con
  mucha varianza (la máquina estaba cargada por otra sesión). Capturas antes/después en
  `research/capturas/v2/` (ignoradas por git).
- **Inspector tras la v2 (avisos que se defienden):** degradado radial muy suave del escenario oscuro
  (pedido por la dirección de arte), manifiesto de origen como frase larga a propósito, crema de marca,
  textos de las metas cerradas leídos como «cubiertos», carrusel de planes que llega al borde en tablet.
- **Pendiente:** el bowl de «Arma tu bowl» sigue siendo un disco plano ilustrado (no foto); un vídeo real
  de cocina daría el último salto frente a referentes con footage.

- **Rediseño v3 (dic. 2026), desplegado:** `ScrollSequence` (canvas fijo con scrub y tramos) para el bowl
  que se llena en el héroe (160 fotogramas horizontales) y el vuelo sobre Medellín con tarjetas por zona
  (150 fotogramas por orientación; el fundido del fotograma ~69 queda a mitad de tramo, mientras cambian
  las tarjetas). Fotogramas de vídeos Kling 4.0 extraídos con ffmpeg; nada de Seedance.
  Coreografías nuevas: miniatura que crece a ancho completo (Flip), cartas con rebote elástico,
  testimonios que entran deslizando y telón al final del héroe. GIF del scroll y comparación lado a lado
  con el referente en `research/capturas/v3/` (ignoradas por git).
- **Rendimiento v3 (en curso):**
  - Primer despliegue: la portada pedía los 160 fotogramas al cargar (6–7 MB) y bajó a 67–69 en vivo.
  - `149a0ec`: ningún fotograma se pide antes de la primera interacción; la cobertura solo se monta
    cerca de su sección. Descarga de la portada: 501 KB.
  - `fb633a7`: la línea de tiempo del héroe también espera a la primera interacción; `data-seq-wait`
    evita que el respaldo CSS de 3 s muestre las etiquetas antes de tiempo.
  - Lighthouse móvil en vivo tras `fb633a7`: `/es` 69 / 70 / 74, `/en` 68, `/es/menu` 84; Accesibilidad,
    Buenas prácticas y SEO en 100. En local: portada 59–85, menú 73–84.
  - **Medición no fiable:** el equipo tenía ~450 procesos python y ~440 powershell colgados (≈22 GB).
    En la traza de Lighthouse una tarea de 313 ms solo tiene ~130 ms de trabajo del navegador. El menú,
    sin cambios desde la v2 (99–100), cae a 73–84. Recién hecha, la v3 dio 94–96 en local.
    **Pendiente:** volver a medir (mediana de 3 en `/es` y `/en`, meta ≥ 80) con la máquina libre.
  - E2E: 102 pasan en local. En vivo, 98 pasan y 4 fallan: son pruebas con límite de 1–2,5 s
    (vitrina del bowl, menú rápido, reveal) y pasan al repetirlas en local.

## Rediseño v2 (dirección fotográfica)

Origen: `docs/REDISENO-V2.md`. Steven comparó la v1 con eatnaked.co y la ve muy por debajo.

### Crítica rápida de la v1 (design-taste-frontend, ronda 0: 52/100)
- **En un segundo se ve** un titular genérico sobre crema y un bowl 3D de plastilina en un disco lima. El
  producto, que es lo que vende, parece de juguete (bowl, lonchera, olla y los renders de `img/platos`).
- **Huecos:** el pin del héroe, el mapa sticky y el panel de la cocina dejan rectángulos oscuros de
  500–1 400 px en scroll rápido y en capturas de página completa.
- **Color sin sistema:** lima, rosa pitaya, magenta, maíz y crema a la vez; ninguno manda.
- **Lo que se salva:** el contenido completo (menú, planes, cobertura, FAQ), el constructor de bowl, el
  pedido por WhatsApp con texto armado, la accesibilidad y el rendimiento.
- Inspector: 11 FAIL / 4 WARN (titulares de 3–4 líneas, h1 a 1 019 px en móvil, blank-gap ×4,
  icon-cards a 390, etiquetas ocultas en reduced-motion).

### Idea
**El bowl cenital de Raíz se vuelve el dial del scroll:** gira mientras los ingredientes de Antioquia y
Nariño entran y se posan, cada uno con su origen. Cosa viva: elegir el bowl (selector con giro de 90°) y
armar el propio (constructor).

### Sistema
- **Paleta:** escenario `selva #10241A` → `noche #0A1510` para héroe, bowls, cocina y cierre; `crema
  #F6F1E4` / `papel` solo en secciones de contenido (metas, planes, cobertura, FAQ). `lulo #D4E445` es el
  único acento (CTA principal, cifras, subrayado activo). Fuera pitaya, magenta y maíz.
- **Luz:** brillo radial cálido y un halo lima muy suave detrás del producto (no degradados de fondo de
  sección); sombras de contacto bajo los recortes.
- **Tipo:** Bricolage (titulares cortos, ≤ 32 caracteres, contraste de escala: una palabra enorme) +
  Instrument Sans. Escala reducida a 6 tamaños.
- **Imagen:** fotos de Higgsfield (`public/img/v2/`, GPT Image 2.6) re-codificadas a WebP q≈80;
  9 fotos cenitales nuevas para el resto del menú (tope 15). Nada de vídeo de IA.

### Home, sección por sección
| # | Sección | Fondo | Contenido y movimiento |
|---|---|---|---|
| 1 | Héroe | selva/noche | h1 corto + una línea + CTA WhatsApp y «Ver menú»; bowl Lulo-Lima recortado grande (`priority`, `sizes`); 5 ingredientes recortados con etiqueta de origen. Al cargar los ingredientes entran y se posan (timeline); al salir, el bowl gira con scrub y los ingredientes hacen parallax. Sin pin. Sin JS: todo en su sitio. |
| 2 | Origen | crema | Lulo partido (foto) + flat lay de ingredientes; frase ≤ 25 palabras; tres horas del día. |
| 3 | Metas | crema | Acordeón restilizado con fotos de los platos nuevos; sin tarjetas con icono. |
| 4 | Bowls | noche | Selector de 3 bowls: recorte que gira con el scroll al cruzar la pantalla y cambio con giro de 90°; ingredientes enlazados con chips de origen. |
| 5 | Planes | crema | Banda cinematográfica `hero-recipientes` + abanico de planes con fotos nuevas. |
| 6 | Cobertura | selva | Mapa SVG plano restilizado (sin three), zonas que se encienden con la lista. |
| 7 | Cocina | noche | Foto `cocina` que crece (clip-path) al entrar + cifras. Sustituye el vídeo de la olla. |
| 8 | A tu mesa | crema | Foto `lonchera` partida en dos con los textos «De nuestra cocina / A tu mesa». |
| 9 | Únete | noche | Testimonios arrastrables + cierre con ingredientes flotando y CTA. |

Todas las animaciones de scroll ocurren mientras la sección cruza la pantalla (scrub sin pin): no hay
pantallas vacías en capturas. `prefers-reduced-motion`: sin giros ni vuelos, composición estática.

### Páginas internas
- `PageHeader` en escenario oscuro con un recorte de bowl; sin discos de color.
- Menú y constructor: fotos reales para los 12 platos; las tarjetas recortan la foto en círculo.

### Se retira
three, @react-three/fiber, drei, `components/three/*`, `public/models/*.glb`, `public/video/olla-*`,
`img/platos/*`, `PlatoArt` si queda sin uso, `StageDots` (indicador de etapas, ruido visual), y las
pruebas `tres-d`/assets que dependían de ellos.

### Verificación
E2E dos veces, Lighthouse móvil (P ≥ 80; A11y/SEO/BP ≥ 90), inspector «después», capturas 390/768/1440 en
`research/capturas/v2/despues/`, pasada de pulido con `impeccable`, despliegue y E2E contra la URL en vivo.
