# ARYA: Zombie Apocalypse

Playable browser prototype built with React, Vite, React Three Fiber, Three.js,
Rapier, and Zustand.

## Run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Build the production bundle with
`npm run build`.

## Controls

- **WASD** move, **Shift** sprint, **Space** jump
- **Mouse** aim; **left mouse** or **↑ Arrow** fire; hold to fire continuously
- **R** reload; **Escape** pause, then click **Resume**
- If pointer lock is unavailable, click and drag to aim
- On touchscreens, rotate to landscape; use the left joystick, drag the right
  side to aim, and use the fire, jump, sprint, and reload buttons

The entrance encounter has a procedural soldier and normal, fast, heavy, and
boss zombie placeholders. The soldier automatically alternates between a
service rifle and sidearm as magazines empty; each weapon has separate reserve
ammo. The supplied image informed the campus palette,
entrance sign, solar roofs, landscaping, and camera composition. Geometry is
still illustrative—not a surveyed reconstruction of Arya College. See
[`public/models/README.md`](./public/models/README.md) for GLB replacement
guidance.
