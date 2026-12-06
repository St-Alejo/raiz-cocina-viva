import Image from "next/image";
import { getT } from "@/i18n/server";

/** La lonchera en el balcón, partida entre las dos frases del recorrido «de la cocina a tu mesa». */
export async function ToYourTable() {
  const { t } = await getT();
  const m = t.table;
  return (
    <section id="mesa" aria-labelledby="mesa-title" className="relative overflow-hidden bg-crema px-gutter py-24 lg:py-36">
      <h2 id="mesa-title" className="sr-only">
        {m.first.big} · {m.second.big}
      </h2>
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4" data-reveal>
          <p className="text-lead text-tinta-suave">{m.first.small}</p>
          <p className="mt-2 font-display text-h2 font-bold text-selva">{m.first.big}</p>
        </div>
        <figure className="relative overflow-hidden rounded-[2rem] lg:col-span-4">
          <div className="relative aspect-[4/5]">
            <div className="absolute inset-[-10%_0]" data-parallax="6">
              <Image src="/img/v2/lonchera.webp" alt={m.imageAlt} fill sizes="(min-width: 1024px) 32vw, 92vw" className="object-cover" />
            </div>
          </div>
        </figure>
        <div className="lg:col-span-4" data-reveal>
          <p className="text-lead text-tinta-suave">{m.second.small}</p>
          <p className="mt-2 font-display text-h2 font-bold text-aguacate">{m.second.big}</p>
          <p className="mt-6 max-w-[36ch] text-tinta">{m.text}</p>
        </div>
      </div>
    </section>
  );
}
