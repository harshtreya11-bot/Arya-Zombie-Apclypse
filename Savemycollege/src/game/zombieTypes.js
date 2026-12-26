export const ZOMBIE_TYPES = {
  normal: { label: 'WALKER', health: 80, speed: 1.05, damage: 12, scale: 1 },
  fast: { label: 'RUNNER', health: 45, speed: 2.15, damage: 8, scale: 0.88 },
  heavy: { label: 'BRUTE', health: 180, speed: 0.65, damage: 22, scale: 1.3 },
  special: { label: 'BOSS ALPHA', health: 320, speed: 0.9, damage: 30, scale: 1.55 },
};

export const ZOMBIE_WAVE = [
  'normal', 'fast', 'normal', 'heavy', 'fast', 'normal', 'heavy', 'special',
];
