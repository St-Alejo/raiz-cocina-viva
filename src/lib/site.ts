/** URL pública del sitio: variable propia, la de producción de Vercel o localhost. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const ogImage = (locale: "es" | "en") => ({ url: `/og/${locale}.jpg`, width: 1200, height: 630, alt: "Raíz Cocina Viva" });
