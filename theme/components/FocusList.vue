<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

export interface FocusItem {
  title: string
  detail?: string
  badge?: string
}

const props = withDefaults(defineProps<{
  items: FocusItem[]
  showAllAtEnd?: boolean
}>(), {
  showAllAtEnd: true,
})

const { $clicks } = useSlideContext()

const clickCount = computed(() => Number($clicks?.value ?? 0))

const totalSteps = computed(() => {
  return props.showAllAtEnd ? props.items.length + 1 : props.items.length
})

const isAllVisible = computed(() => {
  if (clickCount.value === 0) return false
  return props.showAllAtEnd && clickCount.value > props.items.length
})

const activeIndex = computed(() => {
  if (clickCount.value <= 0) return 0
  if (isAllVisible.value) return -1
  return Math.min(clickCount.value - 1, props.items.length - 1)
})
</script>

<template>
  <div class="i484-focus-list">
    <div class="i484-focus-clicks" aria-hidden="true">
      <span v-for="idx in Math.max(0, totalSteps)" :key="idx" v-click="idx" />
    </div>

    <div
      v-for="(item, idx) in items"
      :key="item.title + idx"
      class="i484-focus-item"
      :class="{
        'is-active': activeIndex === idx,
        'is-dimmed': activeIndex !== -1 && activeIndex !== idx,
      }"
    >
      <div class="i484-focus-index i484-mono">{{ String(idx + 1).padStart(2, '0') }}</div>
      <div class="i484-focus-content">
        <div class="i484-focus-head">
          <span class="i484-focus-title">{{ item.title }}</span>
          <span v-if="item.badge" class="i484-badge">{{ item.badge }}</span>
        </div>
        <p v-if="item.detail" class="i484-focus-detail">{{ item.detail }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.i484-focus-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.i484-focus-clicks {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
}

.i484-focus-item {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 16px;
  align-items: start;
  padding: 16px 20px;
  background: var(--slide-surface);
  border: 1px solid var(--slide-border);
  border-radius: var(--slide-radius);
  transition:
    opacity var(--slide-duration-base) var(--slide-ease-glide),
    transform var(--slide-duration-settle) var(--slide-ease-suton),
    border-color var(--slide-duration-base) var(--slide-ease-glide),
    background-color var(--slide-duration-base) var(--slide-ease-glide);
}

.i484-focus-item.is-active {
  border-color: var(--slide-accent);
  background: var(--slide-accent-soft);
  transform: translateX(4px);
}

.i484-focus-item.is-dimmed {
  opacity: 0.36;
}

.i484-focus-index {
  font-size: 20px;
  font-weight: 700;
  color: var(--slide-accent);
  line-height: 1.3;
}

.i484-focus-content {
  min-width: 0;
}

.i484-focus-head {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.i484-focus-title {
  font-size: 21px;
  font-weight: 700;
  color: var(--slide-fg);
}

.i484-focus-detail {
  margin: 6px 0 0 0;
  font-size: var(--slide-text-sm);
  color: var(--slide-fg-muted);
  line-height: 1.48;
}
</style>
