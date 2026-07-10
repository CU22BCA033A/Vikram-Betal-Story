# Vikram & Betal — Tales of the Vetala

A bright, colorful, fully-3D storytelling site built for kids around the
classic Indian frame-tale of King Vikramaditya and the riddle-loving spirit
Betal. The intro, the story-selection hub, the "journey" transition, and each
of the 25 tales are real Three.js environments with their own lighting,
terrain, particles, and camera movement — not static images or normal page
loads.

## What's here

- **Intro** — a colorful, sunlit clearing around a lush, friendly banyan tree,
  narrated beat by beat, telling the origin of the pact between Vikram and Betal.
- **Story selection hub** — 25 glowing 3D portals arranged in rings around the
  banyan tree, each colored and iconed to match its tale.
- **Journey transition** — a ~3.6s cinematic flythrough (light tunnel, camera FOV
  punch, procedural whoosh sound) between choosing a story and arriving in its
  world, colored to the destination.
- **All 25 tales**, each told in a few short, simple beats and ending in a
  Betal riddle (except the finale, which flips the pattern — Betal warns
  Vikram instead of asking him something).
- **10 reusable 3D environment "kits"** — Royal Court, Enchanted Forest, Magic
  Garden, Temple Shrine, Desert Kingdom, Treasury Vault, River Village,
  Mountain Path, Night Spirits, and the finale's Yogi's Cave — each dressed
  per-story with that story's colors so 25 tales don't need 25 bespoke scenes.
- **Sound on every interaction** — Next/Back, riddle reveal, portal hover/select,
  all wired to a tiny procedural chime engine.
- **Optional voice narration** — a speaker toggle reads each beat aloud with
  the browser's built-in text-to-speech, nudging rate/pitch by the beat's mood
  (calm / rising / dramatic / resolve) for a bit of emotional shading.

## Stack

- [Vite](https://vite.dev) + React + TypeScript
- [Three.js](https://threejs.org) via [`@react-three/fiber`](https://docs.pmnd.rs/react-three-fiber) and [`@react-three/drei`](https://github.com/pmndrs/drei)
- [`@react-three/postprocessing`](https://github.com/pmndrs/react-postprocessing) for bloom/vignette
- [GSAP](https://gsap.com) for the cinematic camera transition timeline
- [Motion](https://motion.dev) (the framer-motion successor) for 2D UI overlay animation
- [Zustand](https://github.com/pmndrs/zustand) for scene/narration state shared between the Canvas and the HTML overlay
- Procedural audio via the Web Audio API (`src/audio/soundManager.ts`) — every
  ambient drone, chime, and whoosh is synthesized, no audio files shipped.
- Voice narration via the browser's built-in `SpeechSynthesis` API
  (`src/audio/narrator.ts`) — no API keys, no cloud TTS service.

All geometry is procedural (primitives, generated terrain, particle systems,
a hand-rolled gradient-sky shader) — there are no external 3D model files or
textures to fetch, so the whole thing runs from source with `npm install`.

## Running it

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build locally
npm run lint     # oxlint
```

## Project layout

```
src/
  data/stories.ts          all 25 stories' metadata + narration/riddle text
  store/useStore.ts        scene state machine (intro/selection/transition/story)
  audio/soundManager.ts    procedural ambient drones + SFX
  audio/narrator.ts        optional spoken narration (Web Speech API)
  scenes/
    IntroScene.tsx         3D banyan-tree intro
    SelectionScene.tsx     3D story-portal hub (25 portals in 3 rings)
    TransitionScene.tsx    cinematic journey flythrough
    shared/                reusable 3D building blocks (camera drift, gradient
                            sky, atmosphere/fog, banyan tree, character
                            silhouette, torches, clouds, story portals)
    kits/                  the 10 reusable environment kits, each taking a
                            `storyId` prop and dressing itself from that
                            story's color/data
  components/              HTML overlay UI (narration box, riddle card, top bar,
                            error boundary around the 3D canvas)
```

### Adding another tale

1. Add a `StoryMeta` entry to `STORIES` in `src/data/stories.ts` — title, icon,
   an `environment` kit id, colors, narration beats, and a riddle.
2. That's it. The selection hub, transition, narration overlay, and riddle UI
   all read from `STORIES` automatically, and the story renders inside
   whichever kit you assigned it to.

### Adding a new environment kit

1. Create `src/scenes/kits/YourKitScene.tsx` — a component taking `{ storyId }`,
   using `useStoryProgress(storyId)` plus the shared toolkit in `src/scenes/shared/`.
2. Register it in `src/scenes/kits/registry.tsx` under a new `EnvironmentId`.

## Performance & reliability notes

- Environment kits are code-split (`React.lazy`) and preloaded the moment a
  portal is hovered/clicked, so the ~3.6s journey transition has time to warm
  the module cache.
- On devices that look low-powered (coarse pointer + small screen, or ≤4 CPU
  cores), the app drops shadow maps, pixel ratio, and post-processing cost
  automatically (`src/utils/perf.ts`).
- A `SceneErrorBoundary` wraps the 3D canvas so a rendering hiccup shows a
  friendly "try again" screen instead of a blank page.
- Portal ring/disc materials intentionally avoid per-instance custom shaders
  (e.g. `MeshDistortMaterial`) since 25 of them compiling at once is real cost
  on lower-end devices — they're animated standard materials instead.
