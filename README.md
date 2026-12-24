# Presentation Design Studio

A visual workspace for building polished, presentation-ready decks. The repository combines several complementary presentation engines, export tools, icon systems, design themes, and optional AI generators.

## Included tools

| Tool | Purpose | Start |
| --- | --- | --- |
| [Slidev](https://github.com/slidevjs/slidev) | Markdown/Vue authoring, presenter mode, and slide export | `npm run slides` |
| [Reveal.js](https://github.com/hakimel/reveal.js) | Interactive browser presentations | `npm run reveal` |
| [Marp](https://github.com/marp-team/marp) | Markdown-to-slides workflow | `npm run marp:html` |
| [impress.js](https://github.com/impress/impress.js) | CSS-transform-based spatial presentations | `npm run impress` |
| [PptxGenJS](https://github.com/gitbrent/PptxGenJS) | Generate editable PowerPoint files | `npm run pptx:example` |
| [Lucide](https://github.com/lucide-icons/lucide) | Consistent icon system | Used in the studio UI |
| [Iconify](https://github.com/iconify/iconify) | Access to many icon collections | Available as a Vue integration |

The engines are complementary options, not one huge editor. Use Slidev for the main authoring workflow, Reveal.js or impress.js for web-native motion, Marp for straightforward Markdown decks, and PptxGenJS when you need programmatic editable PowerPoint output.

## Optional AI presentation tools

- [Presenton](https://github.com/presenton/presenton) is a separate self-hosted AI presentation app. A Docker Compose file is included; see `docs/OPTIONAL_AI_TOOLS.md`.
- [AutoPPT](https://github.com/xingjunm/autoppt) is an AI-agent skill and HTML courseware engine. It is installed separately into a Codex project; see `docs/OPTIONAL_AI_TOOLS.md`.

These two projects are intentionally not copied into this repository as npm dependencies: they have their own runtimes and setup requirements.

## Quick start

Requirements: Node.js 22.22.0 or newer and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Vite.

## Other commands

- `npm run build` — type-check and build the studio.
- `npm run slides` — run the Slidev starter deck.
- `npm run ocean` — run the ocean-themed 8-slide deck with photo and watercolor imagery.
- `npm run ocean:build` — build the Ocean Editorial deck.
- `npm run ocean:pdf` — export the Ocean Editorial deck to PDF.
- `npm run ocean:pptx` — export editable PowerPoint.
- `npm run ocean:html` — export a self-contained HTML presentation.
- `npm run slides:build` — build the Slidev deck.
- `npm run slides:export` — export the Slidev deck to PowerPoint.
- `npm run reveal` — run the Reveal.js demo.
- `npm run impress` — run the impress.js demo.
- `npm run marp:html` — convert the Marp sample to HTML.
- `npm run pptx:example` — generate a PowerPoint example with PptxGenJS.

## Project structure

```
src/
  reveal/           Reveal.js demo entry and styles
  styles/           design tokens and global styles
  App.vue           studio dashboard and theme switcher
slides/
  index.md          Slidev starter deck
  marp.md           Marp starter deck
scripts/
  export-pptx.mjs   editable PowerPoint example
docs/               setup notes and asset sources
.github/workflows/  automated build check
```

## Visual directions

- **Editorial Light** — warm off-white, expressive typography, modular cards.
- **Midnight** — deep navy with restrained electric accents.
- **Neon Studio** — black, white, and neon green (#B7FF00).

Choose a direction per presentation; no single palette is forced onto every deck.

## Development

GitHub Actions runs a build on pushes to `main` and pull requests. To run the same check locally:

```bash
npm install
npm run build
```

## License

The studio code is MIT. Third-party dependencies and assets retain their respective licenses; review each source before redistributing exported material.


For the Ocean Editorial deck, first install Chromium once with `npx playwright install chromium`, then run one of:

```bash
npm run ocean:pdf
npm run ocean:pptx
npm run ocean:html
```
