<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  cols?: 2 | 3 | 4
  variant?: 'cards' | 'ruled'
  footer?: string
  hideFooter?: boolean
}>(), {
  cols: 3,
  variant: 'cards',
})

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${props.cols}, minmax(0, 1fr))`,
}))
</script>

<template>
  <div class="slidev-layout i484-grid-cards">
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
      <div class="i484-cards-grid" :class="`variant-${variant}`" :style="gridStyle">
        <slot />
      </div>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-cards-grid {
  display: grid;
  gap: 20px;
  align-items: stretch;
  flex: 1 1 auto;
  min-height: 0;
}

.i484-cards-grid > :deep(*) {
  min-width: 0;
  min-height: 0;
}

.i484-cards-grid.variant-ruled {
  gap: 0;
  border-top: 2px solid var(--slide-fg);
  border-bottom: 1px solid var(--slide-border-strong);
}

.i484-cards-grid.variant-ruled > :deep(*) {
  border: none;
  border-radius: 0;
  border-right: 1px solid var(--slide-border-strong);
  padding: 20px 22px;
  background: transparent;
}

.i484-cards-grid.variant-ruled > :deep(*:last-child) {
  border-right: none;
}
</style>
