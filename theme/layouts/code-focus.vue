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
  <div class="slidev-layout i484-code-focus">
    <header v-if="kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-code-grid">
      <div class="i484-code-stage">
        <slot />
      </div>
      <aside v-if="$slots.aside" class="i484-code-aside">
        <slot name="aside" />
      </aside>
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

.i484-code-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

.i484-code-grid:not(:has(.i484-code-aside)) {
  grid-template-columns: minmax(0, 1fr);
}

.i484-code-stage,
.i484-code-aside {
  min-width: 0;
  min-height: 0;
}

.i484-code-aside {
  background: var(--slide-surface);
  border: 1px solid var(--slide-border);
  border-radius: var(--slide-radius);
  padding: 20px 22px;
  font-size: var(--slide-text-sm);
}
</style>
