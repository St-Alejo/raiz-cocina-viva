"use client";

import Image from "next/image";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap, loadFlip, prefersReducedMotion, setupGsap } from "@/lib/gsap";
import { PlatoArt } from "./PlatoArt";
import { ChatIcon } from "./Icons";

export type MenuDish = {
  id: string;
  name: string;
  description: string;
  category: string;
  price: string;
  kcal: string;
  macros: { label: string; value: string }[];
  colors: string[];
  image?: string;
  juice: boolean;
  href: string;
};

type Labels = { search: string; empty: string; order: string; newTab: string; results: string[] };

export function MenuGrid({ dishes, categories, labels }: { dishes: MenuDish[]; categories: { id: string; label: string }[]; labels: Labels }) {
  const [cat, setCat] = useState("todos");
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return new Set(dishes.filter((d) => (cat === "todos" || d.category === cat) && (!q || `${d.name} ${d.description}`.toLocaleLowerCase().includes(q))).map((d) => d.id));
  }, [dishes, cat, query]);
  const count = shown.size;
  const list = useRef<HTMLUListElement>(null);
  // Estado Flip capturado justo antes de cambiar el filtro; el efecto lo anima tras el render.
  const pending = useRef<unknown>(null);
  const flipRef = useRef<Awaited<ReturnType<typeof loadFlip>> | null>(null);

  useLayoutEffect(() => {
    setupGsap();
    if (prefersReducedMotion()) return;
    let alive = true;
    void loadFlip().then((F) => {
      if (alive) flipRef.current = F;
    });
    return () => {
      alive = false;
    };
  }, []);

  const capture = () => {
    const F = flipRef.current;
    const ul = list.current;
    if (!F || !ul) return;
    pending.current = F.getState(ul.querySelectorAll(".dish-item"));
  };
  const change = (fn: () => void) => {
    capture();
    fn();
  };

  useLayoutEffect(() => {
    const F = flipRef.current;
    const state = pending.current as Parameters<NonNullable<typeof F>["from"]>[0] | null;
    pending.current = null;
    if (!F || !state || !list.current) return;
    const tl = F.from(state, {
      targets: list.current.querySelectorAll(".dish-item"),
      duration: 0.6,
      ease: "raiz",
      absoluteOnLeave: true,
      nested: false,
      stagger: 0.02,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.86 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "raiz", delay: 0.12 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.86, duration: 0.3 }),
    });
    return () => {
      tl.progress(1).kill();
    };
  }, [shown]);

  return (
    <div className="px-gutter pb-24 lg:pb-36" data-menu-grid>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filtros" className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-2 lg:mx-0 lg:flex-wrap lg:px-0">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={cat === c.id}
              onClick={() => change(() => setCat(c.id))}
              className="min-h-12 shrink-0 rounded-full border-2 border-selva px-5 font-semibold text-selva aria-pressed:bg-selva aria-pressed:text-crema"
              data-filter={c.id}
            >
              {c.label}
            </button>
          ))}
        </div>
        <label className="relative block lg:w-80">
          <span className="sr-only">{labels.search}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              const v = e.target.value;
              change(() => setQuery(v));
            }}
            placeholder={labels.search}
            className="h-12 w-full rounded-full border-2 border-selva bg-papel px-5 text-tinta placeholder:text-tinta-suave"
            data-menu-search
          />
        </label>
      </div>
      <p className="mt-6 font-semibold text-tinta-suave" aria-live="polite" data-menu-count>
        {labels.results[count] ?? `${count}`}
      </p>
      {count === 0 ? <p className="mt-10 text-lead">{labels.empty}</p> : null}
      <ul ref={list} className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-2">
          {dishes.map((d) => (
            <li
              key={d.id}
              hidden={!shown.has(d.id)}
              className="dish-item flex gap-5 rounded-[1.75rem] bg-papel p-5 sm:p-6"
              data-dish={d.id}
              data-category={d.category}
              data-flip-id={d.id}
            >
              <span className="relative size-24 shrink-0 overflow-hidden rounded-full sm:size-32">
                {d.image ? (
                  <Image src={d.image} alt="" fill sizes="128px" className="object-cover" />
                ) : (
                  <PlatoArt colores={d.colors} jugo={d.juice} className="size-full" />
                )}
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h2 className="font-display text-[1.45rem] font-bold leading-tight text-selva">{d.name}</h2>
                  <p className="font-display text-xl font-bold text-pitaya">{d.price}</p>
                </div>
                <p className="mt-2 text-tinta">{d.description}</p>
                <p className="mt-3 text-[0.92rem] text-tinta-suave">
                  <span className="font-semibold text-tinta">{d.kcal}</span>
                  {d.macros.map((m) => (
                    <span key={m.label}> · {m.label} {m.value}</span>
                  ))}
                </p>
                <a href={d.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-aguacate">
                  <ChatIcon className="size-5" /> {labels.order}
                  <span className="sr-only">
                    {" "}
                    {d.name} {labels.newTab}
                  </span>
                </a>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
}
