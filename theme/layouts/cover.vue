<script setup lang="ts">
defineProps<{
  kicker?: string
  author?: string
  date?: string
  meta?: string
  mark?: string | number
  align?: 'left' | 'center'
}>()
</script>

<template>
  <div class="slidev-layout i484-cover" :class="align === 'center' ? 'is-center' : 'is-left'">
    <div class="i484-cover-accent i484-keyline" aria-hidden="true" />
    <div v-if="mark !== undefined" class="i484-watermark i484-cover-mark" aria-hidden="true">{{ mark }}</div>

    <div class="i484-cover-inner">
      <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
      <div class="i484-cover-content">
        <slot />
      </div>
    </div>

    <footer v-if="(author || $frontmatter?.author) || date || meta" class="i484-cover-meta">
      <span v-if="author || $frontmatter?.author" class="i484-cover-author">{{ author ?? $frontmatter?.author }}</span>
      <span v-if="date" class="i484-mono i484-muted">{{ date }}</span>
      <span v-if="meta" class="i484-mono i484-muted">{{ meta }}</span>
    </footer>
  </div>
</template>

<style scoped>
.i484-cover {
  justify-content: space-between;
  padding: 64px 76px;
}

.i484-cover-inner,
.i484-cover-meta {
  position: relative;
  z-index: 1;
}

.i484-cover-inner {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 0;
}

.i484-cover.is-center .i484-cover-inner {
  align-items: center;
  text-align: center;
}

.i484-cover-content :deep(h1) {
  font-size: 68px;
  line-height: 1.06;
  letter-spacing: -0.035em;
  margin-bottom: 20px;
  max-width: 14em;
}

.i484-cover.is-center .i484-cover-content :deep(h1) {
  margin-inline: auto;
}

.i484-cover-content :deep(p) {
  font-size: 22px;
  color: var(--slide-fg-muted);
  max-width: 42ch;
  line-height: 1.55;
}

.i484-cover.is-center .i484-cover-content :deep(p) {
  margin-inline: auto;
}

.i484-cover-mark {
  font-size: 340px;
  padding: 0 28px 72px 0;
}

.i484-cover-meta {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-top: 18px;
  border-top: 1px solid var(--slide-border-strong);
  font-size: var(--slide-text-sm);
}

.i484-cover.is-center .i484-cover-meta {
  justify-content: center;
}

.i484-cover-author {
  font-weight: 700;
  color: var(--slide-fg);
}
</style>
