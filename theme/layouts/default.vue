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
  <div class="slidev-layout i484-default">
    <header v-if="kicker || title || $frontmatter?.title || subtitle" class="i484-frame-header">
      <div class="i484-header-main">
        <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
        <h2 v-if="title || $frontmatter?.title">{{ title ?? $frontmatter?.title }}</h2>
      </div>
      <p v-if="subtitle" class="i484-header-sub">{{ subtitle }}</p>
    </header>

    <main class="i484-frame-body">
      <slot />
    </main>

    <footer v-if="!hideFooter" class="i484-frame-footer">
      <span>{{ footer ?? $slidev?.configs?.title ?? '' }}</span>
      <span>{{ String($page ?? '').padStart(2, '0') }} / {{ String($slidev?.nav?.total ?? '').padStart(2, '0') }}</span>
    </footer>
  </div>
</template>

<style scoped>
.i484-header-main {
  min-width: 0;
}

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
</style>
