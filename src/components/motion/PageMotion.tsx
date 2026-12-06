"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, motion, prefersReducedMotion, ScrollTrigger, setupGsap, SplitText } from "@/lib/gsap";

let lastPath: string | null = null;

/** Reveals, cabecera, indicador de etapas y héroe. Se rehace en cada cambio de ruta. */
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

      // Indicador de etapas
      const sections = visible<HTMLElement>("[data-stage]");
      const dots = visible<HTMLElement>("[data-stage-link]");
      const dotsNav = visible<HTMLElement>("[data-stage-dots]")[0] ?? document.querySelector<HTMLElement>("[data-stage-dots]");
      sections.forEach((section) => {
        const i = Number(section.dataset.stage);
        ScrollTrigger.create({
          trigger: section,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => {
            if (!self.isActive) return;
            dots.forEach((d) => d.removeAttribute("aria-current"));
            dots[i]?.setAttribute("aria-current", "step");
            dotsNav?.setAttribute("data-stage-theme", section.dataset.theme === "dark" ? "dark" : "light");
            window.__raiz = { ...window.__raiz, stage: i };
          },
        });
      });
      const join = visible<HTMLElement>("#join-title")[0]?.closest("section");
      if (dotsNav && join) {
        ScrollTrigger.create({
          trigger: join,
          start: "top 70%",
          onToggle: (self) => gsap.to(dotsNav, { autoAlpha: self.isActive || self.progress > 0 ? 0 : 1, duration: 0.3 }),
          end: "max",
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

      // Manifiesto: se enciende palabra por palabra con el scroll.
      visible<HTMLElement>("[data-manifesto]").forEach((el) => {
        const split = SplitText.create(el, { type: "words", wordsClass: "manifesto-word", aria: "none" });
        gsap.fromTo(
          split.words,
          { opacity: 0.16 },
          { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 } },
        );
      });

      // Reveals: opacidad + desplazamiento corto; se deshacen al volver arriba. Solo opacity (no
      // visibility) para que lo aún no revelado siga en el árbol de accesibilidad.
      visible<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal;
        const trigger = { trigger: el, start: "top 86%", toggleActions: "play none none reverse" };
        if (kind === "lines") {
          const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "reveal-line", aria: "none" });
          gsap.from(split.lines, { yPercent: 100, duration: motion.reveal, stagger: motion.stagger, ease: "raiz", scrollTrigger: trigger });
        } else if (kind === "stagger") {
          gsap.from(el.children, { y: 32, opacity: 0, duration: motion.reveal, stagger: 0.08, ease: "raiz", scrollTrigger: trigger });
        } else {
          gsap.from(el, { y: 28, opacity: 0, duration: motion.reveal, ease: "raiz", scrollTrigger: trigger });
        }
      });

      // Héroe: titular por líneas al cargar; en escritorio se fija y se desvanece bajo la sección siguiente.
      const hero = visible<HTMLElement>(".hero")[0];
      if (hero) {
        const title = hero.querySelector<HTMLElement>(".hero-title");
        if (title && !html.classList.contains("intro")) {
          const split = SplitText.create(title, { type: "lines", mask: "lines", aria: "none" });
          gsap.from(split.lines, { yPercent: 100, duration: motion.reveal, stagger: motion.stagger, ease: "raiz", delay: 0.05 });
        }
        gsap.from(hero.querySelectorAll(".hero-chip"), { scale: 0.6, autoAlpha: 0, duration: 0.7, stagger: 0.12, delay: 0.5, ease: "back.out(1.6)" });
        const mm = gsap.matchMedia();
        mm.add("(min-width: 1024px)", () => {
          ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top", pin: true, pinSpacing: false });
          gsap.to(hero.querySelector(".hero-grid"), {
            y: 30,
            autoAlpha: 0.15,
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
          });
        });
      }

      // Footer: la marca sube por máscara
      const mark = visible(".footer-letter");
      if (mark.length) {
        gsap.from(mark, { yPercent: 100, duration: motion.reveal, stagger: 0.07, ease: "raiz", scrollTrigger: { trigger: "[data-footer-mark]", start: "top 92%", toggleActions: "play none none reverse" } });
      }
    });

    // Las imágenes cambian alturas: refrescar al terminar de cargar.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 600);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      offs.forEach((off) => off());
      ctx.revert();
      if (header) gsap.set(header, { clearProps: "transform" });
    };
  }, [pathname]);
}

/** Intro de marca: telón parcial sobre el disco del héroe, solo en la primera visita de la sesión. */
function useIntro(pathname: string) {
  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro")) return;
    setupGsap();
    const curtain = document.querySelector<HTMLElement>("[data-intro]");
    const finish = () => {
      html.classList.remove("intro");
      try {
        sessionStorage.setItem("raiz-intro", "1");
      } catch {}
      window.__raiz = { ...window.__raiz, intro: "done" };
    };
    if (!curtain) return finish();
    const path = curtain.querySelectorAll<SVGPathElement>("path");
    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(path, { strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.inOut", stagger: 0.08 })
      .to(curtain.querySelector("svg"), { scale: 0.8, autoAlpha: 0, duration: 0.25 }, ">-0.05")
      .to(curtain, { scale: 0, duration: 0.6, ease: "telon" }, "<");
    return () => {
      tl.kill();
      finish();
    };
    // Solo en la carga inicial
  }, []);
  void pathname;
}


/**
 * Movimiento de la página. Vive dentro de cada página (no en el layout) para que sus efectos
 * corran después de hidratar el contenido: GSAP crea pin-spacers y atributos que no deben
 * existir mientras React compara el HTML del servidor.
 */
export function PageMotion() {
  const pathname = usePathname();
  useIntro(pathname);
  usePageMotion(pathname);
  return null;
}
