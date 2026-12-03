<script setup lang="ts">
defineProps<{
  kicker?: string
  title?: string
  subtitle?: string
  footer?: string
  hideFooter?: boolean
}>()
</script>

<template>
  <div class="slidev-layout i484-camera-canvas">
    <header v-if="kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header i484-camera-header">
      <div class="i484-header-main">
        <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-camera-slot">
      <slot />
    </main>

    <footer v-if="!hideFooter" class="i484-frame-footer">
      <span>{{ footer ?? $slidev?.configs?.title ?? '' }}</span>
      <span>{{ String($page ?? '').padStart(2, '0') }} / {{ String($slidev?.nav?.total ?? '').padStart(2, '0') }}</span>
    </footer>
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

.i484-header-main h2 {
  margin-bottom: 0;
  font-size: 30px;
}

.i484-header-sub {
  font-size: var(--slide-text-sm);
  color: var(--slide-fg-muted);
  margin: 0;
  text-align: right;
}

.i484-camera-slot {
  position: relative;
  overflow: hidden;
  border-radius: var(--slide-radius);
  border: 1px solid var(--slide-border);
  background: var(--slide-surface-subtle);
}
</style>
