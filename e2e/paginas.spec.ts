import { expect, test, type Page } from "@playwright/test";

const noIntro = async (page: Page) => page.addInitScript(() => sessionStorage.setItem("raiz-intro", "1"));
test.beforeEach(async ({ page }) => noIntro(page));

test.describe("menú con filtros", () => {
  test("filtrar por categoría y buscar deja solo los platos que coinciden", async ({ page }) => {
    await page.goto("/es/menu");
    const items = page.locator(".dish-item:visible");
    const total = await page.locator(".dish-item").count();
    await expect(items).toHaveCount(total);
    await page.locator("[data-filter='vegano']").click();
    await expect(page.locator("[data-filter='vegano']")).toHaveAttribute("aria-pressed", "true");
    await expect.poll(async () => (await items.evaluateAll((els) => els.map((e) => e.getAttribute("data-category")))).every((c) => c === "vegano")).toBe(true);
    const vegan = await items.count();
    expect(vegan).toBeGreaterThan(0);
    expect(vegan).toBeLessThan(total);
    await page.locator("[data-filter='todos']").click();
    await expect(items).toHaveCount(total);
    await page.locator("[data-menu-search]").fill("tilapia");
    await expect.poll(() => items.count()).toBeGreaterThan(0);
    await expect(items.first()).toContainText(/tilapia/i);
    await page.locator("[data-menu-search]").fill("zzzz");
    await expect(items).toHaveCount(0);
    await expect(page.locator("[data-menu-count]")).not.toBeEmpty();
  });
});

test.describe("arma tu bowl", () => {
  for (const [locale, name] of [
    ["es", "Quinoa de Nariño"],
    ["en", "Nariño quinoa"],
  ] as const) {
    test(`el pedido por WhatsApp lleva lo elegido y el total (${locale})`, async ({ page }) => {
      await page.goto(`/${locale}/arma-tu-bowl`);
      const order = page.locator("[data-builder-order]");
      await expect(order).toHaveAttribute("aria-disabled", "true");
      for (const id of ["quinoa", "pollo", "aguacate", "lulo"]) await page.locator(`[data-option='${id}']`).click();
      await expect(page.locator("[data-piece]")).toHaveCount(4);
      await expect(order).toHaveAttribute("aria-disabled", "false");
      const href = (await order.getAttribute("href"))!;
      expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
      const text = decodeURIComponent(href.split("text=")[1]);
      expect(text).toContain(name);
      const price = (await page.locator("[data-builder-price]").textContent())!.trim();
      expect(price).toMatch(/^\$[\d.]+$/);
      expect(text).toContain(price);
    });
  }
});

test.describe("cobertura y nosotros", () => {
  test("enfocar una fila ilumina su zona en el mapa", async ({ page }) => {
    await page.goto("/es/cobertura");
    await page.waitForFunction(() => String(window.__raiz?.path ?? "").endsWith("/cobertura"));
    const row = page.locator("[data-zone-row='envigado']");
    await row.focus();
    await expect(row).toHaveAttribute("data-active", "");
    await expect.poll(() => page.locator(".coverage-map [data-zone='poblado']").evaluate((g) => Number(getComputedStyle(g).opacity))).toBeLessThan(0.5);
    await expect.poll(() => page.locator(".coverage-map [data-zone='envigado']").evaluate((g) => Number(getComputedStyle(g).opacity))).toBe(1);
  });

  test("el manifiesto se enciende con el scroll @motion", async ({ page }, info) => {
    await page.goto("/es/nosotros");
    const m = page.locator("[data-manifesto]");
    await m.scrollIntoViewIfNeeded();
    if (info.project.name === "reduced-motion") {
      await expect(m.locator(".manifesto-word")).toHaveCount(0);
      return;
    }
    await expect.poll(() => m.locator(".manifesto-word").count()).toBeGreaterThan(5);
    await m.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight * 0.3));
    await expect.poll(() => m.locator(".manifesto-word").first().evaluate((w) => Number(getComputedStyle(w).opacity))).toBeGreaterThan(0.9);
  });
});
