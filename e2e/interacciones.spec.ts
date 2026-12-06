import { expect, test, type Page } from "@playwright/test";

const noIntro = async (page: Page) => page.addInitScript(() => sessionStorage.setItem("raiz-intro", "1"));

test.beforeEach(async ({ page }) => noIntro(page));

test.describe("planes en abanico", () => {
  test("botones y teclado cambian la carta activa", async ({ page }) => {
    await page.goto("/es");
    const active = page.locator("[data-plan-card][aria-current='true']");
    await page.locator("[data-plan-next]").scrollIntoViewIfNeeded();
    await expect(active).toHaveAttribute("data-plan-card", "deportista");
    await page.locator("[data-plan-next]").click();
    await expect(active).toHaveAttribute("data-plan-card", "familia");
    await expect(page.locator("[data-plan-next]")).toBeDisabled();
    await page.locator("[data-plan-prev]").focus();
    await page.keyboard.press("Enter");
    await expect(active).toHaveAttribute("data-plan-card", "deportista");
    await page.locator("#familia a").focus();
    await expect(active).toHaveAttribute("data-plan-card", "familia");
    await page.keyboard.press("ArrowLeft");
    await expect(active).toHaveAttribute("data-plan-card", "deportista");
  });

  test("arrastrar hacia la izquierda trae la siguiente carta", async ({ page }, info) => {
    test.skip(info.project.name === "mobile", "el arrastre táctil se cubre con hasTouch en tablet");
    await page.goto("/es");
    const stage = page.locator(".plan-stage");
    await stage.scrollIntoViewIfNeeded();
    await expect(page.locator(".plan-stage[data-drag-ready]")).toHaveCount(1);
    const box = (await stage.boundingBox())!;
    const y = box.y + box.height * 0.4;
    await page.mouse.move(box.x + box.width / 2, y);
    await page.mouse.down();
    for (let k = 1; k <= 10; k++) await page.mouse.move(box.x + box.width / 2 - k * 30, y);
    await page.mouse.up();
    await expect(page.locator("[data-plan-card][aria-current='true']")).toHaveAttribute("data-plan-card", "familia");
  });

  test("el enlace de la carta activa abre WhatsApp con el plan", async ({ page }) => {
    await page.goto("/es");
    const link = page.locator("#deportista a");
    await expect(link).toHaveAttribute("href", /wa\.me\/.*Deportista/);
    await expect(link).toHaveAttribute("target", "_blank");
  });
});

test.describe("vitrina del bowl", () => {
  test("cambia de plato, anuncia el cambio y bloquea 1 s", async ({ page }) => {
    await page.goto("/es");
    const live = page.locator("[data-bowl-live]");
    await page.locator("[data-bowl-next]").scrollIntoViewIfNeeded();
    await expect(live).toContainText("1 de 3");
    await page.locator("[data-bowl-next]").click();
    await page.locator("[data-bowl-next]").click();
    await expect(live).toContainText("2 de 3");
    await page.waitForTimeout(1100);
    await page.locator("[data-bowl-next]").click();
    await expect(live).toContainText("3 de 3");
    await expect(page.locator("[data-bowl-image]")).toHaveCount(1);
  });
});

test.describe("la cocina", () => {
  test("la miniatura del titular crece hasta el ancho completo @motion", async ({ page }, info) => {
    await page.goto("/es");
    const target = page.locator("[data-flip-target]");
    const photo = page.locator("[data-flip-el]");
    await page.mouse.wheel(0, 40);
    if (info.project.name !== "desktop") {
      // En móvil, tablet y reduced-motion la foto va en su tamaño, sin recorte escalonado.
      await target.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      const [a, b] = await Promise.all([photo.boundingBox(), target.boundingBox()]);
      expect(Math.abs(a!.width - b!.width)).toBeLessThan(2);
      expect(await photo.evaluate((e) => getComputedStyle(e).clipPath)).toBe("none");
      return;
    }
    await expect.poll(() => page.evaluate(() => window.__raiz?.motion)).toBe("ready");
    await page.locator("#cocina-title").scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    const small = (await photo.boundingBox())!.width;
    const full = (await target.boundingBox())!.width;
    expect(small).toBeLessThan(full * 0.5);
    await page.evaluate(() => {
      const t = document.querySelector<HTMLElement>("[data-flip-target]")!;
      const y = t.getBoundingClientRect().top + scrollY - innerHeight * 0.1;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    });
    await expect.poll(async () => (await photo.boundingBox())!.width, { timeout: 5000 }).toBeGreaterThan(full * 0.95);
  });
});

test.describe("testimonios", () => {
  test("los botones desplazan la pista", async ({ page }) => {
    await page.goto("/es");
    const next = page.locator("[data-track-next]");
    await next.scrollIntoViewIfNeeded();
    const track = page.locator("[data-drag-track] > div");
    const before = (await track.boundingBox())!.x;
    await next.click();
    await expect.poll(async () => (await track.boundingBox())!.x).toBeLessThan(before - 50);
    await expect(page.locator("[data-track-prev]")).toBeEnabled();
  });

  test("se arrastra con el ratón @motion", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "arrastre con ratón en escritorio");
    await page.goto("/es");
    const frame = page.locator("[data-drag-track][data-drag-ready]");
    await frame.scrollIntoViewIfNeeded();
    const track = page.locator("[data-drag-track] > div");
    const before = (await track.boundingBox())!.x;
    const box = (await frame.boundingBox())!;
    const y = box.y + 80;
    await page.mouse.move(box.x + box.width * 0.7, y);
    await page.mouse.down();
    for (let k = 1; k <= 12; k++) await page.mouse.move(box.x + box.width * 0.7 - k * 25, y);
    await page.mouse.up();
    await expect.poll(async () => (await track.boundingBox())!.x).toBeLessThan(before - 100);
  });
});
