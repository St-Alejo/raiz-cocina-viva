import Image from "next/image";
import { getT } from "@/i18n/server";

/** Ingrediente recortado dentro de la frase, a la altura de la letra. */
function Thumb({ src, round = false }: { src: string; round?: boolean }) {
  const box = round ? "size-[0.8em] overflow-hidden rounded-full" : "h-[0.9em] w-[1.1em]";
  return (
    <span className={`relative mx-[0.08em] inline-block translate-y-[0.12em] align-baseline ${box}`} aria-hidden="true">
      <Image src={src} alt="" fill sizes="80px" className={round ? "object-cover" : "object-contain"} />
    </span>
  );
}

export async function Origin() {
  const { t } = await getT();
  const o = t.origin;
  return (
    <section id="origen" aria-labelledby="origen-title" className="relative bg-crema px-gutter py-24 lg:py-36">
      <p className="statement max-w-[24ch] font-display text-[clamp(2rem,1rem+3.6vw,4.4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-selva" data-reveal="lines">
        {o.before} <Thumb src="/img/v2/ing-lulos.webp" />
        {o.lulo} {o.middle} <Thumb src="/img/v2/ing-aguacate.webp" />
        {o.avocado} {o.middle2} <Thumb src="/img/mundo/quinoa.jpg" round />
        {o.quinoa} {o.after}
      </p>

      <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-8">
        <figure className="relative overflow-hidden rounded-[2rem] lg:col-span-5 lg:row-span-2" data-reveal>
          <div className="relative aspect-[4/5]">
            <Image src="/img/v2/lulo.webp" alt={o.luloAlt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
          </div>
        </figure>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="origen-title" className="text-h2 text-selva" data-reveal>
            {o.title}
          </h2>
          <p className="mt-6 max-w-[44ch] text-lead text-tinta" data-reveal>
            {o.card}
          </p>
          <ol className="mt-10 grid grid-cols-3 border-t-2 border-selva/15" data-reveal="stagger">
            {o.times.map((x) => (
              <li key={x.time} className="pt-5 pr-3">
                <span className="block font-display text-[clamp(2rem,1.2rem+2.4vw,3.6rem)] font-extrabold leading-none tracking-[-0.04em] text-selva">{x.time}</span>
                <span className="mt-2 block font-semibold text-tinta">{x.label}</span>
              </li>
            ))}
          </ol>
        </div>
        <figure className="relative overflow-hidden rounded-[2rem] lg:col-span-6 lg:col-start-7 lg:self-end" data-reveal>
          <div className="relative aspect-[16/9]">
            <Image src="/img/v2/ingredientes.webp" alt={o.tableAlt} fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
          </div>
        </figure>
      </div>
    </section>
  );
}
