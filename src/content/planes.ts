import type { L10n } from "@/lib/format";

export type Plan = {
  id: "oficina" | "deportista" | "familia";
  nombre: L10n;
  resumen: L10n;
  precio: number;
  comidas: number;
  incluye: L10n[];
  /** Campo de color de la carta (fondo y tinta). */
  fondo: string;
  tinta: string;
};

export const planes: Plan[] = [
  {
    id: "oficina",
    nombre: { es: "Oficina", en: "Office" },
    resumen: { es: "5 almuerzos de lunes a viernes", en: "5 lunches, Monday to Friday" },
    precio: 119000,
    comidas: 5,
    incluye: [
      { es: "Un bowl distinto cada día", en: "A different bowl every day" },
      { es: "Jugo natural del día", en: "Fresh juice of the day" },
      { es: "Entrega antes de las 12 en tu oficina", en: "Delivered to your office before noon" },
    ],
    fondo: "#D4E445",
    tinta: "#10241A",
  },
  {
    id: "deportista",
    nombre: { es: "Deportista", en: "Athlete" },
    resumen: { es: "10 comidas altas en proteína", en: "10 high-protein meals" },
    precio: 229000,
    comidas: 10,
    incluye: [
      { es: "Almuerzo y cena, 2.400 kcal al día", en: "Lunch and dinner, 2,400 kcal a day" },
      { es: "40 g de proteína o más por plato", en: "40 g of protein or more per meal" },
      { es: "Snack de avena y mora los martes y jueves", en: "Oat & blackberry snack on Tuesdays and Thursdays" },
    ],
    fondo: "#1B3A2A",
    tinta: "#F6F1E4",
  },
  {
    id: "familia",
    nombre: { es: "Familia", en: "Family" },
    resumen: { es: "20 porciones para compartir", en: "20 portions to share" },
    precio: 399000,
    comidas: 20,
    incluye: [
      { es: "Cuatro porciones de lunes a viernes", en: "Four portions Monday to Friday" },
      { es: "Opciones para niños sin picante", en: "Mild options for kids" },
      { es: "Domicilio gratis en toda la cobertura", en: "Free delivery anywhere we cover" },
    ],
    fondo: "#2E6B3C",
    tinta: "#FFFDF7",
  },
];
