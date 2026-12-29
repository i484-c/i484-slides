# Layout Catalog (Fixed 1280×720)

i484 ハウス既定のレイアウトは、白紙×インクのフラットマット紙面、上端 2px 墨×顔料キーライン、1px ヘアライン、2px / 1px マイクロ角丸、セルフホスト書体（Source Han Sans JP Heavy / M PLUS Rounded 1c）を標準装備しています。

本文系レイアウトのヘッダは **「番号＋端的な件名（1行）」** を標準とし、広告・LP 調のキャッチコピー見出しは付けません。キッカー（`kicker`）には日本語の短い機能ラベルか番号のみを置き、装飾的な ALL-CAPS 英語は使いません。

## 1. 表紙・区切り・主張（3種）

| Layout | 用途 | 主な Props / Slots | 推奨情報量上限 |
|---|---|---|---|
| `cover` | 表紙 | `kicker`, `author`, `date`, `meta`, `mark`, `align` (`left`\|`center`) | H1（2〜3行以内）＋サブタイトル（2行以内）＋メタ行。`mark` で右下に断ち切り大数字を配置可 |
| `section` | 章扉 | `number`, `kicker`, `subtitle`, `mark`, `tone` (`default`\|`invert`) | 大型章番号＋2px 縦罫＋章タイトル（2行以内）＋短いリード |
| `statement` | 1 メッセージ・結論 | `kicker`, `mark`, `align` (`left`\|`center`), `tone` (`default`\|`invert`) | 強い一文を単独で見せたい場面専用（2〜3行以内）＋補足 1〜2 行 |

## 2. 構造・定量・対比（新規 i484 紙面レイアウト 6種）

| Layout | 用途 | 主な Props / Slots | 使いどころ |
|---|---|---|---|
| `hero-metric` | 極大数値＋根拠カラム（白紙基調の主役スライド） | `number`, `kicker`, `title`, `subtitle`, `metric`, `unit`, `metricLabel`, `metricNote`, `step` | `98.3%` のような 1 つの強い数値を 136px で主役に据え、右側に `<DataBar>` や `<VoiceBubble>` を配置 |
| `index-split` | 非対称インデックス分割（左30% / 右70%） | `number`, `kicker`, `title`, `subtitle`, `asideWidth` (`narrow`\|`wide`), `contentAlign` (`center`\|`top`, 既定 `center`), `tone`, `step` / `default`, `::aside::` | 調査概要・仕様・目次。右側は既定で縦中央揃えにし、下部の無駄な余白を防ぐ |
| `ledger` | 台帳・定量サマリ | `number`, `kicker`, `title`, `subtitle`, `metrics[]`, `step` / `default`, `::metrics::` | 上段に 1px 罫連結の KPI 帯（3〜4枠）、下段に `<DataBar>` や台帳テーブル |
| `comparison` | Before / After・A vs B 対比 | `number`, `kicker`, `title`, `leftTitle`, `rightTitle`, `leftTag`, `rightTag`, `step` / `default`, `::right::`, `::summary::` | 左＝現行・課題（無彩色＋1px枠バッジ）、右＝改定・推奨（顔料 2px スパイン＋ソリッド顔料バッジ） |
| `matrix` | 2×2 / 2×3 モジュラー格子 | `number`, `kicker`, `title`, `cols` (`2`\|`3`), `cells[]` (`tone`: `default`\|`invert`\|`accent`), `step` | 4象限分類・優先度整理・4原則。1セルだけ `invert` 墨反転で視線を集める |
| `timeline` | 工程・フェーズ進行 | `number`, `kicker`, `title`, `steps[]` (`num`, `period`, `title`, `detail`, `deliverable`, `active`), `step` | 3〜5ステップのスケジュール・開発工程・ロードマップ |

## 3. 標準情報整理（6種）

| Layout | 用途 | 主な Props / Slots | 推奨情報量上限 |
|---|---|---|---|
| `default` | 標準（表・リスト・整理） | `number`, `kicker`, `title`, `subtitle`, `footer`, `hideFooter` | 箇条書き 4〜5 項目、または表（6行以内）＋Callout 1個 |
| `two-cols` | 左右比較・並列 | `number`, `ratio` (`1-1`\|`3-2`\|`2-3`), `divider` (既定 `true`), `kicker`, `title` / `default`, `::right::` | 各カラム 3〜4 項目以内（1px 縦ヘアライン仕切り） |
| `split-visual` | 解説＋図解/画像 | `number`, `reverse`, `kicker`, `title`, `subtitle` / `default`, `::visual::` | 左：要点 3〜4 項目 / 右：図・画像 1 点 |
| `grid-cards` | 2〜4 枚のカード／罫線グリッド | `number`, `cols` (`2`\|`3`\|`4`), `variant` (`cards`\|`ruled`), `kicker`, `title` | `MetricCard` を 2〜4 枚（`variant: ruled` で箱なしの 1px 罫仕切り） |
| `code-focus` | コード主役（Magic Move対応） | `number`, `filename`, `kicker`, `title`, `subtitle` / `default`, `::aside::` | コード 12〜16 行以内＋右側要点 3〜4 項目 |
| `overview` | 章まとめ・最終俯瞰 | `number`, `kicker`, `title`, `subtitle` / `default`, `::summary::` | カード 3〜4 枚＋下部まとめ帯（1px 全周ヘアライン枠） |

## 4. 自由表現・動き（3種）

| Layout | 用途 | 主な Props / Slots | 使いどころ |
|---|---|---|---|
| `blank` | フルブリード自由キャンバス | `tone` (`default`\|`invert`), `padded` (`boolean`) | 例外的な全面図解・ポスター構図 |
| `split-bleed` | 端まで塗り切る非対称 2 分割 | `ratio` (`1-1`\|`2-3`\|`3-2`\|`5-7`\|`7-5`), `bleedSide` (`left`\|`right`), `bleedTone` (`invert`\|`subtle`) / `default`, `::right::` | 左に墨黒の主張・右に図解、紙面見開き構成 |
| `camera-canvas` | 空間カメラ・全体俯瞰 | `number`, `kicker`, `title`, `subtitle` | `CameraStage` 内に `CameraNode` 3〜5 個 |

## 組み込み補助コンポーネント

- `<VoiceBubble avatar="a|b|c|d|e|f" quote="..." who="..." tag="..." side="left|right" accent />` — 6 種の i484 幾何学マット SVG ユーザーアイコン＋1px 罫吹き出し（生の声・対比コメント向け）
- `<SlideFooter :footer="footer" />` — 全レイアウト共通フッター（墨黒のナタデココ粒インジケータ＋等幅ページ番号）
- `<SpecList :items="[{ label, value, note, accent }]" dense />` — 1px 水平罫の高密度な仕様・概要台帳
- `<DataBar :items="[{ label, value, display, note, accent }]" :max="5" />` — 1px 枠＋フラットな墨／顔料の横棒グラフ
- `<MetricCard label="..." value="..." note="..." accent>` — 上端 2px スパイン付き指標カード
- `<FocusList :items="[{ title, detail, badge }]" />` — ステップ進行フォーカスリスト
- `<Callout title="..." tone="accent|neutral|warning">` — 1px 全周ヘアライン枠の注釈ボックス（左端カラー帯なし）
- `<CameraStage :stops="[...]">` / `<CameraNode id="..." :x="..." :y="..." :width="280" tag="01" title="...">`
- `<ArtSlot :svg="art" ... />` — `i484-svg-art` 連携

## 用途別テンプレート（`template/`）

- `presentation` — 標準プレゼン（5語彙モーション・Magic Move・空間カメラ）
- `research-briefing` — 調査・分析レポート 16:9 報告版（`index-split` / `ledger` / `comparison` / `matrix` / `timeline` を標準構成）
- `handout` — 16:9 配布資料（静止・印刷安定 PDF 向け）
