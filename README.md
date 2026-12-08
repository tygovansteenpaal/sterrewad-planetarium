# Noorderlicht Planetarium

A concept site for **Noorderlicht**, a fictional planetarium on the edge of the Wadden Sea. Scroll from Earth to Neptune through a warp speed starfield while each planet appears in 3D.

**Live:** https://tygovansteenpaal.github.io/noorderlicht-planetarium/

![Noorderlicht Planetarium](public/images/nl-aurora.jpg)

The planetarium and its shows are made up. The planet figures are real, rounded from the NASA planetary fact sheet.

## Stack

- **Three.js** for the starfield and the planets
- **TypeScript** without a UI framework
- **Vite** for the dev server and build
- **GitHub Actions** builds and deploys to GitHub Pages

## Features

- Warp starfield where the speed follows how fast you scroll
- One 3D planet per section, with a procedural canvas texture (bands for the giants, craters for the rocky planets, rings for Saturn)
- The planet swaps, shrinks and grows as each section reaches the middle of the screen
- Camera parallax on mouse move
- Ambient drone generated with the Web Audio API, off until you click
- Works on phones, with the planet above the text

## Project structure

```
src/
  main.ts                  wires the scene, sections and UI together
  style.css
  data/
    planets.ts             planet figures and colours
    shows.ts               shows and links
  scene/
    Scene.ts               renderer, camera, lights, loop
    Starfield.ts           warp starfield
    PlanetView.ts          the planet sphere, halo and rings
    planetTexture.ts       procedural planet textures
  ui/
    planets.ts             planet sections and scroll tracking
    audio.ts               generated ambient sound
    reveal.ts              fade in on scroll
public/images/             images generated with Higgsfield
.github/workflows/         build and deploy
```

## Run it locally

```bash
npm install
npm run dev
```

Build with `npm run build`. The output goes to `dist/`.

## Credits

Concept, design and code by [Tygo van Steenpaal](https://github.com/tygovansteenpaal). Images generated with Higgsfield. Planet data from NASA.
