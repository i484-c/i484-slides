---
name: i484-slides
description: Build Slidev-based HTML presentations with expressive browser-native motion (Shiki Magic Move, View Transitions, spatial camera, 2D focus) and print-stable 16:9 PDF handouts, verified by Playwright overflow checks and visual QA. Use when creating presentation decks, technical talks, or PDF slide handouts in an i484-slides workspace.
---

# i484-slides

Slidev をベースに、**プレゼン用途（ブラウザならではの動き）** と **配布資料用途（崩れない PDF）** の 2 モードを安定出力するためのスキルです。

## 基本原則

1. **見た目（デザイン語彙）は毎回プロンプトと目的に合わせて決める**
   - `theme/` は固定 16:9（`1280×720`）の骨格・余白・レイアウト・モーション語彙・印刷保護のみを担当します。
   - 配色・ライト/ダーク基調・書体・角丸は、毎回デッキ制作時に決定し、ヘッドマターの `fonts:` とデッキ固有の `style.css`（`--slide-*` 変数）に注入します。
2. **「次へ」キーだけで進行する表現にする**
   - 受け手が操作する複雑なウィジェットは作らず、登壇者が次へを押すだけでモーフィング・空間カメラ・ピント切替が自然に動く構成にします。
3. **Playwright によるオーバーフロー 0 件＋視覚 QA を必須ゲートにする**
   - はみ出しが出たら文字サイズを無理に縮めるのではなく、情報量の整理やスライド分割で解決します。

---

## モード切替ルール

制作前に必ず **どちらの用途が主目的か** を確定します（両方必要な場合はプレゼンモードで制作し、PDF 平坦化ルールで出力）。

| 項目 | プレゼンモード (`presentation`) | 配布資料モード (`handout`) |
|---|---|---|
| 主目的 | 登壇・デモで聴衆の視線を誘導する | 口頭補足なしで読める高品質 PDF を配る |
| 推奨テンプレート | `template/presentation/` | `template/handout/` |
| 動きの扱い | 許可モーション 3 系統を意図的に使う | 原則なし（1 ページ＝1 静止フレーム） |
| 推奨トーン | 会場・テーマに応じてダーク／ライト選定 | 明るい紙面・高コントラスト基調を推奨 |
| PDF 書き出し | 通常は最終状態（必要時のみ `--with-clicks`） | 通常出力（`--with-clicks` なし） |

---

## 制作ワークフロー（5 ステップ）

### Step 1: 要件とデザイン方向の決定
制作着手前に以下を確定します（未指定の場合は簡潔に確認または用途に合う案を提案）：
- **モード**：プレゼン（`presentation`）か配布資料（`handout`）か
- **対象・ゴール・枚数目安**：誰に何を伝えるか
- **ビジュアル方向性**：ライト／ダーク／ペーパー、アクセント色、和欧フォントペア（[references/design-tokens.md](references/design-tokens.md) を参照）

### Step 2: デッキ雛形の作成（ハブ型）
リポジトリルートで新規デッキを作成します（`decks/` は `.gitignore` 対象のため安全に制作できます）：

```bash
npm run new -- <slug> --mode presentation
# または
npm run new -- <slug> --mode handout
```

### Step 3: トークン注入とスライド執筆
1. `decks/<slug>/style.css` で `--slide-*` CSS 変数を設定する（[references/design-tokens.md](references/design-tokens.md)）。
2. `decks/<slug>/slides.md` のヘッドマターで `theme: ../../theme`, `canvasWidth: 1280`, `aspectRatio: 16/9`, `fonts:`（ウェイト明示）を設定する。
3. [references/layout-catalog.md](references/layout-catalog.md) の 10 種レイアウトと推奨情報量上限を守って各スライドを構成する。
4. プレゼンモードでは [references/motion-vocabulary.md](references/motion-vocabulary.md) の許可モーション（Magic Move・View Transitions・`v-mark`・`CameraStage`・2D 構造＋`FocusList`）を意図的に使う。

### Step 4: Playwright オーバーフロー検証と視覚 QA（必須）
スライド生成・修正後は必ず QA スクリプトを実行します：

```bash
node scripts/qa-overflow.mjs --entry decks/<slug>/slides.md --out .qa-output/<slug>
```

- `report.json` で **全スライド PASS（overflow 0 件）** を確認する。
- `.qa-output/<slug>/slide-*.png` を確認し、余白バランス・文字の折り返し・コントラスト・コントラスト不足がないか目視チェックする。
- 問題があれば `slides.md` または `style.css` を修正して再実行する。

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
- 生成後の発表・ちょっとした編集機能：
  - **発表ツール**：Presenter Mode（`/presenter`）、Overview（`O` キー）、Drawing（手書き注釈）、**Laser ポインター（`L` キーでオン/オフ）**
  - **ちょっとした編集**：ブラウザ上の **内蔵 Editor パネル**（文章・設定の修正→`slides.md` へ即保存）、`v-drag` 要素のダブルクリック移動・サイズ調整

---

## 参照ドキュメント（段階的に読み込む）

- デザイン・フォント選定・CSS 変数契約：[references/design-tokens.md](references/design-tokens.md)
- 許可モーション語彙・PDF 平坦化ルール：[references/motion-vocabulary.md](references/motion-vocabulary.md)
- 10 種レイアウトカタログ・情報量上限：[references/layout-catalog.md](references/layout-catalog.md)
