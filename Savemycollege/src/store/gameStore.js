import { create } from 'zustand';

const WEAPON_LOADOUT = [
  {
    id: 'rifle',
    label: 'ARYA / FIELD RIFLE',
    capacity: 30,
    magazine: 30,
    reserve: 900000,
    reloadDuration: 90,
  },
  {
    id: 'sidearm',
    label: 'ARYA / SIDEARM',
    capacity: 12,
    magazine: 12,
    reserve: 900,
    reloadDuration: 90,
  },
];

const createLoadout = () => WEAPON_LOADOUT.map((weapon) => ({ ...weapon }));

const initialRun = {
  health: 100,
  weapons: createLoadout(),
  activeWeaponId: 'rifle',
  lastWeaponSwitchAt: 0,
  mobileMove: { x: 0, y: 0 },
  mobileFire: false,
  mobileSprint: false,
  jumpRequested: false,
  reloadRequested: false,
  score: 0,
  kills: 0,
  headshots: 0,
  combo: 0,
  survivalTime: 0,
  zombies: [],
  lastShotAt: 0,
  lastHitAt: 0,
  lastHitZone: '',
  lastImpact: [0, 0, 0],
  reloadingUntil: 0,
  damagePulse: 0,
};

export const useGameStore = create((set, get) => ({
  ...initialRun,
  resetRun: () => set({ ...initialRun, weapons: createLoadout() }),
  setMobileMove: (mobileMove) => set({ mobileMove }),
  setMobileFire: (mobileFire) => set({ mobileFire }),
  setMobileSprint: (mobileSprint) => set({ mobileSprint }),
  requestJump: () => set({ jumpRequested: true }),
  consumeJumpRequest: () => {
    const { jumpRequested } = get();
    if (jumpRequested) set({ jumpRequested: false });
    return jumpRequested;
  },
  requestReload: () => set({ reloadRequested: true }),
  consumeReloadRequest: () => {
    const { reloadRequested } = get();
    if (reloadRequested) set({ reloadRequested: false });
    return reloadRequested;
  },
  setSurvivalTime: (survivalTime) => set({ survivalTime }),
  spawnZombie: (zombie) => set((state) => ({
    zombies: [...state.zombies, zombie],
  })),
  removeZombie: (id) => set((state) => ({
    zombies: state.zombies.filter((zombie) => zombie.id !== id),
  })),
  damagePlayer: (amount) => set((state) => ({
    health: Math.max(0, state.health - amount),
    damagePulse: state.damagePulse + 1,
  })),
  consumeRound: () => {
    const state = get();
    const now = performance.now();
    if (now < state.reloadingUntil) return false;
    const currentWeapon = state.weapons.find((weapon) => weapon.id === state.activeWeaponId);
    if (!currentWeapon || currentWeapon.magazine <= 0) return false;

    let activeWeaponId = currentWeapon.id;
    let lastWeaponSwitchAt = state.lastWeaponSwitchAt;
    let reloadingUntil = 0;
    let weapons = state.weapons.map((weapon) => (
      weapon.id === currentWeapon.id
        ? { ...weapon, magazine: weapon.magazine - 1 }
        : weapon
    ));

    if (currentWeapon.magazine === 1) {
      const nextWeapon = weapons.find((weapon) => weapon.id !== currentWeapon.id);
      if (nextWeapon && (nextWeapon.magazine > 0 || nextWeapon.reserve > 0)) {
        activeWeaponId = nextWeapon.id;
        lastWeaponSwitchAt = now;
        if (nextWeapon.magazine === 0) {
          const transferred = Math.min(nextWeapon.capacity, nextWeapon.reserve);
          weapons = weapons.map((weapon) => (
            weapon.id === nextWeapon.id
              ? { ...weapon, magazine: transferred, reserve: weapon.reserve - transferred }
              : weapon
          ));
          reloadingUntil = now + nextWeapon.reloadDuration;
        }
      } else if (currentWeapon.reserve > 0) {
        const transferred = Math.min(currentWeapon.capacity, currentWeapon.reserve);
        weapons = weapons.map((weapon) => (
          weapon.id === currentWeapon.id
            ? { ...weapon, magazine: transferred, reserve: weapon.reserve - transferred }
            : weapon
        ));
        reloadingUntil = now + currentWeapon.reloadDuration;
      }
    }

    set({
      weapons,
      activeWeaponId,
      lastWeaponSwitchAt,
      reloadingUntil,
      lastShotAt: now,
    });
    return true;
  },
  reload: () => {
    const state = get();
    const weapon = state.weapons.find((item) => item.id === state.activeWeaponId);
    const now = performance.now();
    if (
      !weapon
      || weapon.magazine === weapon.capacity
      || weapon.reserve === 0
      || now < state.reloadingUntil
    ) return false;
    const transferred = Math.min(weapon.capacity - weapon.magazine, weapon.reserve);
    set({
      weapons: state.weapons.map((item) => (
        item.id === weapon.id
          ? { ...item, magazine: item.magazine + transferred, reserve: item.reserve - transferred }
          : item
      )),
      reloadingUntil: now + weapon.reloadDuration,
    });
    return true;
  },
  registerHit: (id, hitZone, impact = [0, 0, 0]) => {
    const state = get();
    const zombie = state.zombies.find((item) => item.id === id);
    if (!zombie) return;

    const damage = hitZone === 'head' ? 55 : hitZone === 'leg' ? 18 : 30;
    const points = hitZone === 'head' ? 100 : hitZone === 'leg' ? 10 : 20;
    const combo = state.combo + 1;
    const multiplier = Math.min(4, 1 + Math.floor((combo - 1) / 3));
    const remainingHealth = zombie.health - damage;
    const killed = remainingHealth <= 0;

    set((current) => ({
      zombies: killed
        ? current.zombies.filter((item) => item.id !== id)
        : current.zombies.map((item) => (
          item.id === id ? { ...item, health: remainingHealth } : item
        )),
      score: current.score + points * multiplier,
      kills: current.kills + (killed ? 1 : 0),
      headshots: current.headshots + (hitZone === 'head' ? 1 : 0),
      combo,
      lastHitAt: performance.now(),
      lastHitZone: hitZone,
      lastImpact: impact,
    }));
  },
}));
