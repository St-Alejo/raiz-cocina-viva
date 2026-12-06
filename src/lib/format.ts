import type { Locale } from "@/i18n/config";

const cop = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

/** $28.900 en ambos idiomas (la moneda es local). */
export function formatCOP(value: number): string {
  return cop.format(value).replace(/\s/g, "");
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "es" ? "es-CO" : "en-US").format(value);
}

export type L10n = Record<Locale, string>;
export const tr = (value: L10n, locale: Locale) => value[locale];
