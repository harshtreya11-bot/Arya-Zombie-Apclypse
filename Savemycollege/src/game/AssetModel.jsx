import { useGLTF } from '@react-three/drei';

export default function AssetModel({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} dispose={null} />;
}
