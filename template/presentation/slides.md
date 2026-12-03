---
theme: ../../theme
title: i484-slides Presentation Starter
colorSchema: dark
aspectRatio: 16/9
canvasWidth: 1280
mdc: true
transition: view-transition
fonts:
  sans: IBM Plex Sans JP:400,500,700
  mono: IBM Plex Mono:400,600
layout: cover
kicker: PRESENTATION MODE
author: i484-slides
date: 2026-12-03
meta: Press L for Laser · O for Overview
---

# <span style="view-transition-name: hero-title">次へを押すだけで、</span><br>構造が動くスライド

PowerPoint の再現ではなく、ブラウザならではの空間・モーフィング・ピント演出と、崩れない PDF 書き出しを両立する Slidev 基盤。

---
layout: statement
kicker: 01 / MORPHING & EMPHASIS
transition: slide-left
---

# <span style="view-transition-name: hero-title">次へを押すだけで、</span><span v-mark.underline.sky>視線を迷わせない</span>

受け手の操作は不要。登壇者が進行キーを押すだけで、要素の意味ある変化だけを滑らかに見せます。

---
layout: code-focus
kicker: 02 / SHIKI MAGIC MOVE
title: コードの差分を連続モーフィングで伝える
subtitle: クリックごとに構成が進化する
transition: slide-left
---

````md magic-move
```ts
// Step 1: 最小のスライド定義
export const deck = {
  aspectRatio: '16/9',
  canvasWidth: 1280,
}
```
```ts
// Step 2: テーマトークンとフォントを制作時に注入
export const deck = {
  aspectRatio: '16/9',
  canvasWidth: 1280,
  fonts: { sans: 'IBM Plex Sans JP', mono: 'IBM Plex Mono' },
  tokens: { accent: '#38bdf8', surface: '#191d26' },
}
```
```ts
// Step 3: QA検証とPDF書き出しまでパイプライン化
export const deck = {
  aspectRatio: '16/9',
  canvasWidth: 1280,
  fonts: { sans: 'IBM Plex Sans JP', mono: 'IBM Plex Mono' },
  tokens: { accent: '#38bdf8', surface: '#191d26' },
  qa: { overflow: true, screenshots: true, exportPdf: true },
}
```
````

::aside::
### なぜ Magic Move か
- 変更前後の対応関係が目で追える
- 変更された行だけが自然に差し替わる
- 配布 PDF 時は最終状態（または `--with-clicks` で各段階）を安全に書き出せる

<Callout title="設計原則" tone="accent" class="mt-4">
  装飾のためではなく、「どこが変わったか」を伝えるためにだけ動かす。
</Callout>

---
layout: camera-canvas
kicker: 03 / SPATIAL CAMERA & OVERVIEW
title: 空間カメラで詳細へ寄り、最後に全体へ引く
subtitle: クリックで 全体 → 01 → 02 → 03 → 全体俯瞰
transition: slide-left
---

<CameraStage
  :stops="[
    { id: 'overview', x: 0, y: 0, scale: 1, label: '全体マップ' },
    { id: 'design', x: -330, y: -90, scale: 1.7, label: '01 トークン注入' },
    { id: 'motion', x: 0, y: 95, scale: 1.7, label: '02 3つの動き' },
    { id: 'qa', x: 330, y: -90, scale: 1.7, label: '03 Playwright QA' },
    { id: 'overview', x: 0, y: 0, scale: 1, label: '全体俯瞰へ戻る' },
  ]"
>
  <CameraNode id="design" :x="-330" :y="-90" :width="285" tag="STEP 01" title="デザイン語彙を分離">
    配色・書体・角丸を CSS 変数契約で外出しし、案件ごとの世界観を柔軟に注入。
  </CameraNode>

  <CameraNode id="motion" :x="0" :y="95" :width="300" tag="STEP 02" title="動きの語彙を限定">
    モーフィング・空間カメラ・2Dピント切替の3系統に絞り、PDF時は自動平坦化。
  </CameraNode>

  <CameraNode id="qa" :x="330" :y="-90" :width="285" tag="STEP 03" title="自動QAで破綻を防ぐ">
    1280×720 でのオーバーフロー検知と全スライドスクショ確認を必須ループ化。
  </CameraNode>
</CameraStage>

---
layout: section
number: 2
kicker: 04 / 2D STRUCTURE (HORIZONTAL)
subtitle: 横遷移（slide-left）で本編を進み、縦遷移（slide-up）で深掘りへ降りる
transition: slide-up
---

<DepthBranch :sections="['導入', '動き', '深掘り', 'まとめ']" :section-index="1" :depth="0" :max-depth="1" />

# 本編から「深掘り」へ縦に潜る

---
layout: default
kicker: 04 / 2D STRUCTURE (VERTICAL DEPTH)
title: ステップごとのピント切替で視線を誘導する
subtitle: 縦遷移で深掘りし、FocusList で1項目ずつ強調
transition: slide-left
---

<DepthBranch :sections="['導入', '動き', '深掘り', 'まとめ']" :section-index="1" :depth="1" :max-depth="1" />

<FocusList
  :items="[
    { title: '1. 今の論点だけにピントを合わせる', badge: 'PRESENTATION', detail: '他項目を穏やかに減光し、登壇者が話している箇所へ自然に視線を集めます。' },
    { title: '2. 最後のクリックで全体を再表示する', badge: 'SUMMARY', detail: '説明が終わったら全項目をフルコントラストに戻し、関係性を一覧できます。' },
    { title: '3. 印刷・PDF時は自動で全項目を鮮明化', badge: 'PRINT SAFE', detail: '@media print で減光と変形を平坦化するため、配布資料でも読みやすさが落ちません。' },
  ]"
/>

---
layout: two-cols
ratio: 1-1
kicker: 05 / PRESENTER & QUICK EDIT
title: 生成後の発表・微調整もブラウザで完結
subtitle: Slidev 標準機能＋Laser ポインター
transition: slide-left
---

### 生成後にそのまま使える発表機能

- **Presenter Mode**：次スライド・スピーカーノート・タイマー同期
- **Overview (`O`)**：全スライドを一覧俯瞰して即ジャンプ
- **Drawing**：手書きペン・マーカー注釈をスライドへ記録
- **Laser (`L`)**：赤い追従ドットで聴衆の視線を誘導（PDF時は自動非表示）

::right::

### ちょっとした編集も `slides.md` に直結

- **内蔵 Editor パネル**：ブラウザ横で文言・フロントマターを修正し即保存
- **`v-drag` 位置微調整**：注釈や図をダブルクリックで移動・拡縮し座標を書き戻し
- **そのまま PDF 書き出し**：編集結果がソースに残るため、AI 修正とも矛盾しない

<Callout title="ショートカット" tone="neutral" class="mt-5">
  <code>L</code> レーザー切替 / <code>O</code> 全体一覧 / <code>E</code> エディタ（ナビバーからも起動可）
</Callout>

---
layout: overview
kicker: 06 / OVERVIEW
title: i484-slides の全体像
subtitle: 動くプレゼンと崩れないPDFを1つの基盤で
---

<MetricCard label="01 / FRAME" value="1280×720" note="固定16:9骨格＋セーフエリア">
  デザイン非固定の CSS 変数契約で、案件ごとに世界観を自在に切り替え。
</MetricCard>

<MetricCard label="02 / MOTION" value="3系統" accent note="Magic Move · Camera · 2D Focus">
  次へキー1本で進行でき、PDF書き出し時は自動で静止・俯瞰へ平坦化。
</MetricCard>

<MetricCard label="03 / QUALITY" value="0 Overflow" note="Playwright自動検知＋視覚QA">
  全スライドのはみ出し検証と PNG 目視確認を経て、安定した PDF を生成。
</MetricCard>

::summary::
「意味のある動き」と「揺るがない紙面設計」を、Markdown と Slidev の上に一貫して構築できます。
