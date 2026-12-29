<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  metric: string
  unit?: string
  metricLabel?: string
  metricNote?: string
  step?: boolean
  footer?: string
  hideFooter?: boolean
}>(), {
  step: false,
})

const { $clicks, $frontmatter } = useSlideContext()
const rightVisible = computed(() => !props.step || Number($clicks?.value ?? 0) >= 1)
</script>

<template>
  <div class="slidev-layout i484-hero-metric">
    <div class="i484-keyline" aria-hidden="true" />

    <header v-if="number !== undefined || kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <span v-if="number !== undefined" class="i484-header-num">{{ String(number).padStart(2, '0') }}</span>
        <span v-if="kicker" class="i484-kicker">{{ kicker }}</span>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-hero-grid">
      <section class="i484-hero-left">
        <div v-if="metricLabel" class="i484-hero-label">{{ metricLabel }}</div>
        <div class="i484-hero-value-wrap">
          <span class="i484-hero-value i484-mono">{{ metric }}</span>
          <span v-if="unit" class="i484-hero-unit i484-mono">{{ unit }}</span>
        </div>
        <div class="i484-hero-rule" aria-hidden="true" />
        <p v-if="metricNote" class="i484-hero-note">{{ metricNote }}</p>
      </section>

      <section class="i484-hero-right" :class="{ 'i484-step-hidden': !rightVisible }">
        <span v-if="step" v-click="1" class="i484-step-anchor" aria-hidden="true" />
        <slot />
      </section>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 48%) minmax(0, 52%);
  gap: 0;
  align-items: center;
}

.i484-hero-left {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-right: 36px;
  min-width: 0;
}

.i484-hero-label {
  font-size: var(--slide-text-sm);
  font-weight: 700;
  color: var(--slide-fg-muted);
  margin-bottom: 8px;
}

.i484-hero-value-wrap {
  display: flex;
  align-items: baseline;
  gap: 8px;
  line-height: 0.95;
}

.i484-hero-value {
  font-size: 136px;
  font-weight: 900;
  letter-spacing: -0.045em;
  color: var(--slide-accent);
}

.i484-hero-unit {
  font-size: 40px;
  font-weight: 700;
  color: var(--slide-fg);
}

.i484-hero-rule {
  width: 64px;
  height: 2px;
  background: var(--slide-fg);
  margin: 20px 0 14px;
}

.i484-hero-note {
  font-size: var(--slide-text-sm);
  color: var(--slide-fg-muted);
  line-height: 1.55;
  max-width: 34ch;
  margin: 0;
}

.i484-hero-right {
  border-left: 1px solid var(--slide-border-strong);
  padding-left: 36px;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition:
    opacity var(--slide-duration-base) var(--slide-ease-glide),
    transform var(--slide-duration-settle) var(--slide-ease-suton);
}

.i484-hero-right.i484-step-hidden {
  opacity: 0;
  transform: translateY(6px);
}

.i484-step-anchor {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
}
</style>
