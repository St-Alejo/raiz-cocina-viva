import Image from "next/image";
import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { whatsappLink } from "@/lib/whatsapp";
import { CtaButton } from "../ui/CtaButton";
import { ArrowIcon } from "../ui/Icons";
import Link from "next/link";
import { Lazy3D } from "../three/Lazy3D";

export async function Hero() {
  const { locale, t } = await getT();
  const chips = [
    { label: t.hero.chips[0], pos: "right-[2%] top-[18%]" },
    { label: t.hero.chips[1], pos: "left-[-4%] bottom-[16%]" },
    { label: t.hero.chips[2], pos: "left-[0%] top-[24%]" },
  ];
  // El envoltorio es el nodo que React quita al desmontar; GSAP mete el pin-spacer por dentro.
  return (
    <div className="hero-wrap">
      <section
        id="fresco"
        data-stage="0"
        aria-labelledby="hero-title"
        className="hero relative overflow-hidden bg-crema pt-18 lg:pt-20"
      >
        <div className="hero-grid relative mx-auto grid min-h-[calc(100svh-4.5rem)] px-gutter pb-14 lg:min-h-[calc(100svh-5rem)] lg:pb-16">
          <div className="hero-disc" aria-hidden="false">
            <div className="hero-disc-color" data-hero-disc />
            <div className="hero-curtain" data-intro aria-hidden="true">
              <svg viewBox="0 0 40 40" className="w-[18%] text-lulo">
                <path
                  d="M19 38c.4-7 .9-12 1.8-17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="120"
                />
                <path
                  d="M21 22C19 11 9 6 2 8c1 9 9 15 19 14Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  strokeDasharray="120"
                />
                <path
                  d="M21.4 19C23 9 31 3 38 4c-.2 9-7 15-16.6 15Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  strokeDasharray="120"
                />
              </svg>
            </div>
            <div className="hero-bowl" data-hero-bowl>
              <Image
                src="/img/platos/lulo-lima.webp"
                alt={t.hero.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 86vw"
                className="three-fallback object-contain"
              />
              <Lazy3D scene="bowl" />
              {chips.map((c) => (
                <span
                  key={c.label}
                  className={`hero-chip absolute ${c.pos} rounded-full bg-papel px-4 py-2 text-sm font-semibold text-selva sm:text-[0.95rem]`}
                >
                  {c.label}
                </span>
              ))}
            </div>
          </div>

          <h1
            id="hero-title"
            className="hero-title relative z-10 text-hero text-selva"
          >
            {t.hero.title}
          </h1>

          <div className="hero-copy relative z-10">
            <p className="max-w-[40ch] text-lead text-tinta">{t.hero.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CtaButton
                href={whatsappLink(t.hero.whatsappText)}
                external
                tone="selva"
                icon="chat"
                srSuffix={t.a11y.newTab}
              >
                {t.hero.cta}
              </CtaButton>
              <Link
                href={href(locale, "menu")}
                className="link-arrow inline-flex min-h-12 items-center gap-2 font-semibold text-aguacate"
              >
                {t.hero.secondary}
                <ArrowIcon className="size-5" />
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-semibold text-tinta-suave">
              {t.hero.seals.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-2.5 rounded-full bg-aguacate"
                  />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
