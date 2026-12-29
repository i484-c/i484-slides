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
  <div class="slidev-layout i484-camera-canvas">
    <div class="i484-keyline" aria-hidden="true" />

    <header v-if="number !== undefined || kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header i484-camera-header">
      <div class="i484-header-main">
        <span v-if="number !== undefined" class="i484-header-num">{{ String(number).padStart(2, '0') }}</span>
        <span v-if="kicker" class="i484-kicker">{{ kicker }}</span>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-camera-slot">
      <slot />
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-camera-canvas {
  padding: 40px 56px 36px;
}

.i484-camera-header {
  padding-bottom: 10px;
  margin-bottom: 14px;
}

.i484-camera-slot {
  position: relative;
  overflow: hidden;
  border-radius: var(--slide-radius);
  border: 1px solid var(--slide-border-strong);
  background: var(--slide-surface-subtle);
}
</style>
