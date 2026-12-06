"use client";

import Image from "next/image";
import { ChatIcon } from "./Icons";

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

type Labels = { choose: string; previous: string; next: string; drag: string; newTab: string };

/** Cartas de planes como campos de color. (La fase 3 añade el abanico arrastrable.) */
export function PlanCards({ cards, labels }: { cards: PlanCard[]; labels: Labels }) {
  return (
    <div className="plan-cards mt-14 lg:mt-20" data-plan-cards>
      <ul className="plan-track -mx-gutter flex snap-x snap-mandatory gap-4 overflow-x-auto px-gutter pb-4 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0">
        {cards.map((c) => (
          <li
            key={c.id}
            id={c.id}
            data-plan-card={c.id}
            className="plan-card relative flex w-[84vw] max-w-[440px] shrink-0 snap-center flex-col overflow-hidden rounded-[2rem] p-7 sm:w-[60vw] lg:w-auto lg:max-w-none lg:p-9"
            style={{ background: c.background, color: c.ink }}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-[clamp(2.4rem,1.6rem+2.4vw,3.8rem)] font-extrabold leading-[0.95] tracking-tight">{c.name}</h3>
              <span className="relative -mr-14 -mt-14 size-40 shrink-0 overflow-hidden rounded-full lg:size-48" aria-hidden="true">
                <Image src={c.image} alt="" fill sizes="192px" className="object-cover" />
              </span>
            </div>
            <p className="mt-2 text-lead font-semibold">{c.summary}</p>
            <p className="mt-8 font-display text-[clamp(2.2rem,1.6rem+1.8vw,3.2rem)] font-bold leading-none">
              {c.price}
              <span className="ml-1 text-base font-semibold">{c.perWeek}</span>
            </p>
            <ul className="mt-8 flex flex-1 flex-col gap-3">
              {c.includes.map((x) => (
                <li key={x} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.45em] size-2.5 shrink-0 rounded-full bg-current" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex min-h-14 items-center justify-between gap-4 rounded-full border-2 border-current py-2 pl-6 pr-2 font-semibold"
            >
              {labels.choose}
              <span className="sr-only"> {labels.newTab}</span>
              <span className="grid size-10 place-items-center rounded-full" style={{ background: c.ink, color: c.background }}>
                <ChatIcon className="size-5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
