"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { ArrowIcon } from "./Icons";

export type GoalItem = {
  id: string;
  name: string;
  summary: string;
  kcal: string;
  kcalPct: number;
  sample: { moment: string; dish: string; image: string }[];
  planHref: string;
  background: string;
  ink: string;
};

/** Acordeón de paneles teñidos: horizontal en escritorio, vertical en teléfono. Exclusivo. */
export function GoalsAccordion({ items, labels }: { items: GoalItem[]; labels: { perDay: string; sample: string; seePlan: string } }) {
  const [active, setActive] = useState(0);
  const base = useId();
  return (
    <div className="goals mt-12 flex flex-col gap-3 lg:mt-16 lg:h-[min(78vh,720px)] lg:flex-row" data-goals>
      {items.map((item, i) => {
        const open = i === active;
        const panelId = `${base}-p${i}`;
        const btnId = `${base}-b${i}`;
        return (
          <div
            key={item.id}
            className="goal-panel relative flex flex-col overflow-hidden rounded-[2rem]"
            data-open={open}
            style={{ background: item.background, color: item.ink }}
          >
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setActive(i)}
                className="goal-trigger flex w-full items-center justify-between gap-4 p-6 text-left lg:p-8"
              >
                <span className="font-display text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] font-bold leading-none tracking-tight">{item.name}</span>
                <span aria-hidden="true" className="goal-sign grid size-11 shrink-0 place-items-center rounded-full border-2 border-current">
                  <ArrowIcon className="size-5" dir={open ? "down" : "right"} />
                </span>
              </button>
            </h3>
            <div className="goal-photo pointer-events-none absolute -bottom-[14%] -right-[10%] hidden aspect-square w-[46%] overflow-hidden rounded-full lg:block" aria-hidden="true">
              <Image src={item.sample[1].image} alt="" fill sizes="30vw" className="scale-[1.12] object-cover" />
            </div>
            <div id={panelId} role="region" aria-labelledby={btnId} className="goal-body grid" inert={!open} data-goal-body>
              <div className="min-h-0 overflow-hidden">
                <div className="goal-content relative flex flex-col gap-8 px-6 pb-8 lg:max-w-[58%] lg:px-8">
                  <p className="text-lead opacity-90">{item.summary}</p>
                  <div>
                    <p className="font-display text-[clamp(3rem,2rem+3.2vw,5.5rem)] font-extrabold leading-none tracking-tight">
                      {item.kcal} <span className="text-[0.32em] font-semibold tracking-normal">kcal {labels.perDay}</span>
                    </p>
                    <div className="mt-4 h-3 overflow-hidden rounded-full" style={{ background: "color-mix(in srgb, currentColor 18%, transparent)" }}>
                      <div className="goal-bar h-full rounded-full bg-current" style={{ width: open ? `${item.kcalPct}%` : "0%" }} />
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold">{labels.sample}</p>
                    <ul className="mt-4 grid gap-3">
                      {item.sample.map((s) => (
                        <li key={s.moment} className="flex items-center gap-3">
                          <span className="relative size-14 shrink-0 overflow-hidden rounded-full">
                            <Image src={s.image} alt="" fill sizes="56px" className="object-cover" />
                          </span>
                          <span className="text-[0.95rem] leading-snug">
                            <span className="block font-semibold">{s.moment}</span>
                            <span className="opacity-90">{s.dish}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href={item.planHref} className="inline-flex min-h-12 items-center gap-2 self-start font-semibold underline decoration-2 underline-offset-4">
                    {labels.seePlan} <ArrowIcon className="size-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
