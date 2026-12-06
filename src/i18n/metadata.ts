import type { Metadata } from "next";
import { pathnames, type RouteKey } from "./config";
import { getT } from "./server";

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
    openGraph: { title: `${page.title} · Raíz Cocina Viva`, description: page.description, locale: locale === "es" ? "es_CO" : "en_US" },
  };
}
