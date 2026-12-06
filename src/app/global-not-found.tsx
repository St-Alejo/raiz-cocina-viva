import type { Metadata } from "next";
import Link from "next/link";
import { bricolage, instrument } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Raíz Cocina Viva",
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${bricolage.variable} ${instrument.variable}`}>
      <body className="grid min-h-dvh place-items-center bg-selva px-gutter text-center text-papel">
        <main>
          <h1 className="text-h2">Esta página no está en el menú</h1>
          <p className="mt-6 text-lead text-niebla">This page isn&apos;t on the menu.</p>
          <Link href="/es" className="mt-10 inline-flex rounded-full bg-lulo px-8 py-4 font-semibold text-selva">
            Ir a la portada
          </Link>
        </main>
      </body>
    </html>
  );
}
