"use client";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

/** Registro único de plugins y curvas de marca (§2.3 del plan). */
export function setupGsap() {
  if (registered || typeof window === "undefined") return gsap;
  gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
  CustomEase.create("raiz", "0.62,0.05,0.01,0.99");
  CustomEase.create("telon", "0.7,0,0.1,1");
  gsap.defaults({ ease: "raiz", duration: 0.55 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
  return gsap;
}

export const motion = {
  reveal: 1.1,
  ui: 0.55,
  stagger: 0.06,
  scrub3d: 1,
} as const;

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isFinePointer() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/** Draggable + Inertia bajo demanda: no entran en el JS inicial de la ruta. */
export async function loadDraggable() {
  const [{ Draggable }, { InertiaPlugin }] = await Promise.all([import("gsap/Draggable"), import("gsap/InertiaPlugin")]);
  setupGsap();
  gsap.registerPlugin(Draggable, InertiaPlugin);
  return Draggable;
}

/** Flip bajo demanda (filtros del menú). */
export async function loadFlip() {
  const { Flip } = await import("gsap/Flip");
  setupGsap();
  gsap.registerPlugin(Flip);
  return Flip;
}

export type { Draggable } from "gsap/Draggable";
export { gsap, ScrollTrigger, SplitText };
