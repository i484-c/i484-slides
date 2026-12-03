<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  tone?: 'accent' | 'neutral' | 'warning'
}>(), {
  tone: 'accent',
})
</script>

<template>
  <aside class="i484-callout" :class="`tone-${tone}`">
    <div v-if="title" class="i484-callout-title">{{ title }}</div>
    <div class="i484-callout-body">
      <slot />
    </div>
  </aside>
</template>

<style scoped>
.i484-callout {
  padding: 14px 18px;
  border-radius: 0 var(--slide-radius) var(--slide-radius) 0;
  border-left: 4px solid var(--slide-accent);
  background: var(--slide-accent-soft);
  font-size: var(--slide-text-sm);
  line-height: 1.5;
}

.i484-callout.tone-neutral {
  border-left-color: var(--slide-border-strong);
  background: var(--slide-surface-subtle);
}

.i484-callout.tone-warning {
  border-left-color: var(--slide-warning);
  background: color-mix(in srgb, var(--slide-warning) 12%, var(--slide-surface));
}

.i484-callout-title {
  font-weight: 700;
  margin-bottom: 4px;
  color: var(--slide-fg);
}

.i484-callout-body :deep(p) {
  margin: 0;
}
</style>
