import Image from "next/image";
import { getT } from "@/i18n/server";
import { Lazy3D } from "../three/Lazy3D";

export async function ToYourTable() {
  const { t } = await getT();
  const m = t.table;
  return (
    <section id="mesa" data-stage="7" data-theme="dark" aria-labelledby="mesa-title" className="table-scene relative overflow-hidden bg-selva px-gutter py-24 text-crema lg:py-32">
      <h2 id="mesa-title" className="sr-only">
        {m.first.big} · {m.second.big}
      </h2>
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3" data-table-block="1" data-reveal>
          <p className="text-lead text-niebla">{m.first.small}</p>
          <p className="mt-2 font-display text-h2 font-bold text-crema">{m.first.big}</p>
        </div>
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-[620px]">
            <div className="absolute inset-[6%] rounded-full bg-pitaya-clara" />
            <div className="absolute inset-0" data-table-stage>
              <Image src="/img/lonchera/lonchera.webp" alt={m.imageAlt} fill sizes="(min-width: 1024px) 44vw, 90vw" className="three-fallback object-contain" />
              <Lazy3D scene="lunch" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-3" data-table-block="2" data-reveal>
          <p className="text-lead text-niebla">{m.second.small}</p>
          <p className="mt-2 font-display text-h2 font-bold text-lulo">{m.second.big}</p>
          <p className="mt-6 text-niebla">{m.text}</p>
        </div>
      </div>
    </section>
  );
}
