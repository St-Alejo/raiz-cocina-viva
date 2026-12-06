"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, setupGsap } from "@/lib/gsap";

/**
 * Tramo de la secuencia: llega a `to` (0–1 del total de fotogramas) entre los tiempos `from` y `until`
 * de una línea de 10 unidades. Lo que queda entre tramos son pausas de lectura.
 */
export type SeqSegment = { to: number; from: number; until: number };

type Props = {
  /** Carpeta en /public/seq: `/seq/<name>/{l,p}/0001.webp`, `manifest.json`, `poster.webp`. */
  name: string;
  /**
   * Póster (primer fotograma): se ve antes de cargar. `final` es la imagen quieta para cuando no hay
   * movimiento (sin JavaScript, reduced-motion o si falla la carga). `p` = versión vertical.
   */
  poster: { src: string; srcP?: string; final?: string; finalP?: string; alt: string; priority?: boolean };
  /** Usa siempre los fotogramas horizontales (por ejemplo, si el encuadre ya se hace con --fit-*). */
  landscapeOnly?: boolean;
  /** Recorrido de scroll de la secuencia, en vh (además de la pantalla fija). */
  length: number;
  segments?: SeqSegment[];
  /** La sección siguiente sube por encima mientras esta se desvanece y baja 30 px. */
  curtain?: boolean;
  id?: string;
  className?: string;
  stickyClassName?: string;
  labelledBy?: string;
  /**
   * Capas sobre el canvas. `data-seq-in="t"` entra (opacidad + y) en el tiempo t; `data-seq-out="t"`
   * sale. `data-seq-y` cambia el desplazamiento de entrada (px). Sin JS todo se ve quieto.
   */
  children?: ReactNode;
};

type Manifest = { frames: number; ext: string; pad: number };

const T = 10;
const linear: SeqSegment[] = [{ to: 1, from: 0, until: T }];

function readManifest(m: Record<string, unknown>, orient: "l" | "p"): Manifest {
  const side = (m[orient] ?? {}) as Record<string, unknown>;
  const pick = (...vals: unknown[]) => vals.find((v) => typeof v === "number" && v > 0) as number | undefined;
  const frames = pick(side.frames, side.count, m.frames, m.count, m.total, m.length) ?? 0;
  const ext = (typeof m.ext === "string" ? m.ext : typeof m.format === "string" ? m.format : "webp").replace(/^\./, "");
  const pad = pick(m.pad, m.digits) ?? 4;
  return { frames, ext, pad };
}

export function ScrollSequence({ name, poster, landscapeOnly, length, segments = linear, curtain, id, className = "", stickyClassName = "", labelledBy, children }: Props) {
  const outer = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = outer.current;
    const stage = sticky.current;
    const cv = canvas.current;
    if (!el || !stage || !cv || prefersReducedMotion()) return;
    setupGsap();
    el.setAttribute("data-seq-wait", "");
    let alive = true;
    const ctx2d = cv.getContext("2d", { alpha: false });
    const orient: "l" | "p" = !landscapeOnly && window.innerHeight > window.innerWidth ? "p" : "l";
    // Encuadre opcional desde CSS (--fit-h: alto del fotograma en fracción del escenario; --fit-x/--fit-y:
    // centro). Sin variables, ajuste tipo cover. El póster usa las mismas variables, así no salta.
    let fit: { h: number; x: number; y: number } | null = null;
    let bg = "#000";
    const frames: (HTMLImageElement | undefined)[] = [];
    let total = 0;
    let current = 0;
    let drawn = -1;
    let drawnSrc: HTMLImageElement | undefined;
    let io: IntersectionObserver | undefined;
    let gctx: gsap.Context | undefined;
    let ext = "webp";
    let pad = 4;
    const waitEvents = ["scroll", "wheel", "pointerdown", "touchstart", "keydown"] as const;
    let interacted = window.scrollY > 0;
    let stopWaiting = () => {};

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(stage.clientWidth * dpr);
      const h = Math.round(stage.clientHeight * dpr);
      const cs = getComputedStyle(stage);
      const fh = parseFloat(cs.getPropertyValue("--fit-h"));
      const next = fh > 0 ? { h: fh, x: parseFloat(cs.getPropertyValue("--fit-x")) || 0.5, y: parseFloat(cs.getPropertyValue("--fit-y")) || 0.5 } : null;
      bg = cs.backgroundColor || bg;
      const changed = JSON.stringify(next) !== JSON.stringify(fit);
      fit = next;
      if (changed || cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        drawn = -1;
        draw();
      }
    };

    // El fotograma pedido o, si aún no llegó, el más cercano ya cargado.
    const nearest = (i: number) => {
      for (let d = 0; d < total; d++) {
        const a = frames[i - d];
        if (a) return a;
        const b = frames[i + d];
        if (b) return b;
      }
      return undefined;
    };

    function draw() {
      if (!ctx2d || !total) return;
      const img = nearest(current);
      if (!img || (drawn === current && drawnSrc === img)) return;
      const cw = cv!.width;
      const ch = cv!.height;
      if (fit) {
        const h = ch * fit.h;
        const w = (h * img.naturalWidth) / img.naturalHeight;
        ctx2d.fillStyle = bg;
        ctx2d.fillRect(0, 0, cw, ch);
        ctx2d.drawImage(img, cw * fit.x - w / 2, ch * fit.y - h / 2, w, h);
      } else {
        const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
        const w = img.naturalWidth * s;
        const h = img.naturalHeight * s;
        ctx2d.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      }
      drawn = current;
      drawnSrc = img;
      if (!el!.hasAttribute("data-seq-live")) el!.setAttribute("data-seq-live", "");
    }

    const url = (i: number) => `/seq/${name}/${orient}/${String(i + 1).padStart(pad, "0")}.${ext}`;

    // Carga progresiva: 1 de cada 8, luego 1 de cada 4, luego todos; 6 a la vez.
    const queue: number[] = [];
    let active = 0;
    const pump = () => {
      while (alive && active < 6 && queue.length) {
        const i = queue.shift()!;
        if (frames[i]) continue;
        active++;
        const img = new window.Image();
        img.decoding = "async";
        img.src = url(i);
        img
          .decode()
          .then(() => {
            if (!alive) return;
            frames[i] = img;
            if (Math.abs(i - current) < 8 || drawn < 0) draw();
          })
          .catch(() => {})
          .finally(() => {
            active--;
            pump();
          });
      }
    };
    const loadAll = () => {
      queue.push(0);
      for (const step of [8, 4, 1]) for (let i = 0; i < total; i += step) queue.push(i);
      queue.push(total - 1);
      pump();
    };

    const build = () => {
      gctx = gsap.context(() => {
        const state = { f: 0 };
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${Math.max(1, el.offsetHeight - window.innerHeight * (curtain ? 2 : 1))}`,
            scrub: 1.05,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            const i = Math.min(total - 1, Math.max(0, Math.round(state.f)));
            if (i !== current) {
              current = i;
              el.dataset.seqFrame = String(i);
              draw();
            }
          },
        });
        tl.set({}, {}, T);
        for (const s of segments) tl.to(state, { f: s.to * (total - 1), duration: s.until - s.from }, s.from);
        stage.querySelectorAll<HTMLElement>("[data-seq-in]").forEach((n) => {
          const y = Number(n.dataset.seqY ?? 40);
          tl.fromTo(n, { opacity: 0, y }, { opacity: 1, y: 0, duration: Number(n.dataset.seqDur ?? 0.6), ease: "power2.out" }, Number(n.dataset.seqIn));
        });
        stage.querySelectorAll<HTMLElement>("[data-seq-out]").forEach((n) => {
          tl.to(n, { opacity: 0, y: -30, duration: 0.5, ease: "power1.in" }, Number(n.dataset.seqOut));
        });
        if (curtain) {
          // Al final: lo fijo se desvanece y baja 30 px mientras la sección siguiente sube encima.
          gsap.to(stage.querySelectorAll("[data-seq-fade]"), {
            opacity: 0,
            y: 30,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: () => `top+=${el.offsetHeight - window.innerHeight * 2} top`,
              end: () => `+=${window.innerHeight}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }
      }, el);
      el.setAttribute("data-seq-ready", "");
      ScrollTrigger.refresh();
    };

    const ro = new ResizeObserver(size);
    // Nada se monta ni se pide hasta que la sección está cerca y la persona ya interactuó (scroll, toque
    // o tecla): el póster cubre la vista (las etiquetas siguen ocultas por CSS hasta data-seq-ready) y la
    // carga de la página no compite con la línea de tiempo ni con decenas de fotogramas.
    let near = false;
    let started = false;
    let ready = false;
    let loading = false;
    const go = () => {
      if (!near || !interacted) return;
      if (!started) {
        started = true;
        start();
      }
      if (ready && !loading) {
        loading = true;
        io?.disconnect();
        stopWaiting();
        loadAll();
      }
    };
    const onInteract = () => {
      interacted = true;
      go();
    };
    const start = () =>
      fetch(`/seq/${name}/manifest.json`)
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((m) => {
          if (!alive) return;
          ({ frames: total, ext, pad } = readManifest(m, orient));
          if (!total) throw new Error("manifest sin fotogramas");
          el.dataset.seqFrames = String(total);
          el.dataset.seqFrame = "0";
          ro.observe(stage);
          size();
          build();
          ready = true;
          go();
        })
        .catch(() => {
          // Sin secuencia: queda el póster y las capas visibles.
          el.setAttribute("data-seq-static", "");
        });
    waitEvents.forEach((e) => window.addEventListener(e, onInteract, { passive: true }));
    stopWaiting = () => waitEvents.forEach((e) => window.removeEventListener(e, onInteract));
    io = new IntersectionObserver(
      (entries) => {
        near = entries.some((e) => e.isIntersecting);
        go();
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(el);

    return () => {
      alive = false;
      stopWaiting();
      queue.length = 0;
      io?.disconnect();
      ro.disconnect();
      gctx?.revert();
      el.removeAttribute("data-seq-wait");
      el.removeAttribute("data-seq-ready");
      el.removeAttribute("data-seq-live");
    };
  }, [name, segments, curtain, landscapeOnly]);

  return (
    <section
      ref={outer}
      id={id}
      aria-labelledby={labelledBy}
      className={`seq relative ${curtain ? "seq-curtain" : ""} ${className}`}
      style={{ ["--seq-length" as string]: `${length + (curtain ? 100 : 0)}svh` }}
      data-seq={name}
    >
      <div ref={sticky} className={`seq-sticky ${stickyClassName}`}>
        <picture className={poster.final ? "seq-poster seq-poster-motion" : "seq-poster"}>
          {poster.srcP && <source media="(orientation: portrait)" srcSet={poster.srcP} />}
          <img src={poster.src} alt={poster.final ? "" : poster.alt} fetchPriority={poster.priority ? "high" : undefined} loading={poster.priority ? "eager" : "lazy"} decoding="async" />
        </picture>
        {poster.final && (
          <picture className="seq-poster seq-poster-still">
            {poster.finalP && <source media="(orientation: portrait)" srcSet={poster.finalP} />}
            <img src={poster.final} alt={poster.alt} loading="lazy" decoding="async" />
          </picture>
        )}
        <canvas ref={canvas} className="seq-canvas" aria-hidden="true" />
        {children}
      </div>
    </section>
  );
}
