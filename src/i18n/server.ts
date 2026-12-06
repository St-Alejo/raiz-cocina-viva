import { locale as rootLocale } from "next/root-params";
import { isLocale, type Locale } from "./config";
import { getDictionary } from "./get-dictionary";

export async function getLocale(): Promise<Locale> {
  const value = await rootLocale();
  return isLocale(value) ? value : "es";
}

export async function getT() {
  const locale = await getLocale();
  return { locale, t: getDictionary(locale) };
}
