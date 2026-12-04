# ASCII Heart

[![ASCII Heart, an interactive digital love letter, beside a glowing red ASCII heart](docs/ascii-heart-banner.svg)](https://davideak22.github.io/Ascii-heart/)

A small digital love letter that opens as a Matrix-inspired terminal in Hungarian. Step through its messages to reveal a glowing red heart made entirely of `#` characters.

**[Open the live demo](https://davideak22.github.io/Ascii-heart/)**

Hover, click, tap, or drag across the heart to make ripples. A two-dimensional wave simulation moves and shades the characters, letting ripples overlap and fade back to a still heart. The experience respects reduced-motion preferences.

## Run locally

Requires Node.js 24 and npm. From the repository directory, run:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) in your browser.

## Test and build

```sh
node --test app/intro/progression.test.mjs app/water/simulation.test.mjs
npm run build
```

The tests cover the terminal's progression and cooldowns, plus wave propagation, interference, and settling. The Next.js build exports the static site to `out/`. GitHub Actions deploys that directory to GitHub Pages on pushes to `main`.

See the [project outline](docs/outline.md), [tech stack](docs/tech-stack.md), and [GitHub Pages research](docs/research.md) for more detail.
