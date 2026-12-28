<script setup lang="ts">
import { computed, inject, type ComputedRef } from 'vue'

const props = withDefaults(defineProps<{
  id: string
  x: number
  y: number
  width?: number
  tag?: string
  title?: string
}>(), {
  width: 280,
})

const activeId = inject<ComputedRef<string> | null>('i484-camera-active-id', null)

const isOverview = computed(() => !activeId?.value || activeId.value === 'overview')
const isActive = computed(() => activeId?.value === props.id)
const isDimmed = computed(() => !isOverview.value && !isActive.value)

const nodeStyle = computed(() => ({
  left: `calc(50% + ${props.x}px)`,
  top: `calc(50% + ${props.y}px)`,
  width: `${props.width}px`,
}))
</script>

<template>
  <article
    class="i484-camera-node"
    :class="{ 'is-active': isActive, 'is-dimmed': isDimmed }"
    :style="nodeStyle"
  >
    <div v-if="tag" class="i484-node-tag i484-mono">{{ tag }}</div>
    <h3 v-if="title" class="i484-node-title">{{ title }}</h3>
    <div class="i484-node-body">
      <slot />
    </div>
  </article>
</template>

<style scoped>
.i484-camera-node {
  position: absolute;
  transform: translate(-50%, -50%);
  background: var(--slide-surface);
  border: 1px solid var(--slide-border);
  border-radius: var(--slide-radius);
  padding: 16px 18px;
  transition:
    opacity var(--slide-duration-base) var(--slide-ease-glide),
    border-color var(--slide-duration-base) var(--slide-ease-glide),
    background-color var(--slide-duration-base) var(--slide-ease-glide);
}

.i484-camera-node.is-active {
  border-color: var(--slide-accent);
  background: var(--slide-accent-soft);
}

.i484-camera-node.is-dimmed {
  opacity: 0.34;
}

.i484-node-tag {
  font-size: 12px;
  font-weight: 700;
  color: var(--slide-accent);
  letter-spacing: 0.02em;
  text-transform: none;
  margin-bottom: 4px;
}

.i484-node-title {
  font-size: 19px;
  margin: 0 0 6px 0;
  line-height: 1.25;
}

.i484-node-body {
  font-size: 15px;
  line-height: 1.48;
  color: var(--slide-fg-muted);
}

.i484-node-body :deep(p) {
  margin: 0;
}
</style>
