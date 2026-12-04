# i484-slides

[日本語](./README.md)

A [Slidev](https://sli.dev/)-based HTML slide foundation and Agent Skill repository designed for both expressive browser presentations and print-stable 16:9 PDF handouts.

![Presentation Template](./docs/assets/presentation-cover.png)
![Handout Template](./docs/assets/handout-overview.png)

## Highlights

- **Design-Agnostic 16:9 Foundation**: `theme/` defines a fixed `1280×720` frame, 12 layouts, and print-safe CSS without locking you into a single color palette or font family. Each deck configures its own tokens via `slides.md` (`fonts:`) and `style.css` (`--slide-*` CSS variables).
- **Next-Key Motion Vocabulary**: Combine Shiki Magic Move, View Transitions, spatial camera pan/zoom (`CameraStage` / `CameraNode`), `FocusList`, and inline SVG draw/reveal animations (`.i484-draw-line` / `.i484-reveal-scale`).
- **Print-Stable PDF & Playwright Overflow QA**: `@media print` automatically flattens spatial cameras and dimmed states for crisp PDF output, while `scripts/qa-overflow.mjs` verifies zero layout overflow across all slides and exports per-slide PNGs.
- **Built-In Typography & Presentation UX**:
  - **Font & Typography Studio (`F`)**: Unified picker for Web, OS, and local fonts (macOS / Windows / Linux), width & weight grid, Japanese `palt` toggle, independent heading/body/code scale sliders, and one-click save back to `style.css`.
  - **Draggable Popovers**: Drag both the Font Studio and Slidev's native settings popovers away from slide content while previewing.
  - **Customizable Native Laser Size**: Adjust Slidev's built-in laser pointer size directly inside the Settings popover.
  - **Auto Locale Detection**: Localizes Slidev UI chrome to Japanese on `ja` browsers while keeping English UI on non-Japanese browsers.

## Prerequisites

- Node.js 20+
- Playwright Chromium (for overflow QA and PDF export)

## Setup

```bash
git clone https://github.com/ishibashi-c/i484-slides.git
cd i484-slides
npm install
npx playwright-chromium install chromium
```

## Quick Start

### Preview Sample Decks

```bash
# Presentation mode sample
npm run dev:pres

# Handout (PDF) mode sample
npm run dev:handout
```

### Create a New Deck

New decks are scaffolded under `decks/<slug>/` (gitignored by default):

```bash
npm run new -- my-talk --mode presentation
npm run new -- q4-handout --mode handout
```

### Run Playwright Overflow QA

```bash
npm run qa:pres
npm run qa:handout

# For any custom deck
node scripts/qa-overflow.mjs --entry decks/my-talk/slides.md --out .qa-output/my-talk
```

### Export PDF

```bash
npm run export:pres
npm run export:handout

# For any custom deck
node scripts/export-pdf.mjs --entry decks/my-talk/slides.md --out dist/my-talk.pdf --mode presentation
```

## Using as an Agent Skill

`skills/i484-slides/` contains the Agent Skill definition (`SKILL.md` and `references/`). Copy or reference this directory in your coding agent's skills folder (e.g. `~/.agents/skills/i484-slides/`).

## Repository Layout

```text
i484-slides/
├── theme/                  # Local Slidev theme (12 layouts, Font Studio, print CSS, locale UI)
├── scripts/                # Playwright QA, PDF export wrapper, deck scaffolding
├── template/
│   ├── presentation/       # Presentation mode sample deck
│   └── handout/            # Handout (PDF) mode sample deck
├── skills/i484-slides/     # Agent Skill (SKILL.md + references/)
├── docs/assets/            # Screenshots used in README
└── decks/                  # Local working decks (gitignored)
```

## Maintenance Policy

This repository is built for personal use and released under the MIT License. You are welcome to clone, fork, modify, and use it freely. However, Issues, Pull Requests, and individual support requests are not actively maintained—please fork the repository to customize it for your own workflow.

## License

[MIT](./LICENSE)
