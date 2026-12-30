import Link from "next/link";
import { href, type RouteKey } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { whatsappLink, WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import creditos from "../../../assets-src/credits-kept.json";
import { InstagramIcon } from "../ui/Icons";
import { LocaleSwitch } from "./LocaleSwitch";
import { BackToTop } from "./BackToTop";

export async function Footer() {
  const { locale, t } = await getT();
  const links: { key: RouteKey; label: string }[] = [
    { key: "menu", label: t.nav.menu },
    { key: "plans", label: t.nav.plans },
    { key: "builder", label: t.nav.builder },
    { key: "coverage", label: t.nav.coverage },
    { key: "about", label: t.nav.about },
    { key: "faq", label: t.nav.faq },
  ];
  return (
    <footer className="site-footer overflow-hidden bg-selva px-gutter pb-8 pt-20 text-crema" data-theme="dark">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
        <nav aria-label={t.footer.explore} className="lg:col-span-3">
          <p className="font-display text-xl font-bold text-lulo">{t.footer.explore}</p>
          <ul className="mt-5 flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.key}>
                <Link href={href(locale, l.key)} className="inline-flex min-h-11 items-center text-lg hover:text-lulo">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-4">
          <p className="font-display text-xl font-bold text-lulo">{t.footer.contact}</p>
          <a href={whatsappLink(t.hero.whatsappText)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center text-lg hover:text-lulo">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <p className="mt-3 text-niebla">{t.footer.hours}</p>
          <p className="text-niebla">{t.footer.address}</p>
        </div>
        <div className="lg:col-span-3">
          <p className="font-display text-xl font-bold text-lulo">{t.footer.social}</p>
          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 text-lg hover:text-lulo">
            <InstagramIcon className="size-5" /> @raiz.cocinaviva
          </a>
          <div className="mt-6">
            <LocaleSwitch locale={locale} label={t.nav.languageLabel} short={t.nav.language} className="text-crema" />
          </div>
        </div>
        <div className="flex lg:col-span-2 lg:justify-end">
          <BackToTop label={t.footer.up} />
        </div>
      </div>

      <p className="footer-mark mt-20 select-none font-display font-extrabold leading-[0.78] tracking-[-0.06em] text-lulo" aria-hidden="true" data-footer-mark>
        {"Raíz".split("").map((ch, i) => (
          <span key={i} className="footer-letter inline-block">
            {ch}
          </span>
        ))}
      </p>

      <div className="mt-10 grid gap-6 border-t-2 border-selva-2 pt-6 text-[0.9rem] text-niebla lg:grid-cols-12">
        <p className="lg:col-span-4">
          © 2026 Raíz Cocina Viva. {t.footer.demo} {t.footer.madeBy}{" "}
          <a href="https://nexosumak.com" target="_blank" rel="noopener" className="underline decoration-1 underline-offset-2 hover:text-crema">
            NexoSumak
          </a>
          .
        </p>
        <details className="lg:col-span-8">
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-crema">{t.footer.credits}</summary>
          <ul className="mt-3 flex flex-col gap-1.5">
            {creditos.map((c) => (
              <li key={c.file}>
                <a href={c.page} target="_blank" rel="noopener noreferrer" className="underline decoration-1 underline-offset-2 hover:text-crema">
                  {c.title}
                </a>{" "}
                — {c.creator}, {c.license}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  );
}
