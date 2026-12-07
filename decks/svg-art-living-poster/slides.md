---
theme: ../../theme
title: Living Vector Architecture — i484-svg-art × i484-slides
aspectRatio: 16/9
canvasWidth: 1280
transition: slide-left
mdc: true
layout: split-bleed
ratio: 5-7
bleedSide: right
bleedTone: invert
fonts:
  sans: Zen Kaku Gothic New:400,500,700
  serif: Shippori Mincho B1:600,700
  mono: IBM Plex Mono:400,600
---

<script setup>
import msmSvg from './assets/06-mont-saint-michel.svg?raw'
</script>

<div class="flex flex-col justify-between h-full">
  <div class="i484-mono text-xs" style="letter-spacing: 0.14em; color: var(--slide-accent);">
    i484-svg-art × i484-slides
  </div>

  <div>
    <h1 style="font-size: 46px; line-height: 1.18; letter-spacing: -0.02em; margin: 0 0 18px;">
      1枚のSVGが、<br>昼夜も印刷も超える
    </h1>
    <p style="font-size: 16.5px; line-height: 1.7; color: var(--slide-fg-muted); margin: 0;">
      写真由来パレット・OKLCH 自動配色・時間帯ムード・深度リビール・ピント演出・リソグラフ分版まで。<br>
      静的なベクターを「生きた舞台装置」に変えるインタラクティブ・モック。
    </p>
  </div>

  <div class="flex items-center justify-between pt-4" style="border-top: 1px solid var(--slide-border); font-size: 12px; color: var(--slide-fg-muted);">
    <span>→ キーで進行 · 各スライド内で操作可能</span>
    <span class="i484-mono">8 SLIDES · 16:9</span>
  </div>
</div>

::right::

<ArtSlot :svg="msmSvg" mood="dusk" :bleed="true" fit="cover" />

---
layout: blank
---

<MoodLab />

---
layout: blank
---

<SeedPaletteLab />

---
layout: split-bleed
ratio: 5-7
bleedSide: right
bleedTone: subtle
---

<script setup>
import matterhornDepthSvg from './assets/03-matterhorn-depth.svg?raw'
</script>

<div class="flex flex-col justify-center h-full">
  <div class="i484-mono text-xs mb-3" style="letter-spacing: 0.12em; color: var(--slide-accent);">
    03 / CLICK-DRIVEN DEPTH REVEAL
  </div>
  <h2 style="font-size: 32px; line-height: 1.25; margin: 0 0 14px;">
    クリックごとに、空から前景へ風景が立ち上がる
  </h2>
  <p style="font-size: 15px; line-height: 1.65; color: var(--slide-fg-muted); margin: 0 0 22px;">
    SVG の各レイヤーに <code>data-depth="0..4"</code> を付与し、<code>&lt;ArtSlot reveal-depth /&gt;</code> に渡すだけ。Slidev の <code>$clicks</code> と同期して 5 段階で開示されます。
  </p>

  <div class="flex flex-col gap-2 text-sm">
    <div class="flex items-center gap-3 p-2.5 rounded-lg" style="background: var(--slide-surface); border: 1px solid var(--slide-border);">
      <span class="i484-mono text-xs font-bold px-2 py-0.5 rounded" style="background: var(--slide-accent); color: #fff;">D0</span>
      <span>静謐なアルプスの空 (L0 Sky)</span>
    </div>
    <div class="flex items-center gap-3 p-2.5 rounded-lg" style="background: var(--slide-surface); border: 1px solid var(--slide-border);">
      <span class="i484-mono text-xs font-bold px-2 py-0.5 rounded" style="background: var(--slide-accent); color: #fff;">D1</span>
      <span>マッターホルン主峰と遠景稜線</span>
    </div>
    <div class="flex items-center gap-3 p-2.5 rounded-lg" style="background: var(--slide-surface); border: 1px solid var(--slide-border);">
      <span class="i484-mono text-xs font-bold px-2 py-0.5 rounded" style="background: var(--slide-accent); color: #fff;">D2</span>
      <span>雪庇・氷河カール・岩壁リブ</span>
    </div>
    <div class="flex items-center gap-3 p-2.5 rounded-lg" style="background: var(--slide-surface); border: 1px solid var(--slide-border);">
      <span class="i484-mono text-xs font-bold px-2 py-0.5 rounded" style="background: var(--slide-accent); color: #fff;">D3</span>
      <span>リッフェル湖と逆さマッターホルン</span>
    </div>
    <div class="flex items-center gap-3 p-2.5 rounded-lg" style="background: var(--slide-surface); border: 1px solid var(--slide-border);">
      <span class="i484-mono text-xs font-bold px-2 py-0.5 rounded" style="background: var(--slide-accent); color: #fff;">D4</span>
      <span>前景の暗稜線・岩半島と湖岸の巨石</span>
    </div>
  </div>
</div>

::right::

<ArtSlot :svg="matterhornDepthSvg" :reveal-depth="true" :bleed="true" fit="cover" />

---
layout: split-bleed
ratio: 5-7
bleedSide: right
bleedTone: subtle
---

<script setup>
import msmFocusSvg from './assets/06-msm-focus.svg?raw'
</script>

<div class="flex flex-col justify-center h-full">
  <div class="i484-mono text-xs mb-3" style="letter-spacing: 0.12em; color: var(--slide-accent);">
    04 / ARCHITECTURAL SPOTLIGHT
  </div>
  <h2 style="font-size: 32px; line-height: 1.25; margin: 0 0 14px;">
    語る対象だけにピントを合わせる
  </h2>
  <p style="font-size: 15px; line-height: 1.65; color: var(--slide-fg-muted); margin: 0 0 22px;">
    <code>focus-steps="['*', 'sky', 'abbey', 'reflection', '*']"</code> を指定すると、注目外の <code>[data-group]</code> が自動で 25%・低彩度へ引き下がります。
  </p>

  <div class="flex flex-col gap-2.5 text-sm">
    <div class="p-3 rounded-xl" style="background: var(--slide-surface); border: 1px solid var(--slide-border);">
      <div class="i484-mono text-xs mb-1" style="color: var(--slide-accent);">STEP 1 · data-group="sky"</div>
      <div>水平線へ沈む夕景グラデーションと雲層</div>
    </div>
    <div class="p-3 rounded-xl" style="background: var(--slide-surface); border: 1px solid var(--slide-border);">
      <div class="i484-mono text-xs mb-1" style="color: var(--slide-accent);">STEP 2 · data-group="abbey"</div>
      <div>尖塔・ラ・メルヴェイユ・城壁と階段状の集落</div>
    </div>
    <div class="p-3 rounded-xl" style="background: var(--slide-surface); border: 1px solid var(--slide-border);">
      <div class="i484-mono text-xs mb-1" style="color: var(--slide-accent);">STEP 3 · data-group="reflection"</div>
      <div>干潟の砂州と逆さモン・サン＝ミシェルの映り込み</div>
    </div>
  </div>
</div>

::right::

<ArtSlot
  :svg="msmFocusSvg"
  :focus-steps="['*', 'sky', 'abbey', 'reflection', '*']"
  :bleed="true"
  fit="cover"
/>

---
layout: split-bleed
ratio: 5-7
bleedSide: right
bleedTone: invert
---

<script setup>
import eiffelSvg from './assets/04-eiffel-tower.svg?raw'
</script>

<div class="flex flex-col justify-center h-full">
  <div class="i484-mono text-xs mb-3" style="letter-spacing: 0.12em; color: var(--slide-accent);">
    05 / TONE INVERT × AUTO-PALETTE
  </div>
  <h2 style="font-size: 32px; line-height: 1.25; margin: 0 0 14px;">
    暗い面にも、1プロパティで自動適応
  </h2>
  <p style="font-size: 15px; line-height: 1.65; color: var(--slide-fg-muted); margin: 0 0 20px;">
    <code>auto-palette</code> を付けるだけで <code>--slide-art-1..5</code> が注入され、ダーク／反転ペイン（<code>#141413</code>）上で OKLab コントラスト基準（<code>|ΔL| ≥ 0.10</code>）を満たす配色へ切り替わります。
  </p>

```html
<ArtSlot
  :svg="eiffelSvg"
  :auto-palette="true"
  :bleed="true"
/>
```

  <div class="mt-4 text-xs i484-mono" style="color: var(--slide-fg-muted);">
    ✓ Playwright QA (artChecks) でコントラスト・0x0・未解決 var() を自動検証
  </div>
</div>

::right::

<ArtSlot :svg="eiffelSvg" :auto-palette="true" :bleed="true" fit="cover" />

---
layout: camera-canvas
kicker: 06 / SPATIAL CAMERA × LIVING SVG
title: 1つのソースから、Web・Slides・Print へ
subtitle: クリックで 全体俯瞰 → Web → Slides → Print → 全体へ戻る
---

<script setup>
import colosseumSvg from './assets/01-colosseum.svg?raw'
import miyajimaSvg from './assets/02-miyajima-torii.svg?raw'
import neuschwansteinSvg from './assets/05-neuschwanstein.svg?raw'
</script>

<CameraStage
  :stops="[
    { id: 'overview', x: 0, y: 0, scale: 1, label: '全体マップ' },
    { id: 'web', x: -340, y: -40, scale: 1.68, label: '01 Web (<i484-art>)' },
    { id: 'slides', x: 0, y: 55, scale: 1.68, label: '02 Slides (<ArtSlot>)' },
    { id: 'print', x: 340, y: -40, scale: 1.68, label: '03 Print (Riso / Cut)' },
    { id: 'overview', x: 0, y: 0, scale: 1, label: '全体俯瞰へ戻る' },
  ]"
>
  <CameraNode id="web" :x="-340" :y="-40" :width="290" tag="OUTPUT 01 · WEB" title="<i484-art> Light DOM">
    <div class="rounded-lg overflow-hidden mb-2.5" style="height: 112px;">
      <ArtSlot :svg="colosseumSvg" mood="day" fit="cover" />
    </div>
    フレームワーク非依存の Custom Element。親のテーマ変数や VitePress / Docusaurus にそのまま溶け込む。
  </CameraNode>

  <CameraNode id="slides" :x="0" :y="55" :width="290" tag="OUTPUT 02 · SLIDES" title="<ArtSlot> Click & Mood">
    <div class="rounded-lg overflow-hidden mb-2.5" style="height: 112px;">
      <ArtSlot :svg="miyajimaSvg" mood="dusk" fit="cover" />
    </div>
    クリック連動の深度リビール・ピント切替・自動パレット・PDF 書き出し時の自動平坦化を統合。
  </CameraNode>

  <CameraNode id="print" :x="340" :y="-40" :width="290" tag="OUTPUT 03 · PRINT" title="separate-inks.mjs">
    <div class="rounded-lg overflow-hidden mb-2.5" style="height: 112px;">
      <ArtSlot :svg="neuschwansteinSvg" mood="morning" fit="cover" />
    </div>
    トンボ付きリソグラフ分版（<code>--mode riso</code>）やカッティング用レイヤー（<code>--mode cut</code>）へ直接出力。
  </CameraNode>
</CameraStage>

---
layout: blank
---

<RisoPlateStudio />
