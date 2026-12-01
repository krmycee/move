# MOVE — Disaster map, 2085

Interactive climate-migration map for the MOVE studio project (IEU Industrial Design).

Live: https://krmycee.github.io/move/

## How the site flows

1. The intro film (`video/intro.mp4`) plays first.
2. When it ends, the logo, slogan and wordmark appear over the globe the film lands on.
3. **Open the map** opens the globe with the six regions; each region plays its own film from `video/`.

## Solution (shuttle) film

**Watch the solution** plays `video/shuttle.mp4` (the shuttle crossing low Earth orbit and docking upright at the ring base) with a journey readout on top: phase, route, altitude, speed, time to the main base and passengers (fictional values, about 4 minutes from departure hub to main base).

To replace the film, overwrite `video/shuttle.mp4` (H.264, 1280×720 is enough). On-screen lines live in `index.html` under `CINE.launch` as `[from seconds, to seconds, 'text']`. Deleting the file hides the button again.
