<script setup lang="ts">
defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  filename?: string
  footer?: string
  hideFooter?: boolean
}>()
</script>

<template>
  <div class="slidev-layout i484-code-focus">
    <div class="i484-keyline" aria-hidden="true" />

    <header v-if="number !== undefined || kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <span v-if="number !== undefined" class="i484-header-num">{{ String(number).padStart(2, '0') }}</span>
        <span v-if="kicker" class="i484-kicker">{{ kicker }}</span>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body i484-code-grid">
      <div class="i484-code-stage">
        <div v-if="filename" class="i484-code-filename i484-mono">{{ filename }}</div>
        <slot />
      </div>
      <aside v-if="$slots.aside" class="i484-code-aside">
        <slot name="aside" />
      </aside>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-code-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  gap: 0;
  align-items: stretch;
}

.i484-code-grid:not(:has(.i484-code-aside)) {
  grid-template-columns: minmax(0, 1fr);
}

.i484-code-stage,
.i484-code-aside {
  min-width: 0;
  min-height: 0;
}

.i484-code-stage {
  padding-right: 26px;
}

.i484-code-grid:not(:has(.i484-code-aside)) .i484-code-stage {
  padding-right: 0;
}

.i484-code-filename {
  font-size: var(--slide-text-xs);
  font-weight: 700;
  color: var(--slide-fg-muted);
  padding: 6px 12px;
  background: var(--slide-surface-subtle);
  border: 1px solid var(--slide-border);
  border-bottom: none;
  border-radius: var(--slide-radius) var(--slide-radius) 0 0;
}

.i484-code-aside {
  border-left: 1px solid var(--slide-border-strong);
  padding: 4px 0 4px 26px;
  font-size: var(--slide-text-sm);
}
</style>
