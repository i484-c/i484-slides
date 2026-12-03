<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  kicker?: string
  title?: string
  subtitle?: string
  cols?: 2 | 3 | 4
  footer?: string
  hideFooter?: boolean
}>(), {
  cols: 3,
})

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${props.cols}, minmax(0, 1fr))`,
}))
</script>

<template>
  <div class="slidev-layout i484-grid-cards">
    <header v-if="kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body">
      <div class="i484-cards-grid" :style="gridStyle">
        <slot />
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

.i484-cards-grid {
  display: grid;
  gap: 22px;
  align-items: stretch;
  flex: 1 1 auto;
  min-height: 0;
}

.i484-cards-grid > :deep(*) {
  min-width: 0;
  min-height: 0;
}
</style>
