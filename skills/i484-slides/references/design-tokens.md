# Design Tokens & Typography Guide

`i484-slides` の `theme/` はデザインを固定しません。各デッキ制作時に `slides.md` の `fonts:` と `style.css` の CSS 変数で世界観を定義します。

## 1. CSS 変数トークン契約

デッキの `style.css` で以下の変数を上書きします（未指定の項目はニュートラルな既定値にフォールバックします）。

```css
:root {
  /* Palette */
  --slide-bg: #f8f8f6;
  --slide-surface: #ffffff;
  --slide-surface-subtle: #f1f0ec;
  --slide-fg: #161615;
  --slide-fg-muted: #5a5955;
  --slide-accent: #1d4ed8;
  --slide-accent-soft: color-mix(in srgb, var(--slide-accent) 12%, var(--slide-surface));
  --slide-accent-contrast: #ffffff;
  --slide-border: color-mix(in srgb, var(--slide-fg) 14%, transparent);
  --slide-border-strong: color-mix(in srgb, var(--slide-fg) 28%, transparent);

  /* Typography */
  --slide-font-sans: "IBM Plex Sans JP", "Hiragino Kaku Gothic ProN", sans-serif;
  --slide-font-display: var(--slide-font-sans);
  --slide-font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, monospace;

  /* Geometry */
  --slide-radius: 6px;
  --slide-radius-sm: 3px;

  /* Optional SVG Art Palette (loose-coupled hook for i484-svg-art etc.) */
  --slide-art-1: #e99db4;
  --slide-art-2: #da684e;
  --slide-art-3: #e2ae55;
  --slide-art-4: #8eaab9;
  --slide-art-5: #46877b;
}
```

> インライン `<svg>` アートをスライドの配色トークンに追従させたい場合は、ラッパー要素に `.i484-art-slot` クラスを付与すると `--art-bg` / `--art-light` / `--art-1`〜`--art-5` が自動的に `--slide-*` へマッピングされます。

> ダーク基調のデッキでは `slides.md` のヘッドマターに `colorSchema: dark` を指定し、`style.css` では `:root, html.dark { ... }` として定義すると開発時・PDF 出力時ともに安定します。

---

## 2. 日本語・欧文フォント選定カタログ（SIL OFL 中心）

反射的に 1 種類のフォントへ固定せず、スライドの性格に合わせて選定します。**ウェイト（例：`400,500,700`）を明示指定**して擬似ボールドによる文字幅ズレを防ぎます。

| テイスト・用途 | 推奨ペア（見出し / 本文 / 等幅） | `slides.md` の `fonts:` 指定例 |
|---|---|---|
| **技術登壇・設計レビュー**（精密・モダン） | `IBM Plex Sans JP` + `IBM Plex Mono` | `sans: IBM Plex Sans JP:400,500,700`<br>`mono: IBM Plex Mono:400,600` |
| **配布資料・報告書**（高視認性・ユニバーサル） | `BIZ UDPGothic` + `IBM Plex Mono` | `sans: BIZ UDPGothic:400,700`<br>`mono: IBM Plex Mono:400,600` |
| **エディトリアル・企画提案**（知性・品格） | 見出し `Zen Old Mincho` / 本文 `Zen Kaku Gothic New` | `serif: Zen Old Mincho:500,700`<br>`sans: Zen Kaku Gothic New:400,500,700` |
| **モダン明朝・ストーリー**（柔らかさ＋端正さ） | 見出し `Shippori Mincho` / 本文 `M PLUS 2` | `serif: Shippori Mincho:500,700`<br>`sans: M PLUS 2:400,500,700` |
| **軽快・ワークショップ**（親しみやすい幾何学） | `Zen Maru Gothic` + `JetBrains Mono` | `sans: Zen Maru Gothic:400,500,700`<br>`mono: JetBrains Mono:400,600` |

### 見出しだけ明朝・別書体にする場合
`slides.md` で `serif` と `sans` を両方読み込み、`style.css` で以下のように分けます：

```css
:root {
  --slide-font-display: "Zen Old Mincho", "Hiragino Mincho ProN", serif;
  --slide-font-sans: "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif;
}
```

### オフライン・厳密再現が必要な場合
ネットワーク非依存で確実にフォントを埋め込みたい場合は、`@fontsource/ibm-plex-sans-jp` 等の Fontsource パッケージを追加し、`style.css` から `@import` します。

---

## 3. 配色設計のチェックポイント

- **本文コントラスト**：`--slide-fg` と `--slide-bg` / `--slide-surface` は WCAG AA（4.5:1 以上）を確保する。
- **アクセントの抑制**：アクセント色は 1 色に絞り、意味のある強調（キッカー・現在位置・注目枠・数値）にだけ使う。
- **配布 PDF の配慮**：紙面印刷を想定する配布資料では、極端な黒背景を避け、明るい `--slide-bg`（白〜生成り・ライトグレー）を基調にする。
