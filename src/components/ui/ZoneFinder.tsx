"use client";

import { useMemo, useState } from "react";

export type FinderZone = { id: string; name: string; fee: string; window: string; neighborhoods: string[] };

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase().trim();

export function ZoneFinder({ zones, labels }: { zones: FinderZone[]; labels: { search: string; found: string; notFound: string } }) {
  const [q, setQ] = useState("");
  const hit = useMemo(() => {
    const n = norm(q);
    if (n.length < 3) return null;
    return zones.find((z) => norm(z.name).includes(n) || z.neighborhoods.some((b) => norm(b).includes(n))) ?? false;
  }, [q, zones]);
  return (
    <div className="mt-10 max-w-xl" data-zone-finder>
      <label className="block">
        <span className="font-semibold text-selva">{labels.search}</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Laureles, Provenza, La Mota…"
          className="mt-3 h-14 w-full rounded-full border-2 border-selva bg-papel px-6 text-lg text-tinta placeholder:text-tinta-suave"
        />
      </label>
      <p className="mt-4 min-h-7 font-semibold" aria-live="polite">
        {hit === null ? "" : hit ? <span className="text-aguacate">{labels.found.replace("{zone}", `${hit.name} · ${hit.fee} · ${hit.window}`)}</span> : <span className="text-pitaya">{labels.notFound}</span>}
      </p>
    </div>
  );
}
