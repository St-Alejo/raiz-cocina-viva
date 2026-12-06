import { CtaButton } from "@/components/ui/CtaButton";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { faq } from "@/content/faq";
import { pageMetadata } from "@/i18n/metadata";
import { getT } from "@/i18n/server";
import { whatsappLink } from "@/lib/whatsapp";
import { PageMotion } from "@/components/motion/PageMotion";

export const generateMetadata = () => pageMetadata("faq");

export default async function FaqPage() {
  const { locale, t } = await getT();
  const f = t.faqPage;
  return (
    <>
      <PageHeader title={f.title} lead={f.lead} image="/img/mundo/lulo.jpg" disc="#F4C534">
        <CtaButton href={whatsappLink(f.whatsappText)} external icon="chat" tone="selva" className="mt-8" srSuffix={t.a11y.newTab}>
          {f.ask}
        </CtaButton>
      </PageHeader>
      <section aria-label={f.title} className="bg-crema px-gutter pb-24 lg:pb-36">
        <FaqList items={faq.map((x) => ({ q: x.q[locale], a: x.a[locale] }))} />
      </section>
      <PageMotion />
    </>
  );
}
