import { locale as rootLocale } from "next/root-params";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function Home() {
  const current = await rootLocale();
  const t = getDictionary(isLocale(current) ? current : "es");
  return (
    <main id="contenido" className="px-gutter py-24">
      <h1 className="text-hero text-selva">{t.meta.title}</h1>
      <p className="mt-8 max-w-[52ch] text-lead">{t.meta.description}</p>
    </main>
  );
}
