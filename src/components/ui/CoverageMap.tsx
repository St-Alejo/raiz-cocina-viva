import { zonas } from "@/content/barrios";

/**
 * Mapa plano del valle de Aburrá: el río de sur a norte, el metro a su lado, los cerros a los lados
 * y cada zona como un círculo de reparto (el motivo del sitio). La cocina está en Laureles.
 */
export function CoverageMap({ title, kitchenLabel, highlight, className = "" }: { title: string; kitchenLabel: string; highlight?: string; className?: string }) {
  const cocina = zonas.find((z) => z.id === "laureles")!.mapa;
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={title} className={`coverage-map ${className}`}>
      <title>{title}</title>
      <rect x="0" y="0" width="100" height="100" rx="6" fill="#1B3A2A" />
      {/* cerros */}
      <path d="M0 0h18c-6 20 2 40-4 60s6 30 0 40H0Z" fill="#10241A" opacity=".7" />
      <path d="M100 0H84c5 18-3 34 3 52s-4 32 1 48h12Z" fill="#10241A" opacity=".7" />
      {/* río Medellín y metro */}
      <path d="M57 100c-2-14 3-22 0-34s-9-18-6-32 0-24-3-34" fill="none" stroke="#2E6B3C" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M61 100c-2-14 3-22 0-34s-9-18-6-32 0-24-3-34" fill="none" stroke="#A9B8AE" strokeWidth=".6" strokeDasharray="1.6 1.2" />
      {zonas.map((z) => {
        const on = !highlight || highlight === z.id;
        return (
          <g key={z.id} data-zone={z.id} className="coverage-zone" opacity={on ? 1 : 0.35}>
            <line x1={cocina.x} y1={cocina.y} x2={z.mapa.x} y2={z.mapa.y} stroke="#D4E445" strokeWidth=".7" strokeDasharray="1.4 1.2" />
            <circle cx={z.mapa.x} cy={z.mapa.y} r={z.mapa.r} fill="#D4E445" fillOpacity=".16" stroke="#D4E445" strokeWidth=".6" />
            <circle cx={z.mapa.x} cy={z.mapa.y} r="1.4" fill="#F6F1E4" />
            <text x={z.mapa.x} y={z.mapa.y + z.mapa.r + 4.2} textAnchor="middle" fontSize="3.5" fontWeight="700" fill="#F6F1E4" style={{ fontFamily: "var(--font-sans)" }}>
              {z.nombre}
            </text>
          </g>
        );
      })}
      <circle cx={cocina.x} cy={cocina.y} r="3.2" fill="#D4E445" stroke="#10241A" strokeWidth=".8" />
      <text x={cocina.x} y={cocina.y - 5} textAnchor="middle" fontSize="3.2" fontWeight="700" fill="#D4E445" style={{ fontFamily: "var(--font-sans)" }}>
        {kitchenLabel}
      </text>
    </svg>
  );
}
