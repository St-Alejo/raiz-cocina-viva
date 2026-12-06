import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3100);
const baseURL = process.env.BASE_URL ?? `http://localhost:${PORT}`;
const chrome = { channel: "chrome" as const };

export default defineConfig({
  testDir: "./e2e",
  timeout: 45_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL, trace: "retain-on-failure", locale: "es-CO" },
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npx next start -p ${PORT}`,
        url: `${baseURL}/es`,
        reuseExistingServer: true,
        timeout: 120_000,
      },
  projects: [
    {
      name: "desktop",
      // Chrome sin GPU solo ofrece WebGL por software con este flag (escenas 3D en CI).
      use: { ...devices["Desktop Chrome"], ...chrome, viewport: { width: 1440, height: 900 }, launchOptions: { args: ["--enable-unsafe-swiftshader"] } },
    },
    { name: "tablet", use: { ...devices["Desktop Chrome"], ...chrome, viewport: { width: 768, height: 1024 }, hasTouch: true } },
    { name: "mobile", use: { ...devices["Pixel 7"], ...chrome, viewport: { width: 390, height: 844 } } },
    {
      name: "reduced-motion",
      use: { ...devices["Desktop Chrome"], ...chrome, reducedMotion: "reduce" },
      grep: /@a11y|@motion/,
    },
    {
      name: "no-webgl",
      use: {
        ...devices["Desktop Chrome"],
        ...chrome,
        launchOptions: { args: ["--disable-webgl", "--disable-webgl2", "--disable-3d-apis"] },
      },
      grep: /@webgl/,
    },
  ],
});
