# Rediseño v3 – Raíz: secuencias cinematográficas con el scroll

## Por qué
Steven revisó la v2 y sigue viéndola amateur frente a eatnaked.co: *"mira las animaciones increíbles que tienen… al hacer scroll van pasando cosas"*.
La diferencia de fondo (está en `research/RESEARCH.md`): EATnaked dibuja **secuencias de fotogramas prerenderizados en canvas** controladas por el scroll:
- un recorrido de cámara de **201 fotogramas** sobre la ciudad, con 4 tramos y pausas en las que entran tarjetas;
- una secuencia de **40 fotogramas** de la bolsa.

Además: hero fijado, cartas con `elastic.out`, una miniatura que se expande a pantalla completa con `Flip` y testimonios con `power4.out`. Nosotros giramos una foto plana.

## Ya generado por la orquestadora (Kling 4.0 con fotogramas clave)
- `public/seq/bowl/{l,p}/0001.webp …`: toma cenital fija en la que **el bowl vacío se llena**. Cada grupo de ingredientes cae y se posa (quinoa, pollo, aguacate, tomates y lulo, espinaca y cilantro, vinagreta).
- `public/seq/medellin/{l,p}/0001.webp …`: **vuelo de dron al atardecer** de Laureles y el estadio, cruzando el valle, a las torres de El Poblado. Es el equivalente a la secuencia de la ciudad de EATnaked, para la sección de cobertura.
- Cada carpeta tiene `manifest.json` (número de fotogramas, tamaños) y `poster.webp`.

## Qué construir
1. **Componente `ScrollSequence` reutilizable** (el motor de EATnaked documentado en RESEARCH; código propio):
   - Contenedor alto con un interior `sticky` de 100 vh y canvas *cover* con DPR ≤ 2.
   - Timeline de GSAP con `scrub: 1.05`, tramos y pausas de lectura.
   - Solo repinta si cambia el índice.
   - Carga progresiva: póster primero; al acercarse la sección, 1 de cada 8 fotogramas, luego 1 de cada 4, luego todos. Mientras falte un fotograma, se pinta el más cercano ya cargado.
   - Usa `p/` en vertical.
   - Reduced-motion o fallo de carga: póster estático.
2. **Hero = secuencia del bowl**: con el scroll, el bowl se llena y aparecen las etiquetas de origen de cada ingrediente justo cuando cae (Jardín, Urrao, Nariño, Marinilla…). Termina con el bowl completo y el titular. Sustituye a la rotación de la foto plana de la v2, o combínalas: la rotación puede ir en el selector de bowls.
3. **Cobertura = secuencia de Medellín**: 4 tramos con pausas. En cada pausa entra una tarjeta de zona de vidrio esmerilado (Laureles–Estadio, El Poblado, Envigado, Belén y Sabaneta) con precio de domicilio y horario. Así lo hace EATnaked con sus tarjetas de socios sobre la ciudad. El mapa SVG actual puede quedar debajo como resumen.
4. **Coreografías de EATnaked que faltan** (replica el movimiento, no el código; ver RESEARCH):
   - Miniatura que **se expande a pantalla completa con `Flip.fit` + `scrub`** (por ejemplo, la foto de la cocina).
   - Cartas de planes que entran con `elastic.out(1, 1)`.
   - Sección fijada que se desvanece y baja 30 px mientras la siguiente sube por encima.
   - Testimonios con `power4.out`.
5. Arreglo pendiente de la v2: la foto de la cocina se ve con un borde escalonado en la captura de página completa. Revisa el `clip-path` o la máscara inicial.

## Reglas
- No uses Seedance. Si hace falta otra secuencia (por ejemplo, la lonchera cerrándose), **pídela a la orquestadora**; no generes video tú.
- El póster tiene prioridad y los fotogramas no bloquean el LCP. Lighthouse móvil ≥ 80 / 90 / 90 / 90. E2E: el índice de la secuencia avanza con el scroll, no hay errores de consola y reduced-motion muestra el póster.
- Graba **un GIF o video corto del scroll** de la home a 1440 px en `research/capturas/v3/` y compáralo con EATnaked.
- Conventional Commits en español, sin atribución a Claude; push a main (Vercel despliega automáticamente).
