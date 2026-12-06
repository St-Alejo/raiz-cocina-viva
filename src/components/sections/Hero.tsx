import Link from "next/link";
import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { whatsappLink } from "@/lib/whatsapp";
import { ScrollSequence } from "../motion/ScrollSequence";
import { CtaButton } from "../ui/CtaButton";
import { ArrowIcon } from "../ui/Icons";

/**
 * Momento (0–10 de la línea de la secuencia) en que cae cada grupo de ingredientes en el bowl:
 * quinoa, pollo, aguacate, tomate y lulo, espinaca y cilantro, vinagreta. Su origen aparece justo entonces.
 */
export const heroDrops = [0.8, 1.8, 2.5, 3.6, 4.9, 6.5];

export async function Hero() {
  const { locale, t } = await getT();
  return (
    <ScrollSequence
      name="bowl"
      id="fresco"
      labelledBy="hero-title"
      length={260}
      curtain
      landscapeOnly
      className="hero seq-fit bg-noche text-papel"
      poster={{
        src: "/seq/bowl/poster.webp",
        final: "/seq/bowl/l/0160.webp",
        alt: t.hero.imageAlt,
        priority: true,
      }}
    >
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-layer px-gutter pb-10 pt-24 lg:pb-14 lg:pt-28" data-theme="dark" data-seq-fade>
        <div className="hero-text">
          <h1 id="hero-title">
            <span className="hero-line block text-hero font-extrabold tracking-[-0.045em] text-papel">{t.hero.title}</span>
            <span className="hero-line mt-3 block font-display text-[clamp(1.5rem,1rem+2vw,2.9rem)] font-semibold leading-tight tracking-[-0.02em] text-lulo">
              {t.hero.titleRest}
            </span>
          </h1>
          <p className="mt-6 hidden max-w-[38ch] text-lead text-crema/90 sm:block">{t.hero.lead}</p>
          <div className="mt-8 hidden flex-wrap items-center gap-x-6 gap-y-4 sm:flex">
            <CtaButton href={whatsappLink(t.hero.whatsappText)} external tone="lulo" icon="chat" srSuffix={t.a11y.newTab}>
              {t.hero.cta}
            </CtaButton>
            <Link href={href(locale, "menu")} className="link-arrow inline-flex min-h-12 items-center gap-2 font-semibold text-papel">
              {t.hero.secondary}
              <ArrowIcon className="size-5" />
            </Link>
          </div>
        </div>
        <div className="hero-side">
          <ul className="hero-origins" aria-label={t.hero.origins}>
            {t.hero.chips.map((chip, i) => (
              <li key={chip.name} className="ing-label" data-seq-in={heroDrops[i]} data-seq-y="24" data-hero-label>
                {chip.name} <b>{chip.origin}</b>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:hidden">
            <CtaButton href={whatsappLink(t.hero.whatsappText)} external tone="lulo" icon="chat" srSuffix={t.a11y.newTab}>
              {t.hero.cta}
            </CtaButton>
          </div>
        </div>
      </div>
    </ScrollSequence>
  );
}
