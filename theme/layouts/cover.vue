<script setup lang="ts">
defineProps<{
  kicker?: string
  author?: string
  date?: string
  meta?: string
  align?: 'left' | 'center'
}>()
</script>

<template>
  <div class="slidev-layout i484-cover" :class="align === 'center' ? 'is-center' : 'is-left'">
    <div class="i484-cover-accent" aria-hidden="true" />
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

.i484-cover-accent {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 6px;
  background: var(--slide-accent);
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
  font-size: 58px;
  line-height: 1.14;
  letter-spacing: -0.025em;
  margin-bottom: 18px;
  max-width: 18ch;
}

.i484-cover.is-center .i484-cover-content :deep(h1) {
  margin-inline: auto;
}

.i484-cover-content :deep(p) {
  font-size: 24px;
  color: var(--slide-fg-muted);
  max-width: 44ch;
  line-height: 1.5;
}

.i484-cover.is-center .i484-cover-content :deep(p) {
  margin-inline: auto;
}

.i484-cover-meta {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--slide-border);
  font-size: var(--slide-text-sm);
}

.i484-cover.is-center .i484-cover-meta {
  justify-content: center;
}

.i484-cover-author {
  font-weight: 600;
  color: var(--slide-fg);
}
</style>
