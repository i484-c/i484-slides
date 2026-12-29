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
  border-radius: var(--slide-radius);
  border: 1px solid var(--slide-border-strong);
  background: var(--slide-surface-subtle);
  font-size: var(--slide-text-sm);
  line-height: 1.5;
}

.i484-callout.tone-accent {
  border-color: var(--slide-fg);
  background: var(--slide-surface);
}

.i484-callout.tone-accent .i484-callout-title {
  color: var(--slide-accent);
}

.i484-callout.tone-neutral {
  border-color: var(--slide-border);
  background: var(--slide-surface-subtle);
}

.i484-callout.tone-warning {
  border-color: var(--slide-warning);
  background: color-mix(in srgb, var(--slide-warning) 8%, var(--slide-surface));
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
