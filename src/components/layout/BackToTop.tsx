"use client";

import { ArrowIcon } from "../ui/Icons";

export function BackToTop({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
        if (lenis) lenis.scrollTo(0, { duration: 1.5 });
        else window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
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
