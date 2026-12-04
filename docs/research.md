# GitHub Pages support for Next.js

Verified December 4, 2026.

**GitHub Pages supports Next.js sites built as static exports.** GitHub Pages serves HTML, CSS, and JavaScript. Set `output: 'export'` in the Next.js configuration and run `next build` to generate the deployable files in `out/`. [GitHub Pages hosting](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)

The published site has no request-time Next.js server. Features such as request-time rendering, Server Actions, and default on-demand image optimization require another hosting model. The ASCII heart is generated at build time and fits static hosting. [Static export limitations](https://nextjs.org/docs/app/guides/static-exports#unsupported-features)

A project site normally lives at `https://<owner>.github.io/<repository>/`. The workflow reads the actual site prefix from the Pages configuration and passes it into Next.js as `basePath` at build time. Root-level sites use an empty prefix. [GitHub Pages site types](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#types-of-github-pages-sites) · [Next.js basePath](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath) · [Configure Pages action](https://github.com/actions/configure-pages/blob/main/action.yml)

Use GitHub Actions as the publishing source. The workflow builds the export, uploads `out/` as a Pages artifact, and deploys it. [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
