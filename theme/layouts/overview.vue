<script setup lang="ts">
defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  footer?: string
  hideFooter?: boolean
}>()
</script>

<template>
  <div class="slidev-layout i484-overview">
    <div class="i484-keyline" aria-hidden="true" />

    <header v-if="number !== undefined || kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <span v-if="number !== undefined" class="i484-header-num">{{ String(number).padStart(2, '0') }}</span>
        <span v-if="kicker" class="i484-kicker">{{ kicker }}</span>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-overview-main">
      <div class="i484-overview-grid">
        <slot />
      </div>
      <div v-if="$slots.summary" class="i484-overview-summary">
        <slot name="summary" />
      </div>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-overview-main {
  gap: 20px;
}

.i484-overview-grid {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
  align-content: start;
}

.i484-overview-summary {
  flex-shrink: 0;
  padding: 14px 20px;
  background: var(--slide-surface-subtle);
  border: 1px solid var(--slide-border-strong);
  border-radius: var(--slide-radius);
  font-size: 19px;
  font-weight: 700;
}
</style>
