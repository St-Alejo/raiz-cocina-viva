// Prepara las fotos del rediseño v2 (Higgsfield, GPT Image 2.6) para la web.
// Uso: node assets-src/v2.mjs <carpeta-con-los-png-de-platos>
// Re-codifica a WebP con tamaños de servicio y recorta en círculo el bowl Pacífico.
import sharp from "sharp";
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";

sharp.cache(false); // en Windows la caché deja el archivo abierto y no se puede sobrescribir
const SRC = process.argv[2];
const V2 = "public/img/v2/";
const PLATOS = "public/img/platos/";
mkdirSync(PLATOS, { recursive: true });

const out = async (input, file, width, quality, alpha = false) => {
  const buf = await sharp(input).resize({ width, withoutEnlargement: true })
    .webp({ quality, alphaQuality: alpha ? 90 : undefined, effort: 6 }).toBuffer();
  writeFileSync(file, buf);
  console.log(file, Math.round(buf.length / 1024) + " KB");
};

// Bowl Pacífico: el recorte original traía un borde de fondo; máscara circular sobre el plato.
{
  const cx = 698, cy = 672, r = 652, S = 1320;
  const mask = Buffer.from(`<svg width="${S}" height="${S}"><circle cx="${S / 2}" cy="${S / 2}" r="${r}" fill="#fff"/></svg>`);
  const base = await sharp(V2 + "bowl-pacifico.webp").extract({ left: cx - S / 2, top: cy - S / 2, width: S, height: S }).png().toBuffer();
  const masked = await sharp(base).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  await out(masked, V2 + "bowl-pacifico.webp", 1200, 80, true);
}
for (const n of ["lulo-lima", "paisa"]) await out(readFileSync(V2 + `bowl-${n}.webp`), V2 + `bowl-${n}.webp`, 1200, 80, true);
for (const n of ["aguacate", "cilantro", "limon", "lulos", "maduros", "tomates"])
  await out(readFileSync(V2 + `ing-${n}.webp`), V2 + `ing-${n}.webp`, 640, 82, true);
await out(readFileSync(V2 + "lulo-recorte.webp"), V2 + "lulo-recorte.webp", 1000, 80, true);
for (const n of ["cocina", "hero-recipientes", "ingredientes"]) await out(readFileSync(V2 + `${n}.webp`), V2 + `${n}.webp`, 2000, 76);
for (const n of ["lulo", "lonchera"]) await out(readFileSync(V2 + `${n}.webp`), V2 + `${n}.webp`, 1200, 78);

// Fotos cenitales de la carta (cuadradas, fondo selva).
const fotos = { "lulo-lima": "bowl-lulo-lima-foto", "paisa-ligero": "bowl-paisa-foto", pacifico: "bowl-pacifico-foto" };
for (const [id, f] of Object.entries(fotos)) {
  if (!existsSync(V2 + f + ".webp")) continue;
  await out(readFileSync(V2 + f + ".webp"), PLATOS + id + ".webp", 1200, 78);
  rmSync(V2 + f + ".webp");
}
if (SRC) for (const id of ["res-hogao", "wrap-pollo", "wrap-garbanzo", "posta-yuca", "tilapia-patacon", "arepa-peto", "parfait-mora", "jugo-lulo", "jugo-maracuya"])
  await out(readFileSync(`${SRC}/${id}.png`), PLATOS + id + ".webp", 1200, 78);
