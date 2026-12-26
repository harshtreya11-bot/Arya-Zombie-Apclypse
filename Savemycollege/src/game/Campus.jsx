import { ContactShadows } from '@react-three/drei';
import AssetModel from './AssetModel.jsx';
import Signboard from './Signboard.jsx';

const CAMPUS_MODEL_URL = null;

const windowRows = [1.35, 3.65, 5.95];
const windowColumns = [-9, -6, -3, 0, 3, 6, 9];

function WindowGrid({ z, yOffset = 0 }) {
  return windowRows.flatMap((y) =>
    windowColumns.map((x) => (
      <mesh key={`${x}:${y}`} position={[x, y + yOffset, z]} castShadow>
        <boxGeometry args={[1.5, 1.25, 0.14]} />
        <meshStandardMaterial color="#263238" roughness={0.33} metalness={0.26} />
        <mesh position={[0, 0, 0.09]}>
          <boxGeometry args={[0.055, 1.2, 0.035]} />
          <meshStandardMaterial color="#c9b99b" roughness={0.75} />
        </mesh>
      </mesh>
    )),
  );
}

function SolarArray({ x, z, rotation = 0 }) {
  return (
    <group position={[x, 8.65, z]} rotation={[0.12, rotation, -0.16]}>
      <mesh position={[0, 0.12, 0]} castShadow>
        <boxGeometry args={[4.5, 0.12, 2.7]} />
        <meshStandardMaterial color="#14212a" metalness={0.62} roughness={0.32} />
      </mesh>
      {[ -1.3, 0, 1.3 ].map((line) => (
        <mesh key={line} position={[line, 0.19, 0]}>
          <boxGeometry args={[0.035, 0.02, 2.58]} />
          <meshStandardMaterial color="#7b9299" metalness={0.7} roughness={0.35} />
        </mesh>
      ))}
      {[-0.72, 0.72].map((line) => (
        <mesh key={line} position={[0, 0.19, line]}>
          <boxGeometry args={[4.35, 0.02, 0.035]} />
          <meshStandardMaterial color="#7b9299" metalness={0.7} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function MainBuilding() {
  return (
    <group position={[0, 0, -8]}>
      <mesh position={[0, 4.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[24, 8.2, 9]} />
        <meshStandardMaterial color="#d5c4a8" roughness={0.84} />
      </mesh>
      <mesh position={[0, 8.32, -0.08]} castShadow>
        <boxGeometry args={[25.2, 0.34, 9.45]} />
        <meshStandardMaterial color="#eee2ca" roughness={0.74} />
      </mesh>
      {[0.45, 2.7, 5.05].map((y) => (
        <mesh key={y} position={[0, y, 4.56]} castShadow>
          <boxGeometry args={[24.5, 0.16, 0.2]} />
          <meshStandardMaterial color="#aa5140" roughness={0.79} />
        </mesh>
      ))}
      {[-11.4, 11.4].map((x) => (
        <mesh key={x} position={[x, 2.7, 4.63]} castShadow>
          <boxGeometry args={[1.15, 7.65, 0.22]} />
          <meshStandardMaterial color="#a84b3e" roughness={0.8} />
        </mesh>
      ))}
      <WindowGrid z={4.65} />
      <mesh position={[0, 2.2, 4.73]} castShadow>
        <boxGeometry args={[2.5, 3.2, 0.32]} />
        <meshStandardMaterial color="#796751" roughness={0.65} />
      </mesh>
      <mesh position={[0, 7.23, 4.84]} castShadow>
        <boxGeometry args={[11.6, 0.94, 0.3]} />
        <meshStandardMaterial color="#eadfc9" roughness={0.72} />
      </mesh>
      <group position={[0, 7.23, 5.02]}>
        <Signboard
          text="ARYA COLLEGE OF ENGINEERING"
          width={11.1}
          height={0.82}
          background="#efdfb5"
          foreground="#982b22"
          fontSize={45}
        />
      </group>
      <mesh position={[0, 5.9, 4.82]} castShadow>
        <boxGeometry args={[24.4, 0.14, 0.2]} />
        <meshStandardMaterial color="#a84b3e" roughness={0.8} />
      </mesh>
      <SolarArray x={-6.7} z={-0.8} rotation={-0.18} />
      <SolarArray x={-1.7} z={-0.8} rotation={-0.18} />
      <SolarArray x={5.3} z={-0.8} rotation={-0.18} />
    </group>
  );
}

function SideBuilding({ position, color = '#998f7c' }) {
  return (
    <group position={position}>
      <mesh position={[0, 2.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[9, 4.4, 9]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      {[-2.5, 0, 2.5].map((x) => (
        <mesh key={x} position={[x, 2.5, 4.56]} castShadow>
          <boxGeometry args={[1.4, 1.55, 0.14]} />
          <meshStandardMaterial color="#28353a" metalness={0.18} roughness={0.42} />
        </mesh>
      ))}
      <mesh position={[0, 4.5, 0]}>
        <boxGeometry args={[9.4, 0.24, 9.4]} />
        <meshStandardMaterial color="#d3c5a9" roughness={0.8} />
      </mesh>
    </group>
  );
}

function RearBuilding() {
  return (
    <group position={[0, 0, -22]}>
      <mesh position={[0, 4.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[18, 8.4, 8]} />
        <meshStandardMaterial color="#ad6554" roughness={0.88} />
      </mesh>
      <mesh position={[0, 8.48, 0]} castShadow>
        <boxGeometry args={[18.8, 0.25, 8.4]} />
        <meshStandardMaterial color="#e4d4b9" roughness={0.8} />
      </mesh>
      {[-7.5, 7.5].map((x) => (
        <mesh key={x} position={[x, 4.2, 4.08]} castShadow>
          <boxGeometry args={[1, 8, 0.18]} />
          <meshStandardMaterial color="#c27c62" roughness={0.85} />
        </mesh>
      ))}
      {[-6, -3, 0, 3, 6].flatMap((x) =>
        [1.45, 3.65, 5.85].map((y) => (
          <mesh key={`${x}-${y}`} position={[x, y, 4.12]} castShadow>
            <boxGeometry args={[1.45, 1.18, 0.12]} />
            <meshStandardMaterial color="#334044" metalness={0.18} roughness={0.42} />
          </mesh>
        )),
      )}
      <SolarArray x={-4.4} z={-1} rotation={-0.12} />
      <SolarArray x={1} z={-1} rotation={-0.12} />
    </group>
  );
}

function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.3, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.32, 2.6, 7]} />
        <meshStandardMaterial color="#59402c" roughness={1} />
      </mesh>
      <mesh position={[0, 3.1, 0]} castShadow>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshStandardMaterial color="#38563a" roughness={1} flatShading />
      </mesh>
      <mesh position={[0.72, 3.55, -0.12]} castShadow>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial color="#4f7044" roughness={1} flatShading />
      </mesh>
    </group>
  );
}

function StreetLamp({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 2.5, 0]} castShadow>
        <cylinderGeometry args={[0.065, 0.09, 5, 8]} />
        <meshStandardMaterial color="#434b46" metalness={0.55} roughness={0.58} />
      </mesh>
      <mesh position={[0.55, 4.85, 0]} rotation={[0, 0, -0.12]} castShadow>
        <boxGeometry args={[1.2, 0.08, 0.09]} />
        <meshStandardMaterial color="#434b46" metalness={0.5} roughness={0.6} />
      </mesh>
      <mesh position={[1.05, 4.78, 0]}>
        <boxGeometry args={[0.3, 0.12, 0.25]} />
        <meshStandardMaterial color="#e8dfc5" emissive="#ddc989" emissiveIntensity={0.18} />
      </mesh>
    </group>
  );
}

function CampusVehicle({ position, color }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.58, 0]} castShadow>
        <boxGeometry args={[2, 0.55, 3.9]} />
        <meshStandardMaterial color={color} metalness={0.2} roughness={0.48} />
      </mesh>
      <mesh position={[0, 1.08, -0.1]} castShadow>
        <boxGeometry args={[1.62, 0.62, 2.05]} />
        <meshStandardMaterial color={color} metalness={0.2} roughness={0.42} />
      </mesh>
      <mesh position={[0, 1.1, 0.96]}>
        <boxGeometry args={[1.48, 0.43, 0.06]} />
        <meshStandardMaterial color="#50626a" metalness={0.34} roughness={0.35} />
      </mesh>
      {[-0.96, 0.96].flatMap((x) =>
        [-1.2, 1.2].map((z) => (
          <mesh key={`${x}:${z}`} position={[x, 0.34, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.31, 0.31, 0.18, 12]} />
            <meshStandardMaterial color="#202322" roughness={0.9} />
          </mesh>
        )),
      )}
      {[-0.65, 0.65].map((x) => (
        <mesh key={x} position={[x, 0.68, 1.98]}>
          <boxGeometry args={[0.34, 0.15, 0.055]} />
          <meshStandardMaterial color="#ded3b3" emissive="#c7a86d" emissiveIntensity={0.12} />
        </mesh>
      ))}
    </group>
  );
}

function DistantHorizon() {
  const ridges = [
    [-35, -41, 18, 5.5, '#70877b'],
    [-10, -44, 24, 7, '#758b7e'],
    [18, -42, 22, 6, '#71877b'],
    [43, -40, 18, 5, '#788d80'],
  ];
  const clouds = [
    [-29, 15, -35, 3.8], [-15, 18, -39, 4.5], [3, 16, -37, 4.2],
    [23, 19, -39, 5], [40, 14, -34, 3.4],
  ];

  return (
    <group>
      {ridges.map(([x, z, width, height, color]) => (
        <mesh key={`${x}:${z}`} position={[x, -2.7, z]} scale={[width, height, 4]} castShadow>
          <sphereGeometry args={[1, 14, 8]} />
          <meshStandardMaterial color={color} roughness={1} flatShading />
        </mesh>
      ))}
      {clouds.map(([x, y, z, size]) => (
        <group key={`${x}:${z}`} position={[x, y, z]}>
          <mesh scale={[size, 0.7, size * 0.42]}>
            <sphereGeometry args={[1, 12, 8]} />
            <meshBasicMaterial color="#f2f5f5" transparent opacity={0.35} depthWrite={false} />
          </mesh>
          <mesh position={[size * 0.68, 0.12, -0.1]} scale={[size * 0.62, 0.54, size * 0.34]}>
            <sphereGeometry args={[1, 12, 8]} />
            <meshBasicMaterial color="#f2f5f5" transparent opacity={0.3} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Boundary() {
  return (
    <group>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 27, 1.35, -2]} castShadow receiveShadow>
            <boxGeometry args={[0.75, 2.7, 39]} />
            <meshStandardMaterial color="#c28c79" roughness={0.92} />
          </mesh>
          <mesh position={[side * 27, 2.76, -2]} castShadow>
            <boxGeometry args={[1, 0.22, 39.4]} />
            <meshStandardMaterial color="#dec8a9" roughness={0.83} />
          </mesh>
        </group>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 15.5, 1.35, 17]} castShadow receiveShadow>
          <boxGeometry args={[23, 2.7, 0.75]} />
          <meshStandardMaterial color="#c28c79" roughness={0.92} />
        </mesh>
      ))}
    </group>
  );
}

function Grounds() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, -1]} receiveShadow>
        <planeGeometry args={[72, 68]} />
        <meshStandardMaterial color="#536b49" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.025, 3]}>
        <planeGeometry args={[7, 43]} />
        <meshStandardMaterial color="#5c5e57" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 12.8]}>
        <planeGeometry args={[16, 7]} />
        <meshStandardMaterial color="#65665e" roughness={0.92} />
      </mesh>
      {[-3, 3].map((x) => (
        <mesh key={x} position={[x, 0.015, 3]}>
          <boxGeometry args={[0.075, 0.025, 39]} />
          <meshStandardMaterial color="#c2bda9" roughness={0.9} />
        </mesh>
      ))}
      {[-4.6, 4.6].map((x) => (
        <group key={x} position={[x, 0.015, -10]}>
          {[-2, 1, 4].map((z) => (
            <mesh key={z} position={[0, 0, z]}>
              <boxGeometry args={[3.5, 0.025, 0.07]} />
              <meshStandardMaterial color="#c5b89b" roughness={0.9} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  );
}

function ProceduralCampus() {
  const trees = [
    [-22, 0, 10], [-21, 0, 1], [-22, 0, -8], [-20, 0, -17],
    [22, 0, 8], [22, 0, -1], [21, 0, -14], [-14, 0, 8], [14, 0, 9],
    [-15, 0, -19], [15, 0, -20],
  ];

  return (
    <group>
      <Grounds />
      <MainBuilding />
      <SideBuilding position={[-19, 0, -7]} color="#d1bda1" />
      <SideBuilding position={[19, 0, -9]} color="#dec8a9" />
      <RearBuilding />
      <Boundary />
      <DistantHorizon />
      {trees.map((position, index) => (
        <Tree
          key={index}
          position={position}
          scale={0.78 + (index % 3) * 0.13}
        />
      ))}
      <StreetLamp position={[-10, 0, 12]} />
      <StreetLamp position={[10, 0, 12]} />
      <CampusVehicle position={[-7.5, 0, -1]} color="#d1d0c4" />
      <CampusVehicle position={[8, 0, 23]} color="#252b2a" />
      <ContactShadows
        position={[0, -0.045, 0]}
        opacity={0.25}
        scale={55}
        blur={2.4}
        far={18}
        resolution={256}
      />
    </group>
  );
}

export default function Campus() {
  if (CAMPUS_MODEL_URL) return <AssetModel url={CAMPUS_MODEL_URL} />;
  return <ProceduralCampus />;
}
