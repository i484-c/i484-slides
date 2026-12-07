<script setup lang="ts">
import { ref } from 'vue'
import miyajimaSvg from '../assets/02-miyajima-torii.svg?raw'

type MoodKey = 'original' | 'morning' | 'day' | 'dusk' | 'night'

const moods: Array<{ key: MoodKey; label: string; en: string; desc: string; swatch: string }> = [
  { key: 'original', label: '写真由来', en: 'PHOTO-DERIVED', desc: '元写真から抽出した固有パレット', swatch: '#C95647' },
  { key: 'morning', label: '朝', en: 'MORNING', desc: '淡紅の朝靄とやわらかな光', swatch: '#F0A4B8' },
  { key: 'day', label: '昼', en: 'DAY', desc: '生成り紙に映える標準リソ配色', swatch: '#E2AE55' },
  { key: 'dusk', label: '夕', en: 'DUSK', desc: '紫紺の空に沈む茜色の鳥居', swatch: '#352A4B' },
  { key: 'night', label: '夜', en: 'NIGHT', desc: '藍色の夜海と月光のコントラスト', swatch: '#1F304A' },
]

const activeMood = ref<MoodKey>('dusk')
</script>

<template>
  <div class="mood-lab">
    <div class="mood-controls">
      <div class="mood-kicker i484-mono">01 / MULTI-STATE MOOD SWITCHING</div>
      <h2 class="mood-title">1枚のSVGが、朝・昼・夕・夜へ呼吸する</h2>
      <p class="mood-lead">
        パスは一切複製せず、親の <code>data-mood</code> 属性を切り替えるだけで CSS カスタムプロパティが 500ms で滑らかに補間されます。
      </p>

      <div class="mood-grid">
        <button
          v-for="m in moods"
          :key="m.key"
          type="button"
          class="mood-card"
          :class="{ 'is-active': activeMood === m.key }"
          @click="activeMood = m.key"
        >
          <span class="mood-dot" :style="{ background: m.swatch }" />
          <span class="mood-card-text">
            <span class="mood-card-head">
              <strong>{{ m.label }}</strong>
              <span class="i484-mono mood-en">{{ m.en }}</span>
            </span>
            <span class="mood-card-desc">{{ m.desc }}</span>
          </span>
        </button>
      </div>
    </div>

    <div class="mood-stage">
      <div class="mood-hero-frame">
        <ArtSlot
          :svg="miyajimaSvg"
          :mood="activeMood === 'original' ? undefined : activeMood"
          fit="cover"
        />
        <div class="mood-badge i484-mono">
          {{ activeMood === 'original' ? 'data-mood=(none)' : `data-mood="${activeMood}"` }}
        </div>
      </div>

      <div class="mood-strip">
        <button
          v-for="m in moods.slice(1)"
          :key="m.key"
          type="button"
          class="mood-thumb"
          :class="{ 'is-active': activeMood === m.key }"
          @click="activeMood = m.key"
        >
          <ArtSlot :svg="miyajimaSvg" :mood="m.key" fit="cover" />
          <span class="mood-thumb-label i484-mono">{{ m.en }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mood-lab {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 36px;
  height: 100%;
  padding: 44px 52px;
  align-items: center;
}

.mood-kicker {
  font-size: 12px;
  letter-spacing: 0.12em;
  color: var(--slide-accent);
  margin-bottom: 10px;
}

.mood-title {
  font-size: 32px;
  line-height: 1.25;
  margin: 0 0 12px;
  color: var(--slide-fg);
}

.mood-lead {
  font-size: 15px;
  line-height: 1.65;
  color: var(--slide-fg-muted);
  margin: 0 0 22px;
}

.mood-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mood-card {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-align: left;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid var(--slide-border);
  background: var(--slide-surface);
  cursor: pointer;
  transition: border-color 180ms ease, transform 180ms ease, background-color 180ms ease;
}

.mood-card:hover {
  border-color: var(--slide-accent);
  transform: translateX(3px);
}

.mood-card.is-active {
  border-color: var(--slide-fg);
  background: var(--slide-surface-subtle);
}

.mood-dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 1px solid rgba(0, 0, 0, 0.14);
}

.mood-card-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.mood-card-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 14px;
  color: var(--slide-fg);
}

.mood-en {
  font-size: 10px;
  color: var(--slide-fg-muted);
}

.mood-card-desc {
  font-size: 12px;
  color: var(--slide-fg-muted);
}

.mood-stage {
  display: flex;
  flex-direction: column;
  gap: 14px;
  height: 100%;
  justify-content: center;
}

.mood-hero-frame {
  position: relative;
  height: 430px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--slide-border);
}

.mood-badge {
  position: absolute;
  right: 14px;
  bottom: 14px;
  padding: 5px 10px;
  border-radius: 8px;
  font-size: 11px;
  background: rgba(20, 20, 19, 0.78);
  color: #faf7f2;
  backdrop-filter: blur(6px);
}

.mood-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.mood-thumb {
  position: relative;
  height: 86px;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid transparent;
  padding: 0;
  cursor: pointer;
  background: none;
  transition: transform 180ms ease, border-color 180ms ease;
}

.mood-thumb:hover {
  transform: translateY(-2px);
}

.mood-thumb.is-active {
  border-color: var(--slide-accent);
}

.mood-thumb-label {
  position: absolute;
  left: 6px;
  bottom: 5px;
  font-size: 9px;
  padding: 2px 5px;
  border-radius: 4px;
  background: rgba(20, 20, 19, 0.72);
  color: #faf7f2;
}
</style>
