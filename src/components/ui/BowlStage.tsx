"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, setupGsap } from "@/lib/gsap";
import { ArrowIcon, ChatIcon } from "./Icons";

export type StageBowl = {
  id: string;
  name: string;
  price: string;
  kcal: string;
  image: string;
  alt: string;
  count: string;
  chips: { role: string; ingredient: string; origin: string }[];
  href: string;
};

type Labels = { previous: string; next: string; order: string; newTab: string };

/** Bloqueo entre cambios de plato (§4.6). */
const LOCK_MS = 1000;

/**
 * El bowl cenital recortado sobre el escenario oscuro; gira con el scroll (envoltorio `data-spin`).
 * Al cambiar, el plato saliente gira 90° y se desvanece y el entrante llega girando desde −90°.
 */
export function BowlStage({ bowls, title, lead, labels }: { bowls: StageBowl[]; title: string; lead: string; labels: Labels }) {
  const [index, setIndex] = useState(0);
  const bowl = bowls[index];
  const plates = useRef<(HTMLDivElement | null)[]>([]);
  const chips = useRef<HTMLDivElement>(null);
  const prev = useRef(0);
  const locked = useRef(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);

  const select = (to: number) => {
    if (to === index || locked.current) return;
    locked.current = true;
    window.setTimeout(() => {
      locked.current = false;
    }, LOCK_MS);
    setIndex(to);
  };
  const go = (dir: 1 | -1) => select((index + dir + bowls.length) % bowls.length);

  useEffect(() => {
    setupGsap();
    const from = prev.current;
    prev.current = index;
    if (from === index) return;
    const reduced = prefersReducedMotion();
    const out = plates.current[from];
    const inc = plates.current[index];
    const d = reduced ? 0 : 1;
    const tl = gsap.timeline();
    if (out) tl.to(out, { rotation: 90, autoAlpha: 0, duration: d, ease: "raiz" }, 0);
    if (inc) tl.fromTo(inc, { rotation: reduced ? 0 : -90, autoAlpha: 0 }, { rotation: 0, autoAlpha: 1, duration: d, ease: "raiz" }, 0);
    if (chips.current) tl.fromTo(chips.current.parentElement?.querySelectorAll("li.bowl-chip, li.bowl-chip-m") ?? [], { autoAlpha: 0, y: reduced ? 0 : 14 }, { autoAlpha: 1, y: 0, duration: reduced ? 0 : 0.5, stagger: reduced ? 0 : 0.05, ease: "power2.out" }, reduced ? 0 : 0.35);
    return () => {
      tl.progress(1).kill();
    };
  }, [index]);

  return (
    <div className="bowl-stage grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8" data-bowl-stage data-index={index}>
      <div className="lg:col-span-4">
        <h2 id="bowl-title" className="text-h2 text-papel" data-reveal>
          {title}
        </h2>
        <p className="mt-6 max-w-[34ch] text-lead text-crema/80" data-reveal>
          {lead}
        </p>
        <ul className="mt-12 flex flex-col" aria-label={title}>
          {bowls.map((b, i) => (
            <li key={b.id}>
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => select(i)}
                className="bowl-name flex min-h-14 w-full items-center gap-4 border-b-2 border-crema/15 py-3 text-left font-display text-[clamp(1.4rem,1.1rem+1vw,2rem)] font-bold tracking-tight text-crema/60 transition-colors hover:text-crema aria-pressed:text-papel"
              >
                <span aria-hidden="true" className={`size-4 shrink-0 rounded-full border-2 transition-colors ${i === index ? "border-lulo bg-lulo" : "border-crema/40"}`} />
                {b.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href={bowl.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center gap-4 rounded-full bg-lulo py-2 pl-6 pr-2 font-semibold text-selva">
            {labels.order} · {bowl.price}
            <span className="sr-only"> {labels.newTab}</span>
            <span className="grid size-10 place-items-center rounded-full bg-selva text-lulo">
              <ChatIcon className="size-5" />
            </span>
          </a>
          <span className="font-semibold text-crema/80">{bowl.kcal}</span>
        </div>
      </div>

      <div className="relative lg:col-span-8">
        <div
          ref={chips}
          className="bowl-disc-wrap relative mx-auto aspect-square w-full max-w-[min(820px,86vh)] touch-pan-y"
          onPointerDown={(e) => {
            swipe.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={(e) => {
            const s0 = swipe.current;
            swipe.current = null;
            if (!s0) return;
            const dx = e.clientX - s0.x;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - s0.y)) go(dx < 0 ? 1 : -1);
          }}
          onPointerCancel={() => {
            swipe.current = null;
          }}
        >
          <div className="hero-shadow" aria-hidden="true" />
          <div className="absolute inset-[9%]" data-spin="28">
          {bowls.map((b, i) => (
            <div
              key={b.id}
              ref={(n) => {
                plates.current[i] = n;
              }}
              className="bowl-plate absolute inset-0"
              data-bowl-image={i === index || undefined}
              aria-hidden={i !== index}
              style={i === 0 ? undefined : { opacity: 0, visibility: "hidden" }}
            >
              <Image src={b.image} alt={i === index ? b.alt : ""} fill sizes="(min-width: 1024px) 48vw, 84vw" className="pointer-events-none object-contain" draggable={false} />
            </div>
          ))}
          </div>
          <ul className="bowl-chips absolute inset-0 hidden lg:block" aria-label={bowl.name}>
            {bowl.chips.map((c, k) => (
              <li key={c.role} className={`bowl-chip bowl-chip-${k} absolute max-w-[14rem] rounded-[1.25rem] bg-papel px-4 py-3`}>
                <span className="block text-[0.8rem] font-bold uppercase tracking-[0.08em] text-aguacate">{c.role}</span>
                <span className="block font-semibold leading-snug text-selva">{c.ingredient}</span>
                <span className="block text-[0.9rem] text-tinta-suave">{c.origin}</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 lg:hidden" aria-label={bowl.name}>
          {bowl.chips.map((c) => (
            <li key={c.role} className="bowl-chip-m rounded-[1.25rem] border border-crema/15 px-4 py-3">
              <span className="block text-[0.78rem] font-bold uppercase tracking-[0.08em] text-lulo">{c.role}</span>
              <span className="block font-semibold leading-snug text-papel">{c.ingredient}</span>
              <span className="block text-[0.9rem] text-crema/75">{c.origin}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex items-center justify-center gap-4 lg:mt-2">
          <button type="button" onClick={() => go(-1)} aria-label={labels.previous} className="grid size-14 place-items-center rounded-full border-2 border-crema/50 text-papel hover:border-lulo" data-bowl-prev>
            <ArrowIcon className="size-6" dir="left" />
          </button>
          <p aria-live="polite" className="min-w-[10ch] text-center font-semibold text-crema" data-bowl-live>
            <span className="sr-only">{bowl.name}, </span>
            {bowl.count}
          </p>
          <button type="button" onClick={() => go(1)} aria-label={labels.next} className="grid size-14 place-items-center rounded-full border-2 border-crema/50 text-papel hover:border-lulo" data-bowl-next>
            <ArrowIcon className="size-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
