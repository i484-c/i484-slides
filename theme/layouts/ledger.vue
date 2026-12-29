<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

export interface LedgerMetric {
  label: string
  value: string
  delta?: string
  note?: string
  accent?: boolean
}

const props = withDefaults(defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  metrics?: LedgerMetric[]
  step?: boolean
  footer?: string
  hideFooter?: boolean
}>(), {
  step: false,
})

const { $clicks, $frontmatter, $page, $slidev } = useSlideContext()
const bodyVisible = computed(() => !props.step || Number($clicks?.value ?? 0) >= 1)
</script>

<template>
  <div class="slidev-layout i484-ledger">
    <div class="i484-keyline" aria-hidden="true" />

    <header v-if="number !== undefined || kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <span v-if="number !== undefined" class="i484-header-num">{{ String(number).padStart(2, '0') }}</span>
        <span v-if="kicker" class="i484-kicker">{{ kicker }}</span>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-ledger-main">
      <section v-if="metrics?.length || $slots.metrics" class="i484-ledger-band">
        <slot name="metrics">
          <div
            v-for="(m, idx) in metrics"
            :key="idx"
            class="i484-ledger-cell"
            :class="{ 'is-accent': m.accent }"
          >
            <div class="i484-ledger-label">{{ m.label }}</div>
            <div class="i484-ledger-value i484-mono">{{ m.value }}</div>
            <div v-if="m.delta || m.note" class="i484-ledger-meta">
              <span v-if="m.delta" class="i484-ledger-delta i484-mono">{{ m.delta }}</span>
              <span v-if="m.note" class="i484-ledger-note">{{ m.note }}</span>
            </div>
          </div>
        </slot>
      </section>

      <section class="i484-ledger-body" :class="{ 'i484-step-hidden': !bodyVisible }">
        <span v-if="step" v-click="1" class="i484-step-anchor" aria-hidden="true" />
        <slot />
      </section>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-ledger-main {
  gap: 20px;
}

.i484-ledger-band {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  border-top: 2px solid var(--slide-fg);
  border-bottom: 1px solid var(--slide-border-strong);
  background: var(--slide-surface);
  flex-shrink: 0;
}

.i484-ledger-cell {
  padding: 14px 18px;
  border-right: 1px solid var(--slide-border-strong);
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.i484-ledger-cell:last-child {
  border-right: none;
}

.i484-ledger-cell.is-accent {
  background: var(--slide-accent-soft);
}

.i484-ledger-label {
  font-size: var(--slide-text-xs);
  font-weight: 700;
  color: var(--slide-fg-muted);
}

.i484-ledger-value {
  font-size: 38px;
  font-weight: 900;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: var(--slide-fg);
}

.i484-ledger-cell.is-accent .i484-ledger-value {
  color: var(--slide-accent);
}

.i484-ledger-meta {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: var(--slide-text-xs);
  color: var(--slide-fg-muted);
}

.i484-ledger-delta {
  font-weight: 700;
  color: var(--slide-accent);
}

.i484-ledger-body {
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  transition:
    opacity var(--slide-duration-base) var(--slide-ease-glide),
    transform var(--slide-duration-settle) var(--slide-ease-suton);
}

.i484-ledger-body.i484-step-hidden {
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
