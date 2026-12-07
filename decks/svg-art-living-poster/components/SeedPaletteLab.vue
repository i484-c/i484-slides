<script setup lang="ts">
import { computed, ref } from 'vue'
import matterhornSvg from '../assets/03-matterhorn-depth.svg?raw'
import { I484_UI_PIGMENTS, derivePaletteFromSeed } from '../assets/palettes.mjs'

const pigmentEntries = [
  { name: '朱 Shu', hex: I484_UI_PIGMENTS['--i484-shu'] },
  { name: '柿 Kaki', hex: I484_UI_PIGMENTS['--i484-kaki'] },
  { name: '黄土 Oudo', hex: I484_UI_PIGMENTS['--i484-oudo'] },
  { name: '深緑 Fukamidori', hex: I484_UI_PIGMENTS['--i484-fukamidori'] },
  { name: '青磁 Seiji', hex: I484_UI_PIGMENTS['--i484-seiji'] },
  { name: '浅葱 Asagi', hex: I484_UI_PIGMENTS['--i484-asagi'] },
  { name: '藍 Ai', hex: I484_UI_PIGMENTS['--i484-ai'] },
  { name: '藤墨 Fujizumi', hex: I484_UI_PIGMENTS['--i484-fujizumi'] },
]

const seedColor = ref<string>(I484_UI_PIGMENTS['--i484-asagi'])
const darkPaper = ref(false)

const bgHex = computed(() => (darkPaper.value ? '#141413' : '#F2ECE6'))
const derived = computed(() => derivePaletteFromSeed(seedColor.value, bgHex.value))

const swatchKeys = ['--art-bg', '--art-1', '--art-2', '--art-3', '--art-4', '--art-5'] as const
</script>

<template>
  <div class="seed-lab">
    <div class="seed-left">
      <div class="seed-kicker i484-mono">02 / OKLCH SEED PALETTE ENGINE</div>
      <h2 class="seed-title">基準色1つから、5版パレットを自動導出</h2>
      <p class="seed-lead">
        <code>derivePaletteFromSeed(seed, bg)</code> が OKLCH 空間で調和とコントラストを計算。伝統顔料チップまたは任意の色を選ぶとリアルタイムに再配色します。
      </p>

      <div class="seed-picker-row">
        <label class="seed-color-input">
          <input v-model="seedColor" type="color" />
          <span class="i484-mono">{{ seedColor.toUpperCase() }}</span>
        </label>
        <button
          type="button"
          class="living-chip"
          :class="{ 'is-active': !darkPaper }"
          @click="darkPaper = false"
        >
          Light Paper
        </button>
        <button
          type="button"
          class="living-chip"
          :class="{ 'is-active': darkPaper }"
          @click="darkPaper = true"
        >
          Dark Surface
        </button>
      </div>

      <div class="pigment-grid">
        <button
          v-for="p in pigmentEntries"
          :key="p.name"
          type="button"
          class="pigment-btn"
          :class="{ 'is-active': seedColor.toLowerCase() === p.hex.toLowerCase() }"
          @click="seedColor = p.hex"
        >
          <span class="pigment-swatch" :style="{ background: p.hex }" />
          <span>{{ p.name }}</span>
        </button>
      </div>

      <div class="derived-swatches">
        <div v-for="k in swatchKeys" :key="k" class="derived-cell">
          <div class="derived-color" :style="{ background: derived[k] }" />
          <div class="derived-label i484-mono">{{ k.replace('--art-', '') }}</div>
          <div class="derived-hex i484-mono">{{ derived[k] }}</div>
        </div>
      </div>
    </div>

    <div class="seed-right" :style="derived">
      <ArtSlot :svg="matterhornSvg" fit="cover" />
    </div>
  </div>
</template>

<style scoped>
.seed-lab {
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 6fr);
  gap: 36px;
  height: 100%;
  padding: 44px 52px;
  align-items: center;
}

.seed-kicker {
  font-size: 12px;
  letter-spacing: 0.12em;
  color: var(--slide-accent);
  margin-bottom: 10px;
}

.seed-title {
  font-size: 31px;
  line-height: 1.25;
  margin: 0 0 12px;
  color: var(--slide-fg);
}

.seed-lead {
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--slide-fg-muted);
  margin: 0 0 18px;
}

.seed-picker-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.seed-color-input {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--slide-border);
  background: var(--slide-surface);
  font-size: 12px;
  cursor: pointer;
}

.seed-color-input input {
  width: 20px;
  height: 20px;
  border: none;
  padding: 0;
  background: none;
  cursor: pointer;
}

.pigment-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 18px;
}

.pigment-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 11px;
  border-radius: 10px;
  border: 1px solid var(--slide-border);
  background: var(--slide-surface);
  font-size: 12.5px;
  color: var(--slide-fg);
  cursor: pointer;
  transition: border-color 150ms ease, background-color 150ms ease;
}

.pigment-btn:hover {
  border-color: var(--slide-accent);
}

.pigment-btn.is-active {
  border-color: var(--slide-fg);
  background: var(--slide-surface-subtle);
  font-weight: 600;
}

.pigment-swatch {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  flex-shrink: 0;
}

.derived-swatches {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 8px;
}

.derived-cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.derived-color {
  height: 30px;
  border-radius: 7px;
  border: 1px solid rgba(0, 0, 0, 0.12);
}

.derived-label {
  font-size: 10px;
  color: var(--slide-fg);
}

.derived-hex {
  font-size: 9px;
  color: var(--slide-fg-muted);
}

.seed-right {
  height: 556px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--slide-border);
  transition: background-color 280ms ease;
}
</style>
