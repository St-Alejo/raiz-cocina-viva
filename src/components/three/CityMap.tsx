"use client";

import { Line, useGLTF } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SceneProps } from "./Lazy3D";

const URL = "/models/ciudad.glb";
/** Mismo orden que las tarjetas del DOM (content/barrios.ts). */
const ZONAS = ["poblado", "laureles", "envigado", "belen-sabaneta"] as const;
const LIMA = new THREE.Color("#D4E445");
const CREMA = new THREE.Color("#F6F0E2");
const SEG = 48;

type Line2Like = THREE.Object3D & { geometry: THREE.BufferGeometry & { instanceCount: number } };

function City({ lite, onReady }: SceneProps) {
  const { scene } = useGLTF(URL);
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  const gl = useThree((s) => s.gl);
  const line = useRef<Line2Like>(null);
  const ready = useRef(onReady);
  const current = useRef(-1);

  const { zonas, cocina, moto } = useMemo(() => {
    const z = ZONAS.map((id) => {
      const node = scene.getObjectByName(`zona-${id}`)!;
      const mesh = node.children[0] as THREE.Mesh;
      const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
      mesh.material = mat;
      mat.color.copy(CREMA);
      return { id, node, mat, pos: node.getWorldPosition(new THREE.Vector3()) };
    });
    return { zonas: z, cocina: scene.getObjectByName("cocina")!.getWorldPosition(new THREE.Vector3()), moto: scene.getObjectByName("moto")! };
  }, [scene]);

  const curves = useMemo(
    () =>
      zonas.map((z) => {
        const mid = cocina.clone().lerp(z.pos, 0.5).setY(0.9);
        return new THREE.QuadraticBezierCurve3(cocina.clone().setY(0.4), mid, z.pos.clone().setY(0.35));
      }),
    [zonas, cocina],
  );
  const initialPoints = useMemo(() => curves[0].getPoints(SEG), [curves]);

  useEffect(() => {
    const host = gl.domElement.closest("section");
    const cards = host ? Array.from(host.querySelectorAll<HTMLElement>("[data-zone-card]")) : [];
    const cam = { x: 0, y: 9.5, z: 7.5, tx: 0, ty: 0, tz: 0.8 };
    const route = { p: 0 };
    const apply = () => {
      camera.position.set(cam.x, cam.y, cam.z);
      camera.lookAt(cam.tx, cam.ty, cam.tz);
      invalidate();
    };
    apply();

    const go = (i: number) => {
      if (i === current.current) return;
      current.current = i;
      cards.forEach((c, k) => c.toggleAttribute("data-active", k === i));
      const z = zonas[i];
      const target = z ? { x: z.pos.x + 1.1, y: 3.6, z: z.pos.z + 3.4, tx: z.pos.x, ty: 0, tz: z.pos.z } : { x: 0, y: 9.5, z: 7.5, tx: 0, ty: 0, tz: 0.8 };
      gsap.to(cam, { ...target, duration: 1.3, ease: "power3.inOut", overwrite: true, onUpdate: apply });
      zonas.forEach((zz, k) => {
        const on = k === i;
        gsap.to(zz.node.scale, { y: on ? 1.7 : 1, duration: 0.8, ease: "back.out(1.6)", overwrite: true, onUpdate: invalidate });
        const to = on ? LIMA : CREMA;
        gsap.to(zz.mat.color, { r: to.r, g: to.g, b: to.b, duration: 0.6, overwrite: true, onUpdate: invalidate });
      });
      // Ruta lima desde la cocina y la moto recorriéndola.
      const l = line.current;
      if (z && l) {
        const pts = curves[i].getPoints(SEG).flatMap((p) => [p.x, p.y, p.z]);
        (l.geometry as unknown as { setPositions: (a: number[]) => void }).setPositions(pts);
      }
      gsap.fromTo(
        route,
        { p: 0 },
        {
          p: z ? 1 : 0,
          duration: z ? 1.4 : 0.01,
          delay: z ? 0.5 : 0,
          ease: "power2.inOut",
          overwrite: true,
          onUpdate: () => {
            if (l) l.geometry.instanceCount = Math.max(0, Math.floor(route.p * SEG));
            if (z) moto.position.copy(curves[i].getPoint(route.p)).setY(0);
            else moto.position.copy(cocina).add(new THREE.Vector3(0.3, -cocina.y, 0.1));
            invalidate();
          },
        },
      );
    };

    if (line.current) line.current.geometry.instanceCount = 0;
    // Scroll: vista general y luego las cuatro zonas, con mesetas (cada tramo ocupa el mismo espacio).
    const st = host
      ? ScrollTrigger.create({
          trigger: host,
          start: "top 55%",
          end: "bottom 60%",
          onUpdate: (self) => go(Math.min(ZONAS.length, Math.floor(self.progress * (ZONAS.length + 1))) - 1),
          onLeaveBack: () => go(-1),
        })
      : null;
    // Ratón y teclado: una tarjeta lleva la cámara a su zona.
    const handlers = cards.map((c, k) => {
      const h = () => go(k);
      c.addEventListener("pointerenter", h);
      c.addEventListener("focusin", h);
      return () => {
        c.removeEventListener("pointerenter", h);
        c.removeEventListener("focusin", h);
      };
    });
    ready.current();
    return () => {
      st?.kill();
      handlers.forEach((off) => off());
      cards.forEach((c) => c.removeAttribute("data-active"));
      gsap.killTweensOf([cam, route]);
    };
  }, [camera, invalidate, gl, zonas, curves, cocina, moto]);

  return (
    <>
      <primitive object={scene} />
      <Line ref={line as never} points={initialPoints} color="#D4E445" lineWidth={lite ? 4 : 5} />
    </>
  );
}

export default function CityMap(props: SceneProps) {
  return (
    <div className="three-canvas absolute inset-0">
      <Canvas flat frameloop="demand" dpr={props.lite ? [1, 1.5] : [1, 1.75]} camera={{ position: [0, 9.5, 7.5], fov: 38 }} gl={{ antialias: true, alpha: true }}>
        <hemisphereLight args={["#FFF8EC", "#10241A", 1.2]} />
        <directionalLight position={[-3, 6, 4]} intensity={1.6} />
        <Suspense fallback={null}>
          <City {...props} />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(URL);
