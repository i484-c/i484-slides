# i484-slides

[Slidev](https://sli.dev/) をベースにした、**プレゼン用途（ブラウザならではの動き）** と **配布資料用途（安定したデザインの PDF）** を両立する HTML スライド基盤 ＆ Agent Skill リポジトリです。

## 特徴

- **デザイン非固定の CSS 変数トークン契約**：`theme/` は固定 16:9（`1280×720`）の骨格・10 種レイアウト・印刷保護のみを提供し、配色・ライト/ダーク・書体はスライド制作ごとに `slides.md`（`fonts:`）と `style.css` で自由に定義できます。
- **「次へ」だけで動く 3 系統のモーション語彙**：
  1. **要素モーフィング**：Shiki Magic Move・View Transitions・`v-mark`
  2. **空間カメラ・俯瞰**：`CameraStage` ＋ `CameraNode`（パン＆ズーム→全体俯瞰）
  3. **2D 構造とフォーカス**：`slide-left`（本編）× `slide-up`（深掘り）＋ `DepthBranch` ＋ `FocusList`
- **PDF 安定出力と Playwright 自動 QA**：
  - `@media print` / `@page` / `print-color-adjust: exact` による色落ち・見切れ防止と、空間カメラ・減光の自動平坦化。
  - Playwright による全スライドのオーバーフロー自動検知＋PNG スクリーンショット出力（`scripts/qa-overflow.mjs`）。
- **生成後の発表・ちょっとした編集機能**：
  - Slidev 標準の Presenter Mode・Overview (`O`)・Drawing・内蔵 Editor パネル・`v-drag`・標準レーザーポインター（設定パネルから **レーザーサイズ調整** 可）に加え、`F` キーまたは下部ナビバーから開ける **日本語フォント＆組版パネル**（Web / OS / ローカル書体の統合切替・太さ／倍率／`palt` 調整・`style.css` 保存）、**設定パネルのドラッグ移動**、**日本語 UI ローカライズ** を標準搭載。

## セットアップ

```bash
npm install
```

## クイックスタート

### サンプルデッキのプレビュー

```bash
# プレゼンモード見本
npm run dev:pres

# 配布資料（PDF）モード見本
npm run dev:handout
```

### 新規デッキの作成（`decks/` は `.gitignore` 対象）

```bash
# プレゼン用
npm run new -- my-talk --mode presentation

# 配布資料用
npm run new -- q4-handout --mode handout
```

### Playwright オーバーフロー検証・視覚 QA

```bash
npm run qa:pres
npm run qa:handout

# 任意デッキに対して実行
node scripts/qa-overflow.mjs --entry decks/my-talk/slides.md --out .qa-output/my-talk
```

### PDF 書き出し

```bash
npm run export:pres
npm run export:handout

# 任意デッキに対して実行
node scripts/export-pdf.mjs --entry decks/my-talk/slides.md --out dist/my-talk.pdf --mode presentation
```

## リポジトリ構成

```text
i484-slides/
├── theme/                  # Slidev ローカルテーマ（トークン契約・10レイアウト・空間カメラ・印刷CSS・Laser）
├── scripts/                # Playwright QA・PDF 書き出しラッパー・新規デッキ生成
├── template/
│   ├── presentation/       # プレゼン用途の動作確認用見本
│   └── handout/            # 配布資料（PDF）用途の動作確認用見本
├── skills/i484-slides/     # Agent Skill（SKILL.md + references/）
└── decks/                  # 個別制作デッキ置き場（.gitignore で除外）
```

## ライセンス

[MIT](./LICENSE)
