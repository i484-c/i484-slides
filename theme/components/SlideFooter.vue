<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{
  footer?: string
}>()

const { $page, $slidev } = useSlideContext()

const current = computed(() => Number($page?.value ?? 0))
const total = computed(() => Number($slidev?.nav?.total ?? 0))
const label = computed(() => props.footer ?? $slidev?.configs?.title ?? '')
const showCubes = computed(() => total.value > 1 && total.value <= 16)
</script>

<template>
  <footer class="i484-frame-footer">
    <span class="i484-footer-left">
      <span class="i484-footer-mark" aria-hidden="true" />
      <span class="i484-footer-title">{{ label }}</span>
    </span>

    <span class="i484-footer-right">
      <span v-if="showCubes" class="i484-footer-cubes" aria-hidden="true">
        <span
          v-for="idx in total"
          :key="idx"
          class="i484-footer-cube"
          :class="{
            'is-done': idx < current,
            'is-current': idx === current,
          }"
        />
      </span>
      <span class="i484-footer-pager i484-mono">
        <strong class="i484-footer-cur">{{ String(current).padStart(2, '0') }}</strong>
        <span class="i484-footer-sep">/</span>
        <span>{{ String(total).padStart(2, '0') }}</span>
      </span>
    </span>
  </footer>
</template>

<style scoped>
.i484-footer-left,
.i484-footer-right {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.i484-footer-mark {
  width: 6px;
  height: 6px;
  border-radius: var(--slide-radius-sm);
  background: var(--slide-fg);
  flex-shrink: 0;
}

.i484-footer-title {
  color: var(--slide-fg-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.i484-footer-cubes {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-right: 4px;
}

.i484-footer-cube {
  width: 7px;
  height: 7px;
  border-radius: var(--slide-radius-sm);
  border: 1px solid var(--slide-border-strong);
  background: transparent;
  transition:
    background-color var(--slide-duration-confirm) var(--slide-ease-kachi),
    border-color var(--slide-duration-confirm) var(--slide-ease-kachi),
    transform var(--slide-duration-confirm) var(--slide-ease-kachi);
}

.i484-footer-cube.is-done {
  background: var(--slide-fg);
  border-color: var(--slide-fg);
  opacity: 0.25;
}

.i484-footer-cube.is-current {
  background: var(--slide-fg);
  border-color: var(--slide-fg);
  transform: scale(1.18);
}

.i484-footer-pager {
  display: inline-flex;
  align-items: baseline;
  gap: 3px;
  font-size: var(--slide-text-xs);
  color: var(--slide-fg-muted);
}

.i484-footer-cur {
  color: var(--slide-fg);
  font-weight: 700;
}

.i484-footer-sep {
  opacity: 0.45;
}
</style>
