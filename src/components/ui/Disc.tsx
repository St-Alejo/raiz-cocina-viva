import type { CSSProperties, ReactNode } from "react";

/** El motivo del sitio: el círculo del bowl visto desde arriba. */
export function Disc({ color, className = "", style, children }: { color: string; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div className={`relative aspect-square rounded-full ${className}`} style={{ background: color, ...style }}>
      {children}
    </div>
  );
}
