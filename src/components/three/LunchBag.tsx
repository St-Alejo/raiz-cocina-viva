"use client";

import { ContactShadows, useAnimations, useGLTF } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SceneProps } from "./Lazy3D";

const URL = "/models/lonchera.glb";

/**
 * La lonchera gira 360° con el scroll de la sección (primer 60 %) y luego, de frente, se abre (clip «abrir»:
 * la tapa gira y los envases suben). El tiempo del clip va ligado al scroll con mixer.setTime.
 */
function Bag({ onReady }: SceneProps) {
  const { scene, animations } = useGLTF(URL);
  const root = useRef<THREE.Group>(null);
  const { mixer, actions } = useAnimations(animations, root);
  const invalidate = useThree((s) => s.invalidate);
  const gl = useThree((s) => s.gl);
  const ready = useRef(onReady);

  useEffect(() => {
    const all = Object.values(actions).filter(Boolean) as THREE.AnimationAction[];
    all.forEach((a) => {
      a.reset().play();
      a.paused = true;
      a.clampWhenFinished = true;
      a.setLoop(THREE.LoopOnce, 1);
    });
    const duration = Math.max(...animations.map((c) => c.duration), 0.01);
    const set = (p: number) => {
      const g = root.current;
      // Gira una vuelta en el primer 60 % y se abre ya de frente.
      if (g) g.rotation.y = -0.5 + Math.min(p / 0.55, 1) * Math.PI * 2;
      const open = THREE.MathUtils.clamp((p - 0.55) / 0.4, 0, 1);
      all.forEach((a) => (a.time = open * duration));
      mixer.update(0);
      invalidate();
    };
    set(0);
    const section = gl.domElement.closest("section");
    const st = section
      ? ScrollTrigger.create({ trigger: section, start: "top 75%", end: "center 35%", scrub: 1, onUpdate: (self) => set(self.progress) })
      : null;
    ready.current();
    return () => {
      st?.kill();
    };
  }, [actions, animations, mixer, invalidate, gl]);

  return (
    <group ref={root} position={[0, -0.75, 0]} scale={1.05}>
      <primitive object={scene} />
    </group>
  );
}

export default function LunchBag(props: SceneProps) {
  return (
    <div className="three-canvas absolute inset-0">
      <Canvas flat frameloop="demand" dpr={props.lite ? [1, 1.5] : [1, 1.75]} camera={{ position: [3.4, 1.9, 5.2], fov: 32 }} gl={{ antialias: true, alpha: true }} onCreated={({ camera }) => camera.lookAt(0, 0.25, 0)}>
        <hemisphereLight args={["#FFF8EC", "#10241A", 1.1]} />
        <directionalLight position={[3, 5, 4]} intensity={1.9} />
        <Suspense fallback={null}>
          <Bag {...props} />
        </Suspense>
        <ContactShadows position={[0, -0.76, 0]} opacity={0.35} scale={4} blur={2.6} far={1.5} frames={1} />
      </Canvas>
    </div>
  );
}

useGLTF.preload(URL);
