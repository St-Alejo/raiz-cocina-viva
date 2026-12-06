import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { metas } from "@/content/metas";
import { formatNumber } from "@/lib/format";
import { GoalsAccordion, type GoalItem } from "../ui/GoalsAccordion";

export async function Goals() {
  const { locale, t } = await getT();
  const items: GoalItem[] = metas.map((m) => ({
    id: m.id,
    name: m.nombre[locale],
    summary: m.resumen[locale],
    kcal: formatNumber(m.kcal, locale),
    kcalPct: Math.round((m.kcal / 2600) * 100),
    sample: m.ejemplo.map((e) => ({ moment: e.momento[locale], dish: e.plato[locale], image: e.imagen })),
    planHref: href(locale, "plans", m.plan),
    background: m.fondo,
    ink: m.tinta,
  }));
  return (
    <section id="meta" data-stage="2" aria-labelledby="meta-title" className="bg-crema px-gutter pb-24 lg:pb-36">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="meta-title" className="text-h2 text-selva" data-reveal>
          {t.goals.title}
        </h2>
        <p className="max-w-[34ch] text-lead text-tinta-suave" data-reveal>
          {t.goals.lead}
        </p>
      </div>
      <GoalsAccordion items={items} labels={{ perDay: t.goals.perDay, sample: t.goals.sample, seePlan: t.goals.seePlan }} />
    </section>
  );
}
