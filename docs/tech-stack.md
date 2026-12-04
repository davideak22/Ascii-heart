# Tech stack

| Layer | Choice | Purpose |
| --- | --- | --- |
| Framework | Next.js 16 App Router and React 19 | Render one page to static HTML at build time. |
| Source | JavaScript and JSX | Keep the component and the ASCII artwork readable. |
| Styling | CSS and a system monospace font | Preserve character alignment and create a red CRT glow on black. |
| Build | Node.js 24 and npm | Install pinned dependencies with `npm ci` and export with `npm run build`. |
| Hosting | GitHub Pages and GitHub Actions | Publish the `out/` artifact and set the site's build-time base path. |

Run `npm ci` and `npm run dev` for local development. Run `npm run build` for a production static export.
