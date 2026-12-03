# Layout Catalog (Fixed 1280×720)

`theme/layouts/` が提供する 10 種の固定 16:9 レイアウトです。すべてのレイアウトはセーフエリアと定位置フッターを備えています。

| Layout | 用途 | 主な Props / Slots | 推奨情報量上限（はみ出し防止） |
|---|---|---|---|
| `cover` | 表紙 | `kicker`, `author`, `date`, `meta`, `align` (`left`\|`center`) | H1（2行以内）＋サブタイトル（2行以内）＋メタ行 |
| `section` | 章扉 | `number`, `kicker`, `subtitle` | 番号＋章タイトル（2行以内）＋短いリード |
| `default` | 標準（箇条書き・表・FocusList） | `kicker`, `title`, `subtitle`, `footer`, `hideFooter` | 箇条書き 4〜6 項目、または表（6行以内）＋Callout 1個 |
| `two-cols` | 左右比較・並列 | `ratio` (`1-1`\|`3-2`\|`2-3`), `kicker`, `title` / `default`, `::right::` | 各カラム 4〜5 箇条書き以内 |
| `split-visual` | 解説＋図解/画像 | `reverse`, `kicker`, `title` / `default`, `::visual::` | 左：要点 3〜5 項目 / 右：図・画像 1 点 |
| `statement` | 1 メッセージ・引用・結論 | `kicker`, `align` (`left`\|`center`) | 大きな見出し（2〜3行以内）＋補足 1〜2 行 |
| `grid-cards` | 2〜4 枚のカード並列 | `cols` (`2`\|`3`\|`4`), `kicker`, `title` | `MetricCard` を 2〜4 枚（各カード本文 2〜3 行） |
| `code-focus` | コード主役（Magic Move対応） | `kicker`, `title`, `subtitle` / `default`, `::aside::` | コード 12〜16 行以内＋右側要点 3〜4 項目 |
| `camera-canvas` | 空間カメラ・全体俯瞰 | `kicker`, `title`, `subtitle` | `CameraStage` 内に `CameraNode` 3〜5 個（座標は ±340px / ±120px 以内） |
| `overview` | 章まとめ・最終俯瞰 | `kicker`, `title`, `subtitle` / `default`, `::summary::` | カード 3〜4 枚＋下部まとめ帯 1〜2 行 |

## 組み込み補助コンポーネント

- `<CameraStage :stops="[...]">` / `<CameraNode id="..." :x="..." :y="..." :width="280" tag="..." title="...">`
- `<FocusList :items="[{ title, detail, badge }]" />`
- `<DepthBranch :sections="[...]" :section-index="0" :depth="0" :max-depth="2" />`
- `<MetricCard label="..." value="..." note="..." accent>`
- `<Callout title="..." tone="accent|neutral|warning">`
- Slidev 標準 `<v-drag>` / `<v-drag-arrow>`（図や注釈の位置をブラウザ上で微調整したい場合）
