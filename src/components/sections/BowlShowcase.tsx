import { getT } from "@/i18n/server";
import { vitrina } from "@/content/bowls";
import { formatCOP, formatNumber } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { BowlStage, type StageBowl } from "../ui/BowlStage";

export async function BowlShowcase() {
  const { locale, t } = await getT();
  const bowls: StageBowl[] = vitrina.map((b, i) => ({
    id: b.id,
    name: b.nombre[locale],
    price: formatCOP(b.precio),
    kcal: `${formatNumber(b.kcal, locale)} kcal`,
    disc: b.disco,
    ink: b.tinta,
    image: b.imagen,
    alt: b.alt[locale],
    count: t.bowl.count(i + 1, vitrina.length),
    chips: b.chips.map((c, k) => ({ role: t.bowl.roles[k], ingredient: c.ingrediente[locale], origin: c.origen[locale] })),
    href: whatsappLink(t.bowl.whatsappText(b.nombre[locale], formatCOP(b.precio))),
  }));
  return (
    <section id="bowl" data-stage="5" aria-labelledby="bowl-title" className="overflow-hidden bg-papel px-gutter py-24 lg:py-36">
      <BowlStage
        bowls={bowls}
        title={t.bowl.title}
        lead={t.bowl.lead}
        labels={{ previous: t.a11y.previous, next: t.a11y.next, order: t.bowl.order, newTab: t.a11y.newTab }}
      />
    </section>
  );
}
