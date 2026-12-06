import { getT } from "@/i18n/server";

const ids = ["fresco", "origen", "meta", "barrio", "plan", "bowl", "cocina", "mesa"];

/** Indicador lateral de etapas (≥ 1024 px): un punto por sección, el círculo como motivo. */
export async function StageDots() {
  const { t } = await getT();
  return (
    <nav aria-label={t.a11y.stages} className="stage-dots fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 lg:block" data-stage-dots>
      <ol className="flex flex-col items-end gap-2">
        {t.stages.map((label, i) => (
          <li key={ids[i]}>
            <a href={`#${ids[i]}`} className="stage-dot group flex min-h-7 items-center gap-3" data-stage-link={i}>
              <span className="stage-label rounded-full bg-selva px-3 py-1 text-[0.8rem] font-semibold text-crema">{label}</span>
              <span aria-hidden="true" className="stage-bullet size-3 rounded-full border-2" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
