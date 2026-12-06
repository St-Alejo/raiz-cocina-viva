import type { L10n } from "@/lib/format";

export type Categoria = "pollo" | "res" | "pescado" | "vegano" | "desayuno" | "jugo";

export type Plato = {
  id: string;
  nombre: L10n;
  descripcion: L10n;
  categoria: Categoria;
  precio: number;
  kcal: number;
  macros: { proteina: number; carbohidratos: number; grasa: number };
  /** Colores de los ingredientes vistos desde arriba (ilustración del plato). */
  colores: string[];
  imagen?: string;
};

export const categorias: { id: Categoria | "todos"; label: L10n }[] = [
  { id: "todos", label: { es: "Todos", en: "All" } },
  { id: "pollo", label: { es: "Pollo", en: "Chicken" } },
  { id: "res", label: { es: "Res", en: "Beef" } },
  { id: "pescado", label: { es: "Pescado", en: "Fish" } },
  { id: "vegano", label: { es: "Vegano", en: "Vegan" } },
  { id: "desayuno", label: { es: "Desayunos", en: "Breakfast" } },
  { id: "jugo", label: { es: "Jugos", en: "Juices" } },
];

export const menu: Plato[] = [
  {
    id: "lulo-lima",
    nombre: { es: "Bowl Lulo-Lima", en: "Lulo-Lime Bowl" },
    imagen: "/img/platos/lulo-lima.webp",
    descripcion: {
      es: "Pollo a la plancha, quinoa de Nariño, aguacate Hass y vinagreta de lulo.",
      en: "Grilled chicken, Nariño quinoa, Hass avocado and lulo vinaigrette.",
    },
    categoria: "pollo",
    precio: 28900,
    kcal: 610,
    macros: { proteina: 42, carbohidratos: 58, grasa: 22 },
    colores: ["#E9C46A", "#B5763C", "#5E8C31", "#F4C534", "#C4245E"],
  },
  {
    id: "paisa-ligero",
    nombre: { es: "Bowl Paisa Ligero", en: "Light Paisa Bowl" },
    imagen: "/img/platos/paisa-ligero.webp",
    descripcion: {
      es: "Carne desmechada, fríjol cargamanto, arroz integral, maduro asado, aguacate, arepa y hogao.",
      en: "Shredded beef, cargamanto beans, brown rice, roasted plantain, avocado, arepa and hogao.",
    },
    categoria: "res",
    precio: 26900,
    kcal: 680,
    macros: { proteina: 36, carbohidratos: 88, grasa: 20 },
    colores: ["#7A2E22", "#C9A46A", "#E39B2D", "#C0392B", "#D9A441"],
  },
  {
    id: "pacifico",
    nombre: { es: "Bowl Pacífico", en: "Pacific Bowl" },
    imagen: "/img/platos/pacifico.webp",
    descripcion: {
      es: "Pescado blanco a la plancha, arroz de coco, patacón, repollo morado y mango biche.",
      en: "Grilled white fish, coconut rice, patacón, red cabbage and green mango.",
    },
    categoria: "pescado",
    precio: 32900,
    kcal: 590,
    macros: { proteina: 38, carbohidratos: 62, grasa: 19 },
    colores: ["#F08A5D", "#F3EBD3", "#A8C256", "#E63946", "#4F7A28"],
  },
  {
    id: "res-hogao",
    nombre: { es: "Bowl Res al Hogao", en: "Beef & Hogao Bowl" },
    imagen: "/img/platos/res-hogao.webp",
    descripcion: {
      es: "Res desmechada al hogao, papa criolla, ensalada de repollo y aguacate.",
      en: "Shredded beef in hogao, creole potatoes, cabbage slaw and avocado.",
    },
    categoria: "res",
    precio: 31900,
    kcal: 640,
    macros: { proteina: 40, carbohidratos: 52, grasa: 26 },
    colores: ["#8B3A2B", "#F2C14E", "#B8D8A8", "#5E8C31", "#C0392B"],
  },
  {
    id: "wrap-pollo",
    nombre: { es: "Wrap de Pollo y Aguacate", en: "Chicken & Avocado Wrap" },
    imagen: "/img/platos/wrap-pollo.webp",
    descripcion: {
      es: "Tortilla integral, pollo, aguacate, lechuga, tomate y salsa de yogur con cilantro.",
      en: "Wholewheat tortilla, chicken, avocado, lettuce, tomato and cilantro yogurt.",
    },
    categoria: "pollo",
    precio: 22900,
    kcal: 520,
    macros: { proteina: 34, carbohidratos: 44, grasa: 20 },
    colores: ["#D9B77E", "#E9C46A", "#5E8C31", "#E63946", "#F3EBD3"],
  },
  {
    id: "wrap-garbanzo",
    nombre: { es: "Wrap de Garbanzo", en: "Chickpea Wrap" },
    imagen: "/img/platos/wrap-garbanzo.webp",
    descripcion: {
      es: "Garbanzo asado con comino, hummus de ahuyama, espinaca y cebolla encurtida.",
      en: "Cumin-roasted chickpeas, squash hummus, spinach and pickled onion.",
    },
    categoria: "vegano",
    precio: 21900,
    kcal: 480,
    macros: { proteina: 18, carbohidratos: 62, grasa: 16 },
    colores: ["#D9B77E", "#E39B2D", "#2E6B3C", "#C4245E", "#F4C534"],
  },
  {
    id: "posta-yuca",
    nombre: { es: "Posta Ligera con Yuca", en: "Lean Pot Roast with Cassava" },
    imagen: "/img/platos/posta-yuca.webp",
    descripcion: {
      es: "Posta de res en salsa de panela y café, yuca al vapor y ensalada de la huerta.",
      en: "Beef pot roast in panela-coffee sauce, steamed cassava and garden salad.",
    },
    categoria: "res",
    precio: 33900,
    kcal: 670,
    macros: { proteina: 44, carbohidratos: 60, grasa: 24 },
    colores: ["#5A2A1C", "#F3EBD3", "#5E8C31", "#E63946", "#A8C256"],
  },
  {
    id: "tilapia-patacon",
    nombre: { es: "Tilapia con Patacón Horneado", en: "Tilapia with Baked Patacón" },
    imagen: "/img/platos/tilapia-patacon.webp",
    descripcion: {
      es: "Tilapia al ajillo, patacón horneado, arroz con cilantro y limón.",
      en: "Garlic tilapia, baked patacón, cilantro-lime rice.",
    },
    categoria: "pescado",
    precio: 29900,
    kcal: 560,
    macros: { proteina: 36, carbohidratos: 58, grasa: 17 },
    colores: ["#F2E3C6", "#E3B04B", "#F3EBD3", "#5E8C31", "#D4E445"],
  },
  {
    id: "arepa-peto",
    nombre: { es: "Arepa de Peto con Huevo", en: "White Corn Arepa with Egg" },
    imagen: "/img/platos/arepa-peto.webp",
    descripcion: {
      es: "Arepa de maíz peto, huevos pericos, aguacate y quesito antioqueño.",
      en: "White corn arepa, scrambled eggs with tomato, avocado and fresh cheese.",
    },
    categoria: "desayuno",
    precio: 16900,
    kcal: 430,
    macros: { proteina: 22, carbohidratos: 38, grasa: 20 },
    colores: ["#F3EBD3", "#F4C534", "#5E8C31", "#E63946", "#FFFDF7"],
  },
  {
    id: "parfait-mora",
    nombre: { es: "Parfait de Mora", en: "Andean Blackberry Parfait" },
    imagen: "/img/platos/parfait-mora.webp",
    descripcion: {
      es: "Yogur griego, mora de Castilla, granola de panela y semillas de chía.",
      en: "Greek yogurt, Andean blackberries, panela granola and chia seeds.",
    },
    categoria: "desayuno",
    precio: 14900,
    kcal: 360,
    macros: { proteina: 20, carbohidratos: 44, grasa: 11 },
    colores: ["#FFFDF7", "#5B1A3A", "#C9A46A", "#22302A", "#C4245E"],
  },
  {
    id: "jugo-lulo",
    nombre: { es: "Jugo de Lulo", en: "Lulo Juice" },
    imagen: "/img/platos/jugo-lulo.webp",
    descripcion: {
      es: "Lulo de Jardín, agua y hierbabuena. Sin azúcar añadida.",
      en: "Lulo from Jardín, water and mint. No added sugar.",
    },
    categoria: "jugo",
    precio: 8900,
    kcal: 90,
    macros: { proteina: 1, carbohidratos: 21, grasa: 0 },
    colores: ["#D4E445", "#B5C93A", "#2E6B3C"],
  },
  {
    id: "jugo-maracuya",
    nombre: { es: "Jugo de Maracuyá", en: "Passion Fruit Juice" },
    imagen: "/img/platos/jugo-maracuya.webp",
    descripcion: {
      es: "Maracuyá del Huila, agua y un toque de jengibre.",
      en: "Huila passion fruit, water and a touch of ginger.",
    },
    categoria: "jugo",
    precio: 8900,
    kcal: 110,
    macros: { proteina: 1, carbohidratos: 26, grasa: 0 },
    colores: ["#F4C534", "#E39B2D", "#22302A"],
  },
];
