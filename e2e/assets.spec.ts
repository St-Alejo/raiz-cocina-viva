import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

test.describe("presupuesto de assets", () => {
  test("los GLB suman menos de 2 MB y el del hero menos de 450 KB", async ({}, info) => {
    test.skip(info.project.name !== "desktop", "basta con un proyecto");
    const dir = join(process.cwd(), "public", "models");
    const files = readdirSync(dir).filter((f) => f.endsWith(".glb"));
    expect(files.sort()).toEqual(["bowl.glb", "ciudad.glb", "lonchera.glb"]);
    const size = (f: string) => statSync(join(dir, f)).size;
    expect(files.reduce((s, f) => s + size(f), 0)).toBeLessThan(2 * 1024 * 1024);
    expect(size("bowl.glb")).toBeLessThan(450 * 1024);
  });

  test("los modelos se sirven con caché inmutable", async ({ request }, info) => {
    test.skip(info.project.name !== "desktop", "basta con un proyecto");
    const res = await request.get("/models/bowl.glb");
    expect(res.status()).toBe(200);
    expect(res.headers()["cache-control"]).toContain("immutable");
  });
});
