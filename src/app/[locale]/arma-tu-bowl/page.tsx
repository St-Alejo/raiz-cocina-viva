import { BowlBuilder, type BuilderStep } from "@/components/ui/BowlBuilder";
import { PageHeader } from "@/components/ui/PageHeader";
import { pasos, PRECIO_BASE } from "@/content/constructor";
import { pageMetadata } from "@/i18n/metadata";
import { getT } from "@/i18n/server";
import { formatCOP } from "@/lib/format";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { PageMotion } from "@/components/motion/PageMotion";

export const generateMetadata = () => pageMetadata("builder");

export default async function BuilderPage() {
  const { locale, t } = await getT();
  const b = t.builderPage;
  const steps: BuilderStep[] = pasos.map((p) => ({
    id: p.id,
    title: p.titulo[locale],
    help: p.ayuda[locale],
    max: p.max,
    options: p.opciones.map((o) => ({ id: o.id, name: o.nombre[locale], price: o.precio, priceLabel: o.precio ? formatCOP(o.precio) : "$0", kcal: o.kcal, color: o.color })),
  }));
  return (
    <>
      <PageHeader title={b.title} lead={b.lead} image="/img/platos/paisa-ligero.webp" disc="#D4E445" />
      <BowlBuilder
        steps={steps}
        basePrice={PRECIO_BASE}
        phone={WHATSAPP_NUMBER}
        labels={{
          total: b.total,
          kcal: b.kcal,
          empty: b.empty,
          pick: b.pick,
          maxLabels: { 4: b.max(4) },
          order: b.order,
          reset: b.reset,
          summary: b.summary,
          missing: b.missing,
          newTab: t.a11y.newTab,
          template: b.whatsappText("{lines}", "{price}", "{kcal}"),
        }}
      />
      <PageMotion />
    </>
  );
}
