import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore.js';
import { ZOMBIE_TYPES } from './zombieTypes.js';

const MATERIALS = {
  normal: '#68765a',
  fast: '#8a7658',
  heavy: '#4e5a4b',
  special: '#68704b',
};

export default function Zombie({ zombie, poseRef, mode }) {
  const root = useRef();
  const arms = useRef();
  const legs = useRef();
  const nextAttackAt = useRef(0);
  const type = ZOMBIE_TYPES[zombie.type];
  const scale = type.scale;

  useFrame(({ clock }, delta) => {
    if (!root.current || mode !== 'playing') return;
    const position = root.current.position;
    const player = poseRef.current.position;
    const dx = player.x - position.x;
    const dz = player.z - position.z;
    const distance = Math.hypot(dx, dz);
    const time = clock.elapsedTime;
    const dt = Math.min(delta, 0.05);

    root.current.rotation.y = Math.atan2(dx, dz);
    if (distance > 1.4) {
      position.x += (dx / distance) * type.speed * dt;
      position.z += (dz / distance) * type.speed * dt;
    } else if (time >= nextAttackAt.current) {
      useGameStore.getState().damagePlayer(type.damage);
      nextAttackAt.current = time + (zombie.type === 'fast' ? 0.9 : 1.3);
    }

    if (arms.current) {
      arms.current.rotation.x = Math.sin(time * (zombie.type === 'fast' ? 6 : 3.5)) * 0.09;
    }
    if (legs.current) {
      legs.current.rotation.x = distance > 1.4
        ? Math.sin(time * (zombie.type === 'fast' ? 8 : 4.5)) * 0.28
        : 0;
    }
    position.y = 0.025 + Math.abs(Math.sin(time * 2.3)) * 0.025;
  });

  const skin = MATERIALS[zombie.type];
  const clothing = zombie.type === 'special' ? '#382f29' : '#33392f';

  return (
    <group ref={root} position={[zombie.x, 0, zombie.z]} scale={scale}>
      <mesh
        position={[0, 1.64, 0]}
        userData={{ zombieId: zombie.id, hitZone: 'head' }}
        castShadow
      >
        <sphereGeometry args={[0.26, 12, 10]} />
        <meshStandardMaterial color={skin} roughness={0.95} />
      </mesh>
      <mesh position={[0, 1.28, 0.03]} castShadow>
        <boxGeometry args={[0.16, 0.13, 0.15]} />
        <meshStandardMaterial color="#282923" roughness={0.9} />
      </mesh>
      <mesh
        position={[0, 1.05, 0]}
        userData={{ zombieId: zombie.id, hitZone: 'body' }}
        castShadow
      >
        <capsuleGeometry args={[0.34, 0.53, 4, 8]} />
        <meshStandardMaterial color={clothing} roughness={0.95} />
      </mesh>
      <group ref={arms} position={[0, 1.39, 0]}>
        {[-0.39, 0.39].map((x) => (
          <mesh key={x} position={[x, -0.15, 0.1]} rotation={[-0.55, 0, x < 0 ? 0.12 : -0.12]} castShadow>
            <capsuleGeometry args={[0.13, 0.46, 4, 7]} />
            <meshStandardMaterial color={skin} roughness={0.96} />
          </mesh>
        ))}
      </group>
      <group ref={legs} position={[0, 0.4, 0]}>
        {[-0.2, 0.2].map((x) => (
          <mesh
            key={x}
            position={[x, 0, 0]}
            userData={{ zombieId: zombie.id, hitZone: 'leg' }}
            castShadow
          >
            <capsuleGeometry args={[0.14, 0.47, 4, 7]} />
            <meshStandardMaterial color={clothing} roughness={0.96} />
          </mesh>
        ))}
      </group>
      {zombie.type === 'special' && (
        <mesh position={[0, 2.02, 0]} castShadow>
          <icosahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#d5a647" emissive="#9f5a1f" emissiveIntensity={0.45} />
        </mesh>
      )}
    </group>
  );
}
