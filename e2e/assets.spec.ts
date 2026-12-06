import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

const dir = (...p: string[]) => join(process.cwd(), "public", ...p);

test.describe("presupuesto de assets", () => {
  test("sin modelos 3D ni vídeo; cada foto pesa menos de 300 KB y el total menos de 6 MB", async ({}, info) => {
    test.skip(info.project.name !== "desktop", "basta con un proyecto");
    const top = readdirSync(dir());
    expect(top).not.toContain("models");
    expect(top).not.toContain("video");
    let total = 0;
    for (const sub of readdirSync(dir("img"))) {
      for (const f of readdirSync(dir("img", sub))) {
        const size = statSync(dir("img", sub, f)).size;
        expect(size, `${sub}/${f}`).toBeLessThan(300 * 1024);
        total += size;
      }
    }
    expect(total).toBeLessThan(6 * 1024 * 1024);
  });

  test("las imágenes se sirven con caché inmutable", async ({ request }, info) => {
    test.skip(info.project.name !== "desktop", "basta con un proyecto");
    const res = await request.get("/img/v2/bowl-lulo-lima.webp");
    expect(res.status()).toBe(200);
    expect(res.headers()["cache-control"]).toContain("immutable");
  });
});
