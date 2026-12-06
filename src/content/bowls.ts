import type { L10n } from "@/lib/format";

export type ChipBowl = { ingrediente: L10n; origen: L10n };

export type BowlVitrina = {
  id: "lulo-lima" | "paisa-ligero" | "pacifico";
  nombre: L10n;
  precio: number;
  kcal: number;
  /** Foto cenital recortada (con transparencia) para el escenario. */
  imagen: string;
  alt: L10n;
  /** Proteína, granos, verduras, fruta, hierbas, salsa (mismo orden que los roles). */
  chips: ChipBowl[];
};

export const vitrina: BowlVitrina[] = [
  {
    id: "lulo-lima",
    nombre: { es: "Bowl Lulo-Lima", en: "Lulo-Lime Bowl" },
    precio: 28900,
    kcal: 610,
    imagen: "/img/v2/bowl-lulo-lima.webp",
    alt: { es: "Bowl Lulo-Lima visto desde arriba", en: "Lulo-Lime Bowl seen from above" },
    chips: [
      { ingrediente: { es: "Pollo a la plancha", en: "Grilled chicken" }, origen: { es: "Granja en La Ceja", en: "Farm in La Ceja" } },
      { ingrediente: { es: "Quinoa tricolor", en: "Tricolour quinoa" }, origen: { es: "Túquerres, Nariño", en: "Túquerres, Nariño" } },
      { ingrediente: { es: "Tomate cherry", en: "Cherry tomatoes" }, origen: { es: "Marinilla", en: "Marinilla" } },
      { ingrediente: { es: "Aguacate Hass", en: "Hass avocado" }, origen: { es: "Urrao", en: "Urrao" } },
      { ingrediente: { es: "Cilantro", en: "Cilantro" }, origen: { es: "Plaza Minorista", en: "Minorista market" } },
      { ingrediente: { es: "Vinagreta de lulo", en: "Lulo vinaigrette" }, origen: { es: "Lulo de Jardín", en: "Lulo from Jardín" } },
    ],
  },
  {
    id: "paisa-ligero",
    nombre: { es: "Bowl Paisa Ligero", en: "Light Paisa Bowl" },
    precio: 26900,
    kcal: 680,
    imagen: "/img/v2/bowl-paisa.webp",
    alt: { es: "Bowl Paisa Ligero visto desde arriba", en: "Light Paisa Bowl seen from above" },
    chips: [
      { ingrediente: { es: "Carne desmechada", en: "Shredded beef" }, origen: { es: "San Pedro de los Milagros", en: "San Pedro de los Milagros" } },
      { ingrediente: { es: "Fríjol cargamanto y arroz integral", en: "Cargamanto beans, brown rice" }, origen: { es: "Oriente antioqueño", en: "Eastern Antioquia" } },
      { ingrediente: { es: "Aguacate Hass y arepa de maíz", en: "Hass avocado, corn arepa" }, origen: { es: "Urrao", en: "Urrao" } },
      { ingrediente: { es: "Maduro asado", en: "Roasted plantain" }, origen: { es: "Urabá", en: "Urabá" } },
      { ingrediente: { es: "Cilantro", en: "Cilantro" }, origen: { es: "Santa Elena", en: "Santa Elena" } },
      { ingrediente: { es: "Hogao de la casa", en: "House hogao" }, origen: { es: "Tomate y cebolla junca", en: "Tomato and spring onion" } },
    ],
  },
  {
    id: "pacifico",
    nombre: { es: "Bowl Pacífico", en: "Pacific Bowl" },
    precio: 32900,
    kcal: 590,
    imagen: "/img/v2/bowl-pacifico.webp",
    alt: { es: "Bowl Pacífico visto desde arriba", en: "Pacific Bowl seen from above" },
    chips: [
      { ingrediente: { es: "Pescado blanco", en: "White fish" }, origen: { es: "Pesca de Tumaco", en: "Tumaco catch" } },
      { ingrediente: { es: "Arroz de coco", en: "Coconut rice" }, origen: { es: "Coco de Tumaco", en: "Tumaco coconut" } },
      { ingrediente: { es: "Repollo morado y patacón", en: "Red cabbage, patacón" }, origen: { es: "Rionegro y Urabá", en: "Rionegro and Urabá" } },
      { ingrediente: { es: "Mango biche", en: "Green mango" }, origen: { es: "Santa Fe de Antioquia", en: "Santa Fe de Antioquia" } },
      { ingrediente: { es: "Cilantro cimarrón", en: "Wild coriander" }, origen: { es: "Pacífico colombiano", en: "Colombian Pacific" } },
      { ingrediente: { es: "Ají dulce y yogur", en: "Sweet chili and yogurt" }, origen: { es: "Hecho cada mañana", en: "Made every morning" } },
    ],
  },
];
