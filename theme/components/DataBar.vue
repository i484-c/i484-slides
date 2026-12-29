<script setup lang="ts">
import { computed } from 'vue'

export interface DataBarItem {
  label: string
  value: number
  display?: string
  note?: string
  accent?: boolean
}

const props = withDefaults(defineProps<{
  items: DataBarItem[]
  max?: number
  animate?: boolean
}>(), {
  animate: true,
})

const maxVal = computed(() => {
  if (props.max && props.max > 0) return props.max
  const peak = Math.max(...props.items.map((item) => item.value), 1)
  return peak > 0 ? peak : 1
})

function widthPct(val: number): string {
  const pct = Math.max(0, Math.min(100, (val / maxVal.value) * 100))
  return `${pct.toFixed(1)}%`
}
</script>

<template>
  <div class="i484-data-bars" :class="{ 'is-animated': animate }">
    <div
      v-for="(item, idx) in items"
      :key="idx"
      class="i484-bar-row"
      :class="{ 'is-accent': item.accent }"
      :style="{ '--i484-idx': idx }"
    >
      <div class="i484-bar-label">
        <span>{{ item.label }}</span>
        <span v-if="item.note" class="i484-bar-note">{{ item.note }}</span>
      </div>
      <div class="i484-bar-track" aria-hidden="true">
        <div class="i484-bar-fill" :style="{ width: widthPct(item.value) }" />
      </div>
      <div class="i484-bar-val i484-mono">{{ item.display ?? item.value }}</div>
    </div>
  </div>
</template>

<style scoped>
.i484-data-bars {
  display: flex;
  flex-direction: column;
  width: 100%;
  border-top: 2px solid var(--slide-fg);
  border-bottom: 1px solid var(--slide-fg);
}

.i484-bar-row {
  display: grid;
  grid-template-columns: minmax(140px, 28%) minmax(0, 1fr) minmax(56px, auto);
  gap: 14px;
  align-items: center;
  padding: 10px 8px;
  border-bottom: 1px solid var(--slide-border);
}

.i484-bar-row:last-child {
  border-bottom: none;
}

.i484-bar-label {
  display: flex;
  flex-direction: column;
  font-size: var(--slide-text-sm);
  font-weight: 700;
  color: var(--slide-fg);
  min-width: 0;
}

.i484-bar-note {
  font-size: var(--slide-text-xs);
  font-weight: 400;
  color: var(--slide-fg-muted);
}

.i484-bar-track {
  height: 14px;
  background: var(--slide-surface-subtle);
  border: 1px solid var(--slide-border);
  border-radius: var(--slide-radius-sm);
  overflow: hidden;
}

.i484-bar-fill {
  height: 100%;
  background: var(--slide-fg);
  transform-origin: left center;
}

.i484-data-bars.is-animated .i484-bar-fill {
  animation: i484-bar-grow var(--slide-duration-base) var(--slide-ease-glide) both;
  animation-delay: calc(var(--slide-stagger, 30ms) * var(--i484-idx, 0));
}

@keyframes i484-bar-grow {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.i484-bar-row.is-accent .i484-bar-fill {
  background: var(--slide-accent);
}

.i484-bar-val {
  text-align: right;
  font-size: var(--slide-text-sm);
  font-weight: 700;
  color: var(--slide-fg);
}

.i484-bar-row.is-accent .i484-bar-val {
  color: var(--slide-accent);
}

@media (prefers-reduced-motion: reduce) {
  .i484-data-bars.is-animated .i484-bar-fill {
    animation: none;
  }
}
</style>
