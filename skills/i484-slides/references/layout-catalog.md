# Layout Catalog (Fixed 1280×720)

i484 ハウス既定のレイアウトは、白紙×インクのフラットマット紙面、2px / 1px マイクロ角丸、1px ヘアライン、セルフホスト書体（Source Han Sans JP Heavy / M PLUS Rounded 1c）を前提としています。

プレゼンモードでは **自由表現プリミティブ（`blank`, `split-bleed`）を全スライドの 40% 以上** に使い、定型レイアウトは情報整理や配布資料（`handout`）の安全な引き出しとして使い分けます。キッカー（`kicker`）には `01 品質基準` のような日本語の機能ラベルか番号のみを置き、装飾的な ALL-CAPS 英語は使いません。

## 1. 自由表現プリミティブ（プレゼン主役）

| Layout | 用途 | 主な Props / Slots | 使いどころ |
|---|---|---|---|
| `blank` | フルブリード自由キャンバス（枠・ヘッダー・フッターなし） | `tone` (`default`\|`invert`), `padded` (`boolean`) | 巨大数字ポスター、紙面グリッド、全面 SVG アーキテクチャ図、静かな反転ブレイク |
| `split-bleed` | 端まで塗り切る非対称 2 分割 | `ratio` (`1-1`\|`2-3`\|`3-2`\|`5-7`\|`7-5`), `bleedSide` (`left`\|`right`), `bleedTone` (`invert`\|`subtle`) / `default`, `::right::` | 左に墨黒の主張・右に図解、対比構造、紙面見開き構成 |
| `camera-canvas` | 空間カメラ・全体俯瞰 | `kicker`, `title`, `subtitle` | `CameraStage` 内に `CameraNode` 3〜5 個（詳細へズーム→全体へ引く） |

## 2. 定型レイアウト（整理・配布資料向け）

| Layout | 用途 | 主な Props / Slots | 推奨情報量上限（はみ出し防止） |
|---|---|---|---|
| `cover` | 表紙 | `kicker`, `author`, `date`, `meta`, `align` (`left`\|`center`) | H1（2〜3行以内）＋サブタイトル（2行以内）＋メタ行 |
| `section` | 章扉 | `number`, `kicker`, `subtitle`, `tone` (`default`\|`invert`) | 番号＋章タイトル（2行以内）＋短いリード |
| `statement` | 1 メッセージ・引用・結論 | `kicker`, `align` (`left`\|`center`), `tone` (`default`\|`invert`) | 大きな見出し（2〜3行以内）＋補足 1〜2 行 |
| `default` | 標準（表・FocusList・整理） | `kicker`, `title`, `subtitle`, `footer`, `hideFooter` | 箇条書き 4〜5 項目、または表（6行以内）＋Callout 1個 |
| `two-cols` | 左右比較・並列 | `ratio` (`1-1`\|`3-2`\|`2-3`), `kicker`, `title` / `default`, `::right::` | 各カラム 3〜4 項目以内 |
| `split-visual` | 解説＋図解/画像 | `reverse`, `kicker`, `title` / `default`, `::visual::` | 左：要点 3〜4 項目 / 右：図・画像 1 点 |
| `grid-cards` | 2〜4 枚のカード並列 | `cols` (`2`\|`3`\|`4`), `kicker`, `title` | `MetricCard` を 2〜4 枚（各カード本文 2〜3 行） |
| `code-focus` | コード主役（Magic Move対応） | `kicker`, `title`, `subtitle` / `default`, `::aside::` | コード 12〜16 行以内＋右側要点 3〜4 項目 |
| `overview` | 章まとめ・最終俯瞰 | `kicker`, `title`, `subtitle` / `default`, `::summary::` | カード 3〜4 枚＋下部まとめ帯 1〜2 行 |

## 組み込み補助コンポーネント

- `<CameraStage :stops="[...]">` / `<CameraNode id="..." :x="..." :y="..." :width="280" tag="01" title="...">`（`tag` は番号や日本語の短い機能ラベルにする）
- `<ArtSlot :svg="art" mood="day|dusk|night" auto-palette transition-name="deck-hero" :focus-steps="['*', 'bridge', '*']" reveal-depth bleed />`（`i484-svg-art` 連携・Light DOM 展開・`CameraStage` 内ズーム背景や `split-bleed` 右面にも配置可能）
- `<FocusList :items="[{ title, detail, badge }]" />`（`badge` は日本語の短い機能ラベル）
- `<MetricCard label="..." value="..." note="..." accent>`
- `<Callout title="..." tone="accent|neutral|warning">`
- Slidev 標準 `<v-drag>` / `<v-drag-arrow>`（図や注釈の位置をブラウザ上で微調整したい場合）

## ハウス既定の見た目

- カード・表・コードブロックは 1px ヘアライン＋2px（小要素 1px）角丸のフラットな面。強い影・ガラス・装飾グラデーションは使いません。
- 見出しは Source Han Sans JP Heavy（墨 900）、本文は YuGothic 系、数字・注釈は M PLUS Rounded 1c（tabular-nums）。
- 既定はモノクロ/インク。色を使う場合は和顔料 12 色から最大 2 色を意味に応じて選びます（[design-tokens.md](design-tokens.md)）。
