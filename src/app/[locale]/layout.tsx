import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { bricolage, instrument } from "../fonts";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const current = await rootLocale();
  if (!isLocale(current)) return {};
  const t = getDictionary(current);
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: t.meta.title, template: `%s · Raíz Cocina Viva` },
    description: t.meta.description,
    alternates: {
      canonical: `/${current}`,
      languages: { es: "/es", en: "/en", "x-default": "/es" },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#10241A",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const current = await rootLocale();
  if (!isLocale(current)) notFound();
  const t = getDictionary(current);

  return (
    <html lang={current} className={`${bricolage.variable} ${instrument.variable}`}>
      <body className="min-h-dvh bg-crema text-tinta">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-selva focus:px-5 focus:py-3 focus:text-papel"
        >
          {t.a11y.skip}
        </a>
        <Navbar />
        <main id="contenido" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
