<script setup lang="ts">
import { ref } from 'vue'
import plateArt4 from '../assets/plates/plate-art-4.svg?raw'
import plateLight from '../assets/plates/plate-art-light.svg?raw'
import plateArt5 from '../assets/plates/plate-art-5.svg?raw'
import plateArt2 from '../assets/plates/plate-art-2.svg?raw'
import plateArt3 from '../assets/plates/plate-art-3.svg?raw'

interface PlateDef {
  id: string
  token: string
  name: string
  inkHex: string
  svg: string
}

function tintPlate(raw: string, hex: string): string {
  return raw
    .replace(/fill="#000000"/gi, `fill="${hex}"`)
    .replace(/fill="#404040"/gi, `fill="${hex}" opacity="0.65"`)
    .replace(/<svg\b([^>]*)>/i, (_m, attrs) => {
      const cleaned = attrs.replace(/\s+width="[^"]*"|\s+height="[^"]*"/gi, '')
      return `<svg${cleaned} width="100%" height="100%" preserveAspectRatio="xMidYMid meet">`
    })
}

const plates: PlateDef[] = [
  { id: 'art-4', token: '--art-4', name: 'Plate 1 · 浅葱海面', inkHex: '#5B7EA3', svg: tintPlate(plateArt4, '#5B7EA3') },
  { id: 'art-light', token: '--art-light', name: 'Plate 2 · 霞ハイライト', inkHex: '#C7B8A8', svg: tintPlate(plateLight, '#C7B8A8') },
  { id: 'art-3', token: '--art-3', name: 'Plate 3 · 黄土ハイライト', inkHex: '#D19A4A', svg: tintPlate(plateArt3, '#D19A4A') },
  { id: 'art-2', token: '--art-2', name: 'Plate 4 · 朱鳥居インク', inkHex: '#C95647', svg: tintPlate(plateArt2, '#C95647') },
  { id: 'art-5', token: '--art-5', name: 'Plate 5 · 墨シルエット', inkHex: '#2C2224', svg: tintPlate(plateArt5, '#2C2224') },
]

const exploded = ref(true)
const enabled = ref<Record<string, boolean>>({
  'art-4': true,
  'art-light': true,
  'art-3': true,
  'art-2': true,
  'art-5': true,
})

function togglePlate(id: string) {
  enabled.value = { ...enabled.value, [id]: !enabled.value[id] }
}
</script>

<template>
  <div class="riso-studio">
    <div class="riso-left">
      <div class="riso-kicker i484-mono">07 / PHYSICAL PRINT & RISO SEPARATION</div>
      <h2 class="riso-title">そのままリソグラフ印刷版へ分解する</h2>
      <p class="riso-lead">
        <code>separate-inks.mjs --mode riso --crop-marks</code> で生成した実データ 5 版。各インク版の ON/OFF と「重ね刷り / 3D 分解」を切り替えられます。
      </p>

      <div class="riso-mode-row">
        <button
          type="button"
          class="living-chip"
          :class="{ 'is-active': !exploded }"
          @click="exploded = false"
        >
          重ね刷り (Overprint)
        </button>
        <button
          type="button"
          class="living-chip"
          :class="{ 'is-active': exploded }"
          @click="exploded = true"
        >
          5版分解 (Exploded 3D)
        </button>
      </div>

      <div class="plate-list">
        <button
          v-for="p in plates"
          :key="p.id"
          type="button"
          class="plate-toggle"
          :class="{ 'is-off': !enabled[p.id] }"
          @click="togglePlate(p.id)"
        >
          <span class="plate-dot" :style="{ background: p.inkHex }" />
          <span class="plate-name">{{ p.name }}</span>
          <span class="plate-token i484-mono">{{ p.token }}</span>
        </button>
      </div>
    </div>

    <div class="riso-stage">
      <div class="riso-stack" :class="{ 'is-exploded': exploded }">
        <div
          v-for="(p, idx) in plates"
          :key="p.id"
          class="riso-layer"
          :class="{ 'is-hidden': !enabled[p.id] }"
          :style="{
            '--layer-idx': idx,
            '--layer-offset': (idx - 2) * 52 + 'px',
          }"
        >
          <div class="riso-svg-wrap" v-html="p.svg" />
          <span v-if="exploded" class="riso-tag i484-mono">{{ p.token }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.riso-studio {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 36px;
  height: 100%;
  padding: 44px 52px;
  align-items: center;
}

.riso-kicker {
  font-size: 12px;
  letter-spacing: 0.12em;
  color: var(--slide-accent);
  margin-bottom: 10px;
}

.riso-title {
  font-size: 31px;
  line-height: 1.25;
  margin: 0 0 12px;
  color: var(--slide-fg);
}

.riso-lead {
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--slide-fg-muted);
  margin: 0 0 18px;
}

.riso-mode-row {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}

.plate-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.plate-toggle {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 13px;
  border-radius: 10px;
  border: 1px solid var(--slide-border);
  background: var(--slide-surface);
  cursor: pointer;
  color: var(--slide-fg);
  font-size: 13px;
  transition: opacity 180ms ease, border-color 180ms ease;
}

.plate-toggle:hover {
  border-color: var(--slide-accent);
}

.plate-toggle.is-off {
  opacity: 0.38;
}

.plate-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
}

.plate-name {
  flex: 1;
  text-align: left;
  font-weight: 500;
}

.plate-token {
  font-size: 11px;
  color: var(--slide-fg-muted);
}

.riso-stage {
  height: 556px;
  border-radius: 18px;
  border: 1px solid var(--slide-border);
  background: #f6f2eb;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1100px;
  overflow: hidden;
}

.riso-stack {
  position: relative;
  width: 390px;
  height: 460px;
  transform-style: preserve-3d;
  transition: transform 520ms cubic-bezier(0.22, 1, 0.36, 1);
}

.riso-stack.is-exploded {
  transform: rotateX(48deg) rotateZ(-24deg) scale(0.84);
}

.riso-layer {
  position: absolute;
  inset: 0;
  border-radius: 10px;
  background: rgba(255, 253, 248, 0.82);
  border: 1px solid rgba(20, 20, 19, 0.14);
  box-shadow: 0 10px 26px rgba(20, 20, 19, 0.08);
  mix-blend-mode: multiply;
  transition: transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease, background-color 400ms ease;
}

.riso-stack.is-exploded .riso-layer {
  transform: translateZ(var(--layer-offset));
  mix-blend-mode: normal;
  background: rgba(255, 253, 248, 0.34);
}

.riso-layer.is-hidden {
  opacity: 0;
  pointer-events: none;
}

.riso-svg-wrap {
  width: 100%;
  height: 100%;
}

.riso-tag {
  position: absolute;
  right: 8px;
  top: 8px;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  background: rgba(20, 20, 19, 0.8);
  color: #faf7f2;
}
</style>
