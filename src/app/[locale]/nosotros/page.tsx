import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/i18n/metadata";
import { getT } from "@/i18n/server";
import { PageMotion } from "@/components/motion/PageMotion";

export const generateMetadata = () => pageMetadata("about");

export default async function AboutPage() {
  const { t } = await getT();
  const a = t.aboutPage;
  return (
    <>
      <PageHeader title={a.title} lead={a.lead} image="/img/cocina/hogao-poster.webp" disc="#C4245E" />
      <section aria-label={a.title} className="bg-selva px-gutter py-24 text-crema lg:py-36" data-theme="dark">
        <p className="manifesto max-w-[24ch] font-display text-[clamp(2rem,1.1rem+3.6vw,4.6rem)] font-bold leading-[1.06] tracking-[-0.02em]" data-manifesto>
          {a.manifesto}
        </p>
      </section>
      <section aria-labelledby="productores" className="bg-crema px-gutter py-24 lg:py-36">
        <h2 id="productores" className="text-h2 text-selva">
          {a.producersTitle}
        </h2>
        <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {a.producers.map((p, i) => (
            <li key={p.name} className={i % 2 ? "lg:mt-20" : ""}>
              <div className="relative aspect-square overflow-hidden rounded-full">
                <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
              </div>
              <h3 className="mt-6 font-display text-[1.6rem] font-bold leading-tight text-selva">{p.name}</h3>
              <p className="font-semibold text-pitaya">{p.place}</p>
              <p className="mt-3 text-tinta">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="equipo" className="bg-papel px-gutter py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:col-span-7">
            <Image src="/img/mundo/valle-de-aburra.jpg" alt="" fill sizes="(min-width: 1024px) 55vw, 92vw" className="object-cover" />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 id="equipo" className="text-h2 text-selva">
              {a.teamTitle}
            </h2>
            <p className="mt-6 text-lead">{a.team}</p>
          </div>
        </div>
      </section>
      <PageMotion />
    </>
  );
}
