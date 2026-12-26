# Replacing the procedural campus and soldier

Place your exported files in this folder:

- `public/models/campus.glb`
- `public/models/soldier.glb`

The supplied entrance image guides the current colors and composition, but the
campus is still hand-built placeholder geometry—not an accurate, measured Arya
College reconstruction. The entrance gate and roadside props are separate
procedural pieces and remain when replacing the campus model.

For a smooth drop-in replacement, export the campus as one GLB with the ground
at `Y = 0`, the main entrance facing `+Z`, and dimensions close to the current
scene (roughly 55 Blender meters wide). Export the soldier facing `+Z`, feet at
`Y = 0`, and roughly 2 Blender meters tall. Keep the entrance near `Z = 16.5`
and the player start near `Z = 8` so the existing cinematic camera framing
continues to work.

After adding each file, set the corresponding URL near the top of
`src/game/Campus.jsx` or `src/game/Soldier.jsx`:

```js
const CAMPUS_MODEL_URL = '/models/campus.glb';
const SOLDIER_MODEL_URL = '/models/soldier.glb';
```

The built-in procedural version remains active while its URL is `null`.
Animated character clips are not yet connected to gameplay; the current
soldier placeholder uses procedural movement.
