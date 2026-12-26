import { Physics } from '@react-three/rapier';
import Player from '../game/Player.jsx';
import ZombieField from '../game/ZombieField.jsx';
import CombatController from '../game/CombatController.jsx';
import WorldColliders from '../game/WorldColliders.jsx';

export default function GameplaySystems({ mode, modeStartedAt, poseRef, onPause }) {
  return (
    <Physics gravity={[0, -9.81, 0]}>
      <WorldColliders />
      <Player
        mode={mode}
        modeStartedAt={modeStartedAt}
        poseRef={poseRef}
        onPause={onPause}
      />
      {(mode === 'playing' || mode === 'paused') && (
        <ZombieField mode={mode} poseRef={poseRef} />
      )}
      <CombatController mode={mode} poseRef={poseRef} />
    </Physics>
  );
}
