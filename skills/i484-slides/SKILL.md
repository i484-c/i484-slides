---
name: i484-slides
description: Build Slidev-based HTML presentations with expressive browser-native motion (Shiki Magic Move, View Transitions, spatial camera, 2D focus, animated SVG diagrams) and print-stable 16:9 PDF handouts, verified by Playwright overflow checks and visual QA. Use when creating presentation decks, technical talks, or PDF slide handouts in an i484-slides workspace.
---

# i484-slides

Slidev をベースに、**プレゼン用途（脱・雛形の視覚演出とブラウザならではの動き）** と **配布資料用途（崩れない PDF）** の 2 モードを安定出力するためのスキルです。

## 基本原則

1. **テンプレートに文章を流し込まない（Do Not Fill a Template）**
   - `theme/` は固定 16:9（`1280×720`）の安全枠・プリミティブ・印刷保護のみを担当します。
   - **プレゼンモードでは、配色やフォントを変えるだけで全スライドに同じ「ヘッダー線＋カード＋フッター線」を繰り返してはなりません。** 毎回テーマと目的に応じて、そのデッキ固有の造形文法（Visual Signature）と視覚リズムを設計します。
2. **「次へ」キーだけで進行する表現にする**
   - 受け手が操作する複雑なウィジェットは作らず、登壇者が次へを押すだけでモーフィング・動く SVG 図解・空間カメラ・ピント切替が自然に進行する構成にします。
3. **Playwright によるオーバーフロー 0 件＋視覚 QA を安全ネットにする**
   - どれだけ大胆に自由構図を組んでも、`qa-overflow.mjs` が 1280×720 のはみ出しとクリップを自動検知します。はみ出しは無理な文字縮小ではなく情報整理・構図調整で解決します。

---

## モード切替ルール

| 項目 | プレゼンモード (`presentation`) | 配布資料モード (`handout`) |
|---|---|---|
| 主目的 | 登壇・デモで視線と感情を動かす | 口頭補足なしで読める高品質 PDF を配る |
| レイアウト方針 | **`blank` / `split-bleed`＋カスタム SVG・自由構図を 40% 以上** 混ぜて緩急をつける | 定型レイアウトを中心に一貫した読みやすさを優先 |
| 明暗リズム | `tone: invert` の反転ブレイクを 3〜4 枚ごとに挟む | 明るい紙面・高コントラスト基調を推奨 |
| 動きの扱い | 許可モーション＋動く SVG 図解を意図的に使う | 原則なし（1 ページ＝1 静止フレーム） |
| PDF 書き出し | 通常は最終状態（必要時のみ `--with-clicks`） | 通常出力（`--with-clicks` なし） |

---

## 脱・雛形ルール（Anti-Monotony Rules — プレゼンモード必須）

1. **デッキ固有の造形シグネチャを 2〜3 個設計する**：色とフォントだけでなく、そのデッキを象徴するビジュアル文法（例：建築図面の連番帯、非対称フルブリード分割、極大タイポグラフィポスター、図面グリッド背景など）を `style.css` に定義してから執筆する。
2. **同じ構図・同じ背景トーンを連続させない**：定型レイアウト（`default` 等）を 2 枚連続させず、3〜4 枚ごとに `tone: invert`（明暗反転）や余白 60% 以上のステートメント／巨大数字スライドでリズムを切る。
3. **箇条書きスライドを 2 枚連続させない**：仕組み・アーキテクチャ・データフロー・比較は箇条書きに逃げず、クリック進行で線やノードが点灯・描画される **カスタム SVG 図解**（`.i484-draw-line` / `.i484-reveal-scale`）や `CameraStage`・`split-bleed` で視覚的に見せる。
4. **「1 スライド 1 主役」のスケール差を作る**：極大の数字・見出し（`72px〜140px`）と極小のメタ情報（`12px〜14px`）の対比を活かし、情報密度の高いページと静かな余白のページを交互に配置する。

---

## 制作ワークフロー（5 ステップ）

### Step 1: 要件とアートディレクション設計（Deck Visual System）
制作着手前に以下を確定します：
- **モード**：プレゼン（`presentation`）か配布資料（`handout`）か
- **対象・ゴール・枚数目安**
- **ビジュアルシステム**：
  1. ベース配色・反転配色（`--slide-invert-*`）・フォントペア（[references/design-tokens.md](references/design-tokens.md)）
  2. **造形シグネチャ（プレゼン時は必須）**：このデッキならではの画面構成要素 2〜3 点と、明暗反転・SVG 図解・空間カメラをどのスライドに配するかのリズム表

### Step 2: デッキ雛形の作成（ハブ型）
リポジトリルートで新規デッキを作成します（`decks/` は `.gitignore` 対象）：

```bash
npm run new -- <slug> --mode presentation
# または
npm run new -- <slug> --mode handout
```

### Step 3: トークン・造形 CSS 注入とスライド執筆
1. `decks/<slug>/style.css` に `--slide-*` / `--slide-invert-*` トークンと、デッキ固有の造形クラスを定義する。
2. `decks/<slug>/slides.md` のヘッドマターで `theme: ../../theme`, `canvasWidth: 1280`, `aspectRatio: 16/9`, `fonts:`（ウェイト明示）を設定する。
3. [references/layout-catalog.md](references/layout-catalog.md) の自由プリミティブ（`blank`, `split-bleed`）と定型レイアウトを組み合わせ、脱・雛形ルールに沿って執筆する。
4. プレゼンモードでは [references/motion-vocabulary.md](references/motion-vocabulary.md) のモーション語彙と動く SVG 図解を意図的に組み込む。

### Step 4: Playwright オーバーフロー検証と視覚 QA（必須）
スライド生成・修正後は必ず QA スクリプトを実行します：

```bash
node scripts/qa-overflow.mjs --entry decks/<slug>/slides.md --out .qa-output/<slug>
```

- `report.json` で **全スライド PASS（overflow 0 件）** を確認する。
- `.qa-output/<slug>/slide-*.png` を複数枚（特に自由構図・SVG 図解・反転スライド）目視確認し、**単調になっていないか・余白バランス・改行・コントラスト** を点検する。

### Step 5: PDF 書き出しと最終案内
必要に応じて PDF を書き出します：

```bash
node scripts/export-pdf.mjs --entry decks/<slug>/slides.md --out dist/<slug>.pdf --mode presentation
# 配布資料モードの場合
node scripts/export-pdf.mjs --entry decks/<slug>/slides.md --out dist/<slug>.pdf --mode handout
```

完了時はユーザーに以下を簡潔に案内します：
- 生成ファイル（`decks/<slug>/slides.md`, `style.css`, PDF 出力先）と QA 結果
- プレビュー起動：`npx slidev decks/<slug>/slides.md --open`
- 生成後の発表・ちょっとした編集機能：Presenter Mode（`/presenter`）、Overview（`O`）、Drawing、**Laser ポインター（`L`）**、内蔵 Editor パネル、`v-drag`

---

## 参照ドキュメント（段階的に読み込む）

- デザイン・フォント選定・CSS 変数契約：[references/design-tokens.md](references/design-tokens.md)
- 許可モーション語彙・動く SVG 図解・PDF 平坦化：[references/motion-vocabulary.md](references/motion-vocabulary.md)
- 自由キャンバス＆レイアウトカタログ：[references/layout-catalog.md](references/layout-catalog.md)
