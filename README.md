# i484-slides

[English](./README.en.md)

[Slidev](https://sli.dev/) をベースに、ブラウザ上で動くプレゼンテーションと、印刷・PDF 出力で崩れない 16:9 配布資料を両立させるための HTML スライド基盤および Agent Skill リポジトリです。

![プレゼンテーション見本](./docs/assets/presentation-cover.png)
![配布資料見本](./docs/assets/handout-overview.png)

## 主な特徴

- **i484 ハウス既定テーマ**: `theme/` は固定 16:9（`1280×720`）の骨格、12 種類のレイアウト、印刷保護 CSS に加え、i484 の「硬いナタデココ」＋紙面スライド文法を既定値として提供します。既定は白紙 `#FFFFFF` × インク `#121212` のモノクロ/インク、フラットマット、2px / 1px のマイクロ角丸、1px ヘアライン、セルフホスト書体（Source Han Sans JP Heavy / M PLUS Rounded 1c）です。
- **デッキ単位の上書き**: 配色・書体・角丸は `style.css` の `--slide-*` 変数で上書きできます。色を使う場合も任意の和顔料 12 色（`--slide-pigment-*`）から意味のあるアクセントを最大 2 色まで選び、既定はモノクロ/インクのままにします。
- **5 語彙のモーション**: ぐにっ（press）／すーっ（glide）／すとんっ（settle, overshoot <= 0.14）／かちっ（confirm）／ころっ（cascade, 30ms stagger）に曲線・時間を揃えつつ、Shiki Magic Move、View Transitions、空間カメラ（`CameraStage` / `CameraNode`）、`FocusList`、インライン SVG 描画アニメーションを活用できます。
- **PDF 安定出力と Playwright 自動 QA**: `@media print` による印刷保護とモーションの自動平坦化に加え、`scripts/qa-overflow.mjs` で全スライドのはみ出し検知と PNG スクリーンショット出力を行います。`scripts/audit-slides.mjs` で装飾的な英語キッカー、配色コントラスト、禁止グラデーション/ガラス表現、旧モーション名を監査します。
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
git clone https://github.com/i484patch/i484-slides.git
cd i484-slides
npm install
npx playwright-chromium install chromium
```

既定テーマの書体は `theme/assets/fonts/` に同梱（SIL Open Font License 1.1）しており、テンプレートの表示・PDF 書き出しに外部フォント通信は不要です。

## 使い方

### 見本デッキのプレビュー

```bash
# プレゼンモード見本（モノクロ/インク＋任意の顔料アクセント 1 色）
npm run dev:pres

# 配布資料（PDF）モード見本（紙面セーフなモノクロ/インク）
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

### 静的監査・Playwright オーバーフロー検証

```bash
# テーマとテンプレートの静的監査
npm run audit

# Playwright QA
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
├── theme/                  # Slidev ローカルテーマ（ハウストークン・12レイアウト・セルフホスト書体・印刷保護・日本語UI）
├── scripts/                # 静的監査・Playwright QA・PDF 書き出しラッパー・新規デッキ生成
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

[MIT](./LICENSE)（同梱書体は SIL Open Font License 1.1、`theme/assets/fonts/README.md` 参照）
