import Image from "next/image";
import type { ReactNode } from "react";

/** Cabecera de página interna: titular a la izquierda, una imagen en círculo sobre un disco de color. */
export function PageHeader({ title, lead, image, imageAlt = "", disc = "#D4E445", children }: { title: string; lead: string; image: string; imageAlt?: string; disc?: string; children?: ReactNode }) {
  return (
    <header className="relative overflow-hidden bg-crema px-gutter pb-16 pt-32 lg:pb-24 lg:pt-40">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-7">
          <h1 className="text-hero text-selva">{title}</h1>
          <p className="mt-6 max-w-[44ch] text-lead text-tinta">{lead}</p>
          {children}
        </div>
        <div className="relative mx-auto w-[min(78vw,460px)] lg:col-span-5 lg:w-full lg:max-w-[520px]">
          <div className="relative aspect-square rounded-full" style={{ background: disc }}>
            <div className="absolute inset-[9%] overflow-hidden rounded-full">
              <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 36vw, 70vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
