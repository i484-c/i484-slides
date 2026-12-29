<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

export interface MatrixCell {
  num?: string
  title: string
  body?: string
  note?: string
  tone?: 'default' | 'invert' | 'accent'
}

const props = withDefaults(defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  cols?: 2 | 3
  cells?: MatrixCell[]
  step?: boolean
  footer?: string
  hideFooter?: boolean
}>(), {
  cols: 2,
  step: false,
})

const { $clicks, $frontmatter, $page, $slidev } = useSlideContext()
const clickCount = computed(() => Number($clicks?.value ?? 0))

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${props.cols}, minmax(0, 1fr))`,
}))

function isCellVisible(idx: number): boolean {
  if (!props.step) return true
  return clickCount.value >= idx
}
</script>

<template>
  <div class="slidev-layout i484-matrix">
    <div class="i484-keyline" aria-hidden="true" />

    <header v-if="number !== undefined || kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <span v-if="number !== undefined" class="i484-header-num">{{ String(number).padStart(2, '0') }}</span>
        <span v-if="kicker" class="i484-kicker">{{ kicker }}</span>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body">
      <div class="i484-matrix-grid" :style="gridStyle">
        <div v-if="step && cells?.length" class="i484-step-anchors" aria-hidden="true">
          <span v-for="idx in Math.max(0, cells.length - 1)" :key="idx" v-click="idx" />
        </div>
        <slot>
          <article
            v-for="(cell, idx) in cells"
            :key="idx"
            class="i484-matrix-cell"
            :class="[
              cell.tone === 'invert' ? 'i484-tone-invert is-invert' : '',
              cell.tone === 'accent' ? 'is-accent' : '',
              !isCellVisible(idx) ? 'i484-step-hidden' : '',
            ]"
          >
            <div class="i484-matrix-head">
              <span v-if="cell.num" class="i484-matrix-num i484-mono">{{ cell.num }}</span>
              <h3 class="i484-matrix-title">{{ cell.title }}</h3>
            </div>
            <p v-if="cell.body" class="i484-matrix-body">{{ cell.body }}</p>
            <div v-if="cell.note" class="i484-matrix-note i484-mono">{{ cell.note }}</div>
          </article>
        </slot>
      </div>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-matrix-grid {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  border-top: 2px solid var(--slide-fg);
  border-left: 1px solid var(--slide-border-strong);
}

.i484-matrix-cell,
.i484-matrix-grid > :deep(*) {
  padding: 20px 24px;
  border-right: 1px solid var(--slide-border-strong);
  border-bottom: 1px solid var(--slide-border-strong);
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  min-height: 0;
  background: var(--slide-surface);
  transition:
    opacity var(--slide-duration-base) var(--slide-ease-glide),
    transform var(--slide-duration-settle) var(--slide-ease-suton);
}

.i484-matrix-cell.i484-step-hidden {
  opacity: 0;
  transform: translateY(6px);
}

.i484-step-anchors {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  padding: 0 !important;
  border: none !important;
  pointer-events: none;
}

.i484-matrix-cell.is-accent {
  background: var(--slide-accent-soft);
}

.i484-matrix-cell.is-invert {
  background: var(--slide-bg);
  color: var(--slide-fg);
}

.i484-matrix-head {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.i484-matrix-num {
  font-size: 14px;
  font-weight: 700;
  color: var(--slide-accent);
  flex-shrink: 0;
}

.i484-matrix-cell.is-invert .i484-matrix-num {
  color: var(--slide-fg-muted);
}

.i484-matrix-title {
  font-size: 21px;
  line-height: 1.25;
  margin: 0;
}

.i484-matrix-body {
  font-size: var(--slide-text-sm);
  line-height: 1.55;
  color: var(--slide-fg);
  margin: 0;
  flex: 1 1 auto;
}

.i484-matrix-note {
  font-size: var(--slide-text-xs);
  color: var(--slide-fg-muted);
  padding-top: 8px;
  border-top: 1px solid var(--slide-border);
}
</style>
