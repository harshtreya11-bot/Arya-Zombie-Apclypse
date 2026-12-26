import { lazy, Suspense, useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import { Vector3 } from 'three';
import Campus from '../game/Campus.jsx';
import Gate from '../game/Gate.jsx';
import Soldier from '../game/Soldier.jsx';
import DustField from '../game/DustField.jsx';
import ImpactEffect from '../game/ImpactEffect.jsx';

const loadGameplaySystems = () => import('./GameplaySystems.jsx');
const GameplaySystems = lazy(loadGameplaySystems);

const INTRO_FINAL_POSITION = [0, 6.2, 26];
const INTRO_FINAL_TARGET = [0, 1.8, 10];
const PLAY_POSITION = [0, 3.9, 3.4];
const PLAY_TARGET = [0, 1.8, 13];

function smoothstep(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function CameraDirector({ mode, modeStartedAt, reducedMotion, onReady }) {
  const readySent = useRef(false);
  const readyCallback = useRef(onReady);
  const previousMode = useRef(mode);
  const entryPosition = useRef(null);
  const entryTarget = useRef(null);
  const lastTarget = useRef({ x: 0, y: 1, z: 0 });

  useEffect(() => {
    readyCallback.current = onReady;
  }, [onReady]);

  useFrame(({ camera, clock }) => {
    const time = clock.elapsedTime;
    let position;
    let target;

    if (mode !== previousMode.current) {
      if (mode !== 'menu') {
        entryPosition.current = camera.position.toArray();
        entryTarget.current = [lastTarget.current.x, lastTarget.current.y, lastTarget.current.z];
      }
      if (mode === 'entering') readySent.current = false;
      previousMode.current = mode;
    }

    if (mode === 'playing' || mode === 'paused' || mode === 'gameover') return;

    if (mode === 'menu') {
      readySent.current = false;
      if (!reducedMotion && time < 6) {
        const angle = time * 0.19 + 0.4;
        position = [Math.sin(angle) * 34, 25 + Math.sin(time * 0.28) * 2, Math.cos(angle) * 34];
        target = [0, 1, 0];
      } else if (!reducedMotion && time < 12) {
        const angle = 6 * 0.19 + 0.4;
        const move = smoothstep((time - 6) / 6);
        const startPosition = [
          Math.sin(angle) * 34,
          25 + Math.sin(6 * 0.28) * 2,
          Math.cos(angle) * 34,
        ];
        position = [
          startPosition[0] * (1 - move) + INTRO_FINAL_POSITION[0] * move,
          startPosition[1] * (1 - move) + INTRO_FINAL_POSITION[1] * move,
          startPosition[2] * (1 - move) + INTRO_FINAL_POSITION[2] * move,
        ];
        target = [
          INTRO_FINAL_TARGET[0] * move,
          1 + (INTRO_FINAL_TARGET[1] - 1) * move,
          INTRO_FINAL_TARGET[2] * move,
        ];
      } else {
        position = INTRO_FINAL_POSITION;
        target = INTRO_FINAL_TARGET;
      }
    } else {
      const elapsed = Math.max(0, performance.now() / 1000 - modeStartedAt);
      const move = smoothstep(elapsed / 4.2);
      const fromPosition = entryPosition.current ?? INTRO_FINAL_POSITION;
      const fromTarget = entryTarget.current ?? INTRO_FINAL_TARGET;
      position = PLAY_POSITION.map((value, index) =>
        fromPosition[index] + (value - fromPosition[index]) * move,
      );
      target = PLAY_TARGET.map((value, index) =>
        fromTarget[index] + (value - fromTarget[index]) * move,
      );
      if (mode === 'entering' && elapsed >= 4.5 && !readySent.current) {
        readySent.current = true;
        requestAnimationFrame(() => readyCallback.current());
      }
    }

    camera.position.set(position[0], position[1], position[2]);
    camera.lookAt(target[0], target[1], target[2]);
    lastTarget.current = { x: target[0], y: target[1], z: target[2] };
  });

  return null;
}

function FollowCamera({ mode, poseRef }) {
  const { camera } = useThree();
  const desiredPosition = useRef(new Vector3());
  const lookTarget = useRef(new Vector3());

  useFrame((_, delta) => {
    if (mode !== 'playing' && mode !== 'paused' && mode !== 'gameover') return;
    const { position, yaw, pitch } = poseRef.current;
    const aimPitch = pitch + (poseRef.current.recoil ?? 0);
    const cosPitch = Math.cos(aimPitch);
    const forwardX = Math.sin(yaw) * cosPitch;
    const forwardY = Math.sin(aimPitch);
    const forwardZ = Math.cos(yaw) * cosPitch;
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);

    desiredPosition.current.set(
      position.x - forwardX * 4.1 + rightX * 0.62,
      position.y + 3.05,
      position.z - forwardZ * 4.1 + rightZ * 0.62,
    );
    lookTarget.current.set(
      position.x + forwardX * 18,
      position.y + 1.58 + forwardY * 18,
      position.z + forwardZ * 18,
    );
    camera.position.lerp(desiredPosition.current, 1 - Math.exp(-6.5 * delta));
    camera.lookAt(lookTarget.current);
  });

  return null;
}

export default function IntroScene({
  mode,
  modeStartedAt,
  reducedMotion,
  onReady,
  onPause,
}) {
  const poseRef = useRef({
    position: new Vector3(0, 0, 8.9),
    yaw: 0,
    pitch: 0,
    recoil: 0,
  });

  useEffect(() => {
    if (mode === 'entering') {
      poseRef.current.position.set(0, 0, 8.9);
      poseRef.current.yaw = 0;
      poseRef.current.pitch = 0;
      poseRef.current.recoil = 0;
      loadGameplaySystems().catch((error) => {
        console.error('Unable to preload gameplay systems.', error);
      });
    }
  }, [mode, modeStartedAt]);

  const gameplayMode = mode === 'playing' || mode === 'paused' || mode === 'gameover';

  return (
    <>
      <color attach="background" args={['#91b2d1']} />
      <fog attach="fog" args={['#a9c2d7', 58, 150]} />
      <Sky
        distance={450000}
        sunPosition={[85, 24, 70]}
        turbidity={5}
        rayleigh={2}
        mieCoefficient={0.004}
        mieDirectionalG={0.82}
      />
      <ambientLight intensity={0.7} color="#eff5f2" />
      <hemisphereLight intensity={1.35} color="#dcecff" groundColor="#657954" />
      <directionalLight
        position={[-28, 42, 18]}
        intensity={3.4}
        color="#fff0d0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-45}
        shadow-camera-right={45}
        shadow-camera-top={45}
        shadow-camera-bottom={-45}
        shadow-bias={-0.0002}
      />
      <Campus />
      <Gate open={mode !== 'menu'} modeStartedAt={modeStartedAt} />
      {(mode === 'menu' || mode === 'entering') && (
        <Soldier mode={mode} modeStartedAt={modeStartedAt} />
      )}
      <Suspense
        fallback={mode === 'playing' ? <Soldier mode="playing" modeStartedAt={modeStartedAt} /> : null}
      >
        {gameplayMode && (
          <GameplaySystems
            mode={mode}
            modeStartedAt={modeStartedAt}
            poseRef={poseRef}
            onPause={onPause}
          />
        )}
      </Suspense>
      <DustField />
      <CameraDirector
        mode={mode}
        modeStartedAt={modeStartedAt}
        reducedMotion={reducedMotion}
        onReady={onReady}
      />
      <FollowCamera mode={mode} poseRef={poseRef} />
      {gameplayMode && <ImpactEffect />}
    </>
  );
}
