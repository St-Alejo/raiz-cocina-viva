import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const PAGES = [
  "/es", "/es/menu", "/es/planes", "/es/arma-tu-bowl", "/es/cobertura", "/es/nosotros", "/es/preguntas",
  "/en", "/en/menu", "/en/plans", "/en/build-your-bowl", "/en/delivery-areas", "/en/about", "/en/faq",
];
const noIntro = async (page: Page) => page.addInitScript(() => sessionStorage.setItem("raiz-intro", "1"));
const trackErrors = (page: Page) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  return errors;
};

test.describe("accesibilidad @a11y", () => {
  test("axe: sin violaciones serias ni críticas en ninguna página", async ({ page }, info) => {
    test.skip(!["reduced-motion", "mobile"].includes(info.project.name), "estado estático, escritorio y móvil");
    test.setTimeout(180_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await noIntro(page);
    const report: string[] = [];
    for (const path of PAGES) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await page.locator("h1:visible").waitFor();
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      for (const v of violations.filter((v) => v.impact === "serious" || v.impact === "critical")) {
        report.push(`${path} · ${v.id} · ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`);
      }
    }
    expect(report, report.join("\n")).toEqual([]);
  });
});

test.describe("SEO", () => {
  test("sitemap, robots y manifest; cada URL del sitemap responde 200", async ({ request }, info) => {
    test.skip(info.project.name !== "desktop", "una vez basta");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    expect(urls.sort()).toEqual([...PAGES].sort());
    for (const u of urls) expect((await request.get(u)).status(), u).toBe(200);
    expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
    const manifest = await (await request.get("/manifest.webmanifest")).json();
    expect(manifest.icons.length).toBeGreaterThan(0);
  });

  test("título y descripción únicos, Open Graph con imagen 1200×630", async ({ page, request }, info) => {
    test.skip(info.project.name !== "desktop", "una vez basta");
    const titles = new Set<string>();
    for (const path of PAGES) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      titles.add(await page.title());
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{60,}/);
      const og = (await page.locator('meta[property="og:image"]').first().getAttribute("content"))!;
      await expect(page.locator('meta[property="og:image:width"]').first()).toHaveAttribute("content", "1200");
      expect((await request.get(new URL(og).pathname)).status()).toBe(200);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
      await expect(page.locator('link[rel="icon"]').first()).toBeAttached();
    }
    expect(titles.size).toBe(PAGES.length);
  });
});

test.describe("robustez", () => {
  test.beforeEach(async ({ page }) => noIntro(page));

  test("navegación rápida entre páginas a mitad de animación", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/es");
    for (const path of ["/es/menu", "/es/planes", "/es", "/es/cobertura", "/es/nosotros", "/es/arma-tu-bowl", "/es"]) {
      await page.evaluate((p) => {
        const a = document.querySelector<HTMLAnchorElement>(`a[href="${p}"]`);
        if (a) a.click();
        else location.href = p;
      }, path);
      await page.waitForTimeout(180);
    }
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.locator("h1:visible")).toHaveCount(1);
    expect(errors).toEqual([]);
  });

  test("cambiar de idioma a mitad del scroll y de las animaciones", async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto("/es");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight * 0.45));
    await page.waitForTimeout(120);
    // Al subir un poco vuelve la cabecera (se oculta al bajar).
    await page.evaluate(() => window.scrollBy(0, -240));
    await page.locator("[data-header] [data-locale-switch]").first().click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight * 0.6));
    await page.waitForTimeout(100);
    await page.evaluate(() => window.scrollBy(0, -240));
    await page.locator("[data-header] [data-locale-switch]").first().click();
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.locator("h1:visible")).toHaveCount(1);
    expect(errors).toEqual([]);
  });

  test("recorrido completo arriba y abajo sin errores ni scroll horizontal", async ({ page }) => {
    test.setTimeout(120_000);
    const errors = trackErrors(page);
    for (const path of ["/es", "/en/menu", "/es/nosotros"]) {
      await page.goto(path);
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y <= h; y += 500) {
        await page.mouse.wheel(0, 500).catch(() => page.evaluate((yy) => window.scrollTo(0, yy), y));
        await page.waitForTimeout(40);
      }
      for (let y = h; y >= 0; y -= 900) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await page.waitForTimeout(40);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    }
    expect(errors).toEqual([]);
  });
});
