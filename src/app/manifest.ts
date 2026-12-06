import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Raíz Cocina Viva",
    short_name: "Raíz",
    description: "Comida de verdad en Medellín: bowls y planes semanales con ingredientes colombianos.",
    start_url: "/es",
    display: "standalone",
    background_color: "#F6F0E2",
    theme_color: "#10241A",
    lang: "es-CO",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
