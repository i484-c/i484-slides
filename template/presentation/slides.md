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

# 本編から「深掘り」へ縦に潜る

---
layout: default
kicker: 04 / 2D STRUCTURE (VERTICAL DEPTH)
title: ステップごとのピント切替で視線を誘導する
subtitle: 縦遷移で深掘りし、FocusList で1項目ずつ強調
transition: slide-left
---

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
subtitle: Slidev 標準機能＋日本語フォント・組版パネル
transition: slide-left
---

### 生成後にそのまま使える発表機能

- **Presenter Mode**：次スライド・スピーカーノート・タイマー同期
- **Overview (`O`)**：全スライドを一覧俯瞰して即ジャンプ
- **Drawing**：手書きペン・マーカー注釈をスライドへ記録
- **標準レーザー**：設定パネルからポインターサイズを変更可能

::right::

### ちょっとした編集もソースへ直結

- **フォント・組版パネル (`F`)**：Web / OS / ローカル書体・太さ・倍率を即時切替し `style.css` へ保存
- **パネルのドラッグ移動**：設定・フォントパネルを動かしてスライドを確認可能
- **内蔵 Editor & `v-drag`**：文言や座標の微調整をそのままソースへ反映

<Callout title="ショートカット" tone="neutral" class="mt-5">
  <code>F</code> フォント・組版 / <code>O</code> 全体一覧 / <code>E</code> エディタ（下部バーからも起動可）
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

---
layout: split-bleed
ratio: 5-7
bleedSide: right
bleedTone: subtle
transition: view-transition
---

<script setup>
const demoArtSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Theme-reactive editorial geometric landscape"><defs><style>@supports (color: color-mix(in oklch, red, black)) { .demo-root { --_art-1-shade: color-mix(in oklch, var(--art-1, #E99DB4), var(--art-shade-ink, #000000) 15%); --_art-2-shade: color-mix(in oklch, var(--art-2, #DA684E), var(--art-shade-ink, #000000) 17%); --_art-4-shade: color-mix(in oklch, var(--art-4, #8EAAB9), var(--art-shade-ink, #000000) 18%); --_art-5-shade: color-mix(in oklch, var(--art-5, #46877B), var(--art-shade-ink, #000000) 20%); } } .art-grain { opacity: 0.04; pointer-events: none; } @media print { .art-grain { display: none; } }</style></defs><g class="demo-root"><g data-depth="0"><rect width="1280" height="720" fill="var(--art-bg, #F2ECE6)" /></g><g data-depth="1" data-group="horizon"><polygon points="0,460 320,320 680,410 1020,290 1280,380 1280,540 0,540" fill="var(--art-4, #8EAAB9)" /></g><g data-depth="3" data-group="tower"><rect x="520" y="210" width="120" height="330" fill="var(--art-2-shade, var(--_art-2-shade, #AA4F3B))" /><rect x="520" y="210" width="68" height="330" fill="var(--art-2, #DA684E)" /></g><g data-depth="4" data-group="ground"><rect x="0" y="540" width="1280" height="180" fill="var(--art-5, #46877B)" /></g><rect class="art-grain" width="1280" height="720" fill="transparent" /></g></svg>`
</script>

<span class="i484-kicker">07 / ART SLOT</span>

## 純 SVG アートがテーマと進行に連動

- `<ArtSlot>` は Light DOM 展開で親の `--slide-art-*` 変数に追従
- `focus-steps` でクリックごとに構造グループを強調
- `transition-name="deck-hero"` で次スライドへ滑らかにモーフィング

::right::

<ArtSlot :svg="demoArtSvg" transition-name="deck-hero" :focus-steps="['*', 'tower', 'horizon', '*']" bleed />

---
layout: section
tone: invert
number: "08"
kicker: INVERT / VIEW TRANSITION
subtitle: 反転トーンでも --art-1..5 と影インキが自動で高コントラストへ切り替わります
---

<script setup>
const invertArtSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Theme-reactive editorial geometric landscape"><defs><style>@supports (color: color-mix(in oklch, red, black)) { .demo-root { --_art-1-shade: color-mix(in oklch, var(--art-1, #E99DB4), var(--art-shade-ink, #000000) 15%); --_art-2-shade: color-mix(in oklch, var(--art-2, #DA684E), var(--art-shade-ink, #000000) 17%); --_art-4-shade: color-mix(in oklch, var(--art-4, #8EAAB9), var(--art-shade-ink, #000000) 18%); --_art-5-shade: color-mix(in oklch, var(--art-5, #46877B), var(--art-shade-ink, #000000) 20%); } } .art-grain { opacity: 0.04; pointer-events: none; } @media print { .art-grain { display: none; } }</style></defs><g class="demo-root"><g data-depth="0"><rect width="1280" height="720" fill="var(--art-bg, #F2ECE6)" /></g><g data-depth="1" data-group="horizon"><polygon points="0,460 320,320 680,410 1020,290 1280,380 1280,540 0,540" fill="var(--art-4, #8EAAB9)" /></g><g data-depth="3" data-group="tower"><rect x="520" y="210" width="120" height="330" fill="var(--art-2-shade, var(--_art-2-shade, #AA4F3B))" /><rect x="520" y="210" width="68" height="330" fill="var(--art-2, #DA684E)" /></g><g data-depth="4" data-group="ground"><rect x="0" y="540" width="1280" height="180" fill="var(--art-5, #46877B)" /></g><rect class="art-grain" width="1280" height="720" fill="transparent" /></g></svg>`
</script>

# 反転トーンでも埋もれない自動配色

<div style="width: 480px; height: 180px; margin-top: 24px; border-radius: 10px; overflow: hidden;">
  <ArtSlot :svg="invertArtSvg" transition-name="deck-hero" />
</div>
