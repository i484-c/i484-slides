<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

export interface TimelineStep {
  num?: string
  period?: string
  title: string
  detail?: string
  deliverable?: string
  active?: boolean
}

const props = withDefaults(defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  steps?: TimelineStep[]
  step?: boolean
  footer?: string
  hideFooter?: boolean
}>(), {
  step: false,
})

const { $clicks, $frontmatter, $page, $slidev } = useSlideContext()
const clickCount = computed(() => Number($clicks?.value ?? 0))

function isStepVisible(idx: number): boolean {
  if (!props.step) return true
  return clickCount.value >= idx
}

function isStepActive(item: TimelineStep, idx: number): boolean {
  if (props.step) return clickCount.value === idx
  return Boolean(item.active)
}
</script>

<template>
  <div class="slidev-layout i484-timeline">
    <div class="i484-keyline" aria-hidden="true" />

    <header v-if="number !== undefined || kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <span v-if="number !== undefined" class="i484-header-num">{{ String(number).padStart(2, '0') }}</span>
        <span v-if="kicker" class="i484-kicker">{{ kicker }}</span>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-timeline-main">
      <div v-if="step && steps?.length" class="i484-step-anchors" aria-hidden="true">
        <span v-for="idx in Math.max(0, steps.length - 1)" :key="idx" v-click="idx" />
      </div>
      <ol v-if="steps?.length" class="i484-timeline-track">
        <li
          v-for="(item, idx) in steps"
          :key="idx"
          class="i484-timeline-step"
          :class="{
            'is-active': isStepActive(item, idx),
            'i484-step-hidden': !isStepVisible(idx),
          }"
        >
          <div class="i484-timeline-axis">
            <span class="i484-timeline-node" aria-hidden="true" />
            <span class="i484-timeline-num i484-mono">{{ item.num ?? String(idx + 1).padStart(2, '0') }}</span>
            <span v-if="item.period" class="i484-timeline-period i484-mono">{{ item.period }}</span>
          </div>
          <div class="i484-timeline-card">
            <h3 class="i484-timeline-title">{{ item.title }}</h3>
            <p v-if="item.detail" class="i484-timeline-detail">{{ item.detail }}</p>
            <div v-if="item.deliverable" class="i484-timeline-out i484-mono">{{ item.deliverable }}</div>
          </div>
        </li>
      </ol>

      <div v-if="$slots.default" class="i484-timeline-extra">
        <slot />
      </div>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-timeline-main {
  gap: 20px;
  justify-content: center;
}

.i484-timeline-track {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 18px;
  position: relative;
}

.i484-timeline-track::before {
  content: "";
  position: absolute;
  top: 7px;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--slide-border-strong);
  z-index: 0;
}

.i484-timeline-step {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  min-width: 0;
  position: relative;
  z-index: 1;
  transition:
    opacity var(--slide-duration-base) var(--slide-ease-glide),
    transform var(--slide-duration-settle) var(--slide-ease-suton);
}

.i484-timeline-step.i484-step-hidden {
  opacity: 0;
  transform: translateY(6px);
}

.i484-step-anchors {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
}

.i484-timeline-axis {
  display: flex;
  align-items: center;
  gap: 8px;
}

.i484-timeline-node {
  width: 14px;
  height: 14px;
  border-radius: var(--slide-radius-sm);
  background: var(--slide-surface);
  border: 2px solid var(--slide-fg);
  flex-shrink: 0;
  transition:
    background-color var(--slide-duration-confirm) var(--slide-ease-kachi),
    border-color var(--slide-duration-confirm) var(--slide-ease-kachi);
}

.i484-timeline-step.is-active .i484-timeline-node {
  background: var(--slide-accent);
  border-color: var(--slide-accent);
}

.i484-timeline-num {
  font-size: 13px;
  font-weight: 700;
  color: var(--slide-fg);
  background: var(--slide-bg);
  padding: 0 4px;
}

.i484-timeline-step.is-active .i484-timeline-num {
  color: var(--slide-accent);
}

.i484-timeline-period {
  font-size: var(--slide-text-xs);
  color: var(--slide-fg-muted);
  background: var(--slide-bg);
  padding-right: 4px;
}

.i484-timeline-card {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 18px;
  background: var(--slide-surface);
  border: 1px solid var(--slide-border);
  border-top: 2px solid var(--slide-border-strong);
  border-radius: var(--slide-radius);
  transition:
    background-color var(--slide-duration-confirm) var(--slide-ease-kachi),
    border-top-color var(--slide-duration-confirm) var(--slide-ease-kachi);
}

.i484-timeline-step.is-active .i484-timeline-card {
  border-top-color: var(--slide-accent);
  background: var(--slide-accent-soft);
}

.i484-timeline-title {
  font-size: 19px;
  line-height: 1.28;
  margin: 0;
}

.i484-timeline-detail {
  font-size: var(--slide-text-sm);
  line-height: 1.5;
  color: var(--slide-fg);
  margin: 0;
  flex: 1 1 auto;
}

.i484-timeline-out {
  font-size: var(--slide-text-xs);
  color: var(--slide-fg-muted);
  padding-top: 8px;
  border-top: 1px solid var(--slide-border);
}

.i484-timeline-extra {
  flex-shrink: 0;
}
</style>
