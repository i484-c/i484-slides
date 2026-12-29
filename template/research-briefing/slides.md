---
theme: ../../theme
title: デザインツール利用実態調査 2026
colorSchema: light
aspectRatio: 16/9
canvasWidth: 1280
mdc: true
transition: slide-left
layout: cover
kicker: 調査報告
author: 調査チーム
date: 2026-12-29
meta: 対象 56 名 · 8 ツール
mark: 26
---

# デザインツール利用実態調査 2026

社内制作チーム 56 名を対象とした、日常利用ツール 8 種の操作性・学習コスト・共有効率の評価まとめ。

---
layout: index-split
number: 1
kicker: 調査概要
title: 実施条件と対象構成
subtitle: 回答期間・有効回答数・評価軸の定義
step: true
---

<SpecList
  :items="[
    { label: '実施期間', value: '2026-11-10 〜 2026-11-24', note: '15日間' },
    { label: '有効回答数', value: '56 件', note: '回収率 87.5%', accent: true },
    { label: '対象職種', value: 'デザイン 24 / 開発 22 / 企画 10', note: '計 56 名' },
    { label: '評価対象', value: '主要ツール 8 種 × 5 観点', note: '5段階評価' },
    { label: '集計形式', value: '中央値・平均・自由記述の併用', note: 'i484-docs 連携' },
  ]"
/>

::aside::
回答はすべて匿名で収集し、所属チーム別の偏りを補正したうえで集計しています。

---
layout: ledger
number: 2
kicker: 定量サマリ
title: 全体指標と上位ツール評価
subtitle: n = 56 · 5点満点
step: true
metrics:
  - label: 有効回答数
    value: "56"
    delta: "+12"
    note: 前年比
  - label: 全体平均満足度
    value: "3.92"
    delta: "+0.28"
    note: 5点満点
    accent: true
  - label: 共有効率スコア
    value: "4.18"
    note: 最高観点
  - label: 学習コスト課題率
    value: "34%"
    note: 導入初月
---

<DataBar
  :max="5"
  :items="[
    { label: 'Tool A', note: '画面設計', value: 4.52, display: '4.52', accent: true },
    { label: 'Tool B', note: '仕様共有', value: 4.21, display: '4.21' },
    { label: 'Tool C', note: '図解作成', value: 3.94, display: '3.94' },
    { label: 'Tool D', note: 'プロトタイプ', value: 3.68, display: '3.68' },
    { label: 'Tool E', note: '印刷組版', value: 3.41, display: '3.41' },
  ]"
/>

---
layout: comparison
number: 3
kicker: 運用比較
title: 現行運用と改定案の差分
subtitle: 共有・レビュー工程の比較
leftTitle: 現行運用
leftTag: 課題あり
rightTitle: 改定案
rightTag: 推奨
step: true
---

- ツールごとにファイル命名と保存先が異なり、最新版を探しにくい
- レビュー指摘がチャットと資料コメントに分散し、反映漏れが起きる
- 印刷・PDF 書き出し時にレイアウト崩れを手作業で修正している

::right::

- 共通テンプレートと命名規則を 1 リポジトリに集約
- 共有 JSON モデルから 16:9 スライドと A4 PDF を一貫生成
- Playwright による自動はみ出し検証を公開前ゲートに組み込む

::summary::
ツール数そのものより「出力形式と検証手順の統一」がレビュー工数削減に直結する結果となった。

---
layout: matrix
number: 4
kicker: 構造整理
title: 課題の 4 分類
subtitle: 影響度 × 着手容易性
cols: 2
step: true
cells:
  - num: "01"
    title: 即時着手（高影響・低コスト）
    body: テンプレート統一、書体・配色の既定化、命名ルールの明文化。
    note: 対象 3 項目 · 1 週間以内
    tone: invert
  - num: "02"
    title: 計画投資（高影響・中コスト）
    body: 自動 QA パイプラインと PDF/DOCX 同時出力基盤の整備。
    note: 対象 2 項目 · 1 か月
    tone: accent
  - num: "03"
    title: 順次改善（中影響・低コスト）
    body: 既存スライドの不要装飾削減と図解プリミティブの共有化。
    note: 対象 4 項目 · 随時
  - num: "04"
    title: 経過観察（低影響・高コスト）
    body: 専用プラグイン開発や外部クラウドツールの全面刷新。
    note: 次期調査で再判定
---

---
layout: timeline
number: 5
kicker: 実行計画
title: 導入スケジュール
subtitle: 2027 Q1 展開案
step: true
steps:
  - num: "01"
    period: 1月前半
    title: テンプレート整備
    detail: 共通レイアウトと配色・書体トークンを確定。
    deliverable: 標準テンプレート 3 種
    active: true
  - num: "02"
    period: 1月後半
    title: パイロット運用
    detail: 2 チームの定例報告で試験適用し崩れを収集。
    deliverable: 改善リスト
  - num: "03"
    period: 2月
    title: 自動検証導入
    detail: 静的監査と Playwright はみ出し確認を CI 化。
    deliverable: 検証スクリプト
  - num: "04"
    period: 3月
    title: 全社展開
    detail: 利用ガイド公開とオンボーディング実施。
    deliverable: 運用ガイド
---

---
layout: camera-canvas
number: 6
kicker: 空間俯瞰
title: 調査から出力までの全体構造
subtitle: クリックで各工程へズーム → 全体へ戻る
---

<CameraStage
  :stops="[
    { id: 'overview', x: 0, y: 0, scale: 1, label: '全体俯瞰' },
    { id: 'collect', x: -340, y: -60, scale: 1.7, label: '01 収集' },
    { id: 'analyze', x: 0, y: 75, scale: 1.7, label: '02 集計・モデル化' },
    { id: 'publish', x: 340, y: -60, scale: 1.7, label: '03 マルチ出力' },
    { id: 'overview', x: 0, y: 0, scale: 1, label: '全体へ戻る' },
  ]"
>
  <CameraNode id="collect" :x="-340" :y="-60" :width="280" tag="01" title="アンケート収集">
    56名の回答を匿名フォームで収集し、職種・利用頻度・自由記述を構造化データとして保存。
  </CameraNode>

  <CameraNode id="analyze" :x="0" :y="75" :width="290" tag="02" title="集計・共有JSON">
    平均・中央値・ヒートマップ指標を算出し、単一の共有 JSON モデルに確定。
  </CameraNode>

  <CameraNode id="publish" :x="340" :y="-60" :width="280" tag="03" title="16:9 と A4 の同時出力">
    報告スライド（i484-slides）と配布レポート（i484-docs）を同じ数値ソースから自動生成。
  </CameraNode>
</CameraStage>

---
layout: split-visual
number: 7
kicker: 動く図解
title: 単一ソースからの生成フロー
subtitle: クリックで焦点と配線が連動
---

<FocusList
  :items="[
    { title: '共有 JSON モデル', detail: '数値・設問・コメントを 1 ファイルで管理し、転記ミスをなくす。', badge: '入力' },
    { title: '16:9 報告スライド', detail: '発表用の要点だけを抽出し、段階表示と配色トークンを適用。', badge: '発表' },
    { title: 'A4 配布レポート', detail: 'PDF と編集用 DOCX を同時に書き出し、詳細データを保全。', badge: '配布' },
  ]"
/>

::visual::
<svg viewBox="0 0 520 380" class="w-full h-full" aria-hidden="true">
  <g class="i484-reveal-scale">
    <rect x="24" y="148" width="144" height="84" rx="2" fill="var(--slide-surface)" stroke="var(--slide-fg)" stroke-width="2" />
    <rect x="24" y="148" width="144" height="6" fill="var(--slide-accent)" />
    <text x="96" y="186" text-anchor="middle" fill="var(--slide-fg)" style="font-size: 15px; font-weight: 700; font-family: var(--slide-font-sans);">共有 JSON</text>
    <text x="96" y="210" text-anchor="middle" fill="var(--slide-fg-muted)" style="font-size: 12px; font-family: var(--slide-font-mono);">survey-2026.json</text>
  </g>
  <path v-click="1" class="i484-draw-line" d="M 168 176 L 236 176 L 236 98 L 304 98" fill="none" stroke="var(--slide-accent)" stroke-width="2" />
  <g v-click="1" class="i484-reveal-scale">
    <rect x="304" y="54" width="192" height="88" rx="2" fill="var(--slide-accent-soft)" stroke="var(--slide-accent)" stroke-width="2" />
    <text x="400" y="92" text-anchor="middle" fill="var(--slide-fg)" style="font-size: 15px; font-weight: 700; font-family: var(--slide-font-sans);">i484-slides</text>
    <text x="400" y="116" text-anchor="middle" fill="var(--slide-fg-muted)" style="font-size: 12px; font-family: var(--slide-font-mono);">16:9 プレゼン · 動き付き</text>
  </g>
  <path v-click="2" class="i484-draw-line" d="M 168 204 L 236 204 L 236 282 L 304 282" fill="none" stroke="var(--slide-fg)" stroke-width="2" />
  <g v-click="2" class="i484-reveal-scale">
    <rect x="304" y="238" width="192" height="88" rx="2" fill="var(--slide-surface)" stroke="var(--slide-fg)" stroke-width="1.5" />
    <text x="400" y="276" text-anchor="middle" fill="var(--slide-fg)" style="font-size: 15px; font-weight: 700; font-family: var(--slide-font-sans);">i484-docs</text>
    <text x="400" y="300" text-anchor="middle" fill="var(--slide-fg-muted)" style="font-size: 12px; font-family: var(--slide-font-mono);">A4 PDF + ネイティブ DOCX</text>
  </g>
</svg>

---
layout: overview
number: 8
kicker: まとめ
title: 次のアクション
subtitle: 次回定例までの合意事項
---

<MetricCard label="01 標準化" value="3 種" accent note="プレゼン・配布・報告">
  用途別テンプレートを確定し、新規資料の作成起点を統一する。
</MetricCard>

<MetricCard label="02 検証" value="0 px" note="はみ出しゼロ">
  公開前に静的監査とオーバーフロー確認を必須手順とする。
</MetricCard>

<MetricCard label="03 共有" value="2 形式" note="16:9 + A4">
  発表は i484-slides、詳細配布は i484-docs で役割分担する。
</MetricCard>

::summary::
まずは 1 月前半のテンプレート整備とパイロット 2 チームの選定を次回定例で確定する。
