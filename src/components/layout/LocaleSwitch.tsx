"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, switchLocalePath, type Locale } from "@/i18n/config";

export function LocaleSwitch({ locale, label, short, className = "" }: { locale: Locale; label: string; short: string; className?: string }) {
  const pathname = usePathname();
  const target: Locale = locale === "es" ? "en" : "es";
  return (
    <Link
      href={switchLocalePath(pathname, target)}
      hrefLang={target}
      onClick={() => {
        document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
      }}
      className={`grid size-12 place-items-center rounded-full border-2 border-current text-sm font-bold tracking-wide ${className}`}
      data-locale-switch
    >
      <span lang={target}>{short}</span>
      <span className="sr-only"> · {label}</span>
    </Link>
  );
}
