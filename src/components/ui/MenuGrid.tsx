"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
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
  const visible = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return dishes.filter((d) => (cat === "todos" || d.category === cat) && (!q || `${d.name} ${d.description}`.toLocaleLowerCase().includes(q)));
  }, [dishes, cat, query]);

  return (
    <div className="px-gutter pb-24 lg:pb-36" data-menu-grid>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filtros" className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-2 lg:mx-0 lg:flex-wrap lg:px-0">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={cat === c.id}
              onClick={() => setCat(c.id)}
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
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.search}
            className="h-12 w-full rounded-full border-2 border-selva bg-papel px-5 text-tinta placeholder:text-tinta-suave"
            data-menu-search
          />
        </label>
      </div>
      <p className="mt-6 font-semibold text-tinta-suave" aria-live="polite" data-menu-count>
        {labels.results[visible.length] ?? `${visible.length}`}
      </p>
      {visible.length === 0 ? (
        <p className="mt-10 text-lead">{labels.empty}</p>
      ) : (
        <ul className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-2">
          {visible.map((d) => (
            <li key={d.id} className="menu-item flex gap-5 rounded-[1.75rem] bg-papel p-5 sm:p-6" data-dish={d.id} data-category={d.category}>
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
      )}
    </div>
  );
}
