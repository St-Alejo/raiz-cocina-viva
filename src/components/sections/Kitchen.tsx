import Image from "next/image";
import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { CtaButton } from "../ui/CtaButton";

export async function Kitchen() {
  const { locale, t } = await getT();
  const k = t.kitchen;
  return (
    <section id="cocina" aria-labelledby="cocina-title" className="bg-noche px-gutter py-24 text-crema lg:py-36" data-theme="dark">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <h2 id="cocina-title" className="text-[clamp(3rem,1.6rem+6vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-papel lg:col-span-7" data-reveal>
          {k.title}
        </h2>
        <p className="max-w-[42ch] text-lead text-crema/80 lg:col-span-5" data-reveal>
          {k.text}
        </p>
      </div>
      <figure className="relative mt-12 overflow-hidden rounded-[1.5rem] lg:mt-16" data-open-photo>
        <div className="relative aspect-[4/5] sm:aspect-[16/9]">
          <Image src="/img/v2/cocina.webp" alt={k.photoAlt} fill sizes="(min-width: 1024px) 94vw, 100vw" className="object-cover object-[60%_50%]" />
        </div>
      </figure>
      <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end">
        <dl className="grid grid-cols-3 gap-4 lg:col-span-8" data-reveal="stagger">
          {k.facts.map((f) => (
            <div key={f.label} className="border-t-2 border-crema/20 pt-4">
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-display text-[clamp(3rem,2rem+4vw,6.5rem)] font-extrabold leading-none tracking-[-0.04em] text-lulo">{f.value}</dd>
              <dd className="mt-2 text-[0.95rem] font-semibold text-crema [overflow-wrap:anywhere] sm:text-base">{f.label}</dd>
            </div>
          ))}
        </dl>
        <CtaButton href={href(locale, "about")} className="lg:col-span-4 lg:justify-self-end">
          {k.more}
        </CtaButton>
      </div>
    </section>
  );
}
