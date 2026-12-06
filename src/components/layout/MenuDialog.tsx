"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { InstagramIcon } from "../ui/Icons";

type Props = {
  locale: Locale;
  labels: { open: string; close: string; order: string; hours: string; address: string };
  links: { href: string; label: string }[];
  whatsapp: string;
};

export function MenuDialog({ labels, links, whatsapp }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.toggleAttribute("data-menu-open", open);
  }, [open]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => {
      setOpen(false);
      button.current?.focus();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="menu-principal"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
        className="grid size-12 place-items-center rounded-full bg-selva text-crema"
        data-menu-button
      >
        <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
          <span className="h-[2.5px] rounded-full bg-current" />
          <span className="h-[2.5px] rounded-full bg-current" />
        </span>
      </button>
      <dialog
        ref={dialog}
        id="menu-principal"
        aria-label={labels.open}
        className="menu-dialog m-0 h-dvh max-h-none w-screen max-w-none bg-selva p-0 text-crema backdrop:bg-transparent"
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        <div className="flex min-h-full flex-col px-gutter pb-10 pt-6">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={labels.close}
              className="grid size-12 place-items-center rounded-full bg-lulo text-selva"
            >
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label="Menú" className="mt-6 flex-1">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href} className="menu-item overflow-hidden">
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-1.5 font-display text-[clamp(2.4rem,1.4rem+4.6vw,5.4rem)] font-bold leading-[1.02] tracking-tight hover:text-lulo"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-contact mt-10 grid gap-6 border-t-2 border-selva-2 pt-8 sm:grid-cols-3">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center font-semibold text-lulo">
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
            <p className="text-niebla">
              {labels.hours}
              <br />
              {labels.address}
            </p>
            <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="menu-social inline-flex min-h-12 items-center gap-2 text-niebla hover:text-crema">
              <InstagramIcon className="size-5" /> @raiz.cocinaviva
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
