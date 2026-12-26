import { CuboidCollider, RigidBody } from '@react-three/rapier';

export default function WorldColliders() {
  return (
    <RigidBody type="fixed" colliders={false}>
      <CuboidCollider args={[36, 0.15, 34]} position={[0, -0.15, -1]} />
      <CuboidCollider args={[0.4, 1.35, 19.5]} position={[-27, 1.35, -2]} />
      <CuboidCollider args={[0.4, 1.35, 19.5]} position={[27, 1.35, -2]} />
      <CuboidCollider args={[11.5, 1.35, 0.4]} position={[-15.5, 1.35, 17]} />
      <CuboidCollider args={[11.5, 1.35, 0.4]} position={[15.5, 1.35, 17]} />
      <CuboidCollider args={[12, 4.6, 4.5]} position={[0, 2.65, -8]} />
      <CuboidCollider args={[4.5, 2.2, 4.5]} position={[-19, 2.2, -7]} />
      <CuboidCollider args={[4.5, 2.2, 4.5]} position={[19, 2.2, -9]} />
    </RigidBody>
  );
}
