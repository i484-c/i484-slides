# i484-slides

[English](./README.en.md)

[Slidev](https://sli.dev/) をベースに、ブラウザ上で動くプレゼンテーションと、印刷・PDF 出力で崩れない 16:9 配布資料を両立させるための HTML スライド基盤および Agent Skill リポジトリです。

![プレゼンテーション見本](./docs/assets/presentation-cover.png)
![配布資料見本](./docs/assets/handout-overview.png)

## 主な特徴

- **デザイン非固定の 16:9 基盤**: `theme/` は固定 16:9（`1280×720`）の骨格、12 種類のレイアウト、印刷保護 CSS のみを提供します。配色や書体はデッキごとの `slides.md`（`fonts:`）と `style.css`（`--slide-*` 変数）で自由に定義できます。
- **「次へ」キーで進行する演出語彙**: Shiki Magic Move、View Transitions、空間カメラ（`CameraStage` / `CameraNode`）、`FocusList`、インライン SVG 描画アニメーション（`.i484-draw-line` / `.i484-reveal-scale`）を組み合わせて使えます。
- **PDF 安定出力と Playwright 自動 QA**: `@media print` による印刷保護とモーションの自動平坦化に加え、`scripts/qa-overflow.mjs` で全スライドのはみ出し検知と PNG スクリーンショット出力を行います。
- **発表・日本語組版 UI 拡張**:
  - `F` キーまたは下部ナビバーから開ける **フォント・組版パネル**（Web / OS / ローカル書体の統合切替、字幅・太さグリッド、約物詰め `palt`、見出し・本文・コードの独立倍率調整、`style.css` への保存）
  - フォントパネルおよび Slidev 標準設定パネルの **ドラッグ移動**
  - Slidev 標準レーザーポインターの **サイズ調整スライダー**
  - 日本語ブラウザ環境での **Slidev UI ローカライズ**（英語環境では標準の英語 UI を維持）

## 動作環境

- Node.js 20 以上
- Playwright Chromium（QA 検証および PDF 書き出しを行う場合）

## セットアップ

```bash
git clone https://github.com/ishibashi-c/i484-slides.git
cd i484-slides
npm install
npx playwright-chromium install chromium
```

## 使い方

### 見本デッキのプレビュー

```bash
# プレゼンモード見本
npm run dev:pres

# 配布資料（PDF）モード見本
npm run dev:handout
```

### 新規デッキの作成

新規デッキは `decks/<slug>/` 配下に作成されます（`decks/` は `.gitignore` 対象です）。

```bash
# プレゼン用
npm run new -- my-talk --mode presentation

# 配布資料用
npm run new -- q4-handout --mode handout
```

### Playwright オーバーフロー検証

```bash
npm run qa:pres
npm run qa:handout

# 任意のデッキに対して実行
node scripts/qa-overflow.mjs --entry decks/my-talk/slides.md --out .qa-output/my-talk
```

### PDF 書き出し

```bash
npm run export:pres
npm run export:handout

# 任意のデッキに対して実行
node scripts/export-pdf.mjs --entry decks/my-talk/slides.md --out dist/my-talk.pdf --mode presentation
```

## Agent Skill として使う

`skills/i484-slides/` に、コーディングエージェント向けのスキル定義（`SKILL.md` と `references/`）を同梱しています。お使いのエージェント環境のスキルディレクトリへコピーまたは参照設定して利用してください。

- 例: `~/.agents/skills/i484-slides/` やプロジェクト配下の `.agents/skills/i484-slides/` へ配置

## リポジトリ構成

```text
i484-slides/
├── theme/                  # Slidev ローカルテーマ（12レイアウト・組版パネル・印刷保護・日本語UI）
├── scripts/                # Playwright QA・PDF 書き出しラッパー・新規デッキ生成
├── template/
│   ├── presentation/       # プレゼン用途の動作確認用見本
│   └── handout/            # 配布資料（PDF）用途の動作確認用見本
├── skills/i484-slides/     # Agent Skill（SKILL.md + references/）
├── docs/assets/            # README 掲載用スクリーンショット
└── decks/                  # 個別制作デッキ置き場（.gitignore で除外）
```

## 運用方針（Fork・PR について）

このリポジトリは個人利用を目的に開発し、MIT ライセンスで公開しています。クローン・Fork・改変・商用利用は自由に行えますが、原則として Issue や Pull Request の対応および個別サポートは行っていません。ご自身の用途に合わせて Fork してご活用ください。

## ライセンス

[MIT](./LICENSE)
