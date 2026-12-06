import Image from "next/image";
import { getT } from "@/i18n/server";
import { zonas } from "@/content/barrios";
import { formatCOP } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { CoverageMap } from "../ui/CoverageMap";
import { CtaButton } from "../ui/CtaButton";
import { Lazy3D } from "../three/Lazy3D";

export async function Coverage() {
  const { locale, t } = await getT();
  const c = t.coverage;
  return (
    <section id="barrio" data-stage="3" data-theme="dark" aria-labelledby="barrio-title" className="bg-selva px-gutter py-24 text-crema lg:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h2 id="barrio-title" className="text-h2 text-crema" data-reveal>
            {c.title}
          </h2>
          <p className="mt-6 max-w-[40ch] text-lead text-niebla" data-reveal>
            {c.lead}
          </p>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2" data-reveal="stagger" data-zone-list>
            {zonas.map((z) => (
              <li key={z.id} data-zone-card={z.id} tabIndex={0} className="zone-card rounded-[1.75rem] bg-selva-2 p-6">
                <p className="font-display text-[1.6rem] font-bold leading-tight text-crema">{z.nombre}</p>
                <p className="mt-3 font-semibold text-lulo">{z.domicilio === 0 ? c.free : `${c.delivery} ${formatCOP(z.domicilio)}`}</p>
                <p className="mt-1 text-niebla">{z.nota ? z.nota[locale] : `${c.arrives} ${z.franja}`}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6" data-reveal>
          <div className="coverage-stage relative mx-auto aspect-square w-full max-w-[640px] lg:sticky lg:top-28">
            <CoverageMap title={c.mapAlt} kitchenLabel={c.kitchen} className="three-fallback h-full w-full" />
            <Lazy3D scene="city" className="overflow-hidden rounded-[2rem]" />
          </div>
        </div>
      </div>
      <div className="mt-16 grid items-center gap-10 lg:mt-24 lg:grid-cols-12">
        <figure className="relative aspect-[16/9] overflow-hidden rounded-[2rem] lg:col-span-7" data-reveal>
          <Image src="/img/mundo/metro-medellin.jpg" alt={c.metroAlt} fill sizes="(min-width: 1024px) 55vw, 92vw" className="object-cover" />
        </figure>
        <div className="lg:col-span-4 lg:col-start-9" data-reveal>
          <p className="font-display text-h3 font-bold text-crema">{c.footer}</p>
          <CtaButton href={whatsappLink(c.whatsappText)} external icon="chat" className="mt-8" srSuffix={t.a11y.newTab}>
            {c.footerCta}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
