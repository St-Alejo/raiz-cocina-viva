import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["es", "en"];
const COOKIE = "RAIZ_LOCALE";

function preferredLocale(request: NextRequest): string {
  const fromCookie = request.cookies.get(COOKIE)?.value;
  if (fromCookie && LOCALES.includes(fromCookie)) return fromCookie;
  const header = request.headers.get("accept-language") ?? "";
  // Orden por calidad (q) del encabezado Accept-Language.
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.split("=")[1]) : 1 };
    })
    .filter((entry) => entry.lang)
    .sort((a, b) => b.q - a.q);
  return ranked.find((entry) => LOCALES.includes(entry.lang))?.lang ?? "es";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Todo menos internos de Next, archivos con extensión y metadatos generados.
    "/((?!_next|api|models|img|video|fonts|favicon.ico|icon|apple-icon|opengraph-image|robots.txt|sitemap.xml|manifest.webmanifest|.*\\..*).*)",
  ],
};
