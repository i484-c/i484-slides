<script setup lang="ts">
defineProps<{
  kicker?: string
  align?: 'left' | 'center'
  tone?: 'default' | 'invert'
  footer?: string
  hideFooter?: boolean
}>()
</script>

<template>
  <div
    class="slidev-layout i484-statement"
    :class="[align === 'center' ? 'is-center' : 'is-left', { 'i484-tone-invert': tone === 'invert' }]"
  >
    <div class="i484-statement-body">
      <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
      <div class="i484-statement-slot">
        <slot />
      </div>
    </div>

    <footer v-if="!hideFooter" class="i484-frame-footer">
      <span>{{ footer ?? $slidev?.configs?.title ?? '' }}</span>
      <span>{{ String($page ?? '').padStart(2, '0') }} / {{ String($slidev?.nav?.total ?? '').padStart(2, '0') }}</span>
    </footer>
  </div>
</template>

<style scoped>
.i484-statement {
  justify-content: space-between;
}

.i484-statement-body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-inline: 16px;
}

.i484-statement.is-center .i484-statement-body {
  align-items: center;
  text-align: center;
}

.i484-statement-slot :deep(h1),
.i484-statement-slot :deep(h2) {
  font-size: 56px;
  line-height: 1.22;
  letter-spacing: -0.025em;
  max-width: 20ch;
  margin-bottom: 18px;
}

.i484-statement.is-center .i484-statement-slot :deep(h1),
.i484-statement.is-center .i484-statement-slot :deep(h2) {
  margin-inline: auto;
}

.i484-statement-slot :deep(p) {
  font-size: 24px;
  color: var(--slide-fg-muted);
  max-width: 44ch;
}

.i484-statement.is-center .i484-statement-slot :deep(p) {
  margin-inline: auto;
}
</style>
