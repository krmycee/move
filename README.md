# MOVE — Disaster map, 2085

Interactive climate-migration map for the MOVE studio project (IEU Industrial Design).

Live: https://krmycee.github.io/move/

## How the site flows

1. The intro film (`video/intro.mp4`) plays first.
2. When it ends, the logo, slogan and wordmark appear over the globe the film lands on.
3. **Open the map** opens the globe with the six regions; each region plays its own film from `video/`.

## Solution view (main base + shuttle)

On the map, the small transfer shuttle in the top-right corner opens the solution view: Earth slides to the top-left and recedes, the shuttle flies to the centre and the main base appears behind it on the right.

- Click the **shuttle** → `video/shuttle-flight.mp4` (the flight in low Earth orbit)
- Click the **main base** → `video/hub-docking.mp4` (the shuttle turns upright and docks)

Both play with a journey readout (phase, route, altitude, speed, time to the main base, passengers; fictional values). To update a film, overwrite its file (H.264, 1280×720 is enough). On-screen lines live in `index.html` under `CINE.shuttle` and `CINE.hub`. The cut-out images are `assets/hub.webp` and `assets/shuttle-diag.webp` (from the team layout mocks).
