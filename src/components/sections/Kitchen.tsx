import { href } from "@/i18n/config";
import { getT } from "@/i18n/server";
import { CtaButton } from "../ui/CtaButton";
import { KitchenVideo } from "../ui/KitchenVideo";

export async function Kitchen() {
  const { locale, t } = await getT();
  const k = t.kitchen;
  return (
    <section id="cocina" data-stage="6" aria-labelledby="cocina-title" className="bg-papel px-gutter pb-24 lg:pb-36">
      <div className="kitchen-panel grid overflow-hidden rounded-[2.5rem] bg-selva-2 text-crema lg:grid-cols-12" data-theme="dark">
        <div className="flex flex-col justify-between gap-12 p-8 sm:p-12 lg:col-span-6 lg:p-16">
          <div>
            <h2 id="cocina-title" className="text-h2 text-crema" data-reveal>
              {k.title}
            </h2>
            <p className="mt-6 max-w-[42ch] text-lead text-niebla" data-reveal>
              {k.text}
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-4" data-reveal="stagger">
            {k.facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-[clamp(3rem,2rem+3vw,5rem)] font-extrabold leading-none text-lulo">{f.value}</dd>
                <dd className="mt-2 text-[0.9rem] font-semibold text-crema [overflow-wrap:anywhere] sm:text-base">{f.label}</dd>
              </div>
            ))}
          </dl>
          <CtaButton href={href(locale, "about")} className="self-start">
            {k.more}
          </CtaButton>
        </div>
        <div className="relative flex items-center justify-center p-8 sm:p-12 lg:col-span-6">
          <KitchenVideo
            poster="/img/cocina/hogao-poster.webp"
            mp4="/video/olla-hogao.mp4"
            webm="/video/olla-hogao.webm"
            label={k.videoLabel}
            labels={{ play: t.a11y.play, pause: t.a11y.pause }}
          />
        </div>
      </div>
    </section>
  );
}
