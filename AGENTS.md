# i484-slides

Slidev をベースに、**プレゼン用途（ブラウザならではの動き）** と **配布資料用途（PDF 出力の安定性）** を両立するための HTML スライド基盤および Agent Skill リポジトリです。

## 設計方針

- **固定 16:9 フレーム（1280×720）**: `theme/` は余白・セーフエリア・レイアウト構造・モーション語彙・印刷用 CSS のみを規定し、特定の配色や書体を固定しません。
- **CSS 変数トークン契約**: 配色・書体・角丸・トーンは各デッキのフロントマター（`fonts:`）と `style.css`（`--slide-*` 変数）で制作時に決定・注入します。
- **ハブ型運用**: 個別制作デッキは `decks/<slug>/` に配置します（`.gitignore` 対象）。公開見本は `template/presentation/` と `template/handout/` に置きます。
- **生成後の発表・編集機能**: Slidev 標準の Presenter Mode / Overview / Drawing / 内蔵 Editor / `v-drag` / 標準レーザーポインター（サイズ調整対応）に加え、`F` キーの日本語フォント・組版パネルと設定パネルのドラッグ移動を提供します。

## ディレクトリ構成

- `theme/`: Slidev ローカルテーマ（CSS 変数契約、固定 16:9 カスタムレイアウト、空間カメラ・フォーカス用コンポーネント、印刷 CSS）
- `scripts/`: Playwright オーバーフロー検証・スクショ撮影（`qa-overflow.mjs`）、PDF 書き出しラッパー（`export-pdf.mjs`）、新規デッキ生成（`create-deck.mjs`）
- `template/`: 動作確認用サンプル（`presentation/`・`handout/`）
- `skills/i484-slides/`: Agent Skill 定義（`SKILL.md` および `references/`）
- `decks/`: ローカル制作デッキ格納先（Git 管理外）

## 主な検証コマンド

- `npm run dev:pres` / `npm run dev:handout`: サンプルデッキのプレビュー起動
- `npm run build:pres` / `npm run build:handout`: 静的ビルド確認
- `npm run qa:pres` / `npm run qa:handout`: Playwright によるオーバーフロー検知＋全スライドスクショ出力
- `npm run export:pres` / `npm run export:handout`: PDF 出力と結果検証
- `npm run new -- <slug> --mode presentation|handout`: `decks/<slug>/` への新規デッキ生成

## 運用境界

- `skills/i484-slides/` や `scripts/` には個人環境の絶対パスやローカル専用ツールへの依存を含めないこと。
- スライド生成・編集後は必ず `qa-overflow.mjs` でオーバーフロー 0 件とスクリーンショットを確認すること。
