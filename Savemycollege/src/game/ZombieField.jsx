import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore.js';
import Zombie from './Zombie.jsx';
import { ZOMBIE_TYPES, ZOMBIE_WAVE } from './zombieTypes.js';

const SPAWN_LANES = [-2.8, -1.4, 0, 1.4, 2.8];

export default function ZombieField({ mode, poseRef }) {
  const zombies = useGameStore((state) => state.zombies);
  const waveIndex = useRef(0);

  useEffect(() => {
    if (mode !== 'playing') return undefined;

    const spawnTimer = window.setInterval(() => {
      const current = useGameStore.getState().zombies;
      if (current.length >= 6) return;
      const index = waveIndex.current++;
      const type = ZOMBIE_WAVE[index % ZOMBIE_WAVE.length];
      const id = `walker-${Date.now()}-${index}`;
      const lane = SPAWN_LANES[index % SPAWN_LANES.length];
      useGameStore.getState().spawnZombie({
        id,
        type,
        x: lane,
        z: 22 + (index % 3) * 1.5,
        health: ZOMBIE_TYPES[type].health,
      });
    }, 2600);

    return () => window.clearInterval(spawnTimer);
  }, [mode]);

  return zombies.map((zombie) => (
    <Zombie
      key={zombie.id}
      zombie={zombie}
      poseRef={poseRef}
      mode={mode}
    />
  ));
}
