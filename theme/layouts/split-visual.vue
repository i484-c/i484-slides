<script setup lang="ts">
defineProps<{
  kicker?: string
  title?: string
  reverse?: boolean
  footer?: string
  hideFooter?: boolean
}>()
</script>

<template>
  <div class="slidev-layout i484-split-visual">
    <header v-if="kicker || title || $frontmatter?.title" class="i484-frame-header">
      <div class="i484-header-main">
        <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
    </header>

    <main class="i484-frame-body i484-split-grid" :class="{ 'is-reverse': reverse }">
      <div class="i484-split-copy">
        <slot />
      </div>
      <div class="i484-split-media">
        <slot name="visual" />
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

.i484-split-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 36px;
  align-items: center;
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

.i484-split-media {
  background: var(--slide-surface);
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
