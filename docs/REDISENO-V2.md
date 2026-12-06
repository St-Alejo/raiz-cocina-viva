# Rediseño v2 – Raíz (dirección de arte fotográfica)

## Por qué
Steven comparó el sitio publicado con eatnaked.co y lo ve "horrible". Diagnóstico de la orquestadora (capturas a 1440 px, 2026-12-06):

1. **Los 3D se ven de juguete.** El bowl, la lonchera y la olla de R3F tienen geometría y texturas de baja calidad (ingredientes como plastilina, chorizo de salsa en zigzag). EATnaked gana porque su producto es **fotorrealista**: un render cinematográfico sobre negro, con luz dramática.
2. **El hero parece una plantilla SaaS**: titular gigante y genérico sobre crema, con un círculo lima plano detrás del bowl. No tiene atmósfera ni jerarquía de producto.
3. **Hay huecos enormes vacíos**: secciones fijadas (pinned) que en captura o con scroll rápido quedan como rectángulos verde oscuro sin contenido (≈ 1 400 px), una tarjeta verde con un objeto diminuto y un cubo amarillo sobre un círculo rosa.
4. **Mezcla de colores sin sistema**: lima, rosa, verde, crema y magenta a la vez.

## Dirección nueva
- **Escenario oscuro "verde selva"** (`#10241A` → casi negro) para el hero y las secciones de producto, con luz cálida y un brillo lima sutil. El crema queda para las secciones de contenido (planes, cobertura, FAQ). Se elimina el rosa.
- **El producto es la foto**: bowls cenitales recortados que **rotan con el scroll** (rotación 2D de una foto cenital: barata y fotorrealista) mientras los ingredientes recortados entran volando y se posan, con etiquetas de ingrediente. Es el equivalente, con fotos, de la secuencia de fotogramas de EATnaked.
- **Tipografía editorial**: titulares más cortos y con contraste de escala (una palabra enorme, el resto pequeño). Usa las skills `design-taste-frontend` e `impeccable` (pasada de crítica y pulido al final).
- **Fuera los 3D de juguete**: retira `bowl.glb` y `lonchera.glb` (y la olla si es procedural). Conserva el mapa 3D de Medellín solo si, tras verlo, se ve bien; si no, cámbialo por un mapa ilustrado o SVG con barrios.

## Recursos ya generados (Higgsfield, GPT Image 2.6) en `public/img/v2/`
| Archivo | Uso sugerido |
|---|---|
| `bowl-lulo-lima.webp`, `bowl-paisa.webp`, `bowl-pacifico.webp` | Recortes circulares con transparencia (1400 px) para rotar en el hero y en el selector de bowls |
| `bowl-*-foto.webp` | La misma foto sobre fondo verde, para OG, tarjetas o fallback |
| `ing-aguacate / lulos / cilantro / tomates / maduros / limon.webp` | Ingredientes sueltos con transparencia, para la entrada al bowl o el parallax |
| `lulo.webp` (foto) y `lulo-recorte.webp` | Sección del ingrediente estrella (lulo partido con salpicadura) |
| `hero-recipientes.webp` | Recipientes de vidrio apilados, escena oscura 16:9 (planes semanales / banda cinematográfica) |
| `cocina.webp` | Cocina en Medellín de mañana, manos sirviendo (sección Nosotros/Cocina) |
| `lonchera.webp` | Lonchera verde en un balcón de Medellín (sustituye la lonchera 3D) |
| `ingredientes.webp` | Flat lay sobre crema (origen de los ingredientes) |

Si falta algo, genera más con Higgsfield (`generate_image`, modelo `gpt_image_2_6`, `quality: high`, `resolution: 2k`, unos 2 créditos por imagen) con el mismo estilo de luz y fondo. Tope: unas 15 imágenes más. **Nunca uses Seedance ni ningún modelo de video de Higgsfield.** Para el movimiento usa GSAP/R3F.

## Criterios de aceptación
- Hero a 1440, 768 y 390 px: producto fotográfico protagonista, legible, sin solapes. LCP con la imagen del hero en `priority` y `next/image` con `sizes` correctos.
- Ninguna sección con un hueco vacío mayor que una pantalla al hacer scroll normal, ni en una captura de página completa (el estado inicial de las animaciones debe verse bien sin JS).
- `prefers-reduced-motion`: sin rotaciones; composición estática.
- Lighthouse móvil: Performance ≥ 80; Accesibilidad, SEO y Buenas prácticas ≥ 90. E2E de Playwright en verde (actualiza las pruebas que dependían de los GLB retirados).
- Borra los assets que ya no se usen (GLB, imágenes viejas) para no inflar el repo.
- Capturas antes/después a 1440 y 390 en `research/capturas/v2/` (ignorado por git) y comparación honesta con eatnaked.co en el resumen final.
- Commits en Conventional Commits en español, sin atribución a Claude; `git push`; despliegue con `npx vercel --prod` y verificación en la URL en vivo.
