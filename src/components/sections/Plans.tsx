import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { planes } from "@/content/planes";
import { formatCOP } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { CtaButton } from "../ui/CtaButton";
import { PlanCards, type PlanCard } from "../ui/PlanCards";

const fotos: Record<string, string> = {
  oficina: "/img/platos/lulo-lima.webp",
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
    <section id="plan" data-stage="4" aria-labelledby="plan-title" className="overflow-hidden bg-crema px-gutter py-24 lg:py-36">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2 id="plan-title" className="text-h2 text-selva lg:col-span-8" data-reveal>
          {t.plans.title}
        </h2>
        <div className="lg:col-span-4" data-reveal>
          <p className="text-lead text-tinta-suave">{t.plans.lead}</p>
          <CtaButton href={href(locale, "plans")} tone="selva" className="mt-6">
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
