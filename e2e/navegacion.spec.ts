import { expect, test, type Page } from "@playwright/test";

const noIntro = async (page: Page) => page.addInitScript(() => sessionStorage.setItem("raiz-intro", "1"));

test.describe("menú a pantalla completa", () => {
  test.beforeEach(async ({ page }) => noIntro(page));

  test("abre como diálogo, atrapa el foco y Esc devuelve el foco @a11y", async ({ page }) => {
    await page.goto("/es");
    const btn = page.locator("[data-menu-button]");
    await btn.click();
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    const dialog = page.locator("#menu-principal");
    await expect(dialog).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-menu-open", "");
    // El diálogo modal deja inerte el resto: el foco solo puede estar dentro o en la interfaz
    // del navegador (activeElement = body), nunca en un elemento de la página de detrás.
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      const where = await page.evaluate(() => {
        const a = document.activeElement;
        return !a || a === document.body ? "body" : a.closest("#menu-principal") ? "dentro" : "fuera";
      });
      expect(where).not.toBe("fuera");
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(btn).toBeFocused();
  });

  test("un enlace navega y cierra el menú; los enlaces miden ≥ 44 px", async ({ page }) => {
    await page.goto("/es");
    await page.locator("[data-menu-button]").click();
    const links = page.locator("#menu-principal .menu-item a");
    await expect(links.first()).toBeVisible();
    for (const box of await links.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()))) {
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
    await page.locator("#menu-principal").getByRole("link", { name: "Planes" }).click();
    await expect(page).toHaveURL(/\/es\/planes$/);
    await expect(page.locator("#menu-principal")).toBeHidden();
  });

  test("abrir y cerrar rápido 5 veces deja un estado coherente", async ({ page }) => {
    await page.goto("/es");
    const btn = page.locator("[data-menu-button]");
    for (let i = 0; i < 5; i++) {
      await btn.click();
      await page.locator("[data-menu-close]").click({ timeout: 2000 });
    }
    await page.waitForTimeout(1200);
    await expect(page.locator("#menu-principal")).toBeHidden();
    await expect(btn).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("html")).not.toHaveAttribute("data-menu-open", "");
  });
});

test.describe("idioma", () => {
  test.beforeEach(async ({ page }) => noIntro(page));

  test("cambiar a EN desde /es/planes lleva a /en/plans y persiste", async ({ page }) => {
    await page.goto("/es/planes");
    const h1 = await page.locator("h1:visible").innerText();
    await page.locator("header [data-locale-switch]").click();
    await expect(page).toHaveURL(/\/en\/plans$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    expect(await page.locator("h1:visible").innerText()).not.toBe(h1);
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });

  test("cada página declara hreflang es, en y x-default", async ({ page }) => {
    for (const path of ["/es", "/es/menu", "/en/build-your-bowl", "/en/faq"]) {
      await page.goto(path);
      for (const lang of ["es", "en", "x-default"]) {
        await expect(page.locator(`link[rel=alternate][hreflang="${lang}"]`)).toHaveCount(1);
      }
    }
  });

  test("sin claves de traducción sin resolver", async ({ page }) => {
    for (const path of ["/es", "/en", "/en/menu", "/es/cobertura"]) {
      await page.goto(path);
      const text = await page.locator("body").innerText();
      expect(text).not.toMatch(/\b[a-z]+Page\.[a-z]+\b|\bundefined\b|\[object Object\]/);
    }
  });

  test("slug en español bajo /en redirige a su forma inglesa", async ({ page }) => {
    await page.goto("/en/planes");
    await expect(page).toHaveURL(/\/en\/plans$/);
  });
});

test.describe("scroll y estructura", () => {
  test.beforeEach(async ({ page }) => noIntro(page));

  test("un solo h1 y sin scroll horizontal en cada página", async ({ page }) => {
    test.setTimeout(120_000);
    for (const path of ["/es", "/es/menu", "/es/planes", "/es/arma-tu-bowl", "/es/cobertura", "/es/nosotros", "/es/preguntas"]) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await expect(page.locator("h1")).toHaveCount(1);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(over, path).toBeLessThanOrEqual(0);
    }
  });

  test("«Subir» devuelve el scroll a 0", async ({ page }) => {
    await page.goto("/es");
    await page.locator("[data-back-to-top]").scrollIntoViewIfNeeded();
    await page.locator("[data-back-to-top]").click();
    await expect.poll(() => page.evaluate(() => Math.round(window.scrollY)), { timeout: 4000 }).toBe(0);
  });

  test("reveal: un bloque fuera de pantalla está oculto y aparece al entrar @motion", async ({ page }, info) => {
    test.skip(info.project.name === "reduced-motion", "con reduced-motion no hay reveal");
    await page.goto("/es");
    // Las escenas por debajo del héroe se crean con la primera interacción.
    await page.mouse.wheel(0, 40);
    await expect.poll(() => page.evaluate(() => window.__raiz?.motion)).toBe("ready");
    const block = page.locator("#plan-title");
    expect(Number(await block.evaluate((e) => getComputedStyle(e).opacity))).toBeLessThan(0.05);
    await block.scrollIntoViewIfNeeded();
    await expect.poll(() => block.evaluate((e) => Number(getComputedStyle(e).opacity)), { timeout: 2500 }).toBeGreaterThan(0.99);
  });

  test("la secuencia del héroe avanza con el scroll @motion", async ({ page }, info) => {
    await page.goto("/es");
    const hero = page.locator("#fresco");
    if (info.project.name === "reduced-motion") {
      await page.mouse.wheel(0, 600);
      await page.waitForTimeout(800);
      await expect(hero).not.toHaveAttribute("data-seq-frame", /\d/);
      await expect(page.locator("#fresco .seq-poster-still img")).toBeVisible();
      return;
    }
    // Los fotogramas esperan a la primera interacción; antes solo se ve el póster.
    await page.waitForTimeout(600);
    await expect(hero).not.toHaveAttribute("data-seq-live", "");
    await page.keyboard.press("Shift");
    await expect(hero).toHaveAttribute("data-seq-live", "", { timeout: 8000 });
    expect(Number(await hero.getAttribute("data-seq-frame"))).toBe(0);
    await page.evaluate(() => {
      const y = innerHeight * 1.4;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    });
    await expect.poll(async () => Number(await hero.getAttribute("data-seq-frame")), { timeout: 5000 }).toBeGreaterThan(40);
  });
});

test.describe("héroe", () => {
  test("cada ingrediente muestra su origen al caer en el bowl", async ({ page }, info) => {
    await page.goto("/es");
    const labels = page.locator("[data-hero-label]");
    await expect(labels).toHaveCount(6);
    await expect(labels.first()).toContainText("Nariño");
    const shown = () => labels.evaluateAll((els) => els.filter((e) => Number(getComputedStyle(e).opacity) > 0.99).length);
    if (info.project.name === "reduced-motion") {
      expect(await shown()).toBe(6);
      return;
    }
    await page.waitForTimeout(400);
    expect(await shown()).toBe(0);
    await page.keyboard.press("Shift");
    await expect(page.locator("#fresco")).toHaveAttribute("data-seq-ready", "", { timeout: 8000 });
    await page.waitForTimeout(400);
    expect(await shown()).toBe(0);
    await page.evaluate(() => {
      const hero = document.querySelector<HTMLElement>("#fresco")!;
      const y = hero.offsetHeight - innerHeight * 2;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    });
    await expect.poll(shown, { timeout: 5000 }).toBe(6);
  });

  test("sin JavaScript el héroe se ve completo", async ({ browser }, info) => {
    test.skip(info.project.name !== "desktop", "basta con un proyecto");
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto("/es");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("#fresco .seq-poster-still img")).toBeVisible();
    const opacities = await page.locator("[data-hero-label], .hero-line").evaluateAll((els) => els.map((e) => Number(getComputedStyle(e).opacity)));
    expect(opacities).toHaveLength(8);
    expect(opacities.every((o) => o === 1)).toBe(true);
    // Sin JS no hay recorrido largo: el héroe mide una pantalla.
    expect(await page.locator("#fresco").evaluate((e) => (e as HTMLElement).offsetHeight)).toBeLessThan(1000);
    await ctx.close();
  });
});

test.describe("reduced-motion @a11y", () => {
  test("sin Lenis, sin giros y todo el contenido visible", async ({ page }, info) => {
    test.skip(info.project.name !== "reduced-motion");
    await page.goto("/es");
    await expect(page.locator("html")).not.toHaveClass(/js-motion/);
    expect(await page.evaluate(() => !!window.__lenis)).toBe(false);
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll("[data-reveal]")].filter((e) => Number(getComputedStyle(e).opacity) < 1).length,
    );
    expect(hidden).toBe(0);
  });
});
