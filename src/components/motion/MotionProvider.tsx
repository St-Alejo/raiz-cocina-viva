"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, isFinePointer, prefersReducedMotion, ScrollTrigger, setupGsap } from "@/lib/gsap";

declare global {
  interface Window {
    __lenis?: Lenis;
    __raiz?: Record<string, unknown>;
  }
}

/** Lenis (solo puntero fino y sin reduced-motion) sincronizado con el ticker de GSAP. */
function useLenis() {
  useEffect(() => {
    setupGsap();
    if (prefersReducedMotion() || !isFinePointer()) return;
    const lenis = new Lenis({ duration: 1.05, wheelMultiplier: 0.7, syncTouch: false });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const stopOnMenu = new MutationObserver(() => {
      if (document.documentElement.hasAttribute("data-menu-open")) lenis.stop();
      else lenis.start();
    });
    stopOnMenu.observe(document.documentElement, { attributes: true, attributeFilter: ["data-menu-open"] });
    return () => {
      stopOnMenu.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
}

export function MotionProvider() {
  useLenis();
  return null;
}
