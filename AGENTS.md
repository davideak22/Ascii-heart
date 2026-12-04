# ASCII Heart

## Project outline

Build and maintain a one-page Next.js art site for GitHub Pages. The entire page centers a red heart made of literal `#` characters on black, with a subtle terminal-like glow and scanlines.

- Keep the drawing in `app/page.js` and preserve its whitespace.
- Keep the responsive layout and CRT styling in `app/globals.css`.
- Preserve the accessible description and validate the shape at narrow and wide viewport sizes.
- Keep every route compatible with `output: 'export'`. The Pages workflow builds with the deployment's base path and publishes `out/`.

Use Node.js 24. Install with `npm ci`, develop with `npm run dev`, and verify changes with `npm run build`.

See the [project outline](docs/outline.md), [hosting research](docs/research.md), and [tech stack](docs/tech-stack.md).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
