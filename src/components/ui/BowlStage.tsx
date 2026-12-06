"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowIcon, ChatIcon } from "./Icons";

export type StageBowl = {
  id: string;
  name: string;
  price: string;
  kcal: string;
  disc: string;
  ink: string;
  image: string;
  alt: string;
  count: string;
  chips: { role: string; ingredient: string; origin: string }[];
  href: string;
};

type Labels = { previous: string; next: string; order: string; newTab: string };

/** Objeto sobre un disco: el bowl cenital sobre un círculo que cambia de color según el plato. */
export function BowlStage({ bowls, title, lead, labels }: { bowls: StageBowl[]; title: string; lead: string; labels: Labels }) {
  const [index, setIndex] = useState(0);
  const bowl = bowls[index];
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + bowls.length) % bowls.length);

  return (
    <div className="bowl-stage grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8" data-bowl-stage data-index={index}>
      <div className="lg:col-span-4">
        <h2 id="bowl-title" className="text-h2 text-selva" data-reveal>
          {title}
        </h2>
        <p className="mt-6 max-w-[34ch] text-lead text-tinta-suave" data-reveal>
          {lead}
        </p>
        <ul className="mt-12 flex flex-col" aria-label={title}>
          {bowls.map((b, i) => (
            <li key={b.id}>
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className="bowl-name flex min-h-14 w-full items-center gap-4 border-b-2 border-crema py-3 text-left font-display text-[clamp(1.4rem,1.1rem+1vw,2rem)] font-bold tracking-tight text-tinta-suave aria-pressed:text-selva"
              >
                <span aria-hidden="true" className="size-4 shrink-0 rounded-full transition-colors" style={{ background: i === index ? b.disc : "transparent", boxShadow: `inset 0 0 0 2px ${i === index ? b.disc : "#A9B8AE"}` }} />
                {b.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href={bowl.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center gap-4 rounded-full bg-selva py-2 pl-6 pr-2 font-semibold text-crema">
            {labels.order} · {bowl.price}
            <span className="sr-only"> {labels.newTab}</span>
            <span className="grid size-10 place-items-center rounded-full bg-lulo text-selva">
              <ChatIcon className="size-5" />
            </span>
          </a>
          <span className="font-semibold text-tinta-suave">{bowl.kcal}</span>
        </div>
      </div>

      <div className="relative lg:col-span-8">
        <div className="bowl-disc-wrap relative mx-auto aspect-square w-full max-w-[min(820px,86vh)]">
          <div className="bowl-disc absolute inset-[8%] rounded-full transition-colors duration-700" style={{ background: bowl.disc }} />
          <div className="bowl-plate absolute inset-[13%]" data-bowl-image key={bowl.id}>
            <Image src={bowl.image} alt={bowl.alt} fill sizes="(min-width: 1024px) 48vw, 80vw" className="object-contain" />
          </div>
          <ul className="bowl-chips absolute inset-0 hidden lg:block" aria-label={bowl.name}>
            {bowl.chips.map((c, k) => (
              <li key={c.role} className={`bowl-chip bowl-chip-${k} absolute max-w-[15rem] rounded-[1.25rem] bg-crema px-4 py-3`}>
                <span className="block text-[0.82rem] font-bold text-pitaya">{c.role}</span>
                <span className="block font-semibold leading-snug text-selva">{c.ingredient}</span>
                <span className="block text-[0.9rem] text-tinta-suave">{c.origin}</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 lg:hidden" aria-label={bowl.name}>
          {bowl.chips.map((c) => (
            <li key={c.role} className="rounded-[1.25rem] bg-crema px-4 py-3">
              <span className="block text-[0.82rem] font-bold text-pitaya">{c.role}</span>
              <span className="block font-semibold leading-snug text-selva">{c.ingredient}</span>
              <span className="block text-[0.9rem] text-tinta-suave">{c.origin}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex items-center justify-center gap-4 lg:mt-2">
          <button type="button" onClick={() => go(-1)} aria-label={labels.previous} className="grid size-14 place-items-center rounded-full border-2 border-selva text-selva" data-bowl-prev>
            <ArrowIcon className="size-6" dir="left" />
          </button>
          <p aria-live="polite" className="min-w-[10ch] text-center font-semibold text-tinta" data-bowl-live>
            <span className="sr-only">{bowl.name}, </span>
            {bowl.count}
          </p>
          <button type="button" onClick={() => go(1)} aria-label={labels.next} className="grid size-14 place-items-center rounded-full border-2 border-selva text-selva" data-bowl-next>
            <ArrowIcon className="size-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
