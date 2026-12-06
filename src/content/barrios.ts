import type { L10n } from "@/lib/format";

export type Zona = {
  id: "poblado" | "laureles" | "envigado" | "belen-sabaneta";
  nombre: string;
  domicilio: number;
  franja: string;
  nota?: L10n;
  barrios: string[];
  /** Posición en el mapa plano (0–100) y radio del círculo de reparto. */
  mapa: { x: number; y: number; r: number };
};

export const cocina = { direccion: "Cra. 76 #33-20, Laureles", horario: { es: "Lun–vie 7:00–17:00", en: "Mon–Fri 7:00–17:00" } };

export const zonas: Zona[] = [
  {
    id: "poblado",
    nombre: "El Poblado",
    domicilio: 4000,
    franja: "10:30–12:00",
    barrios: ["Provenza", "Manila", "Astorga", "Patio Bonito", "Castropol", "Los Balsos", "El Tesoro"],
    mapa: { x: 66, y: 58, r: 13 },
  },
  {
    id: "laureles",
    nombre: "Laureles – Estadio",
    domicilio: 0,
    franja: "10:00–11:30",
    nota: { es: "Aquí está nuestra cocina", en: "Our kitchen is here" },
    barrios: ["Laureles", "Estadio", "Conquistadores", "Carlos E. Restrepo", "Suramericana", "Los Colores", "Florida Nueva"],
    mapa: { x: 36, y: 38, r: 12 },
  },
  {
    id: "envigado",
    nombre: "Envigado",
    domicilio: 5000,
    franja: "11:00–12:30",
    barrios: ["Zona Centro", "Jardines", "El Portal", "La Magnolia", "Alcalá", "Zúñiga"],
    mapa: { x: 72, y: 82, r: 11 },
  },
  {
    id: "belen-sabaneta",
    nombre: "Belén y Sabaneta",
    domicilio: 6000,
    franja: "11:00–12:30",
    barrios: ["La Mota", "Rosales", "Fátima", "Los Alpes", "Sabaneta Centro", "Aves María", "La Doctora"],
    mapa: { x: 34, y: 70, r: 14 },
  },
];
