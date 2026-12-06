"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { type Capability, getCapability } from "./capability";

const scenes = {
  bowl: dynamic(() => import("./HeroBowl"), { ssr: false }),
  city: dynamic(() => import("./CityMap"), { ssr: false }),
  lunch: dynamic(() => import("./LunchBag"), { ssr: false }),
};

export type SceneName = keyof typeof scenes;

/**
 * En equipos modestos (lite) three espera a la primera interacción: así no compite con la carga
 * inicial ni bloquea el hilo mientras la persona solo mira el héroe.
 */
let interacted: Promise<void> | null = null;
function firstInteraction(): Promise<void> {
  interacted ??= new Promise((resolve) => {
    const events = [
      "pointerdown",
      "touchstart",
      "keydown",
      "wheel",
      "scroll",
    ] as const;
    const done = () => {
      events.forEach((e) => window.removeEventListener(e, done));
      resolve();
    };
    events.forEach((e) =>
      window.addEventListener(e, done, { once: true, passive: true }),
    );
  });
  return interacted;
}

/**
 * Monta una escena 3D encima de su respaldo (imagen o SVG que ya está en el HTML). three solo se
 * descarga si el dispositivo puede (capability ≠ static) y cuando la sección está a ≤ 150 vh.
 * Al estar lista marca el contenedor con data-3d="ready" y el CSS funde el respaldo.
 */
export function Lazy3D({
  scene,
  className = "",
}: {
  scene: SceneName;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [cap, setCap] = useState<Capability>("static");
  const [near, setNear] = useState(false);

  useEffect(() => {
    const c = getCapability();
    if (c === "static") return;
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        // Tras el primer pintado y en un momento libre.
        const start = () => {
          setCap(c);
          setNear(true);
        };
        const idle = () => {
          if ("requestIdleCallback" in window)
            window.requestIdleCallback(start, { timeout: 1200 });
          else setTimeout(start, 200);
        };
        if (c === "lite") void firstInteraction().then(idle);
        else idle();
      },
      { rootMargin: "150% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Scene = scenes[scene];
  return (
    <div
      ref={host}
      className={`three-host pointer-events-none absolute inset-0 ${className}`}
      data-3d-host={scene}
      aria-hidden="true"
    >
      {near && (
        <Scene
          lite={cap === "lite"}
          onReady={() => {
            host.current?.parentElement?.setAttribute("data-3d", "ready");
          }}
        />
      )}
    </div>
  );
}

export type SceneProps = { lite: boolean; onReady: () => void };
