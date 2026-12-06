// Genera public/og/{es,en}.jpg (1200×630) y los iconos a partir del plato del héroe. Uso: node assets-src/og.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const W = 1200, H = 630;
const copy = {
  es: ["Comida de verdad,", "lista para tu semana.", "Bowls y planes cocinados cada mañana en Medellín"],
  en: ["Real food,", "ready for your week.", "Bowls and weekly plans cooked every morning in Medellín"],
};
mkdirSync("public/og", { recursive: true });
const dish = await sharp("public/img/platos/lulo-lima.webp").resize(500, 500).png().toBuffer();
const mask = Buffer.from(`<svg width="500" height="500"><circle cx="250" cy="250" r="250"/></svg>`);
const round = await sharp(dish).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
for (const [lang, [a, b, c]] of Object.entries(copy)) {
  const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#10241A"/>
    <circle cx="990" cy="315" r="290" fill="#D4E445"/>
    <text x="72" y="120" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="44" fill="#D4E445">Raíz</text>
    <text x="72" y="300" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="56" fill="#F6F0E2">${a}</text>
    <text x="72" y="370" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="56" fill="#F6F0E2">${b}</text>
    <text x="72" y="470" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#A9B8AE">${c}</text>
    <text x="72" y="560" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="26" fill="#D4E445">Raíz Cocina Viva</text>
  </svg>`;
  await sharp(Buffer.from(svg)).composite([{ input: round, left: 740, top: 65 }]).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/og/${lang}.jpg`);
}
// Iconos: disco lima con el brote (versión simple del logo).
const icon = (s) => Buffer.from(`<svg width="${s}" height="${s}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <rect width="64" height="64" rx="14" fill="#10241A"/>
  <path d="M32 50V30" stroke="#D4E445" stroke-width="5" stroke-linecap="round"/>
  <path d="M32 32c-2-9-9-14-18-13 1 9 8 14 18 13Z" fill="#D4E445"/>
  <path d="M32 28c2-10 10-16 20-15-1 10-9 16-20 15Z" fill="#7FB241"/>
</svg>`);
await sharp(icon(512)).png().toFile("public/icon-512.png");
await sharp(icon(192)).png().toFile("public/icon-192.png");
await sharp(icon(180)).png().toFile("src/app/apple-icon.png");
import("node:fs").then((fs) => fs.writeFileSync("src/app/icon.svg", icon(64).toString()));
console.log("ok");
