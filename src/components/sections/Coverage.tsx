import Image from "next/image";
import { getT } from "@/i18n/server";
import { zonas } from "@/content/barrios";
import { formatCOP } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { ScrollSequence, type SeqSegment } from "../motion/ScrollSequence";
import { CoverageMap } from "../ui/CoverageMap";
import { CtaButton } from "../ui/CtaButton";

/**
 * Vuelo en cuatro tramos; entre tramos la cámara se detiene y se lee la tarjeta de la zona. El fundido
 * que une el estadio con el valle (fotograma ~69, manifest.crossfade) cae en mitad del segundo tramo,
 * justo cuando una tarjeta sale y entra la siguiente: no se detiene nunca sobre el fotograma mezclado.
 */
const tramos: SeqSegment[] = [
  { to: 0.3, from: 0.2, until: 1.5 },
  { to: 0.59, from: 2.7, until: 4.2 },
  { to: 0.8, from: 5.4, until: 6.9 },
  { to: 1, from: 8.1, until: 9.6 },
];
/** Orden de las zonas a lo largo del vuelo (del Estadio a El Poblado) y cuándo entra/sale cada tarjeta. */
const vuelo = [
  { id: "laureles", in: 1.0, out: 3.0 },
  { id: "belen-sabaneta", in: 3.7, out: 5.7 },
  { id: "poblado", in: 6.4, out: 8.4 },
  { id: "envigado", in: 9.1 },
] as const;

export async function Coverage() {
  const { locale, t } = await getT();
  const c = t.coverage;
  return (
    <section id="barrio" data-theme="dark" aria-labelledby="barrio-title" className="bg-selva text-crema">
      <ScrollSequence
        name="medellin"
        length={360}
        segments={tramos}
        className="bg-noche"
        poster={{ src: "/seq/medellin/poster.webp", srcP: "/seq/medellin/poster-p.webp", alt: c.flightAlt }}
      >
        <div className="coverage-scrim" aria-hidden="true" />
        <div className="coverage-layer px-gutter py-24 lg:py-28">
          <div data-seq-out="1.1" className="max-w-[min(100%,58rem)]">
            <h2 id="barrio-title" className="text-[clamp(3rem,1.6rem+6vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-papel">
              {c.title}
            </h2>
            <p className="mt-6 max-w-[36ch] text-lead text-crema/90">{c.lead}</p>
          </div>
          <ul className="seq-cards" aria-label={c.zonesLabel}>
            {vuelo.map((v) => {
              const z = zonas.find((x) => x.id === v.id)!;
              return (
                <li
                  key={z.id}
                  data-zone-card={z.id}
                  data-seq-in={v.in}
                  data-seq-y="60"
                  {...("out" in v ? { "data-seq-out": v.out } : {})}
                  className="glass w-full max-w-[26rem] rounded-[1.75rem] p-6 text-crema lg:p-8"
                >
                  <p className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] font-bold leading-tight text-papel">{z.nombre}</p>
                  <p className="mt-2 text-crema/80">{z.barrios.slice(0, 4).join(" · ")}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-crema/20 pt-5">
                    <div>
                      <dt className="text-[0.9rem] text-crema/75">{c.delivery}</dt>
                      <dd className="mt-1 font-display text-[1.5rem] font-bold text-lulo">{z.domicilio === 0 ? c.freeShort : formatCOP(z.domicilio)}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.9rem] text-crema/75">{c.arrives}</dt>
                      <dd className="mt-1 font-display text-[1.5rem] font-bold text-papel">{z.franja}</dd>
                    </div>
                  </dl>
                  {z.nota && <p className="mt-4 font-semibold text-lulo">{z.nota[locale]}</p>}
                </li>
              );
            })}
          </ul>
        </div>
      </ScrollSequence>

      <div className="grid items-center gap-12 px-gutter py-24 lg:grid-cols-12 lg:gap-10 lg:py-32">
        <div className="lg:col-span-6" data-reveal>
          <div className="coverage-stage relative mx-auto aspect-square w-full max-w-[600px]">
            <CoverageMap title={c.mapAlt} kitchenLabel={c.kitchen} className="h-full w-full" />
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <figure className="relative aspect-[16/10] overflow-hidden rounded-[2rem]" data-reveal>
            <Image src="/img/mundo/metro-medellin.jpg" alt={c.metroAlt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
          </figure>
          <p className="mt-10 font-display text-h3 font-bold text-crema" data-reveal>
            {c.footer}
          </p>
          <CtaButton href={whatsappLink(c.whatsappText)} external icon="chat" className="mt-8" srSuffix={t.a11y.newTab}>
            {c.footerCta}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
