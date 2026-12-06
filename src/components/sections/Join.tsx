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
      <section aria-labelledby="testimonios-title" className="bg-noche px-gutter py-24 text-crema lg:py-36" data-theme="dark">
        <h2 id="testimonios-title" className="text-h2 text-papel" data-reveal>
          {j.testimonials}
        </h2>
        <div className="mt-14 lg:mt-20">
          <DragTrack labels={{ previous: t.a11y.previous, next: t.a11y.next, drag: t.plans.drag, region: j.testimonials }}>
        <ul className="testimonials flex items-start gap-8 lg:gap-12" data-testimonials data-reveal="slide">
          {testimonios.map((x, i) => (
            <li key={x.autor} className={`testimonial relative w-[min(80vw,400px)] shrink-0 select-none lg:w-[36vw] lg:max-w-[540px] ${i === 1 ? "lg:mt-24" : ""}`}>
              <div className="relative aspect-square w-[72%] overflow-hidden rounded-full bg-selva">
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
      <section aria-labelledby="join-title" className="join-band stage-dark relative overflow-hidden px-gutter py-24 text-crema lg:py-36" data-theme="dark">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute left-[44%] top-[2%] hidden w-[clamp(6rem,11vw,11rem)] lg:block" data-parallax="40">
            <Image src="/img/v2/ing-aguacate.webp" alt="" width={587} height={631} sizes="14vw" className="h-auto w-full rotate-[-18deg]" />
          </div>
          <div className="absolute right-[6%] top-[-4%] w-[clamp(6rem,12vw,11rem)]" data-parallax="70">
            <Image src="/img/v2/ing-limon.webp" alt="" width={383} height={380} sizes="12vw" className="h-auto w-full" />
          </div>
          <div className="absolute bottom-[-8%] left-[-3%] w-[clamp(8rem,15vw,14rem)]" data-parallax="30">
            <Image src="/img/v2/ing-maduros.webp" alt="" width={700} height={559} sizes="16vw" className="h-auto w-full rotate-[12deg]" />
          </div>
        </div>
        <div className="relative grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <h2 id="join-title" className="text-h2 text-papel">
              {j.title}
            </h2>
            <p className="mt-5 max-w-[38ch] text-lead text-crema/85">{j.lead}</p>
            <Link href={href(locale, "builder")} className="mt-6 inline-flex min-h-12 items-center gap-2 font-semibold text-papel underline decoration-lulo decoration-2 underline-offset-4">
              {j.build} <ArrowIcon className="size-5" />
            </Link>
          </div>
          <a
            href={whatsappLink(j.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="join-word group flex items-center justify-start gap-[0.12em] font-display text-[clamp(5rem,2rem+15vw,17rem)] font-extrabold leading-[0.8] tracking-[-0.05em] text-lulo lg:col-span-7 lg:justify-end"
            data-join-word
          >
            <span>{j.word}</span>
            <span aria-hidden="true" className="join-dot grid size-[0.62em] shrink-0 place-items-center rounded-full bg-lulo text-selva">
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
