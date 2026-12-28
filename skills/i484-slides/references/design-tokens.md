# Design Tokens & Typography Guide

`i484-slides` の `theme/` は **i484 ハウス既定テーマ**を持ちます。既定は「硬いナタデココ」＋紙面スライド文法のモノクロ/インク（白紙 `#FFFFFF` × インク `#121212`）、フラットマット、2px / 1px マイクロ角丸、1px ヘアライン、セルフホスト書体です。デッキ単位で `style.css` の `--slide-*` 変数により上書きできます。

## 1. CSS 変数トークン契約（ハウス既定）

```css
:root {
  /* Palette: i484 house light (paper white + ink) */
  --slide-bg: #ffffff;
  --slide-surface: #ffffff;
  --slide-surface-subtle: #f7f7f7;
  --slide-fg: #121212;
  --slide-fg-muted: #595959;
  --slide-accent: #121212;
  --slide-accent-soft: color-mix(in srgb, var(--slide-accent) 8%, var(--slide-surface));
  --slide-accent-contrast: #ffffff;
  --slide-border: #e5e5e5;
  --slide-border-strong: #d4d4d4;

  /* Typography: self-hosted house fonts (theme/styles/fonts.css) */
  --slide-font-display: "Source Han Sans JP Heavy", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", sans-serif;
  --slide-font-sans: "YuGothic", "Yu Gothic", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", sans-serif;
  --slide-font-mono: "M PLUS Rounded 1c", ui-monospace, "SFMono-Regular", Menlo, Monaco, Consolas, monospace;
  --slide-weight-display: 900;
  --slide-weight-sans: 400;
  --slide-weight-bold: 700;
  --slide-font-variant-numeric: tabular-nums;

  /* Geometry: 2px / 1px micro-radius, 1px hairlines, flat matte */
  --slide-radius: 2px;
  --slide-radius-sm: 1px;
  --slide-hairline: 1px;
  --slide-shadow: 0 1px 0 rgba(18, 18, 18, 0.06);

  /* Motion: 5 vocabulary */
  --slide-ease-guni: cubic-bezier(0.2, 0, 0.2, 1);       /* ぐにっ press */
  --slide-ease-glide: cubic-bezier(0.2, 0.9, 0.3, 1);    /* すーっ glide */
  --slide-ease-suton: cubic-bezier(0.22, 1.14, 0.36, 1); /* すとんっ settle <= 0.14 */
  --slide-ease-kachi: cubic-bezier(0.2, 0, 0.2, 1);      /* かちっ confirm */
  --slide-ease-koro: var(--slide-ease-glide);            /* ころっ cascade */
  --slide-ease: var(--slide-ease-glide);
  --slide-duration-press: 90ms;
  --slide-duration-fast: 140ms;
  --slide-duration-base: 320ms;
  --slide-duration-settle: 380ms;
  --slide-duration-confirm: 140ms;
  --slide-duration-camera: 640ms;
  --slide-stagger: 30ms;
}
```

ダークテーマ（`html.dark`）は中立グレー系の等価値（`--slide-bg: #121212`, `--slide-surface: #1a1a1a`, `--slide-fg: #f5f5f5`, `--slide-accent: #f5f5f5` など）になります。反転面は `--slide-invert-*` と `.i484-tone-invert` で切り替わります。

### デッキ単位の上書きルール

- 上書きは `decks/<slug>/style.css` の `:root { ... }`（ダーク基調なら `:root, html.dark { ... }`）で行います。
- **既定はモノクロ/インク**です。色を使う場合は下記の和顔料 12 色から**意味のあるアクセントを最大 2 色**だけ選びます（例：主アクセント 1 色＋警告/強調 1 色）。装飾目的で 3 色以上を混ぜません。
- 強いグラデーション、ガラス（`backdrop-filter`）、浮遊する強い影は使いません。カードを使う場合も 1px ヘアライン＋2px 角丸＋フラットな面にします。
- 書体は既定のセルフホスト書体を使います。別書体に差し替える場合のみ `style.css` で `--slide-font-*` を上書きし、ライセンスとウェイトを明示します。

### 任意の和顔料 12 色（`--slide-pigment-*`）

墨インキ `#161616` / 白インキ `#FFFFFF` とのコントラスト比（WCAG）付き。テキストやアイコンのインキ色は `--slide-pigment-<name>-ink` を使います。

| Token | 色 | Hex | 白インキ | 墨インキ | 用途の例 |
|---|---|---|---|---|---|---|---|
| `--slide-pigment-shu` | 朱 | `#C23B2B` | 5.31:1 | 3.53:1 | 主アクセント・警告 |
| `--slide-pigment-koubai` | 紅梅 | `#D13267` | 4.81:1 | 3.89:1 | 強調・差分 |
| `--slide-pigment-kaki` | 柿 | `#B8542C` | 4.84:1 | 3.87:1 | 補助アクセント |
| `--slide-pigment-oudo` | 黄土 | `#D6941E` | 2.59:1 | **7.24:1** | 墨インキ専用の面・バッジ |
| `--slide-pigment-kihada` | 木肌 | `#DFDF24` | 1.43:1 | **13.13:1** | 墨インキ専用のハイライト |
| `--slide-pigment-wakakusa` | 若草 | `#537D25` | 4.85:1 | 3.86:1 | 成功・成長 |
| `--slide-pigment-fukamidori` | 深緑 | `#22734E` | 5.78:1 | 3.24:1 | 安定・完了 |
| `--slide-pigment-seiji` | 青磁 | `#1F7578` | 5.42:1 | 3.46:1 | 情報・補助 |
| `--slide-pigment-asagi` | 浅葱 | `#2C749E` | 5.12:1 | 3.66:1 | リンク・図解 |
| `--slide-pigment-ai` | 藍 | `#255091` | 7.97:1 | 2.35:1 | 構造・技術 |
| `--slide-pigment-fujizumi` | 藤泉 | `#5F518A` | 6.93:1 | 2.70:1 | 注釈・メタ |
| `--slide-pigment-haicha` | 灰茶 | `#6B6054` | 6.13:1 | 3.06:1 | 地味な補助・紙面の濃淡 |

使用例：

```css
:root {
  --slide-accent: var(--slide-pigment-shu);
  --slide-accent-soft: color-mix(in srgb, var(--slide-accent) 8%, var(--slide-surface));
}
```

> インライン `<svg>` アートをスライドの配色トークンに追従させたい場合は、ラッパー要素に `.i484-art-slot` クラスを付与すると `--art-bg` / `--art-light` / `--art-1`〜`--art-5` が自動的に `--slide-*` へマッピングされます。

---

## 2. セルフホスト書体とフォント選定

ハウス既定の書体は `theme/assets/fonts/` に同梱し、`theme/styles/fonts.css` の `@font-face` で読み込みます（SIL Open Font License 1.1）。既定テンプレートは `slides.md` の `fonts:` を省略でき、外部フォント通信なしで表示・PDF 書き出しができます。

| 役割 | 書体 | 用途 |
|---|---|---|
| 見出し（display） | Source Han Sans JP Heavy（源ノ角ゴシック JP Heavy） | H1〜H4・数値見出し。極太の墨文字で紙面に主役を作る |
| 本文（sans） | YuGothic / Yu Gothic / Hiragino Kaku Gothic ProN / Hiragino Sans / Noto Sans JP | 本文・リスト・表・ラベル |
| 数字・コード・注釈（mono） | M PLUS Rounded 1c Medium / Bold（tabular-nums） | 数値・ページ番号・コード・短い機能ラベル |

別書体に差し替えたい場合は、`style.css` で `--slide-font-display` / `--slide-font-sans` / `--slide-font-mono` を上書きします。`slides.md` の `fonts:` で外部書体を読み込む場合は、**ウェイト（例：`400,500,700`）を明示指定**し、ライセンスを確認します。

---

## 3. 配色設計のチェックポイント

- **本文コントラスト**：`--slide-fg` と `--slide-bg` / `--slide-surface` は WCAG AA（4.5:1 以上）を確保する。ハウス既定は 18.73:1、`--slide-fg-muted` は 7.00:1。
- **アクセントの抑制**：色は最大 2 色まで。意味のある強調（現在位置・注目枠・数値・警告）にだけ使い、既定はモノクロ/インクのままにする。
- **顔料インキ**：上の表に従い、白インキが 4.5:1 未満の `oudo` / `kihada` は墨インキ専用にする。
- **配布 PDF の配慮**：紙面印刷を想定する配布資料では、極端な黒背景を避け、白〜ライトグレーの明るい紙面と高コントラストを維持する。
