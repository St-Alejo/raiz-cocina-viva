import type { L10n } from "@/lib/format";

export type Meta = {
  id: "masa" | "mantener" | "bajar";
  nombre: L10n;
  resumen: L10n;
  kcal: number;
  ejemplo: { momento: L10n; plato: L10n; imagen: string }[];
  plan: "deportista" | "oficina" | "familia";
  fondo: string;
  tinta: string;
};

export const metas: Meta[] = [
  {
    id: "masa",
    nombre: { es: "Ganar masa", en: "Build muscle" },
    resumen: { es: "Más proteína, más energía", en: "More protein, more fuel" },
    kcal: 2400,
    ejemplo: [
      { momento: { es: "Desayuno", en: "Breakfast" }, plato: { es: "Arepa de peto con huevos pericos", en: "White corn arepa with eggs" }, imagen: "/img/mundo/plaza-minorista.jpg" },
      { momento: { es: "Almuerzo", en: "Lunch" }, plato: { es: "Bowl Res al Hogao", en: "Beef & Hogao Bowl" }, imagen: "/img/platos/res-hogao.webp" },
      { momento: { es: "Cena", en: "Dinner" }, plato: { es: "Bowl Lulo-Lima doble pollo", en: "Lulo-Lime Bowl, double chicken" }, imagen: "/img/platos/lulo-lima.webp" },
    ],
    plan: "deportista",
    fondo: "#10241A",
    tinta: "#F6F1E4",
  },
  {
    id: "mantener",
    nombre: { es: "Mantenerme", en: "Stay balanced" },
    resumen: { es: "Equilibrio para el día a día", en: "Everyday balance" },
    kcal: 2000,
    ejemplo: [
      { momento: { es: "Desayuno", en: "Breakfast" }, plato: { es: "Parfait de mora", en: "Blackberry parfait" }, imagen: "/img/mundo/lulo.jpg" },
      { momento: { es: "Almuerzo", en: "Lunch" }, plato: { es: "Bowl Paisa Ligero", en: "Light Paisa Bowl" }, imagen: "/img/platos/paisa-ligero.webp" },
      { momento: { es: "Cena", en: "Dinner" }, plato: { es: "Wrap de pollo y aguacate", en: "Chicken & avocado wrap" }, imagen: "/img/mundo/aguacate-hass.jpg" },
    ],
    plan: "oficina",
    fondo: "#2E6B3C",
    tinta: "#FFFDF7",
  },
  {
    id: "bajar",
    nombre: { es: "Bajar de peso", en: "Lean out" },
    resumen: { es: "Ligero y saciante", en: "Light and filling" },
    kcal: 1600,
    ejemplo: [
      { momento: { es: "Desayuno", en: "Breakfast" }, plato: { es: "Jugo de lulo y huevos al vapor", en: "Lulo juice and steamed eggs" }, imagen: "/img/mundo/lulo.jpg" },
      { momento: { es: "Almuerzo", en: "Lunch" }, plato: { es: "Bowl Pacífico", en: "Pacific Bowl" }, imagen: "/img/platos/pacifico.webp" },
      { momento: { es: "Cena", en: "Dinner" }, plato: { es: "Ensalada de quinoa y garbanzo", en: "Quinoa & chickpea salad" }, imagen: "/img/mundo/quinoa.jpg" },
    ],
    plan: "oficina",
    fondo: "#D4E445",
    tinta: "#10241A",
  },
];
