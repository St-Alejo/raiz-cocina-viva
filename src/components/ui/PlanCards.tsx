"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  gsap,
  loadDraggable,
  prefersReducedMotion,
  setupGsap,
} from "@/lib/gsap";
import { ArrowIcon, ChatIcon } from "./Icons";

export type PlanCard = {
  id: string;
  name: string;
  summary: string;
  price: string;
  perWeek: string;
  includes: string[];
  image: string;
  background: string;
  ink: string;
  href: string;
};

type Labels = {
  choose: string;
  previous: string;
  next: string;
  drag: string;
  newTab: string;
};

/** Separación entre cartas, en % del ancho de una carta (§4.5). */
const SPREAD = 56;

/** Transformación de una carta según su distancia (fraccionaria) a la activa. */
function cardStyle(offset: number) {
  const d = Math.min(Math.abs(offset), 1.6);
  const scale = 1 - 0.2 * Math.min(d, 1);
  return {
    transform: `translateX(${offset * SPREAD}%) scale(${scale}) rotate(${offset * 4}deg)`,
    zIndex: String(10 - Math.round(d * 4)),
  };
}

/**
 * Abanico de planes: la carta activa al frente y sus vecinas a ±56 %. Se arrastra (ratón o táctil),
 * se cambia con los botones o con ←/→, y al enfocar una carta vecina con Tab pasa al frente.
 */
export function PlanCards({
  cards,
  labels,
}: {
  cards: PlanCard[];
  labels: Labels;
}) {
  const [active, setActive] = useState(1);
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const pos = useRef({ value: 1 });
  const activeRef = useRef(1);
  const last = cards.length - 1;

  const paint = (value: number) => {
    items.current.forEach((el, i) => {
      if (!el) return;
      const s = cardStyle(i - value);
      el.style.transform = s.transform;
      el.style.zIndex = s.zIndex;
    });
  };

  // Lleva el abanico a la carta activa con un encaje elástico.
  useEffect(() => {
    setupGsap();
    activeRef.current = active;
    const tween = gsap.to(pos.current, {
      value: active,
      duration: prefersReducedMotion() ? 0 : 0.8,
      ease: "elastic.out(1, 1)",
      overwrite: true,
      onUpdate: () => paint(pos.current.value),
    });
    return () => {
      tween.kill();
    };
  }, [active]);

  // Arrastre horizontal sobre el escenario (proxy invisible).
  useEffect(() => {
    setupGsap();
    const el = stage.current;
    if (!el) return;
    const proxy = document.createElement("div");
    let start = 0;
    let width = 1;
    let drag: { kill: () => void } | null = null;
    let cancelled = false;
    void loadDraggable().then((Draggable) => {
      if (cancelled) return;
      [drag] = Draggable.create(proxy, {
        type: "x",
        trigger: el,
        dragClickables: true,
        minimumMovement: 6,
        onPress() {
          gsap.killTweensOf(pos.current);
          start = pos.current.value;
          width = (items.current[0]?.offsetWidth ?? 400) * (SPREAD / 100);
          gsap.set(proxy, { x: 0 });
        },
        onDrag() {
          const raw = start - this.x / width;
          // Resistencia elástica más allá de los extremos.
          const v =
            raw < 0 ? raw * 0.3 : raw > last ? last + (raw - last) * 0.3 : raw;
          pos.current.value = v;
          paint(v);
        },
        onRelease() {
          const target = Math.round(
            gsap.utils.clamp(0, last, pos.current.value),
          );
          if (target === activeRef.current) {
            // Mismo índice: React no re-renderiza, así que se recoloca aquí.
            gsap.to(pos.current, {
              value: target,
              duration: 0.8,
              ease: "elastic.out(1, 1)",
              onUpdate: () => paint(pos.current.value),
            });
          } else setActive(target);
        },
      });
      el.dataset.dragReady = "true";
    });
    return () => {
      cancelled = true;
      drag?.kill();
      delete el.dataset.dragReady;
    };
  }, [last]);

  const go = (to: number) => setActive(gsap.utils.clamp(0, last, to));

  return (
    <div
      className="plan-cards -mx-gutter mt-14 px-gutter [overflow-x:clip] lg:mt-20"
      data-plan-cards
    >
      <div
        ref={stage}
        role="group"
        aria-label={cards.map((c) => c.name).join(" · ")}
        data-reveal="elastic"
        className="plan-stage relative grid cursor-grab touch-pan-y select-none justify-items-center active:cursor-grabbing"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(active - 1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            go(active + 1);
          }
        }}
      >
        <ul className="contents">
          {cards.map((c, i) => (
            <li
              key={c.id}
              id={c.id}
              ref={(n) => {
                items.current[i] = n;
              }}
              data-plan-card={c.id}
              data-active={i === active || undefined}
              aria-current={i === active ? "true" : undefined}
              onFocus={() => i !== active && setActive(i)}
              onClick={() => i !== active && setActive(i)}
              className="plan-card relative col-start-1 row-start-1 flex w-[min(84vw,430px)] flex-col overflow-hidden rounded-[2rem] p-7 will-change-transform lg:p-9"
              style={{
                background: c.background,
                color: c.ink,
                ...cardStyle(i - 1),
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-[clamp(2.4rem,1.6rem+2.4vw,3.6rem)] font-extrabold leading-[0.95] tracking-tight">
                  {c.name}
                </h3>
                <span
                  className="relative -mr-14 -mt-14 size-40 shrink-0 overflow-hidden rounded-full lg:size-44"
                  aria-hidden="true"
                >
                  <Image
                    src={c.image}
                    alt=""
                    fill
                    sizes="176px"
                    className="pointer-events-none object-cover"
                    draggable={false}
                  />
                </span>
              </div>
              <p className="mt-2 text-lead font-semibold">{c.summary}</p>
              <p className="mt-8 font-display text-[clamp(2.2rem,1.6rem+1.8vw,3.2rem)] font-bold leading-none">
                {c.price}
                <span className="ml-1 text-base font-semibold">
                  {c.perWeek}
                </span>
              </p>
              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {c.includes.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45em] size-2.5 shrink-0 rounded-full bg-current"
                    />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                onClick={(e) => {
                  // En una carta vecina, el primer clic la trae al frente.
                  if (i !== active) e.preventDefault();
                }}
                className="mt-10 inline-flex min-h-14 items-center justify-between gap-4 rounded-full border-2 border-current py-2 pl-6 pr-2 font-semibold"
              >
                {labels.choose}
                <span className="sr-only"> {labels.newTab}</span>
                <span
                  className="grid size-10 place-items-center rounded-full"
                  style={{ background: c.ink, color: c.background }}
                >
                  <ChatIcon className="size-5" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(active - 1)}
          disabled={active === 0}
          aria-label={labels.previous}
          data-plan-prev
          className="grid size-12 place-items-center rounded-full border-2 border-selva text-selva disabled:opacity-30"
        >
          <ArrowIcon className="size-5" dir="left" />
        </button>
        <p
          className="min-w-40 text-center text-sm font-semibold text-tinta-suave"
          aria-live="polite"
        >
          {cards[active].name} · {active + 1} / {cards.length}
          <span
            className="ml-2 hidden font-normal lg:inline"
            aria-hidden="true"
          >
            ← {labels.drag} →
          </span>
        </p>
        <button
          type="button"
          onClick={() => go(active + 1)}
          disabled={active === last}
          aria-label={labels.next}
          data-plan-next
          className="grid size-12 place-items-center rounded-full border-2 border-selva text-selva disabled:opacity-30"
        >
          <ArrowIcon className="size-5" dir="right" />
        </button>
      </div>
    </div>
  );
}
