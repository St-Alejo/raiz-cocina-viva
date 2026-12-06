import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon, ChatIcon } from "./Icons";

type Tone = "lulo" | "selva" | "papel" | "pitaya";

const tones: Record<Tone, { pill: string; dot: string }> = {
  lulo: { pill: "bg-lulo text-selva", dot: "bg-selva text-lulo" },
  selva: { pill: "bg-selva text-crema", dot: "bg-lulo text-selva" },
  papel: { pill: "bg-papel text-selva", dot: "bg-selva text-papel" },
  pitaya: { pill: "bg-pitaya text-papel", dot: "bg-papel text-pitaya" },
};

/**
 * Píldora con círculo e icono. El texto va duplicado (dos span) para el deslizamiento en hover;
 * la copia es aria-hidden. Si `external`, abre en pestaña nueva (WhatsApp).
 */
export function CtaButton({
  href,
  children,
  tone = "lulo",
  icon = "arrow",
  external = false,
  className = "",
  srSuffix,
}: {
  href: string;
  children: ReactNode;
  tone?: Tone;
  icon?: "arrow" | "chat";
  external?: boolean;
  className?: string;
  srSuffix?: string;
}) {
  const t = tones[tone];
  const content = (
    <>
      <span className="cta-label relative block overflow-hidden">
        <span className="cta-text block">{children}</span>
        <span className="cta-text cta-copy absolute inset-0 block" aria-hidden="true">
          {children}
        </span>
      </span>
      {srSuffix ? <span className="sr-only"> {srSuffix}</span> : null}
      <span className={`cta-dot grid size-10 shrink-0 place-items-center rounded-full ${t.dot}`}>
        {icon === "chat" ? <ChatIcon className="size-5" /> : <ArrowIcon className="size-5" />}
      </span>
    </>
  );
  const cls = `cta group inline-flex min-h-14 items-center gap-4 rounded-full py-2 pl-6 pr-2 text-base font-semibold ${t.pill} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
