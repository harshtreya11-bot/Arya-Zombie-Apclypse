import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function DustField() {
  const points = useRef();
  const positions = useMemo(() => {
    const data = new Float32Array(220 * 3);
    for (let i = 0; i < data.length; i += 3) {
      data[i] = ((i * 17) % 61) - 30;
      data[i + 1] = ((i * 13) % 22) * 0.17 + 0.3;
      data[i + 2] = ((i * 19) % 54) - 26;
    }
    return data;
  }, []);

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.006;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#f2d9ac"
        size={0.09}
        transparent
        opacity={0.42}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
