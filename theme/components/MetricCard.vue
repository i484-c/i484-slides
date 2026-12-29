<script setup lang="ts">
defineProps<{
  label: string
  value?: string
  note?: string
  accent?: boolean
}>()
</script>

<template>
  <article class="i484-metric-card" :class="{ 'is-accent': accent }">
    <div class="i484-metric-label i484-mono">{{ label }}</div>
    <div v-if="value" class="i484-metric-value">{{ value }}</div>
    <div class="i484-metric-body">
      <slot />
    </div>
    <div v-if="note" class="i484-metric-note">{{ note }}</div>
  </article>
</template>

<style scoped>
.i484-metric-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 20px;
  background: var(--slide-surface);
  border: 1px solid var(--slide-border);
  border-top: 2px solid var(--slide-fg);
  border-radius: var(--slide-radius);
  min-width: 0;
}

.i484-metric-card.is-accent {
  border-top-color: var(--slide-accent);
  background: var(--slide-accent-soft);
}

.i484-metric-label {
  font-size: var(--slide-text-xs);
  font-weight: 700;
  letter-spacing: 0.02em;
  text-transform: none;
  color: var(--slide-accent);
}

.i484-metric-value {
  font-family: var(--slide-font-mono);
  font-variant-numeric: var(--slide-font-variant-numeric, tabular-nums);
  font-size: 38px;
  font-weight: var(--slide-weight-display, 900);
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: var(--slide-fg);
}

.i484-metric-body {
  font-size: var(--slide-text-sm);
  color: var(--slide-fg);
  line-height: 1.5;
  flex: 1 1 auto;
}

.i484-metric-body :deep(p) {
  margin: 0;
}

.i484-metric-note {
  font-size: var(--slide-text-xs);
  color: var(--slide-fg-muted);
  padding-top: 8px;
  border-top: 1px solid var(--slide-border);
}
</style>
