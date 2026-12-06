import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Cabecera de página interna en el escenario oscuro: titular a la izquierda y, a la derecha, un bowl
 * recortado (`cutout`) o una foto en círculo.
 */
export function PageHeader({ title, lead, image, imageAlt = "", cutout = false, children }: { title: string; lead: string; image: string; imageAlt?: string; cutout?: boolean; children?: ReactNode }) {
  return (
    <header className="stage-dark relative overflow-hidden px-gutter pb-16 pt-32 text-crema lg:pb-24 lg:pt-40" data-theme="dark">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-7">
          <h1 className="text-[clamp(2.9rem,1.4rem+5.2vw,7rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-papel">{title}</h1>
          <p className="mt-6 max-w-[44ch] text-lead text-crema/85">{lead}</p>
          {children}
        </div>
        <div className="relative mx-auto w-[min(80vw,460px)] lg:col-span-5 lg:w-full lg:max-w-[560px]">
          <div className="relative aspect-square">
            {cutout ? (
              <>
                <div className="hero-shadow" aria-hidden="true" />
                <div className="absolute inset-[4%]" data-spin="20">
                  <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 38vw, 80vw" className="object-contain" />
                </div>
              </>
            ) : (
              <div className="absolute inset-[4%] overflow-hidden rounded-full">
                <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 38vw, 80vw" className="object-cover" />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
