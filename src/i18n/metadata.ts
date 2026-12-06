import type { Metadata } from "next";
import { pathnames, type RouteKey } from "./config";
import { getT } from "./server";
import { ogImage } from "@/lib/site";

/** Metadatos de una página interna con hreflang hacia su ruta localizada. */
export async function pageMetadata(key: Exclude<RouteKey, "home">): Promise<Metadata> {
  const { locale, t } = await getT();
  const page = t.meta.pages[key];
  const es = `/es${pathnames[key].es}`;
  const en = `/en${pathnames[key].en}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: locale === "es" ? es : en, languages: { es, en, "x-default": es } },
    openGraph: {
      type: "website",
      siteName: "Raíz Cocina Viva",
      title: `${page.title} · Raíz Cocina Viva`,
      description: page.description,
      url: locale === "es" ? es : en,
      locale: locale === "es" ? "es_CO" : "en_US",
      images: [ogImage(locale)],
    },
    twitter: { card: "summary_large_image", title: `${page.title} · Raíz Cocina Viva`, description: page.description, images: [ogImage(locale).url] },
  };
}
