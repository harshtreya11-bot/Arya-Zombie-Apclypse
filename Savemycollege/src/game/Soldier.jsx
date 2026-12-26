import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import AssetModel from './AssetModel.jsx';
import { useGameStore } from '../store/gameStore.js';

const SOLDIER_MODEL_URL = null;

function Pouch({ position }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[0.27, 0.32, 0.2]} />
      <meshStandardMaterial color="#30332e" roughness={0.88} />
    </mesh>
  );
}

function ProceduralSoldier({
  mode,
  modeStartedAt,
  basePosition = [0, 0, 8],
  walkDuringIntro = true,
  movementRef,
}) {
  const body = useRef();
  const leftLeg = useRef();
  const rightLeg = useRef();
  const leftArm = useRef();
  const rightArm = useRef();
  const root = useRef();
  const weaponHolder = useRef();
  const activeWeaponId = useGameStore((state) => state.activeWeaponId);
  const lastWeaponSwitchAt = useGameStore((state) => state.lastWeaponSwitchAt);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    const entering = walkDuringIntro && mode === 'entering';
    const elapsed = modeStartedAt ? Math.max(0, performance.now() / 1000 - modeStartedAt) : 0;
    const walk = entering && elapsed > 0.65 && elapsed < 3.35;
    if (body.current) {
      body.current.rotation.z = Math.sin(time * 1.1) * 0.012;
      const moving = movementRef?.current.moving ?? false;
      body.current.position.y = 0.025 + Math.sin(time * 1.8) * (moving ? 0.045 : 0.025);
    }
    const playerMoving = movementRef?.current.moving ?? false;
    const sprinting = movementRef?.current.sprinting ?? false;
    const playerStep = playerMoving ? Math.sin(time * (sprinting ? 10 : 7)) * 0.42 : 0;
    const step = walk ? Math.sin(elapsed * 5.2) * 0.25 : playerStep;
    if (leftLeg.current) leftLeg.current.rotation.x = step;
    if (rightLeg.current) rightLeg.current.rotation.x = -step;
    if (leftArm.current) leftArm.current.rotation.x = walk || playerMoving ? -step * 0.45 : -0.12;
    if (rightArm.current) rightArm.current.rotation.x = walk || playerMoving ? step * 0.45 : -0.22;
    if (root.current) {
      const walkDistance = walk ? Math.min(0.9, Math.max(0, (elapsed - 0.65) * 0.32)) : 0;
      root.current.position.z = basePosition[2] + walkDistance;
    }
    if (weaponHolder.current) {
      const switchProgress = Math.max(0, Math.min(1, (performance.now() - lastWeaponSwitchAt) / 280));
      const tuck = Math.sin(switchProgress * Math.PI);
      weaponHolder.current.position.y = 1.62 - tuck * 0.18;
      weaponHolder.current.rotation.x = tuck * 0.55;
    }
  });

  return (
    <group ref={root} position={basePosition}>
      <group ref={body} position={[0, 0, 0]}>
        <mesh position={[0, 1.55, 0]} castShadow>
          <capsuleGeometry args={[0.42, 0.62, 5, 10]} />
          <meshStandardMaterial color="#171a19" roughness={0.82} />
        </mesh>
        <mesh position={[0, 1.62, 0.24]} castShadow>
          <boxGeometry args={[0.72, 0.65, 0.22]} />
          <meshStandardMaterial color="#30332d" roughness={0.9} />
        </mesh>
        <mesh position={[0, 1.62, 0.365]} castShadow>
          <boxGeometry args={[0.44, 0.3, 0.045]} />
          <meshStandardMaterial color="#222724" roughness={0.8} />
        </mesh>
        {[-0.48, 0.48].map((x) => (
          <mesh key={x} position={[x, 1.74, 0]} castShadow>
            <sphereGeometry args={[0.19, 10, 8]} />
            <meshStandardMaterial color="#202321" roughness={0.9} />
          </mesh>
        ))}
        {[-0.26, 0, 0.26].map((x) => <Pouch key={x} position={[x, 1.26, 0.3]} />)}
        <mesh position={[0, 2.25, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.15, 0.22, 8]} />
          <meshStandardMaterial color="#b39b7b" roughness={0.82} />
        </mesh>
        <mesh position={[0, 2.55, 0.015]} castShadow>
          <sphereGeometry args={[0.3, 14, 12]} />
          <meshStandardMaterial color="#b39b7b" roughness={0.78} />
        </mesh>
        <mesh position={[0, 2.71, -0.02]} castShadow>
          <sphereGeometry args={[0.32, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          <meshStandardMaterial color="#202320" roughness={0.82} />
        </mesh>
        <mesh position={[0, 2.55, 0.28]}>
          <boxGeometry args={[0.4, 0.13, 0.055]} />
          <meshStandardMaterial color="#252b28" roughness={0.76} />
        </mesh>

        <group ref={leftLeg} position={[-0.22, 1.04, 0]}>
          <mesh position={[0, -0.4, 0]} castShadow>
            <capsuleGeometry args={[0.17, 0.62, 4, 8]} />
            <meshStandardMaterial color="#1d211f" roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.91, 0.1]} castShadow>
            <boxGeometry args={[0.32, 0.21, 0.52]} />
            <meshStandardMaterial color="#111413" roughness={0.86} />
          </mesh>
        </group>
        <group ref={rightLeg} position={[0.22, 1.04, 0]}>
          <mesh position={[0, -0.4, 0]} castShadow>
            <capsuleGeometry args={[0.17, 0.62, 4, 8]} />
            <meshStandardMaterial color="#1d211f" roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.91, 0.1]} castShadow>
            <boxGeometry args={[0.32, 0.21, 0.52]} />
            <meshStandardMaterial color="#111413" roughness={0.86} />
          </mesh>
        </group>

        <group ref={leftArm} position={[-0.53, 1.91, 0.08]}>
          <mesh position={[0, -0.38, 0.14]} rotation={[0.35, 0, -0.1]} castShadow>
            <capsuleGeometry args={[0.14, 0.56, 4, 8]} />
            <meshStandardMaterial color="#202421" roughness={0.88} />
          </mesh>
          <mesh position={[0, -0.72, 0.32]} castShadow>
            <sphereGeometry args={[0.14, 9, 8]} />
            <meshStandardMaterial color="#292b27" roughness={0.86} />
          </mesh>
        </group>
        <group ref={rightArm} position={[0.53, 1.91, 0.08]}>
          <mesh position={[0, -0.35, 0.16]} rotation={[0.42, 0, 0.12]} castShadow>
            <capsuleGeometry args={[0.14, 0.56, 4, 8]} />
            <meshStandardMaterial color="#202421" roughness={0.88} />
          </mesh>
          <mesh position={[0, -0.68, 0.34]} castShadow>
            <sphereGeometry args={[0.14, 9, 8]} />
            <meshStandardMaterial color="#292b27" roughness={0.86} />
          </mesh>
        </group>

        <group ref={weaponHolder} position={[0.05, 1.62, 0.58]} rotation={[0.08, -0.12, 0]}>
          <group visible={activeWeaponId === 'rifle'}>
            <mesh position={[0.03, 0, 0.25]} rotation={[0.12, 0, 0]} castShadow>
              <boxGeometry args={[0.16, 0.16, 0.82]} />
              <meshStandardMaterial color="#171b1a" metalness={0.42} roughness={0.55} />
            </mesh>
            <mesh position={[0.03, 0.02, -0.08]} castShadow>
              <boxGeometry args={[0.27, 0.22, 0.26]} />
              <meshStandardMaterial color="#242824" metalness={0.3} roughness={0.64} />
            </mesh>
            <mesh position={[0.03, -0.19, -0.03]} rotation={[0, 0, -0.16]} castShadow>
              <boxGeometry args={[0.17, 0.32, 0.12]} />
              <meshStandardMaterial color="#171a19" metalness={0.28} roughness={0.58} />
            </mesh>
            <mesh position={[0.03, 0.01, 0.72]}>
              <boxGeometry args={[0.1, 0.1, 0.1]} />
              <meshStandardMaterial color="#b18b4c" metalness={0.65} roughness={0.4} />
            </mesh>
          </group>
          <group visible={activeWeaponId === 'sidearm'}>
            <mesh position={[0.03, 0.02, 0.24]} castShadow>
              <boxGeometry args={[0.19, 0.16, 0.48]} />
              <meshStandardMaterial color="#252a28" metalness={0.52} roughness={0.48} />
            </mesh>
            <mesh position={[0.03, -0.19, 0.12]} rotation={[0, 0, -0.12]} castShadow>
              <boxGeometry args={[0.15, 0.32, 0.16]} />
              <meshStandardMaterial color="#171a19" roughness={0.72} />
            </mesh>
            <mesh position={[0.03, 0.02, 0.52]} castShadow>
              <boxGeometry args={[0.1, 0.09, 0.19]} />
              <meshStandardMaterial color="#121615" metalness={0.6} roughness={0.42} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

export default function Soldier(props) {
  if (SOLDIER_MODEL_URL) return <AssetModel url={SOLDIER_MODEL_URL} />;
  return <ProceduralSoldier {...props} />;
}
