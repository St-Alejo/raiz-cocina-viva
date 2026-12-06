import Image from "next/image";
import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { whatsappLink } from "@/lib/whatsapp";
import { CtaButton } from "../ui/CtaButton";
import { ArrowIcon } from "../ui/Icons";
import Link from "next/link";

export async function Hero() {
  const { locale, t } = await getT();
  const chips = [
    { label: t.hero.chips[0], pos: "right-[2%] top-[18%]" },
    { label: t.hero.chips[1], pos: "left-[-4%] bottom-[16%]" },
    { label: t.hero.chips[2], pos: "left-[0%] top-[24%]" },
  ];
  return (
    <section id="fresco" data-stage="0" aria-labelledby="hero-title" className="hero relative overflow-hidden bg-crema pt-18 lg:pt-20">
      <div className="hero-grid relative mx-auto grid min-h-[calc(100svh-4.5rem)] px-gutter pb-14 lg:min-h-[calc(100svh-5rem)] lg:pb-16">
        <div className="hero-disc" aria-hidden="false">
          <div className="hero-disc-color" data-hero-disc />
          <div className="hero-bowl" data-hero-bowl>
            <Image
              src="/img/platos/lulo-lima.webp"
              alt={t.hero.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 86vw"
              className="object-contain"
            />
            {chips.map((c) => (
              <span key={c.label} className={`hero-chip absolute ${c.pos} rounded-full bg-papel px-4 py-2 text-sm font-semibold text-selva sm:text-[0.95rem]`}>
                {c.label}
              </span>
            ))}
          </div>
        </div>

        <h1 id="hero-title" className="hero-title relative z-10 text-hero text-selva">
          {t.hero.title}
        </h1>

        <div className="hero-copy relative z-10">
          <p className="max-w-[40ch] text-lead text-tinta">{t.hero.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CtaButton href={whatsappLink(t.hero.whatsappText)} external tone="selva" icon="chat" srSuffix={t.a11y.newTab}>
              {t.hero.cta}
            </CtaButton>
            <Link href={href(locale, "menu")} className="link-arrow inline-flex min-h-12 items-center gap-2 font-semibold text-aguacate">
              {t.hero.secondary}
              <ArrowIcon className="size-5" />
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-semibold text-tinta-suave">
            {t.hero.seals.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2.5 rounded-full bg-aguacate" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
