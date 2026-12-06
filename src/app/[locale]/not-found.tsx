import Link from "next/link";
import { locale as rootLocale } from "next/root-params";
import { href, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function NotFound() {
  const raw = await rootLocale();
  const current = isLocale(raw) ? raw : "es";
  const t = getDictionary(current).notFound;
  return (
    <main id="contenido" className="grid min-h-dvh place-items-center bg-selva px-gutter text-center text-papel">
      <div>
        <h1 className="text-h2">{t.title}</h1>
        <p className="mt-6 text-lead text-niebla">{t.body}</p>
        <Link href={href(current, "home")} className="mt-10 inline-flex rounded-full bg-lulo px-8 py-4 font-semibold text-selva">
          {t.back}
        </Link>
      </div>
    </main>
  );
}
