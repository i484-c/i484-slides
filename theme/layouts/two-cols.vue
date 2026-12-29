<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  ratio?: '1-1' | '3-2' | '2-3'
  divider?: boolean
  footer?: string
  hideFooter?: boolean
}>(), {
  ratio: '1-1',
  divider: true,
})

const gridClass = computed(() => [`ratio-${props.ratio}`, { 'has-divider': props.divider }])
</script>

<template>
  <div class="slidev-layout i484-two-cols">
    <div class="i484-keyline" aria-hidden="true" />

    <header v-if="number !== undefined || kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <span v-if="number !== undefined" class="i484-header-num">{{ String(number).padStart(2, '0') }}</span>
        <span v-if="kicker" class="i484-kicker">{{ kicker }}</span>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-cols-grid" :class="gridClass">
      <div class="i484-col i484-col-left">
        <slot />
      </div>
      <div class="i484-col i484-col-right">
        <slot name="right" />
      </div>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-cols-grid {
  display: grid;
  gap: 36px;
  align-items: start;
}

.i484-cols-grid.has-divider {
  gap: 0;
}

.i484-cols-grid.has-divider .i484-col-left {
  padding-right: 28px;
}

.i484-cols-grid.has-divider .i484-col-right {
  padding-left: 28px;
  border-left: 1px solid var(--slide-border-strong);
  height: 100%;
}

.i484-cols-grid.ratio-1-1 {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.i484-cols-grid.ratio-3-2 {
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
}

.i484-cols-grid.ratio-2-3 {
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
}

.i484-col {
  min-width: 0;
  min-height: 0;
}
</style>
