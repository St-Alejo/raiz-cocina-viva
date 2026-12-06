"use client";

export type Capability = "full" | "lite" | "static";

let cached: Capability | null = null;

/**
 * Decide cuánto 3D puede mostrar el dispositivo (§7 del plan):
 * - static: sin WebGL, reduced-motion, ahorro de datos o ≤ 2 GB de memoria. Nunca descarga three.
 * - lite: táctil o ≤ 4 GB: DPR máx. 1,5 y sin inclinación por puntero.
 * - full: el resto.
 */
export function getCapability(): Capability {
  if (cached) return cached;
  if (typeof window === "undefined") return "static";
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const save = nav.connection?.saveData === true;
  const mem = nav.deviceMemory ?? 8;
  let webgl = false;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") ?? c.getContext("webgl");
    webgl = !!gl;
    (gl as WebGLRenderingContext | null)?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webgl = false;
  }
  const params = new URLSearchParams(location.search);
  if (params.has("no3d")) cached = "static";
  else if (!webgl || reduced || save || mem <= 2) cached = "static";
  else if (!matchMedia("(hover: hover) and (pointer: fine)").matches || mem <= 4) cached = "lite";
  else cached = "full";
  document.documentElement.dataset.capability = cached;
  return cached;
}
