import type { MetadataRoute } from "next";
import { pathnames, type RouteKey } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

/** Todas las rutas en los dos idiomas, cada una con su alternativa hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (l: "es" | "en", k: RouteKey) => `${siteUrl}/${l}${pathnames[k][l]}`;
  return (Object.keys(pathnames) as RouteKey[]).flatMap((k) =>
    (["es", "en"] as const).map((l) => ({
      url: url(l, k),
      changeFrequency: k === "menu" ? ("weekly" as const) : ("monthly" as const),
      priority: k === "home" ? 1 : 0.7,
      alternates: { languages: { es: url("es", k), en: url("en", k) } },
    })),
  );
}
