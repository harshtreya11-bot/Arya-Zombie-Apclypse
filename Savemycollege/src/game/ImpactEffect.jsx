import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore.js';

export default function ImpactEffect() {
  const effect = useRef();
  const light = useRef();
  const lastHitAt = useGameStore((state) => state.lastHitAt);
  const impact = useGameStore((state) => state.lastImpact);

  useFrame(() => {
    if (!effect.current) return;
    const age = performance.now() - lastHitAt;
    const active = age >= 0 && age < 180;
    effect.current.visible = active;
    effect.current.scale.setScalar(0.35 + Math.min(age / 180, 1) * 0.9);
    if (light.current) light.current.intensity = active ? (1 - age / 180) * 2 : 0;
  });

  return (
    <group ref={effect} position={impact} visible={false}>
      <mesh>
        <icosahedronGeometry args={[0.13, 0]} />
        <meshBasicMaterial color="#f6d17d" />
      </mesh>
      <pointLight ref={light} color="#ffd27b" intensity={0} distance={2.4} />
    </group>
  );
}
