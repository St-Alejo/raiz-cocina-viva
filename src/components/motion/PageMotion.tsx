"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, motion, prefersReducedMotion, ScrollTrigger, setupGsap, SplitText } from "@/lib/gsap";

let lastPath: string | null = null;

/** Reveals, cabecera, héroe y escenas de scroll. Se rehace en cada cambio de ruta. */
function usePageMotion(pathname: string) {
  useEffect(() => {
    setupGsap();
    const reduced = prefersReducedMotion();
    const html = document.documentElement;
    window.__raiz = { ...(window.__raiz ?? {}), reduced, path: pathname };
    // Solo al cambiar de ruta (no en la carga inicial, ni con #ancla): Lenis conserva su
    // posición anterior aunque Next lleve la ventana arriba.
    if (lastPath !== null && lastPath !== pathname && !location.hash) {
      window.__lenis?.scrollTo(0, { immediate: true, force: true });
    }
    lastPath = pathname;

    const header = document.querySelector<HTMLElement>("[data-header]");
    // <Activity> mantiene montada (oculta) la ruta anterior: solo se anima lo visible.
    const visible = <T extends Element>(sel: string) => gsap.utils.toArray<T>(sel).filter((el) => el.getClientRects().length > 0);
    const offs: (() => void)[] = [];
    const ctx = gsap.context(() => {
      // Cabecera: se oculta al bajar y vuelve al subir; tono según la sección de debajo.
      if (header) {
        let shown = true;
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const y = self.scroll();
            const wantShow = self.direction < 0 || y < 120;
            if (wantShow !== shown && !html.hasAttribute("data-menu-open")) {
              shown = wantShow;
              gsap.to(header, { yPercent: shown ? 0 : -110, duration: reduced ? 0 : motion.ui, overwrite: true });
            }
          },
        });
      }

      // Cobertura: pasar o enfocar una fila ilumina su zona en el mapa (también sin movimiento).
      const rows = visible<HTMLElement>("[data-zone-row]");
      const zonesOf = (id: string | null) =>
        visible<SVGGElement>(".coverage-map [data-zone]").forEach((g) => {
          const on = !id || g.dataset.zone === id;
          gsap.to(g, { opacity: on ? 1 : 0.3, duration: reduced ? 0 : 0.35, overwrite: true });
          const line = g.querySelector("line");
          if (line && id && on && !reduced) gsap.fromTo(line, { strokeDashoffset: 24 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.out" });
        });
      rows.forEach((row) => {
        const on = () => {
          rows.forEach((r) => r.toggleAttribute("data-active", r === row));
          zonesOf(row.dataset.zoneRow ?? null);
        };
        const off = () => {
          row.removeAttribute("data-active");
          zonesOf(null);
        };
        const events: [string, () => void][] = [["pointerenter", on], ["focusin", on], ["pointerleave", off], ["focusout", off]];
        events.forEach(([e, h]) => row.addEventListener(e, h));
        offs.push(() => {
          events.forEach(([e, h]) => row.removeEventListener(e, h));
          row.removeAttribute("data-active");
        });
      });

      if (reduced) return;

      // Héroe: el titular entra al cargar; el bowl se llena con el scroll (ScrollSequence).
      const hero = visible<HTMLElement>(".hero")[0];
      if (hero) {
        gsap.fromTo(hero.querySelectorAll(".hero-line"), { yPercent: 35, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "raiz" });
        html.setAttribute("data-hero-ready", "");
      }
    });

    // El resto de escenas (todas por debajo del primer pantallazo) se crea con la primera interacción y en
    // tareas cortas: cada ScrollTrigger mide la página y, al cargar en móvil, eso bloqueaba el hilo.
    const jobs: (() => void)[] = [];
    if (!reduced) {
      // Manifiesto: se enciende palabra por palabra con el scroll.
      visible<HTMLElement>("[data-manifesto]").forEach((el) =>
        jobs.push(() => {
          const split = SplitText.create(el, { type: "words", wordsClass: "manifesto-word", aria: "none" });
          gsap.fromTo(
            split.words,
            { opacity: 0.16 },
            { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 } },
          );
        }),
      );
      // Reveals: opacidad + desplazamiento corto, una sola vez. Solo opacity (no visibility) para que lo
      // aún no revelado siga en el árbol de accesibilidad.
      visible<HTMLElement>("[data-reveal]").forEach((el) =>
        jobs.push(() => {
          const kind = el.dataset.reveal;
          const trigger = { trigger: el, start: "top 86%", once: true };
          if (kind === "lines") {
            const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "reveal-line", aria: "none" });
            gsap.from(split.lines, { yPercent: 100, duration: motion.reveal, stagger: motion.stagger, ease: "raiz", scrollTrigger: trigger });
          } else if (kind === "slide") {
            // Testimonios: llegan desde la derecha con frenada larga.
            gsap.from(el.children, { x: 300, opacity: 0, duration: 1.5, stagger: 0.1, ease: "power4.out", scrollTrigger: trigger });
          } else if (kind === "elastic") {
            // Cartas de planes: suben y encajan con rebote elástico.
            gsap.from(el, { y: 150, opacity: 0, duration: 1.2, ease: "elastic.out(1, 1)", scrollTrigger: trigger });
          } else if (kind === "stagger") {
            gsap.from(el.children, { y: 32, opacity: 0, duration: motion.reveal, stagger: 0.08, ease: "raiz", scrollTrigger: trigger });
          } else {
            gsap.from(el, { y: 28, opacity: 0, duration: motion.reveal, ease: "raiz", scrollTrigger: trigger });
          }
        }),
      );
      // Giro con el scroll mientras la sección cruza la pantalla (bowls, cabeceras).
      visible<HTMLElement>("[data-spin]").forEach((el) =>
        jobs.push(() => {
          const deg = Number(el.dataset.spin) || 30;
          gsap.fromTo(el, { rotation: -deg }, { rotation: deg, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
        }),
      );
      // Parallax vertical (en % de la altura propia).
      visible<HTMLElement>("[data-parallax]").forEach((el) =>
        jobs.push(() => {
          const n = Number(el.dataset.parallax) || 10;
          gsap.fromTo(el, { yPercent: n }, { yPercent: -n, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        }),
      );
      // Miniatura incrustada en el titular que crece hasta ocupar el ancho (solo en escritorio).
      visible<HTMLElement>("[data-flip-photo]").forEach((el) =>
        jobs.push(() => {
          const slot = el.querySelector<HTMLElement>("[data-flip-slot]");
          const target = el.querySelector<HTMLElement>("[data-flip-target]");
          const photo = el.querySelector<HTMLElement>("[data-flip-el]");
          if (!slot || !target || !photo) return;
          const mm = gsap.matchMedia();
          mm.add("(min-width: 1024px)", () => {
            const from = () => {
              const a = slot.getBoundingClientRect();
              const b = target.getBoundingClientRect();
              return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
            };
            const st = { trigger: target, start: "top 92%", end: "top 22%", scrub: 1, invalidateOnRefresh: true };
            gsap.fromTo(
              photo,
              { x: () => from().x, y: () => from().y, width: () => from().w, height: () => from().h, borderRadius: 12 },
              { x: 0, y: 0, width: () => target.offsetWidth, height: () => target.offsetHeight, borderRadius: 24, ease: "none", scrollTrigger: st },
            );
            const img = photo.querySelector("img");
            if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { ...st } });
          });
        }),
      );
      // Footer: la marca sube por máscara
      const mark = visible(".footer-letter");
      if (mark.length) {
        jobs.push(() => {
          gsap.from(mark, { yPercent: 100, duration: motion.reveal, stagger: 0.07, ease: "raiz", scrollTrigger: { trigger: "[data-footer-mark]", start: "top 92%", once: true } });
        });
      }
    }
    let timer = 0;
    const run = () => {
      const t0 = performance.now();
      while (jobs.length && performance.now() - t0 < 12) ctx.add(jobs.shift()!);
      if (jobs.length) timer = window.setTimeout(run, 0);
      else window.__raiz = { ...window.__raiz, motion: "ready" };
    };
    const starts = ["scroll", "wheel", "pointerdown", "touchstart", "keydown"] as const;
    const start = () => {
      starts.forEach((e) => window.removeEventListener(e, start));
      if (!timer) timer = window.setTimeout(run, 0);
    };
    if (window.scrollY > 0 || location.hash) start();
    else starts.forEach((e) => window.addEventListener(e, start, { passive: true }));
    return () => {
      starts.forEach((e) => window.removeEventListener(e, start));
      window.clearTimeout(timer);
      jobs.length = 0;
      offs.forEach((off) => off());
      ctx.revert();
      html.removeAttribute("data-hero-ready");
      if (header) gsap.set(header, { clearProps: "transform" });
    };
  }, [pathname]);
}

/**
 * Movimiento de la página. Vive dentro de cada página (no en el layout) para que sus efectos
 * corran después de hidratar el contenido: GSAP crea envoltorios y atributos que no deben
 * existir mientras React compara el HTML del servidor.
 */
export function PageMotion() {
  const pathname = usePathname();
  usePageMotion(pathname);
  return null;
}
