import Image from "next/image";
import { getT } from "@/i18n/server";

function Thumb({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="origin-thumb relative mx-[0.12em] inline-block size-[0.82em] translate-y-[0.1em] overflow-hidden rounded-full align-baseline">
      <Image src={src} alt={alt} fill sizes="96px" className="object-cover" />
    </span>
  );
}

export async function Origin() {
  const { t } = await getT();
  const o = t.origin;
  return (
    <section id="origen" data-stage="1" aria-labelledby="origen-title" className="relative z-10 bg-crema px-gutter py-24 lg:py-36">
      <p className="statement max-w-[30ch] font-display text-[clamp(1.75rem,0.9rem+3.1vw,3.7rem)] font-bold leading-[1.1] tracking-[-0.02em] text-selva" data-reveal="lines">
        {o.before} <Thumb src="/img/mundo/lulo.jpg" alt="" />
        {o.lulo} {o.middle} <Thumb src="/img/mundo/aguacate-hass.jpg" alt="" />
        {o.avocado} {o.middle2} <Thumb src="/img/mundo/quinoa.jpg" alt="" />
        {o.quinoa} {o.after}
      </p>

      <div className="mt-16 grid items-center gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-8">
        <figure className="relative lg:col-span-5" data-reveal>
          <div className="relative aspect-square overflow-hidden rounded-full">
            <Image src="/img/mundo/plaza-minorista.jpg" alt={o.plazaAlt} fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" />
          </div>
        </figure>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="origen-title" className="text-h2 text-selva" data-reveal>
            {o.title}
          </h2>
          <p className="mt-6 max-w-[46ch] text-lead" data-reveal>
            {o.card}
          </p>
          <ol className="mt-12 grid grid-cols-3 gap-4" data-reveal="stagger">
            {o.times.map((x) => (
              <li key={x.time} className="flex flex-col items-start">
                <span className="grid aspect-square w-full max-w-36 place-items-center rounded-full bg-selva font-display text-[clamp(1.5rem,1rem+1.6vw,2.4rem)] font-bold text-lulo">
                  {x.time}
                </span>
                <span className="mt-4 font-semibold text-tinta">{x.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
