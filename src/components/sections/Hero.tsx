import Image from "next/image";
import Link from "next/link";
import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { whatsappLink } from "@/lib/whatsapp";
import { CtaButton } from "../ui/CtaButton";
import { ArrowIcon } from "../ui/Icons";

/**
 * Ingredientes recortados alrededor del bowl. Posición y tamaño en % del escenario cuadrado;
 * `dx`/`dy` dicen desde dónde entran volando (en % de su propio tamaño).
 */
type Ingrediente = { src: string; w: number; h: number; box: string; rot?: string; dx: number; dy: number; chip?: number; label?: string };
const ingredientes: Ingrediente[] = [
  { src: "/img/v2/ing-lulos.webp", w: 700, h: 493, box: "left-[-3%] top-[3%] w-[31%]", rot: "rotate-[-8deg]", dx: -160, dy: -120, chip: 0, label: "left-[8%] top-[92%]" },
  { src: "/img/v2/ing-aguacate.webp", w: 587, h: 631, box: "right-[1%] top-[2%] w-[22%]", rot: "rotate-[24deg]", dx: 150, dy: -140, chip: 1, label: "right-[10%] top-[100%]" },
  { src: "/img/v2/ing-tomates.webp", w: 687, h: 657, box: "left-[0%] bottom-[0%] w-[25%]", rot: "rotate-[10deg]", dx: -150, dy: 140, chip: 2, label: "left-[30%] top-[-14%]" },
  { src: "/img/v2/ing-cilantro.webp", w: 700, h: 706, box: "right-[-5%] bottom-[2%] w-[30%]", rot: "rotate-[-14deg]", dx: 160, dy: 150 },
  { src: "/img/v2/ing-limon.webp", w: 383, h: 380, box: "left-[44%] top-[-3%] w-[13%]", dx: 20, dy: -220 },
];

export async function Hero() {
  const { locale, t } = await getT();
  return (
    <section id="fresco" aria-labelledby="hero-title" className="hero stage-dark relative overflow-hidden pt-18 text-papel lg:pt-20" data-theme="dark">
      <div className="hero-grid relative mx-auto grid min-h-[calc(100svh-4.5rem)] px-gutter pb-12 lg:min-h-[calc(100svh-5rem)] lg:pb-16">
        <h1 id="hero-title" className="hero-title relative z-10">
          <span className="hero-line block text-hero font-extrabold tracking-[-0.045em] text-papel">{t.hero.title}</span>
          <span className="hero-line mt-3 block font-display text-[clamp(1.5rem,1rem+2vw,2.9rem)] font-semibold leading-tight tracking-[-0.02em] text-lulo">
            {t.hero.titleRest}
          </span>
        </h1>

        <div className="hero-stage" data-hero-stage>
          <div className="hero-shadow" aria-hidden="true" />
          <div className="hero-bowl" data-hero-bowl>
            <Image
              src="/img/v2/bowl-lulo-lima.webp"
              alt={t.hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 76vw"
              className="object-contain"
            />
          </div>
          {ingredientes.map((ing) => {
            const chip = ing.chip === undefined ? null : t.hero.chips[ing.chip];
            return (
              <div key={ing.src} className={`hero-ing ${ing.box}`} data-hero-ing data-dx={ing.dx} data-dy={ing.dy}>
                <Image src={ing.src} alt="" width={ing.w} height={ing.h} sizes="(min-width: 1024px) 15vw, 30vw" className={`h-auto w-full ${ing.rot ?? ""}`} />
                {chip && (
                  <span className={`ing-label ${ing.label}`} data-hero-label>
                    {chip.name} · <b>{chip.origin}</b>
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="hero-copy relative z-10">
          <p className="max-w-[38ch] text-lead text-crema/85">{t.hero.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CtaButton href={whatsappLink(t.hero.whatsappText)} external tone="lulo" icon="chat" srSuffix={t.a11y.newTab}>
              {t.hero.cta}
            </CtaButton>
            <Link href={href(locale, "menu")} className="link-arrow inline-flex min-h-12 items-center gap-2 font-semibold text-papel">
              {t.hero.secondary}
              <ArrowIcon className="size-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
