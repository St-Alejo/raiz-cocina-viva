import { expect, test } from "@playwright/test";

test.describe("base e i18n", () => {
  test("/ redirige a /es con Accept-Language español", async ({ page }) => {
    await page.setExtraHTTPHeaders({ "accept-language": "es-CO,es;q=0.9" });
    await page.goto("/");
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
  });

  test("/ redirige a /en con Accept-Language inglés", async ({ browser }) => {
    const ctx = await browser.newContext({ locale: "en-US", extraHTTPHeaders: { "accept-language": "en-US,en;q=0.9" } });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await ctx.close();
  });

  test("ruta inexistente responde 404", async ({ page }) => {
    const res = await page.goto("/es/no-existe");
    expect(res?.status()).toBe(404);
  });

  test("sin errores de consola en la portada", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/es");
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });
});
