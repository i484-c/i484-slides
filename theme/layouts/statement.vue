<script setup lang="ts">
defineProps<{
  kicker?: string
  mark?: string | number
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
    <div class="i484-keyline" aria-hidden="true" />
    <div v-if="mark !== undefined" class="i484-watermark" aria-hidden="true">{{ mark }}</div>

    <div class="i484-statement-body">
      <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
      <div class="i484-statement-rule" aria-hidden="true" />
      <div class="i484-statement-slot">
        <slot />
      </div>
    </div>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-statement {
  justify-content: space-between;
}

.i484-statement-body {
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-inline: 12px;
}

.i484-statement.is-center .i484-statement-body {
  align-items: center;
  text-align: center;
}

.i484-statement-rule {
  width: 48px;
  height: 2px;
  background: var(--slide-accent);
  margin-bottom: 20px;
}

.i484-statement-slot :deep(h1),
.i484-statement-slot :deep(h2) {
  font-size: 56px;
  line-height: 1.18;
  letter-spacing: -0.025em;
  max-width: 19ch;
  margin-bottom: 18px;
}

.i484-statement.is-center .i484-statement-slot :deep(h1),
.i484-statement.is-center .i484-statement-slot :deep(h2) {
  margin-inline: auto;
}

.i484-statement-slot :deep(p) {
  font-size: 22px;
  color: var(--slide-fg-muted);
  max-width: 44ch;
  line-height: 1.55;
}

.i484-statement.is-center .i484-statement-slot :deep(p) {
  margin-inline: auto;
}
</style>
