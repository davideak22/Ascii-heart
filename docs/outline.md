# ASCII heart project outline

## Experience

Open the homepage to a Hungarian terminal dialogue. Reveal its eight lines one at a time, wait two seconds after each, then choose the final entry button. Each fresh visit starts the dialogue over.

After the terminal fades, the page reveals a single red heart made from literal `#` characters, centered on a black screen. Low-contrast scanlines and a restrained red glow evoke a CRT terminal. The composition scales to fit phones and desktops. Move the mouse, tap, or drag across the heart to disturb a simulated water surface. The waves overlap, lose energy at the edges, and fade to the original artwork. The effect respects reduced-motion preferences.

## Implementation

- Place the ASCII art in a preformatted element so leading spaces and line breaks define the silhouette.
- Simulate and render waves only while the heart is disturbed and visible. Pointer Events support simultaneous fingers, and the water settings live in `app/water/config.mjs`.
- Give the artwork a single accessible description so screen readers can announce its meaning.
- Center the artwork in the viewport and check the silhouette on desktop, narrow mobile, and short landscape screens.
- Build a static export and verify that its assets resolve both at the domain root and under a repository prefix.

## Publishing

1. Add the project to its GitHub repository and select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**.
2. Push to `main` or run **Deploy to GitHub Pages** from the **Actions** tab.
3. Open the URL reported by the deployment job and verify that the heart is centered, red, and fully visible.

See [hosting research](research.md) and [tech stack](tech-stack.md).
