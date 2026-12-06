"use client";

import { useId, useState } from "react";

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <ul className="flex flex-col gap-3" data-faq>
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={it.q} className="faq-item overflow-hidden rounded-[1.75rem] bg-papel" data-open={on}>
            <h2 className="m-0">
              <button
                id={`${base}-b${i}`}
                type="button"
                aria-expanded={on}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex min-h-16 w-full items-center justify-between gap-6 px-6 py-5 text-left font-display text-[clamp(1.2rem,1rem+0.8vw,1.6rem)] font-bold text-selva lg:px-8"
              >
                {it.q}
                <span aria-hidden="true" className="faq-sign grid size-10 shrink-0 place-items-center rounded-full bg-selva text-xl text-lulo">
                  {on ? "−" : "+"}
                </span>
              </button>
            </h2>
            <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-b${i}`} className="goal-body grid" inert={!on}>
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-[62ch] px-6 pb-6 text-lead text-tinta lg:px-8">{it.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
