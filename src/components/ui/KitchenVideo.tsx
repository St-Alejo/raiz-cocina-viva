"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, setupGsap } from "@/lib/gsap";

type Props = { poster: string; mp4: string; webm: string; label: string; labels: { play: string; pause: string } };

/**
 * Vídeo de la olla en un círculo. Se carga solo al acercarse (IntersectionObserver), se reproduce mudo y
 * en bucle mientras está a la vista y siempre tiene un botón de pausa. En escritorio, el círculo crece
 * con el scroll desde un disco pequeño hasta su tamaño completo (scrub).
 */
export function KitchenVideo({ poster, mp4, webm, label, labels }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  // Carga perezosa y reproducción solo a la vista.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          near.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    near.observe(el);
    const seen = new IntersectionObserver(
      ([e]) => {
        const v = video.current;
        if (!v) return;
        if (e.isIntersecting && !userPaused.current && !prefersReducedMotion()) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    seen.observe(el);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
  }, []);

  // Crecimiento con scroll (solo escritorio y sin reduced-motion).
  useEffect(() => {
    setupGsap();
    const el = wrap.current;
    if (!el || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        el,
        { scale: 0.42, rotation: -8 },
        { scale: 1, rotation: 0, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "center 55%", scrub: 1 } },
      );
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    // Si el vídeo cambia la altura de nada, mantener ScrollTrigger al día.
    if (load) ScrollTrigger.refresh();
  }, [load]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <div ref={wrap} className="kitchen-media relative aspect-square w-full max-w-[560px] overflow-hidden rounded-full bg-selva will-change-transform" data-kitchen-media>
      <video
        ref={video}
        className="absolute inset-0 size-full object-cover"
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        data-kitchen-video
      >
        {load && <source src={webm} type="video/webm" />}
        {load && <source src={mp4} type="video/mp4" />}
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? labels.pause : labels.play}
        aria-pressed={!playing}
        data-kitchen-toggle
        className="absolute bottom-[12%] left-1/2 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-crema text-selva"
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
            <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            <path d="M8 5.5v13l10-6.5z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}
