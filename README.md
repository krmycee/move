# MOVE — Disaster map, 2085

Interactive climate-migration map for the MOVE studio project (IEU Industrial Design).

Live: https://krmycee.github.io/move/

## How the site flows

1. The intro film (`video/intro-v6.mp4`, on phones the lighter `video/intro-v6-phone.mp4`) plays first, as soon as its first seconds have arrived. The globe's pictures load while it runs.
2. When it ends, the logo, slogan and wordmark appear over the globe the film lands on.
3. **Open the map** opens the globe with the six regions; each region plays its own film from `video/`.

## Solution view (main base + shuttle)

On the map, the small transfer shuttle in the top-right corner opens the solution view: Earth slides to the top-left and recedes, the shuttle flies to the centre and the main base appears behind it on the right.

- Click the **shuttle** → `video/shuttle-launch.mp4` (boarding with the nest, span, sealed and trinity products, the scout scanning the hull at the terminal, lift-off, into low Earth orbit)
- Click the **main base** → `video/hub-docking.mp4` (orbital flight, docking, the scout scanning the hull, then the trinity, sealed, span and nest products and the walk through the base to the cocoon sleep capsule)

Both play with a journey readout (phase, route, altitude, speed, time to the main base, passengers; fictional values). To update a film, overwrite its file (H.264, 1280×720 is enough). On-screen lines live in `index.html` under `CINE.shuttle` and `CINE.hub`. The cut-out images are `assets/hub.webp` and `assets/shuttle-diag.webp` (from the team layout mocks).

## Main base 3D model

`assets/hub.glb` is the team's Fusion 360 model of the main base (exported to FBX, converted to glTF, people and furniture simplified). `assets/hub3d.js` gives it materials close to the renders (satin aluminium shell, blue glass, warm interior, light strips) and the solution view draws it live, turning slowly. If WebGL or the file fails, the render image `assets/hub.webp` stays in its place.
