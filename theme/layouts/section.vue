<script setup lang="ts">
defineProps<{
  number?: string | number
  kicker?: string
  subtitle?: string
  tone?: 'default' | 'invert'
}>()
</script>

<template>
  <div class="slidev-layout i484-section" :class="{ 'i484-tone-invert': tone === 'invert' }">
    <div class="i484-section-grid">
      <div v-if="number !== undefined" class="i484-section-num i484-mono">
        {{ String(number).padStart(2, '0') }}
      </div>
      <div class="i484-section-body">
        <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
        <div class="i484-section-slot">
          <slot />
        </div>
        <p v-if="subtitle" class="i484-section-sub">{{ subtitle }}</p>
      </div>
    </div>
    <div class="i484-section-bar" aria-hidden="true" />
  </div>
</template>

<style scoped>
.i484-section {
  justify-content: center;
  padding: 64px 76px;
}

.i484-section-grid {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 44px;
  align-items: start;
}

.i484-section-num {
  font-size: 96px;
  font-weight: 700;
  line-height: 0.92;
  color: var(--slide-accent);
  letter-spacing: -0.04em;
  padding-right: 36px;
  border-right: 2px solid var(--slide-border-strong);
}

.i484-section-body {
  min-width: 0;
}

.i484-section-slot :deep(h1),
.i484-section-slot :deep(h2) {
  font-size: 50px;
  line-height: 1.18;
  margin-bottom: 14px;
}

.i484-section-sub,
.i484-section-slot :deep(p) {
  font-size: 22px;
  color: var(--slide-fg-muted);
  max-width: 44ch;
}

.i484-section-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 240px;
  height: 6px;
  background: var(--slide-accent);
}
</style>
