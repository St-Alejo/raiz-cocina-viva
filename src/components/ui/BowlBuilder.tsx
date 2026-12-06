"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap, prefersReducedMotion, setupGsap } from "@/lib/gsap";
import { ChatIcon } from "./Icons";

export type BuilderOption = {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  kcal: number;
  color: string;
};
export type BuilderStep = {
  id: string;
  title: string;
  help: string;
  max: number;
  options: BuilderOption[];
};

type Labels = {
  total: string;
  kcal: string;
  empty: string;
  pick: string;
  maxLabels: Record<number, string>;
  order: string;
  reset: string;
  summary: string;
  missing: string;
  newTab: string;
  template: string;
};

function cop(n: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  })
    .format(n)
    .replace(/\s/g, "");
}

export function BowlBuilder({
  steps,
  basePrice,
  labels,
  phone,
}: {
  steps: BuilderStep[];
  basePrice: number;
  labels: Labels;
  phone: string;
}) {
  const [sel, setSel] = useState<Record<string, string[]>>({});

  const toggle = (step: BuilderStep, id: string) => {
    setSel((prev) => {
      const cur = prev[step.id] ?? [];
      if (step.max === 1)
        return { ...prev, [step.id]: cur[0] === id ? [] : [id] };
      if (cur.includes(id))
        return { ...prev, [step.id]: cur.filter((x) => x !== id) };
      if (cur.length >= step.max) return prev;
      return { ...prev, [step.id]: [...cur, id] };
    });
  };

  const chosen = useMemo(
    () =>
      steps.flatMap((s) =>
        (sel[s.id] ?? []).map((id) => ({
          step: s,
          opt: s.options.find((o) => o.id === id)!,
        })),
      ),
    [steps, sel],
  );
  const price = basePrice + chosen.reduce((a, c) => a + c.opt.price, 0);
  const kcal = chosen.reduce((a, c) => a + c.opt.kcal, 0);
  const missing = steps.filter((s) => s.max === 1 && !(sel[s.id] ?? []).length);
  const ready = missing.length === 0;
  const lines = steps
    .filter((s) => (sel[s.id] ?? []).length)
    .map(
      (s) =>
        `• ${s.title}: ${(sel[s.id] ?? []).map((id) => s.options.find((o) => o.id === id)!.name).join(", ")}`,
    )
    .join("\n");
  const text = labels.template
    .replace("{lines}", lines)
    .replace("{price}", cop(price))
    .replace("{kcal}", String(kcal));
  const wa = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

  // Cada ingrediente nuevo cae dentro del bowl y rebota; el total late al cambiar.
  const bowl = useRef<HTMLDivElement>(null);
  const priceEl = useRef<HTMLSpanElement>(null);
  const seen = useRef<Set<string>>(new Set());
  const firstPrice = useRef(true);
  useLayoutEffect(() => {
    const ids = new Set(chosen.map((c) => c.opt.id));
    const root = bowl.current;
    if (root && !prefersReducedMotion()) {
      setupGsap();
      root.querySelectorAll<HTMLElement>("[data-piece]").forEach((el, i) => {
        if (seen.current.has(el.dataset.piece!)) return;
        gsap.fromTo(
          el,
          { yPercent: -320, rotation: -50 + (i % 3) * 40, autoAlpha: 0 },
          {
            yPercent: 0,
            rotation: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "bounce.out",
            overwrite: true,
          },
        );
      });
    }
    seen.current = ids;
  }, [chosen]);
  useLayoutEffect(() => {
    if (firstPrice.current) {
      firstPrice.current = false;
      return;
    }
    if (!priceEl.current || prefersReducedMotion()) return;
    gsap.fromTo(
      priceEl.current,
      { scale: 1.18 },
      { scale: 1, duration: 0.5, ease: "back.out(2)", overwrite: true },
    );
  }, [price]);

  return (
    <div
      className="grid gap-12 px-gutter pb-24 lg:grid-cols-12 lg:pb-36"
      data-builder
    >
      <div className="flex flex-col gap-12 lg:col-span-7">
        {steps.map((s, i) => (
          <fieldset key={s.id} className="min-w-0" data-step={s.id}>
            <legend className="flex w-full flex-wrap items-baseline justify-between gap-2">
              <span className="font-display text-h3 font-bold text-selva">
                <span
                  aria-hidden="true"
                  className="mr-3 inline-grid size-11 place-items-center rounded-full bg-selva align-middle text-xl text-lulo"
                >
                  {i + 1}
                </span>
                {s.title}
              </span>
              <span className="font-semibold text-tinta-suave">
                {s.max > 1 ? labels.maxLabels[s.max] : s.help}
              </span>
            </legend>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.options.map((o) => {
                const on = (sel[s.id] ?? []).includes(o.id);
                const full =
                  !on && s.max > 1 && (sel[s.id] ?? []).length >= s.max;
                return (
                  <li key={o.id}>
                    <button
                      type="button"
                      role={s.max === 1 ? "radio" : "checkbox"}
                      aria-checked={on}
                      aria-disabled={full || undefined}
                      onClick={() => !full && toggle(s, o.id)}
                      className="builder-option flex min-h-16 w-full items-center gap-4 rounded-[1.25rem] border-2 border-transparent bg-papel px-4 py-3 text-left aria-checked:border-selva aria-disabled:opacity-50"
                      data-option={o.id}
                    >
                      <span
                        aria-hidden="true"
                        className="size-9 shrink-0 rounded-full border-2 border-selva/20"
                        style={{ background: o.color }}
                      />
                      <span className="flex-1">
                        <span className="block font-semibold text-selva">
                          {o.name}
                        </span>
                        <span className="block text-[0.9rem] text-tinta-suave">
                          {o.priceLabel} · {o.kcal} kcal
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`grid size-7 place-items-center rounded-full border-2 border-selva ${on ? "bg-selva text-lulo" : ""}`}
                      >
                        {on ? "✓" : ""}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        ))}
      </div>

      <aside className="lg:col-span-5" aria-label={labels.summary}>
        <div className="sticky top-28 rounded-[2rem] bg-selva p-7 text-crema lg:p-9">
          <h2 className="font-display text-h3 font-bold">{labels.summary}</h2>
          <div
            ref={bowl}
            className="relative mx-auto mt-8 aspect-square w-full max-w-[320px]"
            aria-hidden="true"
            data-builder-bowl
          >
            <div className="absolute inset-0 rounded-full bg-[#F3EDE0]" />
            <div className="absolute inset-[7%] rounded-full bg-[#3F6B23]" />
            <div className="absolute inset-[7%] rounded-full shadow-[inset_0_14px_0_rgba(16,36,26,0.25)]" />
            {chosen.map((c, i) => {
              const a = (i / Math.max(chosen.length, 1)) * Math.PI * 2;
              const r = chosen.length === 1 ? 0 : 26;
              return (
                <span
                  key={c.opt.id}
                  className="builder-piece absolute size-[30%] rounded-full border-4 border-[#3F6B23] motion-safe:transition-[left,top] motion-safe:duration-500 motion-safe:ease-out"
                  data-piece={c.opt.id}
                  style={{
                    background: c.opt.color,
                    left: `${35 + r * Math.cos(a)}%`,
                    top: `${35 + r * Math.sin(a)}%`,
                  }}
                />
              );
            })}
          </div>
          <div className="mt-8" aria-live="polite" data-builder-summary>
            {chosen.length === 0 ? (
              <p className="text-niebla">
                {labels.empty}. {labels.pick}.
              </p>
            ) : (
              <ul className="flex flex-col gap-1">
                {chosen.map((c) => (
                  <li key={c.opt.id} className="flex justify-between gap-4">
                    <span>{c.opt.name}</span>
                    <span className="text-niebla">
                      {c.opt.price ? `+${c.opt.priceLabel}` : ""}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 flex items-baseline justify-between border-t-2 border-selva-2 pt-4">
              <span className="font-semibold">{labels.total}</span>
              <span
                ref={priceEl}
                className="inline-block origin-right font-display text-4xl font-bold text-lulo"
                data-builder-price
              >
                {cop(price)}
              </span>
            </p>
            <p className="text-right text-niebla" data-builder-kcal>
              {kcal} {labels.kcal}
            </p>
          </div>
          {!ready ? (
            <p className="mt-6 text-pitaya-clara">
              {labels.missing}: {missing.map((m) => m.title).join(", ")}
            </p>
          ) : null}
          {ready ? (
            <a
              href={wa}
              aria-disabled={false}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex min-h-14 w-full items-center justify-between gap-4 rounded-full bg-lulo py-2 pl-6 pr-2 text-left font-semibold text-selva aria-disabled:opacity-40"
              data-builder-order
            >
              {labels.order}
              <span className="sr-only"> {labels.newTab}</span>
              <span className="grid size-10 place-items-center rounded-full bg-selva text-lulo">
                <ChatIcon className="size-5" />
              </span>
            </a>
          ) : (
            <button
              type="button"
              aria-disabled="true"
              disabled
              className="mt-6 flex min-h-14 w-full items-center justify-between gap-4 rounded-full bg-lulo py-2 pl-6 pr-2 text-left font-semibold text-selva aria-disabled:opacity-40"
              data-builder-order
            >
              {labels.order}
              <span className="sr-only"> {labels.newTab}</span>
              <span className="grid size-10 place-items-center rounded-full bg-selva text-lulo">
                <ChatIcon className="size-5" />
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setSel({})}
            className="mt-4 min-h-11 font-semibold text-niebla underline underline-offset-4 hover:text-crema"
          >
            {labels.reset}
          </button>
        </div>
      </aside>
    </div>
  );
}
