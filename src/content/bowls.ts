import type { L10n } from "@/lib/format";

export type ChipBowl = { ingrediente: L10n; origen: L10n };

export type BowlVitrina = {
  id: "lulo-lima" | "paisa-ligero" | "pacifico";
  nombre: L10n;
  precio: number;
  kcal: number;
  disco: string;
  tinta: string;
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
    disco: "#D4E445",
    tinta: "#10241A",
    imagen: "/img/platos/lulo-lima.webp",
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
    disco: "#F4C534",
    tinta: "#10241A",
    imagen: "/img/platos/paisa-ligero.webp",
    alt: { es: "Bowl Paisa Ligero visto desde arriba", en: "Light Paisa Bowl seen from above" },
    chips: [
      { ingrediente: { es: "Chicharrón de garbanzo", en: "Crispy chickpeas" }, origen: { es: "Horneado en casa", en: "Baked in-house" } },
      { ingrediente: { es: "Fríjol cargamanto y arroz integral", en: "Cargamanto beans, brown rice" }, origen: { es: "Oriente antioqueño", en: "Eastern Antioquia" } },
      { ingrediente: { es: "Hogao", en: "Hogao" }, origen: { es: "Tomate y cebolla junca", en: "Tomato and spring onion" } },
      { ingrediente: { es: "Maduro asado", en: "Roasted plantain" }, origen: { es: "Urabá", en: "Urabá" } },
      { ingrediente: { es: "Hojas de la huerta", en: "Garden greens" }, origen: { es: "Santa Elena", en: "Santa Elena" } },
      { ingrediente: { es: "Ají de la casa", en: "House chili" }, origen: { es: "Receta de la abuela", en: "Grandma's recipe" } },
    ],
  },
  {
    id: "pacifico",
    nombre: { es: "Bowl Pacífico", en: "Pacific Bowl" },
    precio: 32900,
    kcal: 590,
    disco: "#FF7FA8",
    tinta: "#10241A",
    imagen: "/img/platos/pacifico.webp",
    alt: { es: "Bowl Pacífico visto desde arriba", en: "Pacific Bowl seen from above" },
    chips: [
      { ingrediente: { es: "Trucha", en: "Trout" }, origen: { es: "Santa Elena", en: "Santa Elena" } },
      { ingrediente: { es: "Arroz de coco", en: "Coconut rice" }, origen: { es: "Coco de Tumaco", en: "Tumaco coconut" } },
      { ingrediente: { es: "Hojas tiernas", en: "Tender greens" }, origen: { es: "Rionegro", en: "Rionegro" } },
      { ingrediente: { es: "Mango biche", en: "Green mango" }, origen: { es: "Santa Fe de Antioquia", en: "Santa Fe de Antioquia" } },
      { ingrediente: { es: "Cilantro cimarrón", en: "Wild coriander" }, origen: { es: "Pacífico colombiano", en: "Colombian Pacific" } },
      { ingrediente: { es: "Ají dulce y yogur", en: "Sweet chili and yogurt" }, origen: { es: "Hecho cada mañana", en: "Made every morning" } },
    ],
  },
];
