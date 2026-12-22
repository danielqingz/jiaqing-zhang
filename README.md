# Jiaqing Zhang

My personal website for research in critical care AI, open-source software, and engineering projects. The site includes an interactive pixel lab, a searchable publication list, and English and Chinese versions.

## Development

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:4317](http://127.0.0.1:4317). Refresh after editing files in `src` or `public`. Restart the server after changing build scripts.

- `npm test` runs the TypeScript checks, builds the production site, and verifies static assets and legacy links.
- To run the optional interaction tests, install `jsdom` with `npm install --no-save --package-lock=false jsdom@21.1.2` and run `node --test tests/ui.cjs`.
- `npm run build` renders the site to `dist/`. The output can be served by any static host.
- After a build, `node preview.mjs` creates a standalone copy for offline review.

## Content

The profile links, projects, and roles live in `src/data.ts`. Earlier papers are in `src/archive.json`. The bilingual page is in `src/App.tsx` and the interactive illustrations are in `src/Graphics.tsx`. The research demos use synthetic signals.

The public résumé is in `public/Jiaqing-Zhang-Resume.pdf`. Its editable source is in `resume/resume.tex` and compiles with pdfLaTeX.

## Publishing

The `main` branch contains the source. The `gh-pages` branch contains the contents of `dist/` at its root. Run `npm run publish:pages` to test and publish a new build. The command uses a temporary worktree and a regular fast-forward push. It leaves the source branch checked out.

For GitHub Pages, select **Deploy from a branch** and choose **gh-pages** and **/(root)** in [Pages settings](https://github.com/danielqingz/jiaqing-zhang/settings/pages). For another host, use `npm ci && npm run build` with `dist` as the output directory. Old publication, work and project links have static redirects.

## Credits

Design inspiration includes [Nim](https://github.com/ibelick/nim), [Magic UI Portfolio](https://github.com/magicuidesign/portfolio) and [Brittany Chiang](https://github.com/bchiang7/v4). The pixel office illustration comes from my [OpenCompany](https://github.com/danielqingz/OpenCompany) project. Its MIT license and third-party notices are included in `public/`.
