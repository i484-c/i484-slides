# i484-slides

[日本語](./README.md)

A [Slidev](https://sli.dev/)-based HTML slide foundation and Agent Skill repository designed for both expressive browser presentations and print-stable 16:9 PDF handouts.

![Presentation Template](./docs/assets/presentation-cover.png)
![Handout Template](./docs/assets/handout-overview.png)

## Highlights

- **i484 House Default Theme**: `theme/` provides a fixed `1280×720` frame, 12 layouts, print-safe CSS, and the i484 "hard nata de coco" + paper slide grammar by default: white paper `#FFFFFF` × ink `#121212` monochrome, flat matte surfaces, 2px / 1px micro-radius, 1px hairlines, and self-hosted house fonts (Source Han Sans JP Heavy / M PLUS Rounded 1c).
- **Deck-Level Overrides**: Each deck can override `--slide-*` variables in `style.css`. When color is needed, pick at most 2 optional Japanese matte pigments (`--slide-pigment-*`) by meaning; the default stays monochrome/ink.
- **5-Vocabulary Motion**: Align curves and timings to ぐにっ (press), すーっ (glide), すとんっ (settle, overshoot <= 0.14), かちっ (confirm), and ころっ (cascade, 30ms stagger), while keeping Shiki Magic Move, View Transitions, spatial camera (`CameraStage` / `CameraNode`), `FocusList`, and inline SVG draw/reveal animations.
- **Print-Stable PDF & Automated QA**: `@media print` flattens spatial cameras, dimmed states, and motion for crisp PDF output. `scripts/qa-overflow.mjs` verifies zero layout overflow across all slides and exports per-slide PNGs; `scripts/audit-slides.mjs` statically audits decorative English kickers, palette contrast, banned gradients/glass, and old motion names.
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
git clone https://github.com/i484patch/i484-slides.git
cd i484-slides
npm install
npx playwright-chromium install chromium
```

The house fonts are self-hosted in `theme/assets/fonts/` (SIL Open Font License 1.1), so the default templates and PDF export require no external font requests.

## Quick Start

### Preview Sample Decks

```bash
# Presentation mode sample (monochrome/ink + one optional pigment accent)
npm run dev:pres

# Handout (PDF) mode sample (paper-safe monochrome/ink)
npm run dev:handout
```

### Create a New Deck

New decks are scaffolded under `decks/<slug>/` (gitignored by default):

```bash
npm run new -- my-talk --mode presentation
npm run new -- q4-handout --mode handout
```

### Static Audit & Playwright Overflow QA

```bash
# Static audit of theme and templates
npm run audit

# Playwright QA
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
├── theme/                  # Local Slidev theme (house tokens, 12 layouts, self-hosted fonts, print CSS, locale UI)
├── scripts/                # Static audit, Playwright QA, PDF export wrapper, deck scaffolding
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

[MIT](./LICENSE) (bundled fonts are under the SIL Open Font License 1.1; see `theme/assets/fonts/README.md`)
