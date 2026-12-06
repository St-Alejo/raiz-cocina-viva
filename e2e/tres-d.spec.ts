import { expect, test, type Page } from "@playwright/test";

const noIntro = async (page: Page) => page.addInitScript(() => sessionStorage.setItem("raiz-intro", "1"));
test.beforeEach(async ({ page }) => noIntro(page));

test.describe("escenas 3D", () => {
  test("el bowl 3D del héroe aparece sobre su respaldo", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "WebGL completo en escritorio");
    await page.goto("/es");
    await expect(page.locator("html")).toHaveAttribute("data-capability", "full");
    await expect(page.locator(".hero-bowl[data-3d='ready'] canvas")).toHaveCount(1, { timeout: 20_000 });
  });

  test("el mapa sigue a las tarjetas de barrio", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "WebGL completo en escritorio");
    await page.goto("/es");
    await page.locator("#barrio").scrollIntoViewIfNeeded();
    await expect(page.locator(".coverage-stage[data-3d='ready'] canvas")).toHaveCount(1, { timeout: 20_000 });
    await page.locator("[data-zone-card='envigado']").hover();
    await expect(page.locator("[data-zone-card='envigado']")).toHaveAttribute("data-active", "");
    await page.locator("[data-zone-card='laureles']").focus();
    await expect(page.locator("[data-zone-card='laureles']")).toHaveAttribute("data-active", "");
  });

  test("sin WebGL se ven los respaldos y no se descarga three @webgl", async ({ page }, info) => {
    test.skip(info.project.name !== "no-webgl");
    const glb: string[] = [];
    page.on("request", (r) => r.url().endsWith(".glb") && glb.push(r.url()));
    await page.goto("/es");
    await expect(page.locator("html")).toHaveAttribute("data-capability", "static");
    for (const sel of ["#barrio", "#mesa"]) await page.locator(sel).scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(glb).toEqual([]);
    for (const sel of [".hero-bowl .three-fallback", ".coverage-stage .three-fallback", "[data-table-stage] .three-fallback"]) {
      await expect(page.locator(sel)).toBeVisible();
      expect(Number(await page.locator(sel).evaluate((e) => getComputedStyle(e).opacity))).toBe(1);
    }
  });

  test("con reduced-motion no se monta 3D @motion", async ({ page }, info) => {
    test.skip(info.project.name !== "reduced-motion");
    await page.goto("/es");
    await expect(page.locator("html")).toHaveAttribute("data-capability", "static");
    await expect(page.locator("canvas")).toHaveCount(0);
  });
});
