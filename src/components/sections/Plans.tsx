import Image from "next/image";
import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { planes } from "@/content/planes";
import { formatCOP } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { CtaButton } from "../ui/CtaButton";
import { PlanCards, type PlanCard } from "../ui/PlanCards";

const fotos: Record<string, string> = {
  oficina: "/img/platos/wrap-pollo.webp",
  deportista: "/img/platos/res-hogao.webp",
  familia: "/img/platos/paisa-ligero.webp",
};

export async function Plans() {
  const { locale, t } = await getT();
  const cards: PlanCard[] = planes.map((p) => ({
    id: p.id,
    name: p.nombre[locale],
    summary: p.resumen[locale],
    price: formatCOP(p.precio),
    perWeek: t.plans.perWeek,
    includes: p.incluye.map((x) => x[locale]),
    image: fotos[p.id],
    background: p.fondo,
    ink: p.tinta,
    href: whatsappLink(t.plans.whatsappText(p.nombre[locale], formatCOP(p.precio))),
  }));
  return (
    <section id="plan" aria-labelledby="plan-title" className="overflow-hidden bg-crema px-gutter pb-24 lg:pb-36">
      <div className="plans-band relative -mx-gutter overflow-hidden bg-noche">
        <div className="relative aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
          <div className="absolute inset-[-12%_0]" data-parallax="8">
            <Image src="/img/v2/hero-recipientes.webp" alt={t.plans.bandAlt} fill sizes="100vw" className="object-cover object-[72%_50%]" />
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(90deg,rgb(10_21_16/0.85),rgb(10_21_16/0.2)_55%,transparent)] px-gutter pb-10 sm:justify-center sm:pb-0">
          <h2 id="plan-title" className="max-w-[9ch] text-[clamp(3rem,1.6rem+6vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-papel" data-reveal>
            {t.plans.title}
          </h2>
        </div>
      </div>
      <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:items-end">
        <p className="text-lead text-tinta lg:col-span-6" data-reveal>{t.plans.lead}</p>
        <div className="lg:col-span-6 lg:justify-self-end" data-reveal>
          <CtaButton href={href(locale, "plans")} tone="selva">
            {t.plans.cta}
          </CtaButton>
        </div>
      </div>
      <PlanCards
        cards={cards}
        labels={{ choose: t.plans.choose, previous: t.a11y.previous, next: t.a11y.next, drag: t.plans.drag, newTab: t.a11y.newTab }}
      />
    </section>
  );
}
