<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  leftTitle?: string
  rightTitle?: string
  leftTag?: string
  rightTag?: string
  step?: boolean
  footer?: string
  hideFooter?: boolean
}>(), {
  leftTitle: '変更前',
  rightTitle: '変更後',
  step: false,
})

const { $clicks, $frontmatter, $page, $slidev } = useSlideContext()
const clickCount = computed(() => Number($clicks?.value ?? 0))
const rightVisible = computed(() => !props.step || clickCount.value >= 1)
const summaryVisible = computed(() => !props.step || clickCount.value >= 2)
</script>

<template>
  <div class="slidev-layout i484-comparison">
    <div class="i484-keyline" aria-hidden="true" />

    <header v-if="number !== undefined || kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <span v-if="number !== undefined" class="i484-header-num">{{ String(number).padStart(2, '0') }}</span>
        <span v-if="kicker" class="i484-kicker">{{ kicker }}</span>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-cmp-main">
      <div class="i484-cmp-grid">
        <section class="i484-cmp-pane is-left">
          <div class="i484-cmp-head">
            <span class="i484-cmp-title">{{ leftTitle }}</span>
            <span v-if="leftTag" class="i484-cmp-tag i484-mono">{{ leftTag }}</span>
          </div>
          <div class="i484-cmp-body">
            <slot />
          </div>
        </section>

        <section class="i484-cmp-pane is-right" :class="{ 'i484-step-hidden': !rightVisible }">
          <span v-if="step" v-click="1" class="i484-step-anchor" aria-hidden="true" />
          <div class="i484-cmp-head">
            <span class="i484-cmp-title">{{ rightTitle }}</span>
            <span v-if="rightTag" class="i484-cmp-tag i484-mono">{{ rightTag }}</span>
          </div>
          <div class="i484-cmp-body">
            <slot name="right" />
          </div>
        </section>
      </div>

      <div v-if="$slots.summary" class="i484-cmp-summary" :class="{ 'i484-step-hidden': !summaryVisible }">
        <span v-if="step" v-click="2" class="i484-step-anchor" aria-hidden="true" />
        <slot name="summary" />
      </div>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-cmp-main {
  gap: 16px;
}

.i484-cmp-grid {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 24px;
  align-items: stretch;
}

.i484-cmp-pane {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  border: 1px solid var(--slide-border);
  border-radius: var(--slide-radius);
  padding: 20px 24px;
}

.i484-cmp-pane.is-left {
  background: var(--slide-surface-subtle);
  border-top: 2px solid var(--slide-border-strong);
}

.i484-cmp-pane.is-right {
  background: var(--slide-surface);
  border-color: var(--slide-border-strong);
  border-top: 2px solid var(--slide-accent);
  transition:
    opacity var(--slide-duration-base) var(--slide-ease-glide),
    transform var(--slide-duration-settle) var(--slide-ease-suton);
}

.i484-cmp-pane.is-right.i484-step-hidden {
  opacity: 0;
  transform: translateY(6px);
}

.i484-cmp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--slide-border);
}

.i484-cmp-title {
  font-family: var(--slide-font-display);
  font-size: 20px;
  font-weight: 900;
  color: var(--slide-fg);
}

.i484-cmp-pane.is-left .i484-cmp-title {
  color: var(--slide-fg-muted);
}

.i484-cmp-pane.is-right .i484-cmp-title {
  color: var(--slide-accent);
}

.i484-cmp-tag {
  display: inline-flex;
  align-items: center;
  padding: 3px 9px;
  border-radius: var(--slide-radius);
  font-size: var(--slide-text-xs);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.02em;
  border: 1px solid var(--slide-border-strong);
  background: var(--slide-surface);
  color: var(--slide-fg-muted);
}

.i484-cmp-pane.is-right .i484-cmp-tag {
  background: var(--slide-accent);
  border-color: var(--slide-accent);
  color: var(--slide-accent-contrast);
}

.i484-cmp-body {
  flex: 1 1 auto;
  min-height: 0;
  font-size: var(--slide-text-sm);
  line-height: 1.55;
}

.i484-cmp-summary {
  flex-shrink: 0;
  padding: 12px 18px;
  background: var(--slide-surface-subtle);
  border: 1px solid var(--slide-border-strong);
  border-radius: var(--slide-radius);
  font-size: var(--slide-text-sm);
  font-weight: 700;
  transition:
    opacity var(--slide-duration-confirm) var(--slide-ease-kachi),
    transform var(--slide-duration-confirm) var(--slide-ease-kachi);
}

.i484-cmp-summary.i484-step-hidden {
  opacity: 0;
  transform: translateY(4px);
}

.i484-step-anchor {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
}
</style>
