import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import Signboard from './Signboard.jsx';

function GateLeaf({ side, progress }) {
  const panel = useRef();
  const bars = Array.from({ length: 10 }, (_, index) => -1.55 + index * 0.345);

  useFrame(() => {
    if (!panel.current) return;
    const target = side * (1.75 + progress.current * 3.5);
    panel.current.position.x += (target - panel.current.position.x) * 0.045;
  });

  return (
    <group ref={panel} position={[side * 1.75, 0, 16.65]}>
      <mesh position={[0, 1.48, 0]} castShadow>
        <boxGeometry args={[3.5, 0.12, 0.16]} />
        <meshStandardMaterial color="#333a38" metalness={0.72} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[3.5, 0.12, 0.16]} />
        <meshStandardMaterial color="#333a38" metalness={0.72} roughness={0.4} />
      </mesh>
      {bars.map((x) => (
        <mesh key={x} position={[x, 0.88, 0]} castShadow>
          <boxGeometry args={[0.075, 1.15, 0.14]} />
          <meshStandardMaterial color="#454d49" metalness={0.68} roughness={0.42} />
        </mesh>
      ))}
      <mesh position={[0, 0.88, 0]}>
        <boxGeometry args={[0.08, 1.15, 0.18]} />
        <meshStandardMaterial color="#b18c4e" metalness={0.58} roughness={0.4} />
      </mesh>
    </group>
  );
}

export default function Gate({ open, modeStartedAt }) {
  const openProgress = useRef(0);

  useFrame(({ clock }) => {
    const elapsed = modeStartedAt ? performance.now() / 1000 - modeStartedAt : 0;
    const goal = open ? Math.min(1, Math.max(0, (elapsed - 0.45) / 2.5)) : 0;
    openProgress.current += (goal - openProgress.current) * 0.035;
  });

  return (
    <group>
      {[-4.1, 4.1].map((x) => (
        <group key={x} position={[x, 0, 16.65]}>
          <mesh position={[0, 2.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.82, 4.4, 1.05]} />
            <meshStandardMaterial color="#a8473b" roughness={0.82} />
          </mesh>
          <mesh position={[0, 4.48, 0]} castShadow>
            <boxGeometry args={[1.04, 0.22, 1.22]} />
            <meshStandardMaterial color="#e8d5b4" roughness={0.78} />
          </mesh>
          <mesh position={[0, 3.08, 0.55]}>
            <boxGeometry args={[0.36, 0.38, 0.08]} />
            <meshStandardMaterial color="#826044" roughness={0.8} />
          </mesh>
        </group>
      ))}
      <GateLeaf side={-1} progress={openProgress} />
      <GateLeaf side={1} progress={openProgress} />
      <mesh position={[0, 4.75, 16.65]} castShadow>
        <boxGeometry args={[7.5, 0.32, 1.15]} />
        <meshStandardMaterial color="#e6d5b7" roughness={0.72} />
      </mesh>
      <group position={[0, 4.75, 17.24]}>
        <Signboard text="ARYA MAIN CAMPUS" width={7.25} height={0.72} fontSize={54} />
      </group>
      <group position={[6.6, 0, 19.2]}>
        <mesh position={[0, 1.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 3.3, 3.2]} />
          <meshStandardMaterial color="#dfcfb3" roughness={0.87} />
        </mesh>
        <mesh position={[0, 3.35, 0]} castShadow>
          <boxGeometry args={[3.8, 0.22, 3.5]} />
          <meshStandardMaterial color="#a84b3e" roughness={0.82} />
        </mesh>
        {[-0.9, 0.9].map((x) => (
          <mesh key={x} position={[x, 1.85, 1.62]} castShadow>
            <boxGeometry args={[0.85, 1.2, 0.08]} />
            <meshStandardMaterial color="#52666a" metalness={0.22} roughness={0.42} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
