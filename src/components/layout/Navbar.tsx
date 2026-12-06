import Link from "next/link";
import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { whatsappLink } from "@/lib/whatsapp";
import { Logo } from "../ui/Logo";
import { ChatIcon } from "../ui/Icons";
import { LocaleSwitch } from "./LocaleSwitch";
import { MenuDialog } from "./MenuDialog";

export async function Navbar() {
  const { locale, t } = await getT();
  const links = [
    { key: "menu", label: t.nav.menu },
    { key: "plans", label: t.nav.plans },
    { key: "coverage", label: t.nav.coverage },
    { key: "about", label: t.nav.about },
  ] as const;
  const all = [
    ...links,
    { key: "builder", label: t.nav.builder },
    { key: "faq", label: t.nav.faq },
  ] as const;

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 bg-crema text-selva" data-header>
      <div className="flex h-18 items-center justify-between gap-4 px-gutter lg:h-20">
        <Link href={href(locale, "home")} className="text-[2.1rem]">
          <Logo />
          <span className="sr-only">{t.a11y.home}</span>
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.key}>
                <Link href={href(locale, l.key)} className="nav-link rounded-full px-4 py-3 text-[0.98rem] font-semibold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <LocaleSwitch locale={locale} label={t.nav.languageLabel} short={t.nav.language} />
          <a
            href={whatsappLink(t.hero.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-12 items-center gap-2 rounded-full bg-lulo px-5 font-semibold text-selva sm:inline-flex"
          >
            <ChatIcon className="size-5" />
            {t.nav.order}
            <span className="sr-only"> {t.a11y.newTab}</span>
          </a>
          <MenuDialog
            locale={locale}
            labels={{ open: t.a11y.openMenu, close: t.a11y.closeMenu, order: t.join.cta, hours: t.footer.hours, address: t.footer.address }}
            links={all.map((l) => ({ href: href(locale, l.key), label: l.label }))}
            whatsapp={whatsappLink(t.hero.whatsappText)}
          />
        </div>
      </div>
    </header>
  );
}
