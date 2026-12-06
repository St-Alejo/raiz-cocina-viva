"use client";

import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { ArrowIcon } from "../ui/Icons";

export function BackToTop({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
        if (lenis) lenis.scrollTo(0, { duration: 1.5 });
        else if (prefersReducedMotion()) window.scrollTo(0, 0);
        // El scroll «smooth» nativo se interrumpe con los cambios de layout de la página.
        else gsap.to(document.scrollingElement ?? document.documentElement, { scrollTop: 0, duration: 1.2, ease: "power3.inOut", overwrite: true });
        document.getElementById("contenido")?.focus({ preventScroll: true });
      }}
      className="group grid size-24 place-items-center rounded-full bg-lulo text-center text-sm font-bold text-selva"
      data-back-to-top
    >
      <span className="flex flex-col items-center gap-1">
        <ArrowIcon className="size-6" dir="up" />
        {label}
      </span>
    </button>
  );
}
