/** El brote de dos hojas: tilde de la «í» de Raíz e isotipo. */
export function Brote({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title ? <title>{title}</title> : null}
      <path d="M19 38c.4-7 .9-12 1.8-17" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M21 22C19 11 9 6 2 8c1 9 9 15 19 14Z" fill="currentColor" />
      <path d="M21.4 19C23 9 31 3 38 4c-.2 9-7 15-16.6 15Z" fill="currentColor" />
    </svg>
  );
}
