"use client";

import { ContactShadows, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import type { SceneProps } from "./Lazy3D";
import { useVisible } from "./useVisible";

const URL = "/models/bowl.glb";
const INGREDIENTES = ["quinoa", "aguacate", "aguacate-piel", "aguacate-hueso", "lulo", "lulo-piel", "pollo", "pollo-marcas", "tomate", "hojas", "maiz", "mango", "cilantro"];

function Bowl({ lite, onReady }: SceneProps) {
  const { scene } = useGLTF(URL);
  const root = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const invalidate = useThree((s) => s.invalidate);
  const ready = useRef(onReady);
  const model = useMemo(() => scene.clone(true), [scene]);
  const nodes = useMemo(() => INGREDIENTES.map((n) => model.getObjectByName(n)).filter(Boolean) as THREE.Object3D[], [model]);

  // Caída y asentamiento escalonado (1,4 s).
  useEffect(() => {
    const bases = nodes.map((n) => n.position.y);
    nodes.forEach((n) => (n.position.y += 1.6));
    const tl = gsap.timeline({ onUpdate: invalidate, delay: 0.15 });
    nodes.forEach((n, i) => tl.to(n.position, { y: bases[i], duration: 0.9, ease: "bounce.out" }, i * 0.04));
    ready.current();
    return () => {
      tl.kill();
    };
  }, [nodes, invalidate]);

  useEffect(() => {
    if (lite) return;
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / innerHeight) * 2 - 1;
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [lite]);

  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const max = THREE.MathUtils.degToRad(6);
    // Inclinación amortiguada hacia el puntero (±6°); en táctil gira lento.
    const tx = lite ? 0 : pointer.current.y * max;
    const tz = lite ? 0 : -pointer.current.x * max;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tx, 4, dt);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, tz, 4, dt);
    g.rotation.y += dt * (lite ? 0.12 : 0.05);
    g.position.y = Math.sin(t * 0.8) * 0.025;
  });

  return (
    <group ref={root}>
      <primitive object={model} />
    </group>
  );
}

export default function HeroBowl(props: SceneProps) {
  const [ref, visible] = useVisible<HTMLDivElement>();
  return (
    <div ref={ref} className="three-canvas absolute inset-0">
      <Canvas
        flat
        frameloop={visible ? "always" : "never"}
        dpr={props.lite ? [1, 1.5] : [1, 1.75]}
        camera={{ position: [0, 3.9, 2.3], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera }) => camera.lookAt(0, 0.2, 0)}
      >
        <hemisphereLight args={["#FFF8EC", "#2E6B3C", 1.1]} />
        <directionalLight position={[2.5, 4, 1.5]} intensity={1.8} />
        <Suspense fallback={null}>
          <Bowl {...props} />
        </Suspense>
        <ContactShadows position={[0, -0.01, 0]} opacity={0.28} scale={3.2} blur={2.4} far={1.2} frames={1} />
      </Canvas>
    </div>
  );
}

useGLTF.preload(URL);
