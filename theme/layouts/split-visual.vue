<script setup lang="ts">
defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  reverse?: boolean
  footer?: string
  hideFooter?: boolean
}>()
</script>

<template>
  <div class="slidev-layout i484-split-visual">
    <div class="i484-keyline" aria-hidden="true" />

    <header v-if="number !== undefined || kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <span v-if="number !== undefined" class="i484-header-num">{{ String(number).padStart(2, '0') }}</span>
        <span v-if="kicker" class="i484-kicker">{{ kicker }}</span>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-split-grid" :class="{ 'is-reverse': reverse }">
      <div class="i484-split-copy">
        <slot />
      </div>
      <div class="i484-split-media">
        <slot name="visual" />
      </div>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-split-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 32px;
  align-items: stretch;
}

.i484-split-grid.is-reverse {
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
}

.i484-split-grid.is-reverse .i484-split-copy {
  order: 2;
}

.i484-split-grid.is-reverse .i484-split-media {
  order: 1;
}

.i484-split-copy,
.i484-split-media {
  min-width: 0;
  min-height: 0;
}

.i484-split-copy {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.i484-split-media {
  background: var(--slide-surface-subtle);
  border: 1px solid var(--slide-border);
  border-radius: var(--slide-radius);
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
}
</style>
