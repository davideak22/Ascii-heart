# ASCII heart project outline

## Experience

Open the homepage to a single red heart made from literal `#` characters, centered on a black screen. Low-contrast scanlines and a restrained red glow evoke a CRT terminal. The composition scales to fit phones and desktops. The hash characters and their glow fade into the dark background around the mouse pointer, then return to full brightness when it leaves. The effect respects reduced-motion preferences.

## Implementation

- Place the ASCII art in a preformatted element so leading spaces and line breaks define the silhouette.
- Give the artwork a single accessible description so screen readers can announce its meaning.
- Center the artwork in the viewport and check the silhouette on desktop, narrow mobile, and short landscape screens.
- Build a static export and verify that its assets resolve both at the domain root and under a repository prefix.

## Publishing

1. Add the project to its GitHub repository and select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**.
2. Push to `main` or run **Deploy to GitHub Pages** from the **Actions** tab.
3. Open the URL reported by the deployment job and verify that the heart is centered, red, and fully visible.

See [hosting research](research.md) and [tech stack](tech-stack.md).
