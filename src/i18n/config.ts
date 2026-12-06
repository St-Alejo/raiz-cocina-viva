export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";
export const LOCALE_COOKIE = "RAIZ_LOCALE";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "es" || value === "en";
}

/**
 * Rutas localizadas. La carpeta interna de cada ruta usa el slug en español;
 * los slugs en inglés se reescriben a la carpeta interna en next.config.ts.
 */
export const pathnames = {
  home: { es: "", en: "" },
  menu: { es: "/menu", en: "/menu" },
  plans: { es: "/planes", en: "/plans" },
  builder: { es: "/arma-tu-bowl", en: "/build-your-bowl" },
  coverage: { es: "/cobertura", en: "/delivery-areas" },
  about: { es: "/nosotros", en: "/about" },
  faq: { es: "/preguntas", en: "/faq" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof pathnames;

export function href(locale: Locale, key: RouteKey, hash?: string): string {
  const path = `/${locale}${pathnames[key][locale]}`;
  return hash ? `${path}#${hash}` : path;
}

/** Identifica la ruta a partir de un pathname público (con prefijo de idioma). */
export function routeFromPathname(pathname: string): { locale: Locale; key: RouteKey } | null {
  const [, maybeLocale, ...rest] = pathname.split("/");
  if (!isLocale(maybeLocale)) return null;
  const tail = rest.length ? `/${rest.join("/")}`.replace(/\/$/, "") : "";
  for (const key of Object.keys(pathnames) as RouteKey[]) {
    const candidates = Object.values(pathnames[key]) as string[];
    if (candidates.includes(tail)) return { locale: maybeLocale, key };
  }
  return null;
}

/** Misma página en el otro idioma (o la portada si la ruta no se reconoce). */
export function switchLocalePath(pathname: string, target: Locale): string {
  const route = routeFromPathname(pathname);
  return route ? href(target, route.key) : href(target, "home");
}
