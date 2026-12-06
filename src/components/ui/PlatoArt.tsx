/** Plato visto desde arriba, dibujado en código con los colores de sus ingredientes. */
export function PlatoArt({ colores, className = "", jugo = false }: { colores: string[]; className?: string; jugo?: boolean }) {
  if (jugo) {
    return (
      <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
        <circle cx="50" cy="50" r="40" fill="#FFFDF7" />
        <circle cx="50" cy="50" r="33" fill={colores[0]} />
        <circle cx="50" cy="50" r="33" fill="none" stroke={colores[1]} strokeWidth="5" strokeDasharray="3 6" opacity=".6" />
        <circle cx="62" cy="38" r="6" fill={colores[2] ?? "#2E6B3C"} />
        <path d="M60 32l14-16" stroke="#22302A" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  const n = colores.length;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="#F3EDE0" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#1B3A2A" strokeWidth="2" />
      <circle cx="50" cy="50" r="38" fill="#3F6B23" />
      {colores.map((c, i) => {
        const a0 = (i / n) * Math.PI * 2 - Math.PI / 2;
        const a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
        const r = 34;
        const x0 = 50 + r * Math.cos(a0);
        const y0 = 50 + r * Math.sin(a0);
        const x1 = 50 + r * Math.cos(a1);
        const y1 = 50 + r * Math.sin(a1);
        return <path key={i} d={`M50 50L${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}Z`} fill={c} stroke="#3F6B23" strokeWidth="1.6" />;
      })}
      <circle cx="50" cy="50" r="7" fill="#3F6B23" />
    </svg>
  );
}
