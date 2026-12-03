---
theme: ../../theme
title: i484-slides 配布資料テンプレート（PDF安定出力見本）
colorSchema: light
aspectRatio: 16/9
canvasWidth: 1280
mdc: true
fonts:
  sans: BIZ UDPGothic:400,700
  mono: IBM Plex Mono:400,600
layout: cover
kicker: HANDOUT / PDF MODE
author: i484-slides Documentation
date: 2026-12-03
meta: v0.1 · Print-Safe 16:9
---

# 配布資料モード 設計ガイド

余白・配色・改ページが崩れず、画面閲覧でも印刷でも読みやすい PDF 資料を安定生成するための見本デッキです。

---
layout: default
kicker: 01 / SUMMARY
title: 配布資料モードで重視する 3 つの品質基準
subtitle: クリック演出を排し、1ページ完結の可読性を最優先
---

配布資料（PDF）は登壇者の口頭補足なしで読まれるため、**1ページごとの情報完結性**と**印刷時の再現性**を重視します。

| 観点 | プレゼンモード | 配布資料（PDF）モード |
|---|---|---|
| 動きの扱い | Magic Move・空間カメラ・2D遷移を積極活用 | 原則なし（1ページ＝1静止フレームで完結） |
| 配色設計 | 会場視認性重視（ダーク／高コントラスト可） | 明るい紙面基調・高コントラスト・`print-color-adjust: exact` |
| 情報密度 | 視線誘導を優先し要素数を絞る | 表・数値カード・注記で口頭補足なしに理解できる密度 |

<Callout title="PDF 書き出し時の自動保護" tone="accent" class="mt-5">
  <code>theme/styles/print.css</code> により <code>@page</code> サイズを 1280×720 に固定し、背景色落ちと要素の途中改ページを防止します。
</Callout>

---
layout: grid-cards
cols: 3
kicker: 02 / METRICS & CHECKS
title: 品質ゲート：公開前に必ず確認する指標
subtitle: Playwright QA スクリプトによる自動計測
---

<MetricCard label="OVERFLOW" value="0 px" accent note="縦横スクロール・要素クリップ検知">
  全スライドの <code>.slidev-layout</code> と主要要素の境界ボックスを自動検証します。
</MetricCard>

<MetricCard label="FONTS" value="Ready" note="document.fonts.ready 待機">
  日本語ウェイトを明示読み込みし、擬似ボールドや改行位置ズレを防ぎます。
</MetricCard>

<MetricCard label="VISUAL QA" value="100%" note="全スライド PNG 書き出し">
  出力された全ページ画像を視覚確認し、余白バランスと視認性を最終チェックします。
</MetricCard>

---
layout: split-visual
kicker: 03 / WORKFLOW
title: 制作から PDF 書き出しまでの標準パイプライン
---

### 4 ステップで再現性高く仕上げる

1. **設計とトークン注入**：目的に合わせて配色・フォントを決め、`style.css` と `fonts:` に設定
2. **レイアウト配置**：10種の固定16:9レイアウトに推奨情報量以内で流し込む
3. **Playwright QA**：`qa-overflow.mjs` でオーバーフロー 0 件と全ページ PNG を確認
4. **PDF 書き出し**：`export-pdf.mjs` で PDF を生成し、ページ数・サイズを検証

::visual::
<div class="i484-mono" style="font-size: 14px; line-height: 1.8;">
  <div class="i484-badge mb-3">PIPELINE</div>
  <div><strong>1. Scaffold</strong></div>
  <div class="i484-muted mb-3">npm run new -- my-doc --mode handout</div>
  <div><strong>2. Author & Style</strong></div>
  <div class="i484-muted mb-3">decks/my-doc/slides.md + style.css</div>
  <div><strong>3. Overflow & Visual QA</strong></div>
  <div class="i484-muted mb-3">node scripts/qa-overflow.mjs --entry ...</div>
  <div><strong>4. Export Verified PDF</strong></div>
  <div class="i484-muted">node scripts/export-pdf.mjs --entry ...</div>
</div>

---
layout: overview
kicker: 04 / NEXT ACTIONS
title: 導入チェックリスト
subtitle: 新規デッキ作成時に確認すべき項目
---

<MetricCard label="CHECK 01" value="目的設定" note="プレゼン vs 配布PDF">
  登壇主体か配布主体かを最初に決め、不要なアニメーションを混ぜない。
</MetricCard>

<MetricCard label="CHECK 02" value="書体選定" note="SIL OFL / ウェイト明示">
  資料の性格に合う和欧書体を選び、Regular/Bold のウェイトを明示指定する。
</MetricCard>

<MetricCard label="CHECK 03" value="QA通過" note="はみ出し0件＋画像確認">
  オーバーフローが出たスライドは文字縮小ではなく情報整理・分割で解決する。
</MetricCard>

::summary::
安定したレイアウト骨格と自動 QA を通すことで、AI が生成しても毎回そのまま配布できる品質の PDF を維持できます。
