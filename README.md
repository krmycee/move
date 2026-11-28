# MOVE — Disaster map, 2085

Interactive climate-migration map for the MOVE studio project (IEU Industrial Design).

Live: https://krmycee.github.io/move/

## How the site flows

1. The intro film (`video/intro.mp4`) plays first.
2. When it ends, the logo, slogan and wordmark appear over the globe the film lands on.
3. **Open the map** opens the globe with the six regions; each region plays its own film from `video/`.

## Adding the solution (shuttle) film

The **Watch the solution** button is already built and hidden. It appears by itself once the film is in the repo:

1. Export the film as MP4 (H.264, 1280×720 is enough) and name it `shuttle.mp4`.
2. Put it in the `video/` folder and push.
3. Optional: add on-screen lines in `index.html` — search for `CINE.launch` and fill `lines` with `[from seconds, to seconds, 'text']` entries.
