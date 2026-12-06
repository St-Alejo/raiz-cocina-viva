import Image from "next/image";
import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { testimonios } from "@/content/testimonios";
import { whatsappLink } from "@/lib/whatsapp";
import { DragTrack } from "../ui/DragTrack";
import { ArrowIcon } from "../ui/Icons";
import Link from "next/link";

export async function Join() {
  const { locale, t } = await getT();
  const j = t.join;
  return (
    <>
      <section aria-labelledby="testimonios-title" className="bg-crema px-gutter py-24 lg:py-36">
        <h2 id="testimonios-title" className="text-h2 text-selva" data-reveal>
          {j.testimonials}
        </h2>
        <div className="mt-14 lg:mt-20">
          <DragTrack labels={{ previous: t.a11y.previous, next: t.a11y.next, drag: t.plans.drag, region: j.testimonials }}>
        <ul className="testimonials flex items-start gap-8 lg:gap-12" data-testimonials>
          {testimonios.map((x, i) => (
            <li key={x.autor} className={`testimonial relative w-[min(80vw,400px)] shrink-0 select-none lg:w-[36vw] lg:max-w-[540px] ${i === 1 ? "lg:mt-24" : ""}`} data-reveal>
              <div className="relative aspect-square w-[72%] overflow-hidden rounded-full bg-papel">
                <Image src={x.imagen} alt="" fill sizes="(min-width: 1024px) 26vw, 70vw" className="pointer-events-none object-cover" draggable={false} />
              </div>
              <figure className="relative -mt-16 ml-[18%] rounded-[1.75rem] bg-papel p-6 lg:p-7">
                <blockquote className="font-display text-[1.35rem] font-semibold leading-snug text-selva">“{x.cita[locale]}”</blockquote>
                <figcaption className="mt-4 text-tinta-suave">
                  <span className="font-semibold text-tinta">{x.autor}</span> · {x.detalle[locale]}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
          </DragTrack>
        </div>
      </section>
      <section aria-labelledby="join-title" className="join-band bg-lulo px-gutter py-20 text-selva lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <h2 id="join-title" className="text-h3 font-bold">
              {j.title}
            </h2>
            <p className="mt-4 max-w-[38ch] text-lead">{j.lead}</p>
            <Link href={href(locale, "builder")} className="mt-6 inline-flex min-h-12 items-center gap-2 font-semibold underline decoration-2 underline-offset-4">
              {j.build} <ArrowIcon className="size-5" />
            </Link>
          </div>
          <a
            href={whatsappLink(j.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="join-word group flex items-center justify-end gap-[0.12em] font-display text-[clamp(5rem,2rem+15vw,17rem)] font-extrabold leading-[0.8] tracking-[-0.05em] lg:col-span-7"
            data-join-word
          >
            <span>{j.word}</span>
            <span aria-hidden="true" className="join-dot grid size-[0.62em] shrink-0 place-items-center rounded-full bg-selva text-lulo">
              <ArrowIcon className="size-[0.4em]" />
            </span>
            <span className="sr-only">
              {j.cta} {t.a11y.newTab}
            </span>
          </a>
        </div>
      </section>
    </>
  );
}
