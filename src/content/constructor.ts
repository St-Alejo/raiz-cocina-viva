import type { L10n } from "@/lib/format";

export type Opcion = { id: string; nombre: L10n; precio: number; kcal: number; color: string };
export type Paso = { id: "base" | "proteina" | "toppings" | "salsa"; titulo: L10n; ayuda: L10n; max: number; opciones: Opcion[] };

export const PRECIO_BASE = 12900;

export const pasos: Paso[] = [
  {
    id: "base",
    titulo: { es: "Base", en: "Base" },
    ayuda: { es: "Elige una", en: "Pick one" },
    max: 1,
    opciones: [
      { id: "arroz-integral", nombre: { es: "Arroz integral", en: "Brown rice" }, precio: 0, kcal: 220, color: "#C9A46A" },
      { id: "quinoa", nombre: { es: "Quinoa de Nariño", en: "Nariño quinoa" }, precio: 2000, kcal: 200, color: "#E9C46A" },
      { id: "arroz-coco", nombre: { es: "Arroz de coco", en: "Coconut rice" }, precio: 1000, kcal: 260, color: "#F3EBD3" },
      { id: "hojas", nombre: { es: "Mix de hojas", en: "Leafy greens" }, precio: 0, kcal: 40, color: "#5E8C31" },
    ],
  },
  {
    id: "proteina",
    titulo: { es: "Proteína", en: "Protein" },
    ayuda: { es: "Elige una", en: "Pick one" },
    max: 1,
    opciones: [
      { id: "pollo", nombre: { es: "Pollo a la plancha", en: "Grilled chicken" }, precio: 8000, kcal: 220, color: "#E3B04B" },
      { id: "res", nombre: { es: "Res desmechada", en: "Shredded beef" }, precio: 10000, kcal: 260, color: "#8B3A2B" },
      { id: "trucha", nombre: { es: "Trucha de Santa Elena", en: "Santa Elena trout" }, precio: 12000, kcal: 230, color: "#F08A5D" },
      { id: "garbanzo", nombre: { es: "Chicharrón de garbanzo", en: "Crispy chickpeas" }, precio: 6000, kcal: 210, color: "#D9A441" },
      { id: "huevo", nombre: { es: "Dos huevos", en: "Two eggs" }, precio: 4000, kcal: 150, color: "#FFFDF7" },
    ],
  },
  {
    id: "toppings",
    titulo: { es: "Toppings", en: "Toppings" },
    ayuda: { es: "Hasta cuatro", en: "Up to four" },
    max: 4,
    opciones: [
      { id: "aguacate", nombre: { es: "Aguacate Hass", en: "Hass avocado" }, precio: 3000, kcal: 120, color: "#5E8C31" },
      { id: "maduro", nombre: { es: "Maduro asado", en: "Roasted plantain" }, precio: 2000, kcal: 110, color: "#E39B2D" },
      { id: "mango", nombre: { es: "Mango biche", en: "Green mango" }, precio: 2000, kcal: 50, color: "#A8C256" },
      { id: "maiz", nombre: { es: "Maíz tierno", en: "Sweet corn" }, precio: 1500, kcal: 70, color: "#F4C534" },
      { id: "tomate", nombre: { es: "Tomate cherry", en: "Cherry tomatoes" }, precio: 1500, kcal: 20, color: "#E63946" },
      { id: "cebolla", nombre: { es: "Cebolla encurtida", en: "Pickled onion" }, precio: 1000, kcal: 15, color: "#C4245E" },
      { id: "queso", nombre: { es: "Quesito antioqueño", en: "Fresh cheese" }, precio: 2500, kcal: 90, color: "#FFFDF7" },
      { id: "hogao", nombre: { es: "Hogao", en: "Hogao" }, precio: 1000, kcal: 40, color: "#C0392B" },
    ],
  },
  {
    id: "salsa",
    titulo: { es: "Salsa", en: "Sauce" },
    ayuda: { es: "Elige una", en: "Pick one" },
    max: 1,
    opciones: [
      { id: "lulo", nombre: { es: "Vinagreta de lulo", en: "Lulo vinaigrette" }, precio: 0, kcal: 60, color: "#D4E445" },
      { id: "aji", nombre: { es: "Ají dulce", en: "Sweet chili" }, precio: 0, kcal: 30, color: "#E63946" },
      { id: "yogur", nombre: { es: "Yogur con cilantro", en: "Cilantro yogurt" }, precio: 0, kcal: 50, color: "#F3EBD3" },
      { id: "mostaza", nombre: { es: "Mostaza y miel", en: "Honey mustard" }, precio: 0, kcal: 70, color: "#F2C14E" },
    ],
  },
];
