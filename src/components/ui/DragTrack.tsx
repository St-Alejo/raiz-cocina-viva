"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  type Draggable,
  gsap,
  isFinePointer,
  loadDraggable,
  prefersReducedMotion,
  setupGsap,
} from "@/lib/gsap";
import { ArrowIcon } from "./Icons";

type Labels = { previous: string; next: string; drag: string; region: string };

/**
 * Pista horizontal arrastrable con inercia (Draggable + Inertia). Con puntero fino, un cursor «Arrastra ↔»
 * sigue al ratón y se inclina con la velocidad horizontal (máx. ±40°). Los botones mueven una tarjeta;
 * el arrastre nunca es la única vía.
 */
export function DragTrack({
  children,
  labels,
}: {
  children: ReactNode;
  labels: Labels;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const drag = useRef<Draggable | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false, fits: false });

  useEffect(() => {
    setupGsap();
    const f = frame.current;
    const t = track.current;
    if (!f || !t) return;

    const minX = () => Math.min(0, f.clientWidth - t.scrollWidth);
    const sync = () => {
      const x = Number(gsap.getProperty(t, "x"));
      const min = minX();
      setEdges({ start: x >= -2, end: x <= min + 2, fits: min === 0 });
    };
    let cancelled = false;
    let ro: ResizeObserver | null = null;
    void loadDraggable().then((Draggable) => {
      if (cancelled) return;
      const [d] = Draggable.create(t, {
        type: "x",
        inertia: !prefersReducedMotion(),
        edgeResistance: 0.85,
        bounds: { minX: minX(), maxX: 0 },
        allowNativeTouchScrolling: true,
        zIndexBoost: false,
        onDrag: sync,
        onThrowUpdate: sync,
        onThrowComplete: sync,
        onRelease: sync,
      });
      drag.current = d;
      f.dataset.dragReady = "true";

      const onResize = () => {
        d.applyBounds({ minX: minX(), maxX: 0 });
        sync();
      };
      ro = new ResizeObserver(onResize);
      ro.observe(f);
      sync();
    });

    // Cursor de arrastre (solo puntero fino).
    let cleanupCursor = () => {};
    const c = cursor.current;
    if (c && isFinePointer() && !prefersReducedMotion()) {
      const toX = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3" });
      const toY = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3" });
      const toR = gsap.quickTo(c, "rotation", {
        duration: 0.5,
        ease: "power3",
      });
      let lastX = 0;
      let rest = 0;
      const move = (e: PointerEvent) => {
        toX(e.clientX);
        toY(e.clientY);
        toR(gsap.utils.clamp(-40, 40, (e.clientX - lastX) * 1.6));
        lastX = e.clientX;
        window.clearTimeout(rest);
        rest = window.setTimeout(() => toR(0), 90);
      };
      const enter = (e: PointerEvent) => {
        lastX = e.clientX;
        gsap.set(c, { x: e.clientX, y: e.clientY });
        gsap.to(c, { autoAlpha: 1, scale: 1, duration: 0.3 });
      };
      const leave = () =>
        gsap.to(c, { autoAlpha: 0, scale: 0.6, duration: 0.25 });
      f.addEventListener("pointermove", move);
      f.addEventListener("pointerenter", enter);
      f.addEventListener("pointerleave", leave);
      f.classList.add("cursor-none");
      cleanupCursor = () => {
        f.removeEventListener("pointermove", move);
        f.removeEventListener("pointerenter", enter);
        f.removeEventListener("pointerleave", leave);
        f.classList.remove("cursor-none");
        window.clearTimeout(rest);
      };
    }

    return () => {
      cancelled = true;
      cleanupCursor();
      ro?.disconnect();
      drag.current?.kill();
      drag.current = null;
      delete f.dataset.dragReady;
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const f = frame.current;
    const t = track.current;
    if (!f || !t) return;
    const item = t.firstElementChild?.firstElementChild as HTMLElement | null;
    const gap =
      parseFloat(getComputedStyle(t.firstElementChild as Element).columnGap) ||
      32;
    const stepW = (item?.offsetWidth ?? f.clientWidth * 0.8) + gap;
    const min = Math.min(0, f.clientWidth - t.scrollWidth);
    const x = gsap.utils.clamp(
      min,
      0,
      Number(gsap.getProperty(t, "x")) - dir * stepW,
    );
    gsap.to(t, {
      x,
      duration: prefersReducedMotion() ? 0 : 0.8,
      ease: "raiz",
      onUpdate: () => drag.current?.update(),
      onComplete: () => {
        drag.current?.update();
        setEdges({ start: x >= -2, end: x <= min + 2, fits: min === 0 });
      },
    });
  };

  return (
    <div>
      <div
        ref={frame}
        role="region"
        aria-label={labels.region}
        className="drag-frame -mx-gutter overflow-hidden px-gutter"
        data-drag-track
      >
        <div ref={track} className="w-max will-change-transform">
          {children}
        </div>
      </div>
      <div
        className={`mt-10 flex items-center gap-4 ${edges.fits ? "hidden" : ""}`}
      >
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={edges.start}
          aria-label={labels.previous}
          className="grid size-12 place-items-center rounded-full border-2 border-selva text-selva disabled:opacity-30"
          data-track-prev
        >
          <ArrowIcon className="size-5" dir="left" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={edges.end}
          aria-label={labels.next}
          className="grid size-12 place-items-center rounded-full border-2 border-selva text-selva disabled:opacity-30"
          data-track-next
        >
          <ArrowIcon className="size-5" />
        </button>
      </div>
      <div
        ref={cursor}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 -ml-14 -mt-14 grid size-28 place-items-center rounded-full bg-selva font-display text-sm font-bold text-lulo opacity-0 [visibility:hidden]"
      >
        ← {labels.drag} →
      </div>
    </div>
  );
}
