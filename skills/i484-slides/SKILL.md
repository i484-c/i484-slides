---
name: i484-slides
description: Build Slidev-based HTML presentations with i484 house monochrome/paper grammar, 5-vocabulary motion (Shiki Magic Move, View Transitions, spatial camera, 2D focus, animated SVG diagrams) and print-stable 16:9 PDF handouts, verified by static audit, Playwright overflow checks, and visual QA. Use when creating presentation decks, technical talks, or PDF slide handouts in an i484-slides workspace.
---

# i484-slides

Slidev をベースに、**プレゼン用途（脱・雛形の視覚演出とブラウザならではの動き）** と **配布資料用途（崩れない PDF）** の 2 モードを安定出力するためのスキルです。

## 基本原則

1. **i484 ハウス既定テーマを出発点にする**
   - `theme/` の既定は i484 の「硬いナタデココ」＋紙面スライド文法です：白紙 `#FFFFFF` × インク `#121212` のモノクロ/インク、フラットマット、2px / 1px マイクロ角丸、1px ヘアライン、セルフホスト書体（Source Han Sans JP Heavy / M PLUS Rounded 1c）。
   - デッキ固有の上書きは `style.css` の `--slide-*` 変数で行います。色を使う場合は任意の和顔料 12 色（`--slide-pigment-*`）から**意味のあるアクセントを最大 2 色**だけ選び、既定はモノクロ/インクのままにします。
   - **プレゼンモードでは、配色やフォントを変えるだけで全スライドに同じ「ヘッダー線＋カード＋フッター線」を繰り返してはなりません。** 毎回テーマと目的に応じて、そのデッキ固有の造形文法（Visual Signature）と視覚リズムを設計します。
2. **「次へ」キーだけで進行する表現にする**
   - 受け手が操作する複雑なウィジェットは作らず、登壇者が次へを押すだけでモーフィング・動く SVG 図解・空間カメラ・ピント切替が自然に進行する構成にします。
   - 動きは 5 語彙（ぐにっ / すーっ / すとんっ / かちっ / ころっ）の曲線・時間トークンに揃えます。強いバウンス（overshoot > 0.14）は使いません。
3. **Playwright によるオーバーフロー 0 件＋視覚 QA を安全ネットにする**
   - どれだけ大胆に自由構図を組んでも、`qa-overflow.mjs` が 1280×720 のはみ出しとクリップを自動検知します。はみ出しは無理な文字縮小ではなく情報整理・構図調整で解決します。
   - 生成・修正後は `npm run audit`（静的監査）と `qa-overflow.mjs` の両方を通します。

---

## モード切替ルール

| 項目 | プレゼンモード (`presentation`) | 配布資料モード (`handout`) |
|---|---|---|
| 主目的 | 登壇・デモで視線と感情を動かす | 口頭補足なしで読める高品質 PDF を配る |
| 配色 | 明るい白紙＋墨を基調とし、和顔料 12 色から意味あるアクセント最大 2 色（`F` キーの配色タブで後から切替・保存可） | 明るい紙面セーフなモノクロ/インク |
| レイアウト方針 | `hero-metric` / `index-split` / `ledger` / `comparison` / `matrix` / `timeline` / `<VoiceBubble>` / 動く SVG / `camera-canvas` を組み合わせてリズムを作る | 定型レイアウトを中心に一貫した読みやすさを優先 |
| 画面リズム | 明るい白紙基調のまま、スケール比（極大数値）・吹き出し SVG アイコン・図解・カメラで緩急をつける（墨黒反転は必要なときのみ任意で使用） | 明るい紙面・高コントラスト基調を推奨 |
| 動きの扱い | 5 語彙＋動く SVG 図解を意図的に使う | 原則なし（1 ページ＝1 静止フレーム） |
| PDF 書き出し | 通常は最終状態（必要時のみ `--with-clicks`） | 通常出力（`--with-clicks` なし） |

---

## 脱・雛形ルール＆普遍的 4 造形原理（プレゼンモード必須）

特定のテイスト（エディトリアル等）を強制せず、どんな世界観でも**静止画のままワクワクする画面構成**にするため、以下の 4 原理と運用ルールを守ります。

### 普遍的な 4 つの造形原理
1. **枠線の引き算（Borderless First）**：情報を分けるとき安易に四角いカード枠（`border`）を並べない。まず「位置・余白の塊・文字サイズ・面の明度切替・1 本の軸線」で構造を作る（カード枠は本当に仕様一覧が必要な時だけ。使う場合も 1px ヘアライン＋2px 角丸）。
2. **極端なスケール比（3x〜5x Scale Contrast）**：主役（見出し・数値・象徴図形）と脇役（本文・メタ）のサイズ差を 3〜5 倍以上開け、0.5 秒で視線が吸い込まれる Focal Point を作る。
3. **重心の意図的な偏り（Asymmetric Weight & Negative Space）**：要素を上下左右の中央へ均等配置しない。余白は「余った隙間」ではなく「主役を際立たせるための大きな塊」として意図的に偏らせる。
4. **紙面の質感と面の構成（Paper Materiality）**：既定はフラットマットな紙面です。強いグラデーション・ガラス（`backdrop-filter`）・浮遊する強い影は使わず、面の重なり・1px ヘアライン・余白・極太見出しと本文の対比・画面端を断ち切るクロップで物質感を作ります（必要な場合のみ接地する微細な影）。

### 構成・ビジュアル運用ルール
- **明るい白紙基調のまま緩急と遊び心を作る**：無理に墨黒反転（`tone: invert`）を挟まず、極大数値（`hero-metric`）、i484 マット幾何学 SVG アイコン＋吹き出し（`<VoiceBubble>`）、動く SVG 図解、空間カメラで「めくる楽しさ」を作る。
- **フッター構造は無彩色（墨）に退避する**：共通 `<SlideFooter>` のナタデココ粒進捗インジケータ・左端粒マークは墨黒で統一し、和顔料は本文側の意味ある要素に残す。
- **無理な上詰めによる無駄な余白を作らない**：左右分割レイアウト（`index-split` 等）の本文側は既定で縦中央揃えにし、項目数が少ないときに右下へ不自然な空白を残さない。
- **同じ構図・箇条書きを連続させない**：定型箇条書きを 2 枚連続させず、数値・対比・吹き出し・図解・空間カメラを織り交ぜてリズムを作る。
- **ビジュアルは実在素材＋構造図＋i484 幾何学アイコンを優先**：絵や装飾を盛るのではなく、タイポグラフィ・データバー・本物のコード／ログ／構造図・マット幾何学 SVG ユーザーアイコン（`<VoiceBubble>`）で表現する（エディトリアル品質の幾何学 SVG アートが必要な場合は `i484-svg-art` スキルと疎結合に連携可）。

### AI-slop 禁止リスト（Hard Bans）
以下の「AI が反射的にやりがちな装飾」は、明示的な依頼がない限り **使用禁止** とします：
- **くどいキャッチコピー調・ポエム調の見出し**：本文系スライドの見出しに「色は、意味のある2色だけ。」「〜を削ぎ、〜を残す。」のような広告・LP 調のコピーや、本文と同語反復の巨大な見出しを置かない。本文スライドのヘッダは **「番号＋端的な体言止めの件名（1行）」** を標準とし、句点「。」や感嘆符「！」で終わる煽り見出しを避ける（強い一文を置きたいときだけ `statement` レイアウトを使う）。
- **左端ライン付きコールアウト帯（`border-left`＋薄色背景）**：Notion／AI 生成資料にありがちな左端縦線＋淡色背景の帯を使わない。注釈や要約帯は、全周 1px ヘアライン枠または上下 1px 罫のフラットな面で収める。
- **意味のない英語キッカーの濫用**：日本語スライドの全ページ左上に `05 / CLOSING PRINCIPLE` や `HANDOUT / PDF MODE` のような `番号 / ALL-CAPS 英語モノスペース` を飾りで貼らない（文脈上必要な日本語ラベルや最小限の番号だけに絞る）。
- **強いグラデーション・ガラス・グロス**：装飾的な `linear-gradient` / `radial-gradient`、`backdrop-filter: blur()`、浮遊する強い影を使わない。
- **空間埋めのための装飾 SVG・チープな CSS イラスト**：同心円・十字座標・無意味な幾何学タイル・コード描きの具象イラストで余白を埋めない。SVG は**情報伝達に不可欠な構造図・配線図・データチャート**のみに限定する。
- **重複バッジ・ピル型バッジ**：見出しや本文だけで意味が通る箇所に同語反復のバッジを重ねない。対比や状態を示す必要なバッジ（例：`課題あり` / `推奨`）はピル型ではなく **2px 角丸＋1px 境界の硬いナタデココ型**（無彩色＝白紙＋1px 枠、推奨・強調＝主アクセント顔料のソリッドマット塗り）にする。
- **意味のないカード枠の均等並べ**：仕様比較など必然性がない限り、同じ枠線ボックスを画面中央へ均等に並べない。

---

## 制作ワークフロー（5 ステップ）

### Step 1: 要件とアートディレクション設計（Deck Visual System）
制作着手前に以下を確定します：
- **モード**：プレゼン（`presentation`）か配布資料（`handout`）か
- **対象・ゴール・枚数目安**
- **ビジュアルシステム**：
  1. ハウス既定（モノクロ/インク）を維持するか、和顔料 12 色から最大 2 色のアクセントを意味づけて選ぶか（[references/design-tokens.md](references/design-tokens.md)）
  2. **造形シグネチャ（プレゼン時は必須）**：このデッキならではの画面構成要素 2〜3 点と、明暗反転・SVG 図解・空間カメラをどのスライドに配するかのリズム表

### Step 2: デッキ雛形の作成（ハブ型）
リポジトリルートで用途別テンプレートを確認し、新規デッキを作成します（`decks/` は `.gitignore` 対象）：

```bash
npm run new -- --list
npm run new -- <slug> --template presentation
npm run new -- <slug> --template research-briefing
npm run new -- <slug> --template handout
```

### Step 3: トークン・造形 CSS 注入とスライド執筆
1. `decks/<slug>/style.css` に必要な `--slide-*` / `--slide-invert-*` トークンと、デッキ固有の造形クラスを定義する（未指定はハウス既定にフォールバック）。和顔料は最大 2 色まで。
2. `decks/<slug>/slides.md` のヘッドマターで `theme: ../../theme`, `canvasWidth: 1280`, `aspectRatio: 16/9` を設定する。書体は既定のセルフホスト書体（`theme/styles/fonts.css`）を使うため `fonts:` の外部読込は不要。別書体に差し替える場合のみ `style.css` で `--slide-font-*` を上書きする。
3. [references/layout-catalog.md](references/layout-catalog.md) の自由プリミティブ（`blank`, `split-bleed`）と定型レイアウトを組み合わせ、脱・雛形ルールに沿って執筆する。キッカーは日本語の機能ラベルか番号のみにし、ALL-CAPS 英語を飾りで置かない。
4. プレゼンモードでは [references/motion-vocabulary.md](references/motion-vocabulary.md) の 5 語彙モーションと動く SVG 図解を意図的に組み込む。

### Step 4: 静的監査・Playwright オーバーフロー検証と審美の自己批評ゲート（必須）
スライド生成・修正後は必ず監査と QA スクリプトを実行します：

```bash
npm run audit
node scripts/qa-overflow.mjs --entry decks/<slug>/slides.md --out .qa-output/<slug>
```

1. **静的監査**：`npm run audit` で装飾的な英語キッカー、配色コントラスト、禁止グラデーション/ガラス表現、旧モーション名、強いバウンスがないことを確認する。
2. **構造チェック**：`report.json` で **全スライド PASS（overflow 0 件）** を確認する。
3. **審美の自己批評ゲート（Art Direction Audit）**：`.qa-output/<slug>/slide-*.png` を複数枚目視確認し、以下の 3 問で厳格に採点する。1 つでも引っかかったスライドは必ず構図を作り直す：
   - **管理画面・仕様書に見えないか？**（四角い箱の均等並べや退屈な上下バーになっていないか）
   - **文字を読む前の 0.5 秒で、視線が止まる主役（Focal Point）があるか？**
   - **複数枚を並べたとき、重心・スケール・明暗に十分な緩急と紙面の物質感があるか？**

**引き算チェック（distill）**：初版仕上げ時に以下を 1 パス通す：
- 見出しの言い換えサブタイトル、1 枚あたりの要素過多、意味のない囲み枠・重複ラベルを削る。
- 根拠数値や図解の核は保持し、紙面文法・余白・モーション語彙は崩さない。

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
- 生成後の発表・ちょっとした編集機能：Presenter Mode（`/presenter`）、Overview（`O`）、Drawing、標準レーザーポインター（設定パネルでサイズ調整可）、**書体・組版・配色スタジオ（`F`：書体切替・太さ／倍率／`palt`・和顔料 12 色＋墨のライブ配色切替・`style.css` 保存・ドラッグ移動対応）**、内蔵 Editor パネル、`v-drag`

---

## 参照ドキュメント（段階的に読み込む）

- デザイン・フォント選定・CSS 変数契約・和顔料：[references/design-tokens.md](references/design-tokens.md)
- 5 語彙モーション・動く SVG 図解・PDF 平坦化：[references/motion-vocabulary.md](references/motion-vocabulary.md)
- 自由キャンバス＆レイアウトカタログ：[references/layout-catalog.md](references/layout-catalog.md)
