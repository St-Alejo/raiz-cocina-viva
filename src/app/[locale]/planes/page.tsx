import { PageHeader } from "@/components/ui/PageHeader";
import { PlanCards, type PlanCard } from "@/components/ui/PlanCards";
import { planes } from "@/content/planes";
import { pageMetadata } from "@/i18n/metadata";
import { getT } from "@/i18n/server";
import { formatCOP } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { PageMotion } from "@/components/motion/PageMotion";

export const generateMetadata = () => pageMetadata("plans");

const fotos: Record<string, string> = {
  oficina: "/img/platos/lulo-lima.webp",
  deportista: "/img/platos/res-hogao.webp",
  familia: "/img/platos/paisa-ligero.webp",
};

export default async function PlansPage() {
  const { locale, t } = await getT();
  const p = t.plansPage;
  const cards: PlanCard[] = planes.map((x) => ({
    id: x.id,
    name: x.nombre[locale],
    summary: x.resumen[locale],
    price: formatCOP(x.precio),
    perWeek: t.plans.perWeek,
    includes: [...x.incluye.map((i) => i[locale]), `${formatCOP(Math.round(x.precio / x.comidas / 100) * 100)} ${p.perMeal}`],
    image: fotos[x.id],
    background: x.fondo,
    ink: x.tinta,
    href: whatsappLink(t.plans.whatsappText(x.nombre[locale], formatCOP(x.precio))),
  }));
  return (
    <>
      <PageHeader title={p.title} lead={p.lead} image="/img/platos/res-hogao.webp" disc="#F4C534" />
      <section aria-labelledby="planes-lista" className="bg-crema px-gutter pb-24">
        <h2 id="planes-lista" className="sr-only">
          {t.plans.title}
        </h2>
        <PlanCards cards={cards} labels={{ choose: t.plans.choose, previous: t.a11y.previous, next: t.a11y.next, drag: t.plans.drag, newTab: t.a11y.newTab }} />
      </section>
      <section aria-labelledby="como-funciona" className="bg-selva px-gutter py-24 text-crema lg:py-32">
        <h2 id="como-funciona" className="text-h2">
          {p.how}
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-3">
          {p.steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-5">
              <span aria-hidden="true" className="grid size-24 place-items-center rounded-full bg-lulo font-display text-4xl font-extrabold text-selva">
                {i + 1}
              </span>
              <h3 className="text-h3">{s.title}</h3>
              <p className="max-w-[32ch] text-lead text-niebla">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <PageMotion />
    </>
  );
}
