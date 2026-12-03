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
  <div class="slidev-layout i484-overview">
    <header v-if="kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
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
  padding: 16px 22px;
  background: var(--slide-accent-soft);
  border-left: 4px solid var(--slide-accent);
  border-radius: 0 var(--slide-radius) var(--slide-radius) 0;
  font-size: 20px;
  font-weight: 600;
}
</style>
