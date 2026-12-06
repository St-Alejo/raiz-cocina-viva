import { CoverageMap } from "@/components/ui/CoverageMap";
import { CtaButton } from "@/components/ui/CtaButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { ZoneFinder } from "@/components/ui/ZoneFinder";
import { zonas } from "@/content/barrios";
import { pageMetadata } from "@/i18n/metadata";
import { getT } from "@/i18n/server";
import { formatCOP } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { PageMotion } from "@/components/motion/PageMotion";

export const generateMetadata = () => pageMetadata("coverage");

export default async function CoveragePage() {
  const { locale, t } = await getT();
  const c = t.coveragePage;
  const fee = (n: number) => (n === 0 ? t.coverage.free : formatCOP(n));
  return (
    <>
      <PageHeader title={c.title} lead={c.lead} image="/img/mundo/valle-de-aburra.jpg" disc="#2E6B3C">
        <ZoneFinder
          zones={zonas.map((z) => ({ id: z.id, name: z.nombre, fee: fee(z.domicilio), window: z.franja, neighborhoods: z.barrios }))}
          labels={{ search: c.search, found: c.found("{zone}"), notFound: c.notFound }}
        />
      </PageHeader>
      <section aria-label={c.title} className="bg-selva px-gutter py-24 text-crema lg:py-32" data-theme="dark">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <CoverageMap title={t.coverage.mapAlt} kitchenLabel={t.coverage.kitchen} className="w-full lg:sticky lg:top-28" />
          </div>
          <ul className="grid gap-4 lg:col-span-7">
            {zonas.map((z) => (
              <li key={z.id} tabIndex={0} className="zone-row rounded-[1.75rem] bg-selva-2 p-6 transition-colors lg:p-8" data-zone-row={z.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-display text-h3 font-bold">{z.nombre}</h2>
                  <p className="font-semibold text-lulo">
                    {z.domicilio === 0 ? fee(0) : `${c.fee} ${fee(z.domicilio)}`} · {c.window} {z.franja}
                  </p>
                </div>
                {z.nota ? <p className="mt-2 text-pitaya-clara">{z.nota[locale]}</p> : null}
                <p className="mt-4 text-niebla">
                  <span className="sr-only">{c.neighborhoods}: </span>
                  {z.barrios.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-h3 font-bold">{t.coverage.footer}</p>
          <CtaButton href={whatsappLink(t.coverage.whatsappText)} external icon="chat" srSuffix={t.a11y.newTab}>
            {t.coverage.footerCta}
          </CtaButton>
        </div>
      </section>
      <PageMotion />
    </>
  );
}
