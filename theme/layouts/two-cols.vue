<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  kicker?: string
  title?: string
  subtitle?: string
  ratio?: '1-1' | '3-2' | '2-3'
  footer?: string
  hideFooter?: boolean
}>(), {
  ratio: '1-1',
})

const gridClass = computed(() => `ratio-${props.ratio}`)
</script>

<template>
  <div class="slidev-layout i484-two-cols">
    <header v-if="kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-cols-grid" :class="gridClass">
      <div class="i484-col">
        <slot />
      </div>
      <div class="i484-col">
        <slot name="right" />
      </div>
    </main>

    <footer v-if="!hideFooter" class="i484-frame-footer">
      <span>{{ footer ?? $slidev?.configs?.title ?? '' }}</span>
      <span>{{ String($page ?? '').padStart(2, '0') }} / {{ String($slidev?.nav?.total ?? '').padStart(2, '0') }}</span>
    </footer>
  </div>
</template>

<style scoped>
.i484-header-main h2 {
  margin-bottom: 0;
}

.i484-header-sub {
  font-size: var(--slide-text-sm);
  color: var(--slide-fg-muted);
  margin: 0;
  text-align: right;
  max-width: 36ch;
}

.i484-cols-grid {
  display: grid;
  gap: 36px;
  align-items: start;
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
