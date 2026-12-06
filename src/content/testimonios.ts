import type { L10n } from "@/lib/format";

export const testimonios: { cita: L10n; autor: string; detalle: L10n; imagen: string }[] = [
  {
    cita: {
      es: "Dejé de almorzar empanadas en el escritorio. El bowl de lulo llega a las 11:40 y es lo mejor de mi día.",
      en: "I stopped eating empanadas at my desk. The lulo bowl lands at 11:40 and it's the best part of my day.",
    },
    autor: "Laura M.",
    detalle: { es: "Diseñadora en El Poblado", en: "Designer in El Poblado" },
    imagen: "/img/platos/lulo-lima.webp",
  },
  {
    cita: {
      es: "Subo Las Palmas tres veces por semana. El plan deportista me resolvió la proteína sin pesar nada en una balanza.",
      en: "I ride up Las Palmas three times a week. The athlete plan sorted my protein without weighing a thing.",
    },
    autor: "Andrés R.",
    detalle: { es: "Ciclista en Envigado", en: "Cyclist in Envigado" },
    imagen: "/img/mundo/valle-de-aburra.jpg",
  },
  {
    cita: {
      es: "Los niños piden el paisa ligero sin saber que el chicharrón es de garbanzo. No pensamos contarles.",
      en: "The kids ask for the light paisa without knowing the crackling is chickpea. We're not telling them.",
    },
    autor: "Familia Gómez",
    detalle: { es: "Laureles", en: "Laureles" },
    imagen: "/img/platos/paisa-ligero.webp",
  },
];
